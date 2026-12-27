import{e as me,f as je,g as te,h as ke,i as V}from"./SB2XDYBC.js";var Me=`.es-dialog {--es-ink:#f8f5e9;--es-gold:#ffca89;--es-teal:#94f2d2;--es-mid:#a9bcc2;--es-edge:#c8ecff26;--es-bg:#10202a;--es-veil:#d6edff09; color:var(--es-ink);width:min(1120px,96vw);max-width:96vw;max-height:94dvh;border:1px solid #a3c4cf55;background:var(--es-bg);padding:0;box-shadow:0 20px 90px #010711b8;border-radius:22px;overflow:hidden;letter-spacing:0;line-height:1.45;font:500 15px/1.46 Space,'Segoe UI',sans-serif;text-align:left;overscroll-behavior:contain;color-scheme:dark;user-select:text;touch-action:pan-y pinch-zoom}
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
`;var He=a=>document.getElementById(a);function g(a,p,h,f){let C=document.createElement(p);return h&&(C.className=h),f!=null&&(C.textContent=f),a?.append(C),C}function D(a,p,h,f=""){let C=g(a,"button",f,p);return C.type="button",C.onclick=h,C}function ze(a,p,h="input",f="text",C=""){let u=g(a,"label","es-field");g(u,"span","",p);let j=g(u,h);return h==="input"&&(j.type=f),f!=="file"&&(j.value=C),j}function Ke({state:a,app:p,resume:h}){g(document.head,"style","",Me);let f=g(document.body,"dialog","es-dialog");f.id="estatePanel";let C=g(f,"div","es-frame"),u,j=0;function O(){f.open&&(j++,u?.(),u=null,f.close(),C.replaceChildren(),a.menu="",p.clear(),He("view").focus({preventScroll:!0}),h())}f.addEventListener("cancel",L=>{L.preventDefault(),O()}),window.addEventListener("keydown",L=>{if(f.open){if(L.code==="Escape")L.preventDefault(),O();else if(L.target?.classList?.contains("av-chart"))return;L.stopImmediatePropagation()}},!0),f.addEventListener("click",L=>{L.target===f&&O()});function B(L,S=""){if(a.playing||a.arriving||a.menu&&a.menu!=="estate")return null;p.clear(),document.exitPointerLock?.(),j++,u?.(),u=null,C.replaceChildren(),f.className="es-dialog "+S,f.setAttribute("aria-label",L),a.menu="estate",f.open||f.showModal();let U=D(C,"\xD7",O,"es-close");U.title="Close (Esc)",U.setAttribute("aria-label","Close");let e=g(C,"section","es-body");return e.dataset.epoch=j,e}return{el:f,open:B,close:O,alive:L=>+L?.dataset?.epoch===j&&f.open,onHide:L=>{u=L},get active(){return f.open}}}var{min:ie,max:K,PI:Le,abs:De,sin:ve,cos:Re}=Math,Se=Le*2;function oe(a){let p=new Path2D;p.moveTo(...a[0]);for(let h=1;h<a.length;h++)p.lineTo(...a[h]);return p}function he(a){let p=new Path2D;for(let h of a)if(h.length){p.moveTo(...h[0]);for(let f=1;f<h.length;f++)p.lineTo(...h[f]);p.closePath()}return p}function xe(a){let p=a.map(f=>f[0]),h=a.map(f=>f[1]);return[ie(...p),ie(...h),K(...p)-ie(...p),K(...h)-ie(...h)]}var Ve=[["#d6ccad","#b99d83","#d9d6bf","#a1adb0","#a87b69","#899496"],["#8b9ea6","#b59975","#bfcacb","#abb6ba","#d8d7c4","#a67052"],["#637c83","#c3cebf","#7a9ba4","#b1c4c1","#577782","#9eafaa"],["#905b48","#b88155","#b59076","#5f5b5c","#c78665","#9e826d"],["#b2c8d2","#d4e3e2","#e6e8de","#92adbd","#a5adb0","#c6ced2"],["#eddbb7","#bbb4a4","#d2b395","#c6d2cc","#ccc6b0","#bf8769"]];function Ee(a,p){let h=oe(p.circuit),f=p.ramps.map(oe),C=p.rail.map(oe),u=a.at(-1),j=oe(u.walk);for(let e of a)e.roofs=e.lots.map((y,Y)=>[...xe(y),e.heights[Y]||9,Y]),e.wards=e.blocks.map(xe),e.terracePads=(e.terraces||[]).map(he),e.plots=(e.yards||[]).map(he),e.paving=(e.sidewalks||[]).map(he),e.entries=(e.corners||[]).map((y,Y)=>{let[F,I]=y[3],z=e.walk.reduce((Q,b)=>De(b[0]-F)<De(Q[0]-F)?b:Q),N=ve(Y*28)*9;return oe([[F,I],[F+2,I+8],[F+3+N*.6,I+18],z,[z[0]+N,z[1]+16],[z[0]+N*1.6,z[1]+46],[z[0]+N,z[1]+68],[z[0]-N*.4,z[1]+86]])}),e.gardens=e.parks.map(xe),e.curves=e.roads.map(y=>({...y,path:oe(y.p)})),e.paths=e.walks.map(oe),e.area=xe([...e.blocks.flat(),...e.lots.flat(),...e.shore||[]]),e.glass=e.domes.map(y=>({outline:oe(y),rect:xe(y)}));let O=document.createElement("canvas");O.width=O.height=192;let B=O.getContext("2d"),L=B.createImageData(192,192),S=431;for(let e=0;e<L.data.length;e+=4)S=Math.imul(S,1664525)+1013904223|0,L.data[e]=L.data[e+1]=L.data[e+2]=S<0?255:0,L.data[e+3]=S>>>16&31;B.putImageData(L,0,0);let U=B.createPattern(O,"repeat");return(e,y,Y,F,I,z,N)=>{let Q=([o,k,v,t],s=26)=>o+v+s>Y&&k+t+s>F&&o-s<I&&k-s<z,b=(o,k,v,t,s)=>{e.fillStyle=s,e.fillRect(o,k,v,t)},c=(o,k,v,t)=>{e.beginPath(),e.arc(o,k,v,0,Se),e.fillStyle=t,e.fill()},n=(o,k,v,t=[])=>{e.lineWidth=v,e.strokeStyle=k,e.setLineDash(t),e.stroke(o)},m=([o,k,v,t],s,r)=>{e.fillStyle=r,e.beginPath(),e.roundRect(o,k,v,t,s),e.fill()},l=a.filter(o=>Q(o.area,58));e.lineCap="round",e.lineJoin="round";let x=y>.68,M=y>1.7;for(let o of l){if(o.id!==4)for(let t of o.wards){let[s,r,d,A]=t;m([s+5,r+6,d,A],15,"#0a162b62"),m([s-2,r-2,d+4,A+4],14,"#3b5256"),m(t,13,["#9d9586","#8b8f85","#567a7b","#77655b","#b6c1c1"][o.id+1]),m(t,13,U)}let k=(t,s)=>{e.fillStyle=s,e.fill(t,"evenodd")};for(let t of o.terracePads)e.save(),e.translate(3,4),k(t,"#0d16247e"),e.restore(),n(t,"#a99d8a",2.5),k(t,"#878675"),k(t,U);for(let[t,s]of o.plots.entries())k(s,["#848765","#939066","#737d56","#878658"][t%4]),x&&k(s,U);for(let t of o.paving)k(t,"#b3aa96"),x&&k(t,U);for(let t of o.gardens){m(t,3,o.id===3?"#7e9389":"#49673d");let[s,r,d,A]=t;b(s+d*.46,r,d*.08,A,"#bbac8a"),b(s,r+A*.46,d,A*.08,"#bbac8a")}if(o.id===4){for(let t of o.entries)n(t,"#82654447",5.4),n(t,"#dbc598bc",2.45);n(j,"#5f532c9c",5),n(j,"#d4b385",3.7),x&&n(j,"#92785f",3.7,[.12,1.4])}if(x)for(let t of o.paths)n(t,"#c2c0af",1.5);for(let t of o.curves){let{path:s,r,bridge:d}=t;d&&(e.save(),e.translate(4,5),n(s,"#07152796",2*r+3),e.restore()),n(s,d?"#c1c0b3":"#bbb8a9",2*r+(d?2.2:5))}for(let{path:t,r:s}of o.curves)n(t,"#454c4e",2*s);for(let{path:t,r:s,p:r,bridge:d}of o.curves)if(n(t,d?"#f4ce70":"#eedbb1ae",x?.29:.56,[3.6,3.4]),x)for(let A=1;A<r.length;A++){let[R,G]=r[A-1],$=r[A][0]-R,E=r[A][1]-G,H=Math.hypot($,E);if(!(H<25)){e.save(),e.translate(R,G),e.rotate(Math.atan2(E,$));for(let X of[-1,1])if(b(7,X*(s-.45),H-14,.17,"#eee9da"),M)for(let ae=0;ae<5;ae++)b(6+ae*.58,X*.3,.27,X*(s-.8),"#dedbc9");e.restore()}}let v=o.roofs.filter(t=>Q(t,42));for(let[t,s,r,d,A]of v){let R=ie(36,A*.56);e.beginPath(),e.moveTo(t,s+d),e.lineTo(t+r,s),e.lineTo(t+r+R,s+R),e.lineTo(t+r+R,s+d+R),e.lineTo(t+R,s+d+R),e.closePath(),e.fillStyle="#0815258c",e.fill(),b(t-.8,s-.8,r+2,d+2,"#14262c77")}for(let[t,s,r,d,A,R]of v){let G=Math.imul(R+991,1540483477)>>>27,$=Ve[o.id+1][(G+Math.floor(A))%6],E=ie(.86,r*.08,d*.08);if(b(t,s,r,d,$),b(t,s,r,E,"#fff2d48a"),b(t,s,E,d,"#fff9e782"),b(t+r-E,s,E,d,"#27333d9c"),b(t,s+d-E,r,E,"#14233999"),G%5===0&&r>7&&d>9){let H=ie(r,d)*.26,X=he([[[t+E,s+E],[t+r/2,s+H],[t+r/2,s+d-H],[t+E,s+d-E]]]);k(X,"#ffedce4b"),e.save(),e.translate(2*t+r,0),e.scale(-1,1),k(X,"#231c2345"),e.restore();let ae=he([[[t+E,s+d-E],[t+r/2,s+d-H],[t+r-E,s+d-E]]]);k(ae,"#2c1b2364"),x&&n(oe([[t+r/2,s+H],[t+r/2,s+d-H]]),"#f8e6cd90",.38);continue}if(x&&(b(t,s,r,d,U),b(t+E,s+E,r-2*E,E,"#2d363556"),b(t+E,s+E,E,d-2*E,"#2d363556"),r>5&&d>6)){let H=t+1+r*(G*37%5)*.105,X=s+d*(.1+.06*(G%4));b(H+.91,X+1.03,r*.27,d*.24,"#15252e8c"),b(H,X,r*.27,d*.24,"#d6d6ca"),b(H,X,r*.27,.23,"#fff8ed");let ae=ie(r,d)*.054;if(c(H+r*.09,X+d*.117,ae,"#575d5a"),c(H+r*.09-.1,X+d*.117-.1,ae*.5,"#aeb8ae"),G%4===2||o.id===0)for(let ee=0;ee<4;ee++)b(t+r*.23+ee*r*.14,s+d*.61,r*.118,d*.204,ee%2?"#34556a":"#2d4559");else r>11&&R%3&&(b(t+r*.53,s+d*.57,r*.29,d*.32,"#26313166"),b(t+r*.5,s+d*.53,r*.29,d*.32,"#c2b7a3"),b(t+r*.5,s+d*.53,r*.29,.26,"#f2eee1"));M&&d>10&&(b(t+r*.8,s+1.6,.24,d*.68,"#756456"),b(t+r*.8+.12,s+1.6,.13,d*.68,"#fff9de"),c(t+r*.78,s+2,1,"#39484899"),c(t+r*.76-.2,s+1.7,.72,"#d8d8ca"))}}for(let[t,[s,r]]of o.trees.entries()){if(s<Y-10||s>I+10||r<F-10||r>z+10)continue;let d=1.86+.6*ve(t*19);if(c(s+3,r+3,d*1.18,"#17202677"),M&&o.id===4)for(let A=0;A<8;A++){let R=Se*A/8+.9*t;e.beginPath(),e.ellipse(s+.59*d*Re(R),r+.59*d*ve(R),d*.83,d*.235,R,0,Se),e.fillStyle=["#345332","#45652c","#577735","#789346"][A%4],e.fill()}else c(s,r,d,"#345430");c(s-.34,r-.38,d*.59,"#738d42")}if(o.id===4&&y>.37){for(let[t,s]of o.stands)b(t+2,s+2,6,5,"#71542d77"),b(t-2,s-2,5,5,"#e8d3ac"),b(t-2,s-2,5,3,"#4aa5a3");for(let[t,[s,r]]of o.parasols.entries())b(s-1.4,r+1.5,1,2.1,"#fffae3"),b(s+.25,r+1.5,1,2.1,"#fff9e9"),c(s+1.5,r+1.5,1.72,"#663f2e7d"),c(s,r,1.79,["#dc6a38","#3c8d8a","#faf3de","#eab047"][t%4]),c(s-.4,r-.43,.74,"#ffffff69")}for(let{outline:t,rect:[s,r,d,A]}of o.glass){e.save();let R=e.createRadialGradient(s+d*.33,r+A*.26,0,s+d*.48,r+A*.5,d*.6);R.addColorStop(0,"#e4ffff99"),R.addColorStop(.29,"#9eeeff20"),R.addColorStop(.77,"#08739249"),R.addColorStop(1,"#052d41a3"),e.fillStyle=R,e.fill(t),e.clip(t);for(let G=0;G<12;G++){let $=G*Le/6;n(oe([[s+d*.5,r+A*.5],[s+d*(.5+Re($)),r+A*(.5+ve($))]]),"#c8ffff7a",.55)}for(let G of[.29,.48,.68,.87])e.save(),e.translate(s+d*.5,r+A*.5),e.scale(G,G),e.translate(-s-d*.5,-r-A*.5),n(t,"#cffaff73",1.15),e.restore();e.restore(),n(t,"#bededf",1.95)}}for(let o of C)n(o,"#112630ba",K(7,2.9/y)),n(o,"#aec3c3",K(4.4,1.5/y)),n(o,"#475f64",2.16,[.7,1.4]);e.save(),e.translate(6.8,8.7);for(let o of f)n(o,"#04142564",8);n(h,"#07142194",24),e.restore();for(let o of f)n(o,"#bec1b6",K(6.3,1.6/y));for(let o of f)n(o,"#4f5555",K(4.9,.88/y));if(n(h,"#d4d1bc",K(21.2,4.1/y)),n(h,"#474e51",K(18.6,3/y)),n(h,"#dfded4",10.2,[3,5]),n(h,"#484e50",9.4),n(h,"#a29e8c",1.54),n(h,"#ede0b7",.57),N){let o=K(.4,ie(1,1.5-y*.94));e.globalAlpha=o,n(h,"#f8b34c",K(1.22,2.1/y));for(let k of C)n(k,"#84e4fc",K(1.28,1.85/y),[K(4,4.8/y),K(3,3/y)]);e.globalAlpha=1}e.setLineDash([]),y>1.3&&(e.save(),e.globalAlpha=ie(.89,(y-1.3)*.29),e.scale(.22,.22),b(Y/.22,F/.22,(I-Y)/.22,(z-F)/.22,U),e.restore())}}var Te=`#sheet.av-sheet,dialog.es-dialog.av-sheet{width:min(1550px,96vw);max-width:96vw;max-height:95dvh;background:#fafcf9;color:#143b38;border:0;padding:0}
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
@media(max-height:490px){.av-sheet .av-atlas .av-label{min-height:22px;padding:5px 7px;font-size:11px}.av-sheet .av-label:after{display:none}}`;var Fe=["#076650","#4566af","#00808d","#b74b30","#7654ad","#bb6826"],le=(a,p,h)=>Math.max(p,Math.min(h,a)),ue=({x:a,z:p})=>[a,p],de=(a,p)=>Math.hypot(a[0]-p[0],a[1]-p[1]);function Ge(a,p){let h=p.basis[a.id],f=([u,j])=>{if(!h)return[u,j];let[O,B,L]=h;return O.map((S,U)=>S+(B[U]-S)*u+(L[U]-S)*j)},C=([u,j,O,B])=>[[u-O,j-B],[u+O,j-B],[u+O,j+B],[u-O,j+B]].map(f);return{...a,center:f(a.center),color:Fe[a.id+1],roads:a.roads.map(u=>({...u,p:u.p.map(f)})),parks:a.parks?.map(C)||[],lots:a.lots.map(C),heights:a.lots.map(u=>u[4]),trees:a.trees.map(f),walks:a.walks?.map(u=>u.map(f))||[],domes:a.domes?.map(u=>u.p.map(f))||[],labels:a.labels.map(u=>({...u,q:f(ue(u))})),blocks:h?[C([-108,-80,88,76]),C([108,-80,88,76]),C([0,-26,34,30])]:a.id===4?[C([824,250,508,140])]:[C([0,0,116,116])]}}function sa(a,{atlas:p,worlds:h,sites:f},{openCity:C,openSite:u,position:j,routeToStop:O}){if(!document.getElementById("av-cartography")){let i=document.createElement("style");i.id="av-cartography",i.textContent=Te,document.head.append(i)}let B=h.map(i=>Ge(i,p)),L=Ee(B,p),S=(i,w,q,W="")=>{let J=document.createElement(w);return J.className=q,J.textContent=W,i.append(J),J},U=(i,w,q,W,J)=>{let se=S(i,"button",w,q);return se.type="button",se.onclick=W,J&&(se.title=J,se.setAttribute("aria-label",J)),se},e=S(a,"div","av-atlas"),y=S(e,"div","av-bar"),Y=S(y,"select","av-place");Y.setAttribute("aria-label","Focus on a city"),Y.add(new Option("All cities",""));let F=S(e,"div","av-field"),I=S(F,"canvas","av-chart");I.tabIndex=0,I.setAttribute("aria-label","World map. Drag to pan, use the wheel or pinch to zoom. Choose a city for its street map.");let z=I.getContext("2d",{alpha:!1}),N=new Image,Q=S(F,"div","av-scale");S(F,"div","av-north","N");let b=S(F,"div","av-controls"),c=S(e,"div","av-key"),n=["#eaa63c","#3fa6c6","#576c72"];for(let[i,w]of["Meridian Circuit \xB7 "+(p.length/1e3).toFixed(1)+" km","Space Lev","Streets"].entries())S(c,"span","av-line",w).style.setProperty("--line",n[i]);let m=S(c,"a","","\xA9 OpenStreetMap contributors");m.href="https://www.openstreetmap.org/copyright",m.target="_blank",m.rel="noopener noreferrer";let l=0,x=0,M=1,o=1,k=0,v=0,t=1,s=0,r,d=[],A=!1,R=([i,w])=>[l/2+(i-k)*o,x/2+(w-v)*o],G=([i,w])=>[k+(i-l/2)/o,v+(w-x/2)/o];function $(){s||(s=requestAnimationFrame(Be))}function E(){k=le(k,-1648,1648),v=le(v,-1648,1648),$()}function H(i,w){let[q,W]=G(i);if(o=le(o*w,t,12),k=q-(i[0]-l/2)/o,v=W-(i[1]-x/2)/o,o===t)return ee();E()}let X=U(y,"av-open","",()=>C(r.id)),ae=S(y,"span","av-tip","Select a city to see its streets and properties");function ee(i){if(r=i,Y.value=i?String(i.id):"",X.hidden=!i,ae.hidden=!!i,i){let w=f.filter(J=>J.zone===i.id).length;X.textContent="Browse "+w+" spaces \u2192",[k,v]=i.center;let[q,W]=i.id===4?[1120,590]:i.id<0?[278,278]:i.id%2?[442,262]:[262,442];o=Math.max(t,Math.min((l-30)/q,(x-44)/W))}else k=50,v=-10,o=t;$()}Y.onchange=()=>ee(B.find(i=>String(i.id)===Y.value));for(let i of B)Y.add(new Option(i.name,i.id)),(i.btn=U(F,"av-label",i.name,()=>ee(i))).style.setProperty("--dot",i.color);let We=(p.subwayStops||[]).map(i=>{let w=U(F,"av-terminal","T",()=>{O?O(i.id):window.open("/astroverse/play/?subway="+(i.id?"marisol":"junction")+"&mode=route","_blank","noopener")},"Walking route to Tideway \xB7 "+(i.id?"El Alba Club":"Mira Bay"));return w.hidden=!0,{marker:w,stop:i}}),ce=!0,Ae=U(y,"av-routes","Routes",()=>{ce=!ce,Ae.setAttribute("aria-pressed",String(ce)),$()},"Highlight routes");Ae.setAttribute("aria-pressed","true"),U(y,"av-fit","Fit world",()=>ee()),U(b,"","+",()=>H([l/2,x/2],1.6),"Zoom in"),U(b,"","\u2212",()=>H([l/2,x/2],1/1.6),"Zoom out");let Pe=new ResizeObserver(()=>{let i=F.clientWidth,w=F.clientHeight;if(!i||!w)return;let q=!l||o===t;l=i,x=w,M=Math.min(devicePixelRatio||1,2),I.width=l*M,I.height=x*M,t=Math.max(.01,Math.min((l-68)/2830,(x-55)/2790)),q?ee(r):(o=Math.max(o,t),$())});Pe.observe(F),N.onload=$,N.src="/astroverse/estates/data/relief.webp";function re([i,w],q,W){z.beginPath(),z.arc(i,w,q,0,Math.PI*2),z.fillStyle=W,z.fill()}function fe(i,w,q,W,J){z.font="bold "+W+"px Inter,Segoe UI,sans-serif",z.textAlign="center",z.lineWidth=3.3,z.strokeStyle="#061926df",z.strokeText(i,w,q),z.fillStyle=J,z.fillText(i,w,q)}function Be(){if(s=0,!l)return;let{radius:i}=p;z.setTransform(o*M,0,0,o*M,(l/2-o*k)*M,(x/2-o*v)*M),z.fillStyle="#062036",z.fillRect(k-l/o,v-x/o,2*l/o,2*x/o),N.naturalWidth&&(z.imageSmoothingQuality=o<.6?"medium":"low",z.drawImage(N,-i,-i,2*i,2*i));let[w,q]=G([0,0]),[W,J]=G([l,x]);if(L(z,o,w,q,W,J,ce),z.setTransform(M,0,0,M,0,0),z.setLineDash([]),o>.39&&o<2.4)for(let P of p.landmarks||[]){let[T,_]=R(ue(P));B.some(Z=>de(R(Z.center),[T,_])<128)||fe(P.title,T,_,10,"#ffeac9")}if(ce&&o>.58)for(let P of p.trailheads||[]){let[T,_]=R(ue(P));T<1||T>l||_<1||_>x||(re([T,_],5.5,"#062a28"),re([T,_],3.5,"#c2f6ad"),fe(P.name+" \xB7 Trail",T,_-11,11,"#dbffc3"))}for(let{stop:P,marker:T}of We){let[_,Z]=R(ue(P));T.hidden=o<.74||_<12||_>l-12||Z<12||Z>x-12,T.hidden||(T.style.left=_+"px",T.style.top=Z+"px")}for(let P of B){let[T,_]=R(P.center);if(P.btn.hidden=o>.53||!!r&&P===r,!P.btn.hidden){let Z=P.half||(P.half=P.btn.offsetWidth/2+4);P.btn.style.left=le(T,Z,l-Z)+"px";let be=P.id===0||P.id===1?-1:1,ye=Math.min(80,16+(P.id===4?179:155)*o);P.btn.style.top=le(_+be*ye,18,x-18)+"px",P.btn.classList.toggle("av-above",be<0),(T<0||T>l||_<0||_>x)&&(P.btn.hidden=!0)}if(o>.53)for(let Z of P.labels){if(Z.kind==="subway"||!["area","rail","transfer"].includes(Z.kind)&&o<2.3)continue;let[be,ye]=R(Z.q);fe(Z.label,be,ye,Z.kind==="area"?13:11,"#fffdf2")}}if(d=[],o>.5)for(let P of f){let T=R(ue(P.entry));if(T[0]<0||T[0]>l||T[1]<0||T[1]>x)continue;let _=le(o*3,3,6);re(T,_+2.65,"#081c2eab"),re(T,_+1.6,"white"),re(T,_,Fe[P.zone+1]),o>=3.8&&fe(P.id,T[0],T[1]-10,11,"#fffdeb"),d.push({q:T,s:P})}if(j){let P=R(j);re(P,11,"#125aff42"),re(P,7,"white"),re(P,5,"#1157e0"),fe("You",P[0],P[1]-12,12,"#ffffff")}let se=[1,2,5,10,20,25,50,100,200,250,500,1e3].filter(P=>P*o<Math.min(l*.25,105)).at(-1)||1;Q.style.width=se*o+"px",Q.textContent=se===1e3?"1 km":se+" m"}let ne=new Map,ge=i=>{let w=I.getBoundingClientRect();return[i.clientX-w.left,i.clientY-w.top]},Ie=i=>d.filter(w=>de(w.q,i)<12).sort((w,q)=>de(w.q,i)-de(q.q,i))[0];I.onwheel=i=>{i.preventDefault(),H(ge(i),Math.exp(-le(i.deltaY,-250,250)*.003))},I.ondblclick=i=>H(ge(i),1.8);let we;return I.onpointerdown=i=>{i.button===0&&(I.setPointerCapture(i.pointerId),we=ge(i),ne.set(i.pointerId,we),A=ne.size>1)},I.onpointermove=i=>{let w=ne.get(i.pointerId),q=ge(i);if(!w){let W=Ie(q);I.style.cursor=W?"pointer":"grab",I.title=W?W.s.id+" \xB7 "+W.s.title:"";return}if(!(!A&&de(q,we)<4))if(A=!0,ne.set(i.pointerId,q),ne.size===2){let W=[...ne.values()].find(J=>J!==q);H(W,de(q,W)/Math.max(1,de(w,W)))}else k+=(w[0]-q[0])/o,v+=(w[1]-q[1])/o,E()},I.onpointerup=i=>{if(!ne.delete(i.pointerId)||A)return;let w=Ie(ge(i));w&&u(w.s)},I.onlostpointercapture=I.onpointercancel=i=>ne.delete(i.pointerId),I.onkeydown=i=>{if(i.key==="Home")ee();else if(["+","=","-"].includes(i.key))H([l/2,x/2],i.key==="-"?.64:1.55);else if(i.key.startsWith("Arrow"))k+=({ArrowLeft:-60,ArrowRight:60}[i.key]||0)/o,v+=({ArrowUp:-60,ArrowDown:60}[i.key]||0)/o,E();else return;i.preventDefault(),i.stopPropagation()},()=>{Pe.disconnect(),cancelAnimationFrame(s),N.onload=null}}var pe=a=>g(a,"div","es-row");function da({client:a,run:p,screen:h,pick:f,go:C,dialog:u,state:j,addressIndex:O,home:B,onAccount:L,jobs:S,standalone:U}){function e(c){let n=h(c,"mine",!0);if(n)return g(n,"div","es-kicker",a.local?"DEVICE CAREER":"RESIDENT SERVICES"),g(n,"h1","",c),n}let y=()=>a.info?.economy,Y=()=>U?L():I();function F(c,n=!1){if(!a.connected)return I();let m=e(n?"Create an account":"Resident sign in");if(!m)return;g(m,"p","","Sign in on any device to use the same credits, cars, property and weekly jobs. Your guest save stays separate."),n&&g(m,"p","es-small","New accounts start with 1,800 credits and no car. Save your ID and password. There is no email recovery.");let l=g(m,"form","es-form"),x=ze(l,"Player ID","input","text"),M=ze(l,"Password \xB7 at least 12 characters","input","password");x.required=M.required=!0,x.autocomplete="username",M.minLength=12,M.maxLength=72,x.name="player",x.placeholder="e.g. sky_pilot",x.autocapitalize="none",x.spellcheck=!1,x.maxLength=24,M.name="password",n&&g(l,"small","es-small","Start with a letter. Use 4\u201324 letters, numbers or underscores."),M.autocomplete=n?"new-password":"current-password";let o=pe(l);D(o,n?"Create account":"Sign in",null,"primary").type="submit",D(o,n?"Already registered?":"Create account",()=>F(c,!n)),l.onsubmit=k=>{k.preventDefault();let v={player:x.value,password:M.value};M.value="",p(()=>a.refresh(n?"/register":"/login",v),()=>c?f(c):Y())}}function I(){let c=e(a.local?"My device career":"My account");if(!c)return;let n=a.info;if(!n){D(c,"Reconnect",()=>p(()=>a.refresh(),I));return}n.player&&g(c,"p","es-small","Signed in as "+n.player),g(c,"h2","",V(y().balance)),g(c,"p","",a.local?"Jobs, cars and home upgrades save in this browser. Shared listings are tour only.":n.me.alias+" \xB7 Fictional credits have no cash value.");let m=pe(c);S&&D(m,"Find work",S,"primary"),D(m,"Car showroom",()=>N()),a.local&&a.connected&&D(m,"Resident sign in",()=>F()),a.local||D(m,"Sign out",()=>p(()=>a.refresh("/logout"),I));for(let l of n.owned)D(c,"Manage "+l.id,()=>b(O.get(l.id)));if(n.userId){let l=g(c,"section","es-surface");g(l,"h2","","Council"),g(l,"p","es-small",{none:"Membership requires approval. The project owner will see your resident alias and request date.",pending:"Awaiting approval. You are not a council member yet.",approved:"Approved \xB7 Council member",declined:"Your request was declined.",revoked:"Council membership has been revoked."}[n.council]||"Membership status unavailable.").setAttribute("role","status"),n.council==="none"?D(l,"Request council approval",()=>p(()=>a.refresh("/council_apply",{confirm:!0}),I)):D(l,"Refresh council status",()=>p(()=>a.refresh(),I))}g(c,"h2","","Recent activity");for(let l of y().ledger.slice(0,15)){let x=l.kind==="firework"?"Firework \xB7 Marisol":l.kind==="flight"?"Flight conversion \xB7 "+(je(l.space)?.name||l.space):l.kind+" \xB7 "+(l.space??"");g(c,"p","es-small",x+"  "+(l.amount>0?"+":"")+V(l.amount)+" \xB7 "+new Date(l.at).toLocaleDateString())}n.archives?.length&&g(c,"p","es-small","Archived addresses \xB7 "+n.archives.map(l=>l.id).join(", "))}function z(c){let n=y();if(!(a.local||n?.jobPaidAt)||!n?.vehicles.includes(c.id)||ke(n,c.id)||n.balance<te)return N(c.id);let m=e("Flight conversion");if(!m)return;g(m,"h2","",c.name),g(m,"p","","Install permanent flight on this car for "+V(te)+"? Your other cars stay unchanged.");let l=g(m,"div","es-surface");g(l,"small","es-small",(a.local?"Device balance \xB7 ":"Balance \xB7 ")+V(n.balance)),g(l,"h2","",V(n.balance-te)+" remaining"),g(m,"p","es-small",a.local?"Saved in this browser. Device upgrades stay separate from your account.":"Your upgrade follows this car across devices.");let x=pe(m),M={id:c.id,price:te,confirm:!0,revision:n.revision};D(x,"Confirm "+V(te),()=>p(()=>a.refresh("/flight",M),()=>N(c.id)),"primary"),D(x,"Cancel",()=>N(c.id))}function N(c,n=!1){let m=e("Car showroom");if(!m)return;let l=y();if(!l){D(m,"Reconnect",()=>p(()=>a.refresh(),N));return}let x=Math.max(0,me[0].price-l.balance);g(m,"h2","",V(l.balance)+" available"),g(m,"p","",l.vehicles.length?"Select an owned model to drive.":"Your first car starts at "+V(me[0].price)+". "+(x?"Earn "+V(x)+" more. ":"")+"Walk, ride Space Lev or take a shift at the desk."),g(m,"p","es-small",a.local||l.jobPaidAt?"Fly package \xB7 "+V(te)+" per car. Buy it here or in the garage. Press V to fly or land.":"Flight conversions are exclusive to device careers. Resident credits and cars stay on your account.");let M=pe(m);S&&D(M,l.shift?"Continue shift":"Find work",S,"primary"),j.driving&&g(m,"p","es-small","Park and step out to switch cars.");let o=g(M,"a","es-link","Garage & fly package \u2197");o.href="/astroverse/estates/?page=garage",o.target="_blank",o.rel="noopener";let k=g(m,"div","fm-cars");for(let v of me){let t=g(k,"section","fm-car");t.dataset.model=v.id,c===v.id&&requestAnimationFrame(()=>{t.isConnected&&(t.tabIndex=-1,t.focus({preventScroll:!0}),t.scrollIntoView({block:"nearest"}))});let s=l.vehicles.includes(v.id),r=g(t,"div");g(r,"strong","",v.name),g(r,"small","",v.tier+" \xB7 "+V(v.price));let d=()=>{j.selectOwned?.(v.id),u.close()};if(s)j.selectOwned&&!j.driving?D(t,"Select car",d,"primary"):g(t,"b","","Owned"),(a.local||l.jobPaidAt)&&(ke(l,v.id)?g(r,"small","","Flight conversion installed"):l.balance<te?g(r,"small","","Flight conversion \xB7 Need "+V(te-l.balance)+" more"):D(t,"Flight conversion \xB7 "+V(te),()=>z(v)));else if(l.balance<v.price)g(t,"span","","Need "+V(v.price-l.balance));else if(c===v.id&&n){let A=pe(t);D(A,"Confirm "+V(v.price),()=>p(()=>a.refresh("/vehicle",{id:v.id,price:v.price,confirm:!0}),()=>{j.selectOwned?.(v.id),N()}),"primary"),D(A,"Cancel",()=>N())}else D(t,"Buy "+V(v.price),()=>N(v.id,!0))}}function Q(c){if(a.local)return F(c);let n=e((c.price?"Buy ":"Claim ")+c.id);if(!n)return;let m=c.price||0,l=crypto.randomUUID();g(n,"h2","",c.title),g(n,"p","",c.price?"Refundable deposit \xB7 "+V(m)+" from your "+V(y().balance)+" wallet.":"One free space of this type per account."),g(n,"p","","Check in at least once every 30 days. Inactive spaces reopen, the claim is archived and any business deposit is returned.");let x=pe(n);m>y().balance?D(x,"Find work",S,"primary"):D(x,m?"Confirm "+V(m):"Confirm free claim",()=>p(()=>a.refresh(c.price?"/purchase":"/claim",{id:c.id,requestId:l,...c.price?{price:c.price,confirm:!0}:{}}),()=>b(c)),"primary"),D(x,"Cancel",()=>f(c))}function b(c,n=!1){let m=a.own(c.id);if(!m)return f(c);let l=e(c.id+" \xB7 "+c.title);if(!l)return;let x=o=>a.refresh("/"+o,{id:m.id,claimId:m.claimId,revision:m.revision,confirm:!0});g(l,"p","","Check in by "+new Date(m.expiresAt).toLocaleString()+" to renew for 30 days.");let M=pe(l);n===!0?(g(l,"p","",m.deposit?"Release for a refund of "+V(m.deposit)+"?":"Release this address? It will reopen to other residents."),D(M,"Confirm release",()=>p(()=>x("release"),()=>f(c))),D(M,"Keep space",()=>b(c))):(D(M,"Check in",()=>p(()=>x("activity"),()=>b(c)),"primary"),D(M,"Visit",()=>C(c,!0)),D(M,"Release space",()=>b(c,!0)))}return{auth:F,account:I,claim:Q,manage:b,dealer:N,view:f}}var Je=[["Creative","Design & making"],["SaaS","Software studios"],["Art","Illustration & installations"],["Games","Playable worlds"],["Open Source","Code & collaboration"],["Photography","Photo & film"],["Music","Sound & audio"],["Education","Learning projects"],["Productivity","Everyday tools"],["Experiments","Unusual ideas"]],qe=Je.map(a=>a[0]),Oe={"Arcade Row":[3,9,6],"Workshop Quarter":[4,7,1],"Gallery Walk":[2,5,6],"Studio Lane":[0,1,8,9]},Ne={Relaxing:[5,6,2],Collecting:[2,3,7],Creating:[0,3,4,9],Decorating:[0,2,5]},Qe=[[1,8,4],[5,2,7],[3,6,9],[0,8,7]];function Ue(a){let p=Oe[a.type]||Oe[a.district];if(p)return p.map(f=>qe[f]);let h=Ne[a.purpose]||Ne.Creating;return[...new Set([h[a.seed%h.length],...(Qe[a.region]||[]).slice(0,2)])].map(f=>qe[f])}var ca=(a,p,h)=>!h||(p?.projectCategory?p.projectCategory===h:Ue(a).includes(h));function Ce(a){return String(a||"").toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim()}function Xe(a,p){return Ce([a.id,a.title,a.type,a.category,a.district,a.street,a.world,a.architecture,a.size,a.mood,a.purpose,a.kind,a.design?.centerpiece,a.design?.features?.join(" "),p?.projectCategory||Ue(a).join(" "),p?.projectTitle,p?.projectTags?.join(" "),p?.owner].filter(Boolean).join(" "))}var fa=(a,p,h)=>{let f=Ce(h);if(!f)return!0;let C=f.match(/^(ar|gw|sl|wq|od|sc|mr|fs|b) ?(\d{2})$/);if(C)return a.id===C[1].toUpperCase()+"-"+C[2];let u=Xe(a,p);return Ce(a.id).replaceAll(" ","").startsWith(f.replaceAll(" ",""))||f.split(" ").every(j=>u.includes(j))};function xa(a,{job:p,shift:h,now:f,send:C}){let u=[],j=h.board,[O,B,L]={"mail-sort":["Letter","Stamp the envelopes from 1 to 9 for the morning post.","Dispatch mail"],"signal-board":["Signal","Clear the signals in ascending order, starting with 1.","Clear line"],"runway-control":["Flight","Line up flights 1 through 9 in departure order.","Clear for takeoff"]}[p.id],S=g(a,"div","desk-board "+p.id);g(S,"p","",B);let U=g(S,"div","desk-meter"),e=g(S,"span","desk-tip");e.setAttribute("role","status");let y=g(S,"div","desk-tiles"),Y=g(S,"div","desk-actions"),F=D(Y,"Undo",()=>{u.length&&u.pop(),Q()}),I=D(Y,L,()=>{u.length===9&&C({token:h.token,index:h.index,kind:"desk",answer:[...u]})},"primary solid"),z=performance.now()+Math.max(0,p.steps[h.index].minMs-(f-h.stepAt)),N=j.map((b,c)=>{let n=D(y,"",()=>{if(!u.includes(c)){if(b!==u.length){e.textContent="Next up is "+(u.length+1)+".",n.classList.add("miss"),setTimeout(()=>n.classList.remove("miss"),400);return}u.push(c),Q()}});return n.setAttribute("aria-label",O+" "+(b+1)),n.dataset.tile=String(b+1),g(n,"small","",O),g(n,"b","",String(b+1).padStart(2,"0")),n});function Q(){let b=performance.now()<z;e.textContent=u.length===9?b?"Verifying route\u2026":"All nine in order. Ready to send.":"Next up is "+(u.length+1)+" of 9.";for(let[c,n]of N.entries())n.setAttribute("aria-pressed",String(u.includes(c)));U.style.setProperty("--complete",100*u.length/9+"%"),I.disabled=u.length!==9||b,F.disabled=!u.length,b&&u.length===9&&setTimeout(()=>S.isConnected&&Q(),Math.ceil(z-performance.now()+20))}Q()}export{g as a,D as b,ze as c,Ke as d,qe as e,Ue as f,ca as g,Ce as h,fa as i,xa as j,sa as k,da as l};
