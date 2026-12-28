import{e as be,f as Ie,g as ae,h as ke,i as _}from"./4Y3MUFHD.js";var Me=`.es-dialog {--es-ink:#f8f5e9;--es-gold:#ffca89;--es-teal:#94f2d2;--es-mid:#a9bcc2;--es-edge:#c8ecff26;--es-bg:#10202a;--es-veil:#d6edff09; color:var(--es-ink);width:min(1120px,96vw);max-width:96vw;max-height:94dvh;border:1px solid #a3c4cf55;background:var(--es-bg);padding:0;box-shadow:0 20px 90px #010711b8;border-radius:22px;overflow:hidden;letter-spacing:0;line-height:1.45;font:500 15px/1.46 Space,'Segoe UI',sans-serif;text-align:left;overscroll-behavior:contain;color-scheme:dark;user-select:text;touch-action:pan-y pinch-zoom}
.es-dialog * {box-sizing:border-box;touch-action:pan-y pinch-zoom}
.es-dialog::backdrop {background:#03101a9e;backdrop-filter:blur(10px)}
.es-dialog .es-frame{position:relative}
.es-dialog .es-body{max-height:calc(94dvh - 2px);overflow:auto;padding:clamp(18px,3vw,38px);scrollbar-color:#429781 #152733;overscroll-behavior:contain}
.es-dialog button,.es-dialog a.es-link {font:600 14px/1.25 Space,'Segoe UI',sans-serif;color:var(--es-ink);letter-spacing:0;border-radius:12px;padding:12px 16px;border:1px solid var(--es-edge);display:inline-flex;align-items:center;justify-content:center;text-align:center;margin:0;min-height:42px;cursor:pointer;text-decoration:none;background:#c5dfee0d;box-shadow:none;gap:7px;max-width:100%;white-space:normal;transition:background .15s,color .15s}
.es-dialog button:hover:not(:disabled),.es-dialog a.es-link:hover{border-color:#b4f6df80;background:#8afbd31b}
.es-dialog button.primary,.es-dialog button.selected,.es-dialog button[aria-pressed=true]{background:var(--es-teal);color:#0d2928;border-color:transparent}
.es-dialog button.primary:hover:not(:disabled),.es-dialog button.selected:hover:not(:disabled),.es-dialog button[aria-pressed=true]:hover:not(:disabled){color:#071d1c;background:#b0ffe6}
.es-dialog button.danger{color:#ffb1a4}
.es-dialog button:disabled{cursor:default;color:#99acb5;background:#7894ad15;opacity:.73}
.es-dialog :is(button,a,input,textarea,select):focus-visible{outline:3px solid #ffd89a;outline-offset:2px}
.es-dialog .es-close{position:absolute;z-index:3;right:14px;top:14px;height:38px;width:38px;font:300 28px/1 Arial;padding:0 0 3px;min-height:38px;background:#0c1823db;border-radius:50%;color:#fff}
.es-dialog h1,.es-dialog h2,.es-dialog h3,.es-dialog p{margin:0;letter-spacing:normal;color:inherit;text-transform:none}
.es-dialog h1{font:600 clamp(28px,3.3vw,46px)/1.09 Space,sans-serif;letter-spacing:-.04em;margin:7px 36px 13px 0;text-wrap:balance}
.es-dialog h2{font:600 clamp(19px,2vw,25px)/1.22 Space,sans-serif;letter-spacing:-.024em;margin:4px 0 10px}
.es-dialog p{font:500 15px/1.46 Space,sans-serif;color:#c0cfd4;margin:8px 0 15px;max-width:76ch;white-space:pre-line;overflow-wrap:anywhere}
.es-dialog .es-kicker{font:600 11px/1.35 Plex,monospace;letter-spacing:.14em;color:var(--es-gold);text-transform:uppercase;margin-right:36px}
.es-dialog .es-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:14px 0}
.es-dialog .es-small{font-size:13px;color:var(--es-mid)}
.es-dialog .es-msg{background:#ffe3ba12;color:#fdd8a7;border-left:2px solid var(--es-gold);padding:10px 13px;margin:10px 0;white-space:normal;font-size:14px}
.es-dialog.lift-panel{width:min(570px,96vw);background:linear-gradient(128deg,#293337,#14212b 45%,#23272b);border-color:#ffc88777}
.es-dialog .es-floors{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:21px}
.es-dialog .es-floors button{padding:10px 12px;display:flex;gap:13px;align-items:center;justify-content:flex-start;text-align:left;min-height:58px;background:#0f1a22;border-color:#fff3cf33}
.es-dialog .es-floors button[aria-current=true]{border-color:#ffd595;background:#855b2424;color:#ffdeae;opacity:1}
.es-dialog .es-floors b{display:grid;place-items:center;font:600 14px/1 Plex,monospace;border-radius:50%;height:36px;width:36px;flex:none;color:#ffdda4;box-shadow:inset 0 0 0 1px #ffe4ac7a,0 1px 4px #0004;background:linear-gradient(#394451,#13202b)}
.es-dialog .es-floors button[aria-current=true] b{box-shadow:inset 0 0 0 2px #ffd08e,0 0 18px #ffac613d}
.es-dialog .es-floors .anchor{grid-column:1/-1;border-color:#8af9dd78;color:#9cf3d6}
.es-dialog.es-narrow{width:min(710px,96vw)}
.es-dialog .es-nav {display:flex;align-items:center;gap:clamp(4px,.7vw,11px);margin:0 32px 24px 0;padding:0 0 16px;position:relative}
.es-dialog .es-nav:after{content:"";position:absolute;bottom:0;left:0;right:-32px;height:1px;background:var(--es-edge)}
.es-dialog .es-nav button{background:none;border-color:transparent;color:#b9c9cf;padding:8px 11px;border-radius:8px;white-space:nowrap}
.es-dialog .es-nav button.current{color:var(--es-teal);background:#95ffcd12}
.es-dialog .es-nav .es-brand {padding:0;gap:9px;margin-right:auto;font:600 12px Plex,monospace;letter-spacing:.14em;color:#f9e2be}
.es-dialog .es-brand b{display:grid;place-items:center;width:33px;height:33px;border:1px solid #ffc99588;border-radius:50% 50% 4px 4px;font:700 19px Space,sans-serif;background:#ffe4ac08}
.es-dialog .es-content{min-width:0}
.es-dialog .es-hero,.es-dialog .es-listing{display:grid;grid-template-columns:1fr 1.15fr;align-items:center;gap:clamp(16px,3vw,40px)}
.es-dialog .es-copy :is(h1,h2){margin-right:0}
.es-dialog .es-shot{display:block;margin:0;aspect-ratio:16/9;overflow:hidden;position:relative;border-radius:16px;box-shadow:inset 0 0 0 1px #fff2;background:#182b36}
.es-dialog img{display:block;width:100%;max-width:100%;object-fit:cover;aspect-ratio:16/9}
.es-dialog .es-shot img {height:100%}
.es-dialog .es-shot figcaption {position:absolute;bottom:9px;left:9px;font:500 11px Plex,monospace;padding:6px 10px;background:#081019c9;color:#fffff8;border-radius:7px}
.es-dialog .es-await{background:#234453;color:#c8dde2;aspect-ratio:16/9;display:grid;place-items:center;min-width:0;font:500 14px/1.3 Space}
.es-dialog .es-worlds{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:27px}
.es-dialog .es-world,.es-dialog .es-card,.es-dialog .es-answers button{background:#1c333f;display:flex;flex-direction:column;padding:0;overflow:hidden;align-items:stretch;text-align:left;justify-content:flex-start;gap:0}
.es-dialog .es-world span{padding:12px 10px 3px;font-weight:600;font-size:16px}
.es-dialog .es-world small{padding:0 10px 13px;color:var(--es-teal)}
.es-dialog .es-card-copy{display:flex;flex-direction:column;align-items:flex-start;padding:15px;gap:6px;line-height:1.32}
.es-dialog .es-card-copy b{font-size:21px;letter-spacing:-.03em}
.es-dialog .es-code{font:500 11px Plex,monospace;letter-spacing:.07em;color:var(--es-teal);text-transform:uppercase}
.es-dialog .es-match{display:block;padding:9px 11px;border-radius:9px;background:#233e40;font-size:13px;color:#b9fadd}
.es-dialog .es-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.es-dialog .es-pair{display:grid;grid-template-columns:1fr 1fr;gap:2px;overflow:hidden}
.es-dialog .es-pair img {aspect-ratio:1.16;object-fit:cover}
.es-dialog .es-gallery{display:grid;gap:12px}
.es-dialog .es-answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:22px 0}
.es-dialog .es-answers.photos{grid-template-columns:repeat(4,minmax(0,1fr))}
.es-dialog .es-answers button{font-size:18px}
.es-dialog .es-answers button>b{padding:22px 18px}
.es-dialog .es-answers button>span{display:grid;gap:5px;padding:16px}
.es-dialog .es-answers button small{font:500 11px Plex,monospace;text-transform:uppercase;opacity:.86}
.es-dialog .es-progress{display:flex;gap:7px;margin:14px 0 31px}
.es-dialog .es-progress i{height:4px;flex:1;background:#d4fffa22;border-radius:8px}
.es-dialog .es-progress i.on{background:var(--es-teal)}
.es-dialog .es-surface{border:1px solid var(--es-edge);background:var(--es-veil);border-radius:15px;padding:16px;margin:12px 0}
.es-dialog .es-surface .es-row:last-child{margin-bottom:0}
.es-dialog .es-field {display:grid;gap:7px;color:#f1e3ca;font-size:14px;line-height:1.36;margin-bottom:16px}
.es-dialog .es-agree{display:flex;align-items:flex-start;gap:12px;padding:12px 0}
.es-dialog .es-agree input{flex:none;appearance:auto;accent-color:#7be6cd;width:20px;height:20px;margin:0}
.es-dialog .es-field :is(input,select,textarea){appearance:auto;display:block;font:500 16px/1.42 Space,sans-serif;border-radius:9px;border:1px solid #bddcee47;width:100%;max-width:100%;min-width:0;min-height:42px;padding:10px 13px;color:white;background:#091823;user-select:text;touch-action:auto}
.es-dialog .es-field textarea{resize:vertical;min-height:95px}
.es-dialog .es-field input[type=file]{cursor:pointer;font-size:13px}
.es-dialog .es-field input::file-selector-button{border:0;border-radius:5px;background:#bde9dc;color:#12303b;padding:7px 9px;margin-right:9px;cursor:pointer}
.es-dialog .es-images{display:flex;gap:9px;flex-wrap:wrap;width:100%}
.es-dialog .es-images>*{flex:1;min-width:min(170px,100%);max-width:420px}
.es-dialog .es-images img{border-radius:10px;object-fit:contain;background:#0b131d}
.es-dialog .es-images .es-row{gap:3px;margin-top:4px}
.es-dialog .es-images button{font-size:12px;padding:4px 9px;min-height:32px}
.es-dialog .es-demo {width:100%;height:min(60dvh,520px);display:block;background:white;border:0;border-radius:10px}
.es-dialog .es-map-layout{display:grid;grid-template-columns:1.53fr 1fr;align-items:start;gap:20px}
.es-dialog .es-map-choices{gap:6px}
.es-dialog .es-map-choices button{font-size:13px;padding:9px 13px}
.es-dialog .es-plan{position:relative;border-radius:14px;border:1px solid var(--es-edge)}
.es-dialog .es-plan canvas{display:block;position:static;width:100%;height:auto;border-radius:14px}
.es-dialog button.es-pin {position:absolute;padding:0;height:23px;min-height:23px;width:23px;border-radius:50%;font:700 11px Plex,monospace;background:#91e6cc;color:#122838;border:2px solid #1b3640;transform:translate(-50%,-50%);box-shadow:0 2px 6px #0005}
.es-dialog button.es-pin.taken{background:#92a3ab}
.es-dialog button.es-pin.yours,.es-dialog button.es-pin.office{background:#ffc58a}
.es-dialog button.es-pin:is(:hover,:focus,.highlight){z-index:2;border-color:#fff;background:#fff;color:#16232d}
.es-dialog .es-index{display:grid;gap:5px;align-content:start;max-height:min(49dvh,470px);overflow:auto;padding:3px;scrollbar-color:#448679 #192c3d}
.es-dialog button.es-index-line{display:grid;grid-template-columns:52px 1fr auto;gap:8px;text-align:left;font-size:13px;padding:9px}
.es-dialog button.es-index-line b{font:600 12px Plex,monospace;color:var(--es-gold)}
.es-dialog button.es-index-line small{font-size:11px;color:var(--es-teal)}
.es-dialog button.es-index-line.taken small{color:#b3bdc8}
.es-dialog button.es-index-line.highlight{background:#6594834a}
.es-dialog .es-expiry{margin:15px 0;background:#f3ab6721;color:#ffcd87}
#heads #tools #estateOpen{color:#bff5dc}
@media(min-width:1190px){#heads:not(.motoring) #tools #estateOpen span{display:inline;font-size:12px;margin-left:5px}}
#heads #tools #estateOpen.expires{box-shadow:inset 0 -3px #ffb777;color:#ffd8a2}
@media(max-width:840px){
.es-dialog .es-worlds{grid-template-columns:repeat(3,minmax(0,1fr))}
.es-dialog .es-cards{grid-template-columns:repeat(2,minmax(0,1fr))}
.es-dialog .es-answers.photos{grid-template-columns:repeat(2,minmax(0,1fr))}
.es-dialog .es-map-layout{grid-template-columns:1fr}
.es-dialog .es-index{max-height:none}
.es-dialog button.es-pin{font-size:9px;width:18px;height:18px;min-height:18px;border-width:1px}
.es-dialog .es-nav button{font-size:13px;padding:7px 6px}
.es-dialog .es-hero,.es-dialog .es-listing{grid-template-columns:1fr}
.es-dialog .es-hero .es-shot{max-height:31dvh}
}
@media(max-width:570px){
.es-dialog .es-nav{gap:3px;margin-right:34px;margin-bottom:17px;padding-bottom:10px;flex-wrap:wrap}
.es-dialog .es-nav .es-brand span{display:none}
.es-dialog .es-brand b{width:25px;height:27px;font-size:16px}
.es-dialog .es-nav button{font-size:12px;padding:5px;min-height:33px}
.es-dialog .es-cards{grid-template-columns:1fr}
.es-dialog .es-worlds{grid-template-columns:repeat(2,minmax(0,1fr))}
.es-dialog .es-answers button{font-size:15px}
.es-dialog .es-answers button>span{padding:11px}
.es-dialog .es-answers button>b{padding:15px}
.es-dialog .es-progress{margin:9px 0 19px}
.es-dialog .es-map-choices button{font-size:12px;padding:8px}
.es-dialog .es-map-choices{gap:5px}
.es-dialog .es-card .es-pair img{aspect-ratio:1.56}
.es-dialog .es-form {min-width:0}
.es-dialog .es-field{grid-template-columns:minmax(0,1fr)}
.es-dialog .es-map-layout{grid-template-columns:minmax(0,1fr)}
.es-dialog .es-close{top:14px;height:32px;width:32px;min-height:32px}
}
@media(max-width:510px){
 .es-dialog {border-radius:15px;max-height:96dvh}
 .es-dialog .es-body{padding:20px 15px 28px;max-height:calc(96dvh - 2px)}
 .es-dialog .es-floors button{font-size:12px;gap:7px;padding:7px}
 .es-dialog .es-floors b{width:29px;height:29px;font-size:12px}
 .es-dialog .es-close{right:10px;top:9px}
}

/* Directory search and a scrollable, metre-scaled shoreline plan. */
.es-dialog [hidden],#heads .shift-chip[hidden]{display:none!important}
.es-dialog .es-find{margin-top:7px}
.es-find :is(input,select){background:#0c1b23;border-radius:9px;border:1px solid var(--es-edge);color:var(--es-ink);padding:10px 12px;font:500 16px/1.4 Space,sans-serif;max-width:100%}
.es-find input{flex:1 1 280px;min-width:0}
.es-find select{min-width:0}
.es-dialog .es-find input::placeholder{color:#9eafb3}
.es-dialog .es-pan{overflow:auto;height:min(55vh,530px);border-radius:13px;box-shadow:0 0 0 1px var(--es-edge);min-width:0;position:relative;scrollbar-color:#448679 #192c3d}
.es-dialog .es-pan,.es-dialog .es-pan *{touch-action:pan-x pan-y pinch-zoom}
.es-dialog .es-pan .es-plan{width:max(100%,756px);border:0}
.es-dialog .es-pan button.es-pin{width:22px;height:22px;min-height:22px;border-width:2px;font-size:10px}
.es-dialog .es-step{border-top:1px solid var(--es-edge);padding:12px 0}
.es-dialog .es-step p{margin:5px 0 0}
.es-dialog .job-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(226px,100%),1fr));gap:12px}
.es-dialog button.job-card.job-paid{background:#103536;border-color:#61cab766}
.es-dialog .job-card.job-paid strong{color:#97f4da}
.es-dialog button.job-card{padding:17px;display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:8px}
.es-dialog .job-card span{line-height:1.45;font-weight:450;color:#c3d3d9}
.es-dialog .job-card small{font-size:12px;color:var(--es-gold)}
.es-dialog .job-card b{font-size:18px}
.es-dialog .job-card strong{font-weight:600;font-size:13px;margin-top:auto;color:var(--es-teal)}
.es-receipt{padding:12px 0;border-top:1px solid var(--es-edge)}
.es-receipt summary{display:flex;justify-content:space-between;gap:14px;cursor:pointer}
.es-receipt summary span{color:var(--es-teal);white-space:nowrap}
.es-receipt .es-small{overflow-wrap:anywhere}
.es-dialog .desk-meter{background:linear-gradient(90deg,var(--es-teal) var(--complete),var(--es-edge) var(--complete));height:5px;border-radius:8px;margin:8px 0}
.es-dialog .desk-tip{color:var(--es-teal);font-size:13px}
.es-dialog .desk-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:16px 0}
.es-dialog .desk-tiles button{display:grid;gap:4px;justify-items:center;padding:10px}
.es-dialog .desk-tiles b{font-size:22px}
.es-dialog .desk-tiles button[aria-pressed=true]{background:#254641;opacity:.45}
.es-dialog .desk-tiles button.miss{border-color:#ff997f;background:#61302b}
.es-dialog .desk-actions{display:flex;justify-content:space-between;gap:10px}
#heads .shift-chip{position:absolute;top:max(64px,calc(env(safe-area-inset-top) + 62px));right:max(17px,env(safe-area-inset-right));max-width:min(42vw,362px);display:flex;flex-wrap:wrap;align-items:center;gap:4px 11px;padding:9px 12px;border-radius:10px;background:#081822d9;backdrop-filter:blur(8px);border:1px solid #efd8b62b;pointer-events:auto;text-shadow:0 1px 3px #0005;font:570 12px/1.3 Space,sans-serif;text-align:left;letter-spacing:0;text-transform:none;color:#fff0d8;cursor:pointer}
#heads .shift-chip small{color:#a4ead9;font-size:11px}
#heads .shift-chip:is(:hover,:focus-visible){background:#163037}
@media(min-width:980px){.es-dialog .es-worlds{grid-template-columns:repeat(6,minmax(0,1fr))}}
@media(max-width:720px){
 .es-dialog .es-pan{height:min(47dvh,370px)}
 .es-dialog .es-pan+.es-index{max-height:330px}
 .es-dialog .es-find{gap:6px}
 .es-dialog .es-find :is(input,select){flex-basis:100%;width:100%}
 #heads .shift-chip{max-width:calc(100vw - 28px);top:max(96px,calc(env(safe-area-inset-top) + 92px));right:14px;gap:3px 8px;min-height:34px;font-size:11px;padding:7px 10px}
 .es-dialog .job-grid{gap:9px}
 .es-dialog button.job-card{padding:13px}
}
@media(max-height:490px){#heads .shift-chip{top:51px;right:12px;max-width:42%;font-size:11px;padding:5px 8px}}
.fm-cars{display:grid;gap:8px;margin-top:14px}
.fm-car{border:1px solid #899fa84a;border-radius:14px;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:9px;flex-wrap:wrap;text-align:left}
.fm-car strong{font-size:16px;line-height:1.4}
.fm-car small{display:block;font-size:12px;opacity:.8;margin:2px 0}
.fm-car>span{font-size:13px;opacity:.86;font-variant-numeric:tabular-nums}
.fm-car .es-row{margin:0;display:flex;flex-wrap:wrap;gap:6px}
.fm-car .es-row button{padding:9px 12px}
.fm-cars+button{margin-top:12px}

.av-activity{background:#10202a;color:#fff7e9;padding:26px;border:1px solid #c8ecff40;border-radius:20px;width:min(410px,90vw);font:500 15px/1.45 Space,system-ui;box-shadow:0 20px 90px #010711b8}
.av-activity::backdrop{background:#06131ea6;backdrop-filter:blur(5px)}
.av-activity h2{margin:0 0 16px;font-size:24px;letter-spacing:-.03em}.av-activity progress{width:100%;accent-color:#94f2d2;height:8px}.av-activity p{margin:7px 0 20px;color:#c0d5de}.av-activity button{background:#273c49;color:#fff;border:0;border-radius:10px;font:600 14px Space,sans-serif;min-height:44px;padding:9px 15px;cursor:pointer}.av-activity button:first-child{background:#94f2d2;color:#09211f;margin-right:8px}.av-activity [hidden]{display:none!important}

.es-dialog .es-reveal{display:inline-flex;align-items:center;gap:8px;width:fit-content;min-height:32px;color:var(--es-mid);font-size:14px;cursor:pointer}.es-dialog .es-reveal input{width:18px;height:18px;padding:0;accent-color:var(--es-teal)}
`;var Ve=a=>document.getElementById(a);function p(a,c,g,h){let j=document.createElement(c);return g&&(j.className=g),h!=null&&(j.textContent=h),a?.append(j),j}function P(a,c,g,h=""){let j=p(a,"button",h,c);return j.type="button",j.onclick=g,j}function Se(a,c,g="input",h="text",j=""){let u=p(a,"label","es-field");p(u,"span","",c);let D=p(u,g);return g==="input"&&(D.type=h),h!=="file"&&(D.value=j),D}function $e({state:a,app:c,resume:g}){p(document.head,"style","",Me);let h=p(document.body,"dialog","es-dialog");h.id="estatePanel";let j=p(h,"div","es-frame"),u,D=0;function F(){h.open&&(D++,u?.(),u=null,h.close(),j.replaceChildren(),a.menu="",c.clear(),Ve("view").focus({preventScroll:!0}),g())}h.addEventListener("cancel",R=>{R.preventDefault(),F()}),window.addEventListener("keydown",R=>{if(h.open){if(R.code==="Escape")R.preventDefault(),F();else if(R.target?.classList?.contains("av-chart"))return;R.stopImmediatePropagation()}},!0),h.addEventListener("click",R=>{R.target===h&&F()});function V(R,C=""){if(a.playing||a.arriving||a.menu&&a.menu!=="estate")return null;c.clear(),document.exitPointerLock?.(),D++,u?.(),u=null,j.replaceChildren(),h.className="es-dialog "+C,h.setAttribute("aria-label",R),a.menu="estate",h.open||h.showModal();let N=P(j,"\xD7",F,"es-close");N.title="Close (Esc)",N.setAttribute("aria-label","Close");let t=p(j,"section","es-body");return t.dataset.epoch=D,t}return{el:h,open:V,close:F,alive:R=>+R?.dataset?.epoch===D&&h.open,onHide:R=>{u=R},get active(){return h.open}}}var{min:ie,max:$,PI:Re,abs:De,sin:ve,cos:Te}=Math,ze=Re*2;function oe(a){let c=new Path2D;c.moveTo(...a[0]);for(let g=1;g<a.length;g++)c.lineTo(...a[g]);return c}function ge(a){let c=new Path2D;for(let g of a)if(g.length){c.moveTo(...g[0]);for(let h=1;h<g.length;h++)c.lineTo(...g[h]);c.closePath()}return c}function xe(a){let c=a.map(h=>h[0]),g=a.map(h=>h[1]);return[ie(...c),ie(...g),$(...c)-ie(...c),$(...g)-ie(...g)]}var He=[["#d6ccad","#b99d83","#d9d6bf","#a1adb0","#a87b69","#899496"],["#8b9ea6","#b59975","#bfcacb","#abb6ba","#d8d7c4","#a67052"],["#637c83","#c3cebf","#7a9ba4","#b1c4c1","#577782","#9eafaa"],["#905b48","#b88155","#b59076","#5f5b5c","#c78665","#9e826d"],["#b2c8d2","#d4e3e2","#e6e8de","#92adbd","#a5adb0","#c6ced2"],["#eddbb7","#bbb4a4","#d2b395","#c6d2cc","#ccc6b0","#bf8769"]];function Le(a,c){let g=oe(c.circuit),h=c.ramps.map(oe),j=c.rail.map(oe),u=a.at(-1),D=oe(u.walk);for(let t of a)t.roofs=t.lots.map((S,H)=>[...xe(S),t.heights[H]||9,H]),t.wards=t.blocks.map(xe),t.terracePads=(t.terraces||[]).map(ge),t.plots=(t.yards||[]).map(ge),t.paving=(t.sidewalks||[]).map(ge),t.entries=(t.corners||[]).map((S,H)=>{let[E,A]=S[3],z=t.walk.reduce((B,w)=>De(w[0]-E)<De(B[0]-E)?w:B),K=ve(H*28)*9;return oe([[E,A],[E+2,A+8],[E+3+K*.6,A+18],z,[z[0]+K,z[1]+16],[z[0]+K*1.6,z[1]+46],[z[0]+K,z[1]+68],[z[0]-K*.4,z[1]+86]])}),t.gardens=t.parks.map(xe),t.curves=t.roads.map(S=>({...S,path:oe(S.p)})),t.paths=t.walks.map(oe),t.area=xe([...t.blocks.flat(),...t.lots.flat(),...t.shore||[]]),t.glass=t.domes.map(S=>({outline:oe(S),rect:xe(S)}));let F=document.createElement("canvas");F.width=F.height=192;let V=F.getContext("2d"),R=V.createImageData(192,192),C=431;for(let t=0;t<R.data.length;t+=4)C=Math.imul(C,1664525)+1013904223|0,R.data[t]=R.data[t+1]=R.data[t+2]=C<0?255:0,R.data[t+3]=C>>>16&31;V.putImageData(R,0,0);let N=V.createPattern(F,"repeat");return(t,S,H,E,A,z,K)=>{let B=([o,m,M,e],i=26)=>o+M+i>H&&m+e+i>E&&o-i<A&&m-i<z,w=(o,m,M,e,i)=>{t.fillStyle=i,t.fillRect(o,m,M,e)},Y=(o,m,M,e)=>{t.beginPath(),t.arc(o,m,M,0,ze),t.fillStyle=e,t.fill()},s=(o,m,M,e=[])=>{t.lineWidth=M,t.strokeStyle=m,t.setLineDash(e),t.stroke(o)},x=([o,m,M,e],i,n)=>{t.fillStyle=n,t.beginPath(),t.roundRect(o,m,M,e,i),t.fill()},f=a.filter(o=>B(o.area,58));t.lineCap="round",t.lineJoin="round";let d=S>.68,b=S>1.7;for(let o of f){if(o.id!==4)for(let e of o.wards){let[i,n,l,v]=e;x([i+5,n+6,l,v],15,"#0a162b62"),x([i-2,n-2,l+4,v+4],14,"#3b5256"),x(e,13,["#9d9586","#8b8f85","#567a7b","#77655b","#b6c1c1"][o.id+1]),x(e,13,N)}let m=(e,i)=>{t.fillStyle=i,t.fill(e,"evenodd")};for(let e of o.terracePads)t.save(),t.translate(3,4),m(e,"#0d16247e"),t.restore(),s(e,"#a99d8a",2.5),m(e,"#878675"),m(e,N);for(let[e,i]of o.plots.entries())m(i,["#848765","#939066","#737d56","#878658"][e%4]),d&&m(i,N);for(let e of o.paving)m(e,"#b3aa96"),d&&m(e,N);for(let e of o.gardens){x(e,3,o.id===3?"#7e9389":"#49673d");let[i,n,l,v]=e;w(i+l*.46,n,l*.08,v,"#bbac8a"),w(i,n+v*.46,l,v*.08,"#bbac8a")}if(o.id===4){for(let e of o.entries)s(e,"#82654447",5.4),s(e,"#dbc598bc",2.45);s(D,"#5f532c9c",5),s(D,"#d4b385",3.7),d&&s(D,"#92785f",3.7,[.12,1.4])}if(d)for(let e of o.paths)s(e,"#c2c0af",1.5);for(let e of o.curves){let{path:i,r:n,bridge:l}=e;l&&(t.save(),t.translate(4,5),s(i,"#07152796",2*n+3),t.restore()),s(i,l?"#c1c0b3":"#bbb8a9",2*n+(l?2.2:5))}for(let{path:e,r:i}of o.curves)s(e,"#454c4e",2*i);for(let{path:e,r:i,p:n,bridge:l}of o.curves)if(s(e,l?"#f4ce70":"#eedbb1ae",d?.29:.56,[3.6,3.4]),d)for(let v=1;v<n.length;v++){let[y,O]=n[v-1],J=n[v][0]-y,T=n[v][1]-O,U=Math.hypot(J,T);if(!(U<25)){t.save(),t.translate(y,O),t.rotate(Math.atan2(T,J));for(let X of[-1,1])if(w(7,X*(i-.45),U-14,.17,"#eee9da"),b)for(let te=0;te<5;te++)w(6+te*.58,X*.3,.27,X*(i-.8),"#dedbc9");t.restore()}}let M=o.roofs.filter(e=>B(e,42));for(let[e,i,n,l,v]of M){let y=ie(36,v*.56);t.beginPath(),t.moveTo(e,i+l),t.lineTo(e+n,i),t.lineTo(e+n+y,i+y),t.lineTo(e+n+y,i+l+y),t.lineTo(e+y,i+l+y),t.closePath(),t.fillStyle="#0815258c",t.fill(),w(e-.8,i-.8,n+2,l+2,"#14262c77")}for(let[e,i,n,l,v,y]of M){let O=Math.imul(y+991,1540483477)>>>27,J=He[o.id+1][(O+Math.floor(v))%6],T=ie(.86,n*.08,l*.08);if(w(e,i,n,l,J),w(e,i,n,T,"#fff2d48a"),w(e,i,T,l,"#fff9e782"),w(e+n-T,i,T,l,"#27333d9c"),w(e,i+l-T,n,T,"#14233999"),O%5===0&&n>7&&l>9){let U=ie(n,l)*.26,X=ge([[[e+T,i+T],[e+n/2,i+U],[e+n/2,i+l-U],[e+T,i+l-T]]]);m(X,"#ffedce4b"),t.save(),t.translate(2*e+n,0),t.scale(-1,1),m(X,"#231c2345"),t.restore();let te=ge([[[e+T,i+l-T],[e+n/2,i+l-U],[e+n-T,i+l-T]]]);m(te,"#2c1b2364"),d&&s(oe([[e+n/2,i+U],[e+n/2,i+l-U]]),"#f8e6cd90",.38);continue}if(d&&(w(e,i,n,l,N),w(e+T,i+T,n-2*T,T,"#2d363556"),w(e+T,i+T,T,l-2*T,"#2d363556"),n>5&&l>6)){let U=e+1+n*(O*37%5)*.105,X=i+l*(.1+.06*(O%4));w(U+.91,X+1.03,n*.27,l*.24,"#15252e8c"),w(U,X,n*.27,l*.24,"#d6d6ca"),w(U,X,n*.27,.23,"#fff8ed");let te=ie(n,l)*.054;if(Y(U+n*.09,X+l*.117,te,"#575d5a"),Y(U+n*.09-.1,X+l*.117-.1,te*.5,"#aeb8ae"),O%4===2||o.id===0)for(let ee=0;ee<4;ee++)w(e+n*.23+ee*n*.14,i+l*.61,n*.118,l*.204,ee%2?"#34556a":"#2d4559");else n>11&&y%3&&(w(e+n*.53,i+l*.57,n*.29,l*.32,"#26313166"),w(e+n*.5,i+l*.53,n*.29,l*.32,"#c2b7a3"),w(e+n*.5,i+l*.53,n*.29,.26,"#f2eee1"));b&&l>10&&(w(e+n*.8,i+1.6,.24,l*.68,"#756456"),w(e+n*.8+.12,i+1.6,.13,l*.68,"#fff9de"),Y(e+n*.78,i+2,1,"#39484899"),Y(e+n*.76-.2,i+1.7,.72,"#d8d8ca"))}}for(let[e,[i,n]]of o.trees.entries()){if(i<H-10||i>A+10||n<E-10||n>z+10)continue;let l=1.86+.6*ve(e*19);if(Y(i+3,n+3,l*1.18,"#17202677"),b&&o.id===4)for(let v=0;v<8;v++){let y=ze*v/8+.9*e;t.beginPath(),t.ellipse(i+.59*l*Te(y),n+.59*l*ve(y),l*.83,l*.235,y,0,ze),t.fillStyle=["#345332","#45652c","#577735","#789346"][v%4],t.fill()}else Y(i,n,l,"#345430");Y(i-.34,n-.38,l*.59,"#738d42")}if(o.id===4&&S>.37){for(let[e,i]of o.stands)w(e+2,i+2,6,5,"#71542d77"),w(e-2,i-2,5,5,"#e8d3ac"),w(e-2,i-2,5,3,"#4aa5a3");for(let[e,[i,n]]of o.parasols.entries())w(i-1.4,n+1.5,1,2.1,"#fffae3"),w(i+.25,n+1.5,1,2.1,"#fff9e9"),Y(i+1.5,n+1.5,1.72,"#663f2e7d"),Y(i,n,1.79,["#dc6a38","#3c8d8a","#faf3de","#eab047"][e%4]),Y(i-.4,n-.43,.74,"#ffffff69")}for(let{outline:e,rect:[i,n,l,v]}of o.glass){t.save();let y=t.createRadialGradient(i+l*.33,n+v*.26,0,i+l*.48,n+v*.5,l*.6);y.addColorStop(0,"#e4ffff99"),y.addColorStop(.29,"#9eeeff20"),y.addColorStop(.77,"#08739249"),y.addColorStop(1,"#052d41a3"),t.fillStyle=y,t.fill(e),t.clip(e);for(let O=0;O<12;O++){let J=O*Re/6;s(oe([[i+l*.5,n+v*.5],[i+l*(.5+Te(J)),n+v*(.5+ve(J))]]),"#c8ffff7a",.55)}for(let O of[.29,.48,.68,.87])t.save(),t.translate(i+l*.5,n+v*.5),t.scale(O,O),t.translate(-i-l*.5,-n-v*.5),s(e,"#cffaff73",1.15),t.restore();t.restore(),s(e,"#bededf",1.95)}}for(let o of j)s(o,"#112630ba",$(7,2.9/S)),s(o,"#aec3c3",$(4.4,1.5/S)),s(o,"#475f64",2.16,[.7,1.4]);t.save(),t.translate(6.8,8.7);for(let o of h)s(o,"#04142564",8);s(g,"#07142194",24),t.restore();for(let o of h)s(o,"#bec1b6",$(6.3,1.6/S));for(let o of h)s(o,"#4f5555",$(4.9,.88/S));if(s(g,"#d4d1bc",$(21.2,4.1/S)),s(g,"#474e51",$(18.6,3/S)),s(g,"#dfded4",10.2,[3,5]),s(g,"#484e50",9.4),s(g,"#a29e8c",1.54),s(g,"#ede0b7",.57),K){let o=$(.4,ie(1,1.5-S*.94));t.globalAlpha=o,s(g,"#f8b34c",$(1.22,2.1/S));for(let m of j)s(m,"#84e4fc",$(1.28,1.85/S),[$(4,4.8/S),$(3,3/S)]);t.globalAlpha=1}t.setLineDash([]),S>1.3&&(t.save(),t.globalAlpha=ie(.89,(S-1.3)*.29),t.scale(.22,.22),w(H/.22,E/.22,(A-H)/.22,(z-E)/.22,N),t.restore())}}var Ee=`#sheet.av-sheet,dialog.es-dialog.av-sheet{width:min(1550px,96vw);max-width:96vw;max-height:95dvh;background:#fafcf9;color:#143b38;border:0;padding:0}
#sheet.av-sheet .sheet-frame,.es-dialog.av-sheet .es-frame{height:93dvh;max-height:93dvh}
#sheet.av-sheet .sheet-body,.es-dialog.av-sheet .es-body{display:flex;flex-direction:column;padding:0;overflow:hidden;height:100%;min-height:0;max-height:none}
.es-dialog.av-sheet .es-close{top:10px;background:#163b3b}
.es-dialog.av-sheet .av-title{font:700 19px/56px Space,Segoe UI,sans-serif;margin:0 22px}
.av-sheet .av-atlas{display:flex;flex-direction:column;min-height:0;flex:1;font:500 14px/1.3 Inter,Segoe UI,sans-serif;text-align:left;color:#133c3b;letter-spacing:0;color-scheme:light}
.av-sheet .av-bar,.av-sheet .av-key{display:flex;align-items:center;gap:12px;padding:10px 22px;background:#fafcf9}
.av-sheet .av-tip{color:#496568;font-size:13px}
.av-sheet .av-field{position:relative;isolation:isolate;flex:1;overflow:hidden;background:#b0dbd7}
.av-sheet .av-chart{display:block;position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
.av-sheet .av-atlas :is(button,select){appearance:auto;min-height:36px;height:auto;background:white;font:650 14px/1.3 Inter,Segoe UI,sans-serif;letter-spacing:0;color:#153f3b;border:1px solid #c8d9d1;border-radius:9px;padding:9px 14px;cursor:pointer;white-space:nowrap;text-transform:none;box-shadow:none}
.av-sheet .av-atlas .av-open{color:white;background:#006655;border-color:#006655}
.av-sheet .av-atlas .av-fit{margin-left:auto}
.av-sheet .av-atlas [hidden]{display:none!important}
.av-sheet .av-atlas button:hover:not(:disabled){background:#184e49;color:#fff}
.av-sheet .av-atlas .av-label{position:absolute;transform:translate(-50%,-50%);border-radius:24px;box-shadow:0 3px 10px #12363c30;border:1px solid #25413e26;min-height:31px;display:flex;align-items:center;padding:7px 12px;gap:7px;line-height:1.1}
.av-sheet .av-label:before{content:"";width:9px;height:9px;border-radius:50%;background:var(--dot);box-shadow:0 0 0 1px #fff}
.av-sheet .av-controls{position:absolute;bottom:18px;right:18px;display:flex;flex-direction:column;box-shadow:0 3px 15px #163e462e;border-radius:10px;overflow:hidden}
.av-sheet .av-controls button{width:44px;height:43px;font-size:21px;padding:0;border:0;border-radius:0}
.av-sheet .av-controls button+button{border-top:1px solid #d3dedc}
.av-sheet .av-scale,.av-sheet .av-north{position:absolute;pointer-events:none;font-size:12px;font-weight:750;text-shadow:0 0 3px white,0 0 5px white;text-align:center}
.av-sheet .av-scale{left:17px;bottom:18px;box-shadow:0 1px 0 #fff;border-bottom:2px solid;height:19px;white-space:nowrap}
.av-scale:before,.av-scale:after{content:"";position:absolute;bottom:0;height:6px;border-left:2px solid;left:0}
.av-scale:after{left:100%}
.av-sheet .av-north{top:19px;right:24px;line-height:1.7}
.av-north:before{content:"";display:block;background:#124449;width:16px;height:24px;clip-path:polygon(50% 0,100% 100%,50% 76%,0 100%)}
.av-sheet .av-key{font-size:12px;gap:20px;flex-wrap:wrap}
.av-key a{margin-left:auto;color:#486768;font-size:11px;text-decoration:underline}
.av-line{display:flex;gap:6px;align-items:center}
.av-line:before{content:"";width:22px;border-top:4px solid var(--line);border-radius:2px}
.av-line:nth-child(2):before{border-top-style:dashed;border-width:3px}
.av-line:nth-child(3):before{border-top-style:double}
@media(max-width:740px){
 #sheet.av-sheet,dialog.es-dialog.av-sheet{width:100vw;max-width:100vw;border-radius:0;max-height:100dvh}
 #sheet.av-sheet .sheet-frame,.es-dialog.av-sheet .es-frame{height:100dvh;max-height:100dvh;padding-bottom:env(safe-area-inset-bottom)}
 .av-sheet .av-bar,.av-sheet .av-key{padding:9px 10px;gap:7px}
 .av-sheet .av-atlas :is(button,select){font-size:12px;padding-inline:8px}
 .av-sheet .av-atlas .av-place{min-width:0;flex:1}
 .av-sheet .av-atlas .av-label{font-size:11.5px;padding:7px 8px;gap:4px}
 .av-sheet .av-tip{display:none}
 .av-sheet .av-key{font-size:10.5px;justify-content:space-around}
 .av-sheet .av-key a{margin:auto;font-size:10px}
 .av-line:before{width:13px}
 .av-sheet .av-controls button{font-size:21px}
 .av-sheet .av-controls{bottom:10px;right:10px}
}
@media(max-height:490px){.av-sheet .av-bar,.av-sheet .av-key{padding-block:3px}.av-sheet .av-atlas .av-label{padding:4px 7px;font-size:11px;min-height:24px}.av-sheet .av-tip{display:none}}
/* North-up aerial view. The locator chips stay legible over snow and sea. */
.av-sheet .av-field{background:#062036}
.av-sheet .av-field:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 40px #02182829;pointer-events:none;z-index:0}
.av-sheet .av-field>*:not(canvas){z-index:1}
.av-sheet .av-atlas .av-label{font-size:13px;letter-spacing:.02em;font-weight:650;border:1px solid #fffffc6b;color:#fffffc;background:#071c2de8;border-radius:7px;padding:7px 11px;box-shadow:0 2px 10px #02142373}
.av-sheet .av-label:before{box-shadow:0 0 0 1.5px #fffc;width:7px;height:7px;filter:brightness(1.55)}
.av-sheet .av-label:after{position:absolute;content:"";background:#fff;box-shadow:0 1px 5px #041927;width:1px;height:12px;left:50%;bottom:100%}
.av-sheet .av-label.av-above:after{top:100%;bottom:auto}
.av-sheet .av-atlas .av-label:hover:not(:disabled){background:#f8fcff;color:#0a3240;border-color:white}
.av-sheet .av-atlas .av-terminal{position:absolute;transform:translate(-50%,-50%);min-height:24px;width:24px;height:24px;background:#075852;color:white;font:750 14px/1 Inter,Arial,sans-serif;border:2px solid white;border-radius:7px;padding:0;box-shadow:0 2px 6px #041923a8;z-index:2}
.av-sheet .av-atlas .av-terminal:hover:not(:disabled){background:#dcfaff;color:#063736}
.av-terminal:hover:after,.av-terminal:focus-visible:after{content:attr(title);position:absolute;bottom:115%;left:50%;transform:translateX(-50%);background:#062238;color:white;border-radius:7px;padding:8px 10px;font-size:12px}
.av-sheet .av-scale,.av-sheet .av-north{color:white;text-shadow:0 1px 4px #03111d,0 0 8px #000;font-weight:600}
.av-sheet .av-atlas .av-routes{margin-left:auto}
.av-sheet .av-atlas .av-fit{margin-left:0}
.av-sheet .av-atlas .av-routes[aria-pressed=true]{background:#e6f4ee;color:#0a5849;border-color:#94b9ac}
.av-routes:before{content:"";display:inline-block;width:16px;border-top:3px solid #c3cfcf;margin-right:7px;vertical-align:middle;transform:rotate(-24deg);border-radius:3px}
.av-routes[aria-pressed=true]:before{border-color:#dea038}
.av-sheet .av-north{border:1px solid #ffffff65;box-shadow:0 2px 8px #0015213b;background:#061c2dbc;border-radius:50%;height:48px;width:48px;display:flex;align-items:center;justify-content:center;flex-direction:column;font-size:10.5px;line-height:1.1;top:15px;right:15px;gap:3px}
.av-north:before{background:#f9faf7;width:14px;height:20px}
.av-sheet .av-scale{box-shadow:0 1px 1px #041a2b}
.av-sheet .av-controls button{background:#091f2edb;color:white;border:1px solid #ffffff58}
.av-sheet .av-controls button+button{border-top:none}
@media(max-width:860px){.av-sheet .av-tip{display:none}}
@media(max-width:560px){
.av-sheet .av-atlas .av-label{font-size:11px;padding:6px 7px;min-height:26px}
.av-sheet .av-atlas .av-label:after{height:6px}
.av-sheet .av-atlas .av-label:before{width:5px;height:5px}
.av-sheet .av-bar{gap:6px}
.av-sheet .av-atlas .av-routes{width:34px;min-width:34px;font-size:0;padding:5px}
.av-sheet .av-atlas .av-routes:before{margin:0}
.av-sheet .av-atlas .av-place,.av-sheet .av-atlas .av-open,.av-sheet .av-atlas .av-fit{font-size:11.5px;padding-inline:6px}
}
@media(max-width:355px){.av-sheet .av-atlas .av-place:has(option:checked:not([value=""]))~.av-routes{display:none}}
@media(max-height:490px){.av-sheet .av-atlas .av-label{min-height:22px;padding:5px 7px;font-size:11px}.av-sheet .av-label:after{display:none}}`;var qe=["#076650","#4566af","#00808d","#b74b30","#7654ad","#bb6826"],de=(a,c,g)=>Math.max(c,Math.min(g,a)),ue=({x:a,z:c})=>[a,c],pe=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]);function Ge(a,c){let g=c.basis[a.id],h=([u,D])=>{if(!g)return[u,D];let[F,V,R]=g;return F.map((C,N)=>C+(V[N]-C)*u+(R[N]-C)*D)},j=([u,D,F,V])=>[[u-F,D-V],[u+F,D-V],[u+F,D+V],[u-F,D+V]].map(h);return{...a,center:h(a.center),color:qe[a.id+1],roads:a.roads.map(u=>({...u,p:u.p.map(h)})),parks:a.parks?.map(j)||[],lots:a.lots.map(j),heights:a.lots.map(u=>u[4]),trees:a.trees.map(h),walks:a.walks?.map(u=>u.map(h))||[],domes:a.domes?.map(u=>u.p.map(h))||[],labels:a.labels.map(u=>({...u,q:h(ue(u))})),blocks:g?[j([-108,-80,88,76]),j([108,-80,88,76]),j([0,-26,34,30])]:a.id===4?[j([824,250,508,140])]:[j([0,0,116,116])]}}function st(a,{atlas:c,worlds:g,sites:h},{openCity:j,openSite:u,position:D,routeToStop:F}){if(!document.getElementById("av-cartography")){let r=document.createElement("style");r.id="av-cartography",r.textContent=Ee,document.head.append(r)}let V=g.map(r=>Ge(r,c)),R=Le(V,c),C=(r,k,q,W="")=>{let Q=document.createElement(k);return Q.className=q,Q.textContent=W,r.append(Q),Q},N=(r,k,q,W,Q)=>{let se=C(r,"button",k,q);return se.type="button",se.onclick=W,Q&&(se.title=Q,se.setAttribute("aria-label",Q)),se},t=C(a,"div","av-atlas"),S=C(t,"div","av-bar"),H=C(S,"select","av-place");H.setAttribute("aria-label","Focus on a city"),H.add(new Option("All cities",""));let E=C(t,"div","av-field"),A=C(E,"canvas","av-chart");A.tabIndex=0,A.setAttribute("aria-label","World map. Drag to pan, use the wheel or pinch to zoom. Choose a city for its street map.");let z=A.getContext("2d",{alpha:!1}),K=new Image,B=C(E,"div","av-scale");C(E,"div","av-north","N");let w=C(E,"div","av-controls"),Y=C(t,"div","av-key"),s=["#eaa63c","#3fa6c6","#576c72"];for(let[r,k]of["Meridian Circuit \xB7 "+(c.length/1e3).toFixed(1)+" km","Space Lev","Streets"].entries())C(Y,"span","av-line",k).style.setProperty("--line",s[r]);let x=C(Y,"a","","\xA9 OpenStreetMap contributors");x.href="https://www.openstreetmap.org/copyright",x.target="_blank",x.rel="noopener noreferrer";let f=0,d=0,b=1,o=1,m=0,M=0,e=1,i=0,n,l=[],v=!1,y=([r,k])=>[f/2+(r-m)*o,d/2+(k-M)*o],O=([r,k])=>[m+(r-f/2)/o,M+(k-d/2)/o];function J(){i||(i=requestAnimationFrame(Be))}function T(){m=de(m,-1648,1648),M=de(M,-1648,1648),J()}function U(r,k){let[q,W]=O(r);if(o=de(o*k,e,12),m=q-(r[0]-f/2)/o,M=W-(r[1]-d/2)/o,o===e)return ee();T()}let X=N(S,"av-open","",()=>j(n.id)),te=C(S,"span","av-tip","Select a city to see its streets and properties");function ee(r){if(n=r,H.value=r?String(r.id):"",X.hidden=!r,te.hidden=!!r,r){let k=h.filter(Q=>Q.zone===r.id).length;X.textContent="Browse "+k+" spaces \u2192",[m,M]=r.center;let[q,W]=r.id===4?[1120,590]:r.id<0?[278,278]:r.id%2?[442,262]:[262,442];o=Math.max(e,Math.min((f-30)/q,(d-44)/W))}else m=50,M=-10,o=e;J()}H.onchange=()=>ee(V.find(r=>String(r.id)===H.value));for(let r of V)H.add(new Option(r.name,r.id)),(r.btn=N(E,"av-label",r.name,()=>ee(r))).style.setProperty("--dot",r.color);let Ue=(c.subwayStops||[]).map(r=>{let k=N(E,"av-terminal","T",()=>{F?F(r.id):window.open("/astroverse/play/?subway="+(r.id?"marisol":"junction")+"&mode=route","_blank","noopener")},"Walking route to Tideway \xB7 "+(r.id?"El Alba Club":"Mira Bay"));return k.hidden=!0,{marker:k,stop:r}}),ce=!0,Ae=N(S,"av-routes","Routes",()=>{ce=!ce,Ae.setAttribute("aria-pressed",String(ce)),J()},"Highlight routes");Ae.setAttribute("aria-pressed","true"),N(S,"av-fit","Fit world",()=>ee()),N(w,"","+",()=>U([f/2,d/2],1.6),"Zoom in"),N(w,"","\u2212",()=>U([f/2,d/2],1/1.6),"Zoom out");let Pe=new ResizeObserver(()=>{let r=E.clientWidth,k=E.clientHeight;if(!r||!k)return;let q=!f||o===e;f=r,d=k,b=Math.min(devicePixelRatio||1,2),A.width=f*b,A.height=d*b,e=Math.max(.01,Math.min((f-68)/2830,(d-55)/2790)),q?ee(n):(o=Math.max(o,e),J())});Pe.observe(E),K.onload=J,K.src="/astroverse/estates/data/relief.webp";function re([r,k],q,W){z.beginPath(),z.arc(r,k,q,0,Math.PI*2),z.fillStyle=W,z.fill()}function fe(r,k,q,W,Q){z.font="bold "+W+"px Inter,Segoe UI,sans-serif",z.textAlign="center",z.lineWidth=3.3,z.strokeStyle="#061926df",z.strokeText(r,k,q),z.fillStyle=Q,z.fillText(r,k,q)}function Be(){if(i=0,!f)return;let{radius:r}=c;z.setTransform(o*b,0,0,o*b,(f/2-o*m)*b,(d/2-o*M)*b),z.fillStyle="#062036",z.fillRect(m-f/o,M-d/o,2*f/o,2*d/o),K.naturalWidth&&(z.imageSmoothingQuality=o<.6?"medium":"low",z.drawImage(K,-r,-r,2*r,2*r));let[k,q]=O([0,0]),[W,Q]=O([f,d]);if(R(z,o,k,q,W,Q,ce),z.setTransform(b,0,0,b,0,0),z.setLineDash([]),o>.39&&o<2.4)for(let I of c.landmarks||[]){let[L,G]=y(ue(I));V.some(Z=>pe(y(Z.center),[L,G])<128)||fe(I.title,L,G,10,"#ffeac9")}if(ce&&o>.58)for(let I of c.trailheads||[]){let[L,G]=y(ue(I));L<1||L>f||G<1||G>d||(re([L,G],5.5,"#062a28"),re([L,G],3.5,"#c2f6ad"),fe(I.name+" \xB7 Trail",L,G-11,11,"#dbffc3"))}for(let{stop:I,marker:L}of Ue){let[G,Z]=y(ue(I));L.hidden=o<.74||G<12||G>f-12||Z<12||Z>d-12,L.hidden||(L.style.left=G+"px",L.style.top=Z+"px")}for(let I of V){let[L,G]=y(I.center);if(I.btn.hidden=o>.53||!!n&&I===n,!I.btn.hidden){let Z=I.half||(I.half=I.btn.offsetWidth/2+4);I.btn.style.left=de(L,Z,f-Z)+"px";let me=I.id===0||I.id===1?-1:1,ye=Math.min(80,16+(I.id===4?179:155)*o);I.btn.style.top=de(G+me*ye,18,d-18)+"px",I.btn.classList.toggle("av-above",me<0),(L<0||L>f||G<0||G>d)&&(I.btn.hidden=!0)}if(o>.53)for(let Z of I.labels){if(Z.kind==="subway"||!["area","rail","transfer"].includes(Z.kind)&&o<2.3)continue;let[me,ye]=y(Z.q);fe(Z.label,me,ye,Z.kind==="area"?13:11,"#fffdf2")}}if(l=[],o>.5)for(let I of h){let L=y(ue(I.entry));if(L[0]<0||L[0]>f||L[1]<0||L[1]>d)continue;let G=de(o*3,3,6);re(L,G+2.65,"#081c2eab"),re(L,G+1.6,"white"),re(L,G,qe[I.zone+1]),o>=3.8&&fe(I.id,L[0],L[1]-10,11,"#fffdeb"),l.push({q:L,s:I})}if(D){let I=y(D);re(I,11,"#125aff42"),re(I,7,"white"),re(I,5,"#1157e0"),fe("You",I[0],I[1]-12,12,"#ffffff")}let se=[1,2,5,10,20,25,50,100,200,250,500,1e3].filter(I=>I*o<Math.min(f*.25,105)).at(-1)||1;B.style.width=se*o+"px",B.textContent=se===1e3?"1 km":se+" m"}let le=new Map,he=r=>{let k=A.getBoundingClientRect();return[r.clientX-k.left,r.clientY-k.top]},je=r=>l.filter(k=>pe(k.q,r)<12).sort((k,q)=>pe(k.q,r)-pe(q.q,r))[0];A.onwheel=r=>{r.preventDefault(),U(he(r),Math.exp(-de(r.deltaY,-250,250)*.003))},A.ondblclick=r=>U(he(r),1.8);let we;return A.onpointerdown=r=>{r.button===0&&(A.setPointerCapture(r.pointerId),we=he(r),le.set(r.pointerId,we),v=le.size>1)},A.onpointermove=r=>{let k=le.get(r.pointerId),q=he(r);if(!k){let W=je(q);A.style.cursor=W?"pointer":"grab",A.title=W?W.s.id+" \xB7 "+W.s.title:"";return}if(!(!v&&pe(q,we)<4))if(v=!0,le.set(r.pointerId,q),le.size===2){let W=[...le.values()].find(Q=>Q!==q);U(W,pe(q,W)/Math.max(1,pe(k,W)))}else m+=(k[0]-q[0])/o,M+=(k[1]-q[1])/o,T()},A.onpointerup=r=>{if(!le.delete(r.pointerId)||v)return;let k=je(he(r));k&&u(k.s)},A.onlostpointercapture=A.onpointercancel=r=>le.delete(r.pointerId),A.onkeydown=r=>{if(r.key==="Home")ee();else if(["+","=","-"].includes(r.key))U([f/2,d/2],r.key==="-"?.64:1.55);else if(r.key.startsWith("Arrow"))m+=({ArrowLeft:-60,ArrowRight:60}[r.key]||0)/o,M+=({ArrowUp:-60,ArrowDown:60}[r.key]||0)/o,T();else return;r.preventDefault(),r.stopPropagation()},()=>{Pe.disconnect(),cancelAnimationFrame(i),K.onload=null}}var ne=a=>p(a,"div","es-row");function dt({client:a,run:c,screen:g,pick:h,go:j,dialog:u,state:D,addressIndex:F,home:V,onAccount:R,jobs:C,standalone:N}){function t(s){let x=g(s,"mine",!0);if(x)return p(x,"div","es-kicker",a.local?"DEVICE CAREER":"RESIDENT SERVICES"),p(x,"h1","",s),x}let S=()=>a.info?.economy,H=()=>N?R():A();function E(s,x=!1){if(!a.connected)return A();let f=t(x?"Create an account":"Resident sign in");if(!f)return;p(f,"p","","Keep your credits, cars, properties and weekly jobs across devices. Guest progress stays separate."),x&&p(f,"p","es-small","New accounts start with 1,800 credits and no car. Save your ID and password. There is no email recovery.");let d=p(f,"form","es-form es-auth"),b=Se(d,"Player ID","input","text"),o=Se(d,"Password \xB7 at least 12 characters","input","password");b.required=o.required=!0,b.autocomplete="username",o.minLength=12,o.maxLength=72,b.name="player",b.placeholder="e.g. sky_pilot",b.autocapitalize="none",b.spellcheck=!1,b.maxLength=24,o.name="password";let m=p(d,"label","es-reveal"),M=p(m,"input");M.type="checkbox",p(m,"span","","Show password"),M.onchange=()=>{o.type=M.checked?"text":"password"},x&&p(d,"small","es-small","Start with a letter. Use 4\u201324 letters, numbers or underscores."),o.autocomplete=x?"new-password":"current-password";let e=ne(d);P(e,x?"Create account":"Sign in",null,"primary").type="submit",P(e,x?"Back to sign in":"Create account",()=>{let i=b.value;E(s,!x);let n=document.querySelector("dialog[open] .es-auth [name=player]");n&&(n.value=i,n.focus())}),p(f,"p","es-small es-social-note","In public areas you join other residents automatically. Voice is optional. Turn off Shared world in Settings to play solo."),d.onsubmit=i=>{i.preventDefault();let n={player:b.value,password:o.value};o.value="",c(()=>a.refresh(x?"/register":"/login",n),()=>s?h(s):H())}}function A(){let s=t(a.local?"My device career":"My account");if(!s)return;let x=a.info;if(!x){P(s,"Reconnect",()=>c(()=>a.refresh(),A));return}x.player&&p(s,"p","es-small","Signed in as "+x.player),p(s,"h2","",_(S().balance)),p(s,"p","",a.local?"Jobs, cars and home upgrades save in this browser. Shared listings are tour only.":x.me.alias+" \xB7 Fictional credits have no cash value.");let f=ne(s);C&&P(f,"Find work",C,"primary"),P(f,"Car showroom",()=>B()),a.local&&a.connected&&P(f,"Resident sign in",()=>E()),a.local||P(f,"Sign out",()=>c(()=>a.refresh("/logout"),A));for(let d of x.owned)P(s,"Manage "+d.id,()=>Y(F.get(d.id)));if(x.userId){if(N){let m=p(f,"a","solid","Meet at High Tide \u2197");m.href="/astroverse/play/?beach",m.target="_blank",m.rel="noopener noreferrer"}P(f,"Property votes",()=>z());let d=p(s,"section","es-surface");p(d,"h2","","Council"),p(d,"p","es-small",{none:"Membership requires approval. The project owner will see your resident alias and request date.",pending:"Awaiting approval. You are not a council member yet.",approved:"Approved \xB7 Council member",declined:"Your request was declined.",revoked:"Council membership has been revoked."}[x.council]||"Membership status unavailable.").setAttribute("role","status"),x.council==="none"?P(d,"Request council approval",()=>c(()=>a.refresh("/council_apply",{confirm:!0}),A)):P(d,"Refresh council status",()=>c(()=>a.refresh(),A))}p(s,"h2","","Recent activity");for(let d of S().ledger.slice(0,15)){let b=d.kind==="firework"?"Firework \xB7 Marisol":d.kind==="flight"?"Flight conversion \xB7 "+(Ie(d.space)?.name||d.space):d.kind+" \xB7 "+(d.space??"");p(s,"p","es-small",b+"  "+(d.amount>0?"+":"")+_(d.amount)+" \xB7 "+new Date(d.at).toLocaleDateString())}x.archives?.length&&p(s,"p","es-small","Archived addresses \xB7 "+x.archives.map(d=>d.id).join(", "))}function z(s,x){c(()=>s?a.refresh("/vote",{id:s,choice:x}):a.refresh("/ballots"),f=>{if(!f?.voting)return A();let d=t("Critical State \xB7 Property votes");if(!d)return;let{since:b,now:o,ballots:m}=f.voting,M=30*864e5,e=l=>new Date(l).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}),i=ne(d);P(i,"My account",A),P(i,"Refresh votes",()=>z()),p(d,"p","","Any property holder can vote. Each resident gets one vote per question, even with several properties. You can change your vote until closing."),p(d,"p","es-small","The deciding tally includes only residents with more than 30 days of continuous ownership at closing. The community tally includes every vote. A tie leaves the proposal undecided.");let n=p(d,"section","es-surface");p(n,"h2","",b==null?"No active property":o-b>M?"Your vote counts toward the decision":"You can vote now"),p(n,"p","es-small",b==null?"Claim a home, maker space or business, or purchase a condo. The starter apartment does not qualify.":"Continuous ownership since "+e(b)+". "+(o-b<=M?"Your vote can decide questions closing after "+e(b+M)+". ":"")+"Keep at least one property active through the deadline."),m.length||p(d,"p","","No questions have been posted yet.");for(let l of m){let v=p(d,"section","es-surface");if(v.style.cssText="margin-top:16px;border-top:1px solid #8b999755;padding-top:16px;overflow-wrap:anywhere",p(v,"small","es-small",(l.closed?"Closed ":"Closes ")+e(l.closes)),p(v,"h2","",l.question),!l.closed&&b!=null){let O=ne(v);for(let J of l.choices){let T=l.mine===J,U=P(O,"Vote "+J,()=>z(l.id,J),T?"primary":"");U.setAttribute("aria-pressed",String(T)),U.disabled=T}}l.mine&&p(v,"p","es-small","Your vote \xB7 "+(l.mine==="yes"?"Yes":l.mine==="no"?"No":l.mine)).setAttribute("role","status");let y=l.tally;if(!l.closed)b==null&&p(v,"p","",l.choices.join(" \xB7 ")),p(v,"p","es-small","Totals appear after voting closes.");else if(y.options){p(v,"h3","",y.result);for(let O of y.options)p(v,"p","",O.label+" \xB7 "+O.deciding+" deciding / "+O.community+" total")}else p(v,"p","",y.result+" \xB7 Final deciding tally \xB7 "+y.yes+" yes / "+y.no+" no"),p(v,"p","es-small","All property holders \xB7 "+y.communityYes+" yes / "+y.communityNo+" no")}})}function K(s){let x=S();if(!(a.local||x?.jobPaidAt)||!x?.vehicles.includes(s.id)||ke(x,s.id)||x.balance<ae)return B(s.id);let f=t("Flight conversion");if(!f)return;p(f,"h2","",s.name),p(f,"p","","Install permanent flight on this car for "+_(ae)+"? Your other cars stay unchanged.");let d=p(f,"div","es-surface");p(d,"small","es-small",(a.local?"Device balance \xB7 ":"Balance \xB7 ")+_(x.balance)),p(d,"h2","",_(x.balance-ae)+" remaining"),p(f,"p","es-small",a.local?"Saved in this browser. Device upgrades stay separate from your account.":"Your upgrade follows this car across devices.");let b=ne(f),o={id:s.id,price:ae,confirm:!0,revision:x.revision};P(b,"Confirm "+_(ae),()=>c(()=>a.refresh("/flight",o),()=>B(s.id)),"primary"),P(b,"Cancel",()=>B(s.id))}function B(s,x=!1){let f=t("Car showroom");if(!f)return;let d=S();if(!d){P(f,"Reconnect",()=>c(()=>a.refresh(),B));return}let b=Math.max(0,be[0].price-d.balance);p(f,"h2","",_(d.balance)+" available"),p(f,"p","",d.vehicles.length?"Select an owned model to drive.":"Your first car starts at "+_(be[0].price)+". "+(b?"Earn "+_(b)+" more. ":"")+"Walk, ride Space Lev or take a shift at the desk."),p(f,"p","es-small",a.local||d.jobPaidAt?"Fly package \xB7 "+_(ae)+" per car. Buy it here or in the garage. Press V to fly or land.":"Flight conversions are exclusive to device careers. Resident credits and cars stay on your account.");let o=ne(f);C&&P(o,d.shift?"Continue shift":"Find work",C,"primary"),D.driving&&p(f,"p","es-small","Park and step out to switch cars.");let m=p(o,"a","es-link","Garage & fly package \u2197");m.href="/astroverse/estates/?page=garage",m.target="_blank",m.rel="noopener";let M=p(f,"div","fm-cars");for(let e of be){let i=p(M,"section","fm-car");i.dataset.model=e.id,s===e.id&&requestAnimationFrame(()=>{i.isConnected&&(i.tabIndex=-1,i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest"}))});let n=d.vehicles.includes(e.id),l=p(i,"div");p(l,"strong","",e.name),p(l,"small","",e.tier+" \xB7 "+_(e.price));let v=()=>{D.selectOwned?.(e.id),u.close()};if(n)D.selectOwned&&!D.driving?P(i,"Select car",v,"primary"):p(i,"b","","Owned"),(a.local||d.jobPaidAt)&&(ke(d,e.id)?p(l,"small","","Flight conversion installed"):d.balance<ae?p(l,"small","","Flight conversion \xB7 Need "+_(ae-d.balance)+" more"):P(i,"Flight conversion \xB7 "+_(ae),()=>K(e)));else if(d.balance<e.price)p(i,"span","","Need "+_(e.price-d.balance));else if(s===e.id&&x){let y=ne(i);P(y,"Confirm "+_(e.price),()=>c(()=>a.refresh("/vehicle",{id:e.id,price:e.price,confirm:!0}),()=>{D.selectOwned?.(e.id),B()}),"primary"),P(y,"Cancel",()=>B())}else P(i,"Buy "+_(e.price),()=>B(e.id,!0))}}function w(s){if(a.local)return E(s);let x=t((s.price?"Buy ":"Claim ")+s.id);if(!x)return;let f=s.price||0,d=crypto.randomUUID();p(x,"h2","",s.title),p(x,"p","",s.price?"Refundable deposit \xB7 "+_(f)+" from your "+_(S().balance)+" wallet.":"One free space of this type per account."),p(x,"p","","Check in at least once every 30 days. Inactive spaces reopen, the claim is archived and any business deposit is returned.");let b=ne(x);f>S().balance?P(b,"Find work",C,"primary"):P(b,f?"Confirm "+_(f):"Confirm free claim",()=>c(()=>a.refresh(s.price?"/purchase":"/claim",{id:s.id,requestId:d,...s.price?{price:s.price,confirm:!0}:{}}),()=>Y(s)),"primary"),P(b,"Cancel",()=>h(s))}function Y(s,x=!1){let f=a.own(s.id);if(!f)return h(s);let d=t(s.id+" \xB7 "+s.title);if(!d)return;let b=m=>a.refresh("/"+m,{id:f.id,claimId:f.claimId,revision:f.revision,confirm:!0});p(d,"p","","Check in by "+new Date(f.expiresAt).toLocaleString()+" to renew for 30 days.");let o=ne(d);x===!0?(p(d,"p","",f.deposit?"Release for a refund of "+_(f.deposit)+"?":"Release this address? It will reopen to other residents."),P(o,"Confirm release",()=>c(()=>b("release"),()=>h(s))),P(o,"Keep space",()=>Y(s))):(P(o,"Check in",()=>c(()=>b("activity"),()=>Y(s)),"primary"),P(o,"Visit",()=>j(s,!0)),P(o,"Release space",()=>Y(s,!0)))}return{auth:E,account:A,claim:w,manage:Y,dealer:B,view:h}}var Ke=[["Creative","Design & making"],["SaaS","Software studios"],["Art","Illustration & installations"],["Games","Playable worlds"],["Open Source","Code & collaboration"],["Photography","Photo & film"],["Music","Sound & audio"],["Education","Learning projects"],["Productivity","Everyday tools"],["Experiments","Unusual ideas"]],Fe=Ke.map(a=>a[0]),Ne={"Arcade Row":[3,9,6],"Workshop Quarter":[4,7,1],"Gallery Walk":[2,5,6],"Studio Lane":[0,1,8,9]},Ye={Relaxing:[5,6,2],Collecting:[2,3,7],Creating:[0,3,4,9],Decorating:[0,2,5]},Je=[[1,8,4],[5,2,7],[3,6,9],[0,8,7]];function Oe(a){let c=Ne[a.type]||Ne[a.district];if(c)return c.map(h=>Fe[h]);let g=Ye[a.purpose]||Ye.Creating;return[...new Set([g[a.seed%g.length],...(Je[a.region]||[]).slice(0,2)])].map(h=>Fe[h])}var ct=(a,c,g)=>!g||(c?.projectCategory?c.projectCategory===g:Oe(a).includes(g));function Ce(a){return String(a||"").toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim()}function Qe(a,c){return Ce([a.id,a.title,a.type,a.category,a.district,a.street,a.world,a.architecture,a.size,a.mood,a.purpose,a.kind,a.design?.centerpiece,a.design?.features?.join(" "),c?.projectCategory||Oe(a).join(" "),c?.projectTitle,c?.projectTags?.join(" "),c?.owner].filter(Boolean).join(" "))}var ft=(a,c,g)=>{let h=Ce(g);if(!h)return!0;let j=h.match(/^(ar|gw|sl|wq|od|sc|mr|fs|b) ?(\d{2})$/);if(j)return a.id===j[1].toUpperCase()+"-"+j[2];let u=Qe(a,c);return Ce(a.id).replaceAll(" ","").startsWith(h.replaceAll(" ",""))||h.split(" ").every(D=>u.includes(D))};function xt(a,{job:c,shift:g,now:h,send:j}){let u=[],D=g.board,[F,V,R]={"mail-sort":["Letter","Stamp the envelopes from 1 to 9 for the morning post.","Dispatch mail"],"signal-board":["Signal","Clear the signals in ascending order, starting with 1.","Clear line"],"runway-control":["Flight","Line up flights 1 through 9 in departure order.","Clear for takeoff"]}[c.id],C=p(a,"div","desk-board "+c.id);p(C,"p","",V);let N=p(C,"div","desk-meter"),t=p(C,"span","desk-tip");t.setAttribute("role","status");let S=p(C,"div","desk-tiles"),H=p(C,"div","desk-actions"),E=P(H,"Undo",()=>{u.length&&u.pop(),B()}),A=P(H,R,()=>{u.length===9&&j({token:g.token,index:g.index,kind:"desk",answer:[...u]})},"primary solid"),z=performance.now()+Math.max(0,c.steps[g.index].minMs-(h-g.stepAt)),K=D.map((w,Y)=>{let s=P(S,"",()=>{if(!u.includes(Y)){if(w!==u.length){t.textContent="Next up is "+(u.length+1)+".",s.classList.add("miss"),setTimeout(()=>s.classList.remove("miss"),400);return}u.push(Y),B()}});return s.setAttribute("aria-label",F+" "+(w+1)),s.dataset.tile=String(w+1),p(s,"small","",F),p(s,"b","",String(w+1).padStart(2,"0")),s});function B(){let w=performance.now()<z;t.textContent=u.length===9?w?"Verifying route\u2026":"All nine in order. Ready to send.":"Next up is "+(u.length+1)+" of 9.";for(let[Y,s]of K.entries())s.setAttribute("aria-pressed",String(u.includes(Y)));N.style.setProperty("--complete",100*u.length/9+"%"),A.disabled=u.length!==9||w,E.disabled=!u.length,w&&u.length===9&&setTimeout(()=>C.isConnected&&B(),Math.ceil(z-performance.now()+20))}B()}export{p as a,P as b,Se as c,$e as d,Fe as e,Oe as f,ct as g,Ce as h,ft as i,xt as j,st as k,dt as l};
