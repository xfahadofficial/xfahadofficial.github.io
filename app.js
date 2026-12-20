
const KEY="40f265ee-5586-40f7-8aa5-6e813970c04b";
const $=id=>document.getElementById(id);
function h(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches,COARSE=matchMedia("(pointer: coarse)").matches;

const mbtn=$("mbtn"),navTabs=$("navTabs");
if(mbtn&&navTabs){
  mbtn.onclick=()=>{const o=navTabs.classList.toggle("open");mbtn.setAttribute("aria-expanded",o?"true":"false")};
  navTabs.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navTabs.classList.remove("open");mbtn.setAttribute("aria-expanded","false")}));
}

(function(){const cv=$("bg");if(!cv)return;let gl=null;
  try{gl=cv.getContext("webgl",{antialias:false,alpha:false,powerPreference:"low-power"})}catch(e){}
  function fail(){document.body.classList.add("nogl")}
  if(!gl){fail();return}
  const FS="precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;"+
  "float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}"+
  "float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}"+
  "float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*ns(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}"+
  "void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y;float tt=t*.045;"+
  "vec2 q=vec2(fbm(p*1.3+tt),fbm(p*1.3+vec2(5.2,1.3)-tt));"+
  "vec2 w=vec2(fbm(p*1.5+3.*q+vec2(1.7,9.2)+tt*1.4),fbm(p*1.5+3.*q+vec2(8.3,2.8)-tt));"+
  "float f=fbm(p*1.2+3.2*w);"+
  "vec3 c=mix(vec3(.012,.018,.014),vec3(.035,.09,.07),smoothstep(.25,.75,f));"+
  "c=mix(c,vec3(.10,.17,.05),smoothstep(.55,.95,f*f*1.7));"+
  "float rg=pow(max(1.-abs(f-.52)*2.6,0.),5.);c+=vec3(.62,.86,.18)*rg*.075;"+
  "vec2 mp=(m-.5)*vec2(r.x/r.y,1.);c+=vec3(.5,.75,.15)*.07*exp(-length(p-mp)*2.6);"+
  "c*=1.-.55*smoothstep(.35,1.1,length(p*vec2(.8,1.)));"+
  "c+=(hs(gl_FragCoord.xy+fract(t))-.5)*.022;"+
  "gl_FragColor=vec4(c,1.);}";
  function sh(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw 0;return s}
  let pg;try{pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw 0}catch(e){fail();return}
  gl.useProgram(pg);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const ap=gl.getAttribLocation(pg,"p");gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
  const uR=gl.getUniformLocation(pg,"r"),uT=gl.getUniformLocation(pg,"t"),uM=gl.getUniformLocation(pg,"m");
  let W=2,H=2,mx=.5,my=.4,tx=.5,ty=.4,raf=0,last=0;
  function size(){const s=Math.min(devicePixelRatio||1,1.5)*.55;W=Math.max(2,Math.round(innerWidth*s));H=Math.max(2,Math.round(innerHeight*s));cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
  function draw(ms){mx+=(tx-mx)*.04;my+=(ty-my)*.04;gl.uniform2f(uR,W,H);gl.uniform1f(uT,ms/1000+20);gl.uniform2f(uM,mx,my);gl.drawArrays(gl.TRIANGLES,0,3)}
  function frame(now){raf=requestAnimationFrame(frame);if(now-last<33)return;last=now;draw(now)}
  size();draw(0);let resizeTimer=0;addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{size();draw(performance.now())},120)},{passive:true});
  if(!RM){addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight},{passive:true});
  raf=requestAnimationFrame(frame);document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf)raf=requestAnimationFrame(frame)})}
})();

function place(s){const b=s.querySelector('[aria-pressed="true"]'),i=s.querySelector("i");if(!b||!i)return;i.style.width=b.offsetWidth+"px";i.style.transform="translateX("+b.offsetLeft+"px)"}
function placeAll(){document.querySelectorAll(".seg").forEach(place)}
addEventListener("resize",placeAll);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(placeAll);
function bindSeg(id,attr,fn){const s=$(id);if(!s)return;s.querySelectorAll("button").forEach(b=>b.onclick=()=>{s.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));place(s);fn(b.dataset[attr])})}

function attachTilt(el){
  if(COARSE||RM)return;
  el.addEventListener("pointermove",e=>{const b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
    el.style.setProperty("--mx",(x*100).toFixed(1)+"%");el.style.setProperty("--my",(y*100).toFixed(1)+"%");
    el.style.transform="perspective(1100px) rotateX("+((.5-y)*3.2).toFixed(2)+"deg) rotateY("+((x-.5)*3.8).toFixed(2)+"deg)";
  });
  el.addEventListener("pointerleave",()=>{el.style.transform=""});
}
document.querySelectorAll(".card").forEach(attachTilt);
document.querySelectorAll("button.cp").forEach(b=>b.onclick=async()=>{
  clearTimeout(b._copyTimer);
  try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent="Copied"}catch(e){b.textContent="Select text"}
  b._copyTimer=setTimeout(()=>b.textContent="Copy",1500);
});
