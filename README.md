# CodeMotion
Video dari kode canvas JS, dirender di Android dengan FFmpeg (arm64, Android 10+).

## Rilis
Push ke branch `main`, lalu unduh CodeMotion.apk dari halaman Releases.

## Format kode
`config {width,height,fps,duration}`, `props {media:[], soundEffects:[{type,at,volume}]}`,
`render(ctx,{frame,time,fps,width,height,progress,media,props})`.
Helper: `interpolate`, `spring`, `clamp`. Efek: beep, click, pop, boom, coin, whoosh.
Kode Remotion / Motion Canvas tidak bisa langsung dijalankan.

`sideload.jks` hanya untuk pemasangan pribadi (kata sandinya publik).
Lisensi: GPL-3.0 (memakai FFmpegKit full-gpl).
