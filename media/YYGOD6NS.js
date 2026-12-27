import{e as be,f as Ie,g as ae,h as ke,i as _}from"./BNJBIDNI.js";var Me=`.es-dialog {--es-ink:#f8f5e9;--es-gold:#ffca89;--es-teal:#94f2d2;--es-mid:#a9bcc2;--es-edge:#c8ecff26;--es-bg:#10202a;--es-veil:#d6edff09; color:var(--es-ink);width:min(1120px,96vw);max-width:96vw;max-height:94dvh;border:1px solid #a3c4cf55;background:var(--es-bg);padding:0;box-shadow:0 20px 90px #010711b8;border-radius:22px;overflow:hidden;letter-spacing:0;line-height:1.45;font:500 15px/1.46 Space,'Segoe UI',sans-serif;text-align:left;overscroll-behavior:contain;color-scheme:dark;user-select:text;touch-action:pan-y pinch-zoom}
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
`;var Ve=a=>document.getElementById(a);function p(a,c,g,h){let j=document.createElement(c);return g&&(j.className=g),h!=null&&(j.textContent=h),a?.append(j),j}function P(a,c,g,h=""){let j=p(a,"button",h,c);return j.type="button",j.onclick=g,j}function Se(a,c,g="input",h="text",j=""){let u=p(a,"label","es-field");p(u,"span","",c);let M=p(u,g);return g==="input"&&(M.type=h),h!=="file"&&(M.value=j),M}function $e({state:a,app:c,resume:g}){p(document.head,"style","",Me);let h=p(document.body,"dialog","es-dialog");h.id="estatePanel";let j=p(h,"div","es-frame"),u,M=0;function F(){h.open&&(M++,u?.(),u=null,h.close(),j.replaceChildren(),a.menu="",c.clear(),Ve("view").focus({preventScroll:!0}),g())}h.addEventListener("cancel",T=>{T.preventDefault(),F()}),window.addEventListener("keydown",T=>{if(h.open){if(T.code==="Escape")T.preventDefault(),F();else if(T.target?.classList?.contains("av-chart"))return;T.stopImmediatePropagation()}},!0),h.addEventListener("click",T=>{T.target===h&&F()});function V(T,C=""){if(a.playing||a.arriving||a.menu&&a.menu!=="estate")return null;c.clear(),document.exitPointerLock?.(),M++,u?.(),u=null,j.replaceChildren(),h.className="es-dialog "+C,h.setAttribute("aria-label",T),a.menu="estate",h.open||h.showModal();let O=P(j,"\xD7",F,"es-close");O.title="Close (Esc)",O.setAttribute("aria-label","Close");let t=p(j,"section","es-body");return t.dataset.epoch=M,t}return{el:h,open:V,close:F,alive:T=>+T?.dataset?.epoch===M&&h.open,onHide:T=>{u=T},get active(){return h.open}}}var{min:ie,max:$,PI:Te,abs:De,sin:ve,cos:Re}=Math,ze=Te*2;function oe(a){let c=new Path2D;c.moveTo(...a[0]);for(let g=1;g<a.length;g++)c.lineTo(...a[g]);return c}function ge(a){let c=new Path2D;for(let g of a)if(g.length){c.moveTo(...g[0]);for(let h=1;h<g.length;h++)c.lineTo(...g[h]);c.closePath()}return c}function xe(a){let c=a.map(h=>h[0]),g=a.map(h=>h[1]);return[ie(...c),ie(...g),$(...c)-ie(...c),$(...g)-ie(...g)]}var He=[["#d6ccad","#b99d83","#d9d6bf","#a1adb0","#a87b69","#899496"],["#8b9ea6","#b59975","#bfcacb","#abb6ba","#d8d7c4","#a67052"],["#637c83","#c3cebf","#7a9ba4","#b1c4c1","#577782","#9eafaa"],["#905b48","#b88155","#b59076","#5f5b5c","#c78665","#9e826d"],["#b2c8d2","#d4e3e2","#e6e8de","#92adbd","#a5adb0","#c6ced2"],["#eddbb7","#bbb4a4","#d2b395","#c6d2cc","#ccc6b0","#bf8769"]];function Le(a,c){let g=oe(c.circuit),h=c.ramps.map(oe),j=c.rail.map(oe),u=a.at(-1),M=oe(u.walk);for(let t of a)t.roofs=t.lots.map((S,H)=>[...xe(S),t.heights[H]||9,H]),t.wards=t.blocks.map(xe),t.terracePads=(t.terraces||[]).map(ge),t.plots=(t.yards||[]).map(ge),t.paving=(t.sidewalks||[]).map(ge),t.entries=(t.corners||[]).map((S,H)=>{let[E,A]=S[3],z=t.walk.reduce((W,w)=>De(w[0]-E)<De(W[0]-E)?w:W),J=ve(H*28)*9;return oe([[E,A],[E+2,A+8],[E+3+J*.6,A+18],z,[z[0]+J,z[1]+16],[z[0]+J*1.6,z[1]+46],[z[0]+J,z[1]+68],[z[0]-J*.4,z[1]+86]])}),t.gardens=t.parks.map(xe),t.curves=t.roads.map(S=>({...S,path:oe(S.p)})),t.paths=t.walks.map(oe),t.area=xe([...t.blocks.flat(),...t.lots.flat(),...t.shore||[]]),t.glass=t.domes.map(S=>({outline:oe(S),rect:xe(S)}));let F=document.createElement("canvas");F.width=F.height=192;let V=F.getContext("2d"),T=V.createImageData(192,192),C=431;for(let t=0;t<T.data.length;t+=4)C=Math.imul(C,1664525)+1013904223|0,T.data[t]=T.data[t+1]=T.data[t+2]=C<0?255:0,T.data[t+3]=C>>>16&31;V.putImageData(T,0,0);let O=V.createPattern(F,"repeat");return(t,S,H,E,A,z,J)=>{let W=([o,b,R,e],i=26)=>o+R+i>H&&b+e+i>E&&o-i<A&&b-i<z,w=(o,b,R,e,i)=>{t.fillStyle=i,t.fillRect(o,b,R,e)},N=(o,b,R,e)=>{t.beginPath(),t.arc(o,b,R,0,ze),t.fillStyle=e,t.fill()},s=(o,b,R,e=[])=>{t.lineWidth=R,t.strokeStyle=b,t.setLineDash(e),t.stroke(o)},x=([o,b,R,e],i,l)=>{t.fillStyle=l,t.beginPath(),t.roundRect(o,b,R,e,i),t.fill()},f=a.filter(o=>W(o.area,58));t.lineCap="round",t.lineJoin="round";let d=S>.68,m=S>1.7;for(let o of f){if(o.id!==4)for(let e of o.wards){let[i,l,r,v]=e;x([i+5,l+6,r,v],15,"#0a162b62"),x([i-2,l-2,r+4,v+4],14,"#3b5256"),x(e,13,["#9d9586","#8b8f85","#567a7b","#77655b","#b6c1c1"][o.id+1]),x(e,13,O)}let b=(e,i)=>{t.fillStyle=i,t.fill(e,"evenodd")};for(let e of o.terracePads)t.save(),t.translate(3,4),b(e,"#0d16247e"),t.restore(),s(e,"#a99d8a",2.5),b(e,"#878675"),b(e,O);for(let[e,i]of o.plots.entries())b(i,["#848765","#939066","#737d56","#878658"][e%4]),d&&b(i,O);for(let e of o.paving)b(e,"#b3aa96"),d&&b(e,O);for(let e of o.gardens){x(e,3,o.id===3?"#7e9389":"#49673d");let[i,l,r,v]=e;w(i+r*.46,l,r*.08,v,"#bbac8a"),w(i,l+v*.46,r,v*.08,"#bbac8a")}if(o.id===4){for(let e of o.entries)s(e,"#82654447",5.4),s(e,"#dbc598bc",2.45);s(M,"#5f532c9c",5),s(M,"#d4b385",3.7),d&&s(M,"#92785f",3.7,[.12,1.4])}if(d)for(let e of o.paths)s(e,"#c2c0af",1.5);for(let e of o.curves){let{path:i,r:l,bridge:r}=e;r&&(t.save(),t.translate(4,5),s(i,"#07152796",2*l+3),t.restore()),s(i,r?"#c1c0b3":"#bbb8a9",2*l+(r?2.2:5))}for(let{path:e,r:i}of o.curves)s(e,"#454c4e",2*i);for(let{path:e,r:i,p:l,bridge:r}of o.curves)if(s(e,r?"#f4ce70":"#eedbb1ae",d?.29:.56,[3.6,3.4]),d)for(let v=1;v<l.length;v++){let[y,Y]=l[v-1],K=l[v][0]-y,D=l[v][1]-Y,U=Math.hypot(K,D);if(!(U<25)){t.save(),t.translate(y,Y),t.rotate(Math.atan2(D,K));for(let X of[-1,1])if(w(7,X*(i-.45),U-14,.17,"#eee9da"),m)for(let te=0;te<5;te++)w(6+te*.58,X*.3,.27,X*(i-.8),"#dedbc9");t.restore()}}let R=o.roofs.filter(e=>W(e,42));for(let[e,i,l,r,v]of R){let y=ie(36,v*.56);t.beginPath(),t.moveTo(e,i+r),t.lineTo(e+l,i),t.lineTo(e+l+y,i+y),t.lineTo(e+l+y,i+r+y),t.lineTo(e+y,i+r+y),t.closePath(),t.fillStyle="#0815258c",t.fill(),w(e-.8,i-.8,l+2,r+2,"#14262c77")}for(let[e,i,l,r,v,y]of R){let Y=Math.imul(y+991,1540483477)>>>27,K=He[o.id+1][(Y+Math.floor(v))%6],D=ie(.86,l*.08,r*.08);if(w(e,i,l,r,K),w(e,i,l,D,"#fff2d48a"),w(e,i,D,r,"#fff9e782"),w(e+l-D,i,D,r,"#27333d9c"),w(e,i+r-D,l,D,"#14233999"),Y%5===0&&l>7&&r>9){let U=ie(l,r)*.26,X=ge([[[e+D,i+D],[e+l/2,i+U],[e+l/2,i+r-U],[e+D,i+r-D]]]);b(X,"#ffedce4b"),t.save(),t.translate(2*e+l,0),t.scale(-1,1),b(X,"#231c2345"),t.restore();let te=ge([[[e+D,i+r-D],[e+l/2,i+r-U],[e+l-D,i+r-D]]]);b(te,"#2c1b2364"),d&&s(oe([[e+l/2,i+U],[e+l/2,i+r-U]]),"#f8e6cd90",.38);continue}if(d&&(w(e,i,l,r,O),w(e+D,i+D,l-2*D,D,"#2d363556"),w(e+D,i+D,D,r-2*D,"#2d363556"),l>5&&r>6)){let U=e+1+l*(Y*37%5)*.105,X=i+r*(.1+.06*(Y%4));w(U+.91,X+1.03,l*.27,r*.24,"#15252e8c"),w(U,X,l*.27,r*.24,"#d6d6ca"),w(U,X,l*.27,.23,"#fff8ed");let te=ie(l,r)*.054;if(N(U+l*.09,X+r*.117,te,"#575d5a"),N(U+l*.09-.1,X+r*.117-.1,te*.5,"#aeb8ae"),Y%4===2||o.id===0)for(let ee=0;ee<4;ee++)w(e+l*.23+ee*l*.14,i+r*.61,l*.118,r*.204,ee%2?"#34556a":"#2d4559");else l>11&&y%3&&(w(e+l*.53,i+r*.57,l*.29,r*.32,"#26313166"),w(e+l*.5,i+r*.53,l*.29,r*.32,"#c2b7a3"),w(e+l*.5,i+r*.53,l*.29,.26,"#f2eee1"));m&&r>10&&(w(e+l*.8,i+1.6,.24,r*.68,"#756456"),w(e+l*.8+.12,i+1.6,.13,r*.68,"#fff9de"),N(e+l*.78,i+2,1,"#39484899"),N(e+l*.76-.2,i+1.7,.72,"#d8d8ca"))}}for(let[e,[i,l]]of o.trees.entries()){if(i<H-10||i>A+10||l<E-10||l>z+10)continue;let r=1.86+.6*ve(e*19);if(N(i+3,l+3,r*1.18,"#17202677"),m&&o.id===4)for(let v=0;v<8;v++){let y=ze*v/8+.9*e;t.beginPath(),t.ellipse(i+.59*r*Re(y),l+.59*r*ve(y),r*.83,r*.235,y,0,ze),t.fillStyle=["#345332","#45652c","#577735","#789346"][v%4],t.fill()}else N(i,l,r,"#345430");N(i-.34,l-.38,r*.59,"#738d42")}if(o.id===4&&S>.37){for(let[e,i]of o.stands)w(e+2,i+2,6,5,"#71542d77"),w(e-2,i-2,5,5,"#e8d3ac"),w(e-2,i-2,5,3,"#4aa5a3");for(let[e,[i,l]]of o.parasols.entries())w(i-1.4,l+1.5,1,2.1,"#fffae3"),w(i+.25,l+1.5,1,2.1,"#fff9e9"),N(i+1.5,l+1.5,1.72,"#663f2e7d"),N(i,l,1.79,["#dc6a38","#3c8d8a","#faf3de","#eab047"][e%4]),N(i-.4,l-.43,.74,"#ffffff69")}for(let{outline:e,rect:[i,l,r,v]}of o.glass){t.save();let y=t.createRadialGradient(i+r*.33,l+v*.26,0,i+r*.48,l+v*.5,r*.6);y.addColorStop(0,"#e4ffff99"),y.addColorStop(.29,"#9eeeff20"),y.addColorStop(.77,"#08739249"),y.addColorStop(1,"#052d41a3"),t.fillStyle=y,t.fill(e),t.clip(e);for(let Y=0;Y<12;Y++){let K=Y*Te/6;s(oe([[i+r*.5,l+v*.5],[i+r*(.5+Re(K)),l+v*(.5+ve(K))]]),"#c8ffff7a",.55)}for(let Y of[.29,.48,.68,.87])t.save(),t.translate(i+r*.5,l+v*.5),t.scale(Y,Y),t.translate(-i-r*.5,-l-v*.5),s(e,"#cffaff73",1.15),t.restore();t.restore(),s(e,"#bededf",1.95)}}for(let o of j)s(o,"#112630ba",$(7,2.9/S)),s(o,"#aec3c3",$(4.4,1.5/S)),s(o,"#475f64",2.16,[.7,1.4]);t.save(),t.translate(6.8,8.7);for(let o of h)s(o,"#04142564",8);s(g,"#07142194",24),t.restore();for(let o of h)s(o,"#bec1b6",$(6.3,1.6/S));for(let o of h)s(o,"#4f5555",$(4.9,.88/S));if(s(g,"#d4d1bc",$(21.2,4.1/S)),s(g,"#474e51",$(18.6,3/S)),s(g,"#dfded4",10.2,[3,5]),s(g,"#484e50",9.4),s(g,"#a29e8c",1.54),s(g,"#ede0b7",.57),J){let o=$(.4,ie(1,1.5-S*.94));t.globalAlpha=o,s(g,"#f8b34c",$(1.22,2.1/S));for(let b of j)s(b,"#84e4fc",$(1.28,1.85/S),[$(4,4.8/S),$(3,3/S)]);t.globalAlpha=1}t.setLineDash([]),S>1.3&&(t.save(),t.globalAlpha=ie(.89,(S-1.3)*.29),t.scale(.22,.22),w(H/.22,E/.22,(A-H)/.22,(z-E)/.22,O),t.restore())}}var Ee=`#sheet.av-sheet,dialog.es-dialog.av-sheet{width:min(1550px,96vw);max-width:96vw;max-height:95dvh;background:#fafcf9;color:#143b38;border:0;padding:0}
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
@media(max-height:490px){.av-sheet .av-atlas .av-label{min-height:22px;padding:5px 7px;font-size:11px}.av-sheet .av-label:after{display:none}}`;var qe=["#076650","#4566af","#00808d","#b74b30","#7654ad","#bb6826"],de=(a,c,g)=>Math.max(c,Math.min(g,a)),ue=({x:a,z:c})=>[a,c],pe=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]);function Ge(a,c){let g=c.basis[a.id],h=([u,M])=>{if(!g)return[u,M];let[F,V,T]=g;return F.map((C,O)=>C+(V[O]-C)*u+(T[O]-C)*M)},j=([u,M,F,V])=>[[u-F,M-V],[u+F,M-V],[u+F,M+V],[u-F,M+V]].map(h);return{...a,center:h(a.center),color:qe[a.id+1],roads:a.roads.map(u=>({...u,p:u.p.map(h)})),parks:a.parks?.map(j)||[],lots:a.lots.map(j),heights:a.lots.map(u=>u[4]),trees:a.trees.map(h),walks:a.walks?.map(u=>u.map(h))||[],domes:a.domes?.map(u=>u.p.map(h))||[],labels:a.labels.map(u=>({...u,q:h(ue(u))})),blocks:g?[j([-108,-80,88,76]),j([108,-80,88,76]),j([0,-26,34,30])]:a.id===4?[j([824,250,508,140])]:[j([0,0,116,116])]}}function st(a,{atlas:c,worlds:g,sites:h},{openCity:j,openSite:u,position:M,routeToStop:F}){if(!document.getElementById("av-cartography")){let n=document.createElement("style");n.id="av-cartography",n.textContent=Ee,document.head.append(n)}let V=g.map(n=>Ge(n,c)),T=Le(V,c),C=(n,k,q,B="")=>{let Q=document.createElement(k);return Q.className=q,Q.textContent=B,n.append(Q),Q},O=(n,k,q,B,Q)=>{let se=C(n,"button",k,q);return se.type="button",se.onclick=B,Q&&(se.title=Q,se.setAttribute("aria-label",Q)),se},t=C(a,"div","av-atlas"),S=C(t,"div","av-bar"),H=C(S,"select","av-place");H.setAttribute("aria-label","Focus on a city"),H.add(new Option("All cities",""));let E=C(t,"div","av-field"),A=C(E,"canvas","av-chart");A.tabIndex=0,A.setAttribute("aria-label","World map. Drag to pan, use the wheel or pinch to zoom. Choose a city for its street map.");let z=A.getContext("2d",{alpha:!1}),J=new Image,W=C(E,"div","av-scale");C(E,"div","av-north","N");let w=C(E,"div","av-controls"),N=C(t,"div","av-key"),s=["#eaa63c","#3fa6c6","#576c72"];for(let[n,k]of["Meridian Circuit \xB7 "+(c.length/1e3).toFixed(1)+" km","Space Lev","Streets"].entries())C(N,"span","av-line",k).style.setProperty("--line",s[n]);let x=C(N,"a","","\xA9 OpenStreetMap contributors");x.href="https://www.openstreetmap.org/copyright",x.target="_blank",x.rel="noopener noreferrer";let f=0,d=0,m=1,o=1,b=0,R=0,e=1,i=0,l,r=[],v=!1,y=([n,k])=>[f/2+(n-b)*o,d/2+(k-R)*o],Y=([n,k])=>[b+(n-f/2)/o,R+(k-d/2)/o];function K(){i||(i=requestAnimationFrame(We))}function D(){b=de(b,-1648,1648),R=de(R,-1648,1648),K()}function U(n,k){let[q,B]=Y(n);if(o=de(o*k,e,12),b=q-(n[0]-f/2)/o,R=B-(n[1]-d/2)/o,o===e)return ee();D()}let X=O(S,"av-open","",()=>j(l.id)),te=C(S,"span","av-tip","Select a city to see its streets and properties");function ee(n){if(l=n,H.value=n?String(n.id):"",X.hidden=!n,te.hidden=!!n,n){let k=h.filter(Q=>Q.zone===n.id).length;X.textContent="Browse "+k+" spaces \u2192",[b,R]=n.center;let[q,B]=n.id===4?[1120,590]:n.id<0?[278,278]:n.id%2?[442,262]:[262,442];o=Math.max(e,Math.min((f-30)/q,(d-44)/B))}else b=50,R=-10,o=e;K()}H.onchange=()=>ee(V.find(n=>String(n.id)===H.value));for(let n of V)H.add(new Option(n.name,n.id)),(n.btn=O(E,"av-label",n.name,()=>ee(n))).style.setProperty("--dot",n.color);let Ue=(c.subwayStops||[]).map(n=>{let k=O(E,"av-terminal","T",()=>{F?F(n.id):window.open("/astroverse/play/?subway="+(n.id?"marisol":"junction")+"&mode=route","_blank","noopener")},"Walking route to Tideway \xB7 "+(n.id?"El Alba Club":"Mira Bay"));return k.hidden=!0,{marker:k,stop:n}}),ce=!0,Ae=O(S,"av-routes","Routes",()=>{ce=!ce,Ae.setAttribute("aria-pressed",String(ce)),K()},"Highlight routes");Ae.setAttribute("aria-pressed","true"),O(S,"av-fit","Fit world",()=>ee()),O(w,"","+",()=>U([f/2,d/2],1.6),"Zoom in"),O(w,"","\u2212",()=>U([f/2,d/2],1/1.6),"Zoom out");let Pe=new ResizeObserver(()=>{let n=E.clientWidth,k=E.clientHeight;if(!n||!k)return;let q=!f||o===e;f=n,d=k,m=Math.min(devicePixelRatio||1,2),A.width=f*m,A.height=d*m,e=Math.max(.01,Math.min((f-68)/2830,(d-55)/2790)),q?ee(l):(o=Math.max(o,e),K())});Pe.observe(E),J.onload=K,J.src="/astroverse/estates/data/relief.webp";function re([n,k],q,B){z.beginPath(),z.arc(n,k,q,0,Math.PI*2),z.fillStyle=B,z.fill()}function fe(n,k,q,B,Q){z.font="bold "+B+"px Inter,Segoe UI,sans-serif",z.textAlign="center",z.lineWidth=3.3,z.strokeStyle="#061926df",z.strokeText(n,k,q),z.fillStyle=Q,z.fillText(n,k,q)}function We(){if(i=0,!f)return;let{radius:n}=c;z.setTransform(o*m,0,0,o*m,(f/2-o*b)*m,(d/2-o*R)*m),z.fillStyle="#062036",z.fillRect(b-f/o,R-d/o,2*f/o,2*d/o),J.naturalWidth&&(z.imageSmoothingQuality=o<.6?"medium":"low",z.drawImage(J,-n,-n,2*n,2*n));let[k,q]=Y([0,0]),[B,Q]=Y([f,d]);if(T(z,o,k,q,B,Q,ce),z.setTransform(m,0,0,m,0,0),z.setLineDash([]),o>.39&&o<2.4)for(let I of c.landmarks||[]){let[L,G]=y(ue(I));V.some(Z=>pe(y(Z.center),[L,G])<128)||fe(I.title,L,G,10,"#ffeac9")}if(ce&&o>.58)for(let I of c.trailheads||[]){let[L,G]=y(ue(I));L<1||L>f||G<1||G>d||(re([L,G],5.5,"#062a28"),re([L,G],3.5,"#c2f6ad"),fe(I.name+" \xB7 Trail",L,G-11,11,"#dbffc3"))}for(let{stop:I,marker:L}of Ue){let[G,Z]=y(ue(I));L.hidden=o<.74||G<12||G>f-12||Z<12||Z>d-12,L.hidden||(L.style.left=G+"px",L.style.top=Z+"px")}for(let I of V){let[L,G]=y(I.center);if(I.btn.hidden=o>.53||!!l&&I===l,!I.btn.hidden){let Z=I.half||(I.half=I.btn.offsetWidth/2+4);I.btn.style.left=de(L,Z,f-Z)+"px";let me=I.id===0||I.id===1?-1:1,ye=Math.min(80,16+(I.id===4?179:155)*o);I.btn.style.top=de(G+me*ye,18,d-18)+"px",I.btn.classList.toggle("av-above",me<0),(L<0||L>f||G<0||G>d)&&(I.btn.hidden=!0)}if(o>.53)for(let Z of I.labels){if(Z.kind==="subway"||!["area","rail","transfer"].includes(Z.kind)&&o<2.3)continue;let[me,ye]=y(Z.q);fe(Z.label,me,ye,Z.kind==="area"?13:11,"#fffdf2")}}if(r=[],o>.5)for(let I of h){let L=y(ue(I.entry));if(L[0]<0||L[0]>f||L[1]<0||L[1]>d)continue;let G=de(o*3,3,6);re(L,G+2.65,"#081c2eab"),re(L,G+1.6,"white"),re(L,G,qe[I.zone+1]),o>=3.8&&fe(I.id,L[0],L[1]-10,11,"#fffdeb"),r.push({q:L,s:I})}if(M){let I=y(M);re(I,11,"#125aff42"),re(I,7,"white"),re(I,5,"#1157e0"),fe("You",I[0],I[1]-12,12,"#ffffff")}let se=[1,2,5,10,20,25,50,100,200,250,500,1e3].filter(I=>I*o<Math.min(f*.25,105)).at(-1)||1;W.style.width=se*o+"px",W.textContent=se===1e3?"1 km":se+" m"}let le=new Map,he=n=>{let k=A.getBoundingClientRect();return[n.clientX-k.left,n.clientY-k.top]},je=n=>r.filter(k=>pe(k.q,n)<12).sort((k,q)=>pe(k.q,n)-pe(q.q,n))[0];A.onwheel=n=>{n.preventDefault(),U(he(n),Math.exp(-de(n.deltaY,-250,250)*.003))},A.ondblclick=n=>U(he(n),1.8);let we;return A.onpointerdown=n=>{n.button===0&&(A.setPointerCapture(n.pointerId),we=he(n),le.set(n.pointerId,we),v=le.size>1)},A.onpointermove=n=>{let k=le.get(n.pointerId),q=he(n);if(!k){let B=je(q);A.style.cursor=B?"pointer":"grab",A.title=B?B.s.id+" \xB7 "+B.s.title:"";return}if(!(!v&&pe(q,we)<4))if(v=!0,le.set(n.pointerId,q),le.size===2){let B=[...le.values()].find(Q=>Q!==q);U(B,pe(q,B)/Math.max(1,pe(k,B)))}else b+=(k[0]-q[0])/o,R+=(k[1]-q[1])/o,D()},A.onpointerup=n=>{if(!le.delete(n.pointerId)||v)return;let k=je(he(n));k&&u(k.s)},A.onlostpointercapture=A.onpointercancel=n=>le.delete(n.pointerId),A.onkeydown=n=>{if(n.key==="Home")ee();else if(["+","=","-"].includes(n.key))U([f/2,d/2],n.key==="-"?.64:1.55);else if(n.key.startsWith("Arrow"))b+=({ArrowLeft:-60,ArrowRight:60}[n.key]||0)/o,R+=({ArrowUp:-60,ArrowDown:60}[n.key]||0)/o,D();else return;n.preventDefault(),n.stopPropagation()},()=>{Pe.disconnect(),cancelAnimationFrame(i),J.onload=null}}var ne=a=>p(a,"div","es-row");function dt({client:a,run:c,screen:g,pick:h,go:j,dialog:u,state:M,addressIndex:F,home:V,onAccount:T,jobs:C,standalone:O}){function t(s){let x=g(s,"mine",!0);if(x)return p(x,"div","es-kicker",a.local?"DEVICE CAREER":"RESIDENT SERVICES"),p(x,"h1","",s),x}let S=()=>a.info?.economy,H=()=>O?T():A();function E(s,x=!1){if(!a.connected)return A();let f=t(x?"Create an account":"Resident sign in");if(!f)return;p(f,"p","","Sign in on any device to use the same credits, cars, property and weekly jobs. Your guest save stays separate. In public areas of the game, you join other residents automatically. Turn off Shared world in Settings to play solo."),x&&p(f,"p","es-small","New accounts start with 1,800 credits and no car. Save your ID and password. There is no email recovery.");let d=p(f,"form","es-form"),m=Se(d,"Player ID","input","text"),o=Se(d,"Password \xB7 at least 12 characters","input","password");m.required=o.required=!0,m.autocomplete="username",o.minLength=12,o.maxLength=72,m.name="player",m.placeholder="e.g. sky_pilot",m.autocapitalize="none",m.spellcheck=!1,m.maxLength=24,o.name="password",x&&p(d,"small","es-small","Start with a letter. Use 4\u201324 letters, numbers or underscores."),o.autocomplete=x?"new-password":"current-password";let b=ne(d);P(b,x?"Create account":"Sign in",null,"primary").type="submit",P(b,x?"Already registered?":"Create account",()=>E(s,!x)),d.onsubmit=R=>{R.preventDefault();let e={player:m.value,password:o.value};o.value="",c(()=>a.refresh(x?"/register":"/login",e),()=>s?h(s):H())}}function A(){let s=t(a.local?"My device career":"My account");if(!s)return;let x=a.info;if(!x){P(s,"Reconnect",()=>c(()=>a.refresh(),A));return}x.player&&p(s,"p","es-small","Signed in as "+x.player),p(s,"h2","",_(S().balance)),p(s,"p","",a.local?"Jobs, cars and home upgrades save in this browser. Shared listings are tour only.":x.me.alias+" \xB7 Fictional credits have no cash value.");let f=ne(s);C&&P(f,"Find work",C,"primary"),P(f,"Car showroom",()=>W()),a.local&&a.connected&&P(f,"Resident sign in",()=>E()),a.local||P(f,"Sign out",()=>c(()=>a.refresh("/logout"),A));for(let d of x.owned)P(s,"Manage "+d.id,()=>N(F.get(d.id)));if(x.userId){P(f,"Property votes",()=>z());let d=p(s,"section","es-surface");p(d,"h2","","Council"),p(d,"p","es-small",{none:"Membership requires approval. The project owner will see your resident alias and request date.",pending:"Awaiting approval. You are not a council member yet.",approved:"Approved \xB7 Council member",declined:"Your request was declined.",revoked:"Council membership has been revoked."}[x.council]||"Membership status unavailable.").setAttribute("role","status"),x.council==="none"?P(d,"Request council approval",()=>c(()=>a.refresh("/council_apply",{confirm:!0}),A)):P(d,"Refresh council status",()=>c(()=>a.refresh(),A))}p(s,"h2","","Recent activity");for(let d of S().ledger.slice(0,15)){let m=d.kind==="firework"?"Firework \xB7 Marisol":d.kind==="flight"?"Flight conversion \xB7 "+(Ie(d.space)?.name||d.space):d.kind+" \xB7 "+(d.space??"");p(s,"p","es-small",m+"  "+(d.amount>0?"+":"")+_(d.amount)+" \xB7 "+new Date(d.at).toLocaleDateString())}x.archives?.length&&p(s,"p","es-small","Archived addresses \xB7 "+x.archives.map(d=>d.id).join(", "))}function z(s,x){c(()=>s?a.refresh("/vote",{id:s,choice:x}):a.refresh("/ballots"),f=>{if(!f?.voting)return A();let d=t("Critical State \xB7 Property votes");if(!d)return;let{since:m,now:o,ballots:b}=f.voting,R=30*864e5,e=r=>new Date(r).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}),i=ne(d);P(i,"My account",A),P(i,"Refresh votes",()=>z()),p(d,"p","","Any property holder can vote. Each resident gets one vote per question, even with several properties. You can change your vote until closing."),p(d,"p","es-small","The deciding tally includes only residents with more than 30 days of continuous ownership at closing. The community tally includes every vote. A tie leaves the proposal undecided.");let l=p(d,"section","es-surface");p(l,"h2","",m==null?"No active property":o-m>R?"Your vote counts toward the decision":"You can vote now"),p(l,"p","es-small",m==null?"Claim a home, maker space or business, or purchase a condo. The starter apartment does not qualify.":"Continuous ownership since "+e(m)+". "+(o-m<=R?"Your vote can decide questions closing after "+e(m+R)+". ":"")+"Keep at least one property active through the deadline."),b.length||p(d,"p","","No questions have been posted yet.");for(let r of b){let v=p(d,"section","es-surface");if(v.style.cssText="margin-top:16px;border-top:1px solid #8b999755;padding-top:16px;overflow-wrap:anywhere",p(v,"small","es-small",(r.closed?"Closed ":"Closes ")+e(r.closes)),p(v,"h2","",r.question),!r.closed&&m!=null){let Y=ne(v);for(let K of r.choices){let D=r.mine===K,U=P(Y,"Vote "+K,()=>z(r.id,K),D?"primary":"");U.setAttribute("aria-pressed",String(D)),U.disabled=D}}r.mine&&p(v,"p","es-small","Your vote \xB7 "+(r.mine==="yes"?"Yes":r.mine==="no"?"No":r.mine)).setAttribute("role","status");let y=r.tally;if(!r.closed)m==null&&p(v,"p","",r.choices.join(" \xB7 ")),p(v,"p","es-small","Totals appear after voting closes.");else if(y.options){p(v,"h3","",y.result);for(let Y of y.options)p(v,"p","",Y.label+" \xB7 "+Y.deciding+" deciding / "+Y.community+" total")}else p(v,"p","",y.result+" \xB7 Final deciding tally \xB7 "+y.yes+" yes / "+y.no+" no"),p(v,"p","es-small","All property holders \xB7 "+y.communityYes+" yes / "+y.communityNo+" no")}})}function J(s){let x=S();if(!(a.local||x?.jobPaidAt)||!x?.vehicles.includes(s.id)||ke(x,s.id)||x.balance<ae)return W(s.id);let f=t("Flight conversion");if(!f)return;p(f,"h2","",s.name),p(f,"p","","Install permanent flight on this car for "+_(ae)+"? Your other cars stay unchanged.");let d=p(f,"div","es-surface");p(d,"small","es-small",(a.local?"Device balance \xB7 ":"Balance \xB7 ")+_(x.balance)),p(d,"h2","",_(x.balance-ae)+" remaining"),p(f,"p","es-small",a.local?"Saved in this browser. Device upgrades stay separate from your account.":"Your upgrade follows this car across devices.");let m=ne(f),o={id:s.id,price:ae,confirm:!0,revision:x.revision};P(m,"Confirm "+_(ae),()=>c(()=>a.refresh("/flight",o),()=>W(s.id)),"primary"),P(m,"Cancel",()=>W(s.id))}function W(s,x=!1){let f=t("Car showroom");if(!f)return;let d=S();if(!d){P(f,"Reconnect",()=>c(()=>a.refresh(),W));return}let m=Math.max(0,be[0].price-d.balance);p(f,"h2","",_(d.balance)+" available"),p(f,"p","",d.vehicles.length?"Select an owned model to drive.":"Your first car starts at "+_(be[0].price)+". "+(m?"Earn "+_(m)+" more. ":"")+"Walk, ride Space Lev or take a shift at the desk."),p(f,"p","es-small",a.local||d.jobPaidAt?"Fly package \xB7 "+_(ae)+" per car. Buy it here or in the garage. Press V to fly or land.":"Flight conversions are exclusive to device careers. Resident credits and cars stay on your account.");let o=ne(f);C&&P(o,d.shift?"Continue shift":"Find work",C,"primary"),M.driving&&p(f,"p","es-small","Park and step out to switch cars.");let b=p(o,"a","es-link","Garage & fly package \u2197");b.href="/astroverse/estates/?page=garage",b.target="_blank",b.rel="noopener";let R=p(f,"div","fm-cars");for(let e of be){let i=p(R,"section","fm-car");i.dataset.model=e.id,s===e.id&&requestAnimationFrame(()=>{i.isConnected&&(i.tabIndex=-1,i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest"}))});let l=d.vehicles.includes(e.id),r=p(i,"div");p(r,"strong","",e.name),p(r,"small","",e.tier+" \xB7 "+_(e.price));let v=()=>{M.selectOwned?.(e.id),u.close()};if(l)M.selectOwned&&!M.driving?P(i,"Select car",v,"primary"):p(i,"b","","Owned"),(a.local||d.jobPaidAt)&&(ke(d,e.id)?p(r,"small","","Flight conversion installed"):d.balance<ae?p(r,"small","","Flight conversion \xB7 Need "+_(ae-d.balance)+" more"):P(i,"Flight conversion \xB7 "+_(ae),()=>J(e)));else if(d.balance<e.price)p(i,"span","","Need "+_(e.price-d.balance));else if(s===e.id&&x){let y=ne(i);P(y,"Confirm "+_(e.price),()=>c(()=>a.refresh("/vehicle",{id:e.id,price:e.price,confirm:!0}),()=>{M.selectOwned?.(e.id),W()}),"primary"),P(y,"Cancel",()=>W())}else P(i,"Buy "+_(e.price),()=>W(e.id,!0))}}function w(s){if(a.local)return E(s);let x=t((s.price?"Buy ":"Claim ")+s.id);if(!x)return;let f=s.price||0,d=crypto.randomUUID();p(x,"h2","",s.title),p(x,"p","",s.price?"Refundable deposit \xB7 "+_(f)+" from your "+_(S().balance)+" wallet.":"One free space of this type per account."),p(x,"p","","Check in at least once every 30 days. Inactive spaces reopen, the claim is archived and any business deposit is returned.");let m=ne(x);f>S().balance?P(m,"Find work",C,"primary"):P(m,f?"Confirm "+_(f):"Confirm free claim",()=>c(()=>a.refresh(s.price?"/purchase":"/claim",{id:s.id,requestId:d,...s.price?{price:s.price,confirm:!0}:{}}),()=>N(s)),"primary"),P(m,"Cancel",()=>h(s))}function N(s,x=!1){let f=a.own(s.id);if(!f)return h(s);let d=t(s.id+" \xB7 "+s.title);if(!d)return;let m=b=>a.refresh("/"+b,{id:f.id,claimId:f.claimId,revision:f.revision,confirm:!0});p(d,"p","","Check in by "+new Date(f.expiresAt).toLocaleString()+" to renew for 30 days.");let o=ne(d);x===!0?(p(d,"p","",f.deposit?"Release for a refund of "+_(f.deposit)+"?":"Release this address? It will reopen to other residents."),P(o,"Confirm release",()=>c(()=>m("release"),()=>h(s))),P(o,"Keep space",()=>N(s))):(P(o,"Check in",()=>c(()=>m("activity"),()=>N(s)),"primary"),P(o,"Visit",()=>j(s,!0)),P(o,"Release space",()=>N(s,!0)))}return{auth:E,account:A,claim:w,manage:N,dealer:W,view:h}}var Je=[["Creative","Design & making"],["SaaS","Software studios"],["Art","Illustration & installations"],["Games","Playable worlds"],["Open Source","Code & collaboration"],["Photography","Photo & film"],["Music","Sound & audio"],["Education","Learning projects"],["Productivity","Everyday tools"],["Experiments","Unusual ideas"]],Fe=Je.map(a=>a[0]),Ne={"Arcade Row":[3,9,6],"Workshop Quarter":[4,7,1],"Gallery Walk":[2,5,6],"Studio Lane":[0,1,8,9]},Ye={Relaxing:[5,6,2],Collecting:[2,3,7],Creating:[0,3,4,9],Decorating:[0,2,5]},Ke=[[1,8,4],[5,2,7],[3,6,9],[0,8,7]];function Oe(a){let c=Ne[a.type]||Ne[a.district];if(c)return c.map(h=>Fe[h]);let g=Ye[a.purpose]||Ye.Creating;return[...new Set([g[a.seed%g.length],...(Ke[a.region]||[]).slice(0,2)])].map(h=>Fe[h])}var ct=(a,c,g)=>!g||(c?.projectCategory?c.projectCategory===g:Oe(a).includes(g));function Ce(a){return String(a||"").toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim()}function Qe(a,c){return Ce([a.id,a.title,a.type,a.category,a.district,a.street,a.world,a.architecture,a.size,a.mood,a.purpose,a.kind,a.design?.centerpiece,a.design?.features?.join(" "),c?.projectCategory||Oe(a).join(" "),c?.projectTitle,c?.projectTags?.join(" "),c?.owner].filter(Boolean).join(" "))}var ft=(a,c,g)=>{let h=Ce(g);if(!h)return!0;let j=h.match(/^(ar|gw|sl|wq|od|sc|mr|fs|b) ?(\d{2})$/);if(j)return a.id===j[1].toUpperCase()+"-"+j[2];let u=Qe(a,c);return Ce(a.id).replaceAll(" ","").startsWith(h.replaceAll(" ",""))||h.split(" ").every(M=>u.includes(M))};function xt(a,{job:c,shift:g,now:h,send:j}){let u=[],M=g.board,[F,V,T]={"mail-sort":["Letter","Stamp the envelopes from 1 to 9 for the morning post.","Dispatch mail"],"signal-board":["Signal","Clear the signals in ascending order, starting with 1.","Clear line"],"runway-control":["Flight","Line up flights 1 through 9 in departure order.","Clear for takeoff"]}[c.id],C=p(a,"div","desk-board "+c.id);p(C,"p","",V);let O=p(C,"div","desk-meter"),t=p(C,"span","desk-tip");t.setAttribute("role","status");let S=p(C,"div","desk-tiles"),H=p(C,"div","desk-actions"),E=P(H,"Undo",()=>{u.length&&u.pop(),W()}),A=P(H,T,()=>{u.length===9&&j({token:g.token,index:g.index,kind:"desk",answer:[...u]})},"primary solid"),z=performance.now()+Math.max(0,c.steps[g.index].minMs-(h-g.stepAt)),J=M.map((w,N)=>{let s=P(S,"",()=>{if(!u.includes(N)){if(w!==u.length){t.textContent="Next up is "+(u.length+1)+".",s.classList.add("miss"),setTimeout(()=>s.classList.remove("miss"),400);return}u.push(N),W()}});return s.setAttribute("aria-label",F+" "+(w+1)),s.dataset.tile=String(w+1),p(s,"small","",F),p(s,"b","",String(w+1).padStart(2,"0")),s});function W(){let w=performance.now()<z;t.textContent=u.length===9?w?"Verifying route\u2026":"All nine in order. Ready to send.":"Next up is "+(u.length+1)+" of 9.";for(let[N,s]of J.entries())s.setAttribute("aria-pressed",String(u.includes(N)));O.style.setProperty("--complete",100*u.length/9+"%"),A.disabled=u.length!==9||w,E.disabled=!u.length,w&&u.length===9&&setTimeout(()=>C.isConnected&&W(),Math.ceil(z-performance.now()+20))}W()}export{p as a,P as b,Se as c,$e as d,Fe as e,Oe as f,ct as g,Ce as h,ft as i,xt as j,st as k,dt as l};
