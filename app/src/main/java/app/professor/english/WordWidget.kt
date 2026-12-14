package app.professor.english

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import org.json.JSONArray
import java.util.Calendar

class WordWidget : AppWidgetProvider() {

    override fun onUpdate(ctx: Context, mgr: AppWidgetManager, ids: IntArray) {
        for (id in ids) mgr.updateAppWidget(id, views(ctx))
    }

    override fun onReceive(ctx: Context, intent: Intent) {
        super.onReceive(ctx, intent)
        if (intent.action == ACTION_NEXT) {
            val p = Prefs.of(ctx)
            p.edit().putInt("widget_offset", p.getInt("widget_offset", 0) + 1).apply()
            refreshAll(ctx)
        }
    }

    companion object {
        const val ACTION_NEXT = "app.professor.english.WIDGET_NEXT"

        fun refreshAll(ctx: Context) {
            val mgr = AppWidgetManager.getInstance(ctx)
            val ids = mgr.getAppWidgetIds(ComponentName(ctx, WordWidget::class.java))
            for (id in ids) mgr.updateAppWidget(id, views(ctx))
        }

        private fun views(ctx: Context): RemoteViews {
            val v = RemoteViews(ctx.packageName, R.layout.widget_word)
            val p = Prefs.of(ctx)
            val arr = try { JSONArray(p.getString("widget_words", "[]")) } catch (e: Exception) { JSONArray() }
            if (arr.length() > 0) {
                val day = Calendar.getInstance().get(Calendar.DAY_OF_YEAR)
                val idx = Math.floorMod(day + p.getInt("widget_offset", 0), arr.length())
                val o = arr.optJSONObject(idx)
                v.setTextViewText(R.id.w_en, o?.optString("en") ?: "")
                v.setTextViewText(R.id.w_ku, o?.optString("ku") ?: "")
                v.setTextViewText(R.id.w_ex, o?.optString("ex") ?: "")
            } else {
                v.setTextViewText(R.id.w_en, "Hello!")
                v.setTextViewText(R.id.w_ku, "سڵاو! ئەپەکە بکەرەوە")
                v.setTextViewText(R.id.w_ex, "")
            }
            val next = Intent(ctx, WordWidget::class.java).setAction(ACTION_NEXT)
            v.setOnClickPendingIntent(R.id.w_next,
                PendingIntent.getBroadcast(ctx, 5, next, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE))
            val open = Intent(ctx, MainActivity::class.java).putExtra("route", "home")
            v.setOnClickPendingIntent(R.id.w_root,
                PendingIntent.getActivity(ctx, 6, open, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE))
            return v
        }
    }
}
