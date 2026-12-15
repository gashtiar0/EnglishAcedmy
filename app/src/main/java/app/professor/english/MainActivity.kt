package app.professor.english

import android.Manifest
import android.annotation.SuppressLint
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.CookieManager
import androidx.webkit.WebViewAssetLoader
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.label.ImageLabeling
import com.google.mlkit.vision.label.defaults.ImageLabelerOptions
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

open class MainActivity : AppCompatActivity() {

    lateinit var web: WebView
    lateinit var bridge: Bridge
    private var cameraUri: Uri? = null
    private var pendingListenLang: String? = null
    private var pendingWebReq: android.webkit.PermissionRequest? = null

    // text shared from Chrome, YouTube, news apps... → "share:<text>"
    private fun sharedRoute(i: Intent?): String? {
        if (i?.action != Intent.ACTION_SEND) return null
        val t = i.getStringExtra(Intent.EXTRA_TEXT) ?: return null
        val s = i.getStringExtra(Intent.EXTRA_SUBJECT) ?: ""
        i.action = null
        return "share:" + (if (s.isNotBlank() && !t.contains(s)) s + "\n" + t else t)
    }

    open fun startRoute(): String {
        sharedRoute(intent)?.let { return it }
        val r = intent?.getStringExtra("route") ?: ""
        intent?.removeExtra("route")
        return r
    }

    private val micPermission = registerForActivityResult(ActivityResultContracts.RequestPermission()) { ok ->
        val lang = pendingListenLang
        pendingListenLang = null
        pendingWebReq?.let { r -> if (ok) r.grant(arrayOf(android.webkit.PermissionRequest.RESOURCE_AUDIO_CAPTURE)) else r.deny() }
        pendingWebReq = null
        if (ok && lang != null) bridge.startListening(lang)
        else bridge.js("window.__speech && window.__speech('error','permission')")
    }

    private val notifPermission = registerForActivityResult(ActivityResultContracts.RequestPermission()) { }

    private val takePicture = registerForActivityResult(ActivityResultContracts.TakePicture()) { ok ->
        val uri = cameraUri
        if (!ok || uri == null) {
            bridge.js("window.__camera && window.__camera(null)")
            return@registerForActivityResult
        }
        try {
            val image = InputImage.fromFilePath(this, uri)
            val labeler = ImageLabeling.getClient(ImageLabelerOptions.DEFAULT_OPTIONS)
            labeler.process(image)
                .addOnSuccessListener { labels ->
                    val arr = JSONArray()
                    for (l in labels.sortedByDescending { it.confidence }.take(6)) {
                        arr.put(JSONObject().put("text", l.text).put("conf", l.confidence.toDouble()))
                    }
                    bridge.js("window.__camera && window.__camera(" + JSONObject.quote(arr.toString()) + ")")
                }
                .addOnFailureListener {
                    bridge.js("window.__camera && window.__camera('[]')")
                }
        } catch (e: Exception) {
            bridge.js("window.__camera && window.__camera('[]')")
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.parseColor("#0F172A")
        window.navigationBarColor = Color.parseColor("#0F172A")
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        web = WebView(this)
        web.setBackgroundColor(Color.parseColor("#0F172A"))
        setContentView(web)
        bridge = Bridge(this)

        val s = web.settings
        s.javaScriptEnabled = true
        s.domStorageEnabled = true
        s.allowFileAccess = true
        s.mediaPlaybackRequiresUserGesture = false
        s.textZoom = 100
        web.webChromeClient = object : WebChromeClient() {
            override fun getDefaultVideoPoster(): android.graphics.Bitmap =
                android.graphics.Bitmap.createBitmap(1, 1, android.graphics.Bitmap.Config.ARGB_8888)
            // the pitch mirror reads the microphone through getUserMedia (only our own pages)
            override fun onPermissionRequest(request: android.webkit.PermissionRequest) {
                runOnUiThread {
                    if (request.origin?.host != "appassets.androidplatform.net" ||
                        !request.resources.contains(android.webkit.PermissionRequest.RESOURCE_AUDIO_CAPTURE)) { request.deny(); return@runOnUiThread }
                    if (ContextCompat.checkSelfPermission(this@MainActivity, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED)
                        request.grant(arrayOf(android.webkit.PermissionRequest.RESOURCE_AUDIO_CAPTURE))
                    else { pendingWebReq = request; micPermission.launch(Manifest.permission.RECORD_AUDIO) }
                }
            }
        }
        // Serve the app from a secure https origin so YouTube videos can be embedded and played.
        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true)
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                assetLoader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                if (!request.isForMainFrame) return false
                val url = request.url
                if (url.host == "appassets.androidplatform.net") return false
                try { startActivity(Intent(Intent.ACTION_VIEW, url)) } catch (_: Exception) {}
                return true
            }
        }
        web.addJavascriptInterface(bridge, "Android")
        web.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                web.evaluateJavascript("(window.__back && window.__back()) ? 'y' : 'n'") { r ->
                    if (r == null || !r.contains("y")) onExitBack()
                }
            }
        })
    }

    open fun onExitBack() { finish() }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        val sh = sharedRoute(intent)
        if (sh != null) { bridge.js("window.__route && window.__route(" + JSONObject.quote(sh) + ")"); return }
        val r = intent.getStringExtra("route") ?: return
        intent.removeExtra("route")
        bridge.js("window.__route && window.__route(" + JSONObject.quote(r) + ")")
    }

    override fun onResume() {
        super.onResume()
        if (::bridge.isInitialized) bridge.js("window.__resume && window.__resume()")
    }

    override fun onPause() {
        super.onPause()
        if (::bridge.isInitialized) bridge.stopAll()
    }

    override fun onDestroy() {
        if (::bridge.isInitialized) bridge.shutdown()
        super.onDestroy()
    }

    fun requestListen(lang: String) {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
            bridge.startListening(lang)
        } else {
            pendingListenLang = lang
            micPermission.launch(Manifest.permission.RECORD_AUDIO)
        }
    }

    fun requestNotifications() {
        if (Build.VERSION.SDK_INT >= 33 &&
            ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            notifPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
        }
    }

    fun openCamera() {
        try {
            val dir = File(cacheDir, "images").apply { mkdirs() }
            val f = File(dir, "camera.jpg")
            val uri = FileProvider.getUriForFile(this, "$packageName.files", f)
            cameraUri = uri
            takePicture.launch(uri)
        } catch (e: Exception) {
            bridge.js("window.__camera && window.__camera(null)")
        }
    }
}
