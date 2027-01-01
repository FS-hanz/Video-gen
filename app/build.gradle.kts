plugins { id("com.android.application"); id("org.jetbrains.kotlin.android"); id("org.jetbrains.kotlin.plugin.compose") }
android {
  namespace = "id.codemotion"; compileSdk = 35
  defaultConfig {
    applicationId = "id.codemotion"; minSdk = 29; targetSdk = 35
    versionCode = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()
    versionName = "1.6.$versionCode"
    ndk { abiFilters += "arm64-v8a" }
  }
  val ks = rootProject.file("sideload.jks")
  if (ks.exists()) signingConfigs.getByName("debug") { storeFile = ks; storePassword = "android"; keyAlias = "key"; keyPassword = "android" }
  buildTypes { release { signingConfig = signingConfigs.getByName("debug") } }
  compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
  kotlinOptions { jvmTarget = "17" }
  buildFeatures { compose = true }
}
dependencies {
  implementation(platform("androidx.compose:compose-bom:2024.12.01"))
  implementation("androidx.compose.material3:material3")
  implementation("androidx.compose.material:material-icons-core")
  implementation("androidx.activity:activity-compose:1.9.3")
  implementation("dev.ffmpegkit-maintained:ffmpeg-kit-full-gpl:8.1.7")
  implementation("com.arthenica:smart-exception-java:0.2.1")
}
