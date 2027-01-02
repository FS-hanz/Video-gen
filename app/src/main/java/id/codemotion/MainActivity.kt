package id.codemotion

import android.annotation.SuppressLint
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.util.Base64
import android.view.*
import android.webkit.*
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts.StartActivityForResult
import com.arthenica.ffmpegkit.FFmpegKit
import kotlinx.coroutines.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import org.json.JSONObject
import java.io.File

class MainActivity : ComponentActivity() {
  private val scope = MainScope()
  private val lock = Mutex()
  private val images = mutableMapOf<String, String>()
  private var audio: File? = null
  private var job: Job? = null
  private var chooser: ValueCallback<Array<Uri>>? = null
  private lateinit var ui: WebView
  private lateinit var engine: WebView
  private val pick = registerForActivityResult(StartActivityForResult()) {
    chooser?.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(it.resultCode, it.data)); chooser = null
  }

  @SuppressLint("SetJavaScriptEnabled")
  private fun web(page: String, bridge: Boolean = false) = WebView(this).apply {
    if (bridge) addJavascriptInterface(this@MainActivity, "Native")
    settings.javaScriptEnabled = true
    settings.domStorageEnabled = true
    settings.blockNetworkLoads = true
    webViewClient = WebViewClient()
    loadUrl("file:///android_asset/$page")
  }

  override fun onCreate(b: Bundle?) {
    requestWindowFeature(Window.FEATURE_NO_TITLE)
    super.onCreate(b)
    Notif.init(this)
    if (Build.VERSION.SDK_INT >= 33) requestPermissions(arrayOf(android.Manifest.permission.POST_NOTIFICATIONS), 1)
    engine = web("runtime.html")
    ui = web("ui.html", true)
    ui.webChromeClient = object : WebChromeClient() {
      override fun onShowFileChooser(w: WebView, cb: ValueCallback<Array<Uri>>, p: FileChooserParams): Boolean {
        chooser?.onReceiveValue(null); chooser = cb
        val type = p.acceptTypes.firstOrNull()?.takeIf { it.startsWith("image/") || it.startsWith("audio/") } ?: "*/*"
        pick.launch(Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(type))
        return true
      }
    }
    val root = FrameLayout(this).apply {
      addView(engine, FrameLayout.LayoutParams(1, 1))
      addView(ui, FrameLayout.LayoutParams(-1, -1))
      setBackgroundColor(Color.rgb(15, 17, 21))
      setOnApplyWindowInsetsListener { v, i ->
        if (Build.VERSION.SDK_INT >= 30) i.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.ime()).let { v.setPadding(it.left, it.top, it.right, it.bottom) }
        else @Suppress("DEPRECATION") v.setPadding(i.systemWindowInsetLeft, i.systemWindowInsetTop, i.systemWindowInsetRight, i.systemWindowInsetBottom)
        i
      }
    }
    setContentView(root)
    @Suppress("DEPRECATION")
    if (Build.VERSION.SDK_INT >= 30) window.setDecorFitsSystemWindows(false)
    else window.decorView.systemUiVisibility = View.SYSTEM_UI_FLAG_LAYOUT_STABLE or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
    @Suppress("DEPRECATION")
    run { window.statusBarColor = Color.TRANSPARENT; window.navigationBarColor = Color.TRANSPARENT }
    window.isNavigationBarContrastEnforced = false
    onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
      override fun handleOnBackPressed() { ui.evaluateJavascript("back()") { if (it != "true") finish() } }
    })
  }

  override fun onDestroy() { scope.cancel(); FFmpegKit.cancel(); super.onDestroy() }

  @JavascriptInterface
  fun call(id: Int, cmd: String, arg: String) { runOnUiThread { handle(id, cmd, JSONObject(arg)) } }

  private fun reply(id: Int, o: JSONObject) = ui.evaluateJavascript("reply($id,$o)", null)

  private fun cfgOf(o: JSONObject, c: JSONObject): Cfg {
    fun n(k: String, max: Int) = c.optInt(k, o.getInt(k)).coerceIn(1, max)
    return Cfg(n("width", 3840) / 2 * 2, n("height", 3840) / 2 * 2, n("fps", 60), n("duration", 300), o.optInt("crf", 23))
  }

  private fun handle(id: Int, cmd: String, a: JSONObject) {
    when (cmd) {
      "theme" -> {
        val light = a.getBoolean("light")
        (ui.parent as View).setBackgroundColor(if (light) Color.rgb(247, 248, 251) else Color.rgb(15, 17, 21))
        if (Build.VERSION.SDK_INT >= 30) (WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS).let {
          window.insetsController?.setSystemBarsAppearance(if (light) it else 0, it)
        }
      }
      "link" -> try { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://trakteer.id/Frhanz"))) } catch (e: Exception) {}
      "version" -> reply(id, JSONObject().put("v", packageManager.getPackageInfo(packageName, 0).versionName))
      "cancel" -> { job?.cancel(); FFmpegKit.cancel(); reply(id, JSONObject()) }
      "image" -> { images[a.getString("name")] = a.getString("data"); reply(id, JSONObject()) }
      "audio" -> {
        audio = File(filesDir, "audio").apply { writeBytes(Base64.decode(a.getString("data").substringAfter(','), Base64.DEFAULT)) }
        reply(id, JSONObject())
      }
      else -> {
        val task = scope.launch {
          try {
            lock.withLock {
              when (cmd) {
                "load" -> {
                  val r = JSONObject(engine.run("load(${JSONObject.quote(a.getString("code"))},${JSONObject.quote(a.getString("aspect"))},${a.getJSONObject("over")})"))
                  if (!r.has("error")) {
                    val c = cfgOf(a.getJSONObject("base"), r.getJSONObject("config"))
                    engine.js("setup(${c.json()})")
                    images.forEach { (n, d) -> engine.js("setMedia(${JSONObject.quote(n)},${JSONObject.quote(d)})") }
                    while (engine.js("String(pending)") != "0") delay(50)
                    r.put("cfg", JSONObject(c.json()))
                  }
                  reply(id, r)
                }
                "thumb" -> {
                  val d = engine.run("thumb(${a.getInt("f")})")
                  if (!d.startsWith("data:")) error(d)
                  reply(id, JSONObject().put("url", d))
                }
                "render" -> export(id, a)
              }
            }
          } catch (e: Throwable) {
            reply(id, JSONObject().put("error", if (!isActive) "Render dibatalkan" else e.message ?: e.toString()))
          }
        }
        if (cmd == "render") job = task
      }
    }
  }

  private suspend fun export(id: Int, a: JSONObject) {
    val c = cfgOf(a.getJSONObject("cfg"), JSONObject())
    val format = a.getString("format")
    window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
    try {
      Notif.start(this)
      render(this, engine, c, audio?.let { Uri.fromFile(it) }, format, a.getBoolean("hw"), a.getInt("scale"), a.optInt("sfxVol", 100), a.optInt("audioVol", 100), a.getBoolean("peek"), { ui.evaluateJavascript("showPeek(${JSONObject.quote(it)})", null) }) {
        Notif.update(this, it); ui.evaluateJavascript("progress(${JSONObject.quote(it)})", null)
      }
      if (a.getBoolean("notify")) Notif.done(this, "Render selesai", null)
      reply(id, JSONObject().put("folder", if (format == "GIF") "Pictures/CodeMotion" else "Movies/CodeMotion"))
    } finally {
      stopService(Intent(this, RenderService::class.java))
      window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
    }
  }
}
