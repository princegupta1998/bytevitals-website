/**
 * WebGL "heartbeat" orb made of square pixel particles.
 * Pure WebGL, no library. Returns a cleanup function.
 */
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";

const VS = `
attribute vec3 p; attribute float r;
uniform float t,beat,scroll,aspect,psize; uniform vec2 m;
varying float vA; varying float vN;
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 perm(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 tis(vec4 r){return 1.79284291400159-.85373472095314*r;}
float sn(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
 vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;
 vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
 i=mod289(i);vec4 pp=perm(perm(perm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
 float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=pp-49.*floor(pp*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
 vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
 vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
 vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
 vec4 nm=tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=nm.x;p1*=nm.y;p2*=nm.z;p3*=nm.w;
 vec4 mm=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);mm=mm*mm;
 return 42.*dot(mm*mm,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
void main(){
 float n=sn(p*1.6+vec3(t*.18));float n2=sn(p*3.2-vec3(t*.3));
 float disp=n*.22+n2*.06+beat*.16*(.6+.4*n);
 vec3 q=p*(1.+disp);q*=1.+scroll*1.6*r;
 q=ry(t*.12+m.x*.6)*rx(.25+m.y*.4)*q;
 vN=n;vA=clamp(.35+.65*(q.z*.5+.5),0.,1.)*(1.-scroll*.85);
 vec3 pos=q*.78;pos.x+=aspect>1.?.38:.1;pos.x/=aspect;
 gl_Position=vec4(pos.xy,pos.z*.2,1.);
 gl_PointSize=psize*(1.2+q.z*.9)*(1.+beat*.4);
}`;
const FS = `precision mediump float;varying float vA;varying float vN;
void main(){vec2 c=abs(gl_PointCoord-.5);float d=max(c.x,c.y);if(d>.42)discard;float a=1.-smoothstep(.36,.42,d);
 vec3 volt=vec3(.24,.29,1.),lil=vec3(.76,.75,1.),pul=vec3(1.,.31,.48);
 vec3 col=mix(volt,lil,smoothstep(-.3,.4,vN));col=mix(col,pul,smoothstep(.35,.7,vN));
 gl_FragColor=vec4(col,a*vA);}`;

/** Returns a cleanup function, or null when the orb can't run well (the static background stays). */
export function startOrb(canvas: HTMLCanvasElement, hero: HTMLElement, ScrollTrigger: typeof ST): (() => void) | null {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  // Skip on software rendering (no GPU acceleration): drawing 15,000 particles on the CPU would make the page sluggish.
  const dbg = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return null;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VS), fs = compile(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return null;
  const pr = gl.createProgram()!;
  gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); gl.useProgram(pr);

  const N = window.innerWidth < 1100 ? 9000 : 15000;
  const pos = new Float32Array(N * 3), rnd = new Float32Array(N), g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = g * i;
    pos[i * 3] = Math.cos(th) * r; pos[i * 3 + 1] = y; pos[i * 3 + 2] = Math.sin(th) * r; rnd[i] = Math.random();
  }
  const buf = (d: Float32Array, name: string, size: number) => {
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0);
  };
  buf(pos, "p", 3); buf(rnd, "r", 1);
  const U: Record<string, WebGLUniformLocation | null> = {};
  ["t", "beat", "scroll", "aspect", "psize", "m"].forEach((k) => (U[k] = gl.getUniformLocation(pr, k)));
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

  const st = { scroll: 0, mx: 0, my: 0, tx: 0, ty: 0, run: true, dpr: Math.min(window.devicePixelRatio || 1, 2) };
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = w * st.dpr; canvas.height = h * st.dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(U.aspect, w / h); gl.uniform1f(U.psize, 2.6 * st.dpr);
  };
  size();
  const onMove = (e: MouseEvent) => { st.tx = e.clientX / window.innerWidth - 0.5; st.ty = e.clientY / window.innerHeight - 0.5; };
  window.addEventListener("resize", size);
  window.addEventListener("mousemove", onMove);
  const hb = (t: number) => { const p = (t % 1.4) / 1.4; return Math.exp(-Math.pow((p - 0.08) / 0.035, 2)) + 0.6 * Math.exp(-Math.pow((p - 0.24) / 0.04, 2)); };
  let raf = 0;
  const frame = (ms: number) => {
    raf = requestAnimationFrame(frame);
    if (!st.run || document.hidden) return;
    const t = ms / 1000;
    st.mx += (st.tx - st.mx) * 0.05; st.my += (st.ty - st.my) * 0.05;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.t, t); gl.uniform1f(U.beat, reduce ? 0 : hb(t) * 0.8); gl.uniform1f(U.scroll, st.scroll); gl.uniform2f(U.m, st.mx, st.my);
    gl.drawArrays(gl.POINTS, 0, N);
  };
  raf = requestAnimationFrame(frame);
  const trig = ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", onUpdate: (s) => (st.scroll = s.progress), onToggle: (s) => (st.run = s.isActive) });
  return () => {
    cancelAnimationFrame(raf);
    trig.kill();
    window.removeEventListener("resize", size);
    window.removeEventListener("mousemove", onMove);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
