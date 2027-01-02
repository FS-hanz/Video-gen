const detectKind=t=>{const f=m=>new RegExp('(from|import)\\s*["\']'+m).test(t);
  return f('@motion-canvas/')?'canvas':f('(framer-motion|motion/react)')?'motion':f('remotion')?'remotion':f('gsap')?'gsap':f('three')?'three':
  /makeScene2D/.test(t)?'canvas':/<motion\./.test(t)?'motion':/registerRoot|useCurrentFrame|AbsoluteFill/.test(t)?'remotion':/gsap\./.test(t)?'gsap':/THREE\./.test(t)?'three':'plain'};
$('file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  if(!/\.(jsx?|tsx?)$/i.test(f.name)||f.size>200000)return toast('Pakai file .js/.jsx/.ts/.tsx, maksimal 200 KB');
  const t=await f.text(),k=detectKind(t);add({id:nextId++,name:f.name.replace(/\.\w+$/,''),engine:k,code:t,wide:false,file:f.name});toast('Terdeteksi: '+ENG[k])};
ENG.gsap='GSAP';
CODE.gsap=String.raw`import gsap from "gsap";

export const config = { aspect: "9:16", fps: 30, duration: 8 };
export const props = { judul: "FLASH SALE", diskon: "50%", ajakan: "Belanja sekarang", warna: "#ffcc00", latar: "#14213d",
  soundEffects: [{ type: "boom", at: 0.9 }, { type: "coin", at: 1.5 }, { type: "pop", at: 2.4 }] };
let s;

export function setup({ tl }) {
  s = { judul: -700, badge: 0, putar: -3, tombol: 0, sinar: 0 };
  tl.to(s, { judul: 0, duration: 1.2, ease: "bounce.out" })
    .to(s, { badge: 1, putar: 0, duration: 1, ease: "back.out(2)" }, 0.9)
    .to(s, { tombol: 1, duration: 1, ease: "elastic.out(1,0.5)" }, 2.3)
    .to(s, { sinar: 6.28, duration: 8, ease: "none" }, 0);
}

export function render(ctx, { width, height }) {
  const k = Math.min(width / 720, height / 1280);
  ctx.fillStyle = props.latar;
  ctx.fillRect(0, 0, width, height);
  ctx.translate(width / 2, height / 2);
  ctx.scale(k, k);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 1500, s.sinar + i * 0.524, s.sinar + i * 0.524 + 0.26);
    ctx.fill();
  }
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 110px sans-serif";
  ctx.fillText(props.judul, 0, -390 + s.judul);
  ctx.save();
  ctx.rotate(s.putar);
  ctx.scale(s.badge, s.badge);
  ctx.fillStyle = props.warna;
  ctx.beginPath();
  ctx.arc(0, 0, 250, 0, 6.29);
  ctx.fill();
  ctx.fillStyle = props.latar;
  ctx.font = "900 220px sans-serif";
  ctx.fillText(props.diskon, 0, 10);
  ctx.restore();
  ctx.scale(s.tombol, s.tombol);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(-250, 360, 500, 120, 60);
  ctx.fill();
  ctx.fillStyle = props.latar;
  ctx.font = "800 44px sans-serif";
  ctx.fillText(props.ajakan, 0, 420);
}`;
const feat=[...document.querySelectorAll('.feat small')][0];if(feat)feat.textContent='Remotion, Framer Motion, Motion Canvas, Three.js, GSAP';
const css10=document.createElement('style');css10.textContent='#props textarea{width:100%;min-height:96px;padding:12px;border-radius:12px;border:0;background:var(--s2);color:var(--tx);font:inherit;line-height:1.5;resize:vertical;margin-bottom:10px}#props .colbtn{display:flex;gap:10px;align-items:center;width:100%;min-height:48px;padding:8px;border-radius:12px;background:var(--s2);margin-bottom:10px}#props .colbtn i{flex:1;height:30px;border-radius:8px}.editor.bungkus .ln{display:none}.editor.bungkus .wrap pre,.editor.bungkus .wrap textarea{white-space:pre-wrap;overflow-wrap:anywhere}.vol{display:block;padding:12px 16px}.vol input{width:100%}#cp{position:fixed;inset:0;z-index:99;background:#000b;display:grid;place-items:center;padding:16px}#cp>div{background:var(--s1);color:var(--tx);border-radius:24px;padding:16px;width:100%;max-width:360px;max-height:92vh;overflow:auto}#cp .area{position:relative;height:170px;border-radius:12px;overflow:hidden;touch-action:none}#cp .area *{position:absolute;inset:0;pointer-events:none}#cp .dot{inset:auto;width:18px;height:18px;margin:-9px;border:3px solid #fff;border-radius:50%;box-shadow:0 0 3px #000}#cp input{background:var(--s2);color:var(--tx);border-radius:8px;padding:6px;width:100%;min-width:0;border:0}#cp input[type=range]{padding:0;background:none;margin:10px 0}#cp .g{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin:8px 0}#cp .g button{aspect-ratio:1;border-radius:8px;border:1px solid #8886}#cp .io{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:6px}';document.head.appendChild(css10);
// ---- bungkus teks
const wbtn=document.createElement('button');wbtn.className='btn tonal';document.querySelector('.tools').appendChild(wbtn);
const setWrap=on=>{$('edbox').classList.toggle('bungkus',on);$('src').wrap=on?'soft':'off';wbtn.textContent='Bungkus teks: '+(on?'On':'Off');localStorage.cmwrap=on?1:'';sync()};
wbtn.onclick=()=>setWrap(!localStorage.cmwrap);setWrap(!!localStorage.cmwrap);
// ---- pemilih warna
const store=k=>{try{return JSON.parse(localStorage[k])||[]}catch(e){return []}};
const SW=['#00f5d4','#000000','#43bfa8','#95e06c','#ffd166','#f4845f','#e0658a','#8c7ed6','#4ea8de','#55c57a','#f0c419','#f98a36','#f45b5b','#c13c87','#565e9c','#ffffff','#ffc2c2','#ffe7ac','#b7e4ff','#bff5c0','#e6c9f7','#39ff14','#ff2fb9','#9b4dff','#d6d6d6','#999999','#4a4a4a'];
function pickColor(start,alpha,done){
  let h=0,s=1,v=1,a=1;const d=document.createElement('div');d.id='cp';
  const rgb=()=>[5,3,1].map(n=>{const k=(n+h/60)%6;return Math.round(255*(v-v*s*Math.max(0,Math.min(k,4-k,1))))});
  const hx=x=>Math.round(x).toString(16).padStart(2,'0'),hex=()=>'#'+rgb().map(hx).join('')+(alpha&&a<1?hx(a*255):'');
  const set=c=>{const m=/^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(c);if(!m)return;const [r,g,b]=[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)/255),M=Math.max(r,g,b),n=M-Math.min(r,g,b);
    h=!n?0:60*(M===r?((g-b)/n+6)%6:M===g?(b-r)/n+2:(r-g)/n+4);s=M?n/M:0;v=M;a=m[2]?parseInt(m[2],16)/255:1;draw()};
  const sw=l=>'<div class="g">'+l.map(c=>'<button data-c="'+c+'" style="background:'+c+'"></button>').join('')+'</div>';
  const recent=store('cmrecent'),pal=store('cmpal');
  d.innerHTML='<div><div class="area"><div style="background:linear-gradient(90deg,red,#ff0,lime,cyan,blue,magenta,red)"></div><div class="white" style="background:#fff"></div><div style="background:linear-gradient(transparent,#000)"></div><span class="dot" style="position:absolute"></span></div><small>Kepekatan</small><input type="range" class="sat" max="100">'+(alpha?'<small>Opacity</small><input type="range" class="al" max="100">':'')+'<div class="io"><input class="hex" aria-label="Hex"><input type="number" class="c0" aria-label="R"><input type="number" class="c1" aria-label="G"><input type="number" class="c2" aria-label="B"></div>'+(recent.length?'<small>Terakhir dipakai</small>'+sw(recent):'')+'<small>Swatches</small>'+sw(SW)+(pal.length?'<small>Palet saya</small>'+sw(pal):'')+'<div style="display:flex;gap:8px;margin-top:8px"><button class="btn tonal x">Batal</button><button class="btn tonal add">+ Palet</button><button class="btn ok" style="flex:1">Pilih</button></div></div>';
  document.body.appendChild(d);const q=c=>d.querySelector(c),area=q('.area'),dot=q('.dot');
  function draw(){dot.style.left=h/3.6+'%';dot.style.top=(1-v)*100+'%';dot.style.background=hex();q('.white').style.opacity=1-s;q('.sat').value=s*100;if(alpha)q('.al').value=a*100;q('.hex').value=hex();rgb().forEach((x,i)=>q('.c'+i).value=x);q('.ok').style.boxShadow='inset 0 -6px 0 '+hex()}
  const move=e=>{const r=area.getBoundingClientRect();h=clamp01((e.clientX-r.left)/r.width)*359.9;v=1-clamp01((e.clientY-r.top)/r.height);draw()},clamp01=x=>Math.max(0,Math.min(1,x));
  area.onpointerdown=e=>{area.setPointerCapture(e.pointerId);move(e);area.onpointermove=move};area.onpointerup=area.onpointercancel=()=>area.onpointermove=null;
  d.addEventListener('input',e=>{const t=e.target;if(t.matches('.sat')){s=t.value/100;draw()}else if(t.matches('.al')){a=t.value/100;draw()}});
  d.addEventListener('change',e=>{const t=e.target;if(t.matches('.hex'))set(t.value);else if(t.type==='number')set('#'+[0,1,2].map(i=>hx(Math.max(0,Math.min(255,+q('.c'+i).value)))).join(''))});
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c)set(b.dataset.c);else if(b.matches('.x'))d.remove();else if(b.matches('.add')){localStorage.cmpal=JSON.stringify([hex(),...pal.filter(c=>c!==hex())].slice(0,16));toast('Masuk palet')}else{localStorage.cmrecent=JSON.stringify([hex(),...recent.filter(c=>c!==hex())].slice(0,8));done(hex());d.remove()}};
  set(start)
}
panel.addEventListener('click',e=>{const b=e.target.closest('[data-color]');if(!b)return;const k=b.dataset.color;
  pickColor(panel.pr[k],P().engine!=='three',c=>{ov()[k]=c;panel.pr[k]=c;b.querySelector('i').style.background=c;touch();later()})});
// ---- volume & dukungan
const head=$$('.sw')[2].closest('.row'),vbox=document.createElement('div');
vbox.innerHTML=['Volume sound effect','Volume audio upload'].map((t,i)=>'<label class="vol">'+t+': <b></b>%<input type="range" min="0" max="100" value="'+(localStorage['cmvol'+i]??100)+'"></label>').join('')+'<small class="vol">Berlaku pada hasil render. Preview tanpa suara.</small>';head.after(vbox);
const vols=[...vbox.querySelectorAll('input')];window.vol=i=>+vols[i].value;
vols.forEach((x,i)=>{const show=()=>{x.parentElement.querySelector('b').textContent=x.value;localStorage['cmvol'+i]=x.value};x.oninput=show;show()});
const help=document.querySelector('[data-act="tour"]'),tk=help.cloneNode(true);tk.dataset.act='trakteer';tk.querySelector('.t').innerHTML='Trakteer cendol<small>Membuka trakteer.id/Frhanz di browser</small>';help.after(tk);
tk.onclick=()=>Native.call(0,'link','{}');
const back10=window.back;window.back=()=>{const d=$('cp');if(d){d.remove();return true}return back10()};
