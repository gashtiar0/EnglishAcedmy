package app.professor.english

import android.content.ActivityNotFoundException
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.VibrationEffect
import android.os.Vibrator
import android.provider.Settings
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.util.Base64
import android.webkit.JavascriptInterface
import android.widget.Toast
import androidx.core.content.FileProvider
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.util.Locale

class Bridge(private val act: MainActivity) {
    private val main = Handler(Looper.getMainLooper())
    private var tts: TextToSpeech? = null
    private var ttsReady = false
    private var recognizer: SpeechRecognizer? = null

    init {
        tts = TextToSpeech(act) { status ->
            ttsReady = status == TextToSpeech.SUCCESS
            if (ttsReady) {
                tts?.language = Locale.US
                tts?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                    override fun onStart(id: String?) {}
                    override fun onDone(id: String?) { js("window.__ttsDone && window.__ttsDone(" + JSONObject.quote(id ?: "") + ")") }
                    @Deprecated("Deprecated in Java")
                    override fun onError(id: String?) { js("window.__ttsDone && window.__ttsDone(" + JSONObject.quote(id ?: "") + ")") }
                })
            }
            js("window.__ttsReady && window.__ttsReady(" + ttsReady + ")")
        }
    }

    fun js(code: String) {
        main.post { try { act.web.evaluateJavascript(code, null) } catch (_: Exception) {} }
    }

    // ---------- speech out ----------
    @JavascriptInterface
    fun speak(text: String, lang: String, rate: Float, pitch: Float, id: String) {
        main.post {
            val t = tts ?: return@post
            if (!ttsReady) { js("window.__ttsDone && window.__ttsDone(" + JSONObject.quote(id) + ")"); return@post }
            val av = if (lang != "en-US" && lang != "en-GB") accentVoice(lang) else null
            if (av != null) { try { t.voice = av } catch (_: Exception) {} }
            else if (!lang.startsWith("en")) { try { t.language = Locale.forLanguageTag(lang) } catch (_: Exception) {} }
            else {
                t.language = if (lang == "en-GB") Locale.UK else Locale.US
                try { t.defaultVoice?.let { dv -> if (dv.locale.language == "en") t.voice = dv } } catch (_: Exception) {}
            }
            t.setSpeechRate(rate)
            t.setPitch(pitch)
            val b = Bundle()
            t.speak(text, TextToSpeech.QUEUE_FLUSH, b, id)
        }
    }

    // Real male / female voices (Google TTS ships several of each); falls back to pitch if none found.
    private val femaleIds = listOf("sfg", "iob", "iog", "tpc", "tpf", "gba", "gbc", "gbg", "fis", "female")
    private val maleIds = listOf("iol", "iom", "tpd", "gbb", "gbd", "rjs", "male")
    private fun pickVoice(lang: String, gender: String, variant: Int = 0): android.speech.tts.Voice? {
        val t = tts ?: return null
        val loc = if (lang == "en-GB") Locale.UK else Locale.US
        val voices = try { t.voices?.toList() ?: emptyList() } catch (e: Exception) { emptyList() }
        val local = voices.filter { it.locale.language == "en" && !it.isNetworkConnectionRequired }
        val sameCountry = local.filter { it.locale.country == loc.country }
        val ids = if (gender == "f") femaleIds else maleIds
        fun all(list: List<android.speech.tts.Voice>) = list.filter { v -> val n = v.name.lowercase(); ids.any { n.contains(it) } && !(gender == "f" && n.contains("male") && !n.contains("female")) }.sortedBy { it.name }
        val found = all(sameCountry).ifEmpty { all(local) }.ifEmpty { all(voices.filter { it.locale.language == "en" }) }
        if (found.isEmpty()) return null
        return found[if (variant > 0 && found.size > 1) 1 else 0]
    }

    // a voice for a regional English (en-AU, en-IN, en-NG, en-IE...), preferring offline voices
    private fun accentVoice(lang: String): android.speech.tts.Voice? = try {
        val want = Locale.forLanguageTag(lang)
        val same = tts?.voices?.filter { it.locale.language == want.language && !it.features.contains("notInstalled") } ?: emptyList()
        val exact = same.filter { want.country.isEmpty() || it.locale.country == want.country }
        // English accents must match the country; other languages (Iraqi Arabic) take any voice of that language
        val pool = if (exact.isNotEmpty() || want.language == "en") exact else same
        pool.sortedBy { if (it.isNetworkConnectionRequired) 1 else 0 }.firstOrNull()
    } catch (_: Exception) { null }

    @JavascriptInterface
    fun hasAccent(lang: String): Boolean = accentVoice(lang) != null

    @JavascriptInterface
    fun speakAs(text: String, lang: String, rate: Float, pitch: Float, id: String, gender: String) {
        main.post {
            val t = tts ?: return@post
            if (!ttsReady) { js("window.__ttsDone && window.__ttsDone(" + JSONObject.quote(id) + ")"); return@post }
            t.language = if (lang == "en-GB") Locale.UK else Locale.US
            // gender is "f"/"m", or "f2"/"m2" for a second, different voice of the same gender
            val g = gender.take(1)
            val variant = if (gender.length > 1) 1 else 0
            val v = if (g == "f" || g == "m") pickVoice(lang, g, variant) else null
            if (v != null) { try { t.voice = v } catch (_: Exception) {} }
            // if no distinct voice exists, make the difference with pitch
            var p = if (v == null && g == "m") pitch * 0.78f else if (v == null && g == "f") pitch * 1.22f else pitch
            if (variant == 1) p *= if (g == "m") 0.92f else 1.08f
            t.setSpeechRate(rate)
            t.setPitch(p)
            t.speak(text, TextToSpeech.QUEUE_FLUSH, Bundle(), id)
        }
    }

    @JavascriptInterface
    fun hasGenderVoices(): Boolean = pickVoice("en-US", "f") != null && pickVoice("en-US", "m") != null

    @JavascriptInterface
    fun stopSpeak() { main.post { tts?.stop() } }

    @JavascriptInterface
    fun ttsOk(): Boolean = ttsReady

    // ---------- speech in ----------
    @JavascriptInterface
    fun listen(lang: String) { main.post { act.requestListen(lang) } }

    @JavascriptInterface
    fun stopListen() { main.post { try { recognizer?.stopListening() } catch (_: Exception) {} } }

    @JavascriptInterface
    fun hasSpeech(): Boolean = SpeechRecognizer.isRecognitionAvailable(act)

    fun startListening(lang: String) {
        try {
            tts?.stop()
            recognizer?.destroy()
            if (!SpeechRecognizer.isRecognitionAvailable(act)) {
                js("window.__speech && window.__speech('error','unavailable')"); return
            }
            val r = SpeechRecognizer.createSpeechRecognizer(act)
            recognizer = r
            r.setRecognitionListener(object : RecognitionListener {
                override fun onReadyForSpeech(p: Bundle?) { js("window.__speech && window.__speech('ready','')") }
                override fun onBeginningOfSpeech() {}
                override fun onRmsChanged(v: Float) { js("window.__speech && window.__speech('rms'," + v + ")") }
                override fun onBufferReceived(b: ByteArray?) {}
                override fun onEndOfSpeech() { js("window.__speech && window.__speech('end','')") }
                override fun onError(e: Int) {
                    val code = when (e) {
                        SpeechRecognizer.ERROR_NO_MATCH, SpeechRecognizer.ERROR_SPEECH_TIMEOUT -> "nomatch"
                        SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS -> "permission"
                        SpeechRecognizer.ERROR_NETWORK, SpeechRecognizer.ERROR_NETWORK_TIMEOUT -> "network"
                        else -> "error$e"
                    }
                    js("window.__speech && window.__speech('error'," + JSONObject.quote(code) + ")")
                }
                override fun onResults(b: Bundle?) {
                    val list = b?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION) ?: arrayListOf()
                    js("window.__speech && window.__speech('result'," + JSONObject.quote(JSONArray(list).toString()) + ")")
                }
                override fun onPartialResults(b: Bundle?) {
                    val list = b?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION) ?: arrayListOf()
                    if (list.isNotEmpty()) js("window.__speech && window.__speech('partial'," + JSONObject.quote(list[0]) + ")")
                }
                override fun onEvent(t: Int, p: Bundle?) {}
            })
            val i = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang)
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang)
            i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
            i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5)
            i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1500L)
            r.startListening(i)
        } catch (e: Exception) {
            js("window.__speech && window.__speech('error','exception')")
        }
    }

    fun stopAll() {
        try { tts?.stop() } catch (_: Exception) {}
        try { recognizer?.cancel() } catch (_: Exception) {}
    }

    fun shutdown() {
        try { tts?.shutdown() } catch (_: Exception) {}
        try { recognizer?.destroy() } catch (_: Exception) {}
    }

    // ---------- network (native, no CORS issues) ----------
    @JavascriptInterface
    fun httpGet(url: String, id: String, accept: String) {
        Thread {
            var body: String? = null
            var code = 0
            try {
                val c = java.net.URL(url).openConnection() as java.net.HttpURLConnection
                c.connectTimeout = 8000
                c.readTimeout = 10000
                c.setRequestProperty("User-Agent", "ProfessorAcademy/1.0 (Android; Professor Kurdish)")
                if (accept.isNotEmpty()) c.setRequestProperty("Accept", accept)
                code = c.responseCode
                val stream = if (code in 200..299) c.inputStream else c.errorStream
                body = stream?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }
                c.disconnect()
            } catch (e: Exception) {
                body = null
            }
            val ok = body != null && code in 200..299
            js("window.__http && window.__http(" + JSONObject.quote(id) + "," + ok + "," +
                JSONObject.quote(if (ok) body!! else "") + ")")
        }.start()
    }

    // general request (POST/GET with headers) — used by "find a word in videos" (YouTube captions)
    @JavascriptInterface
    fun httpRequest(url: String, id: String, method: String, body: String, headersJson: String) {
        Thread {
            var res: String? = null
            var code = 0
            try {
                val c = java.net.URL(url).openConnection() as java.net.HttpURLConnection
                c.connectTimeout = 9000
                c.readTimeout = 12000
                c.requestMethod = if (method == "POST") "POST" else "GET"
                try {
                    val h = JSONObject(if (headersJson.isBlank()) "{}" else headersJson)
                    h.keys().forEach { k -> c.setRequestProperty(k, h.getString(k)) }
                } catch (_: Exception) {}
                if (method == "POST") {
                    c.doOutput = true
                    c.outputStream.use { it.write(body.toByteArray(Charsets.UTF_8)) }
                }
                code = c.responseCode
                val stream = if (code in 200..299) c.inputStream else c.errorStream
                res = stream?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }
                c.disconnect()
            } catch (e: Exception) { res = null }
            val ok = res != null && code in 200..299
            js("window.__http && window.__http(" + JSONObject.quote(id) + "," + ok + "," + JSONObject.quote(if (ok) res!! else "") + ")")
        }.start()
    }

    @JavascriptInterface
    fun isOnline(): Boolean {
        return try {
            val cm = act.getSystemService(Context.CONNECTIVITY_SERVICE) as android.net.ConnectivityManager
            val n = cm.activeNetwork ?: return false
            val caps = cm.getNetworkCapabilities(n) ?: return false
            caps.hasCapability(android.net.NetworkCapabilities.NET_CAPABILITY_INTERNET)
        } catch (e: Exception) { false }
    }

    @JavascriptInterface
    fun playUrl(url: String) {
        main.post {
            try {
                val mp = android.media.MediaPlayer()
                mp.setDataSource(url)
                mp.setOnPreparedListener { it.start() }
                mp.setOnCompletionListener { it.release() }
                mp.setOnErrorListener { p, _, _ -> p.release(); true }
                mp.prepareAsync()
            } catch (_: Exception) {}
        }
    }

    // ---------- storage ----------
    @JavascriptInterface
    fun saveState(s: String) { Prefs.of(act).edit().putString("state", s).apply() }

    @JavascriptInterface
    fun loadState(): String = Prefs.of(act).getString("state", "") ?: ""

    // one saved state per learning language (state = English, state_ar = Iraqi Arabic) + the chosen language
    @JavascriptInterface
    fun saveStateKey(key: String, s: String) { if (key.matches(Regex("[a-z_]{1,20}"))) Prefs.of(act).edit().putString(key, s).commit() }

    @JavascriptInterface
    fun loadStateKey(key: String): String = if (key.matches(Regex("[a-z_]{1,20}"))) Prefs.of(act).getString(key, "") ?: "" else ""

    @JavascriptInterface
    fun startRoute(): String = act.startRoute()

    @JavascriptInterface
    fun readClipboard(): String = try {
        val cm = act.getSystemService(Context.CLIPBOARD_SERVICE) as android.content.ClipboardManager
        cm.primaryClip?.takeIf { it.itemCount > 0 }?.getItemAt(0)?.coerceToText(act)?.toString() ?: ""
    } catch (_: Exception) { "" }

    // ---------- misc ----------
    @JavascriptInterface
    fun vibrate(ms: Int) {
        try {
            val v = act.getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
            if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(ms.toLong(), VibrationEffect.DEFAULT_AMPLITUDE))
            else @Suppress("DEPRECATION") v.vibrate(ms.toLong())
        } catch (_: Exception) {}
    }

    @JavascriptInterface
    fun toast(msg: String) { main.post { Toast.makeText(act, msg, Toast.LENGTH_SHORT).show() } }

    @JavascriptInterface
    fun openUrl(url: String) {
        main.post { try { act.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) } catch (_: Exception) {} }
    }

    @JavascriptInterface
    fun openCamera() { main.post { act.openCamera() } }

    @JavascriptInterface
    fun requestNotifications() { main.post { act.requestNotifications() } }

    @JavascriptInterface
    fun shareImage(dataUrl: String, text: String) {
        main.post {
            try {
                val b64 = dataUrl.substringAfter("base64,")
                val bytes = Base64.decode(b64, Base64.DEFAULT)
                val dir = File(act.cacheDir, "images").apply { mkdirs() }
                val f = File(dir, "share_" + System.currentTimeMillis() + ".png")
                f.writeBytes(bytes)
                val uri = FileProvider.getUriForFile(act, act.packageName + ".files", f)
                val i = Intent(Intent.ACTION_SEND)
                i.type = "image/png"
                i.putExtra(Intent.EXTRA_STREAM, uri)
                i.putExtra(Intent.EXTRA_TEXT, text)
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                act.startActivity(Intent.createChooser(i, "ناردن"))
            } catch (e: Exception) {
                Toast.makeText(act, "نەتوانرا بنێردرێت", Toast.LENGTH_SHORT).show()
            }
        }
    }

    @JavascriptInterface
    fun shareText(text: String) {
        main.post {
            val i = Intent(Intent.ACTION_SEND)
            i.type = "text/plain"
            i.putExtra(Intent.EXTRA_TEXT, text)
            try { act.startActivity(Intent.createChooser(i, "ناردن")) } catch (_: Exception) {}
        }
    }

    // ---------- widget / reminders / calls ----------
    @JavascriptInterface
    fun setWidgetWords(json: String) {
        Prefs.of(act).edit().putString("widget_words", json).apply()
        WordWidget.refreshAll(act)
    }

    @JavascriptInterface
    fun setReminder(enabled: Boolean, hour: Int, minute: Int) {
        Prefs.of(act).edit().putBoolean("rem_on", enabled).putInt("rem_h", hour).putInt("rem_m", minute).apply()
        AlarmReceiver.scheduleReminder(act)
    }

    @JavascriptInterface
    fun setFakeCalls(enabled: Boolean, json: String) {
        Prefs.of(act).edit().putBoolean("calls_on", enabled).putString("call_list", json).apply()
        AlarmReceiver.scheduleCall(act, false)
    }

    @JavascriptInterface
    fun testCall() { AlarmReceiver.scheduleCall(act, true) }

    // ---------- app lock ----------
    @JavascriptInterface
    fun getApps(): String {
        val pm = act.packageManager
        val i = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        val list = if (Build.VERSION.SDK_INT >= 33)
            pm.queryIntentActivities(i, PackageManager.ResolveInfoFlags.of(0))
        else @Suppress("DEPRECATION") pm.queryIntentActivities(i, 0)
        val seen = HashSet<String>()
        val arr = JSONArray()
        for (ri in list.sortedBy { it.loadLabel(pm).toString().lowercase() }) {
            val p = ri.activityInfo.packageName
            if (p == act.packageName || !seen.add(p)) continue
            arr.put(JSONObject().put("pkg", p).put("name", ri.loadLabel(pm).toString()))
        }
        return arr.toString()
    }

    @JavascriptInterface
    fun setLock(appsJson: String, questions: Int, minutes: Int) {
        Prefs.of(act).edit()
            .putString("locked_apps", appsJson)
            .putInt("lock_q", questions)
            .putInt("lock_min", minutes)
            .apply()
    }

    @JavascriptInterface
    fun isLockServiceOn(): Boolean {
        val enabled = Settings.Secure.getString(act.contentResolver, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES) ?: return false
        val me = ComponentName(act, LockService::class.java).flattenToString()
        return enabled.split(':').any { it.equals(me, ignoreCase = true) }
    }

    @JavascriptInterface
    fun openLockSettings() {
        main.post {
            try { act.startActivity(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)) }
            catch (_: ActivityNotFoundException) {}
        }
    }

    @JavascriptInterface
    fun gateUnlock(pkg: String) {
        val min = Prefs.of(act).getInt("lock_min", 15)
        Prefs.setUnlock(act, pkg, System.currentTimeMillis() + min * 60_000L)
        main.post {
            try {
                val launch = act.packageManager.getLaunchIntentForPackage(pkg)
                if (launch != null) {
                    launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    act.startActivity(launch)
                }
            } catch (_: Exception) {}
            if (act is GateActivity) act.finish()
        }
    }

    @JavascriptInterface
    fun gateExit() {
        main.post {
            val home = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            try { act.startActivity(home) } catch (_: Exception) {}
            act.finish()
        }
    }

    @JavascriptInterface
    fun lockConfig(): String {
        val p = Prefs.of(act)
        return JSONObject()
            .put("apps", JSONArray(p.getString("locked_apps", "[]")))
            .put("q", p.getInt("lock_q", 5))
            .put("min", p.getInt("lock_min", 15))
            .toString()
    }

    @JavascriptInterface
    fun appName(pkg: String): String = try {
        val pm = act.packageManager
        pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0)).toString()
    } catch (e: Exception) { pkg }
}
