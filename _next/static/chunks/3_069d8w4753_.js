(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,599565,e=>{"use strict";var t=e.i(622754);e.s([],929904),e.i(929904),e.i(418587),e.s([],462798),e.i(462798),e.s([],357080),e.i(357080);var r=e.i(582265),s=e.i(782193);e.s(["array",()=>t.array,"boolean",()=>t.boolean,"coerce",0,s,"discriminatedUnion",()=>t.discriminatedUnion,"enum",()=>t.enum,"literal",()=>t.literal,"looseObject",()=>t.looseObject,"number",()=>t.number,"object",()=>t.object,"prettifyError",()=>r.S,"strictObject",()=>t.strictObject,"string",()=>t.string,"tuple",()=>t.tuple,"undefined",()=>t.undefined,"union",()=>t.union,"unknown",()=>t.unknown],599565)},415809,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t])},801236,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t])},955871,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t])},369963,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t])},514287,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t])},820984,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t])},758045,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t])},619074,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t])},812361,789137,393592,784055,e=>{"use strict";let t=[0x9747b28c,0x5bd1e995],r=(e,t)=>e<<t|e>>>32-t,s=e=>Math.imul(r(Math.imul(e,0xcc9e2d51),15),0x1b873593),a=(e,t)=>Math.imul(r(e^s(t),13),5)+0xe6546b64>>>0;function n(e,t){let r=e^t;return r^=r>>>16,r=Math.imul(r,0x85ebca6b),r^=r>>>13,r=Math.imul(r,0xc2b2ae35),(r^=r>>>16)>>>0}function o(e,t,r,o){let i=e=>r[e]??0,l=-4&o,h=e;for(let e=0;e<l;e+=4)h=a(h,i(e)|i(e+1)<<8|i(e+2)<<16|i(e+3)<<24);let u=0;for(let e=o-1;e>=l;e-=1)u=u<<8|i(e);return o>l&&(h^=s(u)),n(h,t+o)}let i=/^(?:0|[1-9]\d*)$/,l=e=>i.test(e);function h(e){if(!l(e))throw Error(`Not a world number: ${JSON.stringify(e)}`)}function u(e){let r=Uint8Array.from(e,e=>e.codePointAt(0)??0),[s,n]=t.map(e=>o(e>>>0,0,r,r.length));return a(a(0,s??0),n??0)}function f(e){h(e);let t=u(e);return e=>n(a(t,e),12)}e.s(["f",0,h,"_",0,l,"D",0,function(e){h(e);let t=u(e),r=new TextEncoder,s=new Uint8Array(64);return e=>{3*e.length>s.length&&(s=new Uint8Array(3*e.length));let{written:a}=r.encodeInto(e,s);return o(t,8,s,a)}},"Q",0,f],789137);let c=(e,t)=>e.reduceRight((e,r)=>e*t+r,0),d=[3.3871328727963665,133.14166789178438,1971.5909503065513,13731.69376550946,45921.95393154987,67265.7709270087,33430.57558358813,2509.0809287301227],p=[1,42.31333070160091,687.1870074920579,5394.196021424751,21213.794301586597,39307.89580009271,28729.085735721943,5226.495278852854],m=[1.4234371107496835,4.630337846156546,5.769497221460691,3.6478483247632045,1.2704582524523684,.2417807251774506,.022723844989269184,7745450142783414e-19],w=[1,2.053191626637759,1.6763848301838038,.6897673349851,.14810397642748008,.015198666563616457,5475938084995345e-19,10507500716444169e-25],E=[6.657904643501103,5.463784911164114,1.7848265399172913,.29656057182850487,.026532189526576124,.0012426609473880784,27115555687434876e-21,20103343992922881e-23],b=[1,.599832206555888,.1369298809227358,.014875361290850615,7868691311456133e-19,18463183175100548e-21,1421511758316446e-22,20442631033899397e-31],g=e=>(function(e){let t,r=e-.5;if(.425>=Math.abs(r)){let e=.180625-r*r;return r*c(d,e)/c(p,e)}let s=Math.sqrt(-Math.log(Math.min(e,1-e)));return s<=5?(s-=1.6,t=c(m,s)/c(w,s)):(s-=5,t=c(E,s)/c(b,s)),r<0?-t:t})((e+.5)/0x100000000),v=e=>({kind:"leaf",decode:e}),S={struct:e=>({kind:"struct",fields:e}),uniform:(e,t)=>v(r=>{let s,a;return s=r,(a=e)+(s+.5)/0x100000000*(t-a)}),normal:()=>v(g),word:()=>v(e=>e),table:({slots:e,slotOf:t,segmentsAt:r},s)=>({kind:"table",leaf:s,slots:e,segmentsAt:r,lookup:e=>({values:e,at:r=>e[t(r)]??0/0})}),pick:e=>{if(!Number.isInteger(e)||e<1||e>2097152)throw Error(`Cannot pick among ${e}`);return v(t=>Math.floor(t*e/0x100000000))},wide:()=>({kind:"wide"}),over:(e,t)=>({kind:"over",key:e,of:t}),key:function(e){if(Array.isArray(e))return{segments:t=>{if(!e.includes(t))throw Error(`Not a key of [${e.join(", ")}]: ${t}`);return t}};let t=Object.entries(e);return{segments:e=>t.map(([t,r])=>r(e[t])).join("/")}},int:e=>{if("number"!=typeof e||!Number.isSafeInteger(e))throw TypeError(`Not a safe integer: ${String(e)}`);return String(e)},big:e=>{if("bigint"!=typeof e)throw TypeError(`Not a bigint: ${String(e)}`);return e.toString()}},M=(e,t)=>""===e?t:`${e}/${t}`;e.s(["F",0,S,"P",0,function(e,t){return function e(t,r,s){if("leaf"===t.kind)return t.decode(s(r));if("wide"===t.kind)return BigInt(s(M(r,"0")))<<32n|BigInt(s(M(r,"1")));if("over"===t.kind){let{key:a,of:n}=t;return{at:t=>e(n,M(r,a.segments(t)),s)}}if("table"===t.kind){let{slots:e,segmentsAt:a,leaf:n,lookup:o}=t,i=new Float64Array(e);for(let t=0;t<e;t+=1)i[t]=n.decode(s(M(r,a(t))));return o(i)}return Object.fromEntries(Object.entries(t.fields).map(([t,a])=>[t,e(a,M(r,t),s)]))}(e,"",t)}],393592);let x=S.uniform(0,1),_=e=>f(String(e>>>0)),A={seed:0,hash:_(0)};e.s(["f",0,function(e,t){return e!==A.seed&&(A={seed:e,hash:_(e)}),x.decode(A.hash(t))}],784055),e.s([],812361)},530434,942815,334461,e=>{"use strict";var t=e.i(555249);let r=(0,t.K)("gpu/shared/shader/hash",`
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
`);e.s(["f",0,r],942815),e.s([],530434),e.i(812361);var s=e.i(789137),a=e.i(393592);let n=2*Math.PI,o=3600/420,i=3600/420*9.81/n,l=[Math.SQRT1_2,-Math.SQRT1_2],h=[[31,13,1],[53,17,1],[89,17,1]],u=[[19,9,.22],[37,9,.16],[61,13,.1]],f=e=>a.F.struct({cycles:a.F.pick(e),weight:a.F.uniform(.75,1.25),start:a.F.uniform(0,1)}),c=e=>a.F.struct({slow:f(e[0]?.[1]??1),middle:f(e[1]?.[1]??1),quick:f(e[2]?.[1]??1)}),d=(0,s.D)("0"),p=(0,a.P)(a.F.struct({drift:c(h),sets:c(u)}),e=>d(`island/sea/swell/${e}`));function m({slow:e,middle:t,quick:r},s,a,n){let o=[e,t,r].map(({cycles:e,weight:t,start:r},a)=>{let[n=1,,o=1]=s[a]??[];return{cycles:n+e,share:o*t,start:r}}),i=o.reduce((e,{share:t})=>e+t,0);return o.map(({cycles:e,share:t,start:r})=>[e,a*t/i*n(e),r])}let w=m(p.drift,h,.165,e=>420/(n*e)),E=m(p.sets,u,.47,()=>1),b=(e,t)=>e.reduce((e,[r,s,a])=>e+s*Math.sin(n*(r*t/3600+a)),0),g=e=>e.map(([e,r,s])=>`${(0,t.W)(r)} * sin(${(0,t.W)(n)} * fract(${(0,t.W)(e)} * tau / ${(0,t.W)(3600)} + ${(0,t.W)(s)}))`).join("\n    + "),v=(1-Math.exp(-3))/3,S=(0,t.K)("outside/swell",`
fn swellDrift(tau: f32) -> f32 {
  return ${g(w)};
}

fn setsAt(tau: f32) -> f32 {
  return 1.0
    + ${g(E)};
}
`);e.s(["n",0,.955,"j",0,3,"M",0,v,"O",0,i,"Y",0,3600,"B",0,o,"o",0,n,"w",0,9.81,"y",0,"0","$",0,.4,"p",0,l,"R",0,S,"a",0,420,"H",0,function(e){let t=Math.min(Math.max((e-.955)/(1-.955),0),1),r=Math.exp(-3*e);return 2.1*(r+t*t*(3-2*t)*(1-r)-v)},"Z",0,function(e){let t=e*o;for(let r=0;r<5;r+=1)t=(e-b(w,t))*o;return t},"e",0,function(e,t){let r=Math.sqrt(1-t*t),s=Math.cos(n*e);return r*(s-t/(1+r))/(1-t*s)},"x",0,e=>1+b(E,e),"N",0,e=>420*e/3600+b(w,e)],334461)},211076,555249,997953,e=>{"use strict";let t=(e,t,...r)=>({id:e,listing:t,needs:r}),r=e=>Number.isInteger(e)?e.toFixed(1):String(e);e.s(["a",0,function(e){let t=new Map,r=e=>{let s=t.get(e.id);if(void 0!==s){if(s!==e)throw Error(`Two WGSL pieces are both named ${e.id}`);return}for(let t of e.needs)r(t);t.set(e.id,e)};for(let t of e)r(t);return[...t.values()].map(({listing:e})=>e.trim()).join("\n\n")},"W",0,r,"E",0,e=>`vec${String(e.length)}f(${e.map(e=>r(e)).join(", ")})`,"K",0,t],555249);let s=t("gpu/shared/view/sight-line",`
/// The way from \`eye\` through \`uv\` on the screen, unit length; \`inverse\` takes
/// clip space back to the frame the mesh is in.
fn sightThrough(inverse: mat4x4f, eye: vec3f, uv: vec2f) -> vec3f {
  let along = inverse * vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.5, 1.0);
  return normalize(along.xyz / along.w - eye);
}
`);e.s(["f",0,s],997953),e.s([],211076)},838275,e=>{"use strict";e.s(["t",0,(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],"Y",0,(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],"g",0,(e,t,r=1)=>[e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r],"F",0,(e,t)=>[e[0]*t,e[1]*t,e[2]*t],"Z",0,([e,t,r])=>{let s=Math.hypot(e,t,r);return[e/s,t/s,r/s]}])},754118,e=>{"use strict";let t=e=>t=>"string"==typeof t&&e.includes(t);e.s(["x",0,t,"I",0,function(e,r){if(!t(e)(r))throw Error(`Expected one of ${e.join(", ")}, not ${String(r)}`);return r},"O",0,function(e,...t){let r={};for(let s of t)r[s]=e[s];return r}])},241860,e=>{"use strict";function t(e){return class extends Error{constructor(t,r){super(t,r),this.name=e}}}let r=t("NonErrorThrown");function s(e){return e instanceof Error?e:new r(String(e),{cause:e})}e.s(["a",0,s,"M",0,t,"t",0,function(e){return{cause:s(e)}}])},632756,e=>{"use strict";var t=e.i(10012);let r={ground:6360,top:6460,rayleigh:{scatter:[.005802,.013558,.0331],height:8},mie:{scatter:[.04,.043,.047],absorb:[.004,.004,.0045],height:1.2,g:.8},ozone:{absorb:[65e-5,.001881,85e-6],centre:25,half:15},albedo:[.04,.05,.065]},s={width:128,height:64},a={width:8,height:24},n=r.ground,o=r.top,i=Math.sqrt(o*o-n*n),l=e=>[e(0),e(1),e(2)],h=e=>({rayleigh:Math.exp(-e/r.rayleigh.height),mie:Math.exp(-e/r.mie.height),ozone:Math.max(0,1-Math.abs(e-r.ozone.centre)/r.ozone.half)}),u=e=>{let t=h(e);return{rayleigh:l(e=>r.rayleigh.scatter[e]*t.rayleigh),mie:l(e=>r.mie.scatter[e]*t.mie)}},f=e=>{let t=h(e);return l(e=>r.rayleigh.scatter[e]*t.rayleigh+(r.mie.scatter[e]+r.mie.absorb[e])*t.mie+r.ozone.absorb[e]*t.ozone)},c=(e,t)=>-e*t+Math.sqrt(Math.max(0,e*e*(t*t-1)+o*o)),d=(e,t)=>{let r=e*e*(t*t-1)+n*n;return t<0&&r>=0?-e*t-Math.sqrt(r):null},p=(e,t)=>{let r=c(e,t)/40,s=[0,0,0];for(let a=0;a<40;a++){let o=(a+.5)*r,i=f(Math.max(0,Math.sqrt(o*o+2*e*t*o+e*e)-n));for(let e of[0,1,2])s[e]=(s[e]??0)+i[e]*r}return l(e=>s[e]??0)},m=({width:e,height:t},r)=>{let s=new Float32Array(e*t*4);for(let a=0;a<t;a++)for(let n=0;n<e;n++){let o=r(n/(e-1),a/(t-1));s.set([...o,1],(a*e+n)*4)}return{width:e,height:t,data:s}},w=(e,r,s)=>{let a=(0,t.Y)(r)*(e.width-1),n=(0,t.Y)(s)*(e.height-1),o=Math.min(Math.floor(a),e.width-2),i=Math.min(Math.floor(n),e.height-2),h=a-o,u=n-i,f=(t,r,s)=>e.data[((i+r)*e.width+o+t)*4+s]??0;return l(e=>(f(0,0,e)*(1-h)+f(1,0,e)*h)*(1-u)+(f(0,1,e)*(1-h)+f(1,1,e)*h)*u)},E=e=>{let t=null;return()=>(t??={value:e()}).value},b=E(()=>m(s,(e,t)=>{let r,s,a,h,{r:u,mu:f}=(h=(a=o-(s=Math.hypot(r=t*i,n)))+e*(r+i-a),{r:s,mu:Math.min(1,Math.max(-1,0===h?1:(i*i-r*r-h*h)/(2*s*h)))}),c=p(u,f);return l(e=>Math.exp(-c[e]))})),g=(e,t)=>{let r,s;return null!==d(e,t)?[0,0,0]:w(b(),...(r=Math.sqrt(Math.max(0,e*e-n*n)),s=o-e,[(c(e,t)-s)/(r+i-s),r/i]))},v=E(()=>{let e=p(n,1),t=l(t=>Math.exp(-e[t])),r=Math.max(...t);return l(e=>r/t[e])}),S=(e,t,r)=>Math.sqrt(Math.max(0,r*r+2*e*t*r+e*e)),M=1/(4*Math.PI),x=({r:e,mu:t,sun:r,between:s},a,o,i)=>{let h=[0,0,0],u=[1,1,1],c=0;for(let d=0;d<o;d++){let p=a*((d+1)/o)**2,m=p-c,w=c+.5*m;c=p;let E=S(e,t,w),b=f(Math.max(0,E-n)),g=l(e=>Math.exp(-b[e]*m)),v=l(e=>(u[e]??0)*(1-g[e])/Math.max(b[e],1e-9)),M=i(E,(e*r+w*s)/E,v);for(let e of[0,1,2])h[e]=(h[e]??0)+v[e]*M[e],u[e]=(u[e]??0)*g[e]}return{light:l(e=>h[e]??0),through:l(e=>u[e]??0)}},_=(e,t)=>{let r=d(e,t);return null===r?{reach:c(e,t),lands:!1}:{reach:r,lands:!0}},A=e=>{let t=g(n,e);return l(s=>r.albedo[s]*t[s]*Math.max(0,e)/Math.PI)},R=E(()=>m(a,(e,t)=>((e,t)=>{let r=[0,0,0],s=[0,0,0];for(let a=0;a<6;a++)for(let o=0;o<6;o++){let i=1-2*(a+.5)/6,h=i*t+Math.sqrt(Math.max(0,(1-i*i)*(1-t*t)))*Math.cos(Math.PI*(o+.5)/6),{reach:f,lands:c}=_(e,i),d=[0,0,0],p=x({r:e,mu:i,sun:t,between:h},f,16,(e,t,r)=>{let s=u(e-n),a=g(e,t);for(let e of[0,1,2])d[e]=(d[e]??0)+r[e]*(s.rayleigh[e]+s.mie[e]);return l(e=>(s.rayleigh[e]+s.mie[e])*a[e]*M)}),m=c?A((e*t+f*h)/n):[0,0,0];for(let e of[0,1,2])r[e]=(r[e]??0)+(p.light[e]+p.through[e]*m[e])/36,s[e]=(s[e]??0)+(d[e]??0)/36}return l(e=>(r[e]??0)/(1-Math.min(.95,s[e]??0)))})(n+.01+t*t*(o-n-.02),-.2+.7*e)));e.s(["C",0,r,"$",0,v,"G",0,f,"B",0,A,"U",0,x,"t",0,l,"A",0,_,"W",0,w,"X",0,R,"D",0,(e,r)=>[(r- -.2)/.7,Math.sqrt((0,t.Y)((e-n)/(o-n)))],"V",0,u,"i",0,g])},839100,744630,e=>{"use strict";var t=e.i(555249);e.i(211076);var r=e.i(838275),s=e.i(632756);let a=s.C.ground+.002,n=(e,t)=>{let n=(0,r.Y)(e,t),{reach:o,lands:i}=(0,s.A)(a,e[1]),l={r:a,mu:e[1],sun:t[1],between:n},h=[0,0,0],u=[0,0,0],{light:f,through:c}=(0,s.U)(l,o,32,(e,t,r)=>{let a=(0,s.V)(e-s.C.ground),n=(0,s.i)(e,t),o=(0,s.W)((0,s.X)(),...(0,s.D)(e,t));for(let e of[0,1,2])h[e]=(h[e]??0)+r[e]*a.rayleigh[e]*n[e],u[e]=(u[e]??0)+r[e]*a.mie[e]*n[e];return(0,s.t)(e=>(a.rayleigh[e]+a.mie[e])*o[e])}),d=i?(0,s.B)((a*t[1]+o*n)/s.C.ground):[0,0,0];return{rayleigh:(0,s.t)(e=>h[e]??0),mie:(0,s.t)(e=>u[e]??0),many:(0,s.t)(e=>f[e]+c[e]*d[e])}},o=(e,t)=>{var a,o;let i,l,h,u;return a=n(e,t),l=3/(16*Math.PI)*(1+(i=o=(0,r.Y)(e,t))*i),u=3/(8*Math.PI)*((1-(h=s.C.mie.g)*h)*(1+o*o))/((2+h*h)*(1+h*h-2*h*o)**1.5),(0,s.t)(e=>a.rayleigh[e]*l+a.mie[e]*u+a.many[e])},i=(e,t)=>{let r=Math.hypot(e[0],e[2]),a=[0,0,0];for(let s=0;s<8;s++){let n=Math.sqrt((s+.5)/8),i=Math.sqrt(1-n*n);for(let s=0;s<8;s++){let l=Math.PI*(s+.5)/8,h=o([i*Math.cos(l),t*n,i*Math.sin(l)],[r,e[1],0]);for(let e of[0,1,2])a[e]=(a[e]??0)+h[e]}}return(0,s.t)(e=>(a[e]??0)*Math.PI/64)},l=4*Math.PI/180,h=Math.PI/4,u=e=>{let t=(0,s.i)(a,e[1]),r=8/Math.max(...t),n=e=>(0,s.t)(t=>e[t]*r);return{white:r,sun:n(t),sky:n(i(e,1)),ground:n(i(e,-1)),horizon:n((e=>{let t=Math.hypot(e[0],e[2]),r=[0,0,0];for(let s=0;s<8;s++){let a=h+(Math.PI-h)*(s+.5)/8,n=o([Math.cos(l)*Math.cos(a),Math.sin(l),Math.cos(l)*Math.sin(a)],[t,e[1],0]);for(let e of[0,1,2])r[e]=(r[e]??0)+n[e]}return(0,s.t)(e=>(r[e]??0)*Math.PI/8)})(e))}};e.s(["w",0,a,"Q",0,o,"R",0,u,"B",0,n],744630);let f=Math.PI/180,c=9*f,d=-31*f,p=[Math.cos(c)*Math.cos(d),Math.sin(c),Math.cos(c)*Math.sin(d)],m=u(p),w=m.white,E=m.sun,b=m.sky,g=m.ground,v=m.horizon,S=(0,t.K)("outside/sun",`
const SUN_DIR = ${(0,t.E)(p)};
const SUN_LIGHT = ${(0,t.E)(E)};
const SKY_FILL = ${(0,t.E)(b)};
const GROUND_FILL = ${(0,t.E)(g)};
const HORIZON_FILL = ${(0,t.E)(v)};
`);e.s(["c",0,S,"K",0,p,"d",0,E,"N",0,w],839100)},650727,570029,e=>{"use strict";e.i(317683),e.i(675131),e.i(702239);var t=e.i(748618),r=e.i(257349),s=e.i(555249),a=e.i(687944),n=e.i(969716);e.i(530434);let o=(0,s.K)("outside/shore-wetness-numbers",`
const WAVES_BACK = ${(0,s.W)(6)};
const NEVER_WET = ${(0,s.W)(1e3)};
const DRY_SECONDS = ${(0,s.W)(28)};
const FILM_FROM = ${(0,s.W)(.4)};
const FILM_TO = ${(0,s.W)(5)};
`),i=(0,s.K)("nature/shared/shore/wetness",`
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
`,o,n.f,a.f,t.f,r.U);e.s(["f",0,i],570029),e.s([],650727)},317683,675131,e=>{"use strict";e.i(530434);var t=e.i(555249),r=e.i(334461);e.i(812361);var s=e.i(789137),a=e.i(393592);let n=[[4.5,3,.07],[10,6,.1],[21,12,.12]],o=a.F.struct({longer:a.F.uniform(0,1),start:a.F.uniform(0,1)}),i=(0,s.D)(r.y),l=(0,a.P)(a.F.struct({short:o,middle:o,long:o}),e=>i(`island/sea/cusps/${e}`)),h=[l.short,l.middle,l.long].map(({longer:e,start:t},r)=>{let[s=1,a=0,o=0]=n[r]??[];return[1/(s+a*e),o,t]});e.s(["$",0,h,"O",0,e=>h.reduce((t,[s,a,n])=>t+a*Math.sin(r.o*(s*e+n)),1)],675131);let u=(0,t.K)("outside/shore-cusped",`
fn cusped(across: f32) -> f32 {
  return 1.0
    + ${h.map(([e,s,a])=>`${(0,t.W)(s)} * sin(${(0,t.W)(r.o)} * (${(0,t.W)(e)} * across + ${(0,t.W)(a)}))`).join("\n    + ")};
}
`);e.s(["f",0,u],317683)},257349,e=>{"use strict";e.i(530434);var t=e.i(555249),r=e.i(334461);let s=1/12,a=Math.sqrt(30/r.w)/s,n=[.8,1.15],o=(0,t.K)("outside/water-level-numbers",`
const SWELL_FEELS = ${(0,t.W)(30)};
const BEACH_SLOPE = ${(0,t.W)(s)};
const SHORE_SHALLOWEST = ${(0,t.W)(.3)};
const SHORE_LAG = ${(0,t.W)(a)};
const SHORE_FACING_REACH = ${(0,t.W)(4)};
const SHORE_LEE = ${(0,t.W)(.3)};
const SHOALS_FROM = ${(0,t.W)(4.55)};
const SURF_SHARE = ${(0,t.W)(.62)};
const BREAKS_FROM = ${(0,t.W)(n[0])};
const BREAKS_TO = ${(0,t.W)(n[1])};
const RUNUP_SHARE = ${(0,t.W)(.55)};
const SHEET_THICK = ${(0,t.W)(1.5)};
const SHEET_GATHERS = ${(0,t.W)(.5)};
const SHEET_REACHES = ${(0,t.W)(.6)};
const SHEET_SINKS = ${(0,t.W)(.1)};
const SHEET_SINKS_UNDER = ${(0,t.W)(.01)};
const DRY_UNDER = ${(0,t.W)(.03)};
const SHORE_ROUND = ${(0,t.W)(.012)};
`);e.s(["$",0,s,"f",0,n,"x",0,.03,"W",0,.55,"c",0,.5,"Y",0,.6,"P",0,.1,"Q",0,.01,"E",0,1.5,"Z",0,4.55,"w",0,4,"u",0,a,"L",0,.3,"U",0,o,"m",0,.012,"n",0,.3,"H",0,.62,"a",0,30])},748618,e=>{"use strict";var t=e.i(555249),r=e.i(334461),s=e.i(386004),a=e.i(687944),n=e.i(969716),o=e.i(257349);let i=(0,t.K)("nature/shared/shore/shore-level",`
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
`,r.R,n.f,s.f,a.f,o.U);e.s(["f",0,i])},702239,e=>{"use strict";var t=e.i(10012),r=e.i(334461),s=e.i(257349);let a=e=>Math.max(-e,0)+s.n;function n(e){let t=Math.sqrt(Math.min(e/s.a,1));return s.u*(1-t)*(1-t)}let o=(e,t)=>e*Math.max(1,(s.Z/a(t))**.25);function i(e,a,n,o){let i=(0,r.Z)(e),l=a-i,h=Math.sqrt(2*r.w*(s.W*r.$*o*(0,r.x)(i))),u=Math.max(n,0)/s.$,f=h-.5*r.w*s.$*l-u/Math.max(l,.001);return l<=0||f<=0?0:s.E*f*f/(9*r.w)*(0,t.j)(0,s.c,l)*Math.exp(Math.min(n,0)/.25)}e.s(["V",0,e=>(0,t.h)(s.L,1,(0,t.j)(-.6,.7,e)),"k",0,n,"W",0,a,"m",0,function(e,t,n){var o;let i,l=(i=Math.sqrt(Math.min((o=a(n))/s.a,1)),s.u*(1-i)/Math.sqrt(o*s.a)),h=1/r.O;return(h+l*e)/Math.sqrt(h*h+2*h*l*e+l*l*t*t)},"i",0,function(e,l,h,u,f){let c,d,p,m,w,E,b=f-e/r.O-n(a(l)),g=h*u,v=Math.floor((0,r.N)(b)),S=Math.max(i(v,b,l,g),i(v-1,b,l,g)),M=l<0?(d=o(c=.5*r.$*h*(0,r.x)(b),l)/Math.max(-(.5*s.H*l),1e-4),p=.5*s.H*Math.max(-l,0),m=Math.min(o(c,l),p),E=(w=(0,r.N)(b))-Math.floor(w),m*(0,t.h)((0,r.e)(E,.75*Math.min(d,1)),(0,r.H)(E),(0,t.j)(s.f[0],s.f[1],d))):l-s.x*(0,t.j)(0,.05,l);if(S<=0)return M;let x=Math.max(l,0)+S-(l<0?s.P*(1-(0,t.j)(0,s.Q,S)):0);return(0,t.h)(M,.5*(M+x+Math.sqrt((M-x)*(M-x)+s.m*s.m)),(0,t.j)(-s.Y,-.1,l))}])},464455,e=>{"use strict";e.i(334461),e.i(386004),e.i(687944),e.s([])},386004,687944,e=>{"use strict";e.i(530434);var t=e.i(555249),r=e.i(334461);let s=(0,t.K)("outside/swell-course",`
const SWELL_RUNS = ${(0,t.E)(r.p)};
const SWELL_RUNS_X = ${(0,t.W)(r.p[0])};
const SWELL_RUNS_Z = ${(0,t.W)(r.p[1])};
/// Seconds the open swell takes over a metre.
const SWELL_PACE = ${(0,t.W)(1/r.O)};
`);e.s(["f",0,s],386004);let a=(0,t.K)("outside/swell-numbers",`
const SEA_GRAVITY = ${(0,t.W)(r.w)};
const SWELL_HEIGHT = ${(0,t.W)(r.$)};
const HOUR_SECONDS = ${(0,t.W)(r.Y)};
const RADIANS_A_TURN = ${(0,t.W)(r.o)};
const WAVES = ${(0,t.W)(r.a)};
const PERIOD = ${(0,t.W)(r.B)};
const BORE_FACE = ${(0,t.W)(r.n)};
const BORE_FACE_SPAN = ${(0,t.W)(1-r.n)};
const BORE_FALL = ${(0,t.W)(r.j)};
const BORE_MEAN = ${(0,t.W)(r.M)};
`);e.s(["f",0,a],687944)},969716,e=>{"use strict";var t=e.i(555249),r=e.i(334461),s=e.i(687944);let a=(0,t.K)("nature/shared/swell/swell-train",`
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
`,r.R,s.f);e.s(["f",0,a])},10012,e=>{"use strict";let t=(e,t,r)=>Math.min(r,Math.max(t,e)),r=e=>t(e,0,1),s=(e,t,s)=>r((e-t)/(s-t)),a=e=>{let t=r(e);return t*t*(3-2*t)};e.s(["O",0,t,"Y",0,r,"h",0,(e,t,r)=>e+(t-e)*r,"C",0,s,"k",0,a,"j",0,(e,t,r)=>a(s(r,e,t)),"e",0,e=>.5-Math.sin(Math.asin(1-2*r(e))/3)])}]);