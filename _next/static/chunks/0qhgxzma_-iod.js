(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,465361,359372,375583,958156,e=>{"use strict";e.i(99354);var t=e.i(303018),a=e.i(195387);e.i(186104);var s=e.i(738745),n=e.i(98792),r=e.i(837560),l=e.i(66589),o=e.i(624056),i=e.i(760864),h=e.i(10012);let u=(e,t,a)=>(0,h.k)((0,h.C)(e,t,a));e.s(["B",0,(e,[t,a,s,n])=>u(e,t,a)*(1-u(e,s,n)),"y",0,u],359372);let f=50*Math.PI/180;function c(e,t){let a=t.u-e.u,s=t.v-e.v,n=Math.hypot(a,s);return!(n>.48)&&Math.cos(e.yaw)*a+Math.sin(e.yaw)*s>=n*Math.cos(f)}e.s(["d",0,.48,"Z",0,(e,{at:t,facing:a})=>(e.u-t.u)*a.u+(e.v-t.v)*a.v>0&&c(e,t),"H",0,c],375583);let d=Math.PI/2,p=e=>{let{n:t,x:a,y:s,isEast:n,toward:r}=e;return{n:t,x:a,y:s,isEast:n,toward:r,angle:function({openFor:e,shutAt:t}){let a=e=>d*u(e,0,.9);return null===t?a(e):a(t)*(1-u(e-t,0,.9))}(e)}};function m({x:e,y:t},a,s,n){let[r,l]=a.isEast?[1+n,s]:[s,1+n];return{u:r+Number(a.x-e),v:l+Number(a.y-t)}}let w=(e,a)=>m(e,a,t.z.middle,0);function v(e,t){let{u:a,v:s}=w(e,t);return Math.hypot(a-e.u,s-e.v)}let E=({angle:e,...t})=>({...t,openFor:.9*(0,h.e)(e/d),shutAt:null}),M=(e,{n:t,x:a,y:s})=>e.n===t&&e.x===a&&e.y===s;e.s(["M",0,d,"F",0,e=>e?.shutAt===null?p(e):null,"H",0,function(e,t,a,s){if(null===a||void 0===s)return null;let n=(0,r.S)(a),o=[a,n].find(a=>M(t,(0,l.V)(a))&&M(e,(0,l.V)((0,r.S)(a)))),i=void 0===o?null:s(o);if(void 0===o||null===i)return null;let{n:h,x:u,y:f,isEast:c}=i;return{pose:(0,l.x)(t,o,i),door:{...a,n:h,x:u,y:f,isEast:c}}},"e",0,function(e,t,a){if(null===a||0===a.angle||a.n!==e.n||v(e,a)>.2)return t;let s=E(a);return t?.shutAt===null&&(0,n.Q)(t,a)&&t.openFor>=s.openFor?t:s},"q",0,function(e,t,a,s){let r=null===e?null:function(e,t,a){if(t.n!==e.n)return null;let s=e.openFor+a;if(null!==e.shutAt)return s-e.shutAt>=.9?null:{...e,openFor:s};let n=v(t,e)>.48;return{...e,openFor:s,shutAt:n?s:null}}(e,t,s),l=null!==r&&null===r.shutAt;return null===a||l&&(0,n.Q)(r,a)?r:a},"f",0,(e,t)=>(0,s.X)(e).filter(a=>c(e,w(e,a))&&t(a)).map(e=>({...e,openFor:0,shutAt:null})),"B",0,w,"I",0,(e,{pose:t,door:a})=>null!==a&&t.n!==e.n,"t",0,M,"$",0,m,"A",0,(e,t)=>null!==t&&t.angle>0&&(0,n.Q)(e,t)?E(t):e,"u",0,function(e,t){return e?.shutAt!==null||void 0===t||t(e)?e:{...e,shutAt:e.openFor}},"n",0,e=>null===e?null:p(e)],958156);let b=e=>a.u*e,S=[[0,1]],g=[[0,.5]],A=[[.5,1]],x=[],_=[[0,t.z.from],[t.z.to,1]],R=(e,t,[a,s])=>e.cutsOf(t).map(({corner:e})=>{let[t,n]=(0,o.d)(e);return{a:{u:t.u+a,v:t.v+s},b:{u:n.u+a,v:n.v+s}}});function y(e,t){let{n:a,x:h,y:u}=e,{slants:f=o.b}=t,c=t.ajar??null,p=e=>(0,n.Q)(e,s.L.wall)||null!==c&&(0,n.Q)(e,c)?_:f.stands(e,0)?f.stands(e,1)?S:g:f.stands(e,1)?A:x,w=[...null===c||c.angle<d&&M(e,(0,l.V)(c))?[]:[function(e,t){let{hinge:a,edge:s}=(0,r.t)(t);return{a:m(e,t,a,0),b:m(e,t,...s)}}(e,c)],...R(f,e,[0,0]),...i.A.flatMap(t=>R(f,(0,i.m)(e,t),t))];for(let e of[-1,0,1]){let s=BigInt(e);for(let n of[0,1]){let r=BigInt(n-1),l={n:a,x:h+r,y:u+s,isEast:!0};if(!t.isOpenEast(a,l.x,l.y))for(let[t,a]of p(l))w.push({a:{u:n,v:e+t},b:{u:n,v:e+a}});let o={n:a,x:h+s,y:u+r,isEast:!1};if(!t.isOpenSouth(a,o.x,o.y))for(let[t,a]of p(o))w.push({a:{u:e+t,v:n},b:{u:e+a,v:n}})}}return w}function H(e){if(e>=1)return[e-1,1n];if(e>=0)return[e,0n];let t=e+1;return t<1?[t,-1n]:[0,0n]}e.s(["H",0,b,"Z",0,function(e,t,a,s){let n=b(e.scale),r=Math.max(1,Math.ceil(Math.hypot(t,a)/(n/2))),{x:l,y:o,u:i,v:h}=e,u=y(e,s);for(let f=0;f<r;f+=1){({u:i,v:h}=function(e,t,a){let{u:s,v:n}=e;for(let e=0;e<4;e+=1){let e=!1;for(let r of t){let t=function({a:e,b:t},a){let s=t.u-e.u,n=t.v-e.v,r=Math.min(1,Math.max(0,((a.u-e.u)*s+(a.v-e.v)*n)/(s*s+n*n)));return{u:e.u+r*s,v:e.v+r*n}}(r,{u:s,v:n}),l=Math.hypot(s-t.u,n-t.v);if(l<a&&l>0){let r=a/l;s=t.u+(s-t.u)*r,n=t.v+(n-t.v)*r,e=!0}}if(!e)break}return{u:s,v:n}}({u:i+t/r,v:h+a/r},u,n));let[f,c]=H(i),[d,p]=H(h);i=f,h=d,(0n!==c||0n!==p)&&(l+=c,o+=p,u=y({...e,x:l,y:o},s))}return{...e,x:l,y:o,u:i,v:h}}],465361)},796515,e=>{"use strict";let t=e=>Math.atan2(Math.sin(e),Math.cos(e)),a=2*Math.PI,s=(e,a,s)=>e+s*t(a-e);e.s(["F",0,(e,t)=>s(e,t,1),"M",0,e=>(e%a+a)%a,"D",0,t,"h",0,s])},530434,942815,334461,e=>{"use strict";var t=e.i(555249);let a=(0,t.K)("gpu/shared/shader/hash",`
fn mix32(x: u32) -> u32 {
  var h = x;
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  return h;
}

/// \`a\` and \`b\` hashed into one word.
fn hashOf(a: u32, b: u32) -> u32 {
  return mix32(a ^ mix32(b + 0x9e3779b9u));
}

/// A word as a number in [0, 1).
fn unitOf(h: u32) -> f32 {
  return f32(h >> 8u) / 16777216.0;
}

/// The word of lattice cell \`cell\` under \`salt\`.
fn cellHash(cell: vec2i, salt: u32) -> u32 {
  return hashOf(hashOf(bitcast<u32>(cell.x), bitcast<u32>(cell.y)), salt);
}

/// The word of lattice point \`point\` under \`salt\` in one round of the
/// mixer: for a lattice read many times a pixel, where \`cellHash\`'s four
/// rounds a point are the whole cost.
fn pointHash(point: vec3i, salt: u32) -> u32 {
  let spread =
    bitcast<vec3u>(point) * vec3u(0x9e3779b1u, 0x85ebca77u, 0xc2b2ae3du);
  return mix32(spread.x + spread.y + spread.z + salt);
}

/// Smooth noise in [0, 1), one lattice cell per unit of \`p\`.
fn valueNoise(p: vec2f, salt: u32) -> f32 {
  return valueNoiseIn(vec2i(floor(p)), fract(p), salt);
}

/// \`valueNoise\` at the point \`f\` across lattice cell \`cell\`, for a caller
/// that counts whole cells in integers where a float would lose the fraction.
fn valueNoiseIn(cell: vec2i, f: vec2f, salt: u32) -> f32 {
  let u = f * f * (3.0 - 2.0 * f);
  let a = unitOf(cellHash(cell, salt));
  let b = unitOf(cellHash(cell + vec2i(1, 0), salt));
  let c = unitOf(cellHash(cell + vec2i(0, 1), salt));
  let d = unitOf(cellHash(cell + vec2i(1, 1), salt));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

/// \`octaves\` of valueNoise, each twice as fine and half as strong, in [0, 1).
fn fbm(p: vec2f, salt: u32, octaves: i32) -> f32 {
  var sum = 0.0;
  var weight = 0.5;
  var at = p;
  for (var octave = 0; octave < octaves; octave++) {
    sum += weight * valueNoise(at, salt + u32(octave));
    at *= 2.0;
    weight *= 0.5;
  }
  return sum / (1.0 - 2.0 * weight);
}

/// The point lattice cell \`cell\` holds, \`word\` being its \`cellHash\`.
fn cellPoint(cell: vec2i, word: u32) -> vec2f {
  return vec2f(cell) + vec2f(unitOf(word), unitOf(mix32(word)));
}

/// Cells of a unit lattice, one point in each: x is the distance to the
/// nearest point, y that point's own random number in [0, 1).
fn worley(p: vec2f, salt: u32) -> vec2f {
  let cell = vec2i(floor(p));
  var nearest = vec2f(8.0, 0.0);
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let word = cellHash(other, salt);
      let distance = length(cellPoint(other, word) - p);
      if (distance < nearest.x) {
        nearest = vec2f(distance, unitOf(mix32(word ^ 0xa5a5a5a5u)));
      }
    }
  }
  return nearest;
}

/// How far \`p\` stands from the nearest wall between \`worley\`'s cells: 0 on
/// the web of walls, rising into each cell.
fn cellWalls(p: vec2f, salt: u32) -> f32 {
  let cell = vec2i(floor(p));
  var first = 8.0;
  var second = 8.0;
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let distance = length(cellPoint(other, cellHash(other, salt)) - p);
      if (distance < first) {
        second = first;
        first = distance;
      } else if (distance < second) {
        second = distance;
      }
    }
  }
  return second - first;
}
`);e.s(["f",0,a],942815),e.s([],530434),e.i(812361);var s=e.i(789137),n=e.i(393592);let r=2*Math.PI,l=3600/420,o=3600/420*9.81/r,i=[Math.SQRT1_2,-Math.SQRT1_2],h=[[31,13,1],[53,17,1],[89,17,1]],u=[[19,9,.22],[37,9,.16],[61,13,.1]],f=e=>n.F.struct({cycles:n.F.pick(e),weight:n.F.uniform(.75,1.25),start:n.F.uniform(0,1)}),c=e=>n.F.struct({slow:f(e[0]?.[1]??1),middle:f(e[1]?.[1]??1),quick:f(e[2]?.[1]??1)}),d=(0,s.D)("0"),p=(0,n.P)(n.F.struct({drift:c(h),sets:c(u)}),e=>d(`island/sea/swell/${e}`));function m({slow:e,middle:t,quick:a},s,n,r){let l=[e,t,a].map(({cycles:e,weight:t,start:a},n)=>{let[r=1,,l=1]=s[n]??[];return{cycles:r+e,share:l*t,start:a}}),o=l.reduce((e,{share:t})=>e+t,0);return l.map(({cycles:e,share:t,start:a})=>[e,n*t/o*r(e),a])}let w=m(p.drift,h,.165,e=>420/(r*e)),v=m(p.sets,u,.47,()=>1),E=(e,t)=>e.reduce((e,[a,s,n])=>e+s*Math.sin(r*(a*t/3600+n)),0),M=e=>e.map(([e,a,s])=>`${(0,t.W)(a)} * sin(${(0,t.W)(r)} * fract(${(0,t.W)(e)} * tau / ${(0,t.W)(3600)} + ${(0,t.W)(s)}))`).join("\n    + "),b=(1-Math.exp(-3))/3,S=(0,t.K)("outside/swell",`
fn swellDrift(tau: f32) -> f32 {
  return ${M(w)};
}

fn setsAt(tau: f32) -> f32 {
  return 1.0
    + ${M(v)};
}
`);e.s(["n",0,.955,"j",0,3,"M",0,b,"O",0,o,"Y",0,3600,"B",0,l,"o",0,r,"w",0,9.81,"y",0,"0","$",0,.4,"p",0,i,"R",0,S,"a",0,420,"H",0,function(e){let t=Math.min(Math.max((e-.955)/(1-.955),0),1),a=Math.exp(-3*e);return 2.1*(a+t*t*(3-2*t)*(1-a)-b)},"Z",0,function(e){let t=e*l;for(let a=0;a<5;a+=1)t=(e-E(w,t))*l;return t},"e",0,function(e,t){let a=Math.sqrt(1-t*t),s=Math.cos(r*e);return a*(s-t/(1+a))/(1-t*s)},"x",0,e=>1+E(v,e),"N",0,e=>420*e/3600+E(w,e)],334461)},211076,555249,997953,e=>{"use strict";let t=(e,t,...a)=>({id:e,listing:t,needs:a}),a=e=>Number.isInteger(e)?e.toFixed(1):String(e);e.s(["a",0,function(e){let t=new Map,a=e=>{let s=t.get(e.id);if(void 0!==s){if(s!==e)throw Error(`Two WGSL pieces are both named ${e.id}`);return}for(let t of e.needs)a(t);t.set(e.id,e)};for(let t of e)a(t);return[...t.values()].map(({listing:e})=>e.trim()).join("\n\n")},"W",0,a,"E",0,e=>`vec${String(e.length)}f(${e.map(e=>a(e)).join(", ")})`,"K",0,t],555249);let s=t("gpu/shared/view/sight-line",`
/// The way from \`eye\` through \`uv\` on the screen, unit length; \`inverse\` takes
/// clip space back to the frame the mesh is in.
fn sightThrough(inverse: mat4x4f, eye: vec3f, uv: vec2f) -> vec3f {
  let along = inverse * vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.5, 1.0);
  return normalize(along.xyz / along.w - eye);
}
`);e.s(["f",0,s],997953),e.s([],211076)},838275,e=>{"use strict";e.s(["t",0,(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],"Y",0,(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],"g",0,(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a],"F",0,(e,t)=>[e[0]*t,e[1]*t,e[2]*t],"Z",0,([e,t,a])=>{let s=Math.hypot(e,t,a);return[e/s,t/s,a/s]}])},69589,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Y])},219810,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.F])},908138,82566,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Z],908138),e.s(["f",()=>t.t],82566)},958383,e=>{"use strict";e.s(["f",0,function(e){let t=e>>>0;return()=>{let e=t=t+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}}])},632756,e=>{"use strict";var t=e.i(10012);let a={ground:6360,top:6460,rayleigh:{scatter:[.005802,.013558,.0331],height:8},mie:{scatter:[.04,.043,.047],absorb:[.004,.004,.0045],height:1.2,g:.8},ozone:{absorb:[65e-5,.001881,85e-6],centre:25,half:15},albedo:[.04,.05,.065]},s={width:128,height:64},n={width:8,height:24},r=a.ground,l=a.top,o=Math.sqrt(l*l-r*r),i=e=>[e(0),e(1),e(2)],h=e=>({rayleigh:Math.exp(-e/a.rayleigh.height),mie:Math.exp(-e/a.mie.height),ozone:Math.max(0,1-Math.abs(e-a.ozone.centre)/a.ozone.half)}),u=e=>{let t=h(e);return{rayleigh:i(e=>a.rayleigh.scatter[e]*t.rayleigh),mie:i(e=>a.mie.scatter[e]*t.mie)}},f=e=>{let t=h(e);return i(e=>a.rayleigh.scatter[e]*t.rayleigh+(a.mie.scatter[e]+a.mie.absorb[e])*t.mie+a.ozone.absorb[e]*t.ozone)},c=(e,t)=>-e*t+Math.sqrt(Math.max(0,e*e*(t*t-1)+l*l)),d=(e,t)=>{let a=e*e*(t*t-1)+r*r;return t<0&&a>=0?-e*t-Math.sqrt(a):null},p=(e,t)=>{let a=c(e,t)/40,s=[0,0,0];for(let n=0;n<40;n++){let l=(n+.5)*a,o=f(Math.max(0,Math.sqrt(l*l+2*e*t*l+e*e)-r));for(let e of[0,1,2])s[e]=(s[e]??0)+o[e]*a}return i(e=>s[e]??0)},m=({width:e,height:t},a)=>{let s=new Float32Array(e*t*4);for(let n=0;n<t;n++)for(let r=0;r<e;r++){let l=a(r/(e-1),n/(t-1));s.set([...l,1],(n*e+r)*4)}return{width:e,height:t,data:s}},w=(e,a,s)=>{let n=(0,t.Y)(a)*(e.width-1),r=(0,t.Y)(s)*(e.height-1),l=Math.min(Math.floor(n),e.width-2),o=Math.min(Math.floor(r),e.height-2),h=n-l,u=r-o,f=(t,a,s)=>e.data[((o+a)*e.width+l+t)*4+s]??0;return i(e=>(f(0,0,e)*(1-h)+f(1,0,e)*h)*(1-u)+(f(0,1,e)*(1-h)+f(1,1,e)*h)*u)},v=e=>{let t=null;return()=>(t??={value:e()}).value},E=v(()=>m(s,(e,t)=>{let a,s,n,h,{r:u,mu:f}=(h=(n=l-(s=Math.hypot(a=t*o,r)))+e*(a+o-n),{r:s,mu:Math.min(1,Math.max(-1,0===h?1:(o*o-a*a-h*h)/(2*s*h)))}),c=p(u,f);return i(e=>Math.exp(-c[e]))})),M=(e,t)=>{let a,s;return null!==d(e,t)?[0,0,0]:w(E(),...(a=Math.sqrt(Math.max(0,e*e-r*r)),s=l-e,[(c(e,t)-s)/(a+o-s),a/o]))},b=v(()=>{let e=p(r,1),t=i(t=>Math.exp(-e[t])),a=Math.max(...t);return i(e=>a/t[e])}),S=(e,t,a)=>Math.sqrt(Math.max(0,a*a+2*e*t*a+e*e)),g=1/(4*Math.PI),A=({r:e,mu:t,sun:a,between:s},n,l,o)=>{let h=[0,0,0],u=[1,1,1],c=0;for(let d=0;d<l;d++){let p=n*((d+1)/l)**2,m=p-c,w=c+.5*m;c=p;let v=S(e,t,w),E=f(Math.max(0,v-r)),M=i(e=>Math.exp(-E[e]*m)),b=i(e=>(u[e]??0)*(1-M[e])/Math.max(E[e],1e-9)),g=o(v,(e*a+w*s)/v,b);for(let e of[0,1,2])h[e]=(h[e]??0)+b[e]*g[e],u[e]=(u[e]??0)*M[e]}return{light:i(e=>h[e]??0),through:i(e=>u[e]??0)}},x=(e,t)=>{let a=d(e,t);return null===a?{reach:c(e,t),lands:!1}:{reach:a,lands:!0}},_=e=>{let t=M(r,e);return i(s=>a.albedo[s]*t[s]*Math.max(0,e)/Math.PI)},R=v(()=>m(n,(e,t)=>((e,t)=>{let a=[0,0,0],s=[0,0,0];for(let n=0;n<6;n++)for(let l=0;l<6;l++){let o=1-2*(n+.5)/6,h=o*t+Math.sqrt(Math.max(0,(1-o*o)*(1-t*t)))*Math.cos(Math.PI*(l+.5)/6),{reach:f,lands:c}=x(e,o),d=[0,0,0],p=A({r:e,mu:o,sun:t,between:h},f,16,(e,t,a)=>{let s=u(e-r),n=M(e,t);for(let e of[0,1,2])d[e]=(d[e]??0)+a[e]*(s.rayleigh[e]+s.mie[e]);return i(e=>(s.rayleigh[e]+s.mie[e])*n[e]*g)}),m=c?_((e*t+f*h)/r):[0,0,0];for(let e of[0,1,2])a[e]=(a[e]??0)+(p.light[e]+p.through[e]*m[e])/36,s[e]=(s[e]??0)+(d[e]??0)/36}return i(e=>(a[e]??0)/(1-Math.min(.95,s[e]??0)))})(r+.01+t*t*(l-r-.02),-.2+.7*e)));e.s(["C",0,a,"$",0,b,"G",0,f,"B",0,_,"U",0,A,"t",0,i,"A",0,x,"W",0,w,"X",0,R,"D",0,(e,a)=>[(a- -.2)/.7,Math.sqrt((0,t.Y)((e-r)/(l-r)))],"V",0,u,"i",0,M])},839100,744630,e=>{"use strict";var t=e.i(555249);e.i(211076);var a=e.i(838275),s=e.i(632756);let n=s.C.ground+.002,r=(e,t)=>{let r=(0,a.Y)(e,t),{reach:l,lands:o}=(0,s.A)(n,e[1]),i={r:n,mu:e[1],sun:t[1],between:r},h=[0,0,0],u=[0,0,0],{light:f,through:c}=(0,s.U)(i,l,32,(e,t,a)=>{let n=(0,s.V)(e-s.C.ground),r=(0,s.i)(e,t),l=(0,s.W)((0,s.X)(),...(0,s.D)(e,t));for(let e of[0,1,2])h[e]=(h[e]??0)+a[e]*n.rayleigh[e]*r[e],u[e]=(u[e]??0)+a[e]*n.mie[e]*r[e];return(0,s.t)(e=>(n.rayleigh[e]+n.mie[e])*l[e])}),d=o?(0,s.B)((n*t[1]+l*r)/s.C.ground):[0,0,0];return{rayleigh:(0,s.t)(e=>h[e]??0),mie:(0,s.t)(e=>u[e]??0),many:(0,s.t)(e=>f[e]+c[e]*d[e])}},l=(e,t)=>{var n,l;let o,i,h,u;return n=r(e,t),i=3/(16*Math.PI)*(1+(o=l=(0,a.Y)(e,t))*o),u=3/(8*Math.PI)*((1-(h=s.C.mie.g)*h)*(1+l*l))/((2+h*h)*(1+h*h-2*h*l)**1.5),(0,s.t)(e=>n.rayleigh[e]*i+n.mie[e]*u+n.many[e])},o=(e,t)=>{let a=Math.hypot(e[0],e[2]),n=[0,0,0];for(let s=0;s<8;s++){let r=Math.sqrt((s+.5)/8),o=Math.sqrt(1-r*r);for(let s=0;s<8;s++){let i=Math.PI*(s+.5)/8,h=l([o*Math.cos(i),t*r,o*Math.sin(i)],[a,e[1],0]);for(let e of[0,1,2])n[e]=(n[e]??0)+h[e]}}return(0,s.t)(e=>(n[e]??0)*Math.PI/64)},i=4*Math.PI/180,h=Math.PI/4,u=e=>{let t=(0,s.i)(n,e[1]),a=8/Math.max(...t),r=e=>(0,s.t)(t=>e[t]*a);return{white:a,sun:r(t),sky:r(o(e,1)),ground:r(o(e,-1)),horizon:r((e=>{let t=Math.hypot(e[0],e[2]),a=[0,0,0];for(let s=0;s<8;s++){let n=h+(Math.PI-h)*(s+.5)/8,r=l([Math.cos(i)*Math.cos(n),Math.sin(i),Math.cos(i)*Math.sin(n)],[t,e[1],0]);for(let e of[0,1,2])a[e]=(a[e]??0)+r[e]}return(0,s.t)(e=>(a[e]??0)*Math.PI/8)})(e))}};e.s(["w",0,n,"Q",0,l,"R",0,u,"B",0,r],744630);let f=Math.PI/180,c=9*f,d=-31*f,p=[Math.cos(c)*Math.cos(d),Math.sin(c),Math.cos(c)*Math.sin(d)],m=u(p),w=m.white,v=m.sun,E=m.sky,M=m.ground,b=m.horizon,S=(0,t.K)("outside/sun",`
const SUN_DIR = ${(0,t.E)(p)};
const SUN_LIGHT = ${(0,t.E)(v)};
const SKY_FILL = ${(0,t.E)(E)};
const GROUND_FILL = ${(0,t.E)(M)};
const HORIZON_FILL = ${(0,t.E)(b)};
`);e.s(["c",0,S,"K",0,p,"d",0,v,"N",0,w],839100)},650727,570029,e=>{"use strict";e.i(317683),e.i(675131),e.i(702239);var t=e.i(748618),a=e.i(257349),s=e.i(555249),n=e.i(687944),r=e.i(969716);e.i(530434);let l=(0,s.K)("outside/shore-wetness-numbers",`
const WAVES_BACK = ${(0,s.W)(6)};
const NEVER_WET = ${(0,s.W)(1e3)};
const DRY_SECONDS = ${(0,s.W)(28)};
const FILM_FROM = ${(0,s.W)(.4)};
const FILM_TO = ${(0,s.W)(5)};
`),o=(0,s.K)("nature/shared/shore/wetness",`
/// Seconds since a swash sheet last lay on sand \`bed\` metres over the still
/// sea, at a point whose own time is \`tau\` and whose shore keeps \`shelter\` of
/// a wave: 0 while one lies there, \`NEVER_WET\` where none of the last waves
/// reached.
fn drySince(tau: f32, bed: f32, shelter: f32) -> f32 {
  if (bed <= 0.0) {
    return 0.0;
  }
  let n = floor(turnsAt(tau));
  var dry = NEVER_WET;
  for (var back = 0.0; back < WAVES_BACK; back += 1.0) {
    let landed = crestOf(n - back);
    let since = tau - landed;
    let reach = swashReach(landed, shelter);
    // The sheet's tip passes the point going up and again coming down.
    let span = 2.0 * SEA_GRAVITY * (reach - bed);
    if (span > 0.0) {
      let launch = sqrt(2.0 * SEA_GRAVITY * reach);
      let comes = (launch - sqrt(span)) / (SEA_GRAVITY * BEACH_SLOPE);
      let leaves = (launch + sqrt(span)) / (SEA_GRAVITY * BEACH_SLOPE);
      if (since >= comes) {
        dry = min(dry, max(since - leaves, 0.0));
      }
    }
  }
  return dry;
}

/// How damp sand is \`dry\` seconds after the water left it, 1 soaked.
fn dampAfter(dry: f32) -> f32 {
  return exp(-dry / DRY_SECONDS);
}

/// How much of a film of water still stands on it, 1 a mirror.
fn filmAfter(dry: f32) -> f32 {
  return 1.0 - smoothstep(FILM_FROM, FILM_TO, dry);
}
`,l,r.f,n.f,t.f,a.U);e.s(["f",0,o],570029),e.s([],650727)},317683,675131,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(334461);e.i(812361);var s=e.i(789137),n=e.i(393592);let r=[[4.5,3,.07],[10,6,.1],[21,12,.12]],l=n.F.struct({longer:n.F.uniform(0,1),start:n.F.uniform(0,1)}),o=(0,s.D)(a.y),i=(0,n.P)(n.F.struct({short:l,middle:l,long:l}),e=>o(`island/sea/cusps/${e}`)),h=[i.short,i.middle,i.long].map(({longer:e,start:t},a)=>{let[s=1,n=0,l=0]=r[a]??[];return[1/(s+n*e),l,t]});e.s(["$",0,h,"O",0,e=>h.reduce((t,[s,n,r])=>t+n*Math.sin(a.o*(s*e+r)),1)],675131);let u=(0,t.K)("outside/shore-cusped",`
fn cusped(across: f32) -> f32 {
  return 1.0
    + ${h.map(([e,s,n])=>`${(0,t.W)(s)} * sin(${(0,t.W)(a.o)} * (${(0,t.W)(e)} * across + ${(0,t.W)(n)}))`).join("\n    + ")};
}
`);e.s(["f",0,u],317683)},257349,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(334461);let s=1/12,n=Math.sqrt(30/a.w)/s,r=[.8,1.15],l=(0,t.K)("outside/water-level-numbers",`
const SWELL_FEELS = ${(0,t.W)(30)};
const BEACH_SLOPE = ${(0,t.W)(s)};
const SHORE_SHALLOWEST = ${(0,t.W)(.3)};
const SHORE_LAG = ${(0,t.W)(n)};
const SHORE_FACING_REACH = ${(0,t.W)(4)};
const SHORE_LEE = ${(0,t.W)(.3)};
const SHOALS_FROM = ${(0,t.W)(4.55)};
const SURF_SHARE = ${(0,t.W)(.62)};
const BREAKS_FROM = ${(0,t.W)(r[0])};
const BREAKS_TO = ${(0,t.W)(r[1])};
const RUNUP_SHARE = ${(0,t.W)(.55)};
const SHEET_THICK = ${(0,t.W)(1.5)};
const SHEET_GATHERS = ${(0,t.W)(.5)};
const SHEET_REACHES = ${(0,t.W)(.6)};
const SHEET_SINKS = ${(0,t.W)(.1)};
const SHEET_SINKS_UNDER = ${(0,t.W)(.01)};
const DRY_UNDER = ${(0,t.W)(.03)};
const SHORE_ROUND = ${(0,t.W)(.012)};
`);e.s(["$",0,s,"f",0,r,"x",0,.03,"W",0,.55,"c",0,.5,"Y",0,.6,"P",0,.1,"Q",0,.01,"E",0,1.5,"Z",0,4.55,"w",0,4,"u",0,n,"L",0,.3,"U",0,l,"m",0,.012,"n",0,.3,"H",0,.62,"a",0,30])},748618,e=>{"use strict";var t=e.i(555249),a=e.i(334461),s=e.i(386004),n=e.i(687944),r=e.i(969716),l=e.i(257349);let o=(0,t.K)("nature/shared/shore/shore-level",`
/// The greater of two levels, rounded where they cross.
fn shoreOver(a: f32, b: f32) -> f32 {
  return 0.5 * (a + b + sqrt((a - b) * (a - b) + SHORE_ROUND * SHORE_ROUND));
}

/// The depth a wave is timed over where the bed stands at \`bed\`.
fn shoreDepth(bed: f32) -> f32 {
  return max(-bed, 0.0) + SHORE_SHALLOWEST;
}

/// Seconds water \`depth\` deep has held a wave back since deep water.
fn shoreDelay(depth: f32) -> f32 {
  let q = sqrt(min(depth / SWELL_FEELS, 1.0));
  return SHORE_LAG * (1.0 - q) * (1.0 - q);
}

/// How fast that delay grows as the water shallows, seconds per metre.
fn shoreSlowing(depth: f32) -> f32 {
  let q = sqrt(min(depth / SWELL_FEELS, 1.0));
  return SHORE_LAG * (1.0 - q) / sqrt(depth * SWELL_FEELS);
}

/// How squarely the waves at a point still run with the open swell: 1 on the
/// beach that faces it, −1 in the island's lee.
fn shoreFacing(along: f32, steep: f32, bed: f32) -> f32 {
  let slow = shoreSlowing(shoreDepth(bed));
  let pace = SWELL_PACE;
  let ahead = pace + slow * along;
  return
    ahead / sqrt(
      pace * pace + 2.0 * pace * slow * along + slow * slow * steep * steep,
    );
}

/// What a shore facing the swell by \`facing\` keeps of a wave's height.
fn sheltered(facing: f32) -> f32 {
  return mix(SHORE_LEE, 1.0, smoothstep(-0.6, 0.7, facing));
}

/// The open swell's amplitude, metres, on a shore keeping \`shelter\` of it.
fn swellAmplitude(tau: f32, shelter: f32) -> f32 {
  return 0.5 * SWELL_HEIGHT * shelter * setsAt(tau);
}

/// A wave of amplitude \`open\` as the shallowing bed has stood it up.
fn shoaled(open: f32, bed: f32) -> f32 {
  return open * max(1.0, pow(SHOALS_FROM / shoreDepth(bed), 0.25));
}

/// How far a wave of amplitude \`open\` has gone toward breaking, 0 to 1 and past.
fn steepness(open: f32, bed: f32) -> f32 {
  return shoaled(open, bed) / max(0.5 * SURF_SHARE * -bed, 1e-4);
}

/// How broken a wave \`steep\` toward breaking is: 0 unbroken, 1 a bore.
fn breaking(steep: f32) -> f32 {
  return smoothstep(BREAKS_FROM, BREAKS_TO, steep);
}

/// How high up the sand, metres, the wave that landed at \`landed\` runs.
fn swashReach(landed: f32, shelter: f32) -> f32 {
  return RUNUP_SHARE * SWELL_HEIGHT * shelter * setsAt(landed);
}

/// How broken the waves are over a bed at \`bed\` in a point's own time \`tau\`.
fn brokenAt(tau: f32, bed: f32, shelter: f32) -> f32 {
  return breaking(steepness(swellAmplitude(tau, shelter), bed));
}

/// The waves' surface over a bed below the still sea, metres about it.
fn surfLevel(tau: f32, bed: f32, shelter: f32) -> f32 {
  let open = swellAmplitude(tau, shelter);
  let steep = steepness(open, bed);
  let limit = 0.5 * SURF_SHARE * max(-bed, 0.0);
  let tall = min(shoaled(open, bed), limit);
  let turns = turnsAt(tau);
  let phase = turns - floor(turns);
  let shape =
    mix(peaked(phase, 0.75 * min(steep, 1.0)), bore(phase), breaking(steep));
  return tall * shape;
}

/// How deep wave \`n\`'s sheet lies on sand at \`bed\`, in a point's own time
/// \`tau\`: nothing before the wave lands or past its tongue's tip.
fn sheetDepth(n: f32, tau: f32, bed: f32, shelter: f32) -> f32 {
  let landed = crestOf(n);
  let since = tau - landed;
  let launch = sqrt(2.0 * SEA_GRAVITY * swashReach(landed, shelter));
  let up = max(bed, 0.0) / BEACH_SLOPE;
  let thin =
    launch - 0.5 * SEA_GRAVITY * BEACH_SLOPE * since - up / max(since, 1e-3);
  if (since <= 0.0 || thin <= 0.0) {
    return 0.0;
  }
  return
    SHEET_THICK
      / (9.0 * SEA_GRAVITY)
      * thin
      * thin
      * smoothstep(0.0, SHEET_GATHERS, since)
      * exp(min(bed, 0.0) / 0.25);
}

/// The sea's slow surface where the bed stands at \`bed\`, a point's \`run\`
/// metres along the swell's heading, keeping \`shelter\` of a wave and \`tongue\`
/// of that again in its swash, at \`seconds\`.
fn swellLevel(
  run: f32,
  bed: f32,
  shelter: f32,
  tongue: f32,
  seconds: f32,
) -> f32 {
  let tau = seconds - run * SWELL_PACE - shoreDelay(shoreDepth(bed));
  let thrown = shelter * tongue;
  let n = floor(turnsAt(tau));
  let sheet =
    max(sheetDepth(n, tau, bed, thrown), sheetDepth(n - 1.0, tau, bed, thrown));
  var low = bed - DRY_UNDER * smoothstep(0.0, 0.05, bed);
  if (bed < 0.0) {
    low = surfLevel(tau, bed, shelter);
  }
  if (sheet <= 0.0) {
    return low;
  }
  var top = max(bed, 0.0) + sheet;
  if (bed < 0.0) {
    top -= SHEET_SINKS * (1.0 - smoothstep(0.0, SHEET_SINKS_UNDER, sheet));
  }
  return mix(low, shoreOver(low, top), smoothstep(-SHEET_REACHES, -0.1, bed));
}
`,a.R,r.f,s.f,n.f,l.U);e.s(["f",0,o])},702239,e=>{"use strict";var t=e.i(10012),a=e.i(334461),s=e.i(257349);let n=e=>Math.max(-e,0)+s.n;function r(e){let t=Math.sqrt(Math.min(e/s.a,1));return s.u*(1-t)*(1-t)}let l=(e,t)=>e*Math.max(1,(s.Z/n(t))**.25);function o(e,n,r,l){let o=(0,a.Z)(e),i=n-o,h=Math.sqrt(2*a.w*(s.W*a.$*l*(0,a.x)(o))),u=Math.max(r,0)/s.$,f=h-.5*a.w*s.$*i-u/Math.max(i,.001);return i<=0||f<=0?0:s.E*f*f/(9*a.w)*(0,t.j)(0,s.c,i)*Math.exp(Math.min(r,0)/.25)}e.s(["V",0,e=>(0,t.h)(s.L,1,(0,t.j)(-.6,.7,e)),"k",0,r,"W",0,n,"m",0,function(e,t,r){var l;let o,i=(o=Math.sqrt(Math.min((l=n(r))/s.a,1)),s.u*(1-o)/Math.sqrt(l*s.a)),h=1/a.O;return(h+i*e)/Math.sqrt(h*h+2*h*i*e+i*i*t*t)},"i",0,function(e,i,h,u,f){let c,d,p,m,w,v,E=f-e/a.O-r(n(i)),M=h*u,b=Math.floor((0,a.N)(E)),S=Math.max(o(b,E,i,M),o(b-1,E,i,M)),g=i<0?(d=l(c=.5*a.$*h*(0,a.x)(E),i)/Math.max(-(.5*s.H*i),1e-4),p=.5*s.H*Math.max(-i,0),m=Math.min(l(c,i),p),v=(w=(0,a.N)(E))-Math.floor(w),m*(0,t.h)((0,a.e)(v,.75*Math.min(d,1)),(0,a.H)(v),(0,t.j)(s.f[0],s.f[1],d))):i-s.x*(0,t.j)(0,.05,i);if(S<=0)return g;let A=Math.max(i,0)+S-(i<0?s.P*(1-(0,t.j)(0,s.Q,S)):0);return(0,t.h)(g,.5*(g+A+Math.sqrt((g-A)*(g-A)+s.m*s.m)),(0,t.j)(-s.Y,-.1,i))}])},464455,e=>{"use strict";e.i(334461),e.i(386004),e.i(687944),e.s([])},386004,687944,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(334461);let s=(0,t.K)("outside/swell-course",`
const SWELL_RUNS = ${(0,t.E)(a.p)};
const SWELL_RUNS_X = ${(0,t.W)(a.p[0])};
const SWELL_RUNS_Z = ${(0,t.W)(a.p[1])};
/// Seconds the open swell takes over a metre.
const SWELL_PACE = ${(0,t.W)(1/a.O)};
`);e.s(["f",0,s],386004);let n=(0,t.K)("outside/swell-numbers",`
const SEA_GRAVITY = ${(0,t.W)(a.w)};
const SWELL_HEIGHT = ${(0,t.W)(a.$)};
const HOUR_SECONDS = ${(0,t.W)(a.Y)};
const RADIANS_A_TURN = ${(0,t.W)(a.o)};
const WAVES = ${(0,t.W)(a.a)};
const PERIOD = ${(0,t.W)(a.B)};
const BORE_FACE = ${(0,t.W)(a.n)};
const BORE_FACE_SPAN = ${(0,t.W)(1-a.n)};
const BORE_FALL = ${(0,t.W)(a.j)};
const BORE_MEAN = ${(0,t.W)(a.M)};
`);e.s(["f",0,n],687944)},969716,e=>{"use strict";var t=e.i(555249),a=e.i(334461),s=e.i(687944);let n=(0,t.K)("nature/shared/swell/swell-train",`
/// How many crests have passed a point whose own time is \`tau\` seconds.
fn turnsAt(tau: f32) -> f32 {
  return WAVES * tau / HOUR_SECONDS + swellDrift(tau);
}

/// The moment, in a point's own time, that crest \`n\` passes it.
fn crestOf(n: f32) -> f32 {
  var tau = n * PERIOD;
  for (var i = 0; i < 5; i++) {
    tau = (n - swellDrift(tau)) * PERIOD;
  }
  return tau;
}

/// A wave that has felt the bottom, at \`phase\` turns after its crest: crests
/// sharpened and troughs flattened by \`sharp\` in [0, 1), the height from crest
/// to trough staying 2 (Abreu et al. 2010, skewed with no asymmetry).
fn peaked(phase: f32, sharp: f32) -> f32 {
  let blunt = sqrt(1.0 - sharp * sharp);
  let swing = cos(RADIANS_A_TURN * phase);
  return blunt * (swing - sharp / (1.0 + blunt)) / (1.0 - sharp * swing);
}

/// A broken wave at \`phase\` turns after its front passed: highest just behind
/// the front, falling away, then the next front's steep face.
fn bore(phase: f32) -> f32 {
  let face = clamp((phase - BORE_FACE) / BORE_FACE_SPAN, 0.0, 1.0);
  let rise = face * face * (3.0 - 2.0 * face);
  let fall = exp(-BORE_FALL * phase);
  return 2.1 * (fall + (1.0 - fall) * rise - BORE_MEAN);
}
`,a.R,s.f);e.s(["f",0,n])}]);