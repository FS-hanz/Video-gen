package id.codemotion

import android.content.*
import android.net.Uri
import android.provider.MediaStore
import android.util.Base64
import android.webkit.WebView
import com.arthenica.ffmpegkit.*
import kotlinx.coroutines.*
import org.json.JSONObject
import org.json.JSONTokener
import java.io.File
import kotlin.coroutines.resume

suspend fun WebView.run(call: String): String {
  val id = js(call)
  return withTimeout(60_000) {
    var r = ""
    while (r.isEmpty()) { r = js("take($id)"); if (r.isEmpty()) delay(8) }
    r
  }
}

data class Cfg(val width: Int = 720, val height: Int = 1280, val fps: Int = 30, val duration: Int = 5, val crf: Int = 23) {
  fun json() = """{"width":$width,"height":$height,"fps":$fps,"duration":$duration}"""
}

suspend fun WebView.js(script: String): String = suspendCancellableCoroutine { c ->
  evaluateJavascript(script) { r -> c.resume((JSONTokener(r).nextValue() as? String) ?: "") }
}

suspend fun render(ctx: Context, web: WebView, cfg: Cfg, audio: Uri?, format: String, hw: Boolean, scale: Int, sfxVol: Int, audioVol: Int, peek: Boolean, onPeek: (String) -> Unit, progress: (String) -> Unit): Uri {
  val dir = File(ctx.cacheDir, "job").apply { deleteRecursively(); mkdirs() }
  try {
    web.js("stop()"); web.js("setup(${cfg.json()})")
    val total = cfg.fps * cfg.duration
    coroutineScope {
      var writer: Job? = null
      val start = System.currentTimeMillis()
      var shown = 0L
      for (i in 0 until total) {
        var data = web.js("fast($i,$scale)")
        if (data.isEmpty()) data = web.run("frame($i,$scale)")
        if (!data.startsWith("data:")) error("Frame ${i + 1} (detik ${i / cfg.fps}): " + data.removePrefix("ERR:").ifEmpty { "gagal dibuat" })
        writer?.join()
        writer = launch(Dispatchers.IO) { File(dir, "f%05d.jpg".format(i)).writeBytes(Base64.decode(data.substringAfter(','), Base64.DEFAULT)) }
        val now = System.currentTimeMillis()
        if (now - shown > 700 || i == total - 1) {
          shown = now
          val left = (now - start) * (total - i - 1) / (i + 1) / 1000
          progress("Frame ${i + 1}/$total · sisa sekitar ${left / 60} mnt ${left % 60} dtk")
        }
        if (peek && i % (cfg.fps * 2) == 0) onPeek(web.js("peek()"))
        if (i % 3 == 0) delay(12)
      }
    }
    val tracks = mutableListOf<File>()
    if (web.js("sfx()") == "wait") {
      var b64 = ""
      withTimeout(30_000) { while (b64.isEmpty()) { delay(100); b64 = web.js("wav||''") } }
      tracks += File(dir, "sfx.wav").apply { writeBytes(Base64.decode(b64, Base64.DEFAULT)) }
    }
    audio?.let { uri -> tracks += File(dir, "audio").apply { ctx.contentResolver.openInputStream(uri)!!.use { i -> outputStream().use { i.copyTo(it) } } } }

    progress("Encoding dengan FFmpeg…")
    val ext = format.lowercase(); val gif = ext == "gif"
    val out = File(dir, "out.$ext")
    fun args(codec: List<String>): Array<String> {
      val a = mutableListOf("-y", "-framerate", "${cfg.fps}", "-i", "${dir.path}/f%05d.jpg")
      val sc = "scale='if(gt(iw,ih),-2,$scale)':'if(gt(iw,ih),$scale,-2)'"
      if (gif) a += listOf("-vf", (if (scale > 0) "$sc," else "") + "split[a][b];[a]palettegen[p];[b][p]paletteuse")
      else {
        if (scale > 0) a += listOf("-vf", sc)
        tracks.forEach { a += listOf("-i", it.path) }
        if (tracks.isNotEmpty()) {
          val f = tracks.mapIndexed { i, t -> "[${i + 1}:a]volume=${(if (t.name == "sfx.wav") sfxVol else audioVol) / 100.0}[a$i]" }.joinToString(";")
          val mix = if (tracks.size == 2) ";[a0][a1]amix=inputs=2:duration=longest:normalize=0[a]" else ";[a0]anull[a]"
          a += listOf("-filter_complex", f + mix, "-map", "0:v", "-map", "[a]")
        }
        if (tracks.isNotEmpty()) a += listOf("-c:a", if (ext == "webm") "libopus" else "aac")
        a += codec
      }
      a += listOf("-t", "${cfg.duration}", out.path)
      return a.toTypedArray()
    }
    val soft = if (ext == "webm") listOf("-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "${cfg.crf + 9}", "-deadline", "realtime", "-cpu-used", "8", "-row-mt", "1", "-pix_fmt", "yuv420p")
      else listOf("-c:v", "libx264", "-preset", "superfast", "-crf", "${cfg.crf}", "-pix_fmt", "yuv420p")

    return withContext(Dispatchers.IO) {
      ensureActive()
      var s = FFmpegKit.executeWithArguments(args(if (hw && ext == "mp4") listOf("-c:v", "h264_mediacodec", "-b:v", "${(cfg.width * cfg.height * cfg.fps / 8 * Math.pow(2.0, (23 - cfg.crf) / 6.0)).toInt()}", "-pix_fmt", "yuv420p") else soft))
      ensureActive()
      if (!ReturnCode.isSuccess(s.returnCode) && hw) s = FFmpegKit.executeWithArguments(args(soft))
      ensureActive()
      if (!ReturnCode.isSuccess(s.returnCode)) error(s.allLogsAsString.takeLast(600))
      val v = ContentValues().apply {
        put(MediaStore.MediaColumns.DISPLAY_NAME, "codemotion_${System.currentTimeMillis()}.$ext")
        put(MediaStore.MediaColumns.MIME_TYPE, if (gif) "image/gif" else "video/$ext")
        put(MediaStore.MediaColumns.RELATIVE_PATH, if (gif) "Pictures/CodeMotion" else "Movies/CodeMotion")
      }
      val uri = ctx.contentResolver.insert(if (gif) MediaStore.Images.Media.EXTERNAL_CONTENT_URI else MediaStore.Video.Media.EXTERNAL_CONTENT_URI, v)!!
      ctx.contentResolver.openOutputStream(uri)!!.use { o -> out.inputStream().use { it.copyTo(o) } }
      uri
    }
  } finally { dir.deleteRecursively() }
}
