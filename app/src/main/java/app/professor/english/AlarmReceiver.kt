package app.professor.english

import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.media.AudioAttributes
import android.media.RingtoneManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import org.json.JSONArray
import java.util.Calendar
import kotlin.random.Random

class AlarmReceiver : BroadcastReceiver() {

    override fun onReceive(ctx: Context, intent: Intent) {
        when (intent.action) {
            Intent.ACTION_BOOT_COMPLETED -> {
                scheduleReminder(ctx); scheduleCall(ctx, false)
            }
            ACTION_REMINDER -> {
                showReminder(ctx); scheduleReminder(ctx)
            }
            ACTION_CALL -> {
                showCall(ctx); scheduleCall(ctx, false)
            }
        }
    }

    companion object {
        const val ACTION_REMINDER = "app.professor.english.REMINDER"
        const val ACTION_CALL = "app.professor.english.CALL"
        private const val CH_REM = "reminders"
        private const val CH_CALL = "calls_v2"

        private fun pi(ctx: Context, action: String, code: Int): PendingIntent {
            val i = Intent(ctx, AlarmReceiver::class.java).setAction(action)
            return PendingIntent.getBroadcast(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        }

        private fun channels(ctx: Context) {
            if (Build.VERSION.SDK_INT < 26) return
            val nm = ctx.getSystemService(NotificationManager::class.java)
            nm.createNotificationChannel(NotificationChannel(CH_REM, "بیرخستنەوەی ڕۆژانە", NotificationManager.IMPORTANCE_DEFAULT))
            val call = NotificationChannel(CH_CALL, "پەیوەندی ڕاهێنان", NotificationManager.IMPORTANCE_HIGH)
            call.setSound(
                RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE),
                AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE).build()
            )
            call.enableVibration(true)
            call.vibrationPattern = longArrayOf(0, 800, 600, 800, 600, 800)
            nm.createNotificationChannel(call)
        }

        fun scheduleReminder(ctx: Context) {
            val p = Prefs.of(ctx)
            val am = ctx.getSystemService(Context.ALARM_SERVICE) as AlarmManager
            val pending = pi(ctx, ACTION_REMINDER, 1)
            am.cancel(pending)
            if (!p.getBoolean("rem_on", true)) return
            val c = Calendar.getInstance()
            c.set(Calendar.HOUR_OF_DAY, p.getInt("rem_h", 20))
            c.set(Calendar.MINUTE, p.getInt("rem_m", 0))
            c.set(Calendar.SECOND, 0)
            if (c.timeInMillis <= System.currentTimeMillis() + 60_000) c.add(Calendar.DAY_OF_YEAR, 1)
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, c.timeInMillis, pending)
        }

        fun scheduleCall(ctx: Context, soon: Boolean) {
            val p = Prefs.of(ctx)
            val am = ctx.getSystemService(Context.ALARM_SERVICE) as AlarmManager
            val pending = pi(ctx, ACTION_CALL, 2)
            am.cancel(pending)
            if (soon) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, System.currentTimeMillis() + 10_000, pending)
                return
            }
            if (!p.getBoolean("calls_on", false)) return
            // one surprise call per day, at a random time between 11:00 and 21:00
            val c = Calendar.getInstance()
            c.add(Calendar.DAY_OF_YEAR, 1)
            c.set(Calendar.HOUR_OF_DAY, 11 + Random.nextInt(10))
            c.set(Calendar.MINUTE, Random.nextInt(60))
            c.set(Calendar.SECOND, 0)
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, c.timeInMillis, pending)
        }

        private fun openApp(ctx: Context, route: String, code: Int): PendingIntent {
            val i = Intent(ctx, MainActivity::class.java)
            i.putExtra("route", route)
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            return PendingIntent.getActivity(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        }

        private fun showReminder(ctx: Context) {
            channels(ctx)
            val msgs = listOf(
                "١٠ خولەک ئینگلیزی ئەمڕۆ؟ زنجیرەکەت مەپچڕێنە 🔥",
                "وشەکانت چاوەڕێی دووبارەکردنەوەن 📚",
                "دیالۆگێکی نوێ ئامادەیە، وەرە گوێی لێ بگرە 🎧",
                "Practice makes perfect! وەرە ڕاهێنان بکە 💪"
            )
            val n = NotificationCompat.Builder(ctx, CH_REM)
                .setSmallIcon(R.drawable.ic_notify)
                .setContentTitle("ئەکادیمیای ئینگلیزی")
                .setContentText(msgs.random())
                .setAutoCancel(true)
                .setContentIntent(openApp(ctx, "home", 10))
                .build()
            try { NotificationManagerCompat.from(ctx).notify(100, n) } catch (_: SecurityException) {}
        }

        private fun showCall(ctx: Context) {
            channels(ctx)
            val list = try { JSONArray(Prefs.of(ctx).getString("call_list", "[]")) } catch (e: Exception) { JSONArray() }
            var id = "hotel"; var who = "Hotel Reception"
            if (list.length() > 0) {
                val o = list.optJSONObject(Random.nextInt(list.length()))
                if (o != null) { id = o.optString("id", id); who = o.optString("who", who) }
            }
            val n = NotificationCompat.Builder(ctx, CH_CALL)
                .setSmallIcon(R.drawable.ic_notify)
                .setContentTitle("📞 $who")
                .setContentText("پەیوەندییەکی ئینگلیزی دێت... وەڵامی بدەرەوە!")
                .setPriority(NotificationCompat.PRIORITY_MAX)
                .setCategory(NotificationCompat.CATEGORY_CALL)
                .setAutoCancel(true)
                .setTimeoutAfter(45_000)
                .setContentIntent(openApp(ctx, "call:$id", 11))
                .addAction(0, "وەڵامدانەوە ✅", openApp(ctx, "call:$id", 12))
                .build()
            try { NotificationManagerCompat.from(ctx).notify(101, n) } catch (_: SecurityException) {}
        }
    }
}
