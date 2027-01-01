package id.codemotion

import android.app.*
import android.content.*
import android.net.Uri
import android.os.IBinder

object Notif {
  fun init(c: Context) = c.getSystemService(NotificationManager::class.java).run {
    createNotificationChannel(NotificationChannel("progress", "Proses render", NotificationManager.IMPORTANCE_LOW))
    createNotificationChannel(NotificationChannel("done", "Render selesai", NotificationManager.IMPORTANCE_DEFAULT))
  }
  fun build(c: Context, channel: String, text: String, video: Uri?): Notification {
    val intent = if (video != null) Intent(Intent.ACTION_VIEW).setDataAndType(video, "video/mp4").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
      else Intent(c, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP)
    return Notification.Builder(c, channel).setSmallIcon(R.drawable.ic_stat).setContentTitle("CodeMotion").setContentText(text)
      .setOnlyAlertOnce(true).setOngoing(channel == "progress").setAutoCancel(channel == "done")
      .setContentIntent(PendingIntent.getActivity(c, 0, intent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)).build()
  }
  fun start(c: Context) { c.startForegroundService(Intent(c, RenderService::class.java)) }
  fun update(c: Context, text: String) = c.getSystemService(NotificationManager::class.java).notify(1, build(c, "progress", text, null))
  fun done(c: Context, text: String, video: Uri?) = c.getSystemService(NotificationManager::class.java).notify(2, build(c, "done", text, video))
}

class RenderService : Service() {
  override fun onBind(i: Intent?): IBinder? = null
  override fun onStartCommand(i: Intent?, flags: Int, id: Int): Int {
    startForeground(1, Notif.build(this, "progress", "Menyiapkan render…", null))
    return START_NOT_STICKY
  }
}
