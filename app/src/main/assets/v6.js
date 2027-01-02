CODE.remotion=String.raw`import React from "react";
import { AbsoluteFill, Composition, Img, interpolate, registerRoot, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Intro = ({ channel, slogan, tombol, warna, logo }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const k = Math.min(width, height) / 720;
  const pop = (d) => spring({ frame: frame - d, fps, config: { damping: 11 } });
  const move = (a, b) => interpolate(frame, [80, 118], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const at = (x, y, w, h) => ({ position: "absolute", left: "50%", top: "50%", width: w, height: h, marginLeft: x - w / 2, marginTop: y - h / 2 });
  const clicked = frame > 120;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle,#3a0ca3,#0b0221)", fontFamily: "sans-serif", textAlign: "center" }}>
      <div style={{ position: "absolute", width: "100%", height: "100%", transform: "scale(" + k + ")" }}>
        {Array.from({ length: 24 }, (_, i) => {
          const a = i * 0.262 + frame / 90, r = 250 + 60 * Math.sin(frame / 15 + i);
          return <div key={i} style={{ ...at(Math.cos(a) * r, Math.sin(a) * r - 140, 18, 18), borderRadius: 9, background: ["#ffd60a", "#4cc9f0", "#f72585"][i % 3] }} />;
        })}
        <div style={{ ...at(0, -140, 300, 300), borderRadius: 150, border: "12px solid #fff", overflow: "hidden", background: warna, transform: "scale(" + pop(5) + ")" }}>
          {logo ? <Img src={logo} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <div style={{ fontSize: 150, lineHeight: "276px", color: "#fff" }}>{channel.slice(0, 1)}</div>}
        </div>
        <div style={{ ...at(0, 110, 700, 90), fontSize: 72, fontWeight: 900, color: "#fff", opacity: Math.min(1, pop(25)), transform: "translateY(" + (1 - pop(25)) * 200 + "px)" }}>{channel}</div>
        <div style={{ ...at(0, 190, 700, 50), fontSize: 34, color: "#4cc9f0" }}>{slogan}</div>
        <div style={{ ...at(0, 320, 380, 110), lineHeight: "110px", borderRadius: 60, fontSize: 42, fontWeight: 800, color: "#fff", background: clicked ? "#6c757d" : warna, transform: "scale(" + pop(48) + ")" }}>{clicked ? "✓ DIIKUTI" : tombol}</div>
        <div style={{ ...at(move(420, 90), move(620, 350), 90, 90), fontSize: 80 }}>👆</div>
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot = () => (
  <Composition id="CodeMotion" component={Intro} durationInFrames={210} fps={30} width={720} height={1280}
    defaultProps={{ channel: "Dapur Rani", slogan: "Resep baru tiap Jumat", tombol: "SUBSCRIBE", warna: "#ff2d55", logo: "",
      soundEffects: [{ type: "whoosh", at: 0.1 }, { type: "pop", at: 1.6 }, { type: "click", at: 4 }, { type: "coin", at: 4.2 }] }} />
);

registerRoot(RemotionRoot);`;
CODE.motion=String.raw`import { motion } from "framer-motion";

export const config = { aspect: "9:16", fps: 30, duration: 7 };
export const props = { aplikasi: "DompetKu", judul: "Atur uang tanpa pusing", ajakan: "Unduh gratis", warna: "#0fa37f", menu: ["Makan", "Transport", "Tabungan"],
  soundEffects: [{ type: "whoosh", at: 0.2 }, { type: "pop", at: 1.6 }, { type: "coin", at: 4 }] };

export default function Promo({ width = 720, height = 1280 }) {
  const k = Math.min(width / 720, height / 1280);
  const abs = (left, top, w, h) => ({ position: "absolute", left, top, width: w, height: h });
  return (
    <div style={{ width, height, position: "relative", overflow: "hidden", background: "linear-gradient(170deg,#fff8e7,#ffd6a5)", fontFamily: "sans-serif" }}>
      <div style={{ ...abs((width - 720) / 2, (height - 1280) / 2, 720, 1280), transform: "scale(" + k + ")" }}>
        <motion.h1 style={{ ...abs(40, 40, 640, 150), margin: 0, textAlign: "center", fontSize: 58, color: "#33272a" }} initial={{ y: -200 }} animate={{ y: 0 }} transition={{ type: "spring" }}>{props.judul}</motion.h1>
        <motion.div style={{ ...abs(150, 220, 420, 850), borderRadius: 60, background: "#1f1b24" }} initial={{ y: 1100, rotate: 12 }} animate={{ y: 0, rotate: 0 }} transition={{ type: "spring", delay: 0.2, damping: 14 }}>
          <div style={{ ...abs(16, 16, 388, 818), borderRadius: 46, background: "#fff" }}>
            <div style={{ ...abs(24, 40, 340, 180), paddingTop: 40, borderRadius: 32, background: props.warna, color: "#fff", textAlign: "center" }}>
              <div style={{ fontSize: 30 }}>{props.aplikasi}</div><div style={{ fontSize: 56, fontWeight: 800 }}>Rp2,4 jt</div>
            </div>
            {props.menu.map((m, i) => (
              <motion.div key={m} style={{ ...abs(24, 290 + i * 150, 340, 128), borderRadius: 28, background: "#f1f3f5" }} initial={{ x: 400, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", delay: 1.6 + i * 0.5, damping: 15 }}>
                <div style={{ ...abs(20, 18, 300, 40), fontSize: 30, color: "#333" }}>{m}</div>
                <motion.div style={{ ...abs(20, 78, 0, 22), borderRadius: 11, background: ["#ff6b6b", "#4dabf7", "#fcc419"][i % 3] }} animate={{ width: [0, 260 - i * 55] }} transition={{ delay: 2.2 + i * 0.5, duration: 1.2 }} />
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div style={{ ...abs(160, 1120, 400, 110), lineHeight: "110px", borderRadius: 60, background: "#33272a", color: "#fff", textAlign: "center", fontSize: 44 }} initial={{ scale: 0 }} animate={{ scale: [0, 1.15, 1] }} transition={{ delay: 4, duration: 0.8 }}>{props.ajakan}</motion.div>
      </div>
    </div>
  );
}`;
CODE.canvas=String.raw`import { makeScene2D, Rect, Txt } from "@motion-canvas/2d";
import { all, waitFor } from "@motion-canvas/core";

export const config = { aspect: "16:9", fps: 30, duration: 11 };
export const props = { judul: "Bubble Sort", angka: [50, 20, 80, 35, 65, 10], warna: "#5e81f4",
  soundEffects: [{ type: "beep", at: 1 }, { type: "coin", at: 9.5 }] };

export default makeScene2D(function* (view) {
  view.fill("#11131f");
  view.scale(Math.min(view.width() / 1280, view.height() / 720));
  const data = props.angka.slice(0, 8);
  const gap = 900 / data.length;
  const pos = (i) => -450 + gap / 2 + i * gap;
  const info = new Txt({ text: "Bandingkan dua angka", y: 300, fontSize: 34, fill: "#9aa5ce" });
  view.add(new Txt({ text: props.judul, y: -290, fontSize: 64, fill: "#ffffff" }));
  view.add(info);
  const items = data.map((v, i) => {
    const tinggi = 80 + v * 4;
    const bar = new Rect({ x: pos(i), y: 230 - tinggi / 2, width: gap - 24, height: tinggi, radius: 18, fill: props.warna });
    const label = new Txt({ text: String(v), x: pos(i), y: 200, fontSize: 36, fill: "#ffffff" });
    view.add(bar);
    view.add(label);
    return { v, bar, label };
  });
  yield* waitFor(0.8);
  for (let end = items.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      const a = items[i], b = items[i + 1];
      yield* all(a.bar.fill("#ffb703", 0.15), b.bar.fill("#ffb703", 0.15));
      if (a.v > b.v) {
        info.text(a.v + " > " + b.v + ", tukar posisi");
        yield* all(a.bar.x(pos(i + 1), 0.35), a.label.x(pos(i + 1), 0.35), b.bar.x(pos(i), 0.35), b.label.x(pos(i), 0.35));
        items[i] = b;
        items[i + 1] = a;
      } else info.text("Sudah urut, lanjut");
      yield* all(items[i].bar.fill(props.warna, 0.1), items[i + 1].bar.fill(props.warna, 0.1));
    }
    yield* items[end].bar.fill("#2ec4b6", 0.2);
  }
  info.text("Selesai, semua angka terurut!");
  yield* items[0].bar.fill("#2ec4b6", 0.3);
});`;
CODE.three=String.raw`import * as THREE from "three";

export const config = { aspect: "9:16", fps: 30, duration: 8 };
export const props = { warnaObjek: "#00d4ff", warnaCincin: "#ff3df5", soundEffects: [{ type: "boom", at: 0 }] };
let knot, ring;

export function setup({ scene, camera }) {
  scene.background = new THREE.Color("#050a24");
  camera.position.z = 9;
  knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.2, 0.38, 180, 32), new THREE.MeshStandardMaterial({ color: props.warnaObjek, metalness: 0.7, roughness: 0.2 }));
  ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.05, 16, 120), new THREE.MeshBasicMaterial({ color: props.warnaCincin }));
  const a = new THREE.PointLight("#ff3df5", 60), b = new THREE.PointLight("#ffd000", 60);
  a.position.set(3, 3, 3);
  b.position.set(-3, -2, 3);
  scene.add(knot, ring, a, b, new THREE.AmbientLight("#ffffff", 0.4));
}

export function animate({ time }) {
  knot.rotation.set(time * 0.7, time, 0);
  ring.rotation.set(time * 1.3, time * 0.4, 0);
}`;
const FILES={remotion:'intro.tsx',motion:'promo.js',canvas:'algoritma.ts',three:'scene.js'};
const NAMES6=[['Intro Channel','remotion'],['Promo Aplikasi','motion'],['Penjelasan Algoritma','canvas']];
const fresh=NAMES6.map(([n,e])=>({...mk(nextId++,n,e),file:FILES[e]}));
if(!saved.projects){projects=fresh;cur=fresh[0].id}else if(!localStorage.cm6){projects.unshift(...fresh.map(p=>({...p,name:p.name+' (baru)'})));cur=fresh[0].id}
localStorage.cm6=1;
// ---- aspek rasio & props
const ASPECTS=['Ikuti kode','9:16','16:9','1:1','4:3'];
const asp=document.createElement('div');asp.innerHTML='<div class="opt">Aspek rasio</div><div class="seg pick">'+ASPECTS.map(a=>'<button>'+a+'</button>').join('')+'</div>';dur.after(asp);
const markAspect=()=>[...picks()[4].children].forEach(b=>b.classList.toggle('on',b.textContent===(P()?.aspect||ASPECTS[0])));
const setAspect=a=>{if(!P())return;P().aspect=a===ASPECTS[0]?'':a;markAspect();touch()};
asp.onclick=e=>{const b=e.target.closest('button');if(b)setAspect(b.textContent)};
$('ratio').onclick=()=>{const a=ASPECTS[(ASPECTS.indexOf(P()?.aspect||ASPECTS[0])+1)%5];setAspect(a);toast('Rasio: '+a)};
const css=document.createElement('style');css.textContent='.seg.scroll{overflow-x:auto;flex-wrap:nowrap!important}.seg.scroll button{flex:0 0 auto;padding:8px 14px}input[type=range]{accent-color:var(--pri)}#props{flex:1;min-height:0;overflow:auto;padding:0 16px 16px}#props label{display:block;font-size:12px;color:var(--mut);margin-top:12px}#props input,#props select,#ren input{width:100%;min-height:40px;padding:8px 12px;border-radius:12px;border:0;background:var(--s2);color:var(--tx);font:inherit}#props .btn{margin:10px 8px 0 0}';document.head.appendChild(css);

const ov=()=>((P().overs??={})[P().engine]??={});
const panel=document.createElement('div');panel.id='props';panel.hidden=true;$('edbox').after(panel);
const modes=document.createElement('div');modes.className='seg';modes.style.margin='0 12px 8px';modes.innerHTML='<button class="on">Kode</button><button>Props</button>';$('edbox').before(modes);
modes.onclick=e=>{const b=e.target.closest('button');if(!b)return;const on=b.textContent==='Props';[...modes.children].forEach(x=>x.classList.toggle('on',x===b));panel.hidden=!on;$('edbox').style.display=$('keys').style.display=on?'none':'';if(on)check()};
let hasAudio=false;const po=picker.onchange;picker.onchange=()=>{const f=picker.files[0];if(!target&&f&&f.size<=3e7)hasAudio=true;po()};
function form(pr){
  if(panel.contains(document.activeElement))return;
  let h='';
  for(const [k,v] of Object.entries(pr)){
    if(k==='media')h+=v.map(n=>'<button class="btn tonal" data-img="'+esc(n)+'">Upload gambar '+esc(n)+'</button>').join('');
    else if(k==='soundEffects')h+=v.map((s,i)=>'<label>Efek suara '+(i+1)+' (jenis, detik)</label><select data-fx="'+i+'" data-f="type">'+['beep','click','pop','boom','coin','whoosh'].map(t=>'<option'+(t===s.type?' selected':'')+'>'+t+'</option>').join('')+'</select><input type="number" step="0.1" min="0" data-fx="'+i+'" data-f="at" value="'+(+s.at||0)+'">').join('');
    else{const label='<label>'+esc(k)+(Array.isArray(v)?(typeof v[0]==='number'?' (pisahkan dengan koma)':' (satu per baris)'):'')+'</label>',q=x=>esc(String(x)).replace(/"/g,'&quot;');
      if(typeof v==='boolean')h+=label+'<input type="checkbox" data-k="'+q(k)+'"'+(v?' checked':'')+'>';
      else if(typeof v==='number')h+=label+'<input type="number" data-k="'+q(k)+'" value="'+v+'">';
      else if(/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(v))h+=label+'<button type="button" class="colbtn" data-color="'+q(k)+'"><i style="background:'+v+'"></i>'+v+'</button>';
      else if(Array.isArray(v)&&typeof v[0]!=='number')h+=label+'<textarea data-k="'+q(k)+'" rows="'+Math.min(10,v.length*2)+'">'+q(v.join('\n'))+'</textarea>';
      else if(!Array.isArray(v)&&String(v).length>30)h+=label+'<textarea data-k="'+q(k)+'" rows="4">'+q(v)+'</textarea>';
      else h+=label+'<input data-k="'+q(k)+'" value="'+q(v)+'">'}
  }
  panel.innerHTML=h?h+'<div><button class="btn tonal" id="reset">Kembalikan nilai dari kode</button></div>':'<p style="color:var(--mut)">Kode ini belum punya const props.</p>';
  panel.pr=pr
}
panel.addEventListener('change',e=>{const t=e.target,pr=panel.pr,o=ov();
  if(t.dataset.fx){const l=pr.soundEffects;l[t.dataset.fx][t.dataset.f]=t.dataset.f==='at'?+t.value:t.value;o.soundEffects=l}
  else{const k=t.dataset.k,v=pr[k];o[k]=t.type==='checkbox'?t.checked:t.type==='number'?+t.value:Array.isArray(v)?typeof v[0]==='number'?t.value.split(/[,\n]/).map(x=>+x||0):t.value.split('\n').map(x=>x.trim()).filter(Boolean):t.value;pr[k]=o[k]}
  touch();later()});
panel.addEventListener('click',e=>{if(e.target.id==='reset'){P().overs={};touch();check()}});
const ratioText=(w,h)=>{let a=w,b=h;while(b)[a,b]=[b,a%b];return w/a+':'+h/a};
check=async()=>{
  const p=P();if(!p)return {error:'Belum ada proyek'};
  const r=await call('load',{code:p.code,base:settings(),aspect:p.aspect||'',over:ov()});
  $('fname').textContent=r.error||r.warnings||('✓ '+(p.file||ENG[p.engine]));$('fname').style.color=r.error?'var(--pri)':'';
  if(r.error)return r;
  const c=r.config,s=JSON.stringify([p.id,c.fps,c.duration]);if(s!==lastCfg){lastCfg=s;if(c.fps)choose(1,String(c.fps))}
  const {width:w,height:h,duration:d}=r.cfg;p.wide=w>h;p.meta=ratioText(w,h)+' · '+d+' dtk';$('ratio').textContent=ratioText(w,h);
  $('extra').innerHTML=(r.props.media||[]).map(n=>'<button class="btn tonal" data-img="'+esc(n)+'">'+icon('up','s')+esc(n)+'</button>').join('')+'<button class="btn tonal" data-img="">'+icon('wave','s')+(hasAudio?'Ganti Audio':'Upload Audio')+'</button>';
  form(r.props);return r
};
render=async()=>{
  if(busy){call('cancel');return}
  busy=true;gen++;$('go').textContent='Batalkan render';$('rinfo').textContent='Menyiapkan…';
  let r=await check();
  if(!r.error){const s=settings();r=await call('render',{cfg:{...r.cfg,fps:s.fps,duration:val(3)==='Kustom'?+range.value:r.cfg.duration},scale:outScale(),format:val(2),hw:$$('.sw')[0].classList.contains('on'),notify:$$('.sw')[1].classList.contains('on')})}
  busy=false;touch();$('go').textContent='Render ulang';$('rinfo').textContent=r.error||'Tersimpan di '+r.folder;toast(r.error||'Render selesai')
};
// ---- upload: format per engine
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  const ext=f.name.split('.').pop().toLowerCase();
  if(!['tsx','ts','js'].includes(ext)||f.size>200000)return toast('Pakai .tsx (Remotion), .ts (Motion Canvas), atau .js (Framer/Three.js)');
  const t=await f.text(),found=/makeScene2D/.test(t)?'canvas':/useCurrentFrame|AbsoluteFill/.test(t)?'remotion':/<motion\./.test(t)?'motion':/THREE\./.test(t)?'three':'plain';
  const need={canvas:'ts',remotion:'tsx'}[found]||'js';
  if(ext!==need)return toast('Kode '+ENG[found]+' harus berformat .'+need);
  add({id:nextId++,name:f.name.replace(/\.\w+$/,''),engine:found,code:t,wide:false,file:f.name});toast(f.name+' berhasil diupload')};
// ---- rename & tur
const oldList=list;list=()=>{oldList();for(const p of projects){const row=document.querySelector('[data-row="'+p.id+'"]');if(!row)continue;
  row.querySelector('small').textContent=ENG[p.engine]+(p.meta?' · '+p.meta:'');
  const b=document.createElement('button');b.className='ib';b.setAttribute('aria-label','Ganti nama');b.textContent='✎';b.onclick=()=>rename(p);row.querySelector('[data-del]').before(b)}};
function rename(p){const d=document.createElement('div');d.id='ren';d.style.cssText='position:fixed;inset:0;z-index:99;background:#0009;display:grid;place-items:center;padding:24px';
  d.innerHTML='<div style="background:var(--s1);color:var(--tx);border-radius:28px;padding:20px;width:100%;max-width:340px"><b>Ganti nama proyek</b><input maxlength="60" style="margin:14px 0"><button class="btn">Simpan</button> <button class="btn tonal">Batal</button></div>';
  document.body.appendChild(d);const i=d.querySelector('input'),[ok,no]=d.querySelectorAll('button');i.value=p.name;i.focus();
  ok.onclick=()=>{p.name=i.value.trim()||p.name;d.remove();list();bar()};no.onclick=()=>d.remove()}
const oldBack=window.back;window.back=()=>{const d=$('ren');if(d){d.remove();return true}return oldBack()};
const w=document.querySelector('[data-act="welcome"]'),tr=w.cloneNode(true);tr.dataset.act='tour';tr.querySelector('.t').innerHTML='Mulai tur fitur<small>Panduan singkat tiap tombol</small>';w.after(tr);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.act==='tour'){go('home');tour(0)}if(b.id==='renderBtn')markAspect()});
markAspect();list();load();
