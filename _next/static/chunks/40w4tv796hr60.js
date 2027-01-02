(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,897960,916649,440412,e=>{"use strict";let t,a,r,s;var l,o=e.i(68276),i=e.i(219323),n=e.i(907682),f=e.i(762131),u=e.i(855267),c=e.i(190147),h=e.i(80252),d=e.i(521379),m=e.i(76082),p=e.i(905131),v=e.i(828452);e.i(444151);var g=e.i(471651),b=e.i(606631);e.i(530434);var w=e.i(942815),x=e.i(88671),y=e.i(555249);e.i(812361);var k=e.i(789137),M=e.i(393592);e.i(99354);var O=e.i(672524),R=e.i(303018),S=e.i(795475),L=e.i(839100),A=e.i(521714),z=e.i(990606),E=e.i(872093),T=e.i(829809),N=e.i(927159);let I=(0,M.P)(M.F.struct({outline:M.F.uniform(0,0x80000000),gaps:M.F.uniform(0,0x80000000)}),e=>(0,k.D)("0")(`cube/doorway-sun/${e}`)),F=e=>`${String(Math.floor(e))}u`,W=`
/// A potted plant's radius \`y\` metres up it, \`tall\` its own draw of
/// height: the pot, the stem, then the foliage's turns. 0 past either end.
fn shrubRadius(y: f32, tall: f32) -> f32 {
  if (y < 0.0) {
    return 0.0;
  }
  if (y < ${E.Q.pot.height.toFixed(4)}) {
    return mix(${E.Q.pot.foot.toFixed(4)}, ${E.Q.pot.rim.toFixed(4)}, y / ${E.Q.pot.height.toFixed(4)});
  }
${E.Q.foliage.map(({at:[e,t],radius:a},r)=>{let s=`${e.toFixed(4)} + ${t.toFixed(4)} * tall`,l=E.Q.foliage[r-1];if(void 0===l)return`  if (y < ${s}) {
    return ${(E.Q.stem/2).toFixed(4)};
  }`;let o=`${l.at[0].toFixed(4)} + ${l.at[1].toFixed(4)} * tall`;return`  if (y < ${s}) {
    return mix(${l.radius.toFixed(4)}, ${a.toFixed(4)}, (y - (${o})) / (${s} - (${o})));
  }`}).join("\n")}
  return 0.0;
}`,q=(0,y.K)("doorway-sun",`
/// The doorway in the shell's east face: its north and south jambs, metres
/// south of the face's north end, and its head over the floor; then the
/// wall's inner and outer faces, metres east.
const DOOR = vec3f(${R.w.from.toFixed(4)}, ${R.w.to.toFixed(4)}, ${R.w.height.toFixed(4)});
const DOOR_FACES = vec2f(${O.B.toFixed(4)}, ${z.G.toFixed(4)});

/// What the doorway shows of the evening outside, as light: sky by the sun,
/// sea and sand.
const SKY_IN = vec3f(3.4, 2.5, 1.8);

/// The most of a mirror the floor is let become, seen along itself.
const SILL_MIRROR = 0.12;

/// How much of the light on a leaf's back comes through it, and its colour.
const LEAF_THROUGH = vec3f(0.16, 0.3, 0.05);

/// How much light a metre of the room's air scatters, and how far forward.
const DUST = 0.007;
const DUST_FORWARD = 0.6;
const SHAFT_STEPS = 12;

/// How far inside the doorway a ray from \`p\` along \`dir\` crosses the plane
/// \`x\` metres east, negative outside it, and how far along the ray that is.
fn doorMargin(p: vec3f, dir: vec3f, x: f32) -> vec2f {
  let far = (x - p.x) / dir.x;
  let hit = p + dir * far;
  return vec2f(min(min(hit.z - DOOR.x, DOOR.y - hit.z), DOOR.z - hit.y), far);
}

/// The share of a beam from \`p\` along \`dir\` that leaves by the doorway,
/// \`spread\` the tangent of half its width: both faces of the wall bound it.
fn throughDoor(p: vec3f, dir: vec3f, spread: f32) -> f32 {
  if (dir.x < 1e-4) {
    return 0.0;
  }
  let outer = doorMargin(p, dir, DOOR_FACES.y);
  // A point in the wall's thickness has only the outer face ahead of it.
  let inner = select(doorMargin(p, dir, DOOR_FACES.x).x, outer.x, p.x > DOOR_FACES.x);
  let soft = max(spread * outer.y, 0.003);
  return smoothstep(-soft, soft, min(inner, outer.x));
}
${W}

/// How much of a ray from \`p\` along \`dir\` a potted plant lets by, 1 for
/// all of it: \`shrub\` is its axis, metres east and south, and its draw of
/// height. The ray is taken where it passes the axis, so the shadow is the
/// plant's outline from the sun's side, ragged and holed where it is leaves.
fn shrubShade(p: vec3f, dir: vec3f, shrub: vec3f) -> f32 {
  let run = length(dir.xz);
  let flat = dir.xz / run;
  let to = shrub.xy - p.xz;
  let ahead = dot(to, flat);
  let aside = to.x * flat.y - to.y * flat.x;
  let y = p.y + ahead * dir.y / run;
  let radius = shrubRadius(y, shrub.z);
  if (radius <= 0.0 || ahead < -radius) {
    return 1.0;
  }
  let soft = max(SUN_SPREAD * ahead / run, 0.004);
  let leafy = step(${E.Q.foliage[0].at[0].toFixed(4)} + ${E.Q.foliage[0].at[1].toFixed(4)} * shrub.z, y);
  let at = vec2f(aside, y);
  // Six flat sides come a little inside the radius their corners stand on.
  let edge = radius * 0.93 * (1.0 - 0.32 * leafy * valueNoise(at * 15.0, ${F(I.outline)}));
  let cover = smoothstep(-soft, soft, edge - abs(aside))
    * smoothstep(-radius, radius, ahead);
  // Gaps between leaves, wider toward the outline, which a sun with width
  // blurs into an even thinning the farther the shadow falls.
  let thin = smoothstep(0.1, 0.95, abs(aside) / edge);
  let gaps = smoothstep(0.52, 0.74, valueNoise(at * 11.0, ${F(I.gaps)}));
  let sharp = 1.0 / (1.0 + soft * soft * 900.0);
  let open = leafy * thin * 0.9 * mix(0.3, gaps, sharp);
  return 1.0 - cover * (1.0 - open);
}

/// How much of the sun reaches \`p\`: through the doorway, past what stands
/// in the beam.
fn sunAt(p: vec3f) -> f32 {
  return throughDoor(p, SUN_DIR, SUN_SPREAD) * sunShade(p, SUN_DIR);
}

/// How much of a small patch's light reaches \`p\`, per square metre of the
/// patch: the patch at \`at\` facing \`facing\`, the point facing \`normal\`,
/// a little of it reaching round to faces turned just away.
fn patchLight(p: vec3f, normal: vec3f, at: vec3f, facing: vec3f) -> f32 {
  let to = at - p;
  let d2 = dot(to, to);
  let l = to * inverseSqrt(max(d2, 1e-6));
  let lands = max((dot(normal, l) + 0.25) / 1.25, 0.0);
  let leaves = max(-dot(facing, l), 0.0);
  return lands * leaves / (3.14159 * d2 + 0.6);
}

/// The doorway as a light: how much of what it shows falls on \`p\`.
fn doorLight(p: vec3f, normal: vec3f) -> f32 {
  let area = (DOOR.y - DOOR.x) * DOOR.z / 6.0;
  var sum = 0.0;
  for (var i = 0; i < 2; i++) {
    for (var j = 0; j < 3; j++) {
      let at = vec3f(
        DOOR_FACES.x,
        DOOR.z * (f32(j) + 0.5) / 3.0,
        mix(DOOR.x, DOOR.y, (f32(i) + 0.5) / 2.0),
      );
      sum += area * patchLight(p, normal, at, vec3f(-1.0, 0.0, 0.0));
    }
  }
  return sum;
}

/// The sun's light the dust between the eye and the point throws at the
/// eye: the beam as a shaft in the air, strongest looked into. It is added
/// to the point's light, so nothing is blended over anything.
fn sunShaft(s: Surf) -> vec3f {
  let view = turnedToShell(s.view);
  let eye = toShell(s.p) - view * s.far;
  var first = 0.0;
  if (eye.x > DOOR_FACES.x) {
    // An eye outside looks in through the doorway: the air begins at it.
    if (view.x >= 0.0) {
      return vec3f(0.0);
    }
    first = (DOOR_FACES.x - eye.x) / view.x;
  }
  let span = s.far - first;
  if (span <= 0.0) {
    return vec3f(0.0);
  }
  // Each pixel's steps start a different share of a step in, the same every
  // frame, so the shaft's banding becomes a still grain.
  let start = fract(52.9829189 * fract(dot(s.pixel, vec2f(0.06711056, 0.00583715))));
  var lit = 0.0;
  for (var i = 0; i < SHAFT_STEPS; i++) {
    lit += sunAt(eye + view * (first + span * (f32(i) + start) / f32(SHAFT_STEPS)));
  }
  let g = DUST_FORWARD;
  let forward = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * dot(view, SUN_DIR), 1.5);
  return SUN_LIGHT * (DUST * 0.25 * forward * lit * span / f32(SHAFT_STEPS));
}

/// The point lit by the sun through the doorway and by nothing else that
/// shines: the beam where it falls, the doorway's sky and the beam's landing
/// places on the rest, \`ambient\` under it all, and the sun's highlight on
/// anything polished. A polished floor is left a mirror showing the doorway.
fn sunlitRoom(s: Surf, m: Material, ambient: vec3f) -> vec3f {
  let at = toShell(s.p);
  let view = turnedToShell(s.view);
  let normal = turnedToShell(normalize(s.normal + m.relief));
  let door = throughDoor(at, SUN_DIR, SUN_SPREAD);
  let sun = door * sunShade(at, SUN_DIR);
  let facing = max(dot(normal, SUN_DIR), 0.0);
  var direct = SUN_LIGHT * (facing * sun);
  if (s.kind == FOLIAGE) {
    direct += SUN_LIGHT * LEAF_THROUGH * (mix(sun, door, 0.5) * (1.0 - facing));
  }
  let fill = ambient + SKY_IN * doorLight(at, normal) + sunBounce(at, normal);
  let shade = cornerShade(s);
  // A polished thing mirrors more the more it is looked along.
  let along = pow(1.0 - max(dot(normal, -view), 0.0), 5.0);
  let floored = m.gloss > 0.0 && s.normal.y > 0.9 && s.kind != PLASTIC;
  // The doorway and the sun in it are so much brighter than the room that a
  // floor let go all the way to a mirror would show nothing of itself.
  let mirror = min(m.gloss * (0.04 + 0.96 * along), select(1.0, SILL_MIRROR, floored));
  let power = mix(6.0, 600.0, m.gloss * m.gloss);
  let half = normalize(SUN_DIR - view);
  let glint = pow(max(dot(normal, half), 0.0), power) * (power + 8.0) / 25.0;
  var colour = m.albedo * (fill * shade + direct) + m.emission
    + SUN_LIGHT * (facing * sun * glint * mirror);
  if (s.kind == PLASTIC) {
    // Plastic's highlight here is the doorway's sky, mirrored blurred, and
    // held under a mirror's: the sky is bright enough to paint a face white.
    colour += SKY_IN * throughDoor(at, reflect(view, normal), SKIN_BLUR)
      * (min(0.04 + 0.96 * along, 0.2) * shade);
  }
  if (floored) {
    let plane = normalize(s.normal + RIPPLE * m.relief);
    let blur = BLUR * (1.0 - m.gloss);
    // Where the frame cannot follow the reflection out of the doorway, the
    // floor shows the sky it opens on.
    let fallback = SKY_IN * throughDoor(at, turnedToShell(reflect(s.view, plane)), blur);
    mirroring = Mirror(mirror, plane, blur, fallback);
  }
  return colour;
}
`,i.f,w.f,h.f,L.c,T.f,S.f);var C=e.i(447916);e.i(527010),e.s(["f",0,({shader:e,air:t},...a)=>`diagnostic(off, derivative_uniformity);

${(0,y.a)([(0,y.K)("air",`const AIR = ${(0,x.f)(t)};`),e,b.f,i.f,...a])}`],916649);let D=(0,y.K)("cube/entities/theme/dwelling/household/lib/household",`
/// The word of the room's wall \`side\`, a number by wallOf.
fn sideWord(s: Surf, side: u32) -> u32 {
  return hashOf(s.seed, side + 0x5du);
}

/// The word of the wall an upright point is on.
fn wallWord(s: Surf) -> u32 {
  return sideWord(s, wallOf(s));
}

/// How far \`p\` is outside a box \`half\` each way from the origin; negative inside.
fn boxAway(p: vec2f, half: vec2f) -> f32 {
  let d = abs(p) - half;
  return max(d.x, d.y);
}

/// 1 where \`away\` is negative, 0 past \`soft\`.
fn within(away: f32, soft: f32) -> f32 {
  return 1.0 - smoothstep(0.0, soft, away);
}

/// \`a\` modulo \`n\`, never negative.
fn wrapped(a: i32, n: i32) -> i32 {
  return ((a % n) + n) % n;
}

/// From the nearest lamp of a \`grid\`-a-side ceiling to a floor or ceiling
/// point, in metres east and south: a room's length where a slanted wall
/// leaves no place for that lamp.
fn fromLamp(s: Surf, grid: i32) -> vec2f {
  if (!hangs(s, s.square, s.p.xz, grid, vec2f(0.2))) {
    return ROOM.xz;
  }
  let pitch = ROOM.xz / f32(grid);
  return (fract(s.p.xz / pitch) - 0.5) * pitch;
}

/// How brightly the room's own lamps burn right now, 0 to 1.
fn burning(s: Surf, lamps: Lamps) -> f32 {
  return lampLevel(s, vec2i(0), lamps.stutter);
}

/// A point of a half-drop repeat \`size\` across: xy from its cell's middle,
/// z the cell's own number.
fn halfDrop(uv: vec2f, size: vec2f, salt: u32) -> vec3f {
  let column = floor(uv.x / size.x);
  let v = uv.y / size.y + 0.5 * (column - 2.0 * floor(column * 0.5));
  let q = vec2f(fract(uv.x / size.x) - 0.5, fract(v) - 0.5) * size;
  return vec3f(q, unitOf(cellHash(vec2i(i32(column), i32(floor(v))), salt)));
}

/// A point on one board of a boarded face.
struct Board {
  /// Metres to the board's nearest edge.
  edge: f32,
  /// The board's own number in [0, 1).
  word: f32,
  /// Metres along and across the board, from a start of its own.
  at: vec2f,
}

/// Boards \`width\` across and \`length\` long, laid along x, each row's joints
/// where its own roll puts them.
fn boards(uv: vec2f, width: f32, length: f32, salt: u32) -> Board {
  let row = i32(floor(uv.y / width));
  let along = uv.x / length + unitOf(cellHash(vec2i(row, 0), salt));
  let local = vec2f(fract(along) * length, fract(uv.y / width) * width);
  let word = unitOf(cellHash(vec2i(i32(floor(along)), row), salt + 1u));
  let edge = min(min(local.x, length - local.x), min(local.y, width - local.y));
  return Board(edge, word, local + word * 37.0);
}

/// Blocks \`width\` across and \`ratio\` times as long, laid herringbone.
fn herringbone(uv: vec2f, width: f32, ratio: i32, salt: u32) -> Board {
  let p = uv / width;
  let i = i32(floor(p.x));
  let j = i32(floor(p.y));
  let turn = wrapped(i - j, 2 * ratio);
  var local = vec2f(f32(turn) + fract(p.x), fract(p.y));
  var id = vec2i(i - turn, j);
  if (turn >= ratio) {
    let up = 2 * ratio - 1 - turn;
    local = vec2f(f32(up) + fract(p.y), fract(p.x));
    id = vec2i(i, j - up);
  }
  let word = unitOf(cellHash(id, salt + select(0u, 1u, turn >= ratio)));
  let edge =
    min(min(local.x, f32(ratio) - local.x), min(local.y, 1.0 - local.y));
  return Board(edge * width, word, local * width + word * 37.0);
}

/// Wood's figure at a board point, 0 (the dark of a ring) to 1.
fn figure(at: vec2f, salt: u32) -> f32 {
  let wave = fbm(vec2f(at.x * 1.2, at.y * 9.0), salt, 3);
  let rings = 0.5 + 0.5 * sin(at.y * 70.0 + wave * 16.0);
  let pores = valueNoise(vec2f(at.x * 14.0, at.y * 420.0), salt + 7u);
  return 0.5 * rings + 0.3 * wave + 0.2 * pores;
}
`,i.f,w.f,h.f),_=(0,y.K)("cube/entities/theme/dwelling/attic/config/attic",`
fn brickwork(s: Surf) -> Material {
  let y = s.p.y;
  let course = floor(y / 0.075);
  let at = vec2f(s.uv.x / 0.225 + 0.5 * fract(course * 0.5) * 2.0, y / 0.075);
  let f = fract(at);
  let edge = min(min(f.x, 1.0 - f.x) * 0.225, min(f.y, 1.0 - f.y) * 0.075);
  let face = smoothstep(0.004, 0.011, edge);
  let roll = cellHash(vec2i(floor(at)), 0x130u);
  let fired = unitOf(roll);
  let rough = fbm(s.uv * 45.0, 0x131u, 3);
  var brick =
    mix(
      vec3f(0.25, 0.07, 0.04),
      vec3f(0.12, 0.045, 0.035),
      fired * fired,
    ) * (0.7 + 0.5 * rough);
  brick = mix(brick, vec3f(0.3, 0.2, 0.1), step(0.9, unitOf(mix32(roll))));
  let lime =
    smoothstep(
      0.42,
      0.62,
      fbm(s.uv * vec2f(1.6, 2.4), s.seed ^ 0x132u, 4)
        + 0.25 * rough
        - 0.3 * smoothstep(0.3, 2.0, y),
    );
  brick =
    mix(brick, vec3f(0.44, 0.42, 0.36) * (0.8 + 0.25 * rough), 0.85 * lime);
  let soot =
    smoothstep(
      0.6,
      0.8,
      fbm(vec2f(s.uv.x * 0.9, y * 0.35), s.seed ^ 0x133u, 3),
    ) * smoothstep(0.6, ROOM.y, y);
  let mortar = vec3f(0.3, 0.27, 0.21) * (0.7 + 0.4 * rough);
  let albedo = mix(mortar, brick, face) * (1.0 - 0.75 * soot);
  return
    embossed(
      s,
      matte(albedo),
      face * (1.0 + 0.25 * rough + 0.3 * fired) + 0.2 * lime,
      0.006,
    );
}

fn dusty(s: Surf) -> Material {
  let plank = boards(s.uv, 0.19, 3.4, 0x134u);
  let grain = figure(plank.at, 0x135u);
  let gap = smoothstep(0.0, 0.006, plank.edge);
  let pine =
    mix(
      vec3f(0.14, 0.085, 0.04),
      vec3f(0.22, 0.14, 0.065),
      plank.word,
    ) * (0.55 + 0.7 * grain);
  let nail =
    within(
      length(repeated(s.uv, vec2f(0.4, 0.19)) - vec2f(0.0, 0.05)) - 0.005,
      0.003,
    );
  let walked = smoothstep(0.42, 0.6, fbm(s.uv * 0.5, 0x136u, 4));
  let fur = (1.0 - 0.85 * walked) * (0.7 + 0.3 * fbm(s.uv * 7.0, 0x137u, 3));
  var albedo = pine * mix(0.25, 1.0, gap);
  albedo = mix(albedo, vec3f(0.03, 0.025, 0.02), nail);
  albedo = mix(albedo, vec3f(0.2, 0.19, 0.17), 0.75 * fur * gap);
  let floor = polished(albedo, 0.18 * walked * gap);
  return
    embossed(
      s,
      floor,
      gap * (1.0 + 0.2 * grain) + 0.3 * fur + 0.4 * plank.word,
      0.004,
    );
}

fn raftered(s: Surf) -> Material {
  let pitch = 0.6;
  let across = spaced(s.uv.x, pitch);
  let rafter = within(abs(across) - 0.035, 0.004);
  let lath = boards(s.uv.yx, 0.12, 2.2, 0x138u);
  let felt =
    vec3f(0.035, 0.03, 0.028) * (0.6 + 0.8 * fbm(s.uv * 12.0, 0x139u, 3));
  let slat =
    mix(
      felt,
      vec3f(0.1, 0.065, 0.035) * (0.5 + 0.8 * figure(lath.at, 0x13au)),
      smoothstep(0.012, 0.02, lath.edge),
    );
  let oak =
    vec3f(0.16, 0.1, 0.05) * (0.45 + 0.8 * figure(
      vec2f(s.uv.y, across * 2.5),
      0x13bu,
    ));

  let off = fromLamp(s, 1);
  let r = length(off);
  let bulb = within(r - 0.034, 0.004);
  let holder = band(r, 0.05, 0.018);
  let on = burning(s, lamps());
  let glow = lamps().colour * (14.0 * bulb * on);
  var albedo = mix(slat, oak, rafter);
  albedo = mix(albedo, vec3f(0.03), holder);
  albedo = mix(albedo, vec3f(0.5, 0.45, 0.35), bulb);
  return
    embossed(
      s,
      glowing(albedo, glow),
      3.0 * rafter + 0.5 * smoothstep(0.0, 0.02, lath.edge) + 2.0 * holder,
      0.03,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return brickwork(s);
    }
    case FLOOR, OWNED: {
      return dusty(s);
    }
    case CEILING: {
      return raftered(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.16, 0.1, 0.05) * (0.45 + 0.8 * figure(
            s.uv.yx * vec2f(1.0, 2.0),
            0x13bu,
          )),
          0.1,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,D),G={name:"Attic",air:(0,o.s)((0,o.L)(2760210)),pillar:.018,dark:.38,sound:{footing:"hollow",hum:0,air:.3,echo:.5},decor:[{thing:"cardboard-box",perRoom:1.6},{thing:"crate",perRoom:.5},{thing:"mattress",perRoom:.3},{thing:"mannequin",perRoom:.15},{thing:"mirror",perRoom:.2},{thing:"rug",perRoom:.2},{thing:"tank",perRoom:.2},{thing:"ladder",perRoom:.2}],shader:{..._,needs:[..._.needs,(0,v.f)("attic",{lamp:[3.6,2.3,1.05],ambient:[.006,.004,.003],grid:1,panel:[.1,.1],stutter:.12,visibility:15,exposure:1.1,glow:.3,fringe:.006,vignette:.5,noise:.026})]}},H=(0,y.K)("cube/entities/theme/dwelling/bathroom/config/bathroom",`
const GLAZED = 0.15;

fn glazed(s: Surf) -> Material {
  let y = s.p.y;
  let at = vec2f(s.uv.x, y);
  let pencil = band(y, 1.065, 0.03);
  let tile = tiling(at, GLAZED, 0.005, 0xc0u);
  let q = repeated(at, vec2f(GLAZED));
  let low = within(y - 1.05, 0.002);
  let gone = step(0.996, tile.y) * (1.0 - pencil);
  let mint = vec3f(0.2, 0.4, 0.33);
  let white = vec3f(0.56, 0.57, 0.53);
  let craze = worley(at * 70.0 + tile.y * 31.0, 0xc1u).x;
  var face =
    mix(white, mint, low)
      * (0.9 + 0.14 * fract(tile.y * 9.0))
      * (0.93 + 0.1 * smoothstep(0.0, 0.3, craze));
  face = mix(face, vec3f(0.012, 0.014, 0.014), pencil);
  let comb = 0.5 + 0.5 * cos(at.x * 700.0);
  let bed = vec3f(0.22, 0.2, 0.17) * (0.7 + 0.4 * comb);
  let rising = 1.0 - smoothstep(0.0, 0.5, y) + smoothstep(1.9, ROOM.y, y);
  let mould = rising * fbm(at * 5.0, s.seed ^ 0xc2u, 3);
  let grout =
    mix(
      vec3f(0.3, 0.3, 0.27),
      vec3f(0.03, 0.035, 0.025),
      clamp(1.6 * mould, 0.0, 1.0),
    );
  let seam =
    tile.x * (1.0 - pencil) + pencil * band(fract(at.x / 0.2) * 0.2, 0.1, 0.19);
  let scale =
    smoothstep(
      0.6,
      0.75,
      fbm(vec2f(at.x * 11.0, y * 0.6), s.seed ^ 0xc3u, 3),
    ) * (1.0 - smoothstep(0.2, 1.6, y));
  var albedo = mix(grout, mix(face, bed, gone), seam);
  albedo = mix(albedo, vec3f(0.42, 0.33, 0.2), 0.5 * scale);
  let pillow = seam * (1.0 - 14.0 * dot(q, q) / GLAZED) * (1.0 - gone);
  let wall = polished(albedo, 0.85 * seam * (1.0 - gone) * (1.0 - 0.6 * scale));
  return
    embossed(
      s,
      wall,
      0.5 * seam + pillow - 0.6 * gone * seam + 0.1 * gone * comb,
      0.004,
    );
}

fn mosaic(s: Surf) -> Material {
  let hex = honeycomb(s.uv / 0.05);
  let reach = max(dot(abs(hex.xy), vec2f(0.5, HEX_ROW)), abs(hex.x));
  let joint = smoothstep(0.0, 0.07, 0.5 - reach);
  let column = i32(round(hex.z * 2.0));
  let row = i32(round(hex.w / HEX_ROW));
  let dot6 =
    wrapped(column + 3 * (wrapped(row, 4) / 2), 6) == 0 && wrapped(row, 2) == 0;
  let word = unitOf(cellHash(vec2i(column, row), 0xc4u));
  let china =
    select(
      vec3f(0.5, 0.5, 0.46),
      vec3f(0.02, 0.025, 0.03),
      dot6,
    ) * (0.9 + 0.14 * word);
  let dirt = fbm(s.uv * 1.6, 0xc5u, 3);
  let grout = vec3f(0.16, 0.15, 0.12) * (0.5 + 0.7 * dirt);

  let pool = smoothstep(0.42, 0.6, fbm(s.uv * 0.6, 0xc6u, 3));
  let drip = worley(s.uv * 0.9, 0xc7u);
  let beat = fract(s.time * (0.25 + 0.2 * drip.y) + drip.y * 7.0);
  let ring =
    sin((drip.x - beat * 0.5) * 90.0)
      * within(abs(drip.x - beat * 0.5) - 0.05, 0.05)
      * (1.0 - beat);
  let floor =
    polished(
      mix(grout, china, joint) * (1.0 - 0.3 * pool),
      mix(0.55 * joint, 0.96, pool),
    );
  return
    embossed(
      s,
      floor,
      (joint + 0.5 * word) * (1.0 - pool) + 0.8 * ring * pool,
      0.002,
    );
}

fn mouldy(s: Surf) -> Material {
  let spot = worley(s.uv * 38.0, 0xc8u);
  let wet =
    clamp(
      damp(s) + smoothstep(0.6, 0.8, fbm(s.uv * 0.5, s.seed ^ 0xc9u, 4)),
      0.0,
      1.0,
    );
  let colony = within(spot.x - 0.3 * spot.y, 0.12) * wet;
  let blister = smoothstep(0.55, 0.7, fbm(s.uv * 6.0, s.seed ^ 0xcau, 3)) * wet;
  let paint = vec3f(0.5, 0.52, 0.5) * (0.92 + 0.08 * fbm(s.uv * 3.0, 0xcbu, 2));
  var albedo = mix(paint, vec3f(0.03, 0.04, 0.03), 0.85 * colony);

  let off = fromLamp(s, 2);
  let r = length(off);
  let lens = within(r - 0.13, 0.004);
  let rim = band(r, 0.15, 0.035);
  let guard = lens * max(band(off.x, 0.0, 0.012), band(off.y, 0.0, 0.012));
  let ribs = 0.8 + 0.2 * cos(r * 260.0);
  let glow =
    lamps().colour * (6.0 * lens * ribs * (1.0 - guard) * burning(s, lamps()));
  albedo = mix(albedo, vec3f(0.5, 0.52, 0.5), lens);
  albedo = mix(albedo, vec3f(0.05, 0.055, 0.06), max(rim, guard));
  let ceiling = Material(albedo, glow, 0.35 + 0.3 * wet, vec3f(0.0));
  return
    embossed(
      s,
      ceiling,
      0.4 * blister + 3.0 * rim + 2.0 * guard - 0.15 * colony,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return glazed(s);
    }
    case FLOOR, OWNED: {
      return mosaic(s);
    }
    case CEILING: {
      return mouldy(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.5, 0.52, 0.5) * (0.9 + 0.1 * fbm(s.uv * 9.0, 0xcbu, 2)),
          0.6,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,f.f,b.f,D,c.f,i.f,w.f),P={name:"Bathroom",air:(0,o.s)((0,o.L)(0x9aa8a4)),pillar:.02,dark:.05,sound:{footing:"wet",hum:50,air:.25,echo:2.6},decor:[{thing:"mirror",perRoom:1},{thing:"drain",perRoom:.8},{thing:"pipe",perRoom:.8},{thing:"radiator",perRoom:.3},{thing:"curtain",perRoom:.4},{thing:"wet-floor-sign",perRoom:.1},{thing:"vent",perRoom:.4}],shader:{...H,needs:[...H.needs,(0,v.f)("bathroom",{lamp:[1.25,1.45,1.5],ambient:[.012,.015,.015],grid:2,panel:[.26,.26],stutter:.08,visibility:22,exposure:1,glow:.24,fringe:.004,vignette:.3,noise:.014})]}},B=(0,y.K)("cube/entities/theme/dwelling/den/config/den",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(4.4, 2.5, 0.95),
      vec3f(0.008, 0.005, 0.003),
      1,
      vec2f(0.3),
      0.04,
    );
}

fn panelling(s: Surf) -> Material {
  let y = s.p.y;
  let width = 0.14;
  let fx = fract(s.uv.x / width) * width;
  let word = unitOf(cellHash(vec2i(i32(floor(s.uv.x / width)), 0), 0xd0u));
  let groove = within(min(fx, width - fx) - 0.003, 0.005);
  let grain = figure(vec2f(y + word * 23.0, fx + word * 3.0), 0xd1u);
  let knot = worley(vec2f(s.uv.x * 9.0, y * 2.2) + word * 9.0, 0xd2u);
  let eye = within(knot.x - 0.07, 0.05) * step(0.8, knot.y);
  let walnut =
    mix(
      vec3f(0.075, 0.032, 0.013),
      vec3f(0.17, 0.08, 0.03),
      word,
    ) * (0.5 + 0.8 * grain);
  let rail = max(within(y - 0.12, 0.003), within(ROOM.y - 0.09 - y, 0.003));
  let handled =
    1.0 - 0.25 * band(y, 1.1, 0.5) * fbm(s.uv * 3.0, s.seed ^ 0xd3u, 3);
  var albedo =
    mix(walnut, vec3f(0.02, 0.008, 0.004), max(groove, eye) * (1.0 - rail));
  albedo = mix(albedo, vec3f(0.06, 0.026, 0.011) * (0.6 + 0.6 * grain), rail);
  let wall = polished(albedo * handled, 0.42 * (1.0 - groove));
  return
    embossed(
      s,
      wall,
      0.12 * grain - (groove + 0.5 * eye) * (1.0 - rail) + 1.5 * rail,
      0.006,
    );
}

fn shag(s: Surf) -> Material {
  let tuft = worley(s.uv * 95.0, 0xd4u);
  let lie = fbm(s.uv * 5.0, 0xd5u, 3);
  let bald = fbm(s.uv * 0.5, 0xd6u, 3);
  let orange = mix(vec3f(0.2, 0.05, 0.007), vec3f(0.27, 0.11, 0.016), lie);
  let lain = smoothstep(0.55, 0.8, bald);
  let wool =
    mix(orange, vec3f(0.12, 0.04, 0.01), lain)
      * (0.3 + 1.2 * tuft.x)
      * (0.8 + 0.4 * tuft.y);
  return
    embossed(s, matte(wool), (tuft.x + 0.5 * lie) * (1.0 - 0.7 * lain), 0.006);
}

fn beamed(s: Surf) -> Material {
  let pitch = 1.25;
  let across = spaced(s.uv.x, pitch);
  let beam = within(abs(across) - 0.08, 0.004);
  let grain = figure(vec2f(s.uv.y, across * 2.0), 0xd7u);
  let wood = vec3f(0.045, 0.02, 0.009) * (0.5 + 0.9 * grain);
  let stipple = worley(s.uv * 45.0, 0xd8u).x;
  let board =
    vec3f(0.4, 0.3, 0.16)
      * (0.82 + 0.18 * stipple)
      * (1.0 - 0.5 * damp(s))
      * (0.75 + 0.25 * fbm(s.uv * 0.9, s.seed ^ 0xd9u, 3));
  let off = fromLamp(s, 1);
  let r = length(off);
  let globe = within(r - 0.14, 0.006);
  let collar = band(r, 0.155, 0.02);
  let swirl = 0.6 + 0.4 * fbm(off * 30.0, 0xdau, 3);
  let glow =
    lamps().colour * (3.4
      * globe
      * swirl
      * (0.55 + 0.45 * within(r - 0.03, 0.09))
      * burning(s, lamps()));
  var albedo = mix(board, wood, beam);
  albedo = mix(albedo, vec3f(0.3, 0.12, 0.02), globe);
  albedo = mix(albedo, vec3f(0.3, 0.2, 0.05), collar);
  let ceiling = Material(albedo, glow, 0.3 * beam + 0.6 * collar, vec3f(0.0));
  return
    embossed(
      s,
      ceiling,
      3.0 * beam + 0.1 * stipple + 0.3 * beam * grain - 1.0 * globe,
      0.02,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return panelling(s);
    }
    case FLOOR, OWNED: {
      return shag(s);
    }
    case CEILING: {
      return beamed(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.06, 0.026, 0.011) * (0.5 + 0.8 * figure(s.uv.yx, 0xd1u)),
          0.42,
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 34.0);
}

/// The frame off a worn home-video tape. Brightness keeps most of its
/// detail and colour is smeared a few hundredths of the screen to the
/// right; every line sits a little off its neighbours, far off inside a band
/// of snow that rolls up the picture, and the bottom lines tear sideways
/// where the heads switch.
fn themeLens(l: Lens) -> vec3f {
  let line = u32(l.uv.y * 262.0);
  let frame = u32(l.time * 30.0);
  let roll = 1.0 - fract(l.time * 0.045);
  let fault = within(abs(l.uv.y - roll) - 0.012, 0.035);
  let shake = unitOf(hashOf(line, frame)) - 0.5;
  let foot = smoothstep(0.955, 0.975, l.uv.y);
  let tear = foot * (0.05 + 0.03 * sin(l.time * 2.3) + 0.04 * shake);
  let uv = vec2f(l.uv.x + shake * (0.0012 + 0.03 * fault) + tear, l.uv.y);

  let sharp =
    0.5 * sceneAt(uv).rgb + 0.25 * (sceneAt(
      uv + vec2f(0.0016, 0.0),
    ).rgb + sceneAt(uv - vec2f(0.0016, 0.0)).rgb);
  var smear = vec3f(0.0);
  for (var tap = 0; tap < 6; tap++) {
    smear += sceneAt(uv - vec2f(0.0035 * f32(tap) + 0.002, 0.0)).rgb;
  }
  smear = smear / 6.0;
  let weights = vec3f(0.3, 0.59, 0.11);
  let colour =
    smear * clamp(
      dot(sharp, weights) / max(dot(smear, weights), 1e-4),
      0.0,
      3.0,
    );
  let film = tonemap((mix(sharp, colour, 0.85) + glowAt(uv) * 0.22) * 1.15);
  let luma = dot(film, weights);
  var tape =
    (vec3f(luma) + (film - vec3f(luma)) * vec3f(1.35, 1.1, 0.9)) * 0.9 + vec3f(
      0.035,
      0.03,
      0.04,
    );
  tape *= 0.94 + 0.06 * cos(l.uv.y * 262.0 * 6.2831853);
  let snow = unitOf(hashOf(hashOf(u32(l.uv.x * 420.0), line), frame));
  let dropout = step(0.997, unitOf(hashOf(line / 2u, frame))) * step(snow, 0.5);
  tape =
    mix(
      tape,
      vec3f(0.85),
      max(
        fault * step(0.72, snow),
        max(0.7 * foot * step(0.55, snow), dropout),
      ),
    );
  tape += (snow - 0.5) * 0.045;
  return tape * vignette(l, 0.3);
}
`,i.f,w.f,f.f,b.f,h.f,D,u.f,g.f),$=(0,o.s)((0,o.L)(787971)),K=(0,y.K)("cube/entities/theme/dwelling/drawing/config/drawing",`
const SUGAR = vec3f(0.62, 0.57, 0.45);

fn lamps() -> Lamps {
  return Lamps(vec3f(1.0), vec3f(0.0), 1, vec2f(0.4), 0.0);
}

/// \`colour\` scribbled over the paper in strokes leaning \`lean\` radians,
/// the paper's tooth showing through wherever the wax skipped.
fn wax(uv: vec2f, colour: vec3f, lean: f32, salt: u32) -> vec3f {
  let along = vec2f(cos(lean), sin(lean));
  let stroke =
    fbm(
      vec2f(dot(uv, vec2f(-along.y, along.x)) * 26.0, dot(uv, along) * 1.4),
      salt,
      3,
    );
  let tooth = valueNoise(uv * 230.0, salt + 5u);
  let cover = smoothstep(0.2, 0.55, stroke + 0.4 * tooth - 0.12);
  return mix(SUGAR, colour, cover * (0.8 + 0.2 * tooth));
}

/// A line drawn by hand along where \`away\` is nought, \`width\` thick.
fn drawn(uv: vec2f, away: f32, width: f32) -> f32 {
  let wobble = 0.012 * (fbm(uv * 4.0, 0x140u, 2) - 0.5);
  return
    band(away + wobble, 0.0, width) * (0.65 + 0.35 * valueNoise(
      uv * 230.0,
      0x141u,
    ));
}

/// How many pictures a wall carries, and the metres from one's middle to the
/// next: all of them short of where a doorway may be cut.
const PICTURES = 3.0;
const PICTURE_PITCH = DOORWAY_AT / PICTURES;

fn houseWall(s: Surf) -> Material {
  let y = s.p.y;
  let at = vec2f(alongWall(s), y);
  let slot = floor(at.x / PICTURE_PITCH);
  let x = at.x - (slot + 0.5) * PICTURE_PITCH;
  let roll = hashOf(wallWord(s), u32(slot) + 0x142u);
  let fits = slot < PICTURES && fitsWall(s, at.x - x, 0.37);
  let what = select(1.0, unitOf(roll), fits);
  let lean = 0.6 + 0.5 * unitOf(mix32(s.seed));
  var crayon = wax(s.uv, vec3f(0.6, 0.42, 0.06), lean, 0x143u);
  var ink = 0.0;

  if (what < 0.55) {
    let pane = boxAway(vec2f(x, y - 1.3), vec2f(0.36, 0.33));
    crayon =
      mix(
        crayon,
        wax(s.uv, vec3f(0.12, 0.3, 0.6), -0.5, 0x144u),
        within(pane, 0.004),
      );
    let drape = max(pane, 0.22 - abs(x) - 0.5 * (y - 1.0));
    crayon =
      mix(
        crayon,
        wax(s.uv, vec3f(0.55, 0.08, 0.1), 1.4, 0x145u),
        within(drape, 0.004) * step(what, 0.3),
      );
    let bars = min(abs(x), abs(y - 1.3));
    ink =
      max(
        drawn(s.uv, pane, 0.014),
        drawn(s.uv, bars, 0.01) * within(pane, 0.004),
      );
  } else if (what < 0.8) {
    let leaf = boxAway(vec2f(x, y - 0.8), vec2f(0.34, 0.86));
    crayon =
      mix(
        crayon,
        wax(s.uv, vec3f(0.3, 0.13, 0.04), 1.57, 0x146u),
        within(leaf, 0.004),
      );
    let knob = length(vec2f(x - 0.22, y - 0.85)) - 0.035;
    crayon = mix(crayon, vec3f(0.6, 0.5, 0.05), within(knob, 0.004));
    ink = max(drawn(s.uv, leaf, 0.014), drawn(s.uv, knob, 0.008));
  }

  let bed = floor(at.x / 0.36);
  let fx = at.x - (bed + 0.5) * 0.36;
  let tall = 0.2 + 0.22 * unitOf(hashOf(wallWord(s), u32(bed) + 0x147u));
  let stem = drawn(s.uv, abs(fx + 0.03 * sin(y * 20.0)), 0.012) * step(y, tall);
  let bloom = length(vec2f(fx, y - tall)) - 0.06;
  let petal = vec3f(0.6, 0.07, 0.1 + 0.4 * unitOf(hashOf(u32(bed), 0x148u)));
  let grass = within(y - 0.07 - abs(spaced(at.x, 0.05)), 0.004);
  crayon = mix(crayon, vec3f(0.07, 0.33, 0.06), max(stem, grass));
  crayon = mix(crayon, wax(s.uv, petal, 0.3, 0x149u), within(bloom, 0.004));
  crayon = mix(crayon, vec3f(0.62, 0.5, 0.05), within(bloom + 0.04, 0.004));
  ink = max(ink, drawn(s.uv, bloom, 0.008));
  return matte(mix(crayon, vec3f(0.03, 0.025, 0.03), ink));
}

fn planked(s: Surf) -> Material {
  let crayon = wax(s.uv, vec3f(0.42, 0.2, 0.05), 0.08, 0x14au);
  let row = (fract(s.uv.y / 0.5) - 0.5) * 0.5;
  let butt = (fract(s.uv.x / 1.7 + 0.37 * floor(s.uv.y / 0.5)) - 0.5) * 1.7;
  let ink = max(drawn(s.uv, row, 0.012), drawn(s.uv, butt, 0.01));
  return matte(mix(crayon, vec3f(0.03, 0.025, 0.03), ink));
}

fn sky(s: Surf) -> Material {
  let puff = fbm(s.uv * 0.9, s.seed ^ 0x14bu, 3) - 0.56;
  var crayon = wax(s.uv, vec3f(0.2, 0.42, 0.7), 0.9, 0x14cu);
  crayon = mix(crayon, mix(SUGAR, vec3f(0.7), 0.6), within(-puff, 0.01));
  var ink = drawn(s.uv, puff, 0.012);
  let off = fromLamp(s, 1);
  let r = length(off);
  let ray = abs(fract(atan2(off.y, off.x) * 1.9098593) - 0.5);
  let up = litAt(s, vec2i(0));
  let disc = within(r - 0.3, 0.006);
  let rays = within(ray * r - 0.025, 0.01) * step(0.38, r) * step(r, 0.75) * up;
  let sun = mix(vec3f(0.5, 0.5, 0.56), vec3f(0.75, 0.55, 0.04), up);
  crayon = mix(crayon, wax(s.uv, sun, 0.4, 0x14du), max(disc, rays));
  let smile =
    max(
      abs(length(off - vec2f(0.0, -0.02)) - 0.16) - 0.008,
      -off.y - 0.02 + 0.09,
    );
  let eyes = length(vec2f(abs(off.x) - 0.09, off.y + 0.08)) - 0.022;
  ink =
    max(
      ink,
      max(
        drawn(s.uv, r - 0.3, 0.012),
        max(within(smile, 0.004), within(eyes, 0.004)) * up,
      ),
    );
  return matte(mix(crayon, vec3f(0.03, 0.025, 0.03), ink));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return houseWall(s);
    }
    case FLOOR, OWNED: {
      return planked(s);
    }
    case CEILING: {
      return sky(s);
    }
    case TRIM: {
      return matte(wax(s.uv, vec3f(0.5, 0.1, 0.08), 1.5, 0x14eu));
    }
    default: {
      let made = stuff(s);
      return
        matte(
          wax(s.uv * 3.0, made.albedo * 1.6 + made.emission * 0.3, 0.7, 0x14fu),
        );
    }
  }
}

/// Nothing here is lit: a face is its crayon, by day where the suns around
/// it are up and by a blue night where they are not, the one turning into
/// the other across a room's width so no line shows at an open side.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let day = smoothstep(0.0, 0.3, lampReach(s, s.normal, 0.0, lamps()).z);
  let face = 0.86 + 0.14 * abs(s.normal.y) + 0.08 * s.normal.x;
  return m.albedo * face * mix(vec3f(0.16, 0.2, 0.42), vec3f(1.0), day);
}

/// The frame as a drawing: the scene's flat colour on paper, and a black
/// wax line wherever the picture turns a corner or one thing stands in front
/// of another, redrawn six times a second by a hand that never repeats itself.
fn themeLens(l: Lens) -> vec3f {
  let take = f32(u32(l.time * 6.0) % 16u);
  let wobble =
    vec2f(
      valueNoise(l.uv * 11.0 + take * 3.1, 0x150u),
      valueNoise(l.uv * 11.0 - take * 2.3, 0x151u),
    ) - 0.5;
  let uv = l.uv + wobble * 0.007;
  let px = vec2f(l.size.y / l.size.x, 1.0) * 0.0035;
  let here = sceneAt(uv);
  let z = 1.0 / max(here.a, 0.05);
  let east = 1.0 / max(sceneAt(uv + vec2f(px.x, 0.0)).a, 0.05);
  let west = 1.0 / max(sceneAt(uv - vec2f(px.x, 0.0)).a, 0.05);
  let north = 1.0 / max(sceneAt(uv - vec2f(0.0, px.y)).a, 0.05);
  let south = 1.0 / max(sceneAt(uv + vec2f(0.0, px.y)).a, 0.05);
  let bend = (abs(east + west - 2.0 * z) + abs(north + south - 2.0 * z)) / z;
  let tooth = valueNoise(l.pixel * 0.45, 0x152u);
  let line = smoothstep(0.012, 0.035, bend) * (0.7 + 0.3 * tooth);
  let page = pow(clamp(here.rgb, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
  let drawing = mix(page, vec3f(0.07, 0.06, 0.07), line);
  return drawing * (0.94 + 0.06 * tooth) * vignette(l, 0.18);
}
`,i.f,w.f,f.f,b.f,h.f,D,u.f,g.f),j=(0,o.s)((0,o.L)(0xd8cfb8)),U=(0,y.K)("cube/entities/theme/dwelling/garage/config/garage",`
/// How far \`w\` is outside the tool that hung in a pegboard bay rolled
/// \`what\`: a hammer, a spanner, a saw, or nothing at all.
fn toolAway(w: vec2f, what: f32) -> f32 {
  if (what < 0.3) {
    return
      min(
        boxAway(w + vec2f(0.0, 0.04), vec2f(0.014, 0.15)),
        boxAway(w - vec2f(0.012, 0.12), vec2f(0.065, 0.024)),
      );
  }
  if (what < 0.55) {
    let jaw =
      max(
        length(w - vec2f(0.0, 0.15)) - 0.036,
        -boxAway(w - vec2f(0.0, 0.175), vec2f(0.014, 0.03)),
      );
    return
      min(
        min(boxAway(w, vec2f(0.012, 0.14)), jaw),
        abs(length(w + vec2f(0.0, 0.15)) - 0.022) - 0.01,
      );
  }
  if (what < 0.75) {
    let blade =
      boxAway(
        vec2f(w.x - 0.04, w.y + (w.x - 0.04) * 0.14),
        vec2f(0.17, 0.05 - (w.x + 0.13) * 0.09),
      );
    return min(blade, boxAway(w + vec2f(0.17, -0.02), vec2f(0.045, 0.06)));
  }
  return 1.0;
}

fn pegboard(s: Surf) -> Material {
  let y = s.p.y;
  let along = alongWall(s);
  let wall = wallWord(s);

  let flake = worley(s.uv * vec2f(38.0, 60.0), 0x110u);
  let strand =
    mix(
      vec3f(0.3, 0.2, 0.09),
      vec3f(0.14, 0.08, 0.03),
      flake.y,
    ) * (0.75 + 0.5 * flake.x);
  let sheet = 1.0 - tiling(vec2f(s.uv.x, y + 0.1), 1.22, 0.004, 0x111u).x;
  let scuffed =
    1.0 - 0.4 * smoothstep(
      0.5,
      0.75,
      fbm(s.uv * vec2f(2.0, 5.0), s.seed ^ 0x112u, 3),
    );

  let pitch = 0.025;
  let hole =
    within(
      length((fract(vec2f(s.uv.x, y) / pitch) - 0.5) * pitch) - 0.0032,
      0.0015,
    ) / (1.0 + s.far * s.far / 12.0);
  let bay = floor(along / 0.62);
  let w = vec2f(along - (bay + 0.5) * 0.62, y - 1.62);
  let roll = hashOf(wall, u32(bay) + 0x113u);
  let fits = fitsWall(s, along - w.x, 0.25);
  let away = toolAway(w, select(1.0, unitOf(roll), fits));
  let kept = within(away, 0.004);
  let marker = band(away, 0.0, 0.007);
  let hook = within(length(w - vec2f(0.0, 0.31)) - 0.008, 0.003);
  let dust = 0.8 + 0.12 * fbm(s.uv * 2.0, s.seed ^ 0x114u, 3);
  var board = vec3f(0.48, 0.47, 0.42) * mix(dust, 1.04, kept);
  board = mix(board, vec3f(0.03, 0.05, 0.16), marker);
  board = mix(board, vec3f(0.012), hole);

  let low = within(y - 1.1, 0.003);
  let batten = band(y, 1.1, 0.06);
  var albedo = mix(board, strand * scuffed * (1.0 - 0.7 * sheet), low);
  albedo =
    mix(
      albedo,
      vec3f(0.22, 0.15, 0.07) * (0.6 + 0.5 * fbm(
        vec2f(s.uv.x * 3.0, y * 80.0),
        0x115u,
        3,
      )),
      batten,
    );
  albedo = mix(albedo, vec3f(0.4, 0.42, 0.44), hook * (1.0 - low));
  let gloss = mix(0.2, 0.08, low) + 0.6 * hook * (1.0 - low);
  let height =
    mix(
      -0.6 * hole + 2.0 * hook,
      0.4 * flake.x - 0.8 * sheet,
      low,
    ) + 2.5 * batten;
  return embossed(s, polished(albedo, gloss), height, 0.004);
}

fn slab(s: Surf) -> Material {
  let trowel = fbm(s.uv * 1.8 + 3.0 * fbm(s.uv * 0.4, 0x116u, 2), 0x117u, 4);
  let grit = worley(s.uv * 70.0, 0x118u);
  var concrete =
    vec3f(0.16, 0.16, 0.155) * (0.72 + 0.4 * trowel) * (0.9 + 0.15 * grit.y);
  let joint = 1.0 - tiling(s.uv, 2.5, 0.014, 0x119u).x;
  let bay = fract(s.uv.x / 2.5) * 2.5;
  let line = band(bay, 0.35, 0.1) * step(0.35, fbm(s.uv * 5.0, 0x11au, 3));
  let lane = fract(s.uv.x / 2.5 - 0.14) * 2.5;
  let tread =
    0.6 + 0.4 * step(0.5, fract(s.uv.y / 0.045 + 0.3 * sin(lane * 60.0)));
  let tyre =
    max(band(lane, 0.7, 0.19), band(lane, 2.15, 0.19))
      * tread
      * smoothstep(0.3, 0.6, fbm(s.uv * vec2f(2.0, 0.3), 0x11bu, 3));
  let spot = worley(s.uv * 0.8, s.seed ^ 0x11cu);
  let oil =
    within(spot.x - 0.16 - 0.1 * fbm(s.uv * 5.0, 0x11du, 3), 0.1) * step(
      0.72,
      spot.y,
    );
  let sheen = 0.5 + 0.5 * cos(vec3f(0.0, 2.1, 4.2) + spot.x * 22.0);
  concrete = mix(concrete, vec3f(0.42, 0.33, 0.04), 0.85 * line);
  concrete *= 1.0 - 0.55 * tyre;
  concrete =
    mix(concrete, vec3f(0.012, 0.012, 0.014) + 0.012 * sheen, 0.9 * oil);
  concrete = mix(concrete, vec3f(0.03), joint);
  let floor =
    polished(concrete, mix(0.1 + 0.15 * trowel, 0.8, oil) * (1.0 - joint));
  return
    embossed(
      s,
      floor,
      (0.5 * trowel + 0.15 * grit.x) * (1.0 - oil) - 2.0 * joint,
      0.002,
    );
}

fn boarded(s: Surf) -> Material {
  let seam = 1.0 - tiling(s.uv, 1.2, 0.05, 0x11eu).x;
  let tape = seam * (0.85 + 0.15 * fbm(s.uv * 9.0, 0x11fu, 3));
  let screw =
    within(length((fract(s.uv / 0.3) - 0.5) * 0.3) - 0.006, 0.003) * step(
      abs(fract(s.uv.x / 1.2) - 0.5),
      0.13,
    );
  let stain = smoothstep(0.5, 0.7, fbm(s.uv * 0.7, s.seed ^ 0x120u, 4));
  let ring = band(fbm(s.uv * 0.7, s.seed ^ 0x120u, 4), 0.6, 0.012);
  var paper =
    vec3f(0.3, 0.3, 0.28) * (0.9 + 0.1 * valueNoise(s.uv * 90.0, 0x121u));
  paper = mix(paper, vec3f(0.46, 0.45, 0.42), tape);
  paper = mix(paper, paper * vec3f(0.7, 0.55, 0.35), 0.6 * stain + 0.5 * ring);
  paper = mix(paper, vec3f(0.1), screw);

  let off = fromLamp(s, 1);
  let tube = within(boxAway(off, vec2f(0.75, 0.02)), 0.004);
  let batten = within(boxAway(off, vec2f(0.8, 0.05)), 0.004);
  let chain =
    max(band(off.x, 0.55, 0.008), band(off.x, -0.55, 0.008)) * step(
      abs(off.y),
      0.05,
    );
  let glow = lamps().colour * (3.0 * tube * burning(s, lamps()));
  var albedo = mix(paper, vec3f(0.46, 0.47, 0.46), batten);
  albedo = mix(albedo, vec3f(0.1), chain * (1.0 - tube));
  let ceiling = Material(albedo, glow, 0.4 * batten, vec3f(0.0));
  return
    embossed(s, ceiling, 0.4 * tape + 0.2 * screw + 4.0 * batten + tube, 0.008);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return pegboard(s);
    }
    case FLOOR, OWNED: {
      return slab(s);
    }
    case CEILING: {
      return boarded(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.42, 0.33, 0.04)
            * (0.7 + 0.4 * fbm(s.uv * 8.0, 0x11au, 3))
            * step(0.5, fract((s.uv.x + s.uv.y) / 0.3)) + vec3f(0.02),
          0.3,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,D),Y={name:"Garage",air:(0,o.s)((0,o.L)(658446)),pillar:.02,dark:.2,sound:{footing:"concrete",hum:100,air:.1,echo:1.6},strewn:["pencil"],decor:[{thing:"cardboard-box",perRoom:1},{thing:"ladder",perRoom:.3},{thing:"barrel",perRoom:.3},{thing:"crate",perRoom:.4},{thing:"traffic-cone",perRoom:.2},{thing:"cable-reel",perRoom:.2},{thing:"socket",perRoom:.6},{thing:"fire-extinguisher",perRoom:.2}],shader:{...U,needs:[...U.needs,(0,v.f)("garage",{lamp:[4.3,4.9,4.9],ambient:[.005,.006,.007],grid:1,panel:[1.5,.05],stutter:.25,visibility:40,exposure:1,glow:.18,fringe:.006,vignette:.45,noise:.022})]}},Q=(0,y.K)("cube/entities/theme/dwelling/grandmother/config/grandmother",`
fn lamps() -> Lamps {
  return
    Lamps(vec3f(4.6, 3.3, 2.0), vec3f(0.012, 0.009, 0.007), 1, vec2f(0.4), 0.0);
}

fn rosePaper(s: Surf) -> Material {
  let y = s.p.y;
  let cell = halfDrop(s.uv, vec2f(0.4, 0.5), 0xa0u);
  let q = cell.xy;
  let r = length(q);
  let turn = atan2(q.y, q.x) + cell.z * 6.0;
  let bloom = within(r - 0.12 - 0.012 * cos(turn * 5.0), 0.004);
  let petal = 0.5 + 0.5 * sin(turn * 3.0 + r * 110.0);
  let heart = within(r - 0.03, 0.012);
  let leafA =
    length((q - vec2f(0.15, -0.07)) * mat2x2f(0.8, 0.6, -1.5, 2.0)) - 0.075;
  let leafB =
    length((q + vec2f(0.14, -0.1)) * mat2x2f(0.8, -0.6, 1.5, 2.0)) - 0.075;
  let leaf = within(min(leafA, leafB), 0.004) * (1.0 - bloom);
  let bud = within(length(abs(q) - vec2f(0.2, 0.25)) - 0.026, 0.004);
  let pin = band(fract(s.uv.x / 0.02) * 0.02, 0.01, 0.002);

  var paper = vec3f(0.47, 0.4, 0.27) * (1.0 - 0.07 * pin);
  paper = mix(paper, vec3f(0.12, 0.2, 0.09) * (0.8 + 0.4 * petal), leaf);
  paper =
    mix(
      paper,
      mix(vec3f(0.42, 0.1, 0.11), vec3f(0.56, 0.27, 0.24), petal),
      bloom,
    );
  paper = mix(paper, vec3f(0.25, 0.04, 0.05), heart * bloom);
  paper = mix(paper, vec3f(0.5, 0.33, 0.12), bud);

  let wall = wallWord(s);
  let size =
    vec2f(
      0.2 + 0.25 * unitOf(mix32(wall)),
      0.16 + 0.2 * unitOf(mix32(wall ^ 0x7u)),
    );
  let middle = vec2f(shortOfDoorway(1.2, size.x + 0.03, unitOf(wall)), 1.42);
  let hung =
    select(
      ROOM.x,
      boxAway(vec2f(alongWall(s), y) - middle, size),
      fitsWall(s, middle.x, size.x),
    );
  let kept = within(hung, 0.006) * step(unitOf(mix32(wall ^ 0x1fu)), 0.7);
  let smoke =
    0.62
      + 0.14 * fbm(s.uv * 1.3, s.seed ^ 0xa1u, 3)
      - 0.16 * smoothstep(0.4, ROOM.y, y);
  let outline = band(hung, 0.012, 0.02) * (1.0 - kept);
  paper *=
    mix(
      vec3f(smoke, smoke * 0.94, smoke * 0.78),
      vec3f(1.06),
      kept,
    ) * (1.0 - 0.2 * outline);
  paper = plaster(s, paper);

  let rail = band(y, 1.99, 0.045);
  let frieze = within(2.012 - y, 0.003);
  let skirting = within(y - 0.2, 0.004);
  let wood =
    vec3f(0.11, 0.05, 0.022) * (0.6 + 0.7 * fbm(
      vec2f(s.uv.x * 3.0, y * 90.0),
      0xa2u,
      3,
    ));
  var albedo = mix(paper, plaster(s, vec3f(0.42, 0.35, 0.22)), frieze);
  albedo = mix(albedo, wood, max(rail, skirting));
  let trim = max(rail, skirting);
  let lift = 0.3 * bloom * petal + 0.2 * leaf + 0.1 * pin;
  return
    embossed(
      s,
      polished(albedo, mix(0.05, 0.45, trim)),
      lift * (1.0 - trim) + 6.0 * trim,
      0.003,
    );
}

fn swirlCarpet(s: Surf) -> Material {
  let cell = halfDrop(s.uv, vec2f(0.5, 0.5), 0xa3u);
  let q = cell.xy;
  let r = length(q);
  let turn = atan2(q.y, q.x) * select(-1.0, 1.0, cell.z > 0.5);
  let arm = fract(turn / 3.14159 + r * 9.0);
  let coil = within(r - 0.2, 0.01);
  let lattice =
    within(abs(abs(q.x) + abs(q.y) - 0.27) - 0.014, 0.006) * (1.0 - coil);
  var wool = vec3f(0.075, 0.035, 0.02);
  wool = mix(wool, vec3f(0.36, 0.13, 0.025), coil * step(arm, 0.42));
  wool = mix(wool, vec3f(0.4, 0.27, 0.06), coil * step(arm, 0.14));
  wool = mix(wool, vec3f(0.13, 0.14, 0.04), lattice);
  wool = mix(wool, vec3f(0.3, 0.07, 0.03), within(r - 0.035, 0.008));
  let trodden = 0.75 + 0.35 * fbm(s.uv * 0.5, 0xa4u, 3);
  let pile = valueNoise(s.uv * 260.0, 0xa5u);
  return
    embossed(
      s,
      matte(carpet(s, wool) * trodden * 1.15),
      pile + 0.6 * coil * step(arm, 0.42),
      0.002,
    );
}

fn combed(s: Surf) -> Material {
  let p = s.uv / 0.3;
  let row = floor(p.y * 2.0);
  let upper =
    vec2f(floor(p.x - 0.5 * fract((row + 1.0) * 0.5) * 2.0 + 0.5), row + 1.0);
  let lower = vec2f(floor(p.x - 0.5 * fract(row * 0.5) * 2.0 + 0.5), row);
  let upperAt = vec2f(upper.x + fract((row + 1.0) * 0.5), upper.y * 0.5);
  let lowerAt = vec2f(lower.x + fract(row * 0.5), lower.y * 0.5);
  let near = distance(p, upperAt);
  let fan = select(distance(p, lowerAt), near, near < 0.56);
  let comb = 0.5 + 0.5 * cos(fan * 42.0);
  let off = fromLamp(s, 1);
  let r = length(off);
  let scallop = 0.2 + 0.014 * cos(atan2(off.y, off.x) * 22.0);
  let shade = within(r - scallop, 0.006);
  let tassel = band(r, scallop - 0.012, 0.016);
  let cloth = 0.6 + 0.4 * smoothstep(0.2, 0.0, r);
  let glow =
    lamps().colour
      * vec3f(1.0, 0.82, 0.7)
      * (2.6 * shade * cloth * burning(s, lamps()));
  let white =
    vec3f(0.47, 0.41, 0.29)
      * (0.9 + 0.1 * fbm(s.uv * 2.0, s.seed ^ 0xa6u, 3))
      * (1.0 - 0.5 * damp(s));
  let albedo =
    mix(
      white,
      mix(vec3f(0.5, 0.3, 0.22), vec3f(0.4, 0.26, 0.08), tassel),
      shade,
    );
  return
    embossed(
      s,
      glowing(albedo, glow),
      comb * (1.0 - shade) - 3.0 * shade,
      0.004,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return rosePaper(s);
    }
    case FLOOR, OWNED: {
      return swirlCarpet(s);
    }
    case CEILING: {
      return combed(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.11, 0.05, 0.022) * (0.7 + 0.5 * fbm(
            vec2f(s.uv.x * 60.0, s.uv.y * 2.0),
            0xa2u,
            3,
          )),
          0.4,
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 40.0);
}

/// The frame as a colour print forty years in an album: out of focus by a
/// hair, its blacks gone brown and its cyan gone altogether, struck by light
/// down one edge, specked where the emulsion lifted.
fn themeLens(l: Lens) -> vec3f {
  let px = 2.2 / l.size;
  var seen = through(l, 0.34, 0.01) * 0.4;
  seen +=
    0.15 * (sceneAt(l.uv + px).rgb
      + sceneAt(l.uv - px).rgb
      + sceneAt(l.uv + vec2f(px.x, -px.y)).rgb
      + sceneAt(l.uv - vec2f(px.x, -px.y)).rgb);
  let film = tonemap(seen * 1.1);
  let luma = dot(film, vec3f(0.3, 0.59, 0.11));
  var print = mix(vec3f(luma), film, 0.88);
  print = print * vec3f(0.92, 0.84, 0.68) + vec3f(0.1, 0.065, 0.05);
  let leak = smoothstep(0.72, 1.08, l.uv.x + 0.07 * sin(l.uv.y * 5.0));
  print += vec3f(0.5, 0.17, 0.03) * leak * leak;
  let at = l.uv * vec2f(l.size.x / l.size.y, 1.0);
  let speck = worley(at * 26.0, 0xa7u);
  let lifted = step(speck.x, 0.035) * step(0.965, speck.y);
  let hair =
    band(at.x + 0.02 * sin(at.y * 9.0), 0.31, 0.0015) * step(
      0.55,
      fract(at.y * 1.7),
    );
  print = mix(print, vec3f(0.86, 0.8, 0.68), max(lifted, 0.3 * hair));
  return print * vignette(l, 0.5) + grain(l) * 0.03;
}
`,i.f,w.f,f.f,b.f,h.f,D,u.f,g.f),V=(0,o.s)((0,o.L)(1839626)),X=(0,y.K)("cube/entities/theme/dwelling/guest-room/config/guest-room",`
fn quilted(s: Surf) -> Material {
  let y = s.p.y;
  let size = 0.3;
  let a = fract((s.uv.x + y) / size) - 0.5;
  let b = fract((s.uv.x - y) / size) - 0.5;
  let pillow = pow(max(cos(a * 3.1415927) * cos(b * 3.1415927), 0.0), 0.55);
  let stud = length(vec2f(0.5 - abs(a), 0.5 - abs(b))) * size;
  let button = within(stud - 0.016, 0.003);
  let pucker =
    (0.5 + 0.5 * cos(
      atan2(0.5 - abs(b), 0.5 - abs(a)) * 16.0 + a * 9.0,
    )) * within(stud - 0.09, 0.07);
  let weave = valueNoise(vec2f(s.uv.x * 40.0, y * 900.0), 0x101u);
  let faded = 0.8 + 0.25 * fbm(s.uv * 0.9, s.seed ^ 0x102u, 3);
  let satin =
    vec3f(0.4, 0.15, 0.17)
      * (0.9 + 0.1 * weave)
      * faded
      * (0.72 + 0.28 * pillow);
  let skirting = within(y - 0.15, 0.004);
  let pelmet = within(ROOM.y - 0.1 - y, 0.004);
  let trim = max(skirting, pelmet);
  var albedo = mix(satin, satin * 0.6, button);
  albedo = mix(albedo, vec3f(0.5, 0.47, 0.42), trim);
  let wall = polished(albedo, mix(0.5 + 0.2 * pillow, 0.45, trim));
  let height =
    (pillow
      - 0.12 * pucker
      - 0.35 * button
      + 0.01 * weave) * (1.0 - trim) + 1.4 * trim;
  return embossed(s, wall, height, 0.028);
}

/// The dents a bed's four feet left in the room's carpet, 0 to 1.
fn dented(s: Surf) -> f32 {
  let middle =
    vec2f(
      1.4 + 2.2 * unitOf(s.seed ^ 0x103u),
      1.4 + 2.2 * unitOf(mix32(s.seed ^ 0x104u)),
    );
  let lengthwise = unitOf(mix32(s.seed ^ 0x105u)) > 0.5;
  let half = select(vec2f(0.45, 0.95), vec2f(0.95, 0.45), lengthwise);
  let foot = length(abs(s.p.xz - middle) - half);
  return within(foot - 0.035, 0.012);
}

fn hoovered(s: Surf) -> Material {
  let stripe = 0.36;
  let lane = floor(s.uv.y / stripe);
  let pushed = lane - 2.0 * floor(lane * 0.5);
  let seam = band(fract(s.uv.y / stripe) * stripe, 0.0, 0.01);
  let pile = valueNoise(s.uv * 220.0, 0x106u);
  let nap = fbm(vec2f(s.uv.x * 3.0, s.uv.y * 14.0), 0x107u, 3);
  let tread = smoothstep(0.6, 0.8, fbm(s.uv * 0.4, 0x108u, 3));
  let dent = dented(s);
  let cream =
    vec3f(0.5, 0.45, 0.36)
      * (0.86 + 0.14 * pushed + 0.06 * nap)
      * (1.0 - 0.1 * seam);
  let wool =
    cream * (0.8 + 0.25 * pile) * (1.0 - 0.18 * tread) * (1.0 - 0.4 * dent);
  return
    embossed(
      s,
      matte(wool),
      pile + 0.6 * pushed + 0.5 * nap - 4.0 * dent,
      0.003,
    );
}

fn pleated(s: Surf) -> Material {
  let off = fromLamp(s, 1);
  let r = length(off);
  let turn = atan2(off.y, off.x);
  let pleat = 0.5 + 0.5 * cos(turn * 40.0);
  let shade = within(r - 0.2 - 0.004 * pleat, 0.005);
  let braid = band(r, 0.19, 0.016);
  let rose = within(r - 0.34, 0.006) * (1.0 - shade);
  let leaves = 0.5 + 0.5 * cos(turn * 9.0);
  let glow =
    lamps().colour
      * vec3f(1.0, 0.72, 0.68)
      * (2.4
        * shade
        * (0.55 + 0.25 * pleat + 0.4 * within(r - 0.05, 0.1))
        * burning(s, lamps()));
  let cornice = within(toNearestSide(s) - 0.09, 0.07);
  let white = plaster(s, vec3f(0.5, 0.46, 0.43)) * (1.0 - 0.4 * damp(s));
  var albedo = mix(white, vec3f(0.5, 0.26, 0.26) * (0.7 + 0.3 * pleat), shade);
  albedo = mix(albedo, vec3f(0.42, 0.3, 0.1), braid);
  return
    embossed(
      s,
      glowing(albedo, glow),
      rose * (0.6 + 0.4 * leaves * smoothstep(0.2, 0.34, r))
        + 1.5 * cornice
        - 2.0 * shade,
      0.012,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return quilted(s);
    }
    case FLOOR, OWNED: {
      return hoovered(s);
    }
    case CEILING: {
      return pleated(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.5, 0.47, 0.42)), 0.45);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,C.f,w.f,f.f,b.f,D),Z={name:"Guest room",air:(0,o.s)((0,o.L)(1444876)),pillar:.016,dark:.06,sound:{footing:"soft",hum:0,air:.02,echo:.12},decor:[{thing:"bed",perRoom:.7},{thing:"wardrobe",perRoom:.6},{thing:"mirror",perRoom:.6},{thing:"curtain",perRoom:.8},{thing:"armchair",perRoom:.3},{thing:"floor-lamp",perRoom:.4},{thing:"mattress",perRoom:.15}],shader:{...X,needs:[...X.needs,(0,v.f)("guest-room",{lamp:[4.3,3,2.5],ambient:[.011,.008,.008],grid:1,panel:[.4,.4],stutter:0,visibility:40,exposure:1,glow:.2,fringe:.004,vignette:.4,noise:.014})]}},J=(0,y.K)("cube/entities/theme/dwelling/hallway/config/hallway",`
/// Where a wall's painted doors stand, metres along it: the last centred
/// where a doorway may be cut, so a real door takes its place.
const DOORS = 4.0;
const LAST_DOOR = (DOORWAY_AT + DOORWAY_TO) * 0.5;
const FIRST_DOOR = ROOM.x - LAST_DOOR;
const DOOR_PITCH = (LAST_DOOR - FIRST_DOOR) / (DOORS - 1.0);

/// Half the width of a painted door in its casing.
const CASING = 0.455;

/// The painted door nearest \`along\` metres along its wall: its slot, and
/// metres from its middle to the point.
fn nearestDoor(along: f32) -> vec2f {
  let slot = clamp(round((along - FIRST_DOOR) / DOOR_PITCH), 0.0, DOORS - 1.0);
  return vec2f(slot, along - FIRST_DOOR - slot * DOOR_PITCH);
}

/// What comes under door \`slot\` of the wall with word \`wall\`: nothing, a
/// lamp left on, or a television.
fn underDoor(wall: u32, slot: f32, time: f32) -> vec3f {
  let word = hashOf(wall, u32(slot) + 0x9u);
  let roll = unitOf(word);
  if (roll > 0.34) {
    return vec3f(0.0);
  }
  if (roll > 0.1) {
    return vec3f(1.0, 0.56, 0.2);
  }
  let frame = unitOf(hashOf(word, u32(time * 7.0)));
  return vec3f(0.3, 0.5, 1.0) * (0.25 + 0.9 * frame);
}

fn doored(s: Surf) -> Material {
  let along = alongWall(s);
  let nearest = nearestDoor(along);
  let slot = nearest.x;
  let fits = fitsWall(s, along - nearest.y, CASING);
  let x = select(ROOM.x, nearest.y, fits);
  let y = s.p.y;
  let wall = wallWord(s);
  let word = hashOf(wall, u32(slot));

  let stripe = band(fract(along / 0.09) * 0.09, 0.045, 0.01);
  let ground = plaster(s, vec3f(0.03, 0.085, 0.055));
  let gold = vec3f(0.42, 0.29, 0.09);
  let yellowed =
    1.0 - 0.3 * smoothstep(1.2, ROOM.y, y) * fbm(s.uv * 1.7, s.seed ^ 0x91u, 3);
  let paper = mix(ground, gold, 0.8 * stripe) * yellowed;
  let skirting = within(y - 0.16, 0.004);
  let board = vec3f(0.42, 0.39, 0.31);

  let leaf = boxAway(vec2f(x, y - 0.5), vec2f(0.38, 1.52));
  let casing = boxAway(vec2f(x, y - 0.5), vec2f(CASING, 1.6));
  let onLeaf = within(leaf, 0.003);
  let onCasing = within(casing, 0.003);
  let column = abs(x) - 0.185;
  let panel =
    min(
      boxAway(vec2f(column, y - 1.4), vec2f(0.125, 0.5)),
      boxAway(vec2f(column, y - 0.45), vec2f(0.125, 0.27)),
    );
  let sunk = smoothstep(0.0, 0.018, -panel);
  let side = select(-1.0, 1.0, (word & 1u) == 0u);
  let knob = length(vec2f(x - side * 0.3, y - 1.0));
  let onKnob = within(knob - 0.028, 0.003);
  let rose = within(knob - 0.04, 0.003);
  let keyhole =
    within(boxAway(vec2f(x - side * 0.3, y - 0.9), vec2f(0.004, 0.012)), 0.002);

  let tint = unitOf(mix32(word));
  let cream = mix(vec3f(0.5, 0.46, 0.36), vec3f(0.44, 0.36, 0.22), tint * tint);
  let odd = unitOf(mix32(word ^ 0x33u)) > 0.93;
  let paint = select(cream, vec3f(0.16, 0.02, 0.02), odd);
  let brushed = fbm(vec2f(s.uv.x * 90.0, s.uv.y * 4.0), 0x92u, 2);
  let grime =
    1.0 - 0.35 * within(knob - 0.14, 0.12) * fbm(s.uv * 30.0, word, 2);
  let door = paint * (0.9 + 0.12 * brushed) * (1.0 - 0.18 * sunk) * grime;
  let brass = vec3f(0.5, 0.33, 0.08);

  let gap = onLeaf * within(y - 0.014, 0.003);
  let under = underDoor(wall, slot, s.time);
  var albedo = mix(paper, board, skirting);
  albedo = mix(albedo, cream * 0.92, onCasing);
  albedo = mix(albedo, door, onLeaf);
  albedo = mix(albedo, brass * 0.8, rose * onLeaf);
  albedo = mix(albedo, brass, onKnob);
  albedo = mix(albedo, vec3f(0.004), max(keyhole, gap));
  let emission = under * (2.2 * gap + 0.9 * keyhole);
  let gloss = mix(mix(0.06, 0.45, max(onCasing, skirting)), 0.8, onKnob);
  let height =
    0.6 * onCasing
      + 0.3 * skirting
      - 0.5 * onLeaf * (1.0 + sunk)
      + 2.0 * onKnob
      + 0.02 * brushed * onCasing
      + 0.03 * stripe;
  return
    embossed(s, Material(albedo, emission, gloss, vec3f(0.0)), height, 0.02);
}

/// Light from under door \`door\`, by nearestDoor, of the room's wall \`wall\`, as
/// the floor \`away\` metres from that wall takes it.
fn spilledFrom(s: Surf, wall: u32, door: vec2f, away: f32) -> vec3f {
  let fan = within(abs(door.y) - 0.34 - 0.25 * away, 0.08 + 0.3 * away);
  return underDoor(sideWord(s, wall), door.x, s.time) * fan * exp(-away * 5.0);
}

/// Light from under the doors of the room's walls, as the floor takes it.
fn spilled(s: Surf) -> vec3f {
  let toSide = toSides(s);
  let past = any(s.square != vec2i(0));
  var sum = vec3f(0.0);
  for (var side = 0u; side < 4u; side++) {
    if (toSide[side] < 1.2) {
      let along = select(s.p.x, s.p.z, (side & 1u) == 0u);
      let door = nearestDoor(along);
      if (halfStands(s, side, u32(2.0 * (along - door.y) > ROOM.x))) {
        sum += spilledFrom(s, side, door, toSide[side]);
      }
    }
    // The four corners, too, are numbered 0 to 3.
    let away = toSlant(s, s.square, side);
    if (away < 1.2 && slantStands(s, side)) {
      let corner = select(side, side ^ 2u, past);
      let door = nearestDoor(0.5 * ROOM.x + alongSlant(s.p.xz, side));
      sum += spilledFrom(s, 4u + corner, door, away);
    }
  }
  return sum;
}

fn parquet(s: Surf) -> Material {
  let block = herringbone(s.uv, 0.09, 5, 0x93u);
  let grain = figure(block.at, 0x94u);
  let oak =
    mix(
      vec3f(0.1, 0.045, 0.018),
      vec3f(0.2, 0.1, 0.04),
      block.word,
    ) * (0.6 + 0.6 * grain);
  let joint = smoothstep(0.0, 0.003, block.edge);
  let worn = fbm(s.uv * 0.6, 0x95u, 3);
  let floor =
    Material(
      oak * mix(0.35, 1.0, joint),
      oak * spilled(s) * 1.6,
      (0.3 + 0.4 * worn) * joint,
      vec3f(0.0),
    );
  return
    embossed(
      s,
      floor,
      joint + 0.15 * grain + 2.0 * fbm(s.uv * 1.2, 0x96u, 2),
      0.0008,
    );
}

fn rosed(s: Surf) -> Material {
  let off = fromLamp(s, 1);
  let r = length(off);
  let turn = atan2(off.y, off.x);
  let petals = 0.5 + 0.5 * cos(turn * 12.0);
  let rose = within(r - 0.42 - 0.04 * petals, 0.01);
  let rings =
    rose * (0.5 + 0.5 * cos(r * 75.0)) + rose
      * 0.6
      * petals
      * smoothstep(0.2, 0.4, r);
  let coving = within(toNearestSide(s) - 0.1, 0.08);
  let white = plaster(s, vec3f(0.5, 0.47, 0.4)) * (1.0 - 0.45 * damp(s));
  let dome = within(r - 0.17, 0.006);
  let frosted = 0.75 + 0.25 * sqrt(max(1.0 - r * r / 0.03, 0.0));
  let glow = lamps().colour * (3.2 * dome * frosted * burning(s, lamps()));
  let albedo = mix(white, vec3f(0.55, 0.5, 0.4), dome);
  let lip = band(r, 0.18, 0.012);
  let ceiling =
    Material(
      mix(albedo, vec3f(0.4, 0.27, 0.08), lip),
      glow,
      0.6 * lip,
      vec3f(0.0),
    );
  return embossed(s, ceiling, rings + 1.5 * coving - 2.0 * dome, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return doored(s);
    }
    case FLOOR, OWNED: {
      return parquet(s);
    }
    case CEILING: {
      return rosed(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.46, 0.42, 0.33)), 0.4);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,C.f,w.f,f.f,b.f,D),ee={name:"Hallway",air:(0,o.s)((0,o.L)(1314312)),pillar:.016,dark:.1,sound:{footing:"wood",hum:0,air:.05,echo:.7},decor:[{thing:"mirror",perRoom:.4},{thing:"radiator",perRoom:.4},{thing:"rug",perRoom:.6},{thing:"wall-clock",perRoom:.2},{thing:"socket",perRoom:.5},{thing:"potted-plant",perRoom:.2}],shader:{...J,needs:[...J.needs,(0,v.f)("hallway",{lamp:[4.4,3.2,1.8],ambient:[.01,.008,.006],grid:1,panel:[.34,.34],stutter:.06,visibility:45,exposure:1,glow:.16,fringe:.004,vignette:.4,noise:.016})]}},et=(0,y.K)("cube/entities/theme/dwelling/kitchen/config/kitchen",`
const TILE = 0.15;

fn splashback(s: Surf) -> Material {
  let y = s.p.y;
  let at = vec2f(s.uv.x, y);
  let tile = tiling(at, TILE, 0.007, 0xb0u);
  let q = repeated(at, vec2f(TILE));
  let row = floor(y / TILE);
  let tiled = within(y - 9.0 * TILE, 0.002);

  let fruit = within(length(q + vec2f(0.0, 0.008)) - 0.036, 0.003);
  let dimple = within(length(q - vec2f(0.012, 0.004)) - 0.004, 0.003);
  let leaf =
    within(
      length((q - vec2f(0.02, 0.04)) * mat2x2f(0.7, 0.7, -1.6, 1.6)) - 0.022,
      0.003,
    );
  let picture = step(0.9, tile.y) * step(row, 7.5);
  let glaze =
    mix(vec3f(0.5, 0.45, 0.33), vec3f(0.46, 0.4, 0.27), fract(tile.y * 7.0));
  var face = glaze;
  face = mix(face, vec3f(0.5, 0.19, 0.02), fruit * picture);
  face = mix(face, vec3f(0.3, 0.09, 0.01), dimple * picture);
  face = mix(face, vec3f(0.08, 0.2, 0.04), leaf * picture);
  face = mix(face, vec3f(0.22, 0.09, 0.025), step(7.5, row));
  let grime = fbm(at * vec2f(9.0, 1.2), s.seed ^ 0xb1u, 3);
  let grout = vec3f(0.13, 0.11, 0.08) * (0.5 + 0.8 * grime);
  let tiles = mix(grout, face * (0.92 + 0.1 * grime), tile.x);
  let pillow = tile.x * (1.0 - 22.0 * dot(q, q) / TILE);

  let chip = worley(s.uv * 55.0, 0xb2u);
  let bump = within(chip.x - 0.22, 0.2) * step(0.45, chip.y);
  let grease =
    smoothstep(1.5, ROOM.y, y) * fbm(
      vec2f(s.uv.x * 2.5, y * 0.8),
      s.seed ^ 0xb3u,
      4,
    );
  let run =
    smoothstep(
      0.62,
      0.7,
      fbm(vec2f(s.uv.x * 14.0, y * 0.7), s.seed ^ 0xb4u, 3),
    ) * grease;
  let mustard =
    plaster(s, vec3f(0.44, 0.29, 0.055))
      * (1.0 - 0.45 * grease)
      * (1.0 - 0.3 * run);

  let wall =
    Material(
      mix(mustard, tiles, tiled),
      vec3f(0.0),
      mix(0.12 + 0.5 * grease, 0.8 * tile.x, tiled),
      vec3f(0.0),
    );
  return
    embossed(s, wall, mix(0.25 * bump + 0.1 * run, 0.5 + pillow, tiled), 0.004);
}

fn vinyl(s: Surf) -> Material {
  let size = 0.3;
  let q = repeated(s.uv, vec2f(size));
  let r = length(q);
  let roundel = within(r - 0.105, 0.003);
  let ring = band(r, 0.085, 0.014);
  let core = within(r - 0.04, 0.003);
  let corner = abs(abs(q.x) - 0.15) + abs(abs(q.y) - 0.15);
  let lozenge = within(corner - 0.05, 0.003);
  var sheet = vec3f(0.1, 0.042, 0.016);
  sheet = mix(sheet, vec3f(0.3, 0.1, 0.016), roundel);
  sheet = mix(sheet, vec3f(0.36, 0.28, 0.13), ring);
  sheet = mix(sheet, vec3f(0.1, 0.042, 0.016), core);
  sheet = mix(sheet, vec3f(0.1, 0.1, 0.03), lozenge);
  let trodden = smoothstep(0.35, 0.75, fbm(s.uv * 0.55, 0xb5u, 3));
  let scratch =
    fbm(vec2f(s.uv.x * 3.0 + s.uv.y * 2.0, s.uv.y * 60.0), 0xb6u, 2);
  let worn = mix(sheet, vec3f(0.3, 0.22, 0.13), 0.45 * trodden * scratch);
  let floor =
    polished(
      worn * (0.85 + 0.2 * valueNoise(s.uv * 170.0, 0xb7u)),
      0.6 - 0.35 * trodden,
    );
  let stipple = valueNoise(s.uv * 320.0, 0xb8u);
  return
    embossed(
      s,
      floor,
      0.03 * stipple + 0.2 * (roundel - ring) + 2.0 * fbm(s.uv * 1.4, 0xb9u, 2),
      0.0008,
    );
}

fn foamTiles(s: Surf) -> Material {
  let size = 0.3;
  let q = repeated(s.uv, vec2f(size));
  let edge = 0.15 - max(abs(q.x), abs(q.y));
  let bevel = smoothstep(0.0, 0.02, edge);
  let star = 0.5 + 0.5 * cos(atan2(q.y, q.x) * 8.0);
  let pressed =
    within(length(q) - 0.06 - 0.03 * star, 0.006) + band(
      max(abs(q.x), abs(q.y)),
      0.115,
      0.008,
    );
  let beads = worley(s.uv * 190.0, 0xbau).x;
  let nicotine = 0.7 + 0.3 * fbm(s.uv * 1.1, s.seed ^ 0xbbu, 3);
  let foam =
    vec3f(0.5, 0.47 * nicotine, 0.36 * nicotine * nicotine)
      * (0.9 + 0.12 * beads)
      * (1.0 - 0.5 * damp(s));

  let off = fromLamp(s, 2);
  let r = length(off);
  let tube = band(r, 0.15, 0.03);
  let fitting = within(r - 0.06, 0.004);
  let on = burning(s, lamps());
  let ends = 0.75 + 0.25 * smoothstep(0.0, 0.5, abs(atan2(off.y, off.x)));
  let glow =
    lamps().colour * (7.0 * tube * ends * on) + vec3f(0.5, 0.12, 0.1)
      * tube
      * (1.0 - ends)
      * 4.0
      * on;
  var albedo =
    mix(foam * mix(0.5, 1.0, bevel), vec3f(0.5, 0.48, 0.42), fitting);
  albedo = mix(albedo, vec3f(0.55), tube);
  return
    embossed(
      s,
      glowing(albedo, glow),
      bevel + 0.3 * pressed + 0.1 * beads + 2.0 * fitting + 1.5 * tube,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return splashback(s);
    }
    case FLOOR, OWNED: {
      return vinyl(s);
    }
    case CEILING: {
      return foamTiles(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.44, 0.29, 0.055)), 0.45);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,D),ea={name:"Kitchen",air:(0,o.s)((0,o.L)(1184264)),pillar:.016,dark:.08,sound:{footing:"tile",hum:100,air:.2,echo:.6},decor:[{thing:"wall-clock",perRoom:.5},{thing:"socket",perRoom:1},{thing:"bin",perRoom:.4},{thing:"radiator",perRoom:.3},{thing:"window",perRoom:.3},{thing:"curtain",perRoom:.3},{thing:"vent",perRoom:.4},{thing:"pipe",perRoom:.3}],shader:{...et,needs:[...et.needs,(0,v.f)("kitchen",{lamp:[1.3,1.5,1.12],ambient:[.008,.01,.007],grid:2,panel:[.34,.34],stutter:.22,visibility:42,exposure:1,glow:.14,fringe:.005,vignette:.36,noise:.018})]}},er=(0,y.K)("cube/entities/theme/dwelling/laundry/config/laundry",`
fn blockwork(s: Surf) -> Material {
  let y = s.p.y;
  let course = floor(y / 0.2);
  let at = vec2f(s.uv.x / 0.4 + 0.5 * fract(course * 0.5) * 2.0, y / 0.2);
  let f = fract(at);
  let edge = min(min(f.x, 1.0 - f.x) * 0.4, min(f.y, 1.0 - f.y) * 0.2);
  let face = smoothstep(0.004, 0.012, edge);
  let word = unitOf(cellHash(vec2i(floor(at)), 0xe0u));
  let pit = worley(s.uv * 130.0, 0xe1u);
  let pore = within(pit.x - 0.25, 0.1) * step(0.5, pit.y);
  let low = within(y - 1.1, 0.004);
  let coat =
    mix(
      vec3f(0.48, 0.44, 0.33),
      vec3f(0.07, 0.15, 0.2),
      low,
    ) * (0.92 + 0.12 * word);
  let salt =
    (1.0 - smoothstep(0.0, 0.45, y)) * smoothstep(
      0.45,
      0.75,
      fbm(s.uv * vec2f(3.0, 6.0), s.seed ^ 0xe2u, 4),
    );
  let weep =
    smoothstep(0.66, 0.74, fbm(vec2f(s.uv.x * 9.0, y * 0.5), s.seed ^ 0xe3u, 3))
      * smoothstep(ROOM.y, 0.3, y)
      * step(0.5, unitOf(wallWord(s)));
  var albedo = coat * (1.0 - 0.45 * pore) * mix(0.7, 1.0, face);
  albedo = mix(albedo, vec3f(0.5, 0.5, 0.47), 0.8 * salt);
  albedo = mix(albedo, vec3f(0.2, 0.08, 0.025), 0.6 * weep);
  let wall = polished(albedo, (0.45 - 0.3 * pore) * (1.0 - salt) * face);
  return embossed(s, wall, face - 0.25 * pore + 0.3 * salt * pit.x, 0.005);
}

fn floorPaint(s: Surf) -> Material {
  let wear = fbm(s.uv * 0.45, 0xe4u, 4) + 0.12 * fbm(s.uv * 9.0, 0xe5u, 3);
  let bare = smoothstep(0.66, 0.72, wear);
  let grit = worley(s.uv * 60.0, 0xe6u);
  let slab =
    vec3f(0.17, 0.165, 0.15)
      * (0.8 + 0.25 * grit.y)
      * (0.85 + 0.2 * fbm(s.uv * 2.0, 0xe7u, 3));
  let red = vec3f(0.2, 0.04, 0.026) * (0.85 + 0.2 * fbm(s.uv * 30.0, 0xe8u, 2));
  let vein = abs(fbm(s.uv * 0.7, 0xe9u, 4) - 0.5);
  let crack =
    within(vein - 0.0015, 0.002) * smoothstep(
      0.45,
      0.6,
      fbm(s.uv * 0.25, 0xe9u + 9u, 2),
    );
  let joint = 1.0 - tiling(s.uv, 2.5, 0.012, 0xeau).x;
  let wet = smoothstep(0.55, 0.7, fbm(s.uv * 0.8, s.seed ^ 0xebu, 3));
  var albedo = mix(red, slab, bare);
  albedo = mix(albedo, vec3f(0.03, 0.028, 0.025), max(crack, joint));
  albedo *= 1.0 - 0.4 * wet;
  let floor =
    polished(
      albedo,
      mix(mix(0.5, 0.12, bare), 0.9, wet) * (1.0 - max(crack, joint)),
    );
  return
    embossed(
      s,
      floor,
      (0.4 * bare * grit.x
        - 0.5 * bare
        - 2.0 * max(crack, joint)) * (1.0 - wet),
      0.002,
    );
}

fn joisted(s: Surf) -> Material {
  let pitch = 0.4;
  let across = (fract(s.uv.x / pitch) - 0.5) * pitch;
  let joist = within(abs(across) - 0.024, 0.004);
  let plank = boards(s.uv.yx, 0.14, 2.6, 0xecu);
  let deck =
    vec3f(0.07, 0.045, 0.025)
      * (0.5 + 0.7 * figure(plank.at, 0xedu))
      * smoothstep(0.0, 0.006, plank.edge);
  let pine =
    vec3f(0.3, 0.2, 0.09) * (0.55 + 0.6 * figure(
      vec2f(s.uv.y, across * 3.0),
      0xeeu,
    ));
  let pipe = band(fract(s.uv.y / 2.5) * 2.5, 0.9, 0.028);
  let flex =
    band(fract(s.uv.y / 2.5) * 2.5 + 0.03 * sin(s.uv.x * 2.4), 1.7, 0.012);
  let copper =
    vec3f(0.36, 0.14, 0.05) * (0.7 + 0.5 * fbm(
      s.uv * vec2f(4.0, 60.0),
      0xefu,
      2,
    ));

  let off = fromLamp(s, 2);
  let tube = within(boxAway(off, vec2f(0.02, 0.6)), 0.004);
  let batten = within(boxAway(off, vec2f(0.045, 0.66)), 0.004);
  let glow = lamps().colour * (9.0 * tube * burning(s, lamps()));
  var albedo = mix(deck, pine, joist);
  albedo = mix(albedo, copper, pipe);
  albedo = mix(albedo, vec3f(0.42, 0.42, 0.4), flex);
  albedo = mix(albedo, vec3f(0.5, 0.5, 0.47), batten);
  let ceiling = Material(albedo, glow, 0.6 * pipe + 0.4 * batten, vec3f(0.0));
  return
    embossed(
      s,
      ceiling,
      2.5 * joist + 3.5 * pipe + 3.0 * flex + 4.0 * batten + 1.0 * tube,
      0.03,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return blockwork(s);
    }
    case FLOOR, OWNED: {
      return floorPaint(s);
    }
    case CEILING: {
      return joisted(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.07, 0.15, 0.2) * (0.85 + 0.2 * fbm(s.uv * 12.0, 0xe1u, 2)),
          0.4,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,D),es={name:"Laundry",air:(0,o.s)((0,o.L)(856080)),pillar:.02,dark:.15,sound:{footing:"concrete",hum:100,air:.55,echo:1.3},decor:[{thing:"pipe",perRoom:1.2},{thing:"drain",perRoom:.6},{thing:"tank",perRoom:.3},{thing:"cardboard-box",perRoom:.5},{thing:"bin",perRoom:.3},{thing:"socket",perRoom:.6},{thing:"ladder",perRoom:.15},{thing:"vent",perRoom:.5}],shader:{...er,needs:[...er.needs,(0,v.f)("laundry",{lamp:[1.5,1.66,1.6],ambient:[.006,.008,.008],grid:2,panel:[.06,1.2],stutter:.2,visibility:36,exposure:1,glow:.16,fringe:.005,vignette:.42,noise:.02})]}},el=(0,y.K)("cube/entities/theme/dwelling/nursery/config/nursery",`
/// The moonlight of a landing somewhere, standing in for the big light.
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.2, 0.3, 0.6),
      vec3f(0.003, 0.005, 0.011),
      1,
      vec2f(0.26),
      0.0,
    );
}

/// A five-pointed star's edge: negative inside one \`size\` across at \`q\`.
fn starAway(q: vec2f, size: f32) -> f32 {
  let spoke = abs(cos(atan2(q.x, q.y) * 2.5));
  return length(q) - size * (0.42 + 0.58 * spoke * spoke * spoke);
}

/// A crescent's edge: negative inside one \`size\` across at \`q\`.
fn moonAway(q: vec2f, size: f32) -> f32 {
  return
    max(
      length(q) - size,
      size * 0.85 - length(q - vec2f(size * 0.45, size * 0.2)),
    );
}

/// What the turning lamp with word \`word\` throws along \`out\`, from itself
/// to the point: a star or a moon to each patch of its shade, each its own
/// colour, none straight beneath it.
fn thrown(out: vec3f, word: u32, time: f32) -> vec3f {
  let d = normalize(out);
  let around = atan2(d.z, d.x) / 6.2831853 + time * 0.012 + unitOf(word);
  let down = acos(clamp(-d.y, -1.0, 1.0)) / 1.5707963;
  let p = vec2f(around * 26.0, down * 10.0);
  let cell = vec2i(wrapped(i32(floor(p.x)), 26), i32(floor(p.y)));
  let roll = cellHash(cell, 0xf0u);
  let q =
    fract(p) - 0.5 - 0.3 * (vec2f(unitOf(roll), unitOf(mix32(roll))) - 0.5);
  let kind = unitOf(mix32(roll ^ 0x9u));
  let shape = select(starAway(q, 0.24), moonAway(q, 0.19), kind > 0.8);
  let hue = unitOf(mix32(roll ^ 0x5u));
  let warm = mix(vec3f(1.0, 0.72, 0.25), vec3f(1.0, 0.35, 0.5), step(0.6, hue));
  let colour = mix(warm, vec3f(0.3, 0.75, 1.0), step(0.85, hue));
  return
    colour
      * within(shape, 0.05)
      * step(kind, 0.92)
      * step(0.3, kind)
      * smoothstep(0.12, 0.3, down)
      * (1.0 - smoothstep(0.86, 0.97, down));
}

/// The point lit by the turning lamps of its room and the eight around it,
/// through what is open, as the kit's panels would light it.
fn nightLight(s: Surf, normal: vec3f) -> vec3f {
  let at = inRoom(s);
  var sum = vec3f(0.0);
  for (var south = -1; south <= 1; south++) {
    for (var east = -1; east <= 1; east++) {
      let by = vec2i(east, south);
      let level = lampLevel(s, by, 0.0);
      if (level <= 0.0) {
        continue;
      }
      let lamp =
        vec3f(
          (f32(east) + 0.5) * ROOM.x,
          ROOM.y - 0.1,
          (f32(south) + 0.5) * ROOM.z,
        );
      let to = lamp - at;
      let h2 = dot(to.xz, to.xz);
      let span = 1.0 - h2 * h2 / (ROOM.x * ROOM.x * ROOM.x * ROOM.x);
      if (span <= 0.0 || !reaches(s, by, to.xz, NO_CORNER)) {
        continue;
      }
      let place = placeOf(s, by);
      let word = hashOf(place.x | (place.y << 8u), 0xf1u);
      let d2 = dot(to, to);
      let facing = max(dot(normal, to / sqrt(d2)), 0.0);
      sum +=
        thrown(-to, word, s.time) * (level
          * span
          * span
          * (0.3 + 0.7 * facing)
          / (1.0 + 0.15 * d2));
    }
  }
  return sum;
}

fn starPaper(s: Surf) -> Material {
  let y = s.p.y;
  let cell = halfDrop(s.uv, vec2f(0.3, 0.3), 0xf2u);
  let turned =
    cell.xy * mat2x2f(
      cos(cell.z * 6.0),
      sin(cell.z * 6.0),
      -sin(cell.z * 6.0),
      cos(cell.z * 6.0),
    );
  let motif =
    within(
      select(starAway(turned, 0.05), moonAway(turned, 0.045), cell.z > 0.7),
      0.004,
    );
  let dotted = within(length(abs(cell.xy) - vec2f(0.15)) - 0.008, 0.004);
  var paper = plaster(s, vec3f(0.09, 0.15, 0.3));
  paper = mix(paper, vec3f(0.5, 0.42, 0.2), motif);
  paper = mix(paper, vec3f(0.4, 0.42, 0.45), dotted);

  let pitch = 0.2;
  let flag = floor(s.uv.x / pitch);
  let fx = fract(s.uv.x / pitch) - 0.5;
  let sag = 1.5 + 0.035 * cos(s.uv.x * 2.5132741);
  let hang = sag - y;
  let pennant =
    within(max(-hang, abs(fx) * 0.36 - (0.17 - hang) * 0.5), 0.004) * step(
      hang,
      0.17,
    );
  let string = band(y, sag + 0.004, 0.006);
  let dye = unitOf(cellHash(vec2i(i32(flag), 0), 0xf3u));
  let cloth =
    mix(
      mix(vec3f(0.45, 0.06, 0.05), vec3f(0.5, 0.36, 0.05), step(0.25, dye)),
      mix(vec3f(0.07, 0.3, 0.12), vec3f(0.42, 0.42, 0.4), step(0.75, dye)),
      step(0.5, dye),
    );
  paper = mix(paper, cloth, pennant);
  paper = mix(paper, vec3f(0.4, 0.38, 0.3), string);

  let width = 0.1;
  let groove =
    within(
      min(fract(s.uv.x / width), 1.0 - fract(s.uv.x / width)) * width - 0.003,
      0.003,
    );
  let dado = within(y - 0.86, 0.003);
  let cap = band(y, 0.88, 0.05);
  let wainscot =
    vec3f(0.42, 0.43, 0.42)
      * (1.0 - 0.6 * groove)
      * (0.9 + 0.1 * fbm(s.uv * vec2f(60.0, 3.0), 0xf4u, 2));
  let scribble =
    smoothstep(0.71, 0.73, fbm(s.uv * vec2f(5.0, 22.0), s.seed ^ 0xf5u, 4))
      * step(y, 0.8)
      * step(0.3, y);
  var albedo =
    mix(
      paper,
      mix(wainscot, vec3f(0.5, 0.1, 0.25), 0.7 * scribble),
      max(dado, cap),
    );
  let wall = polished(albedo, 0.05 + 0.35 * max(dado, cap));
  return
    embossed(
      s,
      wall,
      max(dado, cap) * (1.0 - groove) + cap + 0.2 * pennant,
      0.004,
    );
}

fn roadRug(s: Surf) -> Material {
  let size = 2.5;
  let q = (fract(s.uv / size) - 0.5) * size;
  let toEdge = vec2f(size * 0.5) - abs(q);
  let near = min(toEdge.x, toEdge.y);
  let far = max(toEdge.x, toEdge.y);
  let road = within(near - 0.2, 0.006);
  let dash =
    band(near, 0.0, 0.016) * step(0.5, fract(far / 0.24)) * step(0.3, far);
  let kerb = band(near, 0.2, 0.02);
  let island = within(length(toEdge) - 0.1, 0.006);
  let zebra =
    step(0.26, far) * step(far, 0.44) * step(0.5, fract(near / 0.08)) * road;

  let lot = 0.42;
  let cell = floor(q / lot + 0.5);
  let w = q - cell * lot;
  let roll = cellHash(vec2i(cell) + vec2i(floor(s.uv / size)) * 7, 0xf6u);
  let what = unitOf(roll);
  let tint = unitOf(mix32(roll));
  let body = within(boxAway(w + vec2f(0.0, 0.04), vec2f(0.09, 0.06)), 0.004);
  let roof = within(max(abs(w.x) * 0.8 + w.y - 0.1, 0.02 - w.y), 0.004);
  let door = within(boxAway(w + vec2f(0.0, 0.07), vec2f(0.018, 0.03)), 0.003);
  let pond = within(length(w * vec2f(1.0, 1.5)) - 0.12, 0.006);
  let tree = within(length(w) - 0.06, 0.006);
  var lawn = vec3f(0.045, 0.2, 0.05) * (0.85 + 0.3 * fbm(s.uv * 3.0, 0xf7u, 2));
  if (what < 0.4) {
    lawn =
      mix(
        lawn,
        mix(vec3f(0.5, 0.4, 0.1), vec3f(0.42, 0.42, 0.4), step(0.5, tint)),
        body,
      );
    lawn = mix(lawn, vec3f(0.4, 0.05, 0.04), roof);
    lawn = mix(lawn, vec3f(0.05, 0.03, 0.02), door);
  } else if (what < 0.6) {
    lawn = mix(lawn, vec3f(0.02, 0.1, 0.03), tree);
  } else if (what < 0.7) {
    lawn = mix(lawn, vec3f(0.06, 0.2, 0.45), pond);
  }
  var rug = mix(lawn, vec3f(0.1, 0.1, 0.11), road);
  rug = mix(rug, vec3f(0.45, 0.45, 0.42), max(dash, zebra));
  rug = mix(rug, vec3f(0.4, 0.33, 0.06), kerb * (1.0 - road));
  rug = mix(rug, vec3f(0.06, 0.24, 0.06), island);
  let pile = valueNoise(s.uv * 240.0, 0xf8u);
  return embossed(s, matte(carpet(s, rug) * 1.5), pile, 0.0015);
}

fn starred(s: Surf) -> Material {
  let stuck = worley(s.uv * 4.2, 0xf9u);
  let cell = halfDrop(s.uv, vec2f(0.37, 0.41), 0xfau);
  let sticker =
    within(
      starAway(
        cell.xy * mat2x2f(
          cos(cell.z * 9.0),
          sin(cell.z * 9.0),
          -sin(cell.z * 9.0),
          cos(cell.z * 9.0),
        ),
        0.02 + 0.03 * cell.z,
      ),
      0.004,
    )
      * step(0.45, cell.z)
      * step(0.25, stuck.x);
  let fade = 0.5 + 0.5 * sin(s.time * 0.05 + cell.z * 40.0);
  let white = plaster(s, vec3f(0.42, 0.43, 0.46)) * (1.0 - 0.4 * damp(s));
  let off = fromLamp(s, 1);
  let r = length(off);
  let turn = atan2(off.y, off.x) + s.time * 0.075;
  let dome = within(r - 0.13, 0.005);
  let hole = step(0.6, fract(turn * 2.5464791)) * band(r, 0.07, 0.04);
  let base = band(r, 0.14, 0.02);
  let glow =
    vec3f(1.0, 0.72, 0.3) * (dome
      * (0.5 + 5.0 * hole)
      * burning(s, lamps())) + vec3f(0.25, 1.0, 0.4)
      * (0.1 + 0.07 * fade)
      * sticker;
  var albedo = mix(white, vec3f(0.42, 0.5, 0.3), sticker);
  albedo = mix(albedo, vec3f(0.08, 0.1, 0.25), dome);
  albedo = mix(albedo, vec3f(0.4, 0.4, 0.42), base);
  return
    embossed(
      s,
      glowing(albedo, glow),
      0.3 * sticker + 2.0 * base - 1.0 * dome,
      0.004,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return starPaper(s);
    }
    case FLOOR, OWNED: {
      return roadRug(s);
    }
    case CEILING: {
      return starred(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.42, 0.43, 0.42)), 0.4);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  let normal = normalize(s.normal + m.relief);
  let lit = roomLight(s, m, lamps()) + m.albedo * nightLight(s, normal) * 1.5;
  return haze(lit, s, AIR, 30.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.3, 0.005) * 1.25;
  let night = tonemap(seen) * vec3f(0.92, 0.98, 1.08);
  return night * vignette(l, 0.5) + grain(l) * 0.028;
}
`,i.f,w.f,f.f,b.f,h.f,d.f,D,u.f),eo=(0,o.s)((0,o.L)(132107)),ei=(0,y.K)("cube/entities/theme/dwelling/remembered/config/remembered",`
/// How far a pattern has slid at \`uv\` by now, in metres: slowly, and never
/// the same way twice in a row.
fn drift(uv: vec2f, time: f32) -> vec2f {
  let t = time * 0.02;
  return
    0.16 * (vec2f(
      fbm(uv * 0.9 + vec2f(t, -t), 0x160u, 3),
      fbm(uv * 0.9 + vec2f(-t, t * 0.7), 0x161u, 3),
    ) - 0.5);
}

/// The colour a room says its paper was.
fn recalled(seed: u32) -> vec3f {
  let roll = unitOf(mix32(seed ^ 0x162u));
  let rose = vec3f(0.42, 0.22, 0.2);
  let sage = vec3f(0.24, 0.32, 0.2);
  let blue = vec3f(0.2, 0.27, 0.38);
  let ochre = vec3f(0.44, 0.33, 0.14);
  return
    mix(
      mix(rose, sage, smoothstep(0.2, 0.3, roll)),
      mix(blue, ochre, smoothstep(0.7, 0.8, roll)),
      smoothstep(0.45, 0.55, roll),
    );
}

fn unsure(s: Surf) -> Material {
  let y = s.p.y;
  let along = alongWall(s);
  let wall = wallWord(s);
  let slid = s.uv + drift(s.uv, s.time);
  let ground = recalled(s.seed);
  let hold =
    smoothstep(0.3, 0.7, fbm(s.uv * 0.5 + s.time * 0.01, s.seed ^ 0x163u, 3));

  let cell = halfDrop(slid, vec2f(0.36, 0.44), 0x164u);
  let r = length(cell.xy);
  let turn = atan2(cell.y, cell.x);
  let lobes = 3.0 + floor(cell.z * 4.0);
  let motif =
    within(
      r - 0.1 - 0.035 * cos(turn * lobes + s.time * 0.05),
      0.012 + 0.05 * (1.0 - hold),
    );
  let stripe = 0.5 + 0.5 * cos(slid.x * 52.0);
  var paper = ground * (0.9 + 0.12 * stripe * hold);
  paper =
    mix(
      paper,
      mix(ground * 0.45, vec3f(0.5, 0.44, 0.34), cell.z),
      motif * (0.35 + 0.65 * hold),
    );
  paper = plaster(s, paper);

  let half =
    vec2f(
      0.14 + 0.18 * unitOf(mix32(wall ^ 0x165u)),
      0.18 + 0.16 * unitOf(mix32(wall ^ 0x166u)),
    );
  let middle =
    vec2f(
      shortOfDoorway(1.0, half.x, unitOf(wall)),
      1.45 + 0.3 * unitOf(mix32(wall)),
    );
  let p = vec2f(along, y) - middle;
  let frame = boxAway(p, half);
  let glass = within(frame + 0.03, 0.004);
  let face =
    exp(
      -dot(p * vec2f(1.5, 1.0), p * vec2f(1.5, 1.0)) / (half.x * half.x * 0.45),
    );
  let shoulders =
    exp(
      -dot(
        (p + vec2f(0.0, half.y)) * vec2f(0.8, 1.6),
        (p + vec2f(0.0, half.y)) * vec2f(0.8, 1.6),
      ) / (half.x * half.x),
    );
  let photo =
    mix(
      vec3f(0.05, 0.045, 0.04),
      vec3f(0.4, 0.33, 0.27),
      clamp(face + 0.6 * shoulders, 0.0, 1.0),
    );
  let hung =
    step(unitOf(mix32(wall ^ 0x167u)), 0.75) * f32(
      fitsWall(s, middle.x, half.x),
    );
  paper = mix(paper, vec3f(0.1, 0.06, 0.03), within(frame, 0.004) * hung);
  paper = mix(paper, photo, glass * hung);

  let size =
    vec2f(
      0.25 + 0.4 * unitOf(mix32(wall ^ 0x169u)),
      1.1 + 1.1 * unitOf(mix32(wall ^ 0x16au)),
    );
  let entry = shortOfDoorway(0.8, size.x, unitOf(mix32(wall ^ 0x168u)));
  let q = vec2f(along - entry, y);
  let leaf = boxAway(q, size);
  let doorway =
    within(leaf, 0.004)
      * step(0.35, unitOf(mix32(wall ^ 0x16bu)))
      * f32(fitsWall(s, entry, size.x));
  let knobAt =
    vec2f(
      (unitOf(mix32(wall ^ 0x16cu)) - 0.5) * 1.6 * size.x,
      size.y * unitOf(mix32(wall ^ 0x16du)),
    );
  let knob = within(length(q - knobAt) - 0.03, 0.004) * doorway;
  paper =
    mix(
      paper,
      vec3f(0.44, 0.41, 0.34) * (0.92 + 0.08 * fbm(
        s.uv * vec2f(60.0, 3.0),
        0x16eu,
        2,
      )),
      doorway * (1.0 - glass * hung),
    );
  paper = mix(paper, vec3f(0.45, 0.32, 0.1), knob);

  let skirt =
    0.06 + 0.42 * fbm(
      vec2f(s.uv.x * 0.5 + s.time * 0.004, 0.3),
      s.seed ^ 0x16fu,
      3,
    );
  let skirting = within(y - skirt, 0.004);
  let albedo = mix(paper, vec3f(0.42, 0.39, 0.33), skirting);
  let gloss =
    0.05 + 0.4 * max(skirting, doorway) + 0.5 * glass * hung + 0.4 * knob;
  let height =
    0.5 * skirting
      - 0.3 * doorway
      + 1.0 * knob
      + 0.5 * (within(frame, 0.004) - glass) * hung
      + 0.04 * motif * hold;
  return embossed(s, polished(albedo, min(gloss, 0.9)), height, 0.012);
}

fn halfCarpet(s: Surf) -> Material {
  let slid = s.uv + 2.0 * drift(s.uv * 0.5, s.time);
  let check = (fract(slid.x / 0.8) - 0.5) * (fract(slid.y / 0.8) - 0.5);
  let weave = smoothstep(-0.006, 0.006, check);
  let sure =
    smoothstep(0.35, 0.65, fbm(s.uv * 0.4 - s.time * 0.008, 0x170u, 3));
  let a = vec3f(0.2, 0.13, 0.08);
  let b = vec3f(0.32, 0.25, 0.16);
  let wool = mix(mix(a, b, 0.5), mix(a, b, weave), sure);
  let pile = valueNoise(s.uv * 240.0, 0x171u);
  return embossed(s, matte(carpet(s, wool) * 1.3), pile, 0.0015);
}

fn blank(s: Surf) -> Material {
  let stray =
    (vec2f(
      unitOf(s.seed ^ 0x172u),
      unitOf(mix32(s.seed ^ 0x173u)),
    ) - 0.5) * 1.4;
  let off = fromLamp(s, 1) - stray;
  let r = length(off);
  let size = 0.1 + 0.16 * unitOf(mix32(s.seed ^ 0x174u));
  let dome = within(r - size, 0.03);
  let glow = lamps().colour * (2.6 * dome * burning(s, lamps()));
  let white = plaster(s, vec3f(0.48, 0.45, 0.4)) * (1.0 - 0.3 * damp(s));
  return embossed(s, glowing(white, glow), -dome, 0.006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return unsure(s);
    }
    case FLOOR, OWNED: {
      return halfCarpet(s);
    }
    case CEILING: {
      return blank(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.42, 0.39, 0.33)), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,D),en={name:"Somebody’s house",air:(0,o.s)((0,o.L)(5917498)),pillar:.016,dark:.14,sound:{footing:"carpet",hum:0,air:.08,echo:.9},decor:[{thing:"armchair",perRoom:.4},{thing:"bed",perRoom:.3},{thing:"wall-clock",perRoom:.3},{thing:"tv",perRoom:.2},{thing:"floor-lamp",perRoom:.3},{thing:"mirror",perRoom:.3},{thing:"staircase",perRoom:.05}],shader:{...ei,needs:[...ei.needs,(0,v.f)("remembered",{lamp:[4.2,3.5,2.7],ambient:[.014,.012,.01],grid:1,panel:[.4,.4],stutter:.05,visibility:18,exposure:1.05,glow:.42,fringe:.014,vignette:.5,noise:.02})]}},ef=(0,y.K)("cube/entities/theme/edge/screen/lib/screen",`
/// Linear light, 0 to 1, as the display's own numbers.
fn shown(colour: vec3f) -> vec3f {
  return pow(clamp(colour, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
}

fn bayerPair(at: vec2u) -> u32 {
  let x = at.x & 1u;
  let y = at.y & 1u;
  return ((x ^ y) << 1u) | y;
}

/// The 8\xd78 ordered-dither threshold of screen cell \`at\`, in (0, 1).
fn bayer(at: vec2f) -> f32 {
  let cell = vec2u(at);
  let rank =
    (bayerPair(cell) << 4u)
      | (bayerPair(cell >> vec2u(1u)) << 2u)
      | bayerPair(cell >> vec2u(2u));
  return (f32(rank) + 0.5) / 64.0;
}

/// How sharply the scene's depth bends at a pixel, across \`reach\` pixels:
/// 0 on a flat face, 1 along a crease or a silhouette.
fn creaseAt(l: Lens, reach: f32) -> f32 {
  let apart = reach / l.size;
  let here = 1.0 / sceneAt(l.uv).a;
  let east = 1.0 / sceneAt(l.uv + vec2f(apart.x, 0.0)).a;
  let west = 1.0 / sceneAt(l.uv - vec2f(apart.x, 0.0)).a;
  let south = 1.0 / sceneAt(l.uv + vec2f(0.0, apart.y)).a;
  let north = 1.0 / sceneAt(l.uv - vec2f(0.0, apart.y)).a;
  let bend = abs(east + west - 2.0 * here) + abs(south + north - 2.0 * here);
  return smoothstep(0.004, 0.012, bend / max(here, 1e-6));
}

/// A picture tube's lines down the screen, \`count\` of them: 1 on a line's
/// middle, \`1 - depth\` between two.
fn scanned(l: Lens, count: f32, depth: f32) -> f32 {
  let wave = 0.5 + 0.5 * cos(l.uv.y * count * 6.2832);
  return 1.0 - depth * (1.0 - wave);
}
`,i.f,g.f),eu=(0,y.K)("cube/entities/theme/edge/clear-colour/config/clear-colour",`
const CLEAR = AIR;

fn lamps() -> Lamps {
  return Lamps(vec3f(1.0), vec3f(0.06), 1, vec2f(0.8, 0.8), 0.0);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL, FLOOR, OWNED, TRIM: {
      return matte(vec3f(0.5));
    }
    case CEILING: {
      return glowing(vec3f(0.5), lampGlow(s, lamps()) * 0.05);
    }
    default: {
      return stuff(s);
    }
  }
}

/// Everything is the clear colour, lighter or darker by the light on it and
/// by what is drawn on it, and is back to the plain colour a few rooms off.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let white = Material(vec3f(1.0), vec3f(0.0), 0.0, m.relief);
  let light = luma(roomLight(s, white, lamps()));
  let drawn = 0.4 + 1.2 * luma(m.albedo);
  // Each way a face can look is its own shade, so a corner shows as a step.
  let facing =
    1.0 + 0.16 * s.normal.y - 0.1 * abs(s.normal.x) + 0.04 * abs(s.normal.z);
  let shade =
    mix(0.5, 1.2, clamp(light * 0.75, 0.0, 1.0))
      * drawn
      * facing
      * cornerShade(s);
  let colour = CLEAR * shade + mix(CLEAR, vec3f(1.0), 0.6) * luma(m.emission);
  return mix(CLEAR, colour, exp(-s.far / 18.0));
}

fn themeLens(l: Lens) -> vec3f {
  let seen = shown(sceneAt(l.uv).rgb + glowAt(l.uv) * 0.3);
  return floor(seen * 28.0 + 0.5) / 28.0;
}
`,i.f,m.f,ef,b.f,h.f,g.f),ec=(0,o.s)((0,o.L)(6591981)),eh=(0,y.K)("cube/entities/theme/edge/pattern/lib/pattern",`
/// The pure colour at \`hue\` turns round the wheel: 0 red, a third green.
fn spectrum(hue: f32) -> vec3f {
  return
    clamp(
      abs(fract(hue + vec3f(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0,
      vec3f(0.0),
      vec3f(1.0),
    );
}

/// 1 on the lines of a square grid \`pitch\` metres apart, each \`width\`
/// metres wide and never thinner than a pixel, 0 between them; it fades out
/// where the grid is finer than the pixels showing it.
fn ruled(uv: vec2f, pitch: f32, width: f32) -> f32 {
  let at = uv / pitch;
  let pixel = fwidth(at);
  let off = abs(fract(at - 0.5) - 0.5);
  let half = max(vec2f(width * 0.5 / pitch), pixel * 0.6);
  let line = 1.0 - smoothstep(half, half + pixel, off);
  let fade = 1.0 - smoothstep(0.25, 0.6, max(pixel.x, pixel.y));
  return max(line.x, line.y) * fade;
}

/// 1 on one diagonal of every square of that grid, the line that makes two
/// triangles of it.
fn slashed(uv: vec2f, pitch: f32, width: f32) -> f32 {
  let at = uv / pitch;
  let across = (fract(at.x) - fract(at.y)) * 0.7071;
  let pixel = fwidth((at.x - at.y) * 0.7071);
  let half = max(width * 0.5 / pitch, pixel * 0.6);
  let fade = 1.0 - smoothstep(0.25, 0.6, pixel);
  return (1.0 - smoothstep(half, half + pixel, abs(across))) * fade;
}

/// A chequerboard of squares \`size\` metres across, 0 or 1, going to an even
/// grey where the squares are finer than a pixel.
fn chequer(uv: vec2f, size: f32) -> f32 {
  let at = uv / size;
  let pixel = max(fwidth(at), vec2f(1e-5));
  let wave = abs(fract(at * 0.5) - 0.5) * 2.0;
  let square = clamp((wave - 0.5) / pixel, vec2f(-0.5), vec2f(0.5)) * 2.0;
  let fade = 1.0 - smoothstep(0.5, 1.0, max(pixel.x, pixel.y));
  return 0.5 + 0.5 * square.x * square.y * fade;
}

/// Blocks \`size\` metres laid in running bond, every other course half a
/// block along: x the block's own number, 0 to 1, y the metres to its
/// nearest joint.
fn bonded(uv: vec2f, size: vec2f, salt: u32) -> vec2f {
  let row = floor(uv.y / size.y);
  let at =
    vec2f(uv.x / size.x + 0.5 * (row - 2.0 * floor(row * 0.5)), uv.y / size.y);
  let f = fract(at);
  let edge = min(f, 1.0 - f) * size;
  return vec2f(unitOf(cellHash(vec2i(floor(at)), salt)), min(edge.x, edge.y));
}

/// Metres across the floor a point is from the middle of its room.
fn fromMiddle(s: Surf) -> f32 {
  return length(s.p.xz - ROOM.xz * 0.5);
}
`,i.f,w.f),ed=(0,y.K)("cube/entities/theme/edge/cut-paper/config/cut-paper",`
const PAPERS =
  array<vec3f, 6>(
    vec3f(0.85, 0.73, 0.49),
    vec3f(0.71, 0.055, 0.022),
    vec3f(0.81, 0.39, 0.018),
    vec3f(0.006, 0.15, 0.17),
    vec3f(0.008, 0.013, 0.064),
    vec3f(0.85, 0.32, 0.34),
  );

/// How far on from a room's first paper each of its faces' is, in two rooms.
const SPREADS =
  array<array<u32, 5>, 2>(
    array<u32, 5>(0u, 2u, 3u, 5u, 1u),
    array<u32, 5>(0u, 1u, 3u, 4u, 2u),
  );

/// The room's paper for its face number \`face\`, 0 to 4: five different papers
/// of the six, so no two faces of a room run together.
fn paperOf(s: Surf, face: u32) -> vec3f {
  let roll = hashOf(s.seed, 0x57u);
  return PAPERS[(roll + SPREADS[(roll >> 6u) & 1u][face]) % 6u];
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      // The two walls that face each other across a room share a paper, and
      // so do all the slanted ones.
      let wall = wallOf(s);
      return matte(paperOf(s, select(3u - (wall & 1u), 4u, wall >= 4u)));
    }
    case FLOOR, OWNED: {
      return matte(paperOf(s, 0u));
    }
    case CEILING: {
      let disc = 1.0 - smoothstep(0.78, 0.8, fromMiddle(s));
      return matte(mix(paperOf(s, 1u), vec3f(0.97, 0.93, 0.8), disc));
    }
    case TRIM: {
      return matte(vec3f(0.012));
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return m.albedo + m.emission;
}

fn themeLens(l: Lens) -> vec3f {
  let ink = max(creaseAt(l, 1.0), creaseAt(l, 2.2));
  let page = mix(sceneAt(l.uv).rgb, vec3f(0.006, 0.006, 0.012), ink);
  return shown(page) * vignette(l, 0.12) + grain(l) * 0.012;
}
`,i.f,w.f,eh,ef,b.f,u.f,g.f),em=(0,o.s)((0,o.L)(0xeee3c8)),ep=(0,y.K)("cube/entities/theme/edge/depth-buffer/config/depth-buffer",`
fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL, FLOOR, OWNED, CEILING, TRIM: {
      return matte(vec3f(0.5));
    }
    default: {
      return stuff(s);
    }
  }
}

/// A point passes on only how bright it is, for the lens to mark what is
/// drawn on a face it would otherwise show as bare distance.
fn themeLight(s: Surf, m: Material) -> vec3f {
  return vec3f(luma(m.albedo) + luma(m.emission));
}

/// 1 on the contour at every \`every\` metres of distance \`far\`, a pixel or
/// two wide, fading where contours crowd.
fn contour(far: f32, every: f32) -> f32 {
  let at = far / every;
  let pixel = fwidth(at);
  let line =
    1.0 - smoothstep(pixel * 0.7, pixel * 1.5, abs(fract(at - 0.5) - 0.5));
  return line * (1.0 - smoothstep(0.2, 0.5, pixel));
}

fn themeLens(l: Lens) -> vec3f {
  let scene = sceneAt(l.uv);
  let near = exp(-scene.a / 7.0);
  let level = floor(near * 16.0 + 0.5) / 16.0;
  let drawn = clamp(0.55 + 0.9 * scene.r, 0.3, 1.1);
  var grey = level * drawn;
  // A contour is dark on what is near and light on what is far, so it shows on both.
  let line = max(0.45 * contour(scene.a, 1.0), contour(scene.a, 5.0));
  grey = mix(grey, select(0.0, 0.5, grey < 0.25), line);
  return
    mix(vec3f(0.0, 0.012, 0.03), vec3f(1.0, 0.98, 0.93), grey) * vignette(
      l,
      0.2,
    ) + grain(l) * 0.008;
}
`,i.f,m.f,b.f,u.f,g.f),ev=(0,y.K)("cube/entities/theme/edge/greybox/config/greybox",`
/// A measuring grid in \`tone\`: metre squares in two shades, ruled in
/// metres and quarters, a cross on every metre's corner.
fn measured(s: Surf, tone: vec3f, mark: vec3f) -> Material {
  let squares = mix(0.82, 1.0, chequer(s.uv, 1.0));
  let quarters = ruled(s.uv, 0.25, 0.004);
  let metres = ruled(s.uv, 1.0, 0.014);
  let corner = abs(fract(s.uv + 0.5) - 0.5);
  let cross =
    step(max(corner.x, corner.y), 0.09) * step(min(corner.x, corner.y), 0.012);
  let dust = 0.94 + 0.12 * fbm(s.uv * 1.7, s.seed, 3);
  var colour = tone * squares * dust;
  colour = mix(colour, tone * 1.25, 0.5 * quarters);
  colour = mix(colour, mark, max(metres * 0.85, cross));
  return polished(colour, 0.3);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      let orange = vec3f(0.62, 0.21, 0.035);
      // Every wall says how tall it is: a band at one metre, another at two.
      let rule = band(s.p.y, 1.0, 0.03) + band(s.p.y, 2.0, 0.03);
      let m = measured(s, orange, vec3f(0.9, 0.62, 0.36));
      return
        Material(
          mix(m.albedo, vec3f(0.07, 0.03, 0.01), rule),
          m.emission,
          m.gloss,
          m.relief,
        );
    }
    case FLOOR, OWNED: {
      return measured(s, vec3f(0.23, 0.235, 0.24), vec3f(0.5, 0.51, 0.52));
    }
    case CEILING: {
      let m = measured(s, vec3f(0.4, 0.4, 0.4), vec3f(0.62, 0.62, 0.62));
      return Material(m.albedo, lampGlow(s, lamps()), 0.0, m.relief);
    }
    case TRIM: {
      let stripe = step(0.5, fract((s.uv.x + s.uv.y) * 4.0));
      return
        polished(
          mix(vec3f(0.03, 0.03, 0.03), vec3f(0.75, 0.56, 0.04), stripe),
          0.3,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,eh,f.f,b.f,h.f),eg={name:"Greybox",air:(0,o.s)((0,o.L)(2763565)),pillar:.03,dark:0,sound:{footing:"concrete",hum:100,air:.05,echo:1.1},decor:[{thing:"crate",perRoom:.8},{thing:"mannequin",perRoom:.3},{thing:"traffic-cone",perRoom:.3},{thing:"ladder",perRoom:.15},{thing:"staircase",perRoom:.1}],shader:{...ev,needs:[...ev.needs,(0,v.f)("greybox",{lamp:[1.35,1.35,1.35],ambient:[.02,.02,.02],grid:2,panel:[1,1],stutter:0,visibility:60,exposure:1,glow:.1,fringe:.003,vignette:.3,noise:.01})]}},eb=(0,y.K)("cube/entities/theme/edge/home/lib/carpet",`
const NIGHT = vec3f(0.008, 0.01, 0.03);
const WOOL = vec3f(0.6, 0.48, 0.3);

// What a carpet's field is dyed: madder twice, since most were red.
const GROUNDS =
  array<vec3f, 6>(
    vec3f(0.3, 0.012, 0.01),
    vec3f(0.3, 0.012, 0.01),
    vec3f(0.13, 0.006, 0.014),
    vec3f(0.1, 0.03, 0.012),
    vec3f(0.008, 0.012, 0.06),
    vec3f(0.012, 0.06, 0.03),
  );

const DYES =
  array<vec3f, 5>(
    vec3f(0.5, 0.27, 0.03),
    vec3f(0.6, 0.15, 0.02),
    vec3f(0.008, 0.01, 0.03),
    vec3f(0.03, 0.13, 0.04),
    vec3f(0.1, 0.24, 0.38),
  );

/// One of the dyes carpet \`roll\` was woven with: neighbouring numbers are
/// always different dyes.
fn dye(i: u32, roll: u32) -> vec3f {
  return DYES[(i + (roll >> 12u)) % 5u];
}

/// The colour at knot \`knot\` of a carpet \`size\` knots, woven the same in
/// all four quarters as the factories wove them: a narrow border, a wide
/// one, a field, a medallion or three in the middle, sometimes a quarter of
/// one in each corner. Which of each, and in what dyes, is \`roll\`'s to say,
/// so no two carpets in the building are the same.
fn woven(knot: vec2i, size: vec2i, roll: u32) -> vec3f {
  let half = size / 2;
  let a = abs(knot - half);
  let gap = half - a;
  let inward = min(gap.x, gap.y);
  let run = select(a.x, a.y, gap.x < gap.y);
  let ground = GROUNDS[roll % 6u];
  let other = GROUNDS[(roll + 3u) % 6u];
  let slant = (a.x + a.y) % 12;
  let counter = ((a.x - a.y) % 12 + 12) % 12;

  if (inward < 2) {
    return NIGHT;
  }
  if (inward < 7) {
    let deep = inward - 2;
    switch (roll >> 3u) % 3u {
      case 0u: {
        return select(WOOL, ground, (slant % 6) < 3);
      }
      case 1u: {
        return select(dye(0u, roll), ground, abs(run % 10 - 5) > deep);
      }
      default: {
        return select(WOOL, dye(1u, roll), (run / 3 + deep / 3) % 2 == 0);
      }
    }
  }
  if (inward < 9) {
    return NIGHT;
  }
  if (inward < 21) {
    let deep = inward - 9;
    switch (roll >> 5u) % 3u {
      case 0u: {
        let hook = (min(slant, 11 - slant) + min(counter, 11 - counter)) % 5;
        return select(select(dye(0u, roll), WOOL, hook == 2), other, hook < 2);
      }
      case 1u: {
        let petal = abs(run % 12 - 6) + abs(deep - 6);
        if (petal < 2) {
          return WOOL;
        }
        if (petal < 4) {
          return dye(0u, roll);
        }
        return select(other, dye(1u, roll), petal == 5);
      }
      default: {
        let band = (deep + abs(run % 12 - 6)) % 6;
        return select(select(WOOL, dye(1u, roll), band < 4), other, band < 2);
      }
    }
  }
  if (inward < 23) {
    return WOOL;
  }

  let inner = half - 23;
  let kind = (roll >> 7u) % 4u;
  var q = vec2i(a.x / 2, a.y);
  if (kind == 2u) {
    q = vec2i(min(a.x, abs(a.x - inner.x * 3 / 5)), a.y);
  }
  let square = max(q.x, q.y);
  let diamond = q.x + q.y;
  var out = diamond;
  var reach = inner.y - 9;
  switch kind {
    case 0u: {
      reach = inner.y - 7;
    }
    case 1u: {
      out = max(square, diamond * 7 / 10);
    }
    case 3u: {
      out = min(square, diamond * 7 / 10);
    }
    default: {}
  }
  if (out < 3) {
    return WOOL;
  }
  if (out < reach) {
    switch (out / 3) % 4 {
      case 0: {
        return other;
      }
      case 1: {
        return WOOL;
      }
      case 2: {
        return dye(0u, roll);
      }
      default: {
        return dye(1u, roll);
      }
    }
  }
  if (out < reach + 3) {
    return WOOL;
  }

  if (((roll >> 9u) & 1u) == 1u) {
    let corner = (inner.x - a.x) / 2 + inner.y - a.y;
    if (corner < 12) {
      return select(other, dye(0u, roll), (corner / 3) % 2 == 0);
    }
    if (corner < 14) {
      return WOOL;
    }
  }

  switch (roll >> 10u) % 3u {
    case 0u: {
      // Small flowers, a lattice of them, each a cross of five knots.
      let flower = abs(a.x % 10 - 5) + abs(a.y % 10 - 5);
      if (flower < 2) {
        return select(dye(0u, roll), WOOL, flower == 0);
      }
      return select(ground, NIGHT, (a.x & a.y & 7) == 7);
    }
    case 1u: {
      // A trellis, a knot of wool where its lines cross.
      if (slant == 0 && counter == 0) {
        return WOOL;
      }
      return select(ground, dye(0u, roll), slant == 0 || counter == 0);
    }
    default: {
      // Roses in staggered rows, two leaves to each.
      let row = a.y / 12;
      let c = vec2i((a.x + 8 * (row % 2)) % 16 - 8, a.y % 12 - 6);
      let rose = abs(c.x) + abs(c.y);
      if (rose < 1) {
        return WOOL;
      }
      if (rose < 3) {
        return dye(1u, roll);
      }
      return select(ground, DYES[3], rose == 4 && c.x * c.y > 0);
    }
  }
}
`),ew=(0,y.K)("cube/entities/theme/edge/home/config/home",`
const LIME = vec3f(0.5, 0.46, 0.38);

const PAPERS =
  array<vec3f, 3>(
    vec3f(0.5, 0.36, 0.17),
    vec3f(0.3, 0.36, 0.2),
    vec3f(0.5, 0.3, 0.24),
  );

/// The wall under the carpets: striped paper of the room's own colour, a
/// tall oak skirting below it and a stepped plaster cornice under the
/// ceiling.
fn papered(s: Surf) -> Material {
  let tint = PAPERS[hashOf(s.seed, 0x67u) % 3u];
  let stripe = step(0.5, fract(s.uv.x / 0.16));
  let sprig = worley(vec2f(s.uv.x / 0.16, s.uv.y / 0.2), 97u);
  let ochre = plaster(s, tint * mix(1.0, 0.84, stripe));
  let paper =
    mix(tint * vec3f(0.6, 0.33, 0.35), ochre, smoothstep(0.1, 0.13, sprig.x));
  let skirting = 1.0 - smoothstep(0.12, 0.124, s.p.y);
  let up = s.p.y - (ROOM.y - 0.12);
  let cornice = smoothstep(0.0, 0.004, up);
  let oak =
    vec3f(0.16, 0.07, 0.025) * (0.6 + 0.6 * fbm(
      vec2f(s.uv.x * 2.0, s.uv.y * 60.0),
      98u,
      3,
    ));
  let lime = plaster(s, LIME * (0.82 + 0.06 * floor(up / 0.04)));
  let wall =
    polished(
      mix(mix(paper, oak, skirting), lime, cornice),
      mix(0.05, 0.45, skirting),
    );
  let moulded = 3.0 * skirting + 2.0 * cornice * (1.0 + floor(up / 0.04));
  return embossed(s, wall, moulded + 0.2 * fbm(s.uv * 30.0, 99u, 2), 0.004);
}

/// 1 inside the ellipse at \`middle\` with radii \`radii\`, soft at its rim.
fn daub(at: vec2f, middle: vec2f, radii: vec2f) -> f32 {
  return 1.0 - smoothstep(0.92, 1.08, length((at - middle) / radii));
}

/// The official portrait that hung where a carpet did not, of a Leader
/// nobody can name: the paint at \`at\` of the Leader \`roll\` draws, x from
/// -0.76 to 0.76 across the canvas, y from -1 at its foot to 1 at its head.
fn portrayed(at: vec2f, roll: u32) -> vec3f {
  let side = abs(at.x);
  let bald = (roll & 1u) == 1u;
  let capped = ((roll >> 1u) & 3u) == 0u;
  let whiskered = ((roll >> 3u) & 3u) != 0u;
  let bearded = ((roll >> 5u) & 3u) == 0u;
  let medals = i32((roll >> 7u) % 6u);
  let brow = 0.022 + 0.012 * f32((roll >> 10u) % 4u);
  let jaw = 0.27 + 0.02 * f32((roll >> 12u) % 4u);
  let grey = f32((roll >> 14u) % 3u) * 0.5;
  let khaki = ((roll >> 16u) & 1u) == 1u;

  let skin = vec3f(0.5, 0.3, 0.2) * (0.7 + 0.5 * smoothstep(0.4, -0.3, at.x));
  let hair = mix(vec3f(0.02, 0.015, 0.012), vec3f(0.3, 0.29, 0.27), grey);
  let cloth = select(vec3f(0.02, 0.022, 0.03), vec3f(0.1, 0.09, 0.04), khaki);
  let red = vec3f(0.4, 0.01, 0.008);
  let gilt = vec3f(0.55, 0.36, 0.06);

  // A backdrop the colour of a banner in the dark, lighter behind the head.
  var paint =
    mix(
      vec3f(0.1, 0.012, 0.01),
      vec3f(0.035, 0.03, 0.02),
      smoothstep(0.0, 1.3, length(at - vec2f(0.0, 0.2))),
    );

  paint = mix(paint, cloth, daub(at, vec2f(0.0, -1.15), vec2f(0.8, 0.62)));
  // A shirt and tie, or a tunic buttoned to the chin.
  let collar =
    (1.0 - smoothstep(0.0, 0.02, side - (at.y + 0.9) * 0.45)) * step(
      at.y,
      -0.5,
    );
  paint =
    mix(paint, select(vec3f(0.5, 0.48, 0.42), cloth * 1.6, khaki), collar);
  paint =
    mix(
      paint,
      red,
      collar * (1.0 - smoothstep(0.03, 0.05, side)) * f32(!khaki),
    );
  for (var i = 0; i < medals; i++) {
    let pin = vec2f(0.3 + 0.11 * f32(i % 3), -0.72 - 0.12 * f32(i / 3));
    paint =
      mix(paint, select(gilt, red, i % 2 == 1), daub(at, pin, vec2f(0.045)));
  }

  paint = mix(paint, skin * 0.8, daub(at, vec2f(0.0, -0.4), vec2f(0.13, 0.22)));
  paint =
    mix(
      paint,
      skin * 0.9,
      daub(at, vec2f(0.0, 0.08), vec2f(0.36, 0.14)) * step(0.27, side),
    );
  paint =
    mix(
      paint,
      skin,
      daub(
        at,
        vec2f(0.0, 0.1 - 0.1 * step(at.y, 0.1)),
        vec2f(mix(jaw, 0.3, step(0.1, at.y)), 0.42),
      ),
    );

  // Hair over the crown, or what is left of it over the ears.
  let crown =
    daub(at, vec2f(0.0, 0.2), vec2f(0.33, 0.36)) * smoothstep(
      0.3,
      0.36,
      at.y + 0.25 * side,
    );
  let fringe =
    daub(at, vec2f(0.0, 0.2), vec2f(0.33, 0.3))
      * smoothstep(0.24, 0.27, side)
      * step(0.1, at.y);
  paint = mix(paint, hair, select(crown, fringe, bald));

  paint =
    mix(
      paint,
      hair * 0.6,
      daub(
        vec2f(side, at.y),
        vec2f(0.13, 0.19 - 0.2 * (side - 0.13)),
        vec2f(0.09, brow),
      ),
    );
  paint =
    mix(
      paint,
      vec3f(0.01),
      daub(vec2f(side, at.y), vec2f(0.12, 0.11), vec2f(0.035, 0.022)),
    );
  paint =
    mix(paint, skin * 0.6, daub(at, vec2f(0.03, -0.04), vec2f(0.035, 0.12)));
  paint =
    mix(paint, skin * 0.45, daub(at, vec2f(0.0, -0.2), vec2f(0.09, 0.012)));
  if (whiskered) {
    let droop = 0.3 * f32((roll >> 3u) & 3u) - 0.3;
    paint =
      mix(
        paint,
        hair,
        daub(
          vec2f(side, at.y + droop * side),
          vec2f(0.0, -0.15),
          vec2f(0.17, 0.04),
        ),
      );
  }
  if (bearded) {
    paint =
      mix(
        paint,
        hair,
        daub(at, vec2f(0.0, -0.36), vec2f(0.12, 0.17)) * step(at.y, -0.2),
      );
  }
  if (capped) {
    paint =
      mix(paint, cloth * 1.4, daub(at, vec2f(0.0, 0.52), vec2f(0.42, 0.17)));
    paint =
      mix(
        paint,
        red,
        (1.0 - smoothstep(0.34, 0.36, side)) * step(abs(at.y - 0.39), 0.035),
      );
    paint =
      mix(paint, vec3f(0.008), daub(at, vec2f(0.0, 0.33), vec2f(0.3, 0.04)));
    paint = mix(paint, gilt, daub(at, vec2f(0.0, 0.47), vec2f(0.04)));
  }
  // Brushwork, and the dusk every such canvas went.
  return paint * (0.8 + 0.4 * valueNoise(at * vec2f(60.0, 25.0), roll));
}

/// A Leader in a gilt frame, sixty centimetres by eighty, under glass, in the
/// middle of its wall \`along\` metres from the point.
fn framed(s: Surf, along: f32, roll: u32) -> Material {
  let at = vec2f(along, s.p.y - 1.4) / 0.4;
  let rim = max(abs(at.x) - 0.76, abs(at.y) - 1.0);
  if (rim > 0.14) {
    return papered(s);
  }
  if (rim > 0.0) {
    let gilt = vec3f(0.55, 0.36, 0.06) * (0.6 + 0.5 * cos(rim * 90.0));
    return embossed(s, polished(gilt, 0.5), cos(rim * 90.0), 0.004);
  }
  return polished(portrayed(at, roll), 0.5);
}

fn carpeted(s: Surf) -> Material {
  // Each wall of each room has a carpet of its own, or one in eight a
  // portrait.
  let straight = 4u * u32(abs(s.normal.x) > abs(s.normal.z));
  let wall =
    u32(s.normal.x > 0.5)
      + 2u * u32(s.normal.z > 0.5)
      + select(straight, 8u, isSlanted(s));
  let roll = hashOf(s.seed, 0x68u + wall);
  // Eighty knots to the metre, hung in the middle of the wall: a narrower one
  // where half of it is gone.
  let span = wallSpan(s);
  let along = alongWall(s) - 0.5 * (span.x + span.y);
  let wide = 192 + 16 * i32((roll >> 14u) % 4u);
  let size =
    vec2i(
      select(wide, 176, span.y - span.x < 0.6 * ROOM.x),
      104 + 8 * i32((roll >> 16u) % 3u),
    );
  let at = vec2f(along, s.p.y - 1.3) / (vec2f(size) / 80.0) + 0.5;
  if ((roll >> 20u) % 8u == 0u) {
    return framed(s, along, roll >> 23u);
  }
  if (min(at.x, at.y) < 0.0 || max(at.x, at.y) > 1.0) {
    return papered(s);
  }
  let knots = at * vec2f(size);
  let pile = valueNoise(knots * 2.0, 100u);
  let tuft = fract(knots) - 0.5;
  let rug =
    matte(woven(vec2i(floor(knots)), size, roll) * (0.75 + 0.35 * pile));
  return embossed(s, rug, 1.0 - dot(tuft, tuft) * 1.5 + 2.0, 0.003);
}

/// Herringbone: blocks a tenth of a metre by four tenths, each of its own
/// plank, varnished and walked dull down the middle of the room.
fn parquet(s: Surf) -> Material {
  let at = s.uv / 0.1;
  let cell = vec2i(floor(at));
  let k = ((cell.x - cell.y) % 8 + 8) % 8;
  var block = vec2i(cell.x - k, cell.y);
  var local = vec2f(at.x - f32(block.x), fract(at.y));
  if (k >= 4) {
    block = vec2i(cell.x, cell.y + k - 4);
    local = vec2f(f32(block.y) + 1.0 - at.y, fract(at.x));
  }
  let edge = min(min(local.x, 4.0 - local.x), min(local.y, 1.0 - local.y));
  let joint = smoothstep(0.0, 0.05, edge);
  let plank = unitOf(cellHash(block, 101u + u32(k >= 4)));
  let grain = fbm(vec2f(local.x * 1.5 + plank * 30.0, local.y * 14.0), 102u, 3);
  let oak =
    mix(
      vec3f(0.3, 0.14, 0.045),
      vec3f(0.46, 0.25, 0.09),
      plank,
    ) * (0.7 + 0.5 * grain);
  let worn = fbm(s.uv * 0.8, 103u, 3);
  let wood = polished(oak * mix(0.25, 1.0, joint), 0.1 + 0.2 * worn);
  return embossed(s, wood, joint, 0.0006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return carpeted(s);
    }
    case FLOOR, OWNED: {
      return parquet(s);
    }
    case CEILING: {
      // A plaster rose round the lamp, sixteen petals to it.
      let out = fromMiddle(s);
      let off = s.p.xz - ROOM.xz * 0.5;
      let petals = 0.5 + 0.5 * cos(atan2(off.y, off.x) * 16.0);
      let rings = 0.6 + 0.4 * cos(out * 70.0);
      let rose =
        (1.0 - smoothstep(0.5, 0.56, out))
          * rings
          * mix(1.0, 0.75 + 0.25 * petals, smoothstep(0.3, 0.34, out));
      return
        embossed(
          s,
          glowing(plaster(s, LIME), lampGlow(s, lamps())),
          rose,
          0.02,
        );
    }
    // Door frames in white oil paint, coat over coat.
    case TRIM: {
      return
        polished(
          LIME * (0.9 + 0.2 * fbm(vec2f(s.uv.x * 40.0, s.uv.y * 3.0), 104u, 3)),
          0.35,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,eh,f.f,b.f,h.f,eb),ex={name:"Home",air:(0,o.s)((0,o.L)(1839112)),pillar:.02,dark:0,sound:{footing:"wood",hum:50,air:0,echo:.3},decor:[{thing:"sofa",perRoom:.8},{thing:"armchair",perRoom:.6},{thing:"floor-lamp",perRoom:.6},{thing:"tv",perRoom:.5},{thing:"bookshelf",perRoom:.6},{thing:"rug",perRoom:.5},{thing:"potted-plant",perRoom:.6},{thing:"radiator",perRoom:.4},{thing:"wall-clock",perRoom:.3}],shader:{...ew,needs:[...ew.needs,(0,v.f)("home",{lamp:[2.5,1.7,.85],ambient:[.014,.008,.004],grid:1,panel:[.4,.4],stutter:0,visibility:45,exposure:1.1,glow:.22,fringe:.003,vignette:.45,noise:.014})]}},ey=(0,y.K)("cube/entities/theme/edge/missing-texture/config/missing-texture",`
const MAGENTA = vec3f(1.0, 0.0, 0.86);

/// The placeholder in squares \`size\` metres across, giving off \`glow\` of
/// its own colour.
fn missing(s: Surf, size: f32, glow: f32) -> Material {
  let pink = chequer(s.uv, size);
  let colour = mix(vec3f(0.004), MAGENTA, pink);
  return Material(colour * 0.8, colour * glow, 0.5 * (1.0 - pink), vec3f(0.0));
}

/// 1 on the panels of this wall that found their texture.
fn loaded(s: Surf) -> f32 {
  let panel = tiling(s.uv, 1.25, 0.0, s.seed ^ 0x55u);
  return step(0.86, panel.y);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      let wall = missing(s, 0.3125, 0.22);
      let low = 1.0 - smoothstep(1.1, 1.104, s.p.y);
      let meant =
        mix(plaster(s, vec3f(0.5, 0.46, 0.36)), vec3f(0.07, 0.11, 0.05), low);
      let found = loaded(s);
      return
        Material(
          mix(wall.albedo, meant, found),
          wall.emission * (1.0 - found),
          mix(wall.gloss, 0.1 + 0.3 * low, found),
          vec3f(0.0),
        );
    }
    case FLOOR, OWNED: {
      let m = missing(s, 0.625, 0.1);
      return Material(m.albedo, m.emission, 0.75, vec3f(0.0));
    }
    case CEILING: {
      let m = missing(s, 0.625, 0.06);
      return
        Material(m.albedo, m.emission + lampGlow(s, lamps()), 0.0, vec3f(0.0));
    }
    case TRIM: {
      return missing(s, 0.078125, 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,eh,f.f,b.f,h.f),ek={name:"Missing texture",air:(0,o.s)((0,o.L)(1311252)),pillar:.025,dark:.3,sound:{footing:"hollow",hum:0,air:.02,echo:1.4},decor:[{thing:"exit-sign",perRoom:.2},{thing:"crate",perRoom:.3},{thing:"monolith",perRoom:.1}],shader:{...ey,needs:[...ey.needs,(0,v.f)("missing-texture",{lamp:[1.25,1.05,1.3],ambient:[.012,.004,.012],grid:2,panel:[.625,.625],stutter:.25,visibility:45,exposure:1,glow:.22,fringe:.006,vignette:.4,noise:.015})]}},eM=(0,y.K)("cube/entities/theme/edge/normal-map/config/normal-map",`
fn lamps() -> Lamps {
  return Lamps(vec3f(0.12), vec3f(0.0), 2, vec2f(0.8, 0.8), 0.0);
}

/// How high a brick course stands at a wall point: 1 on a brick's face, 0
/// in the mortar, the faces rough.
fn coursed(s: Surf) -> f32 {
  let brick = bonded(s.uv, vec2f(0.42, 0.15), 61u);
  return
    smoothstep(0.004, 0.02, brick.y) * (0.8 + 0.4 * brick.x) + 0.5 * fbm(
      s.uv * 9.0,
      62u,
      3,
    );
}

/// Paving stones, each a shallow pillow.
fn paved(s: Surf) -> f32 {
  let f = fract(s.uv / 0.625) - 0.5;
  let pillow = 1.0 - pow(max(abs(f.x), abs(f.y)) * 2.0, 6.0);
  return pillow + 0.35 * fbm(s.uv * 5.0, 63u, 4);
}

/// A coffered ceiling: square sinkings, stepped twice.
fn coffered(s: Surf) -> f32 {
  let f = abs(fract(s.uv / 1.25) - 0.5) * 2.0;
  let rim = max(f.x, f.y);
  return smoothstep(0.62, 0.7, rim) + smoothstep(0.84, 0.9, rim);
}

fn themeMaterial(s: Surf) -> Material {
  let blank = matte(vec3f(0.5));
  switch s.kind {
    case WALL: {
      return embossed(s, blank, coursed(s), 0.02);
    }
    case FLOOR, OWNED: {
      return embossed(s, blank, paved(s), 0.035);
    }
    case CEILING: {
      return
        embossed(
          s,
          glowing(vec3f(0.5), lampGlow(s, lamps())),
          coffered(s),
          0.06,
        );
    }
    case TRIM: {
      return embossed(s, blank, cos(s.uv.x * 160.0), 0.004);
    }
    default: {
      return stuff(s);
    }
  }
}

/// The direction the point faces as a colour, darker where something is
/// drawn on it and toward a corner, so a room still reads as a room.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let facing = normalize(s.normal + m.relief) * 0.5 + 0.5;
  let drawn = 0.3 + 1.4 * luma(m.albedo);
  let shade = mix(1.0, cornerShade(s), 0.6);
  let colour = pow(facing, vec3f(2.2)) * min(drawn, 1.15) * shade + m.emission;
  return haze(colour, s, AIR, 70.0);
}

fn themeLens(l: Lens) -> vec3f {
  return shown(through(l, 0.12, 0.002)) * vignette(l, 0.25);
}
`,i.f,w.f,eh,m.f,ef,b.f,h.f,u.f),eO=(0,o.s)((0,o.L)(8421631)),eR=(e,t,a)=>(0,y.K)(`${e}/lit`,`
fn lamps() -> Lamps {
  return ${t};
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, ${a.toFixed(1)});
}
`,h.f,u.f),eS=(0,y.K)("cube/entities/theme/edge/one-bit/config/one-bit",`
fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      // Frame-and-panel to shoulder height, plaster above.
      let low = 1.0 - smoothstep(1.2, 1.21, s.p.y);
      let f = abs(repeated(vec2f(s.uv.x, s.p.y), vec2f(0.8, 1.2)));
      let panel =
        smoothstep(0.0, 0.03, min(0.31 - f.x, 0.5 - f.y)) * uncut(s, 0.8);
      let rail = band(s.p.y, 1.24, 0.07);
      let colour = mix(plaster(s, vec3f(0.5, 0.5, 0.5)), vec3f(0.13), low);
      return
        embossed(
          s,
          polished(mix(colour, vec3f(0.3), rail), 0.2 * low),
          low * panel + 1.5 * rail,
          0.02,
        );
    }
    case FLOOR, OWNED: {
      let board = fract(s.uv.x / 0.14);
      let gap = smoothstep(0.0, 0.04, min(board, 1.0 - board));
      let plank = unitOf(cellHash(vec2i(i32(floor(s.uv.x / 0.14)), 0), 87u));
      let grain = fbm(vec2f(s.uv.x * 60.0, s.uv.y * 2.0), 88u, 3);
      let colour =
        vec3f(0.16)
          * (0.55 + 0.5 * plank)
          * (0.7 + 0.5 * grain)
          * mix(0.3, 1.0, gap);
      return embossed(s, polished(colour, 0.45), gap + 0.2 * grain, 0.004);
    }
    case CEILING: {
      let m =
        glowing(
          plaster(s, vec3f(0.16)) * (1.0 - 0.6 * damp(s)),
          lampGlow(s, lamps()),
        );
      return embossed(s, m, ruled(s.uv, 1.25, 0.08), 0.03);
    }
    case TRIM: {
      return polished(vec3f(0.09), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLens(l: Lens) -> vec3f {
  let side = max(floor(l.size.y / 400.0), 1.0);
  let cell = floor(l.pixel / side);
  var snapped = l;
  snapped.uv = (cell + 0.5) * side / l.size;
  let seen =
    luma(tonemap(sceneAt(snapped.uv).rgb * 1.5 + glowAt(snapped.uv) * 0.25));
  let paper = step(bayer(cell), smoothstep(0.1, 0.8, seen));
  // An edge is ruled in whichever of the two shows against where it runs.
  let edge = creaseAt(snapped, side);
  let dotted = mix(paper, step(seen, 0.3), edge);
  return mix(vec3f(0.055, 0.06, 0.12), vec3f(0.9, 0.88, 0.78), dotted);
}
`,i.f,w.f,eh,m.f,ef,f.f,b.f,h.f,u.f,g.f),eL={name:"One bit",air:(0,o.s)((0,o.L)(263174)),pillar:.03,dark:.25,sound:{footing:"wood",hum:0,air:.05,echo:1.3},decor:[{thing:"window",perRoom:.4},{thing:"bookshelf",perRoom:.4},{thing:"armchair",perRoom:.3},{thing:"wall-clock",perRoom:.3},{thing:"ladder",perRoom:.1}],shader:{...eS,needs:[...eS.needs,eR("one-bit","Lamps(vec3f(2.2), vec3f(0.004), 1, vec2f(0.3, 0.3), 0.3)",35)]}},eA=(0,y.K)("cube/entities/theme/edge/point-cloud/config/point-cloud",`
/// How much of a returned point shows at \`s\`: points \`dense\` to the metre,
/// thinning in the room's own patches where the beam was lost. Farther off
/// than a pixel can part them they merge into a mist of the same weight.
fn returned(s: Surf, dense: f32) -> f32 {
  let at = s.uv * dense;
  let pixel = fwidth(at.x) + fwidth(at.y);
  let nearest = worley(at, 71u);
  let size = max(0.17, pixel * 0.9);
  let point =
    (1.0 - smoothstep(size * 0.5, size, nearest.x)) * (0.45 + 0.75 * nearest.y);
  let mist = smoothstep(0.35, 1.6, pixel);
  let lost = smoothstep(0.34, 0.5, fbm(s.uv * 0.7, s.seed ^ 0x59u, 3));
  return mix(point, 0.22, mist) * lost;
}

/// 1 on the rings the scanner in the room's middle swept over a floor or
/// ceiling, 0.25 between them.
fn swept(s: Surf) -> f32 {
  let out = fromMiddle(s);
  let ring = abs(fract(out * 3.0 + 0.4 * log(1.0 + out)) - 0.5);
  return mix(0.25, 1.0, 1.0 - smoothstep(0.16, 0.3, ring));
}

/// The colour of a height: violet at the floor through green to red at
/// the ceiling.
fn heightHue(s: Surf) -> vec3f {
  return spectrum(0.76 - 0.76 * clamp(s.p.y / ROOM.y, 0.0, 1.0));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return matte(vec3f(0.5));
    }
    case FLOOR, OWNED, CEILING: {
      return matte(vec3f(0.5 * swept(s)));
    }
    case TRIM: {
      return matte(vec3f(0.8));
    }
    default: {
      return stuff(s);
    }
  }
}

/// A point shines by how well its surface sent the beam back, which is its
/// brightness; nothing lights anything.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let dense = select(26.0, 34.0, abs(s.normal.y) > 0.5);
  let back = 0.25 + 1.5 * luma(m.albedo) + luma(m.emission);
  return heightHue(s) * (returned(s, dense) * back * 1.6 * exp(-s.far / 34.0));
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.55, 0.002);
  return shown(1.0 - exp(-seen * 1.5)) * vignette(l, 0.3) + grain(l) * 0.006;
}
`,i.f,w.f,eh,m.f,ef,b.f,u.f),ez=(0,y.K)("cube/entities/theme/edge/sixteen-colour/config/sixteen-colour",`
const CARD =
  array<vec3f, 16>(
    vec3f(0.0, 0.0, 0.0),
    vec3f(0.0, 0.0, 0.667),
    vec3f(0.0, 0.667, 0.0),
    vec3f(0.0, 0.667, 0.667),
    vec3f(0.667, 0.0, 0.0),
    vec3f(0.667, 0.0, 0.667),
    vec3f(0.667, 0.333, 0.0),
    vec3f(0.667, 0.667, 0.667),
    vec3f(0.333, 0.333, 0.333),
    vec3f(0.333, 0.333, 1.0),
    vec3f(0.333, 1.0, 0.333),
    vec3f(0.333, 1.0, 1.0),
    vec3f(1.0, 0.333, 0.333),
    vec3f(1.0, 0.333, 1.0),
    vec3f(1.0, 1.0, 0.333),
    vec3f(1.0, 1.0, 1.0),
  );

/// Dressed stone in courses: x the block's own number, y 1 on its face
/// and 0 in the joint.
fn ashlar(s: Surf) -> vec2f {
  let block = bonded(s.uv, vec2f(0.92, 0.46), 81u);
  return vec2f(block.x, smoothstep(0.012, 0.03, block.y));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      let block = ashlar(s);
      let rough = fbm(s.uv * 6.0, 82u, 4);
      let stone =
        vec3f(0.1, 0.22, 0.75) * (0.6 + 0.6 * block.x) * (0.7 + 0.6 * rough);
      let moss =
        smoothstep(0.55, 0.75, fbm(s.uv * 1.6, s.seed, 3)) * (1.0 - smoothstep(
          0.2,
          1.3,
          s.p.y,
        ));
      let face = mix(stone, vec3f(0.03, 0.2, 0.05), moss);
      return
        embossed(
          s,
          matte(mix(vec3f(0.01, 0.012, 0.03), face, block.y)),
          block.y + 0.4 * rough,
          0.02,
        );
    }
    case FLOOR, OWNED: {
      let tile = tiling(s.uv, 0.625, 0.02, 83u);
      let at = vec2i(floor(s.uv / 0.625));
      let red = vec3f(0.36, 0.05, 0.03);
      let buff = vec3f(0.42, 0.26, 0.09);
      let worn = 0.7 + 0.5 * fbm(s.uv * 3.0, 84u, 3);
      let colour = mix(red, buff, f32((at.x + at.y) & 1)) * worn;
      return
        embossed(
          s,
          polished(colour * mix(0.2, 1.0, tile.x), 0.3),
          tile.x,
          0.006,
        );
    }
    case CEILING: {
      let beam = band(fract(s.uv.x / 1.25) * 1.25, 0.625, 0.22);
      let wood =
        vec3f(0.1, 0.05, 0.02) * (0.6 + 0.7 * fbm(
          vec2f(s.uv.x * 30.0, s.uv.y),
          85u,
          3,
        ));
      let m =
        glowing(
          mix(vec3f(0.14, 0.14, 0.16), wood * 3.0, beam),
          lampGlow(s, lamps()),
        );
      return embossed(s, m, beam, 0.05);
    }
    case TRIM: {
      return
        matte(vec3f(0.25, 0.25, 0.27) * (0.7 + 0.5 * fbm(s.uv * 8.0, 86u, 3)));
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLens(l: Lens) -> vec3f {
  // Three hundred and twenty dots across, whatever the screen.
  let side = l.size.x / 320.0;
  let cell = floor(l.pixel / side);
  let at = (cell + 0.5) * side / l.size;
  let wanted =
    tonemap(sceneAt(at).rgb * 0.8 + glowAt(at) * 0.2) + (bayer(
      cell,
    ) - 0.5) * 0.3;
  var best = CARD[0];
  var miss = 1e9;
  for (var index = 0; index < 16; index++) {
    let off = CARD[index] - wanted;
    let d = dot(off * vec3f(0.55, 1.0, 0.45), off);
    if (d < miss) {
      miss = d;
      best = CARD[index];
    }
  }
  return best;
}
`,i.f,w.f,eh,ef,f.f,b.f,h.f,u.f,g.f),eE={name:"Sixteen colours",air:(0,o.s)((0,o.L)(131594)),pillar:.035,dark:.2,sound:{footing:"concrete",hum:0,air:.1,echo:2.6},decor:[{thing:"barrel",perRoom:.8},{thing:"crate",perRoom:.6},{thing:"bench",perRoom:.2},{thing:"drain",perRoom:.2}],shader:{...ez,needs:[...ez.needs,eR("sixteen-colours","Lamps(vec3f(2.4, 2.0, 1.2), vec3f(0.01, 0.014, 0.04), 2, vec2f(0.35, 0.35), 0.4)",30)]}},eT=(0,y.K)("cube/entities/theme/edge/static/config/static",`
/// Snow at a point, 0 to 1, in grains \`grain\` to the metre each way.
fn snow(s: Surf, grain: vec2f, salt: u32) -> f32 {
  let frame = u32(s.time * 24.0) + s.hour * 86400u;
  return unitOf(hashOf(cellHash(vec2i(floor(s.uv * grain)), salt), frame));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      // A band of the wall loses the picture a moment at a time.
      let frame = u32(s.time * 6.0);
      let row = u32(s.p.y * 9.0);
      let lost = step(0.82, unitOf(hashOf(hashOf(row, s.seed), frame)));
      let combed = snow(s, vec2f(22.0, 130.0), 91u);
      let coarse = snow(s, vec2f(5.0, 130.0), 92u);
      return polished(vec3f(0.05 + 0.6 * mix(combed, coarse, lost)), 0.25);
    }
    case FLOOR, OWNED: {
      return
        polished(
          vec3f(
            0.03 + 0.5 * snow(s, vec2f(110.0), 93u) * snow(s, vec2f(9.0), 94u),
          ),
          0.6,
        );
    }
    case CEILING: {
      return
        glowing(
          vec3f(0.04 + 0.4 * snow(s, vec2f(28.0), 95u)),
          lampGlow(s, lamps()),
        );
    }
    case TRIM: {
      return matte(vec3f(0.02 + 0.1 * snow(s, vec2f(200.0), 96u)));
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLens(l: Lens) -> vec3f {
  let frame = u32(l.time * 24.0);
  // A few rows in a hundred are pulled sideways, new ones every eighth of a second.
  let row = u32(l.uv.y * 90.0);
  let pull = hashOf(row, frame / 3u);
  let torn =
    select(0.0, (unitOf(mix32(pull)) - 0.5) * 0.09, unitOf(pull) < 0.05);
  let at = l.uv + vec2f(torn, 0.0);
  let picture = luma(tonemap(sceneAt(at).rgb * 1.2 + glowAt(at) * 0.3));
  let ghost = luma(tonemap(sceneAt(at - vec2f(0.035, 0.0)).rgb));
  let speck =
    unitOf(hashOf(hashOf(u32(l.pixel.x * 0.5), u32(l.pixel.y * 0.5)), frame));
  // The dark bar of a set that cannot hold the picture still climbs the screen.
  let bar =
    1.0 - 0.35 * smoothstep(
      0.82,
      1.0,
      abs(fract(l.uv.y + l.time * 0.07) - 0.5) * 2.0,
    );
  let grey =
    mix(picture + 0.28 * ghost, speck, 0.3)
      * bar
      * scanned(l, l.size.y / 3.0, 0.3);
  return vec3f(0.92, 1.0, 1.06) * grey * vignette(l, 0.5);
}
`,i.f,w.f,m.f,ef,b.f,h.f,u.f,g.f),eN={name:"Static",air:(0,o.s)((0,o.L)(1711134)),pillar:.03,dark:.2,sound:{footing:"hollow",hum:15625,air:1,echo:.2},decor:[{thing:"tv",perRoom:1.5},{thing:"sofa",perRoom:.2},{thing:"mannequin",perRoom:.2},{thing:"payphone",perRoom:.2}],shader:{...eT,needs:[...eT.needs,eR("static","Lamps(vec3f(1.5, 1.6, 1.8), vec3f(0.02), 2, vec2f(0.4, 0.4), 0.7)",22)]}},eI=(0,y.K)("cube/entities/theme/edge/test-card/config/test-card",`
const BARS =
  array<vec3f, 7>(
    vec3f(0.52, 0.52, 0.52),
    vec3f(0.52, 0.52, 0.0),
    vec3f(0.0, 0.52, 0.52),
    vec3f(0.0, 0.52, 0.0),
    vec3f(0.52, 0.0, 0.52),
    vec3f(0.52, 0.0, 0.0),
    vec3f(0.0, 0.0, 0.52),
  );

/// The bars as a wall carries them: seven colours, under them the same in
/// reverse with black between, and at the foot the blacks a set is tuned by.
fn bars(s: Surf) -> vec3f {
  let span = wallSpan(s);
  let across = clamp((alongWall(s) - span.x) / (span.y - span.x), 0.0, 0.9999);
  let bar = u32(across * 7.0);
  if (s.p.y > 0.78) {
    return BARS[bar];
  }
  if (s.p.y > 0.6) {
    return select(vec3f(0.004), BARS[6u - bar], (bar & 1u) == 0u);
  }
  let foot = u32(across * 28.0);
  if (foot < 5u) {
    return vec3f(0.0, 0.015, 0.07);
  }
  if (foot < 10u) {
    return vec3f(1.0);
  }
  if (foot < 15u) {
    return vec3f(0.03, 0.0, 0.1);
  }
  if (foot < 20u || foot > 23u) {
    return vec3f(0.004);
  }
  return vec3f(0.006 * f32(foot - 19u));
}

/// The floor's rows, a metre and a quarter each: grey steps up, bursts of
/// ever finer stripes, grey steps down, a fine chequer.
fn steps(s: Surf) -> vec3f {
  let row = u32(floor(s.uv.y / 1.25)) & 3u;
  let across = fract(s.uv.x / ROOM.x);
  if (row == 1u) {
    let burst = floor(across * 6.0);
    let fine = 0.32 / exp2(burst);
    return vec3f(mix(0.03, 0.6, chequer(vec2f(s.uv.x, 0.0), fine)));
  }
  if (row == 3u) {
    return vec3f(mix(0.02, 0.5, chequer(s.uv, 0.078125)));
  }
  let rise = floor(select(across, 1.0 - across, row == 2u) * 10.0) / 9.0;
  return vec3f(pow(rise, 2.2) * 0.8 + 0.004);
}

fn tube(colour: vec3f, gloss: f32) -> Material {
  return Material(colour * 0.75, colour * 0.3, gloss, vec3f(0.0));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return tube(bars(s), 0.3);
    }
    case FLOOR, OWNED: {
      return tube(steps(s), 0.55);
    }
    case CEILING: {
      let out = fromMiddle(s);
      let circle = 1.0 - smoothstep(0.015, 0.03, abs(out - 2.2));
      let lines = max(ruled(s.uv, 0.3125, 0.008), circle);
      let card = tube(mix(vec3f(0.035), vec3f(0.6), lines), 0.0);
      return glowing(card.albedo, card.emission + lampGlow(s, lamps()));
    }
    case TRIM: {
      return tube(vec3f(mix(0.004, 0.6, step(0.5, fract(s.uv.y * 12.0)))), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLens(l: Lens) -> vec3f {
  // The glass bulges, so the picture does.
  let middle = l.uv - 0.5;
  let at = l.uv + middle * dot(middle, middle) * 0.14;
  let inside = step(max(abs(at.x - 0.5), abs(at.y - 0.5)), 0.5);
  // The three guns have drifted apart sideways.
  let drift = vec2f(0.0022, 0.0);
  let beam =
    vec3f(sceneAt(at + drift).r, sceneAt(at).g, sceneAt(at - drift).b) + glowAt(
      at,
    ) * 0.3;
  let mask = 0.86 + 0.14 * cos(l.pixel.x * 2.0944 + vec3f(0.0, 2.0944, 4.1888));
  let hum =
    1.0 - 0.1 * smoothstep(
      0.0,
      0.25,
      abs(fract(at.y - l.time * 0.11) - 0.5) * 2.0 - 0.6,
    );
  let picture =
    tonemap(beam * 1.15) * mask * scanned(l, l.size.y / 3.0, 0.3) * hum;
  return picture * inside * vignette(l, 0.45) + grain(l) * 0.02;
}
`,i.f,eh,ef,b.f,h.f,u.f,g.f),eF={name:"Test card",air:(0,o.s)((0,o.L)(329224)),pillar:.03,dark:.1,sound:{footing:"hollow",hum:1e3,air:0,echo:.6},decor:[{thing:"tv",perRoom:1},{thing:"wall-clock",perRoom:.4},{thing:"office-chair",perRoom:.3},{thing:"cable-reel",perRoom:.3}],shader:{...eI,needs:[...eI.needs,eR("test-card","Lamps(vec3f(1.1, 1.15, 1.3), vec3f(0.01), 2, vec2f(0.5, 0.5), 0.15)",40)]}},eW=(0,y.K)("cube/entities/theme/edge/texture-test/config/texture-test",`
/// The test map in squares \`size\` metres across, \`deep\` how strongly coloured.
fn testMap(s: Surf, size: f32, deep: f32) -> Material {
  let at = s.uv / size;
  let square = vec2i(floor(at));
  let f = fract(at) - 0.5;
  // The hue walks the diagonal, so a stretched or mirrored face shows at once.
  let hue = spectrum(f32(square.x + square.y * 3) / 16.0);
  let light = f32((square.x + square.y) & 1);
  var colour = mix(vec3f(0.06), vec3f(0.42), light);
  colour = mix(colour, hue * mix(0.5, 0.95, light), deep);
  let pixel = fwidth(at.x) + fwidth(at.y);
  let ring = 1.0 - smoothstep(0.012, 0.012 + pixel, abs(length(f) - 0.32));
  let cross = 1.0 - smoothstep(0.006, 0.006 + pixel, min(abs(f.x), abs(f.y)));
  let tick =
    step(0.44, max(abs(f.x), abs(f.y))) * step(
      abs(fract(at.x * 8.0) - 0.5),
      0.12,
    );
  let near = 1.0 - smoothstep(0.08, 0.3, pixel);
  let ink = mix(vec3f(0.9), vec3f(0.02), light);
  colour = mix(colour, ink, near * max(ring, max(0.5 * cross, 0.6 * tick)));
  let seam = ruled(s.uv, size, 0.006);
  colour = mix(colour, vec3f(0.01), seam);
  let scuff = 0.9 + 0.2 * fbm(s.uv * 3.0, s.seed, 3);
  return embossed(s, polished(colour * scuff, 0.35), -seam, 0.002);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return testMap(s, 0.5, 0.8);
    }
    case FLOOR, OWNED: {
      let m = testMap(s, 1.0, 0.55);
      return Material(m.albedo, m.emission, 0.6, m.relief);
    }
    case CEILING: {
      let m = testMap(s, 1.25, 0.12);
      return Material(m.albedo, lampGlow(s, lamps()), 0.0, m.relief);
    }
    case TRIM: {
      return polished(vec3f(0.02) + 0.5 * vec3f(chequer(s.uv, 0.05)), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,eh,b.f,h.f),eq={name:"Texture test",air:(0,o.s)((0,o.L)(1842210)),pillar:.025,dark:.05,sound:{footing:"hollow",hum:120,air:.05,echo:.9},decor:[{thing:"mannequin",perRoom:.4},{thing:"crate",perRoom:.4},{thing:"monolith",perRoom:.15},{thing:"mirror",perRoom:.2}],shader:{...eW,needs:[...eW.needs,(0,v.f)("texture-test",{lamp:[1.3,1.32,1.4],ambient:[.015,.015,.018],grid:2,panel:[.6,.6],stutter:.05,visibility:55,exposure:1,glow:.12,fringe:.004,vignette:.35,noise:.012})]}},eC=(0,y.K)("cube/entities/theme/edge/wireframe/config/wireframe",`
const PHOSPHOR = vec3f(0.08, 1.0, 0.38);
const HOT = vec3f(1.0, 0.72, 0.2);

/// A face as the triangles it is made of, \`pitch\` metres to a square.
fn meshed(uv: vec2f, pitch: f32) -> f32 {
  return max(ruled(uv, pitch, 0.007), 0.55 * slashed(uv, pitch, 0.005));
}

/// 1 along the line \`x\` metres from 0, drawn like the mesh's.
fn edged(x: f32) -> f32 {
  let pixel = fwidth(x);
  return 1.0 - smoothstep(0.012 + pixel * 0.6, 0.012 + pixel * 1.6, abs(x));
}

fn drawn(lines: f32, colour: vec3f) -> Material {
  return glowing(vec3f(0.0), colour * lines * 1.5);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      let edges = max(edged(s.p.y), edged(ROOM.y - s.p.y));
      return drawn(max(meshed(s.uv, ROOM.y / 4.0), edges), PHOSPHOR);
    }
    case FLOOR, OWNED: {
      return drawn(meshed(s.uv, 0.625), PHOSPHOR);
    }
    case CEILING: {
      let panel =
        lampMask(s, 2, vec2f(1.0, 0.5)) - lampMask(s, 2, vec2f(0.94, 0.44));
      let mesh = drawn(0.5 * meshed(s.uv, 1.25), PHOSPHOR);
      return
        glowing(
          vec3f(0.0),
          mesh.emission + HOT * (2.5 * clamp(panel, 0.0, 1.0)),
        );
    }
    case TRIM: {
      return drawn(ruled(s.uv, 0.2, 0.006), PHOSPHOR);
    }
    default: {
      let thing = stuff(s);
      return glowing(thing.albedo, thing.emission * 0.3);
    }
  }
}

/// Lines give off their own light and nothing else gives any: a thing that
/// is not a line shows as a faint glow of its own brightness.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let ghost = PHOSPHOR * (0.3 * luma(m.albedo));
  return (m.emission + ghost) * exp(-s.far / 30.0);
}

fn themeLens(l: Lens) -> vec3f {
  let beam = through(l, 0.9, 0.005);
  return
    shown(1.0 - exp(-beam * 1.4))
      * scanned(l, l.size.y * 0.5, 0.12)
      * vignette(l, 0.35) + grain(l) * 0.008;
}
`,i.f,eh,m.f,ef,b.f,h.f,u.f),eD=(0,y.K)("cube/entities/theme/laboratory/agar/config/agar",`
const GEL = vec3f(0.62, 0.3, 0.035);

/// What has grown at a point of the plate, given its \`colony\` cell: x how
/// thick it stands, 0 to 1, y how far into the colony the point is.
fn growth(uv: vec2f, colony: vec2f) -> vec2f {
  let reach = 0.1 + 0.34 * colony.y * colony.y;
  let lobed = colony.x + 0.07 * fbm(uv * 11.0, 402u, 3);
  let big = 1.0 - smoothstep(reach - 0.035, reach, lobed);
  let dot = worley(uv * 8.0, 403u);
  // Pinpoint colonies along the streaks the loop drew.
  let streak = smoothstep(0.55, 0.7, fbm(uv * vec2f(0.5, 2.6), 404u, 2));
  let small = streak * (1.0 - smoothstep(0.16, 0.24, dot.x)) * step(0.3, dot.y);
  return vec2f(max(big, 0.8 * small), clamp(1.0 - lobed / reach, 0.0, 1.0));
}

fn plate(s: Surf) -> Material {
  // x the distance to the colony's own point, y the colony's own number.
  let colony = worley(s.uv * 1.3, 401u);
  let grown = growth(s.uv, colony);
  let depth = fbm(s.uv * 0.5, 405u, 3);
  let gel = GEL * (0.55 + 0.8 * depth);
  // Some colonies clear the gel around them, and the lightbox shows through.
  let halo = step(0.7, colony.y) * (1.0 - smoothstep(0.3, 0.52, colony.x));
  let ring = 0.8 + 0.2 * sin(grown.y * 34.0);
  let kind = colony.y;
  let cream =
    mix(
      mix(vec3f(0.6, 0.55, 0.36), vec3f(0.52, 0.07, 0.05), step(0.55, kind)),
      vec3f(0.16, 0.3, 0.12),
      step(0.85, kind),
    ) * ring;
  let albedo = mix(gel * 0.25, cream, grown.x);
  let lightbox = gel * (0.75 + 0.9 * halo) * (1.0 - 0.96 * grown.x);
  let m = Material(albedo, lightbox, mix(0.45, 0.25, grown.x), vec3f(0.0));
  return embossed(s, m, grown.x * (0.5 + 0.5 * grown.y) + 0.05 * ring, 0.03);
}

/// Condensation, 0 to 1 a drop's height: beads thicker where \`much\` is high.
fn beads(uv: vec2f, much: f32, salt: u32) -> f32 {
  let drop = worley(uv * 28.0, salt);
  let radius = 0.2 + 0.25 * drop.y;
  return
    step(1.0 - much, drop.y) * sqrt(
      max(1.0 - drop.x * drop.x / (radius * radius), 0.0),
    );
}

fn dishWall(s: Surf) -> Material {
  let h = s.p.y;
  let fogged =
    smoothstep(0.3, ROOM.y, h + 0.6 * fbm(s.uv * 0.8, s.seed ^ 0x40u, 3));
  let bead = beads(s.uv, 0.25 + 0.6 * fogged, 406u);
  let run =
    smoothstep(
      0.62,
      0.7,
      fbm(vec2f(s.uv.x * 16.0, s.uv.y * 0.4), s.seed ^ 0x41u, 2),
    ) * fogged;
  // Growth climbs the wall from the gel in a fuzz.
  let climb =
    smoothstep(0.55, 0.3, h + 0.45 * fbm(s.uv * vec2f(2.0, 1.0), 407u, 4));
  let fuzz = climb * (0.6 + 0.4 * valueNoise(s.uv * 140.0, 408u));
  let plastic =
    vec3f(0.46, 0.44, 0.38) * (0.75 + 0.35 * fogged) * (1.0 - 0.35 * run);
  let albedo = mix(plastic, vec3f(0.5, 0.52, 0.4), fuzz);
  let uplit = GEL * 0.9 * exp(-h * 1.5) * (1.0 - 0.7 * fuzz);
  let wall =
    Material(
      albedo,
      uplit,
      mix(0.75, 0.1, max(fuzz, 0.6 * fogged * (1.0 - bead))),
      vec3f(0.0),
    );
  return embossed(s, wall, bead + 0.6 * fuzz - 0.3 * run, 0.005);
}

fn lid(s: Surf) -> Material {
  let bead = beads(s.uv * 0.6, 0.55, 409u);
  let film = fbm(s.uv * 1.2, s.seed ^ 0x42u, 3);
  let plastic = vec3f(0.34, 0.32, 0.27) * (0.7 + 0.5 * film);
  let m =
    Material(
      plastic,
      lampGlow(s, lamps()) * (0.6 + 0.4 * film) * (1.0 - 0.5 * bead),
      0.7 * bead,
      vec3f(0.0),
    );
  return embossed(s, m, bead, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return dishWall(s);
    }
    case FLOOR, OWNED: {
      return plate(s);
    }
    case CEILING: {
      return lid(s);
    }
    case TRIM: {
      return polished(vec3f(0.3, 0.29, 0.25), 0.8);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,b.f,h.f),e_={name:"Agar plate",air:(0,o.s)((0,o.L)(1839363)),pillar:.016,dark:.1,sound:{footing:"soft",hum:60,air:.05,echo:.3},decor:[{thing:"tank",perRoom:.3},{thing:"lab-bench",perRoom:.2},{thing:"balloon",perRoom:.1},{thing:"rug",perRoom:.2}],shader:{...eD,needs:[...eD.needs,(0,v.f)("agar",{lamp:[.75,.66,.46],ambient:[.02,.011,.002],grid:2,panel:[.7,.7],stutter:0,visibility:36,exposure:1.1,glow:.3,fringe:.006,vignette:.4,noise:.014})]}},eG=(0,y.K)("cube/entities/theme/laboratory/bubble-chamber/config/bubble-chamber",`
/// Straight trails: three families of lines, each at its own slant, one
/// every ninety centimetres or none.
fn rays(uv: vec2f, salt: u32) -> f32 {
  var sum = 0.0;
  for (var family = 0u; family < 3u; family++) {
    let slant = 0.35 + 1.1 * f32(family) + 0.3 * unitOf(mix32(salt + family));
    let across = dot(uv, vec2f(-sin(slant), cos(slant))) / 0.9;
    let word = hashOf(bitcast<u32>(i32(floor(across))), salt + family);
    let at = abs(fract(across) - 0.1 - 0.8 * unitOf(word)) * 0.9;
    sum +=
      step(0.45, unitOf(mix32(word))) * (1.0 - smoothstep(0.003, 0.011, at));
  }
  return sum;
}

/// Curled trails: something light losing its way inward, one to a cell at
/// most, turning left or right.
fn curls(uv: vec2f, salt: u32) -> f32 {
  let scaled = uv / 1.4;
  let cell = vec2i(floor(scaled));
  var sum = 0.0;
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let word = cellHash(other, salt);
      if (unitOf(mix32(word ^ 0x52u)) < 0.45) {
        continue;
      }
      let off =
        (scaled
          - vec2f(other)
          - vec2f(unitOf(word), unitOf(mix32(word)))) * 1.4;
      let r = length(off);
      let reach = 0.25 + 0.4 * unitOf(mix32(word ^ 0x99u));
      let handed = select(-1.0, 1.0, (word & 1u) == 1u);
      let pitch = 0.05 + 0.05 * r / reach;
      let turn = r / pitch - handed * atan2(off.y, off.x) / 6.2832;
      let line = 1.0 - smoothstep(0.03, 0.09, abs(fract(turn) - 0.5));
      sum += line * step(r, reach) * smoothstep(0.02, 0.06, r);
    }
  }
  return sum;
}

/// A side of the tank: the trails as strings of bubbles, the crosses the
/// cameras measure from, and the dark liquid behind.
fn tank(s: Surf, salt: u32) -> Material {
  let beaded = 0.45 + 0.55 * step(0.35, valueNoise(s.uv * 170.0, salt + 20u));
  let trail =
    clamp(rays(s.uv, salt) + curls(s.uv, salt + 7u), 0.0, 1.0) * beaded;
  let at = repeated(s.uv, vec2f(1.25));
  let fiducial =
    step(min(abs(at.x), abs(at.y)), 0.004) * step(
      max(abs(at.x), abs(at.y)),
      0.05,
    );
  let depth = fbm(s.uv * 0.7 + vec2f(0.0, s.time * 0.01), salt + 30u, 4);
  let liquid = vec3f(0.004, 0.03, 0.04) * (0.4 + 1.2 * depth);
  let stray = step(0.9965, valueNoise(s.uv * 90.0, salt + 40u));
  let glow =
    vec3f(0.75, 0.95, 1.0) * (1.5 * trail + 0.8 * stray) + vec3f(
      0.01,
      0.05,
      0.06,
    ) * depth;
  let m =
    Material(
      mix(liquid, vec3f(0.5), fiducial),
      glow * (1.0 - fiducial),
      0.75,
      vec3f(0.0),
    );
  return embossed(s, m, 0.3 * depth + trail, 0.003);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return tank(s, 521u);
    }
    case FLOOR, OWNED: {
      return tank(s, 522u);
    }
    case CEILING: {
      let m = tank(s, 523u);
      return
        Material(
          m.albedo,
          m.emission + lampGlow(s, lamps()),
          m.gloss,
          m.relief,
        );
    }
    case TRIM: {
      let bolt = tiling(s.uv, 0.12, 0.05, 524u);
      return embossed(s, polished(vec3f(0.08, 0.09, 0.1), 0.6), bolt.x, 0.004);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),eH={name:"Bubble chamber",air:(0,o.s)((0,o.L)(1288)),pillar:.018,dark:.25,sound:{footing:"metal",hum:25,air:.15,echo:3.5},decor:[{thing:"tank",perRoom:.3},{thing:"pipe",perRoom:.6},{thing:"ladder",perRoom:.15},{thing:"cable-reel",perRoom:.2}],shader:{...eG,needs:[...eG.needs,(0,v.f)("bubble-chamber",{lamp:[.75,.95,1.1],ambient:[.001,.004,.005],grid:2,panel:[.26,.26],stutter:.5,visibility:50,exposure:1.2,glow:.4,fringe:.008,vignette:.6,noise:.035})]}},eP=(0,y.K)("cube/entities/theme/laboratory/circuit-board/config/circuit-board",`
/// Copper on the board: x is 1 on a trace or a via's ring, y on the ring
/// alone, z in the via's drilled hole. Traces run in buses, a block of board
/// to each, and change lanes on the diagonal.
fn copper(uv: vec2f, salt: u32) -> vec3f {
  let word = cellHash(vec2i(floor(uv / 1.25)), salt);
  let q = select(uv, uv.yx, (word & 1u) == 1u);
  let pitch = 0.07;
  let run = q.x / 0.62;
  let jog = floor(run) + clamp((fract(run) - 0.5) * 0.62 / pitch, 0.0, 1.0);
  let lane = q.y / pitch + jog;
  let laid = step(0.4, unitOf(hashOf(bitcast<u32>(i32(floor(lane))), word)));
  let trace = laid * (1.0 - smoothstep(0.17, 0.24, abs(fract(lane) - 0.5)));
  let via = worley(uv / 0.31, salt + 1u);
  let drilled = step(0.55, via.y);
  let ring = drilled * (1.0 - smoothstep(0.13, 0.16, via.x));
  let hole = drilled * (1.0 - smoothstep(0.05, 0.07, via.x));
  return vec3f(max(trace, ring), ring, hole);
}

const GOLD = vec3f(0.7, 0.5, 0.14);

/// The green mask, paler where \`copper\` runs under it.
fn solderMask(copper: f32) -> vec3f {
  return mix(vec3f(0.012, 0.085, 0.04), vec3f(0.03, 0.2, 0.09), copper);
}

fn streets(s: Surf) -> Material {
  let metal = copper(s.uv, 441u);
  // Silkscreen: the outline of a part never fitted, one to a cell.
  let cell = s.uv / 0.625;
  let word = cellHash(vec2i(floor(cell)), 442u);
  let size = vec2f(0.12 + 0.2 * unitOf(word), 0.1 + 0.16 * unitOf(mix32(word)));
  let box = abs(fract(cell) - 0.5) - size;
  let fitted = step(0.6, unitOf(mix32(word ^ 0x44u)));
  let outline = fitted * (1.0 - smoothstep(0.0, 0.012, abs(max(box.x, box.y))));
  let pad =
    fitted
      * step(box.y, -0.02)
      * step(abs(box.x + 0.03), 0.02)
      * step(0.3, fract(cell.y * 12.0));
  let weave = valueNoise(s.uv * 220.0, 443u);
  let mask = solderMask(metal.x) * (0.9 + 0.15 * weave);
  var albedo = mix(mask, GOLD, metal.y);
  albedo =
    mix(albedo, vec3f(0.62, 0.64, 0.6), max(outline * (1.0 - metal.y), pad));
  albedo = mix(albedo, vec3f(0.003), metal.z);
  let m =
    polished(
      albedo,
      mix(0.72, 0.85, max(metal.y, pad))
        * (1.0 - metal.z)
        * (1.0 - 0.6 * outline),
    );
  return embossed(s, m, metal.x + 2.0 * pad - 3.0 * metal.z, 0.003);
}

fn towers(s: Surf) -> Material {
  let h = s.p.y;
  let metal = copper(vec2f(s.uv.x, h), 444u);
  let mask = solderMask(metal.x);
  // Gold fingers for a skirting.
  let finger =
    (1.0 - smoothstep(0.3, 0.304, h))
      * step(0.03, h)
      * step(0.25, fract(s.uv.x / 0.09));
  // A chip to each bay, its legs along its foot and its head.
  let across = fract(s.uv.x / 1.25) * 1.25;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / 1.25))), s.seed ^ 0x44u);
  let half = 0.3 + 0.25 * unitOf(word);
  let top = 1.5 + 0.55 * unitOf(mix32(word));
  let box = vec2f(abs(across - 0.625) - half, max(h - top, 0.5 - h));
  let fitted = uncut(s, 1.25);
  let body = fitted * (1.0 - smoothstep(0.0, 0.006, max(box.x, box.y)));
  let leg =
    fitted
      * (1.0 - smoothstep(0.0, 0.004, box.x))
      * step(0.4, fract(across / 0.05))
      * (1.0 - smoothstep(0.0, 0.004, max(h - top - 0.06, 0.44 - h)))
      * (1.0 - body);
  // Windows: a few lit, and the lit ones change with the minute.
  let pane = vec2f(across, h) / vec2f(0.075, 0.11);
  let lit =
    hashOf(
      cellHash(vec2i(floor(pane)), word),
      u32(s.time / 60.0) / 2u + s.hour,
    );
  let glass =
    body
      * step(box.x, -0.05)
      * step(box.y, -0.08)
      * step(0.25, fract(pane.x))
      * step(0.3, fract(pane.y));
  let on = glass * step(0.86, unitOf(lit));
  let mould = valueNoise(s.uv * 150.0, 445u);
  let notch =
    body * (1.0 - smoothstep(
      0.03,
      0.035,
      length(vec2f(across - 0.625 + half - 0.08, h - top + 0.08)),
    ));
  var albedo = mix(mask, GOLD, max(metal.y * (1.0 - body), finger));
  albedo = mix(albedo, vec3f(0.022, 0.022, 0.025) * (0.8 + 0.4 * mould), body);
  albedo = mix(albedo, vec3f(0.5, 0.52, 0.5), max(leg, 0.3 * notch));
  albedo = mix(albedo, vec3f(0.004), glass);
  let warm =
    mix(
      vec3f(1.0, 0.62, 0.2),
      vec3f(0.6, 0.85, 1.0),
      step(0.8, unitOf(mix32(lit))),
    );
  let gloss = mix(0.7, 0.3, body) + 0.6 * glass + 0.5 * max(leg, finger);
  let wall =
    Material(albedo, warm * 1.6 * on, clamp(gloss, 0.0, 0.95), vec3f(0.0));
  return
    embossed(
      s,
      wall,
      metal.x * (1.0 - body) + 6.0 * body + 3.0 * leg - glass + 2.0 * finger,
      0.004,
    );
}

fn underside(s: Surf) -> Material {
  let joint = worley(s.uv / 0.1, 446u);
  let soldered = step(0.7, joint.y) * (1.0 - smoothstep(0.16, 0.22, joint.x));
  let metal = copper(s.uv, 447u);
  let mask = mix(vec3f(0.008, 0.05, 0.03), vec3f(0.02, 0.12, 0.06), metal.x);
  let m =
    Material(
      mix(mask, vec3f(0.55, 0.57, 0.56), soldered),
      lampGlow(s, lamps()),
      mix(0.5, 0.9, soldered),
      vec3f(0.0),
    );
  return
    embossed(s, m, soldered * (1.0 - joint.x * 3.0) + 0.3 * metal.x, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return towers(s);
    }
    case FLOOR, OWNED: {
      return streets(s);
    }
    case CEILING: {
      return underside(s);
    }
    case TRIM: {
      // A capacitor: a blue sleeve with its stripe, crimped near the foot.
      let stripe = band(fract(s.uv.x / 0.3) * 0.3, 0.15, 0.05);
      let sleeve = mix(vec3f(0.02, 0.04, 0.2), vec3f(0.5, 0.52, 0.55), stripe);
      return embossed(s, polished(sleeve, 0.6), band(s.p.y, 0.25, 0.03), -0.01);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),eB={name:"Circuit board",air:(0,o.s)((0,o.L)(133894)),pillar:.03,dark:.12,sound:{footing:"hollow",hum:180,air:.3,echo:1.1},decor:[{thing:"server-rack",perRoom:.8},{thing:"cable-reel",perRoom:.3},{thing:"monolith",perRoom:.2},{thing:"socket",perRoom:1},{thing:"vent",perRoom:.4}],shader:{...eP,needs:[...eP.needs,(0,v.f)("circuit-board",{lamp:[1.3,1.5,1.2],ambient:[.003,.008,.005],grid:3,panel:[.22,.12],stutter:.1,visibility:48,exposure:1.15,glow:.3,fringe:.006,vignette:.42,noise:.016})]}},e$=(0,y.K)("cube/entities/theme/laboratory/clean-room/config/clean-room",`
fn accessFloor(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.006, 361u);
  let at = fract(s.uv / 0.625);
  let inset = step(0.1, min(min(at.x, 1.0 - at.x), min(at.y, 1.0 - at.y)));
  // One panel in three is drilled for the air going down.
  let vented = step(0.66, tile.y) * inset;
  let near = 1.0 / (1.0 + s.far * s.far / 40.0);
  let hole = 1.0 - smoothstep(0.22, 0.3, length(fract(s.uv / 0.04) - 0.5));
  let drilled = vented * mix(0.3, hole, near);
  let speck = valueNoise(s.uv * 160.0, 362u);
  let vinyl =
    vec3f(0.5, 0.53, 0.55) * (0.93 + 0.1 * speck) * (0.95 + 0.08 * tile.y);
  let albedo =
    mix(vec3f(0.08, 0.09, 0.1), vinyl, tile.x) * (1.0 - 0.9 * drilled);
  let scuff = fbm(s.uv * 1.1, 363u, 3);
  let panel = polished(albedo, (0.8 - 0.35 * scuff) * (1.0 - drilled));
  return embossed(s, panel, tile.x - hole * vented, 0.002);
}

/// The yellow room seen through a wall's window: its lamps, and the dark
/// shapes of what stands under them.
fn yellowRoom(s: Surf, along: f32) -> vec3f {
  let lampRow = band(s.p.y, 1.68, 0.03) * step(0.3, fract(along * 2.5));
  let kit =
    step(
      s.p.y,
      1.1 + 0.45 * unitOf(
        hashOf(bitcast<u32>(i32(floor(along * 9.0))), s.seed ^ 0x24u),
      ),
    );
  let glow = 0.5 + 0.5 * fbm(vec2f(along * 2.0, s.p.y * 2.0), 364u, 3);
  return
    vec3f(1.0, 0.62, 0.04) * (0.5 * glow * (1.0 - 0.85 * kit) + 5.0 * lampRow);
}

fn cleanWall(s: Surf) -> Material {
  let h = s.p.y;
  let bay = floor(s.uv.x / 1.25);
  let across = fract(s.uv.x / 1.25) * 1.25;
  let toSeam = min(across, 1.25 - across);
  let joint = 1.0 - smoothstep(0.004, 0.009, toSeam);
  let peel = fbm(s.uv * 60.0, 365u, 2);
  let white = vec3f(0.6, 0.63, 0.64) * (0.95 + 0.06 * peel);
  // Louvres to knee height take the air back.
  let grille =
    step(0.08, h) * (1.0 - smoothstep(0.52, 0.524, h)) * step(0.1, toSeam);
  let slat = fract(h / 0.04);
  let gap = grille * (1.0 - smoothstep(0.3, 0.45, slat));
  let glazed =
    step(0.55, unitOf(hashOf(bitcast<u32>(i32(bay)), s.seed ^ 0x36u))) * uncut(
      s,
      1.25,
    );
  let pane = max(abs(across - 0.625) - 0.4, abs(h - 1.4) - 0.34);
  let window = glazed * (1.0 - smoothstep(0.0, 0.006, pane));
  let frame = glazed * (1.0 - smoothstep(0.03, 0.036, pane)) - window;
  let steel = vec3f(0.42, 0.44, 0.46);
  var albedo = mix(white, vec3f(0.07, 0.08, 0.09), max(joint, gap));
  albedo = mix(albedo, steel, max(frame, 1.0 - smoothstep(0.06, 0.064, h)));
  albedo = mix(albedo, vec3f(0.015, 0.012, 0.004), window);
  let gloss = mix(0.35 + 0.3 * frame, 0.95, window);
  let wall =
    Material(albedo, yellowRoom(s, s.uv.x) * window, gloss, vec3f(0.0));
  return
    embossed(
      s,
      wall,
      0.04 * peel + slat * grille - 2.0 * joint - 3.0 * window + 2.0 * frame,
      0.004,
    );
}

fn filterCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.03, 366u);
  let near = 1.0 / (1.0 + s.far * s.far / 30.0);
  let mesh = fract(s.uv / 0.02) - 0.5;
  let pleat = mix(0.5, smoothstep(0.1, 0.4, abs(mesh.x)), near);
  let face =
    vec3f(0.5, 0.52, 0.52) * (0.7 + 0.3 * pleat) * (0.94 + 0.06 * tile.y);
  let bar = vec3f(0.55, 0.57, 0.58);
  let ceiling =
    Material(
      mix(bar, face, tile.x),
      lampGlow(s, lamps()),
      0.4 * (1.0 - tile.x),
      vec3f(0.0),
    );
  return embossed(s, ceiling, pleat * tile.x * near - 2.0 * tile.x, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return cleanWall(s);
    }
    case FLOOR, OWNED: {
      return accessFloor(s);
    }
    case CEILING: {
      return filterCeiling(s);
    }
    case TRIM: {
      let brushed = valueNoise(vec2f(s.uv.x * 8.0, s.uv.y * 260.0), 367u);
      return polished(vec3f(0.5, 0.52, 0.54) * (0.85 + 0.2 * brushed), 0.6);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),eK={name:"Clean room",air:(0,o.s)((0,o.L)(0xd3e0e4)),pillar:.02,dark:0,sound:{footing:"hollow",hum:120,air:.7,echo:.5},decor:[{thing:"lab-bench",perRoom:.6},{thing:"locker",perRoom:.5},{thing:"vent",perRoom:1},{thing:"bin",perRoom:.3},{thing:"mirror",perRoom:.15}],shader:{...e$,needs:[...e$.needs,(0,v.f)("clean-room",{lamp:[1.25,1.36,1.42],ambient:[.03,.034,.036],grid:3,panel:[.12,1.35],stutter:0,visibility:34,exposure:1,glow:.2,fringe:.003,vignette:.22,noise:.008})]}},ej=(0,y.K)("cube/entities/theme/laboratory/cold-room/config/cold-room",`
/// Hoar frost, 0 to 1: needles thick where \`much\` is high.
fn frost(uv: vec2f, much: f32, salt: u32) -> f32 {
  let needles = worley(uv * 26.0, salt);
  let fern = fbm(uv * 7.0, salt + 1u, 4);
  return smoothstep(0.75, 0.35, needles.x + 1.1 * (1.0 - much) - 0.5 * fern);
}

fn treadPlate(s: Surf) -> Material {
  // Raised bars in a herringbone, one every eight centimetres.
  let cell = s.uv / 0.08;
  let at = fract(cell) - 0.5;
  let turned = f32((i32(floor(cell.x)) + i32(floor(cell.y))) & 1);
  let bar =
    mix(
      vec2f(at.x + at.y, at.x - at.y),
      vec2f(at.x - at.y, at.x + at.y),
      turned,
    );
  let raised =
    (1.0 - smoothstep(0.08, 0.14, abs(bar.x))) * (1.0 - smoothstep(
      0.4,
      0.5,
      abs(bar.y),
    ));
  let near = 1.0 / (1.0 + s.far * s.far / 50.0);
  let ice = smoothstep(0.42, 0.6, fbm(s.uv * 0.8, s.seed ^ 0x81u, 4));
  let rime = frost(s.uv, 0.25 + 0.6 * ice, 381u);
  let steel =
    vec3f(0.3, 0.33, 0.36) * (0.8 + 0.3 * valueNoise(s.uv * 120.0, 382u));
  let albedo =
    mix(
      mix(steel, vec3f(0.36, 0.46, 0.52), 0.6 * ice),
      vec3f(0.7, 0.76, 0.8),
      rime,
    );
  let plate = polished(albedo, mix(0.6, 0.92, ice) * (1.0 - 0.9 * rime));
  return
    embossed(s, plate, raised * near * (1.0 - 0.7 * ice) + 0.4 * rime, 0.004);
}

fn coldPanel(s: Surf) -> Material {
  let h = s.p.y;
  let across = fract(s.uv.x / 1.0);
  let rib = abs(fract(s.uv.x / 0.125) - 0.5);
  let ribbed = smoothstep(0.3, 0.42, rib);
  let joint = 1.0 - smoothstep(0.006, 0.012, min(across, 1.0 - across));
  let creep =
    1.0
      - h / ROOM.y
      + 0.5 * fbm(vec2f(s.uv.x * 0.7, 0.0), s.seed ^ 0x82u, 3)
      - 0.35;
  let rime = frost(s.uv, clamp(creep + 0.5 * joint, 0.0, 1.0), 383u);
  let icicle =
    smoothstep(
      0.5,
      0.9,
      fbm(vec2f(s.uv.x * 14.0, s.uv.y * 0.6), s.seed ^ 0x83u, 3),
    ) * smoothstep(1.2, ROOM.y, h);
  let enamel =
    vec3f(0.5, 0.55, 0.58) * (0.9 + 0.1 * ribbed) * (1.0 - 0.8 * joint);
  let albedo = mix(enamel, vec3f(0.72, 0.79, 0.84), max(rime, 0.7 * icicle));
  let sparkle = step(0.985, valueNoise(s.uv * 300.0, 384u)) * rime;
  let wall =
    Material(
      albedo,
      vec3f(0.0),
      mix(0.5, 0.1, rime) + 0.9 * sparkle + 0.4 * icicle,
      vec3f(0.0),
    );
  return
    embossed(s, wall, 0.6 * ribbed + 0.5 * rime + icicle - 2.0 * joint, 0.006);
}

fn rimedCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 1.25, 0.012, 385u);
  let rime = frost(s.uv, 0.3 + 0.5 * fbm(s.uv * 0.6, s.seed ^ 0x84u, 3), 386u);
  let albedo =
    mix(vec3f(0.44, 0.49, 0.52) * tile.x, vec3f(0.7, 0.77, 0.82), rime);
  return
    embossed(
      s,
      glowing(albedo, lampGlow(s, lamps())),
      0.5 * rime + tile.x,
      0.004,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return coldPanel(s);
    }
    case FLOOR, OWNED: {
      return treadPlate(s);
    }
    case CEILING: {
      return rimedCeiling(s);
    }
    case TRIM: {
      let rime = frost(s.uv, 0.9 - s.p.y / ROOM.y, 387u);
      return
        polished(
          mix(vec3f(0.36, 0.39, 0.42), vec3f(0.72, 0.79, 0.84), rime),
          0.6 * (1.0 - rime),
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),eU={name:"Cold room",air:(0,o.s)((0,o.L)(0x9ab6c6)),pillar:.02,dark:.15,sound:{footing:"metal",hum:50,air:.8,echo:.9},decor:[{thing:"crate",perRoom:1},{thing:"barrel",perRoom:.5},{thing:"tank",perRoom:.4},{thing:"locker",perRoom:.3},{thing:"pipe",perRoom:.8}],shader:{...ej,needs:[...ej.needs,(0,v.f)("cold-room",{lamp:[1.5,2,2.4],ambient:[.012,.02,.028],grid:2,panel:[.9,.14],stutter:.1,visibility:21,exposure:1,glow:.3,fringe:.004,vignette:.3,noise:.014})]}},eY=(0,y.K)("cube/entities/theme/laboratory/small-world/lib/small-world",`
/// The word of the honeycomb cell whose middle is \`middle\`.
fn combHash(middle: vec2f, salt: u32) -> u32 {
  return cellHash(vec2i(round(middle * vec2f(2.0, 1.1547005))), salt);
}

/// A ball of radius \`radius\` seen from above, \`off\` from its middle: its
/// height there, 1 at the top and 0 from its rim outward.
fn dome(off: vec2f, radius: f32) -> f32 {
  return sqrt(max(1.0 - dot(off, off) / (radius * radius), 0.0));
}

/// Cells of a unit lattice grown until they meet: x is how far the point is
/// inside its cell, 0 on the line where two meet, y and z are the cell's own
/// two random numbers in [0, 1), and w is the distance to the cell's own point.
fn shards(p: vec2f, salt: u32) -> vec4f {
  let cell = vec2i(floor(p));
  var first = 8.0;
  var second = 8.0;
  var nearest = 0u;
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let word = cellHash(other, salt);
      let point = vec2f(other) + vec2f(unitOf(word), unitOf(mix32(word)));
      let distance = length(point - p);
      if (distance < first) {
        second = first;
        first = distance;
        nearest = word;
      } else if (distance < second) {
        second = distance;
      }
    }
  }
  return
    vec4f(
      second - first,
      unitOf(mix32(nearest ^ 0xa5a5a5a5u)),
      unitOf(mix32(nearest ^ 0x3c3c3c3cu)),
      first,
    );
}
`,w.f),eQ=(0,y.K)("cube/entities/theme/laboratory/crystal/config/crystal",`
const INNER_LIGHT = vec3f(0.25, 0.5, 0.9);

/// A wall's own sideways direction, so a facet can be tilted in its plane.
fn alongOf(s: Surf) -> vec3f {
  return vec3f(-s.normal.z, 0.0, s.normal.x);
}

fn facets(s: Surf) -> Material {
  // Tall shards: the lattice is stretched upward.
  let shard = shards(s.uv * vec2f(2.6, 1.1), 431u);
  let seam = 1.0 - smoothstep(0.0, 0.05, shard.x);
  let tilt =
    alongOf(s) * (shard.y - 0.5) * 1.3 + vec3f(0.0, 1.0, 0.0)
      * (shard.z - 0.5)
      * 0.9;
  let veil = fbm(s.uv * 3.0 + shard.y * 30.0, 432u, 4);
  let flaw =
    1.0 - smoothstep(
      0.0,
      0.03,
      abs(fbm(s.uv * 2.0 + shard.z * 9.0, 433u, 3) - 0.5),
    );
  let body =
    mix(
      vec3f(0.12, 0.2, 0.3),
      vec3f(0.5, 0.62, 0.7),
      veil,
    ) * (0.6 + 0.6 * shard.z);
  let albedo =
    mix(
      body,
      vec3f(0.75, 0.85, 0.95),
      max(0.8 * seam, 0.5 * flaw * step(0.5, shard.y)),
    );
  // Light caught inside a shard and let out again along its seams.
  let inner = INNER_LIGHT * 0.12 * (seam + 0.6 * veil * veil);
  return Material(albedo, inner, 0.92 - 0.5 * seam, tilt);
}

fn salt(s: Surf) -> Material {
  // Hopper crystals: squares grown in steps toward their middles.
  let cell = s.uv / 0.9;
  let at = abs(fract(cell) - 0.5) * 2.0;
  let ring = max(at.x, at.y);
  let own = unitOf(cellHash(vec2i(floor(cell)), 434u));
  let steps = 3.0 + floor(own * 4.0);
  let terrace = floor(ring * steps) / steps;
  let riser = 1.0 - smoothstep(0.0, 0.05, fract(ring * steps));
  let cloud = fbm(s.uv * 2.5, 435u, 4);
  let halite =
    mix(vec3f(0.16, 0.2, 0.27), vec3f(0.3, 0.22, 0.24), own)
      * (0.55 + 0.5 * cloud)
      * (0.6 + 0.4 * terrace);
  let albedo = mix(halite, vec3f(0.55, 0.6, 0.66), 0.7 * riser);
  let slab = Material(albedo, INNER_LIGHT * 0.05 * riser, 0.88, vec3f(0.0));
  return embossed(s, slab, terrace - 0.2 * riser, 0.06);
}

fn geode(s: Surf) -> Material {
  let tooth = shards(s.uv * 4.5, 436u);
  let seam = 1.0 - smoothstep(0.0, 0.06, tooth.x);
  let amethyst =
    mix(
      vec3f(0.1, 0.03, 0.2),
      vec3f(0.45, 0.2, 0.62),
      tooth.y,
    ) * (1.3 - tooth.w);
  let glint = pow(tooth.z, 6.0);
  let m =
    Material(
      mix(amethyst, vec3f(0.6, 0.5, 0.75), seam),
      lampGlow(s, lamps()) + vec3f(0.3, 0.1, 0.6) * 0.25 * glint,
      0.85,
      vec3f(0.0),
    );
  return embossed(s, m, 1.0 - tooth.w, 0.1);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return facets(s);
    }
    case FLOOR, OWNED: {
      return salt(s);
    }
    case CEILING: {
      return geode(s);
    }
    case TRIM: {
      let veil = fbm(s.uv * vec2f(8.0, 1.5), 437u, 4);
      return
        Material(
          mix(vec3f(0.3, 0.4, 0.5), vec3f(0.7, 0.8, 0.9), veil),
          INNER_LIGHT * 0.2 * veil,
          0.95,
          vec3f(0.0),
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,w.f,eY,i.f,b.f,h.f),eV={name:"Crystal",air:(0,o.s)((0,o.L)(328720)),pillar:.026,dark:.1,sound:{footing:"tile",hum:0,air:.05,echo:3.2},decor:[{thing:"monolith",perRoom:.5},{thing:"mirror",perRoom:.5},{thing:"crate",perRoom:.15},{thing:"staircase",perRoom:.1}],shader:{...eQ,needs:[...eQ.needs,(0,v.f)("crystal",{lamp:[1,1.06,1.35],ambient:[.008,.01,.02],grid:3,panel:[.16,.16],stutter:0,visibility:45,exposure:1.1,glow:.35,fringe:.012,vignette:.45,noise:.012})]}},eX=(0,y.K)("cube/entities/theme/laboratory/darkroom/config/darkroom",`
fn wetConcrete(s: Surf) -> Material {
  let grit = fbm(s.uv * 12.0, 391u, 4);
  let dip = fbm(s.uv * 0.7, s.seed ^ 0x91u, 4);
  let pool = smoothstep(0.44, 0.52, dip);
  let duck = tiling(s.uv, 0.5, 0.03, 392u).x;
  let albedo = vec3f(0.1, 0.1, 0.1) * (0.7 + 0.6 * grit) * (1.0 - 0.6 * pool);
  let slab = polished(albedo, mix(0.45, 0.98, pool));
  return embossed(s, slab, (1.0 - pool) * (grit + 0.6 * duck), 0.003);
}

/// A print on the line: paper with a picture half arrived — a horizon, and
/// something standing on it.
fn print(at: vec2f, word: u32) -> f32 {
  let horizon = 0.35 + 0.3 * unitOf(word);
  let figure =
    (1.0 - smoothstep(0.03, 0.05, abs(at.x - 0.3 - 0.4 * unitOf(mix32(word)))))
      * step(horizon, at.y)
      * step(at.y, horizon + 0.3);
  let ground = step(at.y, horizon) * (0.3 + 0.3 * fbm(at * 9.0, word, 3));
  let sky = step(horizon, at.y) * (0.75 + 0.2 * fbm(at * 4.0, word + 7u, 3));
  let developed = fbm(at * 2.0, word + 3u, 2);
  return
    mix(
      0.85,
      (ground + sky) * (1.0 - 0.8 * figure),
      smoothstep(0.2, 0.7, developed),
    );
}

fn blackout(s: Surf) -> Material {
  let h = s.p.y;
  // Heavy cloth in folds, deeper toward the hem.
  let sway = 0.5 * valueNoise(vec2f(s.uv.x * 1.3, h * 0.6), s.seed ^ 0x92u);
  let fold = sin((s.uv.x + 0.07 * sway * (1.2 - h / ROOM.y)) * 26.0);
  let nap = valueNoise(s.uv * vec2f(500.0, 160.0), 393u);
  let velvet =
    vec3f(0.035, 0.03, 0.03) * (0.6 + 0.5 * nap) * (0.75 + 0.25 * fold);
  let rail = band(h, ROOM.y - 0.08, 0.03);
  // Prints hang from a line at eye height, one every forty centimetres.
  let slot = floor(s.uv.x / 0.4);
  let word = hashOf(bitcast<u32>(i32(slot)), s.seed ^ 0x93u);
  let hung = step(0.45, unitOf(word)) * uncut(s, 0.4);
  let at = vec2f((fract(s.uv.x / 0.4) - 0.15) / 0.7, (h - 1.22) / 0.36);
  let inside =
    hung
      * step(0.0, at.x)
      * step(at.x, 1.0)
      * step(0.0, at.y)
      * step(at.y, 1.0);
  let sag = 1.62 - 0.02 * sin(fract(s.uv.x / 0.4) * 3.14159);
  let line = band(h, sag, 0.004);
  let peg = hung * band(fract(s.uv.x / 0.4), 0.5, 0.05) * band(h, 1.59, 0.05);
  var albedo = mix(velvet, vec3f(0.3, 0.3, 0.3), rail);
  albedo = mix(albedo, vec3f(0.5, 0.48, 0.42) * print(at, word), inside);
  albedo = mix(albedo, vec3f(0.4, 0.3, 0.15), max(line, peg));
  let wall = polished(albedo, 0.5 * rail + 0.35 * inside);
  return
    embossed(
      s,
      wall,
      (fold + 0.1 * nap) * (1.0 - inside) + 3.0 * peg,
      0.02 * (1.0 - inside) + 0.002,
    );
}

fn blackCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.01, 394u);
  let board =
    vec3f(0.035, 0.032, 0.03)
      * (0.7 + 0.5 * fbm(s.uv * 30.0, 395u, 3))
      * tile.x;
  // A safelight is a small glass box: bright at its bulb, dull at its rim.
  let off = repeated(s.p.xz, ROOM.xz / 2.0);
  let bulb = exp(-dot(off, off) * 90.0);
  return
    embossed(
      s,
      glowing(board, lampGlow(s, lamps()) * (0.35 + 2.0 * bulb)),
      tile.x,
      0.004,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return blackout(s);
    }
    case FLOOR, OWNED: {
      return wetConcrete(s);
    }
    case CEILING: {
      return blackCeiling(s);
    }
    case TRIM: {
      return polished(vec3f(0.03, 0.03, 0.03), 0.5);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),eZ={name:"Darkroom",air:(0,o.s)((0,o.L)(655360)),pillar:.018,dark:.2,sound:{footing:"wet",hum:0,air:.1,echo:.4},decor:[{thing:"lab-bench",perRoom:.8},{thing:"tank",perRoom:.5},{thing:"curtain",perRoom:.6},{thing:"wall-clock",perRoom:.3},{thing:"bin",perRoom:.3},{thing:"drain",perRoom:.4}],shader:{...eX,needs:[...eX.needs,(0,v.f)("darkroom",{lamp:[2.6,.1,.03],ambient:[.004,5e-4,3e-4],grid:2,panel:[.3,.22],stutter:0,visibility:30,exposure:1.5,glow:.4,fringe:.007,vignette:.5,noise:.03})]}},eJ=(0,y.K)("cube/entities/theme/laboratory/figure/config/figure",`
/// Organelles as a diagram has them: beans with a zigzag inside, a nucleus
/// with its nucleolus, stacks of flattened sacs, dots.
fn organelles(s: Surf) -> Material {
  let site = shards(s.uv * 0.55, 491u);
  let cytoplasm = vec3f(0.62, 0.72, 0.5);
  var albedo = cytoplasm;
  let kind = site.y;
  let turn = site.z * 6.2832;
  let lay = vec2f(cos(turn), sin(turn));
  let along = dot(s.uv, lay);
  let squash =
    site.w * (1.0 + 0.8 * abs(sin(atan2(lay.y, lay.x) * 2.0 + site.z)));
  if (kind < 0.4) {
    // A mitochondrion: orange, its inner folds drawn as a zigzag.
    let bean = 1.0 - smoothstep(0.26, 0.262, squash);
    let fold =
      step(abs(fract(along * 6.0) - 0.5), 0.12) * (1.0 - smoothstep(
        0.17,
        0.172,
        squash,
      ));
    albedo =
      mix(
        albedo,
        mix(vec3f(0.78, 0.42, 0.14), vec3f(0.45, 0.16, 0.06), fold),
        bean,
      );
  } else if (kind < 0.6) {
    // A nucleus: violet, with one dark spot.
    let ball = 1.0 - smoothstep(0.36, 0.362, site.w);
    let spot = 1.0 - smoothstep(0.1, 0.102, site.w);
    albedo =
      mix(
        albedo,
        mix(vec3f(0.5, 0.4, 0.72), vec3f(0.22, 0.14, 0.4), spot),
        ball,
      );
  } else if (kind < 0.82) {
    // Stacked sacs: blue bars, shorter toward the edges of the stack.
    let stack =
      (1.0 - smoothstep(0.3, 0.302, site.w)) * step(
        abs(fract(along * 9.0) - 0.5),
        0.2,
      );
    albedo = mix(albedo, vec3f(0.3, 0.48, 0.72), stack);
  }
  let dotted = worley(s.uv * 9.0, 492u);
  let ribosome =
    step(0.75, dotted.y)
      * (1.0 - smoothstep(0.1, 0.11, dotted.x))
      * step(0.4, site.w);
  albedo = mix(albedo, vec3f(0.3, 0.2, 0.15), ribosome);
  return matte(albedo);
}

/// The membrane as two rows of lollipops, heads out and tails in, and above
/// it the callouts: a rule, and a box with lines for words.
fn bilayer(s: Surf) -> Material {
  let h = s.p.y;
  let across = fract(s.uv.x / 0.14) - 0.5;
  let mid = 0.85;
  let side = sign(h - mid);
  let off = abs(h - mid);
  let head =
    1.0 - smoothstep(0.052, 0.054, length(vec2f(across * 0.14, off - 0.42)));
  let tail =
    step(abs(abs(across) - 0.14), 0.035) * step(0.04, off) * step(off, 0.37);
  let ground =
    mix(vec3f(0.74, 0.8, 0.86), vec3f(0.62, 0.72, 0.5), step(side, 0.0));
  var albedo = mix(ground, vec3f(0.9, 0.84, 0.6), step(off, 0.47));
  albedo = mix(albedo, vec3f(0.35, 0.3, 0.25), tail);
  albedo =
    mix(
      albedo,
      mix(vec3f(0.82, 0.3, 0.26), vec3f(0.3, 0.42, 0.75), step(side, 0.0)),
      head,
    );
  // One callout a bay: a leader from the membrane up to a box of blank lines.
  let bay = fract(s.uv.x / 1.25) * 1.25;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / 1.25))), s.seed ^ 0x49u);
  let called = step(0.35, unitOf(word)) * uncut(s, 1.25);
  let leader =
    called
      * step(abs(bay - 0.3), 0.004)
      * step(1.32, h)
      * step(h, 1.7)
      * step(0.5, fract(h * 25.0));
  let box = vec2f(abs(bay - 0.62) - 0.34, abs(h - 1.85) - 0.14);
  let card = called * (1.0 - smoothstep(0.0, 0.003, max(box.x, box.y)));
  let written =
    card
      * step(box.x, -0.04)
      * step(abs(fract((h - 1.71) / 0.07) - 0.5), 0.12)
      * step(fract(bay * 3.1 + unitOf(mix32(word))), 0.8 - 0.3 * step(1.85, h));
  albedo = mix(albedo, vec3f(0.88, 0.86, 0.8), card);
  albedo = mix(albedo, vec3f(0.2, 0.18, 0.2), max(leader, written));
  return matte(albedo);
}

fn pageCeiling(s: Surf) -> Material {
  // Registration crosses, as on a printer's sheet.
  let at = repeated(s.uv, vec2f(1.25));
  let mark =
    step(min(abs(at.x), abs(at.y)), 0.006) * step(
      max(abs(at.x), abs(at.y)),
      0.09,
    );
  return
    glowing(mix(vec3f(0.8, 0.78, 0.7), vec3f(0.2), mark), lampGlow(s, lamps()));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return bilayer(s);
    }
    case FLOOR, OWNED: {
      return organelles(s);
    }
    case CEILING: {
      return pageCeiling(s);
    }
    case TRIM: {
      return matte(vec3f(0.5, 0.4, 0.72));
    }
    default: {
      let m = stuff(s);
      return Material(m.albedo, m.emission, 0.0, vec3f(0.0));
    }
  }
}

fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.8, 0.8, 0.76),
      vec3f(0.3, 0.3, 0.29),
      2,
      vec2f(0.5, 0.5),
      0.0,
    );
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 90.0);
}

/// The ink where the picture at \`uv\` has an edge: where what is seen
/// steps away in depth, or changes colour.
fn inkAt(l: Lens, uv: vec2f) -> f32 {
  let px = 1.2 / l.size;
  let here = sceneAt(uv);
  let east = sceneAt(uv + vec2f(px.x, 0.0));
  let west = sceneAt(uv - vec2f(px.x, 0.0));
  let south = sceneAt(uv + vec2f(0.0, px.y));
  let north = sceneAt(uv - vec2f(0.0, px.y));
  let step_ =
    abs(east.a + west.a - 2.0 * here.a) + abs(south.a + north.a - 2.0 * here.a);
  let hue = length(east.rgb - west.rgb) + length(south.rgb - north.rgb);
  return
    max(
      smoothstep(0.01, 0.04, step_ / max(here.a, 0.3)),
      smoothstep(0.1, 0.3, hue),
    );
}

/// The frame as a printed figure: each colour flattened to a few tints,
/// shade as hatching, an ink line round everything, on paper.
fn themeLens(l: Lens) -> vec3f {
  let seen = tonemap(sceneAt(l.uv).rgb * 1.1);
  let light = luma(seen);
  let tint = seen / max(light, 0.05);
  let tinted = tint * (floor(light * 5.0 + 0.5) / 5.0);
  let hatch =
    step(light, 0.42) * step(0.6, fract((l.pixel.x + l.pixel.y) / 6.0));
  let tooth =
    valueNoise(l.pixel / 2.5, 493u) * 0.05 + fbm(l.uv * 4.0, 494u, 3) * 0.06;
  let paper = vec3f(0.95, 0.92, 0.84) * (0.92 + tooth);
  let printed =
    paper * mix(tinted * 1.15, vec3f(0.35, 0.33, 0.4), 0.45 * hatch);
  let ink = inkAt(l, l.uv);
  return mix(printed, vec3f(0.07, 0.06, 0.1), ink * 0.92) * vignette(l, 0.12);
}
`,w.f,eY,i.f,b.f,h.f,u.f,m.f,g.f),e0=(0,o.s)((0,o.L)(0xe9e2cf)),e2=(0,y.K)("cube/entities/theme/laboratory/fluorescence/config/fluorescence",`
const DAPI = vec3f(0.08, 0.25, 1.0);
const ACTIN = vec3f(0.1, 1.0, 0.25);
const MITO = vec3f(1.0, 0.12, 0.08);

/// A thin bright thread wherever \`field\` crosses a half.
fn thread(field: f32, width: f32) -> f32 {
  return 1.0 - smoothstep(0.0, width, abs(field - 0.5));
}

/// Cells spread flat on glass: a lit outline, a speckled nucleus, fibres
/// pulled taut across each cell its own way, engines crowding the nucleus.
fn monolayer(s: Surf) -> Material {
  let cell = shards(s.uv * 0.9, 471u);
  let turn = cell.y * 6.2832;
  let lay = dot(s.uv, vec2f(cos(turn), sin(turn)));
  let near = 1.0 / (1.0 + s.far * s.far / 80.0);
  let fibre =
    pow(
      0.5 + 0.5 * sin(lay * 70.0 + 3.0 * fbm(s.uv * 2.0, 472u, 2)),
      6.0,
    ) * near + 0.15 * (1.0 - near);
  let edge = 1.0 - smoothstep(0.0, 0.05, cell.x);
  let chromatin = fbm(s.uv * 16.0, 473u, 3);
  let nucleus =
    (1.0 - smoothstep(0.13, 0.16, cell.w)) * (0.35 + 1.3
      * chromatin
      * chromatin);
  let around =
    smoothstep(0.14, 0.2, cell.w) * (1.0 - smoothstep(0.3, 0.5, cell.w));
  let worm = thread(fbm(s.uv * 5.0, 474u, 3), 0.02) * around;
  let glow =
    DAPI * 1.6 * nucleus
      + ACTIN * (0.9 * edge + 0.35 * fibre * (1.0 - nucleus))
      + MITO * 1.4 * worm;
  return Material(vec3f(0.004), glow, 0.55, vec3f(0.0));
}

/// Nerve cells: bodies with their nuclei, and green processes wandering
/// between them, beaded red where two touch.
fn neurons(s: Surf) -> Material {
  let body = worley(s.uv * 0.8, 475u);
  let soma =
    1.0 - smoothstep(0.1, 0.2, body.x + 0.05 * fbm(s.uv * 6.0, 476u, 2));
  let nucleus = 1.0 - smoothstep(0.05, 0.08, body.x);
  let wander = fbm(s.uv * 0.9, 477u, 4);
  let process =
    thread(wander, 0.012) + 0.6 * thread(fbm(s.uv * 2.1 + 9.0, 478u, 3), 0.014);
  let bead = step(0.8, valueNoise(s.uv * 40.0, 479u)) * thread(wander, 0.03);
  let pulse = 0.75 + 0.25 * sin(s.time * 0.9 + wander * 30.0);
  let glow =
    ACTIN * (0.8 * process * pulse + 0.35 * soma)
      + DAPI * 1.5 * nucleus
      + MITO * 1.6 * bead;
  return Material(vec3f(0.004), glow, 0.2, vec3f(0.0));
}

/// Overhead, what drifted out of focus: soft blue discs.
fn outOfFocus(s: Surf) -> Material {
  let blur = worley(s.uv * 0.7, 480u);
  let disc = step(0.4, blur.y) * (1.0 - smoothstep(0.1, 0.3, blur.x)) * 0.35;
  let speck = step(0.992, valueNoise(s.uv * 60.0, 481u));
  return
    glowing(
      vec3f(0.004),
      lampGlow(s, lamps()) + DAPI * disc + ACTIN * 0.8 * speck,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return neurons(s);
    }
    case FLOOR, OWNED: {
      return monolayer(s);
    }
    case CEILING: {
      return outOfFocus(s);
    }
    case TRIM: {
      let strand =
        thread(fbm(vec2f(s.uv.x * 14.0, s.uv.y * 1.2), 482u, 3), 0.06);
      return glowing(vec3f(0.004), MITO * 0.9 * strand);
    }
    default: {
      let m = stuff(s);
      return
        Material(
          m.albedo,
          m.emission + ACTIN * 0.12 * luma(m.albedo),
          m.gloss,
          m.relief,
        );
    }
  }
}
`,w.f,eY,i.f,b.f,m.f,h.f),e1={name:"Fluorescence",air:(0,o.s)((0,o.L)(2)),pillar:.02,dark:.3,sound:{footing:"soft",hum:0,air:.05,echo:2.6},decor:[{thing:"balloon",perRoom:.2},{thing:"mannequin",perRoom:.1},{thing:"floor-lamp",perRoom:.2},{thing:"tank",perRoom:.2}],shader:{...e2,needs:[...e2.needs,(0,v.f)("fluorescence",{lamp:[.22,.1,.9],ambient:[0,0,.002],grid:2,panel:[.2,.2],stutter:0,visibility:45,exposure:1.2,glow:.5,fringe:.004,vignette:.4,noise:.02})]}},e3=(0,y.K)("cube/entities/theme/laboratory/gel/config/gel",`
const ULTRAVIOLET = vec3f(0.16, 0.03, 0.6);
const STAIN = vec3f(1.0, 0.3, 0.1);

fn transilluminator(s: Surf) -> Material {
  // Tubes forty centimetres apart under frosted glass.
  let tube = 1.0 - abs(fract(s.uv.y / 0.4) - 0.5) * 2.0;
  let frost = fbm(s.uv * 30.0, 481u, 3);
  let scratch =
    1.0 - smoothstep(
      0.0,
      0.006,
      abs(fbm(s.uv * vec2f(1.2, 14.0), 482u, 3) - 0.5),
    );
  let frame = 1.0 - tiling(s.uv, 1.25, 0.03, 483u).x;
  let glow =
    ULTRAVIOLET
      * (0.25 + 1.1 * tube * tube * tube)
      * (0.8 + 0.3 * frost)
      * (1.0 - frame);
  let m =
    Material(
      mix(vec3f(0.02, 0.01, 0.05), vec3f(0.01), frame),
      glow * (1.0 + 2.0 * scratch),
      0.8 - 0.4 * scratch,
      vec3f(0.0),
    );
  return embossed(s, m, frame - scratch, 0.002);
}

fn lanes(s: Surf) -> Material {
  let h = s.p.y;
  let lane = s.uv.x / 0.3;
  let across = fract(lane) - 0.5;
  let word = hashOf(bitcast<u32>(i32(floor(lane))), s.seed ^ 0x48u);
  let inLane = 1.0 - smoothstep(0.3, 0.36, abs(across));
  // Every fifth lane is the ladder: a band at every rung.
  let ladder = (bitcast<u32>(i32(floor(lane))) % 5u) == 0u;
  let run = (h + 0.1 * across * across) / 0.075;
  let rung = hashOf(bitcast<u32>(i32(floor(run))), word);
  let stopped =
    select(step(0.72, unitOf(rung)), f32(u32(floor(run)) % 2u), ladder);
  let thick = 0.12 + 0.3 * unitOf(mix32(rung));
  let within = step(0.3, h) * step(h, 1.95);
  let stripe =
    stopped
      * within
      * inLane
      * (1.0 - smoothstep(thick * 0.5, thick, abs(fract(run) - 0.5)));
  let smear =
    within
      * inLane
      * 0.06
      * unitOf(word)
      * (0.5 + fbm(vec2f(lane * 3.0, h * 2.0), 484u, 2));
  let well = (1.0 - smoothstep(0.3, 0.32, abs(across))) * band(h, 2.06, 0.07);
  let cloud = fbm(s.uv * 2.0, 485u, 3);
  let slab = vec3f(0.03, 0.015, 0.07) * (0.6 + 0.8 * cloud);
  let glow =
    STAIN * (2.2
      * stripe
      * (0.4 + 0.6 * unitOf(mix32(rung ^ 0x9u))) + smear) + ULTRAVIOLET
      * (0.05 + 0.2 * exp(-h * 2.0))
      * (0.6 + 0.6 * cloud);
  let wall =
    Material(
      mix(slab, vec3f(0.004), well),
      glow * (1.0 - well),
      0.7,
      vec3f(0.0),
    );
  return embossed(s, wall, cloud - 4.0 * well, 0.004);
}

fn hood(s: Surf) -> Material {
  let rib = tiling(s.uv, 0.625, 0.02, 486u);
  let black =
    vec3f(0.02, 0.016, 0.03) * (0.6 + 0.5 * fbm(s.uv * 24.0, 487u, 3)) * rib.x;
  return embossed(s, glowing(black, lampGlow(s, lamps())), rib.x, 0.006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return lanes(s);
    }
    case FLOOR, OWNED: {
      return transilluminator(s);
    }
    case CEILING: {
      return hood(s);
    }
    case TRIM: {
      // The orange shield a reader looks through.
      return Material(vec3f(0.3, 0.1, 0.01), STAIN * 0.12, 0.9, vec3f(0.0));
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),e5={name:"Gel",air:(0,o.s)((0,o.L)(327696)),pillar:.02,dark:.15,sound:{footing:"tile",hum:150,air:.1,echo:.8},decor:[{thing:"lab-bench",perRoom:.4},{thing:"tank",perRoom:.4},{thing:"bin",perRoom:.2},{thing:"socket",perRoom:.5},{thing:"cable-reel",perRoom:.15}],shader:{...e3,needs:[...e3.needs,(0,v.f)("gel",{lamp:[.35,.12,1.1],ambient:[.004,.001,.012],grid:2,panel:[.08,1.5],stutter:.12,visibility:40,exposure:1.15,glow:.45,fringe:.006,vignette:.45,noise:.02})]}},e4=(0,y.K)("cube/entities/theme/laboratory/incubator/config/incubator",`
/// A material that is only a temperature: 0 the coldest thing in the frame,
/// 1 the hottest.
fn warm(heat: f32) -> Material {
  return matte(vec3f(clamp(heat, 0.0, 1.0)));
}

/// 1 inside an ellipse of half-axes \`size\` about \`middle\`, soft-edged as
/// warmth is.
fn blot(at: vec2f, middle: vec2f, size: vec2f) -> f32 {
  return 1.0 - smoothstep(0.6, 1.1, length((at - middle) / size));
}

/// The warmth a walker left on the floor: one walks each row of rooms from
/// west to east, a pace every seventy centimetres, and a print fades in
/// twenty seconds.
fn footprints(s: Surf) -> f32 {
  let speed = 0.9;
  let lap = 16.0;
  let path = 2.5 + 0.9 * sin(s.uv.x * 0.45) + 0.3 * sin(s.uv.x * 1.7);
  let pace = floor(s.uv.x / 0.7);
  let foot = f32(i32(pace) & 1) * 2.0 - 1.0;
  let at = vec2f(fract(s.uv.x / 0.7) * 0.7, s.p.z - path - 0.11 * foot);
  let sole =
    blot(at, vec2f(0.4, 0.0), vec2f(0.1, 0.05)) + blot(
      at,
      vec2f(0.24, 0.0),
      vec2f(0.055, 0.04),
    );
  let walker = fract(s.time * speed / lap) * lap;
  let behind = fract((walker - (pace + 0.5) * 0.7) / lap) * lap;
  return clamp(sole, 0.0, 1.0) * exp(-behind / (speed * 20.0));
}

fn warmFloor(s: Surf) -> Material {
  let slab = 0.2 + 0.1 * fbm(s.uv * 0.6, 501u, 3);
  let joist = 0.04 * (1.0 - smoothstep(0.02, 0.06, abs(spaced(s.uv.y, 0.6))));
  return warm(slab - joist + 0.6 * footprints(s));
}

/// A hand laid flat on the wall and taken away.
fn handprint(at: vec2f) -> f32 {
  var hand = blot(at, vec2f(0.0, 0.0), vec2f(0.05, 0.055));
  for (var finger = 0; finger < 4; finger++) {
    let x = (f32(finger) - 1.5) * 0.026;
    hand +=
      blot(
        at,
        vec2f(x, 0.095 - 0.012 * abs(f32(finger) - 1.6)),
        vec2f(0.011, 0.045),
      );
  }
  hand += blot(at, vec2f(-0.065, 0.02), vec2f(0.014, 0.035));
  return clamp(hand, 0.0, 1.0);
}

fn coiledWall(s: Surf) -> Material {
  let h = s.p.y;
  let plasterHeat =
    0.24 + 0.08 * fbm(s.uv * 1.3, s.seed ^ 0x50u, 3) + 0.05 * h / ROOM.y;
  // Hot water goes in at the top run and comes back cooler along the bottom.
  let run = (h - 0.25) / 0.22;
  let coil =
    step(0.0, run) * step(run, 6.0) * exp(-pow((fract(run) - 0.5) * 9.0, 2.0));
  let spent = 0.45 + 0.4 * clamp(run / 6.0, 0.0, 1.0);
  let stud = 0.05 * exp(-pow((fract(s.uv.x / 0.6) - 0.5) * 22.0, 2.0));
  let bay = floor(s.uv.x / 1.25);
  let word = hashOf(bitcast<u32>(i32(bay)), s.seed ^ 0x51u);
  let age = fract(s.time / 90.0 + unitOf(word));
  let touched =
    step(0.7, unitOf(mix32(word)))
      * uncut(s, 1.25)
      * handprint(
        vec2f(fract(s.uv.x / 1.25) * 1.25 - 0.3 - 0.6 * unitOf(word), h - 1.3),
      )
      * (1.0 - age);
  return warm(plasterHeat + coil * spent * 0.5 - stud + 0.55 * touched);
}

fn warmCeiling(s: Surf) -> Material {
  let duct =
    0.25
      * exp(-pow((fract(s.uv.x / 2.5) - 0.5) * 9.0, 2.0))
      * (0.7 + 0.3 * sin(s.uv.y * 3.0 - s.time * 1.5));
  let m = warm(0.3 + 0.06 * fbm(s.uv * 0.9, 502u, 3) + duct);
  return glowing(m.albedo, lampGlow(s, lamps()));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return coiledWall(s);
    }
    case FLOOR, OWNED: {
      return warmFloor(s);
    }
    case CEILING: {
      return warmCeiling(s);
    }
    case TRIM: {
      return warm(0.2);
    }
    case METAL, GLASS, PLATE: {
      return warm(0.12 + 0.5 * s.paint.r);
    }
    case SCREEN, SKIN: {
      return warm(0.85);
    }
    default: {
      let m = stuff(s);
      return warm(0.22 + 0.25 * luma(m.albedo) + luma(m.emission));
    }
  }
}

fn lamps() -> Lamps {
  return Lamps(vec3f(0.14), vec3f(0.0), 2, vec2f(1.2, 0.2), 0.0);
}

/// Heat, not light: a thing is as bright as it is warm, a little warmer
/// under a working lamp and a little cooler in a corner, and the air between
/// is as warm as the room.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let reach = lampReach(s, s.normal, 0.0, lamps());
  let heat =
    m.albedo.r + 0.07 * reach.z - 0.06 * (1.0 - cornerShade(s)) + m.emission.r;
  return haze(vec3f(heat), s, vec3f(0.27), 60.0);
}

/// The iron palette of a thermal camera: black through indigo, magenta,
/// orange and yellow to white as \`heat\` goes 0 to 1.
fn iron(heat: f32) -> vec3f {
  let t = clamp(heat, 0.0, 1.0);
  var colour =
    mix(
      vec3f(0.0, 0.0, 0.03),
      vec3f(0.12, 0.0, 0.42),
      smoothstep(0.0, 0.22, t),
    );
  colour = mix(colour, vec3f(0.7, 0.05, 0.45), smoothstep(0.22, 0.45, t));
  colour = mix(colour, vec3f(1.0, 0.5, 0.04), smoothstep(0.45, 0.68, t));
  colour = mix(colour, vec3f(1.0, 0.92, 0.3), smoothstep(0.68, 0.88, t));
  return mix(colour, vec3f(1.0), smoothstep(0.88, 1.0, t));
}

/// The frame as a thermal camera shows it: few pixels, heat as the iron
/// palette, a crosshair, and the palette down the side as the key.
fn themeLens(l: Lens) -> vec3f {
  let cells = vec2f(320.0, 320.0 * l.size.y / l.size.x);
  let coarse = (floor(l.uv * cells) + 0.5) / cells;
  let heat =
    (sceneAt(coarse).r + 0.5 * glowAt(coarse).r - 0.21) * 1.9 + grain(
      l,
    ) * 0.012;
  var colour = iron(heat);
  let aspect = l.size.x / l.size.y;
  let off = (l.uv - 0.5) * vec2f(aspect, 1.0);
  let reticle =
    step(abs(length(off) - 0.03), 0.0015) + step(
      min(abs(off.x), abs(off.y)),
      0.0012,
    )
      * step(0.045, max(abs(off.x), abs(off.y)))
      * step(max(abs(off.x), abs(off.y)), 0.075);
  let key = step(abs(l.uv.x - 0.965), 0.008) * step(abs(l.uv.y - 0.5), 0.3);
  colour = mix(colour, iron(1.0 - (l.uv.y - 0.2) / 0.6), key);
  let rim =
    step(abs(l.uv.x - 0.965), 0.0095) * step(abs(l.uv.y - 0.5), 0.303) - key;
  return
    mix(colour, vec3f(0.9), clamp(reticle + rim, 0.0, 1.0)) * vignette(l, 0.2);
}
`,w.f,i.f,b.f,h.f,u.f,m.f,g.f),e6=(0,o.s)((0,o.L)(2623536)),e8=(0,y.K)("cube/entities/theme/laboratory/membrane/config/membrane",`
/// Lipid heads \`pitch\` metres apart: x a head's height at the point, y the
/// head's own number. Each bobs to its own beat.
fn heads(s: Surf, pitch: f32, salt: u32) -> vec2f {
  let comb = honeycomb(s.uv / pitch);
  let own = unitOf(combHash(comb.zw, salt));
  let bob = 0.85 + 0.15 * sin(s.time * (0.6 + own) + own * 40.0);
  return vec2f(dome(comb.xy, 0.5) * bob, own);
}

/// A protein through the membrane: x how much of the point is protein, y
/// how deep into its pore the point is.
fn protein(uv: vec2f, salt: u32) -> vec2f {
  let site = worley(uv * 0.75, salt);
  let lumpy = site.x + 0.05 * fbm(uv * 9.0, salt + 1u, 3);
  let body = step(0.5, site.y) * (1.0 - smoothstep(0.24, 0.3, lumpy));
  let pore = step(0.72, site.y) * (1.0 - smoothstep(0.06, 0.1, lumpy));
  return vec2f(body, pore);
}

/// A protein's violet, mottled by \`lobe\`.
fn proteinViolet(lobe: f32) -> vec3f {
  return vec3f(0.2, 0.12, 0.5) * (0.5 + lobe);
}

fn leaflet(s: Surf) -> Material {
  let head = heads(s, 0.11, 411u);
  let embedded = protein(s.uv, 412u);
  let lobe = fbm(s.uv * 7.0, 413u, 3);
  let swell = 0.5 + 0.5 * sin(s.uv.x * 1.1 + s.uv.y * 0.7 + s.time * 0.35);
  let lipid =
    mix(
      vec3f(0.5, 0.13, 0.16),
      vec3f(0.72, 0.36, 0.2),
      head.y,
    ) * (0.25 + 0.75 * head.x);
  let albedo =
    mix(
      mix(lipid, proteinViolet(lobe), embedded.x),
      vec3f(0.01, 0.0, 0.02),
      embedded.y,
    );
  let glow =
    vec3f(0.5, 0.75, 1.0)
      * 0.5
      * embedded.y
      * (0.6 + 0.4 * sin(s.time * 1.7 + s.uv.x));
  let wall = Material(albedo, glow, 0.6, vec3f(0.0));
  let height =
    mix(head.x + 0.8 * swell, 1.6 + 1.2 * lobe - 3.0 * embedded.y, embedded.x);
  return embossed(s, wall, height, 0.035);
}

fn rafts(s: Surf) -> Material {
  let head = heads(s, 0.16, 414u);
  // Rafts: islands where the heads stand taller, paler and closer.
  let raft = smoothstep(0.5, 0.56, fbm(s.uv * 0.45, 415u, 3));
  let lipid =
    mix(vec3f(0.42, 0.24, 0.05), vec3f(0.6, 0.5, 0.26), raft)
      * (0.2 + 0.8 * head.x)
      * (0.8 + 0.4 * head.y);
  return embossed(s, polished(lipid, 0.75), head.x + 1.5 * raft, 0.03);
}

fn channels(s: Surf) -> Material {
  let comb = honeycomb(s.uv / 0.07);
  let tail = dome(comb.xy, 0.45);
  let pale = vec3f(0.5, 0.42, 0.2) * (0.3 + 0.7 * tail);
  // A channel is round: the panel's light through a pore.
  let pitch = ROOM.xz / 2.0;
  let off = repeated(s.p.xz, pitch);
  let r = length(off);
  let hung = f32(hangs(s, s.square, s.p.xz, 2, lamps().size));
  let pore = hung * (1.0 - smoothstep(0.42, 0.5, r));
  let collar = hung * (1.0 - smoothstep(0.7, 0.78, r)) * (1.0 - pore);
  let albedo = mix(pale, proteinViolet(fbm(s.uv * 7.0, 416u, 3)), collar);
  let m = Material(albedo, lampGlow(s, lamps()) * pore, 0.5, vec3f(0.0));
  return embossed(s, m, tail * (1.0 - collar) + 4.0 * collar, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return leaflet(s);
    }
    case FLOOR, OWNED: {
      return rafts(s);
    }
    case CEILING: {
      return channels(s);
    }
    case TRIM: {
      let lobe = fbm(s.uv * 7.0, 417u, 3);
      return embossed(s, polished(proteinViolet(lobe), 0.6), lobe, 0.03);
    }
    default: {
      return stuff(s);
    }
  }
}
`,w.f,eY,i.f,b.f,c.f,h.f),e7={name:"Membrane",air:(0,o.s)((0,o.L)(1311500)),pillar:.03,dark:.08,sound:{footing:"soft",hum:40,air:.25,echo:.6},decor:[{thing:"balloon",perRoom:.3},{thing:"pipe",perRoom:.4},{thing:"mattress",perRoom:.15},{thing:"curtain",perRoom:.2}],shader:{...e8,needs:[...e8.needs,(0,v.f)("membrane",{lamp:[1.5,1.3,1.45],ambient:[.012,.004,.008],grid:2,panel:[1,1],stutter:0,visibility:30,exposure:1.1,glow:.28,fringe:.006,vignette:.45,noise:.014})]}},e9=(0,y.K)("cube/entities/theme/laboratory/micrograph/config/micrograph",`
/// A diatom's shell: a sieve of pores, each a smaller sieve, between ribs.
fn sieve(s: Surf) -> Material {
  let comb = honeycomb(s.uv / 0.21);
  let pore = dome(comb.xy, 0.4);
  let fine = honeycomb(s.uv / 0.035);
  let near = 1.0 / (1.0 + s.far * s.far / 40.0);
  let pit = dome(fine.xy, 0.36) * near;
  let rib = 1.0 - smoothstep(0.05, 0.09, abs(spaced(s.uv.x, 1.25)));
  let height = (1.0 - pore) * (1.0 - 0.4 * pit) + 0.8 * rib;
  let m = matte(vec3f(0.3 + 0.35 * height));
  return embossed(s, m, height, 0.05);
}

/// A moth's wing: scales in rows like roof tiles, each finely ridged.
fn scales(s: Surf) -> Material {
  let row = s.uv.y / 0.34;
  let shift = 0.5 * f32(i32(floor(row)) & 1);
  let col = s.uv.x / 0.26 + shift;
  let at = vec2f(fract(col) - 0.5, fract(row));
  let word = cellHash(vec2i(floor(vec2f(col, row))), 461u);
  // The scale's free end is its lower one, rounded and a little ragged.
  let tip = at.y - 1.3 * at.x * at.x;
  let under = 1.0 - smoothstep(0.0, 0.02, tip);
  let near = 1.0 / (1.0 + s.far * s.far / 6.0);
  let ridge = 0.5 + 0.5 * near * sin((at.x + 0.02 * unitOf(word)) * 75.0);
  let torn = step(0.93, unitOf(word));
  let height =
    mix((1.0 - 0.7 * tip + 0.12 * ridge) * (1.0 - 0.8 * torn), 0.2, under);
  let m = matte(vec3f(0.16 + 0.3 * height + 0.1 * ridge * (1.0 - under)));
  return embossed(s, m, height, 0.06);
}

/// Grains of metal: each flat, each at its own height, cracked where they meet.
fn grains(s: Surf) -> Material {
  let piece = shards(s.uv * 2.8, 462u);
  let crack = 1.0 - smoothstep(0.0, 0.05, piece.x);
  let etched = fbm(s.uv * 30.0 + piece.y * 20.0, 463u, 3);
  let m =
    glowing(
      vec3f(0.25 + 0.3 * piece.y + 0.1 * etched) * (1.0 - 0.7 * crack),
      lampGlow(s, lamps()),
    );
  return embossed(s, m, piece.z + 0.1 * etched - crack, 0.04);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return scales(s);
    }
    case FLOOR, OWNED: {
      return sieve(s);
    }
    case CEILING: {
      return grains(s);
    }
    case TRIM: {
      // A bundle of fibres, twisted.
      let fibre = 0.5 + 0.5 * sin((s.uv.x + 0.12 * s.uv.y) * 260.0);
      return embossed(s, matte(vec3f(0.3 + 0.3 * fibre)), fibre, 0.01);
    }
    default: {
      let m = stuff(s);
      return
        Material(
          vec3f(luma(m.albedo) + 0.15),
          vec3f(luma(m.emission)),
          0.0,
          m.relief,
        );
    }
  }
}

fn lamps() -> Lamps {
  return Lamps(vec3f(0.5), vec3f(0.02), 2, vec2f(0.5, 0.5), 0.25);
}

/// An electron picture has no lamps: a face is bright for how steeply the
/// beam meets it, so every edge glows, and the room's light only says how
/// much signal the detector gets from there.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let normal = normalize(s.normal + m.relief);
  let edge = 1.0 - abs(dot(normal, s.view));
  let detector = max(dot(normal, normalize(vec3f(0.35, 0.8, 0.45))), 0.0);
  let reach = lampReach(s, s.normal, 0.0, lamps());
  let gain = 0.3 + 0.7 * clamp(reach.z * 0.9, 0.0, 1.0);
  let signal =
    luma(m.albedo)
      * (0.14 + 1.2 * edge * edge + 0.4 * detector)
      * gain
      * cornerShade(s);
  return haze(vec3f(signal) + m.emission, s, AIR, 32.0);
}

/// The frame as the instrument prints it: grey, scanned line by line with
/// each line a little out of step, and a bar of data along the bottom with
/// the scale.
fn themeLens(l: Lens) -> vec3f {
  let row = u32(l.pixel.y);
  let slip = (unitOf(hashOf(row, u32(l.time * 8.0))) - 0.5) * 0.0025;
  var scanned = l;
  scanned.uv.x += slip;
  let seen = luma(tonemap(through(scanned, 0.35, 0.0) * 1.25));
  let scan = 0.94 + 0.06 * sin(l.pixel.y * PI);
  let shot = grain(l) * 0.07 * (0.4 + seen);
  var grey = seen * scan * vignette(l, 0.25) + shot;
  let bar = step(0.925, l.uv.y);
  let rule =
    step(abs(l.uv.x - 0.82), 0.09) * step(abs(l.uv.y - 0.965), 0.004) + step(
      abs(abs(l.uv.x - 0.82) - 0.09),
      0.0012,
    ) * step(abs(l.uv.y - 0.965), 0.012);
  // Where the readings are printed: blocks the size of letters, in words.
  let glyph =
    vec2f(l.uv.x * l.size.x / (l.size.y * 0.011), (l.uv.y - 0.95) / 0.03);
  let word = floor(glyph.x / 7.0);
  let inked =
    step(0.03, l.uv.x)
      * step(l.uv.x, 0.62)
      * step(0.0, glyph.y)
      * step(glyph.y, 1.0)
      * step(0.25, fract(glyph.x))
      * step(fract(glyph.x / 7.0), 0.8)
      * step(
        0.3,
        unitOf(hashOf(u32(glyph.x), u32(word) + u32(floor(glyph.y * 5.0)))),
      )
      * step(unitOf(hashOf(u32(word), 46u)), 0.75);
  grey = mix(grey, 0.02 + 0.85 * clamp(rule + inked, 0.0, 1.0), bar);
  return vec3f(grey);
}
`,eY,b.f,h.f,u.f,c.f,m.f,p.f,i.f,w.f),te={name:"Micrograph",air:(0,o.s)((0,o.L)(328965)),pillar:.028,dark:.1,sound:{footing:"hollow",hum:220,air:.02,echo:.15},decor:[{thing:"monolith",perRoom:.4},{thing:"pipe",perRoom:.5},{thing:"crate",perRoom:.2},{thing:"ladder",perRoom:.15}],shader:e9},tt=(0,y.K)("cube/entities/theme/laboratory/stained-section/config/stained-section",`
const EOSIN = vec3f(0.86, 0.36, 0.52);
const HAEMATOXYLIN = vec3f(0.22, 0.1, 0.42);
const GLASS_WHITE = vec3f(0.84, 0.8, 0.82);

/// Muscle cut along its fibres: pink bands with a fine cross-stripe, split
/// by white, their nuclei pushed to the edges.
fn muscle(s: Surf) -> Material {
  let wave =
    s.uv.y + 0.12 * sin(s.uv.x * 1.1) + 0.08 * fbm(s.uv * 0.8, 421u, 3);
  let across = fract(wave / 0.28);
  let fibre = floor(wave / 0.28);
  let split = smoothstep(0.02, 0.05, min(across, 1.0 - across));
  let stripe = 0.92 + 0.08 * sin(s.uv.x * 110.0);
  let own = unitOf(hashOf(bitcast<u32>(i32(fibre)), 422u));
  let nucleus = worley(vec2f(s.uv.x * 2.4, wave * 9.0), 423u);
  let edge = 1.0 - smoothstep(0.1, 0.2, min(across, 1.0 - across));
  let dyed = edge * (1.0 - smoothstep(0.16, 0.22, nucleus.x));
  let pink = EOSIN * (0.8 + 0.3 * own) * stripe;
  let albedo = mix(mix(GLASS_WHITE, pink, split), HAEMATOXYLIN, dyed);
  return embossed(s, polished(albedo, 0.04), split - dyed, 0.004);
}

/// Glands: rings of tall cells round a white lumen, in a field of loose pink
/// cells with one dark nucleus each.
fn glands(s: Surf) -> Material {
  let cell = shards(s.uv * 7.0, 424u);
  let gland = worley(s.uv * 0.9, 425u);
  let ring =
    (1.0 - smoothstep(0.34, 0.37, gland.x)) * smoothstep(0.18, 0.21, gland.x);
  let lumen = 1.0 - smoothstep(0.18, 0.21, gland.x);
  let border = 1.0 - smoothstep(0.0, 0.07, cell.x);
  let cytoplasm = EOSIN * (0.75 + 0.5 * cell.y) * mix(1.0, 0.75, ring);
  let dyed = (1.0 - smoothstep(0.1 + 0.08 * ring, 0.17 + 0.08 * ring, cell.w));
  var albedo = mix(cytoplasm, GLASS_WHITE, 0.7 * border);
  albedo = mix(albedo, HAEMATOXYLIN * (0.8 + 0.6 * cell.z), dyed);
  // Secretion left in the lumen takes the pink weakly.
  let secretion = 0.25 * fbm(s.uv * 6.0, 426u, 3);
  albedo = mix(albedo, mix(GLASS_WHITE, EOSIN, secretion), lumen);
  return
    embossed(
      s,
      polished(albedo, 0.25),
      0.5 * dyed - border - 2.0 * lumen,
      0.004,
    );
}

/// Fat: every cell an empty white bubble in a thin pink wall.
fn fat(s: Surf) -> Material {
  let cell = shards(s.uv * 2.2, 427u);
  let wall = 1.0 - smoothstep(0.02, 0.06, cell.x);
  let dyed =
    wall
      * step(0.75, cell.y)
      * (1.0 - smoothstep(0.0, 0.5, abs(cell.w - 0.45) * 8.0));
  let albedo = mix(mix(GLASS_WHITE, EOSIN, wall), HAEMATOXYLIN, dyed);
  return embossed(s, glowing(albedo, lampGlow(s, lamps())), wall, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return glands(s);
    }
    case FLOOR, OWNED: {
      return muscle(s);
    }
    case CEILING: {
      return fat(s);
    }
    case TRIM: {
      // Cartilage: blue-violet, its cells in pairs.
      let nest = worley(s.uv * 9.0, 428u);
      return
        matte(
          mix(
            vec3f(0.5, 0.48, 0.75),
            HAEMATOXYLIN,
            1.0 - smoothstep(0.12, 0.2, nest.x),
          ),
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.95, 0.95, 0.92),
      vec3f(0.1, 0.09, 0.095),
      2,
      vec2f(1.1, 1.1),
      0.0,
    );
}

/// Light comes through a slide, not onto it: the dyes hold their colour in
/// the corners a lamp would leave dark.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let lit = roomLight(s, m, lamps());
  return haze(mix(lit, m.albedo * 0.9, 0.35), s, AIR, 70.0);
}

/// The frame as an eyepiece gives it: a round field with a hard stop,
/// colours parting toward its rim, dust on the glass and the pointer.
fn themeLens(l: Lens) -> vec3f {
  let aspect = l.size.x / l.size.y;
  let off = (l.uv - 0.5) * vec2f(aspect, 1.0);
  let r = length(off);
  let seen = tonemap(through(l, 0.1, 0.035));
  let mote = worley(off * 5.0, 429u);
  let dust =
    step(0.8, mote.y) * (1.0 - smoothstep(0.0, 0.012, abs(mote.x - 0.06)));
  let pointer =
    step(0.12, off.x) * step(abs(off.y + 0.06 * (off.x - 0.02)), 0.002);
  let stop = 1.0 - smoothstep(0.585, 0.6, r);
  let field =
    seen
      * (1.0 - 0.3 * smoothstep(0.25, 0.6, r))
      * (1.0 - 0.18 * dust)
      * (1.0 - 0.9 * pointer);
  return field * stop + grain(l) * 0.01;
}
`,w.f,eY,i.f,b.f,h.f,u.f),ta=(0,o.s)((0,o.L)(0xf4eaee)),tr=(0,y.K)("cube/entities/theme/laboratory/tunnelling-scan/config/tunnelling-scan",`
/// The instrument's colour for a height, 0 the lowest: black, rust, orange,
/// straw, white.
fn scanColour(height: f32) -> vec3f {
  let t = clamp(height, 0.0, 1.0);
  let low =
    mix(
      vec3f(0.01, 0.003, 0.0),
      vec3f(0.45, 0.13, 0.01),
      smoothstep(0.0, 0.4, t),
    );
  let high =
    mix(vec3f(0.85, 0.5, 0.08), vec3f(0.95, 0.9, 0.7), smoothstep(0.7, 1.0, t));
  return mix(low, high, smoothstep(0.35, 0.75, t));
}

/// Atoms \`pitch\` metres apart: x an atom's height at the point; y is 1
/// where one is missing and 2 where a stray one sits on top.
fn lattice(uv: vec2f, pitch: f32, salt: u32) -> vec2f {
  let comb = honeycomb(uv / pitch);
  let own = unitOf(combHash(comb.zw, salt));
  let odd = select(select(0.0, 1.0, own > 0.985), 2.0, own < 0.006);
  return vec2f(dome(comb.xy, 0.58), odd);
}

/// Terraces: the level the surface stands at, in flat steps from -0.5 to
/// about 1.3.
fn terraces(uv: vec2f, salt: u32) -> f32 {
  return floor(fbm(uv * 0.22, salt, 3) * 9.0) / 9.0 * 2.0 - 0.5;
}

/// What the atom at a point adds to the height: \`swell\` for one in its
/// place, nothing for a missing one, more for a stray on top.
fn atomHeight(atom: vec2f, swell: f32) -> f32 {
  let vacancy = step(0.5, atom.y) * step(atom.y, 1.5);
  return swell * atom.x * (1.0 - vacancy) + 0.3 * step(1.5, atom.y) * atom.x;
}

fn scanned(s: Surf, height: f32, depth: f32) -> Material {
  return embossed(s, polished(scanColour(height), 0.45), height, depth);
}

fn corral(s: Surf) -> Material {
  let atom = lattice(s.uv, 0.13, 511u);
  let level = terraces(s.uv, 512u);
  // A ring of forty-eight atoms set down one at a time, in half the rooms.
  let off = s.p.xz - ROOM.xz * 0.5;
  let r = length(off);
  let fenced = step(0.5, unitOf(hashOf(s.seed, 0x51u)));
  let post = fract(atan2(off.y, off.x) * 48.0 / 6.2832) - 0.5;
  let fence =
    fenced * (1.0 - smoothstep(
      0.03,
      0.09,
      length(vec2f(post * 0.2, r - 1.55)),
    ));
  let ripple =
    fenced * step(r, 1.5) * 0.16 * cos(r * 21.0) * (0.4 + 0.6 * exp(-r));
  let height =
    0.28
      + 0.4 * level * (1.0 - fenced * step(r, 1.75))
      + atomHeight(atom, 0.14)
      + ripple
      + 0.55 * fence;
  return scanned(s, height, 0.06);
}

fn stepEdges(s: Surf) -> Material {
  let atom = lattice(s.uv, 0.11, 513u);
  let level = terraces(s.uv * vec2f(1.0, 2.2), 514u);
  // Each scan line is read a little high or low of the last.
  let row = bitcast<u32>(i32(floor(s.p.y / 0.018)));
  let line = (unitOf(hashOf(row, 0x52u)) - 0.5) * 0.05;
  let streak = step(0.97, unitOf(hashOf(row, s.seed))) * 0.25;
  let height = 0.3 + 0.45 * level + atomHeight(atom, 0.16) + line + streak;
  return scanned(s, height, 0.05);
}

fn tip(s: Surf) -> Material {
  let cell = s.uv / 0.19;
  let atom = dome(fract(cell) - 0.5, 0.56);
  let m = scanned(s, 0.12 + 0.22 * atom, 0.05);
  // The tip itself: one atom, right above the middle of the room.
  let off = s.p.xz - ROOM.xz * 0.5;
  let point = 1.0 - smoothstep(0.11, 0.17, length(off));
  return Material(m.albedo, lampGlow(s, lamps()) * point, m.gloss, m.relief);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return stepEdges(s);
    }
    case FLOOR, OWNED: {
      return corral(s);
    }
    case CEILING: {
      return tip(s);
    }
    case TRIM: {
      let atom = lattice(s.uv, 0.09, 515u);
      return scanned(s, 0.55 + 0.3 * atom.x, 0.04);
    }
    default: {
      return stuff(s);
    }
  }
}
`,w.f,eY,i.f,b.f,c.f,h.f),ts={name:"Tunnelling scan",air:(0,o.s)((0,o.L)(656128)),pillar:.024,dark:.1,sound:{footing:"metal",hum:30,air:.02,echo:1.4},decor:[{thing:"monolith",perRoom:.4},{thing:"balloon",perRoom:.15},{thing:"staircase",perRoom:.15},{thing:"barrel",perRoom:.2}],shader:{...tr,needs:[...tr.needs,(0,v.f)("tunnelling-scan",{lamp:[2.1,1.75,1.3],ambient:[.012,.006,.002],grid:1,panel:[.34,.34],stutter:0,visibility:38,exposure:1.15,glow:.3,fringe:.005,vignette:.45,noise:.022})]}},tl=(0,y.K)("cube/entities/theme/laboratory/wafer/config/wafer",`
/// The colour a film \`thickness\` waves thick throws back, looked at
/// \`facing\` on, 1 square to it and 0 along it.
fn thinFilm(thickness: f32, facing: f32) -> vec3f {
  let phase = thickness * (0.55 + 0.45 * facing) * 6.2832;
  return 0.5 + 0.5 * cos(phase * vec3f(1.0, 1.22, 1.5) + vec3f(0.0, 0.7, 1.5));
}

fn dies(s: Surf) -> Material {
  let facing = max(dot(s.normal, -s.view), 0.0);
  let die = s.uv / vec2f(1.25, 0.625);
  let at = fract(die);
  let inset = min(min(at.x, 1.0 - at.x) * 1.25, min(at.y, 1.0 - at.y) * 0.625);
  let lane = 1.0 - smoothstep(0.012, 0.016, inset);
  let ringed = (1.0 - smoothstep(0.05, 0.054, inset)) * (1.0 - lane);
  let padRow = ringed * step(0.45, fract((at.x * 1.25 + at.y * 0.625) / 0.04));
  // A die is blocks: memory in fine stripes, logic in a grey fog of gates.
  let block = s.uv / 0.15625;
  let word = cellHash(vec2i(floor(block)), 451u);
  let kind = unitOf(word);
  let near = 1.0 / (1.0 + s.far * s.far / 60.0);
  let lines = select(s.uv.x, s.uv.y, (word & 2u) == 2u);
  let rows = 0.5 + 0.5 * near * sin(lines * 420.0);
  let gates = valueNoise(s.uv * 190.0, 452u);
  let detail = mix(rows, gates, step(0.55, kind));
  let gutter = 1.0 - tiling(s.uv, 0.15625, 0.006, 453u).x;
  let film = thinFilm(1.1 + 2.6 * kind + 0.25 * detail, facing);
  var albedo = mix(vec3f(0.3, 0.32, 0.36), film, 0.6) * (0.16 + 0.22 * detail);
  albedo = mix(albedo, vec3f(0.035, 0.04, 0.05), max(lane, gutter));
  albedo = mix(albedo, vec3f(0.6, 0.5, 0.2), padRow);
  let m = polished(albedo, 0.96 - 0.3 * max(lane, padRow));
  return
    embossed(s, m, 0.3 * detail * near - gutter - 2.0 * lane + padRow, 0.0012);
}

fn cassette(s: Surf) -> Material {
  let h = s.p.y;
  let facing = max(dot(s.normal, -s.view), 0.0);
  let slot = h / 0.05;
  let word =
    hashOf(
      bitcast<u32>(i32(floor(slot))),
      bitcast<u32>(i32(floor(s.uv.x / 1.25))) ^ s.seed,
    );
  // A bay a doorway may cut stands empty, between its posts.
  let loaded = step(0.12, unitOf(word)) * uncut(s, 1.25);
  let edge = loaded * (1.0 - smoothstep(0.1, 0.18, abs(fract(slot) - 0.5)));
  // The rack's posts, a bay apart, combed to hold the wafers.
  let across = fract(s.uv.x / 1.25) * 1.25;
  let post = 1.0 - smoothstep(0.035, 0.04, min(across, 1.25 - across));
  let comb = post * step(0.5, fract(slot + 0.5));
  let film = thinFilm(1.5 + 3.0 * unitOf(mix32(word)) + 0.4 * s.uv.x, facing);
  let bevel = 1.0 - 2.0 * abs(fract(slot) - 0.5);
  var albedo = mix(vec3f(0.006, 0.006, 0.008), film * 0.8 + 0.1, edge);
  albedo = mix(albedo, vec3f(0.5, 0.48, 0.4) * (0.7 + 0.3 * comb), post);
  let wall = polished(albedo, mix(0.2, 0.95, edge) * (1.0 - 0.6 * post));
  return embossed(s, wall, edge * bevel + 2.0 * post + comb, 0.012);
}

fn yellowCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.02, 454u);
  let near = 1.0 / (1.0 + s.far * s.far / 30.0);
  let mesh =
    mix(0.6, smoothstep(0.15, 0.3, length(fract(s.uv / 0.025) - 0.5)), near);
  let white = vec3f(0.5, 0.5, 0.48) * (0.6 + 0.4 * mesh);
  let m =
    Material(
      mix(vec3f(0.3), white, tile.x),
      lampGlow(s, lamps()),
      0.3,
      vec3f(0.0),
    );
  return embossed(s, m, tile.x + 0.3 * mesh, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return cassette(s);
    }
    case FLOOR, OWNED: {
      return dies(s);
    }
    case CEILING: {
      return yellowCeiling(s);
    }
    case TRIM: {
      return polished(vec3f(0.5, 0.48, 0.4), 0.45);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),to={name:"Wafer",air:(0,o.s)((0,o.L)(1182720)),pillar:.02,dark:.05,sound:{footing:"tile",hum:120,air:.6,echo:.7},decor:[{thing:"monolith",perRoom:.3},{thing:"lab-bench",perRoom:.3},{thing:"locker",perRoom:.3},{thing:"mirror",perRoom:.3},{thing:"vent",perRoom:.5}],shader:{...tl,needs:[...tl.needs,(0,v.f)("wafer",{lamp:[1.7,1.25,.22],ambient:[.012,.008,5e-4],grid:2,panel:[1.2,.55],stutter:0,visibility:55,exposure:1.05,glow:.2,fringe:.004,vignette:.35,noise:.012})]}},ti=(0,y.K)("cube/entities/theme/laboratory/wet-lab/config/wet-lab",`
fn sealedVinyl(s: Surf) -> Material {
  let fleck = worley(s.uv * 55.0, 371u);
  let chip = 1.0 - smoothstep(0.2, 0.3, fleck.x);
  let base = vec3f(0.07, 0.2, 0.17) * (0.9 + 0.2 * fbm(s.uv * 3.0, 372u, 3));
  let flecked =
    mix(
      base,
      mix(vec3f(0.3, 0.36, 0.3), vec3f(0.02, 0.06, 0.07), step(0.5, fleck.y)),
      0.7 * chip,
    );
  // Welded seams every two metres, and water standing wherever the floor dips.
  let seam = band(fract(s.uv.x / 2.0) * 2.0, 1.0, 0.012);
  let dip = fbm(s.uv * 0.55, s.seed ^ 0x71u, 4);
  let pool = smoothstep(0.52, 0.6, dip);
  let albedo =
    mix(flecked, vec3f(0.03, 0.09, 0.08), seam) * (1.0 - 0.55 * pool);
  let ripple = valueNoise(s.uv * 9.0 + vec2f(s.time * 0.2, 0.0), 373u);
  let vinyl = polished(albedo, mix(0.35, 0.97, pool));
  return
    embossed(
      s,
      vinyl,
      (1.0 - pool) * (0.5 * chip + 6.0 * dip) + 0.012 * pool * ripple,
      0.0015,
    );
}

fn glazedWall(s: Surf) -> Material {
  let h = s.p.y;
  let tile = tiling(s.uv, 0.15, 0.005, 374u);
  let course = floor(h / 0.15);
  let tiled = 1.0 - smoothstep(1.8, 1.803, h);
  let green = step(8.5, course) * step(course, 9.5);
  let cracked = step(0.94, tile.y);
  let crack =
    cracked * (1.0 - smoothstep(
      0.0,
      0.004,
      abs(fbm(s.uv * 9.0, 375u, 3) - 0.5),
    ));
  let glaze =
    mix(
      vec3f(0.56, 0.57, 0.52),
      vec3f(0.06, 0.26, 0.17),
      green,
    ) * (0.92 + 0.1 * tile.y);
  let grout = vec3f(0.13, 0.14, 0.12);
  let above = plaster(s, vec3f(0.4, 0.43, 0.36));
  // What ran down the wall and dried: iodine, permanganate, something green.
  let run = fbm(vec2f(s.uv.x * 2.2, s.uv.y * 0.18), s.seed ^ 0x72u, 3);
  let drip =
    smoothstep(0.6, 0.72, run) * smoothstep(
      0.1,
      0.9,
      h / ROOM.y + 0.3 * valueNoise(vec2f(s.uv.x * 7.0, 0.0), 376u),
    );
  let dye =
    unitOf(hashOf(bitcast<u32>(i32(floor(s.uv.x * 0.7))), s.seed ^ 0x73u));
  let stain =
    mix(
      mix(vec3f(0.6, 0.38, 0.08), vec3f(0.4, 0.1, 0.4), step(0.4, dye)),
      vec3f(0.2, 0.45, 0.2),
      step(0.75, dye),
    );
  var albedo = mix(above, mix(grout, glaze, tile.x), tiled);
  albedo =
    mix(albedo, albedo * stain, 0.8 * drip)
      * (1.0 - 0.7 * crack)
      * (1.0 - 0.45 * damp(s));
  let wall = polished(albedo, tiled * tile.x * (0.85 - 0.5 * drip) + 0.05);
  return embossed(s, wall, tiled * (tile.x + 0.3 * tile.y) - crack, 0.003);
}

fn stainedCeiling(s: Surf) -> Material {
  let rough = fbm(s.uv * 18.0, 377u, 3);
  let ring = damp(s);
  let white = plaster(s, vec3f(0.42, 0.45, 0.4)) * (1.0 - 0.55 * ring);
  let rust =
    mix(white, white * vec3f(0.8, 0.55, 0.3), smoothstep(0.2, 0.6, ring));
  return embossed(s, glowing(rust, lampGlow(s, lamps())), rough - ring, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return glazedWall(s);
    }
    case FLOOR, OWNED: {
      return sealedVinyl(s);
    }
    case CEILING: {
      return stainedCeiling(s);
    }
    case TRIM: {
      let tile = tiling(s.uv, 0.15, 0.005, 378u);
      return
        polished(
          mix(vec3f(0.13, 0.14, 0.12), vec3f(0.07, 0.26, 0.18), tile.x),
          0.8 * tile.x,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),tn={name:"Wet lab",air:(0,o.s)((0,o.L)(857104)),pillar:.022,dark:.06,sound:{footing:"wet",hum:100,air:.35,echo:1.9},decor:[{thing:"lab-bench",perRoom:1.2},{thing:"tank",perRoom:.4},{thing:"drain",perRoom:.7},{thing:"barrel",perRoom:.2},{thing:"pipe",perRoom:.6},{thing:"fire-extinguisher",perRoom:.2},{thing:"wet-floor-sign",perRoom:.15}],shader:{...ti,needs:[...ti.needs,(0,v.f)("wet-lab",{lamp:[1.25,1.5,1.3],ambient:[.006,.01,.008],grid:2,panel:[.2,1.5],stutter:.15,visibility:42,exposure:1,glow:.16,fringe:.005,vignette:.36,noise:.016})]}},tf=(0,y.K)("cube/entities/theme/leisure/shape/lib/shape",`
/// 1 where the signed distance \`d\` is negative, softened across a pixel.
fn inside(d: f32) -> f32 {
  let soft = max(fwidth(d), 0.0015);
  return 1.0 - smoothstep(-soft, soft, d);
}

/// 1 within a line \`width\` metres wide along the zero of \`d\`.
fn stroke(d: f32, width: f32) -> f32 {
  return inside(abs(d) - width * 0.5);
}

/// The distance to a box of half-size \`half\` whose corners round by \`r\`.
fn roundBox(p: vec2f, half: vec2f, r: f32) -> f32 {
  let q = abs(p) - half + r;
  return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

fn spun(p: vec2f, angle: f32) -> vec2f {
  let c = cos(angle);
  let n = sin(angle);
  return vec2f(c * p.x - n * p.y, n * p.x + c * p.y);
}

/// Oblong slabs laid in courses, each course \`shift\` of a slab along from
/// the one under it: x is 1 on a slab and 0 in a joint, y the slab's own
/// random number in [0, 1).
fn slabs(uv: vec2f, size: vec2f, joint: f32, salt: u32, shift: f32) -> vec2f {
  let course = floor(uv.y / size.y);
  let at = vec2f(uv.x / size.x + fract(course * shift), uv.y / size.y);
  let f = fract(at);
  let edge = min(min(f.x, 1.0 - f.x) * size.x, min(f.y, 1.0 - f.y) * size.y);
  let soft = max(fwidth(edge), 0.002);
  return
    vec2f(
      smoothstep(joint * 0.5, joint * 0.5 + soft, edge),
      unitOf(cellHash(vec2i(floor(at)), salt)),
    );
}

/// The web of light moving water throws, 0 to 1, at \`t\` seconds.
fn caustics(p: vec2f, t: f32) -> f32 {
  let warp =
    vec2f(
      valueNoise(p * 0.9 + t * 0.15, 221u),
      valueNoise(p * 0.9 - t * 0.12 + 7.3, 222u),
    );
  let a = cellWalls(p * 2.4 + warp * 0.9, 223u);
  let b = cellWalls(p * 3.3 - warp * 0.7 + vec2f(t * 0.08, 3.1), 224u);
  let web =
    pow(1.0 - smoothstep(0.0, 0.34, a), 2.0) + pow(
      1.0 - smoothstep(0.0, 0.3, b),
      2.0,
    );
  return 0.5 * web;
}

/// One of four colours by a number in [0, 1).
fn oneOf(u: f32, a: vec3f, b: vec3f, c: vec3f, d: vec3f) -> vec3f {
  return select(select(d, c, u < 0.75), select(b, a, u < 0.25), u < 0.5);
}

/// How much of a surface's fine detail survives its distance from the eye:
/// 1 up close, falling off sooner the smaller \`reach\` is.
fn fading(s: Surf, reach: f32) -> f32 {
  return 1.0 / (1.0 + s.far * s.far / reach);
}

/// The point \`depth\` metres behind a wall that the eye sees through it:
/// x metres along the wall, running on from room to room, and y metres up.
fn behind(s: Surf, depth: f32) -> vec2f {
  let world = vec2f(s.cell) * ROOM.xz + s.p.xz;
  // Along the wall, eastward, or southward where it does not run east.
  let eastward = abs(s.normal.z) > 0.5;
  let way =
    select(
      vec2f(0.0, 1.0),
      vec2f(abs(s.normal.z), -s.normal.x * sign(s.normal.z)),
      eastward,
    );
  let along = dot(world, way);
  let slide = dot(s.view.xz, way);
  let into = max(-dot(s.view, s.normal), 0.05);
  return vec2f(along + slide / into * depth, s.p.y + s.view.y / into * depth);
}
`,i.f,w.f),tu=(0,y.K)("cube/entities/theme/leisure/airport-gate/config/airport-gate",`
/// The apron at night as it lies along \`view\` from a point \`stand\` metres
/// east and south on the floor: a sodium glow on the horizon, the far
/// terminal's windows, taxiway lights on the ground below and a mast's
/// beacon. The eye stands seven metres over the tarmac.
fn apron(view: vec3f, stand: vec2f, t: f32) -> vec3f {
  let rise = view.y / max(length(view.xz), 1e-4);
  let turn = atan2(view.z, view.x);
  if (rise >= 0.0) {
    let sky =
      mix(
        vec3f(0.06, 0.026, 0.01),
        vec3f(0.002, 0.004, 0.012),
        smoothstep(0.0, 0.1, rise),
      );
    let pane =
      hashOf(bitcast<u32>(i32(floor(turn * 700.0))), u32(rise * 500.0));
    let far =
      step(0.8, unitOf(pane))
        * (1.0 - smoothstep(0.008, 0.02, rise))
        * step(0.003, rise);
    let mast = stroke(turn - 1.1, 0.004) * (1.0 - smoothstep(0.1, 0.102, rise));
    let lit =
      inside(length(vec2f((turn - 1.1) * 0.6, rise - 0.108)) - 0.006) * step(
        0.5,
        fract(t * 0.7),
      );
    return
      mix(sky, vec3f(0.002), mast)
        + vec3f(0.9, 0.7, 0.4) * far * 0.9
        + vec3f(3.0, 0.1, 0.05) * lit;
  }
  let ground = stand + view.xz / -view.y * 7.0;
  let away = length(ground - stand);
  let tarmac =
    vec3f(0.006, 0.007, 0.009) + vec3f(0.012, 0.006, 0.002) * exp(
      -away / 220.0,
    );
  let edge = repeated(ground, vec2f(10.0, 40.0));
  let size = 0.12 + away * 0.0045;
  let blue = inside(length(edge) - size);
  let centre = repeated(ground + vec2f(5.0, 20.0), vec2f(10.0, 40.0));
  let green = inside(length(centre) - size * 0.8);
  let paint = stroke(centre.y, 0.35) * 0.02;
  let reach = exp(-away / 260.0);
  return
    tarmac
      + vec3f(0.6, 0.45, 0.04) * paint
      + (vec3f(0.08, 0.3, 2.6) * blue + vec3f(0.1, 1.7, 0.4) * green) * reach;
}

/// Glass from the sill to the head in aluminium frames, the night outside.
fn glazed(s: Surf) -> Material {
  let h = s.p.y;
  let bay = spaced(s.uv.x, 1.25);
  let upright = 1.0 - stroke(bay, 1.25 - 0.06);
  let rails = max(band(h, 0.48, 0.05), band(h, 2.1, 0.06));
  let sill = 1.0 - smoothstep(0.1, 0.104, h);
  let head = smoothstep(2.13, 2.134, h);
  // A bay a doorway may cut is a panel of the frame's metal, not a pane.
  let frame =
    max(max(max(upright, rails), max(sill, head)), 1.0 - uncut(s, 1.25));
  let brushed = valueNoise(vec2f(s.uv.x * 240.0, h * 8.0), 262u);
  let metal =
    mix(
      vec3f(0.26, 0.27, 0.28) * (0.85 + 0.2 * brushed),
      vec3f(0.035, 0.04, 0.045),
      max(sill, head),
    );
  let smear = fbm(vec2f(s.uv.x, h) * 2.3, s.seed ^ 0x63u, 4);
  let film = vec3f(0.012, 0.014, 0.016) + 0.02 * smoothstep(0.55, 0.8, smear);
  let world = vec2f(s.cell) * ROOM.xz + s.p.xz;
  let outside = apron(s.view, world, s.time);
  let pane = Material(film, outside, 0.93, vec3f(0.0));
  let framed = polished(metal, 0.45);
  if (frame > 0.5) {
    return embossed(s, framed, 1.0, 0.03);
  }
  return pane;
}

/// A carpet in slate, flecked with short bars of teal and ochre.
fn dashed(s: Surf) -> Material {
  let size = vec2f(0.6, 0.15);
  let course = floor(s.uv.y / size.y);
  let at = vec2f(s.uv.x / size.x + fract(course * 0.37), s.uv.y / size.y);
  let word = cellHash(vec2i(floor(at)), 263u);
  let bar =
    inside(
      roundBox((fract(at) - 0.5) * size, vec2f(0.19, 0.016), 0.016),
    ) * step(0.45, unitOf(word));
  let ink =
    oneOf(
      unitOf(mix32(word)),
      vec3f(0.02, 0.17, 0.17),
      vec3f(0.33, 0.2, 0.04),
      vec3f(0.2, 0.22, 0.25),
      vec3f(0.02, 0.17, 0.17),
    );
  let pile = valueNoise(s.uv * 240.0, 11u);
  let slate = carpet(s, vec3f(0.035, 0.05, 0.075));
  return
    embossed(s, matte(mix(slate, ink * (0.7 + 0.4 * pile), bar)), pile, 0.0015);
}

/// Aluminium slats with a dark gap between each, the lamps in long slots.
fn slatted(s: Surf) -> Material {
  let slat = abs(spaced(s.uv.x, 0.1));
  let gap = 1.0 - smoothstep(0.006, 0.01, 0.05 - slat);
  let brushed = valueNoise(vec2f(s.uv.x * 20.0, s.uv.y * 300.0), 264u);
  let white = vec3f(0.42, 0.43, 0.44) * (0.85 + 0.2 * brushed);
  let ceiling =
    Material(
      mix(white, vec3f(0.01), gap),
      lampGlow(s, lamps()),
      0.45 * (1.0 - gap),
      vec3f(0.0),
    );
  return embossed(s, ceiling, 1.0 - gap, 0.012);
}

/// A steel column carrying a yellow board at its head with no number on it.
fn numbered(s: Surf) -> Material {
  let board = band(s.p.y, 1.98, 0.3);
  let brushed = valueNoise(vec2f(s.uv.x * 300.0, s.p.y * 5.0), 265u);
  let steel = vec3f(0.33, 0.34, 0.35) * (0.8 + 0.3 * brushed);
  let post =
    Material(
      mix(steel, vec3f(0.6, 0.45, 0.02), board),
      vec3f(0.5, 0.36, 0.02) * board,
      mix(0.6, 0.3, board),
      vec3f(0.0),
    );
  return embossed(s, post, board, 0.01);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return glazed(s);
    }
    case FLOOR, OWNED: {
      return dashed(s);
    }
    case CEILING: {
      return slatted(s);
    }
    case TRIM: {
      return numbered(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),tc={name:"Gate",air:(0,o.s)((0,o.L)(856085)),pillar:.03,dark:.15,sound:{footing:"carpet",hum:400,air:.5,echo:1.2},decor:[{thing:"bench",perRoom:2.2},{thing:"bin",perRoom:.5},{thing:"vending-machine",perRoom:.3},{thing:"payphone",perRoom:.2},{thing:"potted-plant",perRoom:.4},{thing:"tv",perRoom:.3},{thing:"wall-clock",perRoom:.2},{thing:"socket",perRoom:.6}],shader:{...tu,needs:[...tu.needs,(0,v.f)("airport-gate",{lamp:[1.2,1.25,1.3],ambient:[.008,.01,.014],grid:2,panel:[.18,1.8],stutter:.03,visibility:60,exposure:1.1,glow:.22,fringe:.005,vignette:.38,noise:.016})]}},th=(0,y.K)("cube/entities/theme/leisure/aquarium-tunnel/config/aquarium-tunnel",`
/// The fish of one layer of a shoal over \`at\` in the water: 0 clear, 1 a
/// fish. Each row swims its own way at its own pace, \`size\` metres long.
fn shoal(at: vec2f, size: f32, t: f32, salt: u32) -> f32 {
  let depth = size * 2.2;
  let berth = size * 4.5;
  let lane = floor(at.y / depth);
  let word = hashOf(bitcast<u32>(i32(lane)), salt);
  let way = select(-1.0, 1.0, unitOf(word) < 0.5);
  let swum = at.x - way * t * size * (0.5 + 1.2 * unitOf(mix32(word)));
  let slot = swum / berth;
  let fish = hashOf(bitcast<u32>(i32(floor(slot))), word);
  let bob = 0.25 * size * sin(t * 1.3 + unitOf(fish) * 40.0);
  var p = vec2f(spaced(swum, berth), spaced(at.y, depth) + bob);
  p.x *= way;
  let trunk = inside(length(vec2f(p.x, p.y * 2.5)) - size * 0.5);
  let fin =
    step(-size * 0.95, p.x)
      * step(p.x, -size * 0.4)
      * inside(abs(p.y) - (-size * 0.38 - p.x) * 0.75);
  return max(trunk, fin) * step(0.4, unitOf(mix32(fish)));
}

/// The tank as seen through a wall: blue going dark with depth, shafts of
/// light leaning through it, two layers of shoal, the great one at the back
/// and the specks that drift down past the glass.
fn tank(s: Surf) -> vec3f {
  let t = s.time;
  let back = behind(s, 9.0);
  let mid = behind(s, 3.0);
  let front = behind(s, 0.5);
  let blue =
    mix(
      vec3f(0.002, 0.014, 0.05),
      vec3f(0.02, 0.22, 0.32),
      smoothstep(-2.0, 5.0, back.y),
    );
  let lean = (back.x + back.y * 0.45) * 0.55;
  let shaft =
    smoothstep(0.5, 0.9, valueNoise(vec2f(lean, t * 0.04), 350u)) * smoothstep(
      -1.0,
      3.5,
      back.y,
    );
  var water = blue * (1.0 + 1.6 * shaft);
  let great =
    repeated(vec2f(back.x - t * 0.3, back.y - 1.6), vec2f(53.0, 200.0));
  let whale =
    max(
      inside(length(vec2f(great.x, great.y * 4.0)) - 4.2),
      inside(abs(great.y) - (great.x - 3.6) * 0.6)
        * step(3.6, great.x)
        * step(great.x, 5.6),
    );
  water = mix(water, vec3f(0.001, 0.006, 0.02), 0.82 * whale);
  water =
    mix(water, blue * 0.35, 0.7 * shoal(back * 0.6 + 40.0, 0.11, t, 351u));
  water =
    mix(water, vec3f(0.002, 0.012, 0.03), 0.9 * shoal(mid, 0.34, t, 352u));
  let speck =
    worley((front + vec2f(0.02 * sin(t * 0.3), t * 0.03)) * 16.0, 353u);
  water +=
    vec3f(0.1, 0.22, 0.25)
      * inside(speck.x / 16.0 - 0.003)
      * step(0.82, speck.y);
  return water;
}

/// Acrylic from a black plinth to a black head, the tank beyond it.
fn windowed(s: Surf) -> Material {
  let h = s.p.y;
  let plinth = 1.0 - smoothstep(0.34, 0.344, h);
  let head = smoothstep(2.16, 2.164, h);
  let joint = stroke(spaced(s.uv.x, 2.5), 0.012);
  if (max(plinth, head) > 0.5) {
    let rock = fbm(vec2f(s.uv.x, h) * 9.0, 354u, 4);
    return
      embossed(
        s,
        polished(vec3f(0.012, 0.014, 0.018) * (0.5 + rock), 0.2),
        rock,
        0.01,
      );
  }
  let scuffed =
    0.006 + 0.02 * smoothstep(
      0.6,
      0.85,
      fbm(vec2f(s.uv.x, h) * 3.0, s.seed ^ 0x55u, 4),
    );
  return
    Material(
      vec3f(scuffed + 0.05 * joint),
      tank(s) * (1.0 - 0.5 * joint),
      0.93,
      vec3f(0.0),
    );
}

/// The water's surface from under it: its bright web, and where the lamp
/// is, the sun.
fn surfaced(s: Surf) -> Material {
  let web = caustics(s.uv * 0.8, s.time);
  let p = s.p.xz - ROOM.xz * 0.5;
  let sun = exp(-dot(p, p) / 0.9) * lampLevel(s, vec2i(0), 0.05);
  let swell = 0.5 + fbm(s.uv * 0.5 + s.time * 0.03, 355u, 3);
  let glow =
    (vec3f(0.004, 0.035, 0.06) + vec3f(
      0.02,
      0.13,
      0.17,
    ) * web) * swell + lamps().colour * (0.75 * sun * (0.5 + web));
  return Material(vec3f(0.01, 0.02, 0.03), glow, 0.0, vec3f(0.0));
}

/// A carpet the colour of deep water, the surface's light moving over it.
fn lapped(s: Surf) -> Material {
  let pile = valueNoise(s.uv * 240.0, 11u);
  let wave = 0.5 + 0.5 * sin(s.uv.x * 9.0 + 2.5 * sin(s.uv.y * 3.1));
  let navy =
    carpet(
      s,
      mix(
        vec3f(0.012, 0.03, 0.07),
        vec3f(0.015, 0.06, 0.1),
        smoothstep(0.75, 0.8, wave),
      ),
    );
  let thrown =
    vec3f(0.005, 0.035, 0.045)
      * caustics(s.uv * 0.7 + 3.0, s.time)
      * (0.6 + 0.6 * pile);
  return embossed(s, glowing(navy, thrown), pile, 0.0015);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return windowed(s);
    }
    case FLOOR, OWNED: {
      return lapped(s);
    }
    case CEILING: {
      return surfaced(s);
    }
    case TRIM: {
      return polished(vec3f(0.012, 0.014, 0.018), 0.5);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),td={name:"Aquarium tunnel",air:(0,o.s)((0,o.L)(133650)),pillar:.02,dark:.12,sound:{footing:"carpet",hum:50,air:.25,echo:1.4},decor:[{thing:"bench",perRoom:.8},{thing:"tank",perRoom:.3},{thing:"potted-plant",perRoom:.2},{thing:"bin",perRoom:.2},{thing:"exit-sign",perRoom:.3},{thing:"balloon",perRoom:.1},{thing:"wet-floor-sign",perRoom:.15}],shader:{...th,needs:[...th.needs,(0,v.f)("aquarium-tunnel",{lamp:[.5,1.5,1.9],ambient:[.004,.012,.018],grid:1,panel:[1.2,1.2],stutter:.05,visibility:40,exposure:1.2,glow:.3,fringe:.006,vignette:.45,noise:.018})]}},tm=(0,y.K)("cube/entities/theme/leisure/arcade/config/arcade",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.75, 0.42, 1.5),
      vec3f(0.012, 0.004, 0.022),
      2,
      vec2f(0.34, 0.34),
      0.12,
    );
}

fn neon(u: f32) -> vec3f {
  return
    oneOf(
      u,
      vec3f(1.0, 0.04, 0.55),
      vec3f(0.03, 0.75, 1.0),
      vec3f(1.0, 0.8, 0.06),
      vec3f(0.25, 1.0, 0.15),
    );
}

/// The carpet's shapes: a squiggle, a triangle, a ring or a zigzag to a
/// cell, each turned its own way.
fn confetti(s: Surf) -> Material {
  let size = 0.42;
  let word = cellHash(vec2i(floor(s.uv / size)), 225u);
  let p = spun(repeated(s.uv, vec2f(size)), unitOf(word) * 6.2832);
  let which = unitOf(mix32(word)) * 4.0;
  var d = abs(length(p) - 0.07) - 0.011;
  if (which < 1.0) {
    d = max(abs(p.y - 0.03 * sin(p.x * 48.0)) - 0.011, abs(p.x) - 0.15);
  } else if (which < 2.0) {
    d = abs(max(abs(p.x) * 0.866 + p.y * 0.5, -p.y) - 0.065) - 0.009;
  } else if (which < 3.0) {
    d =
      max(
        abs(p.y - (abs(fract(p.x * 11.0) - 0.5) - 0.25) * 0.11) - 0.011,
        abs(p.x) - 0.15,
      );
  }
  let fleck = worley(s.uv * 11.0, 226u);
  let speck = inside(fleck.x / 11.0 - 0.011) * step(0.55, fleck.y);
  let ink = max(inside(d), speck);
  let colour =
    neon(
      select(
        unitOf(mix32(word ^ 0x5u)),
        fleck.y * 2.2 - 1.2,
        speck > inside(d),
      ),
    );
  let pile = valueNoise(s.uv * 240.0, 11u);
  let ground = carpet(s, vec3f(0.012, 0.011, 0.045));
  let dyed = mix(ground, colour * (0.3 + 0.2 * pile), ink);
  return embossed(s, glowing(dyed, colour * (0.07 * ink)), pile, 0.0015);
}

/// A carpeted wall with a tube of neon along its head and its foot, each
/// length of tube its own: lit, dead or trying.
fn tubed(s: Surf) -> Material {
  let h = s.p.y;
  let rib = valueNoise(vec2f(s.uv.x * 170.0, h * 6.0), 227u);
  let cloth = vec3f(0.02, 0.011, 0.04) * (0.6 + 0.6 * rib);
  let run = 1.25;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / run))), 228u);
  let luck = unitOf(word);
  let trying = 1.0 - faltering(s.time, s.hour, word, 0.9);
  // No tube is hung where a doorway may cut one.
  let live =
    select(select(1.0, trying, luck < 0.2), 0.0, luck < 0.08) * uncut(s, run);
  // A tube stops short of its holders at either end.
  let held = step(0.04, run * 0.5 - abs(spaced(s.uv.x, run)));
  let pink = vec3f(1.0, 0.05, 0.5);
  let cyan = vec3f(0.03, 0.7, 1.0);
  let head = band(h, 1.95, 0.022) * held;
  let foot = band(h, 0.2, 0.022) * held;
  let wash = pink * exp(-abs(h - 1.95) * 6.0) + cyan * exp(-abs(h - 0.2) * 6.0);
  let glow = (pink * head + cyan * foot) * 5.0 + (cloth + 0.012) * wash * 2.4;
  return
    embossed(s, Material(cloth, glow * live, 0.05, vec3f(0.0)), rib, 0.002);
}

/// Black tiles with points of fibre-optic light let into them.
fn starred(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.02, 4u);
  let black = vec3f(0.018, 0.016, 0.03) * (0.7 + 0.3 * tile.y);
  let point = worley(s.uv * 13.0, 229u);
  let twinkle =
    0.6 + 0.4 * sin(s.time * (1.0 + 3.0 * point.y) + point.y * 40.0);
  let star = inside(point.x / 13.0 - 0.004) * step(0.78, point.y) * twinkle;
  let glow = lampGlow(s, lamps()) + neon(point.y * 4.5 - 3.5) * (1.6 * star);
  return
    embossed(
      s,
      glowing(mix(vec3f(0.05, 0.045, 0.07), black, tile.x), glow),
      tile.x,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return tubed(s);
    }
    case FLOOR, OWNED: {
      return confetti(s);
    }
    case CEILING: {
      return starred(s);
    }
    case TRIM: {
      return polished(vec3f(0.02, 0.02, 0.03), 0.6);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 30.0);
}

/// The frame on a picture tube: its glass bowed, its lines and its triads
/// of phosphor showing, a brighter bar rolling down it. The machines' glasses
/// are tubes themselves, so this one all but goes for whoever is absorbed in
/// one: a trace of it stays, of its bow and its dark corners above all.
fn themeLens(l: Lens) -> vec3f {
  let shows = 1.0 - 0.92 * l.absorbed;
  let frames = 1.0 - 0.55 * l.absorbed;
  let off = l.uv - 0.5;
  let bowed = l.uv + off * dot(off, off) * 0.13 * frames;
  var tube = l;
  tube.uv = bowed;
  let seen = through(tube, 0.45, 0.010 * shows) * 2.2;
  // Both ripple about 1, so the frame keeps its mean light as they go; the
  // eye sums light, not its display values, hence the rest of \`mean\`.
  let mean = 0.76 - 0.02 * shows;
  let line = 1.0 + 0.22 * shows * cos(l.pixel.y * 2.0944);
  let triad = vec3u(u32(l.pixel.x) % 3u) == vec3u(0u, 1u, 2u);
  let mask = 1.0 + shows * select(vec3f(-0.11), vec3f(0.22), triad);
  let roll =
    1.0 + 0.06
      * shows
      * smoothstep(0.08, 0.0, abs(fract(l.uv.y - l.time * 0.11) - 0.5));
  let edge = roundBox(bowed - 0.5, vec2f(0.5), 0.03);
  let glass = 1.0 - smoothstep(-0.012, 0.0, edge);
  return
    (tonemap(seen)
      * mean
      * line
      * mask
      * roll
      * vignette(l, 0.4 * frames) + grain(l) * 0.025 * shows) * glass;
}
`,i.f,w.f,f.f,b.f,h.f,n.f,u.f,tf),tp=(0,o.s)((0,o.L)(525330)),tv=(0,y.K)("cube/entities/theme/leisure/ball-pit/config/ball-pit",`
fn primary(u: f32) -> vec3f {
  return
    oneOf(
      u,
      vec3f(0.55, 0.03, 0.03),
      vec3f(0.03, 0.14, 0.5),
      vec3f(0.62, 0.45, 0.03),
      vec3f(0.04, 0.36, 0.08),
    );
}

/// A ball's width and its radius, metres.
const BALL = 0.075;
const BALL_RADIUS = 0.039;

/// How far under the floor's plane the heap's top lies at a point, metres:
/// slow dunes, the same for everyone standing there.
fn dune(p: vec2f) -> f32 {
  return
    0.04 * (2.0
      + sin(p.x * 1.7 + 1.9 * sin(p.y * 0.8))
      + sin(p.y * 2.3 + 1.3 * sin(p.x * 1.1)));
}

/// The ball of one cell of one layer of the heap: its centre under the
/// floor's plane, and in \`w\` its own number, 0 to 1. The lower layer sits
/// in the gaps of the upper.
fn ballOf(cell: vec2i, layer: u32) -> vec4f {
  let word = cellHash(cell, 330u + layer);
  let shift = vec2f(f32(word & 0xffffu), f32(word >> 16u)) / 65535.0 - 0.5;
  let at = (vec2f(cell) + 0.5 + 0.5 * f32(layer) + 0.34 * shift) * BALL;
  let down =
    BALL_RADIUS + dune(at) + 0.035 * unitOf(mix32(word)) + 0.05 * f32(layer);
  return vec4f(at.x, -down, at.y, unitOf(word));
}

struct Nearest {
  gap: f32,
  ball: vec4f,
}

/// The ball nearest a point of the heap, and the gap to its skin.
fn nearest(p: vec3f) -> Nearest {
  var best = Nearest(1.0, vec4f(0.0));
  for (var layer = 0u; layer < 2u; layer++) {
    let first = vec2i(floor(p.xz / BALL - 0.5 * f32(layer) - 0.5));
    for (var k = 0; k < 4; k++) {
      let ball = ballOf(first + vec2i(k & 1, k >> 1), layer);
      let gap = length(p - ball.xyz) - BALL_RADIUS;
      if (gap < best.gap) {
        best = Nearest(gap, ball);
      }
    }
  }
  return best;
}

/// Plastic balls a hand across, heaped: the eye's ray is followed under
/// the floor's plane to the ball it lands on, so each is round, hides the
/// ones behind it and lies at its own height.
fn balls(s: Surf) -> Material {
  var p = vec3f(s.uv.x, 0.0, s.uv.y);
  var found = nearest(p);
  for (var i = 0; i < 12; i++) {
    if (found.gap < 0.002 || p.y < -0.3) {
      break;
    }
    p += s.view * found.gap;
    found = nearest(p);
  }
  let round = normalize(p - found.ball.xyz);
  let near = fading(s, 120.0);
  let pit =
    mix(0.22, 1.0, smoothstep(-0.26, -0.03, p.y)) * (0.62 + 0.38 * clamp(
      round.y,
      0.0,
      1.0,
    ));
  let landed = 1.0 - smoothstep(0.004, 0.03, found.gap);
  let plastic = primary(found.ball.w) * pit * mix(0.3, 1.0, landed);
  let heap = mix(vec3f(0.3, 0.24, 0.15) * pit, plastic, mix(0.45, 1.0, near));
  let normal = normalize(mix(s.normal, round, landed * mix(0.35, 1.0, near)));
  return Material(heap, vec3f(0.0), 0.3 * near * landed, normal - s.normal);
}

/// Vinyl pads to the waist, each quilted and its own colour; above them a
/// yellow wall with big dots on it behind a black net.
fn netted(s: Surf) -> Material {
  let h = s.p.y;
  if (h < 1.0) {
    let size = vec2f(0.625, 0.5);
    let at = vec2f(s.uv.x, h) / size;
    let f = abs(fract(at) - 0.5) * 2.0;
    let pillow = pow((1.0 - pow(f.x, 4.0)) * (1.0 - pow(f.y, 4.0)), 0.5);
    let button = smoothstep(0.03, 0.012, length((fract(at) - 0.5) * size));
    let sheen = valueNoise(vec2f(s.uv.x, h) * 180.0, 332u);
    let vinyl =
      primary(unitOf(cellHash(vec2i(floor(at)), 333u)))
        * (0.45 + 0.6 * pillow)
        * (0.93 + 0.1 * sheen);
    return embossed(s, polished(vinyl, 0.4), pillow - 0.4 * button, 0.03);
  }
  let rail = max(band(h, 1.04, 0.08), band(h, 2.2, 0.2));
  let row = floor((h - 1.1) / 0.5);
  let cell = vec2f(s.uv.x + 0.45 * row, h - 1.1) / vec2f(0.9, 0.5);
  let spot = inside(length((fract(cell) - 0.5) * vec2f(0.9, 0.5)) - 0.17);
  let word = cellHash(vec2i(floor(cell)), 334u);
  let wall = mix(plaster(s, vec3f(0.6, 0.5, 0.2)), primary(unitOf(word)), spot);
  let mesh = spun(vec2f(s.uv.x, h), 0.7854);
  let cord = repeated(mesh, vec2f(0.055));
  let net = max(stroke(cord.x, 0.007), stroke(cord.y, 0.007));
  let behind = mix(wall * 0.8, vec3f(0.012), net);
  let padded =
    vec3f(0.03, 0.12, 0.45) * (0.8 + 0.3 * valueNoise(
      vec2f(s.uv.x * 4.0, h * 120.0),
      335u,
    ));
  return
    embossed(
      s,
      polished(mix(behind, padded, rail), 0.1 + 0.3 * rail),
      net + 6.0 * rail,
      0.004,
    );
}

/// White tiles scattered with painted dots, the lamps flush in them.
fn dotted(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.012, 4u);
  let spot = worley(s.uv * 2.2, 336u);
  let dot = inside(spot.x / 2.2 - 0.05 - 0.07 * spot.y) * step(0.35, spot.y);
  let white = vec3f(0.56, 0.55, 0.5) * (0.92 + 0.08 * tile.y);
  let painted = mix(white, primary(spot.y * 1.5 - 0.5) * 1.2, dot);
  return
    embossed(
      s,
      glowing(mix(vec3f(0.3), painted, tile.x), lampGlow(s, lamps())),
      tile.x,
      0.005,
    );
}

/// A post wrapped in foam, ringed blue and green.
fn wrapped(s: Surf) -> Material {
  let ring = step(0.5, fract(s.p.y / 0.5));
  let seam = band(fract(s.p.y / 0.25) * 0.25, 0.125, 0.01);
  let foam =
    mix(
      vec3f(0.03, 0.14, 0.5),
      vec3f(0.04, 0.36, 0.08),
      ring,
    ) * (1.0 - 0.5 * seam);
  return embossed(s, polished(foam, 0.35), 1.0 - seam, 0.01);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return netted(s);
    }
    case FLOOR, OWNED: {
      return balls(s);
    }
    case CEILING: {
      return dotted(s);
    }
    case TRIM: {
      return wrapped(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),tg={name:"Ball pit",air:(0,o.s)((0,o.L)(1709072)),pillar:.035,dark:.02,sound:{footing:"hollow",hum:100,air:.1,echo:.4},strewn:["crayon"],decor:[{thing:"slide",perRoom:.9},{thing:"balloon",perRoom:.8},{thing:"mattress",perRoom:.5},{thing:"ladder",perRoom:.4},{thing:"bench",perRoom:.2},{thing:"wall-clock",perRoom:.1},{thing:"mannequin",perRoom:.05}],shader:{...tv,needs:[...tv.needs,(0,v.f)("ball-pit",{lamp:[1.15,1.08,.94],ambient:[.014,.013,.011],grid:2,panel:[.625,.625],stutter:0,visibility:60,exposure:1.05,glow:.14,fringe:.004,vignette:.3,noise:.012})]}},tb=(0,y.K)("cube/entities/theme/leisure/casino/config/casino",`
/// A carpet of ribbons that never run straight, a rosette where they would
/// cross, in purple, teal, crimson and gold.
fn swirled(s: Surf) -> Material {
  let warp =
    vec2f(fbm(s.uv * 0.9, 340u, 3), fbm(s.uv * 0.9 + 5.0, 341u, 3)) - 0.5;
  let p = s.uv + warp * 1.3;
  let ribbon = sin(p.x * 8.0 + 3.0 * sin(p.y * 2.3));
  let edge = 1.0 - smoothstep(0.08, 0.16, abs(abs(ribbon) - 0.55));
  let leaf = repeated(p, vec2f(0.4, 0.3));
  let sprig =
    inside(length(vec2f(leaf.x, leaf.y * 2.2)) - 0.07) * step(abs(ribbon), 0.4);
  let rose = repeated(s.uv, vec2f(1.25));
  let r = length(rose);
  let a = atan2(rose.y, rose.x);
  let petal = r - (0.22 + 0.07 * cos(a * 8.0));
  let pile = valueNoise(s.uv * 240.0, 11u);
  var colour =
    mix(
      vec3f(0.07, 0.012, 0.1),
      vec3f(0.015, 0.14, 0.14),
      step(0.55, abs(ribbon)),
    );
  colour = mix(colour, vec3f(0.4, 0.24, 0.03), max(edge, sprig));
  colour = mix(colour, vec3f(0.3, 0.012, 0.03), inside(petal));
  colour =
    mix(
      colour,
      vec3f(0.4, 0.24, 0.03),
      max(stroke(petal, 0.03), inside(r - 0.06)),
    );
  let worn = 0.55 + 0.25 * fbm(s.uv * 0.45, 5u, 3);
  return embossed(s, matte(colour * (0.72 + 0.4 * pile) * worn), pile, 0.0015);
}

/// How bright the bulb at \`at\` metres from its row is: one in four lit,
/// the lit one moving \`way\` along the row.
fn bulbs(along: f32, up: f32, way: i32, time: f32, salt: u32) -> f32 {
  let pitch = 0.14;
  let index = i32(floor(along / pitch));
  let turn = ((index * way + i32(time * 7.0)) % 4 + 4) % 4;
  let dead = step(unitOf(hashOf(bitcast<u32>(index), salt)), 0.06);
  let bulb = inside(length(vec2f(spaced(along, pitch), up)) - 0.026);
  return bulb * mix(select(0.12, 1.0, turn == 0), 0.0, dead);
}

/// Burgundy lacquer in gilt frames over a dark dado, and a row of bulbs at
/// the head of the wall and at the waist, chasing opposite ways.
fn gilded(s: Surf) -> Material {
  let h = s.p.y;
  let bay = spaced(s.uv.x, 1.25);
  let upper = vec2f(bay, h - 1.52);
  let lower = vec2f(bay, h - 0.5);
  let frame =
    max(
      stroke(roundBox(upper, vec2f(0.5, 0.42), 0.06), 0.03),
      stroke(roundBox(lower, vec2f(0.5, 0.3), 0.0), 0.025),
    ) * uncut(s, 1.25);
  let sheen = fbm(vec2f(s.uv.x, h) * 3.0, 342u, 3);
  let lacquer =
    mix(
      vec3f(0.1, 0.008, 0.018),
      vec3f(0.03, 0.006, 0.01),
      1.0 - smoothstep(0.92, 0.924, h),
    ) * (0.8 + 0.4 * sheen);
  let gilt =
    vec3f(0.5, 0.31, 0.06) * (0.7 + 0.5 * valueNoise(
      vec2f(s.uv.x, h) * 80.0,
      343u,
    ));
  let rail =
    max(max(band(h, 0.95, 0.1), band(h, 2.14, 0.12)), band(h, 0.05, 0.1));
  let lit =
    bulbs(s.uv.x, h - 2.14, 1, s.time, 344u) + bulbs(
      s.uv.x + 0.07,
      h - 0.95,
      -1,
      s.time,
      345u,
    );
  let warm = vec3f(1.0, 0.62, 0.22);
  let halo = exp(-abs(h - 2.14) * 9.0) + exp(-abs(h - 0.95) * 9.0);
  let albedo = mix(mix(lacquer, gilt, frame), gilt * 0.5, rail);
  let wall =
    Material(
      albedo,
      warm * (7.0 * lit) + albedo * warm * (0.8 * halo),
      mix(0.75, 0.55, max(frame, rail)),
      vec3f(0.0),
    );
  return embossed(s, wall, 2.0 * frame + 3.0 * rail + 0.1 * sheen, 0.005);
}

/// Squares of gold mirror in dark beading, a downlight in every third.
fn mirrored(s: Surf) -> Material {
  let pane = tiling(s.uv, 0.625, 0.03, 346u);
  let ripple = fbm(s.uv * 3.0 + pane.y * 20.0, 347u, 3);
  let q = repeated(s.uv, vec2f(0.625));
  let lozenge = stroke(abs(q.x) + abs(q.y) - 0.2, 0.012);
  let boss = inside(length(q) - 0.035);
  let gold =
    vec3f(0.2, 0.12, 0.025)
      * (0.6 + 0.6 * ripple)
      * (1.0 + 1.2 * max(lozenge, boss));
  let ceiling =
    Material(
      mix(vec3f(0.02, 0.012, 0.01), gold, pane.x),
      lampGlow(s, lamps()),
      0.6 * pane.x,
      vec3f(0.0),
    );
  return
    embossed(
      s,
      ceiling,
      pane.x + 0.6 * ripple + 2.0 * max(lozenge, boss),
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return gilded(s);
    }
    case FLOOR, OWNED: {
      return swirled(s);
    }
    case CEILING: {
      return mirrored(s);
    }
    case TRIM: {
      let flute = 0.5 + 0.5 * cos(s.uv.x * 126.0);
      return
        embossed(
          s,
          polished(vec3f(0.035, 0.008, 0.012) * (0.6 + 0.6 * flute), 0.8),
          flute,
          0.004,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),tw={name:"Gaming floor",air:(0,o.s)((0,o.L)(1050120)),pillar:.03,dark:.02,sound:{footing:"carpet",hum:60,air:.2,echo:.5},decor:[{thing:"arcade-cabinet",perRoom:2},{thing:"armchair",perRoom:.8},{thing:"potted-plant",perRoom:.4},{thing:"floor-lamp",perRoom:.3},{thing:"mirror",perRoom:.4},{thing:"bin",perRoom:.2},{thing:"payphone",perRoom:.15}],shader:{...tb,needs:[...tb.needs,(0,v.f)("casino",{lamp:[.75,.5,.26],ambient:[.008,.004,.004],grid:3,panel:[.2,.2],stutter:0,visibility:45,exposure:1.2,glow:.32,fringe:.006,vignette:.42,noise:.018})]}},tx=(0,y.K)("cube/entities/theme/leisure/cinema-corridor/config/cinema-corridor",`
/// Deep red pile woven with gold rings that overlap, a gold lozenge in the
/// middle of each.
fn ringed(s: Surf) -> Material {
  let pitch = vec2f(0.3);
  let a = repeated(s.uv, pitch);
  let b = repeated(s.uv + 0.15, pitch);
  let rings =
    max(stroke(length(a) - 0.142, 0.01), stroke(length(b) - 0.142, 0.01));
  let lozenge = inside(abs(b.x) + abs(b.y) - 0.035);
  let pile = valueNoise(s.uv * 240.0, 11u);
  let red = carpet(s, vec3f(0.1, 0.008, 0.012));
  let gold =
    vec3f(0.22, 0.12, 0.02)
      * (0.6 + 0.5 * pile)
      * (0.8 + 0.3 * fbm(s.uv * 0.45, 5u, 3));
  let woven = mix(red, gold, max(rings, lozenge));
  return embossed(s, matte(woven), pile + 0.6 * max(rings, lozenge), 0.002);
}

/// Where the wall lights hang: metres along from either end of a wall, far
/// enough in that the one beside a doorway clears its frame, and metres up.
const SCONCE = vec2f(ROOM.x - DOORWAY_AT + 0.3, 1.7);

/// The wash a wall light at \`at\` throws up and down the wall, 0 to 1.
fn sconceWash(at: vec2f) -> f32 {
  let spread = 0.06 + 0.3 * abs(at.y);
  return exp(-at.x * at.x / (spread * spread)) * exp(-abs(at.y) * 1.7);
}

/// Pleated velvet over a walnut dado with a brass rail, a wall light either
/// end of the wall, or in the middle of a slanted one, and a strip of light
/// where it meets the carpet.
fn draped(s: Surf) -> Material {
  let h = s.p.y;
  let fold = 0.5 + 0.5 * sin(s.uv.x * 57.0 + 1.4 * sin(h * 1.3 + s.uv.x * 3.0));
  let nap = valueNoise(vec2f(s.uv.x * 300.0, h * 40.0), 253u);
  let velvet =
    vec3f(0.09, 0.007, 0.016) * (0.3 + 0.8 * fold) * (0.8 + 0.35 * nap);
  let grain = fbm(vec2f(s.uv.x * 3.0, h * 60.0), 254u, 3);
  let walnut = vec3f(0.09, 0.04, 0.018) * (0.6 + 0.7 * grain);
  let dado = 1.0 - smoothstep(0.85, 0.854, h);
  let rail = band(h, 0.87, 0.035);
  let brass = vec3f(0.55, 0.36, 0.08);
  let strip = band(h, 0.045, 0.014);
  let warm = vec3f(1.0, 0.55, 0.2);
  let near = vec2f(abs(fromPair(s, SCONCE.x)), h - SCONCE.y);
  let shade = inside(roundBox(near, vec2f(0.06, 0.09), 0.02));
  var albedo = mix(mix(velvet, walnut, dado), brass, max(rail, shade));
  let wash = sconceWash(near) * 3.0 + exp(-max(h - 0.045, 0.0) * 9.0) * 1.2;
  let glow = warm * (5.0 * strip + 2.5 * shade) + albedo * warm * wash;
  let wall =
    Material(albedo, glow, mix(mix(0.02, 0.45, dado), 0.8, rail), vec3f(0.0));
  return
    embossed(
      s,
      wall,
      mix(fold * 4.0, 1.0 + grain * 0.2, dado) + 3.0 * rail + 12.0 * shade,
      0.004,
    );
}

/// Black acoustic tiles, a small downlight let into each third of the room.
fn blacked(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.012, 4u);
  let felt = valueNoise(s.uv * 90.0, 255u);
  let black =
    vec3f(0.022, 0.018, 0.017) * (0.7 + 0.5 * felt) * (0.9 + 0.1 * tile.y);
  return
    embossed(
      s,
      glowing(mix(vec3f(0.008), black, tile.x), lampGlow(s, lamps())),
      tile.x + 0.3 * felt,
      0.004,
    );
}

fn fluted(s: Surf) -> Material {
  let flute = 0.5 + 0.5 * cos(s.uv.x * 157.0);
  let cap = band(s.p.y, 0.1, 0.2) + band(s.p.y, ROOM.y - 0.1, 0.2);
  let brass = vec3f(0.3, 0.17, 0.035) * (0.4 + 0.7 * flute);
  return
    embossed(s, polished(brass, 0.75), flute * (1.0 - cap) + 2.0 * cap, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return draped(s);
    }
    case FLOOR, OWNED: {
      return ringed(s);
    }
    case CEILING: {
      return blacked(s);
    }
    case TRIM: {
      return fluted(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),ty={name:"Cinema corridor",air:(0,o.s)((0,o.L)(787716)),pillar:.03,dark:.08,sound:{footing:"carpet",hum:50,air:.1,echo:.35},decor:[{thing:"curtain",perRoom:.8},{thing:"exit-sign",perRoom:.5},{thing:"armchair",perRoom:.4},{thing:"bin",perRoom:.3},{thing:"vending-machine",perRoom:.15},{thing:"floor-lamp",perRoom:.15}],shader:{...tx,needs:[...tx.needs,(0,v.f)("cinema-corridor",{lamp:[.55,.32,.15],ambient:[.006,.003,.002],grid:3,panel:[.13,.13],stutter:.05,visibility:40,exposure:1.25,glow:.3,fringe:.005,vignette:.45,noise:.022})]}},tk=(0,y.K)("cube/entities/theme/leisure/glow-golf/config/glow-golf",`
const KERB_ORANGE = vec3f(1.0, 0.3, 0.02);
const UNLIT_BLACK = vec3f(0.006, 0.005, 0.012);

fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.34, 0.1, 1.1),
      vec3f(0.004, 0.002, 0.012),
      2,
      vec2f(0.1, 1.2),
      0.05,
    );
}

fn dayglo(u: f32) -> vec3f {
  return
    oneOf(
      u,
      vec3f(1.0, 0.05, 0.5),
      vec3f(0.05, 0.8, 1.0),
      vec3f(1.0, 0.75, 0.03),
      vec3f(0.35, 1.0, 0.1),
    );
}

/// Turf: a fairway winding between orange kerbs, a cup in it now and then
/// with a white ring round it, rough either side.
fn turf(s: Surf) -> Material {
  let blade = valueNoise(s.uv * 300.0, 321u);
  let lie = fbm(s.uv * 0.4, 322u, 3) - 0.5;
  let fairway = inside(abs(lie) - 0.05);
  let kerb = stroke(abs(lie) - 0.058, 0.012);
  let spot = worley(s.uv * 0.45, 323u);
  let cup = inside(spot.x / 0.45 - 0.054) * fairway;
  let ring = stroke(spot.x / 0.45 - 0.16, 0.02) * fairway;
  var colour =
    mix(
      vec3f(0.012, 0.016, 0.03),
      vec3f(0.07, 0.5, 0.08),
      fairway,
    ) * (0.6 + 0.6 * blade);
  colour = mix(colour, KERB_ORANGE, kerb);
  colour = mix(colour, vec3f(0.6, 0.62, 0.7), ring);
  colour = mix(colour, vec3f(0.0), cup);
  return embossed(s, matte(colour), blade + 6.0 * kerb - 8.0 * cup, 0.002);
}

/// One thing of the night sky, painted about the middle of its cell.
fn body(p: vec2f, which: f32) -> f32 {
  let r = length(p);
  let a = atan2(p.y, p.x);
  if (which < 1.0) {
    let ringed =
      stroke(
        length(vec2f(p.x + p.y * 0.3, (p.y - p.x * 0.3) * 3.2)) - 0.33,
        0.035,
      );
    return
      max(
        inside(r - 0.19) * (0.55 + 0.45 * step(
          0.0,
          sin(p.y * 46.0 + 2.0 * p.x),
        )),
        ringed,
      );
  }
  if (which < 2.0) {
    return inside(r - (0.07 + 0.09 * pow(abs(cos(a * 2.5)), 3.0)));
  }
  if (which < 3.0) {
    return
      stroke(fract(log(max(r, 0.01)) * 1.3 + a / 6.2832) - 0.5, 0.3) * inside(
        r - 0.3,
      ) + inside(r - 0.04);
  }
  if (which < 4.0) {
    return
      inside(r - 0.18) * (1.0 - inside(length(p - vec2f(0.08, 0.04)) - 0.16));
  }
  let tail =
    inside(abs(p.y + p.x * 0.4) - 0.045 * smoothstep(0.35, -0.1, p.x))
      * step(-0.1, p.x)
      * step(p.x, 0.35);
  return max(inside(length(p + vec2f(0.1, -0.04)) - 0.06), 0.6 * tail);
}

/// A black wall with planets, stars, galaxies, moons and comets on it, and
/// a spatter of small stars between.
fn cosmos(s: Surf) -> Material {
  let size = vec2f(1.25, 1.1);
  let at = vec2f(s.uv.x, s.p.y + 0.2) / size;
  let word = cellHash(vec2i(floor(at)), 324u);
  let p = spun((fract(at) - 0.5) * size, (unitOf(word) - 0.5) * 0.9);
  let shape =
    body(p, unitOf(mix32(word)) * 6.0)
      * step(unitOf(mix32(word)), 0.84)
      * uncut(s, size.x);
  let star = worley(vec2f(s.uv.x, s.p.y) * 14.0, 325u);
  let spatter =
    inside(star.x / 14.0 - 0.003 - 0.007 * star.y * star.y) * step(
      0.72,
      star.y,
    );
  let brush = 0.75 + 0.35 * valueNoise(vec2f(s.uv.x, s.p.y) * 60.0, 326u);
  let paint =
    dayglo(unitOf(mix32(word ^ 0x11u))) * shape * brush + dayglo(
      star.y * 3.0 - 2.0,
    )
      * spatter
      * (1.0 - shape);
  let kerb = band(s.p.y, 0.06, 0.12);
  return polished(mix(UNLIT_BLACK + 0.6 * paint, KERB_ORANGE, kerb), 0.1);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return cosmos(s);
    }
    case FLOOR, OWNED: {
      return turf(s);
    }
    case CEILING: {
      let star = worley(s.uv * 10.0, 327u);
      let spatter =
        inside(star.x / 10.0 - 0.004 - 0.008 * star.y * star.y) * step(
          0.8,
          star.y,
        );
      return
        glowing(
          UNLIT_BLACK + 0.6 * dayglo(star.y * 4.0 - 3.0) * spatter,
          lampGlow(s, lamps()),
        );
    }
    case TRIM: {
      let stripe = step(0.5, fract(s.p.y / 0.3));
      return polished(mix(vec3f(0.01), KERB_ORANGE, stripe), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}

/// The room under black light: what little the tubes show of it, and every
/// vivid paint shining back far more than it was given.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let lit = roomLight(s, m, lamps());
  let reach = lampReach(s, normalize(s.normal + m.relief), 0.0, lamps());
  let top = max(m.albedo.r, max(m.albedo.g, m.albedo.b));
  let vivid =
    (top - min(m.albedo.r, min(m.albedo.g, m.albedo.b))) / max(top, 0.001);
  let shine =
    m.albedo * (vivid
      * vivid
      * (reach.x + 0.5 * reach.z)
      * 2.6
      * cornerShade(s));
  return haze(lit + shine, s, AIR, 45.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.45, 0.007) * 1.5;
  return tonemap(seen) * vignette(l, 0.45) + grain(l) * 0.02;
}
`,i.f,w.f,f.f,b.f,h.f,u.f,tf),tM=(0,o.s)((0,o.L)(328206)),tO=(0,y.K)("cube/entities/theme/leisure/gymnasium/config/gymnasium",`
/// Maple strip under varnish, and over it the courts of several games,
/// every room marked out the same.
fn court(s: Surf) -> Material {
  let board = slabs(s.uv.yx, vec2f(1.4, 0.057), 0.0012, 231u, 0.37);
  let grain = fbm(vec2f(s.uv.y * 3.0, s.uv.x * 90.0) + board.y * 30.0, 232u, 3);
  let near = fading(s, 50.0);
  let maple =
    vec3f(0.5, 0.32, 0.15)
      * (0.82 + 0.22 * board.y)
      * (0.8 + 0.3 * mix(0.5, grain, near));
  let q = fract(s.uv / ROOM.xz) * ROOM.xz;
  let white =
    max(
      stroke(q.x - 0.5, 0.05),
      stroke(length(q - vec2f(2.5, 2.5)) - 0.9, 0.05),
    );
  let red =
    max(
      stroke(length(q - vec2f(2.5, 2.5)) - 1.8, 0.05),
      stroke(q.y - 2.5, 0.05),
    );
  let arc = min(length(q - vec2f(2.5, 0.0)), length(q - vec2f(2.5, 5.0))) - 2.2;
  let yellow = max(stroke(arc, 0.04), stroke(q.x - 3.9, 0.04));
  let blue =
    max(
      stroke(roundBox(q - vec2f(2.5, 4.3), vec2f(0.9, 0.7), 0.0), 0.05),
      stroke(q.y - 1.2, 0.05),
    );
  let green = stroke(roundBox(q - vec2f(1.6, 2.5), vec2f(1.3, 2.2), 0.0), 0.04);
  let worn = 0.55 + 0.45 * fbm(s.uv * 1.1, 233u, 3);
  var colour = mix(maple, vec3f(0.03, 0.2, 0.08), green * worn);
  colour = mix(colour, vec3f(0.03, 0.09, 0.33), blue * worn);
  colour = mix(colour, vec3f(0.55, 0.42, 0.04), yellow * worn);
  colour = mix(colour, vec3f(0.42, 0.03, 0.025), red * worn);
  colour = mix(colour, vec3f(0.6, 0.6, 0.56), white * worn);
  let scuff = smoothstep(0.55, 0.8, fbm(s.uv * 1.7, 234u, 3));
  // Joints and grain finer than a pixel would shimmer: they fade with distance.
  let joint = mix(1.0, board.x, near);
  let floor = polished(colour * mix(0.45, 1.0, joint), 0.06 - 0.03 * scuff);
  return
    embossed(
      s,
      floor,
      2.0 * fbm(s.uv * 2.4, 235u, 3) + 0.3 * fbm(s.uv * 11.0, 230u, 2),
      0.003,
    );
}

/// Pine boards to shoulder height under a rail, painted block above.
fn boarded(s: Surf) -> Material {
  let h = s.p.y;
  let plank = slabs(vec2f(h, s.uv.x), vec2f(4.0, 0.09), 0.003, 236u, 0.0);
  let grain = fbm(vec2f(s.uv.x * 70.0, h * 2.0) + plank.y * 20.0, 237u, 3);
  let knot =
    smoothstep(0.045, 0.0, worley(vec2f(s.uv.x * 6.0, h * 1.5), 238u).x);
  let pine =
    vec3f(0.47, 0.27, 0.09)
      * (0.8 + 0.25 * plank.y)
      * (0.72 + 0.4 * grain)
      * (1.0 - 0.6 * knot);
  let block = slabs(s.uv, vec2f(0.4, 0.2), 0.012, 239u, 0.5);
  let pores = valueNoise(s.uv * 120.0, 240u);
  let paint =
    plaster(s, vec3f(0.5, 0.52, 0.4))
      * (0.9 + 0.1 * pores)
      * mix(0.7, 1.0, block.x);
  let low = 1.0 - smoothstep(1.4, 1.404, h);
  let rail = band(h, 1.43, 0.07);
  let skirt = 1.0 - smoothstep(0.12, 0.124, h);
  let wood =
    mix(
      pine * mix(0.4, 1.0, plank.x),
      vec3f(0.16, 0.08, 0.03) * (0.7 + 0.5 * grain),
      max(rail, skirt),
    );
  let wall =
    polished(mix(paint, wood, max(low, rail)), mix(0.3, 0.6, max(low, rail)));
  let height =
    mix(
      block.x + 0.15 * pores,
      plank.x + 0.3 * grain + 3.0 * max(rail, skirt),
      max(low, rail),
    );
  return embossed(s, wall, height, 0.003);
}

/// Wood-wool panels between steel purlins, the lamps behind wire.
fn caged(s: Surf) -> Material {
  let panel = tiling(s.uv, 1.25, 0.02, 241u);
  let strand = worley(s.uv * vec2f(60.0, 22.0), 242u).x;
  let wool =
    vec3f(0.5, 0.47, 0.38) * (0.6 + 0.5 * strand) * (0.92 + 0.08 * panel.y);
  let purlin = band(fract(s.uv.x / 2.5) * 2.5, 1.25, 0.14);
  let steel = vec3f(0.1, 0.16, 0.2);
  let wire = repeated(s.uv, vec2f(0.07));
  let cage = 1.0 - 0.75 * max(stroke(wire.x, 0.008), stroke(wire.y, 0.008));
  let albedo =
    mix(mix(vec3f(0.1), wool, panel.x), steel, purlin) * (1.0 - 0.25 * damp(s));
  let ceiling =
    Material(albedo, lampGlow(s, lamps()) * cage, 0.4 * purlin, vec3f(0.0));
  return
    embossed(
      s,
      ceiling,
      0.4 * strand * (1.0 - purlin) + panel.x - 3.0 * purlin,
      0.006,
    );
}

/// A post padded in blue to above head height.
fn padded(s: Surf) -> Material {
  let pad = 1.0 - smoothstep(1.8, 1.804, s.p.y);
  let seam = band(fract(s.p.y / 0.6) * 0.6, 0.3, 0.008);
  let vinyl =
    vec3f(0.03, 0.1, 0.32)
      * (0.9 + 0.2 * valueNoise(s.uv * 150.0, 243u))
      * (1.0 - 0.5 * seam);
  let post =
    polished(mix(vec3f(0.3, 0.31, 0.3), vinyl, pad), mix(0.5, 0.35, pad));
  return embossed(s, post, pad * (1.0 - seam), 0.006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return boarded(s);
    }
    case FLOOR, OWNED: {
      return court(s);
    }
    case CEILING: {
      return caged(s);
    }
    case TRIM: {
      return padded(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),tR={name:"Gymnasium",air:(0,o.s)((0,o.L)(1446411)),pillar:.03,dark:.03,sound:{footing:"wood",hum:100,air:.12,echo:2.6},decor:[{thing:"bench",perRoom:1},{thing:"chair-stack",perRoom:.5},{thing:"ladder",perRoom:.3},{thing:"traffic-cone",perRoom:.8},{thing:"mattress",perRoom:.4},{thing:"wall-clock",perRoom:.2},{thing:"fire-extinguisher",perRoom:.2}],shader:{...tO,needs:[...tO.needs,(0,v.f)("gymnasium",{lamp:[1.55,1.42,1.15],ambient:[.012,.011,.009],grid:2,panel:[.7,.7],stutter:.04,visibility:60,exposure:1,glow:.12,fringe:.004,vignette:.32,noise:.012})]}},tS=(0,y.K)("cube/entities/theme/leisure/ice-rink/config/ice-rink",`
/// The arcs skates leave: each lattice cell a turn round its own point.
fn cut(uv: vec2f, scale: f32, salt: u32) -> f32 {
  let turn = worley(uv * scale, salt);
  return stroke(turn.x / scale - (0.12 + 0.3 * turn.y) / scale, 0.004);
}

/// Ice over the lines of a hockey rink, clouded where it froze fast and
/// scored where it was skated.
fn ice(s: Surf) -> Material {
  let q = fract(s.uv / ROOM.xz) * ROOM.xz;
  let mid = q - ROOM.xz * 0.5;
  let goalmouth =
    min(length(q - vec2f(2.5, 0.0)), length(q - vec2f(2.5, 5.0))) - 0.95;
  let red =
    max(
      max(stroke(mid.x, 0.3), stroke(length(mid) - 1.5, 0.06)),
      stroke(goalmouth, 0.05),
    );
  let blue = max(stroke(q.y - 4.1, 0.3), inside(length(mid) - 0.16));
  let crease = inside(goalmouth);
  let frost = fbm(s.uv * 1.3, 303u, 4);
  let clear = vec3f(0.5, 0.58, 0.62) * (0.8 + 0.35 * frost);
  var colour = mix(clear, vec3f(0.3, 0.5, 0.66), 0.5 * crease);
  colour = mix(colour, vec3f(0.03, 0.1, 0.45), 0.8 * blue);
  colour = mix(colour, vec3f(0.5, 0.03, 0.04), 0.8 * red);
  let cuts =
    max(
      max(cut(s.uv, 0.9, 304u), cut(s.uv + 3.3, 1.7, 305u)),
      cut(s.uv + 7.1, 0.45, 306u),
    );
  let snow = smoothstep(0.55, 0.9, fbm(s.uv * 3.0, 307u, 3));
  let scored =
    mix(colour, vec3f(0.66, 0.7, 0.72), max(0.75 * cuts, 0.5 * snow));
  let sheet = polished(scored, 0.72 * (1.0 - 0.6 * snow) * (1.0 - 0.7 * cuts));
  return
    embossed(
      s,
      sheet,
      2.0 * fbm(s.uv * 2.2, 308u, 3) - 0.6 * cuts + 0.5 * snow,
      0.003,
    );
}

/// Rows of seats in the dark, as far behind the glass as \`at\` was taken.
fn seats(at: vec2f) -> vec3f {
  let row = floor((at.y - 0.4) / 0.42);
  let seat =
    vec2f(fract(at.x / 0.5) - 0.5, fract((at.y - 0.4) / 0.42) - 0.45) * vec2f(
      0.5,
      0.42,
    );
  let back = inside(roundBox(seat, vec2f(0.2, 0.15), 0.06)) * step(0.0, row);
  let word =
    hashOf(bitcast<u32>(i32(floor(at.x / 0.5))), bitcast<u32>(i32(row)));
  let shell =
    mix(
      vec3f(0.012, 0.02, 0.06),
      vec3f(0.05, 0.012, 0.012),
      step(0.93, unitOf(word)),
    );
  return shell * back * exp(-max(row, 0.0) * 0.22);
}

/// White boards with a yellow kick plate and a blue rail, blocks of colour
/// where the sponsors went, and above the rail glass onto the stands.
fn boards(s: Surf) -> Material {
  let h = s.p.y;
  let bay = 2.5;
  let along = fract(s.uv.x / bay) * bay;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / bay))), 309u);
  if (h > 1.13) {
    let post = 1.0 - stroke(spaced(s.uv.x, 1.25), 1.21);
    let haze =
      0.012 + 0.03 * smoothstep(
        0.5,
        0.8,
        fbm(vec2f(s.uv.x, h) * 2.0, s.seed ^ 0x31u, 4),
      );
    let pane =
      Material(vec3f(haze), seats(behind(s, 3.0)) * 2.0, 0.94, vec3f(0.0));
    let metal = polished(vec3f(0.3, 0.31, 0.32), 0.5);
    if (post > 0.5) {
      return embossed(s, metal, 1.0, 0.02);
    }
    return pane;
  }
  let scuff = worley(vec2f(s.uv.x, h) * 7.0, 310u);
  let puck =
    smoothstep(0.03, 0.0, abs(scuff.x - 0.2))
      * step(0.6, scuff.y)
      * exp(-h / 0.5);
  let white =
    vec3f(0.6, 0.61, 0.6) * (0.92 + 0.08 * valueNoise(
      vec2f(s.uv.x * 3.0, h * 90.0),
      311u,
    ));
  let advert =
    inside(roundBox(vec2f(along - bay * 0.5, h - 0.63), vec2f(0.85, 0.27), 0.0))
      * step(0.4, unitOf(word))
      * uncut(s, bay);
  let ground =
    oneOf(
      unitOf(mix32(word)),
      vec3f(0.45, 0.03, 0.03),
      vec3f(0.03, 0.12, 0.4),
      vec3f(0.55, 0.42, 0.03),
      vec3f(0.03, 0.25, 0.12),
    );
  let emblem =
    max(
      inside(length(vec2f(along - bay * 0.5 + 0.5, h - 0.63)) - 0.14),
      inside(
        roundBox(
          vec2f(along - bay * 0.5 - 0.2, h - 0.63),
          vec2f(0.35, 0.05),
          0.0,
        ),
      ),
    );
  var colour = mix(white, mix(ground, vec3f(0.6), emblem), advert);
  colour = mix(colour, vec3f(0.015), 0.8 * puck);
  let seam = stroke(along - 0.002, 0.008);
  let kick = 1.0 - smoothstep(0.2, 0.204, h);
  let rail = smoothstep(1.06, 1.064, h);
  colour =
    mix(
      mix(colour, vec3f(0.6, 0.44, 0.03), kick),
      vec3f(0.03, 0.09, 0.34),
      rail,
    ) * (1.0 - 0.6 * seam);
  return
    embossed(
      s,
      polished(colour, 0.4 + 0.2 * rail),
      2.0 * rail + kick - seam - 0.5 * puck,
      0.006,
    );
}

/// A dark steel deck on trusses, the lamps hung in the squares between.
fn trussed(s: Surf) -> Material {
  let rib = smoothstep(0.25, 0.4, abs(fract(s.uv.y / 0.18) - 0.5));
  let web = repeated(s.uv, vec2f(2.5));
  let chord = max(stroke(web.x, 0.1), stroke(web.y, 0.1));
  let lace = stroke(abs(web.x) - abs(web.y), 0.03) * (1.0 - chord);
  let deck = vec3f(0.035, 0.045, 0.06) * (0.6 + 0.5 * rib);
  let steel = vec3f(0.11, 0.12, 0.13);
  let ceiling =
    glowing(mix(deck, steel, max(chord, lace)), lampGlow(s, lamps()));
  return embossed(s, ceiling, rib - 4.0 * chord - 2.0 * lace, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return boards(s);
    }
    case FLOOR, OWNED: {
      return ice(s);
    }
    case CEILING: {
      return trussed(s);
    }
    case TRIM: {
      let pad = band(s.p.y, 0.6, 1.2);
      return
        polished(mix(vec3f(0.5, 0.5, 0.5), vec3f(0.45, 0.03, 0.03), pad), 0.4);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),tL={name:"Ice rink",air:(0,o.s)((0,o.L)(2502196)),pillar:.02,dark:.05,sound:{footing:"tile",hum:120,air:.4,echo:2.8},decor:[{thing:"bench",perRoom:.8},{thing:"traffic-cone",perRoom:.6},{thing:"wall-clock",perRoom:.2},{thing:"bin",perRoom:.2},{thing:"wet-floor-sign",perRoom:.2},{thing:"vending-machine",perRoom:.1}],shader:{...tS,needs:[...tS.needs,(0,v.f)("ice-rink",{lamp:[1.2,1.33,1.46],ambient:[.012,.015,.018],grid:2,panel:[.45,.45],stutter:.02,visibility:34,exposure:1,glow:.22,fringe:.004,vignette:.3,noise:.012})]}},tA=(0,y.K)("cube/entities/theme/leisure/indoor-pool/config/indoor-pool",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(1.05, 1.22, 1.22),
      vec3f(0.008, 0.013, 0.014),
      2,
      vec2f(1.0, 1.0),
      0.05,
    );
}

/// The water's height at a point of its surface, 0 to about 1.5.
fn ripple(p: vec2f, t: f32) -> f32 {
  return
    fbm(p * 1.5 + vec2f(t * 0.21, t * 0.13), 211u, 3) + 0.5 * fbm(
      p * 4.3 - vec2f(t * 0.3, -t * 0.17),
      215u,
      2,
    );
}

/// The pool's floor seen through a hand's depth of moving water.
fn water(s: Surf) -> Material {
  let depth = 0.3;
  let bent = refract(s.view, vec3f(0.0, 1.0, 0.0), 0.75);
  let sink = max(-bent.y, 0.2);
  let wobble =
    vec2f(
      valueNoise(s.uv * 5.0 + s.time * 0.4, 216u),
      valueNoise(s.uv * 5.0 - s.time * 0.35, 217u),
    ) - 0.5;
  let at = s.uv + bent.xz / sink * depth + wobble * 0.05;
  let tile = tiling(at, 0.1, 0.008, 212u);
  let lane = band(fract(at.x / 2.5) * 2.5, 1.25, 0.2);
  let pale = vec3f(0.5, 0.63, 0.62) * (0.9 + 0.1 * tile.y);
  let laid =
    mix(
      vec3f(0.2, 0.26, 0.27),
      mix(pale, vec3f(0.015, 0.04, 0.11), lane),
      tile.x,
    );
  let lit = laid * (0.7 + 1.3 * caustics(at, s.time));
  let seen = lit * exp(-(depth / sink) * vec3f(1.5, 0.3, 0.22));
  return embossed(s, polished(seen, 0.92), ripple(s.uv, s.time), 0.022);
}

fn tiled(s: Surf, size: f32) -> Material {
  let tile = tiling(s.uv, size, 0.006, 213u);
  let h = s.p.y;
  let upright = abs(s.normal.y) < 0.5;
  let stripe = select(0.0, band(h, 1.25, 0.2) + band(h, 0.05, 0.1), upright);
  let white = vec3f(0.6, 0.65, 0.63) * (0.88 + 0.12 * tile.y);
  let blue = vec3f(0.025, 0.15, 0.3) * (0.7 + 0.5 * tile.y);
  let scale =
    select(
      0.0,
      exp(-h / 0.14) * fbm(vec2f(s.uv.x * 6.0, h * 2.0), 214u, 3),
      upright,
    );
  let grout = vec3f(0.3, 0.33, 0.31) * (1.0 - 0.6 * damp(s));
  let glazed =
    mix(
      mix(white, blue, clamp(stripe, 0.0, 1.0)),
      vec3f(0.45, 0.4, 0.28),
      0.7 * scale,
    );
  let wall = polished(mix(grout, glazed, tile.x), 0.8 * tile.x * (1.0 - scale));
  return embossed(s, wall, tile.x * (1.0 + 0.4 * tile.y), 0.002);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL, TRIM: {
      return tiled(s, 0.1);
    }
    case FLOOR, OWNED: {
      return water(s);
    }
    case CEILING: {
      let m = tiled(s, 0.2);
      return Material(m.albedo, lampGlow(s, lamps()), m.gloss * 0.4, m.relief);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  var colour = roomLight(s, m, lamps());
  if (s.kind == WALL || s.kind == TRIM || s.kind == CEILING) {
    let up = s.kind == CEILING;
    let air = lampReach(s, s.normal, 0.0, lamps()).z;
    let at = select(vec2f(s.uv.x, s.p.y * 1.4), s.uv * 0.8, up);
    let fall = select(exp(-s.p.y / 0.9), 0.22, up);
    colour +=
      m.albedo * lamps().colour * (air * fall * 0.55 * caustics(at, s.time));
  }
  return haze(colour, s, AIR, 32.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.2, 0.005) * 1.05;
  return tonemap(seen) * vignette(l, 0.3) + grain(l) * 0.012;
}
`,i.f,w.f,f.f,b.f,h.f,u.f,tf),tz=(0,o.s)((0,o.L)(1715246)),tE=(0,y.K)("cube/entities/theme/leisure/mall-atrium/config/mall-atrium",`
fn stone(uv: vec2f, own: f32) -> vec3f {
  let cloud = fbm(uv * 1.3 + own * 17.0, 246u, 3);
  let vein =
    1.0 - smoothstep(
      0.0,
      0.07,
      abs(fbm(uv * 2.2 + cloud * 1.6 + own * 31.0, 247u, 4) - 0.5),
    );
  return
    mix(
      vec3f(0.56, 0.5, 0.4) * (0.86 + 0.2 * cloud),
      vec3f(0.27, 0.19, 0.12),
      0.65 * vein,
    );
}

/// Cream marble in big squares, a green diamond let in where four meet, a
/// red granite border round every room.
fn marbled(s: Surf) -> Material {
  let size = 0.8;
  let tile = tiling(s.uv, size, 0.004, 245u);
  let corner = repeated(s.uv + size * 0.5, vec2f(size));
  let diamond = inside(abs(corner.x) + abs(corner.y) - 0.11);
  let speckle = fbm(s.uv * 9.0, 248u, 3);
  let green = vec3f(0.015, 0.075, 0.05) * (0.6 + 0.8 * speckle);
  let q = fract(s.uv / ROOM.xz) * ROOM.xz;
  let border = stroke(roundBox(q - 2.5, vec2f(2.1), 0.0), 0.18);
  let red = vec3f(0.22, 0.06, 0.04) * (0.6 + 0.8 * worley(s.uv * 60.0, 250u).x);
  let laid = mix(mix(stone(s.uv, tile.y), green, diamond), red, border);
  let wear = fbm(s.uv * 0.8, 244u, 3);
  let floor = polished(laid * mix(0.45, 1.0, tile.x), 0.07 - 0.03 * wear);
  return
    embossed(s, floor, 2.0 * fbm(s.uv * 2.2, 243u, 3) + 0.4 * tile.y, 0.003);
}

/// A row of shops: stone piers, a steel shutter down between each pair and
/// a lit sign box over it with nothing on it.
fn shuttered(s: Surf) -> Material {
  let h = s.p.y;
  let bay = 2.5;
  let along = fract(s.uv.x / bay) * bay;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / bay))), 249u);
  // A bay a doorway may cut is walled up in the piers' stone, shop and sign
  // and all.
  let pier =
    max(
      1.0 - smoothstep(0.16, 0.164, min(along, bay - along)),
      1.0 - uncut(s, bay),
    );
  let fascia = smoothstep(1.9, 1.904, h);
  let rib = sin(fract(h / 0.075) * 3.1416);
  let brushed = valueNoise(vec2f(s.uv.x * 5.0, h * 260.0), 251u);
  let slot = repeated(vec2f(s.uv.x, h), vec2f(0.045, 0.075));
  let punched =
    inside(roundBox(slot, vec2f(0.014, 0.006), 0.005)) * band(h, 1.25, 0.55);
  let foot = 1.0 - smoothstep(0.07, 0.074, h);
  let steel =
    vec3f(0.36, 0.38, 0.39) * (0.45 + 0.6 * rib) * (0.88 + 0.16 * brushed);
  let open = unitOf(word) < 0.2;
  let shop = select(vec3f(0.0), vec3f(1.6, 1.25, 0.8), open);
  let luck = unitOf(mix32(word));
  let trying = 1.0 - faltering(s.time, s.hour, word, 0.9);
  let live = select(select(1.0, trying, luck < 0.22), 0.0, luck < 0.1);
  let tint =
    oneOf(
      unitOf(mix32(word ^ 0x9u)),
      vec3f(1.0, 0.82, 0.74),
      vec3f(0.7, 0.95, 1.0),
      vec3f(1.0, 0.95, 0.6),
      vec3f(0.78, 1.0, 0.8),
    );
  let signBox =
    roundBox(vec2f(along - bay * 0.5, h - 2.1), vec2f(1.0, 0.13), 0.0);
  let frame = max(stroke(signBox, 0.025), 1.0 - inside(signBox));
  let tubes = 0.75 + 0.25 * cos((along - bay * 0.5) * 9.0);
  let sign = tint * (1.5 * tubes * live * (1.0 - frame));
  var albedo =
    mix(mix(steel, vec3f(0.12, 0.125, 0.13), foot), vec3f(0.01), punched);
  var glow = shop * punched;
  var gloss = 0.5;
  var height = rib - punched + 2.0 * foot;
  if (fascia > 0.5) {
    albedo = mix(tint * 0.5, vec3f(0.05, 0.05, 0.055), frame);
    glow = sign;
    gloss = 0.6;
    height = 6.0 * frame + 3.0;
  }
  if (pier > 0.5) {
    albedo =
      stone(vec2f(s.uv.x, h) * 0.8, f32(word & 7u)) * mix(
        1.0,
        0.55,
        band(h, 1.9, 0.05) + foot,
      );
    glow = vec3f(0.0);
    gloss = 0.7;
    height = 8.0;
  }
  return embossed(s, Material(albedo, glow, gloss, vec3f(0.0)), height, 0.004);
}

/// White plaster stepping up to a skylight, its glazing bars across a sky
/// that is the same flat white in every room.
fn skylit(s: Surf) -> Material {
  let d = roundBox(s.p.xz - ROOM.xz * 0.5, vec2f(1.3), 0.0);
  let step1 = smoothstep(0.0, 0.02, d);
  let step2 = smoothstep(0.3, 0.32, d);
  let white =
    plaster(s, vec3f(0.56, 0.55, 0.5))
      * (0.72 + 0.14 * step1 + 0.14 * step2)
      * (1.0 - 0.3 * damp(s));
  let bar = repeated(s.p.xz - ROOM.xz * 0.5, vec2f(0.65));
  let bars = max(stroke(bar.x, 0.035), stroke(bar.y, 0.035));
  let sky = 0.55 + 0.6 * fbm(s.uv * 0.7, 252u, 4);
  let ceiling =
    glowing(
      mix(white, vec3f(0.3), bars * (1.0 - step1)),
      lampGlow(s, lamps())
        * vec3f(0.8, 0.92, 1.08)
        * (0.028 * sky * (1.0 - 0.9 * bars)),
    );
  return embossed(s, ceiling, step1 + step2, 0.04);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return shuttered(s);
    }
    case FLOOR, OWNED: {
      return marbled(s);
    }
    case CEILING: {
      return skylit(s);
    }
    case TRIM: {
      return polished(stone(s.uv * 0.8, 3.0), 0.7);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f,n.f),tT={name:"Mall atrium",air:(0,o.s)((0,o.L)(1710102)),pillar:.04,dark:.02,sound:{footing:"tile",hum:60,air:.3,echo:3},decor:[{thing:"potted-plant",perRoom:1.4},{thing:"bench",perRoom:.8},{thing:"bin",perRoom:.5},{thing:"mannequin",perRoom:.3},{thing:"vending-machine",perRoom:.2},{thing:"payphone",perRoom:.15},{thing:"wet-floor-sign",perRoom:.2},{thing:"shopping-cart",perRoom:.15}],shader:{...tE,needs:[...tE.needs,(0,v.f)("mall-atrium",{lamp:[2.1,2.2,2.35],ambient:[.014,.014,.015],grid:1,panel:[2.6,2.6],stutter:0,visibility:80,exposure:1,glow:.16,fringe:.004,vignette:.3,noise:.012})]}},tN=(0,y.K)("cube/entities/theme/leisure/metro-platform/config/metro-platform",`
/// Granite flags, and across every room the blistered yellow strip and the
/// white line of a platform's edge.
fn edged(s: Surf) -> Material {
  let flag = tiling(s.uv, 0.6, 0.005, 312u);
  let speck = worley(s.uv * 150.0, 313u);
  let granite =
    vec3f(0.19, 0.19, 0.2) * (0.6 + 0.9 * speck.x) * (0.88 + 0.14 * flag.y);
  let q = fract(s.uv.y / ROOM.z) * ROOM.z;
  let strip = band(q, 0.62, 0.4);
  let dome = repeated(s.uv, vec2f(0.05));
  let blister = smoothstep(0.02, 0.008, length(dome)) * strip;
  let worn = 0.55 + 0.45 * fbm(s.uv * vec2f(0.7, 3.0), 314u, 3);
  let line = band(q, 0.24, 0.08);
  let gum = smoothstep(0.02, 0.012, worley(s.uv * 2.5, 315u).x / 2.5);
  var colour =
    mix(
      granite * mix(0.45, 1.0, flag.x),
      vec3f(0.58, 0.42, 0.03) * (0.8 + 0.25 * blister),
      strip * worn,
    );
  colour = mix(colour, vec3f(0.55, 0.55, 0.52), line * worn);
  colour = mix(colour, vec3f(0.03), 0.8 * gum);
  let floor = polished(colour, 0.05 - 0.03 * strip);
  return
    embossed(
      s,
      floor,
      flag.x + 2.0 * blister + 1.5 * fbm(s.uv * 2.0, 316u, 3),
      0.002,
    );
}

/// What is left on a bill board: \`at\` is metres from the board's middle.
fn bills(at: vec2f, salt: u32) -> vec3f {
  let under = fbm(at * 2.4, salt, 4);
  let over = fbm(at * 3.1 + 9.0, salt ^ 0x5u, 4);
  let ink =
    oneOf(
      unitOf(mix32(salt)),
      vec3f(0.36, 0.14, 0.13),
      vec3f(0.14, 0.22, 0.33),
      vec3f(0.4, 0.33, 0.12),
      vec3f(0.15, 0.27, 0.17),
    );
  let ply =
    vec3f(0.16, 0.1, 0.05) * (0.7 + 0.5 * fbm(
      vec2f(at.x * 30.0, at.y * 2.0),
      salt ^ 0x6u,
      3,
    ));
  let lining =
    vec3f(0.5, 0.47, 0.38) * (0.85 + 0.2 * fbm(at * 14.0, salt ^ 0x7u, 3));
  // Where a sheet tore, the white of its back shows along the tear.
  let bill =
    mix(
      vec3f(0.6, 0.59, 0.55),
      ink * (0.7 + 0.6 * over),
      smoothstep(0.5, 0.53, over),
    );
  let pasted = mix(ply, lining, smoothstep(0.36, 0.38, under));
  return
    mix(
      pasted,
      bill,
      smoothstep(0.46, 0.48, over) * smoothstep(0.36, 0.38, under),
    );
}

/// Cream tiles over a maroon dado, soot down from the head of the wall, a
/// red enamel frieze of blank name plates, and a bill board at the west or
/// north end, the end no doorway is cut beside.
fn enamelled(s: Surf) -> Material {
  let h = s.p.y;
  let tile = slabs(s.uv, vec2f(0.2, 0.1), 0.004, 317u, 0.5);
  let craze = 1.0 - 0.25 * smoothstep(0.05, 0.0, cellWalls(s.uv * 40.0, 318u));
  let dado = 1.0 - smoothstep(0.9, 0.904, h);
  let nosing = band(h, 0.925, 0.05);
  let glaze =
    mix(vec3f(0.5, 0.47, 0.35), vec3f(0.13, 0.028, 0.025), dado)
      * (0.85 + 0.2 * tile.y)
      * craze;
  let soot =
    smoothstep(
      0.3,
      0.8,
      fbm(vec2f(s.uv.x * 2.5, h * 0.4), s.seed ^ 0x19u, 4),
    ) * smoothstep(0.9, 2.3, h);
  var colour =
    mix(
      vec3f(0.12, 0.115, 0.1),
      mix(glaze, vec3f(0.01), nosing),
      tile.x,
    ) * (1.0 - 0.65 * soot);
  var gloss = 0.7 * tile.x * (1.0 - 0.7 * soot);
  var height = tile.x;
  let frieze = smoothstep(2.06, 2.064, h);
  let plate =
    inside(
      roundBox(vec2f(spaced(s.uv.x, 2.5), h - 2.18), vec2f(0.7, 0.075), 0.075),
    );
  if (frieze > 0.5) {
    colour =
      mix(
        vec3f(0.42, 0.02, 0.025),
        vec3f(0.6, 0.59, 0.54),
        plate,
      ) * (1.0 - 0.5 * soot);
    gloss = 0.75;
    height = 3.0 + plate;
  }
  let run = alongWall(s) - wallSpan(s).x;
  let board = vec2f(run - 0.85, h - 1.45);
  let rim = roundBox(board, vec2f(0.55, 0.5), 0.0);
  if (rim < 0.0) {
    colour =
      mix(
        bills(vec2f(run, h), s.seed),
        vec3f(0.02),
        1.0 - inside(rim + 0.03),
      ) * (1.0 - 0.4 * soot);
    gloss = 0.08;
    height = 4.0 - 2.0 * inside(rim + 0.03);
  }
  return embossed(s, polished(colour, gloss), height, 0.004);
}

/// A black soffit carrying its cables along the platform, tubes between.
fn cabled(s: Surf) -> Material {
  let q = fract(s.uv.y / 1.25) * 1.25;
  let cable =
    max(max(band(q, 0.2, 0.05), band(q, 0.29, 0.035)), band(q, 0.36, 0.05));
  let tray = band(q, 0.28, 0.3);
  let dust = fbm(s.uv * 5.0, 319u, 3);
  let soffit = vec3f(0.11, 0.105, 0.09) * (0.6 + 0.6 * dust);
  let run = mix(mix(soffit, vec3f(0.2, 0.2, 0.2), tray), vec3f(0.02), cable);
  return
    embossed(
      s,
      glowing(run * (1.0 - 0.4 * damp(s)), lampGlow(s, lamps())),
      -tray - 2.0 * cable + 0.2 * dust,
      0.02,
    );
}

/// A cast-iron column in dark green, riveted, with a cream head.
fn riveted(s: Surf) -> Material {
  let head = smoothstep(1.8, 1.804, s.p.y);
  let dot = repeated(vec2f(s.uv.x, s.p.y), vec2f(0.08, 0.3));
  let rivet = smoothstep(0.016, 0.01, length(dot));
  let chip = step(0.8, fbm(s.uv * 8.0, 320u, 3));
  let paint = mix(vec3f(0.02, 0.085, 0.05), vec3f(0.48, 0.45, 0.34), head);
  let iron = mix(paint, vec3f(0.07, 0.035, 0.02), chip * (1.0 - head));
  return
    embossed(
      s,
      polished(iron, 0.5 * (1.0 - chip)),
      rivet + band(s.p.y, 1.8, 0.06) - 0.3 * chip,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return enamelled(s);
    }
    case FLOOR, OWNED: {
      return edged(s);
    }
    case CEILING: {
      return cabled(s);
    }
    case TRIM: {
      return riveted(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),tI={name:"Platform",air:(0,o.s)((0,o.L)(921355)),pillar:.035,dark:.06,sound:{footing:"tile",hum:100,air:.7,echo:3.2},decor:[{thing:"bench",perRoom:1},{thing:"bin",perRoom:.5},{thing:"wall-clock",perRoom:.3},{thing:"payphone",perRoom:.2},{thing:"vending-machine",perRoom:.2},{thing:"exit-sign",perRoom:.3},{thing:"pipe",perRoom:.4},{thing:"fire-extinguisher",perRoom:.2}],shader:{...tN,needs:[...tN.needs,(0,v.f)("metro-platform",{lamp:[1.25,1.42,1.15],ambient:[.02,.023,.018],grid:2,panel:[1.5,.12],stutter:.1,visibility:45,exposure:1.1,glow:.18,fringe:.006,vignette:.42,noise:.02})]}},tF=(0,y.K)("cube/entities/theme/leisure/painted-sky/config/painted-sky",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(2.7, 2.4, 1.8),
      vec3f(0.07, 0.075, 0.085),
      1,
      vec2f(0.8, 0.8),
      0.0,
    );
}

/// How far past its outline a board of scenery darkens what is behind it,
/// metres.
const SHADOW_REACH = 0.16;

/// \`front\`, a board of scenery cut out along \`d\`, the signed distance in
/// metres to its outline, stood before \`back\`: its cut edge shows pale, and
/// its shadow falls on \`back\`.
fn cutOut(back: vec3f, front: vec3f, d: f32) -> vec3f {
  let shaded = back * (0.62 + 0.38 * smoothstep(0.0, SHADOW_REACH, d));
  let edged = mix(front, vec3f(0.6, 0.55, 0.45), 0.6 * stroke(d + 0.01, 0.02));
  return mix(shaded, edged, inside(d));
}

/// The signed distance, near enough, to the clouds of a board, \`at\` being
/// measured in clouds: the higher \`clear\`, the fewer there are.
fn toCloud(at: vec2f, salt: u32, clear: f32) -> f32 {
  return (clear - fbm(at, salt, 3)) * 1.6;
}

/// Lollipop trees in a row along a board whose ground is \`ground\` metres
/// high, some of them missing: the signed distance to the nearest one's crown
/// and to its trunk. It stops growing at SHADOW_REACH, which is as near as a
/// crown comes to the end of its stretch of the row, so that neighbouring
/// stretches agree where they meet.
fn toTrees(at: vec2f, ground: f32) -> vec2f {
  let stretch = 1.7;
  let word = cellHash(vec2i(i32(floor(at.x / stretch)), 0), 293u);
  let size = mix(0.16, 0.34, unitOf(word));
  let x = spaced(at.x, stretch) - 0.7 * (unitOf(mix32(word)) - 0.5);
  let up = at.y - ground - 0.5 - size;
  let tree = vec2f(length(vec2f(x, up)) - size, max(abs(x) - 0.035, up));
  let isMissing = unitOf(mix32(word ^ 0x5bu)) < 0.35;
  return min(select(tree, vec2f(SHADOW_REACH), isMissing), vec2f(SHADOW_REACH));
}

/// 1 where the paint has come off and 0 where it holds: specks at the foot of
/// a wall, and patches anywhere.
fn bare(s: Surf) -> f32 {
  let grain = fbm(s.uv * 6.0, s.seed ^ 0x93u, 3);
  let patches = fbm(s.uv * 1.1, s.seed ^ 0x95u, 2) + 0.1 * grain;
  return max(step(0.86, patches), step(0.9, grain + 0.22 * exp(-s.p.y / 0.35)));
}

/// \`paint\` brushed on plaster, \`brush\` being its strokes, and gone where
/// \`gone\` is 1.
fn coated(s: Surf, paint: Material, brush: f32, gone: f32) -> Material {
  let trowel = fbm(s.uv * vec2f(3.0, 7.0), 304u, 3);
  let plaster = vec3f(0.2, 0.17, 0.15) * (0.55 + 0.9 * trowel);
  var coat = paint;
  coat.albedo = mix(paint.albedo * (0.9 + 0.14 * brush), plaster, gone);
  coat.gloss *= 1.0 - gone;
  return embossed(s, coat, 0.5 * brush - gone, 0.002);
}

/// The painted outdoors: sky and cumulus, far hills, near ones with trees,
/// bushes in front, each a flat board standing its own way behind the wall.
/// It is a wall all the same: plaster shows where its paint has come off,
/// nearer than any board, and the hills break at its corners.
fn mural(s: Surf) -> Material {
  let h = s.p.y;
  let back = behind(s, 7.0);
  let far = behind(s, 3.0);
  let near = behind(s, 1.0);
  let front = behind(s, 0.25);

  var colour =
    mix(
      vec3f(0.5, 0.62, 0.68),
      vec3f(0.08, 0.26, 0.6),
      smoothstep(1.3, 2.3, h),
    );
  let cloud =
    toCloud(back * vec2f(0.36, 0.75), 290u, 0.55) + 0.1 * abs(back.y - 2.6);
  let lit =
    mix(
      vec3f(0.42, 0.44, 0.56),
      vec3f(0.74, 0.73, 0.68),
      smoothstep(-0.05, 0.25, 0.3 * (back.y - 2.4) - cloud),
    );
  colour = cutOut(colour, lit, cloud);

  let ridge = 1.25 + 0.3 * sin(far.x * 0.5 + 2.0) + 0.14 * sin(far.x * 1.3);
  colour = cutOut(colour, vec3f(0.1, 0.27, 0.22), far.y - ridge);

  let brow = 0.66 + 0.16 * sin(near.x * 0.9) + 0.08 * sin(near.x * 2.1 + 1.0);
  let trees = toTrees(near, brow);
  colour = cutOut(colour, vec3f(0.2, 0.1, 0.04), trees.y);
  colour = cutOut(colour, vec3f(0.05, 0.24, 0.07), trees.x);
  let blooms = 4.5;
  let bloom = worley(near * blooms, 291u);
  let petal =
    oneOf(
      bloom.y * 2.0 - 1.0,
      vec3f(0.6, 0.05, 0.04),
      vec3f(0.65, 0.5, 0.04),
      vec3f(0.7, 0.68, 0.62),
      vec3f(0.5, 0.1, 0.4),
    );
  let meadow =
    mix(
      vec3f(0.12, 0.36, 0.06),
      petal,
      inside(bloom.x / blooms - 0.03) * step(0.5, bloom.y),
    );
  colour = cutOut(colour, meadow, near.y - brow);

  let bush = 0.2 + 0.07 * sin(front.x * 0.8) + 0.13 * abs(sin(front.x * 3.3));
  colour = cutOut(colour, vec3f(0.03, 0.16, 0.05), front.y - bush);

  let brush = valueNoise(vec2f(s.uv.x * 14.0, h * 130.0), 292u);
  return coated(s, polished(colour, 0.14), brush, bare(s));
}

/// The point of a sky \`depth\` metres above the ceiling that the eye sees
/// through it, metres east and south.
fn above(s: Surf, depth: f32) -> vec2f {
  return s.uv + s.view.xz / max(s.view.y, 0.05) * depth;
}

/// More sky overhead, its clouds standing above the ceiling, and nailed flat
/// to the ceiling before them a sun round every lamp, with its rays painted on.
fn sunned(s: Surf) -> Material {
  let p = s.p.xz - ROOM.xz * 0.5;
  let r = length(p);
  let rim = r - 0.42;
  let disc = inside(rim);
  let wave = 0.06 * sin(atan2(p.y, p.x) * 3.0 + f32(s.seed & 7u));
  let ray =
    step(0.5, fract(atan2(p.y, p.x) * 14.0 / 6.2832))
      * inside(r - 0.98 - wave)
      * (1.0 - inside(r - 0.5));
  var sky = vec3f(0.07, 0.22, 0.55);
  sky =
    cutOut(
      sky,
      vec3f(0.5, 0.53, 0.62),
      toCloud(above(s, 2.0) * 0.3, 294u, 0.57),
    );
  sky =
    cutOut(
      sky,
      vec3f(0.72, 0.72, 0.69),
      toCloud(above(s, 0.8) * 0.45, 303u, 0.6),
    );
  sky = cutOut(sky, vec3f(0.5, 0.48, 0.4), rim);
  sky = mix(sky, vec3f(0.72, 0.52, 0.04), ray);
  let brush = valueNoise(s.uv * vec2f(120.0, 14.0), 295u);
  let level = lampLevel(s, vec2i(0), 0.0);
  let sunlit = glowing(sky, lamps().colour * (2.2 * disc * level));
  return coated(s, sunlit, brush, bare(s) * (1.0 - disc));
}

/// Poured rubber crumb: terracotta, with a blue river, green banks and
/// yellow stepping stones laid into it.
fn crumbed(s: Surf) -> Material {
  let crumb = worley(s.uv * 95.0, 296u);
  let lie = fbm(s.uv * 0.33, 297u, 3);
  let river = stroke(lie - 0.5, 0.07);
  let bank = smoothstep(0.64, 0.645, lie);
  let stone = worley(s.uv * 1.1, 298u);
  let step_ = inside(stone.x / 1.1 - 0.16) * step(0.55, stone.y);
  var colour = vec3f(0.3, 0.07, 0.04);
  colour = mix(colour, vec3f(0.05, 0.25, 0.07), bank);
  colour = mix(colour, vec3f(0.03, 0.13, 0.42), river);
  colour = mix(colour, vec3f(0.62, 0.45, 0.03), step_);
  let fleck = mix(0.7, 1.25, crumb.y) * (0.7 + 0.5 * crumb.x);
  return embossed(s, matte(colour * fleck), crumb.x, 0.002);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return mural(s);
    }
    case FLOOR, OWNED: {
      return crumbed(s);
    }
    case CEILING: {
      return sunned(s);
    }
    case TRIM: {
      let stripe = step(0.5, fract((s.p.y + s.uv.x * 0.6) / 0.4));
      return
        polished(
          mix(vec3f(0.6, 0.45, 0.03), vec3f(0.5, 0.04, 0.03), stripe),
          0.55,
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 70.0);
}

/// How sharply the scene's depth breaks at \`uv\`: 0 across a flat face, 1
/// at an outline or a fold.
fn outline(uv: vec2f, by: vec2f) -> f32 {
  let here = 1.0 / max(sceneAt(uv).a, 0.05);
  let east = 1.0 / max(sceneAt(uv + vec2f(by.x, 0.0)).a, 0.05);
  let west = 1.0 / max(sceneAt(uv - vec2f(by.x, 0.0)).a, 0.05);
  let south = 1.0 / max(sceneAt(uv + vec2f(0.0, by.y)).a, 0.05);
  let north = 1.0 / max(sceneAt(uv - vec2f(0.0, by.y)).a, 0.05);
  let bend = abs(east + west - 2.0 * here) + abs(south + north - 2.0 * here);
  return smoothstep(0.012, 0.05, bend / here);
}

/// The frame as a picture book prints it: flat washes in a few steps of
/// light, an ink line round every thing, the paper showing through.
fn themeLens(l: Lens) -> vec3f {
  let seen = tonemap((sceneAt(l.uv).rgb + glowAt(l.uv) * 0.1) * 1.05);
  let light = max(dot(seen, vec3f(0.3, 0.59, 0.11)), 0.02);
  let stepped = (floor(light * 7.0) + 0.5) / 7.0;
  let wash = mix(seen, seen * (stepped / light), 0.7);
  let wobble =
    (vec2f(
      valueNoise(l.pixel * 0.03, 299u),
      valueNoise(l.pixel * 0.03, 300u),
    ) - 0.5) * 3.0;
  let ink = outline(l.uv + wobble / l.size, 1.6 / l.size);
  let tooth =
    0.93
      + 0.07 * valueNoise(l.pixel * 0.7, 301u)
      + 0.03 * valueNoise(l.pixel * 0.05, 302u);
  return
    mix(wash, vec3f(0.07, 0.05, 0.1), 0.88 * ink) * tooth * vignette(l, 0.18);
}
`,i.f,w.f,b.f,h.f,u.f,tf,g.f),tW=(0,o.s)((0,o.L)(1844272)),tq=(0,y.K)("cube/entities/theme/leisure/supermarket/config/supermarket",`
/// Waxed vinyl tiles, a red line down every aisle and the grey of trolley
/// wheels along it.
fn waxed(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.3, 0.002, 255u);
  let speck = valueNoise(s.uv * 170.0, 256u);
  let odd = step(0.8, tile.y);
  let pale =
    mix(
      vec3f(0.52, 0.52, 0.46),
      vec3f(0.4, 0.43, 0.42),
      odd,
    ) * (0.9 + 0.12 * speck);
  let line = stroke(fract(s.uv.y / ROOM.z) * ROOM.z - 2.5, 0.1);
  let wheels =
    smoothstep(0.45, 0.75, fbm(vec2f(s.uv.x * 0.3, s.uv.y * 5.0), 257u, 3));
  let laid =
    mix(
      pale,
      vec3f(0.42, 0.03, 0.025),
      line * (0.6 + 0.4 * speck),
    ) * (1.0 - 0.3 * wheels);
  let near = fading(s, 80.0);
  let floor =
    polished(
      laid * (0.72 * mix(1.0, mix(0.6, 1.0, tile.x), near)),
      0.08 - 0.05 * wheels,
    );
  return
    embossed(s, floor, 2.0 * fbm(s.uv * 2.6, 258u, 3) + 0.3 * tile.y, 0.003);
}

/// A product's colour by its number in [0, 1): most loud, some white.
fn branded(u: f32) -> vec3f {
  let loud = 0.5 + 0.5 * cos(6.2832 * (u * 7.0 + vec3f(0.0, 0.33, 0.67)));
  return
    mix(
      loud * loud * 0.75 + 0.02,
      vec3f(0.6, 0.58, 0.5),
      step(0.8, fract(u * 13.0)),
    );
}

/// Five shelves of goods from the plinth to above head height: packets in
/// facings of one kind, gaps where something sold, a price rail under each.
fn shelved(s: Surf) -> Material {
  let h = s.p.y;
  let pitch = 0.36;
  let level = floor((h - 0.15) / pitch);
  let y = h - 0.15 - level * pitch;
  let tier = u32(max(level, 0.0)) + 1u;
  let width = 0.065 + 0.1 * unitOf(hashOf(tier, 259u));
  let slot = s.uv.x / width;
  let word = hashOf(bitcast<u32>(i32(floor(slot))), tier * 977u);
  let facing = hashOf(bitcast<u32>(i32(floor(slot / 6.0))), tier * 613u);
  let tall = 0.17 + 0.13 * unitOf(mix32(facing));
  let x = (fract(slot) - 0.5) * width;
  let sold =
    unitOf(word) < 0.1 + 0.25 * step(0.85, unitOf(mix32(facing ^ 0x3u)));
  let packet =
    inside(
      roundBox(
        vec2f(x, y - 0.03 - tall * 0.5),
        vec2f(width * 0.5 - 0.004, tall * 0.5),
        0.006,
      ),
    );
  let stocked = packet * f32(!sold);
  let colour = branded(unitOf(facing));
  let label = band(y, 0.03 + tall * 0.55, tall * 0.3);
  let mark =
    inside(length(vec2f(x, y - 0.03 - tall * 0.55)) - min(width, tall) * 0.16);
  let print =
    mix(
      mix(colour, vec3f(0.62, 0.6, 0.52), label),
      branded(unitOf(facing) + 0.37),
      mark,
    );
  let depth =
    vec3f(0.035, 0.036, 0.04) * (0.25 + 0.75 * smoothstep(pitch, 0.05, y));
  let rail = 1.0 - smoothstep(0.028, 0.03, y);
  let tag =
    inside(roundBox(vec2f(x, y - 0.014), vec2f(0.022, 0.009), 0.0)) * rail;
  let offer = step(0.9, unitOf(mix32(word)));
  let ticket =
    mix(vec3f(0.6, 0.6, 0.56), vec3f(0.65, 0.5, 0.03), offer) * (1.0 - 0.6
      * step(0.5, fract(x * 260.0))
      * step(abs(x), 0.014));
  let edge = mix(vec3f(0.45, 0.46, 0.46), ticket, tag);
  var albedo = mix(mix(depth, print, stocked), edge, rail);
  var gloss = mix(0.05, 0.4, stocked);
  var height = 3.0 * stocked + 5.0 * rail;
  if (h < 0.15) {
    albedo = vec3f(0.05, 0.05, 0.055);
    gloss = 0.3;
    height = 4.0;
  } else if (h > 1.95) {
    let red = band(h, 2.1, 0.12);
    albedo =
      mix(plaster(s, vec3f(0.55, 0.55, 0.52)), vec3f(0.45, 0.03, 0.025), red);
    gloss = 0.15;
    height = 6.0;
  }
  return embossed(s, polished(albedo, gloss), height, 0.006);
}

/// A white steel deck in ribs, the tubes hung under it in long lines.
fn decked(s: Surf) -> Material {
  let rib = smoothstep(0.25, 0.4, abs(fract(s.uv.x / 0.15) - 0.5));
  let dust = fbm(s.uv * 3.0, 260u, 3);
  let white = vec3f(0.5, 0.51, 0.5) * (0.93 + 0.06 * rib) * (0.85 + 0.2 * dust);
  return
    embossed(
      s,
      glowing(white * (1.0 - 0.3 * damp(s)), lampGlow(s, lamps())),
      rib,
      0.003,
    );
}

/// A white post, its foot in a guard of black and yellow.
fn guarded(s: Surf) -> Material {
  let guard = 1.0 - smoothstep(0.9, 0.904, s.p.y);
  let slash = step(0.5, fract((s.uv.x + s.p.y) / 0.24));
  let chipped = step(0.72, fbm(s.uv * 9.0, 261u, 3)) * guard;
  let warning = mix(vec3f(0.62, 0.45, 0.02), vec3f(0.02), slash);
  let post =
    mix(
      plaster(s, vec3f(0.5, 0.5, 0.48)),
      mix(warning, vec3f(0.3, 0.3, 0.3), chipped),
      guard,
    );
  return
    embossed(
      s,
      polished(post, 0.2 + 0.3 * guard),
      3.0 * guard - chipped,
      0.003,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return shelved(s);
    }
    case FLOOR, OWNED: {
      return waxed(s);
    }
    case CEILING: {
      return decked(s);
    }
    case TRIM: {
      return guarded(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),tC={name:"Supermarket, 3 am",air:(0,o.s)((0,o.L)(1184790)),pillar:.03,dark:.05,sound:{footing:"tile",hum:120,air:.45,echo:1.1},decor:[{thing:"shopping-cart",perRoom:1.2},{thing:"cardboard-box",perRoom:.9},{thing:"wet-floor-sign",perRoom:.3},{thing:"crate",perRoom:.4},{thing:"bin",perRoom:.2},{thing:"ladder",perRoom:.15},{thing:"exit-sign",perRoom:.15},{thing:"balloon",perRoom:.1}],shader:{...tq,needs:[...tq.needs,(0,v.f)("supermarket",{lamp:[1.02,1.15,1.25],ambient:[.012,.014,.016],grid:2,panel:[.16,2.2],stutter:.12,visibility:55,exposure:1.05,glow:.14,fringe:.005,vignette:.3,noise:.014})]}},tD=(0,y.K)("cube/entities/theme/leisure/underpass/config/underpass",`
/// Concrete flags, and the water lying wherever they have sunk.
fn puddled(s: Surf) -> Material {
  let flag = slabs(s.uv, vec2f(0.9, 0.6), 0.014, 270u, 0.5);
  let grit = valueNoise(s.uv * 130.0, 271u);
  let stain = fbm(s.uv * 0.9, 272u, 4);
  let concrete =
    vec3f(0.2, 0.19, 0.17)
      * (0.7 + 0.25 * flag.y + 0.2 * grit)
      * (0.65 + 0.6 * stain);
  let sunk = fbm(s.uv * 0.5, 273u, 4);
  let pool = smoothstep(0.5, 0.58, sunk + 0.06 * flag.y);
  let soaked = smoothstep(0.38, 0.5, sunk);
  let laid = concrete * mix(0.35, 1.0, flag.x) * (1.0 - 0.45 * soaked);
  let floor =
    polished(
      mix(laid, laid * 0.35, pool),
      mix(0.1 + 0.25 * soaked, 0.96, pool),
    );
  let ripple = fbm(s.uv * 3.0 + s.time * 0.05, 274u, 2);
  return
    embossed(
      s,
      floor,
      mix(1.5 * flag.x + 0.5 * grit + 3.0 * stain, 0.25 * ripple, pool),
      0.004,
    );
}

/// Sprayed lines, 0 to 1: the paths a can took over the wall.
fn sprayed(at: vec2f, salt: u32) -> f32 {
  let path = fbm(at, salt, 3) - 0.5;
  return 1.0 - smoothstep(0.008, 0.028, abs(path));
}

/// Glazed tiles in courses, a green band at the waist and the foot, grime
/// down from the ceiling, tiles gone here and there, and a tag to a wall.
fn grimed(s: Surf) -> Material {
  let h = s.p.y;
  let tile = slabs(s.uv, vec2f(0.15, 0.075), 0.005, 275u, 0.5);
  let green =
    clamp(band(h, 1.2, 0.15) + (1.0 - smoothstep(0.3, 0.304, h)), 0.0, 1.0);
  let glaze =
    mix(
      vec3f(0.47, 0.42, 0.28),
      vec3f(0.03, 0.12, 0.07),
      green,
    ) * (0.85 + 0.2 * tile.y);
  let run = fbm(vec2f(s.uv.x * 3.0, h * 0.35), s.seed ^ 0x76u, 4);
  let grime =
    clamp(
      smoothstep(0.35, 0.8, run) * smoothstep(0.4, 2.3, h) + 0.5 * exp(
        -h / 0.25,
      ),
      0.0,
      1.0,
    );
  let gone =
    step(0.86, tile.y) * smoothstep(
      0.5,
      0.6,
      fbm(s.uv * 0.8, s.seed ^ 0x77u, 3),
    );
  let sand = valueNoise(s.uv * 90.0, 276u);
  let mortar = vec3f(0.17, 0.16, 0.14) * (0.7 + 0.5 * sand);
  let spot = vec2f(s.uv.x, h);
  let area =
    smoothstep(0.5, 0.62, fbm(spot * 0.45, s.seed ^ 0x78u, 2)) * band(
      h,
      1.2,
      1.3,
    );
  let tag =
    max(
      sprayed(spot * 1.5, s.seed ^ 0x79u),
      sprayed(spot * 3.4 + 9.0, s.seed ^ 0x7au),
    ) * area;
  let can =
    oneOf(
      unitOf(mix32(s.seed ^ 0x7bu)),
      vec3f(0.015),
      vec3f(0.4, 0.02, 0.02),
      vec3f(0.5, 0.5, 0.52),
      vec3f(0.03, 0.1, 0.4),
    );
  let dirty = mix(glaze, glaze * vec3f(0.3, 0.22, 0.12), grime);
  let faced = mix(mix(mortar, dirty, tile.x), mortar, gone);
  let wall =
    polished(
      mix(faced, can, 0.85 * tag),
      0.75 * tile.x * (1.0 - gone) * (1.0 - 0.8 * grime) * (1.0 - tag),
    );
  return embossed(s, wall, tile.x * (1.0 - gone) + 0.2 * sand * gone, 0.004);
}

/// Concrete that still shows the boards it was poured against, rust under
/// the lamp and lime where the joints leak.
fn boardMarked(s: Surf) -> Material {
  let plank = slabs(s.uv, vec2f(2.4, 0.14), 0.006, 277u, 0.5);
  let grain = fbm(vec2f(s.uv.x * 1.5, s.uv.y * 55.0) + plank.y * 9.0, 278u, 3);
  let lime =
    smoothstep(
      0.6,
      0.85,
      fbm(vec2f(s.uv.x * 0.6, s.uv.y * 5.0), 279u, 4),
    ) * (1.0 - plank.x * 0.6);
  let grey =
    vec3f(0.15, 0.15, 0.15) * (0.85 + 0.15 * plank.y) * (0.88 + 0.16 * grain);
  let poured =
    mix(
      grey * mix(0.5, 1.0, plank.x),
      vec3f(0.4, 0.38, 0.32),
      0.6 * lime,
    ) * (1.0 - 0.6 * damp(s));
  return
    embossed(
      s,
      glowing(poured, lampGlow(s, lamps())),
      plank.x + 0.6 * grain + lime,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return grimed(s);
    }
    case FLOOR, OWNED: {
      return puddled(s);
    }
    case CEILING: {
      return boardMarked(s);
    }
    case TRIM: {
      let rust =
        smoothstep(0.5, 0.75, fbm(vec2f(s.uv.x * 8.0, s.p.y * 1.2), 280u, 4));
      let foot = 1.0 - smoothstep(0.3, 0.304, s.p.y);
      let post = mix(vec3f(0.19, 0.18, 0.16), vec3f(0.03, 0.1, 0.06), foot);
      return
        embossed(
          s,
          polished(mix(post, vec3f(0.2, 0.07, 0.02), 0.7 * rust), 0.15),
          rust,
          0.003,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tf,h.f),t_={name:"Underpass",air:(0,o.s)((0,o.L)(1839109)),pillar:.035,dark:.2,sound:{footing:"wet",hum:100,air:.55,echo:2.4},decor:[{thing:"drain",perRoom:.8},{thing:"pipe",perRoom:.8},{thing:"bin",perRoom:.3},{thing:"traffic-cone",perRoom:.3},{thing:"shopping-cart",perRoom:.2},{thing:"cardboard-box",perRoom:.5},{thing:"mattress",perRoom:.15},{thing:"payphone",perRoom:.1}],shader:{...tD,needs:[...tD.needs,(0,v.f)("underpass",{lamp:[3.4,1.75,.42],ambient:[.008,.004,.001],grid:1,panel:[.5,.22],stutter:.3,visibility:24,exposure:1.15,glow:.3,fringe:.007,vignette:.5,noise:.03})]}},tG=(0,y.K)("cube/entities/theme/workplace/stencil/lib/stencil",`
/// Whether a wall, read from inside its room, runs from its east or south
/// end rather than its west or north. A slanted one has no such end.
fn readsBackward(s: Surf) -> bool {
  return !isSlanted(s) && s.normal.z - s.normal.x < 0.0;
}

/// Metres along a wall from its left end, as someone in its room facing it
/// reads it: unlike \`s.uv.x\` it is never mirrored and starts at the corner.
fn wallAlong(s: Surf) -> f32 {
  if (isSlanted(s)) {
    return 0.5 * SLANT_LONG + sign(s.normal.z) * alongSlant(s.p.xz, wallOf(s));
  }
  let right = vec2f(s.normal.z, -s.normal.x);
  return dot(s.p.xz, right) + select(0.0, ROOM.x, readsBackward(s));
}

/// \`wallAlong\` from the left edge of a mark \`wide\` metres across, set
/// \`inset\` metres in from its wall's west or north end, which no doorway is
/// cut beside: it reads the right way round on every wall, at the left end
/// of some and the right end of others, a slanted one always at its left.
fn markAlong(s: Surf, inset: f32, wide: f32) -> f32 {
  return wallAlong(s) - select(inset, ROOM.x - inset - wide, readsBackward(s));
}

/// How far \`p\` is from the stroke between \`a\` and \`b\`.
fn strokeTo(p: vec2f, a: vec2f, b: vec2f) -> f32 {
  let along = clamp(dot(p - a, b - a) / dot(b - a, b - a), 0.0, 1.0);
  return length(p - mix(a, b, along));
}

/// 1 on the paint of digit \`n\` stencilled into the box x 0..1, y 0..2 (y
/// up), 0 off it: seven strokes with the stencil's bridges between them.
fn stencilDigit(p: vec2f, n: u32) -> f32 {
  if (p.x < -0.2 || p.x > 1.2 || p.y < -0.2 || p.y > 2.2) {
    return 0.0;
  }
  // Strokes lit per digit: top, the right pair, bottom, the left pair, middle.
  var lit =
    array<u32, 10>(
      0x3fu,
      0x06u,
      0x5bu,
      0x4fu,
      0x66u,
      0x6du,
      0x7du,
      0x07u,
      0x7fu,
      0x6fu,
    );
  var starts =
    array<vec2f, 7>(
      vec2f(0.0, 2.0),
      vec2f(1.0, 2.0),
      vec2f(1.0, 1.0),
      vec2f(0.0, 0.0),
      vec2f(0.0, 0.0),
      vec2f(0.0, 1.0),
      vec2f(0.0, 1.0),
    );
  var ends =
    array<vec2f, 7>(
      vec2f(1.0, 2.0),
      vec2f(1.0, 1.0),
      vec2f(1.0, 0.0),
      vec2f(1.0, 0.0),
      vec2f(0.0, 1.0),
      vec2f(0.0, 2.0),
      vec2f(1.0, 1.0),
    );
  let strokes = lit[n % 10u];
  var near = 9.0;
  for (var i = 0u; i < 7u; i++) {
    if (((strokes >> i) & 1u) == 0u) {
      continue;
    }
    let bridge = normalize(ends[i] - starts[i]) * 0.16;
    near = min(near, strokeTo(p, starts[i] + bridge, ends[i] - bridge));
  }
  let soft = clamp(fwidth(p.x), 0.002, 0.2);
  return 1.0 - smoothstep(0.1 - soft, 0.1 + soft, near);
}

/// 1 on every other stripe of a slanted hazard band, stripes \`pitch\` apart.
fn hazard(at: vec2f, pitch: f32) -> f32 {
  let stripe = fract((at.x + at.y) / pitch);
  let soft = clamp(fwidth(at.x + at.y) / pitch, 0.002, 0.5);
  return
    smoothstep(0.5 - soft, 0.5 + soft, stripe) * (1.0 - smoothstep(
      1.0 - soft,
      1.0,
      stripe,
    ));
}
`,i.f),tH=(0,y.K)("cube/entities/theme/workplace/conference-hotel/config/conference-hotel",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(1.5, 1.02, 0.56),
      vec3f(0.006, 0.004, 0.002),
      2,
      vec2f(0.2, 0.2),
      0.04,
    );
}

/// Where the wall lights hang: metres along from either end of a wall, far
/// enough in that the one beside a doorway clears its frame, and metres up. A
/// slanted wall has one, in its middle.
const SCONCE = vec2f(ROOM.x - DOORWAY_AT + 0.35, 1.66);

/// From the nearer wall light to the point on its wall: x along, y up.
fn fromSconce(s: Surf) -> vec2f {
  return vec2f(fromPair(s, SCONCE.x), s.p.y - SCONCE.y);
}

/// What a wall light at \`lamp\` throws on a point it stands before, falling off
/// with distance and with the slant it is met at.
fn sconceOn(s: Surf, normal: vec3f, lamp: vec3f) -> f32 {
  let to = lamp - s.p;
  let far = length(to);
  return max(dot(normal, to / far), 0.0) / (1.0 + 5.0 * far * far);
}

/// The wall lights' glow on what stands before them, a door and its frame
/// among it: the lights of each wall of its room, each a lamp a shade's depth
/// off its wall.
fn sconceGlow(s: Surf, normal: vec3f) -> f32 {
  let ends = vec2f(SCONCE.x, ROOM.x - SCONCE.x);
  let off = 0.15;
  var glow = 0.0;
  for (var side = 0u; side < 4u; side++) {
    for (var end = 0u; end < 2u; end++) {
      if (!halfStands(s, side, end)) {
        continue;
      }
      let a = ends[end];
      var lamp = vec3f(ROOM.x - off, SCONCE.y, a);
      if (side == 1u) {
        lamp = vec3f(a, SCONCE.y, ROOM.z - off);
      } else if (side == 2u) {
        lamp = vec3f(off, SCONCE.y, a);
      } else if (side == 3u) {
        lamp = vec3f(a, SCONCE.y, off);
      }
      glow += sconceOn(s, normal, lamp);
    }
  }
  // The near side of a slanted wall is its square's middle, or, in the part
  // of a room past its corner, the other.
  let inward = select(-off, off, any(s.square != vec2i(0)));
  for (var corner = 0u; corner < 4u; corner++) {
    if (!slantStands(s, corner)) {
      continue;
    }
    let at =
      0.5 * ROOM.xz + vec2f(wayToward(corner)) * (0.25 * ROOM.x + inward * sqrt(
        0.5,
      ));
    glow += sconceOn(s, normal, vec3f(at.x, SCONCE.y, at.y));
  }
  return glow;
}

fn woven(s: Surf) -> Material {
  // Tufts blur every edge of the pattern by a tuft.
  let tuft = valueNoise(s.uv * 110.0, 141u);
  let q = s.uv / 0.9;
  let c = fract(q) - 0.5;
  let r = length(c) + 0.012 * (tuft - 0.5);
  let a = atan2(c.y, c.x);
  let k = fract(q + 0.5) - 0.5;
  let rk = length(k) + 0.012 * (tuft - 0.5);
  let ak = atan2(k.y, k.x);
  let soft = clamp(fwidth(q.x) + fwidth(q.y), 0.004, 0.2);

  let vine =
    sin(q.x * 12.566 + 1.6 * sin(q.y * 12.566)) * sin(
      q.y * 12.566 + 1.6 * sin(q.x * 12.566),
    );
  let scroll = smoothstep(-soft * 6.0, soft * 6.0, vine - 0.25);
  let rosette = 1.0 - smoothstep(-soft, soft, r - 0.25 - 0.07 * cos(a * 8.0));
  let heart =
    1.0 - smoothstep(-soft, soft, r - 0.1 - 0.03 * cos(a * 8.0 + 3.1416));
  let ring =
    1.0 - smoothstep(
      0.016 - soft,
      0.016 + soft,
      abs(r - 0.4 - 0.015 * cos(a * 16.0)),
    );
  let knot = 1.0 - smoothstep(-soft, soft, rk - 0.09 - 0.05 * cos(ak * 4.0));
  let trellis =
    1.0 - smoothstep(
      0.012 - soft,
      0.012 + soft,
      abs(abs(k.x) + abs(k.y) - 0.27),
    );

  let wine = vec3f(0.1, 0.012, 0.022);
  let navy = vec3f(0.016, 0.02, 0.06);
  let gold = vec3f(0.3, 0.19, 0.055);
  let teal = vec3f(0.012, 0.075, 0.075);
  let cream = vec3f(0.33, 0.27, 0.17);
  var yarn = mix(wine, navy, scroll);
  yarn = mix(yarn, cream, max(ring, trellis));
  yarn = mix(yarn, gold, max(rosette, knot));
  yarn = mix(yarn, teal, heart);

  // Along every wall there is, a border: navy between two gold lines.
  let inset = toNearestWall(s);
  let border = 1.0 - smoothstep(0.42, 0.43, inset);
  let lines =
    clamp(band(inset, 0.42, 0.035) + band(inset, 0.3, 0.02), 0.0, 1.0);
  yarn = mix(mix(yarn, navy, border), gold, lines);

  let trodden = fbm(s.uv * 0.5, 142u, 3);
  let pile = yarn * (0.66 + 0.5 * tuft) * (0.8 + 0.35 * trodden);
  return embossed(s, matte(pile), tuft + 0.4 * (rosette + ring), 0.002);
}

/// 1 on a damask's figure, 0 on its ground: a leafed spade in every cell
/// of a half-drop lattice.
fn damask(at: vec2f) -> f32 {
  let column = floor(at.x);
  let c =
    vec2f(
      abs(fract(at.x) - 0.5),
      fract(at.y + 0.5 * (column - 2.0 * floor(column * 0.5))) - 0.5,
    );
  let soft = clamp(fwidth(at.x) + fwidth(at.y), 0.004, 0.25);
  let lift = c.y + 0.5;
  let spade =
    0.34
      * pow(sin(3.1416 * lift), 0.7)
      * (0.55 + 0.45 * sin(3.1416 * lift * 1.5));
  let leafed = sin(c.x * 34.0 - c.y * 16.0) * sin(c.y * 30.0 + c.x * 9.0);
  let body =
    smoothstep(-soft, soft, spade - c.x) * smoothstep(
      -soft * 4.0,
      soft * 4.0,
      leafed + 0.45,
    );
  let stem = 1.0 - smoothstep(0.012 - soft, 0.012 + soft, c.x);
  let bud =
    1.0 - smoothstep(
      -soft,
      soft,
      length(vec2f(c.x, c.y - 0.42) * vec2f(1.0, 0.7)) - 0.05,
    );
  return clamp(max(body, max(stem * step(0.0, c.y), bud)), 0.0, 1.0);
}

fn papered(s: Surf) -> Material {
  let h = s.p.y;
  let along = wallAlong(s);
  let fine = valueNoise(s.uv * 150.0, 143u);
  let age = fbm(s.uv * 0.6, s.seed ^ 0x90u, 4);

  // Paper: a satin figure on a matt ground, with the seams of its drops.
  let figure = damask(vec2f(along / 0.44, h / 0.62));
  let drop = 1.0 - smoothstep(0.0, 0.004, abs(spaced(along, 0.53)));
  let ground =
    vec3f(0.4, 0.29, 0.13) * (0.82 + 0.3 * age) * (0.95 + 0.08 * fine);
  let paper =
    mix(ground, ground * vec3f(0.74, 0.66, 0.52), figure)
      * (1.0 - 0.25 * drop)
      * (1.0 - 0.4 * damp(s));

  // Mahogany below the rail: a raised panel to every five-eighths of a metre,
  // and plain board where a doorway may cut one.
  let x = fract(along / 0.625) * 0.625;
  let edge = min(min(x, 0.625 - x) - 0.075, min(h - 0.2, 0.86 - h));
  let panelled = uncut(s, 0.625);
  let field =
    panelled
      * smoothstep(0.0, 0.03, edge)
      * (1.0 - 0.35 * smoothstep(0.03, 0.06, edge));
  let groove = panelled * (1.0 - smoothstep(0.0, 0.006, abs(edge)));
  let grain =
    fbm(vec2f(along * 50.0 + floor(along / 0.625) * 7.0, h * 1.3), 144u, 3);
  let wood =
    vec3f(0.15, 0.045, 0.022) * (0.55 + 0.75 * grain) * (1.0 - 0.6 * groove);
  let low = 1.0 - smoothstep(0.93, 0.934, h);
  let rail = band(h, 0.96, 0.07);
  let skirting = 1.0 - smoothstep(0.13, 0.134, h);

  // Plaster cornice over it all, two beads and a cove.
  let high = smoothstep(2.1, 2.104, h);
  let cove = smoothstep(2.1, 2.3, h);
  let beads = band(h, 2.125, 0.03) + band(h, 2.19, 0.02);
  let plasterwork = vec3f(0.5, 0.44, 0.33) * (0.85 + 0.2 * age);

  // The wall light: a brass plate and a frosted half-shade.
  let off = fromSconce(s);
  let plate =
    (1.0 - smoothstep(0.045, 0.05, abs(off.x))) * band(off.y, -0.1, 0.24);
  let shade =
    1.0 - smoothstep(
      0.0,
      0.008,
      length(
        vec2f(off.x, max(off.y, 0.0) * 0.6 + min(off.y, 0.0) * 1.3),
      ) - 0.085,
    );
  let brass = vec3f(0.5, 0.32, 0.08) * (0.7 + 0.4 * fine);
  let ribbed = 0.8 + 0.2 * cos(off.x * 6.2832 / 0.014);
  let glow =
    vec3f(2.6, 1.55, 0.6) * (shade
      * ribbed
      * (1.0 - smoothstep(-0.02, 0.12, off.y) * 0.5));

  var albedo = mix(mix(paper, wood, low), plasterwork, high);
  albedo =
    mix(
      albedo,
      vec3f(0.12, 0.035, 0.018) * (0.6 + 0.6 * grain),
      clamp(rail + skirting, 0.0, 1.0),
    );
  albedo = mix(mix(albedo, brass, plate), vec3f(0.5, 0.45, 0.35), shade);
  let gloss =
    mix(
      mix(mix(0.04 + 0.3 * figure, 0.55, low), 0.1, high),
      0.75,
      plate * (1.0 - shade),
    );
  let height =
    mix(0.1 * figure, field - 0.5 * groove + 0.1 * grain, low)
      + 1.5 * rail * (1.0 - smoothstep(0.0, 0.035, abs(h - 0.96)))
      + skirting
      + high * (1.5 * cove + 0.6 * beads)
      + 2.0 * plate
      + 6.0 * shade;
  return embossed(s, Material(albedo, glow, gloss, vec3f(0.0)), height, 0.006);
}

fn coffered(s: Surf) -> Material {
  let c = repeated(s.p.xz, vec2f(2.5));
  let d = max(abs(c.x), abs(c.y));
  let r = length(c);
  let age = fbm(s.uv * 0.9, s.seed ^ 0x91u, 4);
  // A beam between coffers, stepped down to each in two mouldings.
  let beam = smoothstep(1.0, 1.035, d);
  let step1 = smoothstep(0.84, 0.875, d);
  let gilt = band(d, 0.935, 0.03);
  let rose = band(r, 0.3, 0.035) + band(r, 0.2, 0.012);
  let cream =
    vec3f(0.5, 0.43, 0.31)
      * (0.8 + 0.25 * age)
      * (1.0 - 0.12 * step1 - 0.1 * beam);
  let hung = f32(hangs(s, s.square, s.p.xz, lamps().grid, lamps().size));
  let can = hung * (1.0 - smoothstep(0.1, 0.108, r));
  let trim = hung * band(r, 0.125, 0.035);
  let level = lampLevel(s, vec2i(0), lamps().stutter);
  let glow = lamps().colour * (GLARE * can * level);
  var albedo =
    mix(cream, vec3f(0.42, 0.3, 0.12), 0.6 * gilt) * (1.0 - 0.5 * damp(s));
  albedo = mix(albedo, vec3f(0.5, 0.48, 0.42), trim);
  let height = -(0.55 * step1 + 0.45 * beam) + 0.06 * rose + 0.03 * age;
  return
    embossed(
      s,
      Material(albedo, glow, 0.25 * gilt + 0.4 * trim, vec3f(0.0)),
      height,
      0.3,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return papered(s);
    }
    case FLOOR, OWNED: {
      return woven(s);
    }
    case CEILING: {
      return coffered(s);
    }
    case TRIM: {
      // A column cased in the wainscot's mahogany, plaster above.
      let grain = fbm(vec2f(s.uv.x * 50.0, s.p.y * 1.3), 145u, 3);
      let wood = vec3f(0.15, 0.045, 0.022) * (0.55 + 0.75 * grain);
      let low = 1.0 - smoothstep(0.93, 0.934, s.p.y);
      let plasterwork =
        vec3f(0.5, 0.44, 0.33) * (0.9 + 0.15 * fbm(s.uv * 2.0, 146u, 3));
      return polished(mix(plasterwork, wood, low), mix(0.08, 0.55, low));
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  var colour = roomLight(s, m, lamps());
  if (s.kind == WALL) {
    // A wall light washes its own wall, up and down from the shade.
    let off = fromSconce(s);
    let spread = 0.16 + 0.55 * abs(off.y);
    let wash =
      exp(-off.x * off.x / (spread * spread)) / (1.0 + 7.0 * off.y * off.y);
    colour += m.albedo * vec3f(1.3, 0.78, 0.3) * (wash * cornerShade(s));
  } else {
    colour += m.albedo * vec3f(1.3, 0.78, 0.3) * sconceGlow(s, s.normal);
  }
  return haze(colour, s, AIR, 42.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.2, 0.005) * 1.1;
  return
    tonemap(seen) * vec3f(1.03, 1.0, 0.94) * vignette(l, 0.42) + grain(
      l,
    ) * 0.016;
}
`,i.f,C.f,w.f,f.f,b.f,tG,h.f,u.f),tP=(0,o.s)((0,o.L)(1708040)),tB=(0,y.K)("cube/entities/theme/workplace/open-plan/config/open-plan",`
fn carpetTiles(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.5, 0.004, 21u);
  let at = vec2i(floor(s.uv / 0.5));
  let turned = f32((at.x + at.y) & 1);
  let blue =
    vec3f(0.045, 0.075, 0.115) * (0.85 + 0.25 * turned) * (0.9 + 0.2 * tile.y);
  let pile = valueNoise(s.uv * 240.0, 11u);
  return
    embossed(
      s,
      matte(carpet(s, blue) * mix(0.55, 1.0, tile.x)),
      pile + tile.x,
      0.0015,
    );
}

fn papered(s: Surf) -> Material {
  let stripe = band(fract(s.uv.x / 0.12) * 0.12, 0.06, 0.012);
  let sage = plaster(s, vec3f(0.3, 0.37, 0.25)) * (1.0 - 0.22 * stripe);
  let stained = mix(sage, sage * vec3f(0.6, 0.5, 0.3), damp(s));
  let skirting = 1.0 - smoothstep(0.1, 0.104, s.p.y);
  let wall =
    polished(
      mix(stained, vec3f(0.025, 0.025, 0.025), skirting),
      mix(0.08, 0.5, skirting),
    );
  let weave = valueNoise(s.uv * vec2f(260.0, 90.0), 22u);
  return embossed(s, wall, stripe + 0.3 * weave + 4.0 * skirting, 0.0012);
}

fn gridCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.024, 4u);
  let fleck = fbm(s.uv * 40.0, 6u, 2);
  let white = vec3f(0.5, 0.51, 0.46) * (0.85 + 0.2 * fleck);
  let bar = vec3f(0.42, 0.42, 0.4);
  let albedo = mix(bar, white, tile.x) * (1.0 - 0.55 * damp(s));
  let ceiling =
    Material(albedo, lampGlow(s, lamps()), 0.3 * (1.0 - tile.x), vec3f(0.0));
  return embossed(s, ceiling, 0.3 * fleck - tile.x, 0.008);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return papered(s);
    }
    case FLOOR, OWNED: {
      return carpetTiles(s);
    }
    case CEILING: {
      return gridCeiling(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.36, 0.36, 0.33)), 0.2);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),t$={name:"Open plan",air:(0,o.s)((0,o.L)(1053455)),pillar:.03,dark:0,sound:{footing:"carpet",hum:120,air:.3,echo:.5},decor:[{thing:"desk",perRoom:1.2},{thing:"office-chair",perRoom:1.5},{thing:"cubicle-screen",perRoom:.8},{thing:"filing-cabinet",perRoom:.5},{thing:"water-cooler",perRoom:.25},{thing:"copier",perRoom:.25},{thing:"bin",perRoom:.5},{thing:"vent",perRoom:.5}],shader:{...tB,needs:[...tB.needs,(0,v.f)("open-plan",{lamp:[1.2,1.34,1.22],ambient:[.009,.011,.01],grid:2,panel:[.6,1.2],stutter:0,visibility:45,exposure:1,glow:.12,fringe:.005,vignette:.35,noise:.016})]}},tK=(0,y.K)("cube/entities/theme/workplace/parking-level/config/parking-level",`
/// 1 on an arrow painted along x, a metre and a bit long, pointing east.
fn arrowMark(at: vec2f) -> f32 {
  let soft = clamp(fwidth(at.x) + fwidth(at.y), 0.003, 0.2);
  let shaft =
    (1.0 - smoothstep(0.07, 0.07 + soft, abs(at.y)))
      * smoothstep(-0.6 - soft, -0.6, at.x)
      * (1.0 - smoothstep(0.1, 0.1 + soft, at.x));
  let head =
    (1.0 - smoothstep(0.0, soft, abs(at.y) - (0.6 - at.x) * 0.48)) * smoothstep(
      0.1 - soft,
      0.1,
      at.x,
    );
  return clamp(shaft + head, 0.0, 1.0);
}

fn tarmac(s: Surf) -> Material {
  let stones = valueNoise(s.uv * 150.0, 91u);
  let patchy = fbm(s.uv * 0.55, 92u, 4);
  let ground =
    vec3f(0.07, 0.07, 0.074) * (0.65 + 0.5 * stones) * (0.7 + 0.6 * patchy);

  // Two bays a room against its north side, the lane along its south.
  let depth = 3.3;
  let bay = i32(floor(s.p.x / 2.5));
  let toLine = abs(fract(s.p.x / 2.5 + 0.5) - 0.5) * 2.5;
  let soft = clamp(fwidth(s.p.x) + fwidth(s.p.z), 0.003, 0.3);
  let sides =
    (1.0 - smoothstep(0.05, 0.05 + soft, toLine)) * (1.0 - smoothstep(
      depth,
      depth + soft,
      s.p.z,
    ));
  let wear = smoothstep(0.3, 0.55, fbm(s.uv * 4.0, 93u, 3) + 0.3 * stones);
  let white = sides * wear;

  let cell = vec2i(s.cell);
  let count = u32(cell.x * 2 + bay + cell.y * 34);
  let middle = (f32(bay) + 0.5) * 2.5;
  // Read from the lane, looking north.
  let figure = vec2f(s.p.x - middle + 0.3, 3.1 - s.p.z) / 0.22;
  let digits =
    stencilDigit(figure, (count / 10u) % 10u) + stencilDigit(
      figure - vec2f(1.6, 0.0),
      count,
    );
  let turned = select(1.0, -1.0, (hashOf(u32(cell.y), 0x94u) & 1u) == 0u);
  let arrow = arrowMark(vec2f((s.p.x - 2.5) * turned, s.p.z - 4.15));
  let yellow = clamp(digits + arrow, 0.0, 1.0) * wear;

  // What cars left: a dark pool in most bays, rubber along the lane.
  let dripAt = vec2f(s.p.x - middle, s.p.z - 1.5) / vec2f(0.5, 0.8);
  let dripping = step(0.35, unitOf(hashOf(count, s.seed)));
  let oil =
    dripping * smoothstep(
      1.2,
      0.2,
      length(dripAt) + 0.9 * fbm(s.uv * 2.5, 95u, 3),
    );
  let tyres =
    smoothstep(
      0.55,
      0.75,
      fbm(vec2f(s.uv.x * 0.35, s.uv.y * 9.0), 96u, 3),
    ) * smoothstep(depth - 0.2, depth + 0.4, s.p.z);
  let wet = smoothstep(0.56, 0.62, fbm(s.uv * 0.38, 97u, 2));

  var albedo = mix(ground, vec3f(0.5, 0.49, 0.45), 0.8 * white);
  albedo = mix(albedo, vec3f(0.55, 0.36, 0.03), 0.8 * yellow);
  albedo *= (1.0 - 0.7 * oil) * (1.0 - 0.5 * tyres) * (1.0 - 0.45 * wet);
  let gloss = max(max(0.1 + 0.15 * patchy, 0.6 * oil), 0.93 * wet);
  return
    embossed(
      s,
      polished(albedo, gloss),
      (0.4 * stones + 0.6 * patchy)
        * (1.0 - oil)
        * (1.0 - smoothstep(0.46, 0.58, fbm(s.uv * 0.38, 97u, 2))),
      0.0015,
    );
}

fn levelWall(s: Surf) -> Material {
  let h = s.p.y;
  let along = wallAlong(s);
  let pour = fbm(s.uv * 0.8, s.seed ^ 0xa1u, 4);
  let pores = valueNoise(s.uv * 70.0, 0xa2u);
  let joint = min(abs(fract(s.uv.x / 1.25 + 0.5) - 0.5) * 1.25, abs(h - 1.2));
  let groove = 1.0 - smoothstep(0.004, 0.014, joint);
  let paint =
    vec3f(0.42, 0.4, 0.35) * (0.72 + 0.4 * pour) * (0.94 + 0.08 * pores);

  let stripe = smoothstep(1.3, 1.304, h) * (1.0 - smoothstep(1.8, 1.804, h));
  let blue = vec3f(0.035, 0.11, 0.36) * (0.8 + 0.35 * pour);
  let flaked = smoothstep(0.35, 0.5, fbm(s.uv * 6.0, 0xa3u, 3) + 0.2 * pores);
  let figure =
    stencilDigit(vec2f(markAlong(s, 0.55, 0.19), h - 1.36) / 0.19, 5u) * flaked;
  let chevrons = (1.0 - smoothstep(0.34, 0.344, h)) * flaked;
  let warning =
    mix(vec3f(0.02), vec3f(0.55, 0.38, 0.03), hazard(vec2f(along, h), 0.36));

  // Exhaust browns a wall from the top; bumpers black it at their height;
  // salts weep white out of its joints.
  let soot = smoothstep(0.9, 2.3, h) * (0.35 + 0.4 * pour);
  let smear = fbm(vec2f(s.uv.x * 1.4, h * 26.0), 0xa4u, 3);
  let bumped = band(h, 0.52, 0.16) * smoothstep(0.45, 0.7, smear);
  let run = fbm(vec2f(s.uv.x * 5.0, h * 0.5), s.seed ^ 0xa5u, 3);
  let salts =
    smoothstep(0.6, 0.78, run) * smoothstep(1.25, 0.2, h) * (1.0 - chevrons);

  var albedo = mix(paint, blue, stripe);
  albedo = mix(albedo, vec3f(0.5, 0.49, 0.45), 0.85 * figure);
  albedo = mix(albedo, warning, chevrons);
  albedo = mix(albedo, vec3f(0.5, 0.48, 0.44), 0.55 * salts);
  albedo *= (1.0 - 0.5 * groove) * (1.0 - soot) * (1.0 - 0.8 * bumped);
  let wall = polished(albedo, 0.05 + 0.25 * stripe + 0.3 * chevrons);
  return
    embossed(
      s,
      wall,
      0.3 * pores + 0.5 * pour - 2.0 * groove + 0.4 * salts,
      0.003,
    );
}

fn ribbedDeck(s: Surf) -> Material {
  // Precast ribs a metre and a quarter apart, the tubes hung between them.
  let rib = abs(spaced(s.p.x, 1.25));
  let web = 1.0 - smoothstep(0.06, 0.2, rib);
  let mottle = fbm(s.uv * 1.6, 0xa6u, 4);
  let concrete =
    vec3f(0.27, 0.26, 0.235)
      * (0.6 + 0.5 * mottle)
      * (0.4 + 0.6 * web)
      * (1.0 - 0.6 * damp(s));
  // A sprinkler main under the ribs, and the conduit that feeds the tubes.
  let main = (s.p.z - 2.5) / 0.04;
  let pipe = 1.0 - smoothstep(0.9, 1.0, abs(main));
  let round = sqrt(max(1.0 - main * main, 0.0));
  let coupling = band(fract(s.uv.x / 2.5) * 2.5, 1.25, 0.1);
  let red =
    vec3f(0.13, 0.014, 0.011) * (0.25 + 0.75 * round) * (1.0 - 0.3 * coupling);
  let feed = (s.p.z - 1.25) / 0.016;
  let conduit = (1.0 - smoothstep(0.8, 1.0, abs(feed))) * (1.0 - web);
  let glow = lampGlow(s, lamps());
  var albedo =
    mix(
      concrete,
      vec3f(0.3, 0.31, 0.32) * (0.4 + 0.6 * sqrt(max(1.0 - feed * feed, 0.0))),
      conduit,
    );
  albedo = mix(albedo, red, pipe);
  let deck = Material(albedo, glow, 0.35 * pipe, vec3f(0.0));
  return embossed(s, deck, web * (1.0 - pipe) + 0.04 * mottle, 0.5);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return levelWall(s);
    }
    case FLOOR, OWNED: {
      return tarmac(s);
    }
    case CEILING: {
      return ribbedDeck(s);
    }
    case TRIM: {
      // A column wears the level's colours where a bumper would find it.
      let pour = fbm(s.uv * vec2f(5.0, 1.0), 0xa7u, 4);
      let concrete = vec3f(0.36, 0.35, 0.31) * (0.6 + 0.5 * pour);
      let guard = 1.0 - smoothstep(0.9, 0.904, s.p.y);
      let stripes =
        mix(
          vec3f(0.02),
          vec3f(0.55, 0.38, 0.03),
          hazard(vec2f(s.uv.x, s.p.y), 0.3),
        );
      let ring = band(s.p.y, 1.55, 0.5);
      let dressed =
        mix(
          mix(concrete, vec3f(0.035, 0.11, 0.36), ring),
          stripes,
          guard * step(0.3, pour),
        );
      return polished(dressed, 0.25 * max(guard, ring));
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,tG,h.f),tj={name:"Parking level",air:(0,o.s)((0,o.L)(1314054)),pillar:.045,dark:.22,sound:{footing:"concrete",hum:120,air:.4,echo:3.8},decor:[{thing:"traffic-cone",perRoom:.5},{thing:"shopping-cart",perRoom:.15},{thing:"pipe",perRoom:.6},{thing:"drain",perRoom:.5},{thing:"exit-sign",perRoom:.3},{thing:"fire-extinguisher",perRoom:.3},{thing:"barrel",perRoom:.1},{thing:"payphone",perRoom:.05}],shader:{...tK,needs:[...tK.needs,(0,v.f)("parking-level",{lamp:[1.75,1.1,.48],ambient:[.012,.008,.004],grid:2,panel:[.12,1.3],stutter:.25,visibility:30,exposure:1.05,glow:.22,fringe:.006,vignette:.45,noise:.024})]}},tU=(0,y.K)("cube/entities/theme/workplace/reception/config/reception",`
fn terrazzo(s: Surf) -> Material {
  let chips = worley(s.uv * 34.0, 7u);
  let chip = 1.0 - smoothstep(0.24, 0.3, chips.x);
  let pale = vec3f(0.5, 0.46, 0.38);
  let dark = vec3f(0.06, 0.05, 0.045);
  let rust = vec3f(0.3, 0.12, 0.07);
  let tone =
    mix(mix(pale, dark, step(0.5, chips.y)), rust, step(0.88, chips.y));
  let ground =
    vec3f(0.2, 0.18, 0.155) * (0.9 + 0.2 * valueNoise(s.uv * 7.0, 8u));
  let strip = tiling(s.uv, 1.25, 0.012, 9u).x;
  let brass = vec3f(0.5, 0.34, 0.1);
  let worn = fbm(s.uv * 0.7, 10u, 3);
  let floor =
    polished(mix(brass, mix(ground, tone, chip), strip), 0.55 + 0.35 * worn);
  return embossed(s, floor, fbm(s.uv * 2.5, 11u, 3), 0.004);
}

fn panelled(s: Surf) -> Material {
  let h = s.p.y;
  let rough = fbm(s.uv * 22.0, 12u, 3);
  let cream = plaster(s, vec3f(0.52, 0.47, 0.36));
  let green = vec3f(0.035, 0.1, 0.07) * (0.92 + 0.16 * rough);
  let oak =
    vec3f(0.2, 0.1, 0.045) * (0.6 + 0.6 * fbm(
      vec2f(s.uv.x * 2.0, h * 70.0),
      13u,
      3,
    ));
  let dado = 1.0 - smoothstep(0.98, 0.984, h);
  let rail = clamp(band(h, 1.02, 0.08) + band(h, 0.06, 0.12), 0.0, 1.0);
  let albedo = mix(mix(cream, green, dado), oak, rail);
  let wall = polished(albedo, mix(mix(0.04, 0.4, dado), 0.5, rail));
  return embossed(s, wall, rough * 0.15 + rail, 0.012);
}

fn tiled(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.016, 4u);
  let pin = step(0.72, valueNoise(s.uv * 110.0, 5u));
  let white =
    vec3f(0.58, 0.56, 0.5) * (0.93 + 0.07 * tile.y) * (1.0 - 0.3 * pin);
  let albedo =
    mix(vec3f(0.16, 0.155, 0.14), white, tile.x) * (1.0 - 0.5 * damp(s));
  // The panels are off: milky diffusers, a shade duller than the tiles.
  let panel = lampMask(s, 2, vec2f(1.2));
  let prisms = 0.92 + 0.08 * tiling(s.uv, 0.012, 0.004, 6u).x;
  let ceiling =
    polished(
      mix(albedo, vec3f(0.33, 0.34, 0.33) * prisms, panel),
      0.45 * panel,
    );
  return embossed(s, ceiling, (tile.x - 0.2 * pin) * (1.0 - panel), 0.006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return panelled(s);
    }
    case FLOOR, OWNED: {
      return terrazzo(s);
    }
    case CEILING: {
      return tiled(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),tY={name:"Reception",air:(0,o.s)((0,o.L)(1512463)),pillar:.03,dark:0,sound:{footing:"tile",hum:100,air:.15,echo:1.6},decor:[{thing:"potted-plant",perRoom:2},{thing:"bench",perRoom:1},{thing:"wall-clock",perRoom:1},{thing:"notice-board",perRoom:1}],shader:{...tU,needs:[...tU.needs,(l={ambient:[.022,.02,.019],shrubs:[{at:[4.415,.4252],draw:.9588},{at:[.441,.585],draw:.8749}],boxes:[{min:[.1,0,3.42],max:[.5,.42,3.47]},{min:[.09,.42,2.075],max:[.21,.46,3.575]},{min:[.23,.42,2.075],max:[.35,.46,3.575]},{min:[.37,.42,2.075],max:[.49,.46,3.575]},{min:[.07,.58,2.075],max:[.1,.68,3.575]},{min:[.07,.74,2.075],max:[.1,.84,3.575]},{min:[.1,.42,3.42],max:[.14,.86,3.47]}],floor:[.27,.24,.2],walls:[.26,.26,.19],visibility:70,exposure:1.5,glow:.14,fringe:.004,vignette:.3,noise:.012},t=(0,O.I)(L.K).map(({middle:e,facing:t,flux:a})=>{let r=t[1]>.5?l.floor:l.walls,s=[r[0]*a*L.d[0],r[1]*a*L.d[1],r[2]*a*L.d[2]];return`Bounce(${(0,x.f)(e)}, ${(0,x.f)(t)}, ${(0,x.f)(s)})`}),a=l.shrubs.map(({at:[e,t],draw:a})=>{let[r,,s]=(0,A.u)([e,0,t],z.G);return`vec3f(${r.toFixed(4)}, ${s.toFixed(4)}, ${a.toFixed(4)})`}),s=(r=l.boxes.map(({min:e,max:t})=>`Slab(${(0,x.f)(e)}, ${(0,x.f)(t)})`)).length>0?r:["Slab(vec3f(-9.0), vec3f(-9.0))"],(0,y.K)("reception/sunlit",`
/// A part of a thing standing in the beam, as the box it fills.
struct Slab {
  low: vec3f,
  high: vec3f,
};

const SLABS = array<Slab, ${String(s.length)}>(
  ${s.join(",\n  ")},
);

/// How far a ray runs through a box before its shadow begins: a point on
/// a part's own face, its box a hair off the face, sees none of it.
const SLAB_BIAS = 0.003;

/// How much of a ray from \`p\` along \`dir\` passes \`slab\`, its edge
/// softening as the sun's width has it the farther the box. Only the run
/// through the box ahead of \`p\` counts, so a part's faces toward the sun
/// lie in no shadow of its own and those away from it in all of it.
fn slabShade(p: vec3f, dir: vec3f, slab: Slab) -> f32 {
  let a = (slab.low - p) / dir;
  let b = (slab.high - p) / dir;
  let near = min(a, b);
  let far = max(a, b);
  let enters = max(max(near.x, max(near.y, near.z)), 0.0);
  let leaves = min(far.x, min(far.y, far.z));
  let soft = 0.01 + SUN_SPREAD * enters;
  return 1.0 - smoothstep(0.0, soft, leaves - enters - SLAB_BIAS);
}

const SHRUBS = array<vec3f, ${String(a.length)}>(${a.join(", ")});

fn sunShade(p: vec3f, dir: vec3f) -> f32 {
  var shade = 1.0;
  for (var i = 0; i < ${String(a.length)}; i++) {
    shade *= shrubShade(p, dir, SHRUBS[i]);
  }
  for (var i = 0; i < ${String(s.length)}; i++) {
    shade *= slabShade(p, dir, SLABS[i]);
  }
  return shade;
}

/// A place the beam lands: where, the way it faces, and the light it
/// throws back times its size.
struct Bounce {
  at: vec3f,
  facing: vec3f,
  light: vec3f,
};

const BOUNCES = array<Bounce, ${String(t.length)}>(
  ${t.join(",\n  ")},
);

fn sunBounce(p: vec3f, normal: vec3f) -> vec3f {
  var sum = vec3f(0.0);
  for (var i = 0; i < ${String(t.length)}; i++) {
    let bounce = BOUNCES[i];
    sum += bounce.light * patchLight(p, normal, bounce.at, bounce.facing);
  }
  return sum;
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return ${(0,N.B)(`sunlitRoom(s, m, ${(0,x.f)(l.ambient)})`,l)} + sunShaft(s);
}
${(0,N.i)(l)}
`,q,u.f))]}},tQ=(0,y.K)("cube/entities/theme/workplace/school-corridor/config/school-corridor",`
fn lino(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.3, 0.003, 41u);
  let at = vec2i(floor(s.uv / 0.3));
  let cream = vec3f(0.36, 0.32, 0.23);
  let red = vec3f(0.2, 0.035, 0.025);
  let marble = 0.8 + 0.3 * fbm(s.uv * 14.0 + tile.y * 40.0, 42u, 3);
  let scuff = 1.0 - 0.35 * smoothstep(0.5, 0.8, fbm(s.uv * 1.3, 43u, 3));
  let colour = mix(cream, red, f32((at.x + at.y) & 1)) * marble * scuff;
  let floor = polished(colour * mix(0.5, 1.0, tile.x), 0.8 * scuff);
  return embossed(s, floor, tile.x + 2.0 * fbm(s.uv * 1.8, 48u, 3), 0.0025);
}

fn twoTone(s: Surf) -> Material {
  let h = s.p.y;
  let roller = fbm(s.uv * 26.0, 44u, 3);
  let upper = plaster(s, vec3f(0.44, 0.42, 0.31));
  let teal = vec3f(0.025, 0.14, 0.14) * (0.92 + 0.12 * roller);
  let chipped =
    step(
      0.9,
      fbm(s.uv * 5.0, s.seed ^ 0x45u, 3) + 0.25 * valueNoise(s.uv * 60.0, 46u),
    );
  let low = 1.0 - smoothstep(1.35, 1.354, h);
  let lower = mix(teal, vec3f(0.36, 0.34, 0.29), chipped);
  let painted = mix(upper, lower, low);
  let albedo = mix(painted, vec3f(0.012, 0.04, 0.04), band(h, 1.35, 0.03));
  let stained = mix(albedo, albedo * vec3f(0.55, 0.5, 0.35), damp(s));
  let wall = polished(stained, 0.05 + 0.55 * low * (1.0 - chipped));
  return embossed(s, wall, 0.4 * roller - chipped * low, 0.003);
}

fn peeling(s: Surf) -> Material {
  let crack = worley(s.uv * 2.2, s.seed ^ 0x47u);
  let peel = smoothstep(0.03, 0.0, abs(crack.x - 0.42)) * step(0.6, crack.y);
  let white =
    plaster(s, vec3f(0.44, 0.44, 0.4))
      * (1.0 - 0.5 * peel)
      * (1.0 - 0.6 * damp(s));
  return embossed(s, glowing(white, lampGlow(s, lamps())), -peel, 0.01);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return twoTone(s);
    }
    case FLOOR, OWNED: {
      return lino(s);
    }
    case CEILING: {
      return peeling(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,w.f,f.f,b.f,h.f),tV={name:"School corridor",air:(0,o.s)((0,o.L)(725010)),pillar:.025,dark:.12,sound:{footing:"tile",hum:100,air:.1,echo:2.2},strewn:["crayon"],decor:[{thing:"locker",perRoom:1.5},{thing:"bench",perRoom:.4},{thing:"radiator",perRoom:.5},{thing:"notice-board",perRoom:.4},{thing:"wet-floor-sign",perRoom:.1},{thing:"exit-sign",perRoom:.15}],shader:{...tQ,needs:[...tQ.needs,(0,v.f)("school-corridor",{lamp:[1.3,1.44,1.52],ambient:[.006,.008,.01],grid:2,panel:[.16,1.4],stutter:.3,visibility:38,exposure:1,glow:.16,fringe:.006,vignette:.4,noise:.02})]}},tX=(0,y.K)("cube/entities/theme/workplace/server-floor/config/server-floor",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.3, 0.45, 0.72),
      vec3f(0.003, 0.005, 0.01),
      2,
      vec2f(0.08, 1.5),
      0.1,
    );
}

/// The cold air under the floor, breathing: what its light is times.
fn underfloor(s: Surf) -> vec3f {
  let breath = 0.8 + 0.2 * sin(s.time * 0.9 + f32(s.cell.x + s.cell.y) * 0.7);
  return vec3f(0.03, 0.16, 0.55) * breath;
}

fn racks(s: Surf) -> Material {
  let h = s.p.y;
  let along = wallAlong(s);
  let fine = valueNoise(s.uv * 120.0, 131u);
  // Over the racks, and where a doorway may cut one in place of the rack: the
  // dark, and a yellow trough of fibre.
  if (h > 2.02 || uncut(s, 0.625) < 0.5) {
    let trough = band(h, 2.14, 0.12);
    let clip = band(fract(along / 0.625) * 0.625, 0.3125, 0.03);
    let yellow =
      vec3f(0.5, 0.36, 0.02) * (0.8 + 0.3 * fine) * (1.0 - 0.6 * clip);
    return
      embossed(
        s,
        polished(mix(vec3f(0.01, 0.011, 0.013), yellow, trough), 0.35 * trough),
        trough,
        0.02,
      );
  }
  let bay = along / 0.625;
  let x = fract(bay);
  let side = u32(s.normal.x * 2.0 + 3.0) + 8u * u32(s.normal.z * 2.0 + 3.0);
  let rack = hashOf(s.seed, u32(bay) + 64u * side);
  let frame =
    1.0 - smoothstep(
      0.022,
      0.028,
      min(min(x, 1.0 - x) * 0.625, min(h - 0.06, 2.02 - h)),
    );
  let grip = band(x, 0.9, 0.025) * band(h, 1.05, 0.22);

  // Behind the door's mesh, a unit to every 4.45 cm, most of them filled.
  let unit = i32(floor(h / 0.0445));
  let word = hashOf(rack, u32(unit));
  let filled = unitOf(word) < 0.72 && unitOf(rack) < 0.9;
  let lip = smoothstep(0.0, 0.006, fract(h / 0.0445) * 0.0445);
  let face =
    select(
      vec3f(0.006),
      vec3f(0.035, 0.037, 0.04) * (0.6 + 0.8 * unitOf(mix32(word))),
      filled,
    );
  let mesh =
    0.55 + 0.45 * smoothstep(
      0.2,
      0.4,
      length(fract(vec2f(along, h) / 0.009) - 0.5),
    );
  let near = 1.0 - smoothstep(0.004, 0.02, fwidth(along) + fwidth(h));
  var albedo = face * lip * mix(0.78, mesh, near);

  // Its lamps: sixteen places across, a few lit, each to its own beat.
  let place = vec2i(i32(floor(x * 16.0)), unit);
  let led = hashOf(word, u32(place.x));
  let beat = u32(s.time * (1.0 + 7.0 * unitOf(mix32(led)))) + s.hour;
  let on = unitOf(hashOf(led, beat)) < select(0.55, 1.0, (led & 3u) == 0u);
  let dot = (fract(vec2f(x * 16.0, h / 0.0445)) - 0.5) * vec2f(0.039, 0.0445);
  let lamp = 1.0 - smoothstep(0.004, 0.008, length(dot));
  let kind = unitOf(mix32(led ^ 0x51u));
  let hue =
    select(
      select(vec3f(0.1, 1.0, 0.25), vec3f(1.0, 0.5, 0.05), kind > 0.7),
      vec3f(0.15, 0.4, 1.0),
      kind > 0.86,
    );
  let alarm = (led & 0xffu) == 7u;
  let lit = filled && unitOf(led) < 0.16 && x > 0.12 && x < 0.84 && on;
  // Lamps smaller than a pixel go out rather than sparkle.
  let shown =
    f32(lit)
      * lamp
      * (1.0 - smoothstep(0.01, 0.035, fwidth(along) + fwidth(h)));
  let glow = select(hue, vec3f(1.0, 0.03, 0.02), alarm) * (5.0 * shown);

  albedo =
    mix(
      mix(albedo, vec3f(0.012, 0.012, 0.014), frame),
      vec3f(0.2, 0.21, 0.22),
      grip,
    );
  let door =
    Material(
      albedo * (0.85 + 0.3 * fine),
      glow,
      0.25 + 0.4 * frame + 0.3 * grip,
      vec3f(0.0),
    );
  return embossed(s, door, frame + 2.0 * grip - 0.5 * (1.0 - lip), 0.004);
}

fn accessFloor(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.007, 132u);
  let chips = worley(s.uv * 60.0, 133u);
  let scratch =
    smoothstep(
      0.7,
      0.85,
      fbm(
        vec2f(s.uv.x * 3.0 + s.uv.y * 2.0, s.uv.y * 60.0 - s.uv.x * 40.0),
        134u,
        3,
      ),
    );
  let laminate =
    vec3f(0.17, 0.175, 0.185)
      * (0.8 + 0.1 * tile.y + 0.25 * step(0.3, chips.x) * chips.y)
      * (1.0 - 0.25 * scratch);
  let cold = underfloor(s);
  // One tile in seven is a grille; one in a hundred was lifted and never put back.
  let grille = step(tile.y, 0.14);
  let lifted = step(0.99, tile.y);
  let hole = 1.0 - smoothstep(0.26, 0.36, length(fract(s.uv / 0.03125) - 0.5));
  let near = 1.0 - smoothstep(0.012, 0.05, fwidth(s.uv.x) + fwidth(s.uv.y));
  let open = max(grille * mix(0.35, hole, near), lifted) * tile.x;
  let albedo = mix(vec3f(0.01), laminate, tile.x) * (1.0 - open);
  let depth = fbm(s.uv * 3.0, 135u, 3);
  let glow =
    cold
      * open
      * mix(0.9, 0.25 + 0.5 * depth, lifted) + cold * (0.5 * (1.0 - tile.x));
  let floorTile =
    Material(albedo, glow, 0.62 * tile.x * (1.0 - open), vec3f(0.0));
  return
    embossed(
      s,
      floorTile,
      tile.x * (1.0 + 0.3 * tile.y) - open - 0.2 * scratch,
      0.003,
    );
}

fn cableTrays(s: Surf) -> Material {
  let dust = fbm(s.uv * 2.0, 136u, 3);
  var albedo = vec3f(0.016, 0.018, 0.024) * (0.6 + 0.8 * dust);
  var height = 0.0;
  // A ladder tray down the middle, and what lies in it.
  let across = s.p.x - 2.5;
  let within = 1.0 - smoothstep(0.2, 0.204, abs(across));
  let strand = floor(across / 0.024);
  let word = cellHash(vec2i(i32(strand), i32(s.cell.x)), 137u);
  let sag = 0.012 * sin(s.uv.y * 2.3 + unitOf(word) * 6.0);
  let core = abs(fract((across + sag) / 0.024) - 0.5) * 2.0;
  let kind = unitOf(mix32(word));
  let jacket =
    select(
      select(vec3f(0.02, 0.02, 0.024), vec3f(0.02, 0.06, 0.22), kind > 0.6),
      vec3f(0.4, 0.3, 0.02),
      kind > 0.85,
    );
  let cable = jacket * 0.5 * (0.25 + 0.75 * sqrt(max(1.0 - core * core, 0.0)));
  let rung = band(fract(s.uv.y / 0.3) * 0.3, 0.15, 0.03);
  let rail = band(abs(across), 0.2, 0.025);
  let steel = vec3f(0.22, 0.23, 0.24);
  let ladder = clamp(rail + rung * within, 0.0, 1.0);
  albedo = mix(mix(albedo, cable, within), steel * (0.7 + 0.5 * dust), ladder);
  height = mix(height, 0.5 + 0.3 * (1.0 - core), within) + ladder;
  return
    embossed(
      s,
      Material(albedo, lampGlow(s, lamps()), 0.2 * within, vec3f(0.0)),
      height,
      0.03,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return racks(s);
    }
    case FLOOR, OWNED: {
      return accessFloor(s);
    }
    case CEILING: {
      return cableTrays(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.2, 0.21, 0.22) * (0.8 + 0.3 * valueNoise(s.uv * 90.0, 138u)),
          0.3,
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  var colour = roomLight(s, m, lamps());
  let normal = normalize(s.normal + m.relief);
  // The floor's glow reaches whatever stands on it, less the higher it is,
  // and the racks' lamps wash the floor at their feet.
  let rising =
    (0.35 + 0.65 * max(-normal.y, 0.0))
      * exp(-s.p.y / 0.55)
      * step(normal.y, 0.5);
  colour += m.albedo * underfloor(s) * (1.2 * rising);
  if (s.normal.y > 0.5) {
    var wash = 0.0;
    for (var side = 0u; side < 4u; side++) {
      let first = halfStands(s, side, 0u);
      let second = halfStands(s, side, 1u);
      if (first || second) {
        wash += exp(-toHalves(s, side, first, second) / 0.45);
      }
      // The four corners, too, are numbered 0 to 3.
      if (slantStands(s, side)) {
        wash += exp(-toSlant(s, s.square, side) / 0.45);
      }
    }
    let flicker =
      0.75 + 0.25 * valueNoise(vec2f(s.time * 3.0, f32(s.seed & 255u)), 139u);
    colour += m.albedo * vec3f(0.02, 0.11, 0.05) * (wash * flicker);
  }
  return haze(colour, s, AIR, 24.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.34, 0.008) * 1.35;
  // The shutter rolls against the lamps' flicker: a dim bar climbs the frame.
  let bar = 0.93 + 0.07 * sin((l.uv.y * 2.5 + l.time * 0.6) * 6.2832);
  let graded = tonemap(seen * bar) * vec3f(0.92, 1.0, 1.1);
  let line = 0.985 + 0.015 * sin(l.pixel.y * 3.1416);
  return graded * line * vignette(l, 0.5) + grain(l) * 0.03;
}
`,i.f,C.f,w.f,f.f,b.f,tG,h.f,u.f),tZ=(0,o.s)((0,o.L)(198416)),tJ=(0,y.K)("cube/entities/theme/workplace/service-corridor/config/service-corridor",`
fn blockwork(s: Surf) -> Material {
  let h = s.p.y;
  let row = floor(h / 0.2);
  let at = vec2f(s.uv.x / 0.4 + 0.5 * (row - 2.0 * floor(row * 0.5)), h / 0.2);
  let f = fract(at);
  let joint = min(min(f.x, 1.0 - f.x) * 0.4, min(f.y, 1.0 - f.y) * 0.2);
  let mortar = 1.0 - smoothstep(0.003, 0.013, joint);
  let block = unitOf(cellHash(vec2i(floor(at)), 101u));
  let pores = valueNoise(s.uv * 130.0, 102u);
  let pits = smoothstep(0.78, 0.86, valueNoise(s.uv * 90.0, 103u));
  let grime = fbm(s.uv * 0.9, s.seed ^ 0x68u, 4);

  let low = 1.0 - smoothstep(0.98, 0.984, h);
  let white = vec3f(0.5, 0.5, 0.45) * (0.8 + 0.1 * block + 0.2 * grime);
  let grey = vec3f(0.15, 0.17, 0.17) * (0.85 + 0.1 * block + 0.2 * grime);
  // Trolleys take the paint off below the rail, down to the block.
  let gouge = fbm(vec2f(s.uv.x * 1.1, h * 22.0), 104u, 3);
  let scraped =
    low
      * smoothstep(0.58, 0.66, gouge + 0.12 * pores)
      * smoothstep(0.12, 0.35, h);
  let bare = vec3f(0.3, 0.29, 0.27) * (0.8 + 0.3 * pores);
  // Hands and shoulders grey the white at their height.
  let handled =
    band(h, 1.35, 0.5) * smoothstep(
      0.4,
      0.75,
      fbm(vec2f(s.uv.x * 0.8, h * 3.0), 105u, 3),
    );
  var albedo =
    mix(mix(white * (1.0 - 0.3 * handled), grey, low), bare, scraped);
  albedo *= (1.0 - 0.35 * mortar) * (1.0 - 0.25 * pits) * (1.0 - 0.5 * damp(s));

  // A rubber rail takes what the trolleys would give the wall.
  let rail = band(h, 0.9, 0.16);
  let lip = 1.0 - smoothstep(0.0, 0.08, abs(h - 0.9));
  let nicked =
    smoothstep(0.6, 0.8, fbm(vec2f(s.uv.x * 3.0, h * 40.0), 106u, 3));
  let rubber = vec3f(0.018, 0.018, 0.02) * (1.0 + 2.0 * nicked);
  let skirt = 1.0 - smoothstep(0.1, 0.104, h);
  albedo = mix(mix(albedo, rubber, rail), vec3f(0.02), skirt);

  let wall =
    polished(
      albedo,
      mix(0.12 + 0.3 * low * (1.0 - scraped), 0.3, max(rail, skirt)),
    );
  let height =
    (0.15 * pores - mortar - 0.5 * pits - 0.6 * scraped) * (1.0 - rail)
      + 6.0 * rail * lip
      + 2.0 * skirt;
  return embossed(s, wall, height, 0.004);
}

fn epoxy(s: Surf) -> Material {
  let flow = fbm(s.uv * 1.1, 111u, 4);
  let fleck = valueNoise(s.uv * 170.0, 112u);
  let red = vec3f(0.27, 0.045, 0.03) * (0.75 + 0.4 * flow);
  // Worn down to the slab where everything turns.
  let bared =
    smoothstep(
      0.7,
      0.74,
      fbm(s.uv * 0.45, 113u, 4) + 0.08 * fbm(s.uv * 9.0, 117u, 3),
    );
  let slab =
    vec3f(0.17, 0.17, 0.16) * (0.85 + 0.2 * fleck) * (0.8 + 0.4 * flow);
  // Wheels leave rubber both ways.
  let east =
    smoothstep(0.62, 0.8, fbm(vec2f(s.uv.x * 0.25, s.uv.y * 16.0), 114u, 3));
  let south =
    smoothstep(0.66, 0.82, fbm(vec2f(s.uv.x * 16.0, s.uv.y * 0.25), 115u, 3));
  let tracked = 1.0 - 0.55 * max(east, south);

  // A yellow line keeps trolleys off every wall there is.
  let line =
    band(toNearestWall(s), 0.4, 0.09) * smoothstep(
      0.3,
      0.5,
      fbm(s.uv * 3.0, 116u, 3) + 0.2 * fleck,
    );
  let cut = 1.0 - smoothstep(0.004, 0.012, toNearestSide(s));

  var albedo =
    mix(mix(red, slab, bared), vec3f(0.55, 0.4, 0.03), line * (1.0 - bared));
  albedo *= tracked * (1.0 - 0.7 * cut);
  let gloss = mix(0.88, 0.25, bared) * (0.75 + 0.25 * tracked);
  return
    embossed(
      s,
      polished(albedo, gloss),
      2.0 * flow - 3.0 * cut - bared * (1.0 + 0.3 * fleck),
      0.0015,
    );
}

fn openDeck(s: Surf) -> Material {
  // Steel decking sprayed black, flutes running south.
  let flute = smoothstep(0.25, 0.75, 0.5 + 0.5 * cos(s.uv.x * 6.2832 / 0.22));
  let spray = valueNoise(s.uv * 60.0, 121u);
  var albedo = vec3f(0.022, 0.022, 0.024) * (0.6 + 0.5 * flute + 0.4 * spray);
  var height = 0.25 * flute;
  var gloss = 0.1;

  // The air duct, galvanised, down the middle; its seams and hangers.
  let across = s.p.z - 2.5;
  let duct = 1.0 - smoothstep(0.36, 0.365, abs(across));
  let spangle = worley(s.uv * 45.0, 122u);
  let seam = band(fract(s.uv.x / 1.25) * 1.25, 0.625, 0.03);
  let zinc =
    vec3f(0.3, 0.32, 0.33) * (0.85 + 0.15 * spangle.y) * (1.0 - 0.5 * seam);
  albedo = mix(albedo, zinc, duct);
  gloss = mix(gloss, 0.5, duct);
  height =
    mix(
      height,
      1.0 + 0.15 * seam + 0.05 * spangle.y,
      1.0 - smoothstep(0.3, 0.37, abs(across)),
    );

  // Three conduits and a sprinkler line keep it company.
  let run = s.p.z - 0.55;
  for (var i = 0; i < 3; i++) {
    let off = (run - f32(i) * 0.07) / 0.02;
    let tube = 1.0 - smoothstep(0.85, 1.0, abs(off));
    let round = sqrt(max(1.0 - off * off, 0.0));
    albedo = mix(albedo, vec3f(0.28, 0.29, 0.3) * (0.3 + 0.7 * round), tube);
    height = mix(height, 0.3 + 0.3 * round, tube);
  }
  let main = (s.p.z - 4.45) / 0.04;
  let pipe = 1.0 - smoothstep(0.9, 1.0, abs(main));
  let body = sqrt(max(1.0 - main * main, 0.0));
  albedo = mix(albedo, vec3f(0.42, 0.04, 0.03) * (0.3 + 0.7 * body), pipe);
  gloss = mix(gloss, 0.4, pipe);
  height = mix(height, 0.4 + 0.4 * body, pipe);

  return
    embossed(
      s,
      Material(albedo, lampGlow(s, lamps()), gloss, vec3f(0.0)),
      height,
      0.12,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return blockwork(s);
    }
    case FLOOR, OWNED: {
      return epoxy(s);
    }
    case CEILING: {
      return openDeck(s);
    }
    case TRIM: {
      // A steel corner guard to the rail's height, bare paint above.
      let guard = 1.0 - smoothstep(1.2, 1.204, s.p.y);
      let brushed = valueNoise(vec2f(s.uv.x * 8.0, s.p.y * 260.0), 123u);
      let steel = vec3f(0.34, 0.35, 0.36) * (0.75 + 0.3 * brushed);
      let paint =
        vec3f(0.5, 0.5, 0.45) * (0.85 + 0.2 * fbm(s.uv * 3.0, 124u, 3));
      return polished(mix(paint, steel, guard), mix(0.1, 0.6, guard));
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,C.f,w.f,f.f,b.f,h.f),t0={name:"Service corridor",air:(0,o.s)((0,o.L)(1053202)),pillar:.02,dark:.06,sound:{footing:"concrete",hum:100,air:.6,echo:1.8},decor:[{thing:"crate",perRoom:.5},{thing:"cardboard-box",perRoom:.8},{thing:"shopping-cart",perRoom:.2},{thing:"bin",perRoom:.4},{thing:"fire-extinguisher",perRoom:.3},{thing:"vent",perRoom:.4},{thing:"wet-floor-sign",perRoom:.15},{thing:"mannequin",perRoom:.04},{thing:"ladder",perRoom:.08}],shader:{...tJ,needs:[...tJ.needs,(0,v.f)("service-corridor",{lamp:[1.25,1.45,1.3],ambient:[.007,.009,.008],grid:2,panel:[2.36,.09],stutter:.06,visibility:55,exposure:1,glow:.18,fringe:.005,vignette:.38,noise:.016})]}},t2=(0,y.K)("cube/entities/theme/workplace/stairwell/config/stairwell",`
fn studded(s: Surf) -> Material {
  let at = s.uv / 0.05;
  // Studs finer than a pixel are left out rather than left to shimmer.
  let fine = 1.0 - smoothstep(0.3, 1.1, fwidth(at.x) + fwidth(at.y));
  let stud = (1.0 - smoothstep(0.24, 0.33, length(fract(at) - 0.5))) * fine;
  let grime = fbm(s.uv * 0.9, 61u, 4);
  let dust = smoothstep(0.35, 0.8, fbm(s.uv * 3.1, 62u, 4));
  let rubber =
    vec3f(0.03, 0.042, 0.04) * (0.7 + 0.6 * grime) * (1.0 + 0.9 * stud);
  let trodden =
    mix(rubber, vec3f(0.12, 0.115, 0.1), 0.3 * dust * (1.0 - 0.6 * stud));
  // Every room's edge is a step's edge: a ribbed yellow nosing, worn through.
  let edge = toNearestSide(s);
  let worn = smoothstep(0.38, 0.5, fbm(s.uv * 5.0, 63u, 3));
  let rib = 0.5 + 0.5 * cos(edge * 6.2832 / 0.014);
  let nosing = band(edge, 0.085, 0.09) * worn;
  let yellow = vec3f(0.5, 0.36, 0.03) * (0.55 + 0.45 * rib);
  let floor = polished(mix(trodden, yellow, nosing), mix(0.28, 0.08, dust));
  return embossed(s, floor, stud + 0.4 * nosing * rib + 0.6 * grime, 0.004);
}

fn boardMarked(s: Surf) -> Material {
  let h = s.p.y;
  let board = h / 0.14;
  let row = i32(floor(board));
  let plank = vec2i(i32(floor(s.uv.x / 2.4 + f32(row) * 0.37)), row);
  let tone = unitOf(cellHash(plank, 71u));
  let grain = fbm(vec2f(s.uv.x * 2.5 + tone * 9.0, h * 80.0), 72u, 3);
  let seam = smoothstep(0.0, 0.07, min(fract(board), 1.0 - fract(board)));
  let pour = fbm(s.uv * 0.7, s.seed ^ 0x73u, 4);
  let raw =
    vec3f(0.2, 0.2, 0.185)
      * (0.6 + 0.2 * tone + 0.22 * grain + 0.4 * pour)
      * (0.82 + 0.18 * seam);
  // The formwork's tie holes, plugged and stained below.
  let tie = vec2f(spaced(s.uv.x, 1.2), spaced(h - 0.3, 0.7));
  let hole = 1.0 - smoothstep(0.016, 0.026, length(tie));
  let weep =
    (1.0 - smoothstep(0.0, 0.03, abs(tie.x)))
      * smoothstep(0.0, -0.3, tie.y)
      * step(tie.y, 0.0);
  let concrete =
    raw * (1.0 - 0.75 * hole) * (1.0 - 0.3 * weep) * (1.0 - 0.45 * damp(s));

  let low = 1.0 - smoothstep(1.1, 1.104, h);
  let roller = fbm(s.uv * 20.0, 74u, 3);
  let chipped =
    step(
      0.84,
      fbm(s.uv * 4.0, s.seed ^ 0x75u, 3) + 0.22 * valueNoise(s.uv * 50.0, 76u),
    );
  let scuffed =
    1.0 - 0.4
      * smoothstep(0.5, 0.2, h)
      * fbm(vec2f(s.uv.x * 1.5, h * 30.0), 77u, 3);
  let grey = vec3f(0.11, 0.15, 0.16) * (0.9 + 0.2 * roller) * scuffed;
  let dado = mix(grey, concrete, chipped);
  let red = vec3f(0.36, 0.03, 0.02) * (0.85 + 0.3 * roller);
  let line = band(h, 1.15, 0.06) * (1.0 - chipped);

  // The floor's number, at the wall's west or north end, where no notice
  // hangs; now and then a room is sure it is some other floor.
  let roll = hashOf(s.seed, 0x78u);
  let number = select(4u, (roll >> 4u) % 10u, roll % 9u == 0u);
  let fade = smoothstep(0.3, 0.5, fbm(s.uv * 9.0, 79u, 3) + 0.25 * grain);
  let figure =
    stencilDigit(
      vec2f(markAlong(s, 0.6, 0.32), h - 1.36) / 0.32,
      number,
    ) * fade;

  let albedo =
    mix(
      mix(mix(concrete, dado, low), red, line),
      vec3f(0.025, 0.025, 0.03),
      0.85 * figure,
    );
  let wall = polished(albedo, 0.03 + 0.5 * low * (1.0 - chipped) + 0.3 * line);
  let height =
    0.5 * seam + 0.25 * grain - 1.5 * hole + low * (0.5 * roller - chipped);
  return embossed(s, wall, height, 0.004);
}

fn soffit(s: Surf) -> Material {
  // The flight above from below: long treads, short risers.
  let ramp = fract(s.uv.y / 0.3);
  let riser = smoothstep(0.76, 0.8, ramp);
  let saw = select(ramp / 0.78, (1.0 - ramp) / 0.22, ramp > 0.78);
  let off = s.p.xz - ROOM.xz * 0.5;
  let r = length(off);
  // The lamp sits on a flat pad cast into the flight.
  let pad = smoothstep(0.24, 0.4, r);
  let mottle = fbm(s.uv * 3.0, 81u, 4);
  let concrete =
    vec3f(0.21, 0.21, 0.195)
      * (0.65 + 0.5 * mottle)
      * (1.0 - 0.4 * riser * pad)
      * (1.0 - 0.55 * damp(s));
  let glass = 1.0 - smoothstep(0.15, 0.165, r);
  let bezel = band(r, 0.19, 0.045);
  let cage =
    clamp(
      band(off.x, 0.0, 0.014) + band(off.y, 0.0, 0.014) + band(r, 0.085, 0.014),
      0.0,
      1.0,
    );
  let prism = 0.75 + 0.25 * cos(r * 6.2832 / 0.022);
  let level = lampLevel(s, vec2i(0), lamps().stutter);
  let glow =
    lamps().colour * (GLARE * glass * (1.0 - 0.85 * cage) * prism * level);
  let albedo =
    mix(
      mix(concrete, vec3f(0.3, 0.32, 0.28), glass),
      vec3f(0.015),
      clamp(bezel + cage * glass, 0.0, 1.0),
    );
  return embossed(s, glowing(albedo, glow), saw * pad + 0.05 * mottle, 0.16);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return boardMarked(s);
    }
    case FLOOR, OWNED: {
      return studded(s);
    }
    case CEILING: {
      return soffit(s);
    }
    case TRIM: {
      let pour = fbm(s.uv * vec2f(6.0, 1.2), 82u, 4);
      return matte(vec3f(0.3, 0.3, 0.28) * (0.65 + 0.5 * pour));
    }
    default: {
      return stuff(s);
    }
  }
}
`,i.f,C.f,w.f,f.f,b.f,tG,h.f),t1=[[tY,Y,P,es,tC,ea,Z,G,{name:"Den",air:$,pillar:.016,dark:.1,sound:{footing:"soft",hum:0,air:.04,echo:.2},decor:[{thing:"sofa",perRoom:.8},{thing:"armchair",perRoom:.6},{thing:"tv",perRoom:.6},{thing:"bookshelf",perRoom:.5},{thing:"floor-lamp",perRoom:.4},{thing:"rug",perRoom:.3},{thing:"cardboard-box",perRoom:.2}],shader:B},eU,eF],[t$,{name:"Stairwell landing",air:(0,o.s)((0,o.L)(790541)),pillar:.035,dark:.14,sound:{footing:"concrete",hum:50,air:.3,echo:3.4},decor:[{thing:"staircase",perRoom:.35},{thing:"pipe",perRoom:.8},{thing:"fire-extinguisher",perRoom:.4},{thing:"exit-sign",perRoom:.5},{thing:"bin",perRoom:.1},{thing:"traffic-cone",perRoom:.05}],shader:{...t2,needs:[...t2.needs,(0,v.f)("stairwell",{lamp:[2.1,2.4,1.9],ambient:[.006,.008,.006],grid:1,panel:[.3,.3],stutter:.2,visibility:30,exposure:1.1,glow:.2,fringe:.006,vignette:.45,noise:.022})]}},tj,tI,{name:"Conference hotel",air:tP,pillar:.04,dark:.3,sound:{footing:"carpet",hum:60,air:.25,echo:.4},decor:[{thing:"whiteboard",perRoom:.15},{thing:"chair-stack",perRoom:.8},{thing:"potted-plant",perRoom:.6},{thing:"armchair",perRoom:.4},{thing:"mirror",perRoom:.3},{thing:"water-cooler",perRoom:.15},{thing:"curtain",perRoom:.3},{thing:"payphone",perRoom:.1},{thing:"exit-sign",perRoom:.2}],shader:tH},tc,{name:"Server floor",air:tZ,pillar:.02,dark:.4,sound:{footing:"hollow",hum:180,air:.9,echo:.5},decor:[{thing:"server-rack",perRoom:1.6},{thing:"cable-reel",perRoom:.2},{thing:"vent",perRoom:.6},{thing:"crate",perRoom:.15},{thing:"fire-extinguisher",perRoom:.3},{thing:"office-chair",perRoom:.08},{thing:"ladder",perRoom:.06},{thing:"monolith",perRoom:.02}],shader:tX},eg,eq,{name:"Normals",air:eO,pillar:.03,dark:0,sound:{footing:"tile",hum:0,air:.1,echo:1.2},decor:[{thing:"monolith",perRoom:.3},{thing:"barrel",perRoom:.4},{thing:"bench",perRoom:.3},{thing:"staircase",perRoom:.1}],shader:eM},{name:"Point cloud",air:[0,0,0],pillar:.03,dark:0,sound:{footing:"hollow",hum:0,air:.02,echo:3},decor:[{thing:"mannequin",perRoom:.4},{thing:"ladder",perRoom:.2},{thing:"chair-stack",perRoom:.3},{thing:"potted-plant",perRoom:.3},{thing:"staircase",perRoom:.1}],shader:eA}],[tV,{name:"Playground under a painted sky",air:tW,pillar:.02,dark:.03,sound:{footing:"soft",hum:0,air:.1,echo:.9},strewn:["crayon"],decor:[{thing:"slide",perRoom:.7},{thing:"balloon",perRoom:.6},{thing:"bench",perRoom:.5},{thing:"traffic-cone",perRoom:.3},{thing:"ladder",perRoom:.3},{thing:"potted-plant",perRoom:.4},{thing:"bin",perRoom:.2}],shader:tF},{name:"My house",air:j,pillar:.018,dark:.1,sound:{footing:"hollow",hum:0,air:.02,echo:.15},strewn:["crayon"],decor:[{thing:"bed",perRoom:.3},{thing:"sofa",perRoom:.3},{thing:"tv",perRoom:.3},{thing:"potted-plant",perRoom:.5},{thing:"balloon",perRoom:.4},{thing:"armchair",perRoom:.3},{thing:"bookshelf",perRoom:.2}],shader:K},{name:"Nursery, night",air:eo,pillar:.016,dark:.12,sound:{footing:"carpet",hum:0,air:.02,echo:.25},strewn:["crayon"],decor:[{thing:"bed",perRoom:.8},{thing:"wardrobe",perRoom:.5},{thing:"bookshelf",perRoom:.4},{thing:"balloon",perRoom:.3},{thing:"curtain",perRoom:.5},{thing:"window",perRoom:.4},{thing:"slide",perRoom:.08},{thing:"cardboard-box",perRoom:.3}],shader:el},t_,tg,tR,tT,tL,{name:"Grandmother’s",air:V,pillar:.016,dark:.06,sound:{footing:"carpet",hum:0,air:.03,echo:.3},strewn:["crayon"],decor:[{thing:"armchair",perRoom:1},{thing:"sofa",perRoom:.4},{thing:"floor-lamp",perRoom:.5},{thing:"tv",perRoom:.3},{thing:"wall-clock",perRoom:.4},{thing:"bookshelf",perRoom:.3},{thing:"curtain",perRoom:.5},{thing:"potted-plant",perRoom:.5}],shader:Q},{name:"Fig. 49",air:e0,pillar:.022,dark:0,sound:{footing:"hollow",hum:0,air:.02,echo:.1},decor:[{thing:"whiteboard",perRoom:.1},{thing:"desk",perRoom:.3},{thing:"bookshelf",perRoom:.3},{thing:"ladder",perRoom:.1}],shader:eJ}],[{name:"Indoor pool",air:tz,pillar:.035,dark:.04,sound:{footing:"wet",hum:50,air:.35,echo:3.4},decor:[{thing:"pool-ladder",perRoom:.6},{thing:"drain",perRoom:.5},{thing:"bench",perRoom:.3},{thing:"wet-floor-sign",perRoom:.2},{thing:"potted-plant",perRoom:.3},{thing:"wall-clock",perRoom:.15},{thing:"locker",perRoom:.2}],shader:tA},{name:"Arcade",air:tp,pillar:.025,dark:.1,sound:{footing:"carpet",hum:60,air:.15,echo:.6},decor:[{thing:"arcade-cabinet",perRoom:4.5},{thing:"cocktail-cabinet",perRoom:.35},{thing:"vending-machine",perRoom:.4},{thing:"chair-stack",perRoom:.2},{thing:"bin",perRoom:.3},{thing:"exit-sign",perRoom:.2},{thing:"payphone",perRoom:.15},{thing:"socket",perRoom:.6}],shader:tm},ty,{name:"Glow golf",air:tM,pillar:.02,dark:0,sound:{footing:"carpet",hum:60,air:.15,echo:.5},strewn:["pencil"],decor:[{thing:"traffic-cone",perRoom:.6},{thing:"barrel",perRoom:.5},{thing:"monolith",perRoom:.2},{thing:"balloon",perRoom:.4},{thing:"bench",perRoom:.3},{thing:"bin",perRoom:.2},{thing:"exit-sign",perRoom:.3}],shader:tk},td,eZ,eV,eB,{name:"Flat fields",air:em,pillar:.035,dark:0,sound:{footing:"soft",hum:0,air:0,echo:.2},decor:[{thing:"armchair",perRoom:.4},{thing:"potted-plant",perRoom:.5},{thing:"floor-lamp",perRoom:.3},{thing:"balloon",perRoom:.2}],shader:ed},tw,eE],[eK,to,tn,e_,e5,e1,te,e7,{name:"Stained section",air:ta,pillar:.02,dark:0,sound:{footing:"soft",hum:0,air:.1,echo:.2},decor:[{thing:"lab-bench",perRoom:.3},{thing:"mannequin",perRoom:.08},{thing:"mirror",perRoom:.2},{thing:"bin",perRoom:.1}],shader:tt},ts,eH],[t0,en,{name:"Incubator",air:e6,pillar:.022,dark:.1,sound:{footing:"carpet",hum:60,air:.45,echo:.3},decor:[{thing:"radiator",perRoom:.8},{thing:"tank",perRoom:.3},{thing:"bed",perRoom:.15},{thing:"pipe",perRoom:.5},{thing:"vent",perRoom:.5},{thing:"office-chair",perRoom:.2}],shader:e4},ek,{name:"Wireframe",air:[0,0,0],pillar:.03,dark:0,sound:{footing:"hollow",hum:60,air:0,echo:2.4},decor:[{thing:"monolith",perRoom:.3},{thing:"crate",perRoom:.5},{thing:"staircase",perRoom:.15},{thing:"arcade-cabinet",perRoom:.1}],shader:eC},{name:"Depth buffer",air:[0,0,0],pillar:.04,dark:0,sound:{footing:"soft",hum:0,air:.3,echo:.1},decor:[{thing:"monolith",perRoom:.4},{thing:"mannequin",perRoom:.3},{thing:"bench",perRoom:.3},{thing:"barrel",perRoom:.3},{thing:"staircase",perRoom:.1}],shader:ep},ex,eL,eN,{name:"Clear colour",air:ec,pillar:.02,dark:.15,sound:{footing:"soft",hum:0,air:0,echo:4},decor:[{thing:"bench",perRoom:.2},{thing:"balloon",perRoom:.15}],shader:eu},ee]],t3=Object.fromEntries(t1.flatMap((e,t)=>e.map((e,a)=>[1+t+t1.length*a,e])));e.s(["f",0,function(e){let t=t3[e];if(void 0===t)throw RangeError(`floor ${String(e)} has no theme`);return t}],440412),e.s([],897960)},219323,835221,733323,88803,435891,907682,762131,471651,855267,190147,521379,447916,80252,76082,905131,88671,927159,828452,527010,606631,444151,872093,e=>{"use strict";e.i(530434);var t=e.i(555249);e.i(99354);var a=e.i(303018),r=e.i(990606);let s=["wall","floor","owned","ceiling","trim","plate","handle","metal","wood","plastic","fabric","glass","screen","paper","foliage","rubber","skin","flame","held"];e.s(["f",0,s],835221);let l=[-1,0,1].flatMap(e=>[-1,0,1].map(t=>[t,e])),o=e=>{if(null===e)return 0;let{corner:t,givenThrough:a}=e;return(null===a?1:2+Number(a!==t))<<2|t},i=`
/// Where the room \`by\` rooms east and south of the point's, no farther than
/// one each way, is among the nine about it, row by row from the north-west.
fn slotOf(by: vec2i) -> u32 {
  return u32(by.y * 3 + by.x + 4);
}

/// The bit of the walls' word that the halves along a line start from, the
/// line told as standsAt is.
fn lineAt(axis: u32, line: u32) -> u32 {
  return axis * ${String(12)}u + line * ${String(6)}u;
}

/// Whether half a wall stands between two of the nine rooms: on a line
/// crossed going east (\`axis\` 0) or south (1), the room's own west or north
/// side (\`line\` 0) or its east or south one (1), \`at\` halves along it from
/// the far end of the room before the point's.
fn standsAt(s: Surf, axis: u32, line: u32, at: u32) -> bool {
  return extractBits(s.walls, lineAt(axis, line) + at, 1u) == 1u;
}

/// Which halves stand of the wall along one room's side of such a line, the
/// room \`along\` rooms along it from the point's: 1 for the first half, 2 for
/// the other, 3 for the whole wall.
fn halvesAt(s: Surf, axis: u32, line: u32, along: i32) -> u32 {
  return extractBits(s.walls, lineAt(axis, line) + 2u * u32(along + 1), 2u);
}

/// The slanted wall of the room \`by\` rooms away, 0 for none: read with the
/// functions below.
fn slantOf(s: Surf, by: vec2i) -> u32 {
  if (any(abs(by) > vec2i(1))) {
    return 0u;
  }
  let slot = slotOf(by);
  if (slot == 4u) {
    return extractBits(s.walls, ${String(24)}u, ${String(4)}u);
  }
  return extractBits(s.around, ${String(4)}u * (slot - u32(slot > 4u)), ${String(4)}u);
}

/// No corner of a square: the number after its corners'.
const NO_CORNER = 4u;

/// The corner of the room \`by\` rooms away that a slanted wall runs across, by
/// the numbers cornerToward gives them, NO_CORNER for a room with none.
fn cutCorner(s: Surf, by: vec2i) -> u32 {
  let slant = slantOf(s, by);
  return select(slant & 3u, NO_CORNER, slant == 0u);
}

/// Whether a slanted wall runs across corner \`corner\` of the room \`by\`
/// rooms away.
fn isCutAt(s: Surf, by: vec2i, corner: u32) -> bool {
  return cutCorner(s, by) == corner;
}

/// Whether the floor behind the slanted wall of the room \`by\` rooms away is a
/// neighbour's, the one through that room's side givenThrough.
fn isGiven(s: Surf, by: vec2i) -> bool {
  return slantOf(s, by) >> ${String(2)}u >= ${String(2)}u;
}

fn givenThrough(s: Surf, by: vec2i) -> u32 {
  let slant = slantOf(s, by);
  return (slant + ((slant >> ${String(2)}u) - ${String(2)}u)) & 3u;
}
`;e.s(["A",0,i,"r",0,l,"t",0,function({standsEast:e,standsSouth:t,slant:a}){let r=o(a(0,0))<<24;for(let a of[0,1])for(let s of[0,1,2])for(let l of[0,1]){let o=6*a+2*s+l;e(a-1,s-1,l)&&(r|=1<<o),t(s-1,a-1,l)&&(r|=1<<12+o)}let s=0;for(let[e,[t,r]]of l.filter(([e,t])=>0!==e||0!==t).entries())s|=o(a(t,r))<<4*e;return{wallBits:r>>>0,slantBits:s>>>0}}],733323);let n=l.length,f=n+1,u=`
/// 1 where the lamps of the room \`by\` rooms east and south of the point's
/// work, 0 where they have failed or it is not one of the nine about it.
fn litAt(s: Surf, by: vec2i) -> f32 {
  if (any(abs(by) > vec2i(1))) {
    return 0.0;
  }
  return f32(extractBits(s.flags, slotOf(by), 1u));
}

/// Whether the room is a restroom.
fn inRestroom(s: Surf) -> bool {
  return extractBits(s.flags, ${String(n)}u, 1u) == 1u;
}

/// Which of its schemes a restroom is in.
fn schemeOf(s: Surf) -> u32 {
  return extractBits(s.flags, ${String(f)}u, 4u);
}
`;e.s(["y",0,u,"v",0,function({isLit:e,scheme:t}){let a=null===t?0:1<<n|t<<f;for(let[t,[r,s]]of l.entries())e(r,s)&&(a|=1<<t);return a}],88803);let c=s.map((e,t)=>`const ${e.toUpperCase()}: u32 = ${String(t)}u;`).join("\n"),h=(0,t.K)("core",`
${c}

/// A room from its floor to its ceiling, in metres: x east, y up, z south.
const ROOM = vec3f(${r.G.toFixed(1)}, ${(r.G*r.F).toFixed(3)}, ${r.G.toFixed(1)});

/// Metres from a wall's west or north end to where a doorway in it may be cut,
/// and to where that cut ends. It is the same span on every wall, so what
/// clears it on all of them clears every door.
const DOORWAY_AT = ${(r.G*a.z.from).toFixed(4)};
const DOORWAY_TO = ${(r.G*a.z.to).toFixed(4)};

/// The middle of something \`half\` a width across, hung a \`share\` 0..1 of
/// the way along its wall from \`first\` metres to the last spot clear of a
/// doorway.
fn shortOfDoorway(first: f32, half: f32, share: f32) -> f32 {
  return mix(first, DOORWAY_AT - 0.1 - half, share);
}

/// The point being shaded, in its own room's terms.
struct Surf {
  /// One of the surface constants above.
  kind: u32,
  /// Metres from the north-west floor corner of the square of the floor the
  /// point is in, a room's side each way: x east, y up, z south.
  p: vec3f,
  /// How many rooms east and south of the point's room that square is: none,
  /// or one through a side, where the room's floor goes on into a corner of the
  /// room beside, up to its slanted wall.
  square: vec2i,
  /// Metres across the face: (east, south) on a floor or ceiling, (along, up)
  /// on anything upright. It runs on through neighbouring rooms, so a pattern
  /// drawn in it has no seam at a doorway.
  uv: vec2f,
  normal: vec3f,
  /// The room's own word: what its stains, wear and timing grow from.
  seed: u32,
  /// Read with litAt, inRestroom and schemeOf.
  flags: u32,
  /// Where walls stand about the room, read with standsAt, halvesAt and
  /// slantOf.
  walls: u32,
  around: u32,
  /// The square's column and row on its floor, each modulo 64.
  cell: vec2u,
  /// The face's tint, linear; black where it has none.
  paint: vec3f,
  /// From the eye to the point, unit length, and how far that is in metres.
  view: vec3f,
  far: f32,
  /// The framebuffer pixel, and the same as a 0..1 share of the screen.
  pixel: vec2f,
  screen: vec2f,
  /// Seconds into the hour of the clock every viewer shares, and which hour.
  time: f32,
  hour: u32,
  /// Whether a player's drawing hangs in the room, whose lamps then go out
  /// with its cries alone and never stutter by themselves; and the share of
  /// their light it leaves them, 1 where none hangs.
  haunted: bool,
  power: f32,
};

/// The point in the frame of the room that lights it.
fn inRoom(s: Surf) -> vec3f {
  return s.p + vec3f(f32(s.square.x), 0.0, f32(s.square.y)) * ROOM.x;
}

/// Metres from the point to its square's sides: east, south, west, north.
fn toSides(s: Surf) -> vec4f {
  return vec4f(ROOM.x - s.p.x, ROOM.z - s.p.z, s.p.x, s.p.z);
}

/// The corner of a square that lies \`way\` from its middle: 0 south-east, 1
/// south-west, 2 north-west, 3 north-east.
fn cornerToward(way: vec2f) -> u32 {
  let east = way.x > 0.0;
  return select(select(2u, 3u, east), select(1u, 0u, east), way.y > 0.0);
}

/// Which way corner \`corner\` lies from its square's middle, 1 or -1 east and south.
fn wayToward(corner: u32) -> vec2i {
  let east = corner == 0u || corner == 3u;
  return vec2i(select(-1, 1, east), select(-1, 1, corner < 2u));
}

/// Which way side \`side\` of a square lies from its middle: 0 east, 1 south, 2
/// west, 3 north. Corner \`corner\` is between side \`corner\` and the next.
fn wayOut(side: u32) -> vec2i {
  let out = select(-1, 1, side < 2u);
  return select(vec2i(out, 0), vec2i(0, out), (side & 1u) == 1u);
}

/// Whether an upright point is on a slanted wall, one that runs from the
/// middle of one side of its square to the middle of the next.
fn isSlanted(s: Surf) -> bool {
  return s.kind == WALL && abs(abs(s.normal.x) - abs(s.normal.z)) < 0.2;
}

/// How long a slanted wall is counted: three quarters of a room's side, where
/// it is really its half times the square root of 2, so that a panel or a tile
/// that fits half a side a whole number of times fits it too, squeezed a
/// sixteenth.
const SLANT_LONG = 0.75 * ROOM.x;

/// Metres along the slanted wall across corner \`corner\` of a square, from
/// its middle eastward, to the point of the square \`at\`.
fn alongSlant(at: vec2f, corner: u32) -> f32 {
  let east = select(at.x + at.y - ROOM.x, at.x - at.y, (corner & 1u) == 0u);
  return SLANT_LONG / ROOM.x * east;
}

/// The wall an upright point is on, by number: the side of the room it closes,
/// or, slanted, 4 and the corner of the room it runs across.
fn wallOf(s: Surf) -> u32 {
  if (isSlanted(s)) {
    return 4u + cornerToward(-s.normal.xz);
  }
  if (abs(s.normal.x) > abs(s.normal.z)) {
    return select(0u, 2u, s.normal.x > 0.0);
  }
  return select(1u, 3u, s.normal.z > 0.0);
}

/// Metres along an upright face from its square's west or north end. A
/// slanted wall is counted from where a straight one with the same middle
/// would start.
fn alongWall(s: Surf) -> f32 {
  if (isSlanted(s)) {
    return 0.5 * ROOM.x + alongSlant(s.p.xz, wallOf(s));
  }
  return select(s.p.x, s.p.z, abs(s.normal.x) > abs(s.normal.z));
}

/// From where to where, by alongWall, the wall an upright point is on goes:
/// all of its room's side, the half of it that stands, or a slanted one's
/// length.
fn wallSpan(s: Surf) -> vec2f {
  let middle = 0.5 * ROOM.x;
  let wall = wallOf(s);
  if (wall >= 4u) {
    return middle + vec2f(-0.5, 0.5) * SLANT_LONG;
  }
  let first = standsAt(s, wall & 1u, u32(wall < 2u), 2u);
  let second = standsAt(s, wall & 1u, u32(wall < 2u), 3u);
  return
    vec2f(
      select(0.0, middle, second && !first),
      select(ROOM.x, middle, first && !second),
    );
}

/// Whether something \`half\` a width across fits on the wall an upright point
/// is on, hung with its middle \`at\` metres along it by alongWall.
fn fitsWall(s: Surf, at: f32, half: f32) -> bool {
  // A centimetre's slack keeps what ends at a corner from rounding past it.
  let span = wallSpan(s) + vec2f(-0.01, 0.01);
  return at - half >= span.x && at + half <= span.y;
}

/// Metres along its wall from the point to the nearer of two things hung
/// \`inset\` metres from either end of it, or to the one in the middle of a
/// slanted wall.
fn fromPair(s: Surf, inset: f32) -> f32 {
  let along = alongWall(s);
  if (isSlanted(s)) {
    return along - 0.5 * ROOM.x;
  }
  return min(along, ROOM.x - along) - inset;
}

/// What a surface is: its colour, the light it gives off, how polished it
/// is, 0 (chalk) to 1 (a mirror), and its relief — what is added to the
/// face's normal before it is lit, zero for a flat face.
struct Material {
  albedo: vec3f,
  emission: vec3f,
  gloss: f32,
  relief: vec3f,
};

fn matte(albedo: vec3f) -> Material {
  return Material(albedo, vec3f(0.0), 0.0, vec3f(0.0));
}

fn polished(albedo: vec3f, gloss: f32) -> Material {
  return Material(albedo, vec3f(0.0), gloss, vec3f(0.0));
}

fn glowing(albedo: vec3f, emission: vec3f) -> Material {
  return Material(albedo, emission, 0.0, vec3f(0.0));
}

/// \`m\` with relief: \`height\` is the surface's height at the point in any
/// unit, and \`depth\` how many metres one unit of it stands proud. It
/// flattens with distance, where its grain is finer than a pixel.
fn embossed(s: Surf, m: Material, height: f32, depth: f32) -> Material {
  // A pixel past the face's edge may be taken for another square's.
  let at = inRoom(s);
  let dpx = dpdx(at);
  let dpy = dpdy(at);
  let r1 = cross(dpy, s.normal);
  let r2 = cross(s.normal, dpx);
  let det = dot(dpx, r1);
  let slope = (dpdx(height) * r1 + dpdy(height) * r2) * depth;
  let near = 1.0 / (1.0 + s.far * s.far / 150.0);
  let relief = -slope * sign(det) * near / max(abs(det), 1e-9);
  return Material(m.albedo, m.emission, m.gloss, m.relief + clamp(relief, vec3f(-2.0), vec3f(2.0)));
}

/// \`uv\` within its cell of a lattice of \`size\`, from the cell's middle.
fn repeated(uv: vec2f, size: vec2f) -> vec2f {
  return (fract(uv / size) - 0.5) * size;
}

/// \`x\` within its interval of a row of them \`size\` long, from the middle.
fn spaced(x: f32, size: f32) -> f32 {
  return (fract(x / size) - 0.5) * size;
}

/// 0 where the point's cell, on a row of them \`size\` long along its wall's
/// \`uv.x\`, overlaps the span a doorway may be cut in or runs past an end of
/// the wall; 1 elsewhere. A row whose \`size\` divides the room's has the same
/// cells counted from either end of the wall.
fn uncut(s: Surf, size: f32) -> f32 {
  let start = alongWall(s) - fract(s.uv.x / size) * size;
  let end = start + size;
  let doorway = start < DOORWAY_TO && end > DOORWAY_AT && !isSlanted(s);
  let fits = fitsWall(s, start + 0.5 * size, 0.5 * size);
  return f32(fits && !doorway);
}

/// What a point mirroring its surroundings leaves for the frame to finish:
/// the share of what lies along its reflection it shows, the plane it
/// reflects off, how many metres the reflection blurs per metre it runs, and
/// \`fallback\`, the lamps' light it shows where the frame cannot see along
/// the reflection.
struct Mirror {
  strength: f32,
  normal: vec3f,
  blur: f32,
  fallback: vec3f,
};

/// The mirror of the point being shaded, none until its light says so; the
/// stage hands it on beside the point's light, and what dims that light on
/// its way to the eye dims \`strength\` with it.
var<private> mirroring: Mirror;

/// The pixel a floor's lens is asked for.
struct Lens {
  /// Its place on the screen, 0 to 1 from the top left, and in pixels.
  uv: vec2f,
  pixel: vec2f,
  /// The screen's size in pixels.
  size: vec2f,
  /// The shared clock, as a Surf has it.
  time: f32,
  hour: u32,
  /// How absorbed the player is by a game before them, 0 to 1: a lens may
  /// fade for an eye that has stopped noticing it.
  absorbed: f32,
};

// The stage supplies what a lens looks at:
//   fn sceneAt(uv: vec2f) -> vec4f   the lit scene there, and in \`a\` how many
//                                    metres off it is
//   fn glowAt(uv: vec2f) -> vec3f    the scene's bright parts, spread wide

${i}
${u}
`);e.s(["f",0,h],219323);var d=e.i(942815);let m=(0,t.K)("flashes",`const FLASH_EVERY = ${(0,t.W)(.5)};`);e.s(["B",0,m,"I",0,.5],435891);let p=(0,t.K)("cube/entities/theme/kit/lib/faltering",`
/// How many flashes one light may have in an hour of the shared clock.
const HOUR_FLASHES = u32(3600.0 / FLASH_EVERY);

/// 1 while the light rolled from \`word\` fails, 0 while it does not, at an
/// instant of the shared clock: \`often\` is the share of the times it could
/// fail that it does, and it could once in FLASH_EVERY seconds.
fn faltering(seconds: f32, hour: u32, word: u32, often: f32) -> f32 {
  let fit = hashOf(word, u32(seconds / FLASH_EVERY) + hour * HOUR_FLASHES);
  let lasts = mix(0.08, 0.3, unitOf(fit));
  let starts = (FLASH_EVERY - lasts) * unitOf(hashOf(fit, 2u));
  let since = fract(seconds / FLASH_EVERY) * FLASH_EVERY - starts;
  let fails = unitOf(hashOf(fit, 1u)) < often;
  return select(0.0, 1.0, fails && since >= 0.0 && since < lasts);
}
`,m,d.f);e.s(["f",0,p],907682);let v=(0,t.K)("cube/entities/theme/kit/lib/finish",`
/// 1 within \`width\` metres centred on \`at\`, 0 outside.
fn band(x: f32, at: f32, width: f32) -> f32 {
  return 1.0 - smoothstep(width * 0.5, width * 0.5 + 0.004, abs(x - at));
}

/// Painted plaster: the room's own mottling under a fine roller texture.
fn plaster(s: Surf, colour: vec3f) -> vec3f {
  let mottle = fbm(s.uv * 0.8, s.seed, 4);
  let roller = valueNoise(s.uv * 55.0, 3u);
  return colour * (0.88 + 0.16 * mottle + 0.04 * roller);
}

/// Square tiles \`size\` across with \`joint\` metres between them: x is 1 on a
/// tile and 0 in a joint, y the tile's own random number in [0, 1).
fn tiling(uv: vec2f, size: f32, joint: f32, salt: u32) -> vec2f {
  let at = uv / size;
  let f = fract(at);
  let edge = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)) * size;
  return
    vec2f(
      smoothstep(joint * 0.5, joint * 0.5 + 0.003, edge),
      unitOf(cellHash(vec2i(floor(at)), salt)),
    );
}

/// Carpet: pile too fine to count, worn in paths that cross rooms.
fn carpet(s: Surf, colour: vec3f) -> vec3f {
  let pile = valueNoise(s.uv * 240.0, 11u);
  let wear = fbm(s.uv * 0.45, 5u, 3);
  return colour * (0.76 + 0.3 * pile) * (0.82 + 0.3 * wear);
}

/// Damp, 0 to 1: on a wall it runs down from the ceiling in the room's own
/// streaks; on a ceiling it pools in blots.
fn damp(s: Surf) -> f32 {
  if (abs(s.normal.y) > 0.5) {
    return smoothstep(0.62, 0.8, fbm(s.uv * 0.9, s.seed ^ 0x51u, 4));
  }
  let streak = fbm(vec2f(s.uv.x * 3.0, s.uv.y * 0.25), s.seed ^ 0x52u, 3);
  let fall = smoothstep(ROOM.y - 1.6, ROOM.y, s.p.y);
  return smoothstep(0.55, 0.75, streak) * fall;
}
`,h,d.f);e.s(["f",0,v],762131);let g=(0,t.K)("cube/entities/theme/kit/lib/scene",`
@group(1) @binding(2) var sceneTexture: texture_2d<f32>;
@group(1) @binding(3) var glowTexture: texture_2d<f32>;
@group(1) @binding(4) var lensSampler: sampler;

fn sceneAt(uv: vec2f) -> vec4f {
  return textureSampleLevel(sceneTexture, lensSampler, uv, 0.0);
}

fn glowAt(uv: vec2f) -> vec3f {
  return textureSampleLevel(glowTexture, lensSampler, uv, 0.0).rgb;
}
`);e.s(["f",0,g],471651);let b=(0,t.K)("cube/entities/theme/kit/lib/grade",`
/// The colour seen through air of colour \`air\` that swallows a thing
/// \`reach\` metres off by about two thirds, and the point's mirror dimmed
/// as its light is.
fn haze(colour: vec3f, s: Surf, air: vec3f, reach: f32) -> vec3f {
  let through = exp(-s.far / reach);
  mirroring.strength *= through;
  return mix(air, colour, through);
}

/// The film's curve: scene light \`x\`, none of it negative, to the share of
/// white it prints, past 1 for the brightest.
fn filmic(x: vec3f) -> vec3f {
  return (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
}

/// Scene light to display colour: a filmic shoulder, then the display's gamma.
fn tonemap(colour: vec3f) -> vec3f {
  let mapped = filmic(max(colour, vec3f(0.0)));
  return pow(clamp(mapped, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
}

/// The scene as a glass lens takes it: the frame plus \`glow\` of its bright
/// parts' spread, its red and blue pulled \`fringe\` of the way apart toward
/// the corners.
fn through(l: Lens, glow: f32, fringe: f32) -> vec3f {
  let off = (l.uv - 0.5) * fringe * dot(l.uv - 0.5, l.uv - 0.5) * 4.0;
  let scene =
    vec3f(sceneAt(l.uv + off).r, sceneAt(l.uv).g, sceneAt(l.uv - off).b);
  return scene + glowAt(l.uv) * glow;
}

/// Film grain in [-1, 1], new 24 times a second.
fn grain(l: Lens) -> f32 {
  let frame = u32(l.time * 24.0);
  let word = hashOf(hashOf(u32(l.pixel.x), u32(l.pixel.y)), frame);
  return unitOf(word) * 2.0 - 1.0;
}

/// 1 in the middle of the screen, falling to \`1 - depth\` in its corners.
fn vignette(l: Lens, depth: f32) -> f32 {
  return 1.0 - depth * smoothstep(0.25, 0.75, length(l.uv - 0.5));
}
`,h,d.f,g);e.s(["f",0,b],855267);let w=(0,t.K)("cube/entities/theme/kit/lib/honeycomb",`
/// How far apart a unit-wide honeycomb's rows lie: √3/2.
const HEX_ROW = 0.8660254;

/// A honeycomb of cells one unit apart: xy is the point's offset from the
/// nearest cell's middle, zw that middle.
fn honeycomb(p: vec2f) -> vec4f {
  let pitch = vec2f(1.0, 2.0 * HEX_ROW);
  let a = repeated(p, pitch);
  let shifted = p - pitch * 0.5;
  let b = repeated(shifted, pitch);
  let off = select(b, a, dot(a, a) < dot(b, b));
  return vec4f(off, p - off);
}
`,h);e.s(["f",0,w],190147);let x=(0,t.K)("cube/entities/theme/kit/lib/light-ways",`
/// Every way open to a square.
const ALL_WAYS = 0xffu;

/// The slanted wall that \`at\`, a point of the square \`by\` rooms from the
/// point's room, is past, by its corner; NO_CORNER past none. \`at\` is in that
/// square's own frame.
fn pastSlant(s: Surf, by: vec2i, at: vec2f) -> u32 {
  let off = at - 0.5 * ROOM.xz;
  let corner = cornerToward(off);
  let isCut = isCutAt(s, by, corner);
  let isPast = abs(off.x) + abs(off.y) > 0.5 * ROOM.x;
  return select(NO_CORNER, corner, isCut && isPast);
}

/// Which halves of one side of a square lie past the slanted wall across its
/// corner \`corner\`, as halvesAt tells them: the side \`out\`, 1 or -1, along
/// \`axis\` from its middle.
fn halvesPast(corner: u32, axis: u32, out: i32) -> u32 {
  let toward = wayToward(corner);
  let half = select(1u, 2u, toward[1u - axis] > 0);
  return select(0u, half, corner != NO_CORNER && toward[axis] == out);
}

/// The ways that cross the line met going along \`axis\` by one of \`halves\`, a
/// bit for each of the four that two lines of two halves make, as wayAlong
/// numbers them.
fn waysBy(halves: u32, axis: u32) -> u32 {
  return
    select(
      ((halves & 1u) * 3u) | ((halves >> 1u) * 12u),
      halves * 5u,
      axis == 1u,
    );
}

/// Which ways are open from the point to the square \`by\` rooms from its room,
/// a bit for each as wayAlong numbers them: x to what is before that square's
/// slanted wall, y to what is past it.
fn waysTo(s: Surf, by: vec2i) -> vec2u {
  let steps = by - s.square;
  if (any(abs(steps) > vec2i(1))) {
    return vec2u(0u);
  }
  // A point in a square that is not its room's is past that one's slanted wall.
  let isPast = any(s.square != vec2i(0));
  if (all(steps == vec2i(0))) {
    return select(vec2u(ALL_WAYS, 0u), vec2u(0u, ALL_WAYS), isPast);
  }
  let lines = vec2u(max(s.square, by));
  let own = cutCorner(s, s.square);
  let into = cutCorner(s, by);
  let isAcross = all(steps != vec2i(0));
  var open = 0u;
  var past = 0u;
  for (var first = 0u; first < 2u; first++) {
    if (steps[first] == 0) {
      continue;
    }
    let second = 1u - first;
    let leaving = halvesPast(own, first, steps[first]);
    var shut =
      waysBy(
        halvesAt(s, first, lines[first], s.square[second]) | select(
          leaving,
          ~leaving & 3u,
          isPast,
        ),
        first,
      );
    var last = first;
    if (isAcross) {
      // Through the square beside, in by one side and out by the next, on one
      // side of its slanted wall all the way.
      last = second;
      var between = s.square;
      between[first] = by[first];
      let cut = cutCorner(s, between);
      shut |=
        waysBy(halvesAt(s, second, lines[second], by[first]), second) | (waysBy(
          halvesPast(cut, first, -steps[first]),
          first,
        ) ^ waysBy(halvesPast(cut, second, steps[second]), second));
    }
    let ways = ~shut & 15u;
    let theirs = waysBy(halvesPast(into, last, -steps[last]), last);
    // Beside the point's square, one line is crossed and none is first.
    let place = select(0x11u, 1u << (4u * first), isAcross);
    open |= (ways & ~theirs) * place;
    past |= (ways & theirs) * place;
  }
  return vec2u(open, past);
}

/// How far east and south of the point lie the lines that a way from it to the
/// square \`by\` rooms from its room crosses.
fn toLines(s: Surf, by: vec2i) -> vec2f {
  return vec2f(max(s.square, by)) * ROOM.xz - inRoom(s).xz;
}

/// The number of the way from the point, \`start\` in its room's frame, to a
/// place \`to\` east and south of it, across the lines \`lines\` from it: by which
/// half it crosses each, and which it crosses first.
fn wayAlong(start: vec2f, lines: vec2f, to: vec2f) -> u32 {
  let crossed = lines / to;
  let at = start.yx + to.yx * crossed;
  let halves =
    vec2u(
      clamp(vec2i(floor(at * (2.0 / ROOM.x))) + 2, vec2i(0), vec2i(5)),
    ) & vec2u(1u);
  return select(0u, 4u, crossed.y < crossed.x) | (halves.x << 1u) | halves.y;
}

/// Whether the way that wayAlong numbers is one of \`ways\`.
fn isOpen(ways: u32, start: vec2f, lines: vec2f, to: vec2f) -> bool {
  return extractBits(ways, wayAlong(start, lines, to), 1u) == 1u;
}

/// Whether no wall stands between the point and a place under the same
/// ceiling: \`to\` east and south of the point, in the square \`by\` rooms from
/// its room, past that square's slanted wall \`past\`.
fn reaches(s: Surf, by: vec2i, to: vec2f, past: u32) -> bool {
  let ways = waysTo(s, by);
  let open = select(ways.y, ways.x, past == NO_CORNER);
  return isOpen(open, inRoom(s).xz, toLines(s, by), to);
}
`,h);e.s(["f",0,x],521379);let y=(0,t.K)("cube/entities/theme/kit/lib/walls",`
/// Farther than any wall of the room, where there is none.
const NO_WALL = 9.0;

/// Whether a slanted wall runs across corner \`corner\` of the point's square,
/// with the point before it.
fn slantStands(s: Surf, corner: u32) -> bool {
  return isCutAt(s, s.square, corner);
}

/// The corner of a square at an end of its side \`side\`: the north or west one
/// (\`end\` 0), or the other (1).
fn cornerAt(side: u32, end: u32) -> u32 {
  let along = f32(end) - 0.5;
  let across = select(-0.5, 0.5, side < 2u);
  let runsEast = (side & 1u) == 1u;
  return
    cornerToward(select(vec2f(across, along), vec2f(along, across), runsEast));
}

/// Whether half of the wall on side \`side\` of the point's room stands before
/// the point, not behind a slanted one: the half at its north or west end
/// (\`end\` 0), or the other (1).
fn halfStands(s: Surf, side: u32, end: u32) -> bool {
  if (any(s.square != vec2i(0))) {
    return false;
  }
  return
    !slantStands(s, cornerAt(side, end)) && standsAt(
      s,
      side & 1u,
      u32(side < 2u),
      2u + end,
    );
}

/// Metres from the point to the slanted wall across corner \`corner\` of the
/// square \`by\` rooms from its room, or to its line where the squares beside
/// that one take it on.
fn toSlant(s: Surf, by: vec2i, corner: u32) -> f32 {
  let way = wayToward(corner);
  let off = inRoom(s).xz - (vec2f(by) + 0.5) * ROOM.xz;
  let root = sqrt(0.5);
  let away = (0.5 * ROOM.x - dot(off, vec2f(way))) * root;
  let along = dot(off, vec2f(vec2i(-way.y, way.x))) * root;
  // It ends on side \`corner\` and on the one after it: at each, a slanted wall
  // across the facing corner of the square beyond goes on in line with it.
  let goesEast = ((corner & 1u) == 0u) == (along < 0.0);
  let beyond = by + select(vec2i(0, way.y), vec2i(way.x, 0), goesEast);
  if (isCutAt(s, beyond, corner ^ 2u)) {
    return abs(away);
  }
  return length(vec2f(away, max(abs(along) - 0.5 * ROOM.x * root, 0.0)));
}

/// Metres from the point to side \`side\` of its square, or to the end of what is
/// kept of it: its half at the north or west end (\`first\`), the other
/// (\`second\`), or both.
fn toHalves(s: Surf, side: u32, first: bool, second: bool) -> f32 {
  let along = select(s.p.z, s.p.x, (side & 1u) == 1u);
  let middle = 0.5 * ROOM.x;
  let nearest =
    clamp(along, select(middle, 0.0, first), select(middle, ROOM.x, second));
  let away = toSides(s);
  return length(vec2f(away[side], along - nearest));
}

/// Metres from the point to the nearest wall before it that a face turned to
/// \`facing\`, east and south, does not run along: x to a straight one, y to a
/// slanted one, NO_WALL for none. A face turned to neither, as a floor is,
/// runs along no wall.
fn toWalls(s: Surf, facing: vec2f) -> vec2f {
  var near = vec2f(NO_WALL);
  let cut = cutCorner(s, s.square);
  let isOwn = all(s.square == vec2i(0));
  for (var side = 0u; side < 4u && isOwn; side++) {
    let halves = halvesAt(s, side & 1u, u32(side < 2u), 0);
    // A slanted wall's face has 0.71 of each, and runs along no straight one.
    if
      (halves == 0u || abs(
        select(facing.x, facing.y, (side & 1u) == 1u),
      ) > 0.72)
    {
      continue;
    }
    let first = (halves & 1u) != 0u && cornerAt(side, 0u) != cut;
    let second = (halves & 2u) != 0u && cornerAt(side, 1u) != cut;
    if (first || second) {
      near.x = min(near.x, toHalves(s, side, first, second));
    }
  }
  if (cut != NO_CORNER && abs(dot(facing, vec2f(wayToward(cut)))) < 1.2) {
    near.y = toSlant(s, s.square, cut);
  }
  return near;
}

/// Metres from a floor's or a ceiling's point to the nearest wall it runs up
/// to, NO_WALL in a room with none.
fn toNearestWall(s: Surf) -> f32 {
  let near = toWalls(s, vec2f(0.0));
  return min(near.x, near.y);
}

/// Metres from the point to the nearest edge of its square, wall or not.
fn toEdge(s: Surf) -> f32 {
  let away = toSides(s);
  return min(min(away.x, away.y), min(away.z, away.w));
}

/// Metres from the point to the nearest edge of its square, wall or not, a
/// slanted wall across it among them.
fn toNearestSide(s: Surf) -> f32 {
  return min(toEdge(s), toWalls(s, vec2f(0.0)).y);
}

/// Metres from a floor's or a ceiling's point to the nearest wall that ends on
/// an edge of its room from the rooms beside: one that stops at a corner, or a
/// slanted one where the half that hid it is gone.
fn toWallBeside(s: Surf) -> f32 {
  if (any(s.square != vec2i(0))) {
    return NO_WALL;
  }
  let corner = cornerToward(s.p.xz - 0.5 * ROOM.xz);
  let way = wayToward(corner);
  let line = vec2u(way > vec2i(0));
  let past = select(vec2u(1u), vec2u(4u), way > vec2i(0));
  let within = select(vec2u(2u), vec2u(3u), way > vec2i(0));
  let edges = vec2f(line) * ROOM.xz;
  var near = NO_WALL;
  if (standsAt(s, 0u, line.x, past.y) || standsAt(s, 1u, line.y, past.x)) {
    near = length(s.p.xz - edges);
  }
  if (s.around == 0u) {
    return near;
  }
  for (var axis = 0u; axis < 2u; axis++) {
    if (standsAt(s, axis, line[axis], within[1u - axis])) {
      continue;
    }
    var beside = vec2i(0);
    beside[axis] = way[axis];
    var facing = way;
    facing[axis] = -way[axis];
    let theirs = cornerToward(vec2f(facing));
    if (isCutAt(s, beside, theirs)) {
      near = min(near, toSlant(s, beside, theirs));
    }
  }
  return near;
}
`,h);e.s(["f",0,y],447916);let k=(0,t.K)("cube/entities/theme/kit/lib/light",`
/// A floor's lamps: a square grid of panels in each room's ceiling.
struct Lamps {
  /// Their colour times their strength.
  colour: vec3f,
  /// The light left with every lamp off.
  ambient: vec3f,
  /// Panels along each side of the ceiling, and one panel's size in metres.
  grid: i32,
  size: vec2f,
  /// The share of rooms whose lamps stutter: lit ones dip, failed ones try
  /// to start.
  stutter: f32,
}

/// How long a stuttering room's spells are, in seconds, and how many an hour
/// has.
const SPELL_SECONDS = 4u;
const HOUR_SPELLS = 3600u / SPELL_SECONDS;

/// The column and row on its floor, each modulo 64, of the room \`by\` rooms
/// east and south of the point's.
fn placeOf(s: Surf, by: vec2i) -> vec2u {
  return vec2u(vec2i(s.cell) - s.square + by) & vec2u(63u);
}

/// The lamps of the room \`by\` rooms east and south of the point's right
/// now, 0 to 1. A stuttering room's fits come in spells on the shared clock,
/// so two viewers see the same flash, and are rolled from its place on the
/// floor, so every room around it sees them too.
fn lampLevel(s: Surf, by: vec2i, stutter: f32) -> f32 {
  let lit = litAt(s, by);
  let place = placeOf(s, by);
  let word = hashOf(place.x | (place.y << 8u), 0x1au);
  if (unitOf(word) >= stutter) {
    return lit;
  }
  let spell = u32(s.time) / SPELL_SECONDS + s.hour * HOUR_SPELLS;
  if (unitOf(hashOf(word ^ 0x77u, spell)) >= 0.35) {
    return lit;
  }
  return mix(lit, 0.75 - 0.6 * lit, faltering(s.time, s.hour, word, 0.8));
}

/// The room whose lamps hang in the square \`by\` rooms away, past its slanted
/// wall \`past\`: that square's own, or, past one, the room it gave the floor to.
fn ownerOf(s: Surf, by: vec2i, past: u32) -> vec2i {
  let isTheirs = past != NO_CORNER && isGiven(s, by);
  return select(by, by + wayOut(givenThrough(s, by)), isTheirs);
}

/// Whether the lamp panel nearest \`at\`, a ceiling point of the square \`by\`
/// rooms away, hangs there at all: none does where a slanted wall would cut
/// it. \`at\` is in that square's own frame.
fn hangs(s: Surf, by: vec2i, at: vec2f, grid: i32, size: vec2f) -> bool {
  let pitch = ROOM.xz / f32(grid);
  let off = (floor(at / pitch) + 0.5) * pitch - 0.5 * ROOM.xz;
  let isCut = isCutAt(s, by, cornerToward(off));
  // Both a slanted wall and the corner of a panel run at 45 degrees to it.
  let away = abs(abs(off.x) + abs(off.y) - 0.5 * ROOM.x);
  return !isCut || away > 0.5 * (size.x + size.y) + 0.1;
}

/// 1 on a lamp panel at a ceiling point, 0 off it, for \`grid\` panels a side,
/// each \`size\` metres.
fn lampMask(s: Surf, grid: i32, size: vec2f) -> f32 {
  if (!hangs(s, s.square, s.p.xz, grid, size)) {
    return 0.0;
  }
  return 1.0 - smoothstep(0.0, 0.03, panelEdge(s.p.xz, grid, size));
}

/// \`lampMask\` blurred \`soft\` metres across, as a floor short of glass
/// mirrors it: the panel spreads into a dimmer glow holding the light it
/// had, as the frame's own blur of a panel it shows does, so the two agree
/// where one gives way to the other.
fn lampBlur(at: vec2f, grid: i32, size: vec2f, soft: f32) -> f32 {
  let half = 0.5 * max(soft, 0.03);
  let spread = size / (size + vec2f(soft));
  return
    (1.0 - smoothstep(-half, half, panelEdge(at, grid, size)))
      * spread.x
      * spread.y;
}

/// How far ceiling point \`at\` lies outside the nearest of \`grid\` panels a
/// side, each \`size\` metres: negative inside one.
fn panelEdge(at: vec2f, grid: i32, size: vec2f) -> f32 {
  let pitch = ROOM.xz / f32(grid);
  let off = repeated(at, pitch);
  let edge = abs(off) - size * 0.5;
  return max(edge.x, edge.y);
}

/// How much light a point takes from the lamps of its room and of the
/// eight around it: x what it scatters, y what it throws back at the eye as
/// a highlight, z what hangs in the air about it whichever way it faces and
/// however high it is. A lamp's light dies out a room's side away, so a point
/// on an open edge takes the same from the rooms either side of it.
fn lampReach(s: Surf, normal: vec3f, gloss: f32, lamps: Lamps) -> vec3f {
  let at = inRoom(s);
  let pitch = ROOM.xz / f32(lamps.grid);
  let power = mix(6.0, 600.0, gloss * gloss);
  // A polished floor mirrors the panels themselves, which is its highlight.
  let glinting = gloss > 0.0 && s.normal.y <= 0.9;
  var sum = vec3f(0.0);
  for (var south = -1; south <= 1; south++) {
    for (var east = -1; east <= 1; east++) {
      let by = vec2i(east, south);
      // The nearest any lamp of the square could hang to the point.
      let off = abs(at.xz - (vec2f(by) + 0.5) * ROOM.xz);
      let nearest = max(off - 0.5 * (ROOM.xz - pitch), vec2f(0.0));
      if (dot(nearest, nearest) >= ROOM.x * ROOM.x) {
        continue;
      }
      let ways = waysTo(s, by);
      if (all(ways == vec2u(0u))) {
        continue;
      }
      let cut = cutCorner(s, by);
      let isCut = cut != NO_CORNER;
      let own = lampLevel(s, by, lamps.stutter);
      var theirs = 0.0;
      if (isCut) {
        theirs = lampLevel(s, ownerOf(s, by, cut), lamps.stutter);
      }
      if (own <= 0.0 && theirs <= 0.0) {
        continue;
      }
      let lines = toLines(s, by);
      for (var i = 0; i < lamps.grid; i++) {
        for (var j = 0; j < lamps.grid; j++) {
          let lamp =
            vec3f(
              (f32(east * lamps.grid + i) + 0.5) * pitch.x,
              ROOM.y - 0.05,
              (f32(south * lamps.grid + j) + 0.5) * pitch.y,
            );
          let to = lamp - at;
          let h2 = dot(to.xz, to.xz);
          let span = 1.0 - h2 * h2 / (ROOM.x * ROOM.x * ROOM.x * ROOM.x);
          if (span <= 0.0) {
            continue;
          }
          var level = own;
          var open = ways.x;
          if (isCut) {
            let place = lamp.xz - vec2f(by) * ROOM.xz;
            if (!hangs(s, by, place, lamps.grid, lamps.size)) {
              continue;
            }
            if (pastSlant(s, by, place) != NO_CORNER) {
              level = theirs;
              open = ways.y;
            }
          }
          if (level <= 0.0 || !isOpen(open, at.xz, lines, to.xz)) {
            continue;
          }
          let shine = level * span * span;
          let d2 = dot(to, to);
          let l = to / sqrt(d2);
          // A panel shines mostly down, and less with distance.
          let falloff = shine * (0.3 + 0.7 * max(l.y, 0.0)) / (1.0 + 0.35 * d2);
          let facing = max(dot(normal, l), 0.0);
          var glint = 0.0;
          if (glinting) {
            let half = normalize(l - s.view);
            glint =
              pow(max(dot(normal, half), 0.0), power) * (power + 8.0) / 25.0;
          }
          sum +=
            vec3f(
              facing * falloff,
              facing * glint * falloff,
              shine / (1.0 + 0.35 * h2),
            );
        }
      }
    }
  }
  return sum;
}

/// How far a corner dims what meets in it, in metres.
const CORNER_REACH = 0.7;

/// How dim a corner \`near\` metres off makes a point, 0 to 1.
fn cornerDim(near: f32) -> f32 {
  let dim = 1.0 - smoothstep(0.0, CORNER_REACH, near);
  return dim * dim;
}

/// How far a point of a floor or ceiling is from the walls that stand on it:
/// its room's own, and those that end on its edges from the rooms beside, so
/// that the dimming runs on across an open edge. CORNER_REACH where none of
/// them can be near enough to dim it.
fn wallsNear(s: Surf) -> f32 {
  if (toEdge(s) > CORNER_REACH && cutCorner(s, s.square) == NO_CORNER) {
    return CORNER_REACH;
  }
  return min(toNearestWall(s), toWallBeside(s));
}

/// How much farther off a wall counts for a wall it meets at more than a right
/// angle: the two shut in less of the corner between them, and it darkens less.
const OBTUSE = 0.25;

/// How far a point of a wall is from the floor, the ceiling and the walls the
/// wall joins, which are those it does not run along.
fn wallEndsNear(s: Surf) -> f32 {
  let joined =
    toWalls(s, normalize(s.normal.xz)) + select(
      vec2f(0.0, OBTUSE),
      vec2f(OBTUSE, 0.0),
      isSlanted(s),
    );
  return min(min(s.p.y, ROOM.y - s.p.y), min(joined.x, joined.y));
}

/// The dimming where surfaces meet: a floor or ceiling toward the walls, a wall
/// toward its ends, and what curves from the one way to the other by its lean,
/// with no edge on it where it stops being a wall.
fn cornerShade(s: Surf) -> f32 {
  let lying = smoothstep(0.4, 0.9, abs(s.normal.y));
  var dim = 0.0;
  if (lying > 0.0) {
    dim += lying * cornerDim(wallsNear(s));
  }
  if (lying < 1.0) {
    dim += (1.0 - lying) * cornerDim(wallEndsNear(s));
  }
  return 1.0 - 0.45 * dim;
}

/// How much brighter a panel is to look at than the room it lights.
const GLARE = 8.0;

/// What a ceiling gives off at the point: the lamps' glare inside a panel.
fn lampGlow(s: Surf, lamps: Lamps) -> vec3f {
  return
    lamps.colour * (GLARE
      * lampMask(s, lamps.grid, lamps.size)
      * lampLevel(s, vec2i(0), lamps.stutter));
}

/// How much of a polished floor's relief bends what it mirrors.
const RIPPLE = 0.15;

/// How many metres a floor's reflection blurs per metre the mirrored ray
/// runs, on a floor of no gloss at all.
const BLUR = 0.15;

/// How much of the lamps' light the air about a point passes on to it.
const FILL = 0.16;

/// How many metres a moulded skin blurs what it mirrors per metre the
/// mirrored ray runs.
const SKIN_BLUR = 0.15;

/// The panels of the point's room and the rooms around as a mirror at it
/// facing \`plane\` shows them, blurred \`blur\` metres a metre.
fn panelsMirrored(s: Surf, plane: vec3f, blur: f32, lamps: Lamps) -> vec3f {
  let ray = reflect(s.view, plane);
  if (ray.y <= 0.001) {
    return vec3f(0.0);
  }
  let at = inRoom(s);
  let hit = at + ray * ((ROOM.y - at.y) / ray.y);
  // Past the rooms around, the ceiling mirrored is taken for theirs.
  let by = clamp(vec2i(floor(hit.xz / ROOM.xz)), vec2i(-1), vec2i(1));
  let place = hit.xz - vec2f(by) * ROOM.xz;
  let past = pastSlant(s, by, place);
  if
    (!hangs(s, by, place, lamps.grid, lamps.size) || !reaches(
      s,
      by,
      hit.xz - at.xz,
      past,
    ))
  {
    return vec3f(0.0);
  }
  let level = lampLevel(s, ownerOf(s, by, past), lamps.stutter);
  let soft = blur * length(hit - at);
  return
    lamps.colour
      * (GLARE * level)
      * lampBlur(hit.xz, lamps.grid, lamps.size, soft);
}

/// The point lit by the lamps around it: their direct light and what the
/// air passes on, the ambient and their highlights on anything polished. A
/// polished floor is left a mirror, which the frame fills with what it shows
/// along the reflection, or, where it shows nothing there, with the panels
/// of the rooms around mirrored in it.
fn roomLight(s: Surf, m: Material, lamps: Lamps) -> vec3f {
  let normal = normalize(s.normal + m.relief);
  let reach = lampReach(s, normal, m.gloss, lamps);
  let shade = cornerShade(s);
  let light = lamps.ambient + lamps.colour * (reach.x + FILL * reach.z);
  // A polished thing mirrors more the more it is looked along.
  let along = pow(1.0 - max(dot(normal, -s.view), 0.0), 5.0);
  let mirror = m.gloss * (0.04 + 0.96 * along);
  var colour =
    m.albedo * light * shade
      + m.emission
      + lamps.colour * (reach.y * mirror * shade);
  if (s.kind == PLASTIC) {
    // Plastic is too small and too rounded for the frame to mirror in: it
    // carries the panels' own blurred image, which is its highlight.
    colour +=
      panelsMirrored(
        s,
        normal,
        SKIN_BLUR,
        lamps,
      ) * ((0.04 + 0.96 * along) * shade);
  } else if (m.gloss > 0.0 && s.normal.y > 0.9) {
    // The floor mirrors off its plane, its relief only rippling what it
    // shows: relief steep at every joint between boards would throw single
    // pixels' rays onto a panel, and the floor would sparkle.
    let plane = normalize(s.normal + RIPPLE * m.relief);
    let blur = BLUR * (1.0 - m.gloss);
    mirroring =
      Mirror(mirror, plane, blur, panelsMirrored(s, plane, blur, lamps));
  }
  return colour;
}
`,h,y,x,p,d.f);e.s(["f",0,k],80252);let M=(0,t.K)("cube/entities/theme/kit/lib/luma",`
/// \`colour\`'s brightness as an eye weighs it.
fn luma(colour: vec3f) -> f32 {
  return dot(colour, vec3f(0.2126, 0.7152, 0.0722));
}
`);e.s(["f",0,M],76082);let O=(0,t.K)("cube/entities/theme/kit/lib/math",`
/// Half a turn, in radians: WGSL has no constant of its own for it.
const PI = 3.14159265;
`);e.s(["f",0,O],905131);let R=e=>`vec3f(${e.map(e=>e.toFixed(4)).join(", ")})`;e.s(["f",0,R],88671);let S=(e,t)=>`haze(${e}, s, AIR, ${t.visibility.toFixed(1)})`,L=e=>`
fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, ${e.glow.toFixed(3)}, ${e.fringe.toFixed(4)}) * ${e.exposure.toFixed(3)};
  return tonemap(seen) * vignette(l, ${e.vignette.toFixed(3)}) + grain(l) * ${e.noise.toFixed(4)};
}`;e.s(["B",0,S,"i",0,L],927159),e.s(["f",0,(e,a)=>(0,t.K)(`${e}/ordinary`,`
fn lamps() -> Lamps {
  return Lamps(
    ${R(a.lamp)},
    ${R(a.ambient)},
    ${String(a.grid)},
    vec2f(${a.panel.map(e=>e.toFixed(3)).join(", ")}),
    ${a.stutter.toFixed(3)},
  );
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return ${S("roomLight(s, m, lamps())",a)};
}
${L(a)}
`,k,b)],828452);var A=e.i(68276);e.i(812361);var z=e.i(789137),E=e.i(393592);let T=[{stalls:[0xc4b690,0xe0d6b8],tiles:[0xcccdc6,6171172,9206888],counter:"dark"},{stalls:[8169616,0xb0cebc],tiles:[0xcbcdc6,2903618,8291968],counter:"speckled"},{stalls:[8297654,0xaec4d6],tiles:[0xc8cdce,2636382,7766152],counter:"dark"},{stalls:[0xa8906c,0xccba98],tiles:[0xccc4ae,6178352,8811100],counter:"speckled"},{stalls:[9462868,0xbc9886],tiles:[0xccc4b0,7619124,9073250],counter:"speckled"},{stalls:[9732164,0xbaa872],tiles:[0xccccc2,3552044,8157292],counter:"dark"},{stalls:[7766148,0xa8b0b2],tiles:[0xcbcdcd,2105892,7633016],counter:"steel"},{stalls:[2772028,6194284],tiles:[0xaccab6,1981998,8420462],counter:"dark"},{stalls:[7884876,0xac8880],tiles:[0xd6baae,7089712,8549488],counter:"speckled"},{stalls:[0xa8807c,0xccaea8],tiles:[0xb4ccc0,3956822,8685184],counter:"steel"},{stalls:[3037798,6985374],tiles:[0xccc4ae,1982538,8157808],counter:"steel"},{stalls:[0xc0b492,0xdcd4ba],tiles:[0xb0ccba,4873268,8289392],counter:"dark"},{stalls:[6048360,0x9a88a6],tiles:[0xcbcacc,3944010,7894140],counter:"dark"}],N=E.F.struct({restroom:E.F.struct({scheme:E.F.pick(T.length)})}),I=e=>(0,E.P)(N,(0,z.D)(String(e))).restroom.scheme;e.s(["R",0,T,"o",0,e=>T[I(e)]??T[0],"I",0,I],527010);let F=T.map(({tiles:e},t)=>{let a=e.map(e=>R((0,A.s)((0,A.L)(e)))).join(", "),r=0===t?"default":`case ${String(t)}u`;return`    ${r}: { return Tiled(${a}); }`}).join("\n"),W=(0,t.K)("restroom-tiles",`
/// What a restroom is tiled in: its walls, the band and skirting round them,
/// and its floor.
struct Tiled {
  wall: vec3f,
  band: vec3f,
  floor: vec3f,
}

fn tiledIn(scheme: u32) -> Tiled {
  switch scheme {
${F}
  }
}
`),q=(0,t.K)("cube/entities/theme/kit/lib/stuff",`
/// The face's paint, or \`fallback\` where it carries none.
fn painted(s: Surf, fallback: vec3f) -> vec3f {
  return select(fallback, s.paint, dot(s.paint, vec3f(1.0)) > 0.0);
}

/// Whether the floor through half of side \`side\` of the point's room, the one
/// at its north or west end (\`end\` 0) or the other (1), is of its suite.
fn joinsBeside(joined: u32, side: u32, end: u32) -> bool {
  return extractBits(joined, side + 4u * end, 1u) == 1u;
}

/// Whether the floor across corner \`corner\` of the point's room is of its
/// suite: past the room's own slanted wall there, or in the room across.
fn joinsAcross(joined: u32, corner: u32) -> bool {
  return extractBits(joined, corner + 8u, 1u) == 1u;
}

/// Whether the point's room, a bought one, is the viewer's.
fn isViewers(bought: u32) -> bool {
  return extractBits(bought, 12u, 1u) == 1u;
}

/// Metres from the point to where the suite of its room ends, \`joined\` saying,
/// by joinsBeside and joinsAcross, what of the floor around the room is of it.
fn toEnd(s: Surf, joined: u32) -> f32 {
  if (any(s.square != vec2i(0))) {
    return toEndPast(s, joined);
  }
  let away = toSides(s);
  var near = ROOM.x;
  // The corners by which the suite goes on both ways.
  var turning = 15u;
  for (var side = 0u; side < 4u; side++) {
    let first = cornerAt(side, 0u);
    let second = cornerAt(side, 1u);
    let endsFirst = !joinsBeside(joined, side, 0u);
    let endsSecond = !joinsBeside(joined, side, 1u);
    if (endsFirst) {
      turning &= ~(1u << first);
    }
    if (endsSecond) {
      turning &= ~(1u << second);
    }
    let isFirst = endsFirst && !slantStands(s, first);
    let isSecond = endsSecond && !slantStands(s, second);
    if (isFirst || isSecond) {
      near = min(near, toHalves(s, side, isFirst, isSecond));
    }
    // A square half the suite's has its slanted wall between the halves, and
    // the end goes on along it.
    let isWhole = !slantStands(s, first) && !slantStands(s, second);
    if (endsFirst != endsSecond && isWhole) {
      let beside = wayOut(side);
      near = min(near, toSlant(s, beside, cutCorner(s, beside)));
    }
  }
  for (var corner = 0u; corner < 4u; corner++) {
    if (joinsAcross(joined, corner)) {
      continue;
    }
    if (slantStands(s, corner)) {
      near = min(near, toSlant(s, s.square, corner));
    } else if (extractBits(turning, corner, 1u) == 1u) {
      near = min(near, max(away[corner], away[(corner + 1u) & 3u]));
    }
  }
  return near;
}

/// \`toEnd\` for a point its room has behind the slanted wall of a room beside.
fn toEndPast(s: Surf, joined: u32) -> f32 {
  let away = toSides(s);
  let corner = cutCorner(s, s.square);
  // The corner is between two sides of the point's square: \`back\`, which its
  // room is through, and \`on\`, in line with that room's side of that number.
  let back = givenThrough(s, s.square);
  let on = select(corner, (corner + 1u) & 3u, back == corner);
  let side = back ^ 2u;
  let end = u32(cornerAt(back, 1u) == corner);
  let past = cornerAt(side, end);
  var near = ROOM.x;
  if (!joinsBeside(joined, side, 1u - end)) {
    near = toSlant(s, s.square, corner);
  }
  if (!joinsAcross(joined, past)) {
    near = min(near, away[on]);
  } else if (!joinsBeside(joined, on, u32(cornerAt(on, 1u) == past))) {
    near = min(near, max(away[on], away[back]));
  }
  return near;
}

/// A bought floor: \`m\` inside a border, lit from within so a dark room shows it
/// too, one about all the rooms of its buyer that adjoin, as \`bought\` has them.
/// The viewer's own is the green their map marks the room in, aglow; anybody
/// else's a silver one just made out.
fn ownedMark(s: Surf, bought: u32, m: Material) -> Material {
  let off = abs(toEnd(s, bought) - 0.16);
  let line = 1.0 - smoothstep(0.045, 0.05, off);
  if (!isViewers(bought)) {
    // Lighter than a dark floor, darker than a pale one, or ice would hide it.
    let isPale = luma(m.albedo) > 0.28;
    let silver = select(0.65, 0.12, isPale) * vec3f(0.92, 0.97, 1.05);
    let share = select(0.35, 0.6, isPale);
    return
      Material(
        mix(m.albedo, silver, share * line),
        m.emission + silver * (0.03 * line),
        mix(m.gloss, 0.6, line),
        m.relief,
      );
  }
  let halo = exp(-off * 9.0);
  let green = vec3f(0.19, 0.67, 0.16);
  return
    Material(
      mix(m.albedo, green, line),
      m.emission + green * (0.5 * line + 0.12 * halo),
      mix(m.gloss, 0.6, line),
      m.relief,
    );
}

fn stuff(s: Surf) -> Material {
  let fine = valueNoise(s.uv * 90.0, 31u);
  switch s.kind {
    case PLATE: {
      return
        embossed(
          s,
          polished(vec3f(0.07, 0.08, 0.09) * (0.85 + 0.3 * fine), 0.45),
          fine,
          0.0006,
        );
    }
    case HANDLE: {
      return polished(painted(s, vec3f(0.5, 0.03, 0.025)), 0.6);
    }
    case METAL: {
      let brushed = valueNoise(vec2f(s.uv.x * 6.0, s.uv.y * 300.0), 32u);
      let steel = painted(s, vec3f(0.36, 0.38, 0.4)) * (0.85 + 0.2 * brushed);
      return embossed(s, polished(steel, 0.55), brushed, 0.0004);
    }
    case WOOD: {
      let grain = fbm(vec2f(s.uv.x * 40.0, s.uv.y * 1.5), 33u, 3);
      let wood = painted(s, vec3f(0.3, 0.17, 0.08)) * (0.65 + 0.55 * grain);
      return embossed(s, polished(wood, 0.25), grain, 0.0008);
    }
    case PLASTIC: {
      // Moulded smooth: without a highlight a black one is a hole in the room.
      return
        polished(painted(s, vec3f(0.5, 0.5, 0.48)) * (0.92 + 0.1 * fine), 0.6);
    }
    case FABRIC: {
      let weave = valueNoise(s.uv * 400.0, 34u);
      return matte(painted(s, vec3f(0.22, 0.24, 0.32)) * (0.75 + 0.35 * weave));
    }
    case GLASS: {
      return polished(painted(s, vec3f(0.03, 0.05, 0.06)), 0.95);
    }
    case SCREEN: {
      let frame = u32(s.time * 24.0);
      let snow =
        unitOf(hashOf(cellHash(vec2i(floor(s.uv * 160.0)), s.seed), frame));
      let lit = painted(s, vec3f(0.7, 0.75, 0.8)) * (0.25 + 0.75 * snow);
      return Material(vec3f(0.01), lit, 0.8, vec3f(0.0));
    }
    case PAPER: {
      return matte(painted(s, vec3f(0.7, 0.68, 0.6)) * (0.94 + 0.08 * fine));
    }
    case FOLIAGE: {
      let leaf = valueNoise(s.uv * 30.0, 35u);
      return matte(painted(s, vec3f(0.07, 0.22, 0.06)) * (0.6 + 0.7 * leaf));
    }
    case RUBBER: {
      return polished(painted(s, vec3f(0.02, 0.02, 0.02)), 0.15);
    }
    case SKIN: {
      return
        polished(painted(s, vec3f(0.6, 0.4, 0.3)) * (0.95 + 0.08 * fine), 0.2);
    }
    case FLAME: {
      // Painted paper lit from within: one flat colour, crumpled a little.
      let pulp = 0.86 + 0.2 * valueNoise(s.uv * 60.0, 37u);
      let lit = painted(s, vec3f(0.9, 0.3, 0.03)) * pulp;
      return glowing(lit * 0.4, lit * 1.5);
    }
    default: {
      return matte(painted(s, vec3f(0.5, 0.5, 0.48)) * (0.92 + 0.1 * fine));
    }
  }
}
`,h,M,y,d.f);e.s(["f",0,q],606631);let C=(0,t.K)("cube/entities/theme/kit/lib/restroom",`
/// Courses of wall tile from floor to ceiling, and tiles along a wall.
const COURSES = 15.0;
const TILES_LONG = 32.0;
const COURSE = ROOM.y / COURSES;

/// The one course laid in the room's second colour, counted from the floor:
/// under whatever hangs at eye level.
const BAND = 7.0;

/// A square of the ceiling: a lamp panel is two of them.
const CEILING_SQUARE = 0.625;

fn restroomLamps(s: Surf) -> Lamps {
  return
    Lamps(
      s.power * vec3f(1.12, 1.24, 1.14),
      vec3f(0.018, 0.021, 0.019),
      2,
      vec2f(2.0 * CEILING_SQUARE - 0.06, CEILING_SQUARE - 0.06),
      select(0.22, 0.0, s.haunted),
    );
}

/// Square glazed tiles in grimy grout, one course a belt and the lowest a
/// skirting, each set a hair off true so the lamps catch it its own way.
fn restroomWall(s: Surf) -> Material {
  let at = vec2f(alongWall(s) * (COURSE * TILES_LONG / ROOM.x), s.p.y);
  let tile = tiling(at, COURSE, 0.005, s.seed ^ 0x701u);
  let q = repeated(at, vec2f(COURSE));
  let course = floor(s.p.y / COURSE);
  let word = cellHash(vec2i(floor(at / COURSE)), s.seed ^ 0x702u);
  let colours = tiledIn(schemeOf(s));
  let banded = course == BAND || course == 0.0;
  let glaze =
    select(colours.wall, colours.band, banded)
      * (0.9 + 0.13 * tile.y)
      * (0.95 + 0.07 * valueNoise(at * 21.0, 0x703u));

  // Dirt climbs from the floor and hangs in the joints of the damp corners.
  let low = 1.0 - smoothstep(0.0, 0.7, s.p.y);
  let mould =
    clamp(
      (0.35 + 0.8 * low) * 1.5 * fbm(at * 2.2, s.seed ^ 0x704u, 3),
      0.0,
      1.0,
    );
  let grout = mix(vec3f(0.34, 0.33, 0.3), vec3f(0.05, 0.05, 0.038), mould);
  let streak = damp(s) + 0.4 * low * smoothstep(0.5, 0.8, mould);
  let gone = step(0.997, unitOf(word));
  let mortar =
    vec3f(0.2, 0.185, 0.16) * (0.7 + 0.4 * valueNoise(at * 90.0, 0x705u));

  let face = mix(glaze, mortar, gone);
  let grimed =
    mix(face, face * vec3f(0.62, 0.52, 0.34), clamp(streak, 0.0, 1.0));
  let wall =
    polished(
      mix(grout, grimed, tile.x),
      0.8 * tile.x * (1.0 - gone) * (1.0 - 0.5 * streak),
    );
  let tilt = vec2f(unitOf(word ^ 0x11u), unitOf(word ^ 0x22u)) - 0.5;
  let pillow = 1.0 - 9.0 * dot(q, q) / COURSE;
  return
    embossed(
      s,
      wall,
      tile.x * (0.6 + 0.5 * pillow - 0.9 * gone) + 6.0 * dot(q, tilt) * tile.x,
      0.0035,
    );
}

/// Small unglazed tiles, speckled in three shades of one colour, wet here
/// and there and worn pale where people walk.
fn restroomFloor(s: Surf) -> Material {
  let size = 0.05;
  let tile = tiling(s.p.xz, size, 0.004, s.seed ^ 0x710u);
  let shade = 0.55 + 0.3 * floor(tile.y * 3.0) + 0.1 * fract(tile.y * 17.0);
  let grain = valueNoise(s.p.xz * 260.0, 0x711u);
  let dirt = fbm(s.p.xz * 1.4, s.seed ^ 0x712u, 4);
  let china = tiledIn(schemeOf(s)).floor * shade * (0.85 + 0.25 * grain);
  let grout = vec3f(0.1, 0.095, 0.08) * (0.4 + 0.9 * dirt);
  let wet = smoothstep(0.56, 0.7, fbm(s.p.xz * 0.9, s.seed ^ 0x713u, 3));
  let edge =
    1.0 - smoothstep(
      0.0,
      0.12,
      min(min(s.p.x, ROOM.x - s.p.x), min(s.p.z, ROOM.z - s.p.z)) - 0.06,
    );
  let albedo =
    mix(grout, china, tile.x)
      * (0.72 + 0.5 * dirt)
      * (1.0 - 0.35 * wet)
      * (1.0 - 0.45 * edge);
  let gloss = mix(0.42 * tile.x + 0.1, 0.93, wet);
  return
    embossed(s, polished(albedo, gloss), tile.x * (1.0 - 0.85 * wet), 0.0014);
}

/// Pinholed squares in a metal lattice, stained where something above has
/// leaked, two of them in each quarter a lamp.
fn restroomCeiling(s: Surf) -> Material {
  let at = s.p.xz + vec2f(0.0, 0.5 * CEILING_SQUARE);
  let square = tiling(at, CEILING_SQUARE, 0.024, s.seed ^ 0x720u);
  let hole = worley(s.p.xz * 42.0, 0x721u);
  let holes = 1.0 - smoothstep(0.12, 0.2, hole.x);
  let ring = fbm(s.p.xz * 1.1, s.seed ^ 0x722u, 4);
  let leak = smoothstep(0.6, 0.72, ring);
  let rim = leak * (1.0 - smoothstep(0.72, 0.78, ring));
  let board =
    vec3f(0.5, 0.5, 0.46)
      * (0.94 + 0.08 * square.y)
      * (1.0 - 0.4 * holes)
      * mix(vec3f(1.0), vec3f(0.72, 0.56, 0.34), 0.5 * leak + 0.5 * rim);
  let bar = vec3f(0.42, 0.43, 0.42);
  let lamp = lampGlow(s, restroomLamps(s));
  let ribs = 0.86 + 0.14 * cos(s.p.z * 310.0) * cos(s.p.x * 310.0);
  return
    embossed(
      s,
      glowing(mix(bar, board, square.x), lamp * ribs),
      -square.x - 0.3 * holes,
      0.004,
    );
}

/// A counter cast in the face's paint, chips of other stones ground flat in it.
fn restroomSlab(s: Surf) -> Material {
  let chip = worley(s.uv * 95.0, 0x730u);
  let small = worley(s.uv * 240.0, 0x731u);
  let pale = dot(s.paint, vec3f(0.33));
  let stones =
    mix(
      vec3f(0.6, 0.56, 0.48),
      vec3f(0.07, 0.065, 0.06),
      smoothstep(0.02, 0.2, pale),
    );
  let chips =
    (1.0 - smoothstep(0.24, 0.34, chip.x)) * step(0.45, chip.y) + 0.6
      * (1.0 - smoothstep(0.2, 0.36, small.x))
      * step(0.6, small.y);
  let stone = mix(stones, s.paint, 0.6 * chip.y);
  return polished(mix(s.paint, stone, 0.55 * clamp(chips, 0.0, 1.0)), 0.75);
}

/// Polished steel in place of glass, too worn to show more than which way is
/// up: the lamps, then the tiles across the room with their band, then the
/// floor, each running into the next and all of it sliding as the eye moves.
fn restroomMirror(s: Surf) -> Material {
  let lamps = restroomLamps(s);
  let ray = reflect(s.view, s.normal);
  let across =
    dot(abs(s.normal), select(s.p, ROOM - s.p, s.normal > vec3f(0.0)));
  let up = s.p.y + ray.y * across / max(abs(dot(ray, s.normal)), 0.2);
  let colours = tiledIn(schemeOf(s));
  let band = 1.0 - smoothstep(0.05, 0.24, abs(up - (BAND + 0.5) * COURSE));
  var shown = mix(colours.wall, colours.band, 0.8 * band);
  shown = mix(0.45 * colours.floor, shown, smoothstep(-0.25, 0.3, up));
  shown = mix(shown, vec3f(0.5, 0.51, 0.48), smoothstep(2.05, 2.55, up));
  let worn = fbm(s.uv * 3.1, s.seed ^ 0x740u, 4);
  let brushed = valueNoise(vec2f(s.uv.x * 5.0, s.uv.y * 420.0), 0x741u);
  let steel =
    vec3f(0.8, 0.84, 0.84)
      * (0.92 + 0.1 * brushed)
      * (1.0 - 0.5 * smoothstep(0.55, 0.75, worn));
  let level = lampLevel(s, vec2i(0), lamps.stutter);
  let glare = 0.12 * panelsMirrored(s, s.normal, 0.22, lamps);
  return
    Material(
      0.12 * steel,
      steel * (shown * lamps.colour * (0.5 * level) + glare),
      0.4,
      vec3f(0.0),
    );
}

fn restroomMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return restroomWall(s);
    }
    case TRIM: {
      // The pillars are tiled with the walls; what is painted is a counter.
      if (any(s.paint > vec3f(0.0))) {
        return restroomSlab(s);
      }
      return restroomWall(s);
    }
    case GLASS: {
      return restroomMirror(s);
    }
    case FLOOR, OWNED: {
      return restroomFloor(s);
    }
    case CEILING: {
      return restroomCeiling(s);
    }
    default: {
      return stuff(s);
    }
  }
}

fn restroomLight(s: Surf, m: Material) -> vec3f {
  return roomLight(s, m, restroomLamps(s));
}
`,h,v,k,W,q,d.f);e.s(["f",0,C],444151),e.s(["Q",0,{pot:{foot:.15,rim:.2,height:.36},stem:.035,lean:.02,out:.36,tall:e=>.5+.6*e,foliage:[{at:[.3,.5],radius:.2},{at:[.3,.85],radius:.34},{at:[.3,1.25],radius:.24},{at:[.3,1.55],radius:.06}],sides:6},"i",0,([e,t],a)=>e+t*a],872093)},703425,e=>{"use strict";var t=e.i(10012);e.i(186104);var a=e.i(624056),r=e.i(990606);let s=e=>(0,t.O)(Math.floor(64*e),0,63),l=e=>(e+.5)/64;function o({solids:e,tall:a,rowsDown:r,within:i}){let n=new Uint8Array(64*r);for(let t of e){let e=t.map(([,e])=>e);.012>=Math.max(...e)||Math.min(...e)>=a||function(e,t,a){let r=e=>Math.min(s(e),t-1),o=a.map(([e])=>e),i=a.map(e=>e[2]);for(let[t,l]of a.entries()){let o=a[(t+1)%a.length];if(void 0===o)continue;let{0:i,2:n}=l,[f,u]=[o[0]-i,o[2]-n],c=Math.ceil(128*Math.max(Math.abs(f),Math.abs(u)));for(let t=0;t<=c;t+=1){let a=0===c?0:t/c;e[64*r(n+a*u)+s(i+a*f)]=1}}let[n,f]=[s(Math.min(...o)),s(Math.max(...o))],[u,c]=[r(Math.min(...i)),r(Math.max(...i))];for(let t=u;t<=c;t+=1)for(let r=n;r<=f;r+=1)(function(e,t,a){let r=0;for(let[s,[l,,o]]of e.entries()){let i=e[(s+1)%e.length];if(void 0===i)return!1;let n=(i[0]-l)*(a-o)-(i[2]-o)*(t-l);if(0!==n){if(0!==r&&n>0!=r>0)return!1;r=n}}return 0!==r})(a,l(r),l(t))&&(e[64*t+r]=1)}(n,r,t)}let f=function(e){let t=new Uint8Array(e.length).fill(10);for(let a=0;a<e.length;a+=64){let r=10;for(let s=a;s<a+64;s+=1)r=1===e[s]?0:Math.min(r+1,10),t[s]=r;r=10;for(let s=a+64-1;s>=a;s-=1)r=1===e[s]?0:Math.min(r+1,10),t[s]=Math.min(t[s]??r,r)}return t}(n),u=new Float32Array(n.length);for(let e=0;e<r;e+=1)for(let t=0;t<64;t+=1){let a=100;for(let s=Math.max(0,e-10);s<=Math.min(r-1,e+10);s+=1)a=Math.min(a,(f[64*s+t]??10)**2+(s-e)**2);let s=Math.min((Math.sqrt(a)-.5)/64,i({u:l(t),v:l(e)}));u[64*e+t]=Math.max(0,s)}let c=(e,a)=>u[64*(0,t.O)(a,0,r-1)+(0,t.O)(e,0,63)]??0;return{clear:u,clearAt:({u:e,v:a})=>{let[r,s]=[64*e-.5,64*a-.5],[l,o]=[Math.floor(r),Math.floor(s)],i=r-l;return(0,t.h)((0,t.h)(c(l,o),c(l+1,o),i),(0,t.h)(c(l,o+1),c(l+1,o+1),i),s-o)}}}let i=({u:e,v:t})=>Math.hypot(Math.min(e,1-e),Math.min(t,1-t))-.045,n=(e,t)=>Math.min(...a.O.filter(e=>t[e]).map(t=>(0,a.i)(e,t)-r.H));e.s(["b",0,64,"C",0,n,"n",0,l,"F",0,s,"o",0,({u:e,v:t})=>64*s(t)+s(e),"z",0,o,"O",0,function({setting:e,quads:t,tall:a}){let[s,l,f,u]=e.closed;return o({solids:t.map(({corners:e})=>e),tall:a,rowsDown:64,within:t=>Math.min(i(t),n(t,e.cuts),...s?[1-r.H-t.u]:[],...l?[1-r.H-t.v]:[],...f?[t.u-r.H]:[],...u?[t.v-r.H]:[])})},"v",0,i])},845384,482815,400561,585228,688420,301991,923462,168850,126729,445732,e=>{"use strict";var t=e.i(703425);e.i(897960);var a=e.i(440412),r=e.i(990606);e.i(186104);var s=e.i(219810),l=e.i(959376);let o=(e,t)=>([a,r,s])=>{let[l,o]=[a-t,s-t];return 0===e?[a,r,s]:1===e?[t-o,r,t+l]:2===e?[t-l,r,t-o]:[t+o,r,t-l]},i=([e,t,a,r],s)=>[s(e),s(t),s(a),s(r)],n=(e,t,a)=>e.map(e=>({...e,corners:i(e.corners,t),normal:a(e.normal),...e.normals&&{normals:i(e.normals,a)}})),f=Math.SQRT1_2,u=(e,t,a)=>[(-e-a)*Math.SQRT1_2,t,(e-a)*Math.SQRT1_2];function c(e,t,a){if(e<4)return{point:([r,s,l])=>o(e,.5)([1-a-l,s,t+r]),direction:([t,a,r])=>o(e,0)([-r,a,t])};let r=e-4;return{point:([e,s,i])=>o(r,.5)((0,l.Y)([1,0,.5],u(t+e,s,a+i))),direction:([e,t,a])=>o(r,0)(u(e,t,a))}}let h=e=>{let[t,a]=[Math.cos(e),Math.sin(e)];return([e,r,s])=>[e*t+s*a,r,s*t-e*a]};function d(e,t,a=0){let r=h(a);return n(e,e=>(0,l.Y)(r(e),t),r)}let m=(e,t)=>e.filter(({corners:e,normal:a})=>{let r=t=>a[t]<-.99&&e.every(e=>e[t]<1e-9);return!(r(1)||t&&r(2))});e.s(["V",0,4,"a",0,f,"H",0,c,"N",0,n,"g",0,d,"l",0,m,"S",0,h],482815),e.i(99354);var p=e.i(303018),v=e.i(549559),g=e.i(676642),b=e.i(854195),w=e.i(685931);let x=[0,1,2,3,4],y=[1,1,1,Math.SQRT2,Math.SQRT2],k=([e,t,a],[r,s,l])=>({least:[e,t,a,(e+a)*Math.SQRT1_2,(a-r)*Math.SQRT1_2],most:[r,s,l,(r+l)*Math.SQRT1_2,(l-e)*Math.SQRT1_2]}),M=(e,t,a,s)=>k([e,0,t],[a,r.F,s]);function O(e,t=!1){let[a,r,s]=[1/0,1/0,1/0],[l,o,i]=[-1/0,-1/0,-1/0];for(let{corners:t}of e)for(let[e,n,f]of t)a=Math.min(a,e),r=Math.min(r,n),s=Math.min(s,f),l=Math.max(l,e),o=Math.max(o,n),i=Math.max(i,f);if(!t)return k([a,r,s],[l,o,i]);let{first:n,last:f}=function(e){let[t,a,r,s]=[1/0,1/0,-1/0,-1/0];for(let{corners:l}of e)for(let[e,,o]of l){let[l,i]=[(e+o)*Math.SQRT1_2,(o-e)*Math.SQRT1_2];t=Math.min(t,l),a=Math.min(a,i),r=Math.max(r,l),s=Math.max(s,i)}return{first:[t,a],last:[r,s]}}(e);return{least:[a,r,s,...n],most:[l,o,i,...f]}}let R=(e,t,a=0)=>x.every(r=>{let s=a*y[r];return e.least[r]<t.most[r]+s&&t.least[r]<e.most[r]+s}),S=(e,t)=>x.every(a=>e.least[a]>t.least[a]-1e-9&&e.most[a]<t.most[a]+1e-9),L=(e,t)=>!t.some(t=>R(e,t,-1e-9)),A=({least:e})=>e[1]>1e-6,z=({least:[e,,t,a,s],most:[l,,o,i,n]})=>({least:[e,0,t,a,s],most:[l,r.F,o,i,n]}),E=(e,t)=>A(e)!==A(t)&&R(z(e),z(t),.06),T=(e,t)=>0===t?e:T((({least:[e,t,a,r,s],most:[l,o,i,n,f]})=>({least:[1-i,t,e,Math.SQRT1_2-f,r-Math.SQRT1_2],most:[1-a,o,l,Math.SQRT1_2-s,n-Math.SQRT1_2]}))(e),t-1),N=.25,I={from:.18,to:.42,least:1/3,most:2/3},F=k([r.H,0,r.H],[1-r.H,r.F,1-r.H]);function W(e,t){let a=p.R.from/r.G-.03,s=p.R.to/r.G+.03;return({east:M(1-t,a,1,s),south:M(a,1-t,s,1),west:M(0,a,t,s),north:M(a,0,s,t)})[e]}let q=["east","south","west","north"],C=({doors:e},t=N)=>q.filter((t,a)=>!0===e[a]).map(e=>W(e,t)),D=k([1-r.H-.1,I.from,I.least],[1,I.to,I.most]),_=(()=>{let{least:e,most:t}=M(.5-r.H,.5-r.H,1,1),[a,s,l,,o]=e;return{least:[a,s,l,1.5*Math.SQRT1_2-r.H,o],most:t}})();function G(e){let{hole:t,room:a,cuts:s,isRestroom:o}=e,i=(e,t,a)=>M(e-a,t-a,e+a,t+a),n=function({hole:e,halves:[t,a],doors:r}){if(null===e)return null;let{u:s,v:l}=(0,b.H)(e),o=(e,t)=>e[t]&&!r[t],[i,n]=[2*(0===e.qx),0===e.qy?3:1],f=n===(i+1)%4;return o(f?a:t,i)?[e.qx,l]:o(f?t:a,n)?[s,e.qy]:[e.qx,e.qy]}(e);return[...s.flatMap((t,a)=>[...function(e,t){let{closed:a,halves:r,isRestroom:s}=e;if(!0!==a[t])return[M(1-N,0,1,1)];let l=r.every(e=>!0===e[t]),[o,i]=(0,v.u)(e);return[...l&&!s?[D]:[],...!0===o[t]?[M(1-N,0,1,.5)]:[],...!0===i[t]?[M(1-N,.5,1,1)]:[]]}(e,a),...t?[_]:[]].map(e=>T(e,a))),...null===t?[]:[i((0,b.H)(t).u,(0,b.H)(t).v,g.d/2+.15)],...null===n?[]:[i(n[0],n[1],.15)],...o?[]:(0,w.z)(e).map(e=>(function({at:e,facing:t},a){let[s,o]=[.1*t.v,-(.1*t.u)],i=r.H+.1;return O((0,l.e)([e.u-s/2,I.from,e.v-o/2],[[s,0,o],[0,I.to-I.from,0],[t.u*i,0,t.v*i]],a,"trim"),!0)})(e,a)),...C(e),...1===a.n?[W(p.R.wall,N)]:[]]}let H=(e,t,a)=>d(e,(0,s.f)(t,1/r.G),a);function P({sheet:e},[[t,a],[r,s]],[l,o],i,n){let f=l/2/Math.hypot(r-t,s-a),[u,c]=[(a-s)*f,(r-t)*f];return e([[t-u,a-c,o],[r-u,s-c,o],[r+u,s+c,o],[t+u,a+c,o]],i,n)}var B=e.i(82566),$=e.i(146448),K=e.i(908138);let j=e=>(0,s.f)(e,1/r.G),U=([e,t,a])=>[e,-a,t],Y=e=>e.map(([e,t,a,r])=>[U(e),U(t),U(a),U(r)]);function Q(e){let t=(t,a,r)=>t.map(([t,s,o,i])=>({corners:[j(t),j(s),j(o),j(i)],normal:(0,K.f)((0,B.f)((0,l.T)(s,t),(0,l.T)(i,t))),room:e,surface:a,...void 0===r?{}:{paint:r}})),a=(t,[a,r,s],o,i)=>(0,l.e)(j(t),[j(a),j(r),j(s)],e,o,i),r=(e,a,r,s,l,o,i)=>{let{around:n,end:f}=function([e,t,a],r,s,{sides:l=8,top:o=r}){let i=(t,r)=>Array.from({length:l},(s,o)=>{let i=(o+.5)*2*Math.PI/l;return[e+t*Math.sin(i),r,a+t*Math.cos(i)]}),n=i(r,t),f=i(o,t+s),u=(r,s)=>r[s%l]??[e,t,a];return{around:n.map((e,t)=>[e,u(n,t+1),u(f,t+1),u(f,t)]),end:Array.from({length:l/2-1},(e,t)=>[u(f,t),u(f,t+1),u(f,l-2-t),u(f,l-1-t)])}}(a,r,s,i);return[...t(e(n),l,o),...null===i.lid?[]:t(e(f),l,i.lid??o)]};return{depth:(0,$.V)(e.n),sheet:(e,a,r)=>t([e],a,r),panel:(t,a,r,s,o)=>[(0,l.O)(j(t),j(a),j(r),e,s,o)],slab:a,block:([e,t,r],[s,l,o],i,n)=>a([e-s/2,t,r],[[s,0,0],[0,l,0],[0,0,o]],i,n),beam:(e,t,r,o,i)=>{let n=(0,l.T)(t,e),f=(0,B.f)(l.w,n),u=1e-9>Math.hypot(...f)?[1,0,0]:(0,K.f)(f),c=(0,B.f)((0,K.f)(n),u);return a((0,l.T)(e,(0,s.f)((0,l.Y)(u,c),r/2)),[(0,s.f)(u,r),(0,s.f)(c,r),n],o,i)},vessel:(t,a,r,s)=>{let o,i;return(o=(e,r)=>{let s=t[Math.min(Math.max(e,0),t.length-1)];if(void 0===s)throw RangeError("A vessel needs a turn");return function({y:e,forth:t,half:[a,r],square:s=0,fall:l=0},o){let i=2*Math.PI*o,[n,f]=[Math.cos(i),Math.sin(i)],u=1+s*(1/Math.max(Math.abs(n),Math.abs(f))-1);return[n*u*a,e-l*f,Math.max(t+f*u*r,0)]}(s,(r+a)%a/a)},i=(e,t)=>{let a=(0,l.T)(o(e+1,t),o(e-1,t)),r=(0,l.T)(o(e,t+1),o(e,t-1)),s=(0,B.f)(a,r);return 1e-9>Math.hypot(...s)?[0,0===e?-1:1,0]:(0,K.f)(s)},t.slice(1).flatMap((e,t)=>Array.from({length:a},(e,a)=>{let r=e=>[e(t,a),e(t+1,a),e(t+1,a+1),e(t,a+1)],s=r(i),[n,f,u,c]=s,h=(0,l.Y)((0,l.Y)(n,f),(0,l.Y)(u,c));return{corners:r(o),normals:s,normal:1e-9>Math.hypot(...h)?n:(0,K.f)(h)}})).filter(({corners:e})=>e.some(e=>e[2]>1e-9))).map(({corners:[t,a,l,o],normal:i,normals:n})=>({corners:[j(t),j(a),j(l),j(o)],normal:i,normals:n,room:e,surface:r,...void 0===s?{}:{paint:s}}))},prism:(e,t,a,s,l,o={})=>r(e=>e,e,t,a,s,l,o),disc:([e,t,a],s,l,o,i,n={})=>r(Y,[e,a,-t],s,l,o,i,n)}}let V=(e,t)=>e[Math.floor(t*e.length)]??e[0],X=([e,t],a,r)=>[e+Math.sin(a)*r,t+Math.cos(a)*r];function Z({depth:e},t,{base:a,chin:r,stoutness:s,across:l}){let o=Math.min(1,l/.66),i=a=>(t(a)-.5)*2*e,n=l-.044,f=[s*(.84+.12*t(4)),a],u=[s+o*(.05+.07*t(5)),r+.1*o],c=[u[0]-o*(.25+.05*t(6)),u[1]+o*(.05+.04*t(7))],h=X(c,-(.1+.18*t(8)),3*(n-.05)/4+.05),d=[Math.max(.2,h[0]+o*(.1+.16*t(11))+.2*i(12)),h[1]+o*(.05+.05*t(13))],m=X(d,(t(14)-.5)*.5+.4*i(15),(n-.02)/4+.02);return{across:l,front:[f,[f[0]+.12*i(10),r],u,c,h,d,m],rake:.22*i(16)}}function J([e,t],[a,r],s,l){let o=Math.hypot(a-e,r-t),[i,n]=[(a-e)/o,(r-t)/o],f=(a,r)=>[a,t+n*r-.003*i,e+i*r+.003*n],[u,c,h]=[l,o-l,s/2];return[f(-h,u),f(h,u),f(h,c),f(-h,c)]}let ee=(e,t,[a,r],[s,l])=>[[e,r,a],[t,r,a],[t,l,s],[e,l,s]];function et(e,t,[a,r],[s,l]){let o=([t,a])=>[e,a,t];return t>0?[o(s),o(a),o(r),o(l)]:[o(a),o(s),o(l),o(r)]}let ea=([e,t],a)=>[e+(a<2?0:.03),t];function er({sheet:e},{across:t,front:a,rake:r},{body:s,art:l,edge:o,panel:i,black:n,steel:f}){let u=t/2,c=t-.044,[h,d,m,p,v,g,b]=a,w=([e,t,a])=>[e+r*(t-h[1]),t,a],x=([t,a,r,s],l,o)=>e([w(t),w(a),w(r),w(s)],l,o),y=a.slice(1).map((e,t)=>{let r=a[t]??h;return{nth:t,low:r,high:e,lowRim:ea(r,t),highRim:ea(e,t+1)}}),k=d[1]-h[1],M=e=>{let t=e*(u+.003),[a,r]=[h[1]+.1*k,.8*k],s=h[0]/2,[l,o]=[s+r/8,s-r/8],i=(e,a)=>[t,a,e];return e>0?[i(o,a),i(o,a+r),i(l,a+r),i(l,a)]:[i(l,a),i(l,a+r),i(o,a+r),i(o,a)]},O=Math.min(.26,.45*k),R=([e,t],[a,r],s)=>ee(e,e+a,[h[0]+(d[0]-h[0])*((t-h[1])/k)+s,t],[h[0]+(d[0]-h[0])*((t+r-h[1])/k)+s,t+r]),S=h[1]+.3*k;return[x(J(p,v,c-.05,.025),"screen",l),x(J(g,b,c-.02,.01),"screen",l),x(J(m,p,c-.05,.015),"plastic",i),x(M(1),"plastic",l),x(M(-1),"plastic",l),...y.flatMap(({nth:e,low:t,high:a,lowRim:r,highRim:l})=>[x(ee(-c/2,c/2,t,a),"wood",0===e?s:n),...[1,-1].flatMap(i=>[x(et(i*u,i,[[0,t[1]],[0,a[1]]],[r,l]),"wood",s),x(i>0?ee(c/2,u,r,l):ee(-u,-c/2,r,l),"plastic",o),...e<2||e>4?[]:[x(et(i*c/2,-i,[t,a],[r,l]),"wood",n)]])]),x(ee(-u,u,ea(b,6),[0,b[1]]),"wood",s),x(ee(-u,u,[0,b[1]],[0,h[1]]),"wood",s),x(R([-O/2,S],[O,O],.003),"metal",f),...[-O/3,O/6].map(e=>x(R([e,S+.55*O],[O/6,.25*O],.006),"screen",0xff7020))].flat()}let es=[1317434,1710620,3806266,1325610,4855316,5913116,0xb8b0a0],el=[0xd02020,0xe8b010,2121928,2134080,0xd050a0,1616040,0xe87018],eo=e=>{let t=V(el,e(1));return{body:V(es,e(0)),art:t,edge:.35>e(3)?789518:V(el,e(2)),panel:2368552,black:789518,steel:5263958}},ei={"arcade-cabinet":{cornered:!0,rowed:!0,islanded:!0,build:(e,t)=>{let a=t(9),r=eo(t);if(a<.12){let a=Z(e,t,{base:.74,chin:.82,stoutness:.46,across:.5});return[er(e,a,r),e.block([0,.7,.02],[.56,.04,.56],"wood",789518),e.block([0,0,.12],[.34,.7,.3],"wood",789518)].flat()}let s=Z(e,t,{base:0,chin:.82+.06*t(18),stoutness:.62+.1*t(19),across:a>.86?.92:.62+.08*t(17)});return er(e,s,r)}},"cocktail-cabinet":{gap:[.35,1],turn:.5,islanded:!0,build:({block:e,panel:t},a)=>{let{body:r,art:s,edge:l}=eo(a),[o,i,n]=[.62,.7,.74],f=.09+i;return[t([-.26,n+.003,.2+.39],[.52,0,0],[0,0,-.39],"screen",s),t([-.22,n-.14,f+.003],[.44,0,0],[0,.11,0],"screen",s),t([-.24,n-.151,f+.14],[.48,0,0],[0,0,-.13],"plastic",2368552),...[1,-1].map(e=>t([e*(o/2+.003),n-.17,.44+.28*e],[0,0,-.56*e],[0,.14,0],"plastic",s)),e([0,n-.2,.09],[o,.18,i],"wood",r),e([0,n-.02,.07],[o+.06,.02,i+.04],"plastic",l),e([0,n-.17,f],[.52,.018,.15],"wood",789518),e([0,.04,.3],[.2,n-.24,.28],"wood",789518),e([0,0,.16],[.5,.04,.56],"metal",5263958)].flat()}}};var en=e.i(754118);e.i(812361);var ef=e.i(789137),eu=e.i(393592);e.i(414680);var ec=e.i(93699),eh=e.i(624056),ed=e.i(43727);e.i(211076),e.i(838275);var em=e.i(827474);let ep={round:.16,square:.152,deep:.036},ev=ep.deep+.002,eg=2*Math.PI,eb=(e,t,a=0)=>[Math.sin(e)*t+Math.cos(e)*a,Math.cos(e)*t-Math.sin(e)*a],ew=(e,t,[a,r],s,l)=>P(e,[eb(t*eg,a),eb(t*eg,r)],[s,ev+.001],"plastic",l),ex={strokes:[[0,0,0,1]],wide:.34},ey={strokes:[[-.3,1,0,0],[0,0,.3,1]],wide:.72},ek={strokes:[[-.28,0,.28,1],[-.28,1,.28,0]],wide:.72},eM="XII I II III IIII V VI VII VIII IX X XI".split(" ").map(e=>Array.from(e,e=>"I"===e?ex:"V"===e?ey:ek)),eO={tall:.03,foot:.103,thick:.0036},eR=(e,t)=>Array.from({length:e},(e,a)=>t(a)).flat(),eS={strokes:(e,t)=>eR(12,a=>{let[r,s]=a%3==0?[.03,.009]:[.018,.005];return ew(e,a/12,[.136-r,.136],s,t)}),minutes:(e,t)=>eR(60,a=>{let[r,s]=a%5==0?[.026,.008]:[.009,.002];return ew(e,a/60,[.136-r,.136],s,t)}),quarters:(e,t)=>eR(4,a=>ew(e,a/4,[.136-.034,.132],.011,t)),roman:function(e,t){let{tall:a,foot:r,thick:s}=eO;return eM.flatMap((l,o)=>{let i=o/12*eg,n=-l.reduce((e,{wide:t})=>e+t,0)/2;return l.flatMap(({strokes:l,wide:o})=>{let f=n+o/2;return n+=o,l.flatMap(([l,o,n,u])=>P(e,[eb(i,r+o*a,(f+l)*a),eb(i,r+u*a,(f+n)*a)],[s,ev+.001],"plastic",t))})})}},eL=[.02,.022,.036],eA=[.008,.016,.022],ez=[.13,.003];var eE=e.i(68276);let eT=[.36,.15,.05],eN=[.32,.112],eI={wide:.04,tall:.074,thick:.0095},eF=[-.112,-.05,.05,.112],eW={off:.016,size:.01},eq=[["a",[0,1],[1,1]],["b",[1,1],[1,.5]],["c",[1,.5],[1,0]],["d",[0,0],[1,0]],["e",[0,0],[0,.5]],["f",[0,.5],[0,1]],["g",[0,.5],[1,.5]]],eC=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgedc","abc","abcdefg","abcdfg"];function eD([e,t],[a,r],s){let l=s/Math.hypot(a-e,r-t);return[e+(a-e)*l,t+(r-t)*l]}function e_(e,t,[a,r],s,l){let{wide:o,tall:i,thick:n}=eI,f=([e,t])=>[a+(e-.5)*o,(t-.5)*i];return eq.filter(([e])=>t.includes(e)).flatMap(([,t,a])=>{let[o,i]=[f(t),f(a)],u=.55*n;return P(e,[eD(o,i,u),eD(i,o,u)],[n,eT[2]+.001*r],s,l)})}let eG=(e,{hungAt:t})=>H(e,[0,t*r.G,0]),eH=[["plastic",1316119],["plastic",0xe4e0d4],["metal",0xc4c8cc],["metal",9212050],["wood",6963750],["plastic",0x9a2420]],eP=[{face:0xf2f0e8,ink:1316119,quick:0xd01818},{face:0xe6d4a6,ink:2891284,quick:9186326},{face:1579291,ink:0xf0ecde,quick:0xe8a020},{face:0xc2d4c0,ink:1979434,quick:0xc03018}],eB=["strokes","minutes","quarters","roman"],e$=[{hours:[.08,.012],minutes:[.122,.008]},{hours:[.076,.007],minutes:[.126,.0045]},{hours:[.086,.018],minutes:[.128,.013]}],eK=[0xff301c,0xff301c,4783992,0xffa428];var ej=e.i(10012);let eU=eu.F.uniform(0,1),eY=eu.F.over(eu.F.key({k:eu.F.int}),eU),eQ=["dryer","towels","changing-table"],eV=eu.F.struct({restroom:eu.F.struct({bank:eu.F.struct({place:eU,count:eU,corner:eU,deep:eU,roomy:eU,hinge:eU,wide:eU,look:eY}),stall:eu.F.over(eu.F.key({i:eu.F.int}),eu.F.struct({shut:eU,angle:eU,look:eY})),sinks:eu.F.struct({place:eU,count:eU,along:eU,look:eY}),urinals:eu.F.struct({here:eU,count:eU,look:eY}),clock:eu.F.struct({look:eY}),hung:eu.F.over(eu.F.key(eQ),eu.F.struct({here:eU,look:eY})),loose:eu.F.over(eu.F.key(["wet-floor-sign","mop","pipes"]),eu.F.struct({here:eU,look:eY,spot:eu.F.over(eu.F.key({t:eu.F.int}),eu.F.struct({u:eU,v:eU}))}))})}),eX=e=>t=>e.at({k:t}),eZ=(e,t)=>e[Math.floor(t*e.length)],eJ=[0,1,2,3],e0={from:r.H*r.G,to:(1-r.H)*r.G};function e2({wall:e},t,a=0){let{point:s,direction:l}=c(e,a/r.G,r.H);return n(m(t,!0),s,l)}let e1=({wall:e,from:t,to:a},s)=>T(M(1-r.H-s/r.G,t/r.G,1-r.H,a/r.G),e),e3=(e,t)=>eJ.flatMap(a=>(function(e,t,a){let s=e1({wall:0,...e0},t),l=a.map(t=>T(t,(4-e)%4)).filter(e=>R(e,s,-1e-9)).map(({least:e,most:t})=>({from:e[2]*r.G,to:t[2]*r.G})).toSorted((e,t)=>e.from-t.from),{from:o,to:i}=e0,n=[],f=o;for(let t of[...l,{from:i,to:i}])t.from>f&&n.push({wall:e,from:f,to:t.from}),f=Math.max(f,t.to);return n})(a,e,t)),e5=(e,t,a)=>e3(e,t).map(({wall:e,from:t,to:a})=>({wall:e,from:Math.max(t,.26),to:Math.min(a,r.G-.26)})).filter(e=>(({from:e,to:t})=>t-e)(e)>=a);function e4(e){let{least:t,most:a}=e1(e,.1);return[(t[0]+a[0])/2*r.G,(t[2]+a[2])/2*r.G]}function e6(e,t){let[[a,r],[s,l]]=[e4(e),e4(t)];return Math.hypot(a-s,r-l)}let e8=[1,0,1,0],e7={dryer:{share:.65,size:[.45,.24]},towels:{share:.6,size:[.5,.46]},"changing-table":{share:.3,size:[1,.24]}},e9={size:[.44,.08],hungAt:{alone:1.88*r.c,overSinks:2.12*r.c}},te=e=>({...(0,en.O)(e,"wall"),midway:(({from:e,to:t})=>(e+t)/2)(e)});function tt(e,{from:t,to:a,spaced:r},{count:s,along:l=.5,look:o}){let i=(0,ej.O)(Math.floor((({from:e,to:t})=>t-e)(e)/r),1,a),n=Math.min(t,i),f=n+Math.floor(s*(i-n+1)),u=e.from+l*((({from:e,to:t})=>t-e)(e)-f*r);return{...e,from:u,to:u+f*r,middles:Array.from({length:f},(e,t)=>u+(t+.5)*r),vary:eX(o)}}let ta=e=>e.toSorted((e,t)=>(({from:e,to:t})=>t-e)(t)-(({from:e,to:t})=>t-e)(e)),tr=(e,t,a)=>M((e-a)/r.G,(t-a)/r.G,(e+a)/r.G,(t+a)/r.G);function ts(e){var t;let a,s,l=(a=e.grain,(0,eu.P)(eV,(0,ef.D)(String(a))).restroom),o=[...G(e),M(.4,.4,.6,.6)],i=function(e,{bank:t,stall:a},r){let s=(0,ej.h)(1.45,1.58,t.deep),l=function({doors:e},{place:t},a,r){let s=e3(a,r).map(e=>({stretch:e,most:Math.min(5,Math.floor((({from:e,to:t})=>t-e)(e)/.86))})).filter(({most:e})=>e>=2),l=s.filter(({stretch:{wall:t}})=>!e.some((e,a)=>e&&(a===t||e8[a]===t))),o=l.length>0?l:s,i=Math.max(...o.map(({most:e})=>e)),n=o.filter(({most:e})=>e>=Math.min(i,3)),f=n.filter(({stretch:t})=>!0===e[(t.wall+2)%4]),u=eZ([...n,...f],t);if(void 0===u)throw Error("No wall for a restroom’s stalls");return u}(e,t,s,r),{wall:o,from:i,to:n}=l.stretch,f=function({stretch:e,most:t},{count:a,roomy:r}){let s=Math.min(t,3),l=s+Math.floor(a*(t-s+1)),o=(({from:e,to:t})=>t-e)(e)-.86*l,i=r<.4&&o>.74,n=l-!!i,f=(({from:e,to:t})=>t-e)(e)-1.5*!!i,u=f-1.02*n<.8?f/n:1.02;return[...Array.from({length:n},()=>u),...i?[1.5]:[]]}(l,t),u=t.corner<.5,c=t.hinge<.5?"left":"right",h=Math.floor(t.wide*f.length),d=0,m=f.map((e,t)=>{let r=u?i+d:n-d-e,s={from:r,to:r+e};d+=e;let{shut:l,angle:f,look:m}=a.at({i:t}),p=l<.35?0:(0,ej.h)(.12,1.45,f),v=Math.min(e,1.02)/2;return{wall:o,...s,vary:eX(m),door:{midway:e<=1.02?(({from:e,to:t})=>(e+t)/2)(s):"left"===c?s.from+v:s.to-v,angle:t===h?(0,ej.h)(1.38,1.5,f):p,hinge:c},isForDrawing:t===h}});return{wall:o,from:u?i:n-d,to:u?i+d:n,deep:s,stalls:m,vary:eX(t.look)}}(e,l,[...o,...C(e,2/r.G)]);o.push(e1(i,i.deep+.75));let n=ta(e5(.56,o,.8)),f=eZ(n.filter(e=>(({from:e,to:t})=>t-e)(e)>=2.2),l.sinks.place)??n[0];if(void 0===f)throw Error("No wall for a restroom’s sinks");let u=tt(f,{from:2,to:4,spaced:.78},{here:0,...l.sinks});o.push(e1(u,.56+.6));let[c]=ta(e5(.4,o,1.5)),h=void 0===c||l.urinals.here>.6?null:tt(c,{from:2,to:4,spaced:.72},l.urinals);null!==h&&o.push(e1(h,.4));let d=(e,t,a)=>{let r,[s]=(r=e5(a,o,t),r.flatMap(e=>[{...e,to:e.from+t},{...e,from:e.to-t}]).toSorted((t,a)=>e6(t,e)-e6(a,e)));return void 0===s?null:(o.push(e1(s,a)),te(s))},m=d(u,...e9.size),p={...m??te(u),hungAt:e9.hungAt[null===m?"overSinks":"alone"],look:(s=(t=eX(l.clock.look))(0))<.16?{kind:"digital",light:V(eK,t(1))}:{kind:s<.4?"square":"round",body:V(eH,t(2)),paints:V(eP,t(3)),marks:V(eB,t(4)),hands:V(e$,t(5)),hasSeconds:.85>t(6)}},v=eQ.flatMap(e=>{let{here:t,look:a}=l.hung.at(e),{share:r,size:s}=e7[e],o=t<r?d(u,...s):null;return null===o?[]:[{as:e,...o,vary:eX(a)}]}),g=l.loose.at("mop"),b=g.here<.22?d(i,.5,.45):null,w=l.loose.at("wet-floor-sign"),x=l.loose.at("pipes");return{bank:i,sinks:u,urinals:h,clock:p,hung:v,pipes:x.here<.6?{vary:eX(x.look)}:null,mop:null===b?null:{...b,vary:eX(g.look)},sign:w.here<.3?function({look:e,spot:t},a){let{from:r,to:s}=e0;for(let l=0;l<8;l+=1){let{u:o,v:i}=t.at({t:l}),n=(0,ej.h)(r+.3,s-.3,o),f=(0,ej.h)(r+.3,s-.3,i);if(L(tr(n,f,.3),a))return{at:[n,f],turn:e.at({k:0}),vary:eX(e)}}return null}(w,o):null}}e.s(["V",0,(e,t)=>e2(e,function(e,t,a){let{look:r}=t;return eG("digital"===r.kind?function(e,{light:t},a){let r=Math.floor(60*a),[s,l]=[Math.floor(r/60),r%60];return[s/10,s%10,l/10,l%10].flatMap((r,s)=>{let[l,o]=[eC[Math.floor(r)],eF[s]];if(void 0===l||void 0===o)throw Error(`No clock says ${String(a)}`);return e_(e,l,[o,3],"screen",t)})}(e,r,a):function({beam:e},{hands:t,hasSeconds:a,paints:r},s){let{ink:l,quick:o}=r;return[{hand:t.hours,turns:em.E/12,paint:l},{hand:t.minutes,turns:em.E,paint:l},...a?[{hand:ez,turns:60*em.E,paint:o}]:[]].flatMap(({hand:[t,a],turns:r,paint:l},o)=>{let i=s/em.E*r%1*eg,n=e=>[...eb(i,e),ev+(eA[o]??0)];return e(n(-(eL[o]??0)),n(t),a,"plastic",l)})}(e,r,a),t)}(Q(e.room),e,(0,em.f)(e.pace,t).oclock),e.midway),"W",0,e=>e.isRestroom?{...(0,en.O)(e,"room"),...ts(e).clock,pace:(0,em.$)(e.room,e.grain)}:null],400561);var tl=e.i(872093);let to=[6974010,0xa87a2a,5913130,2775642,8006192,6974064],ti=e=>Math.min(255,e+24),tn=e=>ti(e>>16)<<16|ti(e>>8&255)<<8|ti(255&e),tf=(e,t)=>({block:a},r)=>{let s=V(to,r(0)),l=(e-.4)/t;return[a([0,.1,0],[e,.3,.9],"fabric",s),a([0,.4,0],[e,.45,.25],"fabric",s),a([-e/2+.1,.4,.25],[.2,.2,.65],"fabric",s),a([e/2-.1,.4,.25],[.2,.2,.65],"fabric",s),...Array.from({length:t},(e,r)=>a([(r-(t-1)/2)*l,.4,.25],[l-.02,.12,.62],"fabric",tn(s))),a([0,0,.06],[e-.1,.1,.06],"wood",4861980),a([0,0,.78],[e-.1,.1,.06],"wood",4861980)].flat()},tu={sofa:{build:tf(1.9,2)},armchair:{build:tf(.95,1),cornered:!0},"floor-lamp":{cornered:!0,gap:[.03,.12],build:({prism:e,beam:t},a)=>[e([0,0,.23],.16,.03,"metal",1447706),t([0,.03,.23],[0,1.4,.23],.025,"metal",0xb09a60),e([0,1.36,.23],.21,.3,"paper",0xf0dcb0,{top:.13,lid:V([0xf0dcb0,0xfff4d0],a(0))})].flat()},tv:{build:({block:e,panel:t,beam:a})=>[e([0,0,0],[1.1,.45,.42],"wood",4861980),e([0,.45,.02],[.72,.56,.38],"plastic",2762274),t([-.32,.51,.401],[.48,0,0],[0,.42,0],"screen",0xc8d4e0),t([.2,.51,.401],[.12,0,0],[0,.42,0],"rubber",1447706),e([.26,.82,.4],[.05,.05,.02],"metal",0xb0b0a8),e([.26,.72,.4],[.05,.05,.02],"metal",0xb0b0a8),a([0,1.01,.2],[-.3,1.45,.16],.012,"metal",0xb0b0a8),a([0,1.01,.2],[.3,1.45,.16],.012,"metal",0xb0b0a8)].flat()},bed:{build:({block:e},t)=>{let a=V([8006192,2767466,5925434,0xa88a3a,9079440],t(0));return[e([0,0,0],[1,.88,.06],"wood",4861980),e([0,0,.1],[.84,.15,1.85],"wood",1447706),e([0,.15,.06],[.96,.2,1.96],"wood",4861980),e([0,.35,.08],[.9,.17,1.9],"fabric",0xd8d2c0),e([0,.52,.12],[.6,.1,.36],"fabric",0xeeeae0),e([0,.5,.62],[.94,.045,1.38],"fabric",a)].flat()}},mattress:{gap:[.02,.3],build:({slab:e,panel:t},a)=>.45>a(0)?[e([-.45,0,.4],[[.9,0,0],[0,1.86,-.38],[0,.04,.19]],"fabric",0xd8d2c0),...[.15,.4,.65,.9].map(e=>t([-.45,1.86*e+.041,.4+-.38*e+.191],[.9,0,0],[0,.05,-.0102],"fabric",8030880))].flat():[e([-.45,0,0],[[.9,0,0],[0,.19,0],[0,0,1.9]],"fabric",0xd8d2c0),...[.2,.6,1,1.4,1.8].map(e=>t([-.45,.191,e],[.9,0,0],[0,0,-.05],"fabric",8030880))].flat()},wardrobe:{build:({block:e,panel:t,slab:a},r)=>{let s=V([4861980,6965802,2761244],r(0)),l=.4>r(1),o=(e,a,r)=>t([e,.08,.601],[.57,0,0],[0,1.86,0],a,r);return[e([0,0,0],[1.2,2,.6],"wood",s),e([0,2,0],[1.26,.05,.63],"wood",s),o(.01,"wood",tn(s)),e([.07,1,.6],[.02,.14,.03],"metal",0xb09a60),...l?[o(-.58,"rubber",328966),a([-.58,.08,.6],[[.5132548483410257,0,.24793035444340122],[0,1.86,0],[-.008699310682224605,0,.018008942047053538]],"wood",tn(s))]:[o(-.58,"wood",tn(s)),e([-.07,1,.6],[.02,.14,.03],"metal",0xb09a60)]].flat()}},bookshelf:{build:({block:e,panel:t},a)=>{let r=[8006186,2771562,3824186,0xa88a4a,4864602,0xc8c0a8];return[e([0,0,0],[.9,1.9,.3],"wood",5913634),...Array.from({length:5},(e,s)=>{let l=.1+.36*s;return[t([-.41,l,.301],[.82,0,0],[0,.32,0],"rubber",526086),...[0,1,2].map(e=>t([-.4+.27*e+.04*a(6*s+e),l,.302],[.12+.1*a(6*s+e+3),0,0],[0,.2+.09*a(40+3*s+e),0],"paper",V(r,a(60+3*s+e))))].flat()})].flat()}},rug:{gap:[.2,.6],turn:.3,build:({panel:e},t)=>{let a=V([8003364,2046554,5921338,9071162],t(0)),r=(t,a,r)=>e([-.8+t,a,1.1-t],[1.6-2*t,0,0],[0,0,-(1.1-2*t)],"fabric",r);return[r(0,.008,0xd8c8a0),r(.07,.009,a),r(.2,.01,0xd8c8a0),r(.24,.011,a),r(.42,.012,tn(a))].flat()}}},tc=[0xd02020,0xe8b010,2121928,2134080,0xd050a0],th={desk:{build:({block:e,panel:t},a)=>{let r=.5>a(0)?1:-1;return[e([0,.7,0],[1.4,.03,.7],"wood",0xb89868),e([-.67,0,.02],[.03,.7,.64],"metal",9080710),e([.67,0,.02],[.03,.7,.64],"metal",9080710),e([0,.3,.02],[1.31,.38,.02],"metal",9080710),e([.44*r,.12,.1],[.4,.58,.56],"metal",0x9a9f96),e([-(.2*r),.73,.2],[.07,.1,.07],"plastic",1842464),e([-(.2*r),.83,.2],[.5,.33,.04],"plastic",1842464),t([-(.2*r)-.23,.85,.241],[.46,0,0],[0,.29,0],"screen",0x9ab8d8),e([-(.2*r),.73,.42],[.4,.02,.13],"plastic",0xd8d8d0)].flat()}},"office-chair":{gap:[.15,.7],turn:Math.PI,build:({block:e},t)=>{let a=V([2763828,2046554,5906212],t(0));return[e([0,.04,.27],[.6,.04,.06],"plastic",1842464),e([0,.04,0],[.06,.04,.6],"plastic",1842464),e([0,.08,.27],[.06,.34,.06],"metal",9080710),e([0,.42,.07],[.48,.07,.46],"fabric",a),e([0,.55,.07],[.44,.5,.06],"fabric",a),e([-.26,.62,.15],[.05,.03,.3],"plastic",1842464),e([.26,.62,.15],[.05,.03,.3],"plastic",1842464),e([-.26,.49,.28],[.04,.13,.04],"plastic",1842464),e([.26,.49,.28],[.04,.13,.04],"plastic",1842464)].flat()}},"filing-cabinet":{build:({block:e,panel:t},a)=>{let r=V([9080710,7305834,0xa8a088],a(0));return[e([0,0,0],[.47,1.32,.62],"metal",r),...[0,1,2,3].flatMap(s=>{let l=.04+.32*s,o=s===Math.floor(8*a(1))?.12:.006;return[o>.1?e([0,l,.62],[.43,.29,o],"metal",r):t([-.215,l,.62+o],[.43,0,0],[0,.29,0],"metal",0xb0b4aa),e([0,l+.19,.62+o],[.13,.02,.02],"metal",1842464)]})].flat()}},"water-cooler":{cornered:!0,build:({block:e,panel:t,prism:a})=>[e([0,0,0],[.32,.95,.32],"plastic",0xd8d8d0),a([0,1,.16],.135,.36,"glass",5937872,{top:.12}),a([0,.95,.16],.05,.05,"glass",5937872,{lid:null}),t([-.11,.52,.321],[.22,0,0],[0,.26,0],"rubber",1842464),e([-.05,.68,.32],[.03,.05,.035],"plastic",0xc02020),e([.05,.68,.32],[.03,.05,.035],"plastic",2117824),e([0,.52,.32],[.22,.02,.07],"plastic",0x9a9a94)].flat()},copier:{build:({block:e,panel:t})=>[e([0,0,0],[.6,.6,.6],"plastic",0x9a9a94),e([0,.6,0],[.66,.3,.62],"plastic",0xd8d8d0),e([0,.9,.04],[.6,.07,.44],"plastic",0xb4b4ac),e([.1,.9,.5],[.42,.03,.12],"plastic",1842464),t([.02,.931,.6],[.14,0,0],[0,0,-.08],"screen",8048800),e([-.45,.68,.14],[.24,.02,.36],"plastic",0xb4b4ac),t([-.55,.701,.46],[.2,0,0],[0,0,-.29],"paper",0xf0f0ea),t([-.28,.2,.601],[.56,0,0],[0,.015,0],"rubber",1842464),t([-.28,.4,.601],[.56,0,0],[0,.015,0],"rubber",1842464)].flat()},whiteboard:{build:({block:e,panel:t},a)=>{let r=V([1714810,8002074,1727018],a(0));return[e([0,1,0],[1.2,.9,.02],"metal",0xb8b8b0),t([-.57,1.03,.021],[1.14,0,0],[0,.84,0],"plastic",0xf2f2ee),e([0,.98,0],[.8,.02,.06],"metal",0xb8b8b0),...[0,1,2,3].map(e=>t([-.48+.2*a(2+e),1.72-.14*e,.022],[.3+.5*a(6+e),0,0],[0,.012,0],"plastic",r)),t([.1,1.15,.022],[.3,.22,0],[0,.012,0],"plastic",r)].flat()}},"cubicle-screen":{build:({block:e,panel:t},a)=>[e([0,.08,0],[.05,1.4,1.4],"fabric",V([7043722,8026730,9071194],a(0))),e([0,1.48,0],[.06,.03,1.42],"metal",9080710),e([0,0,1.4],[.06,1.51,.04],"metal",9080710),e([0,0,.2],[.34,.03,.06],"metal",9080710),e([0,0,1.1],[.34,.03,.06],"metal",9080710),t([.026,1,.75],[0,0,-.21],[0,.3,0],"paper",0xf0eee0),t([.026,.95,1.05],[0,0,-.2],[0,.2,0],"paper",0xf0e070),t([-.026,1.05,.5],[0,0,.3],[0,.21,0],"paper",0xe8e8e0)].flat()},bin:{gap:[.02,.2],cornered:!0,build:({block:e,prism:t},a)=>[t([0,0,.17],.13,.32,"plastic",3816512,{top:.16,lid:657930}),....6>a(0)?e([.03,.3,.12],[.12,.06,.1],"paper",0xe8e6dc):[]].flat()},"server-rack":{build:({block:e,panel:t},a)=>[e([0,0,0],[.6,2,1],"metal",1447706),t([-.26,.06,1.001],[.52,0,0],[0,1.88,0],"glass",790548),...Array.from({length:9},(e,r)=>t([-.22,.2+.19*r,1.002],[.1+.34*a(r),0,0],[0,.014,0],"screen",.25>a(20+r)?0xff9020:3211120)),e([0,.9,1],[.03,.2,.03],"metal",9080710)].flat()},"wall-clock":{build:({disc:e,beam:t,panel:a},r)=>{let s=12*r(0),l=(e,a,r)=>t([0,2,.05],[Math.sin(2*e*Math.PI)*a,2+Math.cos(2*e*Math.PI)*a,.05],r,"plastic",1447706);return[e([0,2,0],.17,.04,"plastic",1447706,{lid:0xf0efe8}),...[0,1,2,3].map(e=>{let[t,r]=[[0,.13],[.13,0],[0,-.13],[-.13,0]][e]??[0,0];return a([t-.01,2+r-.01,.041],[.02,0,0],[0,.02,0],"plastic",1447706)}),l(s/12,.08,.016),l(s%1,.12,.01)].flat()}},"notice-board":{build:({block:e,panel:t},a)=>[e([0,1.1,0],[1,.7,.025],"wood",9071176),t([-.47,1.13,.026],[.94,0,0],[0,.64,0],"paper",0xa87848),...Array.from({length:7},(e,r)=>{let s=.1+.12*a(r),l=.1+.16*a(10+r),o=(a(20+r)-.5)*.05;return t([-.44+r%4*.22+.04*a(30+r),1.16+.3*(r<4)+.04*a(40+r),.028],[s,o,0],[-o,l,0],"paper",V([0xf0eee4,0xf0eee4,0xf2e070,0xf0b0b8,0xb0d8f0],a(50+r)))})].flat()},"exit-sign":{build:({block:e,panel:t})=>{let a=(e,a,r,s)=>t([e,2.14+a,.051],[r,0,0],[0,s,0],"screen",0xd0ffe0),r=(e,a)=>t([e,2.14,.051],[.02,0,0],[a,.1,0],"screen",0xd0ffe0);return[e([0,2.1,0],[.46,.18,.05],"plastic",944688),a(-.19,0,.02,.1),a(-.17,0,.05,.02),a(-.17,.04,.04,.02),a(-.17,.08,.05,.02),r(-.09,.06),r(-.03,-.06),a(.03,0,.02,.1),a(.11,0,.02,.1),a(.08,.08,.08,.02)].flat()}},vent:{build:({block:e,panel:t})=>[e([0,.18,0],[.5,.32,.015],"metal",0xc4c4bc),...Array.from({length:6},(e,a)=>t([-.22,.215+.045*a,.016],[.44,0,0],[0,.025,0],"rubber",657930))].flat()},radiator:{build:({block:e})=>[...Array.from({length:8},(t,a)=>e([-.42+.12*a,.15,.03],[.09,.6,.09],"metal",0xe6e4da)),e([.55,.17,.05],[.14,.05,.05],"metal",0xb8bcc0)].flat()},socket:{build:({block:e,panel:t})=>[e([0,.28,0],[.16,.09,.012],"plastic",0xe6e4da),...[-.055,-.025,.025,.055].map(e=>t([e-.006,.31,.013],[.012,0,0],[0,.03,0],"rubber",657930))].flat()},"fire-extinguisher":{build:({block:e,prism:t,panel:a,beam:r})=>[e([0,.55,0],[.12,.04,.03],"metal",1447706),t([0,.3,.1],.08,.45,"metal",0xc01410),e([0,.75,.07],[.05,.05,.06],"metal",0xc01410),e([0,.8,.05],[.07,.05,.12],"plastic",1447706),r([.04,.8,.1],[.11,.45,.1],.025,"rubber",1447706),a([-.03,.45,.176],[.06,0,0],[0,.16,0],"paper",0xf0eee4)].flat()},payphone:{build:({block:e,panel:t,beam:a})=>[e([-.27,.9,0],[.02,.95,.3],"plastic",0x9aa8b0),e([.27,.9,0],[.02,.95,.3],"plastic",0x9aa8b0),e([0,1.85,0],[.56,.1,.32],"plastic",2050714),e([0,1.05,0],[.3,.5,.15],"metal",2763824),e([-.09,1.2,.15],[.06,.26,.05],"plastic",789516),a([-.09,1.2,.17],[.02,.92,.12],.015,"metal",0xb8bcc0),t([0,1.2,.151],[.1,0,0],[0,.13,0],"metal",0xb8bcc0),t([0,1.4,.151],[.1,0,0],[0,.04,0],"screen",6344832),t([.02,1.08,.151],[.06,0,0],[0,.05,0],"rubber",1447706)].flat()},pipe:{cornered:!0,build:({block:e,prism:t,disc:a},r)=>{let s=V([8027256,9058842,3828298],r(0));return[t([-.07,0,.1],.055,2.3,"metal",s,{sides:6,lid:null}),t([.08,0,.07],.03,2.3,"metal",0xb0a890,{sides:6,lid:null}),e([0,.5,0],[.26,.04,.05],"metal",1447706),e([0,1.8,0],[.26,.04,.05],"metal",1447706),t([-.07,1.36,.1],.07,.05,"metal",s,{sides:6}),a([-.07,1.1,.16],.09,.02,"metal",0xc02018),e([-.07,1.085,.1],[.03,.03,.07],"metal",1447706)].flat()}},mirror:{build:({block:e,panel:t})=>[e([0,.95,0],[.6,.92,.02],"wood",3811868),t([-.27,.98,.021],[.54,0,0],[0,.86,0],"glass",0x9aacb4),e([0,.88,0],[.5,.02,.1],"wood",3811868)].flat()},window:{build:({block:e,panel:t},a)=>[t([-.5,.9,.01],[1,0,0],[0,1.1,0],"glass",V([791588,4864592,0xa8b4b8],a(0))),e([0,.86,0],[1.14,.04,.11],"wood",0xe6e4da),e([0,2,0],[1.1,.05,.05],"wood",0xe6e4da),e([-.525,.9,0],[.05,1.1,.05],"wood",0xe6e4da),e([.525,.9,0],[.05,1.1,.05],"wood",0xe6e4da),e([0,.9,0],[.04,1.1,.035],"wood",0xe6e4da),e([0,1.5,0],[1,.04,.035],"wood",0xe6e4da)].flat()},curtain:{build:({block:e,panel:t},a)=>{let r=V([0xb08a2a,6954794,5925450,0xc8c0b0],a(0)),s=e=>[-.6+1.2*e/12,e%2==0?.03:.09];return[e([0,2.17,.02],[1.3,.03,.03],"metal",0xb8bcc0),...Array.from({length:12},(e,a)=>{let[l,o]=s(a),[i,n]=s(a+1);return t([l,.08,o],[i-l,0,n-o],[0,2.09,0],"fabric",r)})].flat()}},"potted-plant":{cornered:!0,gap:[.02,.1],build:({prism:e,beam:t},a)=>{let{pot:r,stem:s,lean:l,out:o,foliage:i,sides:n}=tl.Q,f=tl.Q.tall(a(0)),u=V([2779690,3832368,2054714],a(1));return[e([0,0,o],r.foot,r.height,"plastic",0x9a5030,{top:r.rim,lid:2759184}),t([0,r.height,o],[l,r.height+f,o],s,"wood",4861980),...i.slice(1).map((t,a)=>{let r=i[a]??t,s=(0,tl.i)(r.at,f);return e([0===a?0:l,s,o],r.radius,(0,tl.i)(t.at,f)-s,"foliage",u,{sides:n,top:t.radius})})].flat()}},"cardboard-box":{gap:[.02,.4],turn:.5,build:({block:e,panel:t},a)=>{let r=(a,r,s,l)=>[...e([a,r,s],[l,.7*l,.8*l],"paper",0xa8824e),...t([a-.03,r+.7*l+.001,s+.8*l],[.06,0,0],[0,0,-(.8*l)],"paper",0xd8c490),...t([a-.03,r+.45*l,s+.8*l+.001],[.06,0,0],[0,.25*l,0],"paper",0xd8c490)];return[r(0,0,0,.55),.5>a(0)?r(.05,.385,.03,.4):[],.35>a(1)?r(.52,0,.06,.38):[]].flat()}},bench:{build:({block:e},t)=>{let a=V([9067056,6978138,0x9a8a6a],t(0));return[...[.02,.16,.3].map(t=>e([0,.42,t],[1.5,.04,.12],"wood",a)),e([0,.58,0],[1.5,.1,.03],"wood",a),e([0,.74,0],[1.5,.1,.03],"wood",a),...[-.62,.62].flatMap(t=>[e([t,0,.03],[.05,.42,.4],"metal",1447706),e([t,.42,.03],[.05,.44,.04],"metal",1447706)])].flat()}},locker:{build:({block:e,panel:t},a)=>{let r=V([5925498,5929562,0xa89a78,0xb05a2a,8026744],a(0)),s=Math.floor(6*a(1));return[e([0,0,0],[.92,1.8,.45],"metal",r),...[-.3,0,.3].flatMap((a,l)=>[t([a-.14,.08,.451],[.28,0,0],[0,1.68,0],"metal",l===s?657932:0xc8c8c0),...l===s?[e([a-.14,.08,.45],[.015,1.68,.27],"metal",r)]:[t([a-.1,1.5,.452],[.2,0,0],[0,.02,0],"rubber",1447706),t([a-.1,1.44,.452],[.2,0,0],[0,.02,0],"rubber",1447706),e([a+.1,.9,.45],[.02,.1,.03],"metal",1447706)]])].flat()}},"vending-machine":{build:({block:e,panel:t},a)=>[e([0,0,0],[.9,1.83,.8],"plastic",V([0xb01c1c,1850010,1866314,0xd8d4c8],a(0))),t([-.39,.55,.801],[.56,0,0],[0,1.15,0],"screen",0xffeec8),...Array.from({length:12},(e,r)=>t([-.36+r%4*.135,.62+.36*Math.floor(r/4),.802],[.09,0,0],[0,.2,0],"plastic",V([0xc03020,2121920,0xd0a020,3182656,8401040],a(1+r)))),t([-.39,.2,.801],[.56,0,0],[0,.22,0],"rubber",1447706),t([.23,.9,.801],[.14,0,0],[0,.3,0],"metal",0xb0b4b8),t([.24,1.3,.801],[.12,0,0],[0,.06,0],"screen",0xff6030)].flat()},"wet-floor-sign":{gap:[.25,.6],turn:Math.PI,build:({slab:e,panel:t})=>[0,1].flatMap(a=>{let r=0===a?1:-1,s=.2+.16*r,l=.2+.015*r,o=(e,a,o)=>t([-r*(.15-o),.62*e,s+e*(l-s)+.004*r],[r*(.3-2*o),0,0],[0,(a-e)*.62,(a-e)*(l-s)],"plastic",1447706);return[e([-.15,0,1===r?s-.012:s],[[.3,0,0],[0,.62,l-s],[0,0,.012]],"plastic",0xf2c200),o(.25,.6,.06),o(.7,.8,.11)].flat()})},"traffic-cone":{gap:[.1,.6],turn:.8,build:({block:e,prism:t})=>[e([0,0,0],[.36,.03,.36],"rubber",0xe85010),t([0,.03,.18],.13,.5,"plastic",0xf05a10,{top:.03}),t([0,.25,.18],.086,.1,"plastic",0xf0f0e8,{top:.066,lid:null})].flat()},ladder:{cornered:!0,build:({beam:e,block:t})=>[...[-.2,.2].map(t=>e([t,.03,.62],[t,2.1,.03],.05,"metal",0xb0b4b8)),...Array.from({length:6},(e,a)=>{let r=(a+.7)/6.6;return t([0,2.1*r,.62+-.59*r-.02],[.36,.03,.04],"metal",0xb0b4b8)})].flat()},...tu,"shopping-cart":{gap:[.1,.6],turn:1.2,build:({block:e,panel:t,beam:a})=>[e([0,.5,.12],[.5,.42,.8],"metal",0xc0c4c8),t([-.22,.921,.9],[.44,0,0],[0,0,-.76],"rubber",789518),...[.62,.76].flatMap(e=>[t([.251,e,.9],[0,0,-.76],[0,.03,0],"rubber",1447706),t([-.251,e,.14],[0,0,.76],[0,.03,0],"rubber",1447706)]),e([0,1,0],[.56,.04,.04],"plastic",0xc02020),a([-.23,.12,.2],[-.23,1,.03],.03,"metal",0xc0c4c8),a([.23,.12,.2],[.23,1,.03],.03,"metal",0xc0c4c8),e([0,.1,.12],[.44,.03,.82],"metal",0xc0c4c8),e([0,0,.16],[.46,.1,.08],"rubber",1447706),e([0,0,.82],[.46,.1,.08],"rubber",1447706)].flat()},"chair-stack":{cornered:!0,build:({block:e,beam:t,slab:a},r)=>{let s=V([0xd06020,2775706,9079428,0x9a2a2a],r(0)),l=.45+3*.1;return[...Array.from({length:4},(t,a)=>e([0,.45+.1*a,.06+.035*a],[.46,.03,.44],"plastic",s)),a([-.22,.48,.03],[[.44,0,0],[0,l-.45+.42,.125],[0,-.01,.03]],"plastic",s),...[-.2,.2].flatMap(e=>[t([e,.02,.04],[e,l,.2],.025,"metal",0xc0c4c8),t([e,0,.56],[e,l,.56],.025,"metal",0xc0c4c8)])].flat()}},slide:{build:({block:e,slab:t},a)=>{let r=V(tc,a(0)),s=V([2775706,2783802,9079428],a(1)),l=[0,-.92,1.75];return[e([-.27,0,.02],[.04,1.6,.6],"metal",s),e([.27,0,.02],[.04,1.6,.6],"metal",s),e([0,1.05,.02],[.5,.05,.6],"metal",s),...[.3,.6].map(t=>e([-.34,t,.1],[.1,.03,.44],"metal",s)),t([-.25,1.06,.62],[[.5,0,0],[0,.035,.018],l],"plastic",r),t([-.25,1.09,.62],[[.03,0,0],[0,.11,.057],l],"plastic",r),t([.22,1.09,.62],[[.03,0,0],[0,.11,.057],l],"plastic",r),e([0,0,2.3],[.44,.14,.05],"metal",s)].flat()}},"pool-ladder":{build:({beam:e,block:t})=>[...[-.24,.24].flatMap(t=>[e([t,0,.5],[t,.85,.5],.04,"metal",0xc0c4c8),e([t,.85,.5],[t,1.02,.36],.04,"metal",0xc0c4c8),e([t,1.02,.36],[t,1.02,.02],.04,"metal",0xc0c4c8)]),...[.2,.45,.7].map(e=>t([0,e,.45],[.48,.03,.1],"plastic",0xe8e8e0))].flat()},balloon:{gap:[.1,.6],build:({prism:e,block:t,beam:a},r)=>{let s=V(tc,r(0)),l=(r(1)-.5)*.2;return[e([0,2,.15],.05,.1,"rubber",s,{sides:6,top:.14,lid:null}),e([0,2.1,.15],.14,.09,"rubber",s,{sides:6,lid:null}),e([0,2.19,.15],.14,.11,"rubber",s,{sides:6,top:.06}),t([0,1.97,.135],[.03,.03,.03],"rubber",s),a([0,1.97,.15],[l,.95,.15],.008,"paper",0xf0f0ea)].flat()}},mannequin:{gap:[.05,.5],turn:.7,build:({block:e,prism:t,beam:a},r)=>{let s=V([0xd8cdbf,0xc8b8a8,0xe8e4dc,2763308],r(0)),l=r(1),o=[.3+.25*l,.82+.9*l,.2+(r(2)-.3)*.3];return[t([0,0,.2],.2,.025,"metal",0xc0c4c8),e([-.09,.025,.13],[.13,.85,.14],"plastic",s),e([.09,.025,.13],[.13,.85,.14],"plastic",s),e([0,.875,.11],[.36,.58,.19],"plastic",s),e([0,1.455,.16],[.09,.08,.09],"plastic",s),e([0,1.535,.11],[.16,.22,.19],"plastic",s),a([-.22,1.42,.2],[-.25,.82,.22],.09,"plastic",s),a([.22,1.42,.2],o,.09,"plastic",s)].flat()}},"lab-bench":{build:({block:e,panel:t,prism:a,beam:r},s)=>{let l=[3194976,3174608,0xd09020,0xc03080];return[e([0,0,.06],[1.7,.1,.6],"plastic",1447706),e([0,.1,.03],[1.76,.76,.68],"wood",0xa8b4b8),e([0,.86,0],[1.8,.04,.75],"rubber",789518),...[-.585,0,.585].map(e=>t([e-.27,.14,.711],[.54,0,0],[0,.68,0],"wood",0xc0ccd0)),...[-.4,-.22].map((e,t)=>a([e,.9,.4],.07,.17,"glass",V(l,s(t)),{sides:6,top:.02})),e([-.7,.9,.3],[.16,.03,.22],"metal",1447706),r([-.7,.93,.34],[-.7,1.2,.38],.05,"metal",0xd8d8d0),r([-.7,1.02,.44],[-.7,1.3,.5],.04,"metal",1447706)].flat()}},tank:{build:({block:e,panel:t},a)=>{let r=V([2050618,2771546,4868639],a(0)),s=-.3+.5*a(1);return[e([0,0,0],[1,.6,.5],"metal",9080722),e([0,.6,.02],[.96,.62,.46],"glass",r),e([0,1.22,0],[1,.04,.5],"metal",1447706),e([0,.58,0],[1,.04,.5],"metal",1447706),t([s,.8,.481],[.1,.03,0],[-.02,.3,0],"skin",0xc8c0a8),t([s+.03,1.08,.481],[.12,0,0],[0,.09,0],"skin",0xc8c0a8),t([s+.3,.7,.481],[.02,0,0],[0,.02,0],"glass",0xa8c8c0),t([s+.32,.86,.481],[.03,0,0],[0,.03,0],"glass",0xa8c8c0),t([s+.29,1.04,.481],[.02,0,0],[0,.02,0],"glass",0xa8c8c0)].flat()}},barrel:{gap:[.02,.3],cornered:!0,build:({prism:e,block:t,panel:a},r)=>{let s=V([2050682,9058842,0xd0a010,2775610],r(0));return[e([0,0,.3],.29,.88,"metal",s,{lid:3816510}),e([0,.28,.3],.3,.03,"metal",s,{lid:null}),e([0,.58,.3],.3,.03,"metal",s,{lid:null}),t([.12,.88,.26],[.06,.02,.06],"metal",1447706),a([-.09,.36,.572],[.18,0,0],[0,.18,0],"paper",0xf0d020)].flat()}},crate:{gap:[.02,.3],turn:.4,build:({block:e,panel:t})=>[e([0,0,0],[.8,.8,.8],"wood",0xb08a58),t([-.4,0,.801],[.1,0,0],[.7,.8,0],"wood",9070652),t([-.4,0,.802],[.8,0,0],[0,.1,0],"wood",9070652),t([-.4,.7,.802],[.8,0,0],[0,.1,0],"wood",9070652),t([.401,0,.8],[0,0,-.1],[0,.8,-.7],"wood",9070652),t([.402,0,.8],[0,0,-.8],[0,.1,0],"wood",9070652),t([.402,.7,.8],[0,0,-.8],[0,.1,0],"wood",9070652),t([-.401,0,0],[0,0,.1],[0,.8,.7],"wood",9070652),t([-.402,0,0],[0,0,.8],[0,.1,0],"wood",9070652),t([-.402,.7,0],[0,0,.8],[0,.1,0],"wood",9070652),t([-.4,.801,.8],[.1,0,0],[.7,0,-.8],"wood",9070652),t([-.15,.3,.803],[.3,0,0],[0,.05,0],"rubber",1447706)].flat()},drain:{gap:[.3,.8],build:({panel:e},t)=>{let[a,r,s]=.5>t(0)?[.32,.32,5]:[1.2,.18,12];return[e([-a/2,.006,r],[a,0,0],[0,0,-r],"metal",5921882),...Array.from({length:s},(t,l)=>e([-a/2+.03+l*(a-.06)/s,.007,r-.03],[(a-.06)/s*.55,0,0],[0,0,-(r-.06)],"rubber",263172))].flat()}},"cable-reel":{gap:[.02,.3],build:({disc:e,panel:t})=>[e([0,.5,0],.5,.05,"wood",0xb08a58),e([0,.5,.05],.31,.5,"rubber",921104,{lid:null}),e([0,.5,.55],.5,.05,"wood",0xb08a58),t([-.07,.43,.601],[.14,0,0],[0,.14,0],"rubber",328965),...[[-.25,0],[.25,0],[0,-.25],[0,.25]].map(([e=0,a=0])=>t([e-.02,.48+a,.601],[.04,0,0],[0,.04,0],"metal",9080722))].flat()},monolith:{gap:[.3,.7],build:({block:e})=>e([0,0,0],[1,2.25,.25],"glass",263173)},staircase:{build:({panel:e,beam:t})=>[...Array.from({length:10},(t,a)=>{let r=(a+1)*.2,s=(10-a)*.24;return[e([-.45,r,s],[.9,0,0],[0,0,-.24],"plastic",9210500),e([-.45,r-.2,s],[.9,0,0],[0,.2,0],"plastic",9210500),e([.45,0,s],[0,0,-.24],[0,r,0],"plastic",9210500),e([-.45,0,s-.24],[0,0,.24],[0,r,0],"plastic",9210500)].flat()}),t([.45-.03,1.05,2.4],[.45-.03,2.25,.3],.04,"metal",9080722),t([.45-.03,.2,2.38],[.45-.03,1.05,2.38],.04,"metal",9080722)].flat()},...ei},td={dryer:({block:e,disc:t,prism:a},r)=>[e([0,1.12,0],[.28,.24,.15],.5>r(1)?"metal":"plastic",.5>r(1)?0xc4c8cc:0xf4f3ec),t([0,1.24,.15],.036,.014,"metal",0xc4c8cc,{lid:9212050}),a([0,1.06,.09],.035,.06,"metal",9212050)].flat(),towels:(e,t)=>{let{block:a,panel:r}=e,s=.5>t(1)?0xc4c8cc:0xf4f3ec,l=.05+.13*t(2);return[a([0,1.2,0],[.29,.36,.11],"metal",s),r([-.05,1.28,.111],[.1,0,0],[0,.16,0],"plastic",1316119),r([-.1,1.2-l,.075],[.2,0,0],[0,l,-.015],"paper",0xece8dc),th.bin.build(e,t)].flat()},"changing-table":({block:e,panel:t})=>{let a=(e,a,r,s)=>t([e,a,.101],[r,0,0],[0,s,0],"plastic",2771578);return[e([0,.88,0],[.86,.5,.1],"plastic",0xb4b2a6),e([0,1.32,.1],[.3,.03,.02],"plastic",9210496),t([-.38,.93,.1005],[.76,0,0],[0,.34,0],"plastic",0xa6a498),a(-.09,1.08,.13,.05),a(.055,1.08,.05,.05),a(-.12,1.055,.24,.012)].flat()}};function tm({block:e,beam:t,prism:a},r,s,l){let o=a([0,s,l],.022,.02,"metal",0xc4c8cc,{sides:6}),i=l+.13;return r?[o,t([0,s,l],[0,s+.2,l],.02,"metal",0xc4c8cc),t([0,s+.2,l-.01],[0,s+.2,i],.02,"metal",0xc4c8cc),t([0,s+.205,i],[0,s+.15,i],.018,"metal",0xc4c8cc),e([-.08,s,l-.015],[.03,.045,.03],"metal",0xc4c8cc),e([.08,s,l-.015],[.03,.045,.03],"metal",0xc4c8cc)].flat():[o,a([0,s,l],.02,.1,"metal",0xc4c8cc,{sides:6}),t([0,s+.075,l],[0,s+.055,i],.024,"metal",0xc4c8cc),a([0,s+.105,l],.027,.02,"metal",0xc4c8cc)].flat()}let tp=({prism:e,beam:t},a,r)=>[e([0,a-.22,r],.018,.22,"metal",0xc4c8cc,{sides:6}),e([0,a-.26,r],.035,.09,"metal",0xc4c8cc,{sides:6}),t([0,a-.19,r],[0,a-.19,0],.03,"metal",0xc4c8cc)].flat(),tv={dark:["trim",3421238],speckled:["trim",0xb0aca0],steel:["metal",9212050]},tg=(e,t)=>({offWall:e*r.c,highUp:t*r.c}),tb={wide:.62,gap:.014,foot:.2,head:1.9},tw={foot:.16,head:1.98,thick:.024},tx=({hinge:e})=>"left"===e?1:-1,ty=e=>(({from:e,to:t})=>t-e)(e)>1.2,tk=e=>ty(e)?e.from+e.to-e.door.midway:(({from:e,to:t})=>(e+t)/2)(e);var tM=e.i(527010),tO=e.i(605117),tR=e.i(815538),tS=e.i(306401);function tL(e){let t,a=Q(e.room),{stalls:r,counter:s}=(0,tM.o)(e.grain),{bank:l,sinks:o,urinals:i,clock:n,hung:f,pipes:u,mop:c,sign:h}=ts(e),d=(e,t,a,r)=>({thing:e,quads:e2(t,a,r)}),p=th.drain.build(a,o.vary);return[d("stalls",l,function(e,t,[a,r]){let{block:s}=e,{from:l,to:o,deep:i,stalls:n}=t,{foot:f,head:u,thick:c}=tw,h=u-f,d=i-.03,m=i-.038,p=[...l>e0.from+.01?[l+c/2]:[],...o<e0.to-.01?[o-c/2]:[]],v=n.map(e=>e.from).filter(e=>e>l+.01),g=(e,t,a,r)=>s([e,u,a],[t,.045,r],"metal",9212050);return[[...v,...p].flatMap(e=>[...s([e,f,0],[c,h,d],"plastic",a),...s([e,f,0],[c+.006,.02,d],"metal",9212050)]),(function({from:e,to:t,stalls:a}){let r=a.map(({door:e})=>e.midway).toSorted((e,t)=>e-t),s=tb.wide/2,l=[e,...r.map(e=>e+s)],o=[...r.map(e=>e-s),t];return l.map((e,a)=>[e,o[a]??t])})(t).flatMap(([e,t])=>{let r=(e+t)/2;return[s([r,f,d],[t-e,h,.03],"plastic",a),...[e+.006,t-.006].map(e=>s([e,f,d-.002],[.012,h,.036],"metal",0xc4c8cc)),s([r,0,d],[Math.min(t-e,.07),f,.03],"metal",0xc4c8cc)].flat()}),g((({from:e,to:t})=>(e+t)/2)(t),(({from:e,to:t})=>t-e)(t),m,.046),p.flatMap(e=>g(e,.034,0,m)),n.flatMap(t=>{let{midway:a,angle:s}=t.door,l=tx(t.door);return[...H(function({block:e,disc:t,panel:a},r,s){let l=tx(r),{thick:o}=tw,{gap:i,foot:n,head:f}=tb,u=tb.wide-2*i,c=l*(i+u/2),h=c+l*(u/2-.055);return[e([c,n,-o],[u,f-n,o],"plastic",s),a([c-u/2+.02,n+.02,.001],[u-.04,0,0],[0,.17,0],"metal",9212050),t([h,1.02,0],.03,.012,"metal",0xc4c8cc),a([h-.019,1.02-.001,.0125],[.038,0,0],[0,.015,0],"plastic",0===r.angle?0xc01814:2132544),e([h,.85,0],[.018,.11,.032],"metal",0xc4c8cc),e([h,.99,-o-.02],[.05,.06,.02],"metal",9212050),...[n+.16,f-.24].map(t=>e([.012*l,t,-o],[.05,.08,.03],"metal",0xc4c8cc))].flat()}(e,t.door,r),[a-l*tb.wide/2,0,i-.004],l*s),...function(e,t){let{from:a,to:r,vary:s,isForDrawing:l}=t,o=tk(t),i=(t,a)=>e.beam(t,a,.032,"metal",0xc4c8cc);return[H(function({vessel:e,block:t,disc:a,panel:r},s,l){let o=V([1316119,0xf4f3ec,null],s(1)**1.6),[i,n]=l?[.4,.36]:[1.5,.32];return[e([{y:0,forth:.35,half:[.115,.24],square:.3},{y:.15,forth:.35,half:[.1,.22]},{y:.28,forth:.41,half:[.15,.24]},{y:.39,forth:.44,half:[.185,.255]},{y:.4,forth:.45,half:[.13,.19]},{y:.3,forth:.45,half:[.11,.16]},{y:.2,forth:.42,half:[.04,.06]}],12,"plastic",0xf4f3ec),r([-.07,.25,.53],[.14,0,0],[0,0,-.19],"plastic",5925998),t([0,.16,0],[.18,.22,.24],"plastic",0xf4f3ec),null===o?[]:e([{y:.4,forth:.44,half:[.19,.26]},{y:.422,forth:.44,half:[.19,.26]},{y:.422,forth:.455,half:[.12,.175]},{y:.39,forth:.455,half:[.12,.175]}],12,"plastic",o),t([0,i,.01],[.38,n,.16],"plastic",0xf4f3ec),t([0,i+n,0],[.4,.03,.18],"plastic",0xf4f3ec),l?a([.1,i+n-.07,.17],.022,.02,"metal",0xc4c8cc):[t([0,.42,.05],[.035,i-.42,.035],"metal",0xc4c8cc),t([.17,1.05,.12],[.006,.5,.006],"metal",0xc4c8cc),t([.17,.98,.108],[.03,.08,.03],"plastic",1316119)].flat()].flat()}(e,s,l||.6>s(2)),[o,0,0]),H(function({block:e,disc:t,panel:a},r){let s=.035+.025*r(3),l=.05+.22*r(4)**2;return[e([.035,.74,0],[.07,.03,.14],"metal",0xc4c8cc),t([.07,.72,.015],s,.11,"paper",0xf0eee6),t([.07,.72,.005],.014,.13,"metal",9212050),a([.07+s,.72-l,.125],[0,0,-.11],[0,l,0],"paper",0xf0eee6)].flat()}(e,s),[Math.max(a,o-.52)+.012,0,.72]),(({block:e,prism:t},a,r)=>.4>a(5)?[e([r,0,.12],[.16,.42,.2],"plastic",0xb8bab4),e([r,.42,.11],[.17,.03,.22],"plastic",9212050)].flat():[t([r,0,.1],.045,.13,"plastic",0xf4f3ec),t([r,.13,.1],.01,.24,"plastic",0xf4f3ec)].flat())(e,s,o+.3),ty(t)?[i([r-.06,.75,.2],[r-.06,.75,.95]),i([o-.36,.95,.05],[o+.36,.95,.05])].flat():[]].flat()}(e,t)]})].flat()}(a,l,r)),d("sinks",o,function(e,t,a){let{block:r,panel:s}=e,{from:l,to:o,middles:i,vary:n}=t,[f,u]=[(({from:e,to:t})=>(e+t)/2)(t),(({from:e,to:t})=>t-e)(t)],c=u/i.length,h=tv[a],[d,m]=[(({vary:e})=>.55>e(2))(t),(({vary:e})=>.5>e(10))(t)],p=(e,t,a,l)=>[r([e,a,0],[t,l,.018],"metal",9212050),s([e-t/2+.022,a+.022,.0185],[t-.044,0,0],[0,l-.044,0],"glass",0xaab8b8)].flat();return[i.flatMap(t=>H(d?[e.vessel([{y:.85,forth:.27,half:[c/2,.27],square:1},{y:.85,forth:.3,half:[.21,.15]}],16,...h),e.vessel([{y:.85,forth:.3,half:[.222,.162]},{y:.858,forth:.3,half:[.212,.152]},{y:.84,forth:.3,half:[.195,.135]},{y:.75,forth:.295,half:[.15,.1]},{y:.71,forth:.29,half:[.02,.02]}],16,"plastic",0xf4f3ec),tm(e,m,.85,.09),tp(e,.71,.29)].flat():[e.block([0,1.086,0],[.44,.014,.115],"metal",0xc4c8cc),e.vessel([{y:.66,forth:.14,half:[.1,.14]},{y:.74,forth:.19,half:[.21,.19],square:.2},{y:.83,forth:.215,half:[.265,.215],square:.5},{y:.85,forth:.215,half:[.255,.21],square:.5},{y:.842,forth:.255,half:[.195,.135],square:.15},{y:.77,forth:.25,half:[.16,.11]},{y:.72,forth:.24,half:[.02,.02]}],16,"plastic",0xf4f3ec),tm(e,m,.846,.07),tp(e,.68,.16)].flat(),[t,0,0])),d?[r([f,.85-.17,.52],[u,.17,.02],...h),...[l+.01,o-.01].map(e=>r([e,.85-.17,0],[.02,.17,.52],...h)),r([f,.85,0],[u,.09,.012],...h)].flat():[],.5>n(3)?p(f,u-.08,1.14,.8):i.flatMap(e=>p(e,.46,1.14,.76)),i.slice(1).filter((e,t)=>t%2==0).flatMap(e=>{let t=e-c/2;return[r([t,.97,0],[.09,.15,.085],"plastic",.5>n(4)?0xf4f3ec:1316119),r([t,.955,.05],[.03,.015,.03],"metal",0xc4c8cc)].flat()})].flat()}(a,o,s)),d("drain",o,H(p,[0,0,.7]),(({from:e,to:t})=>(e+t)/2)(o)),...null===i?[]:[d("urinals",i,(t=r[0],i.middles.flatMap((e,r)=>[...H((({vessel:e,block:t,disc:a,beam:r})=>[e([{y:.5,forth:.1,half:[.07,.1]},{y:.58,forth:.14,half:[.155,.15],fall:.02},{y:.76,forth:.155,half:[.19,.175],fall:.12,square:.15},{y:.88,forth:.15,half:[.19,.17],fall:.25,square:.25},{y:.875,forth:.15,half:[.16,.135],fall:.25,square:.15},{y:.7,forth:.14,half:[.14,.11],fall:.12},{y:.6,forth:.13,half:[.03,.03]}],16,"plastic",0xf4f3ec),t([0,.6,0],[.34,.6,.022],"plastic",0xf4f3ec),r([0,1.12,.045],[0,1.4,.045],.026,"metal",0xc4c8cc),r([0,1.39,.045],[0,1.39,0],.03,"metal",0xc4c8cc),a([0,1.3,.05],.03,.045,"metal",0xc4c8cc),r([0,.52,.08],[0,.4,.08],.04,"metal",0xc4c8cc),r([0,.41,.08],[0,.41,0],.04,"metal",0xc4c8cc)].flat())(a),[e,0,0]),...0===r||.4>i.vary(0)?[]:a.block([e-(({from:e,to:t})=>t-e)(i)/i.middles.length/2,.55,0],[.02,.85,.4],"plastic",t)])))],d("clock",n,function(e,t){let{look:a}=t;return eG("digital"===a.kind?function(e,{light:t}){let{block:a,panel:r}=e,[s,l,o]=eT,[i,n]=eN,{off:f,size:u}=eW,c=(0,eE.h)((0,eE.y)((0,eE.L)(328966),(0,eE.L)(t),.07));return[a([0,-l/2,0],[s,l,o],"plastic",1316119),r([-i/2,-n/2,o+.001],[i,0,0],[0,n,0],"plastic",328966),eF.flatMap(t=>e_(e,"abcdefg",[t,2],"plastic",c)),[-f,f].flatMap(e=>r([-u/2,e-u/2,o+.003],[u,0,0],[0,u,0],"screen",t))].flat()}(e,a):function(e,t){let{kind:a,body:r,paints:s,marks:l}=t,{block:o,disc:i}=e,n=(e,[t,r],[s,l])=>"round"===a?i([0,0,t],e,r,s,l,{sides:24}):o([0,-e,t],[2*e,2*e,r],s,l);return[n(ep[a],[0,ep.deep],r),n(ep[a]-.013,[ep.deep,.002],["plastic",s.face]),eS[l](e,s.ink),i([0,0,ev],.01,.026,"metal",1316119)].flat()}(e,a),t)}(a,n),n.midway),...f.map(({as:e,vary:t,...r})=>d(e,r,td[e](a,t),r.midway)),...null===u?[]:[d("pipes",l,function(e,{from:t,to:a},r){let s=V([8027256,0xf4f3ec,4876888],r(0)),l=(r,l,o)=>H(e.disc([0,0,0],o,a-t,"metal",s,{sides:8}),[t,r,l],Math.PI/2),o=t>e0.from+.01?t+.12:a-.12;return[l(2.17,.1,.055),l(2.2,.24,.025),e.prism([o,0,.1],.055,2.17,"metal",s,{lid:null}),e.prism([o,2.06,.1],.07,.04,"metal",s)].flat()}(a,l,u.vary))],...null===c?[]:[d("mop",c,function({prism:e,beam:t,block:a,vessel:r},s){let l=.12*(s(1)-.5);return[r([{y:.05,forth:.24,half:[.13,.11],square:.5},{y:.32,forth:.24,half:[.17,.145],square:.5},{y:.32,forth:.24,half:[.155,.13],square:.5},{y:.24,forth:.24,half:[.14,.12],square:.5}],8,"plastic",0xe0b010),e([0,.23,.24],.12,.01,"rubber",1843226),...[-.1,.1].map(e=>a([e,0,.22],[.03,.05,.05],"rubber",1316119)),a([0,.32,.3],[.26,.08,.05],"plastic",0xe0b010),t([.03,.26,.23],[.03+l,1.42,.03],.026,"wood",0xb08c5c),e([.03,.24,.23],.09,.14,"fabric",0x9a9688,{top:.03})].flat()}(a,c.vary),c.midway)],...null===h?[]:[{thing:"wet-floor-sign",quads:H(H(m(th["wet-floor-sign"].build(a,h.vary),!1),[0,0,-.2]),[h.at[0],0,h.at[1]],2*Math.PI*h.turn)}]]}function tA({wall:e},t,a=0){let{point:s,direction:l}=c(e,t/r.G,r.H),[o,,i]=s([0,0,a*r.c]),[n,,f]=l([0,0,1]);return{at:{u:o,v:i},facing:{u:n,v:f}}}e.s(["r",0,.7,"E",0,(e,{at:t,facing:a})=>({...(0,tO.x)(e.n),...e,u:t.u+.2*a.u,v:t.v+.2*a.v,yaw:Math.atan2(-a.v,-a.u)}),"n",0,({stall:{least:e,most:t}},{u:a,v:r})=>a>=e[0]&&a<=t[0]&&r>=e[2]&&r<=t[2],"a",0,function(e){if(!e.isRestroom)return null;let{bank:t}=ts(e),a=t.stalls.find(({isForDrawing:e})=>e);if(void 0===a)throw Error("No stall for a drawing");let{point:s,direction:l}=c(t.wall,a.door.midway/r.G,r.H),[o,,i]=s([0,0,0]),[n,,f]=l([0,0,1]);return{at:{u:o,v:i},facing:{u:n,v:f},hungAt:.29,stall:e1(a,t.deep)}},"s",0,({at:e,facing:t,hungAt:a},s,l)=>(0,tR.f)({at:{u:e.u-t.u*r.H,v:e.v-t.v*r.H},facing:t,onPost:!1},{width:tS.P.wide,height:tS.P.long,hungAt:a},s,l),"A",0,tL],585228),e.s(["f",0,function(e){if(!e.isRestroom)return null;let{bank:t,sinks:a,hung:s,mop:l}=ts(e),o=function(e){let[t,a]=(({vary:e})=>.55>e(2))(e)?[.85,.09]:[.846,.07],[s,l]=(({vary:e})=>.5>e(10))(e)?[.21,.15]:[.125,.043];return{tap:tg(a,t+s),spout:tg(a+.13,t+l),pool:{...tg((({vary:e})=>.55>e(2))(e)?.3:.255,.848),wide:.185*r.c,deep:.125*r.c,starts:.73*r.c},lip:tg((({vary:e})=>.55>e(2))(e)?.54:.43,.855)}}(a),i=s.find(({as:e})=>"dryer"===e),n=t.stalls.find(({isForDrawing:e})=>e);if(void 0===n)throw Error("No stall for a drawing");return{basins:a.middles.map(e=>({...tA(a,e),...o})),drain:tA(a,(({from:e,to:t})=>(e+t)/2)(a),.7),dryer:void 0===i?null:{...tA(i,i.midway),...tg(.09,1.06)},stalls:t.stalls.filter(e=>e!==n).map(({door:e})=>({...(0,en.O)(e,"angle"),...tA(t,e.midway,t.deep)})),stallsDeep:t.deep*r.c,mop:null===l?null:tA(l,l.midway),pan:{...tA(t,tk(n)),...tg(.475,.442)}}}],688420);let tz=.5-r.H+.004,tE=e=>({quads:e,own:O(e)});function tT({quads:e,own:t},{off:a,...s}){let{wall:l,firstAt:o}=s,{point:i,direction:f}=c(l,o-t.least[0],r.H+a-t.least[2]);return{...s,lastAt:o+t.most[0]-t.least[0],quads:n(e,i,f)}}function tN(e,t,a){let{least:r,most:s}=e.own,l=s[0]-r[0],o=a?.565:.435-l;return o<N||o+l>1-N?null:tT(e,{wall:t,off:tz,firstAt:o,isMidway:!0})}let tI=Array.from({length:6},(e,t)=>({attempt:t,beside:null})),tF=(e,t)=>({whose:e,zones:G(e),stretches:[...e.closed.flatMap((t,a)=>(function({halves:[e,t]},a){let[r,s]=[!0===e[a],!0===t[a]];if(!r&&!s)return null;let l=[r&&!0===t[(a+3)%4],s&&!0===e[(a+1)%4]],o=e=>l[e]?.045:N;return{wall:a,from:r?o(0):.545,to:s?1-o(1):.455,isCorner:l,hasBoards:r&&s}})(e,a)??[]),...e.cuts.flatMap((e,t)=>e?{wall:4+t,from:.045,to:f-.045,isCorner:[!1,!1],hasBoards:!1}:[])],taken:t,isAslant:(({cuts:e})=>e.includes(!0))(e)});function tW(e,t,a){let{zones:r,taken:s,isAslant:l}=e;for(let o of function*({whose:e,stretches:t},{made:a,recipe:r,draw:s},l){if(l?.isMidway!==!0){let e,{quads:o,off:i}=a,n={...tE(o),high:0===(e=o.filter(e=>{let{least:t,most:a}=O([e]);return a[1]>I.from+1e-9&&t[1]<I.to-1e-9})).length?null:O(e),off:i};for(let e of[...null===l?[]:[!0,!1].map(e=>({attempt:0,beside:{of:l,isAfter:e}})),...tI])yield function(e,{quads:t,own:a,high:r,off:s},l,{spot:o},{attempt:i,beside:n}){let f,u,{side:c,along:h,end:d}=o.at({t:i}),m=null===n?e[Math.floor(c*e.length)]:e.find(({wall:e})=>e===n.of.wall);if(void 0===m)return null;let{wall:p,isCorner:v,hasBoards:g}=m,b=a.most[0]-a.least[0],[w,x]=[m.from,m.to-b],y=g?r:null,k=(null===y?[[w,x]]:[[w,Math.min(x,I.least-(y.most[0]-a.least[0]))],[Math.max(w,I.most-(y.least[0]-a.least[0])),x]]).filter(([e,t])=>e<=t),M=null===n?(u=(f=[...v[0]?[k.at(0)?.[0]]:[],...v[1]?[k.at(-1)?.[1]]:[]])[Math.floor(d*f.length)],l&&i<2&&void 0!==u?u:function(e,t){let a=t*e.reduce((e,[t,a])=>e+a-t,0);for(let[t,r]of e){if(a<=r-t)return t+a;a-=r-t}return e.at(-1)?.[1]??null}(k,h)):(({of:e,isAfter:t},a)=>t?e.lastAt+.008:e.firstAt-.008-a)(n,b),O=null===n||k.some(([e,t])=>null!==M&&e<=M&&M<=t);return null!==M&&O?tT({quads:t,own:a},{wall:p,off:s,firstAt:M,isMidway:!1}):null}(t,n,!0===r.cornered,s,e)}if(!0!==r.islanded)return;let o=tE(a.round),i=e.grain%2;for(let e of[i,i+2])yield tN(o,e,!0),yield tN(o,e,!1)}(e,t,a)){if(null===o)continue;let e=O(o.quads,l);if(S(e,F)&&!s.some(t=>R(e,t,.004)||E(e,t))&&(L(e,r)||o.quads.every(e=>L(O([e],l),r))))return o}return null}let tq=eu.F.uniform(0,1),tC=eu.F.struct({thing:eu.F.over(eu.F.key(["desk","office-chair","filing-cabinet","water-cooler","copier","whiteboard","cubicle-screen","bin","server-rack","potted-plant","wall-clock","notice-board","exit-sign","vent","radiator","socket","fire-extinguisher","cardboard-box","bench","locker","vending-machine","payphone","wet-floor-sign","traffic-cone","ladder","pipe","mirror","window","curtain","sofa","armchair","floor-lamp","tv","bed","mattress","wardrobe","bookshelf","rug","shopping-cart","arcade-cabinet","chair-stack","slide","pool-ladder","balloon","mannequin","lab-bench","tank","barrel","crate","drain","cable-reel","monolith","staircase","cocktail-cabinet"]),eu.F.struct({extra:tq,item:eu.F.over(eu.F.key({i:eu.F.int}),eu.F.struct({look:eu.F.over(eu.F.key({k:eu.F.int}),tq),turn:eu.F.uniform(-1,1),gap:tq,spot:eu.F.over(eu.F.key({t:eu.F.int}),eu.F.struct({side:tq,along:tq,end:tq}))}))}))});function tD(e,t,a){let s=t.build(Q(e.room),e=>a.look.at({k:e})),l=void 0===t.gap&&void 0===t.turn,o=h((t.turn??0)*a.turn),[i,f]=t.gap??[0,0];return{quads:n(m(s,l),o,o),round:n(m(s,!1),o,o),off:.002+(i+a.gap*(f-i))/r.G}}function t_(e,t){if(e.isRestroom)return tL(e);let a=(0,eu.P)(tC,(0,ef.D)(String(e.grain))),r=[],s=tF(e,r),l=[],o=0;for(let{thing:i,perRoom:n}of t){let t=th[i],f=a.thing.at(i),u=Math.floor(n)+ +(f.extra<n%1),c=null;for(let a=0;a<u;a+=1){let n=f.item.at({i:a}),u=tD(e,t,n);if(o+(!0===t.islanded?u.round:u.quads).length>250)continue;let h=tW(s,{made:u,recipe:t,draw:n},!0===t.rowed?c:null);if(null===h)continue;c=h;let{quads:d}=h;r.push(O(d,s.isAslant)),l.push({thing:i,quads:d}),o+=d.length}}return l}let tG=new Set(["crate","cardboard-box","barrel","desk","filing-cabinet","copier","lab-bench","tv","bench","mattress","sofa","armchair","bed","office-chair","chair-stack","radiator","cable-reel","staircase","sinks"]),tH=1.4/r.G,tP=.004/r.G,tB=5e-4/r.G,t$=.001/r.G,tK=eu.F.uniform(0,1),tj=eu.F.over(eu.F.key({t:eu.F.int}),eu.F.struct({top:tK,across:tK,along:tK,yaw:eu.F.uniform(0,2*Math.PI)})),tU=eu.F.struct({matchbox:eu.F.struct({here:tK,kind:tK,count:tK,spot:tj})});function tY({room:e},t){let a=F.least[0]+t$,r=F.most[0]-t$;return{quad:{corners:[[a,0,a],[a,0,r],[r,0,r],[r,0,a]],normal:[0,1,0],room:e,surface:"paper",paint:0},thing:t}}let tQ=({hole:e,cuts:t},[a,,r])=>(null===e||(0,b.k)({u:a,v:r},e)>g.d/2+.06)&&!eh.O.some(e=>t[e]&&(0,eh.f)({u:a,v:r},e,.06));function tV({corners:e},[t,,a]){let r=e.map((r,s)=>{let l=e[(s+1)%4]??r;return(l[0]-r[0])*(a-r[2])-(l[2]-r[2])*(t-r[0])});return r.every(e=>e>=0)||r.every(e=>e<=0)}function tX({corners:e},t,a){let[r,s,l,o]=e,i=e=>(r[e]*(1-t)+s[e]*t)*(1-a)+(o[e]*(1-t)+l[e]*t)*a;return[i(0),i(1),i(2)]}function tZ({quad:e,thing:t},a,r,s){let l=function({long:e,wide:t},[a,r,s],l){let[o,i]=[Math.cos(l),Math.sin(l)];return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([l=0,n=0])=>{let[f,u]=[l*e/2,n*t/2];return[a+f*o-u*i,r,s+f*i+u*o]})}(a,r,s);if(!l.every(t=>tV(e,t)))return null;let[o,i]=[l.map(e=>e[0]),l.map(e=>e[2])],n=k([Math.min(...o),r[1]+1e-9,Math.min(...i)],[Math.max(...o),1/0,Math.max(...i)]),f=t.map(e=>O([e])).filter(e=>R(e,n,1e-9)).map(({most:e})=>e[1]),u=Math.max(r[1],...f);return u-r[1]>tP?null:{at:[r[0],u+tB,r[2]],yaw:s}}let tJ=({quads:e},t)=>e.filter(({normal:e,corners:t})=>e[1]>.999&&t[0][1]<=tH).map(t=>({quad:t,thing:e})).filter(({quad:e})=>{let{least:a,most:r}=O([e]);return Math.min(r[0]-a[0],r[2]-a[2])>t}),t0=e=>e.filter(({thing:e})=>tG.has(e)).flatMap(e=>tJ(e,ed.Z.wide));function t2(e,t){let{matchbox:a}=(0,eu.P)(tU,(0,ef.D)(String(e.grain)));if(16*a.here>=1)return null;let r=t_(e,t),s=t0(r),l=tY(e,r.flatMap(({quads:e})=>e));for(let t=0;t<16;t+=1){let r=a.spot.at({t}),o=t<8&&s.length>0,i=o?s[Math.floor(r.top*s.length)]??l:l,n=tX(i.quad,r.across,r.along);if(!o&&!tQ(e,n))continue;let f=tZ(i,ed.Z,n,r.yaw);if(null===f)continue;let u=o&&a.kind<.35;return{...(0,en.O)(e,"room"),...f,as:u?"matchbox":"matches",matches:u?1+Math.floor(ec.u*a.count**2):1}}return null}var t1=e.i(121773),t3=e.i(819478),t5=e.i(495930),t4=e.i(915072);let t6=e=>t1.H.flatMap(t=>Array.from({length:e[t]??0},()=>t)),t8=2*Math.max(...Object.values(t4.x).map(({wide:e})=>e)),t7={desk:{kinds:t6({ballpoint:3,pencil:2}),oneIn:7},"lab-bench":{kinds:t6({ballpoint:3,pencil:2,marker:2}),oneIn:7},whiteboard:{kinds:["marker"],oneIn:3},mirror:{kinds:["lipstick"],oneIn:100},sinks:{kinds:["lipstick"],oneIn:100}},t9=t6({ballpoint:6,marker:6,pencil:6,crayon:5,lipstick:1}),ae=eu.F.struct({pen:eu.F.struct({here:eu.F.uniform(0,1),kind:eu.F.uniform(0,1),ink:eu.F.uniform(0,1),spot:tj})}),at=(e,t)=>null===e?t:{...t,thing:[...t.thing,...(0,ed.F)((0,t5.H)({...e,as:"matchbox"}),1,e.room,{paper:0,prints:[]})]};function aa(e,t,{decor:a,strewn:r=[]}){let{pen:s}=(0,eu.P)(ae,(0,ef.D)(String(e.grain))),o=0===r.length?t9:r,i=e=>{let{kinds:t,oneIn:a}=t7[e]??{kinds:tG.has(e)?o:[],oneIn:35};return s.here*a<1?t:[]},n=35*s.here<1,f=e.isRestroom?["sinks"]:a.map(({thing:e})=>e);if(!n&&!f.some(e=>i(e).length>0))return null;let u=t_(e,a),c=u.flatMap(({quads:e})=>e),h=[...u.flatMap(e=>tJ(e,t8).map(t=>({top:t,kinds:i(e.thing)}))),{top:tY(e,c),kinds:n?r:[]}].filter(({kinds:e})=>e.length>0);for(let a=0;a<8;a+=1){let r=s.spot.at({t:a}),{top:o,kinds:i=[]}=h[Math.floor(r.top*h.length)]??{},n=i[Math.floor(s.kind*i.length)];if(void 0===o||void 0===n)break;let f=tX(o.quad,r.across,r.along);if(!tQ(e,f))continue;let u=t4.x[n],c=function({corners:[e,t,a]},r,s){let[o,i]=[(0,l.T)(t,e),(0,l.T)(a,t)],[n,f]=Math.hypot(...o)>Math.hypot(...i)?[o,i]:[i,o];return Math.hypot(...f)>1.5*r?s:Math.atan2(n[2],n[0])+(s<Math.PI?0:Math.PI)}(o.quad,u.long,r.yaw),d=tZ(at(t,o),u,f,c);if(null!==d)return{...(0,en.O)(e,"room"),...d,as:"pen",kind:n,ink:(0,t3.Z)(n,s.ink)}}return null}function ar(e,t){let a=t_(e,t.decor),r=function(e,t,a){if(1===e.room.n||e.isRestroom)return null;let{decor:r}=t;if(r.some(({thing:e})=>e in ei))return null;let s=t2(e,r),l=[s,aa(e,s,t)];return function(e,t,a){let r=(0,eu.P)(tC,(0,ef.D)(String(e.grain))).thing.at(t);if(r.extra>=.025)return null;let s={...th[t],islanded:!1},l=r.item.at({i:0}),o=tW(tF(e,a),{made:tD(e,s,l),recipe:s,draw:l},null);return null===o?null:{thing:t,...(0,en.O)(o,"quads")}}(e,"arcade-cabinet",[...a.map(({quads:t})=>O(t,(({cuts:e})=>e.includes(!0))(e))),...l.flatMap(e=>null===e?[]:[(([e,,t])=>M(e-.08,t-.08,e+.08,t+.08))(e.at)])])}(e,t,a),s=null===r?a:[...a,r];return{quads:s.flatMap(({quads:e})=>e),cabinets:s.filter(({thing:e})=>e in ei).map((e,t)=>(function({quads:e},t){let[a,r,s,l,o]=e;if(!a||!r||!s||!l||!o)throw Error("A cabinet lacks a face a machine is known by");let{room:i}=a;return{room:i,ordinal:t,glass:a,marquee:r,panel:s,bands:[l,o]}})(e,t))}}e.s(["f",0,ar],301991);var as=e.i(446881),al=e.i(760864),ao=e.i(967928);let ai={across:.24,beside:.32},an={across:.4,beside:.32},af=r.F-.25*r.c;function au(e,{room:t,step:a}){if(!(0,as.U)(e,t,a))return null;let{slants:r=eh.b}=e,s=(0,al.m)(t,a),l=al.A.indexOf(a),[o,i]=[al.A[(l+1)%4],al.A[(l+3)%4]];if(void 0===o||void 0===i)return null;let n=(0,as.U)(e,s,o)&&!(0,as.U)(e,s,i)?i:o,f=r.cutsOf(s).some(({corner:e})=>{let{u:t,v:r}=eh.M[e];return t-.5==(a[0]+n[0])/2&&r-.5==(a[1]+n[1])/2})?an:ai,u=e=>.5+a[e]*(.5-f.across)+n[e]*(.5-f.beside),c=[u(0),af,u(1)],[h,d]=[.5-a[0]-c[0],.5-a[1]-c[2]];return{room:s,at:c,yaw:Math.atan2(d,h),elevation:-Math.atan2(af,Math.hypot(h,d))}}function ac({yaw:e,elevation:t},a){let r=1.6*Math.sin(2*Math.PI*a/24);return{yaw:e+.3*(0,ej.O)(r,-1,1),elevation:t}}function ah({yaw:e,elevation:t}){let[a,r]=[Math.cos(t),Math.sin(t)],s=h(Math.PI/2-e);return([e,t,l])=>s([e,t*a+l*r,l*a-t*r])}e.s(["w",0,function(e,t){let a=ac(e,t),s=ah(a)([0,0,.23*r.c]),[o,i,n]=(0,l.Y)(e.at,s);return{...e.room,...a,u:o,v:n,eyeAbove:i,scale:1}},"o",0,(e,t)=>au(e,(0,tO.l)(e,t)),"A",0,function(e,t){let{block:a,disc:r}=Q(e.room),s=ah(ac(e,t)),o=t=>(0,l.Y)(e.at,t),i=[a([0,.04,-.015],[.03,.21,.03],"metal",0xdcdad0),a([0,.23,-.05],[.1,.02,.1],"metal",0xdcdad0)],f=[a([0,-.055,-.12],[.12,.11,.3],"metal",0xdcdad0),a([0,.055,-.14],[.15,.012,.37],"metal",0xdcdad0),a([0,-.048,.18],[.104,.096,.008],"plastic",1316120),r([0,.004,.188],.036,.022,"glass",1316120,{lid:2765896}),a([.036,-.04,.188],[.014,.014,.004],"screen",0xff2a18)];return[...n(i.flat(),o,e=>e),...n(f.flat(),e=>o(s(e)),s)]},"Z",0,(e,{sold:t},a)=>a.flatMap(a=>al.A.flatMap(r=>{let s=(0,al.m)(a,r),l=t.get((0,al.h)(s))?.owner;if(void 0===l)return[];let o=(0,tO.l)(e,(0,ao.h)(e,s,e=>t.get(e)?.owner===l)),i=(0,al.h)(o.room)===(0,al.h)(s)&&(0,al.h)((0,al.m)(s,o.step))===(0,al.h)(a)?au(e,o):null;return null===i?[]:[i]}))],923462),e.i(858270);var ad=e.i(946413),am=e.i(878397),ap=e.i(914444),av=e.i(738745),ag=e.i(285950),ab=e.i(996461);function aw(e){let{least:t,most:a}=O([e]);return(a[0]-t[0])*(a[2]-t[2])}let ax=[.5,0,.5],ay=(e,t)=>Math.hypot(e[0]-t[0],e[2]-t[2]),ak=([e,,t])=>Math.atan2(e-.5,.5-t);function aM(e,t,a,r=0){let s=Array.from({length:11},(e,t)=>(t+1)/12);for(let l of s.flatMap(t=>s.map(a=>tX(e.quad,t,a))).toSorted((e,t)=>ay(e,a)-ay(t,a))){let a=tZ(e,t,l,ak(l)+r);if(null!==a)return a}return null}let aO=(e,{box:t})=>(0,al.h)(e.room)===(0,al.h)(t.room)?t:t2(e,(0,a.f)(e.room.n).decor);async function aR(e){let t=(0,av.R)((0,ap.f)(e)),r=(0,ab.f)(e.seed),s={...(0,en.O)(ad.n,"sold"),viewer:null},l=async(o,i)=>{let n=await (0,b.T)(e,o),[f]=o.flatMap(e=>{let t=n(e);return null===t?[]:[(0,b.i)(e,t)]});if(void 0===f)throw Error("No room of the world has a place for a gift");let u=[...(0,ag.W)(t,f)].flat(),c=await (0,b.T)(e,[...o,...u]),h=(0,am._)(c),d=u.filter(e=>null===(0,am.u)(t,s,e,h)).map(e=>(0,v.C)(t,r,e,c(e))),m=i??function(e){for(let t of e){let{room:e}=t;for(let r of t0(t_(t,(0,a.f)(e.n).decor)).toSorted((e,t)=>aw(t.quad)-aw(e.quad))){let t=aM(r,ed.Z,ax);if(null!==t)return{room:e,...t,as:"matchbox",matches:1,isWelcome:!0}}}return null}(d),p=m&&function(e,t){for(let{room:r,tops:s,isUnderBox:l}of e.flatMap(e=>{let r,{room:s}=e,l=aO(e,{box:t}),{decor:o}=(0,a.f)(s.n);return(r=t3.k.kind,t_(e,o).filter(({thing:e})=>t7[e]?.kinds.includes(r)??!1).map(e=>tJ(e,t8).map(e=>at(l,e)))).map(e=>({room:s,tops:e,isUnderBox:l===t&&e.some(({quad:e})=>tV(e,t.at))}))}).toSorted((e,t)=>Number(e.isUnderBox)-Number(t.isUnderBox)))for(let e of s){let a=l?function({quad:e},t){let[a,r,s]=tX(e,.5,.5);return[2*a-t[0],r,2*s-t[2]]}(e,t.at):ax,s=aM(e,t4.x[t3.k.kind],a,.5);if(null!==s)return{room:r,...s,as:"pen",...t3.k,isWelcome:!0}}return null}(d,m);return m&&p?{box:m,pen:p}:l(u,m)};return l([{n:1,x:0n,y:0n}],null)}e.s(["u",0,aO,"G",0,(e,t,{pen:r})=>(0,al.h)(e.room)===(0,al.h)(r.room)?r:aa(e,t,(0,a.f)(e.room.n)),"e",0,aR],168850);let aS=new WeakMap;function aL({clear:e},a,r){let s=(0,t.o)(a),l=new Uint8Array(e.length);l[s]=1;let o=[s];for(let a of o){let s=a%t.b,i=[...s>0?[a-1]:[],...s<t.b-1?[a+1]:[],a-t.b,a+t.b],n=(e[a]??0)<r;for(let t of i){if(0!==l[t])continue;let s=e[t]??0;(!(s<r)||n&&s>(e[a]??0))&&(l[t]=1,o.push(t))}}return o}e.s(["f",0,function(e,{tall:r}){let s=aS.get(e)??new Map;aS.set(e,s);let l=s.get(r);if(void 0!==l)return l;let{quads:o}=ar(e,(0,a.f)(e.room.n)),i=(0,t.O)({setting:e,quads:o,tall:r});return s.set(r,i),i}],126729),e.s(["l",0,function(e,a,{elbows:r,roomy:s},l){let o=aL(e,a,r),i=Math.min(Math.max(...o.map(t=>e.clear[t]??0)),s),n=o.filter(t=>(e.clear[t]??0)>=i),f=n[Math.floor(l*n.length)]??n[0];return void 0===f?a:{u:(0,t.n)(f%t.b),v:(0,t.n)(Math.floor(f/t.b))}},"K",0,function(e,a,{elbows:r}){let s=new Set(aL(e,a,r));return e=>s.has((0,t.o)(e))}],445732),e.s([],845384)},937379,706500,426491,964315,720696,762745,349035,713106,518722,347654,218812,127466,418942,544716,486414,652636,340633,272815,541016,260896,541717,309154,733126,747666,781432,656245,975010,744511,e=>{"use strict";let t,a,r;var s,l,o=e.i(754118),i=e.i(796515),n=e.i(465361),f=e.i(958156),u=e.i(10012);e.i(186104);var c=e.i(495930),h=e.i(306401);let d=[];var m=e.i(359372);let p={opens:{comes:[.6,.95],moves:[1,1.3],goes:[1.35,1.65]},shuts:{comes:[2,2.3],moves:[2.35,2.6],goes:[2.6,2.9]}},v={opened:{downFrom:2.9,goneBy:3.35},turned:{downFrom:1.75,goneBy:2.2},read:{downFrom:4.35,goneBy:4.85},glanced:{downFrom:.95,goneBy:1.4}},g=[.55,1.5],b=e=>(0,c.T)(e)?"opened":"pen"===e.as?"turned":"haunted-sheet"===e.as?"read":"glanced",w={foundFor:0,overFor:0,held:null},x=e=>({...w,find:e,stage:"reaching",wasCarried:!1,told:null}),y=(e,t)=>({...w,find:e,stage:t,wasCarried:!0,told:"done"}),k=e=>e?.stage==="spread"&&e.foundFor>=.45&&0===e.overFor&&null!==e.held&&e.held.heldFor>=.25;function M({stage:e,foundFor:t,find:a,overFor:r,held:s}){let l={out:1,shut:1,up:0,down:0,helping:0,drawn:0,turned:(0,m.y)(r,0,.5)/2,placed:null===s?0:(0,m.y)(s.heldFor,0,.25)};if("reaching"===e)return{...l,out:(0,m.y)(t,0,.2),shut:(0,m.y)(t,.15,.25)};if("raising"===e||"spread"===e){let r={...l,up:(0,m.y)(t,0,.45)},s=(0,m.y)(t,.1,.45);if("spread"===e)return{...r,helping:s};let o=b(a),{downFrom:i,goneBy:n}=v[o];return{...r,down:(0,m.y)(t,i,n),..."opened"===o&&function(e,t){let{opens:a,shuts:r}=p,s=t?0:(0,m.y)(e,...a.goes)-(0,m.y)(e,...r.comes);return{helping:(0,m.y)(e,...a.comes)-s-(0,m.y)(e,...r.goes),drawn:(0,m.y)(e,...a.moves)-(0,m.y)(e,...r.moves)}}(t,"pen"===a.as),..."read"===o&&{helping:s-(0,m.y)(t,i,i+.2)},..."turned"===o&&{turned:(0,m.y)(t,...g)}}}return"withdrawing"===e?{...l,out:1-(0,m.y)(t,.05,.45),shut:1-(0,m.y)(t,0,.15)}:l}let O=[{cue:"sheet"}];function R({overFor:e},t,a){let r=t?Math.min(.5,e+a):Math.max(0,e-a);return{overFor:r,cues:r!==e&&(0===e||.5===e)?O:d}}let S=({find:e},t)=>null!==t&&"haunted-sheet"===e.as&&(0,h.u)(e)===(0,h.u)(t.sheet)?t:null;function L(e,t,a){let r=function(e,{spread:t,penSeen:a}){if(null!==e&&"raising"!==e.stage)return e;if(null===t)return null===a?e:y(a,"raising");if(null!==e&&null!==S(e,t)){let{downFrom:t,goneBy:a}=v.read,{foundFor:r}=e;if(r<.45)return e;let s=.45*(1-(0,u.C)(r,t,a));return{...e,stage:"spread",foundFor:s,wasCarried:!0}}return{...y(t.sheet,"spread"),held:{at:t.held,heldFor:.25}}}(e,t);if(null===r)return{found:null,cues:d};let{find:s,stage:l,foundFor:o}=r;if("spread"===l){let s=function(e,{spread:t,isPinning:a},r){let s=S(e,t),l=null!==s||a,o=l?Math.min(.45,e.foundFor+r):e.foundFor-r;if(!l&&o<=0)return{found:null,cues:d};let{overFor:i,cues:n}=R(e,s?.isTurned??!1,r),f=s?.held??e.held?.at,u=void 0===f?null:{at:f,heldFor:(({held:e})=>e?.heldFor??0)(e)+r};return{found:{...e,foundFor:o,overFor:i,held:u},cues:n}}(r,t,a);return null===e?{...s,cues:O}:s}let i=r.told??t.told,n=o+a,f={...r,told:i,foundFor:n};if("asking"===l||"reaching"===l&&n>=.25){if(null===i)return{found:"asking"===l?f:{...f,stage:"asking",foundFor:0},cues:d};let e="done"===i;return{found:{...f,stage:e?"raising":"withdrawing",foundFor:0},cues:e?(({as:e})=>"matches"===e?[{cue:"match",does:"comes up"}]:"haunted-sheet"===e?O:d)(s):d}}if("raising"===l&&n>=v[b(s)].goneBy||"withdrawing"===l&&n>=.45)return{found:null,cues:d};if("raising"!==l)return{found:f,cues:d};let{overFor:h,cues:m}=R(r,"haunted-sheet"===s.as&&n>=.85&&n<3.45,a);return{found:{...f,overFor:h},cues:[...(0,c.T)(s)&&function(e,t){let[a]=p.opens.moves;return e<a&&t>=a}(o,n)?[{cue:"pen"===s.as?"cap":"matchbox"}]:d,...m]}}e.s(["a",0,L,"d",0,M,"S",0,k,"P",0,x],706500);var A=e.i(854195),z=e.i(624056),E=e.i(602378),T=e.i(760864),N=e.i(220349);e.i(812361);var I=e.i(789137),F=e.i(393592);let W={hands:3.3,glance:1.5,turn:!0,side:-1,moment:"first-shrink",sayAt:2.2},q=F.F.struct({room:F.F.over(F.F.key({n:F.F.int,x:F.F.big,y:F.F.big}),F.F.struct({handsChance:F.F.uniform(0,1),hands:F.F.uniform(1.6,2.4),glanceChance:F.F.uniform(0,1),glance:F.F.uniform(1.4,2),turn:F.F.pick(2),side:F.F.pick(2)}))});function C({hands:e,glance:t,turn:a,side:r},s){let l=.4+e,o=e>0,i=.4+.45*e;return{aside:t>0?.8*r*Math.sin(2*Math.PI*(0,m.y)(s,l,l+t)):0,toHands:o?(0,m.B)(s,[.4,1,l-.6,l]):0,handsUp:o?(0,m.B)(s,[.65,1.25,l-.75,l-.15]):0,turned:o&&a?(0,m.y)(s,i,i+.7):0}}var D=e.i(914444),_=e.i(738745),G=e.i(549559),H=e.i(996461);let P=(0,D.f)(E.H),B=(0,_.R)(P),$=(0,H.f)(E.H.seed);e.s(["T",0,P,"x",0,(e,t=null)=>(0,G.C)(B,$,e,t),"d",0,$,"$",0,B],426491);let K=(s=E.H.seed,t=(0,F.P)(q,(0,I.D)(s)),({n:e,x:a,y:r})=>{if(1===e)return W;let{handsChance:s,hands:l,glanceChance:o,glance:i,turn:n,side:f}=t.room.at({n:e,x:a,y:r});return{hands:s<.5?l:0,glance:o<.5?i:0,turn:1===n,side:1===f?1:-1,moment:"shrink",sayAt:.4}});e.s(["f",0,function(e){let t=new Map,a=new Set;return r=>{if((0,z.e)(B.slants,r))return null;let s=(0,T.h)(r),l=t.get(s);if(void 0!==l)return l;if(!a.has(s)){a.add(s);let{n:l,x:o,y:i}=r;(0,A.l)(E.H,l,o,i).then(e=>{let a;t.set(s,e&&(a={n:l,x:o,y:i},{quarter:e,shelf:(0,N.o)(P,B.slants,a,e),shrinkLook:K(a)}))}).catch(e)}return null}}],964315);var j=e.i(959376),U=e.i(219810);let Y=Math.PI/3,Q=([e,,t])=>({u:e,v:t});function V(e,t){let[a,r]=[t.u-e.u,t.v-e.v];return{yaw:Math.atan2(r,a),away:Math.hypot(a,r)}}function X(e,t){let{yaw:a,away:r}=V(e,t);return e.scale>=1&&r<=.2&&Math.abs((0,i.D)(a-e.yaw))<=Y}function Z(e,t){let{yaw:a,away:r}=V(e,Q(t));return{yaw:(0,i.F)(e.yaw,a),elevation:Math.atan2(t[1]-e.eyeAbove,r)}}let J=(e,t,a)=>({yaw:e.yaw+(t.yaw-e.yaw)*a,elevation:e.elevation+(t.elevation-e.elevation)*a});e.i(414680);var ee=e.i(644532);let et=e=>({viewedFor:0,broughtUp:0,isOver:!1,isGuest:e}),ea=e=>null===e?0:(0,m.y)(e.broughtUp,0,1),er=(e,t=!1)=>({box:e,next:null,state:"fresh",stateFor:0,caughtFor:0,burnt:0,flickedFor:null,handsUp:0,away:!1,isEager:t,viewing:null,guest:null}),es=(e,t)=>({...er(e),next:t,state:"empty",viewing:et(!0)}),el=({state:e})=>"fresh"===e||"empty"===e,eo=({state:e,handsUp:t,away:a,viewing:r})=>"fresh"===e&&1===t&&!a&&null===r,ei=({state:e,away:t,flickedFor:a,viewing:r})=>t||null!==a||"out"===e||"thrown"===e||r?.isGuest===!0;function en(e){return null===e?null:ei(e)?e.next:e.box}let ef=({state:e,flickedFor:t})=>"lit"===e&&null===t,eu=e=>null!==e&&(ef(e)||eo(e)),ec=(e,t,a)=>1===t?Math.min(1,e+a):Math.max(0,e-a),eh=(e,t)=>({...e,state:t,stateFor:0}),ed=(e,t=e.box)=>({...e,next:t,flickedFor:e.flickedFor??0}),em=(e,t=d)=>({match:e,cues:t,letGo:null});function ep(e,t,a,{busy:r,tucked:s,isLighting:l,isCalled:o}){let{match:i,left:n,fire:f,view:c,isLowered:h}=t;if(null===e){var m;return em(r||null===(m=i)||"string"==typeof m?null:"view"in m?es(m.view,null):er(m.box))}let p=h&&"fresh"===e.state&&!e.isEager,v=e.stateFor+a,g=s?ec(e.handsUp,0,a/.25):ec(e.handsUp,e.away||p?0:1,a/.5),b=null===e.flickedFor?null:e.flickedFor+a,w="lit"===e.state?.1+.9*(0,u.C)(v,0,ee.$):e.burnt,x="lit"===e.state||e.caughtFor>0?e.caughtFor+a:0,y=function(e,t,a){if(null===e)return null;let r=e.isOver?e.viewedFor:e.viewedFor+t,s=e.isOver||a||r>=2.9,l=s?Math.max(0,e.broughtUp-t/.3):Math.min(1,e.broughtUp+t/.45);return s&&0===l?null:{...e,viewedFor:r,isOver:s,broughtUp:l}}(e.viewing,a,r||s||p||o||f||c||e.away||null!==i&&"denied"!==i),k={...e,stateFor:v,caughtFor:x,burnt:w,handsUp:g,flickedFor:b,viewing:y},M=null===i||r?k:function(e,t){if("denied"===t)return e;if("object"==typeof t&&"view"in t){var a;let r;return a=t.view,r=en(e),"struck"===e.state?e:el(e)||ei(e)?{...e,guest:a,next:r,away:e.away||el(e)}:{...ed(e,r),guest:a}}let r={...e,guest:null},s="away"===t?null:t.box;if(r.viewing?.isGuest===!0&&!r.away)return{...r,away:!0,next:s};if(ei(r))return el(r)&&s===r.box?{...r,away:!1,next:null}:{...r,next:s===r.next?null:s};if("struck"===r.state)return r;let l=s===r.box?null:s;return el(r)?{...r,away:!0,next:l}:ed(r,l)}(k,i);if(M.away&&0===g){let e=function(e,{left:t,successor:a}){let{box:r,next:s,state:l}=e;return 0===t&&(s===r||"thrown"===l)&&(null===s||s===r)?a:s}(M,t),{guest:a,isEager:r}=M;return null===a||r?em(null===e?null:er(e,r)):em(es(a,e))}if("thrown"!==M.state&&(b??0)>=.25)return{...em({...eh(M,"thrown"),away:!0}),letGo:M};switch(M.state){case"fresh":{if(0===n&&!M.away)return em({...eh(M,"empty"),away:!0,next:M.box});let t=M.isEager||f&&!r;if(t&&!r&&eo(M))return em({...eh(M,"struck"),isEager:!1});let a=c&&null===e.viewing&&!M.away&&!t&&!r&&!s&&!p;return em({...M,isEager:t,viewing:a?et(!1):y})}case"struck":if(v>=.45)return em(eh(M,"lit"),[{cue:"match",does:"flares"}]);return em(M,e.stateFor<.25&&v>=.25?[{cue:"match",does:"rasps"}]:d);case"lit":{let e=v>=ee.$&&!l;if(e||"denied"===i)return em({...eh(M,"out"),next:M.box},[{cue:"match",does:e?"burns down":"goes out"}]);return em(M)}case"out":return em(v>=.6&&!s?ed(M,M.next):M);case"empty":{let e=null===y||y.isOver;return em({...M,away:M.away||e,isEager:M.isEager||f&&!r})}case"thrown":return em(M);default:throw TypeError(`Not a state: ${String(M.state)}`)}}function ev(e){if(el(e))return{poise:0,drawn:0};let{state:t,stateFor:a}=e;return"struck"!==t?{poise:1,drawn:1}:{poise:(0,u.C)(a,0,.25),drawn:(0,u.C)(a,.25,.45)}}function eg({flickedFor:e}){let t=e??0;return{cocked:(0,u.C)(t,0,.16),snapped:(0,u.C)(t,.16,.25)}}e.s(["u",0,en,"_",0,eu,"M",0,eg,"f",0,ed,"K",0,ef,"k",0,eo,"b",0,el,"E",0,ep,"x",0,ev],720696);let eb=({yaw:e,elevation:t},a,r,s)=>({stage:s?"reaching":"readying",actFor:0,yaw:e,elevation:t,aim:r,to:a,isDone:!1});function ew({stage:e,actFor:t}){if("readying"===e)return 0;if("touching"===e)return 1;let a=(0,m.y)(t,0,.6);return"reaching"===e?a:1-a}function ex(e,t,a,r,s){let{stage:l,actFor:i,aim:n,yaw:f,elevation:u}=t,c=i+s;if("withdrawing"===l&&c>=.6)return{pose:e,act:null};let h="readying"===l&&r?"reaching":"reaching"===l&&c>=.6?"touching":"touching"===l&&c>=.5&&null!==a?"withdrawing":l,d="readying"===l||"reaching"===l?J({yaw:f,elevation:u},n,(0,m.y)(c,0,.6)):n,p={...e,...d};return{pose:p,act:h===l?{...t,actFor:c}:{...t,...(0,o.O)(p,"yaw","elevation"),stage:h,actFor:0,isDone:"withdrawing"===h&&"done"===a}}}function ey(e,{told:t},a){let{pose:r,act:s,match:l}=e;if(null===l||"out"===l.state)return{...e,act:null,cues:d};let o=ex(r,s,t,"lit"===l.state,a),i=null===o.act&&s.isDone;return{...e,...o,match:i?ed(l):l,cues:d}}function ek(e,{told:t},a){let{pose:r,act:s,found:l}=e;if(null===l)return{...e,act:null,cues:d};let o=ex(r,s,t,k(l),a),i=null===o.act&&s.isDone;return{...e,...o,found:i?null:l,cues:d}}var eM=e.i(195387);let eO=({running:e})=>e?eM.j/eM.F:1,eR=89*Math.PI/180,eS=Math.PI/2,eL=Math.PI/3,eA={walk:0,strafe:0,turnKeys:0,tiltKeys:0,yawBy:0,elevationBy:0,running:!1,use:!1,fire:!1,view:!1,answer:null,slot:null,goTo:null,isLowered:!1,spread:null,pin:null,told:null,match:null,left:null,successor:null,penSeen:null};function ez(e,t,a){if(!(a>=0)||!Number.isFinite(a))throw RangeError(`Not a frame time: ${a}`);return{yaw:(0,i.M)(e.yaw+t.yawBy+t.turnKeys*eS*a),elevation:Math.min(eR,Math.max(-eR,e.elevation+t.elevationBy+t.tiltKeys*eL*a))}}function eE(e,t,a){let r=a/Math.max(1,Math.hypot(e.walk,e.strafe)),s=e.walk*r,l=e.strafe*r,o=Math.cos(t),i=Math.sin(t);return[s*o-l*i,s*i+l*o]}function eT(e,t,a,r){let s=ez(e,t,a),l=t.running?eM.j:eM.F,[o,i]=eE(t,s.yaw,l*e.scale*a);return(0,n.Z)({...e,...s,eyeAbove:eM.$*e.scale},o,i,r)}e.s(["t",0,eA,"s",0,.15,"S",0,eT,"O",0,eE,"X",0,eO,"K",0,ez],762745);var eN=e.i(69589),eI=e.i(908138),eF=e.i(82566);function eW({u:e,v:t,eyeAbove:a,yaw:r,elevation:s}){let l=Math.cos(s),o=[l*Math.cos(r),Math.sin(s),l*Math.sin(r)],i=[-Math.sin(r),0,Math.cos(r)];return{eye:[e,a,t],ahead:o,right:i,up:(0,eF.f)(i,o)}}function eq(e,t){let{eye:a,ahead:r}=eW(e),s=(0,eI.f)((0,j.T)((0,N.f)(t).centre,a));return(0,eN.f)(r,s)>.3153223623952687}let eC=({asks:e})=>e?.7:.45;function eD(e){let{stage:t,actFor:a,from:r,wristTurn:s}=e;if("reaching"===t)return{from:"down",to:"shelf",gone:(0,m.y)(a,0,.4),pinch:(0,m.y)(a,.3,.5),wristTurn:0,holds:!1};if("inspecting"===t)return{from:"shelf",to:"eyes",gone:(0,m.y)(a,0,eC(e)),pinch:1,wristTurn:.75*Math.sin(2*Math.PI*Math.max(a-eC(e),0)/2.6),holds:!0};let l="swallowing"===t?.5:.55,o="swallowing"===t?"mouth":"shelf";return a<l?{from:r,to:o,gone:(0,m.y)(a,0,l),pinch:1,wristTurn:s*(1-(0,m.y)(a,0,.6*l)),holds:!0}:{from:o,to:"down",gone:(0,m.y)(a,l+.05,l+.45),pinch:1-(0,m.y)(a,l,l+.15),wristTurn:0,holds:!1}}function e_(e,t){let{pose:a}=e,{n:r,yaw:s,elevation:l}=a;return{...e,act:{act:"taking",stage:"reaching",actFor:0,asks:1===r,...t,yaw:s,elevation:l,aim:Z(a,(0,N.f)(t.shelf).centre),from:"down",wristTurn:0},cues:d}}let eG=(e,t,a)=>{let{wristTurn:r}=eD(e);return{...e,stage:t,from:a,actFor:0,wristTurn:r}};function eH(e,t,a){let{pose:r,act:s}=e,{n:l,x:o,y:i}=r,{stage:n,asks:f,actFor:u,shrinkLook:c,yaw:h,elevation:p}=s,v=u+a,g={yaw:h,elevation:p},b={...s,actFor:v},{pill:w}=e,x=d;if("reaching"===n&&v>=.5)b=eG(s,"inspecting","shelf"),w={room:{n:l,x:o,y:i}},x=[{cue:"pill"}];else if("inspecting"===n&&v>=eC(s)){let e=f?t.answer:"yes";null!==e&&(b=eG({...s,actFor:v},"yes"===e?"swallowing":"returning","eyes"))}else if("swallowing"===n){if(u<.5&&v>=.5&&(x=[{cue:"swallow"}]),v>=1.1)return{...e,pose:{...r,...g},act:{act:"shrinking",actFor:0,shrinkLook:c,...g},cues:[{cue:"shrink"}]}}else if("returning"===n&&(u<.55&&v>=.55&&(w=null,x=[{cue:"pill"}]),v>=1))return{...e,pose:{...r,...g},act:null,pill:w,cues:x};return{...e,pose:{...r,...function(e){let{stage:t,actFor:a,aim:r,yaw:s,elevation:l}=e,o={yaw:s,elevation:l},i={...r,elevation:-.1};if("reaching"===t)return J(o,r,(0,m.y)(a,0,.4));if("inspecting"===t)return J(r,i,(0,m.y)(a,.05,eC(e)));if("swallowing"===t){let e=J(i,o,(0,m.y)(a,0,.5)),t=(0,m.B)(a,[.3,.55,.75,1.1]);return{...e,elevation:e.elevation+.28*t}}return a<.55?J(i,r,(0,m.y)(a,0,.8*.55)):J(r,o,(0,m.y)(a,.55+.05,1))}(b)},act:b,pill:w,cues:x}}e.s(["v",0,eD,"w",0,({act:e})=>e?.act==="taking"&&e.asks&&"inspecting"===e.stage&&e.actFor>=.7,"T",0,eq,"z",0,e_,"b",0,eH],349035);var eP=e.i(676642);let eB={aside:.16,near:.3,far:.55,under:Math.PI/7},e$=({plunging:e})=>e?.754:.58,eK=e=>e.plunging?e$(e):2.38;function ej(e){let{thrownFor:t,plunging:a}=e,r=e$(e);return{crossed:Math.min(t,r)/.58,hopped:a?0:(0,u.C)(t,.58,.78),downFor:t-r,leftFor:eK(e)-t}}e.i(99354);var eU=e.i(303018);e.i(530434);var eY=e.i(555249);let eQ=(0,eY.K)("cube/entities/island/height/model/island-ease",`
fn sq(v: f32) -> f32 {
  return v * v;
}

/// \`k\`-wide smooth \`max(a, 0)\`.
fn softPlus(a: f32, k: f32) -> f32 {
  return k * (max(a / k, 0.0) + log(1.0 + exp(-abs(a / k))));
}

fn softMin(a: f32, b: f32, k: f32) -> f32 {
  return a - softPlus(a - b, k);
}

fn softMax(a: f32, b: f32, k: f32) -> f32 {
  return a + softPlus(b - a, k);
}

/// A smooth step from 0 to 1 about \`v\` = 0, finite however large \`v\` is.
fn eased(v: f32) -> f32 {
  return 0.5 + 0.5 * tanh(clamp(v, -20.0, 20.0));
}
`),eV=2*Math.PI,eX=F.F.struct({reach:F.F.uniform(.18,.62),bearing:F.F.uniform(0,eV),height:F.F.uniform(-.1,.3),along:F.F.uniform(4,9),across:F.F.uniform(2.5,5)}),eZ=(0,I.D)("0"),eJ=(0,F.P)(F.F.struct({lobes:F.F.uniform(0,eV),bays:F.F.uniform(0,eV),cusps:F.F.uniform(0,eV),dunes:F.F.struct(Object.fromEntries(Array.from({length:9},(e,t)=>[`${t}`,eX])))}),e=>eZ(`island/${e}`)),e0=[-28,24],e2=(0,eY.K)("outside/island-height-numbers",`
const ISLAND_WEST = ${(0,eY.W)(66)};
const ISLAND_EAST = ${(0,eY.W)(23)};
const ISLAND_NORTH = ${(0,eY.W)(28)};
const ISLAND_SOUTH = ${(0,eY.W)(22)};
const ISLAND_TURN = ${(0,eY.W)(8)};
const ISLAND_LOBES = ${(0,eY.W)(.05)};
const ISLAND_BAYS = ${(0,eY.W)(.03)};
const ISLAND_CUSPS = ${(0,eY.W)(.012)};
const ISLAND_CUSP_COUNT = ${(0,eY.W)(27)};
const ISLAND_LOBES_START = ${(0,eY.W)(eJ.lobes)};
const ISLAND_BAYS_START = ${(0,eY.W)(eJ.bays)};
const ISLAND_CUSPS_START = ${(0,eY.W)(eJ.cusps)};
const ISLAND_REACH = ${(0,eY.W)(24)};
const ISLAND_SLOPE = ${(0,eY.W)(.11)};
const ISLAND_GENTLE = ${(0,eY.W)(.6)};
const ISLAND_GENTLE_X = ${(0,eY.W)(e0[0])};
const ISLAND_GENTLE_Z = ${(0,eY.W)(e0[1])};
const ISLAND_GENTLE_OVER = ${(0,eY.W)(22)};
const ISLAND_BERM = ${(0,eY.W)(.9)};
const ISLAND_LIP = ${(0,eY.W)(.09)};
const ISLAND_TERRACE = ${(0,eY.W)(1.3)};
const ISLAND_INLAND = ${(0,eY.W)(.45)};
const ISLAND_DEEP = ${(0,eY.W)(11)};
const ISLAND_DEEP_OVER = ${(0,eY.W)(70)};
const ISLAND_CREST_OVER = ${(0,eY.W)(7)};
`),e1=Object.values(eJ.dunes).map(e=>{let{reach:t,bearing:a,height:r,along:s,across:l}=e,o=Math.cos(a),i=Math.sin(a);return{x:t*o*(o<0?66:23),z:t*i*(i<0?28:22),height:r,along:s,across:l}}),e3=e=>e*e,e5=(e,t)=>t*(Math.max(e/t,0)+Math.log(1+Math.exp(-Math.abs(e/t)))),e4=(e,t,a)=>e+(t-e)*a,e6=e=>.5+.5*Math.tanh(Math.min(Math.max(e,-20),20));function e8(e,t){let a,r,s=e6(e/8),l=e6(t/8),o=e4(66,23,s),i=e4(28,22,l),n=Math.atan2(t,e),f=1+.05*Math.cos(3*n+eJ.lobes)+.03*Math.cos(5*n+eJ.bays)+.012*Math.cos(27*n+eJ.cusps),u=(e3(e/o)+e3(t/i))*f,c=24*(1-u)/(1+Math.sqrt(u+.05)),[h,d]=e0,m=.11*(1-.6*Math.exp(-(e3(e-h)+e3(t-d))/e3(22))),p=(r=(a=m*c)-e5(a-.9,.12))+e5(-1.3-r,.25),v=.09*Math.exp(-e3((m*c-.9)/.2)),g=.45*e6((c-10)/3),b=e5(-c-10,6)/70,w=p+v+g+-11*b*b/(1+b*b);for(let a of e1)w+=a.height*Math.exp(-(e3((e-a.x)/a.along)+e3((t-a.z)/a.across)));return w}let e7=1.6-e8(0,0),e9=([e,t])=>e8(e,t)+e7*Math.exp(-(e3(e)+e3(t))/e3(7)),te=(0,eY.K)("outside/island-height",`
/// Metres over still sea level at \`xz\` of the world's ground plane, negative
/// under water.
fn islandHeight(xz: vec2f) -> f32 {
  let x = xz.x;
  let z = xz.y;
  let east = eased(x / ISLAND_TURN);
  let south = eased(z / ISLAND_TURN);
  let a = mix(ISLAND_WEST, ISLAND_EAST, east);
  let b = mix(ISLAND_NORTH, ISLAND_SOUTH, south);
  let theta = atan2(z, x);
  let wobble = 1.0
    + ISLAND_LOBES * cos(3.0 * theta + ISLAND_LOBES_START)
    + ISLAND_BAYS * cos(5.0 * theta + ISLAND_BAYS_START)
    + ISLAND_CUSPS * cos(ISLAND_CUSP_COUNT * theta + ISLAND_CUSPS_START);
  let q = (sq(x / a) + sq(z / b)) * wobble;
  let d = ISLAND_REACH * (1.0 - q) / (1.0 + sqrt(q + 0.05));
  let m = ISLAND_SLOPE * (1.0 - ISLAND_GENTLE
    * exp(-(sq(x - ISLAND_GENTLE_X) + sq(z - ISLAND_GENTLE_Z)) / sq(ISLAND_GENTLE_OVER)));
  let face = softMax(softMin(m * d, ISLAND_BERM, 0.12), -ISLAND_TERRACE, 0.25);
  let lip = ISLAND_LIP * exp(-sq((m * d - ISLAND_BERM) / 0.2));
  let inland = ISLAND_INLAND * eased((d - 10.0) / 3.0);
  let off = softPlus(-d - 10.0, 6.0) / ISLAND_DEEP_OVER;
  let deep = -ISLAND_DEEP * off * off / (1.0 + off * off);
  var h = face + lip + inland + deep;
${e1.map(e=>(({x:e,z:t,height:a,along:r,across:s})=>`  h += ${(0,eY.W)(a)} * exp(-(sq((x - ${(0,eY.W)(e)}) / ${(0,eY.W)(r)}) + sq((z - ${(0,eY.W)(t)}) / ${(0,eY.W)(s)})));`)(e)).join("\n")}
  h += ${(0,eY.W)(e7)} * exp(-(sq(x) + sq(z)) / sq(ISLAND_CREST_OVER));
  return h;
}
`,eQ,e2);e.s(["W",0,te,"F",0,e9],713106),e.i(211076);var tt=e.i(838275),ta=e.i(795475),tr=e.i(521714),ts=e.i(990606);let tl=[0,0],to=[tl[0]-eU.F/2,e9(tl)+1.1+ts.h*eU.F,tl[1]-eU.F/2],ti=e=>{let[t,a,r]=(0,tr.u)(e);return[to[0]+t*eU.F,to[1]+a*eU.F,to[2]+r*eU.F]},tn=([e,t,a])=>(0,tr._)([(e-to[0])/eU.F,(t-to[1])/eU.F,(a-to[2])/eU.F]),tf={min:[to[0],to[1]-ts.h*eU.F,to[2]],max:[to[0]+eU.F,to[1]+ts.h*eU.F,to[2]+eU.F]},tu={min:[tf.max[0],to[1],to[2]+eU.w.from],max:[tf.max[0],to[1]+eU.w.height,to[2]+eU.w.to]},tc=function([e,t]){let a=a=>[tl[0]+e*a,tl[1]+t*a],r=0,s=200;for(let e=0;e<40;e+=1){let e=(r+s)/2;e9(a(e))>.34?r=e:s=e}return a(r)}([-Math.SQRT1_2,Math.SQRT1_2]),th=[tc[0],.34,tc[1]],td=(0,eY.K)("outside/world",`
const CUBE_AT = ${(0,eY.E)(to)};
const CUBE_METRES = ${(0,eY.W)(eU.F)};
const CUBE_MIN = ${(0,eY.E)(tf.min)};
const CUBE_MAX = ${(0,eY.E)(tf.max)};
const DOORWAY_MIN = ${(0,eY.E)(tu.min)};
const DOORWAY_MAX = ${(0,eY.E)(tu.max)};

fn toWorld(c: vec3f) -> vec3f {
  return CUBE_AT + toShell(c * CUBE_METRES);
}

fn toCube(w: vec3f) -> vec3f {
  return toRoom(w - CUBE_AT) / CUBE_METRES;
}
`,ta.f);e.s(["z",0,to,"a",0,tf,"V",0,tu,"d",0,th,"o",0,td,"f",0,tn,"H",0,ti],518722);let tm=Math.atan(4),tp={across:.032,through:.07},tv={tall:.03,through:.03},tg=function(){let e=to[2]+(eU.w.from+eU.w.to)/2,t=[tf.max[0]+tp.through/(2*Math.sin(tm)),to[1]-.01,e],a=[t[0]+1,0,e];for(let r=0;r<8;r+=1){let r=e9([a[0],e])-.04;a=[t[0]+(t[1]-r)/Math.tan(tm),r,e]}let r=Math.hypot(t[0]-a[0],t[1]-a[1]),s=Math.floor((r-.27-.2)/.29),l=r-.27-.29*s,o=Array.from({length:s+1},(e,s)=>(0,tt.g)(a,(0,tt.g)(t,a,-1),(l+.29*s)/r));return{foot:a,top:t,rungs:o,length:r,lowest:l,highest:r-.27,wide:.4,stile:tp,rung:tv,pitch:.29}}(),tb=(0,tt.F)((0,tt.g)(tg.top,tg.foot,-1),1/tg.length),tw=[0,0,1],tx=[tb[1],-tb[0],0],ty=(0,eY.K)("outside/ladder",`
const LADDER_FOOT = ${(0,eY.E)(tg.foot)};
const LADDER_UP = ${(0,eY.E)(tb)};
const LADDER_ACROSS = ${(0,eY.E)(tw)};
const LADDER_OUT = ${(0,eY.E)(tx)};
/// Its length, its stiles' middles apart, a stile's width across, and the
/// rungs' pitch.
const LADDER_SIZE = vec4f(${(0,eY.W)(tg.length)}, ${(0,eY.W)(.4)}, ${(0,eY.W)(tp.across)}, ${(0,eY.W)(.29)});
/// How far up the stiles the lowest and the highest rung are, and a rung's height.
const LADDER_RUNGS = vec3f(${(0,eY.W)(tg.lowest)}, ${(0,eY.W)(tg.highest)}, ${(0,eY.W)(tv.tall)});
`);e.s(["l",0,tg,"t",0,tw,"_",0,tx,"H",0,tb,"$",0,ty],347654),e.i(650727);var tk=e.i(675131);e.i(464455);var tM=e.i(334461),tO=e.i(317683),tR=e.i(386004);let tS=(0,eY.K)("cube/entities/island/sea/model/shore-cusps",`
/// \`cusped\` at \`xz\` in the world frame.
fn cuspAt(xz: vec2f) -> f32 {
  return cusped(xz.x * SWELL_RUNS_Z - xz.y * SWELL_RUNS_X);
}
`,tO.f,tR.f);e.s(["f",0,tS],218812);var tL=e.i(702239),tA=e.i(257349);let tz=(e,t)=>tE(e)(t);function tE(e){let{bed:t,shelter:a,tongue:r}=function(e){let t=e9(e),[a,r]=(([e,t])=>[(e9([e+tA.w,t])-e9([e-tA.w,t]))/(2*tA.w),(e9([e,t+tA.w])-e9([e,t-tA.w]))/(2*tA.w)])(e),s=(0,tL.m)(a*tM.p[0]+r*tM.p[1],Math.hypot(a,r),t);return{bed:t,tau:0-(e[0]*tM.p[0]+e[1]*tM.p[1])/tM.O-(0,tL.k)((0,tL.W)(t)),towardSwell:s,shelter:(0,tL.V)(s),tongue:(([e,t])=>(0,tk.O)(e*tM.p[1]-t*tM.p[0]))(e)}}(e),s=e[0]*tM.p[0]+e[1]*tM.p[1];return e=>(0,tL.i)(s,t,a,r,e)}e.s(["q",0,tz,"N",0,tE],127466);var tT=e.i(748618);let tN=(0,eY.K)("cube/entities/island/shore/level/model/water-level",`
/// The bed's rise per metre at \`xz\`, along x and z.
fn shoreRise(xz: vec2f) -> vec2f {
  let reach = SHORE_FACING_REACH;
  return
    vec2f(
      islandHeight(xz + vec2f(reach, 0.0)) - islandHeight(
        xz - vec2f(reach, 0.0),
      ),
      islandHeight(xz + vec2f(0.0, reach)) - islandHeight(
        xz - vec2f(0.0, reach),
      ),
    ) / (2.0 * reach);
}

/// The sea's slow surface at \`xz\` at time \`t\`: metres over the still sea,
/// with the swell, its surf and the swash and no wind wave.
fn waterLevel(xz: vec2f, t: f32) -> f32 {
  let bed = islandHeight(xz);
  let rise = shoreRise(xz);
  let facing = shoreFacing(dot(rise, SWELL_RUNS), length(rise), bed);
  return swellLevel(dot(xz, SWELL_RUNS), bed, sheltered(facing), cuspAt(xz), t);
}
`,te,tS,tT.f,tR.f,tA.U);e.s(["f",0,tN],418942);var tI=e.i(570029);let tF=(0,eY.K)("cube/entities/island/shore/wetness/model/shore-wetness",`
/// Seconds since the swash last lay on the sand at \`xz\` at time \`t\`.
fn shoreDrySince(xz: vec2f, t: f32) -> f32 {
  let bed = islandHeight(xz);
  let rise = shoreRise(xz);
  let facing = shoreFacing(dot(rise, SWELL_RUNS), length(rise), bed);
  let tau = t - dot(xz, SWELL_RUNS) * SWELL_PACE - shoreDelay(shoreDepth(bed));
  return drySince(tau, bed, sheltered(facing) * cuspAt(xz));
}

/// The sand at \`xz\` at time \`t\`: x how damp it is (1 soaked), y how much of
/// a film of water stands on it (1 a mirror).
fn shoreWetness(xz: vec2f, t: f32) -> vec2f {
  let dry = shoreDrySince(xz, t);
  return vec2f(dampAfter(dry), filmAfter(dry));
}
`,te,tS,tI.f,tR.f,tT.f,tN);e.s(["f",0,tF],544716),e.s([],486414);let tW=eM.$*ts.G,tq=.15*ts.G,tC=(e,[t,a],r,s,l=1)=>({...r,roll:0,scale:l,eye:[t,tD(e,t,a,s,0,l),a],strode:0,paces:0,stroke:0,cues:d});function tD(e,t,a,r,s,l){let o=.025*Math.sin(2*Math.PI*r/2.5)+.035*Math.sin(2*Math.PI*s);return Math.max(e.height(t,a)+tW*l,e.level(t,a,r)+(.14+o)*l)}let t_=(e,[t,,a],r,s=1)=>e.level(t,a,r)+.14*s>e.height(t,a)+tW*s,tG=e=>e>0?"shallows":.12>-e?"wet-sand":"sand",tH={smooth:u.k,linear:e=>e,in:e=>e*e,out:e=>e*(2-e)},tP=e=>({x:e("x"),y:e("y"),z:e("z"),yaw:e("yaw"),elevation:e("elevation"),roll:e("roll"),lids:e("lids"),exposure:e("exposure")}),tB=(e,t)=>tP(a=>(function(e,t){let[a]=e;if(void 0===a)throw RangeError("A channel needs a key");let[r,s]=a;for(let[a,l,o]of e){if(t<a)return(0,u.h)(s,l,tH[o??"smooth"]((0,u.C)(t,r,a)));[r,s]=[a,l]}return s})(e[a],t));function t$(e,t=[]){return{...tP(t=>{if(e[0]?.[t]===void 0)throw RangeError(`A track's first beat pins its ${t}`);return e.flatMap(e=>{let a=e[t];return void 0===a?[]:[e.ease?[e.mark,a,e.ease]:[e.mark,a]]})}),runs:Math.max(...e.map(({mark:e})=>e)),cues:t}}let tK=2*Math.PI,tj=(e,t)=>e-tK*Math.round((e-t)/tK),tU=([e,t],[a,r])=>({yaw:Math.atan2(r-t,a-e),far:Math.hypot(a-e,r-t)}),tY=({min:e,max:t})=>[(e[0]+t[0])/2,(e[2]+t[2])/2],tQ={lids:1,exposure:1},tV=({eye:[e,t,a],yaw:r,elevation:s,roll:l})=>({x:e,y:t,z:a,yaw:r,elevation:s,roll:l,...tQ}),tX=({x:e,y:t,z:a,yaw:r,elevation:s,roll:l})=>({eye:[e,t,a],yaw:r,elevation:s,roll:l});function tZ({land:e,wake:t,cube:a}){let{at:r,seaward:s}=t,[l,o]=[Math.cos(s),Math.sin(s)],i=(t,a)=>{let[s,i]=[r[0]+t*l,r[1]+t*o];return{x:s,y:e.height(s,i)+a,z:i}},n=Math.sign(tj(tU([r[0]+ +l,r[1]+ +o],tY(a)).yaw,s)-s)||1,f={...i(0,.13),yaw:s+.3*n,elevation:.03,roll:1.1*n},u={...i(.68,.8),yaw:s,elevation:-.08};return t$([{mark:0,...f,lids:0,exposure:1.5},{mark:.6,lids:0},{mark:1.3,lids:.35},{mark:1.8,lids:0,ease:"in"},{mark:2.4,lids:0,exposure:1.5},{mark:3.4,lids:1},{mark:4.2,...f,exposure:1},{mark:5.6,...i(.18,.44),yaw:s+.15*n,elevation:-.1,roll:.35*n},{mark:7.2,...u,roll:0},{mark:8,...u},{mark:8.9,...i(1.1,1.02),elevation:-.3,ease:"in"},{mark:10.1,...i(1,tW),elevation:-.03,ease:"out"},{mark:10.9,yaw:s,elevation:-.03,roll:0}],[[1.6,{cue:"say",moment:"waking"}],[9.2,{cue:"step",strength:.35}],[9.9,{cue:"step",strength:.4}]])}let tJ=(e,t)=>{var a,r;let s,l,o;return s=tB(a=function({land:e,ladder:t,arrival:a,cube:r}){let{foot:s,top:l,rungs:o}=t,{yaw:i,far:n}=tU([s[0],s[2]],[l[0],l[2]]),[f,u]=[Math.cos(i),Math.sin(i)],c=[s[0]-.5*f,s[2]-.5*u],h=o.map((e,t)=>{let a=e+1.5,r=Math.min((a-l[1])/(l[1]-s[1])*n-.2,-.1),o=t%2==0?1:-1;return{mark:.5+.56*(t+1),x:l[0]+r*f-.035*o*u,y:a,z:l[2]+r*u+.035*o*f,roll:.025*o}}),d=.5+.56*(o.length+1),m=i+.87*(Math.sign(tj(tU([s[0],s[2]],tY(r)).yaw,i)-i)||1),[p,v,g]=a;return t$([{mark:0,x:c[0],y:e.height(...c)+tW,z:c[1],yaw:i,elevation:0,roll:0,...tQ},{mark:.5,yaw:i,elevation:.3,exposure:1},...h,{mark:.5+(d-.5)*.7,yaw:m},{mark:d-1.12,elevation:.2},{mark:d,x:l[0]-.1*f,y:l[1]+tW-.12,z:l[2]-.1*u,yaw:i,elevation:0,roll:0,exposure:1},{mark:d+1.5,x:p,y:v,z:g,yaw:i,elevation:0},{mark:d+2.3}],[...o.flatMap((e,t)=>{let a=.5+.56*t;return[[a+.196,{cue:"rung",limb:"hand"}],[a+.85*.56,{cue:"rung",limb:"foot"}]]}),[d-.1,{cue:"step",strength:.5}],[d+.9,{cue:"step",strength:.4}]])}(t),0),l=tj(e.yaw,s.yaw),r=t$([{mark:0,...e,yaw:l},{mark:.8,...s}]),o=r.runs,{...tP(e=>{let t;return[...r[e],...(t=a[e],t.map(([e,...t])=>[e+o,...t]))]}),runs:o+a.runs,cues:[...r.cues,...a.cues.map(([e,t])=>[e+o,t])]}};function t0(e,t,{land:a,cube:r}){let s=r.max[0]+.5*t,l=tW*t,o=a.height(s,e.z)+l,{y:i}=e,n=Math.sqrt(2*Math.max(0,i-o)/9.8),f=.2+n;return t$([{mark:0,...e,roll:0},{mark:.2,x:r.max[0]+.15*t,y:i},{mark:f,x:s,exposure:1,ease:"linear"},{mark:f,y:o,ease:"in"},{mark:f+.12,y:o-.3*l,ease:"out"},{mark:f+.55,y:o}],[[f,{cue:"landing",speed:9.8*n/ts.G}]])}function t2(e,t,{cube:a,ladder:r}){let s=a.max[0]+.25*t,l=e.y-.1*t,[i,n,f]=r.foot,{yaw:u,far:c}=tU([s,e.z],[i,f]),h={x:s,y:l,yaw:tj(u,e.yaw),elevation:Math.atan2(n-l,c)};return t$([{mark:0,...e,roll:0},{mark:.7,...h},{mark:1.9,...h},{mark:3.2,...(0,o.O)(e,"y","yaw","elevation"),x:a.max[0]-.5*t}],[[1.3,{cue:"say",moment:"wonder"}]])}e.s(["u",0,1,"A",0,1.6,"Q",0,tQ,"_",0,tJ,"b",0,tY,"t",0,t2,"E",0,tX,"d",0,tV,"x",0,t0,"s",0,tZ],652636);let{foot:t1,top:t3,rungs:t5,wide:t4}=tg,[t6,t8]=tY(tf),t7={land:{height:(e,t)=>e9([e,t]),level:(e,t,a)=>tz([e,t],a),solids:[tf]},wake:{at:[th[0],th[2]],seaward:Math.atan2(th[2]-t8,th[0]-t6)+.3},cube:tf,ladder:{foot:t1,top:t3,rungs:t5.map(([,e])=>e),solid:{min:[tf.max[0],t1[1],t3[2]-t4/2],max:[t1[0],t3[1],t3[2]+t4/2]}},arrival:[tu.min[0]-.9,tu.min[1]+eM.$*eU.F,tu.min[2]+(tu.max[2]-tu.min[2])*.64]};e.s(["f",0,t7],340633);let t9=1-1e-9,ae={east:{x:1n,y:0n,sill:{u:1-1e-9}},west:{x:-1n,y:0n,sill:{u:0}},south:{x:0n,y:1n,sill:{v:1-1e-9}},north:{x:0n,y:-1n,sill:{v:0}}}[eU.R.wall],at=({x:e,y:t,z:a,yaw:r,elevation:s})=>{let[l,,o]=tn([e,t,a]),n=(0,tr.r)(r);return{n:1,x:0n,y:0n,u:Math.min(t9,(0,u.Y)(l)),v:Math.min(t9,(0,u.Y)(o)),eyeAbove:eM.$,scale:1,yaw:(0,i.M)(n),elevation:s}};e.s(["F",0,({n:e,x:t,y:a})=>1===e&&t===ae.x&&a===ae.y,"V",0,e=>({...e,x:0n,y:0n,...ae.sill}),"l",0,at,"U",0,({u:e,v:t,eyeAbove:a,yaw:r,elevation:s})=>{let[l,o,i]=ti([e,a,t]);return{x:l,y:o,z:i,yaw:(0,tr.j)(r),elevation:s,roll:0,...tQ}},"P",0,function(e,{cube:t}){let{x:a,y:r,z:s}=e;return[a,r,s].every((e,a)=>e>(t.min[a]??1/0)&&e<(t.max[a]??-1/0))?at(e):tX(e)}],272815);var aa=e.i(769577);let ar={n:1,x:0n,y:0n},as=["left","right"],al=Math.tan(.52),ao=(e,t,a)=>({roamer:e,scene:t,...a,shot:tB(t.track,t.playedFor),cues:d,entered:!1}),ai=(e,t,a,r)=>tC(a,[e.x,e.z],(0,o.O)(e,"yaw","elevation"),r,t),an={asleep:!1,ladderGone:!0,sawCube:!0,gazeHeld:0},af={cue:"say",moment:"wonder"};function au({scene:e,roamer:t,ladderGone:a},{land:r,ladder:s},l){let[o,,i]=t.eye,[n,,f]=s.foot;return null===e&&!a&&!t_(r,t.eye,l,t.scale)&&1.6>=Math.hypot(o-n,i-f)}e.s(["P",0,function(e,t,a,r,s,l){let{scene:o,roamer:n,ladderGone:f,asleep:c,sawCube:h,gazeHeld:m}=e;if(c&&!l)return{...e,cues:d};let p={asleep:!1,ladderGone:f,sawCube:h,gazeHeld:0};if(null!==o){let{track:e,playedFor:t,into:l}=o,i=t+a,f=tB(e,i),u=(({cues:e,runs:t},a,r)=>e.filter(([e])=>e>=a&&(e<r||r>=t)).map(([,e])=>e))(e,t,i).map(e=>(function(e,{x:t,y:a,z:r},s,l,o){return"step"!==e.cue||void 0!==e.ground?e:a-l.height(t,r)>(tW+.3)*s?e:{...e,ground:tG(l.level(t,r,o)-l.height(t,r))}})(e,f,n.scale,s.land,r)),c=i>=e.runs;return{roamer:c?{...n,...tX(f),strode:0,paces:0,stroke:0,cues:u}:n,scene:c?null:{...o,playedFor:i},...p,shot:f,cues:u,entered:c&&"island"!==l}}let v={...e,...p,entered:!1};if(t.use&&au(v,s,r))return ao(n,{track:tJ(tV(n),s),playedFor:0,into:"cube"},p);let g=function(e,t,a,r,s){let{scale:l,eye:[o,i,n],paces:f}=e,c=ez(e,t,a),h=(e,t)=>s.level(e,t,r)-s.height(e,t),m=t.running?eM.j:eM.F,p=(0,u.h)(m,.32*eM.j,(0,u.k)((0,u.C)(h(o,n),0,1.3*l)))*ts.G*l,v=eM.j*ts.G*l,[g,b]=eE(t,c.yaw,p*a),[w,x]=function(e,t,a,r){let s=[e,t];for(let e of[0,1])for(let{min:[e,,t],max:[l,,o]}of a){let[a,i]=s,n=Math.min(l,Math.max(e,a)),f=Math.min(o,Math.max(t,i)),[u,c]=[a-n,i-f],h=Math.hypot(u,c);if(h>=r)continue;if(h>0){let e=r/h;s=[n+u*e,f+c*e];continue}let d=[[a-e,[e-r,i]],[l-a,[l+r,i]],[i-t,[a,t-r]],[o-i,[a,o+r]]],m=d[0];for(let e of d)e[0]<m[0]&&(m=e);[,s]=m}return s}(o+g,n+b,s.solids,.3*l),y=Math.hypot(w-o,x-n),k=t_(s,[w,i,x],r,l),M=e.stroke+(k?y/(1.5*l):0),O=tD(s,w,x,r,M,l),R=(0,u.h)(i,O,1-Math.exp(-a/.12)),S=e.strode+y,L=(k?1.5:tq*eO(t))*l,A=S>=L&&a>0,z=h(w,x),E=a>0?Math.min(1,y/a/v):0,T=k?{cue:"splash",strength:.25+.5*E}:z>.25*l?{cue:"splash",strength:(0,u.h)(.2,.7,E)}:{cue:"step",strength:E,ground:tG(z)};return{...c,roll:0,scale:l,eye:[w,R,x],strode:A?S%L:S,paces:f+ +!!A,stroke:M,cues:A?[T]:d}}(n,t,a,r,(({land:e,ladder:t},a)=>a?e:{...e,solids:[...e.solids,t.solid]})(s,f)),b=Math.hypot((0,i.D)(g.yaw-n.yaw),g.elevation-n.elevation)<=.1*a?m+a:0,w=!h&&b>=.4&&function({eye:[e,t,a],yaw:r,elevation:s},{min:l,max:o}){let[i,n]=[Math.cos(r),Math.sin(r)],[f,u]=[Math.cos(s),Math.sin(s)];return[l[0],o[0]].every(r=>[l[1],o[1]].every(s=>[l[2],o[2]].every(l=>{let[o,c,h]=[r-e,s-t,l-a],d=o*i+h*n,m=d*f+c*u;return m>0&&Math.abs(-o*n+h*i)<=al*m&&Math.abs(c*f-d*u)<=al*m})))}(g,s.cube);return{...v,roamer:g,shot:tV(g),gazeHeld:b,sawCube:h||w,cues:w?[...g.cues,af]:g.cues}},"v",0,function(e,t){let{land:a,wake:r}=e;return ao(tC(a,r.at,{yaw:r.seaward,elevation:0},t),{track:tZ(e),playedFor:0,into:"island"},{asleep:!0,ladderGone:!1,sawCube:!1,gazeHeld:0})},"h",0,function(e,t){let a=tZ(e);return((e,{land:t},a,r)=>{let s=ai(e,1,t,a);return{roamer:s,scene:null,asleep:!1,ladderGone:r,sawCube:r,gazeHeld:0,shot:tV(s),cues:d,entered:!1}})(tB(a,a.runs),e,t,!1)},"J",0,au,"_",0,({scene:e})=>e?.into==="sill"&&e.playedFor>=1,"m",0,({scene:e,shot:{x:t,y:a,z:r},roamer:{scale:s}},{ladder:l,cube:o})=>e?.into==="cube"&&t>o.max[0]?function(e,{foot:t,top:a,rungs:r},s){let[,l,o]=e,i=(0,tr.m)((0,U.f)(tx,-1));return as.flatMap((n,f)=>{let[u]=r.filter((e,t)=>t%2===f).toSorted((e,t)=>Math.abs(e-l)-Math.abs(t-l)),c="left"===n?1:-1;if(void 0===u)return[];let h=(u-t[1])/(a[1]-t[1]),d=[t[0]+(a[0]-t[0])*h,u,t[2]+.11*c*s],m=[e[0],l-.22*s,o+.19*c*s];return Math.hypot(d[0]-m[0],d[1]-m[1])>.7*s?[]:(0,aa.I)(tn(d),i,tn(m),n,s,ar)})}([t,a,r],l,s):[],"K",0,(e,t,a,r)=>ao(ai(e,t,a.land,r),{track:t2(e,t,a),playedFor:0,into:"sill"},an),"I",0,(e,t,a,r)=>ao(ai(e,t,a.land,r),{track:t0(e,t,a),playedFor:0,into:"island"},an)],541016);var ac=e.i(577728),ah=e.i(43727),ad=e.i(96201);let am=e=>(0,ad.v)(ad.I,ad._,e);function ap(e){let t=am(e);return{thumb:(0,ac.R)(t,4),forefinger:(0,ac.R)(t,0)}}let av=ap(1),ag=(0,U.f)((0,j.Y)(av.forefinger,av.thumb),.5),ab=(0,eI.f)((0,eF.f)((0,j.T)(av.thumb,av.forefinger),[0,0,1]));function aw(e){let[t,a]=[0,1];for(let r=0;r<20;r+=1){let r=(t+a)/2,{thumb:s,forefinger:l}=ap(r);Math.hypot(...(0,j.T)(s,l))>e?t=r:a=r}return a}let ax=[0,.036,-.04],ay=[.045,.032,-.09];function ak({at:e,arm:t,palm:a,wristTurn:r=0,side:s="right"}){let l=(0,eI.f)((0,j.T)(e,t)),o=(0,j.v)(a,l);return(0,aa.s)(l,(0,ac.B)(o,l,r),s)}function aM(e,t,a,r,s){let l=ak(e),{at:o,arm:i}=e,n=(0,j.T)(o,(0,U.f)((0,ac.q)(l,a),r*ac.g));return(0,ac.A)(n,l,r,s,{...t,sleeve:Math.hypot(...(0,j.T)(n,i))/(r*ac.g)})}let aO=(e,t,a,r)=>aM(e,am(t),ag,a,r),aR=e=>(0,eI.f)((0,ac.q)(e,(0,j.T)(av.thumb,av.forefinger)));function aS(e,t,a){let[,r,s]=(0,j.T)(av.thumb,av.forefinger),l=(0,j.v)(t,e),o=(0,U.f)((0,eF.f)(e,l),"right"===a?-r:r);return(0,eI.f)((0,j.Y)((0,U.f)(l,s),o))}let aL=aw(ah.Z.tall/ac.g);function aA(e,t,a,r){let s=aR(t),l=(0,U.f)(s,(0,eN.f)(s,r.ahead)>0?-1:1),o=(0,j.v)(t[0],l);return{centred:(0,j.Y)(e,(0,U.f)(o,3.6*a*ac.g)),lengthwise:o,faceward:l}}let az=({eye:e,ahead:t,right:a,up:r},s)=>l=>(0,j.Y)(e,(0,U.f)((0,ac.q)([t,a,r],l),s)),aE=({lengthwise:e,faceward:t})=>[e,t,(0,eF.f)(e,t)];function aT(e,t,a){let r=function(e,t){let[a,r]=[aE(e),aE(t)],s=[0,1,2].map(e=>[a[e],r[e]]),l=0,o=[0,0,0];for(let[e,t]of s)l+=(0,eN.f)(e,t),o=(0,j.Y)(o,(0,eF.f)(e,t));let i=Math.acos(Math.min(1,Math.max(-1,(l-1)/2)));if(i<1e-6)return null;if(Math.hypot(...o)>1e-6)return{axis:(0,eI.f)(o),angle:i};let[n=o]=s.map(([e,t])=>(0,j.Y)(e,t)).toSorted((e,t)=>Math.hypot(...t)-Math.hypot(...e));return{axis:(0,eI.f)(n),angle:i}}(e,t),s=e=>{if(null===r)return e;let{axis:t,angle:s}=r,l=(0,U.f)(t,(0,eN.f)(e,t));return(0,j.Y)(l,(0,ac.B)((0,j.T)(e,l),t,s*a))};return{centred:(0,j.c)(e.centred,t.centred,a),lengthwise:s(e.lengthwise),faceward:s(e.faceward)}}let aN=(e,t)=>0>(0,eN.f)(e.lengthwise,t.lengthwise)?{...e,lengthwise:(0,U.f)(e.lengthwise,-1)}:e;var aI=e.i(892565);let aF=Math.PI,aW=(e,t)=>Array.from({length:e},(e,a)=>t(a)).flat(),aq=(e,t,[a,r]=[0,0])=>[a+e*Math.cos(t),r+e*Math.sin(t)],aC=([e,t],[a,r])=>[[[e,t],[a,t],[a,r],[e,r]]],aD=(e,t,a)=>[Array.from({length:a},(r,s)=>aq(t,aF/2+2*s*aF/a,e))],a_=(e,t)=>aD(e,t,t>.3?32:t>.1?16:10);function aG([e,t],[a,r],s){let l=s/2/Math.hypot(a-e,r-t),[o,i]=[(r-t)*l,(e-a)*l];return[[[e+o,t+i],[a+o,r+i],[a-o,r-i],[e-o,t-i]]]}function aH(e,t,a,r=0,s=2*aF){let l=Math.max(3,Math.ceil((s-r)/aF*16)),[o,i]=[t-a/2,t+a/2],n=e=>r+(s-r)*e/l;return aW(l,t=>[[aq(o,n(t),e),aq(i,n(t),e),aq(i,n(t+1),e),aq(o,n(t+1),e)]])}function aP([e,t],[a,r],s){let[l,o]=[a-e,r-t],i=Math.hypot(l,o),n=(a,r)=>{let n=r*s*4*a*(1-a)/i;return[e+l*a+o*n,t+o*a-l*n]},f=Array.from({length:10},(e,t)=>t/10);return[[...f.map(e=>n(e,1)),...f.map(e=>n(1-e,-1))]]}function aB(e,{at:[t,a]=[0,0],size:r=1,turned:s=0,mirrored:l=!1}){let[o,i]=[Math.cos(s)*r,Math.sin(s)*r];return e.map(e=>e.map(([e,r])=>{let s=l?-e:e;return[t+s*o-r*i,a+s*i+r*o]}))}let a$=([e,t],a)=>[...aC([-e,t-a],[e,t]),...aC([-e,-t],[e,a-t]),...aC([-e,-t],[a-e,t]),...aC([e-a,-t],[e,t])];function aK(e){let t=0;for(let[a,[r,s]]of e.entries()){let[l,o]=e[(a+1)%e.length]??[r,s];t+=(r*o-l*s)/2}return t}let aj=(e,[t,a])=>e.map(e=>{let r=e;for(let e of[([e])=>t-e,([e])=>t+e,([,e])=>a-e,([,e])=>a+e])r=function(e,t){return e.flatMap((a,r)=>{let s=e[(r+1)%e.length]??a,[l,o]=[t(a),t(s)],i=l>=0?[a]:[];if(l>=0==o>=0)return i;let n=l/(l-o);return[...i,[a[0]+(s[0]-a[0])*n,a[1]+(s[1]-a[1])*n]]})}(r,e);return 0>aK(r)?r.toReversed():r}).filter(e=>aK(e)>1e-5);function aU(e,t){let a=e[Math.floor(t*e.length)];if(void 0===a)throw RangeError(`Not a draw: ${String(t)}`);return a}let aY=(e,t,a)=>t+Math.floor(e*(a-t+1)),aQ=[1,-1];function aV(e){let t=aY(e("points"),4,8),a=4===t?.28:.38+.05*(t-5),r=aF/t,s=(e,t)=>{let s=aF/2+2*e*r;return[[[0,0],aq(.98,s),aq(a,s+t*r)]]};return{figure:aW(t,e=>[...s(e,1),...s(e,-1)]),accent:aW(t,e=>s(e,-1)),detail:.4>e("eye")?a_([0,0],.13):[]}}let aX=(e,t,a,r)=>aH(e,t,.27,a*aF,r*aF),aZ=[...aX([0,-.42],.4,0,2),...aG([-.4,-.42],[.12,.92],.27)],aJ=[[...aX([0,.42],.4,0,1),...aX([0,-.42],.4,1,2),...aG([-.4,-.42],[-.4,.42],.27),...aG([.4,-.42],[.4,.42],.27)],[...aG([.04,-.95],[.04,.95],.27),...aG([.04,.84],[-.32,.5],.27),...aG([-.32,-.84],[.4,-.84],.27)],[...aX([0,.42],.4,-.2,.95),...aG([.34,.2],[-.38,-.8],.27),...aG([-.5,-.83],[.5,-.83],.27)],[...aX([0,.42],.38,-.5,.9),...aX([0,-.4],.42,-.9,.5)],[...aG([.2,-.95],[.2,.95],.27),...aG([.18,.9],[-.46,-.3],.27),...aG([-.56,-.34],[.54,-.34],.27)],[...aX([-.04,-.36],.44,-.85,.65),...aG([-.32,.02],[-.26,.92],.27),...aG([-.38,.81],[.42,.81],.27)],aZ,[...aG([-.46,.81],[.5,.81],.27),...aG([.38,.78],[-.16,-.95],.27)],[...aX([0,.44],.36,0,2),...aX([0,-.41],.43,0,2)],aB(aZ,{turned:aF})],a0=[function(e){let t=2*aY(e("beams"),4,9),a=2*aF/t;return{figure:a_([0,0],.5),accent:aW(t,e=>[[aq(.56,(e-.38)*a),aq(e%2==0?.98:.78,e*a),aq(.56,(e+.38)*a)]]),detail:.6>e("face")?[...a_([-.18,.1],.06),...a_([.18,.1],.06),...aH([0,.02],.26,.055,1.15*aF,1.85*aF)]:aH([0,0],.36,.06)}},aV,function(e){let t=.1+.3*e("thin"),a=.9*Math.cos(aF-2.1),r=(e,t)=>{let[r,s]=aq(.9,aF-2.1+4.2*e);return[a+(r-a)*t,s]};return{figure:aW(16,e=>{let[a,s]=[e/16,(e+1)/16];return[[r(a,1),r(s,1),r(s,t),r(a,t)]]}),accent:aB(aV(e).figure,{at:[.5,.06],size:.36}),detail:[...a_([-.6,.26],.05),...aH([-.72,-.12],.18,.05,1.5*aF,1.95*aF)]}},function(e){let t=.42+.16*e("fat");return{figure:[...aP([-.95,0],[.6,0],t),[[.4,0],[.8,0],[.98,.46]],[[.4,0],[.98,-.46],[.8,0]]],accent:[[[-.4,.86*t],[.16,.72*t],[.22,t+.28]],[[-.2,-(.9*t)],[.1,-t-.24],[.14,-(.72*t)]]],detail:[...a_([-.64,.1],.07),...aW(aY(e("scales"),2,4),e=>aH([-.8+.2*e,0],.4,.045,-.5,.5))]}},function(e){let t=.5+.45*e("lift");return{figure:[...aP([-.72,.14],[.5,-.16],.27),...a_([-.58,.24],.2),[[.24,-.14],[.98,-.36],[.92,0]],[[-.34,.1],[.3,0],[.44,t]]],accent:[[[-.2,-.02],[.24,-.1],[.66,.6*t]],[[-.74,.32],[-1,.2],[-.74,.16]]],detail:[...a_([-.62,.28],.045),...aG([.5,-.14],[.86,-.18],.04),...aG([.5,-.2],[.86,-.27],.04)]}},function(e){let t=.09+.05*e("eyes");return{figure:[...a_([0,-.08],.7),...aQ.flatMap(e=>[[[.18*e,.5],[.66*e,.2],[.64*e,.98]]])],accent:aQ.flatMap(e=>[...aP([.1*e,0],[.5*e,.12],t),[[.36*e,.55],[.58*e,.42],[.57*e,.8]]]),detail:[...aQ.flatMap(e=>[...aP([.3*e,-.05],[.3*e,.17],.035),...aW(3,t=>aG([.2*e,-.3-.05*t],[.62*e,-.18-.14*t],.03)),...aG([0,-.34],[.14*e,-.5],.04)]),[[-.09,-.2],[0,-.34],[.09,-.2]]]}},function(e){let t=(e,t)=>[...aC([e-.095,-.1],[e+.095,t]),...a_([e,t],.095)],a=.6>e("palm")?{accent:aP([-.32,-.28],[.32,-.28],.17),detail:a_([0,-.28],.1)}:{detail:[...aH([-.42,-.3],.46,.045,-.5,.62),...aG([-.3,-.12],[.24,-.06],.045)]};return{figure:[...aC([-.42,-.64],[.42,0]),...t(-.325,.56),...t(-.108,.8),...t(.108,.74),...t(.325,.46),...aG([.28,-.5],[.72,.02],.2),...a_([.72,.02],.1)],accent:[...aC([-.52,-.96],[.52,-.68]),...a.accent??[]],detail:a.detail??[]}},function(e){let t=aY(e("lashes"),5,9);return{figure:[...aP([-.98,-.1],[.98,-.1],.5),...aW(t,e=>{let a=aF*(.2+.6*e/(t-1)),[r,s]=[Math.cos(a),Math.sin(a)];return aG([.72*r,.02+.5*s],[1.02*r,.04+.86*s],.06)})],accent:a_([0,-.1],.38),detail:[...a_([0,-.1],.18),...aH([0,-.1],.4,.045)]}},function(e){let t=aY(e("tiers"),2,4),a=e=>-.55+1.05*e/t;return{figure:[...aC([-.09,-.95],[.09,-.5]),...aW(t,e=>{let r=.74*(1-e/(t+1));return[[[-r,a(e)],[r,a(e)],[0,a(e)+1.05/t+.4]]]})],accent:aW(t,e=>[...a_([.2-.05*e,a(e)+.14],.075),...a_([-.26+.05*e,a(e)+.12],.075)]),detail:aW(t,e=>aG([-.1,a(e)+.24],[.08,a(e)+.3],.04))}},function(e){let t=aY(e("petals"),5,9),a=e=>aW(t,a=>aB(e,{turned:aF*(.5+2*a/t)}));return{figure:a(aP([.14,0],[.98,0],1.45/t)),accent:a_([0,0],.27),detail:[...a(aG([.36,0],[.7,0],.045)),...aW(6,e=>a_(aq(.15,aF*e/3),.035))]}},function(e){let t=aY(e("masts"),1,3),a=e=>1===t?0:-.5+e/(t-1),r=1===t?.62:2===t?.4:.23,s=e=>3===t&&1!==e?.6:.8,l=e=>r*(.92-.45*Math.max(e,0)),o=(e,t,r)=>[[[a(e)-l(t),t],[a(e)+l(t),t],[a(e)+l(r),r],[a(e)-l(r),r]]];return{figure:[[[-.72,-.72],[.62,-.72],[.94,-.3],[-.94,-.3]],...aW(t,e=>[...aG([a(e),-.3],[a(e),s(e)+.14],.05),...o(e,-.2,.2),...o(e,.27,s(e))])],accent:[...aW(t,e=>[[[a(e),s(e)+.02],[a(e)+.3,s(e)+.1],[a(e),s(e)+.18]]]),...aC([-.86,-.48],[.8,-.4])],detail:aW(5,e=>a_([-.56+.27*e,-.58],.045))}},function(e){let t=aY(e("stripes"),2,4),a=(e,t)=>{let[a,r]=[e=>.38-.16*e,e=>-.95+1.25*e];return[[[-a(e),r(e)],[a(e),r(e)],[a(t),r(t)],[-a(t),r(t)]]]},r=[[[.24,.52],[.98,.3],[.98,.76]]];return{figure:[...a(0,1),...aC([-.32,.3],[.32,.38]),...aC([-.16,.38],[.16,.66]),[[-.26,.66],[.26,.66],[0,.98]]],accent:[...aW(t,e=>a((2*e+1)/(2*t),(e+1)/t)),...r,...aB(r,{mirrored:!0})],detail:[...aC([-.08,.42],[.08,.6]),...aC([-.09,-.95],[.09,-.72])]}},function(e){let t=aY(e("lobes"),1,4);return{figure:[...1===t?aH([-.62,0],.27,.15):aW(t,e=>aH(aq(.19,aF*(.5+2*e/t),[-.6,0]),.17,.11)),...aC([-.36,-.08],[.96,.08]),...aW(aY(e("teeth"),2,4),e=>aC([.82-.17*e,-.38+e%2*.1],[.93-.17*e,0]))],accent:[...aC([-.3,-.15],[-.21,.15]),...aC([-.13,-.13],[-.06,.13])],detail:aC([0,-.02],[.88,.02])}},function(e){let t=aY(e("spikes"),3,5),a=e=>2*e/(t-1)-1,r=e=>[.84*a(e),.4+.28*(1-Math.abs(a(e)))];return{figure:[...aC([-.72,-.7],[.72,-.2]),...aW(t,e=>[[[Math.max(-.72,.7*a(e)-.32),-.2],[Math.min(.72,.7*a(e)+.32),-.2],r(e)]])],accent:[...aW(t,e=>a_(r(e),.12)),...aC([-.72,-.4],[.72,-.32])],detail:aW(t,e=>aD([.56*a(e),-.55],.09,4))}},function(e){let t=.3+.14*e("stock"),a=[[[.5,-.3],[.92,-.42],[.78,.08]]];return{figure:[...aH([0,.74],.15,.09),...aC([-.07,-.82],[.07,.6]),...aH([0,-.16],.68,.15,1.08*aF,1.92*aF),...a,...aB(a,{mirrored:!0})],accent:aC([-t,.3],[t,.43]),detail:aC([-.02,-.72],[.02,.22])}},function(e){let t=.3*(e("lean")-.5),a=(e,a,r,s)=>{let l=(e,l)=>[e*a*(1-l+.14*l*(1-l)*4)+t*l,r+(s-r)*l];return[[[0,e],l(1,0),l(1,.5),[t,s],l(-1,.5),l(-1,0)]]};return{figure:[...a(-.4,.46,.08,.98),...aC([-.07,-.98],[.07,-.3])],accent:a(-.32,.3,0,.56),detail:a(-.24,.13,-.06,.2)}},function(e){let t=2*aY(e("nails"),2,4),[a,r]=[.7*aF,2.3*aF];return{figure:aH([0,.06],.7,.34,a,r),accent:aB(aV(e).figure,{at:[0,.06],size:.36}),detail:aW(t,e=>a_(aq(.7,a+(r-a)*(e+.5)/t,[0,.06]),.06))}},function(e){let[t,a]=[.84,.46],r=[[[0,-a],[t,0],[0,a],[-t,0]]],s=[[[.03,-.06],[.03,-.96],[t,-a-.02],[t,a-.08]]];return{figure:[...aB(r,{at:[0,a]}),...aB(s,{mirrored:!0})],accent:s,detail:[...aB(r,{at:[0,a],size:.24+.14*e("hole")}),...aP([-.44,-.42],[-.44,-.14],.05)]}}],a2=({figure:e,accent:t,detail:a},r)=>({figure:r(e),accent:r(t),detail:r(a)}),a1=e=>({figure:e.flatMap(({figure:e})=>e),accent:e.flatMap(({accent:e})=>e),detail:e.flatMap(({detail:e})=>e)}),a3=(e,[,t])=>a2(e,e=>aB(e,{size:.94*t})),a5=(e,[t,a],r)=>{let s=.5>r("mark")?a_([0,0],.11):aD([0,0],.17,4),l=Math.min(t-.2,1.24),o=aY(r("marks"),1,3),i=Array.from({length:o},(e,t)=>(t-(o-1)/2)*.38*a).flatMap(e=>[[l,e],[-l,e]]),{accent:n,...f}=a3(e,[t,a]);return{...f,accent:[...n,...i.flatMap(e=>aB(s,{at:e}))]}},a4=(e,[t,a],r)=>{let s,l=aY(r("number"),1,99),o=Math.min(.94*a,.46*t),[i,n]=[.5>r("side")?1:-1,String(l).length],f=Math.min(.8*a,.44*t/(.6*n)),u=a2(e,e=>aB(e,{at:[-i*t*.48,0],size:o}));return{...u,figure:[...u.figure,...aB((s=Array.from(String(l),Number)).flatMap((e,t)=>aB(aJ[e]??[],{at:[(t-(s.length-1)/2)*1.2,0]})),{at:[i*t*.48,0],size:f})]}},a6=[a3,a3,a5,a5,(e,[t,a])=>{let r=Math.min(.94*a,.47*t);return a1([!1,!0].map(a=>a2(e,e=>aB(e,{at:[(a?1:-1)*t*.5,0],size:r,mirrored:a}))))},(e,[t,a])=>{let r=Math.min(.94*a,.31*t);return a1([-1,0,1].map(a=>a2(e,e=>aB(e,{at:[a*t*.65,0],size:0===a?1.15*r:r}))))},a4,a4],a8=(e,t)=>aW(t,a=>[[e,aq(4,2*a*aF/t,e),aq(4,(2*a+1)*aF/t,e)]]),a7=(e,t,a)=>aW(e*t,e=>a(Math.floor(e/t),e%t)),a9=[()=>[],e=>a8([0,0],aY(e("beams"),8,20)),(e,[,t])=>[...a8([0,-t],2*aY(e("beams"),7,13)),...a_([0,-t],.5*t)],(e,[t])=>{let a=aY(e("count"),4,8),[r,s]=[t/a,.5>e("lean")?0:.7];return aW(2*a,e=>{let a=-2*t+2*e*r;return[[[a-s,-1],[a+r-s,-1],[a+r+s,1],[a+s,1]]]})},(e,[t,a])=>{let r=aY(e("count"),2,5),s=2*a/(2*r+1);return aW(r,e=>{let r=-a+(2*e+1)*s;return aC([-t,r],[t,r+s])})},(e,[t,a])=>{let r=2*aY(e("count"),2,3),s=2*a/r,l=Math.ceil(2*t/s);return a7(r,l,(e,t)=>{if((e+t)%2==1)return[];let[r,o]=[(t-l/2)*s,-a+e*s];return aC([r,o],[r+s,o+s])})},(e,[,t])=>a_([0,0],t*(.84+.12*e("wide"))),(e,[t])=>{let a=aY(e("count"),3,5),r=t/a/2;return[...a_([0,0],r),...aW(a,e=>aH([0,0],(2*e+2.5)*r,r))]},(e,[t,a])=>.5>e("way")?aC([-t,-a],[t,0]):[[[-t,-a],[t,-a],[t,a]]],(e,[t,a])=>[[[0,-a],[t,0],[0,a],[-t,0]]],(e,[t,a])=>{let r=aY(e("count"),4,6),s=2*a/r,l=Math.ceil(2*t/s);return a7(r,l,(e,t)=>a_([(t-(l-1)/2+e%2/2-.25)*s,-a+(e+.5)*s],.26*s))},(e,[t,a])=>{let[r,s]=[.24,aY(e("rows"),2,5)],l=Math.ceil(t/r)+1;return a7(s,l,(e,t)=>aH([(2*t-l+1+e%2)*r,-a+.27*e],r,.09,0,aF))}],re=([e,t],a)=>[e-a,t-a];function rt([e,t],a,r){return[0,1,2,3].flatMap(s=>{var l;let o,[i,n]=s%2==0?[e,t]:[t,e];return l=s*Math.PI/2,aW(o=Math.round(2*i/a),e=>aB(aB(r,{at:[-i+(e+.5)*2*i/o,-n]}),{turned:l}))})}let ra=([e,t],a)=>[1,-1].flatMap(r=>[1,-1].flatMap(s=>aB(a,{at:[r*e,s*t]}))),rr=[{margin:0,roundBy:0,round:()=>[]},{margin:.09,roundBy:0,round:()=>[]},{margin:.07,roundBy:.12,round:e=>a$(re(e,.05),.045)},{margin:.06,roundBy:.17,round:e=>[...a$(re(e,.04),.06),...a$(re(e,.13),.025)]},{margin:.06,roundBy:.15,round:e=>rt(re(e,.09),.14,a_([0,0],.045))},{margin:.05,roundBy:.16,round:e=>rt(e,.17,[[[-.085,0],[.085,0],[0,.14]]])},{margin:.07,roundBy:.14,round:e=>rt(e,.22,aC([-.055,0],[.055,.11]))},{margin:.08,roundBy:.1,round:e=>[...a$(e,.04),...ra(e,a_([0,0],.24))]},{margin:.06,roundBy:.14,round:e=>[...a$(re(e,.07),.035),...ra(re(e,.09),[[[.13,0],[0,.13],[-.13,0],[0,-.13]]])]}],rs=[0xe8d6a4,0xf0e6c8,0xe2cb94,0xebdccc,0xd6ddcc,0xecd3b0],rl=[0xb02218,1586784,1987128,4859926,2368032,9049130,1333856,5645392,2902176,0xa84010],ro=[0xf2b220,0xea7c24,8173768,0xe89c94,0xb4ba38,0xf0cc58],ri=[({paper:e,deep:t,other:a,bright:r})=>({ground:t,under:a,figure:e,accent:r,detail:t}),({paper:e,deep:t,other:a,bright:r})=>({ground:r,under:e,figure:t,accent:a,detail:e}),({paper:e,deep:t,other:a,bright:r})=>({ground:e,under:r,figure:t,accent:a,detail:e}),({paper:e,deep:t,other:a,bright:r})=>({ground:t,under:a,figure:r,accent:e,detail:t})],rn=[{part:"top",from:[0,.8],to:[.62,1]},{part:"waist",from:[0,.4],to:[.527,.6]},{part:"foot",from:[0,0],to:[.62,.2]},{part:"side",from:[.42,0],to:[.62,1]}],rf=F.F.uniform(0,1),ru=F.F.struct({matchbox:F.F.over(F.F.key({n:F.F.int,x:F.F.big,y:F.F.big}),F.F.over({segments:e=>e},rf))}),rc=[aI.f,1],rh=(e,t)=>a=>e(`${t}/${a}`);e.i(914394);var rd=e.i(887398),rm=e.i(937343),rp=e.i(429256);let rv=([e,t],[a,r])=>Math.atan2(r-t,a-e),rg=(e,t)=>Math.abs((0,i.D)(t-e));function rb(e){let t=(0,rp.Q)(e,rm.O),[a,,r]=(0,rd.a)(t);return{shape:t.flatMap(e=>{let t,a,r,s,l;return t=function(e){let t=[];for(let[a,r]of e.entries()){let[s,l]=[t.at(-1),e[a+1]];(void 0===s||void 0===l||rg(rv(s,r),rv(r,l))>=.2)&&t.push(r)}return t}(e),a=(0,rd.i)(e),r=t.length-1,s=e=>{let s=t[a&&0===e?r-1:e-1],[l,o]=[t[e],t[a&&e===r?1:e+1]];return void 0===s||void 0===l||void 0===o?null:rg(rv(s,l),rv(l,o))},l=e=>{let t=s(e);return null===t?.09:t>1.7?0:.09*Math.tan(t/2)},t.flatMap((e,a)=>{let r=(s(a)??0)>1.7?a_(e,.09):[],o=t[a-1];if(void 0===o)return r;let i=rv(o,e);return[...r,...aG(aq(-l(a-1),i,o),aq(l(a),i,e),.18)]})}),left:a,right:r}}let rw=[aI.f-.05,.95],rx=(l=[0,.42],a=Array.from({length:7},(e,t)=>({top:2*.5**t-1,foot:2*.5**(t+1)-1})),{side:(r=e=>aB(e,{at:l,size:.4}))(aC([-1,-1],[1,1])),floors:r(a.filter((e,t)=>t%2==1).flatMap(({top:e,foot:t})=>aC([-1,t],[1,e]))),lines:r([...a.flatMap(({top:e,foot:t})=>{let a=Math.min(.052,.3*(e-t));return aC([-1,t],[1,t+a])}),...aC([-1,-1],[1,-.984375])])}),ry={paper:0xf6eacc,prints:[{paint:0xe6b45e,patches:aC([-rw[0],-rw[1]],rw)},{paint:790293,patches:[...a$([rw[0]-.04,rw[1]-.04],.025),...rx.side,...function(e){let{shape:t,left:a,right:r}=rb(e);return aB(t,{at:[-.38*(a+r)/2,-.28-.19],size:.38})}("Welcome"),...function(e,[t,a]){let{shape:r,left:s,right:l}=rb(e),o=s-.55;return aB([...aG([o-1.1,.5],[o,.5],.18),...r].map(e=>e.map(([e,t])=>[e+.22*(t-.5),t])),{at:[t-.1*l,a-.05],size:.1})}("your friends at Cubeworks",[1.18,-.66])]},{paint:3422789,patches:rx.floors},{paint:0x9ad8ff,patches:rx.lines}]},rk=function(e){let{matchbox:t}=(0,F.P)(ru,(0,I.D)(e));return(e,a,r)=>{let s=t.at({n:e,x:a,y:r});return function(e){var t,a,r;let s,l,o,i,n=aU(rs,e("paper")),f=(t=rh(e,"inks"),l=(s=aY(t("deep"),0,rl.length-1))+aY(t("other"),1,rl.length-1),aU(ri,t("scheme"))({paper:n,deep:rl[s]??rl[0],other:rl[l%rl.length]??rl[0],bright:aU(ro,t("bright"))})),{margin:u,roundBy:c,round:h}=aU(rr,e("frame")),[d,m]=[aI.f-u,1-u],p=[d,m],{strip:v,letters:g,left:b,shift:w}=function(e,[t,a]){var r;let s,l,o,i;if(e("has")>.55)return{strip:[],letters:[],left:[t,a],shift:0};let n=.24+.08*e("high"),f=.7>e("side")?-1:1,u=f*(a-n/2);return{strip:aC([-t,u-n/2],[t,u+n/2]),letters:(o=Math.round((l=Math.max(3,Math.round(Math.floor((2*t-.2)/(s=.86*(r=.58*n)))*(.6+.4*e("long")))))*(.3+.4*e("space"))),i=(-l*s+.24*r)/2,Array.from({length:l},(e,t)=>t).flatMap(t=>{if(t===o&&l>5)return[];let a=(e,a)=>[i+t*s+e*r,u+(a-.5)*r],n=rn.filter(({part:a})=>.55>e(`${a}/${String(t)}`));return[...aC(a(0,0),a(.2,1)),...n.flatMap(({from:[e,t],to:[r,s]})=>aC(a(e,t),a(r,s)))]})),left:[t,a-n/2],shift:-f*n/2}}(rh(e,"caption"),[d-c,m-c]),x=(a=rh(e,"picture"),o=aU(a0,a("emblem"))(a),i=.5>a("facing")?o:a2(o,e=>aB(e,{mirrored:!0})),aU(a6,a("layout"))(i,b,a)),y=aU(a9,e("backdrop")),k=e=>aB(e,{at:[0,w]}),M=(t,a,r=rc)=>{let s=a=>(2*e(`${t}/${a}`)-1)*.028,l=aj(aB(a,{at:[s("along"),s("up")]}),r);return{paint:f[t],patches:l}};return{paper:n,prints:[{paint:f.ground,patches:aC([-d,-m],p)},M("under",y(rh(e,"across"),p),p),M("figure",[...h(p),...v,...k(x.figure)]),M("accent",k(x.accent)),M("detail",[...g,...k(x.detail)]),{paint:n,patches:aj(Array.from({length:aY((r=rh(e,"worn"))("count")**2,0,7)},(e,t)=>rh(r,String(t))).flatMap(e=>{let t=.4>e("end"),a=(2*e("along")-1)*aI.f,r=t?[Math.sign(a)*aI.f,2*e("up")-1]:[a,.5>e("up")?-1:1],s=.04+.09*e("long"),l=(t?Math.PI/2:0)+.3*(e("turn")-.5);return aG(aq(-s,l,r),aq(s,l,r),.02+.03*e("wide"))}),rc)}].filter(({patches:e})=>e.length>0)}}(e=>s.at(e))}}(E.H.seed),rM=new Map;function rO(e){let{n:t,x:a,y:r}=(0,T.T)(e),s=rM.get(e)??rk(t,a,r);return rM.set(e,s),s}e.s(["o",0,rO,"B",0,e=>{rM.set(e,ry)}],260896);let rR={ahead:.046,right:0,up:-.002},rS=.65*ah.Z.long,rL=[.03,-.045,-.07],rA={left:.42*ah.Z.long,down:.3*ah.Z.wide};var rz=e.i(431197);let rE=[{tipLean:.02,bellyLean:0,tallBy:1,spreads:.25},{tipLean:-.16,bellyLean:.05,tallBy:.88,spreads:.29},{tipLean:.1,bellyLean:-.05,tallBy:1.12,spreads:.22},{tipLean:.22,bellyLean:.02,tallBy:.94,spreads:.27},{tipLean:-.06,bellyLean:.03,tallBy:1.06,spreads:.24}],rT=[{paint:0xd82c08,size:1},{paint:0xff8a10,size:.72},{paint:0xffe070,size:.42}],rN=[0,.3,.1,.4,.15,.35,0],rI=4*ac.g;function rF(e,t,{facing:{right:a,up:r,ahead:s},room:l},o,i){let n=s=>{let[l,o]=t[s]??[0,0];return(0,j.Y)(e,(0,j.Y)((0,U.f)(a,l),(0,U.f)(r,o)))};return{corners:[n(0),n(1),n(2),n(3)],normal:(0,U.f)(s,-1),room:l,surface:i,paint:o}}let rW=e=>rE[Math.floor(9*e)%rE.length]??rE[0];function rq({caughtFor:e,burnt:t},a){let r=1.1*((0,m.y)(e,0,.08)-(0,m.y)(e,.2,.5)),s=(0,m.y)(t,.77,1),l=(1+r)*(1-.4*s)*(1-(rN[Math.floor(9*e)%rN.length]??0)*s);return{reaches:4*ac.g*l*a,bright:(.4+.6*rW(e).tallBy)*l}}function rC(e,t,a,r){let s=rW(a);return rT.map(({paint:a,size:l},o)=>{let i=t*l*s.tallBy,n=t*l*s.spreads,f=s.bellyLean*i;return rF((0,j.Y)(e,(0,U.f)(r.facing.ahead,-.03*t*o)),[[0,-.06*i],[f+n,.36*i],[s.tipLean*i,i],[f-n,.3*i]],r,a,"flame")})}let rD=[[[.9,.3],[.35,.95],[-.4,.55]],[[.55,.7],[1.1,-.2],[0,.6]],[[.2,.75],[.8,.6],[.7,-.45]]];function r_(e,t,a,r=1/0){let s=Math.floor(9*t),l=[];for(let t=0;t<=s;t+=2){let o=(s-t)/9,i=t/9;if(o>=1.1||i>r)continue;let{over:n,plume:f}=e(i),u=f*(.1+.16*o)*(1-o/1.1),c=(t/2+s)%2==0?.08:-.08;l.push(rF((0,j.Y)(n,(0,j.Y)((0,U.f)(a.facing.right,c*f),(0,U.f)(a.facing.up,(.15+1.5*o)*f))),[[0,-u],[.8*u,0],[0,1.3*u],[-(.8*u),0]],a,9211024,"paper"))}return l}let rG=[.074,-.014,-.026],rH=[.074,.013,-.004],rP=[-.014,-.012,.01],rB=[-.6,-.25,.8],r$=[.03,.02,-.006],rK=[.85,.4,.1];function rj(e,t,a,r=1/0){let{scale:s}=e,l=s*ac.g,o=eW(e),i=az(o,s),n=t?.act==="lighting"?ew(t):0,{state:f,caughtFor:u,handsUp:c,viewing:h}=a,{poise:d,drawn:p}=ev(a),[v,g]=[(0,m.y)(c,0,1),(0,m.y)(d,0,1)],b=!el(a)&&"struck"!==f,w=v*(1-(0,m.y)(u,.35,.85)),x=([e,t,a],r)=>i([e,t,a-(1-r)*.1-(b?0:(1-g)*.012)]),y={at:x(rG,w),arm:i([.04,-.04,-.09]),palm:o.right,side:"left"},k=aA(y.at,ak(y),s,o),M=(0,eF.f)(k.lengthwise,k.faceward),O=(0,U.f)(M,0>(0,eN.f)(M,o.right)?-1:1),R=(0,m.y)(u,.05,.35),S=(ah.Z.wide+rz.O.head)/2*s,L=(0,j.Y)(k.centred,(0,j.Y)((0,U.f)(O,S+.005*!b*(1-g)*s),(0,U.f)(k.lengthwise,(-2.8+6*p)*l))),A=x(rH,v),z=(0,j.c)((0,j.c)(L,A,R),t?.act==="lighting"?t.to:A,n),E=(0,eI.f)((0,j.Y)((0,U.f)(o.up,.6+.4*R),(0,U.f)(o.right,R-1))),T=(rz.O.long-.0032)*s,{cocked:N,snapped:I}=eg(a),F=e=>(0,ac.q)([o.ahead,o.right,o.up],e),W=(e,t,a)=>(0,j.c)((0,j.c)(e,t,(0,m.y)(N,0,1)),a,I),q=(0,eI.f)(W(E,F(rB),F(rK))),C=(0,j.T)(z,(0,U.f)(E,T)),D=.1*ea(h),_=(0,j.Y)(C,(0,U.f)((0,j.T)(W([0,0,0],F(rP),F(r$)),(0,U.f)(o.up,D)),s)),G=(0,j.Y)(_,(0,U.f)(q,T)),H={at:_,arm:(0,j.c)(i([.035,.05,-.085]),i(ax),n),palm:(0,j.c)((0,U.f)(o.right,-1),[0,-1,0],.5*n)},P=(0,j.v)(q,aR(ak(H))),B={coming:y,at:k},$=null===h?B:function({coming:e,at:t},a,r,s,l){let o=ea(a),i=az(r,s),{ahead:n,right:f,up:u}=rR,c=i([Math.max(n,rS/l),f,u]),h=.28*Math.sin(2*Math.PI*a.viewedFor/2.9),d=(0,eI.f)((0,j.Y)((0,eI.f)((0,j.T)(r.eye,c)),(0,U.f)(r.up,h))),m=(0,j.v)(r.right,d),p=(0,eF.f)(d,m),v=(0,j.Y)(c,(0,U.f)((0,j.Y)((0,U.f)(m,rA.left),(0,U.f)(p,rA.down)),-s)),g={centred:c,lengthwise:m,faceward:d};return{coming:{...e,at:(0,j.c)(e.at,v,o),arm:(0,j.c)(e.arm,i(rL),o)},at:aT(aN(t,g),g,o)}}(B,h,o,s,r);return{box:w>0?$:null,head:G,match:{tail:(0,j.T)(G,(0,U.f)(P,rz.O.long*s)),pointing:P},coming:{...H,at:(0,j.T)(G,(0,U.f)(P,T))},drawn:"struck"===f?p:0}}function rU({from:e,was:t,landing:a,plunging:r}){let{scale:s}=e,{match:l}=rj(e,null,t),o=(0,j.Y)(l.tail,(0,U.f)(l.pointing,rz.O.long/2*s)),i=rz.O.head/2*2.2*s,n=[a.u,i,a.v],f=(0,eI.f)([n[0]-o[0],0,n[2]-o[2]]),c=(0,eF.f)(f,j.w),[h,d]=[(0,eN.f)(l.pointing,f),l.pointing[1]],m=(0,eN.f)(l.pointing,c),p=Math.hypot(h,d),v=Math.atan2(d,h),g=Math.PI*Math.round(v/Math.PI-3);return e=>{let{crossed:t,hopped:a}=e,l=(({crossed:e})=>Math.min(1,e))(e),h=s*(0,u.h)(1,2.2,l),d=rz.O.long/2*h,b=.92*t+.08*a,w=(0,u.h)(v,g,b),x=1.1*b,[y,k]=[Math.cos(x),Math.sin(x)],M=p*Math.cos(w),O=(0,j.Y)((0,U.f)(j.w,p*Math.sin(w)),(0,j.Y)((0,U.f)(f,M*y-m*k),(0,U.f)(c,M*k+m*y))),R=(0,u.h)(o[1],i,t)+.34*s*t*(1-t)+.056*s*a*(1-a),S=[(0,u.h)(o[0],n[0],l),r?R:Math.max(R,i+d*Math.abs(O[1])),(0,u.h)(o[2],n[2],l)];return{match:{tail:(0,j.T)(S,(0,U.f)(O,d)),pointing:O},drawnAt:h}}}function rY(e){let{was:t,thrownFor:a}=e,r=ej(e);if("lit"!==t.state||r.downFor>=0)return null;let{match:s,drawnAt:l}=rU(e)(r),o=t.caughtFor+a,i=1-.4*(({crossed:e})=>Math.min(1,e))(r),{reaches:n,bright:f}=rq({...t,caughtFor:o},l);return{foot:(0,rz.g)(s,l,t.burnt),reaches:n*i,bright:f*i,caughtFor:o}}e.s(["f",0,function(e){let t=function(e){let{match:t,thrown:a,pose:r,act:s}=e;if(t?.state==="lit"){let{match:e}=rj(r,s,t);return{...rq(t,r.scale),foot:(0,rz.g)(e,r.scale,t.burnt)}}let l=a?.from.n===r.n?rY(a):null;if(null===a||null===l)return null;let{x:o,y:i}=a.from;return{...l,foot:(0,j.Y)(l.foot,[Number(o-r.x),0,Number(i-r.y)])}}(e);if(null===t)return null;let{eye:a,up:r}=eW(e.pose),{foot:s,reaches:l,bright:o}=t;return{off:(0,j.T)((0,j.Y)(s,(0,U.f)(r,l/2)),a),bright:o}}],541717);let rQ=[.045,.045,-.12],rV=([e,t,a])=>[e,-t,a],rX=rV(ay);var rZ=e.i(208463),rJ=e.i(915072);let r0=h.P.wide/2-.003,r2=(e,t)=>Math.min(e,Math.max(-e,t)),r1=(e,{tall:t})=>-.29*t*Math.cos(2*Math.PI*e);function r3({centred:e,lengthwise:t,faceward:a},r,s,l,o=h.n){let i=(0,ac.B)(t,a,("right"===r?-1:1)*Math.PI/2),n=r1(s,o),f=(0,j.Y)((0,U.f)(i,r0),(0,U.f)(t,n));return(0,j.Y)(e,(0,U.f)(f,l))}let r5=[.07,.004,-.012],r4=[.05,-.1,-.05],r6=()=>[0,-1,0];function r8(e,t,a,r){let s=a/2-r;return{takenBy:({centred:e,lengthwise:t})=>(0,j.T)(e,(0,U.f)(t,s)),raisedTo:r5,palms:[r6,()=>(0,U.f)(e.right,-1)],inPinch:(a,r)=>{let l=(0,j.v)(e.up,aR(r));return{centred:(0,j.Y)(a,(0,U.f)(l,s*t)),lengthwise:l,faceward:(0,j.v)((0,U.f)(e.ahead,-1),l)}},isAlike:!1}}let r7=[.24,.4],r9=[.05,-.09,-.05];var se=e.i(663815);let st={down:{pill:[.05,.03,-.11],raised:!1},shelf:{pill:null,raised:!1},eyes:{pill:[.062,.006,-.014],raised:!0},mouth:{pill:[.012,0,-.026],raised:!0}};function sa(e,t,a,r){let s=az(t,r),{pill:l,raised:o}=st[e];return{pill:null===l?a:s(l),arm:s(o?ay:ax),palm:o?(0,U.f)(t.ahead,-1):[0,-1,0]}}let sr=[.07,.034,-.04],ss=(e,t)=>{let{act:a,found:r}=e;return null===r||a?.act==="taking"||a?.act==="shrinking"?null:function({pose:e,act:t},a,r){var s,l;let o,i,n,{n:f,x:u,y:d,scale:p}=e,v={n:f,x:u,y:d},g=eW(e),b=az(g,p),w=M(a),{out:x,shut:y,up:k,down:O,helping:R}=w,{stage:S,told:L,find:A,wasCarried:z}=a,E=function({find:e,held:t},a,r,s,l){return"haunted-sheet"===e.as?function(e,t,a,r,{turned:s,placed:l},o=h.n){let{ahead:i,right:n,up:f}=e,u=(0,U.f)(i,-1),c=2*Math.PI*s,[d,m]=[Math.cos(c),Math.sin(c)],p=Math.max(.062,(h.P.wide/2+.012)/a),v=(0,j.c)([p,0,0],r??[p,0,0],l),g=r1(s,o),[b,w]=[g*m,g*d];return{takenBy:({centred:e,lengthwise:t,faceward:a},r)=>{let s=(0,j.T)(r,e),l=(0,ac.B)(t,a,-Math.PI/2),[i,n]=[r2(r0,(0,eN.f)(s,l)),r2(o.tall/2-.003,(0,eN.f)(s,t))],f=(0,j.Y)((0,U.f)(l,i),(0,U.f)(t,n));return(0,j.Y)(e,f)},raisedTo:(0,j.Y)(v,[b,r0,w]),grip:1,palms:[e=>aS(e,j.w,"right"),e=>aS(e,u,"right")],inPinch:e=>{let a=(0,j.Y)((0,U.f)(f,d),(0,U.f)(i,m)),r=(0,j.Y)((0,U.f)(n,-r0),(0,U.f)(a,-g));return{centred:(0,j.Y)(e,(0,U.f)(r,t)),lengthwise:a,faceward:(0,j.Y)((0,U.f)(u,d),(0,U.f)(f,m))}},isAlike:!1,quads:()=>[],help:{to:e=>r3(e,"left",s,t,o),palm:e=>aS(e,u,"left"),grip:1,elbow:rX}}}(r,s,l,t?.at??null,a,e.cut):"pen"===e.as?function(e,t,a){let{long:r,wide:s}=rJ.x[e.kind],l=aw(s/ac.g);return{...r8(t,a,r,.22*r),grip:l,quads:({faceward:t,...r},{drawn:s,turned:l},o)=>{let i=2*Math.PI*l,n=(0,ac.B)(t,r.lengthwise,i),f={...r,faceward:n};return(0,rZ.A)(f,a,o,e,{drawn:s})},help:{to:({centred:t,lengthwise:s},{drawn:l})=>{let o=(0,rZ.p)(e.kind,{drawn:l})??1;return(0,j.Y)(t,(0,U.f)(s,(o-.5)*r*a))},palm:()=>t.right,grip:l,elbow:r4}}}(e,r,s):"matches"===e.as?{...r8(r,s,rz.O.long,.0032),grip:1,quads:(e,t,a)=>(0,rz.C)((0,rz.v)(e,s),s,a),help:null}:{takenBy:({centred:e,faceward:t},a)=>{let r=(0,j.v)((0,j.T)(a,e),t);return(0,j.Y)(e,(0,U.f)(r,3.6*ac.g*.8))},raisedTo:r5,grip:aL,palms:[r6,()=>(0,U.f)(r.right,-1)],inPinch:(e,t)=>aA(e,t,s,r),isAlike:!0,quads:(t,{drawn:a},r)=>(0,ah.F)(t,s,r,rO((0,T.h)(e.room)),{drawn:a,holds:e.matches}),help:{to:({centred:e,lengthwise:t},{drawn:a})=>(0,j.Y)(e,(0,U.f)(t,ah.Z.long*(.46+.88*a)*s)),palm:()=>(0,U.f)(r.up,-1),grip:aL,elbow:r4}}}(a,w,g,p,r),N=z?null:function({n:e,x:t,y:a},r){let{room:s,at:l}=r;if(s.n!==e)return null;let[o,i,n]=l;return(0,c.H)({...r,at:[o+Number(s.x-t),i,n+Number(s.y-a)]})}(e,A),I=b(ax),F=b(rQ),W=null===N?0:1-(0,m.y)(V(e,Q(N.centred)).away,...r7),q=null===N?F:E.takenBy(N,I),C=(0,j.c)(b(E.raisedTo),F,O),D=(0,j.c)((0,j.c)(F,q,x*W),C,k),_=(0,j.c)(I,b(ay),k),G=(0,eI.f)((0,j.T)(D,_)),[H,P]=E.palms,B={at:D,arm:_,palm:(0,j.c)(H(G),P(G),k)},$=aO(B,y*E.grip,p,v);if("done"!==L)return{quads:$,held:null};let K=E.inPinch(D,ak(B)),Y="raising"===S?Math.max(k,1-W):0,X=null===N?K:(s={thing:E.isAlike?aN(N,K):N,by:q},l={thing:K,by:D},o=({thing:e,by:t})=>{let a=(0,j.T)(t,e.centred),[r,s,l]=aE(e);return[(0,eN.f)(a,r),(0,eN.f)(a,s),(0,eN.f)(a,l)]},i=aT(s.thing,l.thing,Y),n=(0,j.c)(o(s),o(l),Y),{...i,centred:(0,j.T)(l.by,(0,ac.q)(aE(i),n))}),Z=(e,t=0)=>"haunted-sheet"===A.as?{sheet:A,facets:(0,h.T)(e,p,v,(({up:e,down:t,turned:a},r=0)=>.9*(Math.sin(Math.PI*e)+t)+.5*(Math.sin(2*Math.PI*a)+Math.sin(Math.PI*r)))(w,t),A.cut)}:null;if(t?.act==="pinning"&&"readying"!==t.stage){let e=t.isDone?1:ew(t),{quads:a,seen:r}=function(e,t,a,r,s){let{to:l,faceward:o,isDone:i}=t,n=az(a,r),f=ew(t),u={centred:l,lengthwise:j.w,faceward:o},c=aT(e,u,f),d=e=>{let l=t=>n("right"===e?t:rV(t)),d=r3(c,e,0,r),p="right"===e?(0,j.c)(d,(({centred:e,lengthwise:t},a)=>(0,j.Y)(e,(0,U.f)(t,a*(h.P.long/2-h.g.down*h.P.wide))))(c,r),function({stage:e,actFor:t,isDone:a}){return"touching"===e?(0,m.y)(t,0,.25):"withdrawing"!==e?0:a?1:1-(0,m.y)(t,0,.25)}(t)):d,v=i?(0,j.c)(l(rQ),p,f):p,g=(0,j.c)(l(ay),l(ax),f),b=aS((0,eI.f)((0,j.T)(v,g)),(0,U.f)(a.ahead,-1),e),w=t=>{let a=(0,U.f)(o,t);return aO({at:(0,j.Y)(v,a),arm:(0,j.Y)(g,a),palm:b,side:e},1,r,s)},x=w(0),y=(({centred:e,faceward:t},a)=>Math.max(0,...a.flatMap(({corners:a})=>a.map(a=>(0,eN.f)((0,j.T)(e,a),t)))))(u,x);return 0===y?x:w(y)};return{quads:[...d("right"),...d("left")],seen:i?u:c}}(X,t,g,p,v);return{quads:a,held:Z(r,e)}}let J=[...$,...E.quads(X,w,v)],ee=Z(X),{help:et}=E;if(null===et||0===R)return{quads:J,held:ee};let[ea,er]=[et.to(X,w),b(et.elbow)],es=(0,j.c)(b(r9),ea,R);return{quads:[...J,...aO({at:es,arm:er,palm:et.palm((0,eI.f)((0,j.T)(es,er))),side:"left"},et.grip,p,v)],held:ee}}(e,r,t)};e.s(["o",0,function(e,t=1/0){let{pose:a,thrown:r}=e,s=function(e,t){let{pose:a,act:r,match:s}=e,l=r?.act==="taking"?function(e,t){let{n:a,x:r,y:s,scale:l}=e,o={n:a,x:r,y:s},{from:i,to:n,gone:f,pinch:u,wristTurn:c,holds:h}=eD(t),d=(0,N.f)(t.shelf),p=eW(e),[v,g]=[sa(i,p,d.centre,l),sa(n,p,d.centre,l)],b=(0,j.c)(v.pill,g.pill,f),w={at:b,arm:(0,j.c)(v.arm,g.arm,f),palm:(0,j.c)(v.palm,g.palm,f),wristTurn:c},x=aO(w,u,l,o);if(!h)return x;let y=(0,ac.q)(ak(w),ab),k=(0,U.f)(d.axis,0>(0,eN.f)(d.axis,y)?-1:1),M="shelf"===i?(0,m.y)(f,0,.35):"shelf"===n?1-(0,m.y)(f,.65,1):1;return[...x,...(0,se.x)(b,(0,eI.f)((0,j.c)(k,y,M)),1,o)]}(a,r):r?.act==="shrinking"?function(e,t,a){let{handsUp:r,turned:s}=C(t,a);if(r<=0)return[];let{n:l,x:o,y:i,scale:n}=e,{eye:f,ahead:u,right:c,up:h}=eW(e),[d,m,p]=sr;return[1,-1].flatMap(e=>{let t=[u,(0,U.f)(c,e),h],a=(0,j.Y)(f,(0,U.f)((0,ac.q)(t,[d,m,p-(1-r)*.09]),n)),v=(0,eI.f)((0,ac.q)(t,[.9,-.3,.45])),g=t[1],b=(0,j.v)(g,v),w=(0,eF.f)(v,b),x=0>(0,eN.f)(w,u)?w:(0,U.f)(w,-1),y=s*Math.PI,[k,M]=[Math.cos(y),Math.sin(y)];return(0,ac.A)(a,[v,(0,j.Y)((0,U.f)(b,k),(0,U.f)(x,M)),(0,j.Y)((0,U.f)(x,k),(0,U.f)(b,-M))],n,{n:l,x:o,y:i},ad.I)})}(a,r.shrinkLook,r.actFor):ss(e,t)?.quads??[];return null!==s&&s.handsUp>0?[...l,...function(e,t,a){let{pose:r,act:s}=e,{n:l,x:o,y:i,scale:n}=r,f={n:l,x:o,y:i},{box:u,head:c,match:h,coming:d,drawn:p}=rj(r,s,t,a),{state:v,stateFor:g,caughtFor:b,burnt:w}=t,x={facing:eW(r),room:f},y=(0,rz.g)(h,n,w),k=null===u?[]:[...aO(u.coming,aL,n,f),...(0,ah.F)(u.at,n,f,rO(t.box))];return"empty"===v?k:[...k,...aO(d,"thrown"===v?1-(0,m.y)(g,0,.07):1,n,f),..."thrown"===v?[]:(0,rz.C)(h,n,f,w),...p>0?function(e,t,a,r){let s=rD[Math.floor(12*a)%rD.length]??rD[0],{right:l,up:o}=r.facing,i=.09*t;return s.map(([a,s])=>rF((0,j.Y)(e,(0,j.Y)((0,U.f)(l,a*t),(0,U.f)(o,s*t))),[[0,-i],[i,0],[0,i],[-i,0]],r,rT[2].paint,"flame"))}(c,2.2*p*ac.g*n,p,x):[],..."lit"===v?rC(y,rq(t,n).reaches,b,x):[],..."out"===v?r_(()=>({over:y,plume:rI*n}),g,x):[]]}(e,s,t)]:l}(e,t);return null===r?s:[...s,...function(e,t){let{from:a,was:r,thrownFor:s}=e,{n:l,x:o,y:i,scale:n}=a,f={facing:t,room:{n:l,x:o,y:i}},c=rU(e),h=ej(e),{leftFor:d}=h,{match:p,drawnAt:v}=c(h),g=rY(e),b=({downFor:e})=>(0,u.h)(r.burnt,1,(0,m.y)(e,0,1.2)),w="lit"===r.state?0:r.stateFor;return[...d>0?(0,rz.C)(p,v,f.room,b(h)):[],...null===g?[]:rC(g.foot,g.reaches,g.caughtFor,f),...r_(t=>{let a=ej({...e,thrownFor:Math.max(0,t-w)}),r=c(a);return{over:(0,rz.g)(r.match,r.drawnAt,b(a)),plume:rI*n*(0,u.h)(1,5,(({crossed:e})=>Math.min(1,e))(a))}},w+s,f,w+s+d)]}(r,eW(a))]},"O",0,(e,t=1/0)=>ss(e,t)?.held??null],309154);let sl=[.01,.055,-.1],so=[.05,.045,-.11],si=(0,ac.R)(ad.x,0);e.s(["f",0,function(e,{normal:t,room:a},{ball:r,fingertip:s},l){if(l<=0)return[];let{scale:o}=e,i=az(eW(e),o),n=(e,a)=>{let r=([e,t,r])=>i([e,"right"===a?t:-t,r]);return{at:(0,j.c)(r(so),e,l),arm:r(sl),palm:(0,U.f)(t,-1),side:a}};return[...aM(n(r,"left"),ad.$,ad.z,o,a),...aM(n(s,"right"),ad.x,si,o,a)]}],733126);var sn=e.i(241860);e.i(172401);var sf=e.i(963741);let su={runsUnheld:!1,pressedAt:null},sc={KeyW:{axis:"walk",sign:1},KeyS:{axis:"walk",sign:-1},KeyD:{axis:"strafe",sign:1},KeyA:{axis:"strafe",sign:-1},ArrowRight:{axis:"turnKeys",sign:1},ArrowLeft:{axis:"turnKeys",sign:-1},ArrowUp:{axis:"tiltKeys",sign:1},ArrowDown:{axis:"tiltKeys",sign:-1}},sh={KeyE:"use",Space:"fire",KeyV:"view"},sd={y:"yes",n:"no"},sm={KeyY:"yes",KeyN:"no"},sp=/^KeyG KeyO KeyT KeyO (?:Digit|Numpad)(\d) (?:Digit|Numpad)(\d)$/u,sv=/KeyG KeyO KeyT KeyO(?: (?:Digit|Numpad)\d)?$/u,sg=/^(?:Digit|Numpad)([1-9])$/u,sb=new Set(["ShiftLeft","ShiftRight"]),sw=e=>e instanceof HTMLElement&&(e.isContentEditable||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e instanceof HTMLInputElement&&!["button","checkbox","radio","range","reset","submit"].includes(e.type));e.s(["$",0,function(e,t,a){let r,s,l,o,i,n,f,u,c,h,d=new Set,m=new Set,p=su,v=!1,g=()=>{let e=sf.f.isOn("run");p=null===e?su:{...su,runsUnheld:e},v||=null!==e};g();let b=sf.f.subscribe(e=>{"wrote"!==e&&g()}),w=0,x=0,y=new Set,k=null,M=null,O=null,R=[],S=(r=null,s=null,l=0,o=0,i=!1,n=!1,f=({pointerType:e})=>{n="touch"===e},u=t=>{if("touch"!==t.pointerType)return;let{pointerId:a,clientX:l,clientY:o,timeStamp:i}=t,n={id:a,x:l,y:o,landed:i,strayed:0},{left:f,width:u}=e.getBoundingClientRect();if(l<f+u/2){if(null!==r)return;r={...n,dx:0,dy:0}}else{if(null!==s)return;s=n}e.setPointerCapture(a)},c=e=>{let{pointerId:t,clientX:a,clientY:i}=e;r?.id===t?(r.dx=a-r.x,r.dy=i-r.y,r.strayed=Math.max(r.strayed,Math.hypot(r.dx,r.dy))):s?.id===t&&(l+=(a-s.x)*.006,o-=(i-s.y)*.006,s.strayed+=Math.hypot(a-s.x,i-s.y),s.x=a,s.y=i)},h=e=>{let{pointerId:t,timeStamp:a,type:l}=e,o=r?.id===t?r:s?.id===t?s:null;null===o||("pointerup"===l&&a-o.landed<300&&o.strayed<12&&(i=!0),o===r?r=null:s=null)},globalThis.addEventListener("pointerdown",f,!0),e.addEventListener("pointerdown",u),e.addEventListener("pointermove",c),e.addEventListener("pointerup",h),e.addEventListener("pointercancel",h),{read(){let e=null===r?0:Math.hypot(r.dx,r.dy),t=Math.max(56,e),a={walk:null===r?0:-r.dy/t,strafe:null===r?0:r.dx/t,running:e>100,yawBy:l,elevationBy:o,use:i};return l=0,o=0,i=!1,a},touching:()=>n,dispose(){globalThis.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointerdown",u),e.removeEventListener("pointermove",c),e.removeEventListener("pointerup",h),e.removeEventListener("pointercancel",h)}}),L=()=>{document.pointerLockElement===e||S.touching()||Promise.resolve(e.requestPointerLock()).catch(e=>{t((0,sn.a)(e))})},A=t=>{document.pointerLockElement===e&&(w+=.0025*t.movementX,x-=.0025*t.movementY)},z=e=>{var t,r,s;let l,{code:o,key:i,type:n,ctrlKey:f,metaKey:u,repeat:c,target:h,timeStamp:g}=e,b=sw(h)||f||u;if("keydown"===n&&!c&&!b){let e;t=R,M=(null===(e=sg.exec(o))||sv.test(t.join(" "))?null:Number(e[1]))??M,R=[...R,o].slice(-6);let a=sp.exec(R.join(" "));null!==a&&(O=Number(`${a[1]??""}${a[2]??""}`),R=[])}if("keydown"!==n||c||b||(k=(r=i,s=o,l=r.toLowerCase(),(/^[a-z]$/u.test(l)?Object.hasOwn(sd,l)?sd[l]:null:Object.hasOwn(sm,s)?sm[s]:null)??k)),Object.hasOwn(sh,o)){if(b||a())return;e.preventDefault(),"keydown"!==n||c||y.add(sh[o]);return}if(sb.has(o)){if("keyup"===n?m.delete(o):m.add(o),"keydown"===n&&!c&&!b){let e=function(e,t){let{runsUnheld:a,pressedAt:r}=e;return null!==r&&t-r<=.3?{runsUnheld:!a,pressedAt:null}:{runsUnheld:a,pressedAt:t}}(p,g/1e3);e.runsUnheld!==p.runsUnheld&&sf.f.set("run",e.runsUnheld),p=e,v=!0}return}!Object.hasOwn(sc,o)||("keyup"===n?d.delete(o):b||(e.preventDefault(),d.add(o)))},E=()=>{d.clear(),m.clear()};return e.addEventListener("click",L),document.addEventListener("mousemove",A),globalThis.addEventListener("keydown",z),globalThis.addEventListener("keyup",z),globalThis.addEventListener("blur",E),{read(){let{walk:e,strafe:t,yawBy:a,elevationBy:r,running:s,use:l}=S.read(),o={...eA,walk:e,strafe:t,yawBy:w+a,elevationBy:x+r,running:s||p.runsUnheld!==m.size>0,use:y.has("use")||l,fire:y.has("fire"),view:y.has("view"),answer:k,slot:M,goTo:O};for(let e of d){let{axis:t,sign:a}=sc[e];o[t]+=a}return w=0,x=0,y.clear(),k=null,M=null,O=null,o},shifted:()=>v,say:e=>{k=e},press:e=>{y.add(e)},dispose(){b(),S.dispose(),e.removeEventListener("click",L),document.removeEventListener("mousemove",A),globalThis.removeEventListener("keydown",z),globalThis.removeEventListener("keyup",z),globalThis.removeEventListener("blur",E),document.pointerLockElement===e&&document.exitPointerLock()}}},"j",0,sw],747666),e.s(["o",0,function(e,{onDown:t,onUp:a}){let r=!1,s=()=>{r&&(r=!1,a())},l=a=>{let{code:s,repeat:l,ctrlKey:o,metaKey:i,target:n}=a;s!==e||l||o||i||sw(n)||(r=!0,t())},o=({code:t})=>{t===e&&s()};return globalThis.addEventListener("keydown",l),globalThis.addEventListener("keyup",o),globalThis.addEventListener("blur",s),()=>{globalThis.removeEventListener("keydown",l),globalThis.removeEventListener("keyup",o),globalThis.removeEventListener("blur",s),s()}},"$",0,({onDown:e,onUp:t})=>({onPointerDown:({currentTarget:t,pointerId:a})=>{t.setPointerCapture(a),e()},onLostPointerCapture:t,onContextMenu:e=>{e.preventDefault()}}),"n",0,function(e,t){let a=null;return{onDown:()=>{a=setTimeout(()=>{a=null,t()},600)},onUp:()=>{null!==a&&(clearTimeout(a),a=null,e())}}}],781432);var sx=e.i(375583);let sy={sign:null,finds:[],chest:null,pin:null},sk=({pose:e,match:t},{chest:a})=>null!==a&&eu(t)&&X(e,Q(a))?a:null,sM=(e,t)=>sR(e.pose,null===sk(e,t)?t:{...t,finds:[],pin:null}),sO=(e,{u:t,v:a})=>Math.abs((0,i.D)(Math.atan2(a-e.v,t-e.u)-e.yaw));function sR(e,{shelf:t,sign:a,finds:r,pin:s,phone:l=null,isDoor:o}){let i=[],n=(t,a)=>{let r=Q(a);X(e,r)&&i.push({aim:t,off:sO(e,r)})};null!==t&&n({at:"pill"},(0,N.f)(t).centre);let u=(t,a)=>{null!==a&&(0,sx.Z)(e,a)&&i.push({aim:t,off:sO(e,a.at)})};for(let e of r)n({at:"find",find:e},e.at);for(let t of(null!==l&&n({at:"phone"},l),u({at:"sign"},a),u({at:"pin"},s),void 0===o?[]:(0,f.f)(e,o)))i.push({aim:{at:"door",door:t},off:sO(e,(0,f.B)(e,t))});return i.toSorted((e,t)=>e.off-t.off)[0]?.aim??null}e.s(["e",0,sy,"C",0,sM,"v",0,sR,"W",0,sk],656245);var sS=e.i(605117),sL=e.i(146448),sA=e.i(714286);let sz=e=>({pose:e,act:null,pill:null,match:null,found:null,thrown:null,door:null,strode:0,cues:d}),sE=e=>({...e,walk:0,strafe:0});e.s(["l",0,function({act:e,found:t}){return t?.told===null?"take":e?.act!=="lighting"&&e?.act!=="pinning"||"touching"!==e.stage?null:"lighting"===e.act?"light":"pin"},"B",0,({act:e})=>null===e,"x",0,sE,"r",0,sz,"O",0,({pill:e})=>e],975010);let sT=.32/.8,sN=Math.hypot(.16,Math.sqrt(1.6*sA.S)),sI=(.16+sN)/.8,sF=eP.d/2,sW=(0,n.H)(.5),sq=sF-sW,sC=sF+sW/2,sD=(e,t)=>Math.min(t+sq,Math.max(t-sq,e));e.s(["f",0,function(e,t,a,r,s,l=sy){let{isDoor:i,beyond:c,pushed:h=null}=r,p=(0,f.e)(e.pose,e.door,h),v={...e,door:(0,f.u)(p,i)},{pose:g,act:b,door:w}=v,y=t.use?sM(v,{...l,shelf:s?.shelf??null,isDoor:i}):null,M=t.fire?sk(v,l):null,O={...r,ajar:(0,f.F)(w)},R=function(e,t){let{pose:a,act:r,pill:s}=e;return null===s||r?.act==="taking"||null!==t&&eq(a,t.shelf)?e:{...e,pill:null}}(function(e,t,a,r,s,{aim:l,target:i}){let{pose:n,act:f}=e;return f?.act==="taking"?eH({...e,act:f},t,a):f?.act==="lighting"?ey({...e,act:f},t,a):f?.act==="pinning"?ek({...e,act:f},t,a):f?.act==="shrinking"?function(e,t,a,r){let{pose:s,act:l}=e,{shrinkLook:i,actFor:n,yaw:f,elevation:u}=l,c=n+a,h=(({hands:e,glance:t})=>e+t>0?.4+e+t:0)(i),p=eT(n<h?{...s,yaw:f,elevation:u}:s,sE(t),a,r),v=c<h?(({aside:e,toHands:t},a,r)=>({yaw:a+e,elevation:r+(-1-r)*t}))(C(i,c),f,u):(0,o.O)(p,"yaw","elevation"),{sayAt:g,moment:b}=i,w=2**-(0,m.y)(c,0,2),x=c>=Math.max(2,h);return{...e,pose:{...s,...v,scale:w,eyeAbove:eM.$*w},act:x?null:{...l,actFor:c},cues:n<g&&c>=g?[{cue:"say",moment:b}]:d}}({...e,act:f},t,a,r):f?.act==="falling"?function(e,t,a,r){var s,l;let i,{pose:n,act:f}=e,u=f.actFor+a,c=eT(n,sE(t),a,r);if(u>=sI){let t;return{...sz((t={...c,...f.to},{...(0,sA.o)(t),scale:1,eyeAbove:eM.$})),...(0,o.O)(e,"match"),act:{act:"landing",actFor:0},cues:[{cue:"landing",speed:sN/.5},{cue:"say",moment:"landing"}]}}return{...e,pose:{...c,...(s=f.from,l=f.to,i=(0,m.y)(u,0,sT),{u:s.u+(l.u-s.u)*i,v:s.v+(l.v-s.v)*i}),eyeAbove:Math.max(-sA.S,.16*u-.4*u*u)+eM.$*n.scale},act:{...f,actFor:u},cues:d}}({...e,act:f},t,a,r):null===f&&null!==t.goTo&&t.goTo>=1&&t.goTo<=sL.L?sz({...(0,sS.x)(t.goTo),...(0,o.O)(n,"yaw","elevation")}):null===f&&l?.at==="pill"&&null!==s?eH(e_(e,s),t,a):null===f&&null!==i?ey(function(e,t){let{pose:a,match:r}=e,s=(0,j.X)(V(a,Q(t)).yaw),l=(0,j.T)(t,(0,U.f)(s,.008)),i=Z(a,l),n={...J(a,i,.1),...(0,o.O)(i,"yaw")};return{...e,act:{act:"lighting",...eb(a,l,n,r?.state==="lit")},cues:d}}(e,i),t,a):null===f&&null!==t.pin?ek(((e,t)=>{let{pose:a,found:r}=e,{centred:s}=t;return{...e,act:{act:"pinning",...eb(a,s,Z(a,s),k(r)),...(0,o.O)(t,"faceward")},cues:d}})(e,t.pin),t,a):function(e,t,a,r,s){let l,{pose:i,act:n}=e,f=eT(i,t,a,r),u=(n?.actFor??0)+a,c=null!==n&&u<.5,h=c?{...f,eyeAbove:eM.$*(1-.3*Math.sin(Math.PI*Math.min(1,Math.max(0,u/.5))**.6))}:f,m=Math.hypot(...(0,sA.C)(i,h))/i.scale,p=e.strode+m,v=.15*eO(t),g=p>=v&&a>0,b=g?[{cue:"step",strength:Math.min(1,m/a/eM.j)}]:d,w={...e,pose:h,strode:g?p%v:p};if(c)return{...w,act:{act:"landing",actFor:u},cues:b};if(h.scale<1&&null!==s&&(l=s.quarter,(0,A.k)(h,l)<sC)){var x;let e,t=(0,o.O)(h,"u","v");return{...w,act:{act:"falling",actFor:0,from:t,to:(x=s.quarter,e=(0,A.H)(x),{u:sD(t.u,e.u),v:sD(t.v,e.v)})},cues:[...b,{cue:"jump"}]}}return{...w,act:null,cues:b}}(e,t,a,r,s)}(v,t,a,O,s,{aim:y,target:M}),s),S=R.act?.act,z=function(e,t,a,r,s){let{act:l,found:o}=e,i=l?.act==="pinning"||null===l&&t.act?.act==="pinning";if(i)return L(t.found,{told:null,spread:null,penSeen:null,isPinning:i},r);let n=null===l&&s?.at==="find";return L(n?x(s.find):(({act:e,match:t},{fire:a,view:r,match:s},l)=>null!==e||null!==l||(a||r)&&null!==t||null!==s&&"denied"!==s)(e,a,s)?null:o,{told:n?null:a.told,spread:null===l?a.spread:null,penSeen:null===l?a.penSeen:null,isPinning:i},r)}(v,R,t,a,y),E=ep(R.match,t,a,{busy:null!==b,tucked:null!==z.found||"taking"===S||"shrinking"===S,isLighting:b?.act==="lighting",isCalled:null!==y}),N=(({pose:e,thrown:t},a,r,s,l)=>null===a?function(e,t){if(null===e)return{thrown:e,cues:d};let a=e.thrownFor+t,r=e$(e),s=e.thrownFor<r&&a>=r;return{thrown:a>=eK(e)+1.1?null:{...e,thrownFor:a},cues:s?[{cue:"match",does:"lands"}]:d}}(t,r):{thrown:function(e,t,a,r){let{x:s,y:l,yaw:o,elevation:i,scale:f}=t,[c,h]=[Math.cos(o)*f,Math.sin(o)*f],{aside:d}=eB,m=function(e){let{near:t,far:a,under:r}=eB,s=eM.$/Math.tan(Math.max(.01,r-e));return(0,u.O)(s,t,a)}(i),p=(0,n.Z)(t,m*c-d*h,m*h+d*c,a),[v,g]=[Number(p.x-s),Number(p.y-l)];return{from:t,was:e,landing:{u:p.u+v,v:p.v+g},plunging:!(0,T.C)(p.n,p.x,p.y)||0===v&&0===g&&null!==r&&(0,A.k)(p,r)<eP.d/2,thrownFor:0}}(a,e,s,l?.quarter??null),cues:d})(R,E.letGo,a,O,s),I={...R,...(0,o.O)(E,"match"),...(0,o.O)(z,"found"),...(0,o.O)(N,"thrown"),cues:[...R.cues,...z.cues,...E.cues,...N.cues]},F=(0,f.H)(g,I.pose,I.door,c),W=null===F?I:{...I,...F},q=null===b&&null===W.act&&y?.at==="door"?(0,f.A)(y.door,h):null;return{...W,door:(0,f.q)(W.door,W.pose,q,a)}}],744511),e.s([],937379)},829809,e=>{"use strict";var t=e.i(555249);let a=Math.tan(.2665*Math.PI/180),r=(0,t.K)("sun-disc",`const SUN_SPREAD = ${(0,t.W)(a)};`);e.s(["f",0,r])}]);