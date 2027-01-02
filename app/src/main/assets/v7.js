// penomoran proyek mulai dari angka terkecil yang kosong
const oldAdd=add;add=p=>{if(p.name===ENG[p.engine]+' '+p.id){let n=1;while(projects.some(x=>x.name===ENG[p.engine]+' '+n))n++;p.name=ENG[p.engine]+' '+n}oldAdd(p)};
const css7=document.createElement('style');css7.textContent='#renderSheet .seg{height:48px;flex:none;overflow-x:auto;overflow-y:hidden;flex-wrap:nowrap!important}#renderSheet .seg button{flex:1 0 104px;height:40px;overflow:hidden;position:relative}#props select,#props input{margin-bottom:10px}#props label{margin-top:18px;margin-bottom:6px}#peek{display:block;margin:12px auto;max-width:100%;max-height:200px;border-radius:12px}#peek[hidden]{display:none}';document.head.appendChild(css7);
const btns=(list,on)=>list.map(t=>'<button'+(t===on?' class="on"':'')+'>'+t+'</button>').join('');
picks()[0].innerHTML=btns(['Ikuti kode','480p','720p','1080p','1440p','4K'],'Ikuti kode');
picks()[1].innerHTML=btns(['24','25','30','50','60'],'30');
picks()[2].innerHTML=btns(['MP4 (H.264)','WebM (VP9)','GIF'],'MP4 (H.264)');
const qual=document.createElement('div');qual.innerHTML='<div class="opt">Kualitas (CRF)</div><div class="seg">'+btns(['Low','Medium','High','Ultra'],'Medium')+'</div>';picks()[2].after(qual);
qual.onclick=e=>{const b=e.target.closest('button');if(b)[...b.parentElement.children].forEach(x=>x.classList.toggle('on',x===b))};
ASPECTS.splice(0,ASPECTS.length,'Ikuti kode','16:9','9:16','1:1','4:3','3:4','4:5','21:9');
picks()[4].innerHTML=btns(ASPECTS);markAspect();
$('ratio').onclick=()=>{const a=ASPECTS[(ASPECTS.indexOf(P()?.aspect||ASPECTS[0])+1)%ASPECTS.length];setAspect(a);toast('Rasio: '+a)};
// gambar: Upload -> Ganti
const uploaded=new Set();const po7=picker.onchange;picker.onchange=()=>{const f=picker.files[0];if(target&&f&&f.size<=3e7)uploaded.add(target);po7()};
const oc=check;check=async()=>{const r=await oc();$$('[data-img]').forEach(b=>{const n=b.dataset.img;if(n&&uploaded.has(n))b.textContent='Ganti '+n[0].toUpperCase()+n.slice(1)});return r};
// setelan
const rows=$$('.sw'),hwRow=rows[0].closest('.row'),nRow=rows[1].closest('.row');
hwRow.querySelector('small').textContent='Memakai chip video HP (MediaCodec) agar MP4 lebih cepat jadi. Ukuran dan kualitas bisa berbeda; jika gagal, otomatis pakai encoder biasa.';
const pRow=nRow.cloneNode(true);pRow.querySelector('.t').innerHTML='Kontrol render: pratinjau frame<small>Menampilkan 1 frame kecil tiap 2 detik video selama render. Matikan agar lebih ringan. Proses bisa dibatalkan kapan saja.</small>';nRow.after(pRow);
$$('.row small').forEach(s=>s.style.whiteSpace='normal');
try{JSON.parse(localStorage.cmsw).forEach((v,i)=>$$('.sw')[i].classList.toggle('on',v))}catch(e){}
document.addEventListener('click',e=>{if(e.target.closest('.sw'))setTimeout(()=>localStorage.cmsw=JSON.stringify($$('.sw').map(s=>s.classList.contains('on'))))});
const peekImg=document.createElement('img');peekImg.id='peek';peekImg.hidden=true;$('ring').before(peekImg);
window.showPeek=src=>{peekImg.src=src;peekImg.hidden=false};
let stopped=false;
render=async()=>{
  if(busy){stopped=true;call('cancel');$('rinfo').textContent='Membatalkan…';return}
  busy=true;stopped=false;gen++;peekImg.hidden=true;$('go').textContent='Batalkan render';$('rinfo').textContent='Menyiapkan…';
  let r=await check();
  if(stopped)r={error:'Render dibatalkan'};
  if(!r.error){const s=settings(),on=i=>$$('.sw')[i].classList.contains('on');
    r=await call('render',{cfg:{...r.cfg,fps:s.fps,duration:val(3)==='Kustom'?+range.value:r.cfg.duration,crf:{Low:30,Medium:23,High:19,Ultra:15}[qual.querySelector('.on').textContent]},scale:outScale(),format:val(2).split(' ')[0],hw:on(0),notify:on(1),peek:on(2),sfxVol:vol(0),audioVol:vol(1)})}
  busy=false;touch();$('go').textContent='Render ulang';$('rinfo').textContent=r.error||'Tersimpan di '+r.folder;toast(r.error||'Render selesai')
};
// Render dari Beranda: pilih proyek dulu
let picked=false;
window.addEventListener('click',e=>{const b=e.target.closest?.('#renderBtn');if(!b||picked||busy||screen!=='home'||!projects.length)return;
  e.stopPropagation();const d=document.createElement('div');d.id='pickP';d.style.cssText='position:fixed;inset:0;z-index:98;background:#0009;display:grid;place-items:center;padding:24px';
  d.innerHTML='<div style="background:var(--s1);color:var(--tx);border-radius:28px;padding:20px;width:100%;max-width:340px;max-height:80vh;overflow:auto"><b>Pilih proyek untuk dirender</b>'+projects.map(p=>'<button class="btn tonal" data-pick="'+p.id+'" style="width:100%;margin-top:10px">'+esc(p.name)+'</button>').join('')+'<button class="btn" data-pick="" style="width:100%;margin-top:16px">Batal</button></div>';
  document.body.appendChild(d);
  d.onclick=ev=>{const c=ev.target.closest('[data-pick]');if(!c&&ev.target!==d)return;d.remove();if(!c?.dataset.pick)return;cur=+c.dataset.pick;list();load();picked=true;b.click();picked=false}},true);
const back7=window.back;window.back=()=>{const d=$('pickP');if(d){d.remove();return true}return back7()};

// tombol play: id "play" bentrok dengan ikon, jadi diikat lewat kelasnya
document.querySelector('.ctrl button').onclick=()=>{playing=!playing;$('playIc').setAttribute('href',playing?'#pause':'#play')};
const css8=document.createElement('style');css8.textContent='.track{display:none!important}';document.head.appendChild(css8);

// peringatan video panjang untuk Remotion & Framer Motion
let lastDur=5,agreed=false;
const slowNote=document.createElement('p');slowNote.hidden=true;slowNote.style.cssText='margin:12px 0 0;padding:12px 14px;border-radius:16px;background:#5c3b00;color:#ffe2a8;font-size:13px;line-height:1.45';peekImg.before(slowNote);
const dur9=()=>val(3)==='Kustom'?+range.value:lastDur;
const slow=()=>['remotion','motion'].includes(P()?.engine)&&dur9()>30;
const slowText=()=>'Video '+dur9()+' detik dengan '+ENG[P().engine]+' bisa sangat lama (di atas 1 menit bisa berjam-jam) dan membuat HP lag. Untuk video panjang lebih cocok GSAP, Motion Canvas, atau Three.js.';
const warn=()=>{slowNote.hidden=!slow();if(!slowNote.hidden)slowNote.textContent=slowText()};
const oc9=check;check=async()=>{const r=await oc9();if(r&&r.cfg)lastDur=r.cfg.duration;warn();return r};
range.addEventListener('input',warn);document.addEventListener('click',()=>setTimeout(warn));
const r9=render;render=async()=>{
  if(!busy){await check();if(!agreed&&slow()){ask('Lanjut render video panjang?',slowText(),()=>{agreed=true;render()});return}}
  agreed=false;return r9()};
