/* LUMORA — extras: friend tags, notifications, album video, app lock, secret album, calendar, moods.
   Loaded after index.html's main script and features.js; uses their globals
   (memories, currentUser, sb, urls, signMany, openLB, closeLB, modal, closeModal, fxOpen, fxClose, Ambient, toast, esc, $ …). */

/* ================= STYLES ================= */
(function(){const st=document.createElement('style');st.textContent=`
/* ---- mood ---- */
.moodpick{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.moodpick button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 4px 8px;border:1px solid var(--line);border-radius:16px;transition:transform .25s var(--ease),border-color .25s,background .25s}
.moodpick button span{font-size:24px;line-height:1;transition:transform .3s var(--ease)}
.moodpick button small{font-size:11.5px;color:var(--dim)}
.moodpick button:hover{border-color:var(--line2)}
.moodpick button.on{border-color:var(--mc);background:color-mix(in srgb,var(--mc) 16%,transparent)}
.moodpick button.on span{transform:scale(1.18) rotate(-6deg)}
.moodpick button.on small{color:var(--ink)}
.moodchip{display:inline-flex!important;align-items:center;gap:5px;padding:2px 10px 2px 6px;border-radius:999px;background:color-mix(in srgb,var(--mc) 18%,transparent);color:var(--ink)}
.card .meta h4 .me{margin-right:6px;font-style:normal}
/* ---- friend tags ---- */
.tagpick{display:flex;flex-wrap:wrap;gap:8px}
.tagpick button{display:flex;align-items:center;gap:8px;padding:5px 14px 5px 5px;border:1px solid var(--line2);border-radius:999px;font-size:13.5px;color:var(--ink2);transition:.25s}
.tagpick button i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-family:var(--display);font-size:14px;background:var(--glass);border:1px solid var(--line)}
.tagpick button.on{border-color:var(--amber);background:rgba(233,184,114,.12);color:var(--ink)}
.tagpick button.on i{background:linear-gradient(135deg,var(--amber),var(--rose));color:#1a1208;border-color:transparent}
.tagpick.off{opacity:.35;pointer-events:none}
.tagwho{position:absolute;left:12px;top:12px;z-index:3;display:flex;align-items:center;gap:6px;padding:4px 10px 4px 4px;border-radius:999px;background:rgba(0,0,0,.5);backdrop-filter:blur(8px);color:#fff;font-size:11.5px}
.tagwho i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--amber),var(--rose));color:#1a1208;font-style:normal;font-family:var(--display);font-size:12px}
.card .vbadge~.tagwho{top:46px}
body.selecting .card .tagwho{opacity:0}
.untag{cursor:pointer;color:var(--rose)!important;text-decoration:underline;text-underline-offset:3px}
/* ---- secret switch ---- */
.secrow{display:flex;align-items:center;gap:14px;padding:14px 16px;border:1px solid var(--line);border-radius:18px;cursor:pointer}
.secrow .ic{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:var(--glass);border:1px solid var(--line);flex:none}
.secrow div{flex:1;font-size:14.5px}
.secrow div small{display:block;font-size:12px;color:var(--dim);margin-top:2px}
.secrow.dis{opacity:.45;pointer-events:none}
.sw{position:relative;width:48px;height:28px;flex:none}
.sw input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.sw i{position:absolute;inset:0;border-radius:999px;background:var(--line2);transition:background .3s;pointer-events:none}
.sw i::after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:transform .35s var(--ease)}
.sw input:checked+i{background:var(--amber)}
.sw input:checked+i::after{transform:translateX(20px)}

/* ---- notifications ---- */
#bellBtn{position:relative}
#bellBtn .nbadge{position:absolute;top:4px;right:4px;min-width:17px;height:17px;padding:0 5px;border-radius:9px;background:#e0574a;color:#fff;font:600 10px/17px var(--mono);letter-spacing:0;text-align:center;box-shadow:0 0 0 2px var(--bg)}
#bellBtn.ring svg{animation:ring .9s var(--ease)}
@keyframes ring{0%,100%{transform:rotate(0)}15%{transform:rotate(16deg)}30%{transform:rotate(-14deg)}45%{transform:rotate(10deg)}60%{transform:rotate(-6deg)}75%{transform:rotate(3deg)}}
.np{position:fixed;z-index:45;top:calc(70px + env(safe-area-inset-top));right:max(16px,calc((100vw - 1400px)/2));width:min(400px,calc(100vw - 24px));max-height:min(72vh,640px);display:flex;flex-direction:column;background:var(--panel);backdrop-filter:blur(22px) saturate(1.3);-webkit-backdrop-filter:blur(22px) saturate(1.3);border:1px solid var(--line);border-radius:26px;box-shadow:0 30px 70px var(--shadow);transform-origin:top right;animation:npIn .45s var(--ease);overflow:hidden}
@keyframes npIn{from{opacity:0;transform:translateY(-8px) scale(.96)}}
.np header{display:flex;align-items:flex-end;justify-content:space-between;padding:20px 22px 12px}
.np header h3{font-family:var(--display);font-weight:400;font-size:30px;line-height:1}
.np header h3 em{color:var(--amber2)}
.np header button{font-size:12.5px;color:var(--dim);padding:6px 2px}
.np header button:hover{color:var(--amber2)}
.np .nl{overflow-y:auto;padding:0 10px 12px;overscroll-behavior:contain}
.np .ng{font-family:var(--caps);font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:var(--faint,var(--dim));padding:12px 12px 6px}
.np .ni{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:18px;cursor:pointer;position:relative;transition:background .2s;animation:niIn .5s var(--ease) both}
@keyframes niIn{from{opacity:0;transform:translateY(6px)}}
.np .ni:hover{background:var(--glass)}
.np .ni.unread::before{content:"";position:absolute;left:2px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;background:var(--amber)}
.np .ni .av{position:relative;flex:none}
.np .ni .av>span{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--amber),var(--rose));color:#1a1208;font-family:var(--display);font-size:18px}
.np .ni .av em{position:absolute;right:-4px;bottom:-4px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--bg2);font-style:normal;font-size:12px;box-shadow:0 0 0 2px var(--panel)}
.np .ni .tx{flex:1;min-width:0;font-size:13.5px;line-height:1.5;color:var(--ink2)}
.np .ni .tx b{color:var(--ink);font-weight:500}
.np .ni .tx q{display:block;color:var(--dim);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;quotes:"“" "”"}
.np .ni .tx small{display:block;font-size:11px;color:var(--dim);margin-top:1px}
.np .ni .th{width:46px;height:46px;border-radius:12px;background:var(--card) center/cover;flex:none}
.np .nempty{padding:40px 20px 50px;text-align:center;color:var(--dim);font-size:13.5px}
.np .nempty b{display:block;font-size:34px;margin-bottom:10px}

/* ---- lock screen ---- */
.lock{position:fixed;inset:0;z-index:200;display:grid;place-items:center;background:#0a0807;color:#f3ece2;overflow:hidden;animation:fade .3s}
.lock.out{animation:lockOut .55s var(--ease) forwards}
@keyframes lockOut{to{opacity:0;transform:scale(1.06);filter:blur(6px)}}
.lock .aur{position:absolute;inset:-30%;background:radial-gradient(40% 35% at 30% 35%,rgba(233,140,80,.35),transparent 70%),radial-gradient(35% 30% at 70% 65%,rgba(200,90,110,.28),transparent 70%),radial-gradient(30% 30% at 60% 25%,rgba(240,200,130,.18),transparent 70%);animation:aur 16s ease-in-out infinite alternate;filter:blur(20px)}
@keyframes aur{to{transform:rotate(25deg) scale(1.15)}}
.lock .in{position:relative;display:flex;flex-direction:column;align-items:center;padding:24px;padding-top:calc(24px + env(safe-area-inset-top))}
.lock .brand{font-family:var(--mono);font-size:11px;letter-spacing:.6em;opacity:.65}
.lock h2{font-family:var(--display);font-weight:300;font-size:46px;line-height:1;margin-top:26px;text-align:center}
.lock h2 em{color:#f7d9a3}
.lock p{font-size:13.5px;color:rgba(243,236,226,.6);margin-top:10px;text-align:center;min-height:20px}
.lock .lkdots{display:flex;gap:18px;margin:30px 0 34px}
.lock .lkdots i{width:13px;height:13px;border-radius:50%;border:1.5px solid rgba(243,236,226,.6);transition:background .2s,transform .2s}
.lock .lkdots i.on{background:#f3ece2;transform:scale(1.1)}
.lock .lkdots.bad{animation:shake .45s}
.lock .lkdots.bad i{border-color:#e0574a}
@keyframes shake{20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}
.lock .pad{display:grid;grid-template-columns:repeat(3,76px);gap:16px 26px}
.lock .pad button{width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,.08);color:#f3ece2;font-family:var(--display);font-size:32px;display:grid;place-items:center;transition:background .15s,transform .15s;-webkit-tap-highlight-color:transparent}
.lock .pad button small{display:block;font-family:var(--mono);font-size:8.5px;letter-spacing:.25em;opacity:.5;margin-top:-6px}
.lock .pad button:active{background:rgba(255,255,255,.24);transform:scale(.94)}
.lock .pad button.ghost{background:transparent;font-size:14px;font-family:var(--thai)}
.lock .pad button.ghost svg{width:30px;height:30px}
.lock .foot{margin-top:26px;display:flex;gap:22px}
.lock .foot button{font-size:13px;color:rgba(243,236,226,.55);padding:6px}
.lock .foot button:hover{color:#f7d9a3}

/* ---- secret album ---- */
.secfx{background:radial-gradient(120% 80% at 50% 0%,#1c1410,#070505);color:#f3ece2;overflow-y:auto}
.secfx .shead{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:14px;padding:calc(18px + env(safe-area-inset-top)) 20px 16px;background:linear-gradient(#0d0a08,rgba(13,10,8,0))}
.secfx .shead .lk{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:rgba(233,184,114,.12);border:1px solid rgba(233,184,114,.35);color:#f7d9a3}
.secfx .shead h2{font-family:var(--display);font-weight:400;font-size:32px;line-height:1}
.secfx .shead h2 em{color:#f7d9a3}
.secfx .shead small{font-size:12.5px;color:rgba(243,236,226,.55)}
.secfx .shead .sp{flex:1}
.secfx .ibtn{border-color:rgba(255,255,255,.18)!important;color:#f3ece2!important;background:rgba(255,255,255,.06)!important}
.secfx .sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:6px 14px 40px;max-width:1200px;margin:0 auto}
.secfx .sgrid button{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;background:#1a1512 center/cover;animation:niIn .5s var(--ease) both}
.secfx .sgrid button span{position:absolute;left:8px;right:8px;bottom:8px;text-align:left;font-size:11.5px;text-shadow:0 1px 6px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.secfx .sgrid button::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 60%,rgba(0,0,0,.6))}
.secfx .sgrid button span{z-index:1}
.secfx .sempty{text-align:center;padding:16vh 30px;color:rgba(243,236,226,.6);line-height:1.8}
.secfx .sempty b{display:block;font-family:var(--display);font-weight:300;font-size:40px;color:#f3ece2;margin-bottom:6px}
@media (max-width:600px){.secfx .sgrid{grid-template-columns:repeat(3,1fr);gap:4px;padding:4px 4px 40px}.secfx .sgrid button{border-radius:8px}}

/* ---- calendar ---- */
.calfx{background:var(--bg);overflow-y:auto}
.calfx .cwrap{max-width:900px;margin:0 auto;padding:calc(20px + env(safe-area-inset-top)) 18px 60px}
.calfx .ctop{display:flex;align-items:center;gap:10px}
.calfx .ctop .ttl{flex:1;min-width:0}
.calfx .ctop small{font-family:var(--mono);font-size:11px;letter-spacing:.35em;color:var(--dim)}
.calfx .ctop h2{font-family:var(--display);font-weight:300;font-size:clamp(40px,7vw,64px);line-height:.95}
.calfx .ctop h2 em{display:block;color:var(--amber2);font-size:.36em;font-family:var(--thai);font-style:normal;margin-top:6px;font-weight:300}
.calfx .mmood{display:flex;align-items:center;gap:14px;margin:18px 0 6px;min-height:34px}
.calfx .mbar{flex:1;height:10px;border-radius:5px;overflow:hidden;display:flex;background:var(--line)}
.calfx .mbar i{height:100%;transition:width .6s var(--ease)}
.calfx .mleg{display:flex;gap:10px;font-size:13px;color:var(--dim);flex-wrap:wrap}
.calfx .mnone{font-size:13px;color:var(--dim)}
.calfx .dow{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:14px;font-size:11.5px;color:var(--dim);text-align:center}
.calfx .cgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:8px;touch-action:pan-y}
.calfx .cgrid.slide-l{animation:slideL .45s var(--ease)}
.calfx .cgrid.slide-r{animation:slideR .45s var(--ease)}
@keyframes slideL{from{opacity:0;transform:translateX(40px)}}
@keyframes slideR{from{opacity:0;transform:translateX(-40px)}}
.calfx .cd{position:relative;aspect-ratio:1/1.2;border-radius:14px;background:var(--glass);border:1px solid var(--line);overflow:hidden;text-align:left}
.calfx .cd.x{visibility:hidden}
.calfx .cd b{position:absolute;left:8px;top:6px;font-family:var(--mono);font-weight:400;font-size:12px;color:var(--dim);z-index:2}
.calfx .cd.has{background:#000 center/cover;border-color:transparent;cursor:pointer;transition:transform .25s var(--ease)}
.calfx .cd.has:hover{transform:scale(1.04)}
.calfx .cd.has b{color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.7)}
.calfx .cd.has::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.35),transparent 40%,transparent 65%,rgba(0,0,0,.35))}
.calfx .cd .n{position:absolute;right:6px;top:6px;z-index:2;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:rgba(0,0,0,.55);color:#fff;font:500 10px/18px var(--mono);text-align:center}
.calfx .cd .e{position:absolute;right:5px;bottom:4px;z-index:2;font-size:16px;filter:drop-shadow(0 1px 3px rgba(0,0,0,.5))}
.calfx .cd.today{box-shadow:0 0 0 2px var(--amber)}
.calfx .cd.today b{color:var(--amber2)}
.calfx .yr{margin-top:38px;padding:24px 22px;border:1px solid var(--line);border-radius:26px;background:var(--glass)}
.calfx .yr h3{font-family:var(--display);font-weight:400;font-size:32px;line-height:1}
.calfx .yr h3 em{color:var(--amber2)}
.calfx .yr p{font-size:13.5px;color:var(--dim);margin-top:6px}
.calfx .bars{display:grid;grid-template-columns:repeat(12,1fr);gap:8px;align-items:end;height:150px;margin-top:22px}
.calfx .bars button{display:flex;flex-direction:column;justify-content:flex-end;height:100%;gap:6px;align-items:stretch}
.calfx .bars .st{display:flex;flex-direction:column-reverse;border-radius:8px;overflow:hidden;background:var(--line);min-height:4px;transition:height .8s var(--ease)}
.calfx .bars .st i{display:block}
.calfx .bars small{font-family:var(--mono);font-size:9.5px;color:var(--dim);text-align:center}
.calfx .bars button.best small{color:var(--amber2)}
.calfx .bars button.best .st{box-shadow:0 0 0 2px var(--amber)}
.calfx .bars button.cur small{color:var(--ink);font-weight:600}
.calfx .best-card{display:flex;align-items:center;gap:14px;margin-top:20px;padding:14px 16px;border-radius:18px;background:color-mix(in srgb,var(--mc,#f2c14e) 14%,transparent)}
.calfx .best-card span{font-size:34px}
.calfx .best-card div{font-size:14px;line-height:1.5}
.calfx .best-card b{font-family:var(--display);font-weight:400;font-size:24px;display:block}
.calfx .legend{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:18px;font-size:12.5px;color:var(--dim)}
.calfx .legend span{display:flex;align-items:center;gap:6px}
.calfx .legend i{width:10px;height:10px;border-radius:3px}

/* ---- video maker ---- */
.vidfx{background:var(--bg);overflow-y:auto}
.vidfx .vwrap{max-width:1100px;margin:0 auto;padding:calc(22px + env(safe-area-inset-top)) 20px 50px;display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:34px;align-items:start}
.vidfx .stagebox{position:sticky;top:20px;display:grid;place-items:center;min-height:60vh;border-radius:30px;background:radial-gradient(80% 70% at 50% 40%,var(--glass),transparent);padding:20px}
.vidfx canvas,.vidfx video{display:block;max-width:100%;max-height:72vh;border-radius:18px;box-shadow:0 30px 80px var(--shadow);background:#000}
.vidfx .rec{position:absolute;top:30px;left:30px;display:none;align-items:center;gap:8px;font:500 11px var(--mono);letter-spacing:.2em;color:#fff;background:rgba(0,0,0,.5);padding:6px 12px;border-radius:999px}
.vidfx .rec i{width:8px;height:8px;border-radius:50%;background:#e0574a;animation:blink 1.1s steps(2) infinite}
.vidfx.rendering .rec{display:flex}
.vidfx .ctl h2{font-family:var(--display);font-weight:300;font-size:46px;line-height:.95}
.vidfx .ctl h2 em{color:var(--amber2)}
.vidfx .ctl>p{font-size:13.5px;color:var(--dim);margin-top:8px;line-height:1.7}
.vidfx .grp{margin-top:22px}
.vidfx .grp>label{display:block;font-family:var(--caps);font-size:10.5px;letter-spacing:.28em;text-transform:uppercase;color:var(--dim);margin-bottom:10px}
.vidfx .opts{display:flex;gap:8px;flex-wrap:wrap}
.vidfx .opts button{padding:10px 16px;border-radius:14px;border:1px solid var(--line2);font-size:13px;display:flex;align-items:center;gap:8px;transition:.25s}
.vidfx .opts button i{display:block;border:1.5px solid currentColor;border-radius:3px}
.vidfx .opts button.on{background:var(--ink);color:var(--on-ink);border-color:var(--ink)}
.vidfx .tin{width:100%;background:transparent;border:0;border-bottom:1px solid var(--line2);padding:9px 0;font-size:18px;font-family:var(--display);outline:none;color:var(--ink)}
.vidfx .tin:focus{border-color:var(--amber)}
.vidfx .sum{margin-top:22px;padding:14px 16px;border-radius:16px;background:var(--glass);border:1px solid var(--line);font-size:13px;color:var(--dim);display:flex;justify-content:space-between}
.vidfx .sum b{color:var(--ink);font-weight:500}
.vidfx .go{margin-top:20px;width:100%;justify-content:center}
.vidfx .vprog{height:4px;border-radius:2px;background:var(--line);margin-top:16px;overflow:hidden;display:none}
.vidfx .vprog i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--amber),var(--rose))}
.vidfx.rendering .vprog{display:block}
.vidfx .done{display:none;gap:8px;flex-wrap:wrap;margin-top:16px}
.vidfx.finished .done{display:flex}
.vidfx .note{font-size:12px;color:var(--dim);margin-top:12px;line-height:1.6}
@media (max-width:860px){
  .vidfx .vwrap{grid-template-columns:1fr;gap:18px;padding-top:calc(64px + env(safe-area-inset-top))}
  .vidfx .stagebox{position:relative;top:0;min-height:0;padding:6px}
  .vidfx canvas,.vidfx video{max-height:52vh}
  .vidfx .rec{top:16px;left:16px}
  .vidfx .ctl h2{font-size:36px}
}
.calfx .fx-close,.vidfx .fx-close{position:fixed;top:calc(14px + env(safe-area-inset-top));right:14px}


/* ---- archive shortcuts strip + compact toolbar ---- */
.archive .views.scs{flex-basis:100%;display:flex;flex-wrap:nowrap;gap:4px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:4px calc(-1 * var(--pad)) 0;padding:4px var(--pad) 6px;scroll-snap-type:x proximity}
.archive .views.scs::-webkit-scrollbar{display:none}
.sc{flex:none;width:78px;display:flex;flex-direction:column;align-items:center;gap:8px;scroll-snap-align:start;-webkit-tap-highlight-color:transparent}
.sc i{width:58px;height:58px;border-radius:20px;display:grid;place-items:center;background:var(--glass);border:1px solid var(--line);color:var(--ink);transition:transform .3s var(--ease),border-color .3s,background .3s}
.sc i svg{width:22px;height:22px}
.sc span{font-size:11.5px;line-height:1.2;color:var(--dim);text-align:center;white-space:nowrap}
.sc:hover i{border-color:var(--amber);transform:translateY(-3px)}
.sc:active i{transform:scale(.92)}
.sc.primary i{background:var(--ink);color:var(--on-ink);border-color:var(--ink)}
.sc.primary span{color:var(--ink)}
.sc.sec i{background:linear-gradient(135deg,rgba(233,184,114,.16),rgba(200,90,110,.12));border-color:rgba(233,184,114,.35);color:var(--amber2)}
#selBtn.icon,#fltBtn{width:40px;height:40px;padding:0;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);background:var(--glass);color:var(--ink);position:relative;flex:none;margin:0!important}
#selBtn.icon svg,#fltBtn svg{width:17px;height:17px}
#selBtn.icon.on{background:var(--amber);border-color:var(--amber);color:#1a1208}
#fltBtn{display:none}
#fltBtn b{position:absolute;top:2px;right:2px;width:9px;height:9px;border-radius:50%;background:var(--amber);box-shadow:0 0 0 2px var(--bg)}
.toolbar .tbr{display:flex;gap:6px;align-items:center;margin-left:auto}
.toolbar .tbr .vtoggle{margin:0}
@media (max-width:700px){
  .toolbar{flex-wrap:nowrap;gap:8px}
  .toolbar .seg{flex:1;min-width:0}
  .toolbar .seg button{padding:8px 10px;flex:1;letter-spacing:.14em;font-size:10.5px}
  .toolbar #albumSel,.toolbar #yearSel,.toolbar #sortSel{display:none}
  #fltBtn{display:grid}
  .toolbar .vtoggle{display:none}
}
.fsheet .fg{margin-top:18px}
.fsheet .fg:first-child{margin-top:0}
.fsheet .fg>div{font-family:var(--thai);font-size:12.5px;color:var(--dim);margin-bottom:10px}
.fsheet .chips{display:flex;flex-wrap:wrap;gap:8px}
.fsheet .chips button{padding:9px 15px;border-radius:999px;border:1px solid var(--line2);font-size:13.5px;color:var(--ink2);transition:.2s}
.fsheet .chips button.on{background:var(--ink);color:var(--on-ink);border-color:var(--ink)}
`;document.head.append(st)})();

/* ================= HELPERS ================= */
/* Phones: a plain download lands in the Files app, where Instagram can't see it.
   Use the share sheet instead → "Save Image / Save Video" puts it in Photos, or pick Instagram directly. */
const touchy=()=>matchMedia('(hover:none) and (pointer:coarse)').matches;
window.saveOrShare=async function(blob,name){
  const type=blob.type||(/\.mp4$/i.test(name)?'video/mp4':/\.mov$/i.test(name)?'video/quicktime':'image/jpeg');
  const file=new File([blob],name.replace(/[\\/:*?"<>|]/g,'').slice(0,60)||'lumora',{type});
  if(touchy()&&navigator.canShare?.({files:[file]})){
    try{await navigator.share({files:[file]});return}
    catch(e){
      if(e.name==='AbortError') return;
      // the tap "expired" while the file was loading → ask for one more tap
      if(e.name==='NotAllowedError'&&window.toastAction) return toastAction('ไฟล์พร้อมแล้ว','บันทึก / แชร์',()=>navigator.share({files:[file]}).catch(()=>{}),10000);
    }
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;document.body.append(a);a.click();a.remove();
  if(touchy()) toast('ไฟล์อยู่ในแอป Files › ดาวน์โหลด');
};
const X_ICON={
  bell:'',
  lock:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10.5" width="16" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
  face:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8M16 3h2.5A2.5 2.5 0 0 1 21 5.5V8M21 16v2.5a2.5 2.5 0 0 1-2.5 2.5H16M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16"/><path d="M8.5 9v1.2M15.5 9v1.2M12 9v4.2h-1M9 16.2c1.8 1.3 4.2 1.3 6 0"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 5H9l-6 7 6 7h12z"/><path d="m16 9.5-5 5M11 9.5l5 5"/></svg>',
  cal:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  film:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/></svg>',
  prev:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m15 18-6-6 6-6"/></svg>',
  next:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m9 18 6-6-6-6"/></svg>',
};
const ini=n=>esc((n||'?').trim().charAt(0).toUpperCase());
const meId=()=>currentUser?.id;

/* ================= MOODS (13) ================= */
const MOODS=[
  ['happy','😊','สุขใจ','#f2c14e'],['love','🥰','อบอุ่น','#e8789a'],['excited','🤩','ตื่นเต้น','#f08a4b'],['grateful','🙏','ซาบซึ้ง','#c9a26b'],
  ['calm','😌','สงบ','#7fb8a4'],['nostalgic','🥹','คิดถึง','#9a8fd1'],['sad','😢','เศร้า','#6b8fc9'],['tired','😮‍💨','เหนื่อย','#9a9590'],
];
const MOOD=Object.fromEntries(MOODS.map(([k,e,l,c])=>[k,{k,e,l,c}]));
const POSITIVE=new Set(['happy','love','excited','grateful','calm']);
window.moodEmoji=m=>m.mood&&MOOD[m.mood]?`<span class="me" title="${MOOD[m.mood].l}">${MOOD[m.mood].e}</span>`:'';

/* ================= FRIEND TAGS (7) ================= */
window.tagMap=new Map();     // memory_id -> [{user_id,display_name}]
const friends=()=>Object.entries(window.memberNames||{}).filter(([id])=>id!==meId()).map(([id,name])=>({id,name})).sort((a,b)=>a.name.localeCompare(b.name));
const tagsOf=id=>window.tagMap.get(id)||[];
const tagName=t=>(window.memberNames||{})[t.user_id]||t.display_name||'เพื่อน';
window.isTaggedMe=m=>!isMine(m)&&tagsOf(m.id).some(t=>t.user_id===meId());
window.searchExtra=m=>[tagsOf(m.id).map(tagName).join(' '),m.mood&&MOOD[m.mood]?MOOD[m.mood].l:''].join(' ');
async function loadTags(){
  const {data,error}=await sb.from('memory_tags').select('memory_id,user_id,display_name');
  if(error){console.warn('tags',error.message);return}
  const map=new Map(); (data||[]).forEach(t=>{if(!map.has(t.memory_id))map.set(t.memory_id,[]);map.get(t.memory_id).push(t)});
  window.tagMap=map;
}
window.syncTags=async function(m,uids){
  const cur=tagsOf(m.id).map(t=>t.user_id), want=new Set(uids);
  const add=uids.filter(u=>!cur.includes(u)), del=cur.filter(u=>!want.has(u));
  if(add.length){const {error}=await sb.from('memory_tags').insert(add.map(u=>({memory_id:m.id,user_id:u,display_name:(window.memberNames||{})[u]||null})));if(error){toast('แท็กเพื่อนไม่สำเร็จ');console.error(error)}}
  for(const u of del) await sb.from('memory_tags').delete().eq('memory_id',m.id).eq('user_id',u);
  window.tagMap.set(m.id,uids.map(u=>({memory_id:m.id,user_id:u,display_name:(window.memberNames||{})[u]||null})));
};
window.cardExtra=m=>{
  if(window.isTaggedMe(m)&&!m.sharedAlbum) return '';
  const t=tagsOf(m.id); if(!t.length) return '';
  return `<span class="tagwho" title="${esc(t.map(tagName).join(', '))}"><i>${ini(tagName(t[0]))}</i>${t.length>1?`+${t.length-1}`:esc(tagName(t[0]))}</span>`;
};
window.lbExtraMeta=m=>{
  let h='';
  if(m.mood&&MOOD[m.mood]) h+=`<span class="moodchip" style="--mc:${MOOD[m.mood].c}">${MOOD[m.mood].e} ${MOOD[m.mood].l}</span>`;
  const t=tagsOf(m.id);
  if(t.length) h+=`<span>👤 กับ ${esc(t.map(x=>x.user_id===meId()?'คุณ':tagName(x)).join(', '))}</span>`;
  if(window.isTaggedMe(m)) h+=`<span>📷 ${esc(whoName(m))} แท็กคุณ</span><span class="untag" data-untag="${m.id}">เอาแท็กฉันออก</span>`;
  if(m.hidden) h+=`<span>🔒 อัลบั้มลับ</span>`;
  return h;
};
document.addEventListener('click',async e=>{
  const u=e.target.closest('[data-untag]'); if(!u) return;
  e.stopPropagation();
  if(!confirm('เอาแท็กของคุณออกจากรูปนี้? รูปจะหายไปจากหน้าของคุณ')) return;
  const id=u.dataset.untag;
  const {error}=await sb.from('memory_tags').delete().eq('memory_id',id).eq('user_id',meId());
  if(error) return toast('ไม่สำเร็จ ลองใหม่อีกครั้ง');
  window.tagMap.set(id,tagsOf(id).filter(t=>t.user_id!==meId()));
  const m=memories.find(x=>x.id===id);
  if(m&&!isMine(m)&&!m.sharedAlbum) memories=memories.filter(x=>x.id!==id);
  closeLB(); render(); toast('เอาแท็กออกแล้ว');
},true);

/* ---- form section: mood + friends + secret ---- */
window.extraFormHTML=function(m){
  const mine=isMine(m), fr=friends(), tagged=new Set(tagsOf(m.id||'').map(t=>t.user_id));
  return `<div class="full"><label>Mood <small>อารมณ์ของวันนั้น · ไม่บังคับ</small></label>
      <div class="moodpick" id="f_mood" data-v="${esc(m.mood||'')}">${MOODS.map(([k,e,l,c])=>`<button type="button" data-mood="${k}" style="--mc:${c}" class="${m.mood===k?'on':''}"><span>${e}</span><small>${l}</small></button>`).join('')}</div></div>
    ${mine&&fr.length?`<div class="full"><label>With <small>แท็กเพื่อนในรูป · เพื่อนจะเห็นรูปนี้ด้วย</small></label>
      <div class="tagpick ${m.hidden?'off':''}" id="f_with">${fr.map(f=>`<button type="button" data-uid="${f.id}" class="${tagged.has(f.id)?'on':''}"><i>${ini(f.name)}</i>${esc(f.name)}</button>`).join('')}</div></div>`:''}
    ${mine?`<div class="full"><div class="secrow ${m.sharedAlbum?'dis':''}" id="secRow"><span class="ic">${X_ICON.lock}</span><div>เก็บในอัลบั้มลับ<small>${m.sharedAlbum?'รูปในอัลบั้มร่วมเก็บเป็นรูปลับไม่ได้':'ซ่อนจากหน้าหลัก เปิดดูได้ด้วยรหัสหรือ Face ID'}</small></div>
      <span class="sw"><input type="checkbox" id="f_hidden" ${m.hidden?'checked':''} aria-label="เก็บในอัลบั้มลับ"><i></i></span></div></div>`:''}`;
};
window.extraReadForm=function(){
  const out={};
  const mp=$('#f_mood'); if(mp) out.mood=mp.dataset.v||null;
  const fw=$('#f_with'); if(fw) out.tagUsers=[...fw.querySelectorAll('.on')].map(b=>b.dataset.uid);
  const h=$('#f_hidden'); if(h) out.hidden=h.checked&&!($('#f_shared')?.value);
  if(out.hidden&&fw) out.tagUsers=[];
  return out;
};
document.addEventListener('click',e=>{
  const mb=e.target.closest('#f_mood [data-mood]');
  if(mb){const box=mb.parentNode,on=!mb.classList.contains('on');box.querySelectorAll('button').forEach(b=>b.classList.remove('on'));if(on)mb.classList.add('on');box.dataset.v=on?mb.dataset.mood:'';navigator.vibrate?.(8);return}
  const tb=e.target.closest('#f_with [data-uid]'); if(tb){tb.classList.toggle('on');return}
});
document.addEventListener('change',e=>{
  if(e.target.id==='f_shared'){const r=$('#secRow'),h=$('#f_hidden');if(r){r.classList.toggle('dis',!!e.target.value);if(e.target.value&&h)h.checked=false;$('#f_with')?.classList.remove('off')}}
  if(e.target.id==='f_hidden'){$('#f_with')?.classList.toggle('off',e.target.checked);if(e.target.checked&&!hasPin())toast('ตอนเปิดอัลบั้มลับครั้งแรก จะให้ตั้งรหัส 4 หลัก')}
});

/* ================= NOTIFICATIONS (8) ================= */
let notifs=[];
const unread=()=>notifs.filter(n=>!n.read_at).length;
function setBadge(){const b=$('#nBadge'); if(!b) return; const n=unread(); b.hidden=!n; b.textContent=n>99?'99+':n}
async function loadNotifs(){
  const {data,error}=await sb.from('notifications').select('*').order('created_at',{ascending:false}).limit(60);
  if(error){console.warn('notifs',error.message);return}
  notifs=data||[]; setBadge();
}
function groupNotifs(list){                      // fold "added N photos" bursts into one row
  const out=[];
  for(const n of list){
    const p=out[out.length-1];
    if(p&&n.kind==='album_add'&&p.kind==='album_add'&&p.actor_id===n.actor_id&&p.album_id===n.album_id&&Math.abs(Date.parse(p.created_at)-Date.parse(n.created_at))<15*60e3){p.count=(p.count||1)+1;p.ids.push(n.id);if(!n.read_at)p.unread=true;continue}
    out.push({...n,count:1,ids:[n.id],unread:!n.read_at});
  }
  return out;
}
function notifText(n){
  const who=`<b>${esc(n.actor_name||'เพื่อน')}</b>`, m=memories.find(x=>x.id===n.memory_id), mine=m?isMine(m):true;
  if(n.kind==='comment') return {ic:'💬',t:`${who} คอมเมนต์${mine?'ในรูปของคุณ':'ในรูปที่คุณอยู่ด้วย'}`,q:n.body};
  if(n.kind==='reaction') return {ic:n.body||'❤️',t:`${who} กด ${esc(n.body||'')} ให้รูปของคุณ`,q:m?.title};
  if(n.kind==='album_add') return {ic:'👥',t:`${who} เพิ่ม ${n.count>1?n.count+' รูป':'รูปใหม่'} ในอัลบั้ม “${esc(n.body||albumName(n.album_id)||'อัลบั้มร่วม')}”`};
  if(n.kind==='tag') return {ic:'🏷️',t:`${who} แท็กคุณในรูป${n.body?` “${esc(n.body)}”`:''}`};
  return {ic:'•',t:who};
}
async function openNotifs(){
  closeNotifs(true);
  const box=document.createElement('div'); box.className='np'; box.id='np';
  const g=groupNotifs(notifs), dayKey=t=>{const d=(Date.now()-Date.parse(t))/864e5;return d<1&&new Date(t).getDate()===new Date().getDate()?'วันนี้':d<7?'สัปดาห์นี้':'ก่อนหน้านี้'};
  let last='', rows='';
  g.forEach((n,i)=>{const k=dayKey(n.created_at); if(k!==last){rows+=`<div class="ng">${k}</div>`;last=k}
    const x=notifText(n);
    rows+=`<div class="ni ${n.unread?'unread':''}" data-ni="${i}" style="animation-delay:${Math.min(i,10)*35}ms"><span class="av"><span>${ini(n.actor_name)}</span><em>${x.ic}</em></span>
      <div class="tx">${x.t}${x.q?`<q>${esc(x.q)}</q>`:''}<small>${ago(n.created_at)}</small></div>${n.memory_id?`<span class="th" data-nth="${n.memory_id}"></span>`:''}</div>`});
  box.innerHTML=`<header><h3>Activity<em>.</em></h3>${unread()?`<button id="npAll">อ่านทั้งหมด</button>`:''}</header>
    <div class="nl">${rows||`<div class="nempty"><b>🔔</b>ยังไม่มีความเคลื่อนไหว<br>เมื่อเพื่อนคอมเมนต์ กดอีโมจิ แท็กคุณ หรือเพิ่มรูปในอัลบั้มร่วม จะขึ้นที่นี่</div>`}</div>`;
  document.body.append(box);
  box.querySelectorAll('[data-nth]').forEach(async el=>{const m=memories.find(x=>x.id===el.dataset.nth);if(!m)return;const u=await urls(m.id);if(u.thumb)el.style.backgroundImage=`url('${u.thumb}')`});
  box.onclick=async e=>{
    e.stopPropagation();
    if(e.target.id==='npAll'){await markRead(notifs.filter(n=>!n.read_at).map(n=>n.id));openNotifs();return}
    const r=e.target.closest('[data-ni]'); if(!r) return;
    const n=g[+r.dataset.ni]; markRead(n.ids.filter(id=>notifs.find(x=>x.id===id&&!x.read_at)));
    closeNotifs();
    if(n.kind==='album_add'&&n.album_id&&n.count>1){album='shared:'+n.album_id;view='all';render();$('#archive').scrollIntoView({behavior:'smooth'});return}
    let m=memories.find(x=>x.id===n.memory_id);
    if(!m&&n.memory_id){await reloadAll();m=memories.find(x=>x.id===n.memory_id)}
    if(!m) return toast('รูปนี้ถูกลบ หรือคุณไม่มีสิทธิ์ดูแล้ว');
    if(m.hidden) return openSecret();
    await openLB(m.id,[m]);
    if(n.kind==='comment'&&innerWidth<=980) setTimeout(()=>$('#lb')?.__setSheet?.(true),350);
  };
  // reading the panel marks everything as seen after a moment
  setTimeout(()=>{if($('#np')===box) markRead(notifs.filter(n=>!n.read_at).map(n=>n.id),true)},2500);
}
function closeNotifs(instant){const b=$('#np');if(!b)return;if(instant){b.remove();return}b.style.transition='opacity .2s,transform .2s';b.style.opacity=0;b.style.transform='translateY(-6px) scale(.98)';setTimeout(()=>b.remove(),200)}
async function markRead(ids,quiet){
  if(!ids.length) return;
  const now=new Date().toISOString(); notifs.forEach(n=>{if(ids.includes(n.id))n.read_at=now}); setBadge();
  if(!quiet) $('#np')?.querySelectorAll('.ni.unread').forEach(x=>{});
  await sb.from('notifications').update({read_at:now}).in('id',ids);
}
async function reloadAll(){
  try{await loadSharedAlbums?.();await loadTags();memories=await cloudLoad();await signMany(memories.slice(0,60))}catch(e){console.error(e)}
  render();
}
document.addEventListener('click',e=>{
  if(e.target.closest('#bellBtn')){e.stopPropagation();$('#np')?closeNotifs():openNotifs();return}
  if($('#np')&&!e.target.closest('#np')) closeNotifs();
});
function startNotifRealtime(){
  sb.channel('lumora-notif-'+meId())
    .on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',filter:`user_id=eq.${meId()}`},p=>{
      if(notifs.some(n=>n.id===p.new.id)) return;
      notifs.unshift(p.new); setBadge();
      const b=$('#bellBtn'); b?.classList.remove('ring'); void b?.offsetWidth; b?.classList.add('ring');
      if(p.new.kind==='tag'){toast(`🏷️ ${p.new.actor_name||'เพื่อน'} แท็กคุณในรูป`);reloadAll()}
      if($('#np')) openNotifs();
    })
    .on('postgres_changes',{event:'*',schema:'public',table:'memory_tags'},()=>{clearTimeout(window.__tagT);window.__tagT=setTimeout(async()=>{await loadTags();renderGrid()},800)})
    .subscribe();
}

/* ================= APP LOCK + PIN (10) ================= */
const LOCK_KEY='lumora-lock';
const lockCfg=()=>{try{return JSON.parse(localStorage.getItem(LOCK_KEY)||'null')||{}}catch(e){return {}}};
const saveLock=c=>{try{localStorage.setItem(LOCK_KEY,JSON.stringify(c))}catch(e){}};
const hasPin=()=>!!lockCfg().hash;
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function hashPin(pin,salt){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pin));return b64(d)}
async function checkPin(pin){const c=lockCfg();return !!c.hash&&await hashPin(pin,c.salt)===c.hash}
async function bioAvailable(){try{return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){return false}}
async function bioRegister(){
  const cred=await navigator.credentials.create({publicKey:{
    challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'LUMORA'},
    user:{id:crypto.getRandomValues(new Uint8Array(16)),name:currentUser?.email||'lumora',displayName:window.__greetName||'LUMORA'},
    pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
    authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});
  return b64(cred.rawId);
}
async function bioCheck(){
  const c=lockCfg(); if(!c.cred) return false;
  try{const a=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:unb64(c.cred)}],userVerification:'required',timeout:60000}});return !!a}
  catch(e){return false}
}
/* generic keypad screen. mode: 'unlock' | 'secret' | 'set' */
function pinScreen({title,sub,mode='unlock',cancel=true}){
  return new Promise(res=>{
    const c=lockCfg(), bio=mode!=='set'&&!!c.cred;
    const el=document.createElement('div'); el.className='lock';
    el.innerHTML=`<div class="aur"></div><div class="in">
      <div class="brand">LUMORA</div><h2>${title}</h2><p id="lkMsg">${sub}</p>
      <div class="lkdots" id="lkDots"><i></i><i></i><i></i><i></i></div>
      <div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}
        ${bio?`<button class="ghost" data-k="bio" aria-label="Face ID">${X_ICON.face}</button>`:`<button class="ghost" style="visibility:hidden"></button>`}
        <button data-k="0">0</button><button class="ghost" data-k="del" aria-label="ลบ">${X_ICON.back}</button></div>
      <div class="foot">${cancel?`<button data-k="cancel">ยกเลิก</button>`:''}${mode==='unlock'?`<button data-k="forgot">ลืมรหัส?</button>`:''}</div></div>`;
    document.body.append(el);
    let pin='', first=null;
    const dots=el.querySelector('#lkDots'), msg=el.querySelector('#lkMsg');
    const paint=()=>dots.querySelectorAll('i').forEach((d,i)=>d.classList.toggle('on',i<pin.length));
    const done=ok=>{el.classList.add('out');setTimeout(()=>el.remove(),550);document.removeEventListener('keydown',keys);res(ok)};
    const bad=t=>{dots.classList.remove('bad');void dots.offsetWidth;dots.classList.add('bad');navigator.vibrate?.([30,40,30]);msg.textContent=t;setTimeout(()=>{pin='';paint()},420)};
    const tryBio=async()=>{if(await bioCheck()) done(true); else msg.textContent='ใช้รหัส 4 หลักแทนได้'};
    const press=async k=>{
      if(k==='cancel') return done(false);
      if(k==='bio') return tryBio();
      if(k==='forgot'){
        if(!confirm('ลืมรหัส? ระบบจะออกจากระบบ แล้วให้ล็อกอินด้วยรหัสผ่านบัญชีอีกครั้ง เพื่อรีเซ็ตรหัสล็อกในเครื่องนี้')) return;
        saveLock({}); await sb.auth.signOut(); return;
      }
      if(k==='del'){pin=pin.slice(0,-1);paint();return}
      if(pin.length>=4) return;
      pin+=k; paint(); navigator.vibrate?.(5);
      if(pin.length<4) return;
      await new Promise(r=>setTimeout(r,120));
      if(mode==='set'){
        if(first==null){first=pin;pin='';paint();el.querySelector('h2').innerHTML='Confirm <em>code.</em>';msg.textContent='ใส่รหัสเดิมอีกครั้งเพื่อยืนยัน';return}
        if(pin!==first){first=null;el.querySelector('h2').innerHTML='Set a <em>code.</em>';return bad('รหัสไม่ตรงกัน ลองตั้งใหม่อีกครั้ง')}
        const salt=b64(crypto.getRandomValues(new Uint8Array(12)));
        saveLock({...lockCfg(),salt,hash:await hashPin(pin,salt),uid:meId()}); return done(true);
      }
      if(await checkPin(pin)) done(true); else bad('รหัสไม่ถูกต้อง');
    };
    el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)press(b.dataset.k)});
    const keys=e=>{if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('del');else if(e.key==='Escape'&&cancel)press('cancel')};
    document.addEventListener('keydown',keys);
    if(bio) setTimeout(tryBio,450);
  });
}
const setPin=()=>pinScreen({title:'Set a <em>code.</em>',sub:'ตั้งรหัส 4 หลัก สำหรับล็อกแอปและอัลบั้มลับ',mode:'set'});
async function ensurePin(){if(hasPin())return true;return setPin()}
/* lock the whole app on launch / after being in the background */
let lockShown=false;
async function appLock(){
  const c=lockCfg(); if(!c.appLock||!c.hash||lockShown) return;
  lockShown=true; fxClose?.(); closeLB?.();
  await pinScreen({title:'Welcome <em>back.</em>',sub:'ใส่รหัสเพื่อเปิดความทรงจำ',cancel:false});
  lockShown=false;
}
appLock();   // runs before the photos appear
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){hiddenAt=Date.now(); if(document.querySelector('.secfx')) fxClose(); return}
  const c=lockCfg(); if(c.appLock&&hiddenAt&&Date.now()-hiddenAt>=(c.after||0)*1000) appLock();
});
async function openLockSettings(){
  $('#umenu')?.classList.add('hidden');
  const c=lockCfg(), bioOK=await bioAvailable();
  modal(`<div class="mhead"><div><h3>Privacy <em>lock.</em></h3><small>ล็อกแอปด้วยรหัส / Face ID</small></div><button class="ibtn" data-close aria-label="ปิด">✕</button></div>
    <div class="mbody" style="display:flex;flex-direction:column;gap:10px">
      <div class="secrow"><span class="ic">${X_ICON.lock}</span><div>ล็อกเมื่อเปิดแอป<small>ต้องใส่รหัสทุกครั้งที่เปิด LUMORA ในเครื่องนี้</small></div><span class="sw"><input type="checkbox" id="lkApp" ${c.appLock&&c.hash?'checked':''}><i></i></span></div>
      <div class="secrow ${bioOK?'':'dis'}"><span class="ic" style="width:38px;height:38px">${X_ICON.face.replace('<svg','<svg width="20" height="20"')}</span><div>ใช้ Face ID / Touch ID<small>${bioOK?'ปลดล็อกด้วยใบหน้าหรือลายนิ้วมือ แทนการพิมพ์รหัส':'เครื่องหรือเบราว์เซอร์นี้ไม่รองรับ'}</small></div><span class="sw"><input type="checkbox" id="lkBio" ${c.cred?'checked':''}><i></i></span></div>
      <div class="grp" style="margin-top:8px"><div class="sa-sec" style="margin:6px 0 10px">ล็อกอีกครั้งเมื่อออกจากแอปเกิน</div>
        <div class="seg" id="lkAfter" style="width:max-content">${[[0,'ทันที'],[60,'1 นาที'],[300,'5 นาที']].map(([v,l])=>`<button data-after="${v}" class="${(c.after||0)===v?'on':''}" style="font-family:var(--thai);letter-spacing:0;font-size:13px">${l}</button>`).join('')}</div></div>
      <div class="sa-row">${c.hash?`<button class="pill line sm" id="lkChange"><span>เปลี่ยนรหัส</span></button><button class="pill line sm" id="lkTest"><span>ลองล็อกตอนนี้</span></button>`:''}</div>
      <p class="th-sub" style="font-size:12px;line-height:1.7;margin-top:6px">ล็อกนี้ทำงานเฉพาะในเครื่องนี้ ถ้าลืมรหัส กด “ลืมรหัส?” ที่หน้าล็อก แล้วล็อกอินด้วยรหัสผ่านบัญชีใหม่</p>
    </div>`);
  const seg=$('#lkAfter'); seg.querySelectorAll('button').forEach(b=>{b.style.background=b.classList.contains('on')?'var(--ink)':''});
  seg.onclick=e=>{const b=e.target.closest('[data-after]');if(!b)return;saveLock({...lockCfg(),after:+b.dataset.after});seg.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.style.background=x===b?'var(--ink)':''})};
  $('#lkApp').onchange=async e=>{
    if(e.target.checked){if(!await ensurePin()){e.target.checked=false;return}saveLock({...lockCfg(),appLock:true});toast('เปิดล็อกแอปแล้ว 🔒');openLockSettings()}
    else{if(!await pinScreen({title:'Turn <em>off?</em>',sub:'ใส่รหัสเพื่อปิดล็อกแอป'})){e.target.checked=true;return}saveLock({...lockCfg(),appLock:false});toast('ปิดล็อกแอปแล้ว')}
  };
  $('#lkBio').onchange=async e=>{
    if(e.target.checked){
      if(!await ensurePin()){e.target.checked=false;return}
      try{const id=await bioRegister();saveLock({...lockCfg(),cred:id});toast('เปิดใช้ Face ID แล้ว')}catch(err){e.target.checked=false;toast('ตั้งค่า Face ID ไม่สำเร็จ')}
    }else{saveLock({...lockCfg(),cred:null});toast('ปิด Face ID แล้ว')}
  };
  if($('#lkChange')) $('#lkChange').onclick=async()=>{if(await pinScreen({title:'Current <em>code.</em>',sub:'ใส่รหัสเดิมก่อน'})&&await setPin())toast('เปลี่ยนรหัสแล้ว')};
  if($('#lkTest')) $('#lkTest').onclick=()=>{closeModal();pinScreen({title:'Welcome <em>back.</em>',sub:'ใส่รหัสเพื่อเปิดความทรงจำ',cancel:false})};
}

/* ================= SECRET ALBUM (11) ================= */
async function openSecret(){
  $('#umenu')?.classList.add('hidden');
  if(!hasPin()){if(!await setPin())return; toast('ตั้งรหัสแล้ว ใช้รหัสนี้เปิดอัลบั้มลับ')}
  else if(!await pinScreen({title:'Secret <em>album.</em>',sub:'ใส่รหัสเพื่อเปิดอัลบั้มลับ',mode:'secret'})) return;
  renderSecret();
}
async function renderSecret(){
  const list=memories.filter(m=>m.hidden&&isMine(m)).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||b.created-a.created);
  await signMany(list);
  const html=`<div class="shead"><span class="lk">${X_ICON.lock}</span><div><h2>Secret <em>album.</em></h2><small>${list.length} รูป · เห็นเฉพาะคุณ ล็อกเองเมื่อออกจากแอป</small></div><span class="sp"></span><button class="ibtn" id="secX" aria-label="ล็อกและปิด">✕</button></div>
    ${list.length?`<div class="sgrid">${list.map((m,i)=>`<button data-sid="${m.id}" style="animation-delay:${Math.min(i,20)*30}ms"><span>${esc(m.title||fmtShort(m.date))}</span></button>`).join('')}</div>`
    :`<div class="sempty"><b>Nothing hidden yet.</b>ยังไม่มีรูปลับ<br>ตอนเพิ่มหรือแก้ไขรูป เปิดสวิตช์ “เก็บในอัลบั้มลับ”<br>รูปจะหายจากหน้าหลักแล้วมาอยู่ที่นี่</div>`}`;
  let el=document.querySelector('.fx.secfx');
  if(el){const y=el.scrollTop;el.innerHTML=html;el.scrollTop=y} else el=fxOpen('secfx',html);
  el.querySelectorAll('[data-sid]').forEach(async b=>{const u=await urls(b.dataset.sid);if(u.thumb)b.style.backgroundImage=`url('${u.thumb}')`});
  el.querySelector('#secX').onclick=()=>{fxClose();toast('ล็อกอัลบั้มลับแล้ว 🔒')};
  el.onclick=e=>{const b=e.target.closest('[data-sid]');if(b)openLB(b.dataset.sid,list)};
}

/* ================= CALENDAR + MOOD JOURNAL (12, 13) ================= */
async function openCalendar(){
  const now=new Date(); let Y=now.getFullYear(), M=now.getMonth();
  const vis=()=>memories.filter(m=>!m.hidden&&m.date);
  const el=fxOpen('calfx',`<button class="ibtn fx-close" id="calX" aria-label="ปิด">✕</button><div class="cwrap" id="calW"></div>`);
  el.querySelector('#calX').onclick=fxClose;
  const W=el.querySelector('#calW');
  let dir='';
  async function draw(){
    const list=vis(), key=`${Y}-${pad2(M+1)}`;
    const inMonth=list.filter(m=>m.date.startsWith(key));
    const byDay=new Map(); inMonth.forEach(m=>{const d=+m.date.slice(8,10);if(!byDay.has(d))byDay.set(d,[]);byDay.get(d).push(m)});
    byDay.forEach(a=>a.sort((x,y)=>x.created-y.created));
    const first=new Date(Y,M,1).getDay(), days=new Date(Y,M+1,0).getDate();
    const isToday=d=>Y===now.getFullYear()&&M===now.getMonth()&&d===now.getDate();
    // mood of this month
    const mm={}; inMonth.forEach(m=>{if(m.mood&&MOOD[m.mood])mm[m.mood]=(mm[m.mood]||0)+1});
    const mt=Object.values(mm).reduce((a,b)=>a+b,0), mk=Object.entries(mm).sort((a,b)=>b[1]-a[1]);
    // year bars
    const yr=list.filter(m=>m.date.startsWith(Y+'-'));
    const months=Array.from({length:12},(_,i)=>{const ms=yr.filter(m=>+m.date.slice(5,7)===i+1&&m.mood&&MOOD[m.mood]);const c={};ms.forEach(m=>c[m.mood]=(c[m.mood]||0)+1);
      const pos=ms.filter(m=>POSITIVE.has(m.mood)).length;return {i,n:ms.length,c,score:ms.length?pos/ms.length:0}});
    const maxN=Math.max(1,...months.map(x=>x.n));
    const best=months.filter(x=>x.n).sort((a,b)=>b.score-a.score||b.n-a.n)[0];
    const bestMood=best?Object.entries(best.c).sort((a,b)=>b[1]-a[1])[0][0]:null;
    W.innerHTML=`<div class="ctop">
        <button class="ibtn" id="calP" aria-label="เดือนก่อน">${X_ICON.prev}</button>
        <div class="ttl"><small>${Y} · ${Y+543}</small><h2>${EN_M[M]}<em>${TH_M[M]}</em></h2></div>
        <button class="ibtn" id="calN" aria-label="เดือนถัดไป" style="margin-right:54px">${X_ICON.next}</button></div>
      <div class="mmood">${mt?`<div class="mbar">${mk.map(([k,n])=>`<i style="width:${n/mt*100}%;background:${MOOD[k].c}" title="${MOOD[k].l} ${n}"></i>`).join('')}</div>
        <div class="mleg">${mk.slice(0,3).map(([k,n])=>`<span>${MOOD[k].e} ${Math.round(n/mt*100)}%</span>`).join('')}</div>`
        :`<span class="mnone">${inMonth.length?`${inMonth.length} ความทรงจำ · ยังไม่ได้ใส่อารมณ์`:'เดือนนี้ยังไม่มีความทรงจำ'}</span>`}</div>
      <div class="dow">${['อา','จ','อ','พ','พฤ','ศ','ส'].map(d=>`<span>${d}</span>`).join('')}</div>
      <div class="cgrid ${dir}" id="calG">${Array.from({length:first},()=>`<span class="cd x"></span>`).join('')}
        ${Array.from({length:days},(_,k)=>{const d=k+1,a=byDay.get(d);const md=a&&a.find(m=>m.mood&&MOOD[m.mood]);
          return a?`<button class="cd has ${isToday(d)?'today':''}" data-day="${d}" data-cov="${a[a.length-1].id}"><b>${d}</b>${a.length>1?`<span class="n">${a.length}</span>`:''}${md?`<span class="e">${MOOD[md.mood].e}</span>`:''}</button>`
            :`<span class="cd ${isToday(d)?'today':''}"><b>${d}</b></span>`}).join('')}</div>
      <section class="yr"><h3>Mood of <em>${Y}.</em></h3><p>อารมณ์ในแต่ละเดือนของปี ${Y+543} · ใส่อารมณ์ได้ตอนเพิ่มหรือแก้ไขรูป</p>
        <div class="bars">${months.map(x=>`<button data-m="${x.i}" class="${best&&x.i===best.i?'best':''} ${x.i===M?'cur':''}" title="${TH_M[x.i]} · ${x.n}"><span class="st" style="height:${x.n?Math.max(8,x.n/maxN*100):3}%">${
          Object.entries(x.c).sort((a,b)=>POSITIVE.has(a[0])-POSITIVE.has(b[0])).map(([k,n])=>`<i style="height:${n/x.n*100}%;background:${MOOD[k].c}"></i>`).join('')}</span><small>${TH_M[x.i].slice(0,2)}</small></button>`).join('')}</div>
        ${best?`<div class="best-card" style="--mc:${MOOD[bestMood].c}"><span>${MOOD[bestMood].e}</span><div>เดือนที่มีความสุขที่สุด<b>${TH_M[best.i]} · ${Math.round(best.score*100)}%</b>ความทรงจำส่วนใหญ่รู้สึก “${MOOD[bestMood].l}”</div></div>`
          :`<div class="best-card"><span>🌤️</span><div>ยังไม่มีข้อมูลอารมณ์ในปีนี้<b>เริ่มใส่อารมณ์ให้รูปกัน</b>กดแก้ไขรูป แล้วเลือกอารมณ์ของวันนั้น</div></div>`}
        <div class="legend">${MOODS.map(([k,e,l,c])=>`<span><i style="background:${c}"></i>${e} ${l}</span>`).join('')}</div></section>`;
    dir='';
    await signMany(inMonth);
    W.querySelectorAll('[data-cov]').forEach(async b=>{const u=await urls(b.dataset.cov);if(u.thumb)b.style.backgroundImage=`url('${u.thumb}')`});
    W.querySelector('#calP').onclick=()=>go(-1);
    W.querySelector('#calN').onclick=()=>go(1);
    W.querySelector('.bars').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;dir=+b.dataset.m>M?'slide-l':'slide-r';M=+b.dataset.m;draw();el.scrollTo({top:0,behavior:'smooth'})};
    W.querySelector('#calG').onclick=e=>{const b=e.target.closest('[data-day]');if(!b)return;const a=byDay.get(+b.dataset.day);openLB(a[0].id,a)};
    // swipe months
    const g=W.querySelector('#calG'); let sx=null,sy=0;
    g.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
    g.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.3)go(dx<0?1:-1)});
  }
  function go(d){M+=d;if(M<0){M=11;Y--}if(M>11){M=0;Y++}dir=d>0?'slide-l':'slide-r';draw()}
  // start on the latest month that has memories if this month is empty
  const l=vis(); if(l.length&&!l.some(m=>m.date.startsWith(`${Y}-${pad2(M+1)}`))){const latest=l.map(m=>m.date).sort().pop();Y=+latest.slice(0,4);M=+latest.slice(5,7)-1}
  draw();
}

/* ================= ALBUM VIDEO (9) ================= */
async function openVideoMaker(list,title){
  list=(list||filtered()).filter(m=>!m.hidden).slice(0,30);
  if(!list.length) return toast('ยังไม่มีรูปให้ทำวิดีโอ');
  if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream) return toast('เบราว์เซอร์นี้ยังสร้างวิดีโอไม่ได้ ลองอัปเดต iOS หรือใช้ Chrome');
  list=list.slice().sort((a,b)=>(a.date||'').localeCompare(b.date||'')||a.created-b.created);
  const FMT={story:[720,1280,'9:16','Story'],square:[960,960,'1:1','Post'],wide:[1280,720,'16:9','Wide']};
  let fmt='story', per=3, music=true, ttl=title||'Our memories', busy=false, outURL=null;
  const dates=list.map(m=>m.date).filter(Boolean).sort();
  const range=dates.length?(dates[0]===dates[dates.length-1]?fmtDate(dates[0]):`${fmtDate(dates[0])} – ${fmtDate(dates[dates.length-1])}`):'';
  const el=fxOpen('vidfx',`<button class="ibtn fx-close" id="vX" aria-label="ปิด">✕</button>
    <div class="vwrap">
      <div class="stagebox" id="vStage"><span class="rec"><i></i>REC</span><canvas id="vCan"></canvas></div>
      <div class="ctl">
        <h2>Make a <em>film.</em></h2>
        <p>รวม ${list.length} ความทรงจำเป็นคลิปสั้นพร้อมเพลง ดาวน์โหลดไปลง IG, TikTok หรือส่งให้เพื่อนได้เลย</p>
        <div class="grp"><label>Title · ชื่อคลิป</label><input class="tin" id="vTitle" value="${esc(ttl)}" maxlength="40"></div>
        <div class="grp"><label>Format · ขนาด</label><div class="opts" id="vFmt">${Object.entries(FMT).map(([k,[w,h,r,l]])=>`<button data-f="${k}" class="${k===fmt?'on':''}"><i style="width:${w>h?18:w===h?14:10}px;height:${h>w?18:w===h?14:10}px"></i>${r} ${l}</button>`).join('')}</div></div>
        <div class="grp"><label>Pace · ต่อรูป</label><div class="opts" id="vPer">${[2,3,4].map(s=>`<button data-s="${s}" class="${s===per?'on':''}">${s} วินาที</button>`).join('')}</div></div>
        <div class="grp"><label>Music · เพลง</label><div class="opts" id="vMus"><button data-m="1" class="on">🎵 Ambient score</button><button data-m="0">ไม่มีเพลง</button></div></div>
        <div class="sum"><span>ความยาว</span><b id="vLen"></b></div>
        <button class="pill solid go" id="vGo"><span>🎬 Render video</span></button>
        <div class="vprog"><i id="vBar"></i></div>
        <div class="done" id="vDone"><button class="pill solid sm" id="vDl"><span>${touchy()?'บันทึกลงรูปภาพ / ส่ง IG':'ดาวน์โหลด'}</span></button>${navigator.share&&!touchy()?`<button class="pill line sm" id="vShare"><span>แชร์…</span></button>`:''}<button class="pill line sm" id="vAgain"><span>ทำใหม่</span></button></div>
        <p class="note" id="vNote">ระหว่างสร้าง ให้เปิดหน้านี้ค้างไว้ อย่าสลับแอป · คลิปเล่นจริงตามความยาว</p>
      </div></div>`,
    ()=>{busy=false;stopAll()});
  el.querySelector('#vX').onclick=fxClose;
  const can=el.querySelector('#vCan'), ctx=can.getContext('2d');
  const total=()=>2.6+list.length*per+2.4;
  const setLen=()=>{const t=Math.round(total());el.querySelector('#vLen').textContent=`${Math.floor(t/60)}:${pad2(t%60)} นาที · ${list.length} รูป`};
  const setSize=()=>{const [w,h]=FMT[fmt];can.width=w;can.height=h};
  // load images (CORS so the canvas stays recordable)
  await signMany(list);
  const imgs=await Promise.all(list.map(async m=>{const u=await urls(m.id);return new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u.full||u.thumb})}));
  const accent=getComputedStyle(document.documentElement).getPropertyValue('--amber2').trim()||'#f7d9a3';
  const serif=getComputedStyle(document.documentElement).getPropertyValue('--display').trim()||'Georgia,serif';
  function cover(img,s,ox,oy){const W=can.width,H=can.height;const r=Math.max(W/img.naturalWidth,H/img.naturalHeight)*s;const w=img.naturalWidth*r,h=img.naturalHeight*r;ctx.drawImage(img,(W-w)/2+ox*W,(H-h)/2+oy*H,w,h)}
  function vignette(a=.55){const W=can.width,H=can.height,g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  function text(t,x,y,font,color,align='center',spacing=0){ctx.font=font;ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='alphabetic';
    if(spacing&&'letterSpacing' in ctx){ctx.letterSpacing=spacing+'px';ctx.fillText(t,x,y);ctx.letterSpacing='0px'}else ctx.fillText(t,x,y)}
  function frame(t){
    const W=can.width,H=can.height,U=Math.min(W,H)/100,T=total(), title=el.querySelector('#vTitle').value.trim()||'Our memories';
    ctx.globalAlpha=1;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
    const intro=2.6, i=Math.floor((t-intro)/per), lt=(t-intro)-i*per;
    const drawPhoto=(k,lt,alpha)=>{const img=imgs[k];if(!img)return;const p=Math.min(1,Math.max(0,lt/(per+.8)));const zin=k%2===0;
      ctx.globalAlpha=alpha;cover(img,zin?1.04+p*.1:1.14-p*.1,(k%3-1)*.02*p,(k%2?-.015:.015)*p);ctx.globalAlpha=1};
    if(t<intro){                                   // title card over the first photo
      if(imgs[0]){ctx.globalAlpha=.55;cover(imgs[0],1.15+t*.02,0,0);ctx.globalAlpha=1}
      ctx.fillStyle='rgba(8,6,5,.55)';ctx.fillRect(0,0,W,H);vignette(.7);
      const a=Math.min(1,t/.9);ctx.globalAlpha=a;
      text('LUMORA  PRESENTS',W/2,H/2-U*14,`500 ${U*2.6}px ui-monospace,monospace`,'rgba(255,255,255,.7)','center',U*1.2);
      text(title,W/2,H/2+U*2,`italic 300 ${U*(title.length>18?7.5:10)}px ${serif}`,'#fff');
      text(range,W/2,H/2+U*11,`300 ${U*3.2}px 'IBM Plex Sans Thai',sans-serif`,accent);
      ctx.globalAlpha=1;
    }else if(i<list.length){
      drawPhoto(i,lt,1);
      if(lt>per-.7&&i+1<list.length) drawPhoto(i+1,lt-per+.7,(lt-(per-.7))/.7);    // crossfade into next
      if(t<intro+.6) {ctx.fillStyle=`rgba(0,0,0,${1-(t-intro)/.6})`;ctx.fillRect(0,0,W,H)}
      vignette(.45);
      const g=ctx.createLinearGradient(0,H*.62,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.72)');ctx.fillStyle=g;ctx.fillRect(0,H*.6,W,H*.4);
      const m=list[i], ta=Math.max(0,Math.min(1,(lt-.3)/.5,(per-.15-lt)/.4));
      ctx.globalAlpha=ta;
      const pad=U*7, base=H-U*(W>H?9:12);
      if(m.title) text(m.title.slice(0,34),pad,base-U*5.5,`italic 400 ${U*(W>H?6:6.8)}px ${serif}`,'#fff','left');
      text([fmtDate(m.date),m.place].filter(Boolean).join(' · ').slice(0,48),pad,base,`300 ${U*3}px 'IBM Plex Sans Thai',sans-serif`,'rgba(255,240,210,.9)','left');
      if(m.mood&&MOOD[m.mood]) text(MOOD[m.mood].e,W-pad,base,`${U*5.5}px sans-serif`,'#fff','right');
      text(`${pad2(i+1)} / ${pad2(list.length)}`,W-pad,U*8,`400 ${U*2.4}px ui-monospace,monospace`,'rgba(255,255,255,.65)','right',U*.6);
      ctx.globalAlpha=1;
    }else{                                         // outro
      const a=Math.min(1,(t-intro-list.length*per)/.8);
      if(imgs[list.length-1]){ctx.globalAlpha=1-a*.6;cover(imgs[list.length-1],1.14,0,0);ctx.globalAlpha=1}
      ctx.fillStyle=`rgba(8,6,5,${.4+a*.5})`;ctx.fillRect(0,0,W,H);
      ctx.globalAlpha=a;
      text('Your life,',W/2,H/2-U*2,`300 ${U*9}px ${serif}`,'#fff');
      text('in frames.',W/2,H/2+U*8,`italic 300 ${U*9}px ${serif}`,accent);
      text('L U M O R A',W/2,H/2+U*20,`500 ${U*2.4}px ui-monospace,monospace`,'rgba(255,255,255,.6)');
      ctx.globalAlpha=1;
    }
    // film-edge progress line
    ctx.fillStyle=accent;ctx.globalAlpha=.85;ctx.fillRect(0,H-U*.5,W*Math.min(1,t/T),U*.5);ctx.globalAlpha=1;
  }
  let raf=0, rec=null, amb=null;
  function stopAll(){cancelAnimationFrame(raf);try{rec&&rec.state!=='inactive'&&rec.stop()}catch(e){}amb&&amb.stop();amb=null}
  // idle preview loop (no recording)
  let pv0=performance.now();
  const preview=()=>{if(busy||!el.isConnected)return;const t=((performance.now()-pv0)/1000)%total();frame(t);raf=requestAnimationFrame(preview)};
  setSize();setLen();preview();
  const pick=(id,attr,fn)=>el.querySelector(id).onclick=e=>{const b=e.target.closest(`[${attr}]`);if(!b||busy)return;el.querySelectorAll(id+' button').forEach(x=>x.classList.toggle('on',x===b));fn(b.getAttribute(attr));setLen();pv0=performance.now()};
  pick('#vFmt','data-f',v=>{fmt=v;setSize()});
  pick('#vPer','data-s',v=>{per=+v});
  pick('#vMus','data-m',v=>{music=v==='1'});
  el.querySelector('#vGo').onclick=async()=>{
    if(busy) return;
    let stream;
    try{stream=can.captureStream(30)}catch(e){return toast('สร้างวิดีโอไม่ได้ เพราะเบราว์เซอร์บล็อกรูป')}
    busy=true; cancelAnimationFrame(raf);
    el.scrollTo({top:0,behavior:'smooth'});
    el.classList.remove('finished'); el.classList.add('rendering');
    const go=el.querySelector('#vGo'); go.disabled=true; go.innerHTML='<span>กำลังสร้าง…</span>';
    const old=el.querySelector('#vStage video'); if(old){old.replaceWith(can)}
    if(music){amb=new Ambient();amb.start();if(amb.ctx){const d=amb.ctx.createMediaStreamDestination();amb.master.connect(d);d.stream.getAudioTracks().forEach(t=>stream.addTrack(t))}}
    const types=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
    const type=types.find(t=>MediaRecorder.isTypeSupported?.(t))||'';
    const chunks=[];
    try{rec=new MediaRecorder(stream,type?{mimeType:type,videoBitsPerSecond:6e6}:{videoBitsPerSecond:6e6})}catch(e){busy=false;el.classList.remove('rendering');go.disabled=false;go.innerHTML='<span>🎬 Render video</span>';return toast('เครื่องนี้บันทึกวิดีโอไม่ได้')}
    rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    const finished=new Promise(r=>rec.onstop=r);
    rec.start(500);
    const T=total(), t0=performance.now(), bar=el.querySelector('#vBar');
    await new Promise(res=>{const loop=()=>{if(!busy)return res();const t=(performance.now()-t0)/1000;frame(Math.min(t,T));bar.style.width=Math.min(100,t/T*100)+'%';if(t>=T)return res();raf=requestAnimationFrame(loop)};loop()});
    if(!busy) return;
    rec.stop(); amb&&amb.stop(); amb=null; await finished;
    busy=false; el.classList.remove('rendering');
    const mime=rec.mimeType||type||'video/webm', ext=mime.includes('mp4')?'mp4':'webm';
    const blob=new Blob(chunks,{type:mime}); if(outURL) URL.revokeObjectURL(outURL); outURL=URL.createObjectURL(blob);
    const v=document.createElement('video'); v.src=outURL; v.controls=true; v.playsInline=true; v.autoplay=true; can.replaceWith(v);
    el.classList.add('finished'); go.disabled=false; go.innerHTML='<span>🎬 Render again</span>';
    const fname=`${(el.querySelector('#vTitle').value.trim()||'lumora').replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,40)||'lumora'}.${ext}`;
    el.querySelector('#vDl').onclick=()=>saveOrShare(blob,fname);
    if(el.querySelector('#vShare')) el.querySelector('#vShare').onclick=async()=>{const f=new File([blob],fname,{type:mime});
      if(navigator.canShare?.({files:[f]})) navigator.share({files:[f],title:fname}).catch(()=>{}); else toast('แชร์ไฟล์ไม่ได้ในเครื่องนี้ กดดาวน์โหลดแทน')};
    el.querySelector('#vAgain').onclick=()=>{v.replaceWith(can);el.classList.remove('finished');pv0=performance.now();preview()};
    el.querySelector('#vNote').textContent=`เสร็จแล้ว · ไฟล์ ${ext.toUpperCase()} ${(blob.size/1048576).toFixed(1)} MB`;
    el.scrollTo({top:0,behavior:'smooth'});
    toast('สร้างวิดีโอเสร็จแล้ว 🎬');
  };
}

/* ================= WIRE UP ================= */
(function wire(){
  const v=document.querySelector('.archive .views');
  if(v){
    const mk=(html,fn,cls='line')=>{const b=document.createElement('button');b.className='pill '+cls;b.innerHTML=html;b.onclick=fn;v.append(b);return b};
    mk(`<span>${X_ICON.cal} Calendar</span>`,()=>openCalendar());
    mk(`<span>${X_ICON.film} Make video</span>`,()=>openVideoMaker(filtered(),album.startsWith('shared:')?albumName(album.slice(7)):album||(year||'')));
    mk(`<span>${X_ICON.lock.replace('width="20" height="20"','width="14" height="14"')} Secret</span>`,()=>openSecret());
  }
  const um=$('#umenu'), lo=$('#logoutBtn');
  if(um){
    const add=(icon,label,fn)=>{const b=document.createElement('button');b.innerHTML=icon+label;b.onclick=fn;um.insertBefore(b,lo)};
    add(X_ICON.cal.replace('width="14" height="14"','width="16" height="16"'),'ปฏิทินความทรงจำ',()=>{um.classList.add('hidden');openCalendar()});
    add(X_ICON.lock.replace('width="20" height="20"','width="16" height="16"'),'อัลบั้มลับ',()=>openSecret());
    add(X_ICON.face.replace('<svg','<svg width="16" height="16"'),'ล็อกแอป · รหัส / Face ID',()=>openLockSettings());
  }
  // shared-album page: add a "video" button next to Film
  if(typeof openAlbum==='function'){
    const _oa=openAlbum;
    openAlbum=async function(id,...rest){
      const r=await _oa.call(this,id,...rest);
      const p=$('#saPlay'); if(p&&!$('#saVid')){const a=(window.sharedAlbums||[]).find(x=>x.id===id);const b=document.createElement('button');b.className='pill line sm';b.id='saVid';b.innerHTML='<span>🎬 Video</span>';
        b.onclick=()=>{closeModal();openVideoMaker(memories.filter(m=>m.sharedAlbum===id),a?.name)};p.after(b)}
      return r;
    };
  }
  // keep the secret grid in sync after edits made from inside it
  const _rg=renderGrid;
  renderGrid=function(...a){const r=_rg.apply(this,a);if(document.querySelector('.fx.secfx'))renderSecret();return r};
  // after login: tags + notifications
  (function wait(n){
    if(typeof currentUser!=='undefined'&&currentUser&&document.querySelector('#main .group,#main .empty')){
      Promise.all([loadTags(),loadNotifs()]).then(()=>{renderGrid();startNotifRealtime()});return}
    if(n<150) setTimeout(()=>wait(n+1),200);
  })(0);
})();

/* ================= ARCHIVE: shortcuts strip + compact toolbar ================= */
(function tidyArchive(){
  const v=document.querySelector('.archive .views'); if(!v) return;
  const PEOPLE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/></svg>';
  const label=b=>b.textContent.replace(/\s+/g,' ').trim().toLowerCase();
  const MAP=[['play film','เล่นหนัง','primary'],['calendar','ปฏิทิน'],['make video','ทำวิดีโอ'],['map','แผนที่'],['shared albums','อัลบั้มร่วม'],['year in review','สรุปปี'],['share album','แชร์ลิงก์'],['secret','อัลบั้มลับ','sec']];
  const btns=[...v.children].filter(b=>b.tagName==='BUTTON');
  const ordered=[];
  MAP.forEach(([key,th,cls])=>{const b=btns.find(x=>label(x).includes(key)&&!ordered.includes(x));if(!b)return;
    const svg=b.querySelector('svg')?.outerHTML||PEOPLE;
    b.className='sc'+(cls?' '+cls:''); b.innerHTML=`<i>${svg}</i><span>${th}</span>`; b.setAttribute('aria-label',th); ordered.push(b)});
  btns.filter(b=>!ordered.includes(b)).forEach(b=>ordered.push(b));
  ordered.forEach(b=>v.append(b)); v.classList.add('scs');
  // toolbar: icon-only select, filter sheet on phones
  const tb=$('#toolbar'), vt=tb?.querySelector('.vtoggle'); if(!tb) return;
  const wrap=document.createElement('div'); wrap.className='tbr';
  const flt=document.createElement('button'); flt.id='fltBtn'; flt.setAttribute('aria-label','ตัวกรอง');
  flt.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>';
  const sel=$('#selBtn');
  if(sel){sel.className='icon';sel.style.marginRight='';sel.setAttribute('aria-label','เลือกหลายรูป');sel.title='เลือกหลายรูป';
    sel.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="m8 12 3 3 5-6"/></svg>'}
  wrap.append(flt); if(sel) wrap.append(sel); if(vt) wrap.append(vt); tb.append(wrap);
  const mark=()=>{flt.innerHTML=flt.innerHTML.replace(/<b><\/b>$/,'')+((album||year||sort!=='desc')?'<b></b>':'')};
  ['#albumSel','#yearSel','#sortSel'].forEach(id=>$(id)?.addEventListener('change',mark));
  new MutationObserver(()=>sel&&sel.classList.toggle('on',document.body.classList.contains('selecting'))).observe(document.body,{attributes:true,attributeFilter:['class']});
  flt.onclick=()=>{
    const opts=s=>[...$(s).querySelectorAll('option')].map(o=>({v:o.value,t:o.textContent,g:o.parentNode.tagName==='OPTGROUP'?o.parentNode.label:''}));
    const chips=(id,cur)=>opts(id).map(o=>`<button data-s="${id}" data-v="${esc(o.v)}" class="${o.v===cur?'on':''}">${esc(o.t)}</button>`).join('');
    modal(`<div class="mhead"><div><h3>Filter<em>.</em></h3><small>เลือกอัลบั้ม ปี และการเรียง</small></div><button class="ibtn" data-close aria-label="ปิด">✕</button></div>
      <div class="mbody fsheet">
        <div class="fg"><div>อัลบั้ม</div><div class="chips">${chips('#albumSel',album)}</div></div>
        <div class="fg"><div>ปี</div><div class="chips">${chips('#yearSel',year)}</div></div>
        <div class="fg"><div>เรียงลำดับ</div><div class="chips">${chips('#sortSel',sort)}</div></div>
        <div class="fg"><div>ขนาดการ์ด</div><div class="chips"><button data-g="normal" class="${gridMode==='normal'?'on':''}">การ์ดใหญ่</button><button data-g="compact" class="${gridMode==='compact'?'on':''}">การ์ดเล็ก</button></div></div>
      </div>
      <div class="mfoot"><button class="pill line" id="fltReset"><span>ล้างตัวกรอง</span></button><button class="pill solid" data-close><span>เสร็จ</span></button></div>`);
    const box=document.querySelector('.fsheet');
    box.onclick=e=>{const b=e.target.closest('button');if(!b)return;
      if(b.dataset.g){document.querySelector(`.vtoggle [data-grid="${b.dataset.g}"]`)?.click()}
      else{const s=$(b.dataset.s);s.value=b.dataset.v;s.dispatchEvent(new Event('change'))}
      b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
    $('#fltReset').onclick=()=>{[['#albumSel',''],['#yearSel',''],['#sortSel','desc']].forEach(([id,v])=>{const s=$(id);s.value=v;s.dispatchEvent(new Event('change'))});closeModal()};
  };
  const mg=()=>{try{moveGlider()}catch(e){}}; mg(); requestAnimationFrame(mg); setTimeout(mg,600); document.fonts?.ready.then(mg);
  const _rf=renderFilters; renderFilters=function(...a){const r=_rf.apply(this,a);mark();return r};
})();

/* ================= INSTANT CLOSE for full-screen views =================
   iOS swallows the first tap while a scroll is still gliding, and "click" arrives late.
   Close on pointerup instead, with a short fade so the tap feels immediate. */
(function fastClose(){
  let down=null;
  document.addEventListener('pointerdown',e=>{down=e.target.closest('.fx .fx-close,.fx #secX')?{x:e.clientX,y:e.clientY}:null},true);
  document.addEventListener('pointerup',e=>{
    const b=e.target.closest('.fx .fx-close,.fx #secX'); if(!b||!down) return;
    if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>14) return; down=null;
    const fx=b.closest('.fx'); if(!fx||fx.__closing) return; fx.__closing=true;
    e.preventDefault();
    if(b.id==='secX') toast('ล็อกอัลบั้มลับแล้ว 🔒');
    window.__fxClosedAt=Date.now();
    fx.style.transition='opacity .16s ease'; fx.style.opacity='0'; fx.style.pointerEvents='none';
    setTimeout(()=>{if(fx.isConnected) fxClose()},160);
  },true);
  // the late click must not reach anything underneath
  document.addEventListener('click',e=>{
    const late=Date.now()-(window.__fxClosedAt||0)<450;
    if(late||(e.target.closest('.fx .fx-close,.fx #secX')&&e.target.closest('.fx')?.__closing)){e.stopPropagation();e.preventDefault()}
  },true);
})();
