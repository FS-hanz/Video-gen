let seq=0;const waits={};
const call=(cmd,arg={})=>new Promise(r=>{waits[++seq]=r;Native.call(seq,cmd,JSON.stringify(arg))});
window.reply=(id,d)=>{waits[id]?.(d);delete waits[id]};
ENG.three='Three.js 3D';ENG.plain='Canvas';
let dirty=true,gen=0,frames=[],rate=15,busy=false,note='';
const picks=()=>$$('#renderSheet .pick');
const val=i=>picks()[i].querySelector('.on').textContent;
let auto=5,lastCfg='';
function settings(){const w=P()?.wide;
  return {width:w?1280:720,height:w?720:1280,fps:parseInt(val(1)),duration:val(3)==='Kustom'?+range.value:auto}}
const outScale=()=>val(0)==='4K'?2160:parseInt(val(0))||0;
function choose(i,label){const s=picks()[i];let b=[...s.children].find(x=>parseInt(x.textContent)===parseInt(label)&&x.textContent.includes('×')===label.includes('×'));
  if(!b||label.includes('×')){b=b&&b.textContent===label?b:s.appendChild(document.createElement('button'));b.textContent=label}
  [...s.children].forEach(x=>x.classList.toggle('on',x===b))}
function touch(){dirty=true;gen++;frames=[]}
async function check(){
  const p=P();if(!p)return {error:'Belum ada proyek'};
  const r=await call('load',{code:p.code,base:settings()});
  $('fname').textContent=r.error||r.warnings||('✓ '+(p.file||ENG[p.engine])+' siap');$('fname').style.color=r.error?'var(--pri)':'';
  if(r.error)return r;
  const c=r.config;auto=c.duration||5;
  if(JSON.stringify(c)!==lastCfg){lastCfg=JSON.stringify(c);if(c.fps)choose(1,String(c.fps))}
  const names=r.props.media||[];
  $('extra').innerHTML=names.map(n=>`<button class="btn tonal" data-img="${esc(n)}">${icon('up','s')}${esc(n)}</button>`).join('')+`<button class="btn tonal" data-img="">${icon('wave','s')}Audio</button>`;
  const items=[...names,...(r.props.soundEffects||[]).map(e=>e.type)];
  if(items.length)document.querySelector('.track').innerHTML=items.map(x=>`<i style="flex:1">${esc(String(x))}</i>`).join('');
  return r
}
function message(t){const c=$('cv'),g=c.getContext('2d');g.fillStyle='#05060a';g.fillRect(0,0,c.width,c.height);g.fillStyle='#fff';g.textAlign='center';g.font=`600 ${c.width/18}px sans-serif`;g.fillText(t,c.width/2,c.height/2)}
async function prepare(){
  dirty=false;const g=++gen;frames=[];message('Memuat…');
  const r=await check();if(g!==gen)return;if(r.error){message('Kode error, lihat tab Editor');toast(r.error);return}
  rate=Math.min(r.cfg.fps,15);const full=val(3)==='Kustom'?+range.value:r.cfg.duration;tip.textContent='Preview hanya '+Math.min(full,10)+' dtk pertama, '+rate+' fps, tanpa suara agar hemat memori HP. Ini bukan bug: hasil render tetap '+full+' dtk penuh.';const n=rate*Math.min(r.cfg.duration,10),list=[];$('seek').max=n-1;
  for(let i=0;i<n;i++){
    const d=await call('thumb',{f:Math.floor(i*r.cfg.fps/rate)});if(g!==gen)return;
    if(d.error){message('Preview gagal');toast(d.error);return}
    const im=new Image();im.src=d.url;await im.decode();if(g!==gen)return;list.push(im);
    const c=$('cv');if(!i){c.width=im.width;c.height=im.height}
    c.getContext('2d').drawImage(im,0,0);$('fr').textContent=Math.round((i+1)/n*100)+'%'
  }
  frames=list;frame=0;playing=true;$('playIc').setAttribute('href','#pause')
}
draw=()=>{const im=frames[frame|0];if(!im)return;$('cv').getContext('2d').drawImage(im,0,0);$('seek').value=frame|0;$('fr').textContent=(frame|0)+1+'/'+frames.length};
loop=now=>{const d=Math.min(.1,(now-prev)/1000);prev=now;
  if(screen==='preview'&&P()&&!busy){if(dirty)prepare();else if(frames.length){if(playing)frame=(frame+d*rate)%frames.length;draw()}}
  requestAnimationFrame(loop)};
let timer;const later=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!busy&&P())check()},700)};
const oldLoad=load;load=()=>{touch();oldLoad();later()};
$('src').addEventListener('input',()=>{touch();later()});
$('ratio').addEventListener('click',()=>touch());
render=async()=>{
  if(busy){call('cancel');return}
  busy=true;gen++;$('go').textContent='Batalkan render';$('rinfo').textContent='Menyiapkan…';
  let r=await check();
  if(!r.error)r=await call('render',{cfg:settings(),scale:outScale(),format:val(2),hw:$$('.sw')[0].classList.contains('on'),notify:$$('.sw')[1].classList.contains('on')});
  busy=false;touch();$('go').textContent='Render ulang';$('rinfo').textContent=r.error||'Tersimpan di '+r.folder;toast(r.error||'Render selesai')
};
window.progress=t=>{$('rinfo').textContent=t;const m=/(\d+)\/(\d+)/.exec(t);if(m){const n=Math.round(m[1]/m[2]*100);$('ring').style.setProperty('--p',n+'%');$('pct').textContent=n+'%'}};
let target='';const picker=Object.assign(document.createElement('input'),{type:'file',hidden:true});document.body.appendChild(picker);
picker.onchange=()=>{const f=picker.files[0];picker.value='';if(!f)return;if(f.size>3e7)return toast('File maksimal 30 MB');
  const rd=new FileReader();rd.onload=async()=>{await call(target?'image':'audio',{name:target,data:rd.result});toast(f.name+' diupload');touch();later()};rd.readAsDataURL(f)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.img!==undefined){target=b.dataset.img;picker.accept=target?'image/*':'audio/*';picker.click()}
  if(b.id==='renderBtn'&&!busy){$('go').textContent='Mulai render';$('rinfo').textContent='Siap dirender';check()}
  if(b.closest('.pick'))touch();
  if(b.dataset.mode||b.classList.contains('flip'))Native.call(0,'theme',JSON.stringify({light:document.documentElement.dataset.theme==='light'}))});
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  if(!/\.(jsx?|tsx?|mjs|txt)$/i.test(f.name)||f.size>200000)return toast('File harus .js/.jsx/.ts/.tsx, maksimal 200 KB');
  const t=await f.text(),eng=/makeScene2D/.test(t)?'canvas':/<motion\./.test(t)?'motion':/THREE\./.test(t)?'three':/useCurrentFrame|AbsoluteFill/.test(t)?'remotion':'plain';
  add({id:nextId++,name:f.name.replace(/\.\w+$/,''),engine:eng,code:t,wide:false,file:f.name});toast(f.name+' berhasil diupload')};
window.back=()=>{if(step>=0){tour(-1);return true}if(document.querySelector('.dlg.on,.sheet.on')){closeDlg();sheet();return true}if($('welcome').classList.contains('on')){$('welcome').classList.remove('on');return true}if(screen!=='home'){go('home');return true}return false};
$$('.sw')[0].classList.remove('on');
CODE.remotion=String.raw`const config = { width: 720, height: 1280, fps: 30, duration: 6 };
const props = { soundEffects: [{ type: "whoosh", at: 0.1 }, { type: "coin", at: 1.5 }] };
export const Intro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = ["MIMPI", "BESAR", "MULAI", "KECIL"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg,#2b0a57,#b5179e,#ff9e00)", justifyContent: "center", padding: 60, fontFamily: "serif" }}>
      {[0, 1, 2, 3, 4, 5].map(i => <div key={i} style={{ position: "absolute", width: 90 + i * 40, height: 90 + i * 40, borderRadius: 999, border: "3px solid rgba(255,255,255,.25)", left: (i * 137) % 600, top: ((i * 251 + frame * (2 + i)) % 1500) - 200 }} />)}
      {words.map((w, i) => {
        const s = spring({ frame: frame - i * 12, fps, config: { damping: 12 } });
        return <div key={w} style={{ fontSize: 150, fontWeight: 900, color: i % 2 ? "#fff3b0" : "#ffffff", opacity: Math.min(1, s), transform: "translateX(" + (1 - s) * -400 + "px)" }}>{w}</div>;
      })}
    </AbsoluteFill>
  );
};`;
CODE.motion=String.raw`const config = { width: 720, height: 1280, fps: 30, duration: 5 };
const props = { soundEffects: [{ type: "pop", at: 0.4 }, { type: "click", at: 1.4 }] };
export default function Promo() {
  return (
    <div style={{ width: "100%", height: "100%", background: "#f4efe6", position: "relative", overflow: "hidden", fontFamily: "sans-serif" }}>
      <motion.div style={{ position: "absolute", left: 110, top: 220, width: 500, height: 500, background: "#1d3557" }}
        initial={{ scale: 0, rotate: -90, borderRadius: 250 }} animate={{ scale: 1, rotate: 0, borderRadius: 48 }} transition={{ type: "spring" }} />
      <motion.div style={{ position: "absolute", left: 210, top: 320, width: 300, height: 300, borderRadius: 150, background: "#e63946" }}
        animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
      <motion.h1 style={{ position: "absolute", top: 780, width: "100%", textAlign: "center", fontSize: 92, color: "#1d3557" }}
        initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>KOPI PAGI</motion.h1>
      <motion.div style={{ position: "absolute", top: 960, left: 160, width: 400, padding: "26px 0", borderRadius: 60, background: "#2a9d8f", color: "#fff", textAlign: "center", fontSize: 44 }}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 1.4 }}>Pesan sekarang</motion.div>
    </div>
  );
}`;
CODE.canvas=String.raw`const config = { width: 720, height: 1280, fps: 30, duration: 5 };
const props = { soundEffects: [{ type: "beep", at: 1 }, { type: "coin", at: 2.6 }] };
export default makeScene2D(function* (view) {
  view.fill("#04211c");
  const bars = [];
  const heights = [220, 420, 150, 520, 320, 600];
  for (let i = 0; i < 6; i++) {
    const bar = <Rect x={-260 + i * 104} y={250} width={76} height={12} radius={16} fill="#2ee6a6" />;
    bars.push(bar);
    view.add(bar);
  }
  const title = <Txt text="PENJUALAN" y={-480} fontSize={90} fill="#eafff6" opacity={0} />;
  const dot = <Circle y={-320} size={0} fill="#ffd166" />;
  view.add([title, dot]);
  yield* all(title.opacity(1, 0.6), dot.size(90, 0.6));
  yield* all(...bars.map((b, i) => chain(waitFor(i * 0.12), all(b.height(heights[i], 0.8), b.y(256 - heights[i] / 2, 0.8)))));
  yield* all(bars[5].fill("#ff6b6b", 0.5), dot.x(260, 0.5), title.scale(1.15, 0.5));
});`;
CODE.three=String.raw`const config = { width: 720, height: 1280, fps: 30, duration: 8 };
const props = { soundEffects: [{ type: "boom", at: 0 }] };
let knot, ring, stars;
function setup({ scene, camera }) {
  scene.background = new THREE.Color(0x050a24);
  camera.position.z = 9;
  knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.2, 0.38, 180, 32), new THREE.MeshStandardMaterial({ color: 0x00d4ff, metalness: 0.7, roughness: 0.2 }));
  ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.04, 16, 120), new THREE.MeshBasicMaterial({ color: 0xff3df5 }));
  const points = [];
  for (let i = 0; i < 900; i++) points.push(new THREE.Vector3(Math.sin(i * 12.9) * 14, Math.sin(i * 78.2) * 14, Math.sin(i * 37.7) * 10 - 6));
  stars = new THREE.Points(new THREE.BufferGeometry().setFromPoints(points), new THREE.PointsMaterial({ color: 0xffffff, size: 0.06 }));
  const a = new THREE.PointLight(0xff3df5, 60), b = new THREE.PointLight(0xffd000, 60);
  a.position.set(3, 3, 3);
  b.position.set(-3, -2, 3);
  scene.add(knot, ring, stars, a, b, new THREE.AmbientLight(0xffffff, 0.4));
}
function animate({ time, camera }) {
  knot.rotation.set(time * 0.7, time, 0);
  ring.rotation.set(time * 1.3, time * 0.4, 0);
  stars.rotation.y = time * 0.08;
  camera.position.z = 9 - Math.sin(time * 0.8);
}`;
// ---- opsi render
const opts=(i,list)=>{picks()[i].innerHTML=list.map((t,n)=>'<button'+(n?'':' class="on"')+'>'+t+'</button>').join('');picks()[i].style.flexWrap='wrap'};
opts(0,['Ikuti kode','144p','240p','360p','480p','520p','720p','1080p','4K']);
opts(3,['Ikuti kode','Kustom']);
const dur=document.createElement('div');dur.innerHTML='<input type="range" min="1" max="300" value="15" style="width:100%"><small></small>';picks()[3].after(dur);
const range=dur.querySelector('input');
const durText=()=>dur.querySelector('small').textContent=val(3)==='Kustom'?'Durasi: '+range.value+' dtk (geser, maks 300)':'Durasi mengikuti config di kode (tanpa config: 5 dtk)';
range.oninput=()=>{[...picks()[3].children].forEach((b,n)=>b.classList.toggle('on',n===1));durText();touch()};
document.addEventListener('click',e=>{if(e.target.closest('.pick'))durText()});durText();
const tip=document.createElement('small');tip.style.cssText='display:block;text-align:center;opacity:.75;padding:6px 16px';$('seek').parentElement.after(tip);
let saved={};try{saved=JSON.parse(localStorage.cm||'{}')}catch(e){}
start(saved);
Native.call(0,'theme',JSON.stringify({light:document.documentElement.dataset.theme==='light'}));
setInterval(()=>{try{localStorage.cm=JSON.stringify({projects,cur,nextId,mode,screen:'home'})}catch(e){}},1500);
