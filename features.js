/* LUMORA — extra features: slideshow, map, year in review, sharing, install hint, geocoding.
   Loaded after the main script in index.html and uses its globals
   (memories, urls, signMany, filtered, openLB, cloudUpdate, toast, esc, $, fmtDate, ICON …). */

/* ================= STYLES ================= */
(function injectCSS(){
const css=`
.fx{position:fixed;inset:0;z-index:50;animation:fade .35s}
.fx-close{position:absolute;top:18px;right:18px;z-index:10}
.fx .ibtn{width:44px;height:44px;border:1px solid var(--line);background:var(--glass);color:var(--ink)}
.fx .ibtn:hover{border-color:var(--amber);color:var(--amber2)}
.views{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.views .pill{padding:10px 16px;font-size:10.5px;letter-spacing:.2em;gap:8px}
.views .pill svg{width:14px;height:14px}

/* ---- slideshow ---- */
.ss{background:#000;color:#fff;cursor:none;overflow:hidden}
.ss.ui{cursor:default}
.ss .slide{position:absolute;inset:0;opacity:0;transition:opacity 1.4s ease;display:grid;place-items:center}
.ss .slide.on{opacity:1}
.ss .slide .bg{position:absolute;inset:-8%;background-size:cover;background-position:center;filter:blur(50px) brightness(.35)}
.ss .slide img,.ss .slide video{position:relative;max-width:100%;max-height:100%;object-fit:contain}
.ss .slide.kb img{animation:var(--kb) var(--dur,7s) linear forwards}
@keyframes kb1{from{transform:scale(1)}to{transform:scale(1.12) translate(-2%,-1%)}}
@keyframes kb2{from{transform:scale(1.12) translate(2%,1%)}to{transform:scale(1)}}
@keyframes kb3{from{transform:scale(1.04) translate(-2%,0)}to{transform:scale(1.12) translate(2%,-1%)}}
.ss .lbox{position:absolute;left:0;right:0;height:7vh;background:#000;z-index:3}
.ss .lbox.t{top:0}.ss .lbox.b{bottom:0}
.ss .sub{position:absolute;left:50%;bottom:calc(7vh + 28px);transform:translateX(-50%);z-index:4;text-align:center;max-width:84vw;transition:opacity .8s}
.ss .sub b{display:block;font-family:var(--display);font-weight:400;font-size:clamp(22px,3vw,40px);font-style:italic;text-shadow:0 2px 20px rgba(0,0,0,.8)}
.ss .sub span{display:block;font-family:var(--thai);font-size:clamp(13px,1.3vw,17px);color:#fff3c4;margin-top:6px;text-shadow:0 0 2px #000,0 2px 8px #000}
.ss .hud{position:absolute;left:0;right:0;top:0;height:7vh;z-index:5;display:flex;align-items:center;justify-content:space-between;padding:0 24px;font-family:var(--mono);font-size:11px;letter-spacing:.2em;color:rgba(255,255,255,.6);text-transform:uppercase}
.ss .rec{display:flex;align-items:center;gap:8px}.ss .rec i{width:7px;height:7px;border-radius:50%;background:#e0574a;animation:blink 1.2s steps(2) infinite}
@keyframes blink{50%{opacity:0}}
.ss .bar{position:absolute;left:0;right:0;bottom:0;height:7vh;z-index:5;display:flex;align-items:center;gap:10px;justify-content:center;opacity:0;transition:opacity .4s}
.ss.ui .bar{opacity:1}
.ss .bar button{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;color:#fff;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);font-family:var(--mono);font-size:11px}
.ss .bar button:hover{border-color:#e9b872;color:#f7d9a3}
.ss .bar button.on{background:#efe7da;color:#000}
.ss .bar .wide{width:auto;padding:0 14px;border-radius:999px;letter-spacing:.12em;white-space:nowrap}
.ss .prog{position:absolute;left:0;bottom:7vh;height:2px;z-index:5;background:#e9b872;width:0}
.ss .fx-close{opacity:0;transition:opacity .4s;top:calc(7vh + 14px)}
.ss.ui .fx-close{opacity:1}
.ss .fx-close.ibtn{background:rgba(0,0,0,.4);color:#fff;border-color:rgba(255,255,255,.25)}
.ss .title-card{position:absolute;inset:0;z-index:6;display:grid;place-items:center;text-align:center;background:#000;transition:opacity 1.2s}
.ss .title-card h2{font-family:var(--display);font-weight:300;font-size:clamp(44px,7vw,110px);line-height:.95}
.ss .title-card h2 em{color:#f7d9a3}
.ss .title-card p{font-family:var(--mono);font-size:11px;letter-spacing:.35em;color:rgba(255,255,255,.55);margin-top:18px;text-transform:uppercase}

/* ---- map ---- */
.mapfx{background:var(--bg)}
.mapfx #lmap{position:absolute;inset:0}
.mapfx .mhud{position:absolute;left:18px;top:18px;z-index:500;background:var(--panel);backdrop-filter:blur(16px);border:1px solid var(--line);border-radius:22px;padding:18px 22px;max-width:min(380px,calc(100vw - 100px));box-shadow:0 20px 50px var(--shadow)}
.mapfx .mhud h3{font-family:var(--display);font-weight:400;font-size:30px;line-height:1}
.mapfx .mhud h3 em{color:var(--amber2)}
.mapfx .mhud p{font-size:13px;color:var(--dim);margin-top:6px;line-height:1.6}
.mapfx .fx-close{z-index:500}
.pin{position:relative;width:54px;height:54px;border-radius:50%;border:2.5px solid #f7d9a3;background:#222 center/cover;box-shadow:0 8px 20px rgba(0,0,0,.5);transition:transform .25s}
.pin:hover{transform:scale(1.12)}
.pin b{position:absolute;right:-6px;top:-6px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#e9b872;color:#1a1208;font:500 11px/22px var(--mono);text-align:center}
.leaflet-popup-content-wrapper{background:var(--panel)!important;color:var(--ink)!important;border-radius:18px!important;box-shadow:0 20px 50px var(--shadow)!important}
.leaflet-popup-tip{background:var(--panel)!important}
.leaflet-popup-content{margin:14px 16px!important;width:auto!important}
.pp h4{font-family:var(--display);font-weight:400;font-size:22px;margin-bottom:2px}
.pp small{font-family:var(--mono);font-size:10.5px;color:var(--dim);letter-spacing:.1em}
.pp .strip{display:flex;gap:6px;margin-top:10px;max-width:280px;overflow-x:auto;padding-bottom:4px}
.pp .strip img{width:74px;height:74px;object-fit:cover;border-radius:10px;cursor:pointer;flex:none;transition:transform .2s}
.pp .strip img:hover{transform:scale(1.05)}
.pp .hint{font-size:11px;color:var(--dim);margin-top:8px}
.leaflet-container{background:var(--bg2)!important;font-family:var(--thai)!important}
:root:not([data-theme=light]) .lmapthemed .leaflet-tile-pane{filter:grayscale(1) invert(1) sepia(.55) hue-rotate(-12deg) brightness(.62) contrast(1.15)}
:root[data-theme=light] .lmapthemed .leaflet-tile-pane{filter:grayscale(1) sepia(.42) hue-rotate(-8deg) saturate(1.1) brightness(1.06) contrast(.88)}
.lmapthemed::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:400;box-shadow:inset 0 0 120px 30px var(--bg)}
.leaflet-control-zoom a{background:var(--panel)!important;color:var(--ink)!important;border-color:var(--line)!important}
.leaflet-bar{border:1px solid var(--line)!important;border-radius:14px!important;overflow:hidden;box-shadow:0 10px 30px var(--shadow)!important}
.pinbox .pinrow{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.pinbox .pininfo{font-size:12.5px;color:var(--dim)}
.pinmap{position:relative;height:260px;border-radius:18px;overflow:hidden;margin-top:12px;border:1px solid var(--line2)}
.pinmap .pmtools{position:absolute;left:10px;right:10px;top:10px;z-index:500;display:flex;gap:8px}
.pinmap .pmtools button{background:var(--panel);border:1px solid var(--line2);border-radius:999px;padding:8px 14px;font-size:12.5px;color:var(--ink);box-shadow:0 6px 16px var(--shadow)}
.pinmap .pmtools button:hover{border-color:var(--amber)}
.pinmap .pmhint{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:500;background:var(--panel);border-radius:999px;padding:6px 14px;font-size:12px;color:var(--dim);white-space:nowrap;pointer-events:none}
.dropPin{width:30px;height:42px;position:relative}
.dropPin::before{content:"";position:absolute;left:3px;top:0;width:24px;height:24px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--amber);border:3px solid #fff;box-shadow:0 6px 14px rgba(0,0,0,.4)}
.dropPin::after{content:"";position:absolute;left:12px;bottom:0;width:6px;height:6px;border-radius:50%;background:rgba(0,0,0,.35);filter:blur(1px)}
.leaflet-control-attribution{background:var(--panel)!important;color:var(--dim)!important;font-size:9px!important}
.leaflet-control-attribution a{color:var(--dim)!important}

/* ---- year in review ---- */
.yrv{background:var(--bg);overflow-y:auto;scroll-snap-type:y mandatory;scroll-behavior:smooth}
.yrv section{min-height:100vh;min-height:100svh;scroll-snap-align:start;display:flex;flex-direction:column;justify-content:center;padding:10vh var(--pad);position:relative;overflow:hidden}
.yrv .rv{opacity:0;transform:translateY(40px);transition:opacity 1s var(--ease),transform 1s var(--ease)}
.yrv .in .rv{opacity:1;transform:none}
.yrv .in .rv.d1{transition-delay:.15s}.yrv .in .rv.d2{transition-delay:.3s}.yrv .in .rv.d3{transition-delay:.45s}.yrv .in .rv.d4{transition-delay:.6s}
.yrv .eyebrow{margin-bottom:22px}
.yrv h2{font-family:var(--display);font-weight:300;font-size:clamp(40px,6vw,96px);line-height:.95}
.yrv h2 em{font-style:italic;color:var(--amber2)}
.yrv .th{font-family:var(--thai);color:var(--dim);font-size:15px;margin-top:14px}
.yrv .cover{text-align:center;align-items:center}
.yrv .cover .big{font-family:var(--display);font-weight:300;font-size:clamp(120px,24vw,340px);line-height:.8;letter-spacing:-.03em;background:linear-gradient(180deg,var(--ink),var(--amber2));-webkit-background-clip:text;background-clip:text;color:transparent}
.yrv .collage{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;opacity:.16;filter:blur(2px) saturate(.8);z-index:-1}
.yrv .collage div{background:center/cover;border-radius:10px}
.yrv .yearpick{display:flex;gap:8px;justify-content:center;margin-top:30px;flex-wrap:wrap}
.yrv .yearpick button{padding:8px 16px;border-radius:999px;border:1px solid var(--line2);font-family:var(--mono);font-size:12px;color:var(--dim)}
.yrv .yearpick button.on{background:var(--ink);color:var(--on-ink);border-color:var(--ink)}
.yrv .scrollhint{position:absolute;bottom:5vh;left:50%;transform:translateX(-50%);font-family:var(--mono);font-size:10px;letter-spacing:.3em;color:var(--faint);animation:nudgeY 2s ease-in-out infinite}
@keyframes nudgeY{50%{transform:translate(-50%,6px)}}
.yrv .nums{display:grid;grid-template-columns:repeat(3,1fr);gap:4vh 4vw;margin-top:6vh}
.yrv .nums div b{font-family:var(--display);font-weight:300;font-size:clamp(54px,7vw,110px);line-height:1;color:var(--amber2);display:block}
.yrv .nums div span{font-family:var(--caps);font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--dim)}
.yrv .nums div small{display:block;font-family:var(--thai);font-size:13px;color:var(--faint);margin-top:2px}
.yrv .chart{display:flex;align-items:flex-end;gap:clamp(6px,1.4vw,18px);height:42vh;margin-top:6vh}
.yrv .chart .col{flex:1;display:flex;flex-direction:column;align-items:center;gap:10px;height:100%;justify-content:flex-end}
.yrv .chart .bar{width:100%;border-radius:10px 10px 4px 4px;background:var(--line2);height:0;transition:height 1.2s var(--ease);position:relative}
.yrv .chart .bar.top{background:linear-gradient(180deg,var(--amber),var(--amber2))}
.yrv .chart .bar i{position:absolute;top:-24px;left:50%;transform:translateX(-50%);font:400 12px var(--mono);color:var(--dim);font-style:normal}
.yrv .chart .col span{font-family:var(--caps);font-size:11px;letter-spacing:.15em;color:var(--dim)}
.yrv .places{margin-top:5vh;display:flex;flex-direction:column;gap:14px;max-width:720px}
.yrv .places .pl{display:flex;align-items:center;gap:18px;padding-bottom:14px;border-bottom:1px solid var(--line)}
.yrv .places .pl .n{font-family:var(--mono);font-size:12px;color:var(--faint);width:28px}
.yrv .places .pl img{width:64px;height:64px;border-radius:14px;object-fit:cover}
.yrv .places .pl b{flex:1;font-family:var(--display);font-weight:400;font-size:clamp(22px,2.4vw,32px)}
.yrv .places .pl span{font-family:var(--mono);font-size:12px;color:var(--dim)}
.yrv .loved{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:5vh}
.yrv .loved div{aspect-ratio:4/5;border-radius:20px;background:center/cover;cursor:pointer;transition:transform .5s var(--ease)}
.yrv .loved div:hover{transform:translateY(-6px) rotate(-1deg)}
.yrv .pair{display:grid;grid-template-columns:1fr 1fr;gap:4vw;margin-top:5vh}
.yrv .pair .fr{cursor:pointer}
.yrv .pair .fr div{aspect-ratio:4/3;border-radius:22px;background:center/cover;margin-bottom:14px;transition:transform .5s var(--ease)}
.yrv .pair .fr:hover div{transform:scale(1.02)}
.yrv .pair .fr small{font-family:var(--mono);font-size:10.5px;letter-spacing:.25em;color:var(--amber);text-transform:uppercase}
.yrv .pair .fr h4{font-family:var(--display);font-weight:400;font-size:28px;margin-top:4px}
.yrv .pair .fr p{font-family:var(--thai);font-size:13px;color:var(--dim)}
.yrv .end{text-align:center;align-items:center}
.yrv .end .btns{display:flex;gap:10px;justify-content:center;margin-top:5vh;flex-wrap:wrap}
.yrv .fx-close{position:fixed}

/* ---- share ---- */
.sharebox{display:flex;gap:8px;align-items:center;border:1px solid var(--line2);border-radius:999px;padding:6px 6px 6px 18px;margin:16px 0 8px}
.sharebox input{flex:1;min-width:0;background:transparent;border:0;outline:none;font-family:var(--mono);font-size:12px;color:var(--ink)}
.slist{display:flex;flex-direction:column;gap:10px;margin-top:8px}
.slist .it{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:16px}
.slist .it b{flex:1;font-family:var(--display);font-weight:400;font-size:20px}
.slist .it small{display:block;font-family:var(--mono);font-size:10.5px;color:var(--dim)}
.apick{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.apick button{padding:10px 16px;border-radius:999px;border:1px solid var(--line2);font-size:14px;transition:.2s}
.apick button:hover{border-color:var(--amber);color:var(--amber2)}

/* ---- install hint ---- */
.ihint{position:fixed;left:16px;bottom:16px;z-index:40;max-width:340px;background:var(--panel);backdrop-filter:blur(16px);border:1px solid var(--line);border-radius:20px;padding:16px 44px 16px 18px;box-shadow:0 20px 50px var(--shadow);animation:toast .6s var(--ease);font-size:13.5px;line-height:1.6;color:var(--ink)}
.ihint b{font-family:var(--display);font-size:19px;font-weight:400;display:block;margin-bottom:4px}
.ihint svg{vertical-align:-3px}
.ihint .x{position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:50%;color:var(--dim)}
@media (max-width:720px){
  .yrv .nums{grid-template-columns:repeat(2,1fr)}
  .yrv .loved{grid-template-columns:repeat(2,1fr)}
  .yrv .pair{grid-template-columns:1fr}
  .yrv .chart{height:34vh}
  .yrv .chart .col span{font-size:9px;letter-spacing:0}
  .mapfx .mhud{left:12px;top:12px;padding:14px 16px}
  .mapfx .mhud h3{font-size:24px}
  .ss .bar{gap:6px}.ss .bar button{width:38px;height:38px}
  .ss .bar .wide{padding:0 10px;font-size:10px;letter-spacing:.06em;white-space:nowrap}
  .ss #ssFull{display:none}
  .ss .hud > span:last-child{display:none}
  .ss .bar #ssOwn{max-width:96px;overflow:hidden;text-overflow:ellipsis}
  .ihint{left:12px;right:12px;max-width:none}
}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
})();

/* ================= HELPERS ================= */
const fxIcons={
  play:'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  map:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/></svg>',
  star:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  share:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  music:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  prev:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
  next:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
  full:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  iosShare:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',
};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fxEl=null, fxCleanup=null;
function fxOpen(cls,html,onClose){
  fxClose();
  fxEl=document.createElement('div'); fxEl.className='fx '+cls; fxEl.innerHTML=html;
  document.body.append(fxEl); document.body.style.overflow='hidden';
  fxCleanup=onClose||null; stopAuto();
  return fxEl;
}
function fxClose(){
  if(!fxEl) return;
  try{fxCleanup&&fxCleanup()}catch(e){}
  fxEl.remove(); fxEl=null; fxCleanup=null; document.body.style.overflow=''; restartAuto();
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&fxEl&&!$('#lb')&&!$('#ov')){e.stopImmediatePropagation();fxClose()}},true);
function loadCSS(href){return new Promise(r=>{if(document.querySelector(`link[href="${href}"]`))return r();const l=document.createElement('link');l.rel='stylesheet';l.href=href;l.onload=r;l.onerror=r;document.head.append(l)})}
function loadJS(src){return new Promise((r,j)=>{if(document.querySelector(`script[src="${src}"]`))return r();const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=j;document.head.append(s)})}

/* ================= GEOCODING (OpenStreetMap Nominatim) ================= */
const GEO_KEY='lumora-geo';
let geoCache={}; try{geoCache=JSON.parse(localStorage.getItem(GEO_KEY)||'{}')}catch(e){}
let geoChain=Promise.resolve();
window.geoFor=function(place){
  place=(place||'').trim(); if(!place) return Promise.resolve(null);
  if(place in geoCache) return Promise.resolve(geoCache[place]);
  const job=geoChain.then(async()=>{
    if(place in geoCache) return geoCache[place];
    try{
      const ctl=new AbortController(); const t=setTimeout(()=>ctl.abort(),6000);
      const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=th,en&q=${encodeURIComponent(place)}`,{signal:ctl.signal});
      clearTimeout(t);
      if(!r.ok) return null;
      const j=await r.json(); const g=j[0]?{lat:+j[0].lat,lng:+j[0].lon}:null;
      geoCache[place]=g; try{localStorage.setItem(GEO_KEY,JSON.stringify(geoCache))}catch(e){}
      await sleep(1100);   // Nominatim fair-use: max 1 request / second
      return g;
    }catch(e){return null}
  });
  geoChain=job.catch(()=>{}); return job;
};

/* ================= SLIDESHOW + MUSIC ================= */
class Ambient{
  constructor(){this.ctx=null;this.timer=null}
  start(){
    const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
    const ctx=this.ctx=new AC();
    const master=this.master=ctx.createGain(); master.gain.value=0; master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(.22,ctx.currentTime+3);
    const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1700; lp.connect(master);
    // simple reverb
    const len=ctx.sampleRate*3.2, ir=ctx.createBuffer(2,len,ctx.sampleRate);
    for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.4)}
    const rev=ctx.createConvolver(); rev.buffer=ir; const wet=ctx.createGain(); wet.gain.value=.55; rev.connect(wet); wet.connect(master);
    this.out=lp; this.rev=rev;
    const CH=[[57,60,64,67,71],[53,57,60,64,69],[48,52,55,59,64],[55,59,62,66,69]];
    const f=m=>440*Math.pow(2,(m-69)/12);
    let k=0;
    const chord=()=>{
      const t=ctx.currentTime, notes=CH[k++%CH.length];
      notes.slice(0,4).forEach((n,i)=>{
        ['sine','triangle'].forEach((type,j)=>{
          const o=ctx.createOscillator(), g=ctx.createGain(); o.type=type; o.frequency.value=f(n-12+(i===0?-12:0)); o.detune.value=(j?7:-7);
          g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(j?.018:.035,t+2.5); g.gain.linearRampToValueAtTime(0,t+9.5);
          o.connect(g); g.connect(lp); g.connect(rev); o.start(t); o.stop(t+10);
        });
      });
      for(let b=0;b<5;b++){                                     // soft bell arpeggio
        const bt=t+.6+b*1.55+Math.random()*.2, n=notes[(Math.random()*notes.length)|0]+12;
        const o=ctx.createOscillator(), g=ctx.createGain(); o.type='sine'; o.frequency.value=f(n);
        g.gain.setValueAtTime(0,bt); g.gain.linearRampToValueAtTime(.03,bt+.02); g.gain.exponentialRampToValueAtTime(.0001,bt+2.6);
        o.connect(g); g.connect(rev); g.connect(lp); o.start(bt); o.stop(bt+2.7);
      }
    };
    chord(); this.timer=setInterval(chord,8000);
  }
  stop(){
    clearInterval(this.timer);
    if(this.ctx){const c=this.ctx;try{this.master.gain.cancelScheduledValues(c.currentTime);this.master.gain.setValueAtTime(this.master.gain.value,c.currentTime);this.master.gain.linearRampToValueAtTime(0,c.currentTime+1.2)}catch(e){}setTimeout(()=>c.close(),1400)}
    this.ctx=null;
  }
}
window.openSlideshow=async function(list,title){
  list=(list||filtered()).slice();
  if(!list.length) return toast('ยังไม่มีความทรงจำให้เล่น');
  await signMany(list);
  let i=0, playing=true, dur=7000, timer=null, uiT=null, music=null, own=null, ownURL=null, t0=0, raf=0;
  const el=fxOpen('ss',`
    <div class="lbox t"></div><div class="lbox b"></div>
    <div class="hud"><span class="rec"><i></i><span id="ssNo"></span></span><span>LUMORA · ${esc(title||'A film of your memories')}</span></div>
    <div id="ssStage"></div>
    <div class="sub" id="ssSub"></div>
    <div class="prog" id="ssProg"></div>
    <button class="ibtn fx-close" id="ssX" aria-label="ปิด">✕</button>
    <div class="bar">
      <button id="ssPrev" aria-label="ก่อนหน้า">${fxIcons.prev}</button>
      <button id="ssPlay" aria-label="เล่น/หยุด">${fxIcons.pause}</button>
      <button id="ssNext" aria-label="ถัดไป">${fxIcons.next}</button>
      <button id="ssMusic" class="wide on" aria-label="เพลง">${fxIcons.music}&nbsp;Score</button>
      <button id="ssOwn" class="wide" aria-label="เลือกเพลงจากเครื่อง">Your song</button>
      <button id="ssSpeed" class="wide" aria-label="ความเร็ว">7s</button>
      <button id="ssFull" aria-label="เต็มจอ">${fxIcons.full}</button>
      <input type="file" id="ssFile" accept="audio/*" hidden>
    </div>
    <div class="title-card" id="ssTitle"><div><h2>${esc(title||'Your life,')}<br><em>${title?'a film.':'in frames.'}</em></h2><p>${list.length} frames · แตะหน้าจอเพื่อดูปุ่มควบคุม</p></div></div>`,
  ()=>{clearTimeout(timer);clearTimeout(uiT);cancelAnimationFrame(raf);music&&music.stop();if(own){own.pause();URL.revokeObjectURL(ownURL)};document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{});document.removeEventListener('keydown',keys)});
  const stage=el.querySelector('#ssStage');
  const showUI=()=>{el.classList.add('ui');clearTimeout(uiT);uiT=setTimeout(()=>el.classList.remove('ui'),2600)};
  el.addEventListener('pointermove',showUI); el.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))showUI()});
  // music starts on the user's click that opened the slideshow (allowed by browsers)
  music=new Ambient(); music.start();
  const tick=()=>{const p=Math.min(1,(performance.now()-t0)/curDur());el.querySelector('#ssProg').style.width=((i+p)/list.length*100)+'%';raf=requestAnimationFrame(tick)};
  let curVideo=null;
  const curDur=()=>curVideo&&curVideo.duration?Math.min(curVideo.duration,30)*1000:dur;
  async function show(n){
    i=(n+list.length)%list.length; const m=list[i], u=await urls(m.id);
    el.querySelector('#ssNo').textContent=`Frame ${pad2(i+1)} / ${pad2(list.length)}`;
    const s=document.createElement('div'); s.className='slide kb';
    const kb=['kb1','kb2','kb3'][(Math.random()*3)|0];
    s.style.setProperty('--kb',kb); s.style.setProperty('--dur',(dur/1000+1.5)+'s');
    curVideo=null;
    if(m.type==='video'&&u.video){
      s.innerHTML=`<div class="bg" style="background-image:url('${u.thumb}')"></div><video src="${u.video}" poster="${u.full}" playsinline ${music||own?'muted':''} autoplay></video>`;
      curVideo=s.querySelector('video'); curVideo.onended=()=>playing&&show(i+1);
    }else{
      s.innerHTML=`<div class="bg" style="background-image:url('${u.thumb}')"></div><img src="${u.full}" alt="">`;
    }
    stage.append(s); requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add('on')));
    [...stage.children].slice(0,-1).forEach(o=>{o.classList.remove('on');setTimeout(()=>o.remove(),1500)});
    const sub=el.querySelector('#ssSub'); sub.style.opacity=0;
    setTimeout(()=>{sub.innerHTML=`${m.title?`<b>${esc(m.title)}</b>`:''}<span>${[fmtDate(m.date),m.place].filter(Boolean).map(esc).join(' · ')}</span>`;sub.style.opacity=1},700);
    const nx=list[(i+1)%list.length]; urls(nx.id).then(x=>{if(nx.type!=='video'){const im=new Image();im.src=x.full}});
    t0=performance.now(); clearTimeout(timer);
    if(playing&&!curVideo) timer=setTimeout(()=>show(i+1),dur);
    if(playing&&curVideo) timer=setTimeout(()=>show(i+1),30000);
  }
  function setPlay(p){playing=p;el.querySelector('#ssPlay').innerHTML=p?fxIcons.pause:fxIcons.play;clearTimeout(timer);
    if(curVideo){p?curVideo.play().catch(()=>{}):curVideo.pause()}
    if(p&&!curVideo){t0=performance.now();timer=setTimeout(()=>show(i+1),dur)}
    if(own){p?own.play().catch(()=>{}):own.pause()}}
  el.querySelector('#ssX').onclick=fxClose;
  el.querySelector('#ssPrev').onclick=()=>show(i-1);
  el.querySelector('#ssNext').onclick=()=>show(i+1);
  el.querySelector('#ssPlay').onclick=()=>setPlay(!playing);
  el.querySelector('#ssMusic').onclick=e=>{
    if(music){music.stop();music=null;e.currentTarget.classList.remove('on')}
    else{if(own){own.pause();own=null;el.querySelector('#ssOwn').classList.remove('on')}music=new Ambient();music.start();e.currentTarget.classList.add('on')}};
  el.querySelector('#ssOwn').onclick=()=>el.querySelector('#ssFile').click();
  el.querySelector('#ssFile').onchange=e=>{
    const f=e.target.files[0]; if(!f) return;
    music&&music.stop(); music=null; el.querySelector('#ssMusic').classList.remove('on');
    if(own){own.pause();URL.revokeObjectURL(ownURL)}
    ownURL=URL.createObjectURL(f); own=new Audio(ownURL); own.loop=true; own.volume=.8; own.play().catch(()=>{});
    el.querySelector('#ssOwn').classList.add('on'); el.querySelector('#ssOwn').textContent='♪ '+f.name.replace(/\.[^.]+$/,'').slice(0,18);
  };
  const speeds=[4000,7000,10000];
  el.querySelector('#ssSpeed').onclick=e=>{dur=speeds[(speeds.indexOf(dur)+1)%speeds.length];e.currentTarget.textContent=(dur/1000)+'s';if(playing&&!curVideo){clearTimeout(timer);t0=performance.now();timer=setTimeout(()=>show(i+1),dur)}};
  el.querySelector('#ssFull').onclick=()=>{document.fullscreenElement?document.exitFullscreen?.():el.requestFullscreen?.().catch(()=>{})};
  const keys=e=>{if(!fxEl||fxEl!==el)return;if(e.key===' '){e.preventDefault();setPlay(!playing)}if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)};
  document.addEventListener('keydown',keys);
  let sx=null; el.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
  el.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60)show(i+(dx<0?1:-1));sx=null});
  setTimeout(()=>{const tc=el.querySelector('#ssTitle');tc.style.opacity=0;setTimeout(()=>tc.remove(),1300);show(0);tick()},2600);
};

/* ================= MAP ================= */
window.openMap=async function(list){
  list=(list||memories).slice();
  const el=fxOpen('mapfx',`<div id="lmap"></div>
    <div class="mhud"><h3>Memory <em>map.</em></h3><p id="mInfo">กำลังโหลดแผนที่…</p></div>
    <button class="ibtn fx-close" id="mX" aria-label="ปิด">✕</button>`,()=>{try{map&&map.remove()}catch(e){}});
  el.querySelector('#mX').onclick=fxClose;
  let map=null;
  try{
    await loadCSS('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css');
    await loadJS('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js');
  }catch(e){el.querySelector('#mInfo').textContent='โหลดแผนที่ไม่สำเร็จ ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่';return}
  if(fxEl!==el) return;
  const light=document.documentElement.dataset.theme==='light';
  el.querySelector('#lmap').classList.add('lmapthemed');
  map=L.map(el.querySelector('#lmap'),{zoomControl:false,attributionControl:true}).setView([13.75,100.5],5);
  L.control.zoom({position:'bottomright'}).addTo(map);
  // OpenStreetMap standard tiles — free & open, no API key (tile usage policy: HTTPS, attribution, referrer)
  osmLayer().addTo(map);
  await signMany(list);
  const layer=L.layerGroup().addTo(map); const bounds=[];
  const info=el.querySelector('#mInfo');
  const noPlace=list.filter(m=>!m.place&&m.lat==null);
  const draw=()=>{
    layer.clearLayers(); bounds.length=0;
    const groups=new Map();
    list.filter(m=>m.lat!=null&&m.lng!=null).forEach(m=>{const k=m.lat.toFixed(3)+','+m.lng.toFixed(3);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(m)});
    groups.forEach(ms=>{
      const m0=ms[0], u=urlCache.get(m0.id)||{};
      const icon=L.divIcon({className:'',html:`<div class="pin" style="background-image:url('${u.thumb||''}')">${ms.length>1?`<b>${ms.length}</b>`:''}</div>`,iconSize:[54,54],iconAnchor:[27,27]});
      const mk=L.marker([m0.lat,m0.lng],{icon,draggable:ms.every(isMine)}).addTo(layer);
      const places=[...new Set(ms.map(x=>x.place).filter(Boolean))];
      mk.bindPopup(`<div class="pp"><h4>${esc(places[0]||'Untitled place')}</h4><small>${ms.length} FRAME${ms.length>1?'S':''}</small>
        <div class="strip">${ms.map(x=>`<img src="${(urlCache.get(x.id)||{}).thumb||''}" data-mopen="${x.id}" alt="${esc(x.title)}">`).join('')}</div>
        ${ms.every(isMine)?'<div class="hint">ลากหมุดเพื่อแก้ตำแหน่ง</div>':''}</div>`,{maxWidth:320});
      mk.on('dragend',async()=>{
        const p=mk.getLatLng();
        if(!confirm(`ย้ายตำแหน่ง "${places[0]||'สถานที่นี้'}" (${ms.length} รายการ) มาที่จุดนี้?`)){draw();return}
        for(const x of ms){x.lat=p.lat;x.lng=p.lng;try{await cloudUpdate(x)}catch(e){}}
        if(places[0]){geoCache[places[0]]={lat:p.lat,lng:p.lng};try{localStorage.setItem(GEO_KEY,JSON.stringify(geoCache))}catch(e){}}
        toast('บันทึกตำแหน่งใหม่แล้ว'); draw();
      });
      bounds.push([m0.lat,m0.lng]);
    });
    const pinned=list.filter(m=>m.lat!=null).length;
    info.innerHTML=`${pinned} ความทรงจำบนแผนที่ · ${groups.size} สถานที่`+
      (noPlace.length?`<br><span style="color:var(--faint)">${noPlace.length} รายการยังไม่มีตำแหน่ง · เปิดรูป › Edit › 📍 ปักหมุดบนแผนที่</span>`:'');
    return groups.size;
  };
  el.addEventListener('click',e=>{const t=e.target.closest('[data-mopen]');if(t)openLB(t.dataset.mopen,list)});
  draw(); if(bounds.length) map.fitBounds(bounds,{padding:[80,80],maxZoom:12});
  // geocode memories that have a place name but no coordinates yet
  const todo=list.filter(m=>m.place&&(m.lat==null||m.lng==null));
  let found=0;
  for(let k=0;k<todo.length;k++){
    if(fxEl!==el) return;
    const m=todo[k]; info.innerHTML=`กำลังหาตำแหน่ง "${esc(m.place)}" (${k+1}/${todo.length})…`;
    const g=await geoFor(m.place);
    if(g){m.lat=g.lat;m.lng=g.lng;found++;try{await cloudUpdate(m)}catch(e){}}
  }
  if(fxEl!==el) return;
  draw(); if(todo.length&&bounds.length) map.fitBounds(bounds,{padding:[80,80],maxZoom:12});
  const miss=todo.length-found;
  if(miss>0) info.innerHTML+=`<br><span style="color:var(--faint)">หาตำแหน่งไม่เจอ ${miss} รายการ ลองแก้ชื่อสถานที่ให้ชัดขึ้น เช่น "ดอยอินทนนท์ เชียงใหม่"</span>`;
};

/* ================= PIN PICKER (in add / edit form) ================= */
function osmLayer(){return L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,referrerPolicy:'strict-origin-when-cross-origin',
  attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'})}
async function reverseGeo(lat,lng){
  try{const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=14&accept-language=th&lat=${lat}&lon=${lng}`);
    const j=await r.json();const a=j.address||{};
    return [a.tourism||a.attraction||a.amenity||a.village||a.suburb||a.town||a.city_district||a.hamlet,a.city||a.town||a.state].filter(Boolean).filter((v,i,x)=>x.indexOf(v)===i).slice(0,2).join(' ')||j.name||'';
  }catch(e){return ''}
}
window.attachPinPicker=function(m){
  window.__pin=null;
  const btn=$('#pinBtn'), box=$('#pinMap'), info=$('#pinInfo'); if(!btn) return;
  let map=null, mk=null;
  const setPin=async(lat,lng,fill)=>{
    window.__pin={lat,lng};
    info.textContent=`ปักหมุดแล้ว · ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    if(!mk){mk=L.marker([lat,lng],{draggable:true,icon:L.divIcon({className:'',html:'<div class="dropPin"></div>',iconSize:[30,42],iconAnchor:[15,42]})}).addTo(map);
      mk.on('dragend',()=>{const p=mk.getLatLng();setPin(p.lat,p.lng,true)})}
    else mk.setLatLng([lat,lng]);
    const pl=$('#f_place');
    if(fill&&pl&&!pl.value.trim()){const name=await reverseGeo(lat,lng);if(name&&!pl.value.trim())pl.value=name}
  };
  btn.onclick=async()=>{
    if(map){box.classList.toggle('hidden');setTimeout(()=>map.invalidateSize(),50);return}
    box.classList.remove('hidden'); box.innerHTML='<div class="pmhint">กำลังโหลดแผนที่…</div>';
    try{await loadCSS('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css');await loadJS('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js')}
    catch(e){box.innerHTML='<div class="pmhint">โหลดแผนที่ไม่สำเร็จ</div>';return}
    box.innerHTML='<div class="pmtools"><button type="button" id="pmFind">🔎 หาจากชื่อสถานที่</button><button type="button" id="pmMe">◎ ตำแหน่งปัจจุบัน</button></div><div class="pmhint">แตะแผนที่เพื่อปักหมุด · ลากหมุดเพื่อขยับ</div>';
    const holder=document.createElement('div'); holder.style.cssText='position:absolute;inset:0'; holder.className='lmapthemed'; box.prepend(holder);
    const start=m&&m.lat!=null?[m.lat,m.lng]:[13.2,101.0];
    map=L.map(holder,{zoomControl:true,attributionControl:true}).setView(start,m&&m.lat!=null?13:5);
    osmLayer().addTo(map);
    if(m&&m.lat!=null){mk=null;await setPin(+m.lat,+m.lng,false);window.__pin=null;info.textContent=`ปักหมุดแล้ว · ${(+m.lat).toFixed(4)}, ${(+m.lng).toFixed(4)}`}
    map.on('click',e=>setPin(e.latlng.lat,e.latlng.lng,true));
    $('#pmFind').onclick=async()=>{
      const q=$('#f_place')?.value.trim(); if(!q) return toast('พิมพ์ชื่อสถานที่ในช่อง Place ก่อน');
      info.textContent='กำลังค้นหา…'; const g=await geoFor(q);
      if(g){map.setView([g.lat,g.lng],14);setPin(g.lat,g.lng,false)} else info.textContent='หาไม่เจอ ลองพิมพ์ชื่อให้ชัดขึ้น หรือแตะบนแผนที่เอง';
    };
    $('#pmMe').onclick=()=>{
      if(!navigator.geolocation) return toast('เครื่องนี้ไม่รองรับการหาตำแหน่ง');
      info.textContent='กำลังหาตำแหน่ง…';
      navigator.geolocation.getCurrentPosition(p=>{map.setView([p.coords.latitude,p.coords.longitude],15);setPin(p.coords.latitude,p.coords.longitude,true)},
        ()=>{info.textContent='ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง'},{enableHighAccuracy:true,timeout:10000});
    };
    setTimeout(()=>map.invalidateSize(),80);
  };
};

/* ================= YEAR IN REVIEW ================= */
window.openReview=async function(yearSel){
  const years=[...new Set(memories.map(m=>m.date?.slice(0,4)).filter(Boolean))].sort().reverse();
  if(!years.length) return toast('ยังไม่มีความทรงจำที่ระบุวันที่');
  const Y=yearSel&&years.includes(yearSel)?yearSel:years[0];
  const list=memories.filter(m=>m.date?.startsWith(Y)).sort((a,b)=>a.date.localeCompare(b.date)||a.created-b.created);
  await signMany(list);
  const th=m=>(urlCache.get(m.id)||{}).thumb||'';
  const full=m=>(urlCache.get(m.id)||{}).full||th(m);
  const byMonth=Array(12).fill(0); list.forEach(m=>byMonth[+m.date.slice(5,7)-1]++);
  const maxM=Math.max(...byMonth), topM=byMonth.indexOf(maxM);
  const placeMap=new Map(); list.forEach(m=>{if(m.place){if(!placeMap.has(m.place))placeMap.set(m.place,[]);placeMap.get(m.place).push(m)}});
  const topPlaces=[...placeMap.entries()].sort((a,b)=>b[1].length-a[1].length).slice(0,5);
  const albums=new Set(list.map(m=>m.album).filter(Boolean));
  const loved=list.filter(m=>m.fav); const lovedShow=(loved.length?loved:list.slice().sort(()=>Math.random()-.5)).slice(0,6);
  const videos=list.filter(m=>m.type==='video').length;
  const active=byMonth.filter(Boolean).length;
  const first=list[0], last=list[list.length-1];
  const collage=list.slice().sort(()=>Math.random()-.5).slice(0,12);
  const el=fxOpen('yrv',`
    <button class="ibtn fx-close" id="yX" aria-label="ปิด">✕</button>
    <section class="cover">
      <div class="collage">${collage.map(m=>`<div style="background-image:url('${th(m)}')"></div>`).join('')}</div>
      <div class="eyebrow rv" style="justify-content:center">Year in Review</div>
      <div class="big rv d1">${Y}</div>
      <h2 class="rv d2" style="margin-top:20px">Your year, <em>in frames.</em></h2>
      <div class="th rv d3">สรุปความทรงจำปี ${+Y+543}</div>
      ${years.length>1?`<div class="yearpick rv d4">${years.map(y=>`<button class="${y===Y?'on':''}" data-yr="${y}">${y}</button>`).join('')}</div>`:''}
      <div class="scrollhint">SCROLL ↓</div>
    </section>
    <section>
      <div class="eyebrow rv">By the numbers</div>
      <h2 class="rv d1">A year worth <em>remembering.</em></h2>
      <div class="nums">
        <div class="rv d1"><b data-count="${list.length}">0</b><span>Frames</span><small>ความทรงจำทั้งหมด</small></div>
        <div class="rv d2"><b data-count="${placeMap.size}">0</b><span>Places</span><small>สถานที่</small></div>
        <div class="rv d2"><b data-count="${active}">0</b><span>Months</span><small>เดือนที่มีความทรงจำ</small></div>
        <div class="rv d3"><b data-count="${albums.size}">0</b><span>Albums</span><small>อัลบั้ม</small></div>
        <div class="rv d3"><b data-count="${loved.length}">0</b><span>Loved</span><small>รายการโปรด</small></div>
        <div class="rv d4"><b data-count="${videos}">0</b><span>Videos</span><small>วิดีโอ</small></div>
      </div>
    </section>
    <section>
      <div class="eyebrow rv">Month by month</div>
      <h2 class="rv d1"><em>${EN_M[topM]}</em> was your busiest month.</h2>
      <div class="th rv d2">${TH_M[topM]} มีความทรงจำมากที่สุด ${maxM} รายการ</div>
      <div class="chart rv d2">${byMonth.map((c,k)=>`<div class="col"><div class="bar${k===topM?' top':''}" data-h="${maxM?Math.max(c?6:2,c/maxM*100):2}">${c?`<i>${c}</i>`:''}</div><span>${EN_M[k].slice(0,3).toUpperCase()}</span></div>`).join('')}</div>
    </section>
    ${topPlaces.length?`<section>
      <div class="eyebrow rv">Where you've been</div>
      <h2 class="rv d1">Places that <em>held you.</em></h2>
      <div class="places">${topPlaces.map(([p,ms],k)=>`<div class="pl rv d${Math.min(4,k+1)}"><span class="n">${pad2(k+1)}</span><img src="${th(ms[0])}" alt=""><b>${esc(p)}</b><span>${ms.length} FRAMES</span></div>`).join('')}</div>
    </section>`:''}
    <section>
      <div class="eyebrow rv">${loved.length?'Most loved':'Highlights'}</div>
      <h2 class="rv d1">The moments you <em>${loved.length?'loved.':'kept.'}</em></h2>
      <div class="loved">${lovedShow.map((m,k)=>`<div class="rv d${Math.min(4,k%3+1)}" style="background-image:url('${full(m)}')" data-yopen="${m.id}" title="${esc(m.title)}"></div>`).join('')}</div>
    </section>
    <section>
      <div class="eyebrow rv">Opening &amp; closing scene</div>
      <h2 class="rv d1">From the first frame <em>to the last.</em></h2>
      <div class="pair">
        <div class="fr rv d2" data-yopen="${first.id}"><div style="background-image:url('${full(first)}')"></div><small>First frame · ${fmtShort(first.date)}</small><h4>${esc(first.title)||'Untitled'}</h4><p>${esc(first.place||'')}</p></div>
        <div class="fr rv d3" data-yopen="${last.id}"><div style="background-image:url('${full(last)}')"></div><small>Last frame · ${fmtShort(last.date)}</small><h4>${esc(last.title)||'Untitled'}</h4><p>${esc(last.place||'')}</p></div>
      </div>
    </section>
    <section class="end">
      <div class="eyebrow rv" style="justify-content:center">Fin.</div>
      <h2 class="rv d1">Here's to <em>${+Y+1}.</em></h2>
      <div class="th rv d2">ขอให้ปีหน้ามีเรื่องราวดีๆ ให้เก็บอีกเยอะ</div>
      <div class="btns rv d3"><button class="pill solid" id="yPlay"><span>▶ Play ${Y} as a film</span></button><button class="pill line" id="yClose"><span>Close</span></button></div>
    </section>`);
  el.querySelector('#yX').onclick=fxClose; el.querySelector('#yClose').onclick=fxClose;
  el.querySelector('#yPlay').onclick=()=>{fxClose();openSlideshow(list,`${Y}`)};
  el.querySelectorAll('[data-yr]').forEach(b=>b.onclick=()=>openReview(b.dataset.yrv));
  el.addEventListener('click',e=>{const t=e.target.closest('[data-yopen]');if(t)openLB(t.dataset.yopen,list)});
  const io=new IntersectionObserver(es=>es.forEach(en=>{
    if(!en.isIntersecting) return; const s=en.target; if(s.classList.contains('in')) return; s.classList.add('in');
    s.querySelectorAll('[data-count]').forEach(b=>countUp(b,+b.dataset.count));
    s.querySelectorAll('.bar[data-h]').forEach((b,k)=>setTimeout(()=>b.style.height=b.dataset.h+'%',200+k*60));
  }),{root:el,threshold:.35});
  el.querySelectorAll('section').forEach(s=>io.observe(s));
};

/* ================= SHARE ALBUMS ================= */
const shareURL=t=>`${appBase}share.html#t=${t}`;
async function getShares(){const {data,error}=await sb.from('shares').select('*').eq('revoked',false).order('created_at',{ascending:false});if(error)throw error;return data}
window.openShare=async function(albumName){
  const albums=[...new Set(memories.map(m=>m.album).filter(Boolean))].sort();
  if(!albumName){
    if(!albums.length) return toast('ยังไม่มีอัลบั้ม ใส่ชื่ออัลบั้มให้รูปก่อน (ปุ่ม Edit)');
    modal(`<div class="mhead"><div><h3>Share an <em>album.</em></h3><small>เลือกอัลบั้มที่จะแชร์ คนที่มีลิงก์จะดูได้โดยไม่ต้องสมัคร</small></div><button class="ibtn" data-close aria-label="ปิด">✕</button></div>
      <div class="mbody"><div class="apick">${albums.map(a=>`<button data-pick="${esc(a)}">${esc(a)} <span style="color:var(--dim);font-size:12px">· ${memories.filter(m=>m.album===a).length}</span></button>`).join('')}</div></div>
      <div class="mfoot"><button class="pill line" id="mgr"><span>ลิงก์ที่แชร์ไว้</span></button></div>`);
    $('#ov').addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b)openShare(b.dataset.pick)});
    $('#mgr').onclick=openShareManager;
    return;
  }
  let share;
  try{
    const {data}=await sb.from('shares').select('*').eq('album',albumName).eq('revoked',false).limit(1);
    share=data&&data[0];
    if(!share){const r=await sb.from('shares').insert({album:albumName,title:albumName}).select().single();if(r.error)throw r.error;share=r.data}
  }catch(e){console.error(e);return toast('สร้างลิงก์ไม่สำเร็จ ลองใหม่อีกครั้ง')}
  const url=shareURL(share.token), n=memories.filter(m=>m.album===albumName).length;
  modal(`<div class="mhead"><div><h3>Share <em>${esc(albumName)}.</em></h3><small>${n} ความทรงจำ · คนที่มีลิงก์นี้ดูได้ (ดูอย่างเดียว แก้ไขไม่ได้)</small></div><button class="ibtn" data-close aria-label="ปิด">✕</button></div>
    <div class="mbody">
      <div class="sharebox"><input id="shUrl" value="${esc(url)}" readonly><button class="pill solid sm" id="shCopy"><span>Copy</span></button></div>
      <p class="th-sub" style="font-size:13px">รูปที่เพิ่มเข้าอัลบั้มนี้ภายหลังจะแสดงในลิงก์เดิมอัตโนมัติ · ยกเลิกลิงก์ได้ทุกเมื่อ</p>
    </div>
    <div class="mfoot">
      <button class="pill line" id="shRevoke" style="margin-right:auto;color:var(--rose)"><span>ยกเลิกลิงก์</span></button>
      <a class="pill line" href="${esc(url)}" target="_blank" rel="noopener"><span>Preview</span></a>
      ${navigator.share?`<button class="pill solid" id="shNative"><span>Share…</span></button>`:''}
    </div>`);
  $('#shCopy').onclick=async()=>{try{await navigator.clipboard.writeText(url)}catch(e){$('#shUrl').select();document.execCommand('copy')}toast('คัดลอกลิงก์แล้ว')};
  if($('#shNative')) $('#shNative').onclick=()=>navigator.share({title:`${albumName} — LUMORA`,text:`อัลบั้ม "${albumName}" จาก LUMORA`,url}).catch(()=>{});
  $('#shRevoke').onclick=async()=>{
    if(!confirm('ยกเลิกลิงก์นี้? คนที่มีลิงก์จะเปิดดูไม่ได้อีก')) return;
    const {error}=await sb.from('shares').update({revoked:true}).eq('id',share.id);
    if(error) return toast('ยกเลิกไม่สำเร็จ'); closeModal(); toast('ยกเลิกลิงก์แล้ว');
  };
};
async function openShareManager(){
  $('#umenu')?.classList.add('hidden');
  let list=[]; try{list=await getShares()}catch(e){return toast('โหลดรายการไม่สำเร็จ')}
  modal(`<div class="mhead"><div><h3>Shared <em>links.</em></h3><small>ลิงก์อัลบั้มที่แชร์อยู่</small></div><button class="ibtn" data-close aria-label="ปิด">✕</button></div>
    <div class="mbody">${list.length?`<div class="slist">${list.map(s=>`<div class="it"><div style="flex:1"><b>${esc(s.album)}</b><small>สร้างเมื่อ ${fmtDate(s.created_at.slice(0,10))}</small></div>
      <button class="pill line sm" data-copy="${esc(shareURL(s.token))}"><span>Copy</span></button><button class="pill line sm" data-revoke="${s.id}" style="color:var(--rose)"><span>ยกเลิก</span></button></div>`).join('')}</div>`
      :`<p class="th-sub">ยังไม่มีลิงก์ที่แชร์อยู่</p>`}</div>
    <div class="mfoot"><button class="pill solid" id="newShare"><span>+ แชร์อัลบั้ม</span></button></div>`);
  $('#newShare').onclick=()=>openShare();
  $('#ov').addEventListener('click',async e=>{
    const c=e.target.closest('[data-copy]'); if(c){try{await navigator.clipboard.writeText(c.dataset.copy)}catch(err){}toast('คัดลอกลิงก์แล้ว');return}
    const r=e.target.closest('[data-revoke]');
    if(r&&confirm('ยกเลิกลิงก์นี้?')){const {error}=await sb.from('shares').update({revoked:true}).eq('id',r.dataset.revoke);if(!error){toast('ยกเลิกลิงก์แล้ว');openShareManager()}}
  });
}
window.openShareManager=openShareManager;

/* ================= INSTALL (PWA) ================= */
let deferredPrompt=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#menuInstall')?.classList.remove('hidden')});
function iosLike(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function showIosHint(force){
  if(standalone()) return toast('เปิดเป็นแอปอยู่แล้ว');
  if(!force){try{if(localStorage.getItem('lumora-ihint'))return}catch(e){}}
  document.querySelector('.ihint')?.remove();
  const d=document.createElement('div'); d.className='ihint';
  d.innerHTML=`<b>Install LUMORA</b>ติดตั้งเป็นแอปบนหน้าจอโฮม: กดปุ่มแชร์ ${fxIcons.iosShare} ของ Safari แล้วเลือก <b style="display:inline;font-family:var(--thai);font-size:13.5px;font-weight:500">"เพิ่มไปยังหน้าจอโฮม"</b><br><span style="color:var(--dim);font-size:12px">เปิดครั้งแรกในแอปต้องล็อกอินอีกครั้ง</span><button class="x" aria-label="ปิด">✕</button>`;
  d.querySelector('.x').onclick=()=>{d.remove();try{localStorage.setItem('lumora-ihint','1')}catch(e){}};
  document.body.append(d);
}
window.installApp=async function(){
  $('#umenu')?.classList.add('hidden');
  if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;return}
  if(iosLike()) return showIosHint(true);
  toast(standalone()?'เปิดเป็นแอปอยู่แล้ว':'ใช้เมนูเบราว์เซอร์ › ติดตั้งแอป / Add to Home Screen');
};
if(iosLike()&&!standalone()) setTimeout(()=>showIosHint(false),4000);

/* ================= WIRE UP UI ================= */
(function wire(){
  // archive "views" row
  const sh=document.querySelector('.archive .sechead');
  const v=document.createElement('div'); v.className='views';
  v.innerHTML=`<button class="pill solid" data-fx="play"><span>${fxIcons.play} Play film</span></button>
    <button class="pill line" data-fx="map"><span>${fxIcons.map} Map</span></button>
    <button class="pill line" data-fx="review"><span>${fxIcons.star} Year in review</span></button>
    <button class="pill line" data-fx="share"><span>${fxIcons.share} Share album</span></button>`;
  sh.append(v);
  v.addEventListener('click',e=>{
    const b=e.target.closest('[data-fx]'); if(!b) return;
    const a=b.dataset.fx;
    if(a==='play') openSlideshow(filtered(), album||(year?year:''));
    if(a==='map') openMap(filtered());
    if(a==='review') openReview(year||undefined);
    if(a==='share') openShare(album||undefined);
  });
  // user menu extras
  const um=$('#umenu'), lo=$('#logoutBtn');
  const mk=(id,icon,label,fn,hidden)=>{const b=document.createElement('button');b.id=id;b.innerHTML=icon+label;b.onclick=fn;if(hidden)b.classList.add('hidden');um.insertBefore(b,lo)};
  mk('menuShares',fxIcons.share,'ลิงก์อัลบั้มที่แชร์',openShareManager);
  mk('menuReview',fxIcons.star,'Year in Review',()=>{um.classList.add('hidden');openReview()});
  mk('menuInstall','<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>','ติดตั้งเป็นแอป',installApp,standalone());
})();

/* ================= CUSTOMIZE (text, fonts, size, accent) ================= */
const FONTS={
  cinematic:{label:'Cinematic',th:'ภาพยนตร์ (ค่าเริ่มต้น)',display:"'Cormorant Garamond','IBM Plex Sans Thai',Georgia,serif",caps:"'Oswald','Arial Narrow',sans-serif",gf:null,w:300},
  editorial:{label:'Editorial',th:'นิตยสาร',display:"'Playfair Display','Noto Serif Thai',Georgia,serif",caps:"'Oswald','Arial Narrow',sans-serif",gf:'family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Noto+Serif+Thai:wght@300;400;500',w:400},
  thaiserif:{label:'Thai Serif',th:'ไทยมีหัว',display:"'Noto Serif Thai','Cormorant Garamond',serif",caps:"'Oswald','Arial Narrow',sans-serif",gf:'family=Noto+Serif+Thai:wght@300;400;500',w:300},
  modern:{label:'Modern',th:'โมเดิร์น',display:"'Kanit',sans-serif",caps:"'Kanit',sans-serif",gf:'family=Kanit:ital,wght@0,200;0,300;0,400;1,200;1,300',w:200},
  minimal:{label:'Minimal',th:'มินิมอล',display:"'Prompt',sans-serif",caps:"'Prompt',sans-serif",gf:'family=Prompt:ital,wght@0,200;0,300;0,400;1,200;1,300',w:200},
  retro:{label:'Retro',th:'เรโทร',display:"'Mitr',sans-serif",caps:"'Mitr',sans-serif",gf:'family=Mitr:wght@200;300;400',w:300},
  hand:{label:'Handwritten',th:'ลายมือ',display:"'Charm','Caveat',cursive",caps:"'Oswald','Arial Narrow',sans-serif",gf:'family=Charm:wght@400;700&family=Caveat:wght@400;500',w:400},
};
const ACCENTS={
  amber:{th:'ทอง',d:['#e9b872','#f7d9a3'],l:['#b87420','#9a5c14']},
  rose:{th:'ชมพู',d:['#e8a0a8','#f6c9cf'],l:['#b5536a','#963f55']},
  sage:{th:'เขียว',d:['#a9c98f','#d3e7c2'],l:['#5f8a45','#4a7034']},
  ocean:{th:'ฟ้า',d:['#86b8e0','#c2dcf2'],l:['#2f6f9e','#235a83']},
  lavender:{th:'ม่วง',d:['#b9a4e6','#ddd0f6'],l:['#6f56b0','#5a4396']},
  mono:{th:'ขาวดำ',d:['#d9d4cc','#ffffff'],l:['#3a332c','#1e1913']},
};
const PREF_DEFAULT={l1:'Your life,',l2:'in *frames.*',sub:'ปัดการ์ดเพื่อย้อนดูความทรงจำ · กดที่การ์ดเพื่อดูเต็มจอ · เพิ่มได้ทั้งรูปและวิดีโอ',greet:true,greetText:'',font:'cinematic',scale:1,accent:'amber',t:0};
let prefs={...PREF_DEFAULT};
try{Object.assign(prefs,JSON.parse(localStorage.getItem('lumora-prefs')||'{}'))}catch(e){}
const fmtRich=t=>esc(t).replace(/\*(.+?)\*/g,'<em>$1</em>');

(function czCSS(){const st=document.createElement('style');st.textContent=`
#heroTitle{font-weight:var(--hweight,300)}
.cz{position:fixed;top:0;right:0;bottom:0;width:min(400px,100vw);z-index:45;background:var(--panel);backdrop-filter:blur(22px) saturate(1.2);-webkit-backdrop-filter:blur(22px);
  border-left:1px solid var(--line);box-shadow:-30px 0 60px var(--shadow);display:flex;flex-direction:column;animation:czIn .5s var(--ease);padding-top:env(safe-area-inset-top)}
@keyframes czIn{from{transform:translateX(100%)}}
.cz .czh{padding:22px 24px 14px;display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px solid var(--line)}
.cz .czh h3{font-family:var(--display);font-weight:400;font-size:30px;line-height:1}
.cz .czh h3 em{font-style:italic;color:var(--amber2)}
.cz .czh small{display:block;font-size:12.5px;color:var(--dim);margin-top:6px}
.cz .czb{flex:1;overflow-y:auto;padding:8px 24px 24px}
.cz .grp{padding:18px 0;border-bottom:1px solid var(--line)}
.cz .grp > label,.cz .lbl{display:flex;justify-content:space-between;font-family:var(--caps);font-size:10.5px;letter-spacing:.26em;text-transform:uppercase;color:var(--dim);margin-bottom:8px}
.cz .lbl small{font-family:var(--thai);letter-spacing:0;text-transform:none;color:var(--faint)}
.cz input[type=text],.cz textarea{width:100%;background:var(--glass);border:1px solid var(--line2);border-radius:12px;padding:10px 12px;outline:none;font-size:15px;color:var(--ink);transition:border-color .2s;font-family:var(--thai)}
.cz textarea{min-height:64px;resize:vertical;font-size:13.5px}
.cz input[type=text]:focus,.cz textarea:focus{border-color:var(--amber)}
.cz .hint{font-size:11.5px;color:var(--faint);margin-top:6px}
.cz .fonts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cz .fonts button{border:1px solid var(--line2);border-radius:14px;padding:12px 12px 10px;text-align:left;transition:.2s}
.cz .fonts button b{display:block;font-size:21px;font-weight:var(--fw,400);line-height:1.25;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cz .fonts button span{font-size:11px;color:var(--dim)}
.cz .fonts button:hover{border-color:var(--amber)}
.cz .fonts button.on{border-color:var(--amber);background:var(--glass2);box-shadow:inset 0 0 0 1px var(--amber)}
.cz .sw{display:flex;gap:10px;flex-wrap:wrap}
.cz .sw button{width:38px;height:38px;border-radius:50%;border:2px solid transparent;position:relative;transition:transform .2s}
.cz .sw button:hover{transform:scale(1.08)}
.cz .sw button.on{border-color:var(--ink)}
.cz .sw button.on::after{content:"✓";position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:15px;text-shadow:0 1px 3px rgba(0,0,0,.6)}
.cz .rng{display:flex;align-items:center;gap:12px}
.cz input[type=range]{flex:1;accent-color:var(--amber)}
.cz .rng output{font-family:var(--mono);font-size:12px;color:var(--dim);width:44px;text-align:right}
.cz .tg{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:14px}
.cz .tg input{width:44px;height:26px;appearance:none;border-radius:13px;background:var(--line2);position:relative;cursor:pointer;transition:.25s;flex:none}
.cz .tg input::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.25s;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.cz .tg input:checked{background:var(--amber)}
.cz .tg input:checked::after{left:21px}
.cz .czf{padding:14px 24px calc(18px + env(safe-area-inset-bottom));border-top:1px solid var(--line);display:flex;gap:10px;justify-content:space-between;align-items:center}
.cz .saved{font-family:var(--mono);font-size:10.5px;color:var(--dim);letter-spacing:.1em}
@media (max-width:720px){.cz{top:auto;left:0;width:100vw;height:60vh;border-left:0;border-top:1px solid var(--line);border-radius:24px 24px 0 0;animation-name:czUp}}
@keyframes czUp{from{transform:translateY(100%)}}
`;document.head.append(st)})();

function loadFont(key){
  const f=FONTS[key]; if(!f||!f.gf) return;
  const id='gf-'+key; if(document.getElementById(id)) return;
  const l=document.createElement('link'); l.id=id; l.rel='stylesheet';
  l.href=`https://fonts.googleapis.com/css2?${f.gf}&display=swap`; document.head.append(l);
}
window.applyPrefs=function(){
  const f=FONTS[prefs.font]||FONTS.cinematic, a=ACCENTS[prefs.accent]||ACCENTS.amber, root=document.documentElement;
  loadFont(prefs.font);
  root.style.setProperty('--display',f.display); root.style.setProperty('--caps',f.caps);
  root.style.setProperty('--hweight',f.w); root.style.setProperty('--hscale',prefs.scale||1);
  let st=document.getElementById('accentStyle'); if(!st){st=document.createElement('style');st.id='accentStyle';document.head.append(st)}
  st.textContent=`:root:not([data-theme=light]){--amber:${a.d[0]};--amber2:${a.d[1]}}:root[data-theme=light]{--amber:${a.l[0]};--amber2:${a.l[1]}}`;
  const l1=$('#heroL1'),l2=$('#heroL2'),sub=$('#heroSub'),g=$('#greet');
  if(l1) l1.innerHTML=fmtRich(prefs.l1||'');
  if(l2){l2.innerHTML=fmtRich(prefs.l2||'');l2.parentNode.style.display=prefs.l2?'':'none'}
  if(sub){sub.innerHTML=fmtRich(prefs.sub||'');sub.style.display=prefs.sub?'':'none'}
  if(g){
    g.style.display=prefs.greet?'':'none';
    if(prefs.greetText) g.textContent=prefs.greetText;
    else if(window.__greetName){const h=new Date().getHours();g.textContent=`${h<12?'Good morning':h<18?'Good afternoon':'Good evening'}, ${window.__greetName}`}
  }
};
let saveT=null;
function savePrefs(remote=true){
  prefs.t=Date.now();
  try{localStorage.setItem('lumora-prefs',JSON.stringify(prefs))}catch(e){}
  applyPrefs();
  if(!remote) return;
  clearTimeout(saveT); const s=$('#czSaved'); if(s) s.textContent='Saving…';
  saveT=setTimeout(async()=>{
    try{const {error}=await sb.auth.updateUser({data:{lumora_prefs:prefs}});if(error)throw error;const s2=$('#czSaved');if(s2)s2.textContent='✓ Saved to your account'}
    catch(e){const s2=$('#czSaved');if(s2)s2.textContent='Saved on this device'}
  },900);
}
function syncPrefsFromAccount(){
  const remote=currentUser?.user_metadata?.lumora_prefs;
  if(remote&&(remote.t||0)>(prefs.t||0)){prefs={...PREF_DEFAULT,...remote};try{localStorage.setItem('lumora-prefs',JSON.stringify(prefs))}catch(e){}}
  applyPrefs();
}
applyPrefs();
(function waitUser(n){if(typeof currentUser!=='undefined'&&currentUser)return syncPrefsFromAccount();if(n<100)setTimeout(()=>waitUser(n+1),150)})(0);

window.openCustomize=function(){
  $('#umenu')?.classList.add('hidden');
  if($('.cz')){$('.cz').remove();return}
  window.scrollTo({top:0,behavior:'smooth'});
  Object.values(FONTS).length; Object.keys(FONTS).forEach(loadFont);
  const el=document.createElement('aside'); el.className='cz';
  el.innerHTML=`
    <div class="czh"><div><h3>Make it <em>yours.</em></h3><small>ปรับแต่งข้อความ ฟอนต์ และสี เห็นผลทันที</small></div><button class="ibtn" id="czX" aria-label="ปิด">✕</button></div>
    <div class="czb">
      <div class="grp">
        <div class="lbl">Headline <small>หัวเรื่องใหญ่</small></div>
        <input type="text" id="czL1" maxlength="40" value="${esc(prefs.l1)}" placeholder="บรรทัดที่ 1">
        <input type="text" id="czL2" maxlength="40" value="${esc(prefs.l2)}" placeholder="บรรทัดที่ 2" style="margin-top:8px">
        <div class="hint">ครอบคำด้วย *ดอกจัน* เพื่อทำเป็นตัวเอียงสีเน้น เช่น in *frames.*</div>
      </div>
      <div class="grp">
        <div class="lbl">Subtitle <small>คำอธิบายใต้หัวเรื่อง</small></div>
        <textarea id="czSub" maxlength="160">${esc(prefs.sub)}</textarea>
      </div>
      <div class="grp">
        <label class="tg">แสดงคำทักทายด้านบน <input type="checkbox" id="czG" ${prefs.greet?'checked':''}></label>
        <input type="text" id="czGT" maxlength="50" value="${esc(prefs.greetText)}" placeholder="ทักทายอัตโนมัติตามเวลา (เว้นว่างไว้ได้)" style="margin-top:10px">
      </div>
      <div class="grp">
        <div class="lbl">Typeface <small>รูปแบบตัวอักษร</small></div>
        <div class="fonts">${Object.entries(FONTS).map(([k,f])=>`<button data-font="${k}" class="${k===prefs.font?'on':''}" style="--fw:${f.w}"><b style="font-family:${f.display.replace(/"/g,"'")}">Aa ทรงจำ</b><span>${f.label} · ${f.th}</span></button>`).join('')}</div>
      </div>
      <div class="grp">
        <div class="lbl">Headline size <small>ขนาดหัวเรื่อง</small></div>
        <div class="rng"><input type="range" id="czS" min="0.6" max="1.4" step="0.05" value="${prefs.scale}"><output id="czSo">${Math.round(prefs.scale*100)}%</output></div>
      </div>
      <div class="grp" style="border-bottom:0">
        <div class="lbl">Accent color <small>สีเน้น</small></div>
        <div class="sw">${Object.entries(ACCENTS).map(([k,a])=>`<button data-acc="${k}" class="${k===prefs.accent?'on':''}" title="${a.th}" style="background:linear-gradient(135deg,${a.d[0]},${a.l[0]})"></button>`).join('')}</div>
      </div>
    </div>
    <div class="czf"><button class="pill line sm" id="czReset"><span>Reset</span></button><span class="saved" id="czSaved"></span><button class="pill solid sm" id="czDone"><span>Done</span></button></div>`;
  document.body.append(el);
  const upd=(k,v)=>{prefs[k]=v;savePrefs()};
  el.querySelector('#czX').onclick=()=>el.remove();
  el.querySelector('#czDone').onclick=()=>el.remove();
  el.querySelector('#czL1').oninput=e=>upd('l1',e.target.value);
  el.querySelector('#czL2').oninput=e=>upd('l2',e.target.value);
  el.querySelector('#czSub').oninput=e=>upd('sub',e.target.value);
  el.querySelector('#czG').onchange=e=>upd('greet',e.target.checked);
  el.querySelector('#czGT').oninput=e=>upd('greetText',e.target.value);
  el.querySelector('#czS').oninput=e=>{el.querySelector('#czSo').textContent=Math.round(e.target.value*100)+'%';upd('scale',+e.target.value)};
  el.querySelector('.fonts').onclick=e=>{const b=e.target.closest('[data-font]');if(!b)return;el.querySelectorAll('[data-font]').forEach(x=>x.classList.toggle('on',x===b));upd('font',b.dataset.font)};
  el.querySelector('.sw').onclick=e=>{const b=e.target.closest('[data-acc]');if(!b)return;el.querySelectorAll('[data-acc]').forEach(x=>x.classList.toggle('on',x===b));upd('accent',b.dataset.acc)};
  el.querySelector('#czReset').onclick=()=>{if(!confirm('คืนค่าเริ่มต้นทั้งหมด?'))return;prefs={...PREF_DEFAULT};savePrefs();el.remove();openCustomize()};
};
$('#customBtn')?.addEventListener('click',e=>{e.stopPropagation();openCustomize()});
(function addMenu(){const um=$('#umenu'),lo=$('#logoutBtn');if(!um)return;const b=document.createElement('button');
  b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7V4h16v3M9 20h6M12 4v16"/></svg>ปรับแต่งหน้า (ฟอนต์ / ข้อความ / สี)';
  b.onclick=openCustomize;um.insertBefore(b,um.querySelector('#menuShares')||lo)})();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.cz')&&!$('#ov')&&!$('#lb'))$('.cz').remove()});

/* ================= SHARED ALBUMS (with friends) ================= */
window.sharedAlbums=[]; window.memberNames={};
(function saCSS(){const st=document.createElement('style');st.textContent=`
.sa-list{display:flex;flex-direction:column;gap:10px}
.sa-item{display:flex;align-items:center;gap:14px;padding:14px 16px;border:1px solid var(--line);border-radius:18px;cursor:pointer;transition:.2s;text-align:left;width:100%}
.sa-item:hover{border-color:var(--amber);background:var(--glass)}
.sa-item .cov{width:56px;height:56px;border-radius:14px;background:var(--card) center/cover;flex:none;display:grid;place-items:center;font-size:22px}
.sa-item b{display:block;font-family:var(--display);font-weight:400;font-size:22px;line-height:1.1}
.sa-item small{font-size:12px;color:var(--dim)}
.sa-item .av{margin-left:auto;display:flex}
.av span{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--amber),var(--rose));color:#1a1208;font-family:var(--display);font-size:14px;border:2px solid var(--bg2);margin-left:-8px}
.av span:first-child{margin-left:0}
.sa-new{display:flex;gap:8px;margin-top:14px}
.sa-new input{flex:1;min-width:0;background:var(--glass);border:1px solid var(--line2);border-radius:999px;padding:11px 16px;outline:none;font-size:14px;color:var(--ink)}
.sa-new input:focus{border-color:var(--amber)}
.sa-sec{font-family:var(--thai);font-size:12px;letter-spacing:.02em;font-weight:500;text-transform:uppercase;color:var(--dim);margin:22px 0 10px;display:flex;justify-content:space-between}
.sa-sec:first-child{margin-top:4px}
.sa-inv{display:flex;align-items:center;gap:10px;padding:12px 14px;border:1px solid rgba(233,184,114,.4);background:rgba(233,184,114,.07);border-radius:16px;margin-bottom:8px}
.sa-inv div{flex:1;font-size:14px}
.sa-inv small{display:block;color:var(--dim);font-size:12px}
.sa-mem{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}
.sa-mem:last-child{border-bottom:0}
.sa-mem .av span{width:34px;height:34px;font-size:16px;margin:0}
.sa-mem div{flex:1;font-size:14.5px}
.sa-mem small{display:block;font-size:11.5px;color:var(--dim)}
.sa-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.invite-pill{position:fixed;left:50%;transform:translateX(-50%);top:calc(76px + env(safe-area-inset-top));z-index:35;display:flex;align-items:center;gap:10px;padding:10px 18px;border-radius:999px;background:var(--ink);color:var(--on-ink);font-size:13.5px;box-shadow:0 14px 34px var(--shadow);cursor:pointer;animation:toast .6s var(--ease)}
.invite-pill b{background:var(--amber);color:#1a1208;border-radius:999px;padding:1px 8px;font-size:12px}
`;document.head.append(st)})();

const initial=n=>esc((n||'?').trim().charAt(0).toUpperCase());
async function loadSharedAlbums(){
  const {data,error}=await sb.from('albums').select('id,name,owner_id,invite_token,created_at,album_members(user_id,display_name,role)').order('created_at',{ascending:false});
  if(error){console.error(error);return}
  window.sharedAlbums=data||[]; const names={};
  data.forEach(a=>(a.album_members||[]).forEach(m=>{if(m.display_name)names[m.user_id]=m.display_name}));
  window.memberNames=names;
}
async function refreshAll(){
  await loadSharedAlbums();
  try{memories=await cloudLoad();await signMany(memories.slice(0,60))}catch(e){console.error(e)}
  render();
}
const joinURL=t=>`${appBase}index.html#join=${t}`;

async function processJoin(){
  let t=null; try{t=localStorage.getItem('lumora-join')}catch(e){}
  if(!t) return false;
  try{localStorage.removeItem('lumora-join')}catch(e){}
  const {data,error}=await sb.rpc('join_album',{p_token:t});
  if(error||!data){toast('ลิงก์เชิญไม่ถูกต้อง หรือถูกเปลี่ยนแล้ว');return false}
  toast(`เข้าร่วมอัลบั้ม "${data.name}" แล้ว 🎉`);
  await refreshAll(); album='shared:'+data.id; renderFilters(); renderGrid();
  return true;
}
async function checkInvites(){
  const {data,error}=await sb.rpc('my_invites'); document.querySelector('.invite-pill')?.remove();
  if(error||!data||!data.length) return [];
  const p=document.createElement('div'); p.className='invite-pill';
  p.innerHTML=`👥 คุณได้รับคำชวนเข้าอัลบั้มร่วม <b>${data.length}</b>`;
  p.onclick=()=>{p.remove();openAlbums()}; document.body.append(p);
  return data;
}

window.openAlbums=async function(){
  $('#umenu')?.classList.add('hidden');
  await loadSharedAlbums();
  const {data:inv}=await sb.rpc('my_invites');
  const list=window.sharedAlbums;
  const count=id=>memories.filter(m=>m.sharedAlbum===id).length;
  const cover=id=>{const m=memories.find(x=>x.sharedAlbum===id);return m?(urlCache.get(m.id)||{}).thumb:''};
  await signMany(list.map(a=>memories.find(x=>x.sharedAlbum===a.id)).filter(Boolean));
  modal(`<div class="mhead"><div><h3>Shared <em>albums.</em></h3><small>อัลบั้มร่วมกับเพื่อน · ทุกคนเพิ่มรูปได้ แก้/ลบได้เฉพาะรูปตัวเอง</small></div><button class="ibtn" data-close aria-label="ปิด">✕</button></div>
    <div class="mbody">
      ${(inv||[]).length?`<div class="sa-sec">คำเชิญ <span>${inv.length}</span></div>${inv.map(i=>`<div class="sa-inv"><div>👥 <b>${esc(i.name)}</b><small>${esc(i.invited_by_name)} ชวนคุณเข้าอัลบั้มนี้</small></div>
        <button class="pill line sm" data-dec="${i.album_id}"><span>ไม่รับ</span></button><button class="pill solid sm" data-acc="${i.album_id}"><span>เข้าร่วม</span></button></div>`).join('')}`:''}
      <div class="sa-sec">อัลบั้มร่วมของฉัน <span>${list.length}</span></div>
      ${list.length?`<div class="sa-list">${list.map(a=>{const mem=a.album_members||[];const c=cover(a.id);return `<button class="sa-item" data-open-album="${a.id}">
        <span class="cov" style="${c?`background-image:url('${c}')`:''}">${c?'':'👥'}</span>
        <span><b>${esc(a.name)}</b><small>${count(a.id)} รูป · ${mem.length} คน${a.owner_id===currentUser.id?' · คุณเป็นเจ้าของ':''}</small></span>
        <span class="av">${mem.slice(0,4).map(m=>`<span title="${esc(m.display_name||'')}">${initial(m.display_name)}</span>`).join('')}</span></button>`}).join('')}</div>`
        :`<p class="th-sub" style="font-size:13.5px">ยังไม่มีอัลบั้มร่วม สร้างอัลบั้มแล้วส่งลิงก์ชวนเพื่อนได้เลย</p>`}
      <div class="sa-sec">สร้างอัลบั้มใหม่</div>
      <div class="sa-new"><input id="saName" maxlength="80" placeholder="เช่น ทริปเชียงใหม่กับแก๊ง"><button class="pill solid sm" id="saCreate"><span>+ สร้าง</span></button></div>
    </div>`);
  const ov=$('#ov');
  $('#saCreate').onclick=async()=>{
    const n=$('#saName').value.trim(); if(!n) return $('#saName').focus();
    const {data,error}=await sb.rpc('create_shared_album',{p_name:n});
    if(error) return toast('สร้างไม่สำเร็จ: '+error.message);
    await loadSharedAlbums(); renderFilters(); openAlbum(data.id,true);
  };
  $('#saName').onkeydown=e=>{if(e.key==='Enter')$('#saCreate').click()};
  ov.addEventListener('click',async e=>{
    const o=e.target.closest('[data-open-album]'); if(o) return openAlbum(o.dataset.openAlbum);
    const ac=e.target.closest('[data-acc]'), dc=e.target.closest('[data-dec]');
    if(ac||dc){const id=(ac||dc).dataset.acc||(ac||dc).dataset.dec;
      const {error}=await sb.rpc('respond_invite',{p_album:id,p_accept:!!ac});
      if(error) return toast('ไม่สำเร็จ ลองใหม่อีกครั้ง');
      toast(ac?'เข้าร่วมอัลบั้มแล้ว 🎉':'ปฏิเสธคำเชิญแล้ว');
      document.querySelector('.invite-pill')?.remove();
      if(ac) await refreshAll(); openAlbums();}
  });
};

window.openAlbum=async function(id,justCreated){
  await loadSharedAlbums();
  const a=window.sharedAlbums.find(x=>x.id===id); if(!a) return openAlbums();
  const owner=a.owner_id===currentUser.id, mem=a.album_members||[], url=joinURL(a.invite_token);
  let invites=[]; if(owner){const r=await sb.from('album_invites').select('email,created_at').eq('album_id',id);invites=r.data||[]}
  const n=memories.filter(m=>m.sharedAlbum===id).length;
  modal(`<div class="mhead"><div><h3>${esc(a.name)}<em>.</em></h3><small>อัลบั้มร่วม · ${n} รูป · ${mem.length} คน${justCreated?' · สร้างแล้ว! ชวนเพื่อนได้เลย':''}</small></div><button class="ibtn" data-close aria-label="ปิด">✕</button></div>
    <div class="mbody">
      <div class="sa-row" style="margin-top:0">
        <button class="pill solid sm" id="saView"><span>ดูรูปในอัลบั้ม</span></button>
        <button class="pill line sm" id="saAdd"><span>+ เพิ่มรูป</span></button>
        <button class="pill line sm" id="saPlay"><span>▶ Film</span></button>
      </div>
      <div class="sa-sec">ชวนด้วยลิงก์</div>
      <div class="sharebox" style="margin:0"><input id="saUrl" value="${esc(url)}" readonly><button class="pill solid sm" id="saCopy"><span>Copy</span></button></div>
      <div class="sa-row">${navigator.share?`<button class="pill line sm" id="saShare"><span>ส่งทาง LINE / แอปอื่น…</span></button>`:''}${owner?`<button class="pill line sm" id="saReset"><span>เปลี่ยนลิงก์ใหม่</span></button>`:''}</div>
      <p class="th-sub" style="font-size:12.5px;margin-top:8px">เพื่อนกดลิงก์ › ล็อกอิน/สมัคร › เข้าอัลบั้มอัตโนมัติ</p>
      ${owner?`<div class="sa-sec">ชวนด้วยอีเมล</div>
      <div class="sa-new" style="margin-top:0"><input id="saEmail" type="email" placeholder="อีเมลที่เพื่อนใช้สมัคร LUMORA"><button class="pill solid sm" id="saInvite"><span>ชวน</span></button></div>
      <p class="th-sub" style="font-size:12.5px;margin-top:8px">เพื่อนจะเห็นคำเชิญตอนล็อกอินด้วยอีเมลนี้</p>
      ${invites.length?`<div style="margin-top:8px">${invites.map(i=>`<div class="sa-mem"><span class="av"><span>✉</span></span><div>${esc(i.email)}<small>รอตอบรับ</small></div><button class="pill line sm" data-uninv="${esc(i.email)}"><span>ยกเลิก</span></button></div>`).join('')}</div>`:''}`:''}
      <div class="sa-sec">สมาชิก <span>${mem.length}</span></div>
      <div>${mem.map(m=>`<div class="sa-mem"><span class="av"><span>${initial(m.display_name)}</span></span><div>${esc(m.display_name||'สมาชิก')}${m.user_id===currentUser.id?' (คุณ)':''}<small>${m.role==='owner'?'เจ้าของอัลบั้ม':'สมาชิก'}</small></div>
        ${owner&&m.role!=='owner'?`<button class="pill line sm" data-kick="${m.user_id}" style="color:var(--rose)"><span>เอาออก</span></button>`:''}</div>`).join('')}</div>
    </div>
    <div class="mfoot">
      <button class="pill line" id="saBack" style="margin-right:auto"><span>← อัลบั้มทั้งหมด</span></button>
      ${owner?`<button class="pill line" id="saDel" style="color:var(--rose)"><span>ลบอัลบั้ม</span></button>`:`<button class="pill line" id="saLeave" style="color:var(--rose)"><span>ออกจากอัลบั้ม</span></button>`}
    </div>`);
  const go=()=>{closeModal();album='shared:'+id;view='all';document.querySelectorAll('[data-view]').forEach(x=>x.classList.toggle('on',x.dataset.view==='all'));moveGlider();render();document.getElementById('archive').scrollIntoView({behavior:'smooth'})};
  $('#saView').onclick=go;
  $('#saAdd').onclick=()=>{closeModal();album='shared:'+id;renderFilters();pickFiles()};
  $('#saPlay').onclick=()=>{closeModal();openSlideshow(memories.filter(m=>m.sharedAlbum===id),a.name)};
  $('#saBack').onclick=()=>openAlbums();
  $('#saCopy').onclick=async()=>{try{await navigator.clipboard.writeText(url)}catch(e){$('#saUrl').select();document.execCommand('copy')}toast('คัดลอกลิงก์เชิญแล้ว')};
  if($('#saShare')) $('#saShare').onclick=()=>navigator.share({title:`มาร่วมอัลบั้ม "${a.name}" ใน LUMORA`,text:`มาเก็บความทรงจำด้วยกันในอัลบั้ม "${a.name}"`,url}).catch(()=>{});
  if($('#saReset')) $('#saReset').onclick=async()=>{
    if(!confirm('เปลี่ยนลิงก์ใหม่? ลิงก์เดิมจะใช้ไม่ได้อีก (สมาชิกเดิมยังอยู่)')) return;
    const {error}=await sb.rpc('reset_album_link',{p_album:id}); if(error) return toast('ไม่สำเร็จ'); toast('เปลี่ยนลิงก์แล้ว'); openAlbum(id)};
  if($('#saInvite')) $('#saInvite').onclick=async()=>{
    const em=$('#saEmail').value.trim().toLowerCase(); if(!/^\S+@\S+\.\S+$/.test(em)) return toast('กรอกอีเมลให้ถูกต้อง');
    const {error}=await sb.from('album_invites').insert({album_id:id,email:em});
    if(error&&!/duplicate/i.test(error.message)) return toast('ชวนไม่สำเร็จ: '+error.message);
    toast('ส่งคำเชิญแล้ว'); openAlbum(id);
  };
  if($('#saEmail')) $('#saEmail').onkeydown=e=>{if(e.key==='Enter')$('#saInvite').click()};
  $('#ov').addEventListener('click',async e=>{
    const k=e.target.closest('[data-kick]'), u=e.target.closest('[data-uninv]');
    if(k){if(!confirm('เอาสมาชิกคนนี้ออกจากอัลบั้ม? (รูปที่เขาอัปไว้จะยังอยู่ในอัลบั้ม ถ้าจะลบให้ลบทีละรูป)'))return;
      const {error}=await sb.from('album_members').delete().eq('album_id',id).eq('user_id',k.dataset.kick);
      if(error) return toast('ไม่สำเร็จ'); toast('เอาออกแล้ว'); openAlbum(id)}
    if(u){await sb.from('album_invites').delete().eq('album_id',id).eq('email',u.dataset.uninv);openAlbum(id)}
  });
  if($('#saLeave')) $('#saLeave').onclick=async()=>{
    if(!confirm(`ออกจากอัลบั้ม "${a.name}"? รูปที่คุณอัปไว้ในอัลบั้มนี้จะยังอยู่ให้เพื่อนเห็น (ลบเองได้ก่อนออก)`)) return;
    const {error}=await sb.from('album_members').delete().eq('album_id',id).eq('user_id',currentUser.id);
    if(error) return toast('ไม่สำเร็จ'); closeModal(); if(album==='shared:'+id) album=''; toast('ออกจากอัลบั้มแล้ว'); refreshAll()};
  if($('#saDel')) $('#saDel').onclick=async()=>{
    if(!confirm(`ลบอัลบั้มร่วม "${a.name}"? สมาชิกจะเข้าอัลบั้มไม่ได้อีก รูปทุกรูปไม่ถูกลบ แต่จะกลับเป็นรูปส่วนตัวของคนที่อัป`)) return;
    const {error}=await sb.from('albums').delete().eq('id',id);
    if(error) return toast('ลบไม่สำเร็จ'); closeModal(); if(album==='shared:'+id) album=''; toast('ลบอัลบั้มแล้ว'); refreshAll()};
};

(function wireShared(){
  const v=document.querySelector('.archive .views');
  if(v){const b=document.createElement('button');b.className='pill line';b.innerHTML='<span>👥 Shared albums</span>';b.onclick=()=>openAlbums();v.insertBefore(b,v.children[1])}
  const um=$('#umenu'), first=um?.querySelector('#menuShares');
  if(um){const b=document.createElement('button');b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></svg>อัลบั้มร่วมกับเพื่อน';b.onclick=openAlbums;um.insertBefore(b,first||$('#logoutBtn'))}
  // after login: load albums, process invite link, check email invites
  (function wait(n){
    if(typeof currentUser!=='undefined'&&currentUser&&typeof memories!=='undefined'&&document.querySelector('#main .group,#main .empty')){
      loadSharedAlbums().then(async()=>{renderFilters();renderGrid();const j=await processJoin();checkInvites()});return}
    if(n<150) setTimeout(()=>wait(n+1),200);
  })(0);
})();

/* ================= THAI TEXT FIX: wide letter-spacing breaks Thai glyphs ================= */
(function thaiSpacing(){
  const st=document.createElement('style');
  st.textContent='.th-fix{letter-spacing:.01em!important;text-transform:none!important;font-family:var(--thai)!important}.pill.th-fix{font-size:13px!important}';
  document.head.append(st);
  const TH=/[฀-๿]/, SEL='.pill,.sa-sec,.eyebrow,.lbl,.form label,.ntag,.chapter,.seg button,.ss .hud,.yrv .eyebrow';
  const scan=root=>{(root.querySelectorAll?root:document).querySelectorAll(SEL).forEach(el=>{
    const own=[...el.childNodes].filter(n=>n.nodeType===3||n.tagName==='SPAN'||n.tagName==='B').map(n=>n.textContent).join('');
    el.classList.toggle('th-fix',TH.test(own)&&!(el.matches('.form label')))})};
  scan(document);
  new MutationObserver(ms=>{for(const m of ms) m.addedNodes.forEach(n=>{if(n.nodeType===1){scan(n);if(n.matches?.(SEL))scan(n.parentNode)}})})
    .observe(document.body,{childList:true,subtree:true});
})();

/* =====================================================================
   TRASH · MULTI-SELECT · COMMENTS & REACTIONS · REALTIME · PHOTO EDITOR
   ===================================================================== */
(function moreCSS(){const st=document.createElement('style');st.textContent=`
.toast.act{display:flex;align-items:center;gap:14px;padding:10px 10px 10px 22px}
.toast.act span{white-space:nowrap}
.toast.act button{white-space:nowrap;padding:7px 14px;border-radius:999px;background:var(--amber);color:#1a1208;font-weight:500;font-size:13px}
/* trash */
.tr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px}
.tr-it{position:relative;border-radius:14px;overflow:hidden;aspect-ratio:1;background:var(--card) center/cover;cursor:pointer;border:2px solid transparent}
.tr-it.on{border-color:var(--amber)}
.tr-it small{position:absolute;left:6px;bottom:6px;font-size:10.5px;padding:2px 7px;border-radius:999px;background:rgba(0,0,0,.6);color:#fff}
.tr-it i{position:absolute;right:6px;top:6px;width:22px;height:22px;border-radius:50%;border:2px solid #fff;background:rgba(0,0,0,.3)}
.tr-it.on i{background:var(--amber)}
/* multi-select */
body.selecting .card{cursor:pointer;--rx:0deg!important;--ry:0deg!important}
body.selecting .card img{transform:none!important}
body.selecting .card .meta,body.selecting .card .fav,body.selecting .card .who{opacity:0!important;pointer-events:none}
.card .selmark{position:absolute;left:12px;top:12px;z-index:4;width:28px;height:28px;border-radius:50%;border:2px solid #fff;background:rgba(0,0,0,.3);display:none;place-items:center;color:#1a1208;font-size:15px;box-shadow:0 2px 8px rgba(0,0,0,.4)}
body.selecting .card .selmark{display:grid}
body.selecting .card .vbadge{left:auto;right:12px}
.card.sel .selmark{background:var(--amber);border-color:var(--amber)}
.card.sel .selmark::after{content:"✓"}
.card.sel{outline:3px solid var(--amber);outline-offset:-3px;--ty:-2px}
.card.sel img{filter:brightness(.82)}
.selbar{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:46;display:flex;align-items:center;gap:6px;padding:8px;border-radius:999px;
  background:var(--panel);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid var(--line2);box-shadow:0 20px 50px var(--shadow);animation:toast .4s var(--ease);max-width:calc(100vw - 20px);overflow-x:auto}
.selbar .cnt{padding:0 12px 0 10px;font-family:var(--mono);font-size:12px;white-space:nowrap}
.selbar button{display:flex;align-items:center;gap:6px;padding:10px 14px;border-radius:999px;font-size:13px;white-space:nowrap;transition:.2s}
.selbar button:hover{background:var(--glass2)}
.selbar .danger{color:var(--rose)}
.selbar .done{background:var(--ink);color:var(--on-ink)}
body.selecting .fab{display:none!important}
/* social */
.soc{position:absolute;left:12px;bottom:12px;z-index:3;display:flex;gap:6px;transition:opacity .3s}
.soc:empty{display:none}
.soc span{display:flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;background:rgba(0,0,0,.5);backdrop-filter:blur(8px);color:#fff;font-size:11px;font-family:var(--mono)}
.card:hover .soc{opacity:0}
#lbSocial{border-top:1px solid var(--line);padding-top:16px;display:flex;flex-direction:column;gap:12px}
.rx{display:flex;flex-wrap:wrap;gap:6px}
.rx button{display:flex;align-items:center;gap:5px;padding:6px 11px;border-radius:999px;border:1px solid var(--line2);font-size:15px;transition:.2s}
.rx button small{font-family:var(--mono);font-size:11px;color:var(--dim)}
.rx button.mine{border-color:var(--amber);background:rgba(233,184,114,.14)}
.rx button:hover{transform:translateY(-2px)}
.rx button.pop{animation:heart .5s var(--ease)}
.cm-list{display:flex;flex-direction:column;gap:12px;max-height:38vh;overflow-y:auto;overflow-x:hidden}
.cm-wrap{position:relative;border-radius:14px;overflow:hidden;--p:0}
.cm-wrap .cm{position:relative;z-index:1;background:var(--bg2);padding:6px 2px;touch-action:pan-y;will-change:transform}
.cm-act{position:absolute;top:0;right:0;bottom:0;width:100%;display:flex;align-items:center;justify-content:flex-end;gap:6px;padding-right:22px;
  background:var(--rose);color:#fff;font-size:13px;font-weight:500;opacity:calc(.25 + var(--p)*.75);border-radius:14px}
.cm-act .ic{display:inline-block;transform:scale(calc(.6 + var(--p)*.4)) rotate(calc((1 - var(--p))*-25deg));transition:transform .15s}
.cm-wrap.arm .cm-act{background:#c0392b}
.cm-wrap.arm .cm-act .ic{transform:scale(1.35);animation:shake .4s}
.cm-wrap.going .cm-act{background:#c0392b}
@keyframes shake{25%{transform:scale(1.35) rotate(-12deg)}75%{transform:scale(1.35) rotate(12deg)}}
.cm-hint{display:none;font-size:11px;color:var(--faint);text-align:center;margin-top:-4px}
@media (hover:none){.cm .del{display:none}.cm-hint{display:block}}
.cm{display:flex;gap:10px;animation:fade .4s}
.cm .av span{width:30px;height:30px;font-size:14px;margin:0}
.cm div{flex:1;min-width:0}
.cm b{font-weight:500;font-size:13px}
.cm small{color:var(--faint);font-size:11px;margin-left:6px}
.cm p{font-size:14px;line-height:1.55;white-space:pre-wrap;word-wrap:break-word;color:var(--ink2);margin-top:2px}
.cm .del{font-size:11px;color:var(--faint);margin-top:2px}
.cm .del:hover{color:var(--rose)}
.cm-form{display:flex;gap:8px;align-items:flex-end}
.cm-form textarea{flex:1;min-width:0;background:var(--glass);border:1px solid var(--line2);border-radius:18px;padding:10px 14px;outline:none;resize:none;font-size:14px;color:var(--ink);max-height:120px;font-family:var(--thai)}
.cm-form textarea:focus{border-color:var(--amber)}
.cm-form button{width:40px;height:40px;border-radius:50%;background:var(--ink);color:var(--on-ink);display:grid;place-items:center;flex:none}
.live-dot{position:fixed;right:16px;top:calc(76px + env(safe-area-inset-top));z-index:34;font-family:var(--mono);font-size:10px;letter-spacing:.15em;color:var(--dim);display:flex;align-items:center;gap:6px;pointer-events:none;opacity:0;transition:opacity .6s}
.live-dot.on{opacity:.8}
.live-dot i{width:6px;height:6px;border-radius:50%;background:#7ccf8a;box-shadow:0 0 8px #7ccf8a}
/* editor */
.ed{position:fixed;inset:0;z-index:70;background:#0a0908;color:#efe7da;display:grid;grid-template-rows:auto 1fr auto;animation:fade .3s;padding-top:env(safe-area-inset-top)}
.ed header{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;position:static;pointer-events:auto}
.ed header button{padding:10px 18px;border-radius:999px;font-size:14px;color:#efe7da}
.ed header .ok{background:#efe7da;color:#0b0907;font-weight:500}
.ed header b{font-family:var(--display);font-weight:400;font-size:22px}
.ed .view{position:relative;display:grid;place-items:center;overflow:hidden;touch-action:none;padding:10px}
.ed canvas{max-width:100%;max-height:100%;box-shadow:0 20px 50px rgba(0,0,0,.6);cursor:grab;border-radius:4px}
.ed canvas:active{cursor:grabbing}
.ed .panel{padding:10px 16px calc(14px + env(safe-area-inset-bottom));background:#14110f;border-top:1px solid rgba(239,231,218,.08)}
.ed .tabs{display:flex;justify-content:center;gap:6px;margin-bottom:10px}
.ed .tabs button{padding:8px 16px;border-radius:999px;font-size:13px;color:#9a8f82}
.ed .tabs button.on{background:#efe7da;color:#0b0907}
.ed .row{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 6px;justify-content:safe center}
.ed .chip{padding:9px 14px;border-radius:999px;border:1px solid rgba(239,231,218,.2);font-size:13px;white-space:nowrap;color:#efe7da}
.ed .chip.on{border-color:#e9b872;color:#f7d9a3;background:rgba(233,184,114,.12)}
.ed .flt{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11.5px;color:#9a8f82;flex:none}
.ed .flt canvas{width:64px;height:64px;border-radius:12px;object-fit:cover;box-shadow:none;border:2px solid transparent;cursor:pointer}
.ed .flt.on canvas{border-color:#e9b872}
.ed .flt.on{color:#f7d9a3}
.ed .sl{display:grid;grid-template-columns:84px 1fr 36px;align-items:center;gap:10px;font-size:12.5px;max-width:560px;margin:0 auto 4px}
.ed .sl input{accent-color:#e9b872}
.ed .sl output{font-family:var(--mono);font-size:11px;color:#9a8f82;text-align:right}
.ed .zoom{display:grid;grid-template-columns:84px 1fr 36px;align-items:center;gap:10px;font-size:12.5px;max-width:560px;margin:8px auto 0}
`;document.head.append(st)})();

function toastAction(text,label,fn,ms=6000){
  document.querySelectorAll('.toast').forEach(x=>x.remove());
  const e=document.createElement('div'); e.className='toast act';
  e.innerHTML=`<span>${text}</span><button>${label}</button>`;
  e.querySelector('button').onclick=()=>{e.remove();fn()};
  document.body.append(e); setTimeout(()=>e.remove(),ms);
}

/* ---------- TRASH ---------- */
window.trashItems=window.trashItems||[];
window.trashMany=async function(list){
  list=list.filter(isMine); if(!list.length){toast('ลบได้เฉพาะรูปของตัวเอง');return false}
  const ids=list.map(m=>m.id), now=new Date().toISOString();
  const {error}=await sb.from('memories').update({deleted_at:now}).in('id',ids);
  if(error){toast('ลบไม่สำเร็จ ลองใหม่อีกครั้ง');return false}
  memories=memories.filter(m=>!ids.includes(m.id)); list.forEach(m=>m.deletedAt=now); trashItems.unshift(...list);
  render();
  toastAction(`ย้าย ${list.length} รายการไปถังขยะแล้ว`,'เลิกทำ',()=>restoreMany(list));
  return true;
};
async function restoreMany(list){
  const ids=list.map(m=>m.id);
  const {error}=await sb.from('memories').update({deleted_at:null}).in('id',ids);
  if(error) return toast('กู้คืนไม่สำเร็จ');
  trashItems=trashItems.filter(m=>!ids.includes(m.id)); list.forEach(m=>m.deletedAt=null); memories.push(...list);
  render(); toast(`กู้คืน ${list.length} รายการแล้ว`);
}
async function purgeForever(list){
  for(const m of list){try{await cloudDelete(m)}catch(e){console.error(e)}}
  const ids=list.map(m=>m.id); trashItems=trashItems.filter(m=>!ids.includes(m.id));
}
async function autoPurge(){ // items older than 30 days
  const old=trashItems.filter(m=>Date.now()-Date.parse(m.deletedAt)>30*864e5);
  if(old.length) await purgeForever(old);
}
window.openTrash=async function(){
  $('#umenu')?.classList.add('hidden');
  await signMany(trashItems);
  const sel=new Set();
  const draw=()=>{
    const days=m=>Math.max(0,30-Math.floor((Date.now()-Date.parse(m.deletedAt))/864e5));
    modal(`<div class="mhead"><div><h3>Trash<em>.</em></h3><small>รายการที่ลบจะอยู่ที่นี่ 30 วัน แล้วลบถาวรอัตโนมัติ · แตะเพื่อเลือก</small></div><button class="ibtn" data-close aria-label="ปิด">✕</button></div>
      <div class="mbody">${trashItems.length?`<div class="tr-grid">${trashItems.map(m=>`<div class="tr-it ${sel.has(m.id)?'on':''}" data-t="${m.id}" style="background-image:url('${(urlCache.get(m.id)||{}).thumb||''}')"><i></i><small>เหลือ ${days(m)} วัน</small></div>`).join('')}</div>`
        :`<p class="th-sub">ถังขยะว่างเปล่า</p>`}</div>
      <div class="mfoot">${trashItems.length?`
        <button class="pill line" id="tEmpty" style="margin-right:auto;color:var(--rose)"><span>ลบถาวรทั้งหมด</span></button>
        <button class="pill line" id="tDel" ${sel.size?'':'disabled'} style="color:var(--rose)"><span>ลบถาวร${sel.size?` (${sel.size})`:''}</span></button>
        <button class="pill solid" id="tRes" ${sel.size?'':'disabled'}><span>กู้คืน${sel.size?` (${sel.size})`:''}</span></button>`:''}</div>`);
    $('#ov').addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){sel.has(t.dataset.t)?sel.delete(t.dataset.t):sel.add(t.dataset.t);draw()}});
    const pick=()=>trashItems.filter(m=>sel.has(m.id));
    if($('#tRes')) $('#tRes').onclick=async()=>{await restoreMany(pick());sel.clear();draw()};
    if($('#tDel')) $('#tDel').onclick=async()=>{if(!confirm(`ลบถาวร ${sel.size} รายการ? กู้คืนไม่ได้อีก`))return;await purgeForever(pick());sel.clear();toast('ลบถาวรแล้ว');draw()};
    if($('#tEmpty')) $('#tEmpty').onclick=async()=>{if(!confirm(`ลบถาวรทั้งหมด ${trashItems.length} รายการ? กู้คืนไม่ได้อีก`))return;await purgeForever([...trashItems]);toast('ล้างถังขยะแล้ว');draw()};
  };
  draw();
};

/* ---------- MULTI-SELECT ---------- */
let selecting=false; const selected=new Set();
function setSelecting(on){
  selecting=on; document.body.classList.toggle('selecting',on);
  if(!on){selected.clear();document.querySelectorAll('.card.sel').forEach(c=>c.classList.remove('sel'));$('.selbar')?.remove();return}
  stopAuto(); drawSelbar();
}
function toggleSel(id){
  selected.has(id)?selected.delete(id):selected.add(id);
  document.querySelectorAll(`.card[data-open="${id}"]`).forEach(c=>c.classList.toggle('sel',selected.has(id)));
  drawSelbar();
}
function drawSelbar(){
  let b=$('.selbar'); if(!b){b=document.createElement('div');b.className='selbar';document.body.append(b)}
  const n=selected.size;
  b.innerHTML=`<span class="cnt">${n} selected</span>
    <button data-sa="all">เลือกทั้งหมด</button>
    <button data-sa="fav" ${n?'':'disabled'}>♥︎ หัวใจ</button>
    <button data-sa="album" ${n?'':'disabled'}>📁 อัลบั้ม</button>
    ${(window.sharedAlbums||[]).length?`<button data-sa="shared" ${n?'':'disabled'}>👥 อัลบั้มร่วม</button>`:''}
    <button data-sa="del" class="danger" ${n?'':'disabled'}>🗑 ลบ</button>
    <button data-sa="done" class="done">เสร็จ</button>`;
}
const pickSel=()=>memories.filter(m=>selected.has(m.id));
async function bulkUpdate(list,patch,label){
  const mine=list.filter(isMine), skip=list.length-mine.length;
  if(!mine.length) return toast('แก้ได้เฉพาะรูปของตัวเอง');
  let ok=0; for(const m of mine){const old={...m};Object.assign(m,patch);try{await cloudUpdate(m);ok++}catch(e){Object.assign(m,old)}}
  render(); toast(`${label} ${ok} รายการ${skip?` · ข้าม ${skip} รูปของเพื่อน`:''}`);
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('.selbar [data-sa]'); if(!b) return;
  const a=b.dataset.sa, list=pickSel();
  if(a==='done') return setSelecting(false);
  if(a==='all'){filtered().forEach(m=>selected.add(m.id));document.querySelectorAll('#main .card').forEach(c=>c.classList.add('sel'));return drawSelbar()}
  if(a==='fav'){const allFav=list.filter(isMine).every(m=>m.fav);await bulkUpdate(list,{fav:!allFav},allFav?'เอาหัวใจออก':'กดหัวใจ');return setSelecting(false)}
  if(a==='del'){const ok=await trashMany(list);if(ok)setSelecting(false);return}
  if(a==='album'){
    const albums=[...new Set(memories.map(x=>x.album).filter(Boolean))];
    modal(`<div class="mhead"><div><h3>Move to <em>album.</em></h3><small>ใส่ ${list.length} รายการเข้าอัลบั้ม (เว้นว่าง = เอาออกจากอัลบั้ม)</small></div><button class="ibtn" data-close>✕</button></div>
      <div class="mbody"><input class="inp" id="bAlbum" list="bAl" placeholder="ชื่ออัลบั้ม"><datalist id="bAl">${albums.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
      <div class="apick">${albums.map(x=>`<button data-pa="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>
      <div class="mfoot"><button class="pill line" data-close><span>Cancel</span></button><button class="pill solid" id="bGo"><span>Save →</span></button></div>`);
    $('#ov').addEventListener('click',ev=>{const p=ev.target.closest('[data-pa]');if(p)$('#bAlbum').value=p.dataset.pa});
    $('#bGo').onclick=async()=>{const v=$('#bAlbum').value.trim();closeModal();await bulkUpdate(list,{album:v},'ย้ายอัลบั้ม');setSelecting(false)};
    return;
  }
  if(a==='shared'){
    modal(`<div class="mhead"><div><h3>Add to <em>shared album.</em></h3><small>แชร์ ${list.length} รายการเข้าอัลบั้มร่วม เพื่อนในอัลบั้มจะเห็น</small></div><button class="ibtn" data-close>✕</button></div>
      <div class="mbody"><div class="apick">${sharedAlbums.map(x=>`<button data-ps="${x.id}">👥 ${esc(x.name)}</button>`).join('')}<button data-ps="">— ไม่แชร์ (เอาออก)</button></div></div>`);
    $('#ov').addEventListener('click',async ev=>{const p=ev.target.closest('[data-ps]');if(!p)return;closeModal();
      await bulkUpdate(list,{sharedAlbum:p.dataset.ps||null},p.dataset.ps?'แชร์เข้าอัลบั้มร่วม':'เอาออกจากอัลบั้มร่วม');setSelecting(false)});
  }
});
// intercept card clicks while selecting; long-press to start
let lpFired=false;
document.getElementById('main').addEventListener('click',e=>{
  if(lpFired){lpFired=false;e.stopPropagation();e.preventDefault();return}
  if(!selecting) return; const c=e.target.closest('.card'); if(!c) return;
  e.stopPropagation(); e.preventDefault(); toggleSel(c.dataset.open);
},true);
(function longPress(){
  let t=null,sx=0,sy=0;
  const main=document.getElementById('main');
  main.addEventListener('pointerdown',e=>{const c=e.target.closest('.card');if(!c||e.button>0)return;sx=e.clientX;sy=e.clientY;lpFired=false;
    t=setTimeout(()=>{lpFired=true;if(!selecting)setSelecting(true);toggleSel(c.dataset.open);navigator.vibrate?.(15);setTimeout(()=>lpFired=false,700)},480)});
  const cancel=e=>{if(t&&(!e||Math.hypot(e.clientX-sx,e.clientY-sy)>10)){clearTimeout(t);t=null}};
  main.addEventListener('pointermove',cancel);main.addEventListener('pointerup',()=>{clearTimeout(t);t=null});main.addEventListener('pointercancel',()=>{clearTimeout(t);t=null});
  main.addEventListener('contextmenu',e=>{if(e.target.closest('.card'))e.preventDefault()});
})();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&selecting&&!$('#ov'))setSelecting(false)});

/* ---------- COMMENTS & REACTIONS ---------- */
const EMOJI=['❤️','😂','😮','😢','🔥','👏'];
const comments=new Map(), reactions=new Map();
const pushTo=(map,k,v)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(v)};
async function loadSocial(){
  const [c,r]=await Promise.all([sb.from('memory_comments').select('*').order('created_at'),sb.from('memory_reactions').select('*')]);
  comments.clear(); reactions.clear();
  (c.data||[]).forEach(x=>pushTo(comments,x.memory_id,x)); (r.data||[]).forEach(x=>pushTo(reactions,x.memory_id,x));
  decorateCards();
}
function decorateCards(){
  document.querySelectorAll('#main .soc[data-soc]').forEach(el=>{
    const id=el.dataset.soc, rc=(reactions.get(id)||[]).length, cc=(comments.get(id)||[]).length;
    el.innerHTML=(rc?`<span>❤︎ ${rc}</span>`:'')+(cc?`<span>💬 ${cc}</span>`:'');
  });
  if(selecting) selected.forEach(id=>document.querySelectorAll(`.card[data-open="${id}"]`).forEach(c=>c.classList.add('sel')));
}
const ago=t=>{const s=(Date.now()-Date.parse(t))/1000;if(s<60)return'เมื่อกี้';if(s<3600)return Math.floor(s/60)+' นาที';if(s<86400)return Math.floor(s/3600)+' ชม.';if(s<604800)return Math.floor(s/86400)+' วัน';return fmtDate(t.slice(0,10))};
const myName=()=>window.__greetName||currentUser?.user_metadata?.display_name||currentUser?.email?.split('@')[0]||'ฉัน';
function fillSocial(){
  const box=$('#lbSocial'); if(!box) return;
  const id=box.dataset.mem, m=memories.find(x=>x.id===id); if(!m){box.innerHTML='';return}
  const rs=reactions.get(id)||[], cs=comments.get(id)||[], me=currentUser.id;
  const sum=$('#lbSum'); if(sum) sum.textContent=[rs.length?`❤︎ ${rs.length}`:'',cs.length?`💬 ${cs.length}`:''].filter(Boolean).join('  ')||'ยังไม่มีคอมเมนต์';
  const keep=$('#cmText')?.value||'';
  box.innerHTML=`<div class="rx">${EMOJI.map(e=>{const who=rs.filter(r=>r.emoji===e);const mine=who.some(r=>r.user_id===me);
      return `<button data-rx="${e}" class="${mine?'mine':''}" title="${esc(who.map(r=>r.display_name||'').join(', '))}">${e}${who.length?`<small>${who.length}</small>`:''}</button>`}).join('')}</div>
    <div class="cm-list" id="cmList">${cs.map(c=>{const can=c.user_id===me||isMine(m);return `<div class="cm-wrap" data-cid="${c.id}" ${can?'data-can="1"':''}>
      ${can?`<button class="cm-act" data-cdel="${c.id}" aria-label="ลบคอมเมนต์"><span class="ic">🗑</span><span>ลบ</span></button>`:''}
      <div class="cm"><span class="av"><span>${initial(c.display_name)}</span></span><div><b>${esc(c.display_name||'')}</b><small>${ago(c.created_at)}</small>
      <p>${esc(c.body)}</p>${can?`<button class="del" data-cdel="${c.id}">ลบ</button>`:''}</div></div></div>`}).join('')||'<div class="th-sub" style="font-size:12.5px">ยังไม่มีคอมเมนต์ · เป็นคนแรกที่เขียนถึงความทรงจำนี้</div>'}</div>
    ${cs.some(c=>c.user_id===me||isMine(m))?'<div class="cm-hint">← ปัดคอมเมนต์ไปทางซ้ายเพื่อลบ</div>':''}
    <div class="cm-form"><textarea id="cmText" rows="1" maxlength="1000" placeholder="เขียนคอมเมนต์…">${esc(keep)}</textarea><button id="cmSend" aria-label="ส่ง">↑</button></div>`;
  const list=$('#cmList'); list.scrollTop=list.scrollHeight;
  const ta=$('#cmText'); ta.oninput=()=>{ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px'};
  ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#cmSend').click()}e.stopPropagation()};
  $('#cmSend').onclick=async()=>{
    const body=ta.value.trim(); if(!body) return; ta.value='';
    const {data,error}=await sb.from('memory_comments').insert({memory_id:id,body,display_name:myName()}).select().single();
    if(error){ta.value=body;return toast('ส่งไม่สำเร็จ')}
    if(!(comments.get(id)||[]).some(c=>c.id===data.id)) pushTo(comments,id,data); fillSocial(); decorateCards();
  };
}
document.addEventListener('click',async e=>{
  const r=e.target.closest('#lbSocial [data-rx]'), d=e.target.closest('#lbSocial [data-cdel]');
  if(!r&&!d) return; const id=$('#lbSocial').dataset.mem, me=currentUser.id;
  if(r){
    const emoji=r.dataset.rx, list=reactions.get(id)||[], had=list.find(x=>x.user_id===me&&x.emoji===emoji);
    if(had){reactions.set(id,list.filter(x=>x!==had));fillSocial();decorateCards();
      const {error}=await sb.from('memory_reactions').delete().eq('memory_id',id).eq('user_id',me).eq('emoji',emoji);if(error){pushTo(reactions,id,had);fillSocial()}}
    else{const row={memory_id:id,user_id:me,emoji,display_name:myName()};pushTo(reactions,id,row);fillSocial();decorateCards();
      $(`#lbSocial [data-rx="${emoji}"]`)?.classList.add('pop');
      const {error}=await sb.from('memory_reactions').insert({memory_id:id,emoji,display_name:myName()});if(error){reactions.set(id,(reactions.get(id)||[]).filter(x=>x!==row));fillSocial();toast('ไม่สำเร็จ')}}
  }
  if(d){deleteComment(d.dataset.cdel,d.closest('.cm-wrap'))}
});
// wrap grid render + lightbox to add social info
{const _rg=renderGrid; renderGrid=function(){_rg();decorateCards()};
 const _ol=openLB; openLB=async function(...a){await _ol(...a);fillSocial()};}

/* ---------- swipe-left to delete a comment ---------- */
async function deleteComment(cid,wrap){
  const memId=$('#lbSocial')?.dataset.mem; const c=(comments.get(memId)||[]).find(x=>x.id===cid); if(!c) return;
  if(wrap){
    const cm=wrap.querySelector('.cm'); wrap.classList.add('going');
    cm.style.transition='transform .28s cubic-bezier(.4,0,.2,1)'; cm.style.transform='translateX(-110%)';
    await new Promise(r=>setTimeout(r,230));
    wrap.style.height=wrap.offsetHeight+'px'; wrap.offsetHeight;
    wrap.style.transition='height .3s var(--ease),opacity .3s,margin .3s'; wrap.style.height='0px'; wrap.style.opacity='0'; wrap.style.marginTop='-12px';
    await new Promise(r=>setTimeout(r,300));
  }
  comments.set(memId,(comments.get(memId)||[]).filter(x=>x.id!==cid));
  const {error}=await sb.from('memory_comments').delete().eq('id',cid);
  if(error){pushTo(comments,memId,c);fillSocial();return toast('ลบไม่สำเร็จ')}
  fillSocial(); decorateCards();
  toastAction('ลบคอมเมนต์แล้ว','เลิกทำ',async()=>{
    const {data,error:e2}=await sb.from('memory_comments').insert({memory_id:memId,body:c.body,display_name:c.display_name,created_at:c.created_at}).select().single();
    if(e2) return toast('กู้คืนไม่สำเร็จ');
    if(!(comments.get(memId)||[]).some(x=>x.id===data.id)) pushTo(comments,memId,data);
    comments.get(memId).sort((a,b)=>a.created_at.localeCompare(b.created_at)); fillSocial(); decorateCards();
  });
}
(function swipeComments(){
  const REVEAL=92; let st=null, open=null;
  const close=(w)=>{if(!w)return;const cm=w.querySelector('.cm');cm.style.transition='transform .35s var(--ease)';cm.style.transform='';w.classList.remove('open');w.style.setProperty('--p',0);if(open===w)open=null};
  document.addEventListener('pointerdown',e=>{
    const w=e.target.closest('#lbSocial .cm-wrap[data-can]');
    if(open&&open!==w&&!e.target.closest('.cm-act')) close(open);
    if(!w||e.target.closest('.cm-act,.del')) return;
    st={w,cm:w.querySelector('.cm'),x:e.clientX,y:e.clientY,base:w.classList.contains('open')?-REVEAL:0,dx:0,lock:null,id:e.pointerId};
  });
  document.addEventListener('pointermove',e=>{
    if(!st||e.pointerId!==st.id) return;
    const dx=e.clientX-st.x, dy=e.clientY-st.y;
    if(st.lock===null&&Math.hypot(dx,dy)>8) st.lock=Math.abs(dx)>Math.abs(dy)?'x':'y';
    if(st.lock!=='x') return;
    e.preventDefault();
    let v=Math.min(0,st.base+dx); const W=st.w.offsetWidth;
    if(v<-W*.55) v=-W*.55+(v+W*.55)*.35;            // rubber band
    st.dx=v; st.cm.style.transition='none'; st.cm.style.transform=`translateX(${v}px)`;
    st.w.style.setProperty('--p',Math.min(1,-v/REVEAL)); st.w.classList.toggle('arm',-v>W*.45);
  },{passive:false});
  const end=e=>{
    if(!st||e.pointerId!==st.id) return; const {w,cm,dx,lock}=st; st=null;
    if(lock!=='x') return;
    const W=w.offsetWidth; w.classList.remove('arm');
    if(-dx>W*.45){deleteComment(w.dataset.cid,w);return}
    cm.style.transition='transform .35s var(--ease)';
    if(-dx>REVEAL*.55){cm.style.transform=`translateX(${-REVEAL}px)`;w.classList.add('open');w.style.setProperty('--p',1);open=w}
    else close(w);
  };
  document.addEventListener('pointerup',end); document.addEventListener('pointercancel',end);
})();

/* ---------- REALTIME ---------- */
let rtTimer=null, rtNew=[];
function scheduleReload(){
  clearTimeout(rtTimer);
  rtTimer=setTimeout(async()=>{
    try{const fresh=await cloudLoad();await signMany(fresh.slice(0,80));
      const added=rtNew.splice(0);
      memories=fresh;
      if(!$('#ov')&&!$('.fx')){renderStats();renderFilters();renderGrid();if(!$('#lb'))buildDeck()}
      if(added.length){const n=added.filter(x=>x.user_id!==currentUser.id);
        if(n.length){const who=(memberNames[n[0].user_id])||'เพื่อน';const an=albumName(n[0].shared_album_id);toast(`${who} เพิ่ม ${n.length} รูป${an?` ใน "${an}"`:''} ✨`)}}
    }catch(e){console.error(e)}
  },900);
}
function startRealtime(){
  const dot=document.createElement('div');dot.className='live-dot';dot.innerHTML='<i></i>LIVE';document.body.append(dot);
  sb.channel('lumora-live')
    .on('postgres_changes',{event:'*',schema:'public',table:'memories'},p=>{if(p.eventType==='INSERT')rtNew.push(p.new);scheduleReload()})
    .on('postgres_changes',{event:'*',schema:'public',table:'memory_comments'},p=>{
      if(p.eventType==='INSERT'){const c=p.new;if(!(comments.get(c.memory_id)||[]).some(x=>x.id===c.id))pushTo(comments,c.memory_id,c);
        if(c.user_id!==currentUser.id&&$('#lbSocial')?.dataset.mem!==c.memory_id){const m=memories.find(x=>x.id===c.memory_id);if(m)toast(`💬 ${c.display_name||'เพื่อน'}: ${c.body.slice(0,40)}`)}}
      if(p.eventType==='DELETE'){comments.forEach((v,k)=>comments.set(k,v.filter(x=>x.id!==p.old.id)))}
      decorateCards(); if($('#lbSocial')) fillSocial();
    })
    .on('postgres_changes',{event:'*',schema:'public',table:'memory_reactions'},p=>{
      if(p.eventType==='INSERT'){const r=p.new;const l=reactions.get(r.memory_id)||[];if(!l.some(x=>x.user_id===r.user_id&&x.emoji===r.emoji))pushTo(reactions,r.memory_id,r)}
      if(p.eventType==='DELETE'){const o=p.old;reactions.forEach((v,k)=>reactions.set(k,v.filter(x=>!(x.memory_id===o.memory_id&&x.user_id===o.user_id&&x.emoji===o.emoji))))}
      decorateCards(); if($('#lbSocial')) fillSocial();
    })
    .subscribe(st=>dot.classList.toggle('on',st==='SUBSCRIBED'));
}

/* ---------- PHOTO EDITOR ---------- */
const PRESETS={
  original:{n:'Original'},
  warm:{n:'Warm',warm:.45,sat:.12,con:.06},
  cool:{n:'Cool',warm:-.45,sat:-.05,bri:.03},
  film:{n:'Film',warm:.25,fade:.35,sat:-.12,con:.08,grain:.25,vig:.25},
  vintage:{n:'Vintage',warm:.5,fade:.5,sat:-.35,vig:.45,grain:.35},
  cinema:{n:'Cinematic',con:.25,sat:-.15,warm:.12,vig:.55,bri:-.04},
  mono:{n:'Mono',mono:1,con:.15},
  noir:{n:'Noir',mono:1,con:.45,vig:.6,grain:.4,bri:-.05},
  fade:{n:'Fade',fade:.65,con:-.18,sat:-.2,bri:.05},
};
const ADJ=[['bri','สว่าง'],['con','คอนทราสต์'],['sat','ความสด'],['warm','อุณหภูมิสี'],['fade','ซีดฟิล์ม'],['vig','ขอบมืด'],['grain','เกรนฟิล์ม']];
function applyAdj(ctx,w,h,p){
  const img=ctx.getImageData(0,0,w,h), d=img.data;
  const bri=(p.bri||0)*80, con=1+(p.con||0), sat=1+(p.sat||0), warm=(p.warm||0)*28, fade=(p.fade||0)*.28, vig=p.vig||0, grain=(p.grain||0)*36, mono=p.mono;
  const cx=w/2, cy=h/2, maxd=Math.hypot(cx,cy);
  for(let y=0;y<h;y++){const dy=(y-cy);for(let x=0;x<w;x++){
    const i=(y*w+x)*4; let r=d[i],g=d[i+1],b=d[i+2];
    r=(r-128)*con+128+bri; g=(g-128)*con+128+bri; b=(b-128)*con+128+bri;
    const L=.299*r+.587*g+.114*b;
    if(mono){r=g=b=L}else{r=L+(r-L)*sat;g=L+(g-L)*sat;b=L+(b-L)*sat;r+=warm;b-=warm;g+=warm*.15}
    if(fade){r=r*(1-fade)+fade*235*.9+0;g=g*(1-fade)+fade*225*.9;b=b*(1-fade)+fade*210*.9}
    if(vig){const t=Math.hypot(x-cx,dy)/maxd;const f=1-vig*Math.pow(t,2.2)*.95;r*=f;g*=f;b*=f}
    if(grain){const n=(Math.random()-.5)*grain;r+=n;g+=n;b+=n}
    d[i]=r;d[i+1]=g;d[i+2]=b;
  }}
  ctx.putImageData(img,0,0);
}
window.openEditor=function(file){
  return new Promise(async resolve=>{
    let src; try{src=await loadImg(file)}catch(e){toast('เปิดรูปนี้ไม่ได้');return resolve(null)}
    const date=await exifDate(file);
    const st={rot:0,flip:false,aspect:0,zoom:1,cx:.5,cy:.5,preset:'original',adj:{}};
    const ASPECTS=[[0,'ต้นฉบับ'],[1,'1:1'],[4/5,'4:5'],[3/4,'3:4'],[3/2,'3:2'],[16/9,'16:9'],[9/16,'9:16']];
    const el=document.createElement('div'); el.className='ed';
    el.innerHTML=`<header><button id="edX">ยกเลิก</button><b>Edit <i>frame</i></b><button class="ok" id="edOk">เสร็จ</button></header>
      <div class="view" id="edView"><canvas id="edC"></canvas></div>
      <div class="panel"><div class="tabs"><button data-tab="crop" class="on">ครอป & หมุน</button><button data-tab="filter">ฟิลเตอร์</button><button data-tab="adj">ปรับแต่ง</button></div><div id="edTool"></div></div>`;
    document.body.append(el);
    const cv=el.querySelector('#edC'), ctx=cv.getContext('2d',{willReadFrequently:true});
    // working copy (preview ≤ 1100px)
    const mk=(max)=>{const s=Math.min(1,max/Math.max(src.naturalWidth,src.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(src.naturalWidth*s);c.height=Math.round(src.naturalHeight*s);c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c};
    const prev=mk(1100);
    const rotated=(base)=>{const c=document.createElement('canvas');const r=st.rot%180!==0;c.width=r?base.height:base.width;c.height=r?base.width:base.height;
      const x=c.getContext('2d');x.translate(c.width/2,c.height/2);x.rotate(st.rot*Math.PI/180);if(st.flip)x.scale(-1,1);x.drawImage(base,-base.width/2,-base.height/2);return c};
    const cropRect=(W,H)=>{const a=st.aspect||W/H;let w,h;if(W/H>a){h=H;w=H*a}else{w=W;h=W/a}w/=st.zoom;h/=st.zoom;
      let x=st.cx*W-w/2,y=st.cy*H-h/2;x=Math.max(0,Math.min(W-w,x));y=Math.max(0,Math.min(H-h,y));st.cx=(x+w/2)/W;st.cy=(y+h/2)/H;return {x,y,w,h}};
    const render=(base,out,adjust=true)=>{const r=rotated(base),c=cropRect(r.width,r.height);out.width=Math.round(c.w);out.height=Math.round(c.h);
      const x=out.getContext('2d',{willReadFrequently:true});x.drawImage(r,c.x,c.y,c.w,c.h,0,0,out.width,out.height);
      const p={...(PRESETS[st.preset]||{}),...st.adj};if(adjust&&Object.keys(p).some(k=>k!=='n'&&p[k]))applyAdj(x,out.width,out.height,p)};
    let raf=0; const draw=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>render(prev,cv))};
    const tool=el.querySelector('#edTool');
    const tabs={
      crop:()=>`<div class="row">${ASPECTS.map(([a,l])=>`<button class="chip ${st.aspect===a?'on':''}" data-asp="${a}">${l}</button>`).join('')}
        <button class="chip" data-rot="-90">↺ หมุน</button><button class="chip" data-rot="90">↻ หมุน</button><button class="chip ${st.flip?'on':''}" data-flip>⇋ กลับด้าน</button></div>
        <div class="zoom"><span>ซูม</span><input type="range" id="edZ" min="1" max="3" step="0.01" value="${st.zoom}"><output>${st.zoom.toFixed(1)}×</output></div>
        <div class="th-sub" style="text-align:center;font-size:11.5px;color:#9a8f82;margin-top:6px">ลากบนรูปเพื่อเลื่อนกรอบ</div>`,
      filter:()=>`<div class="row" id="edF">${Object.entries(PRESETS).map(([k,p])=>`<div class="flt ${st.preset===k?'on':''}" data-pre="${k}"><canvas width="64" height="64" data-thumb="${k}"></canvas>${p.n}</div>`).join('')}</div>`,
      adj:()=>ADJ.map(([k,l])=>{const v=st.adj[k]??(PRESETS[st.preset][k]||0);return `<div class="sl"><span>${l}</span><input type="range" data-adj="${k}" min="${k==='vig'||k==='grain'||k==='fade'?0:-1}" max="1" step="0.01" value="${v}"><output>${Math.round(v*100)}</output></div>`}).join('')+`<div class="row"><button class="chip" data-reset>รีเซ็ตการปรับ</button></div>`,
    };
    let tab='crop';
    const showTab=()=>{tool.innerHTML=tabs[tab]();el.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
      if(tab==='filter'){const small=mk(140);tool.querySelectorAll('[data-thumb]').forEach(c=>{const k=c.dataset.thumb;const x=c.getContext('2d',{willReadFrequently:true});const s=Math.max(64/small.width,64/small.height);
        x.drawImage(small,(64-small.width*s)/2,(64-small.height*s)/2,small.width*s,small.height*s);const p=PRESETS[k];if(Object.keys(p).length>1)applyAdj(x,64,64,p)})}};
    el.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;showTab()});
    tool.addEventListener('click',e=>{
      const a=e.target.closest('[data-asp]'),r=e.target.closest('[data-rot]'),f=e.target.closest('[data-flip]'),p=e.target.closest('[data-pre]'),rs=e.target.closest('[data-reset]');
      if(a){st.aspect=+a.dataset.asp;st.zoom=1;st.cx=st.cy=.5}
      if(r){st.rot=(st.rot+ +r.dataset.rot+360)%360;st.cx=st.cy=.5}
      if(f)st.flip=!st.flip;
      if(p){st.preset=p.dataset.pre;st.adj={}}
      if(rs)st.adj={};
      if(a||r||f||p||rs){showTab();draw()}
    });
    tool.addEventListener('input',e=>{
      if(e.target.id==='edZ'){st.zoom=+e.target.value;e.target.nextElementSibling.textContent=st.zoom.toFixed(1)+'×';draw()}
      const k=e.target.dataset.adj; if(k){st.adj[k]=+e.target.value;e.target.nextElementSibling.textContent=Math.round(e.target.value*100);draw()}
    });
    // drag to pan crop
    let drag=null;
    cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,cx:st.cx,cy:st.cy};cv.setPointerCapture(e.pointerId)});
    cv.addEventListener('pointermove',e=>{if(!drag)return;const r=cv.getBoundingClientRect(),rot=rotated(prev),c=cropRect(rot.width,rot.height);
      st.cx=drag.cx-(e.clientX-drag.x)/r.width*c.w/rot.width;st.cy=drag.cy-(e.clientY-drag.y)/r.height*c.h/rot.height;draw()});
    cv.addEventListener('pointerup',()=>drag=null);
    const close=v=>{el.remove();URL.revokeObjectURL(src.src);resolve(v)};
    el.querySelector('#edX').onclick=()=>close(null);
    el.querySelector('#edOk').onclick=async()=>{
      const b=el.querySelector('#edOk');b.textContent='กำลังบันทึก…';b.disabled=true;
      await new Promise(r=>setTimeout(r,30));
      const full=mk(2600),out=document.createElement('canvas');render(full,out);
      out.toBlob(bl=>{const f=new File([bl],(file.name||'photo').replace(/\.[^.]+$/,'')+'-edit.jpg',{type:'image/jpeg',lastModified:file.lastModified});f.__date=date;close(f)},'image/jpeg',.92);
    };
    showTab(); draw();
  });
};

/* ---------- UI wiring ---------- */
(function wireMore(){
  // Select button in toolbar
  const vt=document.querySelector('.toolbar .vtoggle');
  if(vt){const b=document.createElement('button');b.className='pill line sm';b.id='selBtn';b.innerHTML='<span>☑ เลือก</span>';b.style.marginRight='6px';
    b.onclick=()=>setSelecting(!selecting);vt.parentNode.insertBefore(b,vt)}
  // Trash in user menu
  const um=$('#umenu'),lo=$('#logoutBtn');
  if(um){const b=document.createElement('button');b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>ถังขยะ';b.onclick=openTrash;um.insertBefore(b,lo)}
  (function wait(n){
    if(typeof currentUser!=='undefined'&&currentUser&&document.querySelector('#main .group,#main .empty')){
      autoPurge(); loadSocial(); startRealtime(); return}
    if(n<150) setTimeout(()=>wait(n+1),200);
  })(0);
})();
