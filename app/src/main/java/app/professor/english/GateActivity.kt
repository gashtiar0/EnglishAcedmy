package app.professor.english

import android.content.Intent

/** Shown by LockService when a locked app is opened: answer questions to unlock it. */
class GateActivity : MainActivity() {
    override fun startRoute(): String {
        val pkg = intent?.getStringExtra("pkg") ?: ""
        return "gate:$pkg"
    }

    override fun onNewIntent(intent: Intent) {
        setIntent(intent)
        val pkg = intent.getStringExtra("pkg") ?: return
        bridge.js("window.__route && window.__route('gate:" + pkg.replace("'", "") + "')")
    }

    override fun onExitBack() {
        val home = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        try { startActivity(home) } catch (_: Exception) {}
        finish()
    }
}
