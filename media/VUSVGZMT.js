import{T as Se,U as Pe,V as Ce,W as Re,X as ke,Y as We,Z as Ae,aa as De}from"./STNO3GCW.js";import"./MWQEID7I.js";import{a as Ee}from"./LNGNHCPS.js";import"./662R27RR.js";import"./RJYUCOAN.js";import{B as X,Ba as ve,C as q,Ea as ye,Ha as Me,Ia as Te,L as W,N as pe,O as ue,P as Z,Q as me,R as fe,U as ae,a as se,b as te,ca as he,e as le,fa as ge,ga as re,ha as xe,j as Q,m as ce,pa as ie,qa as be,r as I,u as oe,v as de,va as we,y as ne}from"./LHZ53BXO.js";import"./LZ6WYGAM.js";var Y=class d extends W{constructor(s,t={}){super(s),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Z;let p=this,o=t.color!==void 0?new X(t.color):new X(8355711),v=t.textureWidth||512,u=t.textureHeight||512,A=t.clipBias||0,x=t.shader||d.ReflectorShader,L=t.multisample!==void 0?t.multisample:4,r=new he,n=new I,b=new I,D=new I,y=new ne,T=new I(0,0,-1),a=new oe,S=new I,B=new I,C=new oe,P=new ne,m=this.camera,z=new de(v,u,{samples:L,type:Q}),E=new ue({name:x.name!==void 0?x.name:"unspecified",uniforms:pe.clone(x.uniforms),fragmentShader:x.fragmentShader,vertexShader:x.vertexShader});E.uniforms.tDiffuse.value=z.texture,E.uniforms.color.value=o,E.uniforms.textureMatrix.value=P,this.material=E,this.onBeforeRender=function(l,O,U){if(b.setFromMatrixPosition(p.matrixWorld),D.setFromMatrixPosition(U.matrixWorld),y.extractRotation(p.matrixWorld),n.set(0,0,1),n.applyMatrix4(y),S.subVectors(b,D),S.dot(n)>0===!0&&this.forceUpdate===!1)return;S.reflect(n).negate(),S.add(b),y.extractRotation(U.matrixWorld),T.set(0,0,-1),T.applyMatrix4(y),T.add(D),B.subVectors(b,T),B.reflect(n).negate(),B.add(b),m.position.copy(S),m.up.set(0,1,0),m.up.applyMatrix4(y),m.up.reflect(n),m.lookAt(B),m.far=U.far,m.updateMatrixWorld(),m.projectionMatrix.copy(U.projectionMatrix),P.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),P.multiply(m.projectionMatrix),P.multiply(m.matrixWorldInverse),P.multiply(p.matrixWorld),r.setFromNormalAndCoplanarPoint(n,b),r.applyMatrix4(m.matrixWorldInverse),a.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let f=m.projectionMatrix;C.x=(Math.sign(a.x)+f.elements[8])/f.elements[0],C.y=(Math.sign(a.y)+f.elements[9])/f.elements[5],C.z=-1,C.w=(1+f.elements[10])/f.elements[14],a.multiplyScalar(2/a.dot(C)),f.elements[2]=a.x,f.elements[6]=a.y,f.elements[10]=a.z+1-A,f.elements[14]=a.w,p.visible=!1;let F=l.getRenderTarget(),_=l.xr.enabled,V=l.shadowMap.autoUpdate;l.xr.enabled=!1,l.shadowMap.autoUpdate=!1,l.setRenderTarget(z),l.state.buffers.depth.setMask(!0),l.autoClear===!1&&l.clear(),l.render(O,m),l.xr.enabled=_,l.shadowMap.autoUpdate=V,l.setRenderTarget(F);let N=U.viewport;N!==void 0&&l.state.viewport(N),p.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return z},this.dispose=function(){z.dispose(),p.material.dispose()}}};Y.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ue=`body{--panel:clamp(365px,30vw,505px);height:100dvh;background:#111524}
#bay{position:absolute;inset:0 var(--panel) 0 0;isolation:isolate}
#bay canvas{width:100%;height:100%;touch-action:none;cursor:grab;outline-offset:-5px}
#bay canvas:active{cursor:grabbing}
#customPanel{width:var(--panel);background:linear-gradient(150deg,#281c35,#111525 55%,#142134);scroll-padding-bottom:80px}
#garageLight{padding-bottom:3px}
#showHint{padding:7px 12px;border-radius:22px;background:#12122191;font-size:12px;left:18px;bottom:18px}
#savedMotor{position:absolute;left:20px;top:20px;padding:8px 13px;border:1px solid #ffffff33;background:#151326d9;border-radius:22px;font:600 13px/1.3 Space;color:#c3ffdf;pointer-events:none}
#savedMotor:empty{display:none}
#savedMotor.warning{color:#fdd8b7}
#vehicleList button{min-height:46px}
@media(max-width:759px),(max-aspect-ratio:99/100){
  #bay{inset:0 0 53%}
  #customPanel{width:100%;height:53%;border-radius:0}
  #vehicleList button{min-height:48px}
  #customPanel .toggles button,#customPanel .segments button{min-height:39px}
  #customPanel button{touch-action:pan-y}
  #customPanel .customBottom{padding-bottom:10px}
  #done{min-height:42px}
}
@media(max-width:360px){
 #customPanel{padding-inline:12px}
 #customPanel .chips{gap:5px}
 #vehicleList button{font-size:11px}
 #customPanel .toggles,#customPanel .segments{gap:3px}
 #customPanel .toggles button,#customPanel .segments button{font-size:11px;padding-inline:0;gap:4px}
}
@media(max-height:450px) and (orientation:landscape) and (min-width:560px){
  body{--panel:clamp(290px,43vw,332px)}
  #bay{inset:0 var(--panel) 0 0}
  #customPanel{width:var(--panel);inset:0 0 0 auto;height:100%;padding-inline:14px;border-radius:0}
  #customPanel .chips{gap:5px}
  #customPanel .chips>*{width:24px}
  #customPanel .toggles button,#customPanel .segments button{font-size:11px;gap:4px;padding-inline:0}
  #showHint{display:none}
}
`;var H=d=>document.getElementById(d),Fe=(d,s,t)=>Math.min(t,Math.max(s,d)),Ge={sunset:["#282949","#ffa887","#ffdfaf",.22],noon:["#5b8197","#bfdbe3","#fffbf0",0],blue:["#24294d","#a495e6","#ff9894",.58],night:["#111229","#343976","#45b9cd",.88]},ze=(d,s,t,p=1)=>new W(new be(d,s,192),new q({color:t,transparent:!0,opacity:p,depthWrite:!1,side:te}));function _e(){let d=document.createElement("div");d.id="bay",document.body.prepend(d);let s=new Te({antialias:!0,alpha:!1,powerPreference:"low-power"});s.setPixelRatio(Math.min(2,devicePixelRatio)),s.toneMapping=le,s.toneMappingExposure=.96;let t=s.domElement;t.setAttribute("aria-label","Vehicle preview. Drag to orbit. Arrow keys to turn, plus or minus to zoom."),t.tabIndex=0,d.append(t);let p=document.createElement("output");p.id="savedMotor",p.setAttribute("role","status"),d.append(p);let o=new ae,v=new Z(33,1,.055,90),u=Se();o.add(u.root);let A=new Me(s),x=new Ee,L=A.fromScene(x,.025);o.environment=L.texture,o.environmentIntensity=.9,x.dispose(),A.dispose();let r=document.createElement("canvas");r.width=2048,r.height=512;let n=r.getContext("2d"),b=new ge(r);b.colorSpace=ce,o.userData.sky={map:{value:b}};let D=new W(new xe(14,14,14,192,1,!0),new q({side:se,map:b,toneMapped:!1}));D.position.y=6.98,o.add(D);let y=new W(new re(14.1,64),new q({color:2503500}));y.rotation.x=Math.PI/2,y.position.y=13.98,o.add(y);let T=new W(new ie(80,80),new we({color:3158850,roughness:.45,metalness:.42}));T.rotation.x=-Math.PI/2,T.position.y=-.008,o.add(T);let a=new Y(new re(13.97,144),{clipBias:4e-4,color:10855856,textureWidth:512,textureHeight:384,multisample:0});a.material.transparent=!0,a.material.depthWrite=!1,a.material.uniforms.strength={value:.14},a.material.fragmentShader=`uniform float strength;
`+a.material.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
 gl_FragColor.a=strength;`),a.renderOrder=-5,a.rotation.x=-Math.PI/2,o.add(a);let S=(e,c,h,w,g)=>{let i=ze(e,c,w,g);return i.rotation.x=-Math.PI/2,i.position.y=h,o.add(i),i.renderOrder=-2,i};S(2.82,2.847,.003,658455,.94);let B=S(2.88,2.894,.003,11649998,.81);S(3.01,3.015,.003,10992859,.42);let C=new ve(15724543,9930393,1.17);o.add(C);let P=(e,c,h,w,g)=>{let i=new ye(w,g);return i.position.set(e,c,h),o.add(i),i},m=P(-2.3,3,-2.8,16772061,2.2);P(-2.5,2.5,4,10211327,1.5);let z=P(4,1,0,16759695,1.95),E=new fe(256,{type:Q}),l=new me(.05,60,E);l.position.y=1.15;let O=new ae,U=D.clone();O.add(U,y.clone());let M=(e,c,h,w,g,i,k)=>{let G=new W(new ie(w,g),new q({color:new X(i).multiplyScalar(k),side:te,toneMapped:!1}));G.position.set(e,c,h),G.lookAt(0,1,0),O.add(G)};M(-4,3,0,11,2.9,"#111422",.84),M(4,2.2,0,8,2.6,"#111827",.84),M(0,4,0,12,13,"#201e27",.84);for(let e of[-1,1])M(3.8*e,2.55,0,9,.19,"#e4eeff",1.6),M(1.72*e,3.2,0,8,.56,"#fffcf4",2.6),M(3.2*e,2.28,0,7,.059,"#fff4da",1.4),M(0,1.38,4*e,8,.12,"#fff9e8",2.5);M(.1,3.15,-2.45,4.85,.35,"#fff2df",1.9),M(0,-1,0,40,40,"#1d2230",1),u.paint.envMap=u.glass.envMap=E.texture;let f=-.895,F=.225,_=1,V=0,N="",j="";function Ie(e){let c=Ge[e.sky]||Ge.sunset,[h,w,g,i]=c;if(N!==h){N=h;let k=n.createLinearGradient(0,0,0,r.height);k.addColorStop(0,"#11172a"),k.addColorStop(.5,h),k.addColorStop(.82,w),k.addColorStop(.977,g),k.addColorStop(1,h),n.fillStyle=k,n.fillRect(0,0,r.width,r.height);for(let G=0;G<8;G++){let K=G*256+128,$=n.createLinearGradient(K-95,0,K+95,0);$.addColorStop(0,"#13223c00"),$.addColorStop(.48,"#14213223"),$.addColorStop(1,"#13223c00"),n.fillStyle=$,n.fillRect(K-95,0,190,512),n.fillStyle="#1219361c",n.fillRect(K,0,1,512)}n.fillStyle="#fff9ef",n.fillRect(0,494,2048,2),b.needsUpdate=!0,m.intensity=2.3-i*1.5,z.color.set(g),C.groundColor.set(w),B.material.color.set(g),o.environmentIntensity=.86-.21*i,l.update(s,O)}j!==e.rain&&(j=e.rain,a.material.uniforms.strength.value=j==="dry"?.025:j==="rain"?.32:.17,T.material.roughness=j==="dry"?.65:j==="rain"?.15:.36),u.customize(e),u.update({night:i,steer:-.082}),J()}function Le(){V=0;let{clientWidth:e,clientHeight:c}=d;if(e<1||c<1)return;(t.clientWidth!==e||t.clientHeight!==c||Math.abs(t.width-e*s.getPixelRatio())>1)&&s.setSize(e,c,!1);let h=e/c;v.aspect=h,v.updateProjectionMatrix();let w=Math.max(7.22,5.98/(h*.57))*_,g=w*Math.cos(F),i=["Boreal 4X","Cinder XR"].includes(u.root.name)?.82:.65;v.position.set(Math.sin(f)*g,w*Math.sin(F)+i,-Math.cos(f)*g),v.lookAt(0,i,0),s.render(o,v)}function J(){V||(V=requestAnimationFrame(Le))}function ee(e,c,h=1){f+=e,F=Fe(F+c,-.026,.985),_=Fe(_*h,.67,1.25),J()}let R;return t.onpointerdown=e=>{R||(t.setPointerCapture(e.pointerId),R=e)},t.onlostpointercapture=()=>{R=null},t.onpointermove=e=>{!R||e.pointerId!==R.pointerId||(ee((e.clientX-R.clientX)*.008,(e.clientY-R.clientY)*.006),R=e)},t.onwheel=e=>{e.preventDefault(),ee(0,0,Math.exp(e.deltaY*.001))},t.onkeydown=e=>{let c={ArrowLeft:[-.19,0],ArrowRight:[.19,0],ArrowUp:[0,.075],ArrowDown:[0,-.075],"+":[0,0,.91],"-":[0,0,1.09]}[e.key];c&&(e.preventDefault(),ee(...c))},new ResizeObserver(J).observe(d),t.ondblclick=()=>{_=1,f=-.895,F=.225,J()},{paint:Ie,status:p}}function Ze({css:d,close:s,failed:t}){d(We+Ae+Ue);let p;try{p=JSON.parse(localStorage.getItem(Pe))}catch{}let o=Ce(p?.pref||{}),{paint:v,status:u}=_e(),A=!1,x,L=De(o,(r,n)=>{Re(o,r,n),v(o),L.refresh(),clearTimeout(x);try{ke(o),A=!0,u.textContent="Saved in this browser",u.className="ok",x=setTimeout(()=>u.textContent="",2100)}catch{u.className="warning",u.textContent="Save unavailable. Check your browser storage."}});L.refresh(),H("showroom").hidden=!1,H("garageArea").textContent="Estates",H("garageReturn").textContent="Done",H("done").onclick=()=>s(A&&u.className!=="warning"?"Garage saved in this browser.":""),window.addEventListener("keydown",r=>{r.key==="Escape"&&H("done").click()}),H("bay").querySelector("canvas").addEventListener("webglcontextlost",t),v(o)}export{Ze as openEditor};
