package app.professor.english

import android.accessibilityservice.AccessibilityService
import android.content.Intent
import android.view.accessibility.AccessibilityEvent

/** Watches which app comes to the foreground; locked apps must be "earned" with English questions. */
class LockService : AccessibilityService() {
    private var lastPkg = ""
    private var lastGate = 0L

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        if (event == null || event.eventType != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) return
        val pkg = event.packageName?.toString() ?: return
        if (pkg == packageName || pkg == "com.android.systemui") return
        if (pkg == lastPkg && System.currentTimeMillis() - lastGate < 2500) return
        val locked = Prefs.lockedApps(this)
        if (!locked.contains(pkg)) return
        if (System.currentTimeMillis() < Prefs.unlockUntil(this, pkg)) return
        lastPkg = pkg
        lastGate = System.currentTimeMillis()
        val i = Intent(this, GateActivity::class.java)
        i.putExtra("pkg", pkg)
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
        try { startActivity(i) } catch (_: Exception) {}
    }

    override fun onInterrupt() {}
}
