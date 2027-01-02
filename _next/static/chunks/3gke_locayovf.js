(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,704598,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t])},102814,262488,e=>{"use strict";var t=e.i(599565);e.s(["z",0,t],102814),e.s(["z",0,t],262488)},351558,716062,e=>{"use strict";e.i(586430);var t=e.i(804785),r=e.i(763051),o=e.i(765754);e.i(530434);var s=e.i(555249);let i=(0,s.K)("gpu/shared/bloom/bloom-numbers",`
const BLOOM_LEVELS = 5.0;
`),n=(0,s.K)("gpu/shared/bloom/bloom-pass",`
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
`,i);e.s(["f",0,function(e){let i=e.createShaderModule({code:(0,s.a)([n])}),l=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),a=e.createSampler({magFilter:"linear",minFilter:"linear"}),u=(t,o)=>e.createRenderPipeline({layout:e.createPipelineLayout({bindGroupLayouts:[l]}),vertex:{module:i,entryPoint:"vertexMain"},fragment:{module:i,entryPoint:t,targets:[{format:r.s,...o?{blend:{color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"one",dstFactor:"one"}}}:{}}]}}),f=u("bright",!1),c=u("down",!1),h=u("up",!0),d=t=>e.createBindGroup({layout:l,entries:[{binding:0,resource:t},{binding:1,resource:a}]}),v=[],g="",m=null;return{run:(s,i,n,l,a=o.y)=>{let u=`${String(n)}x${String(l)}`;if(u!==g){for(let{texture:e}of(g=u,v))e.destroy();v=Array.from({length:5},(t,o)=>{let s={width:Math.max(1,n>>o+1),height:Math.max(1,l>>o+1)},i=e.createTexture({size:[s.width,s.height],format:r.s,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),a=i.createView();return{...s,texture:i,view:a,read:d(a)}})}m?.view!==i&&(m={view:i,read:d(i)});let[p,...w]=v;if(void 0===p)throw Error("The bloom has no levels");let y=e=>({repeat:a,...e});(0,t.f)(s,f,[m.read],p.view,{scissored:y(p)});let x=p;for(let e of w)(0,t.f)(s,c,[x.read],e.view,{scissored:y(e)}),x=e;for(let e of v.toReversed().slice(1))(0,t.f)(s,h,[x.read],e.view,{keeps:!0,scissored:y(e)}),x=e;return p.view},dispose:()=>{for(let{texture:e}of v)e.destroy()}}}],716062),e.s([],351558)},690356,683042,e=>{"use strict";var t=e.i(632161);e.i(586430);var r=e.i(765754),o=e.i(442071),s=e.i(763051);e.i(530434);var i=e.i(555249);e.i(211076);var n=e.i(215498),l=e.i(359236),a=e.i(820984),u=e.i(801236),f=e.i(369963),c=e.i(514287),h=e.i(704598);let d=a.z.object({drowsy:u.z.boolean(),share:f.z.literal(l.m),vignette:c.z.number().min(0).max(1),slowdown:c.z.number().min(1).max(16)}).extend({drowsiness:c.z.number().min(0).max(1)}),v={drowsy:!0,share:3,vignette:.35,slowdown:1},g=e=>{let t=d.safeParse(e);if(!t.success)throw Error(h.z.prettifyError(t.error));return t.data};var m=e.i(997953);let p=(0,i.K)("gpu/shared/temporal/temporal-resolve",`
struct Resolve {
  /// From this frame's clip space back to the frame the mesh is in.
  inverse: mat4x4f,
  /// The last frame's view-projection, as it was drawn whole.
  previous: mat4x4f,
  /// The eye, and how many metres one unit of the frame is.
  eye: vec4f,
  /// The full frame in pixels, the share, the drowsiness.
  size: vec4f,
  /// The pixel each block's fresh sample is, whether the history holds the
  /// frame before (1) or nothing (0), and the metres the sky is written at,
  /// which no surface is beyond.
  jitter: vec4f,
}

@group(0) @binding(0) var<uniform> resolve: Resolve;
@group(0) @binding(1) var low: texture_2d<f32>;
@group(0) @binding(2) var history: texture_2d<f32>;
@group(0) @binding(3) var trusted: texture_2d<f32>;
@group(0) @binding(4) var linearSampler: sampler;

struct Resolved {
  /// The light, and in \`a\` the metres to what it shows, as the scene keeps it.
  @location(0) light: vec4f,
  @location(1) trust: vec4f,
}

/// Where \`p\` stood on the last frame's screen, 0 to 1 from the top left; z is
/// 0 for a point that was behind the eye.
fn before(p: vec3f) -> vec3f {
  let clip = resolve.previous * vec4f(p, 1.0);
  if (clip.w <= 1e-5) {
    return vec3f(0.0);
  }
  let ndc = clip.xy / clip.w;
  return vec3f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5, 1.0);
}

@fragment
fn resolveMain(@builtin(position) at: vec4f) -> Resolved {
  let share = i32(resolve.size.z);
  let drowsy = resolve.size.w;
  let far = resolve.jitter.w;
  let jitter = vec2i(resolve.jitter.xy);
  let p = vec2i(at.xy);
  let lowSize = vec2i(textureDimensions(low));
  let block = clamp((p - jitter) / share, vec2i(0), lowSize - 1);
  let near = textureLoad(low, block, 0);
  let fresh = all(p % share == jitter);
  let lowUv = (vec2f(p - jitter) / f32(share) + 0.5) / vec2f(lowSize);
  var least = vec3f(1e9);
  var most = vec3f(-1e9);
  for (var j = -1; j <= 1; j++) {
    for (var i = -1; i <= 1; i++) {
      let around =
        textureLoad(
          low,
          clamp(block + vec2i(i, j), vec2i(0), lowSize - 1),
          0,
        ).rgb;
      least = min(least, around);
      most = max(most, around);
    }
  }

  let here = (at.xy) / resolve.size.xy;
  let metres = select(far, near.a, near.a < far);
  let sight = sightThrough(resolve.inverse, resolve.eye.xyz, here);
  let shown = resolve.eye.xyz + sight * (metres / resolve.eye.w);
  let was = before(shown);
  let front = was.z > 0.0;
  var motion = select(vec2f(0.0), here - was.xy, front);
  motion *= min(1.0, 0.25 / max(length(motion), 1e-6));

  // Where the history has nothing (the strip a turn brings in), the low pass
  // stands in, smeared along the motion like the rest of the frame.
  var smeared = vec3f(0.0);
  for (var k = 0; k < 4; k++) {
    let s = (f32(k) / 3.0 - 0.5) * (0.35 + drowsy * 1.6);
    smeared +=
      textureSampleLevel(low, linearSampler, lowUv + motion * s, 0.0).rgb;
  }
  smeared *= 0.25;

  // Trust fades out towards the old frame's edge so the strip has no seam:
  // only from the edge the motion crossed, three frames of it wide, so a
  // still view keeps its borders sharp.
  let inside = all(was.xy >= vec2f(0.0)) && all(was.xy <= vec2f(1.0));
  let crossed =
    vec2f(
      select(1.0 - was.x, was.x, motion.x > 0.0),
      select(1.0 - was.y, was.y, motion.y > 0.0),
    );
  let fade =
    smoothstep(vec2f(0.0), max(abs(motion) * 3.0, vec2f(1e-4)), crossed);
  // Clouds drift on the wind, which reprojection does not follow: held whole
  // they tear, drawn fresh alone they shake. A still sky blends both every
  // frame, so the jitter averages out and the drift lags a few frames; a
  // turning eye lets it trail like the rest.
  let sky = near.a >= far;
  let turning = smoothstep(0.0005, 0.004, length(motion));
  let still = select(0.0, 1.0 - turning, sky);
  var trust =
    select(0.0, fade.x * fade.y, front && inside && resolve.jitter.z > 0.5);
  var held = smeared;
  if (trust > 0.0) {
    // The lag: the old picture trails the turn.
    let trail = was.xy + motion * 0.55 * drowsy;
    var sum = vec3f(0.0);
    var confidence = 0.0;
    for (var k = 0; k < 4; k++) {
      let uv = trail + motion * ((f32(k) / 3.0 - 0.5) * drowsy * 1.6);
      sum += textureSampleLevel(history, linearSampler, uv, 0.0).rgb;
      confidence += textureSampleLevel(trusted, linearSampler, uv, 0.0).r;
    }
    var past = sum * 0.25;
    // History the fresh neighbourhood disowns (moving water) melts into the
    // smeared fresh view instead of dithering; history that agrees keeps its
    // sharpness.
    let stray = length(past - clamp(past, least, most));
    past = mix(past, smeared, smoothstep(0.0, 0.08, stray) * drowsy);
    past = mix(clamp(past, least, most), past, drowsy);
    trust *= confidence * 0.25;
    held = mix(smeared, past, trust * mix(1.0, 0.9, still));
  }
  let freshLight =
    mix(near.rgb, held, 0.55 * drowsy * trust + 0.5 * (1.0 - trust));
  let light = select(held, mix(freshLight, held, still), fresh);
  return
    Resolved(
      vec4f(light, near.a),
      vec4f(select(trust, 1.0, fresh), 0.0, 0.0, 1.0),
    );
}
`,m.f),w="r16float",y=e=>({view:e,loadOp:"clear",storeOp:"store"});e.s(["f",0,function(e,{unitMetres:a,skyMetres:u,consoleName:f,drowsiness:c}){let h,d,{settings:m,console:x}=(h=g({...v,drowsiness:c}),{settings:()=>h,console:{setDrowsy:(d=e=>t=>h=g({...h,[e]:t}))("drowsy"),setShare:d("share"),setDrowsiness:d("drowsiness"),setVignette:d("vignette"),setSlowdown:d("slowdown"),settings:()=>h}}),b=(0,t.f)(f,x),k=e.createShaderModule({code:(0,i.a)([p,o.f])}),T=e.createRenderPipeline({layout:"auto",vertex:{module:k,entryPoint:"coverVertex"},fragment:{module:k,entryPoint:"resolveMain",targets:[{format:s.s},{format:w}]}}),M=e.createSampler({magFilter:"linear",minFilter:"linear"}),F=e.createBuffer({size:176,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),S=null,P=0,j=null,A=0,R=[0,0],z=null,E=()=>{S?.dispose(),S=null,j=null,z=null};return{repeats:()=>(0,r.w)(m().slowdown),vignette:()=>null===S?0:m().vignette,lowPass:(t,r)=>{let{drowsy:o,share:i}=m();if(!o||null===r)return E(),null;(({width:t,height:r},o,i)=>{if(S?.width===t&&S.height===r&&S.share===o&&S.drawing===i)return;E();let n=o=>e.createTexture({size:[t,r],format:o,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),l=[n(s.s),n(s.s),n(w),n(w)],[a,u,f,c]=l.map(e=>e.createView());if(!a||!u||!f||!c)throw Error("The history has fewer frames than it was made with");return S={width:t,height:r,share:o,drawing:i,dispose:()=>{for(let e of l)e.destroy()},light:[a,u],trust:[f,c]}})(t,i,r),R=(0,l.D)(i,A),A+=1;let n=(0,l.z)(t,i),a=R;return{...n,share:i,drawing:r,shift:e=>(0,l.L)(e,a,t,n,i)}},resolve:(t,o,{viewProjection:s,eye:i},l)=>{if(null===S)throw Error("The resolve is asked for a frame it did not start");let{width:f,height:c,share:h,light:d,trust:v}=S,g=new Float32Array(44);g.set((0,n.T)(s),0),g.set(j??s,16),g.set([...i,a],32),g.set([f,c,h,m().drowsiness],36),g.set([...R,+(null!==j),u],40),e.queue.writeBuffer(F,0,g);let p=+(0===P),w=((t,r)=>{if(z?.lit===t&&z.of===r)return z.groups;let o=o=>e.createBindGroup({layout:T.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:F}},{binding:1,resource:t},{binding:2,resource:r.light[o]},{binding:3,resource:r.trust[o]},{binding:4,resource:M}]});return(z={lit:t,of:r,groups:[o(0),o(1)]}).groups})(o,S)[P];for(let e of(0,r.w)(m().slowdown)){let o=(0,r.x)(t,{colorAttachments:[y(d[p]),y(v[p])],...void 0===l?{}:{timestampWrites:l}},e,{width:f,height:c});o.setPipeline(T),o.setBindGroup(0,w),o.draw(3),o.end()}return j=Float32Array.from(s),P=p,d[p]},dispose:()=>{b.dispose(),E(),F.destroy()}}}],683042),e.s([],690356)},359236,e=>{"use strict";let t={2:[0,3,1,2],3:[0,5,7,1,6,8,2,3,4],4:[0,10,2,8,5,15,7,13,1,11,3,9,4,14,6,12]};e.s(["m",0,[2,3,4],"D",0,function(e,r){let o=t[e],s=o[r%o.length]??0;return[s%e,Math.floor(s/e)]},"z",0,({width:e,height:t},r)=>({width:Math.ceil(e/r),height:Math.ceil(t/r)}),"L",0,function(e,[t,r],o,s,i){let n=o.width/(i*s.width),l=o.height/(i*s.height),a=n-1-(2*t+1-i)/(i*s.width),u=1-l+(2*r+1-i)/(i*s.height),f=Float32Array.from(e);for(let t=0;t<4;t+=1){let r=4*t,o=e[r+3]??0;f[r]=n*(e[r]??0)+a*o,f[r+1]=l*(e[r+1]??0)+u*o}return f}])},157997,e=>{e.v(t=>Promise.all(["static/chunks/21mfrgthwjor2.js"].map(t=>e.l(t))).then(()=>t(874091)))},287016,e=>{e.v(t=>Promise.all(["static/chunks/0d_yyjej1bf43.js"].map(t=>e.l(t))).then(()=>t(530842)))},43553,363359,670224,847547,123481,e=>{"use strict";var t=e.i(10012);e.i(840284);var r=e.i(934363);e.i(883675);var o=e.i(522492),s=e.i(517564),i=e.i(537329);let n=[{wavelength:26e3,weight:1,skew:.31},{wavelength:6400,weight:.75,skew:-.47},{wavelength:1600,weight:.5,skew:.23},{wavelength:410,weight:.3,skew:-.38}],l=n.reduce((e,{weight:t})=>e+t,0),a=(e,r)=>0===e?1:(0,t.j)(Math.log2(4),Math.log2(64),Math.log2(r/e));function u(e){let t=0;for(let{wavelength:r,weight:o}of n)t+=o*(1-a(e,r));return t/l}function f(e,t,o,i,u){let f=0;for(let l=0;l<n.length;l++){let{wavelength:c,weight:h,skew:d}=n[l]??n[0],v=a(u,c);if(0===v)continue;let g=r.R/c;f+=h*v*(0,s.E)((0,s.w)(0x74726565^e,l),g*(t+d*o),g*(o+d*i),g*(i+d*t))}return f/l}let c=e=>e>0&&e<910;function h(e,r,{height:o,upright:s,sand:i}){let n=(0,t.j)(.743,.866,s)*(1-(0,t.j)(.15,.8,i));if(0===n)return 0;let l=850+60*Math.min(1,Math.max(-1,2*e)),a=1-(0,t.j)(l-400,l,o),u=.11+r;return(0,t.j)(-.12-u,-.12+u,e)*a*n}function d(e,t){let{p:r,height:o,finest:s=0}=t;return c(o)?h(f(e,r[0],r[1],r[2],s),u(s),t):0}let v=e=>.15+.85*(0,t.j)(250,520,e),g=e=>1-.55*(0,t.j)(500,910,e);function m({centre:e,positions:t},r,o){let s=(e[0]??0)+(t[3*r]??0),i=(e[1]??0)+(t[3*r+1]??0),n=(e[2]??0)+(t[3*r+2]??0),l=1/Math.hypot(s,i,n);o[0]=s*l,o[1]=i*l,o[2]=n*l}function p(e,t){for(let[r,s]of(0,o.C)(t).entries())e[t*t+r]=e[s]??0}let w=({key:e,grid:t})=>r.R*Math.PI/(2**e.level*(t-1));e.s(["i",0,850,"p",0,v,"l",0,d,"A",0,g,"F",0,function(e,t,r,o){let{grid:s,normals:i,heights:n}=t,l=s-1,a=w(t),d=u(a),v=new Float32Array(n.length),g=l%2==0?2:1,y=new Float32Array(s*s),x=[0,0,0];for(let r=0;r<s;r+=g)for(let o=0;o<s;o+=g){let i=r*s+o;m(t,i,x),y[i]=f(e,x[0]??0,x[1]??0,x[2]??0,a)}let b=(e,t)=>y[t*s+e]??0,k=(e,t)=>{let r=e%g,o=t%g;return 0===r&&0===o?b(e,t):0===o?(b(e-1,t)+b(e+1,t))/2:0===r?(b(e,t-1)+b(e,t+1))/2:(b(e-1,t-1)+b(e+1,t-1)+b(e-1,t+1)+b(e+1,t+1))/4};for(let e=0;e<s;e++)for(let l=0;l<s;l++){let a=e*s+l,u=n[a]??0;if(!c(u))continue;m(t,a,x);let[f=0,g=0,p=0]=x;if(o([f,g,p],u))continue;let w=(i[3*a]??0)*(x[0]??0)+(i[3*a+1]??0)*(x[1]??0)+(i[3*a+2]??0)*(x[2]??0);v[a]=h(k(l,e),d,{height:u,upright:w,sand:r[a]??0})}return p(v,s),v},"q",0,function(e,t){let{grid:r,heights:o}=t,s=w(t),n=new Float32Array(o.length),l=new Float32Array(o.length),a=[0,0,0];for(let u=0;u<r*r;u++){let r=o[u]??0;if(r<=0)continue;m(t,u,a);let[f,c]=(0,i.L)(e,[a[0]??0,a[1]??0,a[2]??0],r,s);n[u]=f,l[u]=c}return p(n,r),p(l,r),{sand:n,rocky:l}}],363359),e.i(812361);var y=e.i(393592),x=e.i(236241),b=e.i(274426);let k=e=>r.R*Math.PI/2/2**(18-e),T=e=>8*k(e),M=y.F.struct({u:y.F.uniform(0,1),v:y.F.uniform(0,1),chance:y.F.uniform(0,1)}),F=y.F.struct({kind:y.F.uniform(0,1),tall:y.F.uniform(0,1),girth:y.F.uniform(.8,1.25),leanEast:y.F.normal(),leanNorth:y.F.normal(),spin:y.F.uniform(0,2*Math.PI),tint:y.F.uniform(0,1),shade:y.F.uniform(0,1)}),S=y.F.struct({spot:y.F.over(y.F.key({slot:y.F.int}),M),shape:y.F.over(y.F.key({slot:y.F.int}),F)});function P({face:e,level:t,x:r,y:o},s,i,n,l){let a=2**t;return(0,b.m)(e,2*(r+(s%i+n)/i)/a-1,2*(o+(Math.floor(s/i)+l)/i)/a-1)}let j={broadleaf:[9,19],conifer:[11,26],bush:[.7,2.3],tuft:[.45,.95],log:[1.5,6]};function A(e){let t=.9>Math.abs(e[2])?[0,0,1]:[1,0,0],r=(0,x.S)((0,x.z)(t,e));return[r,(0,x.z)(e,r)]}function R(e,t,o){let[s,i]=A(e),n=3/r.R,l=r=>(o((0,x.S)([e[0]+r[0]*n,e[1]+r[1]*n,e[2]+r[2]*n]))-t)/3;return[l(s),l(i)]}let z=(e,t,r)=>1/Math.hypot(1,...R(e,t,r));function E({p:e,height:t},r,o,s=1){let{tall:i,girth:n,leanEast:l,leanNorth:a,spin:u,tint:f,shade:c}=o,[h,d]=j[r];return{p:e,height:t,kind:r,tall:(h+(d-h)*i)*s,girth:n,lean:[.035*l,.035*a],spin:u,tint:f,shade:c}}let L=({face:e,level:t,x:r,y:o})=>((32*b.G.indexOf(e)+t)*1048576+r)*1048576+o,U=(e,t)=>Math.min(t-1,Math.max(0,Math.floor((e+1)/2*t)));e.s(["I",0,S,"h",0,18,"C",0,["broadleaf","conifer","bush","tuft","log","shade"],"q",0,5,"g",0,L,"D",0,function(e,t){let o=18-t,s=2**o,i=k(t),n=T(t)+i,[l,a]=A(e),u=Math.ceil(2*n/i),f=new Map;for(let t=-u;t<=u;t++)for(let c=-u;c<=u;c++){let u=c*i/2,h=t*i/2;if(Math.hypot(u,h)>n+i)continue;let{face:d,u:v,v:g}=(0,b.U)([e[0]+(l[0]*u+a[0]*h)/r.R,e[1]+(l[1]*u+a[1]*h)/r.R,e[2]+(l[2]*u+a[2]*h)/r.R]),m={face:d,level:o,x:U(v,s),y:U(g,s)};f.set(L(m),m)}return[...f.values()]},"z",0,E,"y",0,R,"Q",0,P,"T",0,A,"o",0,k,"i",0,T,"M",0,function(e,t){let{face:r,level:o,x:s,y:i}=e,n=`trees/${r}/${String(o)}/${String(s)}/${String(i)}`,l=(0,y.P)(S,e=>t.wordAt(`${n}/${e}`)),a=[];for(let r=0;r<16;r++){let{u:o,v:s,chance:i}=l.spot.at({slot:r}),n=P(e,r,4,o,s),u=t.groundAt(n),f={p:n,height:u,upright:1,sand:0};if(d(t.seed,f)<=i||t.wetAt(n,u))continue;let c=t.sandAt(n,u);if(d(t.seed,{...f,sand:c})<=i)continue;let h=z(n,u,t.groundAt);if(d(t.seed,{...f,sand:c,upright:h})<=i)continue;let m=l.shape.at({slot:r}),p=m.kind<v(u)?"conifer":"broadleaf";a.push(E({p:n,height:u},p,m,g(u)))}return a},"m",0,z],670224);let $={broadleaf:.42,conifer:.27},_=[.36,.64];e.s(["X",0,_,"B",0,function(e,r,o){let{face:s,level:i,x:n,y:l}=e,a=({p:e,height:t})=>{let[o,s]=R(e,t,r.groundAt),i=1/Math.hypot(1,o,s),n=r.sandAt(e,t);return{lean:[-o,-s],cover:d(r.seed,{p:e,height:t,sand:n,upright:i})}},u=[];for(let e of o){let r=$[e.kind];if(void 0===r)continue;let{lean:o,cover:s}=a(e),i=(0,t.j)(..._,s);u.push({...e,kind:"shade",tall:1.6*r*e.tall*e.girth*(1+-.5*i),girth:1,lean:o,shade:.55+(.4-.55)*i})}if(18!==i)return u;let f=`floor/${s}/${String(n)}/${String(l)}`,c=(0,y.P)(S,e=>r.wordAt(`${f}/${e}`));for(let o=0;o<25;o++){let{u:s,v:i,chance:n}=c.spot.at({slot:o});if(n>=.12)continue;let l=P(e,o,5,s,i),f=r.groundAt(l);if(f<=0||r.wetAt(l,f))continue;let h=E({p:l,height:f},"log",c.shape.at({slot:o})),{lean:d,cover:v}=a(h);n>=.12*(0,t.j)(..._,v)||u.push({...h,lean:d})}return u}],847547);let D=(e,t,r)=>Math.min(1,Math.max(0,(r-e)/(t-e)));e.s(["f",0,function(e,t){let{face:r,level:o,x:s,y:i}=e;if(18!==o)return[];let n=`undergrowth/${r}/${String(s)}/${String(i)}`,l=(0,y.P)(S,e=>t.wordAt(`${n}/${e}`)),a=[];for(let r=0;r<36;r++){let{u:o,v:s,chance:i}=l.spot.at({slot:r});if(i>=.5)continue;let n=P(e,r,6,o,s),u=t.groundAt(n);if(u<=0||u>850||t.wetAt(n,u))continue;let f=t.sandAt(n,u),c=i<(u<3?0:.5*D(.2,.7,f))?"tuft":"bush";if("bush"===c){let e={p:n,height:u,sand:f,upright:1},r=.07*(1-D(.15,.6,f));if(i>=r+(.3-r)*d(t.seed,e))continue;let o=z(n,u,t.groundAt),s=d(t.seed,{...e,upright:o});if(i>=r*D(.74,.87,o)+(.3-r)*s)continue}let h=l.shape.at({slot:r}),v=h.girth*("bush"===c?1.25:1);a.push(E({p:n,height:u},c,{...h,girth:v}))}return a}],123481),e.s([],43553)},549178,97780,961540,533657,970042,e=>{"use strict";e.i(840284);var t=e.i(926677);e.i(883675);var r=e.i(299461),o=e.i(245424);let s=e=>[(e>>16&255)/255,(e>>8&255)/255,(255&e)/255],i=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,n=([e,t,r])=>[i(e),i(t),i(r)],l=e=>n(s(e)),a={meadow:n([.3,.5,.2]),hay:n([.56,.57,.3]),rush:n([.22,.4,.17]),broadleaf:[.058,.14,.024],conifer:[.028,.082,.036],sandDry:n([.9,.85,.68]),wrack:n([.22,.18,.12]),marram:n([.6,.63,.38]),litter:n([.36,.3,.19]),moss:n([.27,.36,.16]),earth:n([.47,.37,.25]),tussock:n([.55,.46,.31]),heath:n([.33,.28,.18]),stony:n([.45,.41,.35]),turf:n([.4,.44,.24]),rockDark:n([.33,.31,.3]),rockLight:n([.56,.53,.5]),scree:n([.55,.53,.5]),snow:n([.86,.88,.92])},u=[[-1500,s(734306)],[-250,s(1333894)],[-40,s(2328224)],[-6,s(6076596)],[-1.2,s(8703167)],[-.3,s(0xb4d2b8)],[0,[.86,.8,.6]],[20,[.84,.78,.57]],[60,[.38,.57,.27]],[450,[.27,.45,.2]],[800,[.5,.4,.27]],[1150,[.44,.35,.26]],[1400,[.72,.7,.67]],[1650,[.94,.94,.95]]].map(([e,t])=>[e,n(t)]);e.s(["s",0,{upland:[260,400],mountain:[950,1200],snowLine:2200},"C",0,u,"I",0,a,"f",0,734306,"o",0,20,"e",0,l],97780);let{broadleaf:f,conifer:c,snow:h}=a,d={ice:{ground:h,canopy:c,keeps:0,closes:0,dry:0},tundra:{ground:l(7892557),canopy:c,keeps:0,closes:0,dry:0},taiga:{ground:l(4019243),canopy:c,keeps:1,closes:.3,dry:0},steppe:{ground:l(9207888),canopy:f,keeps:.3,closes:0,dry:.5},desert:{ground:l(0xc89a48),canopy:f,keeps:0,closes:0,dry:1},savanna:{ground:l(8162360),canopy:[.07,.12,.03],keeps:.8,closes:0,dry:.15},rainforest:{ground:l(4160034),canopy:[.04,.19,.03],keeps:1,closes:.8,dry:0}},v={rows:1,columns:1,texels:new Float32Array([0,0,0,1,0,0,0,1,1,1,0,0])};e.s(["Y",0,3,"a",0,v,"S",0,function(e){let{rows:s,columns:i}=e,n=s*i,l=new Float32Array(4*n*3);for(let a=0;a<s;a+=1){let u=(90-(a+.5)*180/s)*Math.PI/180;for(let s=0;s<i;s+=1){let f=(s+.5)*360/i*Math.PI/180,{biomes:c,treeLine:h,snowLine:v}=(0,o.f)(e,(0,t.f)({lat:u,lon:f}),0),g=[0,0,0],m=[0,0,0],p=c.temperate,w=0,y=0;for(let e of r.c){if("temperate"===e)continue;let t=c[e],r=d[e];for(let e of[0,1,2])g[e]=(g[e]??0)+t*r.ground[e],m[e]=(m[e]??0)+t*r.canopy[e];p+=t*r.keeps,w+=t*r.closes,y+=t*r.dry}let x=4*(a*i+s);l.set([...g,c.temperate],x),l.set([...m,p],4*n+x),l.set([h/2400,v/3800,w,y],8*n+x)}}return{rows:s,columns:i,texels:l}}],961540);var g=e.i(236241);let m=[174800,35834,7646,1475,291,64.7,13.4,2.796,.54,.111].map((e,t)=>{let r=[Math.sin(2.4*t+.5),Math.cos(1.7*t),Math.sin(.9*t+1)];return{cell:e,rows:(0,g.I)(r,.7+1.1*t)}}),p={wind:[.6,.1,.793725],length:.11};e.s(["C",0,m,"I",0,4096,"g",0,4,"R",0,p,"x",0,function(e,{cell:t,rows:r}){let o=r=>((r[0]*e[0]+r[1]*e[1]+r[2]*e[2])/t%4096+4096)%4096;return[o(r[0]),o(r[1]),o(r[2])]},"u",0,function(e){let{wind:t,length:r}=p,o=(t[0]*e[0]+t[1]*e[1]+t[2]*e[2])/r;return o-Math.floor(o)}],533657),e.i(812361);var w=e.i(789137),y=e.i(393592);let x=y.F.struct({x:y.F.pick(97),y:y.F.pick(97),z:y.F.pick(97)});e.s(["f",0,function(e){let t=(0,w.D)(e),{x:r,y:o,z:s}=(0,y.P)(x,e=>t(`lattice/${e}`));return[r,o,s]}],970042),e.s([],549178)},649554,e=>{e.q("/_next/static/media/climate-worker.1qj1djzkoj1az.ts")},356552,e=>{"use strict";e.i(883675);var t=e.i(774826),r=e.i(522492);e.s(["p",0,({land:e,sea:t,cover:o,sand:s,rocky:i,floor:n})=>[...null===e?[]:(0,r.p)(e),...null===o?[]:[o.buffer],...null===s?[]:[s.buffer],...null===i?[]:[i.buffer],...null===t?[]:(0,r.p)(t),...null===n?[]:[n.buffer]],"u",0,({key:e,levels:{edges:r,corners:o}})=>[(0,t.L)(e),r.right,r.left,r.up,r.down,o.sw,o.se,o.nw,o.ne].join("|")])},556253,e=>{e.q("/_next/static/media/tile-worker.2z3kxj-v76nww.ts")},632161,763051,e=>{"use strict";let t=(e,t)=>void 0!==e&&e.value===t.value&&e.get===t.get&&e.set===t.set;e.s(["f",0,function(e,r){let o=Reflect.get(globalThis,e),s="object"==typeof o&&null!==o?o:{};Reflect.set(globalThis,e,s);let i=Object.entries(Object.getOwnPropertyDescriptors(r));for(let[e,t]of i)Reflect.defineProperty(s,e,{...t,configurable:!0});return{dispose:()=>{for(let[e,r]of i)t(Reflect.getOwnPropertyDescriptor(s,e),r)&&Reflect.deleteProperty(s,e);Reflect.get(globalThis,e)===s&&0===Reflect.ownKeys(s).length&&Reflect.deleteProperty(globalThis,e)}}}],632161);let r="depth32float";e.s(["V",0,r,"s",0,"rgba16float","q",0,function(e){let t=null;return{of:({width:o,height:s})=>{if(t?.width===o&&t.height===s)return t.view;t?.texture.destroy();let i=e.createTexture({size:[o,s],format:r,usage:GPUTextureUsage.RENDER_ATTACHMENT});return(t={width:o,height:s,texture:i,view:i.createView()}).view},dispose:()=>{t?.texture.destroy()}}}],763051)},987719,e=>{"use strict";function t({re:e,im:r},o){let s=e.length;for(let t=1,o=0;t<s;t+=1){let i=s>>1;for(;o&i;i>>=1)o^=i;if(t<(o^=i)){let s=e[t]??0,i=r[t]??0;e[t]=e[o]??0,r[t]=r[o]??0,e[o]=s,r[o]=i}}let i=o?1:-1;for(let t=2;t<=s;t<<=1){let o=t>>1,n=2*i*Math.PI/t;for(let i=0;i<o;i+=1){let l=Math.cos(n*i),a=Math.sin(n*i);for(let n=0;n<s;n+=t){let t=n+i,s=t+o,u=e[s]??0,f=r[s]??0,c=u*l-f*a,h=u*a+f*l,d=e[t]??0,v=r[t]??0;e[t]=d+c,r[t]=v+h,e[s]=d-c,r[s]=v-h}}}}function r({re:e,im:t},o){let s;if(!((s=e.length)>0&&(s&s-1)==0)||t.length!==e.length)throw Error(`${o}: ${e.length}/${t.length} values, need a power of two`)}e.s(["f",0,function(e){r(e,"fft"),t(e,!1)},"e",0,function(e){r(e,"ifft"),t(e,!0),function({re:e,im:t},r){for(let o=0;o<e.length;o+=1)e[o]=(e[o]??0)*r,t[o]=(t[o]??0)*r}(e,1/e.re.length)}])},510914,e=>{"use strict";e.s(["f",0,function(t,r){return(o,s)=>(function(t,r,o,s){let i="SharedWorker"===t.name,n=e.b,l=[o.map(t=>e.h("string"==typeof t?t:t.path,n)).reverse(),e.X,n],a=["NEXT_DEPLOYMENT_ID","NEXT_CLIENT_ASSET_SUFFIX"];for(let e=0;e<a.length;e++)l.push(globalThis[a[e]]);let u=new URL(e.h(r,n),location.origin),f=JSON.stringify(l);return i?u.searchParams.set("params",f):u.hash="#params="+encodeURIComponent(f),new t(u,s?{...s,type:void 0}:void 0)})(o,t,r,s)}])}]);