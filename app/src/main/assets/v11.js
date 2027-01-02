// ---- bar editor: hanya pesan error + bungkus teks
const css11=document.createElement('style');css11.textContent=`#upBtn,.tools #extra{display:none!important}.tools{justify-content:space-between}.tools .fname{flex:1;min-width:0;white-space:normal;overflow:hidden;max-height:3.6em}
.editor.bungkus .ln{display:block}#live{display:block;margin:12px auto 0;max-height:190px;max-width:100%;border-radius:12px;animation:pop .3s ease}#live:not([src]){display:none}
.vol{padding:8px 0!important}
@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}@keyframes pop{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:none}}
.screen.on .proj,.screen.on .set-card>*{animation:rise .4s both cubic-bezier(.2,.8,.2,1)}.proj:nth-child(2){animation-delay:.07s!important}.proj:nth-child(3){animation-delay:.14s!important}.proj:nth-child(n+4){animation-delay:.2s!important}
#cp>div,#pickP>div,#ren>div{animation:pop .22s cubic-bezier(.2,.8,.2,1)}#pickP [data-pick]{animation:rise .3s both}#props>*{animation:rise .3s both}#cp .mypal button{animation:pop .25s}
button:not(.sw):active{transform:scale(.96)}button{transition:transform .12s,background-color .2s}
.thumb .ic{width:28px;height:28px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;document.head.appendChild(css11);
// ---- nomor baris saat teks dibungkus
const mirror=document.createElement('div');mirror.style.cssText='position:absolute;visibility:hidden;left:0;top:0;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:2';document.querySelector('.editor .wrap').appendChild(mirror);
function numbers(){const lines=$('src').value.split('\n'),ln=$('ln'),w=$('src').clientWidth-16;
  if(!localStorage.cmwrap||w<=0){ln.textContent=lines.map((_,i)=>i+1).join('\n');return}
  mirror.style.width=w+'px';mirror.innerHTML=lines.map(l=>'<div>'+(esc(l)||' ')+'</div>').join('');
  ln.innerHTML=[...mirror.children].map((d,i)=>'<div style="height:'+d.offsetHeight+'px">'+(i+1)+'</div>').join('');mirror.innerHTML=''}
const redraw=()=>{numbers();sync()};
const oh=highlight;highlight=()=>{oh();redraw()};
wbtn.addEventListener('click',redraw);addEventListener('resize',redraw);
const og=go;go=id=>{og(id);if(id==='editor')setTimeout(redraw,60)};
// ---- tab Editor dari Beranda: pilih proyek
window.addEventListener('click',e=>{if(!e.target.closest?.('[data-go="editor"]')||screen!=='home'||!projects.length||step>=0)return;
  e.stopPropagation();const d=document.createElement('div');d.id='pickP';d.style.cssText='position:fixed;inset:0;z-index:98;background:#0009;display:grid;place-items:center;padding:24px';
  d.innerHTML='<div style="background:var(--s1);color:var(--tx);border-radius:28px;padding:20px;width:100%;max-width:340px;max-height:80vh;overflow:auto"><b>Pilih proyek untuk diedit</b>'+projects.map(p=>'<button class="btn tonal" data-pick="'+p.id+'" style="width:100%;margin-top:10px">'+esc(p.name)+'</button>').join('')+'<button class="btn" data-pick="" style="width:100%;margin-top:16px">Batal</button></div>';
  document.body.appendChild(d);d.onclick=ev=>{const c=ev.target.closest('[data-pick]');if(!c&&ev.target!==d)return;d.remove();if(!c?.dataset.pick)return;cur=+c.dataset.pick;list();load();go('editor')}},true);
// ---- thumbnail sesuai engine
const EIC={remotion:'atom',motion:'wave',canvas:'shape',three:'chip',gsap:'spark',plain:'code'};
const ol=list;list=()=>{ol();for(const p of projects){const t=document.querySelector('[data-row="'+p.id+'"] .thumb');if(t)t.innerHTML=icon(EIC[p.engine]||'code')}};
// ---- props langsung diterapkan
const live=document.createElement('img');live.id='live';live.alt='Pratinjau props';
const audioBtn=document.createElement('button');audioBtn.className='btn tonal';audioBtn.dataset.img='';audioBtn.style.marginTop='12px';
panel.addEventListener('input',e=>{if(e.target.matches('textarea,input:not([type=checkbox])'))e.target.dispatchEvent(new Event('change',{bubbles:true}))});
panel.addEventListener('click',e=>{if(e.target.id==='reset'){e.target.blur();live.removeAttribute('src')}},true);
const oc11=check;check=async()=>{const r=await oc11();if(!r)return r;
  if(!r.error&&!r.warnings)$('fname').textContent='';
  audioBtn.textContent=hasAudio?'Ganti Audio':'Upload Audio';panel.prepend(live,audioBtn);
  if(!r.error&&!panel.hidden&&screen==='editor'&&!busy){const d=await call('thumb',{f:Math.floor(r.cfg.fps*r.cfg.duration*.4)});if(d.url)live.src=d.url}
  return r};
// ---- tur sesuai fitur sekarang
STEPS[0][3]='Mulai dari contoh Remotion, Framer Motion, Motion Canvas, Three.js, atau GSAP.';
STEPS[1][3]='Buka, ganti nama, atau hapus proyek.';
STEPS[2]=['home','[data-act="upload"]','Upload file kode','Ambil file .js, .jsx, .ts, atau .tsx. Engine dikenali otomatis.'];
STEPS[3][3]='Tulis kode di sini. Tab Props untuk mengubah teks, warna, gambar, dan audio.';
// ---- tentang aplikasi
const th=document.querySelector('[data-act="tour"]'),card=th.parentElement,head11=card.previousElementSibling.cloneNode(true),box=card.cloneNode(false);
const mkRow=(ic,act,html)=>{const r=th.cloneNode(true);r.dataset.act=act;r.querySelector('use').setAttribute('href','#'+ic);r.querySelector('.t').innerHTML=html;r.querySelector('.t small').style.whiteSpace='normal';box.appendChild(r);return r};
head11.textContent='Tentang aplikasi';
const about=mkRow('code','about','CodeMotion<small>Membuat video dari kode langsung di HP: Remotion, Framer Motion, Motion Canvas, Three.js, dan GSAP.</small>');
const ver=mkRow('spark','about','Versi<small>…</small>');
mkRow('share','trakteer','Trakteer cendol<small>Membuka trakteer.id/Frhanz di browser</small>').onclick=()=>Native.call(0,'link','{}');
card.after(head11,box);
call('version').then(r=>ver.querySelector('small').textContent=(r.v||'2.1')+' · Baru: pilih proyek dari tab Editor, props langsung diterapkan, volume sampai 200%, ikon engine.');
list();redraw();
