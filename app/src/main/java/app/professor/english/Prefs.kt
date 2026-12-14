package app.professor.english

import android.content.Context
import android.content.SharedPreferences
import org.json.JSONArray
import org.json.JSONObject

object Prefs {
    fun of(ctx: Context): SharedPreferences =
        ctx.getSharedPreferences("english_academy", Context.MODE_PRIVATE)

    fun lockedApps(ctx: Context): Set<String> {
        val raw = of(ctx).getString("locked_apps", "[]") ?: "[]"
        val arr = try { JSONArray(raw) } catch (e: Exception) { JSONArray() }
        val s = HashSet<String>()
        for (i in 0 until arr.length()) s.add(arr.optString(i))
        return s
    }

    fun unlockUntil(ctx: Context, pkg: String): Long {
        val raw = of(ctx).getString("unlock_until", "{}") ?: "{}"
        return try { JSONObject(raw).optLong(pkg, 0L) } catch (e: Exception) { 0L }
    }

    fun setUnlock(ctx: Context, pkg: String, until: Long) {
        val p = of(ctx)
        val obj = try { JSONObject(p.getString("unlock_until", "{}") ?: "{}") } catch (e: Exception) { JSONObject() }
        obj.put(pkg, until)
        p.edit().putString("unlock_until", obj.toString()).apply()
    }
}
