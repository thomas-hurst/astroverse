import{e as ue,f as je,g as te,h as ke,i as Y}from"./3VZMU2SI.js";var Me=`.es-dialog {--es-ink:#f8f5e9;--es-gold:#ffca89;--es-teal:#94f2d2;--es-mid:#a9bcc2;--es-edge:#c8ecff26;--es-bg:#10202a;--es-veil:#d6edff09; color:var(--es-ink);width:min(1120px,96vw);max-width:96vw;max-height:94dvh;border:1px solid #a3c4cf55;background:var(--es-bg);padding:0;box-shadow:0 20px 90px #010711b8;border-radius:22px;overflow:hidden;letter-spacing:0;line-height:1.45;font:500 15px/1.46 Space,'Segoe UI',sans-serif;text-align:left;overscroll-behavior:contain;color-scheme:dark;user-select:text;touch-action:pan-y pinch-zoom}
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
`;var Ve=t=>document.getElementById(t);function h(t,l,g,f){let C=document.createElement(l);return g&&(C.className=g),f!=null&&(C.textContent=f),t?.append(C),C}function R(t,l,g,f=""){let C=h(t,"button",f,l);return C.type="button",C.onclick=g,C}function ze(t,l,g="input",f="text",C=""){let x=h(t,"label","es-field");h(x,"span","",l);let A=h(x,g);return g==="input"&&(A.type=f),f!=="file"&&(A.value=C),A}function Ke({state:t,app:l,resume:g}){h(document.head,"style","",Me);let f=h(document.body,"dialog","es-dialog");f.id="estatePanel";let C=h(f,"div","es-frame"),x,A=0;function q(){f.open&&(A++,x?.(),x=null,f.close(),C.replaceChildren(),t.menu="",l.clear(),Ve("view").focus({preventScroll:!0}),g())}f.addEventListener("cancel",E=>{E.preventDefault(),q()}),window.addEventListener("keydown",E=>{if(f.open){if(E.code==="Escape")E.preventDefault(),q();else if(E.target?.classList?.contains("av-chart"))return;E.stopImmediatePropagation()}},!0),f.addEventListener("click",E=>{E.target===f&&q()});function B(E,S=""){if(t.playing||t.arriving||t.menu&&t.menu!=="estate")return null;l.clear(),document.exitPointerLock?.(),A++,x?.(),x=null,C.replaceChildren(),f.className="es-dialog "+S,f.setAttribute("aria-label",E),t.menu="estate",f.open||f.showModal();let U=R(C,"\xD7",q,"es-close");U.title="Close (Esc)",U.setAttribute("aria-label","Close");let e=h(C,"section","es-body");return e.dataset.epoch=A,e}return{el:f,open:B,close:q,alive:E=>+E?.dataset?.epoch===A&&f.open,onHide:E=>{x=E},get active(){return f.open}}}var{min:ie,max:K,PI:Ee,abs:De,sin:ve,cos:Re}=Math,Se=Ee*2;function oe(t){let l=new Path2D;l.moveTo(...t[0]);for(let g=1;g<t.length;g++)l.lineTo(...t[g]);return l}function he(t){let l=new Path2D;for(let g of t)if(g.length){l.moveTo(...g[0]);for(let f=1;f<g.length;f++)l.lineTo(...g[f]);l.closePath()}return l}function xe(t){let l=t.map(f=>f[0]),g=t.map(f=>f[1]);return[ie(...l),ie(...g),K(...l)-ie(...l),K(...g)-ie(...g)]}var Ye=[["#d6ccad","#b99d83","#d9d6bf","#a1adb0","#a87b69","#899496"],["#8b9ea6","#b59975","#bfcacb","#abb6ba","#d8d7c4","#a67052"],["#637c83","#c3cebf","#7a9ba4","#b1c4c1","#577782","#9eafaa"],["#905b48","#b88155","#b59076","#5f5b5c","#c78665","#9e826d"],["#b2c8d2","#d4e3e2","#e6e8de","#92adbd","#a5adb0","#c6ced2"],["#eddbb7","#bbb4a4","#d2b395","#c6d2cc","#ccc6b0","#bf8769"]];function Le(t,l){let g=oe(l.circuit),f=l.ramps.map(oe),C=l.rail.map(oe),x=t.at(-1),A=oe(x.walk);for(let e of t)e.roofs=e.lots.map((y,H)=>[...xe(y),e.heights[H]||9,H]),e.wards=e.blocks.map(xe),e.terracePads=(e.terraces||[]).map(he),e.plots=(e.yards||[]).map(he),e.paving=(e.sidewalks||[]).map(he),e.entries=(e.corners||[]).map((y,H)=>{let[T,j]=y[3],z=e.walk.reduce((Q,b)=>De(b[0]-T)<De(Q[0]-T)?b:Q),N=ve(H*28)*9;return oe([[T,j],[T+2,j+8],[T+3+N*.6,j+18],z,[z[0]+N,z[1]+16],[z[0]+N*1.6,z[1]+46],[z[0]+N,z[1]+68],[z[0]-N*.4,z[1]+86]])}),e.gardens=e.parks.map(xe),e.curves=e.roads.map(y=>({...y,path:oe(y.p)})),e.paths=e.walks.map(oe),e.area=xe([...e.blocks.flat(),...e.lots.flat(),...e.shore||[]]),e.glass=e.domes.map(y=>({outline:oe(y),rect:xe(y)}));let q=document.createElement("canvas");q.width=q.height=192;let B=q.getContext("2d"),E=B.createImageData(192,192),S=431;for(let e=0;e<E.data.length;e+=4)S=Math.imul(S,1664525)+1013904223|0,E.data[e]=E.data[e+1]=E.data[e+2]=S<0?255:0,E.data[e+3]=S>>>16&31;B.putImageData(E,0,0);let U=B.createPattern(q,"repeat");return(e,y,H,T,j,z,N)=>{let Q=([o,k,v,a],s=26)=>o+v+s>H&&k+a+s>T&&o-s<j&&k-s<z,b=(o,k,v,a,s)=>{e.fillStyle=s,e.fillRect(o,k,v,a)},p=(o,k,v,a)=>{e.beginPath(),e.arc(o,k,v,0,Se),e.fillStyle=a,e.fill()},r=(o,k,v,a=[])=>{e.lineWidth=v,e.strokeStyle=k,e.setLineDash(a),e.stroke(o)},m=([o,k,v,a],s,n)=>{e.fillStyle=n,e.beginPath(),e.roundRect(o,k,v,a,s),e.fill()},c=t.filter(o=>Q(o.area,58));e.lineCap="round",e.lineJoin="round";let u=y>.68,M=y>1.7;for(let o of c){if(o.id!==4)for(let a of o.wards){let[s,n,d,I]=a;m([s+5,n+6,d,I],15,"#0a162b62"),m([s-2,n-2,d+4,I+4],14,"#3b5256"),m(a,13,["#9d9586","#8b8f85","#567a7b","#77655b","#b6c1c1"][o.id+1]),m(a,13,U)}let k=(a,s)=>{e.fillStyle=s,e.fill(a,"evenodd")};for(let a of o.terracePads)e.save(),e.translate(3,4),k(a,"#0d16247e"),e.restore(),r(a,"#a99d8a",2.5),k(a,"#878675"),k(a,U);for(let[a,s]of o.plots.entries())k(s,["#848765","#939066","#737d56","#878658"][a%4]),u&&k(s,U);for(let a of o.paving)k(a,"#b3aa96"),u&&k(a,U);for(let a of o.gardens){m(a,3,o.id===3?"#7e9389":"#49673d");let[s,n,d,I]=a;b(s+d*.46,n,d*.08,I,"#bbac8a"),b(s,n+I*.46,d,I*.08,"#bbac8a")}if(o.id===4){for(let a of o.entries)r(a,"#82654447",5.4),r(a,"#dbc598bc",2.45);r(A,"#5f532c9c",5),r(A,"#d4b385",3.7),u&&r(A,"#92785f",3.7,[.12,1.4])}if(u)for(let a of o.paths)r(a,"#c2c0af",1.5);for(let a of o.curves){let{path:s,r:n,bridge:d}=a;d&&(e.save(),e.translate(4,5),r(s,"#07152796",2*n+3),e.restore()),r(s,d?"#c1c0b3":"#bbb8a9",2*n+(d?2.2:5))}for(let{path:a,r:s}of o.curves)r(a,"#454c4e",2*s);for(let{path:a,r:s,p:n,bridge:d}of o.curves)if(r(a,d?"#f4ce70":"#eedbb1ae",u?.29:.56,[3.6,3.4]),u)for(let I=1;I<n.length;I++){let[D,_]=n[I-1],$=n[I][0]-D,L=n[I][1]-_,V=Math.hypot($,L);if(!(V<25)){e.save(),e.translate(D,_),e.rotate(Math.atan2(L,$));for(let X of[-1,1])if(b(7,X*(s-.45),V-14,.17,"#eee9da"),M)for(let ae=0;ae<5;ae++)b(6+ae*.58,X*.3,.27,X*(s-.8),"#dedbc9");e.restore()}}let v=o.roofs.filter(a=>Q(a,42));for(let[a,s,n,d,I]of v){let D=ie(36,I*.56);e.beginPath(),e.moveTo(a,s+d),e.lineTo(a+n,s),e.lineTo(a+n+D,s+D),e.lineTo(a+n+D,s+d+D),e.lineTo(a+D,s+d+D),e.closePath(),e.fillStyle="#0815258c",e.fill(),b(a-.8,s-.8,n+2,d+2,"#14262c77")}for(let[a,s,n,d,I,D]of v){let _=Math.imul(D+991,1540483477)>>>27,$=Ye[o.id+1][(_+Math.floor(I))%6],L=ie(.86,n*.08,d*.08);if(b(a,s,n,d,$),b(a,s,n,L,"#fff2d48a"),b(a,s,L,d,"#fff9e782"),b(a+n-L,s,L,d,"#27333d9c"),b(a,s+d-L,n,L,"#14233999"),_%5===0&&n>7&&d>9){let V=ie(n,d)*.26,X=he([[[a+L,s+L],[a+n/2,s+V],[a+n/2,s+d-V],[a+L,s+d-L]]]);k(X,"#ffedce4b"),e.save(),e.translate(2*a+n,0),e.scale(-1,1),k(X,"#231c2345"),e.restore();let ae=he([[[a+L,s+d-L],[a+n/2,s+d-V],[a+n-L,s+d-L]]]);k(ae,"#2c1b2364"),u&&r(oe([[a+n/2,s+V],[a+n/2,s+d-V]]),"#f8e6cd90",.38);continue}if(u&&(b(a,s,n,d,U),b(a+L,s+L,n-2*L,L,"#2d363556"),b(a+L,s+L,L,d-2*L,"#2d363556"),n>5&&d>6)){let V=a+1+n*(_*37%5)*.105,X=s+d*(.1+.06*(_%4));b(V+.91,X+1.03,n*.27,d*.24,"#15252e8c"),b(V,X,n*.27,d*.24,"#d6d6ca"),b(V,X,n*.27,.23,"#fff8ed");let ae=ie(n,d)*.054;if(p(V+n*.09,X+d*.117,ae,"#575d5a"),p(V+n*.09-.1,X+d*.117-.1,ae*.5,"#aeb8ae"),_%4===2||o.id===0)for(let ee=0;ee<4;ee++)b(a+n*.23+ee*n*.14,s+d*.61,n*.118,d*.204,ee%2?"#34556a":"#2d4559");else n>11&&D%3&&(b(a+n*.53,s+d*.57,n*.29,d*.32,"#26313166"),b(a+n*.5,s+d*.53,n*.29,d*.32,"#c2b7a3"),b(a+n*.5,s+d*.53,n*.29,.26,"#f2eee1"));M&&d>10&&(b(a+n*.8,s+1.6,.24,d*.68,"#756456"),b(a+n*.8+.12,s+1.6,.13,d*.68,"#fff9de"),p(a+n*.78,s+2,1,"#39484899"),p(a+n*.76-.2,s+1.7,.72,"#d8d8ca"))}}for(let[a,[s,n]]of o.trees.entries()){if(s<H-10||s>j+10||n<T-10||n>z+10)continue;let d=1.86+.6*ve(a*19);if(p(s+3,n+3,d*1.18,"#17202677"),M&&o.id===4)for(let I=0;I<8;I++){let D=Se*I/8+.9*a;e.beginPath(),e.ellipse(s+.59*d*Re(D),n+.59*d*ve(D),d*.83,d*.235,D,0,Se),e.fillStyle=["#345332","#45652c","#577735","#789346"][I%4],e.fill()}else p(s,n,d,"#345430");p(s-.34,n-.38,d*.59,"#738d42")}if(o.id===4&&y>.37){for(let[a,s]of o.stands)b(a+2,s+2,6,5,"#71542d77"),b(a-2,s-2,5,5,"#e8d3ac"),b(a-2,s-2,5,3,"#4aa5a3");for(let[a,[s,n]]of o.parasols.entries())b(s-1.4,n+1.5,1,2.1,"#fffae3"),b(s+.25,n+1.5,1,2.1,"#fff9e9"),p(s+1.5,n+1.5,1.72,"#663f2e7d"),p(s,n,1.79,["#dc6a38","#3c8d8a","#faf3de","#eab047"][a%4]),p(s-.4,n-.43,.74,"#ffffff69")}for(let{outline:a,rect:[s,n,d,I]}of o.glass){e.save();let D=e.createRadialGradient(s+d*.33,n+I*.26,0,s+d*.48,n+I*.5,d*.6);D.addColorStop(0,"#e4ffff99"),D.addColorStop(.29,"#9eeeff20"),D.addColorStop(.77,"#08739249"),D.addColorStop(1,"#052d41a3"),e.fillStyle=D,e.fill(a),e.clip(a);for(let _=0;_<12;_++){let $=_*Ee/6;r(oe([[s+d*.5,n+I*.5],[s+d*(.5+Re($)),n+I*(.5+ve($))]]),"#c8ffff7a",.55)}for(let _ of[.29,.48,.68,.87])e.save(),e.translate(s+d*.5,n+I*.5),e.scale(_,_),e.translate(-s-d*.5,-n-I*.5),r(a,"#cffaff73",1.15),e.restore();e.restore(),r(a,"#bededf",1.95)}}for(let o of C)r(o,"#112630ba",K(7,2.9/y)),r(o,"#aec3c3",K(4.4,1.5/y)),r(o,"#475f64",2.16,[.7,1.4]);e.save(),e.translate(6.8,8.7);for(let o of f)r(o,"#04142564",8);r(g,"#07142194",24),e.restore();for(let o of f)r(o,"#bec1b6",K(6.3,1.6/y));for(let o of f)r(o,"#4f5555",K(4.9,.88/y));if(r(g,"#d4d1bc",K(21.2,4.1/y)),r(g,"#474e51",K(18.6,3/y)),r(g,"#dfded4",10.2,[3,5]),r(g,"#484e50",9.4),r(g,"#a29e8c",1.54),r(g,"#ede0b7",.57),N){let o=K(.4,ie(1,1.5-y*.94));e.globalAlpha=o,r(g,"#f8b34c",K(1.22,2.1/y));for(let k of C)r(k,"#84e4fc",K(1.28,1.85/y),[K(4,4.8/y),K(3,3/y)]);e.globalAlpha=1}e.setLineDash([]),y>1.3&&(e.save(),e.globalAlpha=ie(.89,(y-1.3)*.29),e.scale(.22,.22),b(H/.22,T/.22,(j-H)/.22,(z-T)/.22,U),e.restore())}}var Fe=`#sheet.av-sheet,dialog.es-dialog.av-sheet{width:min(1550px,96vw);max-width:96vw;max-height:95dvh;background:#fafcf9;color:#143b38;border:0;padding:0}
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
@media(max-height:490px){.av-sheet .av-atlas .av-label{min-height:22px;padding:5px 7px;font-size:11px}.av-sheet .av-label:after{display:none}}`;var Te=["#076650","#4566af","#00808d","#b74b30","#7654ad","#bb6826"],de=(t,l,g)=>Math.max(l,Math.min(g,t)),be=({x:t,z:l})=>[t,l],le=(t,l)=>Math.hypot(t[0]-l[0],t[1]-l[1]);function _e(t,l){let g=l.basis[t.id],f=([x,A])=>{if(!g)return[x,A];let[q,B,E]=g;return q.map((S,U)=>S+(B[U]-S)*x+(E[U]-S)*A)},C=([x,A,q,B])=>[[x-q,A-B],[x+q,A-B],[x+q,A+B],[x-q,A+B]].map(f);return{...t,center:f(t.center),color:Te[t.id+1],roads:t.roads.map(x=>({...x,p:x.p.map(f)})),parks:t.parks?.map(C)||[],lots:t.lots.map(C),heights:t.lots.map(x=>x[4]),trees:t.trees.map(f),walks:t.walks?.map(x=>x.map(f))||[],domes:t.domes?.map(x=>x.p.map(f))||[],labels:t.labels.map(x=>({...x,q:f(be(x))})),blocks:g?[C([-108,-80,88,76]),C([108,-80,88,76]),C([0,-26,34,30])]:t.id===4?[C([824,250,508,140])]:[C([0,0,116,116])]}}function sa(t,{atlas:l,worlds:g,sites:f},{openCity:C,openSite:x,position:A,routeToStop:q}){if(!document.getElementById("av-cartography")){let i=document.createElement("style");i.id="av-cartography",i.textContent=Fe,document.head.append(i)}let B=g.map(i=>_e(i,l)),E=Le(B,l),S=(i,w,O,W="")=>{let J=document.createElement(w);return J.className=O,J.textContent=W,i.append(J),J},U=(i,w,O,W,J)=>{let se=S(i,"button",w,O);return se.type="button",se.onclick=W,J&&(se.title=J,se.setAttribute("aria-label",J)),se},e=S(t,"div","av-atlas"),y=S(e,"div","av-bar"),H=S(y,"select","av-place");H.setAttribute("aria-label","Focus on a city"),H.add(new Option("All cities",""));let T=S(e,"div","av-field"),j=S(T,"canvas","av-chart");j.tabIndex=0,j.setAttribute("aria-label","World map. Drag to pan, use the wheel or pinch to zoom. Choose a city for its street map.");let z=j.getContext("2d",{alpha:!1}),N=new Image,Q=S(T,"div","av-scale");S(T,"div","av-north","N");let b=S(T,"div","av-controls"),p=S(e,"div","av-key"),r=["#eaa63c","#3fa6c6","#576c72"];for(let[i,w]of["Meridian Circuit \xB7 "+(l.length/1e3).toFixed(1)+" km","Space Lev","Streets"].entries())S(p,"span","av-line",w).style.setProperty("--line",r[i]);let m=S(p,"a","","\xA9 OpenStreetMap contributors");m.href="https://www.openstreetmap.org/copyright",m.target="_blank",m.rel="noopener noreferrer";let c=0,u=0,M=1,o=1,k=0,v=0,a=1,s=0,n,d=[],I=!1,D=([i,w])=>[c/2+(i-k)*o,u/2+(w-v)*o],_=([i,w])=>[k+(i-c/2)/o,v+(w-u/2)/o];function $(){s||(s=requestAnimationFrame(Be))}function L(){k=de(k,-1648,1648),v=de(v,-1648,1648),$()}function V(i,w){let[O,W]=_(i);if(o=de(o*w,a,12),k=O-(i[0]-c/2)/o,v=W-(i[1]-u/2)/o,o===a)return ee();L()}let X=U(y,"av-open","",()=>C(n.id)),ae=S(y,"span","av-tip","Select a city to see its streets and properties");function ee(i){if(n=i,H.value=i?String(i.id):"",X.hidden=!i,ae.hidden=!!i,i){let w=f.filter(J=>J.zone===i.id).length;X.textContent="Browse "+w+" spaces \u2192",[k,v]=i.center;let[O,W]=i.id===4?[1120,590]:i.id<0?[278,278]:i.id%2?[442,262]:[262,442];o=Math.max(a,Math.min((c-30)/O,(u-44)/W))}else k=50,v=-10,o=a;$()}H.onchange=()=>ee(B.find(i=>String(i.id)===H.value));for(let i of B)H.add(new Option(i.name,i.id)),(i.btn=U(T,"av-label",i.name,()=>ee(i))).style.setProperty("--dot",i.color);let We=(l.subwayStops||[]).map(i=>{let w=U(T,"av-terminal","T",()=>{q?q(i.id):window.open("/astroverse/play/?subway="+(i.id?"marisol":"junction")+"&mode=route","_blank","noopener")},"Walking route to Tideway \xB7 "+(i.id?"El Alba Club":"Mira Bay"));return w.hidden=!0,{marker:w,stop:i}}),ce=!0,Ie=U(y,"av-routes","Routes",()=>{ce=!ce,Ie.setAttribute("aria-pressed",String(ce)),$()},"Highlight routes");Ie.setAttribute("aria-pressed","true"),U(y,"av-fit","Fit world",()=>ee()),U(b,"","+",()=>V([c/2,u/2],1.6),"Zoom in"),U(b,"","\u2212",()=>V([c/2,u/2],1/1.6),"Zoom out");let Pe=new ResizeObserver(()=>{let i=T.clientWidth,w=T.clientHeight;if(!i||!w)return;let O=!c||o===a;c=i,u=w,M=Math.min(devicePixelRatio||1,2),j.width=c*M,j.height=u*M,a=Math.max(.01,Math.min((c-68)/2830,(u-55)/2790)),O?ee(n):(o=Math.max(o,a),$())});Pe.observe(T),N.onload=$,N.src="/astroverse/estates/data/relief.webp";function ne([i,w],O,W){z.beginPath(),z.arc(i,w,O,0,Math.PI*2),z.fillStyle=W,z.fill()}function fe(i,w,O,W,J){z.font="bold "+W+"px Inter,Segoe UI,sans-serif",z.textAlign="center",z.lineWidth=3.3,z.strokeStyle="#061926df",z.strokeText(i,w,O),z.fillStyle=J,z.fillText(i,w,O)}function Be(){if(s=0,!c)return;let{radius:i}=l;z.setTransform(o*M,0,0,o*M,(c/2-o*k)*M,(u/2-o*v)*M),z.fillStyle="#062036",z.fillRect(k-c/o,v-u/o,2*c/o,2*u/o),N.naturalWidth&&(z.imageSmoothingQuality=o<.6?"medium":"low",z.drawImage(N,-i,-i,2*i,2*i));let[w,O]=_([0,0]),[W,J]=_([c,u]);if(E(z,o,w,O,W,J,ce),z.setTransform(M,0,0,M,0,0),z.setLineDash([]),o>.39&&o<2.4)for(let P of l.landmarks||[]){let[F,G]=D(be(P));B.some(Z=>le(D(Z.center),[F,G])<128)||fe(P.title,F,G,10,"#ffeac9")}if(ce&&o>.58)for(let P of l.trailheads||[]){let[F,G]=D(be(P));F<1||F>c||G<1||G>u||(ne([F,G],5.5,"#062a28"),ne([F,G],3.5,"#c2f6ad"),fe(P.name+" \xB7 Trail",F,G-11,11,"#dbffc3"))}for(let{stop:P,marker:F}of We){let[G,Z]=D(be(P));F.hidden=o<.74||G<12||G>c-12||Z<12||Z>u-12,F.hidden||(F.style.left=G+"px",F.style.top=Z+"px")}for(let P of B){let[F,G]=D(P.center);if(P.btn.hidden=o>.53||!!n&&P===n,!P.btn.hidden){let Z=P.half||(P.half=P.btn.offsetWidth/2+4);P.btn.style.left=de(F,Z,c-Z)+"px";let me=P.id===0||P.id===1?-1:1,ye=Math.min(80,16+(P.id===4?179:155)*o);P.btn.style.top=de(G+me*ye,18,u-18)+"px",P.btn.classList.toggle("av-above",me<0),(F<0||F>c||G<0||G>u)&&(P.btn.hidden=!0)}if(o>.53)for(let Z of P.labels){if(Z.kind==="subway"||!["area","rail","transfer"].includes(Z.kind)&&o<2.3)continue;let[me,ye]=D(Z.q);fe(Z.label,me,ye,Z.kind==="area"?13:11,"#fffdf2")}}if(d=[],o>.5)for(let P of f){let F=D(be(P.entry));if(F[0]<0||F[0]>c||F[1]<0||F[1]>u)continue;let G=de(o*3,3,6);ne(F,G+2.65,"#081c2eab"),ne(F,G+1.6,"white"),ne(F,G,Te[P.zone+1]),o>=3.8&&fe(P.id,F[0],F[1]-10,11,"#fffdeb"),d.push({q:F,s:P})}if(A){let P=D(A);ne(P,11,"#125aff42"),ne(P,7,"white"),ne(P,5,"#1157e0"),fe("You",P[0],P[1]-12,12,"#ffffff")}let se=[1,2,5,10,20,25,50,100,200,250,500,1e3].filter(P=>P*o<Math.min(c*.25,105)).at(-1)||1;Q.style.width=se*o+"px",Q.textContent=se===1e3?"1 km":se+" m"}let re=new Map,ge=i=>{let w=j.getBoundingClientRect();return[i.clientX-w.left,i.clientY-w.top]},Ae=i=>d.filter(w=>le(w.q,i)<12).sort((w,O)=>le(w.q,i)-le(O.q,i))[0];j.onwheel=i=>{i.preventDefault(),V(ge(i),Math.exp(-de(i.deltaY,-250,250)*.003))},j.ondblclick=i=>V(ge(i),1.8);let we;return j.onpointerdown=i=>{i.button===0&&(j.setPointerCapture(i.pointerId),we=ge(i),re.set(i.pointerId,we),I=re.size>1)},j.onpointermove=i=>{let w=re.get(i.pointerId),O=ge(i);if(!w){let W=Ae(O);j.style.cursor=W?"pointer":"grab",j.title=W?W.s.id+" \xB7 "+W.s.title:"";return}if(!(!I&&le(O,we)<4))if(I=!0,re.set(i.pointerId,O),re.size===2){let W=[...re.values()].find(J=>J!==O);V(W,le(O,W)/Math.max(1,le(w,W)))}else k+=(w[0]-O[0])/o,v+=(w[1]-O[1])/o,L()},j.onpointerup=i=>{if(!re.delete(i.pointerId)||I)return;let w=Ae(ge(i));w&&x(w.s)},j.onlostpointercapture=j.onpointercancel=i=>re.delete(i.pointerId),j.onkeydown=i=>{if(i.key==="Home")ee();else if(["+","=","-"].includes(i.key))V([c/2,u/2],i.key==="-"?.64:1.55);else if(i.key.startsWith("Arrow"))k+=({ArrowLeft:-60,ArrowRight:60}[i.key]||0)/o,v+=({ArrowUp:-60,ArrowDown:60}[i.key]||0)/o,L();else return;i.preventDefault(),i.stopPropagation()},()=>{Pe.disconnect(),cancelAnimationFrame(s),N.onload=null}}var pe=t=>h(t,"div","es-row");function la({client:t,run:l,screen:g,pick:f,go:C,dialog:x,state:A,addressIndex:q,home:B,onAccount:E,jobs:S,standalone:U}){function e(p){let r=g(p,"mine",!0);if(r)return h(r,"div","es-kicker",t.local?"DEVICE CAREER":"RESIDENT SERVICES"),h(r,"h1","",p),r}let y=()=>t.info?.economy,H=()=>U?E():j();function T(p,r=!1){if(!t.connected)return j();let m=e(r?"Create an account":"Resident sign in");if(!m)return;h(m,"p","","Your device career stays separate. Resident jobs, vehicles and property follow this account.");let c=h(m,"form","es-form"),u=ze(c,"Email","input","email"),M=ze(c,"Password \xB7 at least 12 characters","input","password");u.required=M.required=!0,u.autocomplete="username",M.minLength=12,M.maxLength=128,M.autocomplete=r?"new-password":"current-password";let o=pe(c);R(o,r?"Create account":"Sign in",null,"primary").type="submit",R(o,r?"Already registered?":"Create account",()=>T(p,!r)),c.onsubmit=k=>{k.preventDefault();let v={email:u.value.trim(),password:M.value};M.value="",l(()=>t.refresh(r?"/register":"/login",v),()=>p?f(p):H())}}function j(){let p=e(t.local?"My device career":"My account");if(!p)return;let r=t.info;if(!r){R(p,"Reconnect",()=>l(()=>t.refresh(),j));return}h(p,"h2","",Y(y().balance)),h(p,"p","",t.local?"Jobs, cars and home upgrades save in this browser. Shared listings are tour only.":r.me.alias+" \xB7 Fictional credits have no cash value.");let m=pe(p);S&&R(m,"Find work",S,"primary"),R(m,"Car showroom",()=>N()),t.local&&t.connected&&R(m,"Resident sign in",()=>T()),t.local||R(m,"Sign out",()=>l(()=>t.refresh("/logout"),j));for(let c of r.owned)R(p,"Manage "+c.id,()=>b(q.get(c.id)));h(p,"h2","","Recent activity");for(let c of y().ledger.slice(0,15)){let u=c.kind==="flight"?"Flight conversion \xB7 "+(je(c.space)?.name||c.space):c.kind+" \xB7 "+(c.space??"");h(p,"p","es-small",u+"  "+(c.amount>0?"+":"")+Y(c.amount)+" \xB7 "+new Date(c.at).toLocaleDateString())}r.archives?.length&&h(p,"p","es-small","Archived addresses \xB7 "+r.archives.map(c=>c.id).join(", "))}function z(p){let r=y();if(!t.local||!r?.vehicles.includes(p.id)||ke(r,p.id)||r.balance<te)return N(p.id);let m=e("Flight conversion");if(!m)return;h(m,"h2","",p.name),h(m,"p","","Install permanent flight on this car for "+Y(te)+"? Your other cars stay unchanged.");let c=h(m,"div","es-surface");h(c,"small","es-small","Device balance \xB7 "+Y(r.balance)),h(c,"h2","",Y(r.balance-te)+" remaining"),h(m,"p","es-small","Saved in this browser. Device upgrades and credits stay separate from your resident account.");let u=pe(m),M={id:p.id,price:te,confirm:!0,revision:r.revision};R(u,"Confirm "+Y(te),()=>l(()=>t.refresh("/flight",M),()=>N(p.id)),"primary"),R(u,"Cancel",()=>N(p.id))}function N(p,r=!1){let m=e("Car showroom");if(!m)return;let c=y();if(!c){R(m,"Reconnect",()=>l(()=>t.refresh(),N));return}let u=Math.max(0,ue[0].price-c.balance);h(m,"h2","",Y(c.balance)+" available"),h(m,"p","",c.vehicles.length?"Select an owned model to drive.":"Your first car starts at "+Y(ue[0].price)+". "+(u?"Earn "+Y(u)+" more. ":"")+"Walk, ride Space Lev or take a shift at the desk."),h(m,"p","es-small",t.local?"Fly package \xB7 "+Y(te)+" per car. Buy it here or in the garage. Press V to fly or land.":"Flight conversions are exclusive to device careers. Resident credits and cars stay on your account.");let M=pe(m);S&&R(M,c.shift?"Continue shift":"Find work",S,"primary"),A.driving&&h(m,"p","es-small","Park and step out to switch cars.");let o=h(M,"a","es-link","Garage & fly package \u2197");o.href="/astroverse/estates/?page=garage",o.target="_blank",o.rel="noopener";let k=h(m,"div","fm-cars");for(let v of ue){let a=h(k,"section","fm-car");a.dataset.model=v.id,p===v.id&&requestAnimationFrame(()=>{a.isConnected&&(a.tabIndex=-1,a.focus({preventScroll:!0}),a.scrollIntoView({block:"nearest"}))});let s=c.vehicles.includes(v.id),n=h(a,"div");h(n,"strong","",v.name),h(n,"small","",v.tier+" \xB7 "+Y(v.price));let d=()=>{A.selectOwned?.(v.id),x.close()};if(s)A.selectOwned&&!A.driving?R(a,"Select car",d,"primary"):h(a,"b","","Owned"),t.local&&(ke(c,v.id)?h(n,"small","","Flight conversion installed"):c.balance<te?h(n,"small","","Flight conversion \xB7 Need "+Y(te-c.balance)+" more"):R(a,"Flight conversion \xB7 "+Y(te),()=>z(v)));else if(c.balance<v.price)h(a,"span","","Need "+Y(v.price-c.balance));else if(p===v.id&&r){let I=pe(a);R(I,"Confirm "+Y(v.price),()=>l(()=>t.refresh("/vehicle",{id:v.id,price:v.price,confirm:!0}),()=>{A.selectOwned?.(v.id),N()}),"primary"),R(I,"Cancel",()=>N())}else R(a,"Buy "+Y(v.price),()=>N(v.id,!0))}}function Q(p){if(t.local)return T(p);let r=e((p.price?"Buy ":"Claim ")+p.id);if(!r)return;let m=p.price||0,c=crypto.randomUUID();h(r,"h2","",p.title),h(r,"p","",p.price?"Refundable deposit \xB7 "+Y(m)+" from your "+Y(y().balance)+" wallet.":"One free space of this type per account."),h(r,"p","","Check in at least once every 30 days. Inactive spaces reopen, the claim is archived and any business deposit is returned.");let u=pe(r);m>y().balance?R(u,"Find work",S,"primary"):R(u,m?"Confirm "+Y(m):"Confirm free claim",()=>l(()=>t.refresh(p.price?"/purchase":"/claim",{id:p.id,requestId:c,...p.price?{price:p.price,confirm:!0}:{}}),()=>b(p)),"primary"),R(u,"Cancel",()=>f(p))}function b(p,r=!1){let m=t.own(p.id);if(!m)return f(p);let c=e(p.id+" \xB7 "+p.title);if(!c)return;let u=o=>t.refresh("/"+o,{id:m.id,claimId:m.claimId,revision:m.revision,confirm:!0});h(c,"p","","Check in by "+new Date(m.expiresAt).toLocaleString()+" to renew for 30 days.");let M=pe(c);r===!0?(h(c,"p","",m.deposit?"Release for a refund of "+Y(m.deposit)+"?":"Release this address? It will reopen to other residents."),R(M,"Confirm release",()=>l(()=>u("release"),()=>f(p))),R(M,"Keep space",()=>b(p))):(R(M,"Check in",()=>l(()=>u("activity"),()=>b(p)),"primary"),R(M,"Visit",()=>C(p,!0)),R(M,"Release space",()=>b(p,!0)))}return{auth:T,account:j,claim:Q,manage:b,dealer:N,view:f}}var Je=[["Creative","Design & making"],["SaaS","Software studios"],["Art","Illustration & installations"],["Games","Playable worlds"],["Open Source","Code & collaboration"],["Photography","Photo & film"],["Music","Sound & audio"],["Education","Learning projects"],["Productivity","Everyday tools"],["Experiments","Unusual ideas"]],Oe=Je.map(t=>t[0]),qe={"Arcade Row":[3,9,6],"Workshop Quarter":[4,7,1],"Gallery Walk":[2,5,6],"Studio Lane":[0,1,8,9]},Ne={Relaxing:[5,6,2],Collecting:[2,3,7],Creating:[0,3,4,9],Decorating:[0,2,5]},Qe=[[1,8,4],[5,2,7],[3,6,9],[0,8,7]];function Ue(t){let l=qe[t.type]||qe[t.district];if(l)return l.map(f=>Oe[f]);let g=Ne[t.purpose]||Ne.Creating;return[...new Set([g[t.seed%g.length],...(Qe[t.region]||[]).slice(0,2)])].map(f=>Oe[f])}var ca=(t,l,g)=>!g||(l?.projectCategory?l.projectCategory===g:Ue(t).includes(g));function Ce(t){return String(t||"").toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim()}function Xe(t,l){return Ce([t.id,t.title,t.type,t.category,t.district,t.street,t.world,t.architecture,t.size,t.mood,t.purpose,t.kind,t.design?.centerpiece,t.design?.features?.join(" "),l?.projectCategory||Ue(t).join(" "),l?.projectTitle,l?.projectTags?.join(" "),l?.owner].filter(Boolean).join(" "))}var fa=(t,l,g)=>{let f=Ce(g);if(!f)return!0;let C=f.match(/^(ar|gw|sl|wq|od|sc|mr|fs|b) ?(\d{2})$/);if(C)return t.id===C[1].toUpperCase()+"-"+C[2];let x=Xe(t,l);return Ce(t.id).replaceAll(" ","").startsWith(f.replaceAll(" ",""))||f.split(" ").every(A=>x.includes(A))};function xa(t,{job:l,shift:g,now:f,send:C}){let x=[],A=g.board,[q,B,E]={"mail-sort":["Letter","Stamp the envelopes from 1 to 9 for the morning post.","Dispatch mail"],"signal-board":["Signal","Clear the signals in ascending order, starting with 1.","Clear line"],"runway-control":["Flight","Line up flights 1 through 9 in departure order.","Clear for takeoff"]}[l.id],S=h(t,"div","desk-board "+l.id);h(S,"p","",B);let U=h(S,"div","desk-meter"),e=h(S,"span","desk-tip");e.setAttribute("role","status");let y=h(S,"div","desk-tiles"),H=h(S,"div","desk-actions"),T=R(H,"Undo",()=>{x.length&&x.pop(),Q()}),j=R(H,E,()=>{x.length===9&&C({token:g.token,index:g.index,kind:"desk",answer:[...x]})},"primary solid"),z=performance.now()+Math.max(0,l.steps[g.index].minMs-(f-g.stepAt)),N=A.map((b,p)=>{let r=R(y,"",()=>{if(!x.includes(p)){if(b!==x.length){e.textContent="Next up is "+(x.length+1)+".",r.classList.add("miss"),setTimeout(()=>r.classList.remove("miss"),400);return}x.push(p),Q()}});return r.setAttribute("aria-label",q+" "+(b+1)),r.dataset.tile=String(b+1),h(r,"small","",q),h(r,"b","",String(b+1).padStart(2,"0")),r});function Q(){let b=performance.now()<z;e.textContent=x.length===9?b?"Verifying route\u2026":"All nine in order. Ready to send.":"Next up is "+(x.length+1)+" of 9.";for(let[p,r]of N.entries())r.setAttribute("aria-pressed",String(x.includes(p)));U.style.setProperty("--complete",100*x.length/9+"%"),j.disabled=x.length!==9||b,T.disabled=!x.length,b&&x.length===9&&setTimeout(()=>S.isConnected&&Q(),Math.ceil(z-performance.now()+20))}Q()}export{h as a,R as b,Ke as c,Oe as d,Ue as e,ca as f,Ce as g,fa as h,xa as i,sa as j,la as k};
