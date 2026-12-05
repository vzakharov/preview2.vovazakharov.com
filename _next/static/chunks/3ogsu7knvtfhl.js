(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,351558,716062,e=>{"use strict";e.i(586430);var t=e.i(804785),a=e.i(763051),r=e.i(765754);e.i(530434);var s=e.i(555249);let i=(0,s.K)("gpu/shared/bloom/bloom-numbers",`
const BLOOM_LEVELS = 5.0;
`),o=(0,s.K)("gpu/shared/bloom/bloom-pass",`
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var sourceSampler: sampler;

struct Varying {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
}

@vertex
fn vertexMain(@builtin(vertex_index) index: u32) -> Varying {
  let corner = vec2f(f32((index << 1u) & 2u), f32(index & 2u));
  var out: Varying;
  out.clip = vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
  out.uv = vec2f(corner.x, 1.0 - corner.y);
  return out;
}

/// \`colour\` with every component that is not a finite number taken as 0, as
/// its bits tell, which a compiler free to assume finite floats cannot fold
/// away: one such texel would otherwise spread over the whole frame.
fn finite(colour: vec3f) -> vec3f {
  let exponent = (bitcast<vec3u>(colour) >> vec3u(23u)) & vec3u(0xffu);
  return select(colour, vec3f(0.0), exponent == vec3u(0xffu));
}

fn at(uv: vec2f) -> vec3f {
  return finite(textureSampleLevel(source, sourceSampler, uv, 0.0).rgb);
}

/// The source around \`uv\`, \`reach\` texels wide: its middle and four corners.
fn spread(uv: vec2f, reach: f32) -> vec3f {
  let texel = reach / vec2f(textureDimensions(source));
  return
    (at(uv) * 4.0
      + at(uv + texel * vec2f(-1.0, -1.0))
      + at(uv + texel * vec2f(1.0, -1.0))
      + at(uv + texel * vec2f(-1.0, 1.0))
      + at(uv + texel * vec2f(1.0, 1.0))) / 8.0;
}

@fragment
fn bright(in: Varying) -> @location(0) vec4f {
  let colour = spread(in.uv, 1.0);
  let level = max(colour.r, max(colour.g, colour.b));
  let kept = max(level - 1.0, 0.0) / max(level, 1e-4);
  return vec4f(colour * (kept / BLOOM_LEVELS), 1.0);
}

@fragment
fn down(in: Varying) -> @location(0) vec4f {
  return vec4f(spread(in.uv, 1.0), 1.0);
}

@fragment
fn up(in: Varying) -> @location(0) vec4f {
  return vec4f(spread(in.uv, 0.75), 1.0);
}
`,i);e.s(["f",0,function(e){let i=e.createShaderModule({code:(0,s.a)([o])}),n=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),l=e.createSampler({magFilter:"linear",minFilter:"linear"}),h=(t,r)=>e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[n]}),vertex:{module:i,entryPoint:"vertexMain"},fragment:{module:i,entryPoint:t,targets:[{format:a.s,...r?{blend:{color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}}}:{}}]}}),f=h("bright",!1),d=h("down",!1),u=h("up",!0),c=t=>e.createBindGroup({layout:n,entries:[{binding:0,resource:t},{binding:1,resource:l}]}),g=[],p="",m=null;return{run:(s,i,o,n,l=r.y)=>{let h=`${String(o)}x${String(n)}`;if(h!==p){for(let{texture:e}of(p=h,g))e.destroy();g=Array.from({length:5},(t,r)=>{let s={width:Math.max(1,o>>r+1),height:Math.max(1,n>>r+1)},i=e.createTexture({size:[s.width,s.height],format:a.s,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),l=i.createView();return{...s,texture:i,view:l,read:c(l)}})}m?.view!==i&&(m={view:i,read:c(i)});let[v,...w]=g;if(void 0===v)throw Error("The bloom has no levels");let y=e=>({repeat:l,...e});(0,t.f)(s,f,[m.read],v.view,{scissored:y(v)});let b=v;for(let e of w)(0,t.f)(s,d,[b.read],e.view,{scissored:y(e)}),b=e;for(let e of g.toReversed().slice(1))(0,t.f)(s,u,[b.read],e.view,{keeps:!0,scissored:y(e)}),b=e;return v.view},dispose:()=>{for(let{texture:e}of g)e.destroy()}}}],716062),e.s([],351558)},763051,e=>{"use strict";let t="depth32float";e.s(["V",0,t,"s",0,"rgba16float","q",0,function(e){let a=null;return{of:({width:r,height:s})=>{if(a?.width===r&&a.height===s)return a.view;a?.texture.destroy();let i=e.createTexture({size:[r,s],format:t,usage:GPUTextureUsage.RENDER_ATTACHMENT});return(a={width:r,height:s,texture:i,view:i.createView()}).view},dispose:()=>{a?.texture.destroy()}}}])},530434,942815,e=>{"use strict";let t=(0,e.i(555249).K)("gpu/shared/shader/hash",`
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
`);e.s(["f",0,t],942815),e.s([],530434)},555249,e=>{"use strict";let t=e=>Number.isInteger(e)?e.toFixed(1):String(e);e.s(["a",0,function(e){let t=new Map,a=e=>{let r=t.get(e.id);if(void 0!==r){if(r!==e)throw Error(`Two WGSL pieces are both named ${e.id}`);return}for(let t of e.needs)a(t);t.set(e.id,e)};for(let t of e)a(t);return[...t.values()].map(({listing:e})=>e.trim()).join("\n\n")},"W",0,t,"E",0,e=>`vec${String(e.length)}f(${e.map(e=>t(e)).join(", ")})`,"K",0,(e,t,...a)=>({id:e,listing:t,needs:a})])},211076,997953,838275,e=>{"use strict";let t=(0,e.i(555249).K)("gpu/shared/view/sight-line",`
/// The way from \`eye\` through \`uv\` on the screen, unit length; \`inverse\` takes
/// clip space back to the frame the mesh is in.
fn sightThrough(inverse: mat4x4f, eye: vec3f, uv: vec2f) -> vec3f {
  let along = inverse * vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.5, 1.0);
  return normalize(along.xyz / along.w - eye);
}
`);e.s(["f",0,t],997953),e.s([],211076),e.s(["t",0,(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],"Y",0,(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],"g",0,(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a],"F",0,(e,t)=>[e[0]*t,e[1]*t,e[2]*t],"Z",0,([e,t,a])=>{let r=Math.hypot(e,t,a);return[e/r,t/r,a/r]}],838275)},928977,574532,850725,e=>{"use strict";let t,a;var r=e.i(555249);e.i(530434);var s=e.i(632756),i=e.i(585201),o=e.i(785322),n=e.i(744630),l=e.i(839100);let h=(0,i.d)(l.K),f=[...h.rayleigh,...h.mie,...h.many],d=i.L.lift*i.L.turn,u=(0,o.t)(l.K),c=Math.hypot(l.K[0],l.K[2]),g=[1,4,8],p=(()=>{let[e,t,a]=g,r=g.map(e=>(0,s.i)(s.C.ground+e,l.K[1]).map(e=>Math.log(e))),i=(e,t)=>r[e]?.[t]??0,o=a=>(i(1,a)-i(0,a))/(t-e),n=r=>((i(2,r)-i(1,r))/(a-t)-o(r))/(a-e);return[(0,s.t)(a=>i(0,a)-o(a)*e+n(a)*e*t),(0,s.t)(a=>o(a)-n(a)*(e+t)),(0,s.t)(n)]})(),m=(0,s.i)(n.w,l.K[1]),v=(t=(0,s.i)(n.w,l.K[1]+.004),a=(0,s.i)(n.w,l.K[1]-.004),(0,s.t)(e=>Math.log(t[e]/a[e])/.008)),w=(0,s.G)(n.w-s.C.ground).map(e=>e/1e3),y=(0,r.K)("sky/clear-sky-fit",`
const SKY_FIT = array<vec3f, ${String(f.length)}>(
${f.map(e=>`  ${(0,r.E)(e)},`).join("\n")}
);
/// The sun's irradiance above the air, in the scene's light.
const SUN_IRRADIANCE = ${(0,r.W)(l.N*Math.PI)};
const SUN_WHITE = ${(0,r.W)(l.N)};
const SUN_BEARING = ${(0,r.E)([l.K[0]/c,l.K[2]/c])};
const MIE_G = ${(0,r.W)(s.C.mie.g)};

/// One part of the fitted sky at a height and a turn, each −1 to 1: a
/// Chebyshev series in the height, by Clenshaw's recurrence, whose
/// coefficients are a series in the turn.
fn skyPart(part: i32, lift: f32, turn: f32) -> vec3f {
  let first = part * ${String(d)};
  let twice = 2.0 * turn * turn - 1.0;
  var ahead = vec3f(0.0);
  var beyond = vec3f(0.0);
  for (var n = ${String(i.L.lift-1)}; n >= 0; n--) {
    let coefficient = SKY_FIT[first + n]
      + turn * SKY_FIT[first + ${String(i.L.lift)} + n]
      + twice * SKY_FIT[first + ${String(2*i.L.lift)} + n];
    if (n == 0) { return exp(coefficient + lift * ahead - beyond); }
    let now = coefficient + 2.0 * lift * ahead - beyond;
    beyond = ahead;
    ahead = now;
  }
  return vec3f(0.0);
}

const SKY_GLANCE = array<vec3f, ${String(u.length)}>(
${u.map(e=>`  ${(0,r.E)(e)},`).join("\n")}
);
const GLANCE_SUNWARD = ${(0,r.W)(o.U)};

/// The logarithm of the sun's transmittance \`km\` up: its constant, linear
/// and square coefficients.
const SUN_LOG_FLAT = ${(0,r.E)(p[0])};
const SUN_LOG_SLOPE = ${(0,r.E)(p[1])};
const SUN_LOG_CURVE = ${(0,r.E)(p[2])};

const EYE_SUN = ${(0,r.E)(m)};
const EYE_SUN_SLOPE = ${(0,r.E)(v)};
const AIR_PER_METRE = ${(0,r.E)(w)};
`);e.s(["M",0,y,"F",0,m],574532);let b=(0,r.K)("nature/shared/air/clear-sky",`
const PI = 3.141592653589793;

fn rayleighPhase(c: f32) -> f32 {
  return 3.0 / (16.0 * PI) * (1.0 + c * c);
}

/// Cornette and Shanks's phase function for asymmetry \`g\` at cosine \`c\`.
fn miePhase(c: f32, g: f32) -> f32 {
  return
    3.0
      / (8.0 * PI)
      * (1.0 - g * g)
      * (1.0 + c * c)
      / ((2.0 + g * g) * pow(1.0 + g * g - 2.0 * g * c, 1.5));
}

/// The cloudless sky's radiance along unit \`dir\` in the scene's light, the
/// model's own within a few percent; under the horizon it is the horizon's.
fn clearSky(dir: vec3f) -> vec3f {
  let lifted = vec3f(dir.x, max(dir.y, 0.0), dir.z);
  let up = lifted / max(length(lifted), 1e-6);
  let lift = 2.0 * pow(up.y, 1.0 / 3.0) - 1.0;
  let flat = length(up.xz);
  let turn = select(1.0, dot(up.xz, SUN_BEARING) / flat, flat > 1e-5);
  let between = dot(up, SUN_DIR);
  return
    SUN_IRRADIANCE * (skyPart(0, lift, turn) * rayleighPhase(between)
      + skyPart(1, lift, turn) * miePhase(between, MIE_G)
      + skyPart(2, lift, turn));
}

/// The same sky smoothed, in a few dozen operations: what a rough mirror or
/// a matte face gathers.
fn skyGlance(dir: vec3f) -> vec3f {
  let lift = 2.0 * pow(max(dir.y, 0.0), 1.0 / 3.0) - 1.0;
  let flat = length(dir.xz);
  let turn = select(1.0, dot(dir.xz, SUN_BEARING) / flat, flat > 1e-5);
  let sunward = pow(max(dot(dir, SUN_DIR), 0.0), GLANCE_SUNWARD);
  return
    SUN_IRRADIANCE * exp(
      SKY_GLANCE[0]
        + lift * (SKY_GLANCE[1] + lift * SKY_GLANCE[2])
        + turn * (SKY_GLANCE[3]
          + lift * (SKY_GLANCE[4] + lift * SKY_GLANCE[5])
          + turn * (SKY_GLANCE[6] + lift * (SKY_GLANCE[7] + lift * SKY_GLANCE[8])))
        + sunward * SKY_GLANCE[9],
    );
}

/// What a white face square to the sun shows \`km\` kilometres over the sea.
fn sunThrough(km: f32) -> vec3f {
  return
    SUN_WHITE * exp(SUN_LOG_FLAT + km * (SUN_LOG_SLOPE + km * SUN_LOG_CURVE));
}

/// The share of the sun's own light that reaches the eye along a ray near
/// the sun.
fn sunSeen(dir: vec3f) -> vec3f {
  return EYE_SUN * exp(EYE_SUN_SLOPE * (dir.y - SUN_DIR.y));
}

/// The share of light that crosses \`metres\` of the air at the sea's level.
fn airThrough(metres: f32) -> vec3f {
  return exp(-AIR_PER_METRE * metres);
}
`,l.c,y);e.s(["f",0,b],850725);let x=(0,r.K)("nature/shared/air/aerial",`
/// \`colour\`, the light of a surface \`metres\` off along unit \`viewDir\` from the
/// eye, as it arrives through the air between. What the air takes it gives
/// back as the sky's own light at the horizon on that bearing.
fn aerial(colour: vec3f, viewDir: vec3f, metres: f32) -> vec3f {
  let through = airThrough(metres);
  let horizon = clearSky(vec3f(viewDir.x, 0.0, viewDir.z));
  return colour * through + horizon * (1.0 - through);
}
`,b);e.s(["f",0,x],928977)},700864,260531,76709,445923,900372,224241,561944,e=>{"use strict";var t=e.i(555249);e.i(530434);let a={top:1e5,rayleigh:{scatter:[5802e-9,13558e-9,331e-7],height:8e3},mie:{scatter:[4e-5,43e-6,47e-6],absorb:[4e-6,4e-6,45e-7],height:1200,lean:.8},ozone:{absorb:[65e-8,1881e-9,85e-9],centre:25e3,half:15e3},albedo:[.04,.05,.065]},r=(0,t.K)("nature/shared/air/air-medium",`
const AIR_TOP = ${(0,t.W)(a.top)};
const GAS_SCATTER = ${(0,t.E)(a.rayleigh.scatter)};
const GAS_HEIGHT = ${(0,t.W)(a.rayleigh.height)};
const HAZE_SCATTER = ${(0,t.E)(a.mie.scatter)};
const HAZE_ABSORB = ${(0,t.E)(a.mie.absorb)};
const HAZE_HEIGHT = ${(0,t.W)(a.mie.height)};
const HAZE_LEAN = ${(0,t.W)(a.mie.lean)};
const OZONE_ABSORB = ${(0,t.E)(a.ozone.absorb)};
const OZONE_CENTRE = ${(0,t.W)(a.ozone.centre)};
const OZONE_HALF = ${(0,t.W)(a.ozone.half)};
const AIR_GROUND_ALBEDO = ${(0,t.E)(a.albedo)};
`);e.s(["Y",0,a,"b",0,r],260531);let s=(0,t.K)("nature/shared/air/air-shell",`
const AIR_PI = 3.14159265;
/// What every table of scattered light is multiplied by when stored: deep
/// twilight is a millionth of the sun, below where a 16-bit float keeps its
/// ten bits of grain, and the air's brightest glow is a few times the sun.
const AIR_STORED = 4096.0;

/// What the air's tables were last drawn for, and the light they are scaled to.
struct Air {
  /// Toward the sun, unit, in the scene's frame.
  sun: vec3f,
  /// The eye's height above the ground, metres.
  height: f32,
  /// Straight up at the eye, unit, in the scene's frame.
  up: vec3f,
  /// The planet's radius, metres.
  ground: f32,
  /// The level direction under the sun at the eye, unit.
  sunward: vec3f,
  /// The power a ray's distance axis is bent by: 2 packs samples toward an eye
  /// inside the air, 1 spreads them evenly for one above it.
  bend: f32,
  /// The sun's irradiance above the air on a face square to it, scene units.
  light: vec3f,
  /// The cosine between the sun and straight up at the eye.
  lift: f32,
}

/// The two distances at which a ray leaving \`height\` at \`cosine\` to up crosses
/// the shell \`shell\` above the ground, near then far; a ray that misses the
/// shell is taken to graze it.
fn shellCrossings(ground: f32, height: f32, cosine: f32, shell: f32) -> vec2f {
  let along = (ground + height) * cosine;
  let gap = (height - shell) * (2.0 * ground + height + shell);
  let root = sqrt(max(along * along - gap, 0.0));
  if (along < 0.0) {
    let far = root - along;
    return vec2f(gap / far, far);
  }
  let near = -along - root;
  return vec2f(near, select(gap / near, 0.0, near == 0.0));
}

/// The metres from \`height\` to its horizon.
fn toHorizon(ground: f32, height: f32) -> f32 {
  return sqrt(height * (2.0 * ground + height));
}

/// The angle from straight up to the horizon, seen from \`height\`.
fn horizonAngle(ground: f32, height: f32) -> f32 {
  return 0.5 * AIR_PI + atan2(toHorizon(ground, height), ground);
}

/// Whether a ray leaving \`height\` at \`cosine\` to up runs into the ground.
fn meetsGround(ground: f32, height: f32, cosine: f32) -> bool {
  let along = (ground + height) * cosine;
  return cosine < 0.0 && along * along >= height * (2.0 * ground + height);
}

/// The stretch of a ray that lies in the air, as distances from its start:
/// from where it enters, or the start, to where it leaves or — \`down\` — meets
/// the ground. Empty, both ends equal, for a ray that never enters.
fn airSpan(ground: f32, height: f32, cosine: f32, down: bool) -> vec2f {
  let top = shellCrossings(ground, height, cosine, AIR_TOP);
  if (top.y <= 0.0 || (height > AIR_TOP && top.x >= top.y)) {
    return vec2f(0.0);
  }
  let begin = max(top.x, 0.0);
  if (down) {
    return
      vec2f(begin, max(shellCrossings(ground, height, cosine, 0.0).x, begin));
  }
  return vec2f(begin, top.y);
}

/// The height of the point \`far\` metres along a ray leaving \`height\` at
/// \`cosine\` to up.
fn heightAlong(ground: f32, height: f32, cosine: f32, far: f32) -> f32 {
  let radius = ground + height;
  let rise = far * far + 2.0 * radius * far * cosine;
  return height + rise / (sqrt(max(radius * radius + rise, 0.0)) + radius);
}

/// What a metre of air does to light at a height, per channel.
struct AirMix {
  /// What the gas scatters.
  gas: vec3f,
  /// What the haze scatters.
  haze: vec3f,
  /// Everything a beam loses, scattered or absorbed.
  fade: vec3f,
}

fn airMix(height: f32) -> AirMix {
  let up = max(height, 0.0);
  let gas = exp(-up / GAS_HEIGHT);
  let haze = exp(-up / HAZE_HEIGHT);
  let ozone = max(0.0, 1.0 - abs(up - OZONE_CENTRE) / OZONE_HALF);
  return
    AirMix(
      GAS_SCATTER * gas,
      HAZE_SCATTER * haze,
      GAS_SCATTER * gas
        + (HAZE_SCATTER + HAZE_ABSORB) * haze
        + OZONE_ABSORB * ozone,
    );
}

/// The share of scattered light the gas sends \`cosine\` off its way, per steradian.
fn gasPhase(cosine: f32) -> f32 {
  return 3.0 / (16.0 * AIR_PI) * (1.0 + cosine * cosine);
}

/// The same for the haze (Cornette and Shanks).
fn hazePhase(cosine: f32) -> f32 {
  let lean = HAZE_LEAN * HAZE_LEAN;
  return
    3.0
      / (8.0 * AIR_PI)
      * (1.0 - lean)
      * (1.0 + cosine * cosine)
      / ((2.0 + lean) * pow(1.0 + lean - 2.0 * HAZE_LEAN * cosine, 1.5));
}

/// Where a unit coordinate falls among \`size\` texel centres, first to last.
fn amongTexels(unit: f32, size: f32) -> f32 {
  return (clamp(unit, 0.0, 1.0) * (size - 1.0) + 0.5) / size;
}
`,r);e.s(["f",0,s],76709);let i=(0,t.K)("nature/shared/air/air-by-sun",`
/// The height and the sun's cosine to up a unit place in such a table stands
/// for. The cosine is clamped because a driver free to fuse \`2x - 1\` lands
/// the last column a hair past 1, and the bakes take its sine.
fn bySunPlace(unit: vec2f) -> vec2f {
  let turned = clamp(2.0 * unit.x - 1.0, -1.0, 1.0);
  return vec2f(AIR_TOP * unit.y * unit.y, turned * abs(turned));
}

/// Such a table read at a height and a sun's cosine to up.
fn airBySun(
  table: texture_2d<f32>,
  bilinear: sampler,
  height: f32,
  sunCosine: f32,
) -> vec3f {
  let size = vec2f(textureDimensions(table));
  let spot =
    vec2f(
      amongTexels(0.5 + 0.5 * sign(sunCosine) * sqrt(abs(sunCosine)), size.x),
      amongTexels(sqrt(max(height, 0.0) / AIR_TOP), size.y),
    );
  return textureSampleLevel(table, bilinear, spot, 0.0).rgb / AIR_STORED;
}
`,r,s);e.s(["f",0,i],445923);let o=(0,t.K)("nature/shared/air/air-dome",`
/// The angles from straight up, seen from \`height\`, of the horizon and of the
/// highest ray that still meets the air.
fn domeEdges(ground: f32, height: f32) -> vec2f {
  let above = max(height - AIR_TOP, 0.0);
  let top =
    select(
      0.0,
      0.5 * AIR_PI + atan2(
        sqrt(above * (2.0 * ground + height + AIR_TOP)),
        ground + AIR_TOP,
      ),
      above > 0.0,
    );
  return vec2f(horizonAngle(ground, height), top);
}

/// Whether a ray at \`cosine\` to up belongs to the lower half: the one that
/// ends on the ground.
fn domeDown(ground: f32, height: f32, cosine: f32) -> bool {
  return acos(clamp(cosine, -1.0, 1.0)) > horizonAngle(ground, height);
}

/// A ray the table holds: its angle from straight up, its turn from the sun's
/// bearing, and whether it is of the lower half.
struct DomeRay {
  angle: f32,
  turn: f32,
  down: bool,
}

/// The ray at texel \`at\` of a table \`size\` texels across and up.
fn domeRay(ground: f32, height: f32, at: vec2u, size: vec2u) -> DomeRay {
  let edges = domeEdges(ground, height);
  let half = size.y / 2u;
  let across = f32(at.x) / f32(size.x - 1u);
  let turn = AIR_PI * across * across;
  if (at.y < half) {
    let off = f32(half - 1u - at.y) / f32(half - 1u);
    return DomeRay(edges.x + off * off * (AIR_PI - edges.x), turn, true);
  }
  let off = f32(at.y - half) / f32(half - 1u);
  return DomeRay(edges.x - off * off * (edges.x - edges.y), turn, false);
}

/// Where a ray at \`cosine\` to up and \`turn\` from the sun's bearing falls in a
/// table \`size\` texels across and up.
fn domeSpot(
  ground: f32,
  height: f32,
  cosine: f32,
  turn: f32,
  size: vec2f,
) -> vec2f {
  let edges = domeEdges(ground, height);
  let angle = acos(clamp(cosine, -1.0, 1.0));
  let half = 0.5 * size.y;
  let across = amongTexels(sqrt(turn / AIR_PI), size.x);
  if (angle > edges.x) {
    let off = sqrt(clamp((angle - edges.x) / (AIR_PI - edges.x), 0.0, 1.0));
    return vec2f(across, (half - 0.5 - off * (half - 1.0)) / size.y);
  }
  let off =
    sqrt(clamp((edges.x - angle) / max(edges.x - edges.y, 1e-6), 0.0, 1.0));
  return vec2f(across, (half + 0.5 + off * (half - 1.0)) / size.y);
}

/// The cosine between the sun and a ray at \`angle\` from up and \`turn\` from the
/// sun's bearing, the sun at \`lift\`'s cosine to up.
fn domeToSun(angle: f32, turn: f32, lift: f32) -> f32 {
  return
    cos(angle) * lift + sin(angle)
      * sqrt(max(1.0 - lift * lift, 0.0))
      * cos(turn);
}
`,r,s);e.s(["f",0,o],900372);let n=(0,t.K)("nature/shared/air/air-slot",`const AIR_GROUP = ${String(2)};`);e.s(["x",0,2,"g",0,n],224241);let l=(0,t.K)("nature/shared/air/air-through",`
/// The height and cosine to up a unit place in the table stands for.
fn throughRay(ground: f32, unit: vec2f) -> vec2f {
  let reach = toHorizon(ground, AIR_TOP);
  let level = reach * unit.y;
  let height = level * level / (sqrt(level * level + ground * ground) + ground);
  let least = AIR_TOP - height;
  let far = least + unit.x * (level + reach - least);
  if (far <= 0.0) {
    return vec2f(height, 1.0);
  }
  let cosine =
    (reach * reach - level * level - far * far) / (2.0
      * (ground + height)
      * far);
  return vec2f(height, clamp(cosine, -1.0, 1.0));
}

/// What the air keeps, per channel, of a beam leaving \`height\` at \`cosine\` to
/// up and running on to space: nothing where the ground is in its way.
fn airThrough(
  table: texture_2d<f32>,
  bilinear: sampler,
  ground: f32,
  height: f32,
  cosine: f32,
) -> vec3f {
  if (meetsGround(ground, height, cosine)) {
    return vec3f(0.0);
  }
  var begin = max(height, 0.0);
  var tilt = cosine;
  if (height > AIR_TOP) {
    let entry = shellCrossings(ground, height, cosine, AIR_TOP);
    if (entry.y <= 0.0 || entry.x >= entry.y) {
      return vec3f(1.0);
    }
    tilt = ((ground + height) * cosine + entry.x) / (ground + AIR_TOP);
    begin = AIR_TOP;
  }
  let reach = toHorizon(ground, AIR_TOP);
  let level = toHorizon(ground, begin);
  let least = AIR_TOP - begin;
  let far = shellCrossings(ground, begin, tilt, AIR_TOP).y;
  let size = vec2f(textureDimensions(table));
  let spot =
    vec2f(
      amongTexels((far - least) / (level + reach - least), size.x),
      amongTexels(level / reach, size.y),
    );
  return textureSampleLevel(table, bilinear, spot, 0.0).rgb;
}
`,r,s);e.s(["f",0,l],561944);let h=(0,t.K)("nature/shared/air/air-light",`
@group(AIR_GROUP) @binding(0) var<uniform> air: Air;
@group(AIR_GROUP) @binding(1) var airBilinear: sampler;
@group(AIR_GROUP) @binding(2) var airThroughTable: texture_2d<f32>;
@group(AIR_GROUP) @binding(3) var airDaylightTable: texture_2d<f32>;
@group(AIR_GROUP) @binding(4) var airSkyTable: texture_2d<f32>;
@group(AIR_GROUP) @binding(5) var airGlowTable: texture_3d<f32>;
@group(AIR_GROUP) @binding(6) var airVeilTable: texture_3d<f32>;

/// The turn of \`dir\` from the sun's bearing about up at the eye, zero to half
/// a circle, \`cosine\` being its cosine to up.
fn airTurn(dir: vec3f, cosine: f32) -> f32 {
  let level = dir - air.up * cosine;
  let size = dot(level, level);
  if (size < 1e-12) {
    return 0.0;
  }
  return acos(clamp(dot(level, air.sunward) / sqrt(size), -1.0, 1.0));
}

/// The clear sky's radiance down \`dir\` from the eye: the air's own light the
/// whole way to space or to the ground, with neither the sun's disc nor the
/// ground's light in it.
fn airSky(dir: vec3f) -> vec3f {
  let cosine = dot(dir, air.up);
  let spot =
    domeSpot(
      air.ground,
      air.height,
      cosine,
      airTurn(dir, cosine),
      vec2f(textureDimensions(airSkyTable)),
    );
  return
    air.light
      * textureSampleLevel(airSkyTable, airBilinear, spot, 0.0).rgb
      / AIR_STORED;
}

/// The metres from the eye to the ground down \`dir\`; negative where the ray
/// clears the planet.
fn airToGround(dir: vec3f) -> f32 {
  let cosine = dot(dir, air.up);
  if (!domeDown(air.ground, air.height, cosine)) {
    return -1.0;
  }
  return shellCrossings(air.ground, air.height, cosine, 0.0).x;
}

/// The air between the eye and a point.
struct AirReach {
  /// The radiance the air adds on the way.
  glow: vec3f,
  /// What the air keeps of the point's own radiance, per channel.
  kept: vec3f,
}

/// The air between the eye and the point \`metres\` along \`dir\`: a fragment
/// shows \`colour * kept + glow\`.
fn airReach(dir: vec3f, metres: f32) -> AirReach {
  let cosine = dot(dir, air.up);
  let span =
    airSpan(
      air.ground,
      air.height,
      cosine,
      domeDown(air.ground, air.height, cosine),
    );
  if (span.y <= span.x) {
    return AirReach(vec3f(0.0), vec3f(1.0));
  }
  let share = clamp((metres - span.x) / (span.y - span.x), 0.0, 1.0);
  let size = vec3f(textureDimensions(airGlowTable));
  let spot =
    vec3f(
      domeSpot(air.ground, air.height, cosine, airTurn(dir, cosine), size.xy),
      amongTexels(pow(share, 1.0 / air.bend), size.z),
    );
  return
    AirReach(
      air.light
        * share
        / AIR_STORED
        * textureSampleLevel(airGlowTable, airBilinear, spot, 0.0).rgb,
      exp(
        -share * textureSampleLevel(airVeilTable, airBilinear, spot, 0.0).rgb,
      ),
    );
}

/// What the whole air keeps, per channel, of a beam leaving \`height\` at
/// \`cosine\` to up there and running on to space — the sun's disc or a star
/// seen through it. Nothing where the planet is in the way.
fn airKept(height: f32, cosine: f32) -> vec3f {
  return airThrough(airThroughTable, airBilinear, air.ground, height, cosine);
}

/// The sun's irradiance on a face square to it at \`height\`, the sun at
/// \`sunCosine\` to up there: nothing in the planet's shadow.
fn airSunlight(height: f32, sunCosine: f32) -> vec3f {
  return air.light * airKept(height, sunCosine);
}

/// The sky's irradiance on a level face at \`height\`, the sun at \`sunCosine\`
/// to up there.
fn airSkylight(height: f32, sunCosine: f32) -> vec3f {
  return air.light * airBySun(airDaylightTable, airBilinear, height, sunCosine);
}
`,i,o,s,n,l);e.s(["f",0,h],700864)},632756,e=>{"use strict";var t=e.i(10012);let a={ground:6360,top:6460,rayleigh:{scatter:[.005802,.013558,.0331],height:8},mie:{scatter:[.04,.043,.047],absorb:[.004,.004,.0045],height:1.2,g:.8},ozone:{absorb:[65e-5,.001881,85e-6],centre:25,half:15},albedo:[.04,.05,.065]},r={width:128,height:64},s={width:8,height:24},i=a.ground,o=a.top,n=Math.sqrt(o*o-i*i),l=e=>[e(0),e(1),e(2)],h=e=>({rayleigh:Math.exp(-e/a.rayleigh.height),mie:Math.exp(-e/a.mie.height),ozone:Math.max(0,1-Math.abs(e-a.ozone.centre)/a.ozone.half)}),f=e=>{let t=h(e);return{rayleigh:l(e=>a.rayleigh.scatter[e]*t.rayleigh),mie:l(e=>a.mie.scatter[e]*t.mie)}},d=e=>{let t=h(e);return l(e=>a.rayleigh.scatter[e]*t.rayleigh+(a.mie.scatter[e]+a.mie.absorb[e])*t.mie+a.ozone.absorb[e]*t.ozone)},u=(e,t)=>-e*t+Math.sqrt(Math.max(0,e*e*(t*t-1)+o*o)),c=(e,t)=>{let a=e*e*(t*t-1)+i*i;return t<0&&a>=0?-e*t-Math.sqrt(a):null},g=(e,t)=>{let a=u(e,t)/40,r=[0,0,0];for(let s=0;s<40;s++){let o=(s+.5)*a,n=d(Math.max(0,Math.sqrt(o*o+2*e*t*o+e*e)-i));for(let e of[0,1,2])r[e]=(r[e]??0)+n[e]*a}return l(e=>r[e]??0)},p=({width:e,height:t},a)=>{let r=new Float32Array(e*t*4);for(let s=0;s<t;s++)for(let i=0;i<e;i++){let o=a(i/(e-1),s/(t-1));r.set([...o,1],(s*e+i)*4)}return{width:e,height:t,data:r}},m=(e,a,r)=>{let s=(0,t.Y)(a)*(e.width-1),i=(0,t.Y)(r)*(e.height-1),o=Math.min(Math.floor(s),e.width-2),n=Math.min(Math.floor(i),e.height-2),h=s-o,f=i-n,d=(t,a,r)=>e.data[((n+a)*e.width+o+t)*4+r]??0;return l(e=>(d(0,0,e)*(1-h)+d(1,0,e)*h)*(1-f)+(d(0,1,e)*(1-h)+d(1,1,e)*h)*f)},v=e=>{let t=null;return()=>(t??={value:e()}).value},w=v(()=>p(r,(e,t)=>{let a,r,s,h,{r:f,mu:d}=(h=(s=o-(r=Math.hypot(a=t*n,i)))+e*(a+n-s),{r,mu:Math.min(1,Math.max(-1,0===h?1:(n*n-a*a-h*h)/(2*r*h)))}),u=g(f,d);return l(e=>Math.exp(-u[e]))})),y=(e,t)=>{let a,r;return null!==c(e,t)?[0,0,0]:m(w(),...(a=Math.sqrt(Math.max(0,e*e-i*i)),r=o-e,[(u(e,t)-r)/(a+n-r),a/n]))},b=v(()=>{let e=g(i,1),t=l(t=>Math.exp(-e[t])),a=Math.max(...t);return l(e=>a/t[e])}),x=(e,t,a)=>Math.sqrt(Math.max(0,a*a+2*e*t*a+e*e)),S=1/(4*Math.PI),_=({r:e,mu:t,sun:a,between:r},s,o,n)=>{let h=[0,0,0],f=[1,1,1],u=0;for(let c=0;c<o;c++){let g=s*((c+1)/o)**2,p=g-u,m=u+.5*p;u=g;let v=x(e,t,m),w=d(Math.max(0,v-i)),y=l(e=>Math.exp(-w[e]*p)),b=l(e=>(f[e]??0)*(1-y[e])/Math.max(w[e],1e-9)),S=n(v,(e*a+m*r)/v,b);for(let e of[0,1,2])h[e]=(h[e]??0)+b[e]*S[e],f[e]=(f[e]??0)*y[e]}return{light:l(e=>h[e]??0),through:l(e=>f[e]??0)}},E=(e,t)=>{let a=c(e,t);return null===a?{reach:u(e,t),lands:!1}:{reach:a,lands:!0}},A=e=>{let t=y(i,e);return l(r=>a.albedo[r]*t[r]*Math.max(0,e)/Math.PI)},T=v(()=>p(s,(e,t)=>((e,t)=>{let a=[0,0,0],r=[0,0,0];for(let s=0;s<6;s++)for(let o=0;o<6;o++){let n=1-2*(s+.5)/6,h=n*t+Math.sqrt(Math.max(0,(1-n*n)*(1-t*t)))*Math.cos(Math.PI*(o+.5)/6),{reach:d,lands:u}=E(e,n),c=[0,0,0],g=_({r:e,mu:n,sun:t,between:h},d,16,(e,t,a)=>{let r=f(e-i),s=y(e,t);for(let e of[0,1,2])c[e]=(c[e]??0)+a[e]*(r.rayleigh[e]+r.mie[e]);return l(e=>(r.rayleigh[e]+r.mie[e])*s[e]*S)}),p=u?A((e*t+d*h)/i):[0,0,0];for(let e of[0,1,2])a[e]=(a[e]??0)+(g.light[e]+g.through[e]*p[e])/36,r[e]=(r[e]??0)+(c[e]??0)/36}return l(e=>(a[e]??0)/(1-Math.min(.95,r[e]??0)))})(i+.01+t*t*(o-i-.02),-.2+.7*e)));e.s(["C",0,a,"$",0,b,"G",0,d,"B",0,A,"U",0,_,"t",0,l,"A",0,E,"W",0,m,"X",0,T,"D",0,(e,a)=>[(a- -.2)/.7,Math.sqrt((0,t.Y)((e-i)/(o-i)))],"V",0,f,"i",0,y])},372443,774302,899209,510695,569872,e=>{"use strict";e.i(928977),e.i(700864);var t=e.i(260531);e.i(224241),e.i(530434);var a=e.i(555249),r=e.i(445923),s=e.i(76709),i=e.i(561944);let o=(0,a.K)("nature/shared/air/air-march",`
/// A ray by where it starts and how it lies to the sun.
struct AirRay {
  /// The planet's radius, metres.
  ground: f32,
  /// The start's height above the ground, metres.
  height: f32,
  /// The ray's cosine to up at its start.
  cosine: f32,
  /// The sun's cosine to up at its start.
  sunCosine: f32,
  /// The cosine between the ray and the sun.
  between: f32,
}

/// A point on a ray: its height, and the sun's cosine to up there.
struct AirSpot {
  height: f32,
  sunCosine: f32,
}

fn alongRay(ray: AirRay, far: f32) -> AirSpot {
  let height = heightAlong(ray.ground, ray.height, ray.cosine, far);
  let sunCosine =
    ((ray.ground + ray.height) * ray.sunCosine + far * ray.between) / (ray.ground + height);
  return AirSpot(height, clamp(sunCosine, -1.0, 1.0));
}

/// The metres of a slice \`length\` long that count, per channel, once the
/// slice's own dimming at \`fade\` a metre is taken off what it sends back.
fn sliceYield(fade: vec3f, length: f32) -> vec3f {
  let depth = fade * length;
  return
    select(
      (1.0 - exp(-depth)) / max(fade, vec3f(1e-30)),
      length * (1.0 - 0.5 * depth),
      depth < vec3f(1e-3),
    );
}

/// What a stretch of air adds and takes.
struct AirLit {
  /// The light it sends to the stretch's near end.
  glow: vec3f,
  /// Its optical depth: light crossing it keeps \`exp(-veil)\`.
  veil: vec3f,
}

/// The slice of \`ray\` between \`begin\` and \`to\` metres, judged at its middle:
/// the sun's light scattered once, and \`many\`'s light scattered more than once.
fn airSlice(
  through: texture_2d<f32>,
  many: texture_2d<f32>,
  bilinear: sampler,
  ray: AirRay,
  begin: f32,
  to: f32,
) -> AirLit {
  let spot = alongRay(ray, 0.5 * (begin + to));
  let mix = airMix(spot.height);
  let once =
    airThrough(
      through,
      bilinear,
      ray.ground,
      spot.height,
      spot.sunCosine,
    ) * (mix.gas * gasPhase(ray.between) + mix.haze * hazePhase(ray.between));
  let again =
    (mix.gas + mix.haze) * airBySun(
      many,
      bilinear,
      spot.height,
      spot.sunCosine,
    );
  return
    AirLit(
      (once + again) * sliceYield(mix.fade, to - begin),
      mix.fade * (to - begin),
    );
}

/// \`lit\` with the slice \`next\` beyond it.
fn litWith(lit: AirLit, next: AirLit) -> AirLit {
  return AirLit(lit.glow + exp(-lit.veil) * next.glow, lit.veil + next.veil);
}

/// The whole of \`ray\` between \`span\`'s ends in \`steps\` slices, their edges
/// spaced by the power \`bend\`.
fn airWalk(
  through: texture_2d<f32>,
  many: texture_2d<f32>,
  bilinear: sampler,
  ray: AirRay,
  span: vec2f,
  steps: i32,
  bend: f32,
) -> AirLit {
  var lit = AirLit(vec3f(0.0), vec3f(0.0));
  var begin = span.x;
  for (var i = 1; i <= steps; i++) {
    let to = mix(span.x, span.y, pow(f32(i) / f32(steps), bend));
    lit = litWith(lit, airSlice(through, many, bilinear, ray, begin, to));
    begin = to;
  }
  return lit;
}
`,r.f,s.f,i.f),n=(0,a.K)("nature/shared/air/air-daylight-bake",`
@group(0) @binding(0) var<uniform> air: Air;
@group(0) @binding(1) var bilinear: sampler;
@group(0) @binding(2) var through: texture_2d<f32>;
@group(0) @binding(3) var many: texture_2d<f32>;
@group(0) @binding(4) var daylightOut: texture_storage_2d<rgba16float, write>;

/// Rings of the dome tried, each holding an equal share of what a level face
/// takes, and the rays in each over the half circle to one side of the sun.
const DAYLIGHT_RINGS = 8;
const DAYLIGHT_SPOKES = 16;
const DAYLIGHT_STEPS = 24;

@compute @workgroup_size(8, 8)
fn bakeDaylight(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(daylightOut);
  let place = bySunPlace(vec2f(id.xy) / vec2f(size - 1u));
  let sunLevel = sqrt(max(1.0 - place.y * place.y, 0.0));
  var sum = vec3f(0.0);
  for (var i = 0; i < DAYLIGHT_RINGS; i++) {
    let cosine = sqrt((f32(i) + 0.5) / f32(DAYLIGHT_RINGS));
    let level = sqrt(max(1.0 - cosine * cosine, 0.0));
    let span = airSpan(air.ground, place.x, cosine, false);
    for (var j = 0; j < DAYLIGHT_SPOKES; j++) {
      let turn = AIR_PI * (f32(j) + 0.5) / f32(DAYLIGHT_SPOKES);
      let between = cosine * place.y + level * sunLevel * cos(turn);
      let ray = AirRay(air.ground, place.x, cosine, place.y, between);
      sum +=
        airWalk(through, many, bilinear, ray, span, DAYLIGHT_STEPS, 2.0).glow;
    }
  }
  let daylight = sum * AIR_PI / f32(DAYLIGHT_RINGS * DAYLIGHT_SPOKES);
  textureStore(daylightOut, id.xy, vec4f(AIR_STORED * daylight, 1.0));
}
`,r.f,o,s.f),l=(0,a.K)("nature/shared/air/air-many-bake",`
@group(0) @binding(0) var<uniform> air: Air;
@group(0) @binding(1) var bilinear: sampler;
@group(0) @binding(2) var through: texture_2d<f32>;
@group(0) @binding(3) var manyOut: texture_storage_2d<rgba16float, write>;

/// Directions tried from each place, along each of two axes of the sphere.
const MANY_SPOKES = 8;
const MANY_STEPS = 20;

@compute @workgroup_size(8, 8)
fn bakeMany(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(manyOut);
  let place = bySunPlace(vec2f(id.xy) / vec2f(size - 1u));
  let sunLevel = sqrt(max(1.0 - place.y * place.y, 0.0));
  var second = vec3f(0.0);
  var share = vec3f(0.0);
  for (var i = 0; i < MANY_SPOKES; i++) {
    let cosine = 1.0 - 2.0 * (f32(i) + 0.5) / f32(MANY_SPOKES);
    let level = sqrt(max(1.0 - cosine * cosine, 0.0));
    for (var j = 0; j < MANY_SPOKES; j++) {
      let turn = 2.0 * AIR_PI * (f32(j) + 0.5) / f32(MANY_SPOKES);
      let between = cosine * place.y + level * sunLevel * cos(turn);
      let ray = AirRay(air.ground, place.x, cosine, place.y, between);
      let down = meetsGround(air.ground, place.x, cosine);
      let span = airSpan(air.ground, place.x, cosine, down);
      var kept = vec3f(1.0);
      var begin = 0.0;
      for (var k = 1; k <= MANY_STEPS; k++) {
        let edge = f32(k) / f32(MANY_STEPS);
        let to = span.y * edge * edge;
        let spot = alongRay(ray, 0.5 * (begin + to));
        let mix = airMix(spot.height);
        let sent =
          kept * (mix.gas + mix.haze) * sliceYield(mix.fade, to - begin);
        let sun =
          airThrough(
            through,
            bilinear,
            air.ground,
            spot.height,
            spot.sunCosine,
          );
        second += sent * sun / (4.0 * AIR_PI);
        share += sent;
        kept *= exp(-mix.fade * (to - begin));
        begin = to;
      }
      if (down) {
        let landed = alongRay(ray, span.y);
        let sun =
          airThrough(through, bilinear, air.ground, 0.0, landed.sunCosine);
        second +=
          kept * sun * max(landed.sunCosine, 0.0) * AIR_GROUND_ALBEDO / AIR_PI;
      }
    }
  }
  let spokes = f32(MANY_SPOKES * MANY_SPOKES);
  let many = second / spokes / (1.0 - min(share / spokes, vec3f(0.95)));
  textureStore(manyOut, id.xy, vec4f(AIR_STORED * many, 1.0));
}
`,r.f,o,t.b,s.f,i.f);var h=e.i(900372);let f=(0,a.K)("nature/shared/air/air-reach-bake",`
@group(0) @binding(0) var<uniform> air: Air;
@group(0) @binding(1) var bilinear: sampler;
@group(0) @binding(2) var through: texture_2d<f32>;
@group(0) @binding(3) var many: texture_2d<f32>;
@group(0) @binding(4) var glowOut: texture_storage_3d<rgba16float, write>;
@group(0) @binding(5) var veilOut: texture_storage_3d<rgba16float, write>;

/// Slices walked between one stored distance and the next.
const REACH_SLICES = 2;

/// The most a 16-bit float holds.
const HALF_MOST = 65504.0;

/// \`glow\` over the \`share\` of the stretch it covers, as the table holds it.
/// A ray just over the horizon toward the sun gathers nearly all its glow in
/// the first few hundredths of a stretch that runs on to the air's top, which
/// is more per share than the format holds — and one texel past it is an
/// infinity every lookup beside it turns into no number at all.
fn glowStored(glow: vec3f, share: f32) -> vec4f {
  return vec4f(min(AIR_STORED * glow / share, vec3f(HALF_MOST)), 1.0);
}

@compute @workgroup_size(8, 8)
fn bakeReach(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(glowOut);
  let aim = domeRay(air.ground, air.height, id.xy, size.xy);
  let cosine = cos(aim.angle);
  let ray =
    AirRay(
      air.ground,
      air.height,
      cosine,
      air.lift,
      domeToSun(aim.angle, aim.turn, air.lift),
    );
  let span = airSpan(air.ground, air.height, cosine, aim.down);
  let edges = (i32(size.z) - 1) * REACH_SLICES;
  var lit = AirLit(vec3f(0.0), vec3f(0.0));
  var begin = span.x;
  for (var i = 1; i <= edges; i++) {
    let share = pow(f32(i) / f32(edges), air.bend);
    let to = mix(span.x, span.y, share);
    lit = litWith(lit, airSlice(through, many, bilinear, ray, begin, to));
    begin = to;
    // The nearest stored distance is the eye itself, where both are nothing:
    // it holds what the first slice says they grow by.
    if (i == 1) {
      textureStore(glowOut, vec3u(id.xy, 0u), glowStored(lit.glow, share));
      textureStore(veilOut, vec3u(id.xy, 0u), vec4f(lit.veil / share, 1.0));
    }
    if (i % REACH_SLICES == 0) {
      let at = vec3u(id.xy, u32(i / REACH_SLICES));
      textureStore(glowOut, at, glowStored(lit.glow, share));
      textureStore(veilOut, at, vec4f(lit.veil / share, 1.0));
    }
  }
}
`,h.f,o,s.f),d=(0,a.K)("nature/shared/air/air-sky-bake",`
@group(0) @binding(0) var<uniform> air: Air;
@group(0) @binding(1) var bilinear: sampler;
@group(0) @binding(2) var through: texture_2d<f32>;
@group(0) @binding(3) var many: texture_2d<f32>;
@group(0) @binding(4) var skyOut: texture_storage_2d<rgba16float, write>;

const SKY_STEPS = 64;

@compute @workgroup_size(8, 8)
fn bakeSky(@builtin(global_invocation_id) id: vec3u) {
  let aim = domeRay(air.ground, air.height, id.xy, textureDimensions(skyOut));
  let cosine = cos(aim.angle);
  let ray =
    AirRay(
      air.ground,
      air.height,
      cosine,
      air.lift,
      domeToSun(aim.angle, aim.turn, air.lift),
    );
  let span = airSpan(air.ground, air.height, cosine, aim.down);
  let lit = airWalk(through, many, bilinear, ray, span, SKY_STEPS, air.bend);
  textureStore(skyOut, id.xy, vec4f(AIR_STORED * lit.glow, 1.0));
}
`,h.f,o,s.f),u=(0,a.K)("nature/shared/air/air-through-bake",`
@group(0) @binding(0) var<uniform> air: Air;
@group(0) @binding(1) var throughOut: texture_storage_2d<rgba16float, write>;

const THROUGH_STEPS = 40;

@compute @workgroup_size(8, 8)
fn bakeThrough(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(throughOut);
  let ray = throughRay(air.ground, vec2f(id.xy) / vec2f(size - 1u));
  let step =
    shellCrossings(air.ground, ray.x, ray.y, AIR_TOP).y / f32(THROUGH_STEPS);
  var depth = vec3f(0.0);
  for (var i = 0; i < THROUGH_STEPS; i++) {
    let far = (f32(i) + 0.5) * step;
    depth += airMix(heightAlong(air.ground, ray.x, ray.y, far)).fade * step;
  }
  textureStore(throughOut, id.xy, vec4f(exp(-depth), 1.0));
}
`,t.b,s.f,i.f),c=[256,64,1],g=[32,32,1],p=[64,16,1],m=[192,112,1],v=[64,64,32],w=1/64,y=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];e.s(["f",0,function(e,r){let s,i=t=>e.createTexture({size:t,dimension:t[2]>1?"3d":"2d",format:"rgba16float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}),o=i(c),h=i(g),b=i(p),x=i(m),S=i(v),_=i(v),E=[o,h,b,x,S,_],A=e.createBuffer({size:16*Float32Array.BYTES_PER_ELEMENT,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),T=e.createSampler({magFilter:"linear",minFilter:"linear"}),L=(t,r,s,i)=>{let o=e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({code:(0,a.a)([t])}),entryPoint:r}}),n=[{buffer:A},...s.length>0?[T]:[],...[...s,...i].map(e=>e.createView())],l=e.createBindGroup({layout:o.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))}),[h=1,f=1]=[i[0]?.width,i[0]?.height].map(e=>Math.ceil((e??1)/8));return e=>{let t=e.beginComputePass();t.setPipeline(o),t.setBindGroup(0,l),t.dispatchWorkgroups(h,f),t.end()}},R=[L(u,"bakeThrough",[],[o]),L(l,"bakeMany",[o],[h]),L(n,"bakeDaylight",[o,h],[b])],O=[L(d,"bakeSky",[o,h],[x]),L(f,"bakeReach",[o,h],[S,_])],I=new Float32Array(16),D=({sun:a,up:s,light:i},o)=>{let n,l,h,f,d,u;I.set([...a,o,...s,r,...(n=y(a,s),l=.9>Math.abs(s[1])?[0,1,0]:[1,0,0],f=y(h=1-n*n>1e-10?a:l,s),u=Math.hypot(...d=h.map((e,t)=>e-(s[t]??0)*f)),[(d[0]??0)/u,(d[1]??0)/u,(d[2]??0)/u])]),I.set([o>t.Y.top?1:2,...i,y(a,s)],11),e.queue.writeBuffer(A,0,I)};D({sun:[0,1,0],up:[0,1,0],height:0,light:[1,1,1]},0);let k=e.createCommandEncoder();for(let e of R)e(k);e.queue.submit([k.finish()]);let N={sampleType:"float"},z=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT|GPUShaderStage.COMPUTE,C=[o,b,x,S,_],H=e.createBindGroupLayout({entries:[{binding:0,visibility:z,buffer:{}},{binding:1,visibility:z,sampler:{}},...C.map((e,t)=>({binding:t+2,visibility:z,texture:{...N,viewDimension:e.dimension}}))]}),U=e.createBindGroup({layout:H,entries:[{binding:0,resource:{buffer:A}},{binding:1,resource:T},...C.map((e,t)=>({binding:t+2,resource:e.createView()}))]});return{layout:H,group:U,refresh:(e,t)=>{let{height:a,sun:r,up:i}=t,o=y(r,i),n=void 0===s||Math.abs(o-s.lift)>2e-4||Math.abs(a-s.height)>(s.height+16)*w;if(n&&(s={height:a,lift:o}),D(t,s?.height??a),n)for(let t of O)t(e);return n},dispose:()=>{for(let e of E)e.destroy();A.destroy()}}}],774302);var b=e.i(632756),x=e.i(850725);let S=(0,a.K)("nature/shared/world/sun-shadow",`
/// How much of the sun reaches \`p\` in the world frame: 1 in the sun, 0 in
/// the shadow of whatever the world stands in its way.
fn sunShadow(p: vec3f) -> f32 {
  return 1.0;
}
`);e.s(["f",0,S],899209);var _=e.i(839100);let E=(0,a.K)("nature/shared/air/daylight",`
/// The light on a matte face at \`p\` in the world frame: the sun where the
/// world's shadows let it through, and the sky's fill, more of it the more of
/// the sky the face looks at.
fn daylight(p: vec3f, normal: vec3f) -> vec3f {
  let sun = SUN_LIGHT * max(dot(normal, SUN_DIR), 0.0) * sunShadow(p);
  return sun + SKY_FILL * (0.5 + 0.5 * normal.y);
}
`,_.c,S);e.s(["f",0,E],510695);var A=e.i(574532);let T=[{g:.99,share:.02},{g:.95,share:.06}],L=T[1],R=A.F.map((e,t)=>{let a;return _.N*Math.PI*L.share*e*(b.C.mie.scatter[t]??0)*b.C.mie.height*(1/(Math.sin(a=Math.asin(_.K[1]))+.50572*(180*a/Math.PI+6.07995)**-1.6364))}),O=(0,a.K)("sky/sun-glow-numbers",`
const GLARE_G = ${(0,a.W)(T[0].g)};
const GLARE_SHARE = ${(0,a.W)(T[0].share)};
const AUREOLE_G = ${(0,a.W)(L.g)};
const AUREOLE_SHARE = ${(0,a.W)(L.share)};
const KASTEN_A = ${(0,a.W)(.50572)};
const KASTEN_B = ${(0,a.W)(6.07995)};
const KASTEN_C = ${(0,a.W)(-1.6364)};
const HAZE_OVERHEAD = ${(0,a.E)(b.C.mie.scatter.map(e=>e*b.C.mie.height))};
const SUN_HALO = ${(0,a.E)(R)};
`),I=(0,a.K)("nature/shared/air/sun-glow",`
/// The sun's angular radius, radians.
const SUN_RADIUS = 0.2666 * PI / 180.0;

/// What the disc shows at its middle, in the scene's units. The sun itself is
/// some forty-six thousand times a face it lights; a half float and the bloom
/// both want less, and past this the eye could not tell.
const DISC_LIGHT = 600.0;

fn henyey(c: f32, g: f32) -> f32 {
  return (1.0 - g * g) / (4.0 * PI * pow(1.0 + g * g - 2.0 * g * c, 1.5));
}

/// The haze's optical depth for scattering from the eye out along a ray
/// \`lift\` radians over the horizon, by Kasten and Young's air mass.
fn hazeDepth(lift: f32) -> vec3f {
  let degrees = max(lift, 0.0) * 180.0 / PI;
  let mass =
    1.0 / (sin(max(lift, 0.0)) + KASTEN_A * pow(degrees + KASTEN_B, KASTEN_C));
  return HAZE_OVERHEAD * mass;
}

/// The haze's forward lobes, scattered once. Near the sun the way to a
/// droplet and on to the eye is one straight line, so the light is the sun's
/// own through the whole air along \`dir\`.
fn aureole(dir: vec3f) -> vec3f {
  let c = dot(dir, SUN_DIR);
  let lobes =
    GLARE_SHARE * henyey(c, GLARE_G) + AUREOLE_SHARE * henyey(c, AUREOLE_G);
  let lift = asin(clamp(dir.y, -1.0, 1.0));
  let glow = SUN_IRRADIANCE * lobes * sunSeen(dir) * hazeDepth(lift);
  // Nothing round the disc outshines the disc.
  return glow / (1.0 + max(glow.r, max(glow.g, glow.b)) / (DISC_LIGHT * 0.5));
}

/// The aureole's broad lobe alone at the price of one power, for a mirror too
/// rough to show the rest.
fn sunHalo(dir: vec3f) -> vec3f {
  return SUN_HALO * henyey(dot(dir, SUN_DIR), AUREOLE_G);
}

/// The disc, \`edge\` a pixel's width in radians: darker and redder to the
/// limb, redder again toward the horizon, where its light has more air to
/// cross.
fn sunDisc(dir: vec3f, edge: f32) -> vec3f {
  let away = acos(clamp(dot(dir, SUN_DIR), -1.0, 1.0));
  let inside = 1.0 - smoothstep(SUN_RADIUS - edge, SUN_RADIUS + edge, away);
  if (inside <= 0.0) {
    return vec3f(0.0);
  }
  let across = clamp(away / SUN_RADIUS, 0.0, 1.0);
  let limb =
    pow(vec3f(sqrt(1.0 - across * across * 0.98)), vec3f(0.40, 0.50, 0.65));
  let reaching = sunSeen(dir);
  return DISC_LIGHT * limb * reaching / max(sunSeen(SUN_DIR).r, 1e-6) * inside;
}
`,_.c,x.f,A.M,O);e.s(["f",0,I],569872),e.s([],372443)},585201,785322,e=>{"use strict";var t=e.i(744630);let a={lift:8,turn:3},r=(e,t)=>{let a=[1,e];for(let r=2;r<t;r++)a.push(2*e*(a[r-1]??0)-(a[r-2]??0));return a.slice(0,t)},s=(e,t)=>{let a=t.length,r=(t,a)=>e[t]?.[a]??0;for(let s=0;s<a;s++){let i=s;for(let e=s+1;e<a;e++)Math.abs(r(e,s))>Math.abs(r(i,s))&&(i=e);[e[s],e[i]]=[e[i]??[],e[s]??[]],[t[s],t[i]]=[t[i]??0,t[s]??0];for(let i=s+1;i<a;i++){let o=r(i,s)/r(s,s),n=e[i]??[];for(let e=s;e<a;e++)n[e]=r(i,e)-o*r(s,e);t[i]=(t[i]??0)-o*(t[s]??0)}}let s=Array.from({length:a},()=>0);for(let e=a-1;e>=0;e--){let i=t[e]??0;for(let t=e+1;t<a;t++)i-=r(e,t)*(s[t]??0);s[e]=i/r(e,e)}return s};function i(e){let t=[Math.hypot(e[0],e[2]),e[1],0],a=[];for(let e=0;e<40;e++){let r=2*e/39-1,s=((r+1)/2)**3,i=Math.sqrt(1-s*s);for(let e=0;e<12;e++){let o=Math.PI*e/11;a.push({dir:[i*Math.cos(o),s,i*Math.sin(o)],toSun:t,axes:[r,Math.cos(o)]})}}return a}e.s(["L",0,a,"Y",0,i,"d",0,function(e){let o=a.lift*a.turn,n=i(e).map(({dir:e,toSun:s,axes:i})=>({basis:((e,t)=>{let s=r(e,a.lift);return r(t,a.turn).flatMap(e=>s.map(t=>t*e))})(...i),parts:(0,t.B)(e,s)})),l=(e,t)=>s(Array.from({length:o},(e,t)=>Array.from({length:o},(e,a)=>n.reduce((e,{basis:r})=>e+(r[t]??0)*(r[a]??0),0))),Array.from({length:o},(a,r)=>n.reduce((a,{basis:s,parts:i})=>a+(s[r]??0)*Math.log(i[e][t]),0))),h=e=>{let[t,a,r]=[l(e,0),l(e,1),l(e,2)];return t.map((e,t)=>[e,a[t]??0,r[t]??0])};return{rayleigh:h("rayleigh"),mie:h("mie"),many:h("many")}},"U",0,s],585201),e.i(211076);var o=e.i(838275);let n=(e,t,a)=>[1,e,e*e,t,t*e,t*e*e,t*t,t*t*e,t*t*e*e,Math.max(a,0)**8];e.s(["U",0,8,"t",0,function(e){let a=i(e).map(({dir:e,toSun:a,axes:r})=>({basis:n(...r,(0,o.Y)(e,a)),log:(0,t.Q)(e,a).map(e=>Math.log(e))})),r=n(0,0,0).length,l=e=>s(Array.from({length:r},(e,t)=>Array.from({length:r},(e,r)=>a.reduce((e,{basis:a})=>e+(a[t]??0)*(a[r]??0),0))),Array.from({length:r},(t,r)=>a.reduce((t,{basis:a,log:s})=>t+(a[r]??0)*(s[e]??0),0))),[h,f,d]=[l(0),l(1),l(2)];return h.map((e,t)=>[e,f[t]??0,d[t]??0])}],785322)},744630,e=>{"use strict";e.i(211076);var t=e.i(838275),a=e.i(632756);let r=a.C.ground+.002,s=(e,s)=>{let i=(0,t.Y)(e,s),{reach:o,lands:n}=(0,a.A)(r,e[1]),l={r:r,mu:e[1],sun:s[1],between:i},h=[0,0,0],f=[0,0,0],{light:d,through:u}=(0,a.U)(l,o,32,(e,t,r)=>{let s=(0,a.V)(e-a.C.ground),i=(0,a.i)(e,t),o=(0,a.W)((0,a.X)(),...(0,a.D)(e,t));for(let e of[0,1,2])h[e]=(h[e]??0)+r[e]*s.rayleigh[e]*i[e],f[e]=(f[e]??0)+r[e]*s.mie[e]*i[e];return(0,a.t)(e=>(s.rayleigh[e]+s.mie[e])*o[e])}),c=n?(0,a.B)((r*s[1]+o*i)/a.C.ground):[0,0,0];return{rayleigh:(0,a.t)(e=>h[e]??0),mie:(0,a.t)(e=>f[e]??0),many:(0,a.t)(e=>d[e]+u[e]*c[e])}},i=(e,r)=>{var i,o;let n,l,h,f;return i=s(e,r),l=3/(16*Math.PI)*(1+(n=o=(0,t.Y)(e,r))*n),f=3/(8*Math.PI)*((1-(h=a.C.mie.g)*h)*(1+o*o))/((2+h*h)*(1+h*h-2*h*o)**1.5),(0,a.t)(e=>i.rayleigh[e]*l+i.mie[e]*f+i.many[e])},o=(e,t)=>{let r=Math.hypot(e[0],e[2]),s=[0,0,0];for(let a=0;a<8;a++){let o=Math.sqrt((a+.5)/8),n=Math.sqrt(1-o*o);for(let a=0;a<8;a++){let l=Math.PI*(a+.5)/8,h=i([n*Math.cos(l),t*o,n*Math.sin(l)],[r,e[1],0]);for(let e of[0,1,2])s[e]=(s[e]??0)+h[e]}}return(0,a.t)(e=>(s[e]??0)*Math.PI/64)},n=4*Math.PI/180,l=Math.PI/4;e.s(["w",0,r,"Q",0,i,"R",0,e=>{let t=(0,a.i)(r,e[1]),s=8/Math.max(...t),h=e=>(0,a.t)(t=>e[t]*s);return{white:s,sun:h(t),sky:h(o(e,1)),ground:h(o(e,-1)),horizon:h((e=>{let t=Math.hypot(e[0],e[2]),r=[0,0,0];for(let a=0;a<8;a++){let s=l+(Math.PI-l)*(a+.5)/8,o=i([Math.cos(n)*Math.cos(s),Math.sin(n),Math.cos(n)*Math.sin(s)],[t,e[1],0]);for(let e of[0,1,2])r[e]=(r[e]??0)+o[e]}return(0,a.t)(e=>(r[e]??0)*Math.PI/8)})(e))}},"B",0,s])},839100,e=>{"use strict";var t=e.i(555249),a=e.i(744630);let r=Math.PI/180,s=9*r,i=-31*r,o=[Math.cos(s)*Math.cos(i),Math.sin(s),Math.cos(s)*Math.sin(i)],n=(0,a.R)(o),l=n.white,h=n.sun,f=n.sky,d=n.ground,u=n.horizon,c=(0,t.K)("outside/sun",`
const SUN_DIR = ${(0,t.E)(o)};
const SUN_LIGHT = ${(0,t.E)(h)};
const SKY_FILL = ${(0,t.E)(f)};
const GROUND_FILL = ${(0,t.E)(d)};
const HORIZON_FILL = ${(0,t.E)(u)};
`);e.s(["c",0,c,"K",0,o,"d",0,h,"N",0,l])},571893,e=>{"use strict";e.i(530434);var t=e.i(555249);let a=[{name:"viewProjection",type:"mat4x4f",floats:16,doc:"World to clip."},{name:"inverse",type:"mat4x4f",floats:16,doc:"Clip to world."},{name:"eye",type:"vec4f",floats:4,doc:"The eye in the world; w is 1."},{name:"sun",type:"vec4f",floats:4,doc:"Towards the sun; w is 0."},{name:"clock",type:"vec4f",floats:4,doc:"Seconds into the hour, which hour, the screen's width and height."}],r=a.reduce((e,{floats:t})=>e+t,0),s=(0,t.K)("outside/frame",`
struct OutdoorFrame {
${a.map(({name:e,type:t,doc:a})=>`  /// ${a}
  ${e}: ${t},`).join("\n")}
};

@group(0) @binding(0) var<uniform> frame: OutdoorFrame;
`);e.s(["u",0,s,"c",0,r,"C",0,function({viewProjection:e,inverse:t,eye:s,sun:i,seconds:o,hour:n,width:l,height:h}){let f={viewProjection:e,inverse:t,eye:[...s,1],sun:[...i,0],clock:[o,n,l,h]},d=new Float32Array(r),u=0;for(let{name:e,floats:t}of a)d.set(f[e],u),u+=t;return d}])},519609,e=>{"use strict";var t=e.i(555249),a=e.i(571893);let r=(0,t.K)("nature/shared/outdoors/outdoor-stage",`
/// One triangle over the screen at the far plane.
@vertex
fn backdropVertex(
  @builtin(vertex_index) index: u32,
) -> @builtin(position) vec4f {
  let corner = vec2f(f32((index << 1u) & 2u), f32(index & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}

/// The unit direction from the eye through a pixel.
fn rayThrough(pixel: vec2f) -> vec3f {
  let across = pixel / frame.clock.zw;
  let ndc = vec2f(across.x * 2.0 - 1.0, 1.0 - across.y * 2.0);
  let ahead = frame.inverse * vec4f(ndc, 0.001, 1.0);
  return normalize(ahead.xyz / ahead.w - frame.eye.xyz);
}

/// A point of the world in clip space.
fn clipOf(world: vec3f) -> vec4f {
  return frame.viewProjection * vec4f(world, 1.0);
}

/// A point of the world's distance from the eye.
fn metresTo(world: vec3f) -> f32 {
  return length(world - frame.eye.xyz);
}
`,a.u);e.s(["f",0,r])},977370,888350,96790,980823,680035,425009,930870,124498,e=>{"use strict";e.i(530434);var t=e.i(555249);let a=(0,t.K)("outside/stage-numbers",`
const SKY_METRES = ${(0,t.W)(1e4)};
`);e.s(["q",0,2e4,"b",0,1e4,"J",0,a],977370);var r=e.i(942815);let s=(0,t.K)("sand/sand-relief-numbers",`
const SAND_WIND = ${(0,t.E)([.7638152020777741,-.6454349983343707])};
/// Half a turn, in radians.
const SAND_PI = ${(0,t.W)(Math.PI)};
`);e.s(["f",0,s],888350);var i=e.i(789137),o=e.i(393592);let n=(0,i.D)("0"),{salt:l}=(0,o.P)(o.F.struct({salt:o.F.uniform(0,0x80000000)}),e=>n(`island/sand/${e}`)),h=(0,t.K)("sand/sand-salt",`
const SAND_SALT = ${Math.floor(l)}u;
`);e.s(["f",0,h],96790);let f=(0,t.K)("nature/shared/sand/sand-relief",`
/// The ripples' crest to crest, metres.
const RIPPLE_LENGTH = 0.085;
/// The ripples' trough to crest, metres, where they stand full.
const RIPPLE_HEIGHT = 0.0055;
/// The share of a ripple's wavelength its windward face takes; the rest is
/// the lee.
const RIPPLE_STOSS = 0.7;
/// Metres over the sea between which the ripples rise from the smooth sand
/// the swash leaves to their full height.
const RIPPLE_FROM = 0.5;
const RIPPLE_FULL = 0.95;

/// Smooth noise in [0, 1) with its slope: x the value, yz its gradient in \`p\`.
fn noised(p: vec2f, salt: u32) -> vec3f {
  let cell = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  let a = unitOf(cellHash(cell, salt));
  let b = unitOf(cellHash(cell + vec2i(1, 0), salt));
  let c = unitOf(cellHash(cell + vec2i(0, 1), salt));
  let d = unitOf(cellHash(cell + vec2i(1, 1), salt));
  let k = a - b - c + d;
  return
    vec3f(
      a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y,
      du * vec2f(b - a + k * u.y, c - a + k * u.x),
    );
}

/// \`octaves\` of \`noised\`, each turned, twice as fine and half as strong:
/// x in [0, 1), yz the gradient in \`p\`.
fn fbmd(p: vec2f, salt: u32, octaves: i32) -> vec3f {
  let turn = mat2x2f(0.8, 0.6, -0.6, 0.8);
  var sum = vec3f(0.0);
  var weight = 0.5;
  var at = p;
  var back = mat2x2f(1.0, 0.0, 0.0, 1.0);
  for (var octave = 0; octave < octaves; octave++) {
    let n = noised(at, salt + u32(octave));
    sum += weight * vec3f(n.x, back * n.yz);
    at = 2.0 * (turn * at);
    back = 2.0 * (back * transpose(turn));
    weight *= 0.5;
  }
  return sum / (1.0 - 2.0 * weight);
}

/// A height in metres and its slope on the ground plane.
struct Relief {
  height: f32,
  slope: vec2f,
}

/// How much of the dry sand's relief stands at \`h\` metres over the sea: none
/// where the swash runs, all of it on the backshore.
fn sandDryness(h: f32) -> f32 {
  return smoothstep(RIPPLE_FROM, RIPPLE_FULL, h);
}

/// The hummocks: what feet, rain and wind leave between the dunes.
fn sandHummocks(xz: vec2f, h: f32) -> Relief {
  let broad = fbmd(xz / 2.6, SAND_SALT + 0x51u, 2);
  let close = fbmd(xz / 0.55, SAND_SALT + 0x57u, 3);
  // Their trough to crest, metres, on the backshore.
  let stand = 0.05 * (0.25 + 0.75 * sandDryness(h));
  return
    Relief(
      stand * (0.7 * broad.x + 0.3 * close.x - 0.5),
      stand * (0.7 * broad.yz / 2.6 + 0.3 * close.yz / 0.55),
    );
}

/// One train of ripples: x its phase, yz the phase's gradient on the ground.
fn rippleTrain(xz: vec2f, dir: vec2f, wavelength: f32, salt: u32) -> vec3f {
  let k = 2.0 * SAND_PI / wavelength;
  let wander = noised(xz / 0.8, salt);
  let waver = noised(xz / 0.23, salt + 1u);
  // Where crests of two neighbouring runs do not meet, one forks or ends: a
  // step of half a wave across a wandering line.
  let seam = noised(xz / vec2f(0.9, 1.7), salt + 2u);
  // Over metres the crests swing round by tens of degrees and draw apart.
  let bend = noised(xz / 3.1, salt + 3u);
  let fork = smoothstep(0.46, 0.54, seam.x);
  return
    vec3f(
      k * dot(xz, dir)
        + 42.0 * bend.x
        + 5.0 * wander.x
        + 1.2 * waver.x
        + 3.1 * fork,
      k * dir
        + 42.0 * bend.yz / 3.1
        + 5.0 * wander.yz / 0.8
        + 1.2 * waver.yz / 0.23,
    );
}

/// A ripple's section at \`phase\`: x its height in [0, 1], y the height's
/// slope in phase. The windward face climbs slowly and the lee drops fast.
fn rippleSection(phase: f32) -> vec2f {
  let f = fract(phase / (2.0 * SAND_PI));
  let stoss = RIPPLE_STOSS;
  if (f < stoss) {
    let t = f / stoss;
    return
      vec2f(
        0.5 - 0.5 * cos(SAND_PI * t),
        0.5 * sin(SAND_PI * t) / (2.0 * stoss),
      );
  }
  let t = (1.0 - f) / (1.0 - stoss);
  return
    vec2f(
      0.5 - 0.5 * cos(SAND_PI * t),
      -0.5 * sin(SAND_PI * t) / (2.0 * (1.0 - stoss)),
    );
}

/// How much sun reaches a point of a ripple train whose crests stand \`stand\`
/// metres tall, by the crest between it and the sun: 0 in the crest's shadow.
fn rippleSun(train: vec3f, stand: f32, sun: vec3f) -> f32 {
  let run = dot(train.yz, normalize(sun.xz));
  let f = fract(train.x / (2.0 * SAND_PI));
  // The share of a wavelength from here to the next crest sunward.
  let ahead = fract(select(f - RIPPLE_STOSS, RIPPLE_STOSS - f, run > 0.0));
  let rise = stand * (1.0 - rippleSection(train.x).x);
  let ray =
    2.0 * SAND_PI * ahead / max(abs(run), 1e-3) * sun.y / length(sun.xz);
  return smoothstep(-0.25, 0.35, (ray - rise) / max(stand, 1e-5));
}

/// The wind's ripples at a ground point \`h\` metres over the sea.
struct Ripples {
  relief: Relief,
  /// 0 in a trough, 1 on a crest.
  crest: f32,
  /// Metres from trough to crest here.
  stand: f32,
  /// 1 in sun, 0 in the shadow of the next crest sunward.
  sun: f32,
}

/// The share of their full height the ripples stand to at \`xz\`: fields of
/// them between stretches the wind has swept smooth.
fn rippleSwathe(xz: vec2f) -> f32 {
  let field = fbmd(xz / 7.0, SAND_SALT + 0x6du, 2).x;
  let within = noised(xz / 2.3, SAND_SALT + 0x6eu).x;
  return smoothstep(0.46, 0.66, field) * (0.45 + 0.55 * within) + 0.03;
}

/// The wind's ripples at \`xz\`, \`h\` metres over the sea, lit by \`sun\`: two
/// trains crossing at a slant, each holding the ground in turn.
fn sandRipples(xz: vec2f, h: f32, sun: vec3f) -> Ripples {
  let wind = SAND_WIND;
  let veer =
    vec2f(wind.x * 0.9336 - wind.y * 0.3584, wind.x * 0.3584 + wind.y * 0.9336);
  let one = rippleTrain(xz, wind, RIPPLE_LENGTH, SAND_SALT + 0x61u);
  let other = rippleTrain(xz, veer, RIPPLE_LENGTH * 1.45, SAND_SALT + 0x67u);
  let which = smoothstep(0.44, 0.56, noised(xz / 4.3, SAND_SALT + 0x6bu).x);
  let stand = RIPPLE_HEIGHT * sandDryness(h) * rippleSwathe(xz);
  let a = rippleSection(one.x);
  let b = rippleSection(other.x);
  return
    Ripples(
      Relief(
        stand * (mix(a.x, b.x, which) - 0.5),
        stand * mix(a.y * one.yz, b.y * other.yz, which),
      ),
      mix(a.x, b.x, which),
      stand,
      mix(rippleSun(one, stand, sun), rippleSun(other, stand, sun), which),
    );
}
`,r.f,s,h);e.s(["f",0,f],980823);let d=(0,t.K)("nature/shared/sand/sand-colour",`
/// Dry sand's albedo, linear: pale quartz with a little shell in it.
const DRY_SAND = vec3f(0.6, 0.47, 0.31);

/// Dry sand's albedo at a ground point: the beach's broad tones, no grain.
fn sandAlbedo(xz: vec2f) -> vec3f {
  let broad = noised(xz / 11.0, SAND_SALT + 0x91u).x;
  let swathe = noised(xz / 1.9, SAND_SALT + 0x93u).x;
  let pale = vec3f(0.66, 0.6, 0.5);
  let tone = DRY_SAND * (0.9 + 0.2 * swathe);
  return mix(tone, pale, 0.5 * smoothstep(0.35, 0.8, broad));
}

/// \`albedo\` as it shows \`damp\` (0 dry, 1 soaked): darker and deeper.
fn sandWetted(albedo: vec3f, damp: f32) -> vec3f {
  return mix(albedo, 0.6 * pow(albedo, vec3f(1.5)), damp);
}

/// The bed's albedo at ground point \`xz\`, lying \`depth\` metres under the
/// water above it: soaked sand, mottled where the waves have sorted it, unlit.
fn sandBed(xz: vec2f, depth: f32) -> vec3f {
  let sorted = fbmd(xz / 1.7, SAND_SALT + 0x97u, 2).x;
  let shade = 1.0 + 0.3 * (sorted - 0.5) / (1.0 + 0.15 * depth);
  return sandWetted(sandAlbedo(xz), 1.0) * shade;
}
`,f,h);e.s(["f",0,d],680035),e.i(464455);var u=e.i(334461);let c=e=>Math.sqrt(u.w*e*(1+(e/370)**2)),g=e=>u.w*(1+3*(e/370)**2)/(2*c(e)),p=e=>Math.max(1,Math.round(c(e)*u.Y/u.o));function m(e,{peakOmega:t,sharpness:a}){let r=e/t,s=Math.exp(-((r-1)**2)/(2*(e<=t?.07:.09)**2));return r**-5*Math.exp(-1.25*r**-4)*a**s}function v(e){let t=e-1,a=0;for(let[e,r]of[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9984369578019572e-21,15056327351493116e-23].entries())a+=0===e?r:r/(t+e);let r=t+7.5;return .5*Math.log(2*Math.PI)+(t+.5)*Math.log(r)-r+Math.log(a)}let w=(e,{tailBend:t})=>(1+e/10)**t,y=.001,b=1e3;function x(e,t,a=y,r=b){let s=Math.log(r/a)/2048,i=0;for(let r=0;r<2048;r+=1){let o=a*Math.exp((r+.5)*s);i+=t(o)*m(c(o),e)*g(o)*w(o,e)*o*s}return i}let S=e=>e.significant**2/16/x(e,()=>1),_=(e,t=y,a=b)=>S(e)*x(e,e=>e*e,t,a);function E(e){let t=e.map(e=>({sea:e,scale:S(e)}));return{at:(e,a)=>{let r=Math.hypot(e,a);if(r<y||r>b)return 0;let s=c(r),i=Math.atan2(a,e);return t.reduce((e,{sea:t,scale:a})=>{let o,n,l,h;return e+a*m(s,t)*g(r)*w(r,t)/r*(o=s/t.peakOmega,l=Math.exp(v((n=Math.max(1,t.narrowness*(o<=1?o**5:o**-2.5)))+1)-v(n+.5)-Math.log(2*Math.sqrt(Math.PI))),h=Math.cos((i-t.towards)/2),l*Math.abs(h)**(2*n))},0)}}}e.s(["c",0,b,"O",0,_,"k",0,E,"T",0,p,"G",0,function(e,t,a){return function(e,t){let a=-2,r=2;for(let s=0;s<50;s+=1){let s=(a+r)/2;_({...e,tailBend:s})>t?r=s:a=s}return{...e,tailBend:(a+r)/2}}({peakOmega:22*(u.w**2/(e*t))**(1/3),significant:.0016*e*Math.sqrt(t/u.w),sharpness:3.3,towards:a,narrowness:12,tailBend:0},.003+.00512*e)}],425009);let A=[{tileSide:3200,kFrom:0,kTo:.157},{tileSide:200,kFrom:.157,kTo:2.5},{tileSide:25,kFrom:2.5,kTo:20},{tileSide:3.2,kFrom:20,kTo:160}],T=A.at(-1)?.kTo??b,L=(0,i.D)(u.y),R=(0,o.P)(o.F.over(o.F.key({cascade:o.F.int,p:o.F.int,q:o.F.int}),o.F.struct({re:o.F.normal(),im:o.F.normal()})),e=>L(`island/sea/waves/${e}`)),O=e=>e<128?e:e-256;e.s(["T",0,A,"U",0,.92,"R",0,T,"J",0,256,"z",0,function(e,t){let a=A[t];if(void 0===a)throw Error(`No cascade ${String(t)}`);let r=E(e),s=u.o/a.tileSide,i=(e,i)=>{let o=e*s,n=i*s,l=Math.hypot(o,n);if(l<a.kFrom||l>=a.kTo||0===l)return[0,0];let h=Math.sqrt(r.at(o,n)*s*s/2),{re:f,im:d}=R.at({cascade:t,p:e,q:i});return[h*f/Math.SQRT2,h*d/Math.SQRT2]},o=new Float32Array(262144),n=new Uint32Array(65536);for(let e=0;e<256;e+=1)for(let t=0;t<256;t+=1){let a=O(t),r=O(e),[l,h]=i(a,r),[f,d]=i(-a,-r),u=256*e+t;o.set([l,h,f,-d],4*u),n[u]=p(Math.hypot(a,r)*s)}return{waves:o,turns:n}}],930870);let I=(0,t.K)("sea/tables",`
const CASCADES = ${String(A.length)}u;
const SIDES = array<f32, ${String(A.length)}>(${A.map(({tileSide:e})=>(0,t.W)(e)).join(", ")});
const SPOKES = ${String(640)}u;
`);e.s(["L",0,512,"u",0,I,"Q",0,640],124498)},608989,263237,341901,556284,89430,615666,410435,360922,e=>{"use strict";var t=e.i(942815),a=e.i(555249),r=e.i(928977),s=e.i(839100),i=e.i(571893),o=e.i(977370),n=e.i(680035),l=e.i(124498),h=e.i(492917),f=e.i(864925),d=e.i(981761),u=e.i(361476),c=e.i(899209),g=e.i(386004),p=e.i(291074),m=e.i(307024),v=e.i(268455),w=e.i(748618),y=e.i(969716);let b=(0,a.K)("nature/shared/world/shore-water",`
/// The sea's slow surface at \`xz\` in the world frame, \`t\` seconds into the
/// hour: metres over the still sea, with the swell, its surf and the swash
/// and no wind wave.
fn seaLevel(xz: vec2f, t: f32) -> f32 {
  return 0.0;
}

/// What a wave's swash keeps at \`xz\`, about 1: the shore's cusps.
fn shoreCusp(xz: vec2f) -> f32 {
  return 1.0;
}
`);e.s(["f",0,b],263237);let x=(0,a.K)("nature/shared/seaface/sea-shore",`
/// 0 by the island, 1 out where the open sea's own swell has taken over.
fn offshore(xz: vec2f) -> f32 {
  return smoothstep(OFFSHORE_FROM, OFFSHORE_TO, length(xz));
}

/// The slow surface the wind's waves ride at \`xz\`, metres over the still sea.
fn level(xz: vec2f) -> f32 {
  let off = offshore(xz);
  if (off >= 1.0) {
    return 0.0;
  }
  return (1.0 - off) * seaLevel(xz, frame.clock.x);
}

/// How much of each cascade water \`depth\` metres deep lets through, \`off\`
/// of the way offshore.
fn calmOver(off: f32, depth: f32) -> vec4f {
  return
    vec4f(
      off,
      smoothstep(SWELL_DIES_FROM, SWELL_DIES_TO, depth),
      smoothstep(0.05, 0.5, depth),
      smoothstep(0.004, 0.05, depth),
    );
}

/// \`calmOver\` at \`xz\` by the still sea's depth there.
fn calm(xz: vec2f) -> vec4f {
  let off = offshore(xz);
  if (off >= 1.0) {
    return vec4f(1.0);
  }
  return calmOver(off, -groundHeight(xz));
}

/// The surf and the swash at one point, now.
struct Shore {
  /// The sand, and the slow surface, metres over the still sea.
  bed: f32,
  level: f32,
  /// The point's own time: the clock less how long the swell takes to reach it.
  tau: f32,
  /// What the island's lee leaves of a wave here, 0.3 to 1.
  shelter: f32,
  /// Turns since the last crest passed, 0 to 1.
  phase: f32,
  /// 0 an unbroken swell, 1 a bore.
  broken: f32,
  /// Seconds since the last wave landed and the one before it, and how deep
  /// each one's sheet lies here.
  since: vec2f,
  sheet: vec2f,
}

/// Everything about the surf and the swash at \`xz\`, now.
fn shoreAt(xz: vec2f) -> Shore {
  var shore: Shore;
  let t = frame.clock.x;
  shore.bed = groundHeight(xz);
  let rise = groundRise(xz);
  let facing = shoreFacing(dot(rise, SWELL_RUNS), length(rise), shore.bed);
  let depth = shoreDepth(shore.bed);
  shore.shelter = sheltered(facing);
  let tongue = shoreCusp(xz);
  shore.tau = t - dot(xz, SWELL_RUNS) * SWELL_PACE - shoreDelay(depth);
  let turns = turnsAt(shore.tau);
  let n = floor(turns);
  shore.phase = turns - n;
  shore.broken = brokenAt(shore.tau, shore.bed, shore.shelter);
  shore.since = shore.tau - vec2f(crestOf(n), crestOf(n - 1.0));
  shore.sheet =
    vec2f(
      sheetDepth(n, shore.tau, shore.bed, shore.shelter * tongue),
      sheetDepth(n - 1.0, shore.tau, shore.bed, shore.shelter * tongue),
    );
  shore.level =
    swellLevel(dot(xz, SWELL_RUNS), shore.bed, shore.shelter, tongue, t);
  return shore;
}
`,u.f,i.u,y.f,g.f,b,w.f,v.f),S=(0,a.K)("nature/shared/seaface/sea-foam",`
/// Seconds over which the foam a breaker leaves behind thins to 1/e.
const TRAIL_LASTS = 2.2;
/// The same for the bubbles it drives under, which outlast the foam on top.
const BUBBLES_LAST = 5.0;
/// And for the foam riding a swash sheet.
const SHEET_LASTS = 3.2;
/// How many times longer than wide the swash draws the lace's cells.
const DRAWN_OUT = 1.8;
/// The still waterline's distance from the island's middle, metres, about.
const SHORE_RADIUS = 30.0;
/// How many times finer the lace is on a swash sheet than out on the surf.
const FOAM_FINER = 2.4;
/// Bubbles to a metre of foam, where it thins enough to show them apart.
const BUBBLES = 38.0;
/// Still depth, metres, by which a breaker's foam rides at full strength.
const SURF_FLOATS = 0.3;
/// How wide a breaker's roller is from front to back, metres, about.
const ROLLER_WIDE = 1.2;
/// A sheet thinner than this, metres, is its own white edge.
const FOAM_EDGE = 0.025;

/// The lace at \`still\`, metres on the sea, in a pixel \`pixel\` metres
/// wide. Out on the surf its plan is the sea's own; on the beach the water
/// that carries it runs up and back, drawing the cells out up the sand, and a
/// sheet's thin foam breaks finer. The beach's plan is laid round the island
/// — metres along the shore by metres out from it — and joins itself on one
/// line in the island's lee.
fn lace(still: vec2f, dense: f32, shore: Shore, pixel: f32) -> f32 {
  if (dense <= 0.02) {
    return 0.0;
  }
  let ashore = smoothstep(-0.35, 0.0, shore.bed);
  var cover = 0.0;
  if (ashore < 1.0) {
    cover = laceAt(still, dense, pixel);
  }
  if (ashore > 0.0) {
    let out = max(length(still), 1.0);
    let round =
      atan2(
        still.x * SWELL_RUNS.y - still.y * SWELL_RUNS.x,
        -dot(still, SWELL_RUNS),
      );
    let beach =
      FOAM_FINER
        * SHORE_RADIUS
        * vec2f(log(out / SHORE_RADIUS) / DRAWN_OUT, round);
    cover =
      mix(
        cover,
        laceAt(beach, dense, FOAM_FINER * SHORE_RADIUS * pixel / out),
        ashore,
      );
  }
  // Where foam thins it comes apart into bubbles, the water between them
  // showing; a pixel wider than a bubble shows their mean.
  let apart =
    smoothstep(0.12, 0.45, cellWalls(still * BUBBLES, 23u)) * clamp(
      1.0 - BUBBLES * pixel,
      0.0,
      1.0,
    );
  return cover * (1.0 - apart * (1.0 - cover));
}

/// How much of a breaker's foam and bubbles the water at a point is deep
/// enough to carry: none where the still sea ends, all of it by
/// \`SURF_FLOATS\` metres deep, so the surf thins into the swash with no edge.
fn surfReaches(shore: Shore) -> f32 {
  return smoothstep(0.0, SURF_FLOATS, -shore.bed);
}

/// How thick the foam lies at \`still\`: the wind's whitecaps, where the
/// surface is squeezed to a point; a breaker's roller and what it leaves; and
/// the swash sheets' edges and backs. Over 1 where it is churning. A pixel
/// \`pixel\` metres wide shows a roller narrower than itself as its share
/// of the pixel.
fn foamThickness(still: vec2f, shore: Shore, squeeze: f32, pixel: f32) -> f32 {
  var dense = whitecaps(squeeze);
  let afloat = surfReaches(shore);
  if (afloat > 0.0 && shore.broken > 0.0) {
    // The roller's back edge is ragged: each stretch of crest lets go of
    // its foam a little sooner or later than the next.
    let ragged =
      shore.phase - 0.035 * mix(
        0.5,
        fbm(still * 1.7, 31u, 3),
        clamp(1.5 - 2.0 * pixel, 0.0, 1.0),
      );
    let roller =
      max(
        smoothstep(0.93, 0.965, shore.phase),
        1.0 - smoothstep(0.0, 0.035, ragged),
      );
    let trail = 0.75 * exp(-shore.phase * (SWELL_PERIOD / TRAIL_LASTS));
    let share = clamp(ROLLER_WIDE / pixel, 0.4, 1.0);
    dense =
      max(dense, afloat * shore.broken * max(1.4 * share * roller, trail));
  }
  for (var i = 0; i < 2; i++) {
    let sheet = shore.sheet[i];
    if (sheet > 0.0) {
      let since = shore.since[i];
      let edge =
        (1.0 - smoothstep(0.0, FOAM_EDGE, sheet)) * (0.35 + exp(
          -since / SHEET_LASTS,
        ));
      let back = 0.9 * exp(-since / SHEET_LASTS);
      dense = max(dense, max(edge, back) * smoothstep(0.0, 0.004, sheet));
    }
  }
  return dense;
}

/// The share of the water under a breaker's wake that is bubbles.
fn bubbles(shore: Shore) -> f32 {
  return
    surfReaches(shore)
      * shore.broken
      * exp(-shore.phase * (SWELL_PERIOD / BUBBLES_LAST));
}
`,g.f,t.f,p.f,m.f,x);var _=e.i(56269);let E=(0,a.K)("nature/shared/seaface/sea-lobes",`
/// The least cosine between a facet's normal and the eye's line it is lit at.
const TURNED = 0.02;
/// The sun's disc, as the spread of slopes that mirror some part of it.
const DISC_SPREAD = 6e-6;
/// The facets that stand for a pixel's waves in what it mirrors.
const FACETS = 3;
/// Water deeper than this, metres, shows none of its bed.
const BED_SHOWS = 24.0;
/// The cosine of the sun's rays to the vertical once they are in the water.
const SUN_SINKS = 0.67;

/// What the waves under one pixel amount to.
struct Waves {
  /// The mean gradient of the surface's height, along x and z.
  slope: vec2f,
  /// The gradient's variance about that mean, along x and z, and their
  /// covariance: the waves the pixel is too coarse to show.
  spread: vec3f,
  /// How much the surface is squeezed sideways (negative at a sharp crest).
  squeeze: f32,
}

/// The sky map's level whose texels are as wide as the lobe a surface with
/// slope deviation \`deviation\` smears a reflection over — never under 1,
/// below which the sky draws its sun's disc, which is the glitter's to draw.
fn skyLod(deviation: f32) -> f32 {
  return clamp(log2(max(4.0 * deviation, 1e-4) * 512.0 / 3.14159), 1.0, 8.0);
}

/// One facet of a pixel's waves, as a mirror.
struct Facet {
  /// The way its reflection of the eye's line leaves, never downward.
  bounce: vec3f,
  /// The area of it the eye sees, and that area times the share it reflects.
  area: f32,
  mirrors: f32,
}

/// The facets standing for waves of slope \`waves.slope\` \xb1 \`waves.spread\`
/// seen along \`toEye\`: the spread along the line of sight, since at a
/// glancing eye the ones leaning away hide behind the ones leaning in, which
/// is why a horizon neither mirrors the sky at its edge nor goes black.
fn facetsOf(waves: Waves, toEye: vec3f) -> array<Facet, FACETS> {
  let ahead = normalize(toEye.xz + vec2f(1e-6, 0.0));
  let along =
    sqrt(
      max(
        waves.spread.x * ahead.x * ahead.x
          + waves.spread.y * ahead.y * ahead.y
          + 2.0 * waves.spread.z * ahead.x * ahead.y,
        0.0,
      ),
    );
  var facets: array<Facet, FACETS>;
  for (var i = -1; i <= 1; i++) {
    // Gauss–Hermite: the mean and one point 1.732 deviations either side.
    let lean = waves.slope - 1.7320508 * f32(i) * along * ahead;
    let leant = normalize(vec3f(-lean.x, 1.0, -lean.y));
    // A facet the eye could only see from behind is one the mesh drew too
    // smooth to hide: it shows as the nearest facet that does face the eye.
    let normal =
      normalize(leant + toEye * max(TURNED - dot(leant, toEye), 0.0));
    let facing = dot(normal, toEye);
    let area = select(1.0, 4.0, i == 0) / 6.0 * facing / normal.y;
    var bounce = reflect(-toEye, normal);
    bounce.y = abs(bounce.y);
    facets[i + 1] = Facet(bounce, area, area * fresnel(facing));
  }
  return facets;
}

/// The sun's glitter toward \`toEye\` with the sun along \`toSun\`, per unit of
/// what a white matte face square to the sun shows: the share of facets under
/// the pixel that stand at just the slope that mirrors the sun to the eye, as
/// a Gaussian about the mean slope (Cox & Munk 1954), over the area \`shown\`
/// of sea the eye sees.
fn glint(waves: Waves, toEye: vec3f, toSun: vec3f, shown: f32) -> f32 {
  let half = normalize(toEye + toSun);
  if (half.y <= 0.0) {
    return 0.0;
  }
  let off = -half.xz / half.y - waves.slope;
  let sx = waves.spread.x + DISC_SPREAD;
  let sz = waves.spread.y + DISC_SPREAD;
  let cross = waves.spread.z;
  let det = max(sx * sz - cross * cross, 1e-12);
  let fit =
    (sz * off.x * off.x
      - 2.0 * cross * off.x * off.y
      + sx * off.y * off.y) / det;
  let density = exp(-0.5 * fit) / (6.2831853 * sqrt(det));
  let lifted = half.y * half.y;
  let light =
    fresnel(dot(toEye, half)) * density / (4.0 * shown * lifted * lifted);
  return min(3.14159 * light, 1200.0);
}

/// What deep water shows of \`falling\`, the light a white face would show
/// under the same sky: what its own scattering returns before absorption
/// takes the rest (Gordon et al. 1975).
fn upwelling(falling: vec3f) -> vec3f {
  return falling * 0.33 * BACKSCATTER / (ABSORB + BACKSCATTER);
}
`,d.f,_.f);e.s(["f",0,E],341901);let A=(0,a.K)("nature/shared/seaface/sea-light",`
/// What a sea surface sends the eye by reflection.
struct Mirrored {
  /// The sky's light, already weighed by how much each facet reflects.
  sky: vec3f,
  /// The mean share reflected, so the rest is what enters the water.
  share: f32,
  /// The area the eye sees of a unit of sea, facets hidden by others left out.
  shown: f32,
}

/// The sky in waves of slope \`waves.slope\` \xb1 \`waves.spread\`, seen along
/// \`toEye\`.
fn mirrored(waves: Waves, toEye: vec3f) -> Mirrored {
  let lod = skyLod(sqrt(waves.spread.x + waves.spread.y));
  let facets = facetsOf(waves, toEye);
  var out: Mirrored;
  var weight = 0.0;
  for (var i = 0; i < FACETS; i++) {
    let facet = facets[i];
    out.sky += facet.mirrors * skyRadiance(facet.bounce, lod);
    out.share += facet.mirrors;
    weight += facet.area;
  }
  out.shown = max(weight, 1e-4);
  out.sky /= out.shown;
  out.share /= out.shown;
  return out;
}

/// The sun's glitter off \`waves\` toward \`toEye\`, over the area \`shown\` of
/// sea the eye sees.
fn glitter(waves: Waves, toEye: vec3f, shown: f32) -> vec3f {
  return SUN_LIGHT * glint(waves, toEye, frame.sun.xyz, shown);
}
`,i.u,h.f,s.c,E);e.i(530434);var T=e.i(930870);e.i(464455);var L=e.i(334461),R=e.i(425009);let O=-Math.PI/4,I={peakOmega:L.o*L.a/L.Y,significant:.5,sharpness:8,towards:O,narrowness:40,tailBend:0},D=(0,R.G)(3.5,15e3,-.35),k=[I,D],N=(0,R.O)(D,T.R)/2;e.s(["s",0,k,"h",0,N],556284);let z=(0,a.K)("nature/shared/sea/wave-complex",`
fn times(a: vec2f, b: vec2f) -> vec2f {
  return vec2f(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

/// Two real fields' spectra as one complex one: \`a + i b\`.
fn paired(a: vec2f, b: vec2f) -> vec2f {
  return vec2f(a.x - b.y, a.y + b.x);
}
`),C=2*T.T.length,H=(0,a.K)("sea/wave-field-numbers",`
const TAU = ${(0,a.W)(L.o)};
const FIELD_TILE = ${String(T.J)}u;
const FIELD_HOUR = ${String(L.Y)}u;
const FIELD_CHOP = ${(0,a.W)(T.U)};
`),U=(0,a.K)("nature/shared/sea/wave-evolve",`
struct Moment {
  /// Whole seconds into the hour, and the rest of the second.
  whole: u32,
  part: f32,
  /// Metres each cascade's tile spans.
  sides: vec4f,
}

@group(0) @binding(0) var<uniform> moment: Moment;
@group(0) @binding(1) var waves: texture_2d_array<f32>;
@group(0) @binding(2) var turns: texture_2d_array<u32>;
@group(0) @binding(3) var field: texture_storage_2d_array<rgba32float, write>;

fn bin(i: u32) -> f32 {
  return select(f32(i) - f32(FIELD_TILE), f32(i), i < FIELD_TILE / 2u);
}

@compute @workgroup_size(8, 8)
fn evolve(@builtin(global_invocation_id) id: vec3u) {
  let cascade = id.z;
  let at = vec2i(id.xy);
  let wave = textureLoad(waves, at, cascade, 0);
  let n = textureLoad(turns, at, cascade, 0).r;
  // The wave's turns so far this hour, the whole seconds' share in integers
  // so that a late second is as exact as an early one.
  let whole = f32((n * moment.whole) % FIELD_HOUR) / f32(FIELD_HOUR);
  let phase = TAU * fract(whole + f32(n) * moment.part / f32(FIELD_HOUR));
  let spin = vec2f(cos(phase), sin(phase));
  let h = times(wave.xy, vec2f(spin.x, -spin.y)) + times(wave.zw, spin);
  let k = TAU * vec2f(bin(id.x), bin(id.y)) / moment.sides[cascade];
  let size = length(k);
  let unit = select(vec2f(0.0), k / size, size > 0.0);
  let ih = vec2f(-h.y, h.x);
  let shift = FIELD_CHOP * unit;
  // Height Y, shift D = -i k/|k| h, and their gradients along x and z.
  let dx = -shift.x * ih;
  let dz = -shift.y * ih;
  let yx = k.x * ih;
  let yz = k.y * ih;
  let dxx = shift.x * k.x * h;
  let dzz = shift.y * k.y * h;
  let dxz = shift.x * k.y * h;
  textureStore(field, at, 2u * cascade, vec4f(paired(dx, dz), paired(h, dxz)));
  textureStore(
    field,
    at,
    2u * cascade + 1u,
    vec4f(paired(yx, yz), paired(dxx, dzz)),
  );
}
`,z,H),M=(0,a.K)("nature/shared/sea/wave-halve",`
@group(0) @binding(0) var source: texture_2d_array<f32>;
@group(0) @binding(1) var to: texture_storage_2d_array<rgba16float, write>;

@compute @workgroup_size(8, 8)
fn halve(@builtin(global_invocation_id) id: vec3u) {
  let at = vec2i(id.xy) * 2;
  let sum =
    textureLoad(source, at, id.z, 0)
      + textureLoad(source, at + vec2i(1, 0), id.z, 0)
      + textureLoad(source, at + vec2i(0, 1), id.z, 0)
      + textureLoad(source, at + vec2i(1, 1), id.z, 0);
  textureStore(to, vec2i(id.xy), id.z, sum * 0.25);
}
`),W=(0,a.K)("nature/shared/sea/wave-lay",`
@group(0) @binding(0) var field: texture_2d_array<f32>;
@group(0) @binding(1) var shift: texture_storage_2d_array<rgba16float, write>;
@group(0) @binding(2) var slope: texture_storage_2d_array<rgba16float, write>;
@group(0) @binding(3) var moment: texture_storage_2d_array<rgba16float, write>;

@compute @workgroup_size(8, 8)
fn lay(@builtin(global_invocation_id) id: vec3u) {
  let at = vec2i(id.xy);
  let a = textureLoad(field, at, 2u * id.z, 0);
  let b = textureLoad(field, at, 2u * id.z + 1u, 0);
  textureStore(shift, at, id.z, vec4f(a.x, a.z, a.y, a.w));
  textureStore(slope, at, id.z, b);
  textureStore(moment, at, id.z, vec4f(b.x * b.x, b.y * b.y, b.x * b.y, 0.0));
}
`),P=(0,a.K)("nature/shared/sea/wave-transform",`
struct Stage {
  stage: u32,
  /// 0 along x, 1 along z.
  axis: u32,
}

@group(0) @binding(0) var<uniform> now: Stage;
@group(0) @binding(1) var source: texture_2d_array<f32>;
@group(0) @binding(2) var to: texture_storage_2d_array<rgba32float, write>;

fn reversed(i: u32) -> u32 {
  return reverseBits(i) >> (32u - firstTrailingBit(FIELD_TILE));
}

fn along(at: vec2u, line: u32) -> vec2u {
  return select(vec2u(line, at.y), vec2u(at.x, line), now.axis == 1u);
}

@compute @workgroup_size(8, 8)
fn transform(@builtin(global_invocation_id) id: vec3u) {
  let line = select(id.x, id.y, now.axis == 1u);
  let span = 2u << now.stage;
  let half = span >> 1u;
  let within = line & (span - 1u);
  let lower = within < half;
  let step = select(within - half, within, lower);
  var first = line - within + step;
  var second = first + half;
  if (now.stage == 0u) {
    first = reversed(first);
    second = reversed(second);
  }
  let a = textureLoad(source, along(id.xy, first), id.z, 0);
  let b = textureLoad(source, along(id.xy, second), id.z, 0);
  let angle = TAU * f32(step) / f32(span);
  let twist = vec2f(cos(angle), sin(angle));
  let turned = vec4f(times(b.xy, twist), times(b.zw, twist));
  textureStore(to, id.xy, id.z, select(a - turned, a + turned, lower));
}
`,z,H),G=(0,a.a)([U]),B=(0,a.a)([P]),F=(0,a.a)([W]),K=(0,a.a)([M]),$=["shift","slope","moment"],q=Math.log2(T.J),Y=q+1,V=T.J/8,j=e=>e.createView({dimension:"2d-array"}),Z=(e,t)=>e.createView({dimension:"2d-array",baseMipLevel:t,mipLevelCount:1});e.s(["f",0,function(e,t){let a=T.T.length,r=(t,a,r,s=1)=>e.createTexture({size:[T.J,T.J,a],format:t,usage:r,mipLevelCount:s}),s=r("rgba32float",a,GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST),i=r("r32uint",a,GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST);for(let a of T.T.keys()){let r=(0,T.z)(t,a),o={width:T.J,height:T.J};e.queue.writeTexture({texture:s,origin:[0,0,a]},r.waves,{bytesPerRow:16*T.J},o),e.queue.writeTexture({texture:i,origin:[0,0,a]},r.turns,{bytesPerRow:4*T.J},o)}let o=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING,n=[0,1].map(()=>r("rgba32float",C,o)),l=$.map(()=>r("rgba16float",a,o,Y)),h=(t,a)=>e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({code:t}),entryPoint:a}}),f=(t,a)=>e.createBindGroup({layout:t.getBindGroupLayout(0),entries:a.map((e,t)=>({binding:t,resource:e}))}),d=t=>{let a=e.createBuffer({size:t.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return e.queue.writeBuffer(a,0,t),a},u=new ArrayBuffer(32);new Float32Array(u,16,4).set(T.T.map(({tileSide:e})=>e));let c=d(u),g=h(G,"evolve"),[p,m]=n;if(void 0===p||void 0===m)throw Error("No fields");let v=f(g,[{buffer:c},j(s),j(i),j(p)]),w=h(B,"transform"),y=[],b=Array.from({length:2*q},(e,t)=>{let a=d(new Uint32Array([t%q,Math.floor(t/q)]).buffer);y.push(a);let[r,s]=t%2==0?[p,m]:[m,p];return f(w,[{buffer:a},j(r),j(s)])}),x=h(F,"lay"),S=f(x,[j(p),...l.map(e=>Z(e,0))]),_=h(K,"halve"),E=l.flatMap(e=>Array.from({length:Y-1},(t,a)=>({group:f(_,[Z(e,a),Z(e,a+1)]),groups:Math.max(1,V>>a+1)}))),[A,L,R]=l.map(e=>j(e));if(void 0===A||void 0===L||void 0===R)throw Error("No maps");return{shift:A,slope:L,moment:R,run:(t,{seconds:r})=>{new Uint32Array(u,0,1)[0]=Math.floor(r),new Float32Array(u,4,1)[0]=r-Math.floor(r),e.queue.writeBuffer(c,0,u,0,8);let s=t.beginComputePass();for(let e of(s.setPipeline(g),s.setBindGroup(0,v),s.dispatchWorkgroups(V,V,a),s.setPipeline(w),b))s.setBindGroup(0,e),s.dispatchWorkgroups(V,V,C);for(let{group:e,groups:t}of(s.setPipeline(x),s.setBindGroup(0,S),s.dispatchWorkgroups(V,V,a),s.setPipeline(_),E))s.setBindGroup(0,e),s.dispatchWorkgroups(t,t,a);s.end()},dispose:()=>{for(let e of[s,i,...n,...l])e.destroy();for(let e of[c,...y])e.destroy()}}}],89430),e.s([],615666);let X=(0,a.K)("sea/numbers",`
const UNSEEN_SPREAD = ${(0,a.W)(N)};
`);e.s(["f",0,X],410435);var J=e.i(519609);let Q=Math.log(40001)/(l.L-1),ee=(0,a.K)("sea/surface-numbers",`
const SEA_HUB = ${(0,a.W)(.5)};
const SEA_GROWTH = ${(0,a.W)(Q)};
const WAVE_TILE = ${(0,a.W)(T.J)};
`),et=(0,a.K)("nature/shared/seaface/sea-surface",`
/// How far apart the slow surface is read for its own slope, metres.
const SWELL_STEP = 0.4;

struct SeaGrid {
  /// Which way the laid sector's middle spoke points, and its whole angle.
  yaw: f32,
  sector: f32,
}

@group(1) @binding(0) var<uniform> grid: SeaGrid;
@group(1) @binding(1) var waveSampler: sampler;
@group(1) @binding(2) var shiftMap: texture_2d_array<f32>;
@group(1) @binding(3) var slopeMap: texture_2d_array<f32>;
@group(1) @binding(4) var momentMap: texture_2d_array<f32>;

/// How far the wind's waves carry the still surface's point \`still\`, for a
/// mesh whose cells are \`cell\` metres wide there: waves a cell cannot draw
/// are left out.
fn carried(still: vec2f, cell: f32) -> vec3f {
  let quiet = calm(still);
  var shift = vec3f(0.0);
  for (var i = 0u; i < CASCADES; i++) {
    let texel = SIDES[i] / WAVE_TILE;
    let lod = max(log2(2.0 * cell / texel), 0.0);
    shift +=
      quiet[i] * textureSampleLevel(
        shiftMap,
        waveSampler,
        still / SIDES[i],
        i,
        lod,
      ).xyz;
  }
  return shift;
}

struct SeaVarying {
  @builtin(position) clip: vec4f,
  /// The point of the still sea this one was carried from.
  @location(0) still: vec2f,
  @location(1) world: vec3f,
  /// The slow surface's own slope, along x and z.
  @location(2) swell: vec2f,
  /// Clip z and w of the point brought a little toward the eye, which is the
  /// depth a thin sheet of water is drawn at so it lies over the sand's mesh.
  @location(3) lifted: vec2f,
}

/// One point of the sea's mesh, carried by the slow surface and the waves.
@vertex
fn seaVertex(@builtin(vertex_index) index: u32) -> SeaVarying {
  let ring = f32(index / (SPOKES + 1u));
  let spoke = f32(index % (SPOKES + 1u));
  let radius = SEA_HUB * (exp(SEA_GROWTH * ring) - 1.0);
  let angle = grid.yaw + (spoke / f32(SPOKES) - 0.5) * grid.sector;
  let still = frame.eye.xz + radius * vec2f(cos(angle), sin(angle));
  let cell =
    max(SEA_GROWTH * (radius + SEA_HUB), radius * grid.sector / f32(SPOKES));
  var out: SeaVarying;
  let slow = level(still);
  if (offshore(still) < 1.0) {
    let step = SWELL_STEP;
    out.swell =
      vec2f(
        level(still + vec2f(step, 0.0)) - slow,
        level(still + vec2f(0.0, step)) - slow,
      ) / step;
  }
  out.still = still;
  out.world = vec3f(still.x, slow, still.y) + carried(still, cell);
  out.clip = clipOf(out.world);
  let toEye = frame.eye.xyz - out.world;
  let far = length(toEye);
  let lift = (0.01 + 0.001 * far) / max(toEye.y / far, 0.05);
  out.lifted = clipOf(out.world + toEye / far * min(lift, 0.5 * far)).zw;
  return out;
}

/// The wind's waves about \`still\`, filtered over the pixel's footprint
/// \`across\` and \`down\` the screen, each cascade let through by \`quiet\`.
fn wavesAt(still: vec2f, across: vec2f, down: vec2f, quiet: vec4f) -> Waves {
  var waves: Waves;
  for (var i = 0u; i < CASCADES; i++) {
    let at = still / SIDES[i];
    let dx = across / SIDES[i];
    let dy = down / SIDES[i];
    let slope = textureSampleGrad(slopeMap, waveSampler, at, i, dx, dy);
    let moment = textureSampleGrad(momentMap, waveSampler, at, i, dx, dy).xyz;
    let share = quiet[i];
    waves.slope += share * slope.xy;
    waves.squeeze += share * (slope.z + slope.w);
    waves.spread +=
      share
        * share
        * max(
          moment - vec3f(
            slope.x * slope.x,
            slope.y * slope.y,
            slope.x * slope.y,
          ),
          vec3f(0.0, 0.0, -1.0),
        );
  }
  return waves;
}
`,i.u,J.f,E,x,ee,l.u),ea=(0,a.K)("nature/shared/seaface/sea",`
/// How strongly a ripple's curve brightens the bed under it.
const CAUSTIC = 4.0;
/// The depth, metres, over which the bed's light pattern fades by 1/e.
const CAUSTIC_FADES = 3.0;
/// The width a ray is blurred over on the bed, per metre of water above.
const CAUSTIC_BLUR = 0.12;
/// How much of the sky's light on foam is the horizon's: foam stands in
/// lumps, whose flanks face the horizon and not the zenith.
const FOAM_FLANKS = 0.4;
/// What water full of bubbles returns, of the light a white face would show.
const AERATED = vec3f(0.1, 0.24, 0.22);
/// What a crest a metre thick lets through of the sun behind it.
const CREST_GLOW = vec3f(0.01, 0.1, 0.085);

struct SeaOut {
  @location(0) light: vec4f,
  @location(1) mirror: vec4f,
  @location(2) plane: vec4f,
  @builtin(frag_depth) depth: f32,
}

/// Where a ray entering water \`column\` metres deep at \`start\` meets the bed.
fn bedUnder(start: vec3f, ray: vec3f, column: f32) -> vec3f {
  let sinks = max(-ray.y, 0.2);
  var reach = column / sinks;
  for (var i = 0; i < 3; i++) {
    let at = start + ray * reach;
    reach = max(reach + (at.y - groundHeight(at.xz)) / sinks, 0.0);
  }
  return start + ray * reach;
}

/// How the ripples over \`xz\` gather the sun on a bed \`over\` metres under
/// them, about 1: a crest is a lens, and the deeper the bed the wider the
/// ripples whose light comes to a line on it, until they all blur together.
fn gathered(xz: vec2f, over: f32) -> f32 {
  let quiet = calm(xz);
  var bent = 0.0;
  for (var i = 2u; i < CASCADES; i++) {
    let lod = max(log2(over * (WAVE_TILE * CAUSTIC_BLUR) / SIDES[i]), 0.0);
    let curve =
      textureSampleLevel(slopeMap, waveSampler, xz / SIDES[i], i, lod).zw;
    bent -= quiet[i] * (curve.x + curve.y);
  }
  let strength =
    CAUSTIC * smoothstep(0.0, 0.3, over) * exp(-over / CAUSTIC_FADES);
  return exp(clamp(strength * bent, -1.0, 1.4));
}

/// One pixel of the sea, lit, from above or from under it.
@fragment
fn seaFragment(in: SeaVarying, @builtin(front_facing) above: bool) -> SeaOut {
  let across = dpdx(in.still);
  let down = dpdy(in.still);
  let reach = in.world - frame.eye.xyz;
  let far = length(reach);
  let toEye = -reach / far;

  var shore: Shore;
  shore.bed = -BED_SHOWS;
  let off = offshore(in.still);
  if (off < 1.0) {
    shore = shoreAt(in.still);
  }
  let column = shore.level - shore.bed;
  if (column < 0.002) {
    discard;
  }

  // The ripples a pixel shows ride the water that is there at this moment,
  // a swash sheet included; the mesh keeps to the still depth.
  var quiet = vec4f(1.0);
  if (off < 1.0) {
    quiet = calmOver(off, column);
  }
  var waves = wavesAt(in.still, across, down, quiet);
  waves.slope += in.swell;
  waves.spread += vec3f(UNSEEN_SPREAD, UNSEEN_SPREAD, 0.0);
  let normal = normalize(vec3f(-waves.slope.x, 1.0, -waves.slope.y));
  let sunlit = sunShadow(in.world);
  let seen = mirrored(waves, toEye);

  let falling = sunEntering() * sunlit + SKY_FILL;
  var under = upwelling(falling);
  if (column < BED_SHOWS) {
    let bed = bedUnder(in.world, refract(-toEye, normal, 0.75), column);
    let through = length(bed - in.world);
    let over = max(shore.level - bed.y, 0.0);
    // The sky is too wide a lamp to come to a line, but its brighter half
    // still gathers a little.
    let gather = gathered(bed.xz, over);
    let lit =
      sandBed(bed.xz, over) * (sunEntering()
        * sunShadow(bed)
        * kept(over / SUN_SINKS)
        * gather + SKY_FILL * kept(over) * mix(1.0, gather, 0.3));
    let shows = smoothstep(BED_SHOWS, 0.5 * BED_SHOWS, column);
    under =
      mix(
        under,
        lit * kept(through) + under * (vec3f(1.0) - kept(1.5 * through)),
        shows,
      );
  }

  under = mix(under, AERATED * falling, 0.7 * bubbles(shore));
  // Light through a crest that stands between the eye and the sun.
  let against = max(dot(toEye, -frame.sun.xyz), 0.0);
  under +=
    sunlit
      * SUN_LIGHT
      * CREST_GLOW
      * smoothstep(0.05, 0.5, in.world.y)
      * against
      * against
      * against;

  if (!above && frame.eye.y < in.world.y) {
    // The surface from under it: the sky through the window overhead, and
    // round that the water's own body mirrored back down.
    var body = DROWNED * falling;
    let out = refract(-toEye, -normal, 1.333);
    if (dot(out, out) > 0.0) {
      body =
        mix(body, skyRadiance(out, 2.0), 1.0 - fresnel(dot(toEye, -normal)));
    }
    var drowned: SeaOut;
    drowned.light = vec4f(body, min(far, SKY_METRES));
    drowned.depth = in.clip.z;
    return drowned;
  }

  let water =
    seen.sky
      + (1.0 - seen.share) * under
      + sunlit * glitter(waves, toEye, seen.shown);
  // A roller is filtered by the pixel's longer side; the lace by the mean
  // of its two, since a glancing pixel is long one way only.
  let pixel = max(length(across), length(down));
  let thick = foamThickness(in.still, shore, waves.squeeze, pixel);
  // Churning foam stands in lumps, each shading the next from a low sun.
  let lumps = smoothstep(0.3, 0.7, fbm(in.still * 2.3, 43u, 4));
  let heaped = mix(1.0, mix(0.5, 1.08, lumps), smoothstep(0.9, 1.3, thick));
  let white =
    FOAM * (SUN_LIGHT
      * sunlit
      * heaped
      * (0.3 + 0.7 * max(dot(normal, frame.sun.xyz), 0.0)) + mix(
      SKY_FILL,
      HORIZON_FILL,
      FOAM_FLANKS,
    ));
  let foam = lace(in.still, thick, shore, sqrt(length(across) * length(down)));
  let colour = mix(water, frothed(white, in.still, thick), foam);

  var out: SeaOut;
  out.light = vec4f(aerial(colour, -toEye, far), min(far, SKY_METRES));
  let ashore = smoothstep(-0.6, -0.2, shore.bed);
  out.depth = mix(in.clip.z, in.lifted.x / in.lifted.y, ashore);
  return out;
}
`,r.f,c.f,u.f,i.u,h.f,o.J,s.c,n.f,t.f,S,m.f,A,E,X,x,et,ee,l.u,f.f,d.f);e.s(["f",0,ea],360922),e.s([],608989)},650727,570029,e=>{"use strict";e.i(317683),e.i(675131),e.i(702239);var t=e.i(748618),a=e.i(257349),r=e.i(555249),s=e.i(687944),i=e.i(969716);e.i(530434);let o=(0,r.K)("outside/shore-wetness-numbers",`
const WAVES_BACK = ${(0,r.W)(6)};
const NEVER_WET = ${(0,r.W)(1e3)};
const DRY_SECONDS = ${(0,r.W)(28)};
const FILM_FROM = ${(0,r.W)(.4)};
const FILM_TO = ${(0,r.W)(5)};
`),n=(0,r.K)("nature/shared/shore/wetness",`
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
`,o,i.f,s.f,t.f,a.U);e.s(["f",0,n],570029),e.s([],650727)},317683,675131,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(334461),r=e.i(789137),s=e.i(393592);let i=[[4.5,3,.07],[10,6,.1],[21,12,.12]],o=s.F.struct({longer:s.F.uniform(0,1),start:s.F.uniform(0,1)}),n=(0,r.D)(a.y),l=(0,s.P)(s.F.struct({short:o,middle:o,long:o}),e=>n(`island/sea/cusps/${e}`)),h=[l.short,l.middle,l.long].map(({longer:e,start:t},a)=>{let[r=1,s=0,o=0]=i[a]??[];return[1/(r+s*e),o,t]});e.s(["$",0,h,"O",0,e=>h.reduce((t,[r,s,i])=>t+s*Math.sin(a.o*(r*e+i)),1)],675131);let f=(0,t.K)("outside/shore-cusped",`
fn cusped(across: f32) -> f32 {
  return 1.0
    + ${h.map(([e,r,s])=>`${(0,t.W)(r)} * sin(${(0,t.W)(a.o)} * (${(0,t.W)(e)} * across + ${(0,t.W)(s)}))`).join("\n    + ")};
}
`);e.s(["f",0,f],317683)},257349,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(334461);let r=1/12,s=Math.sqrt(30/a.w)/r,i=[.8,1.15],o=(0,t.K)("outside/water-level-numbers",`
const SWELL_FEELS = ${(0,t.W)(30)};
const BEACH_SLOPE = ${(0,t.W)(r)};
const SHORE_SHALLOWEST = ${(0,t.W)(.3)};
const SHORE_LAG = ${(0,t.W)(s)};
const SHORE_FACING_REACH = ${(0,t.W)(4)};
const SHORE_LEE = ${(0,t.W)(.3)};
const SHOALS_FROM = ${(0,t.W)(4.55)};
const SURF_SHARE = ${(0,t.W)(.62)};
const BREAKS_FROM = ${(0,t.W)(i[0])};
const BREAKS_TO = ${(0,t.W)(i[1])};
const RUNUP_SHARE = ${(0,t.W)(.55)};
const SHEET_THICK = ${(0,t.W)(1.5)};
const SHEET_GATHERS = ${(0,t.W)(.5)};
const SHEET_REACHES = ${(0,t.W)(.6)};
const SHEET_SINKS = ${(0,t.W)(.1)};
const SHEET_SINKS_UNDER = ${(0,t.W)(.01)};
const DRY_UNDER = ${(0,t.W)(.03)};
const SHORE_ROUND = ${(0,t.W)(.012)};
`);e.s(["$",0,r,"f",0,i,"x",0,.03,"W",0,.55,"c",0,.5,"Y",0,.6,"P",0,.1,"Q",0,.01,"E",0,1.5,"Z",0,4.55,"w",0,4,"u",0,s,"L",0,.3,"U",0,o,"m",0,.012,"n",0,.3,"H",0,.62,"a",0,30])},748618,e=>{"use strict";var t=e.i(555249),a=e.i(334461),r=e.i(386004),s=e.i(687944),i=e.i(969716),o=e.i(257349);let n=(0,t.K)("nature/shared/shore/shore-level",`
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
`,a.R,i.f,r.f,s.f,o.U);e.s(["f",0,n])},702239,e=>{"use strict";var t=e.i(10012),a=e.i(334461),r=e.i(257349);let s=e=>Math.max(-e,0)+r.n;function i(e){let t=Math.sqrt(Math.min(e/r.a,1));return r.u*(1-t)*(1-t)}let o=(e,t)=>e*Math.max(1,(r.Z/s(t))**.25);function n(e,s,i,o){let n=(0,a.Z)(e),l=s-n,h=Math.sqrt(2*a.w*(r.W*a.$*o*(0,a.x)(n))),f=Math.max(i,0)/r.$,d=h-.5*a.w*r.$*l-f/Math.max(l,.001);return l<=0||d<=0?0:r.E*d*d/(9*a.w)*(0,t.j)(0,r.c,l)*Math.exp(Math.min(i,0)/.25)}e.s(["V",0,e=>(0,t.h)(r.L,1,(0,t.j)(-.6,.7,e)),"k",0,i,"W",0,s,"m",0,function(e,t,i){var o;let n,l=(n=Math.sqrt(Math.min((o=s(i))/r.a,1)),r.u*(1-n)/Math.sqrt(o*r.a)),h=1/a.O;return(h+l*e)/Math.sqrt(h*h+2*h*l*e+l*l*t*t)},"i",0,function(e,l,h,f,d){let u,c,g,p,m,v,w=d-e/a.O-i(s(l)),y=h*f,b=Math.floor((0,a.N)(w)),x=Math.max(n(b,w,l,y),n(b-1,w,l,y)),S=l<0?(c=o(u=.5*a.$*h*(0,a.x)(w),l)/Math.max(-(.5*r.H*l),1e-4),g=.5*r.H*Math.max(-l,0),p=Math.min(o(u,l),g),v=(m=(0,a.N)(w))-Math.floor(m),p*(0,t.h)((0,a.e)(v,.75*Math.min(c,1)),(0,a.H)(v),(0,t.j)(r.f[0],r.f[1],c))):l-r.x*(0,t.j)(0,.05,l);if(x<=0)return S;let _=Math.max(l,0)+x-(l<0?r.P*(1-(0,t.j)(0,r.Q,x)):0);return(0,t.h)(S,.5*(S+_+Math.sqrt((S-_)*(S-_)+r.m*r.m)),(0,t.j)(-r.Y,-.1,l))}])},521325,952416,547237,602735,535478,e=>{"use strict";let t;var a=e.i(555249),r=e.i(942815),s=e.i(571893);e.i(530434);var i=e.i(789137),o=e.i(393592);e.i(10012);var n=e.i(839100);let l={base:1.1,ceiling:5.4,cell:7,tileCells:5,tilesPerHour:1,chance:.6,radius:{least:.7,most:2},bound:1.7,billow:[1.4,4.3],grain:350,cirrus:9.5,cirrusReach:260,lane:{clear:5,full:10},reach:140,extinction:40},h=l.cell*l.tileCells,f=Math.hypot(n.K[0],n.K[2]),d=[-n.K[0]/f,-n.K[2]/f],u=[-f,n.K[1],0],c=h*l.tilesPerHour/3600,g=l.ceiling/Math.tan(Math.asin(n.K[1])),p={open:{behind:-14,ahead:Math.ceil(g)+6},shut:{behind:-45,ahead:Math.ceil(g)+40}};e.s(["s",0,l,"T",0,p,"p",0,h,"h",0,c,"C",0,u,"g",0,d],952416);let m=(0,i.D)("0"),{salt:v}=(0,o.P)(o.F.struct({salt:o.F.uniform(0,0x80000000)}),e=>m(`island/sky/clouds/${e}`)),w=(0,a.K)("sky/cloud-noise-numbers",`
const CLOUD_SALT = ${String(Math.floor(v))}u;
const CLOUD_BASE = ${(0,a.W)(l.base)};
const CLOUD_CEILING = ${(0,a.W)(l.ceiling)};
const CLOUD_REACH = ${(0,a.W)(l.reach)};
const CLOUD_CELL = ${(0,a.W)(l.cell)};
const CLOUD_BOUND = ${(0,a.W)(l.bound)};
const TILE_CELLS = ${String(l.tileCells)};
const WIND_AXIS = ${(0,a.E)(d)};
const WIND_SIDE = ${(0,a.E)([-d[1],d[0]])};
/// Towards the sun, in the field's axes.
const SUN_IN_FIELD = ${(0,a.E)(u)};
const CLOUD_DRIFT = ${(0,a.W)(c)};
const CLOUD_CHANCE = ${(0,a.W)(l.chance)};
const CLOUD_RADIUS_LEAST = ${(0,a.W)(l.radius.least)};
const CLOUD_RADIUS_MOST = ${(0,a.W)(l.radius.most)};
const LANE_SHUT_BEHIND = ${(0,a.W)(p.shut.behind)};
const LANE_OPEN_BEHIND = ${(0,a.W)(p.open.behind)};
const LANE_OPEN_AHEAD = ${(0,a.W)(p.open.ahead)};
const LANE_SHUT_AHEAD = ${(0,a.W)(p.shut.ahead)};
const LANE_CLEAR = ${(0,a.W)(l.lane.clear)};
const LANE_SPREAD = ${(0,a.W)(l.lane.full-l.lane.clear)};
`);e.s(["f",0,w],547237);let y=(0,a.K)("nature/shared/sky/cloud-noise",`
/// The earth's radius, km.
const EARTH_RADIUS = 6360.0;

struct Cloud {
  /// Its middle on the sea, in the field: along the wind, across it.
  centre: vec2f,
  /// Its footprint's radius, 0 where the cell holds no cloud, and its height.
  radius: f32,
  tall: f32,
  /// What its own billows are salted with.
  seed: u32,
  /// Kilometres from the eye to it, 0 until a ray's walk of the field says.
  off: f32,
}

/// Kilometres the field has drifted down the wind this hour.
fn cloudDrift() -> f32 {
  return frame.clock.x * CLOUD_DRIFT;
}

/// The height over the sea of a point \`at\` km from the eye: the sea falls
/// away under a far cloud, which is what sets cloud banks on the horizon.
fn heightOf(at: vec3f) -> f32 {
  return at.y + dot(at.xz, at.xz) / (2.0 * EARTH_RADIUS);
}

/// A point \`at\` km from the island as the field holds it: x along the wind
/// from where it started the hour, y km over the sea, z across the wind.
fn inField(at: vec3f) -> vec3f {
  return
    vec3f(
      dot(at.xz, WIND_AXIS) - cloudDrift(),
      heightOf(at),
      dot(at.xz, WIND_SIDE),
    );
}

fn wrapped(cell: i32, period: i32) -> i32 {
  return ((cell % period) + period) % period;
}

/// Smooth noise in [0, 1) over a unit lattice whose x repeats every \`period\`
/// cells.
fn cloudNoise2(p: vec2f, period: i32, salt: u32) -> f32 {
  let cell = vec2i(floor(p));
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let near = wrapped(cell.x, period);
  let far = wrapped(cell.x + 1, period);
  return
    mix(
      mix(
        unitOf(pointHash(vec3i(near, cell.y, 0), salt)),
        unitOf(pointHash(vec3i(far, cell.y, 0), salt)),
        u.x,
      ),
      mix(
        unitOf(pointHash(vec3i(near, cell.y + 1, 0), salt)),
        unitOf(pointHash(vec3i(far, cell.y + 1, 0), salt)),
        u.x,
      ),
      u.y,
    );
}

/// Smooth noise in [0, 1) over a unit lattice whose x repeats every \`period\`
/// cells.
fn cloudNoise(p: vec3f, period: i32, salt: u32) -> f32 {
  let cell = vec3i(floor(p));
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let near = wrapped(cell.x, period);
  let far = wrapped(cell.x + 1, period);
  let under =
    mix(
      mix(
        unitOf(pointHash(vec3i(near, cell.y, cell.z), salt)),
        unitOf(pointHash(vec3i(far, cell.y, cell.z), salt)),
        u.x,
      ),
      mix(
        unitOf(pointHash(vec3i(near, cell.y, cell.z + 1), salt)),
        unitOf(pointHash(vec3i(far, cell.y, cell.z + 1), salt)),
        u.x,
      ),
      u.z,
    );
  let over =
    mix(
      mix(
        unitOf(pointHash(vec3i(near, cell.y + 1, cell.z), salt)),
        unitOf(pointHash(vec3i(far, cell.y + 1, cell.z), salt)),
        u.x,
      ),
      mix(
        unitOf(pointHash(vec3i(near, cell.y + 1, cell.z + 1), salt)),
        unitOf(pointHash(vec3i(far, cell.y + 1, cell.z + 1), salt)),
        u.x,
      ),
      u.z,
    );
  return mix(under, over, u.y);
}

/// The cloud a cell of the field holds, its \`radius\` 0 where it holds none.
fn cloudIn(cell: vec2i) -> Cloud {
  let word = cellHash(vec2i(wrapped(cell.x, TILE_CELLS), cell.y), CLOUD_SALT);
  let size = unitOf(hashOf(word, 1u));
  let ragged = unitOf(hashOf(word, 2u));
  let broad = mix(CLOUD_RADIUS_LEAST, CLOUD_RADIUS_MOST, size * size);
  let room = 0.5 * CLOUD_CELL - broad * CLOUD_BOUND;
  let nudge =
    vec2f(unitOf(hashOf(word, 3u)), unitOf(hashOf(word, 4u))) * 2.0 - 1.0;
  let centre = (vec2f(cell) + 0.5) * CLOUD_CELL + nudge * room;

  // The lane is the island's, not the field's: it stands still while the
  // clouds go down it, open where the sun's beam crosses the slab and for a
  // way either side of the island, closing far off.
  let toSun = -(centre.x + cloudDrift());
  let open =
    smoothstep(LANE_SHUT_BEHIND, LANE_OPEN_BEHIND, toSun) * (1.0 - smoothstep(
      LANE_OPEN_AHEAD,
      LANE_SHUT_AHEAD,
      toSun,
    ));
  let clear = LANE_CLEAR * open;
  let edge = clear + LANE_SPREAD * (0.35 + 0.65 * ragged);
  let laned =
    mix(
      1.0,
      smoothstep(clear, edge, abs(centre.y)),
      smoothstep(0.0, 0.2, open),
    );
  let away = length(vec2f(toSun, centre.y));
  let stands = laned * (1.0 - smoothstep(0.8 * CLOUD_REACH, CLOUD_REACH, away));
  if (unitOf(word) > CLOUD_CHANCE || stands < 0.3) {
    return Cloud(centre, 0.0, 0.0, 0u, 0.0);
  }

  let radius = broad * stands;
  // The broad ones are the ones that tower.
  let tower =
    mix(0.7, 1.25, unitOf(hashOf(word, 5u))) + 0.8
      * smoothstep(0.6, 1.0, size)
      * ragged;
  let tall = min(radius * tower, (CLOUD_CEILING - CLOUD_BASE) / CLOUD_BOUND);
  return Cloud(centre, radius, tall, hashOf(word, 7u), 0.0);
}
`,s.u,r.f,w);e.s(["f",0,y],602735);let{rayleigh:b,mie:x}=e.i(632756).C,S=(0,a.K)("sky/clouds-numbers",`
const CLOUD_EXTINCTION = ${(0,a.W)(l.extinction)};
const CLOUD_EDGE = ${(0,a.W)(.18)};
const SKIN = ${(0,a.W)(.7*Math.sqrt(.18/l.extinction))};
const BILLOW_BROAD = ${(0,a.W)(.95)};
const BILLOW_KNOBS = ${(0,a.W)(.3)};
const BILLOW_FINE = ${(0,a.W)(.14)};
const BILLOW_REACH = ${(0,a.W)((1.25+.14)/2)};
const BILLOW_BROAD_SCALE = ${(0,a.W)(l.billow[0])};
const BILLOW_KNOB_SCALE = ${(0,a.W)(l.billow[1])};
const BILLOW_FINE_SCALE = ${(0,a.W)(2.3*l.billow[1])};
const GRAIN_PER_KM = ${(t=l.grain,(0,a.W)(t/h))};
const GRAIN_PERIOD = ${String(l.grain)};
const CIRRUS_HEIGHT = ${(0,a.W)(l.cirrus)};
const CIRRUS_REACH = ${(0,a.W)(l.cirrusReach)};
const CLOUD_TILE_KM = ${(0,a.W)(h)};
const RAYLEIGH_SCATTER = ${(0,a.E)(b.scatter)};
const RAYLEIGH_HEIGHT = ${(0,a.W)(b.height)};
const MIE_EXTINCTION = ${(0,a.E)(x.scatter.map((e,t)=>e+(x.absorb[t]??0)))};
const MIE_HEIGHT = ${(0,a.W)(x.height)};
`);e.s(["f",0,S],535478);let _=(0,a.K)("nature/shared/sky/cloud-body",`
/// How far a cloud's own noise pushes its footprint in and out, in radii\xb2.
const BILLOW_HEAP = 2.0;

/// The angle one texel of the quarter-size sky spans, in radians, about.
const SKY_TEXEL = 0.005;

/// How far the billows stood out of the body at the last point
/// \`cloudSolid\` read them.
var<private> relief: f32;

/// A billow lattice never comes round within one cloud.
const BILLOW_PERIOD = 65536;

/// A cloud's body before its billows: over 0 inside, falling about a unit a
/// radius outward. Its footprint is its own noise cut off round its middle,
/// so no two are one shape, and it stands tallest where the footprint is
/// deepest: a heap of domes on one flat base.
fn cloudBody(cloud: Cloud, field: vec3f) -> f32 {
  let up = (field.y - CLOUD_BASE) / cloud.tall;
  // Its crown leans down the wind.
  let within =
    (field.xz - cloud.centre) / cloud.radius - vec2f(0.15 * max(up, 0.0), 0.0);
  let heap =
    0.6 * cloudNoise2(
      within * 1.1 + 40.0,
      BILLOW_PERIOD,
      cloud.seed + 2u,
    ) + 0.4 * cloudNoise2(within * 2.7 + 40.0, BILLOW_PERIOD, cloud.seed + 3u);
  let foot = 0.75 - dot(within, within) + BILLOW_HEAP * (heap - 0.5);
  return foot - up * up - 3.0 * max(-up, 0.0);
}

/// A cloud's body with its billows at a point of the field, in the same
/// units: over 0 inside. Outside their reach it is the body's own, less the
/// reach, which is never under the truth. \`fine\` frays the surface.
fn cloudSolid(cloud: Cloud, field: vec3f, frayed: bool) -> f32 {
  let body = cloudBody(cloud, field);
  if (body < -BILLOW_REACH) {
    return body + BILLOW_REACH;
  }
  let up = clamp((field.y - CLOUD_BASE) / cloud.tall, 0.0, 1.0);
  // Billows are the cloud's own: as many across a small one as a broad one.
  let within =
    vec3f(
      field.x - cloud.centre.x,
      field.y - CLOUD_BASE,
      field.z - cloud.centre.y,
    ) / cloud.radius;
  let broad =
    cloudNoise(within * BILLOW_BROAD_SCALE, BILLOW_PERIOD, cloud.seed) - 0.5;
  // Folded noise: round knobs with creases between, a cauliflower's.
  let knobs =
    abs(
      2.0 * cloudNoise(
        within * BILLOW_KNOB_SCALE,
        BILLOW_PERIOD,
        cloud.seed + 1u,
      ) - 1.0,
    ) - 0.5;
  // No billow stands clear of the body it grew from.
  let held = smoothstep(-BILLOW_REACH, -0.12, body);
  let fine =
    abs(
      2.0 * cloudNoise(
        within * BILLOW_FINE_SCALE,
        BILLOW_PERIOD,
        cloud.seed + 4u,
      ) - 1.0,
    ) - 0.5;
  // The finest billows are only grain where they are narrower than a couple
  // of the sky's texels.
  let texel = cloud.off * SKY_TEXEL / cloud.radius;
  let fined = 1.0 - smoothstep(0.6, 1.4, texel * BILLOW_FINE_SCALE);
  relief =
    held * (BILLOW_BROAD * broad * (0.4 + 0.6 * up)
      + BILLOW_KNOBS * knobs
      + BILLOW_FINE * fine * fined);
  var solid = body + relief;
  if (frayed && solid > -0.12 && fined > 0.0) {
    let grain =
      cloudNoise(field * GRAIN_PER_KM, GRAIN_PERIOD, CLOUD_SALT + 3u) - 0.5;
    solid += 0.03 * grain * fined / cloud.radius;
  }
  return solid;
}

/// The water at a point \`solid\` deep in a cloud, 0 to 1: all of it a little
/// way in, none under the flat base.
fn cloudWater(cloud: Cloud, field: vec3f, solid: f32) -> f32 {
  return
    clamp(solid * cloud.radius / CLOUD_EDGE, 0.0, 1.0) * smoothstep(
      0.0,
      0.05,
      field.y - CLOUD_BASE,
    );
}

/// The cloud between a point and the sun: x its optical depth — the billows
/// just sunward of the point, then the body beyond — and y how squarely the
/// surface at the point faces the sun, −1 to 1, which a body that is near
/// enough a distance gives as its fall toward the sun.
fn towardSun(cloud: Cloud, field: vec3f, solid: f32) -> vec2f {
  let near = field + SUN_IN_FIELD * 0.09;
  let sunward = cloudSolid(cloud, near, false);
  let depth =
    cloudWater(cloud, near, sunward) * 0.18
      + clamp(
        cloudBody(cloud, field + SUN_IN_FIELD * 0.4) * 2.5,
        0.0,
        1.0,
      ) * 0.45
      + clamp(
        cloudBody(cloud, field + SUN_IN_FIELD * 1.0) * 2.5,
        0.0,
        1.0,
      ) * 0.9;
  return
    vec2f(depth * CLOUD_EXTINCTION, (solid - sunward) * cloud.radius / 0.09);
}
`,y,w,S);e.s(["f",0,_],521325)},659892,e=>{"use strict";let t=(0,e.i(555249).K)("nature/shared/sky/cloud-phase",`
/// Henyey and Greenstein's phase function for asymmetry \`g\` at cosine \`c\`,
/// against an even scatterer's.
fn henyeyCloud(c: f32, g: f32) -> f32 {
  return (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * c, 1.5);
}

/// How much brighter than an even scatterer a cloud's first scattering is
/// along a ray at cosine \`c\` to the sun: the silver lining and the
/// brightening of a cloud seen with the sun behind the eye.
fn cloudPhase(c: f32) -> f32 {
  return 0.65 * henyeyCloud(c, 0.6) + 0.35 * henyeyCloud(c, -0.3);
}
`);e.s(["f",0,t])},952426,78693,e=>{"use strict";e.i(659892),e.i(492917);var t=e.i(942815),a=e.i(555249),r=e.i(571893),s=e.i(519609),i=e.i(547237),o=e.i(80168);let n=(0,a.K)("nature/shared/sky/sky-cloud-shader",`
struct Across {
  @builtin(position) position: vec4f,
  /// The screen, 0 to 1 from its top left corner.
  @location(0) screen: vec2f,
}

@vertex
fn cloudVertex(@builtin(vertex_index) index: u32) -> Across {
  let corner = vec2f(f32((index << 1u) & 2u), f32(index & 2u));
  return
    Across(
      vec4f(corner * 2.0 - 1.0, 0.0, 1.0),
      vec2f(corner.x, 1.0 - corner.y),
    );
}

@fragment
fn cloudFragment(across: Across) -> @location(0) vec4f {
  let jitter = unitOf(cellHash(vec2i(across.position.xy), CLOUD_SALT + 10u));
  return skyAlong(rayThrough(across.screen * frame.clock.zw), jitter);
}
`,r.u,s.f,t.f,i.f,o.f);e.s(["f",0,n],78693),e.s([],952426)},492917,80168,e=>{"use strict";var t=e.i(555249),a=e.i(850725),r=e.i(839100),s=e.i(569872),i=e.i(571893),o=e.i(521325),n=e.i(602735),l=e.i(547237),h=e.i(659892);e.i(530434);var f=e.i(952416);let d={height:f.s.base+1,thick:f.s.chance*Math.PI*((f.s.radius.least+f.s.radius.most)/2)**2*.5/f.s.cell**2},u=(0,t.K)("sky/cloud-veil-numbers",`
const CLOUD_GLANCE_HEIGHT = ${(0,t.W)(d.height)};
const CLOUD_GLANCE_THICK = ${(0,t.W)(d.thick)};
`);var c=e.i(535478);let g=(0,t.K)("nature/shared/sky/clouds-wgsl",`
/// The share of light that crosses the clear air from the eye to a point
/// \`away\` km off and \`h\` km up: the air thins as the way climbs.
fn airBetween(away: f32, h: f32) -> vec3f {
  let up = max(h, 0.01);
  let thin =
    RAYLEIGH_SCATTER
      * RAYLEIGH_HEIGHT
      * (1.0 - exp(-up / RAYLEIGH_HEIGHT))
      / up;
  let haze = MIE_EXTINCTION * MIE_HEIGHT * (1.0 - exp(-up / MIE_HEIGHT)) / up;
  return exp(-(thin + haze) * away);
}

/// How far along a ray climbing at sine \`y\` the sea has fallen \`h\` km below it.
fn reachOf(y: f32, h: f32) -> f32 {
  let bend = (1.0 - y * y) / (2.0 * EARTH_RADIUS);
  return 2.0 * h / (y + sqrt(y * y + 4.0 * bend * h));
}

/// What a cloud sends toward the eye from a point \`h\` km up, per unit of its
/// own extinction: the sun as \`towardSun\` found it, and the sky's fill.
/// \`phase\` is \`cloudPhase\` along the eye's ray, \`rise\` the height within
/// the cloud, \`solid\` the depth inside it and \`stood\` how far the
/// billows stand out of the body there.
fn cloudLight(
  h: f32,
  sun: vec2f,
  phase: f32,
  rise: f32,
  solid: f32,
  stood: f32,
) -> vec3f {
  let depth = sun.x;
  let square = mix(0.3, 1.0, smoothstep(-0.4, 0.9, sun.y));
  let lit =
    square * (0.28 * phase * exp(-depth) + 0.3 * exp(-0.3 * depth)) + 0.1 * exp(
      -0.1 * depth,
    );
  // The sky reaches a cloud's crown freely and its heart hardly at all.
  let open = mix(0.45, 1.0, exp(-4.0 * max(solid, 0.0)));
  // Its underside looks at the sea, its crown at the whole sky.
  let ambient =
    mix(
      HORIZON_FILL * 0.3 + GROUND_FILL,
      SKY_FILL + HORIZON_FILL * 0.2,
      sqrt(rise),
    ) * open;
  // A crease between billows sees less of the sun and of the sky than a knob.
  return
    (sunThrough(h) * lit + ambient) * mix(
      0.62,
      1.2,
      smoothstep(-0.22, 0.12, stood),
    );
}

/// One cloud along a ray from \`eye\` between \`begin\` and \`to\` km, laid
/// over what \`seen\` already holds: rgb the light so far, a what still shows.
fn marchCloud(
  cloud: Cloud,
  eye: vec3f,
  dir: vec3f,
  begin: f32,
  to: f32,
  jitter: f32,
  phase: f32,
  fog: vec3f,
  seen: ptr<function, vec4f>,
) {
  let scale = min(cloud.radius, cloud.tall);
  var gone = begin;
  // Where the ray was last outside the cloud and how far outside, and
  // whether it has stepped since it was last in.
  var before = begin;
  var outside = 0.0;
  var stepped = false;
  // The sample between a crossing's two sides, which places it.
  var between = false;
  // The sample a placed crossing sent the ray on to.
  var landing = false;
  var after = begin;
  var inside = 0.0;
  var lit = 0;
  var shown = vec3f(0.0);
  for (var i = 0; i < 48; i++) {
    if (gone >= to || (*seen).a < 0.02) {
      break;
    }
    let pace = 0.012 + 0.0022 * gone;
    let at = inField(eye + dir * gone);
    let solid = cloudSolid(cloud, at, true);
    if (between) {
      // The crossing is placed: on to a set way under the skin, where a
      // cloud has thickened enough to show its light, so texel after texel
      // samples a cloud at one depth.
      if (solid > 0.0) {
        after = gone;
        inside = solid;
      } else {
        before = gone;
        outside = solid;
      }
      gone = before + (after - before) * outside / (outside - inside) + SKIN;
      between = false;
      landing = true;
      continue;
    }
    // A ray that grazes less of a cloud than the skin's depth still shows
    // the wisp it went through.
    let wisp = landing && solid <= 0.0;
    landing = false;
    if (solid <= 0.0 && !wisp) {
      before = gone;
      outside = solid;
      stepped = true;
      gone += max(-solid * scale * 0.22, pace * (0.6 + 0.4 * jitter));
      continue;
    }
    if (stepped) {
      // Just through the surface: back to where the step crossed it.
      after = gone;
      inside = solid;
      gone = before + (after - before) * outside / (outside - solid);
      stepped = false;
      between = true;
      continue;
    }
    let deep = select(solid, 0.5 * inside, wisp);
    let water = cloudWater(cloud, at, deep);
    let tread =
      select(
        clamp(0.5 / (water * CLOUD_EXTINCTION + 1e-3), pace, 4.0 * pace),
        SKIN,
        wisp,
      );
    let rise = clamp((at.y - CLOUD_BASE) / cloud.tall, 0.0, 1.0);
    // Past its first two samples a cloud's light is its heart's, near enough.
    if (lit < 2) {
      let stood = relief;
      shown =
        cloudLight(at.y, towardSun(cloud, at, deep), phase, rise, deep, stood);
      lit++;
    }
    let kept = exp(-water * CLOUD_EXTINCTION * tread);
    let air = airBetween(gone, at.y);
    *seen =
      vec4f(
        (*seen).rgb + (*seen).a
          * (1.0 - kept)
          * (shown * air + fog * (1.0 - air)),
        (*seen).a * kept,
      );
    gone += tread;
  }
}

/// Where a ray from \`eye\`, both in the field's axes, is inside the bound of
/// \`cloud\`: x where it enters, y where it leaves, x over y where it misses.
fn boundOf(cloud: Cloud, eye: vec3f, dir: vec3f) -> vec2f {
  let reach = vec3f(cloud.radius, cloud.tall, cloud.radius) * CLOUD_BOUND;
  let begin = (eye - vec3f(cloud.centre.x, CLOUD_BASE, cloud.centre.y)) / reach;
  let along = dir / reach;
  let a = dot(along, along);
  let b = dot(begin, along);
  let inside = b * b - a * (dot(begin, begin) - 1.0);
  if (inside <= 0.0) {
    return vec2f(1.0, 0.0);
  }
  let root = sqrt(inside);
  return vec2f((-b - root) / a, (-b + root) / a);
}

/// The cumulus along a ray, cell by cell of the field from the nearest.
fn cumulusAlong(dir: vec3f, jitter: f32, fog: vec3f) -> vec4f {
  var seen = vec4f(0.0, 0.0, 0.0, 1.0);
  if (dir.y <= 0.004) {
    return seen;
  }
  let eye = frame.eye.xyz / 1000.0;
  let first = reachOf(dir.y, CLOUD_BASE);
  let last = min(reachOf(dir.y, CLOUD_CEILING), CLOUD_REACH);
  if (first >= last) {
    return seen;
  }
  let phase = cloudPhase(dot(dir, SUN_DIR));

  // The ray over the sea, in the field's axes, per kilometre of itself.
  let over = vec2f(dot(dir.xz, WIND_AXIS), dot(dir.xz, WIND_SIDE));
  let start = inField(eye).xz;
  let entry = start + over * first;
  var cell = vec2i(floor(entry / CLOUD_CELL));
  let ahead = vec2i(sign(over));
  let stride = CLOUD_CELL / max(abs(over), vec2f(1e-6));
  var next = (vec2f(cell + max(ahead, vec2i(0))) * CLOUD_CELL - entry) / over;
  next = select(next, vec2f(1e9), abs(over) < vec2f(1e-6));
  var gone = first;
  for (var i = 0; i < 44; i++) {
    let leaves = first + min(next.x, next.y);
    var cloud = cloudIn(cell);
    if (cloud.radius > 0.0) {
      // The sea has fallen this far under the cloud, and still falls.
      let off = length(cloud.centre - start);
      cloud.off = off;
      let bound =
        boundOf(
          cloud,
          vec3f(start.x, eye.y + off * off / (2.0 * EARTH_RADIUS), start.y),
          vec3f(over.x, dir.y + off * length(over) / EARTH_RADIUS, over.y),
        );
      let begin = max(bound.x, gone);
      if (begin < bound.y) {
        marchCloud(cloud, eye, dir, begin, bound.y, jitter, phase, fog, &seen);
        if (seen.a < 0.02) {
          break;
        }
      }
    }
    if (leaves >= last) {
      break;
    }
    gone = leaves;
    if (next.x < next.y) {
      next.x += stride.x;
      cell.x += ahead.x;
    } else {
      next.y += stride.y;
      cell.y += ahead.y;
    }
  }
  if (seen.a < 0.02) {
    seen.a = 0.0;
  }
  return seen;
}

/// The ice cloud's sheet where the ray crosses it: streaks, in the patches a
/// wider weather leaves them.
fn cirrusAlong(dir: vec3f, fog: vec3f) -> vec4f {
  let away = reachOf(max(dir.y, 0.0), CIRRUS_HEIGHT);
  if (dir.y <= 0.0 || away > CIRRUS_REACH) {
    return vec4f(0.0, 0.0, 0.0, 1.0);
  }
  let at = inField(frame.eye.xyz / 1000.0 + dir * away).xz / CLOUD_TILE_KM;
  let patches = cloudNoise2(at * vec2f(3.0, 4.0), 3, CLOUD_SALT + 7u);
  // Drawn out askew to the wind, which blows from the sun: streaks along it
  // would fan out of the sun. Sheared, the lattice still closes on the tile.
  let streak = vec2f((at.x + at.y) * 24.0, at.y * 9.0);
  let sheet =
    0.6 * cloudNoise2(streak, 24, CLOUD_SALT + 10u)
      + 0.28 * cloudNoise2(streak * vec2f(3.0, 4.0), 72, CLOUD_SALT + 11u)
      + 0.12 * cloudNoise2(streak * vec2f(6.0, 9.0), 144, CLOUD_SALT + 12u);
  let fade = 1.0 - smoothstep(0.5, 1.0, away / CIRRUS_REACH);
  let cover =
    0.38 * smoothstep(0.5, 0.85, sheet) * smoothstep(0.3, 0.6, patches) * fade;
  let c = dot(dir, SUN_DIR);
  let light =
    sunThrough(CIRRUS_HEIGHT) * (0.16 + 0.1 * henyeyCloud(
      c,
      0.7,
    )) + SKY_FILL * 0.5;
  let air = airBetween(away, CIRRUS_HEIGHT);
  return vec4f((light * air + fog * (1.0 - air)) * cover, 1.0 - cover);
}

/// The sky along unit \`dir\` from the eye without the sun's own disc: rgb its
/// light — the clear air, the glow round the sun, the ice cloud, the cumulus
/// marched — and a the share of the disc that would show through. \`jitter\` in
/// [0, 1) shifts the march's steps.
fn skyAlong(dir: vec3f, jitter: f32) -> vec4f {
  let fog = clearSky(dir);
  let cumulus = cumulusAlong(dir, jitter, fog);
  let cirrus = cirrusAlong(dir, fog);
  let behind = cirrus.rgb + cirrus.a * (fog + aureole(dir));
  return vec4f(cumulus.rgb + cumulus.a * behind, cumulus.a * cirrus.a);
}
`,i.u,r.c,a.f,o.f,h.f,n.f,l.f,c.f,s.f);e.s(["f",0,g],80168);let p=(0,t.K)("nature/shared/sky/cloud-veil",`
/// The cumulus along \`dir\` as the share of the sky they hide, for a mirror
/// too rough to tell one cloud from the next: thicker toward the horizon,
/// where a ray is longest in their layer, and lost in the air far off. rgb
/// their light, a the share of what is behind them that shows.
fn cloudGlance(dir: vec3f) -> vec4f {
  let y = max(dir.y, 0.02);
  let hidden = 0.7 * (1.0 - exp(-CLOUD_GLANCE_THICK / y));
  let air = airBetween(CLOUD_GLANCE_HEIGHT / y, CLOUD_GLANCE_HEIGHT);
  // Looking away from the sun a cloud shows its lit flank, toward it its shade.
  let lit = 0.22 - 0.12 * dot(dir, SUN_DIR);
  let shown =
    sunThrough(CLOUD_GLANCE_HEIGHT) * lit + SKY_FILL * 0.6 + HORIZON_FILL * 0.1;
  let cover = hidden * max(air.r, max(air.g, air.b));
  return vec4f(shown * cover, 1.0 - cover);
}

/// Each cumulus along \`dir\` where it stands, lit as a whole. rgb their light,
/// a the share of what is behind them that shows.
fn cloudVeil(dir: vec3f) -> vec4f {
  var seen = vec4f(0.0, 0.0, 0.0, 1.0);
  if (dir.y <= 0.004) {
    return seen;
  }
  let eye = frame.eye.xyz / 1000.0;
  let fog = clearSky(dir);
  let phase = cloudPhase(dot(dir, SUN_DIR));
  let start = inField(eye).xz;
  let over = vec2f(dot(dir.xz, WIND_AXIS), dot(dir.xz, WIND_SIDE));
  var last = vec2i(1 << 30);
  for (var i = 0; i < 4; i++) {
    let level = CLOUD_BASE + 0.15 + 0.6 * f32(i);
    let reached = reachOf(dir.y, level);
    if (reached > CLOUD_REACH) {
      continue;
    }
    let cell = vec2i(floor(inField(eye + dir * reached).xz / CLOUD_CELL));
    if (all(cell == last)) {
      continue;
    }
    last = cell;
    let cloud = cloudIn(cell);
    if (cloud.radius <= 0.0) {
      continue;
    }
    // Where the ray passes the cloud's middle is where it is deepest in it.
    let away =
      max(dot(cloud.centre - start, over) / max(dot(over, over), 1e-6), 0.0);
    let field = inField(eye + dir * away);
    let h = field.y;
    let body = cloudBody(cloud, field);
    let cover = smoothstep(-0.05, 0.25, body);
    // A flank is lit where the body thins toward the sun.
    let sunward = cloudBody(cloud, field + SUN_IN_FIELD * 0.5 * cloud.radius);
    let depth = 14.0 * clamp(0.5 + sunward, 0.0, 1.0);
    let rise = clamp((h - CLOUD_BASE) / cloud.tall, 0.0, 1.0);
    let shown =
      cloudLight(h, vec2f(depth, body - sunward), phase, rise, 0.2, 0.2);
    let air = airBetween(away, h);
    seen =
      vec4f(
        seen.rgb + seen.a * cover * (shown * air + fog * (1.0 - air)),
        seen.a * (1.0 - cover),
      );
  }
  return seen;
}
`,i.u,r.c,a.f,n.f,l.f,u,o.f,h.f,g),m=(0,t.K)("nature/shared/sky/sky",`
/// The sky a mirror shows: the fitted air, the glow round the sun, the ice
/// cloud and each cumulus where it stands, lit as a whole rather than
/// marched. The sun's own disc is in it at lod 0 and gone by a half.
fn skyMirrored(dir: vec3f, lod: f32) -> vec3f {
  let clouds = cloudVeil(dir);
  let air = clearSky(dir);
  let cirrus = cirrusAlong(dir, air);
  var behind = cirrus.rgb + cirrus.a * (air + aureole(dir));
  if (lod < 0.5) {
    behind +=
      sunDisc(dir, 0.0005) * cirrus.a * (1.0 - smoothstep(0.0, 0.5, lod));
  }
  return behind * clouds.a + clouds.rgb;
}

/// The sky as a few dozen operations: the air smoothed, the sun's halo, the
/// clouds as the cover they make toward the horizon, all drawn toward the
/// whole sky's mean as the lobe widens from lod 1 to the widest, 8.
fn skyGathered(dir: vec3f, lod: f32) -> vec3f {
  let clouds = cloudGlance(dir);
  let sky = (skyGlance(dir) + sunHalo(dir)) * clouds.a + clouds.rgb;
  let wide = clamp((lod - 1.0) / 7.0, 0.0, 1.0);
  return mix(sky, SKY_FILL, 0.7 * wide * wide);
}

/// The sky's light along unit \`dir\` at this instant over a lobe of \`lod\`:
/// mirrored under 1, gathered from 1 up, and the two mixed between a half
/// and 1, so a face whose roughness crosses there shows no seam.
fn skyRadiance(dir: vec3f, lod: f32) -> vec3f {
  if (lod >= 1.0) {
    return skyGathered(dir, lod);
  }
  let mirrored = skyMirrored(dir, lod);
  if (lod <= 0.5) {
    return mirrored;
  }
  return mix(mirrored, skyGathered(dir, lod), smoothstep(0.5, 1.0, lod));
}
`,a.f,g,p,s.f,r.c);e.s(["f",0,m],492917)},464455,442071,765754,804785,754682,454701,586430,e=>{"use strict";e.i(334461),e.i(386004),e.i(687944),e.s([],464455);var t=e.i(555249);let a=(0,t.K)("gpu/shared/frame/cover",`
@vertex
fn coverVertex(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let corner = vec2f(f32((index << 1u) & 2u), f32(index & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`);e.s(["f",0,a],442071),e.i(530434);let r={coverage:1,first:!0,last:!0};function s(e,t,a,{width:r,height:i}){let{timestampWrites:o,...n}=t,l=function(e,{first:t,last:a}){if(void 0===e||t&&a)return e;let{querySet:r,beginningOfPassWriteIndex:s,endOfPassWriteIndex:i}=e,o=t?s:void 0,n=a?i:void 0;if(void 0!==o||void 0!==n)return{querySet:r,...void 0===o?{}:{beginningOfPassWriteIndex:o},...void 0===n?{}:{endOfPassWriteIndex:n}}}(o,a),h=e.beginRenderPass(void 0===l?n:{...n,timestampWrites:l});return a.coverage<1&&h.setScissorRect(0,0,r,Math.max(1,Math.ceil(i*a.coverage))),h}function i(e,t,a,o,{keeps:n=!1,stamp:l,scissored:h}={}){let f=s(e,{colorAttachments:[{view:o,loadOp:n?"load":"clear",storeOp:"store"}],...void 0===l?{}:{timestampWrites:l}},h?.repeat??r,h??{width:1,height:1});for(let[e,r]of(f.setPipeline(t),a.entries()))f.setBindGroup(e,r);f.draw(3),f.end()}e.s(["y",0,r,"x",0,s,"V",0,function(e,t){let[a=r,...s]=e,i=t(a);for(let e of s)i=t(e);return i},"w",0,function(e){let t=Math.max(1,Math.floor(e)),a=e-t,r=[...a>0?[a]:[],...Array.from({length:t},()=>1)];return r.map((e,t)=>({coverage:e,first:0===t,last:t===r.length-1}))}],765754),e.s(["f",0,i],804785);let o=(0,t.K)("gpu/shared/frame/halve-pass",`
@group(0) @binding(0) var above: texture_2d<f32>;
@group(0) @binding(1) var aboveSampler: sampler;

@fragment
fn halveMain(@builtin(position) pixel: vec4f) -> @location(0) vec4f {
  let uv = pixel.xy * 2.0 / vec2f(textureDimensions(above));
  return textureSampleLevel(above, aboveSampler, uv, 0.0);
}
`),n=(0,t.a)([o,a]);e.s(["f",0,function(e,t){let a=e.createShaderModule({code:n}),s=e.createRenderPipeline({layout:"auto",vertex:{module:a,entryPoint:"coverVertex"},fragment:{module:a,entryPoint:"halveMain",targets:[{format:t}]}}),o=e.createSampler({magFilter:"linear",minFilter:"linear"});return t=>{let a=Array.from({length:t.mipLevelCount},(e,a)=>t.createView({baseMipLevel:a,mipLevelCount:1})),n=a.slice(1).map((r,i)=>({into:r,width:Math.max(1,t.width>>i+1),height:Math.max(1,t.height>>i+1),read:e.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:a[i]??r},{binding:1,resource:o}]})}));return{levels:a,fill:(e,t=r)=>{for(let{into:a,read:r,width:o,height:l}of n)i(e,s,[r],a,{scissored:{repeat:t,width:o,height:l}})}}}}],754682);var l=e.i(241860);let h=e=>new Map(e.map(e=>[e,0])),f=(e,t)=>e.get(t)??0;e.s(["F",0,function(e,t,a){let r=t.length+1,s=e.createQuerySet({type:"timestamp",count:r}),i=r*BigInt64Array.BYTES_PER_ELEMENT,o=e.createBuffer({size:i,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),n=e.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),d=!1,u=!1,c=[],g=!1,p=!1,m=h(t),v=0,w=async()=>{await n.mapAsync(GPUMapMode.READ);let e=BigInt64Array.from(new BigInt64Array(n.getMappedRange()));n.unmap();let a=function(e,t,a){let r=e=>Number(t[e]??0n),s=h(e),i=r(0);for(let[t,o]of e.entries()){if(a.includes(o))continue;let e=r(t+1);s.set(o,Math.max(e-i,0)/1e6),i=e}return s}(t,e,c);for(let e of t)m.set(e,f(m,e)+f(a,e));v+=1,d=!1};return{stamping:()=>p,timing:e=>{p=e,m=h(t),v=0},stamp:(e,a=!1)=>{let r=t.indexOf(e);return{querySet:s,...a?{beginningOfPassWriteIndex:r}:{},endOfPassWriteIndex:r+1}},copy:(e,t)=>{(u=!d)&&(d=!0,c=t,e.resolveQuerySet(s,0,r,o,0),e.copyBufferToBuffer(o,0,n,0,i))},read:()=>{u&&(u=!1,w().catch(e=>{g||a((0,l.a)(e))}))},take:()=>{if(0===v)return null;let e=h(t);for(let a of t)e.set(a,f(m,a)/v);return m=h(t),v=0,e},dispose:()=>{g=!0,s.destroy(),o.destroy(),n.destroy()}}},"A",0,function(e){let t=!1;return{timed:{passTimes:()=>e()?.passTimes()??null,timing:a=>{t=a,e()?.timing(a)}},settle:e=>{e.timing(t)}}},"m",0,e=>({passTimes:()=>e?.take()??null,timing:t=>{e?.timing(t)}}),"P",0,(e,t)=>`GPU ms: ${e.map(e=>`${e} ${f(t,e).toFixed(2)}`).join(" · ")}`],454701),e.s([],586430)},386004,687944,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(334461);let r=(0,t.K)("outside/swell-course",`
const SWELL_RUNS = ${(0,t.E)(a.p)};
const SWELL_RUNS_X = ${(0,t.W)(a.p[0])};
const SWELL_RUNS_Z = ${(0,t.W)(a.p[1])};
/// Seconds the open swell takes over a metre.
const SWELL_PACE = ${(0,t.W)(1/a.O)};
`);e.s(["f",0,r],386004);let s=(0,t.K)("outside/swell-numbers",`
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
`);e.s(["f",0,s],687944)},969716,e=>{"use strict";var t=e.i(555249),a=e.i(334461),r=e.i(687944);let s=(0,t.K)("nature/shared/swell/swell-train",`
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
`,a.R,r.f);e.s(["f",0,s])},334461,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(789137),r=e.i(393592);let s=2*Math.PI,i=3600/420,o=3600/420*9.81/s,n=[Math.SQRT1_2,-Math.SQRT1_2],l=[[31,13,1],[53,17,1],[89,17,1]],h=[[19,9,.22],[37,9,.16],[61,13,.1]],f=e=>r.F.struct({cycles:r.F.pick(e),weight:r.F.uniform(.75,1.25),start:r.F.uniform(0,1)}),d=e=>r.F.struct({slow:f(e[0]?.[1]??1),middle:f(e[1]?.[1]??1),quick:f(e[2]?.[1]??1)}),u=(0,a.D)("0"),c=(0,r.P)(r.F.struct({drift:d(l),sets:d(h)}),e=>u(`island/sea/swell/${e}`));function g({slow:e,middle:t,quick:a},r,s,i){let o=[e,t,a].map(({cycles:e,weight:t,start:a},s)=>{let[i=1,,o=1]=r[s]??[];return{cycles:i+e,share:o*t,start:a}}),n=o.reduce((e,{share:t})=>e+t,0);return o.map(({cycles:e,share:t,start:a})=>[e,s*t/n*i(e),a])}let p=g(c.drift,l,.165,e=>420/(s*e)),m=g(c.sets,h,.47,()=>1),v=(e,t)=>e.reduce((e,[a,r,i])=>e+r*Math.sin(s*(a*t/3600+i)),0),w=e=>e.map(([e,a,r])=>`${(0,t.W)(a)} * sin(${(0,t.W)(s)} * fract(${(0,t.W)(e)} * tau / ${(0,t.W)(3600)} + ${(0,t.W)(r)}))`).join("\n    + "),y=(1-Math.exp(-3))/3,b=(0,t.K)("outside/swell",`
fn swellDrift(tau: f32) -> f32 {
  return ${w(p)};
}

fn setsAt(tau: f32) -> f32 {
  return 1.0
    + ${w(m)};
}
`);e.s(["n",0,.955,"j",0,3,"M",0,y,"O",0,o,"Y",0,3600,"B",0,i,"o",0,s,"w",0,9.81,"y",0,"0","$",0,.4,"p",0,n,"R",0,b,"a",0,420,"H",0,function(e){let t=Math.min(Math.max((e-.955)/(1-.955),0),1),a=Math.exp(-3*e);return 2.1*(a+t*t*(3-2*t)*(1-a)-y)},"Z",0,function(e){let t=e*i;for(let a=0;a<5;a+=1)t=(e-v(p,t))*i;return t},"e",0,function(e,t){let a=Math.sqrt(1-t*t),r=Math.cos(s*e);return a*(r-t/(1+a))/(1-t*r)},"x",0,e=>1+v(m,e),"N",0,e=>420*e/3600+v(p,e)])},7705,e=>{"use strict";e.i(864925),e.i(981761),e.s([])},864925,56269,981761,361476,291074,307024,268455,e=>{"use strict";var t=e.i(555249),a=e.i(839100),r=e.i(571893);e.i(530434);let s=[.42,.063,.022],i=[.0035,.0048,.0062],o=s.map((e,t)=>e+(i[t]??0)/.0183),n=(0,t.K)("sea/water-optics",`
const ABSORB = ${(0,t.E)(s)};
const BACKSCATTER = ${(0,t.E)(i)};
const ATTENUATE = ${(0,t.E)(o)};
`);e.s(["f",0,n],56269);let l=(0,t.K)("nature/shared/water/water-light",`
/// What water returns of light meeting it head on.
const HEAD_ON = 0.0204;
/// What the water's body shows an eye inside it, of the light falling on it.
const DROWNED = vec3f(0.035, 0.13, 0.15);

/// What water reflects of light meeting it at \`cosine\`.
fn fresnel(cosine: f32) -> f32 {
  let away = 1.0 - clamp(cosine, 0.0, 1.0);
  let fifth = away * away * away * away * away;
  return HEAD_ON + (1.0 - HEAD_ON) * fifth;
}

/// What water \`depth\` metres deep keeps of light crossing it, per channel,
/// scattered light that goes on the same way counted in.
fn kept(depth: f32) -> vec3f {
  return exp(-ABSORB * max(depth, 0.0));
}
`,n);e.s(["f",0,l],981761);let h=(0,t.K)("nature/shared/water/water-body",`
/// The sun's light let in per unit of level surface.
fn sunEntering() -> vec3f {
  return SUN_LIGHT * frame.sun.y * (1.0 - fresnel(frame.sun.y));
}

/// The body in the open sun: the colour a ray running on through water
/// comes to, whatever lies at its end.
fn drownedBody() -> vec3f {
  return DROWNED * (sunEntering() + SKY_FILL);
}

/// \`colour\` seen through \`metres\` of water, whose scattering blurs a thing
/// out of sight long before it is dark.
fn throughWater(colour: vec3f, metres: f32) -> vec3f {
  let keeps = exp(-ATTENUATE * max(metres, 0.0));
  return colour * keeps + drownedBody() * (vec3f(1.0) - keeps);
}

/// The metres of the segment from \`a\` to \`b\` that lie under the still sea.
fn underStill(a: vec3f, b: vec3f) -> f32 {
  let low = min(a.y, b.y);
  let high = max(a.y, b.y);
  return clamp(-low / max(high - low, 1e-4), 0.0, 1.0) * length(b - a);
}
`,r.u,a.c,n,l);e.s(["f",0,h],864925);let f=(0,t.K)("nature/shared/world/ground-shape",`
/// The ground at \`xz\` in the world frame, metres over the still sea: negative
/// is a bed under water.
fn groundHeight(xz: vec2f) -> f32 {
  return -1000.0;
}

/// The ground's rise per metre at \`xz\`, along x and z, read wide enough to
/// say which way a shore faces.
fn groundRise(xz: vec2f) -> vec2f {
  return vec2f(0.0);
}
`);e.s(["f",0,f],361476),e.i(464455);var d=e.i(334461);let u=(0,t.K)("sea/foam-numbers",`
const SWELL_PERIOD = ${(0,t.W)(d.B)};
`);e.s(["f",0,u],291074);var c=e.i(942815);let g=(0,t.K)("nature/shared/seaface/sea-lace",`
/// What foam returns of the light on it.
const FOAM = 0.8;

/// How thick the wind's whitecaps lie where the surface is squeezed sideways
/// by \`squeeze\`: none on a round wave, churning at a crest squeezed to a point.
fn whitecaps(squeeze: f32) -> f32 {
  return smoothstep(0.6, 1.1, -squeeze);
}

/// How much of a pixel foam of thickness \`dense\` covers at \`p\` on the
/// lace's own plan: whole at 1 and over, then breaking into patches joined
/// by the threads that bubbles gather into along the walls between cells. A
/// pixel \`blur\` of that plan wide shows the threads and patches narrower
/// than itself as their mean, not as dots.
fn laceAt(p: vec2f, dense: f32, blur: f32) -> f32 {
  let warp =
    vec2f(fbm(p * 0.9, 11u, 3), fbm(p * 0.9 + vec2f(7.7, 3.1), 14u, 3)) - 0.5;
  let fold =
    vec2f(
      valueNoise(p * 3.7, 12u),
      valueNoise(p * 3.7 + vec2f(2.3, 9.1), 13u),
    ) - 0.5;
  let at = p + 0.9 * warp + 0.22 * fold;
  let patches =
    mix(0.5, fbm(at * 0.7, 17u, 4), 1.0 - smoothstep(0.7, 2.8, blur));
  let wide = 0.2 + 2.6 * blur;
  let wider = 0.4 + 9.0 * blur;
  // A thread drawn wider is drawn fainter, toward what the walls cover of
  // the sea on the whole, so the foam a far pixel shows is the near one's.
  // No wall runs whole round its cell: a thread swells, thins and breaks
  // off along its length, and its edge is frayed.
  let run = fbm(at * 1.9, 19u, 3);
  let strand = wide * mix(0.3, 1.15, run);
  let threads =
    smoothstep(0.36, 0.6, run) * mix(
      0.14,
      1.0 - smoothstep(0.0, strand, cellWalls(at * 2.6, 21u)),
      0.2 / wide,
    );
  let frayed =
    (fbm(p * 13.0, 24u, 2) - 0.5) * clamp(1.0 - 13.0 * blur, 0.0, 1.0);
  let fine =
    mix(
      0.29,
      1.0 - smoothstep(0.0, wider, cellWalls(at * 9.0, 22u)),
      0.4 / wider,
    );
  let body = 0.5 * patches + 0.36 * threads + 0.18 * fine + 0.07 * frayed;
  let open = 1.0 - 1.15 * min(dense, 1.0);
  let soft = 0.5 * min(blur, 1.0);
  return
    smoothstep(open - soft, open + 0.3 + soft, body) * smoothstep(
      0.02,
      0.1,
      dense,
    );
}

/// \`white\`, the light foam returns, as foam \`thick\` deep shows it at \`p\` on
/// the sea's plan: thin foam is a film the water shows through, churning
/// foam is white, and no two patches are quite as bright.
fn frothed(white: vec3f, p: vec2f, thick: f32) -> vec3f {
  let froth = 0.78 + 0.3 * fbm(p * 6.0, 41u, 3);
  return white * froth * mix(0.8, 1.0, min(thick, 1.0));
}
`,c.f);e.s(["f",0,g],307024);let p=(0,t.K)("sea/shore-numbers",`
const OFFSHORE_FROM = ${(0,t.W)(140)};
const OFFSHORE_TO = ${(0,t.W)(260)};
const SWELL_DIES_FROM = ${(0,t.W)(.3)};
const SWELL_DIES_TO = ${(0,t.W)(3)};
`);e.s(["f",0,p],268455)}]);