(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,539177,e=>{e.v({canvas:"diUPPW_canvas",inset:"diUPPW_inset"})},29593,e=>{e.v({bar:"IKGSBG_bar",close:"IKGSBG_close",corner:"IKGSBG_corner",foot:"IKGSBG_foot",note:"IKGSBG_note",press:"IKGSBG_press",scale:"IKGSBG_scale",steer:"IKGSBG_steer",toggle:"IKGSBG_toggle",unseen:"IKGSBG_unseen",whole:"IKGSBG_whole"})},990533,e=>{e.v({glyph:"pmEFwa_glyph"})},807227,e=>{e.v({length:"_igmBq_length",scale:"_igmBq_scale"})},632778,e=>{e.v({ball:"_6tf5Za_ball",button:"_6tf5Za_button",down:"_6tf5Za_down",gate:"_6tf5Za_gate",half:"_6tf5Za_half",leave:"_6tf5Za_leave",panel:"_6tf5Za_panel"})},499625,e=>{"use strict";let t,r,a,l,n,s,o,i,u,f,c,h,d,m,p,g,v;var w,b,x,y,k,M,S=e.i(259008),O=e.i(202426);e.i(186104);var R=e.i(138576),L=e.i(86e3),A=e.i(231571),T=e.i(117098),E=e.i(754118),N=e.i(796515),z=e.i(465361),I=e.i(958156),F=e.i(10012),_=e.i(379741),G=e.i(269041);let D=[];var j=e.i(359372);let P={opens:{comes:[.6,.95],moves:[1,1.3],goes:[1.35,1.65]},shuts:{comes:[2,2.3],moves:[2.35,2.6],goes:[2.6,2.9]}},C={opened:{downFrom:2.9,goneBy:3.35},turned:{downFrom:1.75,goneBy:2.2},read:{downFrom:4.35,goneBy:4.85},glanced:{downFrom:.95,goneBy:1.4}},W=[.55,1.5],q=e=>(0,_.T)(e)?"opened":"pen"===e.as?"turned":"haunted-sheet"===e.as?"read":"glanced",H={foundFor:0,overFor:0,held:null},B=(e,t)=>({...H,find:e,stage:t,wasCarried:!0,told:"done"}),$=e=>e?.stage==="spread"&&e.foundFor>=.45&&0===e.overFor&&null!==e.held&&e.held.heldFor>=.25,U=[{cue:"sheet"}];function K({overFor:e},t,r){let a=t?Math.min(.5,e+r):Math.max(0,e-r);return{overFor:a,cues:a!==e&&(0===e||.5===e)?U:D}}let Y=({find:e},t)=>null!==t&&"haunted-sheet"===e.as&&(0,G.u)(e)===(0,G.u)(t.sheet)?t:null;function V(e,t,r){let a=function(e,{spread:t,penSeen:r}){if(null!==e&&"raising"!==e.stage)return e;if(null===t)return null===r?e:B(r,"raising");if(null!==e&&null!==Y(e,t)){let{downFrom:t,goneBy:r}=C.read,{foundFor:a}=e;if(a<.45)return e;let l=.45*(1-(0,F.C)(a,t,r));return{...e,stage:"spread",foundFor:l,wasCarried:!0}}return{...B(t.sheet,"spread"),held:{at:t.held,heldFor:.25}}}(e,t);if(null===a)return{found:null,cues:D};let{find:l,stage:n,foundFor:s}=a;if("spread"===n){let l=function(e,{spread:t,isPinning:r},a){let l=Y(e,t),n=null!==l||r,s=n?Math.min(.45,e.foundFor+a):e.foundFor-a;if(!n&&s<=0)return{found:null,cues:D};let{overFor:o,cues:i}=K(e,l?.isTurned??!1,a),u=l?.held??e.held?.at,f=void 0===u?null:{at:u,heldFor:(({held:e})=>e?.heldFor??0)(e)+a};return{found:{...e,foundFor:s,overFor:o,held:f},cues:i}}(a,t,r);return null===e?{...l,cues:U}:l}let o=a.told??t.told,i=s+r,u={...a,told:o,foundFor:i};if("asking"===n||"reaching"===n&&i>=.25){if(null===o)return{found:"asking"===n?u:{...u,stage:"asking",foundFor:0},cues:D};let e="done"===o;return{found:{...u,stage:e?"raising":"withdrawing",foundFor:0},cues:e?(({as:e})=>"matches"===e?[{cue:"match",does:"comes up"}]:"haunted-sheet"===e?U:D)(l):D}}if("raising"===n&&i>=C[q(l)].goneBy||"withdrawing"===n&&i>=.45)return{found:null,cues:D};if("raising"!==n)return{found:u,cues:D};let{overFor:f,cues:c}=K(a,"haunted-sheet"===l.as&&i>=.85&&i<3.45,r);return{found:{...u,overFor:f},cues:[...(0,_.T)(l)&&function(e,t){let[r]=P.opens.moves;return e<r&&t>=r}(s,i)?[{cue:"pen"===l.as?"cap":"matchbox"}]:D,...c]}}var Z=e.i(423772),X=e.i(580111);e.i(812361);var Q=e.i(789137),J=e.i(393592);let ee={hands:3.3,glance:1.5,turn:!0,side:-1,moment:"first-shrink",sayAt:2.2},et=J.F.struct({room:J.F.over(J.F.key({n:J.F.int,x:J.F.big,y:J.F.big}),J.F.struct({handsChance:J.F.uniform(0,1),hands:J.F.uniform(1.6,2.4),glanceChance:J.F.uniform(0,1),glance:J.F.uniform(1.4,2),turn:J.F.pick(2),side:J.F.pick(2)}))});function er({hands:e,glance:t,turn:r,side:a},l){let n=.4+e,s=e>0,o=.4+.45*e;return{aside:t>0?.8*a*Math.sin(2*Math.PI*(0,j.y)(l,n,n+t)):0,toHands:s?(0,j.B)(l,[.4,1,n-.6,n]):0,handsUp:s?(0,j.B)(l,[.65,1.25,n-.75,n-.15]):0,turned:s&&r?(0,j.y)(l,o,o+.7):0}}var ea=e.i(318411),el=e.i(799594);let en=(0,ea.k)(T.H.seed),es=(0,el.R)(en),eo=(w=T.H.seed,t=(0,J.P)(et,(0,Q.D)(w)),({n:e,x:r,y:a})=>{if(1===e)return ee;let{handsChance:l,hands:n,glanceChance:s,glance:o,turn:i,side:u}=t.room.at({n:e,x:r,y:a});return{hands:l<.5?n:0,glance:s<.5?o:0,turn:1===i,side:1===u?1:-1,moment:"shrink",sayAt:.4}});var ei=e.i(859797),eu=e.i(219810);let ef=Math.PI/3,ec=([e,,t])=>({u:e,v:t});function eh(e,t){let[r,a]=[t.u-e.u,t.v-e.v];return{yaw:Math.atan2(a,r),away:Math.hypot(r,a)}}function ed(e,t){let{yaw:r,away:a}=eh(e,t);return e.scale>=1&&a<=.2&&Math.abs((0,N.D)(r-e.yaw))<=ef}function em(e,t){let{yaw:r,away:a}=eh(e,ec(t));return{yaw:(0,N.F)(e.yaw,r),elevation:Math.atan2(t[1]-e.eyeAbove,a)}}let ep=(e,t,r)=>({yaw:e.yaw+(t.yaw-e.yaw)*r,elevation:e.elevation+(t.elevation-e.elevation)*r});var eg=e.i(414680),ev=e.i(644532);let ew=e=>({viewedFor:0,broughtUp:0,isOver:!1,isGuest:e}),eb=e=>null===e?0:(0,j.y)(e.broughtUp,0,1),ex=(e,t=!1)=>({box:e,next:null,state:"fresh",stateFor:0,caughtFor:0,burnt:0,flickedFor:null,handsUp:0,away:!1,isEager:t,viewing:null,guest:null}),ey=(e,t)=>({...ex(e),next:t,state:"empty",viewing:ew(!0)}),ek=({state:e})=>"fresh"===e||"empty"===e,eM=({state:e,handsUp:t,away:r,viewing:a})=>"fresh"===e&&1===t&&!r&&null===a,eS=({state:e,away:t,flickedFor:r,viewing:a})=>t||null!==r||"out"===e||"thrown"===e||a?.isGuest===!0;function eO(e){return null===e?null:eS(e)?e.next:e.box}let eR=({state:e,flickedFor:t})=>"lit"===e&&null===t,eL=(e,t,r)=>1===t?Math.min(1,e+r):Math.max(0,e-r),eA=(e,t)=>({...e,state:t,stateFor:0}),eT=(e,t=e.box)=>({...e,next:t,flickedFor:e.flickedFor??0}),eE=(e,t=D)=>({match:e,cues:t,letGo:null}),eN=({yaw:e,elevation:t},r,a,l)=>({stage:l?"reaching":"readying",actFor:0,yaw:e,elevation:t,aim:a,to:r,isDone:!1});function ez({stage:e,actFor:t}){if("readying"===e)return 0;if("touching"===e)return 1;let r=(0,j.y)(t,0,.6);return"reaching"===e?r:1-r}function eI(e,t,r,a,l){let{stage:n,actFor:s,aim:o,yaw:i,elevation:u}=t,f=s+l;if("withdrawing"===n&&f>=.6)return{pose:e,act:null};let c="readying"===n&&a?"reaching":"reaching"===n&&f>=.6?"touching":"touching"===n&&f>=.5&&null!==r?"withdrawing":n,h="readying"===n||"reaching"===n?ep({yaw:i,elevation:u},o,(0,j.y)(f,0,.6)):o,d={...e,...h};return{pose:d,act:c===n?{...t,actFor:f}:{...t,...(0,E.O)(d,"yaw","elevation"),stage:c,actFor:0,isDone:"withdrawing"===c&&"done"===r}}}function eF(e,{told:t},r){let{pose:a,act:l,match:n}=e;if(null===n||"out"===n.state)return{...e,act:null,cues:D};let s=eI(a,l,t,"lit"===n.state,r),o=null===s.act&&l.isDone;return{...e,...s,match:o?eT(n):n,cues:D}}function e_(e,{told:t},r){let{pose:a,act:l,found:n}=e;if(null===n)return{...e,act:null,cues:D};let s=eI(a,l,t,$(n),r),o=null===s.act&&l.isDone;return{...e,...s,found:o?null:n,cues:D}}var eG=e.i(195387);let eD=({running:e})=>e?eG.j/eG.F:1,ej=89*Math.PI/180,eP=Math.PI/2,eC=Math.PI/3,eW={walk:0,strafe:0,turnKeys:0,tiltKeys:0,yawBy:0,elevationBy:0,running:!1,use:!1,fire:!1,view:!1,answer:null,slot:null,goTo:null,isLowered:!1,spread:null,pin:null,told:null,match:null,left:null,successor:null,penSeen:null};function eq(e,t,r){if(!(r>=0)||!Number.isFinite(r))throw RangeError(`Not a frame time: ${r}`);return{yaw:(0,N.M)(e.yaw+t.yawBy+t.turnKeys*eP*r),elevation:Math.min(ej,Math.max(-ej,e.elevation+t.elevationBy+t.tiltKeys*eC*r))}}function eH(e,t,r){let a=r/Math.max(1,Math.hypot(e.walk,e.strafe)),l=e.walk*a,n=e.strafe*a,s=Math.cos(t),o=Math.sin(t);return[l*s-n*o,l*o+n*s]}function eB(e,t,r,a){let l=eq(e,t,r),n=t.running?eG.j:eG.F,[s,o]=eH(t,l.yaw,n*e.scale*r);return(0,z.Z)({...e,...l,eyeAbove:eG.$*e.scale},s,o,a)}var e$=e.i(69589),eU=e.i(908138),eK=e.i(82566);function eY({u:e,v:t,eyeAbove:r,yaw:a,elevation:l}){let n=Math.cos(l),s=[n*Math.cos(a),Math.sin(l),n*Math.sin(a)],o=[-Math.sin(a),0,Math.cos(a)];return{eye:[e,r,t],ahead:s,right:o,up:(0,eK.f)(o,s)}}let eV=({asks:e})=>e?.7:.45;function eZ(e){let{stage:t,actFor:r,from:a,wristTurn:l}=e;if("reaching"===t)return{from:"down",to:"shelf",gone:(0,j.y)(r,0,.4),pinch:(0,j.y)(r,.3,.5),wristTurn:0,holds:!1};if("inspecting"===t)return{from:"shelf",to:"eyes",gone:(0,j.y)(r,0,eV(e)),pinch:1,wristTurn:.75*Math.sin(2*Math.PI*Math.max(r-eV(e),0)/2.6),holds:!0};let n="swallowing"===t?.5:.55,s="swallowing"===t?"mouth":"shelf";return r<n?{from:a,to:s,gone:(0,j.y)(r,0,n),pinch:1,wristTurn:l*(1-(0,j.y)(r,0,.6*n)),holds:!0}:{from:s,to:"down",gone:(0,j.y)(r,n+.05,n+.45),pinch:1-(0,j.y)(r,n,n+.15),wristTurn:0,holds:!1}}let eX=(e,t,r)=>{let{wristTurn:a}=eZ(e);return{...e,stage:t,from:r,actFor:0,wristTurn:a}};function eQ(e,t,r){let{pose:a,act:l}=e,{n,x:s,y:o}=a,{stage:i,asks:u,actFor:f,shrinkLook:c,yaw:h,elevation:d}=l,m=f+r,p={yaw:h,elevation:d},g={...l,actFor:m},{pill:v}=e,w=D;if("reaching"===i&&m>=.5)g=eX(l,"inspecting","shelf"),v={room:{n,x:s,y:o}},w=[{cue:"pill"}];else if("inspecting"===i&&m>=eV(l)){let e=u?t.answer:"yes";null!==e&&(g=eX({...l,actFor:m},"yes"===e?"swallowing":"returning","eyes"))}else if("swallowing"===i){if(f<.5&&m>=.5&&(w=[{cue:"swallow"}]),m>=1.1)return{...e,pose:{...a,...p},act:{act:"shrinking",actFor:0,shrinkLook:c,...p},cues:[{cue:"shrink"}]}}else if("returning"===i&&(f<.55&&m>=.55&&(v=null,w=[{cue:"pill"}]),m>=1))return{...e,pose:{...a,...p},act:null,pill:v,cues:w};return{...e,pose:{...a,...function(e){let{stage:t,actFor:r,aim:a,yaw:l,elevation:n}=e,s={yaw:l,elevation:n},o={...a,elevation:-.1};if("reaching"===t)return ep(s,a,(0,j.y)(r,0,.4));if("inspecting"===t)return ep(a,o,(0,j.y)(r,.05,eV(e)));if("swallowing"===t){let e=ep(o,s,(0,j.y)(r,0,.5)),t=(0,j.B)(r,[.3,.55,.75,1.1]);return{...e,elevation:e.elevation+.28*t}}return r<.55?ep(o,a,(0,j.y)(r,0,.8*.55)):ep(a,s,(0,j.y)(r,.55+.05,1))}(g)},act:g,pill:v,cues:w}}var eJ=e.i(916666);let e0={aside:.16,near:.3,far:.55,under:Math.PI/7},e1=({plunging:e})=>e?.754:.58,e2=e=>e.plunging?e1(e):2.38;function e3(e){let{thrownFor:t,plunging:r}=e,a=e1(e);return{crossed:Math.min(t,a)/.58,hopped:r?0:(0,F.C)(t,.58,.78),downFor:t-a,leftFor:e2(e)-t}}e.i(99354);var e5=e.i(303018);e.i(530434);var e4=e.i(555249);let e6=(0,e4.K)("cube/entities/island/height/model/island-ease",`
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
`),e8=2*Math.PI,e7=J.F.struct({reach:J.F.uniform(.18,.62),bearing:J.F.uniform(0,e8),height:J.F.uniform(-.1,.3),along:J.F.uniform(4,9),across:J.F.uniform(2.5,5)}),e9=(0,Q.D)("0"),te=(0,J.P)(J.F.struct({lobes:J.F.uniform(0,e8),bays:J.F.uniform(0,e8),cusps:J.F.uniform(0,e8),dunes:J.F.struct(Object.fromEntries(Array.from({length:9},(e,t)=>[`${t}`,e7])))}),e=>e9(`island/${e}`)),tt=[-28,24],tr=(0,e4.K)("outside/island-height-numbers",`
const ISLAND_WEST = ${(0,e4.W)(66)};
const ISLAND_EAST = ${(0,e4.W)(23)};
const ISLAND_NORTH = ${(0,e4.W)(28)};
const ISLAND_SOUTH = ${(0,e4.W)(22)};
const ISLAND_TURN = ${(0,e4.W)(8)};
const ISLAND_LOBES = ${(0,e4.W)(.05)};
const ISLAND_BAYS = ${(0,e4.W)(.03)};
const ISLAND_CUSPS = ${(0,e4.W)(.012)};
const ISLAND_CUSP_COUNT = ${(0,e4.W)(27)};
const ISLAND_LOBES_START = ${(0,e4.W)(te.lobes)};
const ISLAND_BAYS_START = ${(0,e4.W)(te.bays)};
const ISLAND_CUSPS_START = ${(0,e4.W)(te.cusps)};
const ISLAND_REACH = ${(0,e4.W)(24)};
const ISLAND_SLOPE = ${(0,e4.W)(.11)};
const ISLAND_GENTLE = ${(0,e4.W)(.6)};
const ISLAND_GENTLE_X = ${(0,e4.W)(tt[0])};
const ISLAND_GENTLE_Z = ${(0,e4.W)(tt[1])};
const ISLAND_GENTLE_OVER = ${(0,e4.W)(22)};
const ISLAND_BERM = ${(0,e4.W)(.9)};
const ISLAND_LIP = ${(0,e4.W)(.09)};
const ISLAND_TERRACE = ${(0,e4.W)(1.3)};
const ISLAND_INLAND = ${(0,e4.W)(.45)};
const ISLAND_DEEP = ${(0,e4.W)(11)};
const ISLAND_DEEP_OVER = ${(0,e4.W)(70)};
const ISLAND_CREST_OVER = ${(0,e4.W)(7)};
`),ta=Object.values(te.dunes).map(e=>{let{reach:t,bearing:r,height:a,along:l,across:n}=e,s=Math.cos(r),o=Math.sin(r);return{x:t*s*(s<0?66:23),z:t*o*(o<0?28:22),height:a,along:l,across:n}}),tl=e=>e*e,tn=(e,t)=>t*(Math.max(e/t,0)+Math.log(1+Math.exp(-Math.abs(e/t)))),ts=(e,t,r)=>e+(t-e)*r,to=e=>.5+.5*Math.tanh(Math.min(Math.max(e,-20),20));function ti(e,t){let r,a,l=to(e/8),n=to(t/8),s=ts(66,23,l),o=ts(28,22,n),i=Math.atan2(t,e),u=1+.05*Math.cos(3*i+te.lobes)+.03*Math.cos(5*i+te.bays)+.012*Math.cos(27*i+te.cusps),f=(tl(e/s)+tl(t/o))*u,c=24*(1-f)/(1+Math.sqrt(f+.05)),[h,d]=tt,m=.11*(1-.6*Math.exp(-(tl(e-h)+tl(t-d))/tl(22))),p=(a=(r=m*c)-tn(r-.9,.12))+tn(-1.3-a,.25),g=.09*Math.exp(-tl((m*c-.9)/.2)),v=.45*to((c-10)/3),w=tn(-c-10,6)/70,b=p+g+v+-11*w*w/(1+w*w);for(let r of ta)b+=r.height*Math.exp(-(tl((e-r.x)/r.along)+tl((t-r.z)/r.across)));return b}let tu=1.6-ti(0,0),tf=([e,t])=>ti(e,t)+tu*Math.exp(-(tl(e)+tl(t))/tl(7)),tc=(0,e4.K)("outside/island-height",`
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
${ta.map(e=>(({x:e,z:t,height:r,along:a,across:l})=>`  h += ${(0,e4.W)(r)} * exp(-(sq((x - ${(0,e4.W)(e)}) / ${(0,e4.W)(a)}) + sq((z - ${(0,e4.W)(t)}) / ${(0,e4.W)(l)})));`)(e)).join("\n")}
  h += ${(0,e4.W)(tu)} * exp(-(sq(x) + sq(z)) / sq(ISLAND_CREST_OVER));
  return h;
}
`,e6,tr);e.i(211076);var th=e.i(838275),td=e.i(795475),tm=e.i(521714),tp=e.i(990606);let tg=[0,0],tv=[tg[0]-e5.F/2,tf(tg)+1.1+tp.h*e5.F,tg[1]-e5.F/2],tw=e=>{let[t,r,a]=(0,tm.u)(e);return[tv[0]+t*e5.F,tv[1]+r*e5.F,tv[2]+a*e5.F]},tb=([e,t,r])=>(0,tm._)([(e-tv[0])/e5.F,(t-tv[1])/e5.F,(r-tv[2])/e5.F]),tx={min:[tv[0],tv[1]-tp.h*e5.F,tv[2]],max:[tv[0]+e5.F,tv[1]+tp.h*e5.F,tv[2]+e5.F]},ty={min:[tx.max[0],tv[1],tv[2]+e5.w.from],max:[tx.max[0],tv[1]+e5.w.height,tv[2]+e5.w.to]},tk=function([e,t]){let r=r=>[tg[0]+e*r,tg[1]+t*r],a=0,l=200;for(let e=0;e<40;e+=1){let e=(a+l)/2;tf(r(e))>.34?a=e:l=e}return r(a)}([-Math.SQRT1_2,Math.SQRT1_2]),tM=[tk[0],.34,tk[1]],tS=(0,e4.K)("outside/world",`
const CUBE_AT = ${(0,e4.E)(tv)};
const CUBE_METRES = ${(0,e4.W)(e5.F)};
const CUBE_MIN = ${(0,e4.E)(tx.min)};
const CUBE_MAX = ${(0,e4.E)(tx.max)};
const DOORWAY_MIN = ${(0,e4.E)(ty.min)};
const DOORWAY_MAX = ${(0,e4.E)(ty.max)};

fn toWorld(c: vec3f) -> vec3f {
  return CUBE_AT + toShell(c * CUBE_METRES);
}

fn toCube(w: vec3f) -> vec3f {
  return toRoom(w - CUBE_AT) / CUBE_METRES;
}
`,td.f),tO=Math.atan(4),tR={across:.032,through:.07},tL={tall:.03,through:.03},tA=function(){let e=tv[2]+(e5.w.from+e5.w.to)/2,t=[tx.max[0]+tR.through/(2*Math.sin(tO)),tv[1]-.01,e],r=[t[0]+1,0,e];for(let a=0;a<8;a+=1){let a=tf([r[0],e])-.04;r=[t[0]+(t[1]-a)/Math.tan(tO),a,e]}let a=Math.hypot(t[0]-r[0],t[1]-r[1]),l=Math.floor((a-.27-.2)/.29),n=a-.27-.29*l,s=Array.from({length:l+1},(e,l)=>(0,th.g)(r,(0,th.g)(t,r,-1),(n+.29*l)/a));return{foot:r,top:t,rungs:s,length:a,lowest:n,highest:a-.27,wide:.4,stile:tR,rung:tL,pitch:.29}}(),tT=(0,th.F)((0,th.g)(tA.top,tA.foot,-1),1/tA.length),tE=[0,0,1],tN=[tT[1],-tT[0],0],tz=(0,e4.K)("outside/ladder",`
const LADDER_FOOT = ${(0,e4.E)(tA.foot)};
const LADDER_UP = ${(0,e4.E)(tT)};
const LADDER_ACROSS = ${(0,e4.E)(tE)};
const LADDER_OUT = ${(0,e4.E)(tN)};
/// Its length, its stiles' middles apart, a stile's width across, and the
/// rungs' pitch.
const LADDER_SIZE = vec4f(${(0,e4.W)(tA.length)}, ${(0,e4.W)(.4)}, ${(0,e4.W)(tR.across)}, ${(0,e4.W)(.29)});
/// How far up the stiles the lowest and the highest rung are, and a rung's height.
const LADDER_RUNGS = vec3f(${(0,e4.W)(tA.lowest)}, ${(0,e4.W)(tA.highest)}, ${(0,e4.W)(tL.tall)});
`);e.i(650727);var tI=e.i(675131);e.i(464455);var tF=e.i(334461),t_=e.i(317683),tG=e.i(386004);let tD=(0,e4.K)("cube/entities/island/sea/model/shore-cusps",`
/// \`cusped\` at \`xz\` in the world frame.
fn cuspAt(xz: vec2f) -> f32 {
  return cusped(xz.x * SWELL_RUNS_Z - xz.y * SWELL_RUNS_X);
}
`,t_.f,tG.f);var tj=e.i(702239),tP=e.i(257349);function tC(e){let{bed:t,shelter:r,tongue:a}=function(e){let t=tf(e),[r,a]=(([e,t])=>[(tf([e+tP.w,t])-tf([e-tP.w,t]))/(2*tP.w),(tf([e,t+tP.w])-tf([e,t-tP.w]))/(2*tP.w)])(e),l=(0,tj.m)(r*tF.p[0]+a*tF.p[1],Math.hypot(r,a),t);return{bed:t,tau:0-(e[0]*tF.p[0]+e[1]*tF.p[1])/tF.O-(0,tj.k)((0,tj.W)(t)),towardSwell:l,shelter:(0,tj.V)(l),tongue:(([e,t])=>(0,tI.O)(e*tF.p[1]-t*tF.p[0]))(e)}}(e),l=e[0]*tF.p[0]+e[1]*tF.p[1];return e=>(0,tj.i)(l,t,r,a,e)}var tW=e.i(748618);let tq=(0,e4.K)("cube/entities/island/shore/level/model/water-level",`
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
`,tc,tD,tW.f,tG.f,tP.U);var tH=e.i(570029);let tB=(0,e4.K)("cube/entities/island/shore/wetness/model/shore-wetness",`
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
`,tc,tD,tH.f,tG.f,tW.f,tq),t$=eG.$*tp.G,tU=.15*tp.G,tK=(e,[t,r],a,l,n=1)=>({...a,roll:0,scale:n,eye:[t,tY(e,t,r,l,0,n),r],strode:0,paces:0,stroke:0,cues:D});function tY(e,t,r,a,l,n){let s=.025*Math.sin(2*Math.PI*a/2.5)+.035*Math.sin(2*Math.PI*l);return Math.max(e.height(t,r)+t$*n,e.level(t,r,a)+(.14+s)*n)}let tV=(e,[t,,r],a,l=1)=>e.level(t,r,a)+.14*l>e.height(t,r)+t$*l,tZ=e=>e>0?"shallows":.12>-e?"wet-sand":"sand",tX={smooth:F.k,linear:e=>e,in:e=>e*e,out:e=>e*(2-e)},tQ=e=>({x:e("x"),y:e("y"),z:e("z"),yaw:e("yaw"),elevation:e("elevation"),roll:e("roll"),lids:e("lids"),exposure:e("exposure")}),tJ=(e,t)=>tQ(r=>(function(e,t){let[r]=e;if(void 0===r)throw RangeError("A channel needs a key");let[a,l]=r;for(let[r,n,s]of e){if(t<r)return(0,F.h)(l,n,tX[s??"smooth"]((0,F.C)(t,a,r)));[a,l]=[r,n]}return l})(e[r],t));function t0(e,t=[]){return{...tQ(t=>{if(e[0]?.[t]===void 0)throw RangeError(`A track's first beat pins its ${t}`);return e.flatMap(e=>{let r=e[t];return void 0===r?[]:[e.ease?[e.mark,r,e.ease]:[e.mark,r]]})}),runs:Math.max(...e.map(({mark:e})=>e)),cues:t}}let t1=2*Math.PI,t2=(e,t)=>e-t1*Math.round((e-t)/t1),t3=([e,t],[r,a])=>({yaw:Math.atan2(a-t,r-e),far:Math.hypot(r-e,a-t)}),t5=({min:e,max:t})=>[(e[0]+t[0])/2,(e[2]+t[2])/2],t4={lids:1,exposure:1},t6=({eye:[e,t,r],yaw:a,elevation:l,roll:n})=>({x:e,y:t,z:r,yaw:a,elevation:l,roll:n,...t4}),t8=({x:e,y:t,z:r,yaw:a,elevation:l,roll:n})=>({eye:[e,t,r],yaw:a,elevation:l,roll:n});function t7({land:e,wake:t,cube:r}){let{at:a,seaward:l}=t,[n,s]=[Math.cos(l),Math.sin(l)],o=(t,r)=>{let[l,o]=[a[0]+t*n,a[1]+t*s];return{x:l,y:e.height(l,o)+r,z:o}},i=Math.sign(t2(t3([a[0]+ +n,a[1]+ +s],t5(r)).yaw,l)-l)||1,u={...o(0,.13),yaw:l+.3*i,elevation:.03,roll:1.1*i},f={...o(.68,.8),yaw:l,elevation:-.08};return t0([{mark:0,...u,lids:0,exposure:1.5},{mark:.6,lids:0},{mark:1.3,lids:.35},{mark:1.8,lids:0,ease:"in"},{mark:2.4,lids:0,exposure:1.5},{mark:3.4,lids:1},{mark:4.2,...u,exposure:1},{mark:5.6,...o(.18,.44),yaw:l+.15*i,elevation:-.1,roll:.35*i},{mark:7.2,...f,roll:0},{mark:8,...f},{mark:8.9,...o(1.1,1.02),elevation:-.3,ease:"in"},{mark:10.1,...o(1,t$),elevation:-.03,ease:"out"},{mark:10.9,yaw:l,elevation:-.03,roll:0}],[[1.6,{cue:"say",moment:"waking"}],[9.2,{cue:"step",strength:.35}],[9.9,{cue:"step",strength:.4}]])}let{foot:t9,top:re,rungs:rt,wide:rr}=tA,[ra,rl]=t5(tx),rn={land:{height:(e,t)=>tf([e,t]),level:(e,t,r)=>tC([e,t])(r),solids:[tx]},wake:{at:[tM[0],tM[2]],seaward:Math.atan2(tM[2]-rl,tM[0]-ra)+.3},cube:tx,ladder:{foot:t9,top:re,rungs:rt.map(([,e])=>e),solid:{min:[tx.max[0],t9[1],re[2]-rr/2],max:[t9[0],re[1],re[2]+rr/2]}},arrival:[ty.min[0]-.9,ty.min[1]+eG.$*e5.F,ty.min[2]+(ty.max[2]-ty.min[2])*.64]},rs=1-1e-9,ro={east:{x:1n,y:0n,sill:{u:1-1e-9}},west:{x:-1n,y:0n,sill:{u:0}},south:{x:0n,y:1n,sill:{v:1-1e-9}},north:{x:0n,y:-1n,sill:{v:0}}}[e5.R.wall],ri=({x:e,y:t,z:r,yaw:a,elevation:l})=>{let[n,,s]=tb([e,t,r]),o=(0,tm.r)(a);return{n:1,x:0n,y:0n,u:Math.min(rs,(0,F.Y)(n)),v:Math.min(rs,(0,F.Y)(s)),eyeAbove:eG.$,scale:1,yaw:(0,N.M)(o),elevation:l}};function ru(e,{cube:t}){let{x:r,y:a,z:l}=e;return[r,a,l].every((e,r)=>e>(t.min[r]??1/0)&&e<(t.max[r]??-1/0))?ri(e):t8(e)}let rf=e=>({...e,x:0n,y:0n,...ro.sill});var rc=e.i(553479);let rh={n:1,x:0n,y:0n},rd=["left","right"],rm=Math.tan(.52),rp=(e,t,r)=>({roamer:e,scene:t,...r,shot:tJ(t.track,t.playedFor),cues:D,entered:!1}),rg=(e,t,r,a)=>tK(r,[e.x,e.z],(0,E.O)(e,"yaw","elevation"),a,t),rv={asleep:!1,ladderGone:!0,sawCube:!0,gazeHeld:0},rw={cue:"say",moment:"wonder"};function rb({scene:e,roamer:t,ladderGone:r},{land:a,ladder:l},n){let[s,,o]=t.eye,[i,,u]=l.foot;return null===e&&!r&&!tV(a,t.eye,n,t.scale)&&1.6>=Math.hypot(s-i,o-u)}var rx=e.i(394762),ry=e.i(682850),rk=e.i(753656);let rM=e=>(0,rk.v)(rk.I,rk._,e);function rS(e){let t=rM(e);return{thumb:(0,rx.R)(t,4),forefinger:(0,rx.R)(t,0)}}let rO=rS(1),rR=(0,eu.f)((0,ei.Y)(rO.forefinger,rO.thumb),.5),rL=(0,eU.f)((0,eK.f)((0,ei.T)(rO.thumb,rO.forefinger),[0,0,1]));function rA(e){let[t,r]=[0,1];for(let a=0;a<20;a+=1){let a=(t+r)/2,{thumb:l,forefinger:n}=rS(a);Math.hypot(...(0,ei.T)(l,n))>e?t=a:r=a}return r}let rT=[0,.036,-.04],rE=[.045,.032,-.09];function rN({at:e,arm:t,palm:r,wristTurn:a=0,side:l="right"}){let n=(0,eU.f)((0,ei.T)(e,t)),s=(0,ei.v)(r,n);return(0,rc.s)(n,(0,rx.B)(s,n,a),l)}function rz(e,t,r,a,l){let n=rN(e),{at:s,arm:o}=e,i=(0,ei.T)(s,(0,eu.f)((0,rx.q)(n,r),a*rx.g));return(0,rx.A)(i,n,a,l,{...t,sleeve:Math.hypot(...(0,ei.T)(i,o))/(a*rx.g)})}let rI=(e,t,r,a)=>rz(e,rM(t),rR,r,a),rF=e=>(0,eU.f)((0,rx.q)(e,(0,ei.T)(rO.thumb,rO.forefinger)));function r_(e,t,r){let[,a,l]=(0,ei.T)(rO.thumb,rO.forefinger),n=(0,ei.v)(t,e),s=(0,eu.f)((0,eK.f)(e,n),"right"===r?-a:a);return(0,eU.f)((0,ei.Y)((0,eu.f)(n,l),s))}let rG=rA(ry.Z.tall/rx.g);function rD(e,t,r,a){let l=rF(t),n=(0,eu.f)(l,(0,e$.f)(l,a.ahead)>0?-1:1),s=(0,ei.v)(t[0],n);return{centred:(0,ei.Y)(e,(0,eu.f)(s,3.6*r*rx.g)),lengthwise:s,faceward:n}}let rj=({eye:e,ahead:t,right:r,up:a},l)=>n=>(0,ei.Y)(e,(0,eu.f)((0,rx.q)([t,r,a],n),l)),rP=({lengthwise:e,faceward:t})=>[e,t,(0,eK.f)(e,t)];function rC(e,t,r){let a=function(e,t){let[r,a]=[rP(e),rP(t)],l=[0,1,2].map(e=>[r[e],a[e]]),n=0,s=[0,0,0];for(let[e,t]of l)n+=(0,e$.f)(e,t),s=(0,ei.Y)(s,(0,eK.f)(e,t));let o=Math.acos(Math.min(1,Math.max(-1,(n-1)/2)));if(o<1e-6)return null;if(Math.hypot(...s)>1e-6)return{axis:(0,eU.f)(s),angle:o};let[i=s]=l.map(([e,t])=>(0,ei.Y)(e,t)).toSorted((e,t)=>Math.hypot(...t)-Math.hypot(...e));return{axis:(0,eU.f)(i),angle:o}}(e,t),l=e=>{if(null===a)return e;let{axis:t,angle:l}=a,n=(0,eu.f)(t,(0,e$.f)(e,t));return(0,ei.Y)(n,(0,rx.B)((0,ei.T)(e,n),t,l*r))};return{centred:(0,ei.c)(e.centred,t.centred,r),lengthwise:l(e.lengthwise),faceward:l(e.faceward)}}let rW=(e,t)=>0>(0,e$.f)(e.lengthwise,t.lengthwise)?{...e,lengthwise:(0,eu.f)(e.lengthwise,-1)}:e;var rq=e.i(892565);let rH=Math.PI,rB=(e,t)=>Array.from({length:e},(e,r)=>t(r)).flat(),r$=(e,t,[r,a]=[0,0])=>[r+e*Math.cos(t),a+e*Math.sin(t)],rU=([e,t],[r,a])=>[[[e,t],[r,t],[r,a],[e,a]]],rK=(e,t,r)=>[Array.from({length:r},(a,l)=>r$(t,rH/2+2*l*rH/r,e))],rY=(e,t)=>rK(e,t,t>.3?32:t>.1?16:10);function rV([e,t],[r,a],l){let n=l/2/Math.hypot(r-e,a-t),[s,o]=[(a-t)*n,(e-r)*n];return[[[e+s,t+o],[r+s,a+o],[r-s,a-o],[e-s,t-o]]]}function rZ(e,t,r,a=0,l=2*rH){let n=Math.max(3,Math.ceil((l-a)/rH*16)),[s,o]=[t-r/2,t+r/2],i=e=>a+(l-a)*e/n;return rB(n,t=>[[r$(s,i(t),e),r$(o,i(t),e),r$(o,i(t+1),e),r$(s,i(t+1),e)]])}function rX([e,t],[r,a],l){let[n,s]=[r-e,a-t],o=Math.hypot(n,s),i=(r,a)=>{let i=a*l*4*r*(1-r)/o;return[e+n*r+s*i,t+s*r-n*i]},u=Array.from({length:10},(e,t)=>t/10);return[[...u.map(e=>i(e,1)),...u.map(e=>i(1-e,-1))]]}function rQ(e,{at:[t,r]=[0,0],size:a=1,turned:l=0,mirrored:n=!1}){let[s,o]=[Math.cos(l)*a,Math.sin(l)*a];return e.map(e=>e.map(([e,a])=>{let l=n?-e:e;return[t+l*s-a*o,r+l*o+a*s]}))}let rJ=([e,t],r)=>[...rU([-e,t-r],[e,t]),...rU([-e,-t],[e,r-t]),...rU([-e,-t],[r-e,t]),...rU([e-r,-t],[e,t])];function r0(e){let t=0;for(let[r,[a,l]]of e.entries()){let[n,s]=e[(r+1)%e.length]??[a,l];t+=(a*s-n*l)/2}return t}let r1=(e,[t,r])=>e.map(e=>{let a=e;for(let e of[([e])=>t-e,([e])=>t+e,([,e])=>r-e,([,e])=>r+e])a=function(e,t){return e.flatMap((r,a)=>{let l=e[(a+1)%e.length]??r,[n,s]=[t(r),t(l)],o=n>=0?[r]:[];if(n>=0==s>=0)return o;let i=n/(n-s);return[...o,[r[0]+(l[0]-r[0])*i,r[1]+(l[1]-r[1])*i]]})}(a,e);return 0>r0(a)?a.toReversed():a}).filter(e=>r0(e)>1e-5);function r2(e,t){let r=e[Math.floor(t*e.length)];if(void 0===r)throw RangeError(`Not a draw: ${String(t)}`);return r}let r3=(e,t,r)=>t+Math.floor(e*(r-t+1)),r5=[1,-1];function r4(e){let t=r3(e("points"),4,8),r=4===t?.28:.38+.05*(t-5),a=rH/t,l=(e,t)=>{let l=rH/2+2*e*a;return[[[0,0],r$(.98,l),r$(r,l+t*a)]]};return{figure:rB(t,e=>[...l(e,1),...l(e,-1)]),accent:rB(t,e=>l(e,-1)),detail:.4>e("eye")?rY([0,0],.13):[]}}let r6=(e,t,r,a)=>rZ(e,t,.27,r*rH,a*rH),r8=[...r6([0,-.42],.4,0,2),...rV([-.4,-.42],[.12,.92],.27)],r7=[[...r6([0,.42],.4,0,1),...r6([0,-.42],.4,1,2),...rV([-.4,-.42],[-.4,.42],.27),...rV([.4,-.42],[.4,.42],.27)],[...rV([.04,-.95],[.04,.95],.27),...rV([.04,.84],[-.32,.5],.27),...rV([-.32,-.84],[.4,-.84],.27)],[...r6([0,.42],.4,-.2,.95),...rV([.34,.2],[-.38,-.8],.27),...rV([-.5,-.83],[.5,-.83],.27)],[...r6([0,.42],.38,-.5,.9),...r6([0,-.4],.42,-.9,.5)],[...rV([.2,-.95],[.2,.95],.27),...rV([.18,.9],[-.46,-.3],.27),...rV([-.56,-.34],[.54,-.34],.27)],[...r6([-.04,-.36],.44,-.85,.65),...rV([-.32,.02],[-.26,.92],.27),...rV([-.38,.81],[.42,.81],.27)],r8,[...rV([-.46,.81],[.5,.81],.27),...rV([.38,.78],[-.16,-.95],.27)],[...r6([0,.44],.36,0,2),...r6([0,-.41],.43,0,2)],rQ(r8,{turned:rH})],r9=[function(e){let t=2*r3(e("beams"),4,9),r=2*rH/t;return{figure:rY([0,0],.5),accent:rB(t,e=>[[r$(.56,(e-.38)*r),r$(e%2==0?.98:.78,e*r),r$(.56,(e+.38)*r)]]),detail:.6>e("face")?[...rY([-.18,.1],.06),...rY([.18,.1],.06),...rZ([0,.02],.26,.055,1.15*rH,1.85*rH)]:rZ([0,0],.36,.06)}},r4,function(e){let t=.1+.3*e("thin"),r=.9*Math.cos(rH-2.1),a=(e,t)=>{let[a,l]=r$(.9,rH-2.1+4.2*e);return[r+(a-r)*t,l]};return{figure:rB(16,e=>{let[r,l]=[e/16,(e+1)/16];return[[a(r,1),a(l,1),a(l,t),a(r,t)]]}),accent:rQ(r4(e).figure,{at:[.5,.06],size:.36}),detail:[...rY([-.6,.26],.05),...rZ([-.72,-.12],.18,.05,1.5*rH,1.95*rH)]}},function(e){let t=.42+.16*e("fat");return{figure:[...rX([-.95,0],[.6,0],t),[[.4,0],[.8,0],[.98,.46]],[[.4,0],[.98,-.46],[.8,0]]],accent:[[[-.4,.86*t],[.16,.72*t],[.22,t+.28]],[[-.2,-(.9*t)],[.1,-t-.24],[.14,-(.72*t)]]],detail:[...rY([-.64,.1],.07),...rB(r3(e("scales"),2,4),e=>rZ([-.8+.2*e,0],.4,.045,-.5,.5))]}},function(e){let t=.5+.45*e("lift");return{figure:[...rX([-.72,.14],[.5,-.16],.27),...rY([-.58,.24],.2),[[.24,-.14],[.98,-.36],[.92,0]],[[-.34,.1],[.3,0],[.44,t]]],accent:[[[-.2,-.02],[.24,-.1],[.66,.6*t]],[[-.74,.32],[-1,.2],[-.74,.16]]],detail:[...rY([-.62,.28],.045),...rV([.5,-.14],[.86,-.18],.04),...rV([.5,-.2],[.86,-.27],.04)]}},function(e){let t=.09+.05*e("eyes");return{figure:[...rY([0,-.08],.7),...r5.flatMap(e=>[[[.18*e,.5],[.66*e,.2],[.64*e,.98]]])],accent:r5.flatMap(e=>[...rX([.1*e,0],[.5*e,.12],t),[[.36*e,.55],[.58*e,.42],[.57*e,.8]]]),detail:[...r5.flatMap(e=>[...rX([.3*e,-.05],[.3*e,.17],.035),...rB(3,t=>rV([.2*e,-.3-.05*t],[.62*e,-.18-.14*t],.03)),...rV([0,-.34],[.14*e,-.5],.04)]),[[-.09,-.2],[0,-.34],[.09,-.2]]]}},function(e){let t=(e,t)=>[...rU([e-.095,-.1],[e+.095,t]),...rY([e,t],.095)],r=.6>e("palm")?{accent:rX([-.32,-.28],[.32,-.28],.17),detail:rY([0,-.28],.1)}:{detail:[...rZ([-.42,-.3],.46,.045,-.5,.62),...rV([-.3,-.12],[.24,-.06],.045)]};return{figure:[...rU([-.42,-.64],[.42,0]),...t(-.325,.56),...t(-.108,.8),...t(.108,.74),...t(.325,.46),...rV([.28,-.5],[.72,.02],.2),...rY([.72,.02],.1)],accent:[...rU([-.52,-.96],[.52,-.68]),...r.accent??[]],detail:r.detail??[]}},function(e){let t=r3(e("lashes"),5,9);return{figure:[...rX([-.98,-.1],[.98,-.1],.5),...rB(t,e=>{let r=rH*(.2+.6*e/(t-1)),[a,l]=[Math.cos(r),Math.sin(r)];return rV([.72*a,.02+.5*l],[1.02*a,.04+.86*l],.06)})],accent:rY([0,-.1],.38),detail:[...rY([0,-.1],.18),...rZ([0,-.1],.4,.045)]}},function(e){let t=r3(e("tiers"),2,4),r=e=>-.55+1.05*e/t;return{figure:[...rU([-.09,-.95],[.09,-.5]),...rB(t,e=>{let a=.74*(1-e/(t+1));return[[[-a,r(e)],[a,r(e)],[0,r(e)+1.05/t+.4]]]})],accent:rB(t,e=>[...rY([.2-.05*e,r(e)+.14],.075),...rY([-.26+.05*e,r(e)+.12],.075)]),detail:rB(t,e=>rV([-.1,r(e)+.24],[.08,r(e)+.3],.04))}},function(e){let t=r3(e("petals"),5,9),r=e=>rB(t,r=>rQ(e,{turned:rH*(.5+2*r/t)}));return{figure:r(rX([.14,0],[.98,0],1.45/t)),accent:rY([0,0],.27),detail:[...r(rV([.36,0],[.7,0],.045)),...rB(6,e=>rY(r$(.15,rH*e/3),.035))]}},function(e){let t=r3(e("masts"),1,3),r=e=>1===t?0:-.5+e/(t-1),a=1===t?.62:2===t?.4:.23,l=e=>3===t&&1!==e?.6:.8,n=e=>a*(.92-.45*Math.max(e,0)),s=(e,t,a)=>[[[r(e)-n(t),t],[r(e)+n(t),t],[r(e)+n(a),a],[r(e)-n(a),a]]];return{figure:[[[-.72,-.72],[.62,-.72],[.94,-.3],[-.94,-.3]],...rB(t,e=>[...rV([r(e),-.3],[r(e),l(e)+.14],.05),...s(e,-.2,.2),...s(e,.27,l(e))])],accent:[...rB(t,e=>[[[r(e),l(e)+.02],[r(e)+.3,l(e)+.1],[r(e),l(e)+.18]]]),...rU([-.86,-.48],[.8,-.4])],detail:rB(5,e=>rY([-.56+.27*e,-.58],.045))}},function(e){let t=r3(e("stripes"),2,4),r=(e,t)=>{let[r,a]=[e=>.38-.16*e,e=>-.95+1.25*e];return[[[-r(e),a(e)],[r(e),a(e)],[r(t),a(t)],[-r(t),a(t)]]]},a=[[[.24,.52],[.98,.3],[.98,.76]]];return{figure:[...r(0,1),...rU([-.32,.3],[.32,.38]),...rU([-.16,.38],[.16,.66]),[[-.26,.66],[.26,.66],[0,.98]]],accent:[...rB(t,e=>r((2*e+1)/(2*t),(e+1)/t)),...a,...rQ(a,{mirrored:!0})],detail:[...rU([-.08,.42],[.08,.6]),...rU([-.09,-.95],[.09,-.72])]}},function(e){let t=r3(e("lobes"),1,4);return{figure:[...1===t?rZ([-.62,0],.27,.15):rB(t,e=>rZ(r$(.19,rH*(.5+2*e/t),[-.6,0]),.17,.11)),...rU([-.36,-.08],[.96,.08]),...rB(r3(e("teeth"),2,4),e=>rU([.82-.17*e,-.38+e%2*.1],[.93-.17*e,0]))],accent:[...rU([-.3,-.15],[-.21,.15]),...rU([-.13,-.13],[-.06,.13])],detail:rU([0,-.02],[.88,.02])}},function(e){let t=r3(e("spikes"),3,5),r=e=>2*e/(t-1)-1,a=e=>[.84*r(e),.4+.28*(1-Math.abs(r(e)))];return{figure:[...rU([-.72,-.7],[.72,-.2]),...rB(t,e=>[[[Math.max(-.72,.7*r(e)-.32),-.2],[Math.min(.72,.7*r(e)+.32),-.2],a(e)]])],accent:[...rB(t,e=>rY(a(e),.12)),...rU([-.72,-.4],[.72,-.32])],detail:rB(t,e=>rK([.56*r(e),-.55],.09,4))}},function(e){let t=.3+.14*e("stock"),r=[[[.5,-.3],[.92,-.42],[.78,.08]]];return{figure:[...rZ([0,.74],.15,.09),...rU([-.07,-.82],[.07,.6]),...rZ([0,-.16],.68,.15,1.08*rH,1.92*rH),...r,...rQ(r,{mirrored:!0})],accent:rU([-t,.3],[t,.43]),detail:rU([-.02,-.72],[.02,.22])}},function(e){let t=.3*(e("lean")-.5),r=(e,r,a,l)=>{let n=(e,n)=>[e*r*(1-n+.14*n*(1-n)*4)+t*n,a+(l-a)*n];return[[[0,e],n(1,0),n(1,.5),[t,l],n(-1,.5),n(-1,0)]]};return{figure:[...r(-.4,.46,.08,.98),...rU([-.07,-.98],[.07,-.3])],accent:r(-.32,.3,0,.56),detail:r(-.24,.13,-.06,.2)}},function(e){let t=2*r3(e("nails"),2,4),[r,a]=[.7*rH,2.3*rH];return{figure:rZ([0,.06],.7,.34,r,a),accent:rQ(r4(e).figure,{at:[0,.06],size:.36}),detail:rB(t,e=>rY(r$(.7,r+(a-r)*(e+.5)/t,[0,.06]),.06))}},function(e){let[t,r]=[.84,.46],a=[[[0,-r],[t,0],[0,r],[-t,0]]],l=[[[.03,-.06],[.03,-.96],[t,-r-.02],[t,r-.08]]];return{figure:[...rQ(a,{at:[0,r]}),...rQ(l,{mirrored:!0})],accent:l,detail:[...rQ(a,{at:[0,r],size:.24+.14*e("hole")}),...rX([-.44,-.42],[-.44,-.14],.05)]}}],ae=({figure:e,accent:t,detail:r},a)=>({figure:a(e),accent:a(t),detail:a(r)}),at=e=>({figure:e.flatMap(({figure:e})=>e),accent:e.flatMap(({accent:e})=>e),detail:e.flatMap(({detail:e})=>e)}),ar=(e,[,t])=>ae(e,e=>rQ(e,{size:.94*t})),aa=(e,[t,r],a)=>{let l=.5>a("mark")?rY([0,0],.11):rK([0,0],.17,4),n=Math.min(t-.2,1.24),s=r3(a("marks"),1,3),o=Array.from({length:s},(e,t)=>(t-(s-1)/2)*.38*r).flatMap(e=>[[n,e],[-n,e]]),{accent:i,...u}=ar(e,[t,r]);return{...u,accent:[...i,...o.flatMap(e=>rQ(l,{at:e}))]}},al=(e,[t,r],a)=>{let l,n=r3(a("number"),1,99),s=Math.min(.94*r,.46*t),[o,i]=[.5>a("side")?1:-1,String(n).length],u=Math.min(.8*r,.44*t/(.6*i)),f=ae(e,e=>rQ(e,{at:[-o*t*.48,0],size:s}));return{...f,figure:[...f.figure,...rQ((l=Array.from(String(n),Number)).flatMap((e,t)=>rQ(r7[e]??[],{at:[(t-(l.length-1)/2)*1.2,0]})),{at:[o*t*.48,0],size:u})]}},an=[ar,ar,aa,aa,(e,[t,r])=>{let a=Math.min(.94*r,.47*t);return at([!1,!0].map(r=>ae(e,e=>rQ(e,{at:[(r?1:-1)*t*.5,0],size:a,mirrored:r}))))},(e,[t,r])=>{let a=Math.min(.94*r,.31*t);return at([-1,0,1].map(r=>ae(e,e=>rQ(e,{at:[r*t*.65,0],size:0===r?1.15*a:a}))))},al,al],as=(e,t)=>rB(t,r=>[[e,r$(4,2*r*rH/t,e),r$(4,(2*r+1)*rH/t,e)]]),ao=(e,t,r)=>rB(e*t,e=>r(Math.floor(e/t),e%t)),ai=[()=>[],e=>as([0,0],r3(e("beams"),8,20)),(e,[,t])=>[...as([0,-t],2*r3(e("beams"),7,13)),...rY([0,-t],.5*t)],(e,[t])=>{let r=r3(e("count"),4,8),[a,l]=[t/r,.5>e("lean")?0:.7];return rB(2*r,e=>{let r=-2*t+2*e*a;return[[[r-l,-1],[r+a-l,-1],[r+a+l,1],[r+l,1]]]})},(e,[t,r])=>{let a=r3(e("count"),2,5),l=2*r/(2*a+1);return rB(a,e=>{let a=-r+(2*e+1)*l;return rU([-t,a],[t,a+l])})},(e,[t,r])=>{let a=2*r3(e("count"),2,3),l=2*r/a,n=Math.ceil(2*t/l);return ao(a,n,(e,t)=>{if((e+t)%2==1)return[];let[a,s]=[(t-n/2)*l,-r+e*l];return rU([a,s],[a+l,s+l])})},(e,[,t])=>rY([0,0],t*(.84+.12*e("wide"))),(e,[t])=>{let r=r3(e("count"),3,5),a=t/r/2;return[...rY([0,0],a),...rB(r,e=>rZ([0,0],(2*e+2.5)*a,a))]},(e,[t,r])=>.5>e("way")?rU([-t,-r],[t,0]):[[[-t,-r],[t,-r],[t,r]]],(e,[t,r])=>[[[0,-r],[t,0],[0,r],[-t,0]]],(e,[t,r])=>{let a=r3(e("count"),4,6),l=2*r/a,n=Math.ceil(2*t/l);return ao(a,n,(e,t)=>rY([(t-(n-1)/2+e%2/2-.25)*l,-r+(e+.5)*l],.26*l))},(e,[t,r])=>{let[a,l]=[.24,r3(e("rows"),2,5)],n=Math.ceil(t/a)+1;return ao(l,n,(e,t)=>rZ([(2*t-n+1+e%2)*a,-r+.27*e],a,.09,0,rH))}],au=([e,t],r)=>[e-r,t-r];function af([e,t],r,a){return[0,1,2,3].flatMap(l=>{var n;let s,[o,i]=l%2==0?[e,t]:[t,e];return n=l*Math.PI/2,rB(s=Math.round(2*o/r),e=>rQ(rQ(a,{at:[-o+(e+.5)*2*o/s,-i]}),{turned:n}))})}let ac=([e,t],r)=>[1,-1].flatMap(a=>[1,-1].flatMap(l=>rQ(r,{at:[a*e,l*t]}))),ah=[{margin:0,roundBy:0,round:()=>[]},{margin:.09,roundBy:0,round:()=>[]},{margin:.07,roundBy:.12,round:e=>rJ(au(e,.05),.045)},{margin:.06,roundBy:.17,round:e=>[...rJ(au(e,.04),.06),...rJ(au(e,.13),.025)]},{margin:.06,roundBy:.15,round:e=>af(au(e,.09),.14,rY([0,0],.045))},{margin:.05,roundBy:.16,round:e=>af(e,.17,[[[-.085,0],[.085,0],[0,.14]]])},{margin:.07,roundBy:.14,round:e=>af(e,.22,rU([-.055,0],[.055,.11]))},{margin:.08,roundBy:.1,round:e=>[...rJ(e,.04),...ac(e,rY([0,0],.24))]},{margin:.06,roundBy:.14,round:e=>[...rJ(au(e,.07),.035),...ac(au(e,.09),[[[.13,0],[0,.13],[-.13,0],[0,-.13]]])]}],ad=[0xe8d6a4,0xf0e6c8,0xe2cb94,0xebdccc,0xd6ddcc,0xecd3b0],am=[0xb02218,1586784,1987128,4859926,2368032,9049130,1333856,5645392,2902176,0xa84010],ap=[0xf2b220,0xea7c24,8173768,0xe89c94,0xb4ba38,0xf0cc58],ag=[({paper:e,deep:t,other:r,bright:a})=>({ground:t,under:r,figure:e,accent:a,detail:t}),({paper:e,deep:t,other:r,bright:a})=>({ground:a,under:e,figure:t,accent:r,detail:e}),({paper:e,deep:t,other:r,bright:a})=>({ground:e,under:a,figure:t,accent:r,detail:e}),({paper:e,deep:t,other:r,bright:a})=>({ground:t,under:r,figure:a,accent:e,detail:t})],av=[{part:"top",from:[0,.8],to:[.62,1]},{part:"waist",from:[0,.4],to:[.527,.6]},{part:"foot",from:[0,0],to:[.62,.2]},{part:"side",from:[.42,0],to:[.62,1]}],aw=J.F.uniform(0,1),ab=J.F.struct({matchbox:J.F.over(J.F.key({n:J.F.int,x:J.F.big,y:J.F.big}),J.F.over({segments:e=>e},aw))}),ax=[rq.f,1],ay=(e,t)=>r=>e(`${t}/${r}`);e.i(914394);var ak=e.i(887398),aM=e.i(937343),aS=e.i(429256);let aO=([e,t],[r,a])=>Math.atan2(a-t,r-e),aR=(e,t)=>Math.abs((0,N.D)(t-e));function aL(e){let t=(0,aS.Q)(e,aM.O),[r,,a]=(0,ak.a)(t);return{shape:t.flatMap(e=>{let t,r,a,l,n;return t=function(e){let t=[];for(let[r,a]of e.entries()){let[l,n]=[t.at(-1),e[r+1]];(void 0===l||void 0===n||aR(aO(l,a),aO(a,n))>=.2)&&t.push(a)}return t}(e),r=(0,ak.i)(e),a=t.length-1,l=e=>{let l=t[r&&0===e?a-1:e-1],[n,s]=[t[e],t[r&&e===a?1:e+1]];return void 0===l||void 0===n||void 0===s?null:aR(aO(l,n),aO(n,s))},n=e=>{let t=l(e);return null===t?.09:t>1.7?0:.09*Math.tan(t/2)},t.flatMap((e,r)=>{let a=(l(r)??0)>1.7?rY(e,.09):[],s=t[r-1];if(void 0===s)return a;let o=aO(s,e);return[...a,...rV(r$(-n(r-1),o,s),r$(n(r),o,e),.18)]})}),left:r,right:a}}let aA=[rq.f-.05,.95],aT=(b=[0,.42],r=Array.from({length:7},(e,t)=>({top:2*.5**t-1,foot:2*.5**(t+1)-1})),{side:(a=e=>rQ(e,{at:b,size:.4}))(rU([-1,-1],[1,1])),floors:a(r.filter((e,t)=>t%2==1).flatMap(({top:e,foot:t})=>rU([-1,t],[1,e]))),lines:a([...r.flatMap(({top:e,foot:t})=>{let r=Math.min(.052,.3*(e-t));return rU([-1,t],[1,t+r])}),...rU([-1,-1],[1,-.984375])])}),aE={paper:0xf6eacc,prints:[{paint:0xe6b45e,patches:rU([-aA[0],-aA[1]],aA)},{paint:790293,patches:[...rJ([aA[0]-.04,aA[1]-.04],.025),...aT.side,...function(e){let{shape:t,left:r,right:a}=aL(e);return rQ(t,{at:[-.38*(r+a)/2,-.28-.19],size:.38})}("Welcome"),...function(e,[t,r]){let{shape:a,left:l,right:n}=aL(e),s=l-.55;return rQ([...rV([s-1.1,.5],[s,.5],.18),...a].map(e=>e.map(([e,t])=>[e+.22*(t-.5),t])),{at:[t-.1*n,r-.05],size:.1})}("your friends at Cubeworks",[1.18,-.66])]},{paint:3422789,patches:aT.floors},{paint:0x9ad8ff,patches:aT.lines}]},aN=function(e){let{matchbox:t}=(0,J.P)(ab,(0,Q.D)(e));return(e,r,a)=>{let l=t.at({n:e,x:r,y:a});return function(e){var t,r,a;let l,n,s,o,i=r2(ad,e("paper")),u=(t=ay(e,"inks"),n=(l=r3(t("deep"),0,am.length-1))+r3(t("other"),1,am.length-1),r2(ag,t("scheme"))({paper:i,deep:am[l]??am[0],other:am[n%am.length]??am[0],bright:r2(ap,t("bright"))})),{margin:f,roundBy:c,round:h}=r2(ah,e("frame")),[d,m]=[rq.f-f,1-f],p=[d,m],{strip:g,letters:v,left:w,shift:b}=function(e,[t,r]){var a;let l,n,s,o;if(e("has")>.55)return{strip:[],letters:[],left:[t,r],shift:0};let i=.24+.08*e("high"),u=.7>e("side")?-1:1,f=u*(r-i/2);return{strip:rU([-t,f-i/2],[t,f+i/2]),letters:(s=Math.round((n=Math.max(3,Math.round(Math.floor((2*t-.2)/(l=.86*(a=.58*i)))*(.6+.4*e("long")))))*(.3+.4*e("space"))),o=(-n*l+.24*a)/2,Array.from({length:n},(e,t)=>t).flatMap(t=>{if(t===s&&n>5)return[];let r=(e,r)=>[o+t*l+e*a,f+(r-.5)*a],i=av.filter(({part:r})=>.55>e(`${r}/${String(t)}`));return[...rU(r(0,0),r(.2,1)),...i.flatMap(({from:[e,t],to:[a,l]})=>rU(r(e,t),r(a,l)))]})),left:[t,r-i/2],shift:-u*i/2}}(ay(e,"caption"),[d-c,m-c]),x=(r=ay(e,"picture"),s=r2(r9,r("emblem"))(r),o=.5>r("facing")?s:ae(s,e=>rQ(e,{mirrored:!0})),r2(an,r("layout"))(o,w,r)),y=r2(ai,e("backdrop")),k=e=>rQ(e,{at:[0,b]}),M=(t,r,a=ax)=>{let l=r=>(2*e(`${t}/${r}`)-1)*.028,n=r1(rQ(r,{at:[l("along"),l("up")]}),a);return{paint:u[t],patches:n}};return{paper:i,prints:[{paint:u.ground,patches:rU([-d,-m],p)},M("under",y(ay(e,"across"),p),p),M("figure",[...h(p),...g,...k(x.figure)]),M("accent",k(x.accent)),M("detail",[...v,...k(x.detail)]),{paint:i,patches:r1(Array.from({length:r3((a=ay(e,"worn"))("count")**2,0,7)},(e,t)=>ay(a,String(t))).flatMap(e=>{let t=.4>e("end"),r=(2*e("along")-1)*rq.f,a=t?[Math.sign(r)*rq.f,2*e("up")-1]:[r,.5>e("up")?-1:1],l=.04+.09*e("long"),n=(t?Math.PI/2:0)+.3*(e("turn")-.5);return rV(r$(-l,n,a),r$(l,n,a),.02+.03*e("wide"))}),ax)}].filter(({patches:e})=>e.length>0)}}(e=>l.at(e))}}(T.H.seed),az=new Map;function aI(e){let{n:t,x:r,y:a}=(0,Z.T)(e),l=az.get(e)??aN(t,r,a);return az.set(e,l),l}let aF={ahead:.046,right:0,up:-.002},a_=.65*ry.Z.long,aG=[.03,-.045,-.07],aD={left:.42*ry.Z.long,down:.3*ry.Z.wide};var aj=e.i(427651);let aP=[{tipLean:.02,bellyLean:0,tallBy:1,spreads:.25},{tipLean:-.16,bellyLean:.05,tallBy:.88,spreads:.29},{tipLean:.1,bellyLean:-.05,tallBy:1.12,spreads:.22},{tipLean:.22,bellyLean:.02,tallBy:.94,spreads:.27},{tipLean:-.06,bellyLean:.03,tallBy:1.06,spreads:.24}],aC=[{paint:0xd82c08,size:1},{paint:0xff8a10,size:.72},{paint:0xffe070,size:.42}],aW=[0,.3,.1,.4,.15,.35,0],aq=4*rx.g;function aH(e,t,{facing:{right:r,up:a,ahead:l},room:n},s,o){let i=l=>{let[n,s]=t[l]??[0,0];return(0,ei.Y)(e,(0,ei.Y)((0,eu.f)(r,n),(0,eu.f)(a,s)))};return{corners:[i(0),i(1),i(2),i(3)],normal:(0,eu.f)(l,-1),room:n,surface:o,paint:s}}let aB=e=>aP[Math.floor(9*e)%aP.length]??aP[0];function a$({caughtFor:e,burnt:t},r){let a=1.1*((0,j.y)(e,0,.08)-(0,j.y)(e,.2,.5)),l=(0,j.y)(t,.77,1),n=(1+a)*(1-.4*l)*(1-(aW[Math.floor(9*e)%aW.length]??0)*l);return{reaches:4*rx.g*n*r,bright:(.4+.6*aB(e).tallBy)*n}}function aU(e,t,r,a){let l=aB(r);return aC.map(({paint:r,size:n},s)=>{let o=t*n*l.tallBy,i=t*n*l.spreads,u=l.bellyLean*o;return aH((0,ei.Y)(e,(0,eu.f)(a.facing.ahead,-.03*t*s)),[[0,-.06*o],[u+i,.36*o],[l.tipLean*o,o],[u-i,.3*o]],a,r,"flame")})}let aK=[[[.9,.3],[.35,.95],[-.4,.55]],[[.55,.7],[1.1,-.2],[0,.6]],[[.2,.75],[.8,.6],[.7,-.45]]];function aY(e,t,r,a=1/0){let l=Math.floor(9*t),n=[];for(let t=0;t<=l;t+=2){let s=(l-t)/9,o=t/9;if(s>=1.1||o>a)continue;let{over:i,plume:u}=e(o),f=u*(.1+.16*s)*(1-s/1.1),c=(t/2+l)%2==0?.08:-.08;n.push(aH((0,ei.Y)(i,(0,ei.Y)((0,eu.f)(r.facing.right,c*u),(0,eu.f)(r.facing.up,(.15+1.5*s)*u))),[[0,-f],[.8*f,0],[0,1.3*f],[-(.8*f),0]],r,9211024,"paper"))}return n}let aV=[.074,-.014,-.026],aZ=[.074,.013,-.004],aX=[-.014,-.012,.01],aQ=[-.6,-.25,.8],aJ=[.03,.02,-.006],a0=[.85,.4,.1];function a1(e,t,r,a=1/0){let{scale:l}=e,n=l*rx.g,s=eY(e),o=rj(s,l),i=t?.act==="lighting"?ez(t):0,{state:u,caughtFor:f,handsUp:c,viewing:h}=r,{poise:d,drawn:m}=function(e){if(ek(e))return{poise:0,drawn:0};let{state:t,stateFor:r}=e;return"struck"!==t?{poise:1,drawn:1}:{poise:(0,F.C)(r,0,.25),drawn:(0,F.C)(r,.25,.45)}}(r),[p,g]=[(0,j.y)(c,0,1),(0,j.y)(d,0,1)],v=!ek(r)&&"struck"!==u,w=p*(1-(0,j.y)(f,.35,.85)),b=([e,t,r],a)=>o([e,t,r-(1-a)*.1-(v?0:(1-g)*.012)]),x={at:b(aV,w),arm:o([.04,-.04,-.09]),palm:s.right,side:"left"},y=rD(x.at,rN(x),l,s),k=(0,eK.f)(y.lengthwise,y.faceward),M=(0,eu.f)(k,0>(0,e$.f)(k,s.right)?-1:1),S=(0,j.y)(f,.05,.35),O=(ry.Z.wide+aj.O.head)/2*l,R=(0,ei.Y)(y.centred,(0,ei.Y)((0,eu.f)(M,O+.005*!v*(1-g)*l),(0,eu.f)(y.lengthwise,(-2.8+6*m)*n))),L=b(aZ,p),A=(0,ei.c)((0,ei.c)(R,L,S),t?.act==="lighting"?t.to:L,i),T=(0,eU.f)((0,ei.Y)((0,eu.f)(s.up,.6+.4*S),(0,eu.f)(s.right,S-1))),E=(aj.O.long-.0032)*l,{cocked:N,snapped:z}=function({flickedFor:e}){let t=e??0;return{cocked:(0,F.C)(t,0,.16),snapped:(0,F.C)(t,.16,.25)}}(r),I=e=>(0,rx.q)([s.ahead,s.right,s.up],e),_=(e,t,r)=>(0,ei.c)((0,ei.c)(e,t,(0,j.y)(N,0,1)),r,z),G=(0,eU.f)(_(T,I(aQ),I(a0))),D=(0,ei.T)(A,(0,eu.f)(T,E)),P=.1*eb(h),C=(0,ei.Y)(D,(0,eu.f)((0,ei.T)(_([0,0,0],I(aX),I(aJ)),(0,eu.f)(s.up,P)),l)),W=(0,ei.Y)(C,(0,eu.f)(G,E)),q={at:C,arm:(0,ei.c)(o([.035,.05,-.085]),o(rT),i),palm:(0,ei.c)((0,eu.f)(s.right,-1),[0,-1,0],.5*i)},H=(0,ei.v)(G,rF(rN(q))),B={coming:x,at:y},$=null===h?B:function({coming:e,at:t},r,a,l,n){let s=eb(r),o=rj(a,l),{ahead:i,right:u,up:f}=aF,c=o([Math.max(i,a_/n),u,f]),h=.28*Math.sin(2*Math.PI*r.viewedFor/2.9),d=(0,eU.f)((0,ei.Y)((0,eU.f)((0,ei.T)(a.eye,c)),(0,eu.f)(a.up,h))),m=(0,ei.v)(a.right,d),p=(0,eK.f)(d,m),g=(0,ei.Y)(c,(0,eu.f)((0,ei.Y)((0,eu.f)(m,aD.left),(0,eu.f)(p,aD.down)),-l)),v={centred:c,lengthwise:m,faceward:d};return{coming:{...e,at:(0,ei.c)(e.at,g,s),arm:(0,ei.c)(e.arm,o(aG),s)},at:rC(rW(t,v),v,s)}}(B,h,s,l,a);return{box:w>0?$:null,head:W,match:{tail:(0,ei.T)(W,(0,eu.f)(H,aj.O.long*l)),pointing:H},coming:{...q,at:(0,ei.T)(W,(0,eu.f)(H,E))},drawn:"struck"===u?m:0}}function a2({from:e,was:t,landing:r,plunging:a}){let{scale:l}=e,{match:n}=a1(e,null,t),s=(0,ei.Y)(n.tail,(0,eu.f)(n.pointing,aj.O.long/2*l)),o=aj.O.head/2*2.2*l,i=[r.u,o,r.v],u=(0,eU.f)([i[0]-s[0],0,i[2]-s[2]]),f=(0,eK.f)(u,ei.w),[c,h]=[(0,e$.f)(n.pointing,u),n.pointing[1]],d=(0,e$.f)(n.pointing,f),m=Math.hypot(c,h),p=Math.atan2(h,c),g=Math.PI*Math.round(p/Math.PI-3);return e=>{let{crossed:t,hopped:r}=e,n=(({crossed:e})=>Math.min(1,e))(e),c=l*(0,F.h)(1,2.2,n),h=aj.O.long/2*c,v=.92*t+.08*r,w=(0,F.h)(p,g,v),b=1.1*v,[x,y]=[Math.cos(b),Math.sin(b)],k=m*Math.cos(w),M=(0,ei.Y)((0,eu.f)(ei.w,m*Math.sin(w)),(0,ei.Y)((0,eu.f)(u,k*x-d*y),(0,eu.f)(f,k*y+d*x))),S=(0,F.h)(s[1],o,t)+.34*l*t*(1-t)+.056*l*r*(1-r),O=[(0,F.h)(s[0],i[0],n),a?S:Math.max(S,o+h*Math.abs(M[1])),(0,F.h)(s[2],i[2],n)];return{match:{tail:(0,ei.T)(O,(0,eu.f)(M,h)),pointing:M},drawnAt:c}}}function a3(e){let{was:t,thrownFor:r}=e,a=e3(e);if("lit"!==t.state||a.downFor>=0)return null;let{match:l,drawnAt:n}=a2(e)(a),s=t.caughtFor+r,o=1-.4*(({crossed:e})=>Math.min(1,e))(a),{reaches:i,bright:u}=a$({...t,caughtFor:s},n);return{foot:(0,aj.g)(l,n,t.burnt),reaches:i*o,bright:u*o,caughtFor:s}}let a5=[.045,.045,-.12],a4=([e,t,r])=>[e,-t,r],a6=a4(rE);var a8=e.i(128538),a7=e.i(628829);let a9=.29*G.P.long,le=G.P.wide/2-.003,lt=(e,t)=>Math.min(e,Math.max(-e,t)),lr=e=>-a9*Math.cos(2*Math.PI*e);function la({centred:e,lengthwise:t,faceward:r},a,l,n){let s=(0,rx.B)(t,r,("right"===a?-1:1)*Math.PI/2),o=(0,ei.Y)((0,eu.f)(s,le),(0,eu.f)(t,lr(l)));return(0,ei.Y)(e,(0,eu.f)(o,n))}let ll=[.07,.004,-.012],ln=[.05,-.1,-.05],ls=()=>[0,-1,0];function lo(e,t,r,a){let l=r/2-a;return{takenBy:({centred:e,lengthwise:t})=>(0,ei.T)(e,(0,eu.f)(t,l)),raisedTo:ll,palms:[ls,()=>(0,eu.f)(e.right,-1)],inPinch:(r,a)=>{let n=(0,ei.v)(e.up,rF(a));return{centred:(0,ei.Y)(r,(0,eu.f)(n,l*t)),lengthwise:n,faceward:(0,ei.v)((0,eu.f)(e.ahead,-1),n)}},isAlike:!1}}let li=[.24,.4],lu=[.05,-.09,-.05];var lf=e.i(887305);let lc={down:{pill:[.05,.03,-.11],raised:!1},shelf:{pill:null,raised:!1},eyes:{pill:[.062,.006,-.014],raised:!0},mouth:{pill:[.012,0,-.026],raised:!0}};function lh(e,t,r,a){let l=rj(t,a),{pill:n,raised:s}=lc[e];return{pill:null===n?r:l(n),arm:l(s?rE:rT),palm:s?(0,eu.f)(t.ahead,-1):[0,-1,0]}}let ld=[.07,.034,-.04],lm=(e,t)=>{let{act:r,found:a}=e;return null===a||r?.act==="taking"||r?.act==="shrinking"?null:function({pose:e,act:t},r,a){var l,n;let s,o,i,{n:u,x:f,y:c,scale:h}=e,d={n:u,x:f,y:c},m=eY(e),p=rj(m,h),g=function({stage:e,foundFor:t,find:r,overFor:a,held:l}){let n={out:1,shut:1,up:0,down:0,helping:0,drawn:0,turned:(0,j.y)(a,0,.5)/2,placed:null===l?0:(0,j.y)(l.heldFor,0,.25)};if("reaching"===e)return{...n,out:(0,j.y)(t,0,.2),shut:(0,j.y)(t,.15,.25)};if("raising"===e||"spread"===e){let a={...n,up:(0,j.y)(t,0,.45)},l=(0,j.y)(t,.1,.45);if("spread"===e)return{...a,helping:l};let s=q(r),{downFrom:o,goneBy:i}=C[s];return{...a,down:(0,j.y)(t,o,i),..."opened"===s&&function(e,t){let{opens:r,shuts:a}=P,l=t?0:(0,j.y)(e,...r.goes)-(0,j.y)(e,...a.comes);return{helping:(0,j.y)(e,...r.comes)-l-(0,j.y)(e,...a.goes),drawn:(0,j.y)(e,...r.moves)-(0,j.y)(e,...a.moves)}}(t,"pen"===r.as),..."read"===s&&{helping:l-(0,j.y)(t,o,o+.2)},..."turned"===s&&{turned:(0,j.y)(t,...W)}}}return"withdrawing"===e?{...n,out:1-(0,j.y)(t,.05,.45),shut:1-(0,j.y)(t,0,.15)}:n}(r),{out:v,shut:w,up:b,down:x,helping:y}=g,{stage:k,told:M,find:S,wasCarried:O}=r,R=function({find:e,held:t},r,a,l,n){return"haunted-sheet"===e.as?function(e,t,r,a,{turned:l,placed:n}){let{ahead:s,right:o,up:i}=e,u=(0,eu.f)(s,-1),f=2*Math.PI*l,[c,h]=[Math.cos(f),Math.sin(f)],d=Math.max(.062,(G.P.wide/2+.012)/r),m=(0,ei.c)([d,0,0],a??[d,0,0],n),[p,g]=[lr(l)*h,lr(l)*c];return{takenBy:({centred:e,lengthwise:t,faceward:r},a)=>{let l=(0,ei.T)(a,e),n=(0,rx.B)(t,r,-Math.PI/2),[s,o]=[lt(le,(0,e$.f)(l,n)),lt(G.P.long/2-.003,(0,e$.f)(l,t))],i=(0,ei.Y)((0,eu.f)(n,s),(0,eu.f)(t,o));return(0,ei.Y)(e,i)},raisedTo:(0,ei.Y)(m,[p,le,g]),grip:1,palms:[e=>r_(e,ei.w,"right"),e=>r_(e,u,"right")],inPinch:e=>{let r=(0,ei.Y)((0,eu.f)(i,c),(0,eu.f)(s,h)),a=(0,ei.Y)((0,eu.f)(o,-le),(0,eu.f)(r,-lr(l)));return{centred:(0,ei.Y)(e,(0,eu.f)(a,t)),lengthwise:r,faceward:(0,ei.Y)((0,eu.f)(u,c),(0,eu.f)(i,h))}},isAlike:!1,quads:()=>[],help:{to:e=>la(e,"left",l,t),palm:e=>r_(e,u,"left"),grip:1,elbow:a6}}}(a,l,n,t?.at??null,r):"pen"===e.as?function(e,t,r){let{long:a,wide:l}=a7.x[e.kind],n=rA(l/rx.g);return{...lo(t,r,a,.22*a),grip:n,quads:({faceward:t,...a},{drawn:l,turned:n},s)=>{let o=2*Math.PI*n,i=(0,rx.B)(t,a.lengthwise,o),u={...a,faceward:i};return(0,a8.A)(u,r,s,e,{drawn:l})},help:{to:({centred:t,lengthwise:l},{drawn:n})=>{let s=(0,a8.p)(e.kind,{drawn:n})??1;return(0,ei.Y)(t,(0,eu.f)(l,(s-.5)*a*r))},palm:()=>t.right,grip:n,elbow:ln}}}(e,a,l):"matches"===e.as?{...lo(a,l,aj.O.long,.0032),grip:1,quads:(e,t,r)=>(0,aj.C)((0,aj.v)(e,l),l,r),help:null}:{takenBy:({centred:e,faceward:t},r)=>{let a=(0,ei.v)((0,ei.T)(r,e),t);return(0,ei.Y)(e,(0,eu.f)(a,3.6*rx.g*.8))},raisedTo:ll,grip:rG,palms:[ls,()=>(0,eu.f)(a.right,-1)],inPinch:(e,t)=>rD(e,t,l,a),isAlike:!0,quads:(t,{drawn:r},a)=>(0,ry.F)(t,l,a,aI((0,Z.h)(e.room)),{drawn:r,holds:e.matches}),help:{to:({centred:e,lengthwise:t},{drawn:r})=>(0,ei.Y)(e,(0,eu.f)(t,ry.Z.long*(.46+.88*r)*l)),palm:()=>(0,eu.f)(a.up,-1),grip:rG,elbow:ln}}}(r,g,m,h,a),L=O?null:function({n:e,x:t,y:r},a){let{room:l,at:n}=a;if(l.n!==e)return null;let[s,o,i]=n;return(0,_.H)({...a,at:[s+Number(l.x-t),o,i+Number(l.y-r)]})}(e,S),A=p(rT),T=p(a5),E=null===L?0:1-(0,j.y)(eh(e,ec(L.centred)).away,...li),N=null===L?T:R.takenBy(L,A),z=(0,ei.c)(p(R.raisedTo),T,x),I=(0,ei.c)((0,ei.c)(T,N,v*E),z,b),F=(0,ei.c)(A,p(rE),b),D=(0,eU.f)((0,ei.T)(I,F)),[H,B]=R.palms,$={at:I,arm:F,palm:(0,ei.c)(H(D),B(D),b)},U=rI($,w*R.grip,h,d);if("done"!==M)return{quads:U,held:null};let K=R.inPinch(I,rN($)),Y="raising"===k?Math.max(b,1-E):0,V=null===L?K:(l={thing:R.isAlike?rW(L,K):L,by:N},n={thing:K,by:I},s=({thing:e,by:t})=>{let r=(0,ei.T)(t,e.centred),[a,l,n]=rP(e);return[(0,e$.f)(r,a),(0,e$.f)(r,l),(0,e$.f)(r,n)]},o=rC(l.thing,n.thing,Y),i=(0,ei.c)(s(l),s(n),Y),{...o,centred:(0,ei.T)(n.by,(0,rx.q)(rP(o),i))}),X=(e,t=0)=>"haunted-sheet"===S.as?{sheet:S,facets:(0,G.T)(e,h,d,(({up:e,down:t,turned:r},a=0)=>.9*(Math.sin(Math.PI*e)+t)+.5*(Math.sin(2*Math.PI*r)+Math.sin(Math.PI*a)))(g,t))}:null;if(t?.act==="pinning"&&"readying"!==t.stage){let e=t.isDone?1:ez(t),{quads:r,seen:a}=function(e,t,r,a,l){let{to:n,faceward:s,isDone:o}=t,i=rj(r,a),u=ez(t),f={centred:n,lengthwise:ei.w,faceward:s},c=rC(e,f,u),h=e=>{let n=t=>i("right"===e?t:a4(t)),h=la(c,e,0,a),d="right"===e?(0,ei.c)(h,(({centred:e,lengthwise:t},r)=>(0,ei.Y)(e,(0,eu.f)(t,r*(G.P.long/2-G.g.down*G.P.wide))))(c,a),function({stage:e,actFor:t,isDone:r}){return"touching"===e?(0,j.y)(t,0,.25):"withdrawing"!==e?0:r?1:1-(0,j.y)(t,0,.25)}(t)):h,m=o?(0,ei.c)(n(a5),d,u):d,p=(0,ei.c)(n(rE),n(rT),u),g=r_((0,eU.f)((0,ei.T)(m,p)),(0,eu.f)(r.ahead,-1),e),v=t=>{let r=(0,eu.f)(s,t);return rI({at:(0,ei.Y)(m,r),arm:(0,ei.Y)(p,r),palm:g,side:e},1,a,l)},w=v(0),b=(({centred:e,faceward:t},r)=>Math.max(0,...r.flatMap(({corners:r})=>r.map(r=>(0,e$.f)((0,ei.T)(e,r),t)))))(f,w);return 0===b?w:v(b)};return{quads:[...h("right"),...h("left")],seen:o?f:c}}(V,t,m,h,d);return{quads:r,held:X(a,e)}}let Q=[...U,...R.quads(V,g,d)],J=X(V),{help:ee}=R;if(null===ee||0===y)return{quads:Q,held:J};let[et,er]=[ee.to(V,g),p(ee.elbow)],ea=(0,ei.c)(p(lu),et,y);return{quads:[...Q,...rI({at:ea,arm:er,palm:ee.palm((0,eU.f)((0,ei.T)(ea,er))),side:"left"},ee.grip,h,d)],held:J}}(e,a,t)},lp=[.01,.055,-.1],lg=[.05,.045,-.11],lv=(0,rx.R)(rk.x,0);var lw=e.i(241860);e.i(172401);var lb=e.i(963741);let lx={runsUnheld:!1,pressedAt:null},ly={KeyW:{axis:"walk",sign:1},KeyS:{axis:"walk",sign:-1},KeyD:{axis:"strafe",sign:1},KeyA:{axis:"strafe",sign:-1},ArrowRight:{axis:"turnKeys",sign:1},ArrowLeft:{axis:"turnKeys",sign:-1},ArrowUp:{axis:"tiltKeys",sign:1},ArrowDown:{axis:"tiltKeys",sign:-1}},lk={KeyE:"use",Space:"fire",KeyV:"view"},lM={y:"yes",n:"no"},lS={KeyY:"yes",KeyN:"no"},lO=/^KeyG KeyO KeyT KeyO (?:Digit|Numpad)(\d) (?:Digit|Numpad)(\d)$/u,lR=/KeyG KeyO KeyT KeyO(?: (?:Digit|Numpad)\d)?$/u,lL=/^(?:Digit|Numpad)([1-9])$/u,lA=new Set(["ShiftLeft","ShiftRight"]);var lT=e.i(375583);let lE={sign:null,finds:[],chest:null,pin:null},lN=({pose:e,match:t},{chest:r})=>null!==r&&null!==t&&(eR(t)||eM(t))&&ed(e,ec(r))?r:null,lz=(e,t)=>lF(e.pose,null===lN(e,t)?t:{...t,finds:[],pin:null}),lI=(e,{u:t,v:r})=>Math.abs((0,N.D)(Math.atan2(r-e.v,t-e.u)-e.yaw));function lF(e,{shelf:t,sign:r,finds:a,pin:l,phone:n=null,isDoor:s}){let o=[],i=(t,r)=>{let a=ec(r);ed(e,a)&&o.push({aim:t,off:lI(e,a)})};null!==t&&i({at:"pill"},(0,X.f)(t).centre);let u=(t,r)=>{null!==r&&(0,lT.Z)(e,r)&&o.push({aim:t,off:lI(e,r.at)})};for(let e of a)i({at:"find",find:e},e.at);for(let t of(null!==n&&i({at:"phone"},n),u({at:"sign"},r),u({at:"pin"},l),void 0===s?[]:(0,I.f)(e,s)))o.push({aim:{at:"door",door:t},off:lI(e,(0,I.B)(e,t))});return o.toSorted((e,t)=>e.off-t.off)[0]?.aim??null}var l_=e.i(269764);let lG=e=>({pose:e,act:null,pill:null,match:null,found:null,thrown:null,door:null,strode:0,cues:D}),lD=e=>({...e,walk:0,strafe:0}),lj=.32/.8,lP=Math.hypot(.16,Math.sqrt(1.6*l_.S)),lC=(.16+lP)/.8,lW=eJ.d/2,lq=(0,z.H)(.5),lH=lW-lq,lB=lW+lq/2,l$=(e,t)=>Math.min(t+lH,Math.max(t-lH,e)),lU=(e,t)=>e.n===t.n&&e.x===t.x&&e.y===t.y,lK=(e,t)=>lU(e,t)&&e.u===t.u&&e.v===t.v&&e.yaw===t.yaw&&e.elevation===t.elevation,lY="play",lV=Date.UTC(2026,10,1,12),lZ="cheated_to",lX="awake",lQ=()=>new URLSearchParams(globalThis.location.search).has(lY);async function lJ(e,t){let r=e.get(lZ);if(null!==r){let e=Number(r),t=(0,A.Q)(T.H);if(!Number.isInteger(e)||e<1||e>t)throw RangeError(`?${lZ}= takes a floor from 1 to ${t}`);return{pose:(0,R.x)(e),hatch:null,resumable:!1,ashore:null}}if(""===t||t===lX)return{pose:(0,R.x)(1),hatch:null,resumable:!0,ashore:t===lX?"awake":"asleep"};let a=await (0,L.R)(T.H,t);if(null===a)return null;let{at:l,...n}=a;return{pose:{...l,eyeAbove:eG.$,scale:1},...n,resumable:!0,ashore:null}}let l0=()=>{globalThis.location.assign(globalThis.location.pathname)},l1=(e,t=!1)=>{globalThis.history[t?"pushState":"replaceState"](null,"",`#${e}`)},l2=()=>{globalThis.history.replaceState(null,"",globalThis.location.pathname)},l3=()=>{l1(lX)},l5=e=>`?${lZ}=${String(e)}`;e.i(144054);var l4=e.i(423270),l6=e.i(708070),l8=e.i(632161);let l7="cube",l9=e=>(0,l8.f)(l7,e);function ne(e,t){(0,O.useEffect)(()=>{let r=r=>{let{code:a,repeat:l,ctrlKey:n,metaKey:s}=r;a!==e||n||s||(r.preventDefault(),l||t())};return globalThis.addEventListener("keydown",r),()=>{globalThis.removeEventListener("keydown",r)}},[e,t])}var nt=e.i(832839),nr=e.i(539177);let na=({isInset:e=!1,...t})=>(0,S.jsx)("canvas",{className:(0,l6.f)(nr.default.canvas,e&&nr.default.inset),...t}),nl=e=>({width:e?.clientWidth??0,height:e?.clientHeight??0});var nn=e.i(820984),ns=e.i(415809),no=e.i(154624),ni=e.i(58776);let nu={rooms:[],walls:[],opened:[],portals:[],walked:[]},nf=e=>(0,E.O)(e,"n","x","y","isEast"),nc=nn.z.object({seen:ns.z.array(ni.D)}),nh=({x:e,y:t})=>`${String(e)}/${String(t)}`,nd=({isEast:e})=>e?"east":"south",nm=e=>`${nh(e)}/${nd(e)}`,np=e=>e.endsWith("-portal"),ng=e=>e.endsWith("-opened");function nv(e,t){let r=[],a=[],l=[],n=[],s=[];for(let{n:o,x:i,y:u,what:f}of t){if(o!==e)continue;let t={n:e,x:BigInt(i),y:BigInt(u)},c={...t,isEast:f.startsWith("east")};"room"===f?r.push(t):"walked"===f?a.push(t):np(f)?s.push(c):ng(f)?n.push(c):l.push(c)}return{rooms:r,walls:l,opened:n,portals:s,walked:a}}let nw=null,nb=()=>{var e,t;let r,a,l,n,s,o,i,u,f,c;return nw??=(e=T.H.seed,t=lb.f,r=new Map,a=new Map,l=!0,n=()=>{l=!1},t.keeps().then(e=>{e||n()}).catch(n),t.subscribe(e=>{"wrote"!==e&&(a.clear(),"left"===e&&r.clear())}),s=e=>{let t=r.get(e)??{rooms:new Map,walls:new Map,opened:new Set,portals:new Set,walked:new Set};return r.set(e,t),t},o=(t,{rooms:r,walls:a,opened:l,portals:n,walked:o})=>{let i=s(t),u=[],f=({x:r,y:a},l)=>({world:e,n:t,x:String(r),y:String(a),what:l});for(let e of[...r,...o]){let t=nh(e);i.rooms.has(t)||(i.rooms.set(t,e),u.push(f(e,"room")))}for(let e of[...a,...l,...n]){let t=nm(e);i.walls.has(t)||(i.walls.set(t,e),u.push(f(e,nd(e))))}let c=(e,t,r,a)=>{e.has(t)||(e.add(t),u.push(f(r,a)))};for(let e of l)c(i.opened,nm(e),e,`${nd(e)}-opened`);for(let e of n)c(i.portals,nm(e),e,`${nd(e)}-portal`);for(let e of o)c(i.walked,nh(e),e,"walked");return u},i=async a=>{let l=s(a),n=await t.floor(e,a);r.get(a)===l&&o(a,nv(a,n))},u=async e=>{let t=a.get(e)??i(e);return a.set(e,t),t},f=async()=>{if(!await t.keeps())throw Error("This browser keeps no map, so there is none to carry")},c=(e,r)=>{let a=o(e,r);a.length>0&&l&&t.see(a).catch(n)},{floor:e=>(u(e).catch(n),s(e)),read:u,remember:(e,t)=>{c(e,{...nu,...t})},open:e=>{c(e.n,{...nu,opened:[nf(e)]})},discover:e=>{c(e.n,{...nu,portals:[nf(e)]})},walk:e=>{c(e.n,{...nu,walked:[(0,E.O)(e,"n","x","y")]})},remembers:()=>l,export:async()=>(await f(),(0,no.Q)({seen:await t.map()})),import:async r=>{let{seen:a}=nc.parse(await (0,no.z)(r));await f();let l=a.filter(t=>t.world===e);for(let e of new Set(l.map(e=>e.n)))o(e,nv(e,l));await t.see(a);let n=e=>a.filter(({what:t})=>e(t)).length;return{rooms:n(e=>"room"===e),walls:n(e=>"east"===e||"south"===e),opened:n(ng),portals:n(np),walked:n(e=>"walked"===e)}}})},nx=(0,el.R)((0,ea.k)(T.H.seed)),ny=(e,{width:t,height:r})=>Math.min(96,Math.min(t,r)/Number((0,tp.X)(e))),nk=(e,t,r)=>Math.min(96,Math.max(ny(t,r),e)),nM=(e,t,r)=>({...(0,E.O)(e,"n"),anchor:(0,E.O)(e,"x","y"),at:(0,E.O)(t,"u","v"),side:r});function nS({anchor:e,at:t,side:r},{width:a,height:l},n){return{left:a/2+(Number(n.x-e.x)-t.u)*r,top:l/2+(Number(n.y-e.y)-t.v)*r,side:r}}let nO=({left:e,top:t,side:r},a)=>({left:e-(a-r)/2,top:t-(a-r)/2,side:a}),nR=({left:e,top:t,side:r},{width:a,height:l})=>e+r>0&&t+r>0&&e<a&&t<l,nL=e=>{let t=Math.trunc(e);return[BigInt(t),e-t]};function nA(e,t,r){let a=e.at.u-t/e.side,l=e.at.v-r/e.side;if(1024>Math.abs(a)&&1024>Math.abs(l))return{...e,at:{u:a,v:l}};let[n,s]=nL(a),[o,i]=nL(l);return{...e,anchor:{x:e.anchor.x+n,y:e.anchor.y+o},at:{u:s,v:i}}}function nT(e,t,r,a,l){let n=nk(e.side*t,e.n,r),s=a-r.width/2,o=l-r.height/2,i=n/e.side;return nA({...e,side:n},s*(1-i),o*(1-i))}var nE=e.i(967912);function nN(e,t){let r=new Map([[(0,Z.h)(e),e]]);for(let e of r.values())for(let a of Z.A){let l=(0,Z.m)(e,a),n=(0,Z.h)(l);t(n)&&r.set(n,l)}let[a=e,...l]=[...r.values()].toSorted((e,t)=>Number(e.y-t.y)||Number(e.x-t.x));return[a,...l]}function nz(e,t){let[r,a,l,n]=Z.A,s=(...r)=>{let a=e;for(let e of r)a=(0,Z.m)(a,e);return t((0,Z.h)(a))};return{beside:[s(r),s(a),s(l),s(n)],across:[s(r,a),s(a,l),s(l,n),s(n,r)]}}let nI=[0,1,2,3],nF={1:[1,2,3,0],3:[3,0,1,2]};var n_=e.i(390741);function*nG({rooms:e,walked:t},r){for(let[a,l]of e)t.has(a)||(yield[l,r.seen]);for(let a of t){let t=e.get(a);void 0!==t&&(yield[t,r.floor])}}let nD=new WeakMap,nj={door:({doorSeen:e})=>e,opened:({door:e})=>e,portal:({portal:e})=>e},nP=[1,0,1,1],nC=[0,1,1,1];function nW(e,t,r,{x:a,y:l,u:n,v:s,yaw:o},i){let{left:u,top:f,side:c}=nS(r,t,{x:a,y:l}),h=u+n*c,d=f+s*c,m=Math.max(3,c/6);e.fillStyle=i,e.beginPath(),e.arc(h,d,m,0,2*Math.PI),e.fill(),e.strokeStyle=i,e.lineWidth=Math.max(1.5,m/2),e.beginPath(),e.moveTo(h,d),e.lineTo(h+Math.cos(o)*m*2.6,d+Math.sin(o)*m*2.6),e.stroke()}function nq(e,t){let r,a=(r=null,e=>{let a=t();return r?.lots!==a&&(r={lots:a,floors:function(e){let t=new Map;for(let[r,{owner:a}]of e.sold){let{n:l,...n}=(0,Z.T)(r),s=t.get(l)??[];s.push({...n,owner:a,isOwn:(0,n_.G)(e,r)}),t.set(l,s)}return t}(a)}),r.floors.get(e)??[]}),l=new WeakMap;return(t,r,n)=>{let s,o,i=t?.getContext("2d");if(null===t||null==i)return;let u=l.get(t)??(s=getComputedStyle(t),{fog:(o=e=>s.getPropertyValue(`--atlas-${e}`).trim())("fog"),floor:o("floor"),seen:o("seen"),wall:o("wall"),door:o("door"),doorSeen:o("door-seen"),portal:o("portal"),own:o("own"),theirs:o("theirs"),me:o("me"),walker:o("walker")});l.set(t,u);let f=function(e){let t=globalThis.devicePixelRatio,{width:r,height:a}=nl(e),l=Math.max(1,Math.round(r*t)),n=Math.max(1,Math.round(a*t));return e.width!==l&&(e.width=l),e.height!==n&&(e.height=n),e.getContext("2d")?.setTransform(t,0,0,t,0,0),{width:r,height:a}}(t),c=e.floor(n.n);!function(e,t,r,a,l,n,s){if(e.fillStyle=s.fog,e.clearRect(0,0,t.width,t.height),e.fillRect(0,0,t.width,t.height),r.side<3?function(e,t,r,a,l){let n=(0,tp.X)(r.n),s=nS(r,t,{x:0n,y:0n});e.strokeStyle=l.seen,e.lineWidth=1,e.strokeRect(s.left,s.top,Number(n)*r.side,Number(n)*r.side);let o=(a,l)=>{let{left:n,top:s}=nO(nS(r,t,a),l);e.fillRect(Math.floor(n),Math.floor(s),l,l)};for(let[t,n]of nG(a,l))e.fillStyle=n,o(t,Math.ceil(r.side));for(let t of(e.fillStyle=l.portal,a.portals)){let e=a.walls.get(t);void 0!==e&&o(e,3)}}(e,t,r,a,s):function(e,t,r,a,l){for(let[n,s]of nG(a,l)){let a=nS(r,t,n);nR(a,t)&&(e.fillStyle=s,e.fillRect(a.left,a.top,r.side,r.side))}for(let[n,s]of(e.lineWidth=Math.max(1,r.side/10),e.lineCap="square",a.walls)){let o=nS(r,t,s),i=function(e){if(nD.has(e))return nD.get(e)??null;let t=(0,nE.f)(nx,e);return nD.set(e,t),t}(s);null!==i&&nR(o,t)&&function(e,t,r,a,l,n,s){let[o,i,u,f]=l?nP:nC,c=e=>[t+(o+(u-o)*e)*a,r+(i+(f-i)*e)*a],h=(t,r,a)=>{e.strokeStyle=a,e.beginPath(),e.moveTo(...c(t)),e.lineTo(...c(r)),e.stroke()};if("wall"===n)return h(0,1,s.wall);let{from:d,to:m}=e5.z;h(0,d,s.wall),h(m,1,s.wall),h(d,m,nj[n](s))}(e,o.left,o.top,r.side,s.isEast,function(e,t,{opened:r,portals:a}){return a.has(e)?"portal":r.has(e)?"opened":t}(n,i,a),l)}}(e,t,r,a,s),function(e,t,{own:r,theirs:a}){for(let l of(e.lineCap="square",[!1,!0]))for(let{isOwn:n,width:s,stroke:o}of(e.strokeStyle=l?r:a,t)){if(n!==l)continue;let[t,r]=o;e.lineWidth=s,e.beginPath(),e.moveTo(t.x,t.y),e.lineTo(r.x,r.y),e.stroke()}}(e,function(e,t,r,a){let{n:l,side:n}=t,s=e.filter(e=>e.isOwn||a(e)),o=new Map(s.map(({x:e,y:t,owner:r})=>[(0,Z.h)({n:l,x:e,y:t}),r]));return s.flatMap(({x:e,y:a,owner:s,isOwn:i})=>{let u={n:l,x:e,y:a},f=Math.max(.72*n,i?7:5),c=(n-f)/2,h=nS(t,r,u);if(!nR(nO(h,Math.max(f,n+2*c)),r))return[];let d=n/2,m=f/2,{beside:p,across:g}=nz(u,e=>o.get(e)===s),v=([e,t],[r,a],l)=>({x:h.left+d+e*m+r*l,y:h.top+d+t*m+a*l});return nI.filter(e=>!p[e]).flatMap(e=>[1,3].map(t=>{let r=nF[t][e],a=g[1===t?e:r]?2*c:c,l=m+(p[r]?a:0);return{isOwn:i,width:Math.max(1.5,f/7),stroke:[v(Z.A[e],Z.A[r],0),v(Z.A[e],Z.A[r],l)]}}))})}(l,r,t,e=>a.rooms.has(nh(e))),s),null===n)return;let{pose:o,walkers:i,sees:u}=n;for(let a of i?.(r.n)??[])u(a)&&nW(e,t,r,a,s.walker);o.n===r.n&&nW(e,t,r,o,s.me)}(i,f,n,c,a(n.n),r,u)}}let nH=[{unit:"second",lasts:1,counts:[1,2,5,10,15,30]},{unit:"minute",lasts:60,counts:[1,2,5,10,15,30]},{unit:"hour",lasts:3600,counts:[1,2,3,6,12]},{unit:"day",lasts:86400,counts:[1,2,3]},{unit:"week",lasts:604800,counts:[1,2]},{unit:"month",lasts:2629800,counts:[1,2,3,6]}],nB=e=>new Intl.NumberFormat("en-US",{style:"unit",unit:e,unitDisplay:"long"});var n$=e.i(807227);function nU({secondsAPixel:e,label:t}){let{width:r,walk:a}=function(e){let t=57*e;if(t>=0x1e187e0){var r;let a,l=(r=t/0x1e187e0,a=10**Math.floor(Math.log10(r)),([5,2,1].find(e=>e*a<=r)??1)*a);return{width:0x1e187e0*l/e,walk:nB("year").format(l)}}let{unit:a,count:l,seconds:n}=nH.flatMap(({unit:e,lasts:t,counts:r})=>r.map(r=>({unit:e,count:r,seconds:r*t}))).findLast(e=>e.seconds<=t)??{unit:"second",count:1,seconds:1};return{width:n/e,walk:nB(a).format(l)}}(e);return(0,S.jsxs)("p",{className:n$.default.scale,title:t,children:[(0,S.jsx)("span",{className:n$.default.length,style:{width:r}}),a]})}var nK=e.i(417758),nY=e.i(308281);function nV(e,t,r,a,l){let{hinge:n,edge:[s,o]}=(0,nY.t)(e),i=s-n,u=a*o-l*i;if(0===u)return null;let f=((n-t)*l+r*a)/u;return f<0||f>1?null:((n-t)*o+r*i)/u}let nZ=["whole","out","in","centre"],nX=e=>"in"===e?1.5:1/1.5,nQ=(e,t,r,a)=>nk(e*nX(t),r,a);var nJ=e.i(29593);let n0=(e,t)=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),n1=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y),n2=(e,{clientX:t,clientY:r})=>{let a=e.getBoundingClientRect();return{x:t-a.left,y:r-a.top}};var n3=e.i(990533);let n5={whole:"M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4",out:"M4 10h12",in:"M4 10h12M10 4v12",centre:"M10 5a5 5 0 1 0 0 10a5 5 0 1 0 0-10M10 1v4M10 15v4M1 10h4M15 10h4",close:"M4.5 4.5l11 11M15.5 4.5l-11 11"};function n4({of:e}){return(0,S.jsx)("svg",{className:n3.default.glyph,viewBox:"0 0 20 20","aria-hidden":!0,children:(0,S.jsx)("path",{d:n5[e]})})}let n6={whole:{code:"Semicolon",key:";"},out:{code:"Comma",key:","},in:{code:"Period",key:"."},centre:{code:"Slash",key:"/"}};function n8({here:e,lots:t,copy:r,touch:a,onWhole:l,children:n}){let[s,o]=(0,O.useState)(!1),[i,u]=(0,O.useState)(!1),[f,c]=(0,O.useState)(!1),h=s&&i,[d,m]=(0,O.useState)(!0),[p,g]=(0,O.useState)(null),v=(0,O.useRef)(null),w=(0,O.useRef)(null),b=(0,O.useRef)(null),x=(0,O.useRef)([]),y=(0,O.useCallback)(()=>{s&&u(e=>!e)},[s]),k=(0,O.useCallback)(()=>{u(!1)},[]);ne("KeyM",y);let M=(0,O.useMemo)(()=>{let e=e=>()=>{x.current.push(e)};return{whole:e("whole"),out:e("out"),in:e("in"),centre:e("centre")}},[]);ne(n6.whole.code,M.whole),ne(n6.out.code,M.out),ne(n6.in.code,M.in),ne(n6.centre.code,M.centre),(0,O.useEffect)(()=>{if(h)return l(!0),()=>{l(!1)}},[h,l]),(0,O.useEffect)(()=>{i||(b.current=null)},[i]),(0,O.useEffect)(()=>{let r=nb(),a=0,l=l9({...(0,E.O)(r,"export","import"),map:()=>{let e,t=(e=a,!(lb.f.isOn("map")??e>=5));return lb.f.set("map",t),t}}),n=nq(r,t),s=0,i=18,f=()=>{let t,l=e();a=l?.pose.n??0;let h=null!==l&&(t=a,lb.f.isOn("map")??t>=5);o(h),h||u(!1),c(!r.remembers());let d=x.current.splice(0),p=w.current;if(null!==l){let{pose:e,opened:t,ajar:a,epochMs:s,walkers:o}=l,{sees:u,...f}=function(e,t,{across:r,reach:a},l){let{n,x:s,y:o,u:i,v:u,yaw:f}=t,c=new Map,h=new Map,d=(e,t)=>{c.set(`${String(e)}/${String(t)}`,{n,x:s+BigInt(e),y:o+BigInt(t)})};d(0,0);let m=(t,r)=>{let f=r??a,c=Math.cos(t),m=Math.sin(t),p=c>0?1:-1,g=m>0?1:-1,v=0===c?1/0:1/Math.abs(c),w=0===m?1/0:1/Math.abs(m),b=0===c?1/0:(c>0?1-i:i)*v,x=0===m?1/0:(m>0?1-u:u)*w,y=0,k=0;for(;;){let t=b<x;if((t?b:x)>f)return!0;let a=t?{n,x:s+BigInt(p>0?y:y-1),y:o+BigInt(k),isEast:!0}:{n,x:s+BigInt(y),y:o+BigInt(g>0?k:k-1),isEast:!1},M="through";if(null!==(0,nE.f)(e,a)&&(void 0===r&&h.set(`${String(a.x)}/${String(a.y)}/${String(a.isEast)}`,a),"short"===(M=null!==l&&(0,nK.Q)(a,l)?function(e,{along:t,slope:r,run:a,secant:l},n=1/0){let s=e=>{let t=a+e*l;return t>0&&t<=n},{from:o,to:i}=nY.Q;for(let e of[-nY.e,0,nY.e]){let a=t+r*e;if(s(e)&&(a<o||a>i))return"short"}let u=nV(e,t,0,r,1);return null!==u&&s(u)?u*l>0?"past":"short":"through"}(l,t?{along:u+m*b-k,slope:m/c,run:b,secant:1/c}:{along:i+c*x-y,slope:c/m,run:x,secant:1/m},r):"short"))||(t?(y+=p,b+=v):(k+=g,x+=w),void 0===r&&d(y,k),"past"===M))return!1}},p=Math.max(1,Math.ceil(r/Math.min(.02,.5/a)));for(let e=0;e<=p;e++)m(f-r/2+r*e/p);return{rooms:[...c.values()],walls:[...h.values()],sees:e=>{let c,h,d;if(e.n!==n)return!1;let p=Number(e.x-s)+(e.u-i),g=Number(e.y-o)+(e.v-u),v=Math.hypot(p,g);if(0===v)return!0;if(v>a)return!1;let w=Math.atan2(g,p);return!(Math.abs((0,N.D)(w-f))>r/2)&&(null===l||(c=Number(t.x-l.x)+t.u,h=Number(t.y-l.y)+t.v,null===(d=l.isEast?nV(l,h,c-1,g,p):nV(l,c,h-1,p,g))||!(d>0)||!(d<=1)))&&m(w,v)}}}(nx,e,l,null!==a&&null===(0,nt.T)(a,s)?a:null);r.remember(e.n,f),r.walk(e),null!==t&&r.open(t),null!==t&&(0,nt.c)(t)&&r.discover(t);let c=v.current,h=nl(c);for(let t of null===p?d:[])("in"===t||"out"===t)&&(i=nQ(i,t,e.n,h));let w=nk(i,e.n,h),x={pose:e,sees:u,walkers:o};if(n(c,x,nM(e,e,w)),null!==p){let t=nl(p),r=(r,a)=>(function e(t,r,a,l,n){let s=t?.view.n===a.n?t:null;if("whole"===r){var o;let t,r,i;return null!==s&&null!==s.back?e(s.back,null,a,l,n):{view:(o=a.n,r=(t=(0,tp.X)(o))/2n,nM({n:o,x:r,y:r},{u:i=Number(t%2n)/2,v:i},ny(o,l))),followsEye:!1,back:s&&{...s,back:null}}}let i=null===s||s.followsEye,u="centre"===r?!i:i,f=u||null===s?nM(a,a,nk(s?.view.side??n,a.n,l)):s.view,c=null===r?s?.back??null:null;return"in"!==r&&"out"!==r?{view:f,followsEye:u,back:c}:{view:nT(f,nX(r),l,l.width/2,l.height/2),followsEye:u,back:c}})(r,a,e,t,28),a=r(b.current,null);for(let e of d)a=r(a,e);b.current=a,m(a.followsEye),g(1/(a.view.side*eG.F*e.scale)),n(p,x,a.view)}}s=requestAnimationFrame(f)};return s=requestAnimationFrame(f),()=>{cancelAnimationFrame(s),l.dispose()}},[e,t]);let R=(0,O.useMemo)(()=>{var e,t,r;let a,l,n;return e=()=>b.current?.view??null,t=e=>{b.current={view:e,followsEye:!1,back:null}},r=()=>nl(w.current),a=new Map,l=e=>{a.delete(e.pointerId)},n=(a,l,n)=>{let s=e();if(null===s)return;let{x:o,y:i}=n2(a,n);t(nT(s,l,r(),o,i))},{pointer:{onPointerDown:e=>{e.currentTarget.setPointerCapture(e.pointerId),a.set(e.pointerId,n2(e.currentTarget,e))},onPointerMove:l=>{let n=a.get(l.pointerId),s=e();if(void 0===n||null===s)return;let o=n2(l.currentTarget,l),i=[...a].find(([e])=>e!==l.pointerId)?.[1];if(a.set(l.pointerId,o),void 0===i)return void t(nA(s,o.x-n.x,o.y-n.y));let u=n0(n,i),f=n0(o,i);t(nA(nT(s,n1(o,i)/Math.max(1,n1(n,i)),r(),f.x,f.y),f.x-u.x,f.y-u.y))},onPointerUp:l,onPointerCancel:l},bind:e=>{let t=t=>{t.preventDefault();let r=t.ctrlKey?.01:.0015;n(e,Math.exp(-t.deltaY*r),t)},r=1,a=t=>{t.preventDefault();let a=function(e){if(!("scale"in e&&"clientX"in e&&"clientY"in e))return null;let{scale:t,clientX:r,clientY:a}=e;return"number"==typeof t&&"number"==typeof r&&"number"==typeof a?{scale:t,clientX:r,clientY:a}:null}(t);if("gesturestart"===t.type||null===a){r=1;return}n(e,a.scale/r,a),r=a.scale};return e.addEventListener("wheel",t,{passive:!1}),e.addEventListener("gesturestart",a),e.addEventListener("gesturechange",a),()=>{e.removeEventListener("wheel",t),e.removeEventListener("gesturestart",a),e.removeEventListener("gesturechange",a)}}}},[]);return(0,O.useEffect)(()=>{let e=w.current;if(h&&null!==e)return R.bind(e)},[R,h]),(0,S.jsxs)(S.Fragment,{children:[a&&s&&(0,S.jsx)("button",{type:"button",className:nJ.default.toggle,onClick:y,children:r.toggle}),s&&!i&&(0,S.jsxs)("div",{className:nJ.default.corner,children:[(0,S.jsx)(na,{ref:v,"aria-label":r.whole}),(0,S.jsx)("button",{type:"button",className:nJ.default.press,onClick:()=>{u(!0)},children:(0,S.jsx)("span",{className:nJ.default.unseen,children:r.corner})}),f&&(0,S.jsx)("p",{className:nJ.default.note,children:r.forgetful})]}),h?(0,S.jsxs)("dialog",{open:!0,className:nJ.default.whole,"aria-label":r.whole,children:[(0,S.jsx)(na,{ref:w,...R.pointer}),(0,S.jsx)("button",{type:"button",className:nJ.default.close,title:r.close,"aria-label":r.close,onClick:k,children:(0,S.jsx)(n4,{of:"close"})}),(0,S.jsxs)("div",{className:nJ.default.bar,children:[f&&(0,S.jsx)("p",{className:nJ.default.note,children:r.forgetful}),(0,S.jsxs)("div",{className:nJ.default.foot,children:[(0,S.jsx)("div",{className:nJ.default.scale,children:null!==p&&(0,S.jsx)(nU,{secondsAPixel:p,label:r.scale})}),nZ.map(e=>(0,S.jsx)("button",{type:"button",className:nJ.default.steer,title:`${r.steer[e]} (${n6[e].key})`,"aria-label":r.steer[e],"aria-pressed":"centre"===e?d:void 0,onClick:M[e],children:(0,S.jsx)(n4,{of:e})},e))]})]})]}):n]})}let n7={u:.5,v:.5};function n9({room:e,lots:t,label:r}){let a=(0,O.useRef)(null);return(0,O.useEffect)(()=>{let r=a.current;if(null===r)return;let l=nb(),n=nq(l,t),s=()=>{n(r,null,nM(e,n7,6))},o=new ResizeObserver(s);return o.observe(r),l.read(e.n).then(s).catch(reportError),()=>{o.disconnect()}},[e,t]),(0,S.jsx)(na,{ref:a,isInset:!0,"aria-label":r})}e.i(462905);var se=e.i(30020);e.i(259);var st=e.i(351259);e.i(701338);var sr=e.i(971118);e.i(814392);var sa=e.i(96895),sl=e.i(632778);let sn=e=>Math.max(-1,Math.min(1,e)),ss={x:0,y:0};function so({copy:e,sitting:t}){let[r,a]=(0,O.useState)(null),[l,n]=(0,O.useState)([]),{x:s,y:o}=r?.over??ss,i=(0,sa.M)(s,o)|(l.length>0?sr.h.button:0);(0,O.useEffect)(()=>{t.current?.hold(i)},[t,i]);let u=({pointerId:e})=>{r?.finger===e&&a(null)},f=({pointerId:e})=>{n(t=>t.filter(t=>t!==e))};return(0,S.jsxs)("div",{className:sl.default.panel,children:[(0,S.jsx)("div",{className:sl.default.half,"aria-label":e.stick,role:"application",onPointerDown:e=>{let{pointerId:t,clientX:r,clientY:l,currentTarget:n}=e;n.setPointerCapture(t),a({finger:t,landed:{x:r,y:l},over:ss})},onPointerMove:({pointerId:e,clientX:t,clientY:l})=>{if(r?.finger!==e)return;let{landed:n}=r;a({...r,over:{x:sn((t-n.x)/44),y:sn((l-n.y)/44)}})},onPointerUp:u,onPointerCancel:u,children:(0,S.jsx)("span",{className:sl.default.gate,children:(0,S.jsx)("span",{className:sl.default.ball,style:{transform:`translate(${String(44*s)}px, ${String(44*o)}px)`}})})}),(0,S.jsx)("div",{className:sl.default.half,"aria-label":e.button,role:"application",onPointerDown:({pointerId:e,currentTarget:t})=>{t.setPointerCapture(e),n(t=>[...t,e])},onPointerUp:f,onPointerCancel:f,children:(0,S.jsx)("span",{className:(0,l6.f)(sl.default.button,l.length>0&&sl.default.down)})}),(0,S.jsx)("button",{type:"button",className:sl.default.leave,onClick:()=>t.current?.getUp(),children:e.leave})]})}var si=e.i(960860);function su({copy:e,onMenu:t,onInventory:r}){let a=[{label:e.menu,open:t},{label:e.inventory,open:r}];return(0,S.jsx)("div",{className:si.default.corner,children:a.map(({label:e,open:t})=>(0,S.jsx)("button",{type:"button",className:si.default.menu,onClick:t,children:e},e))})}e.i(586430);var sf=e.i(454701);let sc=["scene","mirrors","resolve","glow","lens"];function sh({passTimes:e,timing:t}){let[r,a]=(0,O.useState)(!1),[l,n]=(0,O.useState)(null);return(ne("KeyF",(0,O.useCallback)(()=>{a(e=>!e),n(null)},[])),(0,O.useEffect)(()=>{if(!r)return;let a=0,l=performance.now(),s=0;t(!0);let o=t=>{s+=1;let r=t-l;r>=500&&(n({fps:1e3*s/r,interval:r/s,gpu:e()}),l=t,s=0),a=requestAnimationFrame(o)};return a=requestAnimationFrame(o),()=>{cancelAnimationFrame(a),t(!1)}},[r,e,t]),r)?(0,S.jsx)("p",{className:si.default.frameRate,children:null===l?"…":(({fps:e,interval:t,gpu:r})=>{let a=`${e.toFixed(0)} fps \xb7 ${t.toFixed(1)} ms`;return null===r?a:`${a}
${(0,sf.P)(sc,r)}`})(l)}):null}var sd=e.i(557475);let sm=(0,sd.f)("eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]),sp=(0,sd.f)("flame",[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]]),sg=(0,sd.f)("pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);var sv=e.i(641127);function sw({hasBox:e,hasSheet:t,copy:r,onPress:a,onJot:l}){return(0,S.jsxs)("div",{className:sv.default.hands,children:[t&&(0,S.jsx)("button",{type:"button",className:(0,l6.f)(sv.default.button,sv.default.small),"aria-label":r.jot,onClick:()=>{l(null)},children:(0,S.jsx)(sg,{"aria-hidden":!0})}),e&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("button",{type:"button",className:(0,l6.f)(sv.default.button,sv.default.small),"aria-label":r.view,onPointerDown:()=>{a("view")},children:(0,S.jsx)(sm,{"aria-hidden":!0})}),(0,S.jsx)("button",{type:"button",className:(0,l6.f)(sv.default.button,sv.default.fire),"aria-label":r.fire,onPointerDown:()=>{a("fire")},children:(0,S.jsx)(sp,{"aria-hidden":!0})})]})]})}let sb=/(?<={)[A-Z][A-Za-z]*(?=})/g;function sx(e,t={}){let r=(e.match(sb)??[]).map(e=>[e,(0,S.jsx)("kbd",{className:si.default.keycap,children:e},e)]);return(0,l4.f)(e,{...Object.fromEntries(r),...t})}e.i(445321);var sy=e.i(717254),sk=e.i(398139);function sM({tag:e,copy:t,cubles:r,onShown:a}){let l="arson"===e.on;return(0,S.jsxs)("p",{className:(0,l6.f)(sk.default.tag,l&&sk.default.charred,void 0!==a&&sk.default.passing),onAnimationEnd:a,"aria-live":"polite",children:[t.tags[e.on],e.price>0&&(0,S.jsxs)(S.Fragment,{children:[" ",(0,S.jsx)(sy.d,{sum:e.price,label:r})]}),l&&(0,S.jsxs)("span",{className:sk.default.sin,children:[" ",t.sin]})]})}let sS=(0,sd.f)("undo-2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);e.i(215813);var sO=e.i(759113),sR=e.i(305651),sL=e.i(68276);let sA=["wall","floor","owned","ceiling","trim","plate","handle","metal","wood","plastic","fabric","glass","screen","paper","foliage","rubber","skin","flame","held"],sT=e=>e.reduce((e,t,r)=>e|(t?1<<r:0),0),sE=`
fn flagAt(s: Surf, bit: u32) -> bool {
  return ((s.flags >> bit) & 1u) != 0u;
}

/// Whether the room's side \`side\` (0 east, 1 south, 2 west, 3 north) is a closed wall.
fn closedAt(s: Surf, side: u32) -> bool {
  return flagAt(s, side);
}

/// 1 where the room's own lamps work, 0 where they have failed.
fn litOf(s: Surf) -> f32 {
  return f32(flagAt(s, ${String(4)}u));
}

/// Whether the room's side \`side\` opens onto a room whose lamps work.
fn litBeside(s: Surf, side: u32) -> bool {
  return flagAt(s, ${String(5)}u + side);
}

/// Whether the room across corner \`corner\` (0 south-east, 1 south-west,
/// 2 north-west, 3 north-east) has working lamps and a way for their light.
fn litAcross(s: Surf, corner: u32) -> bool {
  return flagAt(s, ${String(9)}u + corner);
}

/// Whether light crosses corner \`corner\` by way of the room through side
/// \`corner\` (\`first\`), or of the one through the side after it.
fn wayAcross(s: Surf, corner: u32, first: bool) -> bool {
  return flagAt(s, ${String(13)}u + corner + select(4u, 0u, first));
}

/// Whether a wall along the line of side \`side\` ends on the room's corner
/// from outside: the room through the side after \`side\` (\`next\`), or
/// through the one before it, has its own side \`side\` closed.
fn wallBeside(s: Surf, side: u32, next: bool) -> bool {
  return flagAt(s, ${String(21)}u + side + select(4u, 0u, next));
}

/// Whether the room is a restroom.
fn inRestroom(s: Surf) -> bool {
  return flagAt(s, ${String(29)}u);
}

/// Which of its schemes a restroom is in.
fn schemeOf(s: Surf) -> u32 {
  return (s.flags >> ${String(9)}u) & 15u;
}
`,sN=sA.map((e,t)=>`const ${e.toUpperCase()}: u32 = ${String(t)}u;`).join("\n"),sz=(0,e4.K)("core",`
${sN}

/// A room from its floor to its ceiling, in metres: x east, y up, z south.
const ROOM = vec3f(${tp.G.toFixed(1)}, ${(tp.G*tp.F).toFixed(3)}, ${tp.G.toFixed(1)});

/// Metres from a wall's west or north end to where a doorway in it may be cut,
/// and to where that cut ends. It is the same span on every wall, so what
/// clears it on all of them clears every door.
const DOORWAY_AT = ${(tp.G*e5.z.from).toFixed(4)};
const DOORWAY_TO = ${(tp.G*e5.z.to).toFixed(4)};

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
  /// Metres from the room's north-west floor corner: x east, y up, z south.
  p: vec3f,
  /// Metres across the face: (east, south) on a floor or ceiling, (along, up)
  /// on anything upright. It runs on through neighbouring rooms, so a pattern
  /// drawn in it has no seam at a doorway.
  uv: vec2f,
  normal: vec3f,
  /// The room's own word: what its stains, wear and timing grow from.
  seed: u32,
  /// Read with the flag readers: closedAt, litOf and the rest.
  flags: u32,
  /// The room's column and row on its floor, each modulo 64.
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
};

/// Metres from the point to its room's sides, in closedAt's order: east,
/// south, west, north.
fn toSides(s: Surf) -> vec4f {
  return vec4f(ROOM.x - s.p.x, ROOM.z - s.p.z, s.p.x, s.p.z);
}

/// Metres from the point to the nearest of its room's sides, wall or not.
fn toNearestSide(s: Surf) -> f32 {
  let away = toSides(s);
  return min(min(away.x, away.y), min(away.z, away.w));
}

/// Metres along an upright face from its room's west or north end.
fn alongWall(s: Surf) -> f32 {
  return select(s.p.x, s.p.z, abs(s.normal.x) > abs(s.normal.z));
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
  let dpx = dpdx(s.p);
  let dpy = dpdy(s.p);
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
  let doorway = start < DOORWAY_TO && end > DOORWAY_AT;
  // A centimetre's slack keeps a cell ending at a corner from rounding past it.
  return select(1.0, 0.0, doorway || start < -0.01 || end > ROOM.x + 0.01);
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

${sE}
`);var sI=e.i(942815);let sF=(0,e4.K)("cube/entities/theme/kit/lib/finish",`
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
`,sz,sI.f),s_=(0,e4.K)("cube/entities/theme/kit/lib/scene",`
@group(1) @binding(2) var sceneTexture: texture_2d<f32>;
@group(1) @binding(3) var glowTexture: texture_2d<f32>;
@group(1) @binding(4) var lensSampler: sampler;

fn sceneAt(uv: vec2f) -> vec4f {
  return textureSampleLevel(sceneTexture, lensSampler, uv, 0.0);
}

fn glowAt(uv: vec2f) -> vec3f {
  return textureSampleLevel(glowTexture, lensSampler, uv, 0.0).rgb;
}
`),sG=(0,e4.K)("cube/entities/theme/kit/lib/grade",`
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
`,sz,sI.f,s_),sD=(0,e4.K)("cube/entities/theme/kit/lib/honeycomb",`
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
`,sz),sj=(0,e4.K)("cube/entities/theme/kit/lib/light",`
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

/// The shared clock's ticks in a second, in an hour, and in a stuttering
/// room's four-second spell.
const TICK_RATE = 12u;
const HOUR_TICKS = TICK_RATE * 3600u;
const SPELL_TICKS = TICK_RATE * 4u;

/// The lamps of the room \`by\` rooms east and south of the point's right
/// now, 0 to 1, \`lit\` being whether they work. A stuttering room's fits
/// come in four-second spells on the shared clock, so two viewers see the
/// same flash, and are rolled from its place on the floor, so every room
/// around it sees them too.
fn lampLevel(s: Surf, by: vec2i, lit: f32, stutter: f32) -> f32 {
  let place = vec2u(vec2i(s.cell) + by) & vec2u(63u);
  let word = hashOf(place.x | (place.y << 8u), 0x1au);
  if (unitOf(word) >= stutter) {
    return lit;
  }
  let tick = u32(s.time * f32(TICK_RATE)) + s.hour * HOUR_TICKS;
  if (unitOf(hashOf(word ^ 0x77u, tick / SPELL_TICKS)) >= 0.35) {
    return lit;
  }
  let fit = unitOf(hashOf(word, tick));
  return select(lit, 0.75 - 0.6 * lit, fit < 0.3);
}

/// The side a room one step away lies through: 0 east, 1 south, 2 west, 3 north.
fn sideOf(by: vec2i) -> u32 {
  return select(select(3u, 1u, by.y > 0), select(2u, 0u, by.x > 0), by.x != 0);
}

/// The corner a room one step each way lies across: 0 south-east, 1
/// south-west, 2 north-west, 3 north-east.
fn cornerOf(by: vec2i) -> u32 {
  return select(select(2u, 3u, by.x > 0), select(1u, 0u, by.x > 0), by.y > 0);
}

/// The lamps of the room \`by\` rooms away, no farther than one each way,
/// as far as any of their light can enter the point's room: nothing through
/// a closed side or across a corner with no way round it.
fn lampsBeside(s: Surf, by: vec2i, stutter: f32) -> f32 {
  var lit = litOf(s);
  if (by.x != 0 && by.y != 0) {
    let corner = cornerOf(by);
    if (!(wayAcross(s, corner, true) || wayAcross(s, corner, false))) {
      return 0.0;
    }
    lit = f32(litAcross(s, corner));
  } else if (by.x != 0 || by.y != 0) {
    let side = sideOf(by);
    if (closedAt(s, side)) {
      return 0.0;
    }
    lit = f32(litBeside(s, side));
  }
  return lampLevel(s, by, lit, stutter);
}

/// Whether light from a lamp across a corner, \`to\` away from the point,
/// gets to it: it leaves the point's room by one of the corner's two sides,
/// and that way round has to be open.
fn reachesAcross(s: Surf, by: vec2i, to: vec3f) -> bool {
  let edge = vec2f(max(by, vec2i(0))) * ROOM.xz;
  let leaves = (edge - s.p.xz) / to.xz;
  let corner = cornerOf(by);
  // Even corners' first way is through an east or west side.
  return wayAcross(s, corner, (leaves.x < leaves.y) == ((corner & 1u) == 0u));
}

/// 1 inside a lamp panel at ceiling point \`at\` (metres east and south in the
/// room), 0 outside, for \`grid\` panels a side, each \`size\` metres.
fn lampMask(at: vec2f, grid: i32, size: vec2f) -> f32 {
  return 1.0 - smoothstep(0.0, 0.03, panelEdge(at, grid, size));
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
/// however high it is. A lamp's light dies out a room's side away, so a point on an open edge
/// takes the same from the rooms either side of it.
fn lampReach(s: Surf, normal: vec3f, gloss: f32, lamps: Lamps) -> vec3f {
  let pitch = ROOM.xz / f32(lamps.grid);
  let power = mix(6.0, 600.0, gloss * gloss);
  // A polished floor mirrors the panels themselves, which is its highlight.
  let glinting = gloss > 0.0 && s.normal.y <= 0.9;
  var sum = vec3f(0.0);
  for (var south = -1; south <= 1; south++) {
    for (var east = -1; east <= 1; east++) {
      let by = vec2i(east, south);
      let level = lampsBeside(s, by, lamps.stutter);
      if (level <= 0.0) {
        continue;
      }
      let across = east != 0 && south != 0;
      for (var i = 0; i < lamps.grid; i++) {
        for (var j = 0; j < lamps.grid; j++) {
          let lamp =
            vec3f(
              (f32(east * lamps.grid + i) + 0.5) * pitch.x,
              ROOM.y - 0.05,
              (f32(south * lamps.grid + j) + 0.5) * pitch.y,
            );
          let to = lamp - s.p;
          let h2 = dot(to.xz, to.xz);
          let span = 1.0 - h2 * h2 / (ROOM.x * ROOM.x * ROOM.x * ROOM.x);
          if (span <= 0.0 || (across && !reachesAcross(s, by, to))) {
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

/// The dimming where surfaces meet: a floor or ceiling toward the walls
/// that stand on it — its room's own, and those that end on its corners from
/// the rooms beside, so the dimming runs on across an open edge — and a wall
/// toward the floor, the ceiling and the walls it joins.
fn cornerShade(s: Surf) -> f32 {
  let reach = 0.7;
  let toSide = toSides(s);
  var near = reach;
  if (abs(s.normal.y) > 0.5) {
    for (var side = 0u; side < 4u; side++) {
      if (closedAt(s, side)) {
        near = min(near, toSide[side]);
        continue;
      }
      for (var turn = 1u; turn < 4u; turn += 2u) {
        let end = (side + turn) & 3u;
        if (!closedAt(s, end) && wallBeside(s, side, turn == 1u)) {
          near = min(near, length(vec2f(toSide[side], toSide[end])));
        }
      }
    }
  } else {
    near = min(s.p.y, ROOM.y - s.p.y);
    // The walls a wall joins are the pair it does not run along.
    let first = select(0u, 1u, abs(s.normal.x) > abs(s.normal.z));
    for (var side = first; side < 4u; side += 2u) {
      if (closedAt(s, side)) {
        near = min(near, toSide[side]);
      }
    }
  }
  let dim = 1.0 - smoothstep(0.0, reach, near);
  return 1.0 - 0.45 * dim * dim;
}

/// How much brighter a panel is to look at than the room it lights.
const GLARE = 8.0;

/// What a ceiling gives off at the point: the lamps' glare inside a panel.
fn lampGlow(s: Surf, lamps: Lamps) -> vec3f {
  return
    lamps.colour * (GLARE
      * lampMask(s.p.xz, lamps.grid, lamps.size)
      * lampLevel(s, vec2i(0), litOf(s), lamps.stutter));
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
  let hit = s.p + ray * ((ROOM.y - s.p.y) / ray.y);
  // Past the rooms around, the ceiling mirrored is taken for theirs.
  let by = clamp(vec2i(floor(hit.xz / ROOM.xz)), vec2i(-1), vec2i(1));
  let soft = blur * length(hit - s.p);
  return
    lamps.colour
      * (GLARE * lampsBeside(s, by, lamps.stutter))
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
`,sz,sI.f),sP=(0,e4.K)("cube/entities/theme/kit/lib/luma",`
fn luma(colour: vec3f) -> f32 {
  return dot(colour, vec3f(0.2126, 0.7152, 0.0722));
}
`),sC=(0,e4.K)("cube/entities/theme/kit/lib/math",`
/// Half a turn, in radians: WGSL has no constant of its own for it.
const PI = 3.14159265;
`),sW=e=>`vec3f(${e.map(e=>e.toFixed(4)).join(", ")})`,sq=(e,t)=>`haze(${e}, s, AIR, ${t.visibility.toFixed(1)})`,sH=e=>`
fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, ${e.glow.toFixed(3)}, ${e.fringe.toFixed(4)}) * ${e.exposure.toFixed(3)};
  return tonemap(seen) * vignette(l, ${e.vignette.toFixed(3)}) + grain(l) * ${e.noise.toFixed(4)};
}`,sB=(e,t)=>(0,e4.K)(`${e}/ordinary`,`
fn lamps() -> Lamps {
  return Lamps(
    ${sW(t.lamp)},
    ${sW(t.ambient)},
    ${String(t.grid)},
    vec2f(${t.panel.map(e=>e.toFixed(3)).join(", ")}),
    ${t.stutter.toFixed(3)},
  );
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return ${sq("roomLight(s, m, lamps())",t)};
}
${sH(t)}
`,sj,sG),s$=[{stalls:[0xc4b690,0xe0d6b8],tiles:[0xcccdc6,6171172,9206888],counter:"dark"},{stalls:[8169616,0xb0cebc],tiles:[0xcbcdc6,2903618,8291968],counter:"speckled"},{stalls:[8297654,0xaec4d6],tiles:[0xc8cdce,2636382,7766152],counter:"dark"},{stalls:[0xa8906c,0xccba98],tiles:[0xccc4ae,6178352,8811100],counter:"speckled"},{stalls:[9462868,0xbc9886],tiles:[0xccc4b0,7619124,9073250],counter:"speckled"},{stalls:[9732164,0xbaa872],tiles:[0xccccc2,3552044,8157292],counter:"dark"},{stalls:[7766148,0xa8b0b2],tiles:[0xcbcdcd,2105892,7633016],counter:"steel"},{stalls:[2772028,6194284],tiles:[0xaccab6,1981998,8420462],counter:"dark"},{stalls:[7884876,0xac8880],tiles:[0xd6baae,7089712,8549488],counter:"speckled"},{stalls:[0xa8807c,0xccaea8],tiles:[0xb4ccc0,3956822,8685184],counter:"steel"},{stalls:[3037798,6985374],tiles:[0xccc4ae,1982538,8157808],counter:"steel"},{stalls:[0xc0b492,0xdcd4ba],tiles:[0xb0ccba,4873268,8289392],counter:"dark"},{stalls:[6048360,0x9a88a6],tiles:[0xcbcacc,3944010,7894140],counter:"dark"}],sU=J.F.struct({restroom:J.F.struct({scheme:J.F.pick(s$.length)})}),sK=e=>(0,J.P)(sU,(0,Q.D)(String(e))).restroom.scheme,sY=s$.map(({tiles:e},t)=>{let r=e.map(e=>sW((0,sL.s)((0,sL.L)(e)))).join(", "),a=0===t?"default":`case ${String(t)}u`;return`    ${a}: { return Tiled(${r}); }`}).join("\n"),sV=(0,e4.K)("restroom-tiles",`
/// What a restroom is tiled in: its walls, the band and skirting round them,
/// and its floor.
struct Tiled {
  wall: vec3f,
  band: vec3f,
  floor: vec3f,
}

fn tiledIn(scheme: u32) -> Tiled {
  switch scheme {
${sY}
  }
}
`),sZ=(0,e4.K)("cube/entities/theme/kit/lib/stuff",`
/// The face's paint, or \`fallback\` where it carries none.
fn painted(s: Surf, fallback: vec3f) -> vec3f {
  return select(fallback, s.paint, dot(s.paint, vec3f(1.0)) > 0.0);
}

/// Metres from the point to where the suite of its room ends, \`joined\` having
/// a bit for each room around that is of it: through side \`n\` bit \`n\`, across
/// corner \`n\`, between that side and the next, bit \`n + 4\`.
fn toEnd(s: Surf, joined: u32) -> f32 {
  let away = toSides(s);
  var near = ROOM.x;
  for (var side = 0u; side < 4u; side++) {
    let next = (side + 1u) & 3u;
    let beside = extractBits(joined, side, 1u) == 1u;
    let besideNext = extractBits(joined, next, 1u) == 1u;
    let across = extractBits(joined, side + 4u, 1u) == 1u;
    if (!beside) {
      near = min(near, away[side]);
    } else if (besideNext && !across) {
      near = min(near, max(away[side], away[next]));
    }
  }
  return near;
}

/// A floor the viewer bought: \`m\` inside a border of the green their map
/// marks the room in, lit from within so a dark room shows it too. Rooms that
/// adjoin, as \`joined\` has them, have one border about them all.
fn ownedMark(s: Surf, joined: u32, m: Material) -> Material {
  let off = abs(toEnd(s, joined) - 0.16);
  let line = 1.0 - smoothstep(0.045, 0.05, off);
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
`,sz,sI.f),sX=(0,e4.K)("cube/entities/theme/kit/lib/restroom",`
/// Courses of wall tile from floor to ceiling, and tiles along a wall.
const COURSES = 15.0;
const TILES_LONG = 32.0;
const COURSE = ROOM.y / COURSES;

/// The one course laid in the room's second colour, counted from the floor:
/// under whatever hangs at eye level.
const BAND = 7.0;

/// A square of the ceiling: a lamp panel is two of them.
const CEILING_SQUARE = 0.625;

fn restroomLamps() -> Lamps {
  return
    Lamps(
      vec3f(1.12, 1.24, 1.14),
      vec3f(0.018, 0.021, 0.019),
      2,
      vec2f(2.0 * CEILING_SQUARE - 0.06, CEILING_SQUARE - 0.06),
      0.22,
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
  let lamp = lampGlow(s, restroomLamps());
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
  let lamps = restroomLamps();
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
  let level = lampsBeside(s, vec2i(0), lamps.stutter);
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
  return roomLight(s, m, restroomLamps());
}
`,sz,sF,sj,sV,sZ,sI.f);var sQ=e.i(672524),sJ=e.i(839100);let s0={pot:{foot:.15,rim:.2,height:.36},stem:.035,lean:.02,out:.36,tall:e=>.5+.6*e,foliage:[{at:[.3,.5],radius:.2},{at:[.3,.85],radius:.34},{at:[.3,1.25],radius:.24},{at:[.3,1.55],radius:.06}],sides:6},s1=Math.tan(.2665*Math.PI/180),s2=(0,e4.K)("sun-disc",`const SUN_SPREAD = ${(0,e4.W)(s1)};`),s3=(0,J.P)(J.F.struct({outline:J.F.uniform(0,0x80000000),gaps:J.F.uniform(0,0x80000000)}),e=>(0,Q.D)("0")(`cube/doorway-sun/${e}`)),s5=e=>`${String(Math.floor(e))}u`,s4=`
/// A potted plant's radius \`y\` metres up it, \`tall\` its own draw of
/// height: the pot, the stem, then the foliage's turns. 0 past either end.
fn shrubRadius(y: f32, tall: f32) -> f32 {
  if (y < 0.0) {
    return 0.0;
  }
  if (y < ${s0.pot.height.toFixed(4)}) {
    return mix(${s0.pot.foot.toFixed(4)}, ${s0.pot.rim.toFixed(4)}, y / ${s0.pot.height.toFixed(4)});
  }
${s0.foliage.map(({at:[e,t],radius:r},a)=>{let l=`${e.toFixed(4)} + ${t.toFixed(4)} * tall`,n=s0.foliage[a-1];if(void 0===n)return`  if (y < ${l}) {
    return ${(s0.stem/2).toFixed(4)};
  }`;let s=`${n.at[0].toFixed(4)} + ${n.at[1].toFixed(4)} * tall`;return`  if (y < ${l}) {
    return mix(${n.radius.toFixed(4)}, ${r.toFixed(4)}, (y - (${s})) / (${l} - (${s})));
  }`}).join("\n")}
  return 0.0;
}`,s6=(0,e4.K)("doorway-sun",`
/// The doorway in the shell's east face: its north and south jambs, metres
/// south of the face's north end, and its head over the floor; then the
/// wall's inner and outer faces, metres east.
const DOOR = vec3f(${e5.w.from.toFixed(4)}, ${e5.w.to.toFixed(4)}, ${e5.w.height.toFixed(4)});
const DOOR_FACES = vec2f(${sQ.B.toFixed(4)}, ${tp.G.toFixed(4)});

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
${s4}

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
  let leafy = step(${s0.foliage[0].at[0].toFixed(4)} + ${s0.foliage[0].at[1].toFixed(4)} * shrub.z, y);
  let at = vec2f(aside, y);
  // Six flat sides come a little inside the radius their corners stand on.
  let edge = radius * 0.93 * (1.0 - 0.32 * leafy * valueNoise(at * 15.0, ${s5(s3.outline)}));
  let cover = smoothstep(-soft, soft, edge - abs(aside))
    * smoothstep(-radius, radius, ahead);
  // Gaps between leaves, wider toward the outline, which a sun with width
  // blurs into an even thinning the farther the shadow falls.
  let thin = smoothstep(0.1, 0.95, abs(aside) / edge);
  let gaps = smoothstep(0.52, 0.74, valueNoise(at * 11.0, ${s5(s3.gaps)}));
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
`,sz,sI.f,sj,sJ.c,s2,td.f),s8=({shader:e,air:t},...r)=>`diagnostic(off, derivative_uniformity);

${(0,e4.a)([(0,e4.K)("air",`const AIR = ${sW(t)};`),e,sZ,sz,...r])}`,s7=(0,e4.K)("cube/entities/theme/dwelling/household/lib/household",`
/// The word of the room's side \`side\` (0 east, 1 south, 2 west, 3 north).
fn sideWord(s: Surf, side: u32) -> u32 {
  return hashOf(s.seed, side + 0x5du);
}

/// The word of the wall an upright point is on: sideWord of the side it closes.
fn wallWord(s: Surf) -> u32 {
  let eastWest = select(0u, 2u, s.normal.x > 0.0);
  let northSouth = select(1u, 3u, s.normal.z > 0.0);
  return
    sideWord(
      s,
      select(northSouth, eastWest, abs(s.normal.x) > abs(s.normal.z)),
    );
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
/// point, in metres east and south.
fn fromLamp(s: Surf, grid: i32) -> vec2f {
  let pitch = ROOM.xz / f32(grid);
  return (fract(s.p.xz / pitch) - 0.5) * pitch;
}

/// How brightly the room's own lamps burn right now, 0 to 1.
fn burning(s: Surf, lamps: Lamps) -> f32 {
  return lampLevel(s, vec2i(0), litOf(s), lamps.stutter);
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
`,sz,sI.f,sj),s9=(0,e4.K)("cube/entities/theme/dwelling/attic/config/attic",`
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
`,sz,sI.f,sF,sZ,s7),oe={name:"Attic",air:(0,sL.s)((0,sL.L)(2760210)),pillar:.018,dark:.38,sound:{footing:"hollow",hum:0,air:.3,echo:.5},decor:[{thing:"cardboard-box",perRoom:1.6},{thing:"crate",perRoom:.5},{thing:"mattress",perRoom:.3},{thing:"mannequin",perRoom:.15},{thing:"mirror",perRoom:.2},{thing:"rug",perRoom:.2},{thing:"tank",perRoom:.2},{thing:"ladder",perRoom:.2}],shader:{...s9,needs:[...s9.needs,sB("attic",{lamp:[3.6,2.3,1.05],ambient:[.006,.004,.003],grid:1,panel:[.1,.1],stutter:.12,visibility:15,exposure:1.1,glow:.3,fringe:.006,vignette:.5,noise:.026})]}},ot=(0,e4.K)("cube/entities/theme/dwelling/bathroom/config/bathroom",`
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
`,sF,sZ,s7,sD,sz,sI.f),or={name:"Bathroom",air:(0,sL.s)((0,sL.L)(0x9aa8a4)),pillar:.02,dark:.05,sound:{footing:"wet",hum:50,air:.25,echo:2.6},decor:[{thing:"mirror",perRoom:1},{thing:"drain",perRoom:.8},{thing:"pipe",perRoom:.8},{thing:"radiator",perRoom:.3},{thing:"curtain",perRoom:.4},{thing:"wet-floor-sign",perRoom:.1},{thing:"vent",perRoom:.4}],shader:{...ot,needs:[...ot.needs,sB("bathroom",{lamp:[1.25,1.45,1.5],ambient:[.012,.015,.015],grid:2,panel:[.26,.26],stutter:.08,visibility:22,exposure:1,glow:.24,fringe:.004,vignette:.3,noise:.014})]}},oa=(0,e4.K)("cube/entities/theme/dwelling/den/config/den",`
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
`,sz,sI.f,sF,sZ,sj,s7,sG,s_),ol=(0,sL.s)((0,sL.L)(787971)),on=(0,e4.K)("cube/entities/theme/dwelling/drawing/config/drawing",`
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
  let what = select(1.0, unitOf(roll), slot < PICTURES);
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
  let up = litOf(s);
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
`,sz,sI.f,sF,sZ,sj,s7,sG,s_),os=(0,sL.s)((0,sL.L)(0xd8cfb8)),oo=(0,e4.K)("cube/entities/theme/dwelling/garage/config/garage",`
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
  let away = toolAway(w, unitOf(roll));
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
`,sz,sI.f,sF,sZ,s7),oi={name:"Garage",air:(0,sL.s)((0,sL.L)(658446)),pillar:.02,dark:.2,sound:{footing:"concrete",hum:100,air:.1,echo:1.6},strewn:["pencil"],decor:[{thing:"cardboard-box",perRoom:1},{thing:"ladder",perRoom:.3},{thing:"barrel",perRoom:.3},{thing:"crate",perRoom:.4},{thing:"traffic-cone",perRoom:.2},{thing:"cable-reel",perRoom:.2},{thing:"socket",perRoom:.6},{thing:"fire-extinguisher",perRoom:.2}],shader:{...oo,needs:[...oo.needs,sB("garage",{lamp:[4.3,4.9,4.9],ambient:[.005,.006,.007],grid:1,panel:[1.5,.05],stutter:.25,visibility:40,exposure:1,glow:.18,fringe:.006,vignette:.45,noise:.022})]}},ou=(0,e4.K)("cube/entities/theme/dwelling/grandmother/config/grandmother",`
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
  let hung = boxAway(vec2f(alongWall(s), y) - middle, size);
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
`,sz,sI.f,sF,sZ,sj,s7,sG,s_),of=(0,sL.s)((0,sL.L)(1839626)),oc=(0,e4.K)("cube/entities/theme/dwelling/guest-room/config/guest-room",`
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
`,sz,sI.f,sF,sZ,s7),oh={name:"Guest room",air:(0,sL.s)((0,sL.L)(1444876)),pillar:.016,dark:.06,sound:{footing:"soft",hum:0,air:.02,echo:.12},decor:[{thing:"bed",perRoom:.7},{thing:"wardrobe",perRoom:.6},{thing:"mirror",perRoom:.6},{thing:"curtain",perRoom:.8},{thing:"armchair",perRoom:.3},{thing:"floor-lamp",perRoom:.4},{thing:"mattress",perRoom:.15}],shader:{...oc,needs:[...oc.needs,sB("guest-room",{lamp:[4.3,3,2.5],ambient:[.011,.008,.008],grid:1,panel:[.4,.4],stutter:0,visibility:40,exposure:1,glow:.2,fringe:.004,vignette:.4,noise:.014})]}},od=(0,e4.K)("cube/entities/theme/dwelling/hallway/config/hallway",`
/// Where a wall's painted doors stand, metres along it: the last centred
/// where a doorway may be cut, so a real door takes its place.
const DOORS = 4.0;
const LAST_DOOR = (DOORWAY_AT + DOORWAY_TO) * 0.5;
const FIRST_DOOR = ROOM.x - LAST_DOOR;
const DOOR_PITCH = (LAST_DOOR - FIRST_DOOR) / (DOORS - 1.0);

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
  let x = nearest.y;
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
  let casing = boxAway(vec2f(x, y - 0.5), vec2f(0.455, 1.6));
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

/// Light from under the doors of the room's closed sides, as the floor takes it.
fn spilled(s: Surf) -> vec3f {
  let toSide = toSides(s);
  var sum = vec3f(0.0);
  for (var side = 0u; side < 4u; side++) {
    if (!closedAt(s, side) || toSide[side] > 1.2) {
      continue;
    }
    let door = nearestDoor(select(s.p.x, s.p.z, (side & 1u) == 0u));
    let away = toSide[side];
    let fan = within(abs(door.y) - 0.34 - 0.25 * away, 0.08 + 0.3 * away);
    sum +=
      underDoor(sideWord(s, side), door.x, s.time) * fan * exp(-away * 5.0);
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
`,sz,sI.f,sF,sZ,s7),om={name:"Hallway",air:(0,sL.s)((0,sL.L)(1314312)),pillar:.016,dark:.1,sound:{footing:"wood",hum:0,air:.05,echo:.7},decor:[{thing:"mirror",perRoom:.4},{thing:"radiator",perRoom:.4},{thing:"rug",perRoom:.6},{thing:"wall-clock",perRoom:.2},{thing:"socket",perRoom:.5},{thing:"potted-plant",perRoom:.2}],shader:{...od,needs:[...od.needs,sB("hallway",{lamp:[4.4,3.2,1.8],ambient:[.01,.008,.006],grid:1,panel:[.34,.34],stutter:.06,visibility:45,exposure:1,glow:.16,fringe:.004,vignette:.4,noise:.016})]}},op=(0,e4.K)("cube/entities/theme/dwelling/kitchen/config/kitchen",`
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
`,sz,sI.f,sF,sZ,s7),og={name:"Kitchen",air:(0,sL.s)((0,sL.L)(1184264)),pillar:.016,dark:.08,sound:{footing:"tile",hum:100,air:.2,echo:.6},decor:[{thing:"wall-clock",perRoom:.5},{thing:"socket",perRoom:1},{thing:"bin",perRoom:.4},{thing:"radiator",perRoom:.3},{thing:"window",perRoom:.3},{thing:"curtain",perRoom:.3},{thing:"vent",perRoom:.4},{thing:"pipe",perRoom:.3}],shader:{...op,needs:[...op.needs,sB("kitchen",{lamp:[1.3,1.5,1.12],ambient:[.008,.01,.007],grid:2,panel:[.34,.34],stutter:.22,visibility:42,exposure:1,glow:.14,fringe:.005,vignette:.36,noise:.018})]}},ov=(0,e4.K)("cube/entities/theme/dwelling/laundry/config/laundry",`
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
`,sz,sI.f,sF,sZ,s7),ow={name:"Laundry",air:(0,sL.s)((0,sL.L)(856080)),pillar:.02,dark:.15,sound:{footing:"concrete",hum:100,air:.55,echo:1.3},decor:[{thing:"pipe",perRoom:1.2},{thing:"drain",perRoom:.6},{thing:"tank",perRoom:.3},{thing:"cardboard-box",perRoom:.5},{thing:"bin",perRoom:.3},{thing:"socket",perRoom:.6},{thing:"ladder",perRoom:.15},{thing:"vent",perRoom:.5}],shader:{...ov,needs:[...ov.needs,sB("laundry",{lamp:[1.5,1.66,1.6],ambient:[.006,.008,.008],grid:2,panel:[.06,1.2],stutter:.2,visibility:36,exposure:1,glow:.16,fringe:.005,vignette:.42,noise:.02})]}},ob=(0,e4.K)("cube/entities/theme/dwelling/nursery/config/nursery",`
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
  var sum = vec3f(0.0);
  for (var south = -1; south <= 1; south++) {
    for (var east = -1; east <= 1; east++) {
      let by = vec2i(east, south);
      let level = lampsBeside(s, by, 0.0);
      if (level <= 0.0) {
        continue;
      }
      let lamp =
        vec3f(
          (f32(east) + 0.5) * ROOM.x,
          ROOM.y - 0.1,
          (f32(south) + 0.5) * ROOM.z,
        );
      let to = lamp - s.p;
      let h2 = dot(to.xz, to.xz);
      let span = 1.0 - h2 * h2 / (ROOM.x * ROOM.x * ROOM.x * ROOM.x);
      if
        (span <= 0.0 || (east != 0 && south != 0 && !reachesAcross(s, by, to)))
      {
        continue;
      }
      let place = vec2u(vec2i(s.cell) + by) & vec2u(63u);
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
`,sz,sI.f,sF,sZ,sj,s7,sG),ox=(0,sL.s)((0,sL.L)(132107)),oy=(0,e4.K)("cube/entities/theme/dwelling/remembered/config/remembered",`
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
  let hung = step(unitOf(mix32(wall ^ 0x167u)), 0.75);
  paper = mix(paper, vec3f(0.1, 0.06, 0.03), within(frame, 0.004) * hung);
  paper = mix(paper, photo, glass * hung);

  let size =
    vec2f(
      0.25 + 0.4 * unitOf(mix32(wall ^ 0x169u)),
      1.1 + 1.1 * unitOf(mix32(wall ^ 0x16au)),
    );
  let q =
    vec2f(along - shortOfDoorway(0.8, size.x, unitOf(mix32(wall ^ 0x168u))), y);
  let leaf = boxAway(q, size);
  let doorway = within(leaf, 0.004) * step(0.35, unitOf(mix32(wall ^ 0x16bu)));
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
`,sz,sI.f,sF,sZ,s7),ok={name:"Somebody’s house",air:(0,sL.s)((0,sL.L)(5917498)),pillar:.016,dark:.14,sound:{footing:"carpet",hum:0,air:.08,echo:.9},decor:[{thing:"armchair",perRoom:.4},{thing:"bed",perRoom:.3},{thing:"wall-clock",perRoom:.3},{thing:"tv",perRoom:.2},{thing:"floor-lamp",perRoom:.3},{thing:"mirror",perRoom:.3},{thing:"staircase",perRoom:.05}],shader:{...oy,needs:[...oy.needs,sB("remembered",{lamp:[4.2,3.5,2.7],ambient:[.014,.012,.01],grid:1,panel:[.4,.4],stutter:.05,visibility:18,exposure:1.05,glow:.42,fringe:.014,vignette:.5,noise:.02})]}},oM=(0,e4.K)("cube/entities/theme/edge/pattern/lib/pattern",`
/// A colour's brightness as an eye weighs it.
fn luma(colour: vec3f) -> f32 {
  return dot(colour, vec3f(0.2126, 0.7152, 0.0722));
}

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
`,sz,sI.f),oS=(0,e4.K)("cube/entities/theme/edge/screen/lib/screen",`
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
`,sz,s_),oO=(0,e4.K)("cube/entities/theme/edge/clear-colour/config/clear-colour",`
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
`,sz,oM,oS,sZ,sj,s_),oR=(0,sL.s)((0,sL.L)(6591981)),oL=(0,e4.K)("cube/entities/theme/edge/cut-paper/config/cut-paper",`
const PAPERS =
  array<vec3f, 6>(
    vec3f(0.85, 0.73, 0.49),
    vec3f(0.71, 0.055, 0.022),
    vec3f(0.81, 0.39, 0.018),
    vec3f(0.006, 0.15, 0.17),
    vec3f(0.008, 0.013, 0.064),
    vec3f(0.85, 0.32, 0.34),
  );

/// The room's paper for its face number \`face\`, 0 to 3: four different
/// papers of the six, so no two faces of a room run together.
fn paperOf(s: Surf, face: u32) -> vec3f {
  let roll = hashOf(s.seed, 0x57u);
  let spread =
    select(vec4u(0u, 2u, 3u, 5u), vec4u(0u, 1u, 3u, 4u), (roll & 64u) != 0u);
  return PAPERS[(roll + spread[face]) % 6u];
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      // The two walls that face each other across a room share a paper.
      return
        matte(paperOf(s, select(2u, 3u, abs(s.normal.x) > abs(s.normal.z))));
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
`,sz,sI.f,oM,oS,sZ,sG,s_),oA=(0,sL.s)((0,sL.L)(0xeee3c8)),oT=(0,e4.K)("cube/entities/theme/edge/depth-buffer/config/depth-buffer",`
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
`,sz,oM,sZ,sG,s_),oE=(0,e4.K)("cube/entities/theme/edge/greybox/config/greybox",`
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
`,sz,sI.f,oM,sF,sZ,sj),oN={name:"Greybox",air:(0,sL.s)((0,sL.L)(2763565)),pillar:.03,dark:0,sound:{footing:"concrete",hum:100,air:.05,echo:1.1},decor:[{thing:"crate",perRoom:.8},{thing:"mannequin",perRoom:.3},{thing:"traffic-cone",perRoom:.3},{thing:"ladder",perRoom:.15},{thing:"staircase",perRoom:.1}],shader:{...oE,needs:[...oE.needs,sB("greybox",{lamp:[1.35,1.35,1.35],ambient:[.02,.02,.02],grid:2,panel:[1,1],stutter:0,visibility:60,exposure:1,glow:.1,fringe:.003,vignette:.3,noise:.01})]}},oz=(0,e4.K)("cube/entities/theme/edge/home/lib/carpet",`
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
`),oI=(0,e4.K)("cube/entities/theme/edge/home/config/home",`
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

/// A Leader in a gilt frame, sixty centimetres by eighty, under glass.
fn framed(s: Surf, roll: u32) -> Material {
  let at = (vec2f(alongWall(s), s.p.y) - vec2f(ROOM.x * 0.5, 1.4)) / 0.4;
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
  let wall =
    u32(s.normal.x > 0.5)
      + 2u * u32(s.normal.z > 0.5)
      + 4u * u32(abs(s.normal.x) > abs(s.normal.z));
  let roll = hashOf(s.seed, 0x68u + wall);
  // Eighty knots to the metre, hung in the middle of the wall.
  let size =
    vec2i(
      192 + 16 * i32((roll >> 14u) % 4u),
      104 + 8 * i32((roll >> 16u) % 3u),
    );
  let at =
    (vec2f(alongWall(s), s.p.y) - vec2f(ROOM.x * 0.5, 1.3)) / (vec2f(
      size,
    ) / 80.0) + 0.5;
  if ((roll >> 20u) % 8u == 0u) {
    return framed(s, roll >> 23u);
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
`,sz,sI.f,oM,sF,sZ,sj,oz),oF={name:"Home",air:(0,sL.s)((0,sL.L)(1839112)),pillar:.02,dark:0,sound:{footing:"wood",hum:50,air:0,echo:.3},decor:[{thing:"sofa",perRoom:.8},{thing:"armchair",perRoom:.6},{thing:"floor-lamp",perRoom:.6},{thing:"tv",perRoom:.5},{thing:"bookshelf",perRoom:.6},{thing:"rug",perRoom:.5},{thing:"potted-plant",perRoom:.6},{thing:"radiator",perRoom:.4},{thing:"wall-clock",perRoom:.3}],shader:{...oI,needs:[...oI.needs,sB("home",{lamp:[2.5,1.7,.85],ambient:[.014,.008,.004],grid:1,panel:[.4,.4],stutter:0,visibility:45,exposure:1.1,glow:.22,fringe:.003,vignette:.45,noise:.014})]}},o_=(0,e4.K)("cube/entities/theme/edge/missing-texture/config/missing-texture",`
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
`,sz,oM,sF,sZ,sj),oG={name:"Missing texture",air:(0,sL.s)((0,sL.L)(1311252)),pillar:.025,dark:.3,sound:{footing:"hollow",hum:0,air:.02,echo:1.4},decor:[{thing:"exit-sign",perRoom:.2},{thing:"crate",perRoom:.3},{thing:"monolith",perRoom:.1}],shader:{...o_,needs:[...o_.needs,sB("missing-texture",{lamp:[1.25,1.05,1.3],ambient:[.012,.004,.012],grid:2,panel:[.625,.625],stutter:.25,visibility:45,exposure:1,glow:.22,fringe:.006,vignette:.4,noise:.015})]}},oD=(0,e4.K)("cube/entities/theme/edge/normal-map/config/normal-map",`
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
`,sz,sI.f,oM,oS,sZ,sj,sG),oj=(0,sL.s)((0,sL.L)(8421631)),oP=(e,t,r)=>(0,e4.K)(`${e}/lit`,`
fn lamps() -> Lamps {
  return ${t};
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, ${r.toFixed(1)});
}
`,sj,sG),oC=(0,e4.K)("cube/entities/theme/edge/one-bit/config/one-bit",`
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
`,sz,sI.f,oM,oS,sF,sZ,sj,sG,s_),oW={name:"One bit",air:(0,sL.s)((0,sL.L)(263174)),pillar:.03,dark:.25,sound:{footing:"wood",hum:0,air:.05,echo:1.3},decor:[{thing:"window",perRoom:.4},{thing:"bookshelf",perRoom:.4},{thing:"armchair",perRoom:.3},{thing:"wall-clock",perRoom:.3},{thing:"ladder",perRoom:.1}],shader:{...oC,needs:[...oC.needs,oP("one-bit","Lamps(vec3f(2.2), vec3f(0.004), 1, vec2f(0.3, 0.3), 0.3)",35)]}},oq=(0,e4.K)("cube/entities/theme/edge/point-cloud/config/point-cloud",`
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
`,sz,sI.f,oM,oS,sZ,sG),oH=(0,e4.K)("cube/entities/theme/edge/sixteen-colour/config/sixteen-colour",`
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
`,sz,sI.f,oM,oS,sF,sZ,sj,sG,s_),oB={name:"Sixteen colours",air:(0,sL.s)((0,sL.L)(131594)),pillar:.035,dark:.2,sound:{footing:"concrete",hum:0,air:.1,echo:2.6},decor:[{thing:"barrel",perRoom:.8},{thing:"crate",perRoom:.6},{thing:"bench",perRoom:.2},{thing:"drain",perRoom:.2}],shader:{...oH,needs:[...oH.needs,oP("sixteen-colours","Lamps(vec3f(2.4, 2.0, 1.2), vec3f(0.01, 0.014, 0.04), 2, vec2f(0.35, 0.35), 0.4)",30)]}},o$=(0,e4.K)("cube/entities/theme/edge/static/config/static",`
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
`,sz,sI.f,oM,oS,sZ,sj,sG,s_),oU={name:"Static",air:(0,sL.s)((0,sL.L)(1711134)),pillar:.03,dark:.2,sound:{footing:"hollow",hum:15625,air:1,echo:.2},decor:[{thing:"tv",perRoom:1.5},{thing:"sofa",perRoom:.2},{thing:"mannequin",perRoom:.2},{thing:"payphone",perRoom:.2}],shader:{...o$,needs:[...o$.needs,oP("static","Lamps(vec3f(1.5, 1.6, 1.8), vec3f(0.02), 2, vec2f(0.4, 0.4), 0.7)",22)]}},oK=(0,e4.K)("cube/entities/theme/edge/test-card/config/test-card",`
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
  let across = clamp(alongWall(s) / ROOM.x, 0.0, 0.9999);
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
`,sz,oM,oS,sZ,sj,sG,s_),oY={name:"Test card",air:(0,sL.s)((0,sL.L)(329224)),pillar:.03,dark:.1,sound:{footing:"hollow",hum:1e3,air:0,echo:.6},decor:[{thing:"tv",perRoom:1},{thing:"wall-clock",perRoom:.4},{thing:"office-chair",perRoom:.3},{thing:"cable-reel",perRoom:.3}],shader:{...oK,needs:[...oK.needs,oP("test-card","Lamps(vec3f(1.1, 1.15, 1.3), vec3f(0.01), 2, vec2f(0.5, 0.5), 0.15)",40)]}},oV=(0,e4.K)("cube/entities/theme/edge/texture-test/config/texture-test",`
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
`,sz,sI.f,oM,sZ,sj),oZ={name:"Texture test",air:(0,sL.s)((0,sL.L)(1842210)),pillar:.025,dark:.05,sound:{footing:"hollow",hum:120,air:.05,echo:.9},decor:[{thing:"mannequin",perRoom:.4},{thing:"crate",perRoom:.4},{thing:"monolith",perRoom:.15},{thing:"mirror",perRoom:.2}],shader:{...oV,needs:[...oV.needs,sB("texture-test",{lamp:[1.3,1.32,1.4],ambient:[.015,.015,.018],grid:2,panel:[.6,.6],stutter:.05,visibility:55,exposure:1,glow:.12,fringe:.004,vignette:.35,noise:.012})]}},oX=(0,e4.K)("cube/entities/theme/edge/wireframe/config/wireframe",`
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
        lampMask(s.p.xz, 2, vec2f(1.0, 0.5)) - lampMask(
          s.p.xz,
          2,
          vec2f(0.94, 0.44),
        );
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
`,sz,oM,oS,sZ,sj,sG),oQ=(0,e4.K)("cube/entities/theme/laboratory/agar/config/agar",`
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
`,sz,sI.f,sZ,sj),oJ={name:"Agar plate",air:(0,sL.s)((0,sL.L)(1839363)),pillar:.016,dark:.1,sound:{footing:"soft",hum:60,air:.05,echo:.3},decor:[{thing:"tank",perRoom:.3},{thing:"lab-bench",perRoom:.2},{thing:"balloon",perRoom:.1},{thing:"rug",perRoom:.2}],shader:{...oQ,needs:[...oQ.needs,sB("agar",{lamp:[.75,.66,.46],ambient:[.02,.011,.002],grid:2,panel:[.7,.7],stutter:0,visibility:36,exposure:1.1,glow:.3,fringe:.006,vignette:.4,noise:.014})]}},o0=(0,e4.K)("cube/entities/theme/laboratory/bubble-chamber/config/bubble-chamber",`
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
`,sz,sI.f,sF,sZ,sj),o1={name:"Bubble chamber",air:(0,sL.s)((0,sL.L)(1288)),pillar:.018,dark:.25,sound:{footing:"metal",hum:25,air:.15,echo:3.5},decor:[{thing:"tank",perRoom:.3},{thing:"pipe",perRoom:.6},{thing:"ladder",perRoom:.15},{thing:"cable-reel",perRoom:.2}],shader:{...o0,needs:[...o0.needs,sB("bubble-chamber",{lamp:[.75,.95,1.1],ambient:[.001,.004,.005],grid:2,panel:[.26,.26],stutter:.5,visibility:50,exposure:1.2,glow:.4,fringe:.008,vignette:.6,noise:.035})]}},o2=(0,e4.K)("cube/entities/theme/laboratory/circuit-board/config/circuit-board",`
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
`,sz,sI.f,sF,sZ,sj),o3={name:"Circuit board",air:(0,sL.s)((0,sL.L)(133894)),pillar:.03,dark:.12,sound:{footing:"hollow",hum:180,air:.3,echo:1.1},decor:[{thing:"server-rack",perRoom:.8},{thing:"cable-reel",perRoom:.3},{thing:"monolith",perRoom:.2},{thing:"socket",perRoom:1},{thing:"vent",perRoom:.4}],shader:{...o2,needs:[...o2.needs,sB("circuit-board",{lamp:[1.3,1.5,1.2],ambient:[.003,.008,.005],grid:3,panel:[.22,.12],stutter:.1,visibility:48,exposure:1.15,glow:.3,fringe:.006,vignette:.42,noise:.016})]}},o5=(0,e4.K)("cube/entities/theme/laboratory/clean-room/config/clean-room",`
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
`,sz,sI.f,sF,sZ,sj),o4={name:"Clean room",air:(0,sL.s)((0,sL.L)(0xd3e0e4)),pillar:.02,dark:0,sound:{footing:"hollow",hum:120,air:.7,echo:.5},decor:[{thing:"lab-bench",perRoom:.6},{thing:"locker",perRoom:.5},{thing:"vent",perRoom:1},{thing:"bin",perRoom:.3},{thing:"mirror",perRoom:.15}],shader:{...o5,needs:[...o5.needs,sB("clean-room",{lamp:[1.25,1.36,1.42],ambient:[.03,.034,.036],grid:3,panel:[.12,1.35],stutter:0,visibility:34,exposure:1,glow:.2,fringe:.003,vignette:.22,noise:.008})]}},o6=(0,e4.K)("cube/entities/theme/laboratory/cold-room/config/cold-room",`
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
`,sz,sI.f,sF,sZ,sj),o8={name:"Cold room",air:(0,sL.s)((0,sL.L)(0x9ab6c6)),pillar:.02,dark:.15,sound:{footing:"metal",hum:50,air:.8,echo:.9},decor:[{thing:"crate",perRoom:1},{thing:"barrel",perRoom:.5},{thing:"tank",perRoom:.4},{thing:"locker",perRoom:.3},{thing:"pipe",perRoom:.8}],shader:{...o6,needs:[...o6.needs,sB("cold-room",{lamp:[1.5,2,2.4],ambient:[.012,.02,.028],grid:2,panel:[.9,.14],stutter:.1,visibility:21,exposure:1,glow:.3,fringe:.004,vignette:.3,noise:.014})]}},o7=(0,e4.K)("cube/entities/theme/laboratory/small-world/lib/small-world",`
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
`,sI.f),o9=(0,e4.K)("cube/entities/theme/laboratory/crystal/config/crystal",`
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
`,sI.f,o7,sz,sZ,sj),ie={name:"Crystal",air:(0,sL.s)((0,sL.L)(328720)),pillar:.026,dark:.1,sound:{footing:"tile",hum:0,air:.05,echo:3.2},decor:[{thing:"monolith",perRoom:.5},{thing:"mirror",perRoom:.5},{thing:"crate",perRoom:.15},{thing:"staircase",perRoom:.1}],shader:{...o9,needs:[...o9.needs,sB("crystal",{lamp:[1,1.06,1.35],ambient:[.008,.01,.02],grid:3,panel:[.16,.16],stutter:0,visibility:45,exposure:1.1,glow:.35,fringe:.012,vignette:.45,noise:.012})]}},it=(0,e4.K)("cube/entities/theme/laboratory/darkroom/config/darkroom",`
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
`,sz,sI.f,sF,sZ,sj),ir={name:"Darkroom",air:(0,sL.s)((0,sL.L)(655360)),pillar:.018,dark:.2,sound:{footing:"wet",hum:0,air:.1,echo:.4},decor:[{thing:"lab-bench",perRoom:.8},{thing:"tank",perRoom:.5},{thing:"curtain",perRoom:.6},{thing:"wall-clock",perRoom:.3},{thing:"bin",perRoom:.3},{thing:"drain",perRoom:.4}],shader:{...it,needs:[...it.needs,sB("darkroom",{lamp:[2.6,.1,.03],ambient:[.004,5e-4,3e-4],grid:2,panel:[.3,.22],stutter:0,visibility:30,exposure:1.5,glow:.4,fringe:.007,vignette:.5,noise:.03})]}},ia=(0,e4.K)("cube/entities/theme/laboratory/figure/config/figure",`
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
`,sI.f,o7,sz,sZ,sj,sG,sP,s_),il=(0,sL.s)((0,sL.L)(0xe9e2cf)),is=(0,e4.K)("cube/entities/theme/laboratory/fluorescence/config/fluorescence",`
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
`,sI.f,o7,sz,sZ,sP,sj),io={name:"Fluorescence",air:(0,sL.s)((0,sL.L)(2)),pillar:.02,dark:.3,sound:{footing:"soft",hum:0,air:.05,echo:2.6},decor:[{thing:"balloon",perRoom:.2},{thing:"mannequin",perRoom:.1},{thing:"floor-lamp",perRoom:.2},{thing:"tank",perRoom:.2}],shader:{...is,needs:[...is.needs,sB("fluorescence",{lamp:[.22,.1,.9],ambient:[0,0,.002],grid:2,panel:[.2,.2],stutter:0,visibility:45,exposure:1.2,glow:.5,fringe:.004,vignette:.4,noise:.02})]}},ii=(0,e4.K)("cube/entities/theme/laboratory/gel/config/gel",`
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
`,sz,sI.f,sF,sZ,sj),iu={name:"Gel",air:(0,sL.s)((0,sL.L)(327696)),pillar:.02,dark:.15,sound:{footing:"tile",hum:150,air:.1,echo:.8},decor:[{thing:"lab-bench",perRoom:.4},{thing:"tank",perRoom:.4},{thing:"bin",perRoom:.2},{thing:"socket",perRoom:.5},{thing:"cable-reel",perRoom:.15}],shader:{...ii,needs:[...ii.needs,sB("gel",{lamp:[.35,.12,1.1],ambient:[.004,.001,.012],grid:2,panel:[.08,1.5],stutter:.12,visibility:40,exposure:1.15,glow:.45,fringe:.006,vignette:.45,noise:.02})]}},ic=(0,e4.K)("cube/entities/theme/laboratory/incubator/config/incubator",`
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
`,sI.f,sz,sZ,sj,sG,sP,s_),ih=(0,sL.s)((0,sL.L)(2623536)),id=(0,e4.K)("cube/entities/theme/laboratory/membrane/config/membrane",`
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
  let pore = 1.0 - smoothstep(0.42, 0.5, r);
  let collar = (1.0 - smoothstep(0.7, 0.78, r)) * (1.0 - pore);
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
`,sI.f,o7,sz,sZ,sD,sj),im={name:"Membrane",air:(0,sL.s)((0,sL.L)(1311500)),pillar:.03,dark:.08,sound:{footing:"soft",hum:40,air:.25,echo:.6},decor:[{thing:"balloon",perRoom:.3},{thing:"pipe",perRoom:.4},{thing:"mattress",perRoom:.15},{thing:"curtain",perRoom:.2}],shader:{...id,needs:[...id.needs,sB("membrane",{lamp:[1.5,1.3,1.45],ambient:[.012,.004,.008],grid:2,panel:[1,1],stutter:0,visibility:30,exposure:1.1,glow:.28,fringe:.006,vignette:.45,noise:.014})]}},ip=(0,e4.K)("cube/entities/theme/laboratory/micrograph/config/micrograph",`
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
`,o7,sZ,sj,sG,sD,sP,sC,sz,sI.f),ig={name:"Micrograph",air:(0,sL.s)((0,sL.L)(328965)),pillar:.028,dark:.1,sound:{footing:"hollow",hum:220,air:.02,echo:.15},decor:[{thing:"monolith",perRoom:.4},{thing:"pipe",perRoom:.5},{thing:"crate",perRoom:.2},{thing:"ladder",perRoom:.15}],shader:ip},iv=(0,e4.K)("cube/entities/theme/laboratory/stained-section/config/stained-section",`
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
`,sI.f,o7,sz,sZ,sj,sG),iw=(0,sL.s)((0,sL.L)(0xf4eaee)),ib=(0,e4.K)("cube/entities/theme/laboratory/tunnelling-scan/config/tunnelling-scan",`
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
`,sI.f,o7,sz,sZ,sD,sj),ix={name:"Tunnelling scan",air:(0,sL.s)((0,sL.L)(656128)),pillar:.024,dark:.1,sound:{footing:"metal",hum:30,air:.02,echo:1.4},decor:[{thing:"monolith",perRoom:.4},{thing:"balloon",perRoom:.15},{thing:"staircase",perRoom:.15},{thing:"barrel",perRoom:.2}],shader:{...ib,needs:[...ib.needs,sB("tunnelling-scan",{lamp:[2.1,1.75,1.3],ambient:[.012,.006,.002],grid:1,panel:[.34,.34],stutter:0,visibility:38,exposure:1.15,glow:.3,fringe:.005,vignette:.45,noise:.022})]}},iy=(0,e4.K)("cube/entities/theme/laboratory/wafer/config/wafer",`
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
`,sz,sI.f,sF,sZ,sj),ik={name:"Wafer",air:(0,sL.s)((0,sL.L)(1182720)),pillar:.02,dark:.05,sound:{footing:"tile",hum:120,air:.6,echo:.7},decor:[{thing:"monolith",perRoom:.3},{thing:"lab-bench",perRoom:.3},{thing:"locker",perRoom:.3},{thing:"mirror",perRoom:.3},{thing:"vent",perRoom:.5}],shader:{...iy,needs:[...iy.needs,sB("wafer",{lamp:[1.7,1.25,.22],ambient:[.012,.008,5e-4],grid:2,panel:[1.2,.55],stutter:0,visibility:55,exposure:1.05,glow:.2,fringe:.004,vignette:.35,noise:.012})]}},iM=(0,e4.K)("cube/entities/theme/laboratory/wet-lab/config/wet-lab",`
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
`,sz,sI.f,sF,sZ,sj),iS={name:"Wet lab",air:(0,sL.s)((0,sL.L)(857104)),pillar:.022,dark:.06,sound:{footing:"wet",hum:100,air:.35,echo:1.9},decor:[{thing:"lab-bench",perRoom:1.2},{thing:"tank",perRoom:.4},{thing:"drain",perRoom:.7},{thing:"barrel",perRoom:.2},{thing:"pipe",perRoom:.6},{thing:"fire-extinguisher",perRoom:.2},{thing:"wet-floor-sign",perRoom:.15}],shader:{...iM,needs:[...iM.needs,sB("wet-lab",{lamp:[1.25,1.5,1.3],ambient:[.006,.01,.008],grid:2,panel:[.2,1.5],stutter:.15,visibility:42,exposure:1,glow:.16,fringe:.005,vignette:.36,noise:.016})]}},iO=(0,e4.K)("cube/entities/theme/leisure/shape/lib/shape",`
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
  let eastward = abs(s.normal.z) > 0.5;
  let along = select(world.y, world.x, eastward);
  let slide = select(s.view.z, s.view.x, eastward);
  let into = max(-dot(s.view, s.normal), 0.05);
  return vec2f(along + slide / into * depth, s.p.y + s.view.y / into * depth);
}
`,sz,sI.f),iR=(0,e4.K)("cube/entities/theme/leisure/airport-gate/config/airport-gate",`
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
`,sz,sI.f,sF,sZ,iO,sj),iL={name:"Gate",air:(0,sL.s)((0,sL.L)(856085)),pillar:.03,dark:.15,sound:{footing:"carpet",hum:400,air:.5,echo:1.2},decor:[{thing:"bench",perRoom:2.2},{thing:"bin",perRoom:.5},{thing:"vending-machine",perRoom:.3},{thing:"payphone",perRoom:.2},{thing:"potted-plant",perRoom:.4},{thing:"tv",perRoom:.3},{thing:"wall-clock",perRoom:.2},{thing:"socket",perRoom:.6}],shader:{...iR,needs:[...iR.needs,sB("airport-gate",{lamp:[1.2,1.25,1.3],ambient:[.008,.01,.014],grid:2,panel:[.18,1.8],stutter:.03,visibility:60,exposure:1.1,glow:.22,fringe:.005,vignette:.38,noise:.016})]}},iA=(0,e4.K)("cube/entities/theme/leisure/aquarium-tunnel/config/aquarium-tunnel",`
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
  let sun = exp(-dot(p, p) / 0.9) * lampLevel(s, vec2i(0), litOf(s), 0.05);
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
`,sz,sI.f,sF,sZ,iO,sj),iT={name:"Aquarium tunnel",air:(0,sL.s)((0,sL.L)(133650)),pillar:.02,dark:.12,sound:{footing:"carpet",hum:50,air:.25,echo:1.4},decor:[{thing:"bench",perRoom:.8},{thing:"tank",perRoom:.3},{thing:"potted-plant",perRoom:.2},{thing:"bin",perRoom:.2},{thing:"exit-sign",perRoom:.3},{thing:"balloon",perRoom:.1},{thing:"wet-floor-sign",perRoom:.15}],shader:{...iA,needs:[...iA.needs,sB("aquarium-tunnel",{lamp:[.5,1.5,1.9],ambient:[.004,.012,.018],grid:1,panel:[1.2,1.2],stutter:.05,visibility:40,exposure:1.2,glow:.3,fringe:.006,vignette:.45,noise:.018})]}},iE=(0,e4.K)("cube/entities/theme/leisure/arcade/config/arcade",`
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
  let trying = step(0.35, unitOf(hashOf(word, u32(s.time * 9.0))));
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
`,sz,sI.f,sF,sZ,sj,sG,iO),iN=(0,sL.s)((0,sL.L)(525330)),iz=(0,e4.K)("cube/entities/theme/leisure/ball-pit/config/ball-pit",`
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
`,sz,sI.f,sF,sZ,iO,sj),iI={name:"Ball pit",air:(0,sL.s)((0,sL.L)(1709072)),pillar:.035,dark:.02,sound:{footing:"hollow",hum:100,air:.1,echo:.4},strewn:["crayon"],decor:[{thing:"slide",perRoom:.9},{thing:"balloon",perRoom:.8},{thing:"mattress",perRoom:.5},{thing:"ladder",perRoom:.4},{thing:"bench",perRoom:.2},{thing:"wall-clock",perRoom:.1},{thing:"mannequin",perRoom:.05}],shader:{...iz,needs:[...iz.needs,sB("ball-pit",{lamp:[1.15,1.08,.94],ambient:[.014,.013,.011],grid:2,panel:[.625,.625],stutter:0,visibility:60,exposure:1.05,glow:.14,fringe:.004,vignette:.3,noise:.012})]}},iF=(0,e4.K)("cube/entities/theme/leisure/casino/config/casino",`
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
`,sz,sI.f,sF,sZ,iO,sj),i_={name:"Gaming floor",air:(0,sL.s)((0,sL.L)(1050120)),pillar:.03,dark:.02,sound:{footing:"carpet",hum:60,air:.2,echo:.5},decor:[{thing:"arcade-cabinet",perRoom:2},{thing:"armchair",perRoom:.8},{thing:"potted-plant",perRoom:.4},{thing:"floor-lamp",perRoom:.3},{thing:"mirror",perRoom:.4},{thing:"bin",perRoom:.2},{thing:"payphone",perRoom:.15}],shader:{...iF,needs:[...iF.needs,sB("casino",{lamp:[.75,.5,.26],ambient:[.008,.004,.004],grid:3,panel:[.2,.2],stutter:0,visibility:45,exposure:1.2,glow:.32,fringe:.006,vignette:.42,noise:.018})]}},iG=(0,e4.K)("cube/entities/theme/leisure/cinema-corridor/config/cinema-corridor",`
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
/// end of the wall and a strip of light where it meets the carpet.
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
  let run = alongWall(s);
  let near = vec2f(abs(min(run, ROOM.x - run) - SCONCE.x), h - SCONCE.y);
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
`,sz,sI.f,sF,sZ,iO,sj),iD={name:"Cinema corridor",air:(0,sL.s)((0,sL.L)(787716)),pillar:.03,dark:.08,sound:{footing:"carpet",hum:50,air:.1,echo:.35},decor:[{thing:"curtain",perRoom:.8},{thing:"exit-sign",perRoom:.5},{thing:"armchair",perRoom:.4},{thing:"bin",perRoom:.3},{thing:"vending-machine",perRoom:.15},{thing:"floor-lamp",perRoom:.15}],shader:{...iG,needs:[...iG.needs,sB("cinema-corridor",{lamp:[.55,.32,.15],ambient:[.006,.003,.002],grid:3,panel:[.13,.13],stutter:.05,visibility:40,exposure:1.25,glow:.3,fringe:.005,vignette:.45,noise:.022})]}},ij=(0,e4.K)("cube/entities/theme/leisure/glow-golf/config/glow-golf",`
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
`,sz,sI.f,sF,sZ,sj,sG,iO),iP=(0,sL.s)((0,sL.L)(328206)),iC=(0,e4.K)("cube/entities/theme/leisure/gymnasium/config/gymnasium",`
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
`,sz,sI.f,sF,sZ,iO,sj),iW={name:"Gymnasium",air:(0,sL.s)((0,sL.L)(1446411)),pillar:.03,dark:.03,sound:{footing:"wood",hum:100,air:.12,echo:2.6},decor:[{thing:"bench",perRoom:1},{thing:"chair-stack",perRoom:.5},{thing:"ladder",perRoom:.3},{thing:"traffic-cone",perRoom:.8},{thing:"mattress",perRoom:.4},{thing:"wall-clock",perRoom:.2},{thing:"fire-extinguisher",perRoom:.2}],shader:{...iC,needs:[...iC.needs,sB("gymnasium",{lamp:[1.55,1.42,1.15],ambient:[.012,.011,.009],grid:2,panel:[.7,.7],stutter:.04,visibility:60,exposure:1,glow:.12,fringe:.004,vignette:.32,noise:.012})]}},iq=(0,e4.K)("cube/entities/theme/leisure/ice-rink/config/ice-rink",`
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
`,sz,sI.f,sF,sZ,iO,sj),iH={name:"Ice rink",air:(0,sL.s)((0,sL.L)(2502196)),pillar:.02,dark:.05,sound:{footing:"tile",hum:120,air:.4,echo:2.8},decor:[{thing:"bench",perRoom:.8},{thing:"traffic-cone",perRoom:.6},{thing:"wall-clock",perRoom:.2},{thing:"bin",perRoom:.2},{thing:"wet-floor-sign",perRoom:.2},{thing:"vending-machine",perRoom:.1}],shader:{...iq,needs:[...iq.needs,sB("ice-rink",{lamp:[1.2,1.33,1.46],ambient:[.012,.015,.018],grid:2,panel:[.45,.45],stutter:.02,visibility:34,exposure:1,glow:.22,fringe:.004,vignette:.3,noise:.012})]}},iB=(0,e4.K)("cube/entities/theme/leisure/indoor-pool/config/indoor-pool",`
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
`,sz,sI.f,sF,sZ,sj,sG,iO),i$=(0,sL.s)((0,sL.L)(1715246)),iU=(0,e4.K)("cube/entities/theme/leisure/mall-atrium/config/mall-atrium",`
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
  let trying = step(0.4, unitOf(hashOf(word, u32(s.time * 11.0))));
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
`,sz,sI.f,sF,sZ,iO,sj),iK={name:"Mall atrium",air:(0,sL.s)((0,sL.L)(1710102)),pillar:.04,dark:.02,sound:{footing:"tile",hum:60,air:.3,echo:3},decor:[{thing:"potted-plant",perRoom:1.4},{thing:"bench",perRoom:.8},{thing:"bin",perRoom:.5},{thing:"mannequin",perRoom:.3},{thing:"vending-machine",perRoom:.2},{thing:"payphone",perRoom:.15},{thing:"wet-floor-sign",perRoom:.2},{thing:"shopping-cart",perRoom:.15}],shader:{...iU,needs:[...iU.needs,sB("mall-atrium",{lamp:[2.1,2.2,2.35],ambient:[.014,.014,.015],grid:1,panel:[2.6,2.6],stutter:0,visibility:80,exposure:1,glow:.16,fringe:.004,vignette:.3,noise:.012})]}},iY=(0,e4.K)("cube/entities/theme/leisure/metro-platform/config/metro-platform",`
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
  let run = alongWall(s);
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
`,sz,sI.f,sF,sZ,iO,sj),iV={name:"Platform",air:(0,sL.s)((0,sL.L)(921355)),pillar:.035,dark:.06,sound:{footing:"tile",hum:100,air:.7,echo:3.2},decor:[{thing:"bench",perRoom:1},{thing:"bin",perRoom:.5},{thing:"wall-clock",perRoom:.3},{thing:"payphone",perRoom:.2},{thing:"vending-machine",perRoom:.2},{thing:"exit-sign",perRoom:.3},{thing:"pipe",perRoom:.4},{thing:"fire-extinguisher",perRoom:.2}],shader:{...iY,needs:[...iY.needs,sB("metro-platform",{lamp:[1.25,1.42,1.15],ambient:[.02,.023,.018],grid:2,panel:[1.5,.12],stutter:.1,visibility:45,exposure:1.1,glow:.18,fringe:.006,vignette:.42,noise:.02})]}},iZ=(0,e4.K)("cube/entities/theme/leisure/painted-sky/config/painted-sky",`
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

/// A painter's clouds over \`at\`, 0 (sky) to 1 (the thick of one).
fn paintedCloud(at: vec2f, salt: u32) -> f32 {
  return smoothstep(0.58, 0.64, fbm(at, salt, 4));
}

/// Sky from a pale horizon up, cumulus at head height, two ranges of hills
/// with flowers on the nearer, all of it in emulsion that chips at the foot.
fn mural(s: Surf) -> Material {
  let h = s.p.y;
  let x = s.uv.x;
  let sky =
    mix(
      vec3f(0.5, 0.62, 0.68),
      vec3f(0.08, 0.26, 0.6),
      smoothstep(0.4, 2.3, h),
    );
  let puff = fbm(vec2f(x * 0.8, h * 1.9), 290u, 4) - 0.45 * abs(h - 1.6);
  let cloud = smoothstep(0.38, 0.43, puff);
  let lit =
    mix(
      vec3f(0.42, 0.44, 0.56),
      vec3f(0.74, 0.73, 0.68),
      smoothstep(0.38, 0.62, puff + 0.25 * (h - 1.6)),
    );
  let far = 0.72 + 0.1 * sin(x * 0.8 + 2.0) + 0.05 * sin(x * 2.3);
  let near = 0.42 + 0.13 * sin(x * 1.3) + 0.07 * sin(x * 3.1 + 1.0);
  let bloom = worley(vec2f(x, h) * 9.0, 291u);
  let flower =
    inside(bloom.x / 9.0 - 0.016)
      * step(0.5, bloom.y)
      * inside(h - near + 0.04);
  let petal =
    oneOf(
      bloom.y * 2.0 - 1.0,
      vec3f(0.6, 0.05, 0.04),
      vec3f(0.65, 0.5, 0.04),
      vec3f(0.7, 0.68, 0.62),
      vec3f(0.5, 0.1, 0.4),
    );
  var colour = mix(sky, lit, cloud);
  colour = mix(colour, vec3f(0.1, 0.27, 0.22), inside(h - far));
  colour =
    mix(
      colour,
      vec3f(0.12, 0.36, 0.06) * (0.8 + 0.4 * smoothstep(near - 0.3, near, h)),
      inside(h - near),
    );
  colour = mix(colour, petal, flower);
  let brush = valueNoise(vec2f(x * 14.0, h * 130.0), 292u);
  let chipped =
    step(
      0.9,
      fbm(vec2f(x, h) * 6.0, s.seed ^ 0x93u, 3) + 0.22 * exp(-h / 0.35),
    );
  let coat =
    mix(colour * (0.9 + 0.14 * brush), vec3f(0.36, 0.35, 0.32), chipped);
  return
    embossed(
      s,
      polished(coat, 0.14 * (1.0 - chipped)),
      0.5 * brush - chipped,
      0.002,
    );
}

/// More sky overhead, and round every lamp a sun with its rays painted on.
fn sunned(s: Surf) -> Material {
  let p = s.p.xz - ROOM.xz * 0.5;
  let r = length(p);
  let disc = inside(r - 0.42);
  let wave = 0.06 * sin(atan2(p.y, p.x) * 3.0 + f32(s.seed & 7u));
  let ray =
    step(0.5, fract(atan2(p.y, p.x) * 14.0 / 6.2832))
      * inside(r - 0.98 - wave)
      * (1.0 - inside(r - 0.5));
  let cloud = paintedCloud(s.uv * 0.7, 294u);
  let sky = mix(vec3f(0.07, 0.22, 0.55), vec3f(0.7, 0.7, 0.68), 0.9 * cloud);
  let brush = valueNoise(s.uv * vec2f(120.0, 14.0), 295u);
  let paint = mix(sky, vec3f(0.72, 0.52, 0.04), ray) * (0.9 + 0.14 * brush);
  let level = lampLevel(s, vec2i(0), litOf(s), 0.0);
  return
    embossed(
      s,
      glowing(paint, lamps().colour * (2.2 * disc * level)),
      0.5 * brush,
      0.002,
    );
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
`,sz,sI.f,sZ,sj,sG,iO,s_),iX=(0,sL.s)((0,sL.L)(1844272)),iQ=(0,e4.K)("cube/entities/theme/leisure/supermarket/config/supermarket",`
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
`,sz,sI.f,sF,sZ,iO,sj),iJ={name:"Supermarket, 3 am",air:(0,sL.s)((0,sL.L)(1184790)),pillar:.03,dark:.05,sound:{footing:"tile",hum:120,air:.45,echo:1.1},decor:[{thing:"shopping-cart",perRoom:1.2},{thing:"cardboard-box",perRoom:.9},{thing:"wet-floor-sign",perRoom:.3},{thing:"crate",perRoom:.4},{thing:"bin",perRoom:.2},{thing:"ladder",perRoom:.15},{thing:"exit-sign",perRoom:.15},{thing:"balloon",perRoom:.1}],shader:{...iQ,needs:[...iQ.needs,sB("supermarket",{lamp:[1.02,1.15,1.25],ambient:[.012,.014,.016],grid:2,panel:[.16,2.2],stutter:.12,visibility:55,exposure:1.05,glow:.14,fringe:.005,vignette:.3,noise:.014})]}},i0=(0,e4.K)("cube/entities/theme/leisure/underpass/config/underpass",`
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
`,sz,sI.f,sF,sZ,iO,sj),i1={name:"Underpass",air:(0,sL.s)((0,sL.L)(1839109)),pillar:.035,dark:.2,sound:{footing:"wet",hum:100,air:.55,echo:2.4},decor:[{thing:"drain",perRoom:.8},{thing:"pipe",perRoom:.8},{thing:"bin",perRoom:.3},{thing:"traffic-cone",perRoom:.3},{thing:"shopping-cart",perRoom:.2},{thing:"cardboard-box",perRoom:.5},{thing:"mattress",perRoom:.15},{thing:"payphone",perRoom:.1}],shader:{...i0,needs:[...i0.needs,sB("underpass",{lamp:[3.4,1.75,.42],ambient:[.008,.004,.001],grid:1,panel:[.5,.22],stutter:.3,visibility:24,exposure:1.15,glow:.3,fringe:.007,vignette:.5,noise:.03})]}},i2=(0,e4.K)("cube/entities/theme/workplace/stencil/lib/stencil",`
/// Whether a wall, read from inside its room, runs from its east or south
/// end rather than its west or north.
fn readsBackward(s: Surf) -> bool {
  return s.normal.z - s.normal.x < 0.0;
}

/// Metres along a wall from its left end, as someone in its room facing it
/// reads it: unlike \`s.uv.x\` it is never mirrored and starts at the corner.
fn wallAlong(s: Surf) -> f32 {
  let right = vec2f(s.normal.z, -s.normal.x);
  return dot(s.p.xz, right) + select(0.0, ROOM.x, readsBackward(s));
}

/// \`wallAlong\` from the left edge of a mark \`wide\` metres across, set
/// \`inset\` metres in from its wall's west or north end, which no doorway is
/// cut beside: it reads the right way round on every wall, at the left end
/// of some and the right end of others.
fn markAlong(s: Surf, inset: f32, wide: f32) -> f32 {
  return wallAlong(s) - select(inset, ROOM.x - inset - wide, readsBackward(s));
}

/// Metres from a floor's point to the nearest closed wall of its room; 9
/// in a room with none.
fn wallInset(s: Surf) -> f32 {
  let toSide = toSides(s);
  var inset = 9.0;
  for (var side = 0u; side < 4u; side++) {
    if (closedAt(s, side)) {
      inset = min(inset, toSide[side]);
    }
  }
  return inset;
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
`,sz),i3=(0,e4.K)("cube/entities/theme/workplace/conference-hotel/config/conference-hotel",`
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
/// enough in that the one beside a doorway clears its frame, and metres up.
const SCONCE = vec2f(ROOM.x - DOORWAY_AT + 0.35, 1.66);

/// From the nearer wall light to the point on its wall: x along, y up.
fn fromSconce(s: Surf) -> vec2f {
  let along = wallAlong(s);
  return vec2f(min(along, ROOM.x - along) - SCONCE.x, s.p.y - SCONCE.y);
}

/// The wall lights' glow on what stands before them, a door and its frame
/// among it: the two lights of each closed wall, each a lamp a shade's depth
/// off its wall, falling off with distance and with the slant it is met at.
fn sconceGlow(s: Surf, normal: vec3f) -> f32 {
  let ends = vec2f(SCONCE.x, ROOM.x - SCONCE.x);
  let off = 0.15;
  var glow = 0.0;
  for (var side = 0u; side < 4u; side++) {
    if (!closedAt(s, side)) {
      continue;
    }
    for (var end = 0u; end < 2u; end++) {
      let a = ends[end];
      var lamp = vec3f(ROOM.x - off, SCONCE.y, a);
      if (side == 1u) {
        lamp = vec3f(a, SCONCE.y, ROOM.z - off);
      } else if (side == 2u) {
        lamp = vec3f(off, SCONCE.y, a);
      } else if (side == 3u) {
        lamp = vec3f(a, SCONCE.y, off);
      }
      let to = lamp - s.p;
      let far = length(to);
      glow += max(dot(normal, to / far), 0.0) / (1.0 + 5.0 * far * far);
    }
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
  let inset = wallInset(s);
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
  let can = 1.0 - smoothstep(0.1, 0.108, r);
  let trim = band(r, 0.125, 0.035);
  let level = lampLevel(s, vec2i(0), litOf(s), lamps().stutter);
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
`,sz,sI.f,sF,sZ,i2,sj,sG),i5=(0,sL.s)((0,sL.L)(1708040)),i4=(0,e4.K)("cube/entities/theme/workplace/open-plan/config/open-plan",`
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
`,sz,sI.f,sF,sZ,sj),i6={name:"Open plan",air:(0,sL.s)((0,sL.L)(1053455)),pillar:.03,dark:0,sound:{footing:"carpet",hum:120,air:.3,echo:.5},decor:[{thing:"desk",perRoom:1.2},{thing:"office-chair",perRoom:1.5},{thing:"cubicle-screen",perRoom:.8},{thing:"filing-cabinet",perRoom:.5},{thing:"water-cooler",perRoom:.25},{thing:"copier",perRoom:.25},{thing:"bin",perRoom:.5},{thing:"vent",perRoom:.5}],shader:{...i4,needs:[...i4.needs,sB("open-plan",{lamp:[1.2,1.34,1.22],ambient:[.009,.011,.01],grid:2,panel:[.6,1.2],stutter:0,visibility:45,exposure:1,glow:.12,fringe:.005,vignette:.35,noise:.016})]}},i8=(0,e4.K)("cube/entities/theme/workplace/parking-level/config/parking-level",`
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
`,sz,sI.f,sF,sZ,i2,sj),i7={name:"Parking level",air:(0,sL.s)((0,sL.L)(1314054)),pillar:.045,dark:.22,sound:{footing:"concrete",hum:120,air:.4,echo:3.8},decor:[{thing:"traffic-cone",perRoom:.5},{thing:"shopping-cart",perRoom:.15},{thing:"pipe",perRoom:.6},{thing:"drain",perRoom:.5},{thing:"exit-sign",perRoom:.3},{thing:"fire-extinguisher",perRoom:.3},{thing:"barrel",perRoom:.1},{thing:"payphone",perRoom:.05}],shader:{...i8,needs:[...i8.needs,sB("parking-level",{lamp:[1.75,1.1,.48],ambient:[.012,.008,.004],grid:2,panel:[.12,1.3],stutter:.25,visibility:30,exposure:1.05,glow:.22,fringe:.006,vignette:.45,noise:.024})]}},i9=(0,e4.K)("cube/entities/theme/workplace/reception/config/reception",`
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
  let panel = lampMask(s.p.xz, 2, vec2f(1.2));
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
`,sz,sI.f,sF,sZ,sj),ue={name:"Reception",air:(0,sL.s)((0,sL.L)(1512463)),pillar:.03,dark:0,sound:{footing:"tile",hum:100,air:.15,echo:1.6},decor:[{thing:"potted-plant",perRoom:2},{thing:"bench",perRoom:1},{thing:"wall-clock",perRoom:1},{thing:"notice-board",perRoom:1}],shader:{...i9,needs:[...i9.needs,(x={ambient:[.022,.02,.019],shrubs:[{at:[4.415,.4252],draw:.9588},{at:[.441,.585],draw:.8749}],boxes:[{min:[.1,0,3.42],max:[.5,.42,3.47]},{min:[.09,.42,2.075],max:[.21,.46,3.575]},{min:[.23,.42,2.075],max:[.35,.46,3.575]},{min:[.37,.42,2.075],max:[.49,.46,3.575]},{min:[.07,.58,2.075],max:[.1,.68,3.575]},{min:[.07,.74,2.075],max:[.1,.84,3.575]},{min:[.1,.42,3.42],max:[.14,.86,3.47]}],floor:[.27,.24,.2],walls:[.26,.26,.19],visibility:70,exposure:1.5,glow:.14,fringe:.004,vignette:.3,noise:.012},l=(0,sQ.I)(sJ.K).map(({middle:e,facing:t,flux:r})=>{let a=t[1]>.5?x.floor:x.walls,l=[a[0]*r*sJ.d[0],a[1]*r*sJ.d[1],a[2]*r*sJ.d[2]];return`Bounce(${sW(e)}, ${sW(t)}, ${sW(l)})`}),n=x.shrubs.map(({at:[e,t],draw:r})=>{let[a,,l]=(0,tm.u)([e,0,t],tp.G);return`vec3f(${a.toFixed(4)}, ${l.toFixed(4)}, ${r.toFixed(4)})`}),o=(s=x.boxes.map(({min:e,max:t})=>`Slab(${sW(e)}, ${sW(t)})`)).length>0?s:["Slab(vec3f(-9.0), vec3f(-9.0))"],(0,e4.K)("reception/sunlit",`
/// A part of a thing standing in the beam, as the box it fills.
struct Slab {
  low: vec3f,
  high: vec3f,
};

const SLABS = array<Slab, ${String(o.length)}>(
  ${o.join(",\n  ")},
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

const SHRUBS = array<vec3f, ${String(n.length)}>(${n.join(", ")});

fn sunShade(p: vec3f, dir: vec3f) -> f32 {
  var shade = 1.0;
  for (var i = 0; i < ${String(n.length)}; i++) {
    shade *= shrubShade(p, dir, SHRUBS[i]);
  }
  for (var i = 0; i < ${String(o.length)}; i++) {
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

const BOUNCES = array<Bounce, ${String(l.length)}>(
  ${l.join(",\n  ")},
);

fn sunBounce(p: vec3f, normal: vec3f) -> vec3f {
  var sum = vec3f(0.0);
  for (var i = 0; i < ${String(l.length)}; i++) {
    let bounce = BOUNCES[i];
    sum += bounce.light * patchLight(p, normal, bounce.at, bounce.facing);
  }
  return sum;
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return ${sq(`sunlitRoom(s, m, ${sW(x.ambient)})`,x)} + sunShaft(s);
}
${sH(x)}
`,s6,sG))]}},ut=(0,e4.K)("cube/entities/theme/workplace/school-corridor/config/school-corridor",`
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
`,sz,sI.f,sF,sZ,sj),ur={name:"School corridor",air:(0,sL.s)((0,sL.L)(725010)),pillar:.025,dark:.12,sound:{footing:"tile",hum:100,air:.1,echo:2.2},strewn:["crayon"],decor:[{thing:"locker",perRoom:1.5},{thing:"bench",perRoom:.4},{thing:"radiator",perRoom:.5},{thing:"notice-board",perRoom:.4},{thing:"wet-floor-sign",perRoom:.1},{thing:"exit-sign",perRoom:.15}],shader:{...ut,needs:[...ut.needs,sB("school-corridor",{lamp:[1.3,1.44,1.52],ambient:[.006,.008,.01],grid:2,panel:[.16,1.4],stutter:.3,visibility:38,exposure:1,glow:.16,fringe:.006,vignette:.4,noise:.02})]}},ua=(0,e4.K)("cube/entities/theme/workplace/server-floor/config/server-floor",`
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
    let toSide = toSides(s);
    var wash = 0.0;
    for (var side = 0u; side < 4u; side++) {
      if (closedAt(s, side)) {
        wash += exp(-toSide[side] / 0.45);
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
`,sz,sI.f,sF,sZ,i2,sj,sG),ul=(0,sL.s)((0,sL.L)(198416)),un=(0,e4.K)("cube/entities/theme/workplace/service-corridor/config/service-corridor",`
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
    band(wallInset(s), 0.4, 0.09) * smoothstep(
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
`,sz,sI.f,sF,sZ,i2,sj),us={name:"Service corridor",air:(0,sL.s)((0,sL.L)(1053202)),pillar:.02,dark:.06,sound:{footing:"concrete",hum:100,air:.6,echo:1.8},decor:[{thing:"crate",perRoom:.5},{thing:"cardboard-box",perRoom:.8},{thing:"shopping-cart",perRoom:.2},{thing:"bin",perRoom:.4},{thing:"fire-extinguisher",perRoom:.3},{thing:"vent",perRoom:.4},{thing:"wet-floor-sign",perRoom:.15},{thing:"mannequin",perRoom:.04},{thing:"ladder",perRoom:.08}],shader:{...un,needs:[...un.needs,sB("service-corridor",{lamp:[1.25,1.45,1.3],ambient:[.007,.009,.008],grid:2,panel:[2.36,.09],stutter:.06,visibility:55,exposure:1,glow:.18,fringe:.005,vignette:.38,noise:.016})]}},uo=(0,e4.K)("cube/entities/theme/workplace/stairwell/config/stairwell",`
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
  let level = lampLevel(s, vec2i(0), litOf(s), lamps().stutter);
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
`,sz,sI.f,sF,sZ,i2,sj),ui=[[ue,oi,or,ow,iJ,og,oh,oe,{name:"Den",air:ol,pillar:.016,dark:.1,sound:{footing:"soft",hum:0,air:.04,echo:.2},decor:[{thing:"sofa",perRoom:.8},{thing:"armchair",perRoom:.6},{thing:"tv",perRoom:.6},{thing:"bookshelf",perRoom:.5},{thing:"floor-lamp",perRoom:.4},{thing:"rug",perRoom:.3},{thing:"cardboard-box",perRoom:.2}],shader:oa},o8,oY],[i6,{name:"Stairwell landing",air:(0,sL.s)((0,sL.L)(790541)),pillar:.035,dark:.14,sound:{footing:"concrete",hum:50,air:.3,echo:3.4},decor:[{thing:"staircase",perRoom:.35},{thing:"pipe",perRoom:.8},{thing:"fire-extinguisher",perRoom:.4},{thing:"exit-sign",perRoom:.5},{thing:"bin",perRoom:.1},{thing:"traffic-cone",perRoom:.05}],shader:{...uo,needs:[...uo.needs,sB("stairwell",{lamp:[2.1,2.4,1.9],ambient:[.006,.008,.006],grid:1,panel:[.3,.3],stutter:.2,visibility:30,exposure:1.1,glow:.2,fringe:.006,vignette:.45,noise:.022})]}},i7,iV,{name:"Conference hotel",air:i5,pillar:.04,dark:.3,sound:{footing:"carpet",hum:60,air:.25,echo:.4},decor:[{thing:"whiteboard",perRoom:.15},{thing:"chair-stack",perRoom:.8},{thing:"potted-plant",perRoom:.6},{thing:"armchair",perRoom:.4},{thing:"mirror",perRoom:.3},{thing:"water-cooler",perRoom:.15},{thing:"curtain",perRoom:.3},{thing:"payphone",perRoom:.1},{thing:"exit-sign",perRoom:.2}],shader:i3},iL,{name:"Server floor",air:ul,pillar:.02,dark:.4,sound:{footing:"hollow",hum:180,air:.9,echo:.5},decor:[{thing:"server-rack",perRoom:1.6},{thing:"cable-reel",perRoom:.2},{thing:"vent",perRoom:.6},{thing:"crate",perRoom:.15},{thing:"fire-extinguisher",perRoom:.3},{thing:"office-chair",perRoom:.08},{thing:"ladder",perRoom:.06},{thing:"monolith",perRoom:.02}],shader:ua},oN,oZ,{name:"Normals",air:oj,pillar:.03,dark:0,sound:{footing:"tile",hum:0,air:.1,echo:1.2},decor:[{thing:"monolith",perRoom:.3},{thing:"barrel",perRoom:.4},{thing:"bench",perRoom:.3},{thing:"staircase",perRoom:.1}],shader:oD},{name:"Point cloud",air:[0,0,0],pillar:.03,dark:0,sound:{footing:"hollow",hum:0,air:.02,echo:3},decor:[{thing:"mannequin",perRoom:.4},{thing:"ladder",perRoom:.2},{thing:"chair-stack",perRoom:.3},{thing:"potted-plant",perRoom:.3},{thing:"staircase",perRoom:.1}],shader:oq}],[ur,{name:"Playground under a painted sky",air:iX,pillar:.02,dark:.03,sound:{footing:"soft",hum:0,air:.1,echo:.9},strewn:["crayon"],decor:[{thing:"slide",perRoom:.7},{thing:"balloon",perRoom:.6},{thing:"bench",perRoom:.5},{thing:"traffic-cone",perRoom:.3},{thing:"ladder",perRoom:.3},{thing:"potted-plant",perRoom:.4},{thing:"bin",perRoom:.2}],shader:iZ},{name:"My house",air:os,pillar:.018,dark:.1,sound:{footing:"hollow",hum:0,air:.02,echo:.15},strewn:["crayon"],decor:[{thing:"bed",perRoom:.3},{thing:"sofa",perRoom:.3},{thing:"tv",perRoom:.3},{thing:"potted-plant",perRoom:.5},{thing:"balloon",perRoom:.4},{thing:"armchair",perRoom:.3},{thing:"bookshelf",perRoom:.2}],shader:on},{name:"Nursery, night",air:ox,pillar:.016,dark:.12,sound:{footing:"carpet",hum:0,air:.02,echo:.25},strewn:["crayon"],decor:[{thing:"bed",perRoom:.8},{thing:"wardrobe",perRoom:.5},{thing:"bookshelf",perRoom:.4},{thing:"balloon",perRoom:.3},{thing:"curtain",perRoom:.5},{thing:"window",perRoom:.4},{thing:"slide",perRoom:.08},{thing:"cardboard-box",perRoom:.3}],shader:ob},i1,iI,iW,iK,iH,{name:"Grandmother’s",air:of,pillar:.016,dark:.06,sound:{footing:"carpet",hum:0,air:.03,echo:.3},strewn:["crayon"],decor:[{thing:"armchair",perRoom:1},{thing:"sofa",perRoom:.4},{thing:"floor-lamp",perRoom:.5},{thing:"tv",perRoom:.3},{thing:"wall-clock",perRoom:.4},{thing:"bookshelf",perRoom:.3},{thing:"curtain",perRoom:.5},{thing:"potted-plant",perRoom:.5}],shader:ou},{name:"Fig. 49",air:il,pillar:.022,dark:0,sound:{footing:"hollow",hum:0,air:.02,echo:.1},decor:[{thing:"whiteboard",perRoom:.1},{thing:"desk",perRoom:.3},{thing:"bookshelf",perRoom:.3},{thing:"ladder",perRoom:.1}],shader:ia}],[{name:"Indoor pool",air:i$,pillar:.035,dark:.04,sound:{footing:"wet",hum:50,air:.35,echo:3.4},decor:[{thing:"pool-ladder",perRoom:.6},{thing:"drain",perRoom:.5},{thing:"bench",perRoom:.3},{thing:"wet-floor-sign",perRoom:.2},{thing:"potted-plant",perRoom:.3},{thing:"wall-clock",perRoom:.15},{thing:"locker",perRoom:.2}],shader:iB},{name:"Arcade",air:iN,pillar:.025,dark:.1,sound:{footing:"carpet",hum:60,air:.15,echo:.6},decor:[{thing:"arcade-cabinet",perRoom:4.5},{thing:"cocktail-cabinet",perRoom:.35},{thing:"vending-machine",perRoom:.4},{thing:"chair-stack",perRoom:.2},{thing:"bin",perRoom:.3},{thing:"exit-sign",perRoom:.2},{thing:"payphone",perRoom:.15},{thing:"socket",perRoom:.6}],shader:iE},iD,{name:"Glow golf",air:iP,pillar:.02,dark:0,sound:{footing:"carpet",hum:60,air:.15,echo:.5},strewn:["pencil"],decor:[{thing:"traffic-cone",perRoom:.6},{thing:"barrel",perRoom:.5},{thing:"monolith",perRoom:.2},{thing:"balloon",perRoom:.4},{thing:"bench",perRoom:.3},{thing:"bin",perRoom:.2},{thing:"exit-sign",perRoom:.3}],shader:ij},iT,ir,ie,o3,{name:"Flat fields",air:oA,pillar:.035,dark:0,sound:{footing:"soft",hum:0,air:0,echo:.2},decor:[{thing:"armchair",perRoom:.4},{thing:"potted-plant",perRoom:.5},{thing:"floor-lamp",perRoom:.3},{thing:"balloon",perRoom:.2}],shader:oL},i_,oB],[o4,ik,iS,oJ,iu,io,ig,im,{name:"Stained section",air:iw,pillar:.02,dark:0,sound:{footing:"soft",hum:0,air:.1,echo:.2},decor:[{thing:"lab-bench",perRoom:.3},{thing:"mannequin",perRoom:.08},{thing:"mirror",perRoom:.2},{thing:"bin",perRoom:.1}],shader:iv},ix,o1],[us,ok,{name:"Incubator",air:ih,pillar:.022,dark:.1,sound:{footing:"carpet",hum:60,air:.45,echo:.3},decor:[{thing:"radiator",perRoom:.8},{thing:"tank",perRoom:.3},{thing:"bed",perRoom:.15},{thing:"pipe",perRoom:.5},{thing:"vent",perRoom:.5},{thing:"office-chair",perRoom:.2}],shader:ic},oG,{name:"Wireframe",air:[0,0,0],pillar:.03,dark:0,sound:{footing:"hollow",hum:60,air:0,echo:2.4},decor:[{thing:"monolith",perRoom:.3},{thing:"crate",perRoom:.5},{thing:"staircase",perRoom:.15},{thing:"arcade-cabinet",perRoom:.1}],shader:oX},{name:"Depth buffer",air:[0,0,0],pillar:.04,dark:0,sound:{footing:"soft",hum:0,air:.3,echo:.1},decor:[{thing:"monolith",perRoom:.4},{thing:"mannequin",perRoom:.3},{thing:"bench",perRoom:.3},{thing:"barrel",perRoom:.3},{thing:"staircase",perRoom:.1}],shader:oT},oF,oW,oU,{name:"Clear colour",air:oR,pillar:.02,dark:.15,sound:{footing:"soft",hum:0,air:0,echo:4},decor:[{thing:"bench",perRoom:.2},{thing:"balloon",perRoom:.15}],shader:oO},om]],uu=Object.fromEntries(ui.flatMap((e,t)=>e.map((e,r)=>[1+t+ui.length*r,e])));function uf(e){let t=uu[e];if(void 0===t)throw RangeError(`floor ${String(e)} has no theme`);return t}var uc=e.i(961820);function uh(e){let t=e>>>0;return t^=t>>>16,t=Math.imul(t,0x7feb352d)>>>0,t^=t>>>15,t=Math.imul(t,0x846ca68b)>>>0,(t^=t>>>16)>>>0}let ud=2*Math.PI;function um(e){let t=0;return()=>2*((uh((e^uh((t+=1)+0x9e3779b9))>>>0)>>>8)/0x1000000)-1}let up=e=>(e()+1)/2,ug=(e,t)=>e<0?0:Math.exp(-6.9*e/t),uv=(e,t)=>Math.exp(-6.9/(e*t)),uw=e=>e<=0||e>=1?0:Math.sin(Math.PI*e)**2,ub=(e,t)=>Math.max(1,Math.round(e*t));function ux(e,t,r){let a=ub(e,t),l=Math.max(1,Math.min(a,Math.round(.004*t))),n=new Float32Array(a),s=0;return{rate:t,samples:n,render:e=>{let o=Math.min(a,s+e);for(;s<o;s+=1)n[s]=Math.tanh(r(s/t,s))*Math.min(1,(a-1-s)/l);return s===a}}}function uy(e,t,r){let{samples:a,render:l}=ux(e,t,r);return l(1/0),a}let uk=({hz:e,dies:t,force:r},a,l=1)=>a<0?0:r*Math.sin(ud*e*l*a)*ug(a,t);function uM(e,t,r){let a=ub(e,t),l=new Float32Array(a),n=0;return{rate:t,seconds:e,samples:l,render:e=>{let t=Math.min(a,n+e);for(;n<t;n+=1)l[n]=r(n,a);return n===a}}}function uS(e,t,r,a){let l=ub(e,r),n=ub(t,r),s=new Float32Array(l+n),o=new Float32Array(l),i=0;return{rate:r,seconds:e,samples:o,render:e=>{if(i===s.length)return!0;let t=Math.min(s.length,i+e);for(;i<t;i+=1)s[i]=a(i,l);return!(i<s.length)&&((()=>{let e=0;for(let t=0;t<l;t+=1){let r=s[t]??0,a=t/n,i=a<1?Math.sqrt(a)*r+Math.sqrt(1-a)*(s[l+t]??0):r;o[t]=i,e+=i*i}let t=.2/Math.sqrt(e/l||1);for(let e=0;e<l;e+=1)o[e]=Math.tanh((o[e]??0)*t)})(),!0)}}}var uO=e.i(939979);let uR={carpet:{seconds:.16,thump:{hz:70,dies:.05,force:.5},scuff:{hz:900,dies:.07,force:.4,resonance:.7,sweep:0},click:0,modes:[]},tile:{seconds:.14,thump:{hz:110,dies:.03,force:.35},scuff:{hz:3200,dies:.03,force:.5,resonance:1.2,sweep:0},click:.5,modes:[{hz:1900,dies:.03,force:.15}]},concrete:{seconds:.16,thump:{hz:90,dies:.04,force:.55},scuff:{hz:1800,dies:.05,force:.5,resonance:.8,sweep:0},click:.25,modes:[]},wood:{seconds:.24,thump:{hz:140,dies:.06,force:.55},scuff:{hz:1200,dies:.04,force:.3,resonance:1,sweep:0},click:.2,modes:[{hz:310,dies:.09,force:.35},{hz:540,dies:.06,force:.2}]},metal:{seconds:.7,thump:{hz:120,dies:.04,force:.3},scuff:{hz:2500,dies:.03,force:.25,resonance:1,sweep:0},click:.4,modes:[{hz:523,dies:.5,force:.3},{hz:1187,dies:.35,force:.22},{hz:1931,dies:.25,force:.15},{hz:2764,dies:.18,force:.1}]},wet:{seconds:.26,thump:{hz:80,dies:.04,force:.35},scuff:{hz:1100,dies:.14,force:.7,resonance:2.5,sweep:1.4},click:0,modes:[]},soft:{seconds:.22,thump:{hz:55,dies:.09,force:.6},scuff:{hz:400,dies:.1,force:.25,resonance:.7,sweep:0},click:0,modes:[]},hollow:{seconds:.5,thump:{hz:75,dies:.16,force:.7},scuff:{hz:1e3,dies:.04,force:.25,resonance:.8,sweep:0},click:.1,modes:[{hz:150,dies:.22,force:.4},{hz:226,dies:.16,force:.2}]},sand:{seconds:.3,thump:{hz:46,dies:.07,force:.4},scuff:{hz:2600,dies:.16,force:.55,resonance:.5,sweep:-.9},click:0,modes:[]},"wet-sand":{seconds:.28,thump:{hz:62,dies:.06,force:.55},scuff:{hz:1500,dies:.12,force:.5,resonance:1.4,sweep:.8},click:0,modes:[]},shallows:{seconds:.45,thump:{hz:70,dies:.05,force:.3},scuff:{hz:1900,dies:.3,force:.8,resonance:.6,sweep:-.7},click:0,modes:[]}},uL=e=>uR[e].seconds;function uA(e,t,r,a){let{seconds:l,thump:n,scuff:s,click:o,modes:i}=uR[e],u=um(r),f=1+.08*u(),c=i.map(()=>f*(1+.02*u())),h=.3+.7*(0,F.Y)(t),d=(0,uO.s)("band",a);return uy(l,a,e=>{let t=d(u(),s.hz*f*2**(s.sweep*e/s.dies),s.resonance)*Math.min(1,e/5e-4)*ug(e,s.dies)*s.force,r=i.reduce((t,r,a)=>t+uk(r,e,c[a]),0),a=u()*Math.min(1,e/5e-4)*ug(e,.004)*o*h;return h*(uk(n,e,f)+2*t+r+a)})}let uT=[{hz:340,dies:.07,force:.5},{hz:815,dies:.045,force:.4},{hz:1420,dies:.03,force:.25}],uE=[620,1080],uN={hz:48,dies:.18,force:.9},uz=[{hz:2350,dies:.03,force:.5},{hz:3900,dies:.022,force:.35},{hz:6100,dies:.015,force:.2}],uI=[{hz:190,dies:.06,force:.7},{hz:420,dies:.035,force:.35}],uF=[{hz:47,dies:.5,force:1},{hz:233,dies:.2,force:.5},{hz:611,dies:.12,force:.4},{hz:1130,dies:.07,force:.3}],u_={aluminium:{seconds:.55,modes:[{hz:286,dies:.16,force:.3},{hz:742,dies:.4,force:.34},{hz:1388,dies:.34,force:.26},{hz:2217,dies:.26,force:.18},{hz:3470,dies:.16,force:.1}],rattle:{hz:3100,dies:.09,force:.5,resonance:1.2}},wood:{seconds:.32,modes:[{hz:212,dies:.07,force:.5},{hz:498,dies:.05,force:.34},{hz:1130,dies:.03,force:.16}],rattle:{hz:1300,dies:.07,force:.35,resonance:2.5}}},uG={hand:{push:.55,weight:{hz:150,dies:.03,force:.15},pitch:1.12},foot:{push:1,weight:{hz:78,dies:.07,force:.6},pitch:1}},uD=[{hz:1750,dies:.014,force:.6},{hz:3100,dies:.009,force:.4}],uj=[{at:.19,force:.4},{at:.34,force:.9},{at:.395,force:.35}],uP=[{at:.02,force:.8},{at:.075,force:.5},{at:.13,force:.9}],uC=[{hz:2300,dies:.011,force:.8},{hz:4100,dies:.006,force:.5}],uW=[{hz:2480,dies:.5,force:.4},{hz:4170,dies:.34,force:.24},{hz:5630,dies:.2,force:.14}];function uq(e,t,r,a){let l=um(r),n=Array.from({length:t},()=>({at:e*(.5+Math.asin(2*up(l)-1)/Math.PI*.9),force:.4+.6*up(l)})),s=(0,uO.s)("high",a);return uy(e+.05,a,e=>{let t=n.reduce((t,{at:r,force:a})=>t+a*ug(e-r,.025),0);return 1.6*s(l()*t,2800,.8)})}function uH(e,t,r){let a=r.u-e.u,l=r.v-e.v,n=Math.hypot(a,l);return 0===n?{rightward:0,roomsAway:n}:{rightward:(l*Math.cos(t)-a*Math.sin(t))/n,roomsAway:n}}let uB=new Set(["step","jump","landing","breath","grunt","swallow"]),u$={step:.55,jump:.4,landing:.8,pill:.45,swallow:.5,rung:.6,splash:.7,breath:.35,grunt:.5,shrink:.6,matchbox:.3,"match-found":.25,cap:.35,sheet:.4,strike:.5,"blow-out":.35,gift:.22,kill:.6},uU=([e,t],r,a)=>[e+a*Math.cos(r),t+a*Math.sin(r)],uK=(e,t)=>(e(t+.1)-e(t-.1))/.2;function uY(e,t){let r=Array.from({length:12},(r,a)=>e(t+.1-.2*a));return Array.from({length:11},(e,t)=>((r[t]??0)-(r[t+1]??0))/.2)}let uV={breaking:1.6,running:.5,draining:1.8};function uZ({swing:e},t,r){let a=t/e.atShore,l=r/e.overBar;return{breaking:(0,F.Y)(l)**2,running:(0,F.Y)(a),draining:(0,F.Y)(-a)}}let uX=J.F.uniform(0,1),uQ=J.F.struct({gusts:J.F.struct({a:uX,b:uX,c:uX,d:uX,e:uX}),wash:J.F.struct({left:uX,right:uX})}),uJ=(0,Q.D)("0"),u0=(0,J.P)(uQ,e=>uJ(`cube/sound/weather/${e}`)),u1=u0.wash,u2=[{turns:23,starts:u0.gusts.a,weight:1},{turns:41,starts:u0.gusts.b,weight:.9},{turns:73,starts:u0.gusts.c,weight:.7},{turns:127,starts:u0.gusts.d,weight:.5},{turns:211,starts:u0.gusts.e,weight:.3}],u3=u2.reduce((e,{weight:t})=>e+t,0),u5=["roar","hiss","fizz","wash","wind","buffet","hum","under"],u4={breaking:11,running:7,draining:4},u6=e5.F/2;function u8(e,t,r){e.leftEar+=t*(1-r)/2,e.rightEar+=t*(1+r)/2}let u7=({leftEar:e,rightEar:t},r)=>({leftEar:Math.min(1,r*Math.sqrt(e)),rightEar:Math.min(1,r*Math.sqrt(t))}),u9=e=>({leftEar:e,rightEar:e}),fe={layers:{roar:(i=()=>u9(0))("roar"),hiss:i(),fizz:i(),wash:i(),wind:i(),buffet:i(),hum:i(),under:i()},muffle:50},ft=[(tx.min[0]+tx.max[0])/2,(tx.min[2]+tx.max[2])/2],fr={coast:(u=function({islandHeight:e,waterAt:t},r,a=16){let l=[];for(let n=0;n<a;n+=1){let s,o,i=2*Math.PI*n/a;for(let t=0;t<=200;t+=.5){let a=e(uU(r,i,t));if(void 0===s){a<=0&&t>0&&(s=t);continue}if(a<=-.6||t-s>=25){o=t;break}}if(void 0!==s){let e={shore:uU(r,i,s),breaks:uU(r,i,o??s)};l.push({...e,water:{shore:t(e.shore),breaks:t(e.breaks)}})}}return l}(y={islandHeight:tf,waterAt:tC},ft,32),{sea:y,shore:u,swing:function(e){let t={atShore:1e-6,overBar:1e-6};for(let{water:r}of e)for(let e=0;e<240;e+=.5)t.atShore=Math.max(t.atShore,Math.abs(uK(r.shore,e))),t.overBar=Math.max(t.overBar,uK(r.breaks,e));return t}(u)}),cube:ft},fa={footing:"sand",hum:0,air:0,echo:.12},fl=Array.from({length:6},(e,t)=>Math.sin(Math.PI*t/6)),fn=Array.from({length:6},(e,t)=>Math.cos(Math.PI*t/6)),fs=Array.from({length:6},(e,t)=>2**(-.4*t));function fo({tuned:e,throb:t,weight:r},a,l,n){let s=n?a:1-a,o=(n?1:-1)*ud*l*22*e*2**s/Math.LN2,i=Math.PI*t*a*l,u=2*Math.cos(i)*2**(-.4*s),f=Math.sin(Math.PI*s/6),c=Math.cos(Math.PI*s/6),h=0;for(let e=0;e<6;e+=1){let t=(fl[e]??0)*c+(fn[e]??0)*f;h+=t*t*(fs[e]??0)*Math.sin(o*2**e+i)}return r*u*h}let fi=[36,36.5],fu={roar:16e3,hiss:32e3,fizz:32e3,wash:24e3,wind:24e3,buffet:8e3,hum:8e3,under:8e3},ff={roar:function(e,t){let r=um(e),a=um(e+1),l=(0,uO.s)("low",t),n=(0,uO.s)("band",t),s=(0,uO.s)("band",t),o=(0,uO.s)("low",t);return uS(12,1,t,()=>{let e=r();return(.4+2.4*o(Math.abs(a()),5,.7))*(1.6*l(e,620,.6)+.8*n(e,170,.8))+.9*s(e,58,1.1)})},hiss:function(e,t){let r=um(e),a=um(e+1),l=(0,uO.s)("high",t),n=(0,uO.s)("low",t),s=(0,uO.s)("low",t);return uS(10,1,t,()=>(.5+1.6*s(Math.abs(a()),45,.7))*n(l(r(),1700,.7),8500,.7))},fizz:function(e,t){let r=um(e),a=um(e+1),l=(0,uO.s)("band",t),n=(0,uO.s)("high",t),s=uv(.004,t),o=new Float64Array(12),i=new Float64Array(12),u=new Float64Array(12),f=0;return uS(9,1,t,()=>{let e=r();up(a)<900/t&&(i[f]=2400*4**up(a)/t,u[f]=.3+.7*up(a),o[f]=0,f=(f+1)%12);let c=0;for(let e=0;e<12;e+=1){let t=u[e]??0;o[e]=(o[e]??0)+(i[e]??0),c+=t*Math.sin(ud*(o[e]??0)),u[e]=t*s}return c+.1*n(e,5200,.7)+.35*l(e,430,.9)})},wash:function(e,t){let r=um(e),a=ud*up(r),l=(0,uO.s)("low",t),n=(0,uO.s)("low",t),s=(0,uO.s)("low",t);return uS(20,2,t,(e,t)=>{let o=r();return(1+.22*Math.sin(2*ud*e/t+a))*(l(o,240,.5)+.6*n(o,1100,.5)+.2*s(o,3600,.5))})},wind:function(e,t){let r=um(e),a=[ud*up(r),ud*up(r)],l=(0,uO.s)("band",t),n=(0,uO.s)("low",t),s=(0,uO.s)("high",t);return uS(15,1.5,t,(e,t)=>{let o=r(),i=ud*e/t,u=.45*Math.sin(i+a[0])+.25*Math.sin(3*i+a[1]);return 1.2*l(o,480*2**u,1.3)+.35*n(o,170,.6)+.05*s(o,3200,.7)})},buffet:function(e,t){let r=um(e),a=um(e+1),l=(0,uO.s)("low",t),n=(0,uO.s)("low",t);return uS(8,1,t,()=>Math.max(0,5*n(Math.abs(a()),7,.9)-1.4)*l(r(),110,.9))}},fc=e=>[e,e],fh=new Set(["roar","hiss","fizz","wash","wind","buffet"]),fd=Math.SQRT1_2;function fm(){let e,t=[],r=()=>{let a=performance.now()+4;for(;t.length>0&&performance.now()<a;)(t[0]?.render(2048)??!0)&&t.shift();e=t.length>0?setTimeout(r):void 0};return{add:a=>{t.push(a),e??=setTimeout(r)},stop:()=>{clearTimeout(e),t.length=0}}}let fp=new Float32Array(0);function fg(e){let t;return{get rate(){return t?.rate??0},get samples(){return t?.samples??fp},render:r=>(r>0&&(t??=e()),t?.render(r)??!1)}}let fv=({drops:e,modes:t,sheet:r})=>(a,l)=>{let n=um(a),s=(0,uO.s)("band",l),o=(0,uO.s)("low",l),i=[];return uS(5,.4,l,a=>{if(up(n)<e/l){let e=t[Math.floor(up(n)*t.length)];if(void 0!==e){let{hz:t}=e;i.push({began:a,force:up(n)**2,mode:{...e,hz:t*(.8+.4*up(n))}})}i.length>6&&i.shift()}let u=0;for(let{began:e,force:t,mode:r}of i)u+=t*uk(r,(a-e)/l);let f=n();return u+r.force*s(f,r.hz,.5)+.35*o(f,300,.8)})},fw=fv({drops:70,modes:[{hz:3400,dies:.012,force:.7},{hz:2300,dies:.016,force:.6},{hz:4700,dies:.009,force:.5}],sheet:{hz:5200,force:.9}}),fb=fv({drops:90,modes:[{hz:420,dies:.03,force:1},{hz:690,dies:.022,force:.9},{hz:1050,dies:.016,force:.7}],sheet:{hz:1500,force:.8}}),fx=[987,1053,1131,1517,1629,2210],fy={ignition:function(e,t){let r=um(e),a=(0,uO.s)("low",t),l=(0,uO.s)("band",t),n=(0,uO.s)("high",t);return ux(.8,t,e=>{let s=e/.55,o=uw(.04+.96*s),i=up(r)<30/t?6*r():0;return 3*a(r(),160+420*(0,F.Y)(s),.8)*o+.9*l(r(),900+1500*(0,F.Y)(s),.7)*o+n(i,2600,.8)*(0,F.Y)((.8-e)/.2)})},hiss:function(e,t){let r=um(e),a=(0,uO.s)("band",t),l=(0,uO.s)("high",t),n=1,s=0;return ux(3.2,t,(e,o)=>{let i=e/3.2;return o%Math.round(t/11)==0&&(n=1-.75*up(r)*i),up(r)<22*(1-i)**2/t&&(s=1),s*=uv(.03,t),Math.min(1,e/.02)*(1.9*a(r(),6800-4200*i,.6)*n*ug(e,1.6*3.2)+.9*l(r()*s,3e3,.8))*(0,F.Y)((1-i)/.3)})},stinger:function(e,t){let r=um(e),a=1+.05*r(),l=(0,uO.s)("band",t),n=fx.map(()=>up(r));return ux(.85,t,e=>{let s=e/.85,o=a*(1+.22*s*s),i=0;for(let[e,r]of fx.entries()){let a=(n[e]??0)+r*o/t;n[e]=a%1,i+=Math.sin(ud*a+1.4*Math.sin(ud*a))}let u=.62+.38*Math.sin(58*ud*e);return Math.min(1,e/.003)*(.42*i*u*(.65+.35*s)+1.3*Math.sin(51*ud*e)*ug(e,.5)+1.6*l(r(),2900,.6)*(.35+.65*ug(e,.3)))})},burntDown:function(e,t){let r=um(e),a=(0,uO.s)("low",t),l=(0,uO.s)("high",t),n=(0,uO.s)("band",t),s=[.13,.27+.04*up(r)],o=s[1]+.06;return ux(.7,t,e=>{let t=(0,F.Y)((o-e)/.05);for(let r of s)t*=1-.85*ug(Math.abs(e-r),.09);return 1.6*a(r(),420,.8)*t+1.4*l(r()*ug(e-o,.02),3200,.8)+.12*n(r(),2400,.7)*ug(e-o,.5)})}},fk={fire:function(e,t){let r=um(e),a=(0,uO.s)("high",t),l=(0,uO.s)("band",t),n=0,s=.02,o=0;return uS(6,.4,t,e=>{up(r)<16/t&&(n=.4+2.6*up(r)**4,s=.008+.03*up(r)),n*=uv(s,t);let i=8*e/t%1;e%Math.round(t/8)==0&&(o=.3+.7*up(r));let u=o*(ug(i,.9)+.12);return 1.3*a(r()*n,2300,.8)+.5*l(r(),620,.8)*u})},tile:fw,body:fb,match:function(e,t){let r=um(e),a=(0,uO.s)("low",t),l=(0,uO.s)("low",t),n=(0,uO.s)("high",t),s=0;return uS(5,.4,t,()=>{up(r)<1.6/t&&(s=.3+.5*up(r)),s*=uv(.012,t);let e=1+14*l(r(),6,.7);return 1.4*a(r(),380,.7)*e+n(r()*s,2600,.8)})}},fM=[.05,-.05,-.14],fS=["flame","end"],fO={scream:{close:.85,halfAt:2.6,carries:sR.T,through:.87},relief:{close:.6,halfAt:.9,carries:5,through:.6},ignition:{close:.7,halfAt:.9,carries:5,through:.6},fire:{close:.34,halfAt:.5,carries:2.5,through:.4},running:{close:.6,halfAt:.9,carries:5,through:.6},hiss:{close:.6,halfAt:.9,carries:5,through:.5},hunting:{close:.9,halfAt:1.2,carries:2.9,through:.6},stinger:{close:.75,halfAt:1.6,carries:5,through:.5},water:{close:.4,halfAt:1,carries:5,through:.6},machine:{close:.4,halfAt:.45,carries:2.6,through:.35}},fR=(e,{sidesOff:t,walls:r})=>e.close/(1+(t/e.halfAt)**2)*e.through**r*(0,F.Y)((e.carries-t)/(.3*e.carries)),fL=e=>({...(0,E.O)(e,"position"),dulledAt:(({sidesOff:e,walls:t})=>(0===t?16e3:2600*.8**(t-1))/(1+e/12))(e),reverb:(({sidesOff:e})=>(0,F.Y)(.3+.35*e))(e)}),fA=["voice","fire","steps","burst"],fT=["tile","body"];function fE({being:{state:e},from:t},r=1){let a="lit"===e;return{voice:r*fR(a?fO.scream:fO.relief,t),fire:a?r*fR(fO.fire,t):0,steps:r*fR(a?fO.running:fO.hunting,t),burst:r*fR(a?fO.ignition:"doused"===e?fO.hiss:fO.stinger,t)}}let fN=(e,t,r,a,l)=>e.play(t,r,{loop:!0,into:(l/1e3+a%97)%(({samples:e,rate:t})=>e.length/t)(r)});function fz(e,t){let r=new Set(t.map(({id:e})=>e));for(let[t,{source:a}]of e)r.has(t)||(a.letGo(.3),e.delete(t))}var fI=e.i(377160);function fF(e,t,r){let a=e.createBuffer(t.length,t[0]?.length??1,r);for(let[e,r]of t.entries())a.getChannelData(e).set(r);return a}let f_=new WeakMap;function fG(e,{out:t,sends:r},a){let l=new BiquadFilterNode(e,{type:"lowpass",Q:-3}),n=new PannerNode(e,{panningModel:"HRTF",rolloffFactor:0}),s=new GainNode(e,{gain:1}),o=new GainNode(e,{gain:0});l.connect(n),n.connect(s).connect(t),n.connect(o).connect(r);let i=new Map(a.map(t=>{let r=new GainNode(e,{gain:0});return r.connect(l),[t,r]})),u=new Set,f=!1,c=(t,r)=>{f?t.setTargetAtTime(r,e.currentTime,.04):t.setValueAtTime(r,e.currentTime)};return{gains:i,place:({position:[e,t,r],dulledAt:a,reverb:s,levels:u})=>{for(let[f,{gain:h}]of(c(n.positionX,e),c(n.positionY,t),c(n.positionZ,r),c(l.frequency,a),c(o.gain,s),i))c(h,u[f]);f=!0},play:(t,r,{after:a=0,into:l=0,loop:n=!1}={})=>{let s=new AudioBufferSourceNode(e,{buffer:((e,{samples:t,rate:r})=>(0,fI.f)(f_,t,()=>fF(e,[t],r)))(e,r),loop:n}),o=new GainNode(e,{gain:1}),f=i.get(t);void 0!==f&&s.connect(o).connect(f);let c=t=>{let r=e.currentTime;o.gain.setTargetAtTime(0,r,t/6),s.stop(r+t),u.delete(c)};return u.add(c),s.addEventListener("ended",()=>{u.delete(c),o.disconnect()}),s.start(e.currentTime+a,l),c},letGo:e=>{for(let t of u)t(e);setTimeout(()=>{s.disconnect(),o.disconnect()},1e3*e)}}}let fD=(0,Q.D)("0"),fj=new WeakMap;function fP(e,t,r,a){let l=new AudioBufferSourceNode(e,{buffer:t,loop:!0}),n=new GainNode(e,{gain:r});return l.connect(n).connect(a),l.start(),l}function fC({context:e},t,r){let a=e.currentTime;t.level.gain.setValueAtTime(t.level.gain.value,a),t.level.gain.linearRampToValueAtTime(r,a+1)}function fW(e,{room:t,at:r}){let{origin:[a,l,n],roomSide:s}=(0,l_.N)(e,t),o=a+r[0]*s,i=n+r[2]*s,u=uH(e,e.yaw,{u:o,v:i}),f=l+r[1]*s-e.eyeAbove,c=(o-e.u)*Math.cos(e.yaw)+(i-e.v)*Math.sin(e.yaw),h=Math.sin(e.elevation),d=Math.cos(e.elevation);return{from:u,sideThere:s,sidesOff:Math.hypot(u.roomsAway,f),position:[u.rightward*u.roomsAway,f*d-c*h,-c*d-f*h]}}let fq=(e,t,[r,a])=>{let l=t>e,n=Math.abs(Math.floor(t)-Math.floor(e)),s=Math.floor(e)+ +!!l;return Array.from({length:n},(n,o)=>({share:(s+(l?o:-o)-e)/(t-e),step:l?r:a}))};function fH(e,t,r){let{position:a,sidesOff:l}=fW(t,r),{room:n,at:s}=r;return{position:a,sidesOff:l,walls:n.n===t.n?function(e,t,r,a){let[l,n,s,o]=Z.A,{n:i,x:u,y:f}=t,c={n:i,x:u,y:f},h=0;for(let{step:i}of[...fq(t.u,r,[l,s]),...fq(t.v,a,[n,o])].toSorted((e,t)=>e.share-t.share))(0,uc.U)(e,c,i)||(h+=1),c=(0,Z.m)(c,i);return h}(e,t,Number(n.x-t.x)+s[0],Number(n.y-t.y)+s[2]):Math.abs(n.n-t.n)}}function fB(e,{n:t,x:r,y:a},l,n=1){for(let s=-l;s<n+l;s+=1)for(let o=-l;o<n+l;o+=1){let l={n:t,x:r+BigInt(s),y:a+BigInt(o)};(0,Z.C)(t,l.x,l.y)&&e.set((0,Z.h)(l),l)}}let f$=(e,t)=>Math.min(e,t)>=sR.J,fU=e=>(0,T.t)(e),fK=e=>({...(0,Z.T)(e.room),...e});function fY({from:e,to:t,receivedAt:r},a){let l=(0,F.Y)((a-r)/100);return 1===l?t:{...t,u:(0,F.h)(e.u,t.u,l),v:(0,F.h)(e.v,t.v,l),yaw:e.yaw+l*(0,N.D)(t.yaw-e.yaw),eyeAbove:(0,F.h)(e.eyeAbove,t.eyeAbove,l),scale:(0,F.h)(e.scale,t.scale,l)}}let fV=({walked:e,receivedAt:t},r)=>(0,F.h)(e.started,e.arrived,(0,F.Y)((r-t)/100));function fZ(e,{id:t,step:r,being:a,badge:l},n){let s=a&&{...a,seed:fU(t)};e.set(t,function(e,t,r,{being:a,badge:l,step:n}={}){let s=()=>{let n=void 0===e?0:fV(e,r);return{from:t,to:t,receivedAt:r,walked:{started:n,arrived:n,swiftness:e?.walked.swiftness??0},being:a,badge:l}};if(e?.to.n!==t.n)return s();let o=fY(e,r),i=Number(o.x-t.x)+o.u,u=Number(o.y-t.y)+o.v,f=Math.hypot(i-t.u,u-t.v)/t.scale;return f>.4?s():{from:{...o,u:i,v:u},to:t,receivedAt:r,walked:function(e,t,r,a){let{walked:l,receivedAt:n}=e,s=(0,F.O)(r-n,25,200),o=Math.min(eG.j,1e3*t/s),i=(0,F.h)(l.swiftness,o,1-Math.exp(-s/150)),u=fV(e,r),f=u+t/(.15*Math.max(1,i/eG.F)),c=void 0===a?0:a.count-f;return{started:u,arrived:f+c-2*Math.round(c/2),swiftness:i}}(e,f,r,n),being:a,badge:l}}(e.get(t),n,performance.now(),{step:r,badge:l,being:s}))}let fX=(e,t)=>{let[r,a]=(0,l_.C)(e,t);return[e.u+r,t.eyeAbove,e.v+a]};function fQ(e,t,r=new Map){let a=fY(e,t),{u:l,v:n,eyeAbove:s,scale:o,yaw:i}=a,{walked:u,being:f,badge:c,receivedAt:h}=e,d=(t-h)/100;return{room:a,feet:[l,s-eG.$*o,n],yaw:i,scale:o,going:{footfalls:fV(e,t),swiftness:u.swiftness*(0,F.C)(d,4,1.5)},being:f,badge:c,watches:void 0===f?null:function(e,{prey:t},r){if(void 0===t)return function(e,t){let r=null,a=4;for(let l of t){if(l.n!==e.n)continue;let t=fX(e,l),n=Math.hypot(t[0]-e.u,t[2]-e.v);n<a&&(r=t,a=n)}return r}(e,r.values());let a=r.get(t);return a?.n===e.n?fX(e,a):null}(a,f,r)}}let fJ={sidesPerSecond:1.6,jaws:.12,aboutTurn:.25},f0={ahead:.32,farthest:.8,wall:.08},f1=2*Math.PI,f2=({by:{room:e,...t}})=>({...(0,Z.T)(e),...t}),f3=({room:e,...t})=>({...(0,Z.T)(e),...t,elevation:0}),f5=e=>e>=f0.wall&&e<=1-f0.wall,f4=({u:e,v:t},r,a)=>f5(e+a*Math.cos(r))&&f5(t+a*Math.sin(r)),f6=e=>({pose:{...(0,R.x)(e.n),...e},hatch:null,fell:1,resumable:!0,ashore:null});function f8(e){let t={...f3(e),eyeAbove:eG.$,scale:1};return{...f6(t),pose:t}}let f7=(e,t)=>e>t?e-t:t-e;function f9(e,t){let{room:r}=(0,R.l)(es,e),a=t.get((0,Z.h)(r));return void 0===a?f6(r):{...f6(r),pose:(0,R.i)(r,a)}}let ce=e=>Math.max(0,Math.ceil((e-performance.now())/1e3));function ct({owed:e,copy:t,cubles:r,onBack:a}){let{on:l,price:n,falls:s,back:o}=e,i=function(e){let[t,r]=(0,O.useState)(()=>ce(e));return(0,O.useEffect)(()=>{let t=setInterval(()=>{r(ce(e)),performance.now()>e+3e3&&st.E.taxShown()},100);return()=>{clearInterval(t)}},[e]),t}(s),[u,f]=(0,O.useState)(!1),c=(0,O.useCallback)(()=>{u||(f(!0),st.E.ask({do:"back"}).then(e=>{null===e&&a(null===o?{...f6((0,R.x)(1)),ashore:"awake"}:f8(o))},()=>{f(!1)}))},[u,o,a]);return ne("KeyB",c),(0,S.jsxs)("div",{className:(0,l6.f)(sk.default.tag,sk.default.owed),children:[(0,S.jsxs)("output",{children:[t.tags[l]," ",(0,S.jsx)(sy.d,{sum:n,label:r})]}),(0,S.jsx)("span",{"aria-hidden":!0,className:sk.default.countdown,children:(0,l4.f)(t.owed.in,{seconds:i})}),(0,S.jsxs)("button",{type:"button",onClick:c,disabled:u,children:[(0,S.jsx)(sS,{"aria-hidden":!0}),(0,S.jsx)("span",{children:sx(t.owed.back)})]})]})}function cr({prompt:e,isTaxRead:t,onBack:r,pill:a,isHandsUp:l,isSeated:n,copy:s,cubles:o,answers:i,onAnswer:u,onAway:f,children:c}){let{line:h,tag:d}=e??{line:null,tag:null},m=(0,st.U)(),{tax:p,owed:g}=t?m:{tax:null,owed:null},v=p??d,w=(e,t)=>(0,S.jsx)("button",{type:"button",className:si.default.key,onClick:t,children:e}),b=e=>w(i[e],()=>{u(e)});return(0,S.jsxs)(S.Fragment,{children:[null!==g&&(0,S.jsx)(ct,{owed:g,cubles:o,onBack:r,copy:s.matches},g.falls),null===g&&null!==v&&(0,S.jsx)(sM,{tag:v,cubles:o,copy:s.matches,onShown:null===p?void 0:st.E.taxShown},null===p?"price":p.on),(0,S.jsx)("p",{className:(0,l6.f)(si.default.hint,(null!==h||l||n)&&si.default.hintLow,n&&si.default.hintBrief),"aria-live":"polite",children:"ask"===a?sx(s.pill.ask,{yes:b("yes"),no:b("no")}):null!==h?function(e,{copy:t,cubles:r},a){if("short"===e.says||"refused"===e.says&&"short"===e.why)return sx(t.short,{cubles:(0,S.jsx)(sy.D,{label:r})});if("refused"===e.says)return t.refused[e.why];if("strike"!==e.says&&"burn"!==e.says)return sx(t[e.says]);let l=t.away?.[e.says]??e.key;return null===l?"strike"===e.says?sx(t.strikeOnly):null:sx(t[e.says],{away:a(l)})}(h,{copy:s.matches,cubles:o},e=>w(e,f)):sx(null===a?c:s.pill[a])})]})}e.i(115637);var ca=e.i(843199),cl=e.i(880346),cn=e.i(846800),cs=e.i(694086),co=e.i(527835),ci=e.i(121773);let cu="cube.jotted/",cf=e=>`${cu}${e}/`,cc=[];function ch(e,t){let{length:r}=e;return Array.from({length:r},(t,r)=>e.key(r)).filter(e=>e?.startsWith(t)===!0)}function cd(e){return new Map(ch(e,cu).flatMap(t=>{let r=function(e){let t;try{t=JSON.parse(e)}catch{return cc}return ci.y.safeParse(t).data??cc}(e.getItem(t)??""),a=t.slice(t.indexOf("/",cu.length)+1);return 0===r.length?[]:[[a,r]]}))}let cm=(e,t)=>e.has((0,G.G)(t));function cp(e,{raised:t}){let r=e.at(-1);return void 0===r?null:t?.newest!==(0,G.G)(r)?r:e.find(e=>(0,G.G)(e)===t.sheet)??r}function cg(e,t){let r=cp(e,t);return null===r||cm(t.drawn,r)?r:e.findLast(e=>cm(t.drawn,e))??r}function cv(e,t){let{drawn:r}=t,a=e.filter(e=>!cm(r,e)),l=cp(e,t),n=a.find(e=>e===l)??a.at(-1);return[...e.filter(e=>cm(r,e)).map(e=>({top:e,sheets:1,drawing:r.get((0,G.G)(e))??cc})),...void 0===n?[]:[{top:n,sheets:a.length,drawing:cc}]]}let cw=e=>e>=0&&e<9?String(e+1):null,cb=(e,t)=>e.filter(({room:e,matches:r})=>r>0||e===t),cx=(e,t,r)=>cw(cb(e,r).findIndex(e=>e.room===t)),cy=e=>e.reduce((e,{matches:t})=>e+t,0);var ck=e.i(487091);function cM(e,t){return r=>{if("string"!=typeof r||0===r.trim().length)throw Error(t);return`${e}-${r}`}}var cS=e.i(805680),cO=e.i(954830),cR=e.i(91168),cL=e.i(580352),cA=e.i(34420),cT=e.i(644346),cE=e.i(700215),cN=e.i(34551);let[cz,cI]=(0,e.i(549715).f)("Tabs component was not found in the tree");var cF={root:"m_89d60db1","list--default":"m_576c9d4",list:"m_89d33d6d",tab:"m_4ec4dce6",panel:"m_b0c91715",tabSection:"m_fc420b1f",tabLabel:"m_42bbd1ae","tab--default":"m_539e827b","list--outline":"m_6772fbd5","tab--outline":"m_b59ab47c","tab--pills":"m_c3381914"};let c_=(0,cE.$)(e=>{let t=(0,cA.f)("TabsList",null,e),{children:r,className:a,grow:l,justify:n,classNames:s,styles:o,style:i,mod:u,...f}=t,c=cI();return(0,S.jsx)(cN.Box,{...c.getStyles("list",{className:a,style:i,classNames:s,styles:o,props:t,variant:c.variant}),role:"tablist",variant:c.variant,mod:[{grow:l,orientation:c.orientation,placement:"vertical"===c.orientation&&c.placement,inverted:c.inverted},u],"aria-orientation":c.orientation,__vars:{"--tabs-justify":n},...f,children:r})});c_.classes=cF,c_.displayName="@mantine/core/TabsList";var cG=e.i(450715);let cD=(0,cE.$)(e=>{let t=(0,cA.f)("TabsPanel",null,e),{children:r,className:a,value:l,classNames:n,styles:s,style:o,mod:i,keepMounted:u,...f}=t,c=(0,cG.l)(),h=cI();(0,O.useEffect)(()=>(h.setMountedPanel(l,!0),()=>{h.setMountedPanel(l,!1)}),[l]);let d=h.value===l,m=h.keepMounted||u,p="display-none"!==h.keepMountedMode,g=m&&p&&"test"!==c?(0,S.jsx)(O.Activity,{mode:d?"visible":"hidden",children:r}):m||d?r:null;return(0,S.jsx)(cN.Box,{...h.getStyles("panel",{className:a,classNames:n,styles:s,style:[o,d?void 0:{display:"none"}],props:t}),mod:[{orientation:h.orientation},i],role:"tabpanel",id:h.getPanelId(l),"aria-labelledby":h.getTabId(l),...f,children:g})});function cj(e,t){let r=e;for(;(r=r.parentElement)&&!r.matches(t););return r}function cP(e,t,r){for(let r=e-1;r>=0;r-=1)if(!t[r].disabled)return r;if(r){for(let e=t.length-1;e>-1;e-=1)if(!t[e].disabled)return e}return e}function cC(e,t,r){for(let r=e+1;r<t.length;r+=1)if(!t[r].disabled)return r;if(r){for(let e=0;e<t.length;e+=1)if(!t[e].disabled)return e}return e}cD.classes=cF,cD.displayName="@mantine/core/TabsPanel";var cW=e.i(679615),cq=e.i(58059),cH=e.i(118088);let cB=(0,cE.$)(e=>{let t=(0,cA.f)("TabsTab",null,e),{className:r,children:a,rightSection:l,leftSection:n,value:s,onClick:o,onKeyDown:i,disabled:u,color:f,style:c,classNames:h,styles:d,vars:m,mod:p,tabIndex:g,...v}=t,w=(0,cW.i)(),{dir:b}=(0,cq.f)(),x=cI(),y=s===x.value,k={classNames:h,styles:d,props:t};return(0,S.jsxs)(cH.UnstyledButton,{...x.getStyles("tab",{className:r,style:c,variant:x.variant,...k}),disabled:u,unstyled:x.unstyled,variant:x.variant,mod:[{active:y,disabled:u,orientation:x.orientation,inverted:x.inverted,placement:"vertical"===x.orientation&&x.placement},p],role:"tab",id:x.getTabId(s),"aria-selected":y,tabIndex:void 0!==g?g:y||null===x.value?0:-1,"aria-controls":x.mountedPanels.current.has(s)?x.getPanelId(s):void 0,onClick:e=>{x.onChange(x.allowTabDeactivation&&s===x.value?null:s),o?.(e)},__vars:{"--tabs-color":f?(0,cR.f)(f,w):void 0},onKeyDown:function({parentSelector:e,siblingSelector:t,onKeyDown:r,loop:a=!0,activateOnFocus:l=!1,dir:n="rtl",orientation:s}){return o=>{r?.(o);let i=Array.from(cj(o.currentTarget,e)?.querySelectorAll(t)||[]).filter(t=>{var r;return r=o.currentTarget,cj(r,e)===cj(t,e)}),u=i.findIndex(e=>o.currentTarget===e),f=cC(u,i,a),c=cP(u,i,a),h="rtl"===n?c:f,d="rtl"===n?f:c;switch(o.key){case"ArrowRight":"horizontal"===s&&(o.stopPropagation(),o.preventDefault(),i[h].focus(),l&&i[h].click());break;case"ArrowLeft":"horizontal"===s&&(o.stopPropagation(),o.preventDefault(),i[d].focus(),l&&i[d].click());break;case"ArrowUp":"vertical"===s&&(o.stopPropagation(),o.preventDefault(),i[c].focus(),l&&i[c].click());break;case"ArrowDown":"vertical"===s&&(o.stopPropagation(),o.preventDefault(),i[f].focus(),l&&i[f].click());break;case"Home":o.stopPropagation(),o.preventDefault(),i[cC(-1,i,!1)]?.focus();break;case"End":o.stopPropagation(),o.preventDefault(),i[cP(i.length,i,!1)]?.focus()}}}({siblingSelector:'[role="tab"]',parentSelector:'[role="tablist"]',activateOnFocus:x.activateTabWithKeyboard,loop:x.loop,orientation:x.orientation||"horizontal",dir:b,onKeyDown:i}),...v,children:[n&&(0,S.jsx)("span",{...x.getStyles("tabSection",k),"data-position":"left",children:n}),a&&(0,S.jsx)("span",{...x.getStyles("tabLabel",k),children:a}),l&&(0,S.jsx)("span",{...x.getStyles("tabSection",k),"data-position":"right",children:l})]})});cB.classes=cF,cB.displayName="@mantine/core/TabsTab";let c$=e=>(e+1)%1e6;var cU=e.i(745990),cK=e.i(955462);let cY="Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value",cV={keepMounted:!0,keepMountedMode:"activity",orientation:"horizontal",loop:!0,activateTabWithKeyboard:!0,variant:"default",placement:"left"},cZ=(0,cO.f)((e,{radius:t,color:r,autoContrast:a})=>({root:{"--tabs-radius":(0,cS.V)(t),"--tabs-color":(0,cR.f)(r,e),"--tabs-text-color":("boolean"==typeof a?a:e.autoContrast)?(0,cL.p)({color:r,theme:e,autoContrast:a}):void 0}})),cX=(0,cE.$)(e=>{let t=(0,cA.f)("Tabs",cV,e),{defaultValue:r,value:a,onChange:l,orientation:n,children:s,loop:o,id:i,activateTabWithKeyboard:u,allowTabDeactivation:f,variant:c,color:h,radius:d,inverted:m,placement:p,keepMounted:g,keepMountedMode:v,classNames:w,styles:b,unstyled:x,className:y,style:k,vars:M,autoContrast:R,mod:L,attributes:A,...T}=t,E=(0,cU.f)(i),N=(0,O.useRef)(new Set),z=function(){let[,e]=(0,O.useReducer)(c$,0);return e}(),I=(0,O.useCallback)((e,t)=>{let r=N.current;t&&!r.has(e)?(r.add(e),z()):!t&&r.has(e)&&(r.delete(e),z())},[]),[F,_]=(0,cK.f)({value:a,defaultValue:r,finalValue:null,onChange:l}),G=(0,cT.f)({name:"Tabs",props:t,classes:cF,className:y,style:k,classNames:w,styles:b,unstyled:x,attributes:A,vars:M,varsResolver:cZ});return(0,S.jsx)(cz,{value:{placement:p,value:F,orientation:n,id:E,loop:o,activateTabWithKeyboard:u,getTabId:cM(`${E}-tab`,cY),getPanelId:cM(`${E}-panel`,cY),onChange:_,allowTabDeactivation:f,variant:c,color:h,radius:d,inverted:m,keepMounted:g,keepMountedMode:v,unstyled:x,getStyles:G,mountedPanels:N,setMountedPanel:I},children:(0,S.jsx)(cN.Box,{id:E,variant:c,mod:[{orientation:n,inverted:"horizontal"===n&&m,placement:"vertical"===n&&p},L],...G("root"),...T,children:s})})});function cQ({kinds:e,none:t}){let[r,a]=(0,O.useState)(null),l=e.find(({owned:e})=>e>0)??e[0];return(0,S.jsxs)(cX,{value:r??l?.key??null,onChange:a,color:"gray.3",keepMounted:!1,children:[(0,S.jsx)(cX.List,{grow:!0,className:ck.default.tabs,children:e.map(({key:e,title:t,owned:r})=>(0,S.jsxs)(cX.Tab,{value:e,className:ck.default.tab,children:[t," ",(0,S.jsx)("span",{children:r})]},e))}),e.map(({key:e,owned:r,note:a,children:l})=>(0,S.jsx)(cX.Panel,{value:e,className:ck.default.kind,children:0===r?(0,S.jsx)(co.Text,{c:"dimmed",children:t}):(0,S.jsxs)(S.Fragment,{children:[void 0!==a&&(0,S.jsx)(co.Text,{size:"sm",c:"dimmed",mb:"sm",children:a}),l]})},e))]})}cX.classes=cF,cX.varsResolver=cZ,cX.displayName="@mantine/core/Tabs",cX.Tab=cB,cX.Panel=cD,cX.List=c_;let cJ=e=>`#${e.toString(16).padStart(6,"0")}`;function c0({foundIn:e,className:t}){let{paper:r,prints:a}=aI(e);return(0,S.jsxs)("svg",{viewBox:`${String(-rq.f)} -1 ${String(2*rq.f)} 2`,className:t,"aria-hidden":!0,children:[(0,S.jsx)("rect",{x:-rq.f,y:-1,width:2*rq.f,height:2,fill:cJ(r)}),a.map(({paint:e,patches:t},r)=>(0,S.jsx)("path",{d:t.map(e=>{let t=e.map(([e,t])=>`${e.toFixed(3)} ${(-t).toFixed(3)}`);return`M${t.join(" ")}Z`}).join(""),fill:cJ(e)},r))]})}var c1=e.i(491266);let c2=(e,{one:t,left:r})=>1===e?t:(0,l4.f)(r,{left:e});function c3({box:e,slot:t,isOut:r,copy:a,onOrder:l}){let{room:n,matches:s}=e,o=0===s;return(0,S.jsxs)("li",{className:(0,l6.f)(c1.default.kept,o&&c1.default.keptEmpty),children:[(0,S.jsx)(c0,{foundIn:n,className:c1.default.label}),(0,S.jsxs)("div",{className:c1.default.keptLine,children:[(0,S.jsx)(co.Text,{size:"sm",...o&&{c:"dimmed"},children:o?a.none:c2(s,a)}),null!==t&&(0,S.jsx)("kbd",{className:ck.default.key,children:t})]}),(0,S.jsx)(ca.f,{size:"xs",variant:r?"filled":"default",onClick:()=>{l(r?"away":o?{view:n}:{box:n})},children:r?a.putBack:o?a.view:a.takeOut})]})}function c5({boxes:e,out:t,copy:r,onOrder:a}){let l,{atHand:n,empties:s}={atHand:l=cb(e,t),empties:e.filter(e=>!l.includes(e))},o=l=>l.length>0&&(0,S.jsx)("ol",{className:c1.default.album,children:l.map(l=>(0,S.jsx)(c3,{box:l,copy:r,onOrder:a,slot:cx(e,l.room,t),isOut:l.room===t},l.room))});return(0,S.jsxs)(S.Fragment,{children:[o(n),s.length>0&&(0,S.jsxs)("details",{className:c1.default.fold,children:[(0,S.jsx)("summary",{children:(0,l4.f)(r.empties,{count:s.length})}),o(s)]})]})}var c4=e.i(62329);function c6({isInUse:e,children:t}){return(0,S.jsxs)(S.Fragment,{children:[e&&(0,S.jsx)("path",{d:"M3.5 61.6q3.6-4.4 7.4-1.7t9-1.4l.6 1.5q-5.4 4.3-9.6 1.6t-6.4 1.5z"}),(0,S.jsx)("g",{transform:`translate(0 ${e?-5:0})`,children:t})]})}let c8={ballpoint:function({isInUse:e}){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"9",y:"1",width:"6",height:"7",rx:"2"}),(0,S.jsx)("rect",{className:c4.default.pale,x:"8",y:"5",width:"8",height:"42"}),(0,S.jsx)("rect",{x:"11.2",y:"8",width:"1.6",height:"38"}),e?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{className:c4.default.steel,d:"M10.8 54h2.4L12 62z"}),(0,S.jsx)("path",{d:"M8 46h8l-2.4 10h-3.2z"})]}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M16.6 40.5h2.6v15h-1.4v-12h-1.2z"}),(0,S.jsx)("rect",{x:"7",y:"40",width:"10",height:"23",rx:"2.5"})]})]})},marker:function({isInUse:e}){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("rect",{x:"6.5",y:"1",width:"11",height:"8",rx:"2.5"}),(0,S.jsx)("rect",{className:c4.default.dark,x:"6",y:"6",width:"12",height:"36"}),(0,S.jsx)("rect",{x:"6",y:"15",width:"12",height:"17"}),e?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M9.4 50h5.2v9.4l-5.2 3z"}),(0,S.jsx)("path",{className:c4.default.dark,d:"M6 42h12l-2 9H8z"})]}):(0,S.jsx)("rect",{x:"5",y:"39",width:"14",height:"24",rx:"2.5"})]})},pencil:function({isInUse:e}){return(0,S.jsxs)(c6,{isInUse:e,children:[(0,S.jsx)("rect",{className:c4.default.eraser,x:"9",y:"6",width:"6",height:"6",rx:"1.5"}),(0,S.jsx)("rect",{className:c4.default.brass,x:"8.5",y:"10",width:"7",height:"5"}),(0,S.jsx)("path",{d:"M8.5 15h7v33h-7zM10.8 15v33M13.2 15v33"}),(0,S.jsx)("path",{className:c4.default.wood,d:"M8.5 48h7l-2.3 10h-2.4z"}),(0,S.jsx)("path",{d:"M10.8 58h2.4L12 62.6z"})]})},crayon:function({isInUse:e}){return(0,S.jsxs)(c6,{isInUse:e,children:[(0,S.jsx)("rect",{x:"6.5",y:"19",width:"11",height:"8",rx:"1.5"}),(0,S.jsx)("path",{d:"M7.4 49h9.2l-2.3 12.4q-2.3 1.2-4.6 0z"}),(0,S.jsx)("rect",{x:"6",y:"22",width:"12",height:"28"}),(0,S.jsx)("path",{className:c4.default.paper,d:"M6 22h12v3H6zM6 27.6h12v16.8H6zM6 47h12v3H6z"})]})},lipstick:function({isInUse:e}){return(0,S.jsxs)(S.Fragment,{children:[e?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("path",{d:"M8 44h8v11q0 3-2 4.2l-4 2.6q-2 1-2-2z"}),(0,S.jsx)("rect",{className:c4.default.steel,x:"6.5",y:"36",width:"11",height:"10"})]}):(0,S.jsx)("rect",{x:"4.5",y:"38",width:"15",height:"25",rx:"2.5"}),(0,S.jsx)("rect",{className:c4.default.brass,x:"5",y:"18",width:"14",height:"18",rx:"2"}),(0,S.jsx)("rect",{className:c4.default.dark,x:"4.8",y:"34.5",width:"14.4",height:"4"})]})}};function c7({kind:e,ink:t,className:r,isInUse:a=!1}){let l=c8[e];return(0,S.jsx)("svg",{className:(0,l6.f)(c4.default.pen,r),viewBox:"0 0 24 64",fill:(0,sL.f)((0,sL.L)(t)),"aria-hidden":!0,children:(0,S.jsx)(l,{isInUse:a})})}let c9=J.F.struct({tooth:J.F.table({slots:4096,slotOf:({x:e,y:t})=>Math.floor(t/2.4)%64*64+Math.floor(e/2.4)%64,segmentsAt:e=>`${e%64}/${Math.floor(e/64)}`},J.F.uniform(0,1)),at:J.F.over(J.F.key({x:J.F.int,y:J.F.int}),J.F.struct({flow:J.F.normal(),drop:J.F.uniform(0,1),size:J.F.uniform(.5,.72)}))}),he=(0,Q.D)("0"),ht=(0,J.P)(c9,e=>he(`cube/ink/${e}`)),hr=({x:e,y:t})=>ht.tooth.at({x:Math.max(e,0),y:Math.max(t,0)}),ha=(e,t)=>Math.hypot(t.x-e.x,t.y-e.y);function hl(e){let t,r=e[0],a=e.at(-1);if(void 0===r||void 0===a)return[];let l=1.4,n=0;for(let[s,o]of e.entries()){let e=function(e,t,r){let[a,l]=[r.x-t.x,r.y-t.y],n=a*a+l*l,s=0===n?0:(0,F.O)(((e.x-t.x)*a+(e.y-t.y)*l)/n,0,1);return ha(e,{x:t.x+a*s,y:t.y+l*s})}(o,r,a);e>l&&([l,t,n]=[e,o,s])}return void 0===t?[]:[...hl(e.slice(0,n+1)),t,...hl(e.slice(n))]}function hn(e,t){let r=[...e];for(let e of t){let t=(0,F.O)(Math.round(e.x),0,ci.a.wide),a=(0,F.O)(Math.round(e.y),0,ci.a.tall),[l,n]=r.slice(-2);(void 0===l||void 0===n||ha({x:l,y:n},{x:t,y:a})>=1.5)&&r.push(t,a)}return r}let hs=(e,t)=>({...(0,E.O)(e,"kind","ink"),points:hn([],[t]),since:[t]});function ho(e,t){let{points:r,since:a}=e,[l]=a,n=a.at(-1)??l,s=ha(n,t);if(s<=2)return e;let o=1-2/s,i={...t,x:(0,F.h)(n.x,t.x,o),y:(0,F.h)(n.y,t.y,o)},u=[...a,i];if(i.timeStamp-l.timeStamp<50)return{...e,since:u};let f=hl(u);return 0===f.length&&5>ha(l,i)?{...e,since:u}:{...e,points:hn(r,[...f,i]),since:[i]}}let hi=({points:e,since:t,...r})=>({...r,points:hn(e,[...hl(t),...t.slice(-1)])}),hu=(e,t,r)=>t<0?e/(e-t):t>r?(r-e)/(t-e):1;function hf(e,t){let r=Math.min(hu(e.x,t.x,ci.a.wide),hu(e.y,t.y,ci.a.tall));return{x:(0,F.h)(e.x,t.x,r),y:(0,F.h)(e.y,t.y,r),timeStamp:(0,F.h)(e.timeStamp,t.timeStamp,r)}}let hc=e=>e.length>=ci.p.strokes?0:ci.p.points-(0,ci.k)(e),hh=(e,t)=>({x:t.x-e.x,y:t.y-e.y});function hd(e,t){let[r,a]=[e[t],e[t+1]];if(void 0===r||void 0===a)return null;let l=(({x:e,y:t})=>Math.hypot(e,t))(hh(r,a));return t>0&&t+2===e.length?Math.max(l,hd(e,t-1)??0):l}function hm(e,t){let r=hd(e,t),a=hd(e,t-1)??r??0;return(0,F.Y)(Math.log(Math.max((a+(r??a))/2,5)/5)/Math.log(22))}function hp(e,t){let[r,a,l]=[e[t-1],e[t],e[t+1]],n=r&&a?hh(r,a):null,s=a&&l?hh(a,l):null,[o,i]=[n??s,s??n];if(null===o||null===i)return{x:0,y:0};let[u,f]=[(({x:e,y:t})=>Math.hypot(e,t))(o),(({x:e,y:t})=>Math.hypot(e,t))(i)];return{x:(o.x/u*f+i.x/f*u)/(u+f),y:(o.y/u*f+i.y/f*u)/(u+f)}}function hg(e,t){let r=(({x:e,y:t})=>Math.hypot(e,t))(t),a=(e.x*t.x+e.y*t.y)/r,l=(e.y*t.x-e.x*t.y)/r,n=Math.min(1,11.2/(Math.abs(l)*r))**2,[s,o]=[1-(1-a)*n,l*n];return{x:t.x*s-t.y*o,y:t.y*s+t.x*o}}function hv(e,t,{nib:r,hop:a,bold:l}){let{wide:n,varies:s,tapers:o}=r,[i,u]=[e[t],e[t+1]];if(void 0===i||void 0===u)return[];let f=hh(i,u),c=hg(hp(e,t),f),h=hg(hp(e,t+1),f),d=[hm(e,t),hm(e,t+1)],m=[ht.at.at(i).flow,ht.at.at(u).flow],p=t+2===e.length?d[1]:0,g=Math.min(Math.ceil(80/r.hop),Math.ceil((({x:e,y:t})=>Math.hypot(e,t))(f)/a));return Array.from({length:g+1},(e,t)=>{let r=t/g,a=1-r,f=(e,t,l,n)=>e*(1+2*r)*a*a+t*r*r*(3-2*r)+l*r*a*a-n*r*r*a,v=(e,t,l,n)=>6*r*a*(t-e)+l*a*(1-3*r)+n*r*(3*r-2),w=v(i.x,u.x,c.x,h.x),b=v(i.y,u.y,c.y,h.y),x=Math.hypot(w,b)||1,y=(0,F.h)(d[0],d[1],r),k=(0,F.h)(m[0],m[1],r);return{x:f(i.x,u.x,c.x,h.x),y:f(i.y,u.y,c.y,h.y),acrossX:-b/x,acrossY:w/x,width:l*(0,F.h)(n.slow,n.fast,y)*(1+s*k)*(1-o*p*r),haste:(0,F.Y)(y+.4*p*r),flow:k}})}function hw(e,t,r){let a=Math.ceil(Math.abs(t)*e.width/2/r);return Array.from({length:a},(r,l)=>{let[n,s]=[Math.cos(t*(1-l/a)),Math.sin(t*(1-l/a))];return{...e,acrossX:e.acrossX*n-e.acrossY*s,acrossY:e.acrossX*s+e.acrossY*n}})}let hb=(e,t)=>Array.from({length:e},(r,a)=>{let l=2*a/(e-1)-1,n=t(l);return{...n,beside:l*(1-n.covers)/2}}),hx={ballpoint:{wide:{slow:5,fast:3.3},varies:.05,tapers:.5,gains:{flow:.07,slow:.3},skips:{slow:.16,more:.5},grain:null,hop:2,shows:.42,keeps:.6,threads:[{covers:1,beside:0,inks:.55,bite:.4},{covers:.46,beside:-.25,inks:.88,bite:1},{covers:.4,beside:.28,inks:1,bite:.8}]},marker:{wide:{slow:18,fast:16.5},varies:.01,tapers:0,gains:{flow:0,slow:0},skips:{slow:0,more:0},grain:1,hop:2,shows:.5,keeps:.8,threads:[{covers:.8,beside:-.1,inks:.5,bite:0},{covers:.8,beside:.1,inks:.5,bite:0},{covers:.1,beside:-.45,inks:.68,bite:0},{covers:.1,beside:.45,inks:.68,bite:0}]},pencil:{wide:{slow:3.8,fast:2.8},varies:.05,tapers:.5,gains:{flow:.05,slow:.35},skips:{slow:.95,more:.1},grain:1,hop:.8,shows:.72,keeps:.85,threads:hb(4,e=>({covers:.32,inks:1.12-.15*Math.abs(e),bite:1+.3*Math.abs(e)}))},crayon:{wide:{slow:16,fast:13},varies:.06,tapers:.1,gains:{flow:.05,slow:.1},skips:{slow:1.7,more:.5},grain:1.9,hop:1.4,shows:.5,keeps:.9,threads:hb(12,e=>({covers:.115,inks:1.5-.1*Math.abs(e),bite:1+.4*e**4}))},lipstick:{wide:{slow:26,fast:21},varies:.08,tapers:.3,gains:{flow:.07,slow:.2},skips:{slow:.2,more:.75},grain:4,hop:2,shows:.5,keeps:.74,threads:[{covers:1,beside:0,inks:.45,bite:.5},{covers:.88,beside:.01,inks:.7,bite:.35},{covers:.1,beside:-.34,inks:.94,bite:.6},{covers:.2,beside:-.18,inks:1,bite:.6},{covers:.07,beside:-.01,inks:.9,bite:.9},{covers:.22,beside:.16,inks:.86,bite:.7},{covers:.1,beside:.33,inks:1.02,bite:.6}]}},hy=[.957,.945,.91],hk=J.F.struct({creases:J.F.over(J.F.key({i:J.F.int}),J.F.struct({x:J.F.uniform(.05,.95),y:J.F.uniform(.05,.95),angle:J.F.uniform(0,2*Math.PI),depth:J.F.uniform(.35,1),long:J.F.uniform(140,620),reach:J.F.uniform(40,170)})),flecks:J.F.over(J.F.key({i:J.F.int}),J.F.struct({x:J.F.uniform(0,1),y:J.F.uniform(0,1),angle:J.F.uniform(0,Math.PI),long:J.F.uniform(1.5,7),dark:J.F.uniform(.02,.08)}))}),hM=(0,Q.D)("0"),hS=e=>`rgb(70 60 40 / ${e})`,hO=e=>`rgb(255 255 255 / ${e})`;function hR(e,t,r){let a=e.createRadialGradient(0,0,0,0,0,1);return a.addColorStop(0,t(r)),a.addColorStop(.35,t(.45*r)),a.addColorStop(1,t(0)),a}function hL(e,{width:t,height:r},a){let{creases:l,flecks:n}=(0,J.P)(hk,e=>hM(`cube/sheet/${a}/${e}`)),{wide:s,tall:o}=ci.a;e.save(),e.scale(t/s,r/o),e.fillStyle=(0,sL.f)(hy),e.fillRect(0,0,s,o);for(let t=0;t<9;t+=1){let{x:r,y:a,angle:n,depth:i,long:u,reach:f}=l.at({i:t});e.save(),e.translate(r*s,a*o),e.rotate(n),e.scale(u,f),e.fillStyle=hR(e,hS,.055*i),e.fillRect(-1,0,2,1),e.scale(1,-.6),e.fillStyle=hR(e,hO,.4*i),e.fillRect(-1,0,2,1),e.restore()}for(let t=0;t<260;t+=1){let{x:r,y:a,angle:l,long:i,dark:u}=n.at({i:t});e.save(),e.translate(r*s,a*o),e.rotate(l),e.fillStyle=hS(u),e.fillRect(0,0,i,.9),e.restore()}e.restore()}let hA=({x:e,y:t,acrossX:r,acrossY:a,width:l},n)=>({x:e+r*l*n,y:t+a*l*n});function hT(e,{gains:t,skips:r,grain:a},{covers:l,beside:n,inks:s,bite:o}){let i,u=[];for(let[f,c]of e.entries()){let h=e[f+1];if(void 0===h)break;let{haste:d,flow:m}=c,p=hA(h,n),g=null===a?hr(p):function({x:e,y:t},r){let a=Math.max(e,0)/r,l=Math.max(t,0)/r,[n,s]=[Math.floor(a),Math.floor(l)],{values:o}=ht.tooth,i=s%64*64,u=(s+1)%64*64,[f,c]=[n%64,(n+1)%64];return(0,F.h)((0,F.h)(o[i+f]??0,o[i+c]??0,a-n),(0,F.h)(o[u+f]??0,o[u+c]??0,a-n),l-s)}(p,a),v=s-t.slow*d+t.flow*m-(1-g)*o*(r.slow+r.more*d*d),w=Math.round(8*(0,F.Y)(v)),b=Math.round(c.width*l*5)/5;i?.tone===w&&i.width===b?i.path.push(p):(i={tone:w,width:b,path:[hA(c,n),p]},u.push(i))}return u.filter(({tone:e})=>e>0)}function hE(e,t,r){let[{tone:a,width:l}]=t;for(let{path:r}of(e.beginPath(),t))for(let[t,{x:a,y:l}]of r.entries())0===t?e.moveTo(a,l):e.lineTo(a,l);e.lineWidth=l,e.strokeStyle=r[a]??"",e.stroke()}function hN(e,{left:t,right:r},a,l){let n=new Map;for(let e of a.threads)for(let l of hT(e.beside<0?t:r,a,e)){let e=`${l.tone}/${l.width}`,t=n.get(e);void 0===t?n.set(e,[l]):t.push(l)}for(let t of n.values())hE(e,t,l)}let hz=({points:e})=>e.length/2-1,hI=(e,{x:t,y:r},a)=>{e.beginPath(),e.arc(t,r,a/2,0,2*Math.PI),e.fill()};function hF(e,t,r,a){let l=a(t.kind);(null===l.nib.grain?function(e,t,{from:r,to:a},l,n){let{nib:s,bold:o}=l,i=s.wide.slow*o,[u]=t;if(e.fillStyle=n.at(-1)??"",0===r&&void 0!==u){let{size:r}=ht.at.at(u);hI(e,u,i*r*(1===t.length?1.9:1.55-hm(t,0)))}for(let o=r;o<a;o+=1){let r=hv(t,o,l);for(let t of s.threads)for(let a of hT(r,s,t))hE(e,[a],n);let a=r.at(-1),u=t[o+1];if(void 0===a||void 0===u)continue;let{drop:f,size:c}=ht.at.at(u);f<.05*(1-a.haste)&&hI(e,a,i*c*2)}}:function(e,t,{from:r,to:a},l,n){let{nib:s}=l,[o]=t;if(1===t.length&&void 0!==o){let t=function(e,{nib:t,hop:r,bold:a}){let{flow:l}=ht.at.at(e),n=t.wide.slow*a,s={...e,width:n,acrossX:0,acrossY:1,haste:0,flow:l};return[...hw(s,2*Math.PI,r),s]}(o,l);hN(e,{left:t,right:t},s,n)}for(let o=r;o<a;o+=1)hN(e,function(e,t,r){let a=hv(e,t,r),[l,n]=[a[0],a.at(-1)];if(void 0===l||void 0===n)return{left:[],right:[]};let s=function(e,t){let[r,a,l]=[e[t-1],e[t],e[t+1]];if(void 0===r||void 0===a||void 0===l)return null;let n=hp(e,t),s=hg(n,hh(r,a)),o=hg(n,hh(a,l));return Math.atan2(o.x*s.y-o.y*s.x,o.x*s.x+o.y*s.y)}(e,t),o=t+2===e.length,i=e=>{let t=e*Math.PI/2;return[...hw(l,null===s?t:s*e>0?s:0,r.hop),...a,...o?hw(n,-t,r.hop).toReversed():[]]};return{left:i(-1),right:i(1)}}(t,o,l),s,n)})(e,(({points:e})=>Array.from({length:e.length/2},(t,r)=>({x:e[2*r]??0,y:e[2*r+1]??0})).filter(({x:e,y:t},r,a)=>0===r||e!==a[r-1]?.x||t!==a[r-1]?.y))(t),r,l,function({ink:e},{shows:t,keeps:r}){let a=(0,sL.L)(e),l=(0,sL.y)(a,hy,t),n=(0,sL.y)([0,0,0],a,r);return Array.from({length:9},(e,t)=>{let r=t/8;return(0,sL.f)(r<.75?(0,sL.y)(l,a,r/.75):(0,sL.y)(a,n,(r-.75)/.25))})}(t,l.nib))}function h_(e,{width:t,height:r},a){let l=t/ci.a.wide;e.save(),e.scale(l,r/ci.a.tall),e.lineCap="round",e.lineJoin="round",e.globalCompositeOperation="darken",a(e=>{let t=hx[e],r=(0,F.O)(.8/(t.wide.fast*l),1,3);return{nib:t,hop:Math.max(t.hop,1.25/l),bold:r}}),e.restore()}function hG(e,t,r){h_(e,r,r=>{for(let a of t)hF(e,a,{from:0,to:hz(a)},r)})}let hD=({clientWidth:e,clientHeight:t},r=globalThis.devicePixelRatio)=>({width:Math.max(1,Math.round(e*r)),height:Math.max(1,Math.round(t*r))});function hj(e){let t=e.getContext("2d");if(null===t)throw Error("No 2D canvas to draw a sheet on");return t}function hP(e,t){let{width:r,height:a}=hD(e,t);e.width!==r&&(e.width=r),e.height!==a&&(e.height=a)}function hC({paint:e,className:t}){let r=(0,O.useRef)(null);return(0,O.useEffect)(()=>{let t=r.current;if(null===t)return;let a=new ResizeObserver(()=>{hP(t),e(hj(t),t)});return a.observe(t),()=>{a.disconnect()}},[e]),(0,S.jsx)("canvas",{ref:r,className:t})}var hW=e.i(264332);function hq({top:e,drawing:t,sheets:r}){let a=(0,G.G)(e),l=(0,O.useCallback)((e,r)=>{hL(e,r,a),hG(e,t,r)},[a,t]);return(0,S.jsxs)("span",{className:(0,l6.f)(hW.default.pile,r>1&&hW.default.several),children:[(0,S.jsx)(hC,{paint:l,className:(0,l6.f)(hW.default.sheet)}),r>1&&(0,S.jsxs)("span",{className:hW.default.count,children:["×",r]})]})}var hH=e.i(563895);function hB({sins:e}){let{sins:t}=(0,st.U)();return 0===t?null:(0,S.jsx)("p",{className:hH.default.sins,children:(0,l4.f)(e,{sins:t})})}e.i(380062);var h$=e.i(79205);let hU=(k=()=>localStorage,M=()=>(0,h$.n)().identity?.id??null,f=new Set,c=null,h=(e,t)=>{try{return e(k())}catch{return t}},d=()=>({drawn:h(cd,new Map),raised:null}),m=()=>c??=d(),p=e=>{for(let t of(c={...m(),...e},f))t()},{jotted:m,draw:(e,t)=>{let r=new Map(m().drawn),a=0===t.length;a?r.delete(e):r.set(e,t);let l=M();h(r=>{if(null===l)return;let n=cf(l)+e;a?r.removeItem(n):r.setItem(n,JSON.stringify(t))},void 0),p({drawn:r})},raise:(e,t)=>{let r=(0,G.G)(t.at(-1)??e);p({raised:{sheet:(0,G.G)(e),newest:r}})},forget:e=>{h(t=>{for(let r of ch(t,cf(e)))t.removeItem(r)},void 0),p(d())},onChange:e=>(f.add(e),()=>{f.delete(e)})});(0,h$.i)(()=>{let{step:e}=(0,h$.n)();"erased"===e.at&&null!==e.player&&hU.forget(e.player)});let hK={drawn:new Map,raised:null},hY=()=>(0,O.useSyncExternalStore)(hU.onChange,hU.jotted,()=>hK),hV=e=>hU.jotted().drawn.get(e)??cc;function hZ({opened:e,held:t,cubles:r,sins:a,onClose:l,...n}){let{copy:s}=n,o=hY(),i=t?.sheets??[],u=cv(i,o),f=cp(i,o),c=u.find(e=>e.top===f);return(0,S.jsx)(cl.f,{forceColorScheme:"dark",children:(0,S.jsx)(cn.f,{opened:e,onClose:l,...(0,E.O)(s,"title"),closeButtonProps:{"aria-label":s.close},classNames:{content:ck.default.inventory},centered:!0,size:"xl",children:null===t?(0,S.jsx)(co.Text,{children:s.nobody}):(0,S.jsxs)(cs.Stack,{gap:"md",children:[(0,S.jsx)(co.Text,{size:"sm",c:"dimmed",children:(0,l4.f)(s.balance,{balance:(0,S.jsx)(sy.d,{sum:t.balance,label:r})})}),t.reserved>0&&(0,S.jsx)(co.Text,{size:"sm",c:"dimmed",children:(0,l4.f)(s.reserved,{reserved:(0,S.jsx)(sy.d,{sum:t.reserved,label:r})})}),(0,S.jsx)(hB,{sins:a}),(0,S.jsx)(cQ,{kinds:(({matchboxes:e,sheets:t,pens:r},{piles:a,first:l},{out:n,copy:s,onOrder:o,onJot:i})=>[{key:"matchboxes",...(0,E.O)(s.matchbox,"title"),owned:e.length,note:c2(cy(e),s.matchbox),children:(0,S.jsx)(c5,{boxes:e,out:n,onOrder:o,copy:s.matchbox})},{key:"drawing",...(0,E.O)(s.drawing,"title"),owned:r.length+t.length,children:(0,S.jsxs)("div",{className:ck.default.things,children:[a.map(e=>(0,S.jsxs)("div",{className:ck.default.thing,children:[(0,S.jsx)(hq,{...e}),(0,S.jsxs)(ca.f,{size:"xs",variant:"default",onClick:()=>{i(e.top)},children:[s.drawing.takeOut,e===l&&(0,S.jsx)("kbd",{className:ck.default.key,children:"J"})]})]},(0,G.G)(e.top))),r.map(e=>(0,S.jsxs)("div",{className:ck.default.thing,children:[(0,S.jsx)(c7,{...(0,E.O)(e,"kind","ink")}),(0,S.jsx)(ca.f,{size:"xs",variant:"default",onClick:()=>{o({pen:e})},children:s.drawing.view})]},e.room))]})}])(t,{piles:u,first:c},n),...(0,E.O)(s,"none")})]})})})}var hX=e.i(198885);function hQ({boxes:e,out:t,copy:r}){let a,l=void 0===(a=e.find(({room:e})=>e===t))?null:{left:a.matches,total:cy(e)};if(null===l)return null;let{left:n,total:s}=l;return(0,S.jsxs)("p",{className:hX.default.count,children:[(0,S.jsxs)("svg",{className:hX.default.match,viewBox:"0 0 10 24","aria-hidden":!0,children:[(0,S.jsx)("path",{d:"M5 11V23",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),(0,S.jsx)("path",{d:"M5 1C7.6 4 8 5.6 8 7.4a3 3 0 0 1-6 0C2 5.6 2.4 4 5 1Z",fill:"currentColor"})]}),(0,S.jsxs)("span",{"aria-hidden":!0,children:[(0,S.jsx)("span",{className:hX.default.left,children:n}),"/",s]}),(0,S.jsx)("span",{className:hX.default.unseen,children:(0,l4.f)(r.counted,{left:n,total:s})})]})}function hJ({boxes:e,out:t,presses:r}){return 0===r?null:(0,S.jsx)("ol",{className:c1.default.row,children:cb(e,t).slice(0,9).map(({room:e,matches:r},a)=>(0,S.jsxs)("li",{className:(0,l6.f)(c1.default.slot,e===t&&c1.default.slotOut),"aria-current":e===t,children:[(0,S.jsx)(c0,{foundIn:e,className:c1.default.label}),(0,S.jsx)("span",{className:c1.default.slotCount,children:r}),(0,S.jsx)("kbd",{className:c1.default.slotKey,children:cw(a)})]},e))},r)}var h0=e.i(588019),h1=e.i(714289);function h2(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`Not a length: ${e}`);return e>=.001?String(Number(e.toPrecision(3))):function(e){let t=Math.floor(Math.log10(e)),r=Number((e/10**t).toPrecision(3)),[a,l]=r>=10?[r/10,t+1]:[r,t];return`${String(a)} \xd7 10${l<0?"⁻":""}${String(Math.abs(l)).replaceAll(/\d/g,e=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(e)]??e)}`}(e)}function h3({known:e,balance:t,price:r,onBuy:a,onSignIn:l,asking:n,refusal:s,away:o,copy:i}){if(!e)return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(co.Text,{size:"sm",c:"dimmed",children:i.nobody}),(0,S.jsx)(ca.f,{onClick:l,children:i.signIn})]});let u=null!==t&&t>=r,f=s??(null===t?o:i.short);return(0,S.jsxs)(S.Fragment,{children:[null!==t&&(0,S.jsx)(co.Text,{children:(0,l4.f)(i.held,{balance:(0,S.jsx)(sy.d,{sum:t,label:i.cubles})})}),(null!==s||!u)&&(0,S.jsx)(co.Text,{size:"sm",c:"dimmed","aria-live":"polite",children:f}),(0,S.jsx)(ca.f,{onClick:a,disabled:!u,loading:n,children:i.buy})]})}function h5({offer:e,onClose:t,copy:r,...a}){let l=e?.room.n??null,n=e?.sign.kind??"for-sale",s=null===l?0:5/2**(l-1);return(0,S.jsx)(cl.f,{forceColorScheme:"dark",children:(0,S.jsx)(cn.f,{opened:null!==l,onClose:t,title:null!==e&&(0,l4.f)("yours"===n?r.titleYours:r.title,{floor:l,room:(0,h0.e)(e.room)}),closeButtonProps:{"aria-label":r.close},centered:!0,children:null!==l&&(0,S.jsxs)(cs.Stack,{gap:"sm",children:[(0,S.jsx)(co.Text,{size:"xl",fw:700,children:(0,l4.f)((0,n_.H)(n)?r.paid:r.price,{price:(0,S.jsx)(sy.d,{sum:(0,h1.u)("room",l),label:r.cubles})})}),(0,S.jsx)(co.Text,{c:"dimmed",children:(0,l4.f)(r.size,{side:h2(s),height:h2(s*tp.h)})}),!(0,n_.H)(n)&&(0,S.jsx)(h3,{price:(0,h1.u)("room",l),copy:r,...a})]})})})}let h4=0;function h6(){return h4+=1,()=>{h4-=1}}var h8=e.i(64460),h7=e.i(940500),h9=e.i(118269);let de=[["Drawn at seven,","hung at nine,","up by morning,","thing of thine."],["Paper lady,","pinned up tight,","went out walking","in the night."],["Kitty, kitty,","by the loo,","who was it that","pencilled you?"]],dt=J.F.struct({rhyme:J.F.pick(de.length),down:J.F.uniform(350,520),tilt:J.F.uniform(-.07,.02)}),dr=(0,Q.D)("0"),da=e=>(0,J.P)(dt,t=>dr(`cube/sheet/${e}/back/${t}`));function dl(e,t,r){let{width:a,height:l}=t;e.save(),e.translate(0,l),e.scale(1,-1),hL(e,t,r),e.restore();let{down:n,tilt:s}=da(r);e.save(),e.scale(a/ci.a.wide,l/ci.a.tall),e.translate(130,n),e.rotate(s);let o=(de[da(r).rhyme]??de[0]).flatMap((e,t)=>(0,ak.P)((0,aS.Q)(e,aM.O),1,1.2*(t%2!=0),-(1.95*t)));(0,h7.D)(e,(0,h9.f)(o,7),{leftPixel:0,baseline:0,pixelsPerUnit:34,nibPixels:2.6,inkColour:"rgb(78 74 72 / 75%)"}),e.restore()}function dn({name:e,className:t}){let r=(0,O.useCallback)((t,r)=>{dl(t,r,e)},[e]);return(0,S.jsx)(hC,{paint:r,className:t})}var ds=e.i(970614);function di({label:e,choices:t,inUse:r,onChoose:a,className:l}){let n=(0,O.useId)();return(0,S.jsx)("fieldset",{className:(0,l6.f)(ds.default.row,l),"aria-label":e,children:t.map(({key:e,called:t,look:l})=>(0,S.jsxs)("label",{htmlFor:n+e,className:(0,l6.f)(ds.default.choice,e===r&&ds.default.inUse),children:[(0,S.jsx)("input",{id:n+e,type:"radio",name:n,className:ds.default.unseen,"aria-label":t,checked:e===r,onChange:()=>{a(e)}}),(0,S.jsx)("span",{className:ds.default.standing,children:l})]},e))})}function du({pens:e,inUse:t,copy:r,onTake:a}){return(0,S.jsx)(di,{className:h8.default.pens??"",label:r.pens,choices:e.map(({room:a,...l},n)=>({key:a,called:r.pen[l.kind].replace("{nth}",String(n+1)).replace("{all}",String(e.length)),look:(0,S.jsx)(c7,{...l,isInUse:a===t.room})})),inUse:t.room,onChoose:a})}function df({piles:e,sheet:t,copy:r,onSwap:a}){if(e.length<2&&e.every(({sheets:e})=>e<2))return null;let l=e.filter(({drawing:e})=>e.length>0);return(0,S.jsx)(di,{className:h8.default.sheets??"",label:r.sheets,choices:e.map((e,t)=>({key:(0,G.G)(e.top),called:0===e.drawing.length?r.blank.replace("{count}",String(e.sheets)):r.drawn.replace("{nth}",String(t+1)).replace("{all}",String(l.length)),look:(0,S.jsx)(hq,{...e})})),inUse:(0,G.G)(t),onChoose:t=>{let r=e.find(({top:e})=>(0,G.G)(e)===t);void 0!==r&&a(r.top)}})}function dc(e,t,r,a=hz(t)){var l;l={from:r,to:a},h_(e,e.canvas,r=>{hF(e,t,l,r)})}let dh=e=>{e.preventDefault()},{wide:dd,tall:dm}=ci.a,dp={width:`min(100cqw, ${String(100*dd/dm)}cqh)`,aspectRatio:dd/dm};function dg({sheet:e,drawing:t,pens:r,piles:a,copy:l,children:n,how:s,lay:o,isLeaving:i,onDraw:u,onSwap:f,onClose:c}){let{screenRef:h,deskRef:d,sheetRef:m,held:p}=function(){let e=(0,O.useRef)(null),t=(0,O.useRef)(null),r=(0,O.useRef)(null),[a,l]=(0,O.useState)(null);return(0,O.useEffect)(()=>{let[a,n,s]=[e.current,t.current,r.current];if(null===a||null===n||null===s)return;let o=new ResizeObserver(()=>{let e=a.getBoundingClientRect(),{left:t,top:r,width:n,height:o}=s.getBoundingClientRect();0!==n&&l(function({left:e,top:t,width:r,height:a},l){let n=G.P.wide/r;return[l.height/2/Math.tan(eG.A/2)*n,(e+r/2-l.width/2)*n,(l.height/2-(t+a/2))*n]}({left:t-e.left,top:r-e.top,width:n,height:o},e))});for(let e of[a,n,s])o.observe(e);return()=>{o.disconnect()}},[]),{screenRef:e,deskRef:t,sheetRef:r,held:a}}(),g=(0,O.useRef)(null),v=(0,O.useRef)(null),w=(0,O.useRef)(null),[b,x]=(0,O.useState)([]),[y,k]=(0,O.useState)(null),[M,R]=(0,O.useState)(!1),L=r.find(({room:e})=>e===y)??r[0]??null,A="flat"===s,T=(0,G.G)(e),E=A?T:null,N=()=>{!M&&(t.length>0?u(t.slice(0,-1)):b.length>0&&(u(b),x([])))},z=(0,O.useRef)(u),I=(0,O.useRef)(N);(0,O.useEffect)(()=>{z.current=u,I.current=N}),(0,O.useEffect)(()=>{null!==document.pointerLockElement&&document.exitPointerLock(),h.current?.showModal()},[h]),(0,O.useEffect)(()=>A?h6():void 0,[A]),(0,O.useLayoutEffect)(()=>{if(!i&&null!==p)return o({sheet:e,held:p,isTurned:M,isInked:"up"===s&&!M}),()=>{o(null)}},[o,i,e,p,M,s]),(0,O.useEffect)(()=>{let[e,t]=[g.current,v.current];if(null===e||null===t)return;let r=function(e,t,r){let{dry:a,wet:l}=e,[n,s]=[hj(a),hj(l)],o=[],i=null,u=null,f=!1,c=()=>{s.clearRect(0,0,l.width,l.height);let e=u?.pass??null;if(null===u||null===e)return;let t=hz(e)-2;t>u.inkedTo&&(dc(n,e,u.inkedTo,t),u.inkedTo=t),dc(s,hi(e),u.inkedTo)},h=()=>{hP(a),hP(l),null===t?n.clearRect(0,0,a.width,a.height):hL(n,a,t),hG(n,o,a),null!==u&&(u.inkedTo=0),c()},d=e=>{if(null===e.pass)return;let t=(o=function(e,t){let r=2*hc(e);if(0===r)return e;let{points:a}=t;return[...e,a.length>r?{...t,points:a.slice(0,r)}:t]}(o,hi(e.pass))).at(-1);void 0!==t&&dc(n,t,e.inkedTo),e.pass=null,e.inkedTo=0,r(o)},m=()=>{u=null,h()},p=({clientX:e,clientY:t,timeStamp:r})=>{let{left:a,top:n,width:s,height:o}=l.getBoundingClientRect();return{x:(e-a)/s*ci.a.wide,y:(t-n)/o*ci.a.tall,timeStamp:r}},g=(e,t)=>{let{pen:r,last:a,pass:l}=e;if(e.last=t,(({x:e,y:t})=>e>=0&&e<=ci.a.wide&&t>=0&&t<=ci.a.tall)(t)){let n=ho(l??hs(r,hf(t,a)),t);e.pass=n,n.points.length/2>=hc(o)&&d(e)}else null!==l&&(e.pass=ho(l,hf(a,t)),d(e))},v=e=>{let{pointerId:t,pointerType:r,timeStamp:a,button:n,width:s,height:h}=e;if(0!==n)return;if("touch"===r){if(f||Math.max(s,h)>80)return;if(null!==u&&a-u.timeStamp<150)return void m()}else"pen"===r&&(f=!0,u?.pointerType==="touch"&&m());if(null!==u||null===i)return;let[d,g]=[i,p(e)],v=0===hc(o)?null:hs(d,g);u={pointerId:t,pointerType:r,timeStamp:a,pen:d,last:g,pass:v,inkedTo:0},l.setPointerCapture(t),c()},w=e=>{if(u?.pointerId!==e.pointerId)return;let t=e.getCoalescedEvents();for(let r of 0===t.length?[e]:t)hc(o)>0&&g(u,p(r));c()},b=e=>{u?.pointerId===e.pointerId&&(d(u),u=null,c())},x=({pointerId:e})=>{u?.pointerId===e&&m()};l.addEventListener("pointerdown",v),l.addEventListener("pointermove",w),l.addEventListener("pointerup",b),l.addEventListener("pointercancel",x),l.addEventListener("contextmenu",dh);let y=new ResizeObserver(h);return y.observe(l),{show:e=>{let t;t=o,e.length===t.length&&e.every((e,r)=>e===t[r])||(o=e,h())},take:e=>{i=e},dispose:()=>{y.disconnect(),l.removeEventListener("pointerdown",v),l.removeEventListener("pointermove",w),l.removeEventListener("pointerup",b),l.removeEventListener("pointercancel",x),l.removeEventListener("contextmenu",dh)}}}({dry:e,wet:t},E,e=>{z.current(e)});return w.current=r,()=>{w.current=null,r.dispose()}},[T,E]),(0,O.useEffect)(()=>{w.current?.show(t)},[t,T,E]),(0,O.useEffect)(()=>{w.current?.take(L)},[L,T,E]),(0,O.useEffect)(()=>{let e=e=>{let{key:t,ctrlKey:r,metaKey:a,shiftKey:l,altKey:n}=e;"z"!==t.toLowerCase()||!(r||a)||l||n||(e.preventDefault(),I.current())};return globalThis.addEventListener("keydown",e),()=>{globalThis.removeEventListener("keydown",e)}},[]);let F=0===t.length;return(0,S.jsx)("dialog",{ref:h,className:(0,l6.f)(h8.default.jotter,A&&h8.default.flat,i&&h8.default.going,M&&h8.default.turned),"aria-label":l.title,onCancel:e=>{e.preventDefault(),c()},onClose:c,children:(0,S.jsxs)("div",{className:h8.default.body,tabIndex:-1,children:[(0,S.jsx)("div",{ref:d,className:h8.default.desk,children:(0,S.jsxs)("div",{ref:m,className:(0,l6.f)(h8.default.sheet,"coming"===s&&h8.default.away),style:dp,children:[(0,S.jsx)("canvas",{ref:g,className:h8.default.layer,"aria-label":l.sheet}),(0,S.jsx)("canvas",{ref:v,className:(0,l6.f)(h8.default.layer,null!==L&&h8.default.drawnOn),"aria-label":l.nib}),A&&M&&(0,S.jsx)(dn,{name:T,className:(0,l6.f)(h8.default.layer)}),0===hc(t)&&!M&&(0,S.jsx)("output",{className:h8.default.full,children:l.full})]})}),(0,S.jsx)(df,{piles:a,sheet:e,copy:l,onSwap:e=>{x([]),R(!1),f(e)}}),null===L?(0,S.jsx)("p",{className:h8.default.penless,children:l.penless}):(0,S.jsx)(du,{pens:r,copy:l,inUse:L,onTake:k}),(0,S.jsxs)("div",{className:h8.default.tools,children:[(0,S.jsx)("button",{type:"button",className:h8.default.quiet,disabled:F&&0===b.length,onClick:N,children:l.undo}),(0,S.jsx)("button",{type:"button",className:h8.default.quiet,disabled:F,onClick:()=>{x(t),u([])},children:l.clear})]}),(0,S.jsx)("div",{className:h8.default.more,children:n}),(0,S.jsxs)("div",{className:h8.default.way,children:[(0,S.jsx)("button",{type:"button",className:h8.default.quiet,onClick:()=>{R(!M)},children:l.turn}),(0,S.jsx)("button",{type:"button",className:h8.default.quiet,onClick:c,children:l.done})]})]})})}var dv=e.i(748192);function dw({out:e,how:t,lay:r,denials:a,cubles:l,copy:n,onPin:s,onSwap:o,onClose:i}){let{purse:u}=(0,st.U)(),f=hY(),c=u?.sheets,h=(0,O.useMemo)(()=>cv(c??[],f),[c,f]),d=null===e?null:(0,G.G)(e.sheet),m=null!==d&&c?.some(e=>(0,G.G)(e)===d)!==!0;if((0,O.useEffect)(()=>{m&&i()},[m,i]),null===e||null===u||null===d||m)return null;let{sheet:p,pinIn:g,isLeaving:v}=e,w=hV(d);return(0,S.jsx)(dg,{sheet:p,drawing:w,piles:h,copy:n,how:t,lay:r,isLeaving:v,onSwap:o,onClose:i,...(0,E.O)(u,"pens"),onDraw:e=>{hU.draw(d,e)},children:(()=>{if(null===g)return null;let e=(0,h1.u)("drawing",g.n),t=u.balance<e;return(0,S.jsxs)(S.Fragment,{children:[t&&(0,S.jsx)("p",{className:dv.default.why,"aria-live":"polite",children:a.short}),(0,S.jsx)("button",{type:"button",className:dv.default.pin,disabled:t||0===w.length,onClick:()=>{s(),i()},children:(0,l4.f)(n.pin,{price:(0,S.jsx)(sy.d,{sum:e,label:l})})})]})})()})}e.i(602697);var db=e.i(200595);e.i(340677);var dx=e.i(268978),dy=e.i(104660);function dk({spent:e,isBeside:t,cubles:r}){let{paid:a}=e,l=function({had:e,has:t}){let[r,a]=(0,O.useState)(e),l=(0,O.useRef)(e);return(0,O.useEffect)(()=>{let e=l.current,{matches:r}=globalThis.matchMedia("(prefers-reduced-motion: reduce)"),n=null,s=0,o=i=>{n??=i;let u=r?t:(0,dx.q)({had:e,has:t},i-n);l.current=u,a(u),u!==t&&(s=requestAnimationFrame(o))};return s=requestAnimationFrame(o),()=>{cancelAnimationFrame(s)}},[t]),r}(e);return(0,S.jsx)("span",{className:dy.default.up,"aria-hidden":!0,children:(0,S.jsxs)("span",{className:dy.default.held,onAnimationEnd:({target:e,currentTarget:t})=>{e===t&&st.E.counted()},children:[!0!==t&&(0,S.jsx)("span",{className:dy.default.has,children:(0,S.jsx)(sy.d,{sum:l,label:r})}),(0,S.jsxs)("span",{className:dy.default.paid,children:["−",(0,S.jsx)(sy.d,{sum:a,label:r})]})]},a)})}function dM({told:e,cubles:t,isBeside:r}){let{spent:a}=(0,st.U)();return(0,S.jsx)("output",{className:dy.default[!0===r?"beside":"spent"],children:null!==a&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(dk,{spent:a,cubles:t,isBeside:r}),(0,S.jsx)("span",{className:dy.default.unseen,children:(0,l4.f)(e.spent,{spent:(0,db.f)(a.paid),left:(0,db.f)(a.has)})})]})})}var dS=e.i(183339);let dO=({gift:e,isHome:t,copy:r,onThanked:a})=>null!==e?(0,S.jsx)("output",{className:si.default.told,onAnimationEnd:a,children:(0,dS.f)(e)},"gift"):t&&(0,S.jsx)("output",{className:si.default.told,children:r.home},"home");function dR({copy:e,onShown:t}){let[r,a]=(0,O.useState)(!1);return(0,O.useEffect)(()=>{let e=({pointerType:e,buttons:t})=>{"touch"===e&&0!==t&&a(!0)};return globalThis.addEventListener("pointermove",e),()=>{globalThis.removeEventListener("pointermove",e)}},[]),(0,S.jsxs)("div",{className:(0,l6.f)(si.default.controls,r&&si.default.controlsGone),"aria-hidden":!0,onAnimationEnd:t,children:[(0,S.jsxs)("div",{className:si.default.controlsHalf,children:[(0,S.jsx)("span",{className:si.default.controlsStick}),e.walk]}),(0,S.jsxs)("div",{className:si.default.controlsHalf,children:[(0,S.jsx)("span",{className:si.default.controlsLook}),e.look]}),(0,S.jsx)("p",{className:si.default.controlsUse,children:e.use})]})}let dL=null,dA=new Set,dT=e=>{if(dL!==e)for(let t of(dL=e,dA))t()},dE=({pointerType:e})=>{"touch"===e?dT(!0):"mouse"===e&&dT(!1)},dN=()=>{dT(!1)},dz=e=>(0===dA.size&&(globalThis.addEventListener("pointerdown",dE,{capture:!0}),globalThis.addEventListener("keydown",dN,{capture:!0})),dA.add(e),()=>{dA.delete(e),dA.size>0||(globalThis.removeEventListener("pointerdown",dE,{capture:!0}),globalThis.removeEventListener("keydown",dN,{capture:!0}))}),dI=()=>dL??matchMedia("(any-pointer: coarse)").matches;var dF=e.i(104944);let d_=1e3;async function dG(){let{ok:e,status:t}=await fetch(`${eg.n}${ev.Z}`,{method:"POST"});if(!e)throw Error(`The cube’s server answered ${t}`);globalThis.location.reload()}function dD(e){let t=({key:t,repeat:r,target:a})=>{"Escape"!==t||r||a instanceof Element&&null!==a.closest('dialog, [role="dialog"]')||e()};return globalThis.addEventListener("keydown",t),()=>{globalThis.removeEventListener("keydown",t)}}let dj={asking:!1,refusal:null};function dP(e){let[t,r]=(0,O.useState)(dj),a=e=>{r({asking:!1,refusal:e})};return{...t,ask:(t,l)=>{r({asking:!0,refusal:null}),st.E.ask(t).then(t=>{a(null===t?null:e[t]),null===t&&l?.()},()=>{a(e.away)})},forget:()=>{r(dj)}}}let dC={loading:"clearing",dark:"lifting",seen:"lifting"},dW=e=>null===e||"clearing"===e||"lifting"===e;function dq(){return lQ()?null:null===st.E.death()?"loading":"dark"}async function dH({start:e,opens:t},r){if(null!==e)return e;let{death:a,left:l}=st.E.told();if(null!==a){let e;return{...f6(e=f3(a.pose)),pose:e,resumable:!1}}let n=await lJ(r,globalThis.location.hash.slice(1));if(null===n)return null;let s=null!==l&&t?function(e,t){let r=f8(t);if(null!==e.ashore)return r;let{pose:a}=r,{n:l,x:n,y:s}=e.pose,o=1n>=f7(n,a.x)&&1n>=f7(s,a.y);return l===a.n&&(o||!e.resumable)?{...e,pose:a}:e}(n,l):n;return t&&performance.getEntriesByType("navigation").some(e=>"type"in e&&"reload"===e.type)?s:{...s,isArrival:!0}}function dB({veiled:e,copy:t}){return null===e||"seen"===e?null:(0,S.jsx)("div",{className:(0,l6.f)(si.default.veil,dW(e)&&si.default[e]),children:"loading"===e&&(0,S.jsx)("output",{className:si.default.loading,children:t.loading})})}var d$=e.i(331236),dU=e.i(308259);let dK=(e,t,r,a)=>[e[0]*t+r[0]*a,e[1]*t+r[1]*a,e[2]*t+r[2]*a];var dY=e.i(215498),dV=eG;e.i(372443);var dZ=e.i(928977),dX=e.i(510695),dQ=e.i(571893),dJ=e.i(519609),d0=e.i(977370);e.i(608989);var d1=e.i(360922);e.i(952426);var d2=e.i(492917),d3=e.i(78693),d5=e.i(361476);let d4=(0,e4.K)("nature/shared/world/ground-wetness",`
/// The ground at \`xz\` in the world frame, \`t\` seconds into the hour: x how
/// damp it is (1 soaked), y how much of a film of water stands on it (1 a
/// mirror).
fn groundWetness(xz: vec2f, t: f32) -> vec2f {
  return vec2f(0.0);
}
`);var d6=e.i(263237),d8=e.i(899209);let d7=new Set([d5.f,d4,d6.f,d8.f]),d9=(e,t,...r)=>(0,e4.K)(e.id,t,...r),me=(0,th.F)((0,th.g)(tx.max,tx.min,-1),.5);(0,th.g)(tx.min,me);let mt=[[1,0,0],[0,1,0],[0,0,1]].map(e=>{let[t,r,a]=(0,th.t)(e,sJ.K),l=Math.hypot(t,r,a),n=[t/l,r/l,a/l];return{facing:n,reach:(0,th.Y)(me,[Math.abs(n[0]),Math.abs(n[1]),Math.abs(n[2])])}}).map(({facing:e,reach:t})=>(0,e4.E)([...e,t])).join(",\n  "),mr=(0,e4.K)("outside/cube-shadow-numbers",`
const SHADOW_CRISP = ${(0,e4.W)(.003)};
const SHADOW_BEHIND = ${(0,e4.W)(.05)};
/// The cube's outline as the sun sees it: the way each pair of its sides
/// faces across the rays, and how far from the cube's middle they stand.
const CUBE_OUTLINE = array<vec4f, 3>(
  ${mt}
);
`),ma=(0,e4.K)("outside/cube-state",`
struct CubeState {
  /// x is 1 while the ladder stands at the doorway, 0 once it is gone.
  ladder: vec4f,
};

@group(0) @binding(1) var<uniform> cubeState: CubeState;
`),ml=(0,e4.K)("cube/widgets/outdoors/stage/lib/cube-shadow",`
/// How much of the sun the cube leaves \`p\`, the edge as wide as the sun's
/// disc makes it at the distance the shadow has run.
fn boxLight(p: vec3f) -> f32 {
  let off = p - 0.5 * (CUBE_MIN + CUBE_MAX);
  var out = -1e9;
  var back = vec3f(0.0);
  for (var i = 0; i < 3; i++) {
    let side = CUBE_OUTLINE[i];
    let across = dot(side.xyz, off);
    if (abs(across) - side.w > out) {
      out = abs(across) - side.w;
      back = -side.xyz * sign(across);
    }
  }
  // A point beside the outline is judged by the ray of the outline's edge.
  let edge = p + back * (max(out, 0.0) + 0.001);
  let a = (CUBE_MIN - edge) / SUN_DIR;
  let b = (CUBE_MAX - edge) / SUN_DIR;
  let near = min(a, b);
  let far = max(a, b);
  let enters = max(near.x, max(near.y, near.z));
  let leaves = min(far.x, min(far.y, far.z));
  let hit = leaves > max(enters, 0.0);
  let ahead = -dot(off, SUN_DIR);
  let run = select(max(ahead, 0.0), max(enters, 0.0), hit);
  let beside = select(0.0, 1.0, out > 0.0 && ahead > 0.0);
  let behind = select(beside, smoothstep(0.0, SHADOW_BEHIND, leaves), hit);
  let soft = SUN_SPREAD * run + SHADOW_CRISP;
  return 1.0 - (1.0 - smoothstep(-soft, soft, out)) * behind;
}

/// How much of the sun a bar \`half\` wide leaves a point \`off\` from its
/// middle, its edge \`soft\` wide.
fn barLight(off: f32, half: f32, soft: f32) -> f32 {
  return
    (1.0 - smoothstep(half - soft, half + soft, off)) * min(1.0, half / soft);
}

/// How much of the sun the ladder leaves \`p\`.
fn ladderLight(p: vec3f) -> f32 {
  let run = dot(LADDER_FOOT - p, LADDER_OUT) / dot(SUN_DIR, LADDER_OUT);
  let at = p + SUN_DIR * run - LADDER_FOOT;
  let up = dot(at, LADDER_UP);
  let across = abs(dot(at, LADDER_ACROSS));
  let soft = SUN_SPREAD * max(run, 0.0) + SHADOW_CRISP;
  let stiles =
    barLight(
      abs(across - 0.5 * LADDER_SIZE.y),
      0.5 * LADDER_SIZE.z,
      soft,
    ) * barLight(abs(up - 0.5 * LADDER_SIZE.x), 0.5 * LADDER_SIZE.x, soft);
  let step = clamp(up, LADDER_RUNGS.x, LADDER_RUNGS.y) - LADDER_RUNGS.x;
  let rung = LADDER_RUNGS.x + round(step / LADDER_SIZE.w) * LADDER_SIZE.w;
  let rungs =
    barLight(abs(up - rung), 0.5 * LADDER_RUNGS.z, soft) * barLight(
      across,
      0.5 * LADDER_SIZE.y,
      soft,
    );
  return
    1.0 - max(stiles, rungs) * smoothstep(
      SHADOW_BEHIND,
      3.0 * SHADOW_BEHIND,
      run,
    );
}

/// How much of the sun reaches \`p\` in the world frame: 1 in the sun, 0 in
/// the shadow of the cube and its ladder. A point on the cube's own sunlit
/// faces is in the sun; one on the ladder is not in the ladder's shadow.
/// Once the cube's state says the ladder is gone the cube casts alone.
fn cubeShadow(p: vec3f) -> f32 {
  return boxLight(p) * mix(1.0, ladderLight(p), cubeState.ladder.x);
}
`,s2,mr,tS,tz,ma,sJ.c),mn=(0,e4.K)("cube/widgets/outdoors/stage/lib/scene-output",`
/// The scene pass's three targets.
struct Scene {
  /// Scene light, and metres from the eye.
  @location(0) light: vec4f,
  /// What a failed reflection shows, and the share mirrored.
  @location(1) mirror: vec4f,
  /// The plane mirrored in, and its blur per metre of reflected ray.
  @location(2) plane: vec4f,
}

/// A point showing \`light\` \`metres\` from the eye and mirroring nothing.
fn lit(light: vec3f, metres: f32) -> Scene {
  return Scene(vec4f(light, metres), vec4f(0.0), vec4f(0.0));
}
`);var ms=e.i(850725),mo=e.i(569872);e.i(7705);var mi=e.i(864925);let mu=(0,e4.K)("sky/sky-shader-numbers",`
const FAR_METRES = ${(0,e4.W)(d0.q)};
`),mf=(0,e4.K)("cube/widgets/outdoors/surface/dome/lib/sky-shader",`
@group(1) @binding(0) var skyTarget: texture_2d<f32>;
@group(1) @binding(1) var skySampler: sampler;

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> Scene {
  let dir = rayThrough(position.xy);
  let edge = length(fwidth(dir));
  let sky =
    textureSampleLevel(
      skyTarget,
      skySampler,
      position.xy / frame.clock.zw,
      0.0,
    );
  if (dir.y < 0.0) {
    let wets = max(frame.eye.y, 0.0) / -dir.y;
    if (wets < FAR_METRES) {
      let air = airThrough(wets);
      return
        lit(drownedBody() * air + sky.rgb * (vec3f(1.0) - air), SKY_METRES);
    }
  }
  return lit(sky.rgb + sunDisc(dir, edge) * sky.a, SKY_METRES);
}
`,dQ.u,dJ.f,mn,d0.J,mi.f,ms.f,mu,mo.f);var mc=e.i(680035),mh=e.i(980823),md=e.i(888350),mm=e.i(96790);let mp=(0,e4.K)("nature/shared/sand/sand-grain",`
fn squared(v: f32) -> f32 {
  return v * v;
}

/// A grain's width, metres: coarse beach sand.
const GRAIN_WIDTH = 0.0011;

/// The nearest of a unit lattice's points, one in each cell: xy from \`p\` to
/// it, zw two random numbers of its own in [0, 1).
fn nearestSpeck(p: vec2f, salt: u32) -> vec4f {
  let cell = vec2i(floor(p));
  var nearest = vec4f(8.0, 8.0, 0.0, 0.0);
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let word = cellHash(other, salt);
      let to = vec2f(other) + vec2f(unitOf(word), unitOf(mix32(word))) - p;
      if (dot(to, to) < dot(nearest.xy, nearest.xy)) {
        nearest =
          vec4f(
            to,
            unitOf(mix32(word ^ 0xa5a5a5a5u)),
            unitOf(mix32(word ^ 0x3c3c3c3cu)),
          );
      }
    }
  }
  return nearest;
}

/// What the grains do to the sand at one pixel.
struct Grains {
  /// What the albedo is multiplied by.
  tint: vec3f,
  slope: vec2f,
}

/// The grains at \`xz\`, where a pixel covers \`px\` metres of ground: each one
/// drawn near the eye, their speckle further off.
fn sandGrains(xz: vec2f, px: f32) -> Grains {
  var tint = vec3f(1.0);
  var slope = vec2f(0.0);
  let near = 1.0 - smoothstep(0.35, 1.1, px / GRAIN_WIDTH);
  if (near > 0.0) {
    let grain = nearestSpeck(xz / GRAIN_WIDTH, SAND_SALT + 0x71u);
    let kind = grain.z;
    var own = vec3f(0.86 + 0.28 * grain.w);
    if (kind < 0.035) {
      own = vec3f(0.42, 0.37, 0.34);
    } else if (kind > 0.93) {
      own = vec3f(1.3, 1.32, 1.34);
    } else if (kind > 0.75) {
      own = vec3f(1.1, 0.99, 0.85);
    }
    let gap = 1.0 - 0.3 * smoothstep(0.3, 0.62, length(grain.xy));
    tint = mix(tint, own * gap, near);
    slope +=
      near * 0.6 * (vec2f(fract(grain.w * 57.3), fract(grain.z * 113.7)) - 0.5);
  }
  // Past single grains, the speckle of a few to a pixel, then of a handful.
  let size = max(px * 1.6, GRAIN_WIDTH);
  let level = log2(size / GRAIN_WIDTH);
  let lower = floor(level);
  let fine = GRAIN_WIDTH * exp2(lower);
  let blend = level - lower;
  let speckle =
    mix(
      noised(xz / fine, SAND_SALT + 0x73u + u32(lower)),
      noised(xz / (2.0 * fine), SAND_SALT + 0x74u + u32(lower)),
      blend,
    );
  let far = (1.0 - near) / (1.0 + 0.6 * level);
  tint *= 1.0 + far * 0.5 * (speckle.x - 0.5);
  slope += far * 0.55 * speckle.yz;
  return Grains(tint, slope);
}

/// The glint of grain faces that happen to mirror the sun to the eye: 0 where
/// none does. \`half\` is the unit vector halfway between sun and eye, \`px\` the
/// metres of ground under a pixel.
fn sandGlint(xz: vec2f, normal: vec3f, half: vec3f, px: f32) -> f32 {
  let size = max(px * 2.0, 0.0015);
  let level = log2(size);
  let lower = floor(level);
  var glint = 0.0;
  for (var step = 0; step < 2; step++) {
    let scale = exp2(lower + f32(step));
    let at = xz / scale;
    let word =
      cellHash(
        vec2i(floor(at)),
        SAND_SALT + 0x79u + u32(i32(lower) + step + 64),
      );
    let lean = 0.6 * (vec2f(unitOf(word), unitOf(mix32(word))) - 0.5);
    let facet = normalize(normal + vec3f(lean.x, 0.0, lean.y));
    let lit = smoothstep(0.996, 0.9996, dot(facet, half));
    let dot_ = 1.0 - smoothstep(0.12, 0.42, length(fract(at) - 0.5));
    let weight = select(level - lower, 1.0 - (level - lower), step == 0);
    glint +=
      weight * lit * dot_ * (0.4 + 1.6 * unitOf(mix32(word ^ 0x5bd1e995u)));
  }
  return glint;
}

/// The beach's litter at one pixel.
struct Litter {
  /// How much of the pixel it covers.
  cover: f32,
  albedo: vec3f,
  slope: vec2f,
  gloss: f32,
  /// 1 where the sun reaches the sand, 0 in a pebble's shadow.
  sun: f32,
}

/// How thickly the sea has strewn a point \`h\` metres over it: x along the
/// wrack lines high water left, y that and the thin scatter of the foreshore.
fn sandStrewn(xz: vec2f, h: f32) -> vec2f {
  // 0.44 metres over the sea is where the last high water left its line.
  let line = 0.44 + 0.12 * (noised(xz / 7.0, SAND_SALT + 0x83u).x - 0.5);
  let wrack = exp(-squared((h - line) / 0.035));
  let older = 0.35 * exp(-squared((h - line - 0.33) / 0.03));
  let shore = 0.12 * (1.0 - smoothstep(0.5, 1.1, h));
  return
    clamp(vec2f(wrack + older, wrack + older + shore), vec2f(0.0), vec2f(1.0));
}

/// A dried strand of weed seen from a point beside it.
struct Strand {
  /// Metres from the point to the strand's middle line.
  off: f32,
  /// Where along it the nearest of that line is: -1 and 1 its ends.
  along: f32,
  /// Metres across it, signed, and the unit vector that way.
  across: f32,
  side: vec2f,
  /// Its half width there, metres: it thins to a frayed point at each end.
  wide: f32,
}

/// The strand through the middle of a cell, \`to\` metres from that middle, its
/// lie, length, curl and thickness drawn from the cell's \`lot\`.
fn weedStrand(to: vec2f, lot: f32) -> Strand {
  let turn = 2.0 * SAND_PI * lot;
  let along = vec2f(cos(turn), sin(turn));
  let side = vec2f(-along.y, along.x);
  let reach = 0.012 + 0.02 * fract(lot * 41.3);
  let u = clamp(dot(to, along), -reach, reach);
  // A bend one way and a kink the other, so no two lie in the same arc.
  let curl = (fract(lot * 17.9) - 0.5) * 26.0;
  let kink = (fract(lot * 29.3) - 0.5) * 1800.0;
  let v =
    dot(to, side) - curl * (u * u - reach * reach * 0.3) - kink * u * u * u;
  let wide =
    (0.0005 + 0.0007 * fract(lot * 23.7)) * (0.2 + 0.8 * (1.0 - squared(
      u / reach,
    )));
  return Strand(length(vec2f(dot(to, along) - u, v)), u / reach, v, side, wide);
}

/// Shell fragments, a few pebbles and dried weed: sparse everywhere, gathered
/// along the wrack line.
fn sandLitter(xz: vec2f, h: f32, px: f32, sun: vec3f) -> Litter {
  var litter = Litter(0.0, vec3f(0.0), vec2f(0.0), 0.0, 1.0);
  // Past this nothing strewn on the beach is as wide as a pixel.
  if (px > 0.03) {
    return litter;
  }
  let lines = sandStrewn(xz, h);
  let strewn = lines.y;
  let edge = max(px, 0.0004);

  // Shell fragments: pale angular flakes a few millimetres across.
  if (px < 0.02) {
    let shell = nearestSpeck(xz / 0.045, SAND_SALT + 0x85u);
    if (shell.z < 0.1 + 0.85 * strewn) {
      let turn = 2.0 * SAND_PI * shell.w;
      let to = shell.xy * 0.045;
      let along = vec2f(cos(turn), sin(turn));
      let q = vec2f(dot(to, along), dot(to, vec2f(-along.y, along.x)));
      let radius = 0.0015 + 0.0045 * fract(shell.w * 31.7);
      let d = abs(q.x) + 1.7 * abs(q.y) - radius;
      let cover =
        (1.0 - smoothstep(-edge, edge, d)) * (1.0 - smoothstep(
          0.008,
          0.02,
          px,
        ));
      litter.cover = cover;
      litter.albedo =
        mix(
          vec3f(0.78, 0.74, 0.66),
          vec3f(0.62, 0.5, 0.42),
          fract(shell.w * 7.3),
        );
      litter.slope = 0.5 * along * sign(q.x);
      litter.gloss = 0.35;
    }
  }

  // Pebbles: a rounded stone and the long shadow a low sun gives it.
  let pebble = nearestSpeck(xz / 0.8, SAND_SALT + 0x89u);
  if (pebble.z < 0.03 + 0.3 * strewn) {
    let to = -pebble.xy * 0.8;
    let radius = 0.007 + 0.018 * fract(pebble.w * 13.1);
    let d = length(to);
    if (d < radius + edge) {
      let dome = sqrt(max(radius * radius - d * d, 1e-8));
      let cover =
        (1.0 - smoothstep(radius - edge, radius + edge, d)) * (1.0 - smoothstep(
          0.4,
          1.0,
          px / radius,
        ));
      let tone = 0.12 + 0.3 * fract(pebble.w * 91.7);
      litter.albedo = mix(litter.albedo, tone * vec3f(1.0, 0.95, 0.88), cover);
      litter.slope = mix(litter.slope, -0.7 * to / dome, cover);
      litter.gloss = mix(litter.gloss, 0.2, cover);
      litter.cover = max(litter.cover, cover);
    }
    let away = -normalize(sun.xz);
    let reach = 0.7 * radius * length(sun.xz) / sun.y;
    let t = clamp(dot(to, away) / reach, 0.0, 1.0);
    let off = length(to - away * reach * t) - radius * (1.0 - 0.7 * t);
    litter.sun =
      mix(
        smoothstep(-edge, edge + 0.004 * t, off),
        1.0,
        smoothstep(0.4, 1.0, px / radius),
      );
  }

  // Dried weed: dark curled strands, in clumps, along the wrack lines.
  if (px < 0.012 && lines.x > 0.03) {
    let clump =
      smoothstep(0.4, 0.62, noised(xz / 0.7, SAND_SALT + 0x8bu).x) * lines.x;
    let strand = nearestSpeck(xz / 0.03, SAND_SALT + 0x8du);
    if (strand.z < 0.9 * clump) {
      let to = -strand.xy * 0.03;
      let near = 1.0 - smoothstep(0.004, 0.012, px);
      let body = weedStrand(to, strand.w);
      // A strand thinner than a pixel covers only its share of it.
      let cover =
        (1.0 - smoothstep(body.wide, body.wide + edge, body.off))
          * min(1.0, 2.8 * body.wide / edge)
          * near;
      // Bleached straw to nearly black, and no one strand a single tone.
      let bleached = squared(fract(strand.w * 67.1));
      let tone =
        mix(
          vec3f(0.07, 0.05, 0.03),
          vec3f(0.3, 0.22, 0.11),
          bleached,
        ) * (0.8 + 0.3 * sin(9.0 * body.along + 40.0 * strand.w));
      litter.albedo = mix(litter.albedo, tone, cover);
      // Round in section, so the low sun lights one side of it.
      litter.slope =
        mix(
          litter.slope,
          -1.2 * body.side * clamp(body.across / body.wide, -1.0, 1.0),
          cover,
        );
      litter.gloss = mix(litter.gloss, 0.0, cover);
      litter.cover = max(litter.cover, cover);
      // Lying on the sand, it lays its shadow beside itself: the longer the
      // lower the sun, up to where the grains it falls across break it up.
      let toSun =
        normalize(sun.xz) * min(
          2.0 * body.wide * length(sun.xz) / sun.y,
          3.5 * body.wide + 0.001,
        );
      var shade = 0.0;
      for (var step = 1.0; step <= 3.0; step += 1.0) {
        let thrown = weedStrand(to + toSun * step / 3.0, strand.w);
        shade =
          max(
            shade,
            1.0 - smoothstep(
              thrown.wide,
              thrown.wide + edge + 0.0006 * step,
              thrown.off,
            ),
          );
      }
      litter.sun = min(litter.sun, 1.0 - 0.6 * shade * near * (1.0 - cover));
    }
  }
  return litter;
}
`,sI.f,mh.f,md.f,mm.f),mg=(0,e4.K)("nature/shared/sand/sand-material",`
/// Metres over still water above which the sea is never asked: always dry.
const SWASH_TOP = 1.1;

/// How wet the sand is at \`xz\`, \`h\` metres over still water, at \`t\` seconds
/// into the hour: x how damp (1 soaked), y how much of a film of water still
/// stands on it (1 a mirror). The world says where its sea has lately lain;
/// the sand by the still waterline is damp whatever the waves do.
fn sandWetness(xz: vec2f, h: f32, t: f32) -> vec2f {
  if (h > SWASH_TOP) {
    return vec2f(0.0);
  }
  let shore = groundWetness(xz, t);
  return vec2f(max(shore.x, 1.0 - smoothstep(0.02, 0.2, h)), shore.y);
}

/// Sun on a rough, dusty surface that throws light back the way it came:
/// what a white face of it shows per unit of sunlight.
fn sandDiffuse(normal: vec3f, sun: vec3f, view: vec3f) -> f32 {
  let toSun = max(dot(normal, sun), 0.0);
  let toEye = max(dot(normal, view), 0.0);
  let around = dot(sun, view) - toSun * toEye;
  // At a low sun both angles graze, where the bare ratio runs away.
  let spread = select(1.0, max(max(toSun, toEye), 0.35), around > 0.0);
  let back = 0.3 * pow(max(dot(sun, view), 0.0), 6.0);
  return toSun * (max(0.75 + 0.35 * around / spread, 0.5) + back);
}

/// The sky's light on a face of the sand.
fn sandFill(normal: vec3f, sun: vec3f) -> vec3f {
  // The sky is brightest and warmest round the sun, so a face turned that way
  // stays the lighter one in shadow too; the rest of it, overhead, is bluer
  // than its mean.
  let sunward = max(dot(normal, normalize(vec3f(sun.x, 0.35, sun.z))), 0.0);
  return
    SKY_FILL * ((0.34 + 0.3 * normal.y) * vec3f(0.9, 0.96, 1.2) + 0.5
      * vec3f(1.3, 0.95, 0.62)
      * sunward);
}

/// What one pixel of sand has to be lit with.
struct SandPoint {
  /// The point in the world, and metres over still water of the shape under it.
  at: vec3f,
  h: f32,
  /// The walked-on shape's slope here.
  slope: vec2f,
  /// \`sandWetness\` here.
  wet: vec2f,
  /// Unit, from the point to the eye.
  view: vec3f,
  /// Metres of ground under a pixel: across the view and along the wind.
  px: f32,
  alongWind: f32,
  /// 1 in sun, 0 in shadow.
  sun: f32,
}

/// The light a pixel of sand sends to the eye.
fn sandLight(point: SandPoint, sun: vec3f) -> vec3f {
  let xz = point.at.xz;
  let hummocks = sandHummocks(xz, point.h);
  var slope = point.slope + hummocks.slope;

  // The ripples: drawn while a pixel resolves them, their average beyond.
  let drawn = 1.0 - smoothstep(0.2, 0.55, point.alongWind / RIPPLE_LENGTH);
  let dryness = sandDryness(point.h);
  var crest = 0.5;
  var stand = dryness * rippleSwathe(xz);
  var rippleSun = 1.0;
  if (drawn > 0.0) {
    let ripples = sandRipples(xz, point.h, sun);
    slope += drawn * ripples.relief.slope;
    crest = mix(crest, ripples.crest, drawn);
    stand = ripples.stand / RIPPLE_HEIGHT;
    rippleSun = ripples.sun;
  }
  let acrossSun = abs(dot(normalize(sun.xz), SAND_WIND));
  rippleSun = mix(1.0 - 0.42 * stand * acrossSun, rippleSun, drawn);

  var damp = 0.0;
  if (point.wet.x > 0.0) {
    damp =
      smoothstep(
        0.22,
        0.7,
        point.wet.x + 0.35 * (fbmd(xz / 0.35, SAND_SALT + 0x9bu, 3).x - 0.5),
      );
  }
  let film = point.wet.y;
  let grains = sandGrains(xz, point.px);
  let litter = sandLitter(xz, point.h, point.px, sun);
  slope += grains.slope * (1.0 - 0.6 * damp);
  slope = mix(slope, litter.slope, litter.cover);

  // Heavy dark grains gather in the troughs.
  var albedo =
    sandAlbedo(xz) * grains.tint * (1.0 - 0.16 * stand * (1.0 - crest));
  albedo = sandWetted(mix(albedo, litter.albedo, litter.cover), damp);

  let normal = normalize(vec3f(-slope.x, 1.0, -slope.y));
  let direct = SUN_LIGHT * (point.sun * rippleSun * litter.sun);
  let hollow = 1.0 - 0.16 * stand * (1.0 - crest);
  // Sunlit sand lights the shaded faces beside it, warm.
  let bounce =
    SUN_LIGHT * (point.sun * sun.y * 0.3) * DRY_SAND * (1.0 - 0.5 * normal.y);
  var light =
    albedo * (direct * sandDiffuse(normal, sun, point.view) + (sandFill(
      normal,
      sun,
    ) + bounce) * hollow);

  let half = normalize(sun + point.view);
  let dry = 1.0 - damp;
  // Dry quartz throws a broad sheen forward, toward an eye facing the sun.
  let toHalf = max(dot(normal, half), 0.0);
  let sheenLobe =
    0.09 / (SAND_PI * pow(toHalf * toHalf * (0.09 - 1.0) + 1.0, 2.0));
  let grazing = pow(1.0 - max(dot(point.view, half), 0.0), 5.0);
  light +=
    direct
      * dry
      * max(dot(normal, sun), 0.0)
      * (0.04 + 0.96 * grazing)
      * sheenLobe
      * 0.6;
  // Quartz lets a low sun through: seen against it, dry sand glows the sun's
  // colour, most where the eye grazes the ground along the sun's bearing.
  let sunward = max(-dot(normalize(point.view.xz), normalize(sun.xz)), 0.0);
  let through = pow(sunward, 1.5) * pow(1.0 - max(point.view.y, 0.0), 2.0);
  light +=
    direct
      * vec3f(0.8, 0.78, 0.5)
      * (0.17 * dry * through * (0.4 + 0.6 * crest));
  // Glints are a thing of the sand at one's feet and of the sun's own
  // bearing: further off, or to the side, a pixel holds only their average.
  let glints =
    (1.0 - smoothstep(0.0035, 0.009, point.px)) * smoothstep(
      0.55,
      0.9,
      sunward,
    );
  if (glints > 0.0) {
    let white = mix(direct, vec3f(dot(direct, vec3f(0.3, 0.5, 0.2))), 0.6);
    light +=
      white * dry * dry * 3.0 * glints * sandGlint(xz, normal, half, point.px);
  }
  light +=
    direct
      * litter.cover
      * litter.gloss
      * pow(max(dot(normal, half), 0.0), 60.0);

  // Wet sand: a sheen where it is soaked, the sky's mirror where water stands.
  if (damp > 0.0) {
    let level = point.slope + 0.3 * hummocks.slope;
    let flat = normalize(vec3f(-level.x, 1.0, -level.y));
    let lying = normalize(mix(normal, flat, 0.55 + 0.45 * film));
    // How much it mirrors goes by the lie of the sand, not of each grain.
    let facing = max(dot(flat, point.view), 0.0);
    let fresnel = 0.02 + 0.98 * pow(1.0 - facing, 5.0);
    // Even under a film the grains show through it, so the sun's mirror
    // image is a broad path of glare and not a disc.
    let rough = mix(0.24, 0.1, film);
    // Seen at a graze, the faces that would mirror the ground hide behind
    // their neighbours: what shows is the sky just over the horizon.
    let bounced = reflect(-point.view, lying);
    let mirrored =
      skyRadiance(
        normalize(vec3f(bounced.x, max(bounced.y, 0.04), bounced.z)),
        6.0 * rough,
      );
    let a2 = rough * rough * rough * rough;
    let nh = max(dot(lying, half), 0.0);
    let lobe = a2 / (SAND_PI * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0));
    let glare =
      min(direct * (SAND_PI / 4.0) * lobe / max(facing, 0.05), vec3f(60.0));
    let sheen = fresnel * mix(0.9 * damp, 1.0, film);
    light =
      mix(light, mirrored, sheen) + sheen * glare * max(dot(lying, sun), 0.0);
  }
  return light;
}
`,d4,d2.f,sJ.c,mc.f,mp,mh.f,md.f,mm.f);var mv=e.i(981761);let mw={spokes:384,rings:500,inner:.4,growth:1.014},mb=(0,e4.K)("sand/sand-mesh-numbers",`
const SAND_SPOKES = ${String(mw.spokes)}u;
/// The angle between neighbouring spokes, radians.
const SAND_SPOKE_TURN = ${(0,e4.W)(2*Math.PI/mw.spokes)};
const SAND_INNER = ${(0,e4.W)(mw.inner)};
const SAND_GROWTH = ${(0,e4.W)(mw.growth)};
/// \`log(SAND_GROWTH)\`: a ring's spacing over its radius plus \`SAND_INNER\`.
const SAND_GROWTH_LOG = ${(0,e4.W)(Math.log(mw.growth))};
`),mx=(0,e4.K)("cube/widgets/outdoors/surface/sand/lib/sand-shader",`
/// Metres under still water below which the sea always covers the sand from
/// an eye over the still sea.
const SAND_SUNK = 0.9;

struct SandVertex {
  @builtin(position) clip: vec4f,
  @location(0) at: vec3f,
  /// x metres over still water of the walked-on shape, yz its slope.
  @location(1) shape: vec3f,
}

@vertex
fn vertexMain(@builtin(vertex_index) index: u32) -> SandVertex {
  let ring = f32(index / SAND_SPOKES);
  let bearing = f32(index % SAND_SPOKES) * SAND_SPOKE_TURN;
  let radius = SAND_INNER * (pow(SAND_GROWTH, ring) - 1.0);
  let xz = frame.eye.xz + radius * vec2f(cos(bearing), sin(bearing));
  let h = islandHeight(xz);
  let reach = 0.04 + 0.01 * radius;
  let slope =
    vec2f(
      islandHeight(xz + vec2f(reach, 0.0)) - h,
      islandHeight(xz + vec2f(0.0, reach)) - h,
    ) / reach;

  // The small relief lifts the mesh only where its triangles are finer than it.
  let spacing = (radius + SAND_INNER) * SAND_GROWTH_LOG;
  var lift =
    sandHummocks(xz, h).height * (1.0 - smoothstep(0.04, 0.12, spacing));
  let fine =
    1.0 - smoothstep(RIPPLE_LENGTH / 9.0, RIPPLE_LENGTH / 4.0, spacing);
  if (fine > 0.0) {
    lift += fine * sandRipples(xz, h, frame.sun.xyz).relief.height;
  }

  var out: SandVertex;
  out.at = vec3f(xz.x, h + lift, xz.y);
  out.shape = vec3f(h, slope);
  out.clip = clipOf(out.at);
  return out;
}

@fragment
fn fragmentMain(in: SandVertex) -> Scene {
  let acrossX = dpdx(in.at.xz);
  let acrossY = dpdy(in.at.xz);
  let drowned = frame.eye.y <= 0.0;
  if (in.shape.x < -SAND_SUNK && !drowned) {
    discard;
  }
  let wind = SAND_WIND;
  let toEye = frame.eye.xyz - in.at;
  let far = length(toEye);
  var point: SandPoint;
  point.at = in.at;
  point.h = in.shape.x;
  point.slope = in.shape.yz;
  // A swash sheet's edge is sharper than a triangle is small, so the sea is
  // asked at each pixel.
  point.wet = vec2f(select(0.0, 1.0, in.shape.x < 0.0));
  if (in.shape.x > -0.3 && in.shape.x < SWASH_TOP) {
    point.wet = sandWetness(in.at.xz, in.shape.x, frame.clock.x);
  }
  point.view = toEye / far;
  point.px = sqrt(length(acrossX) * length(acrossY));
  point.alongWind = abs(dot(acrossX, wind)) + abs(dot(acrossY, wind));
  // The shadow's edge rides the hummocks the mesh is too coarse to carry.
  let lifted = in.shape.x + sandHummocks(in.at.xz, in.shape.x).height;
  point.sun = cubeShadow(vec3f(in.at.x, max(in.at.y, lifted), in.at.z));
  let shown = sandLight(point, frame.sun.xyz);
  if (drowned) {
    let wetted = shown * kept(-in.at.y);
    return lit(throughWater(wetted, underStill(frame.eye.xyz, in.at)), far);
  }
  return lit(aerial(shown, -point.view, far), far);
}
`,dZ.f,ml,tc,dQ.u,dJ.f,mn,mi.f,mv.f,mg,mb,mh.f,md.f),my=["side","top","underside","reveal","stile","rung"],mk=tp.G*tp.H,mM=[[0,1,2],[1,2,0],[2,0,1]],mS=(0,Q.D)("0"),{salt:mO}=(0,J.P)(J.F.struct({salt:J.F.uniform(0,0x80000000)}),e=>mS(`cube/shell/${e}`)),mR=(0,e4.K)("shell/salt",`
const SHELL_SALT = ${Math.floor(mO)}u;
`),mL=(0,e4.K)("cube/widgets/outdoors/surface/shell/lib/shell-material",`
const TURN = 6.2831853;
const HOUR = 3600.0;
/// What the sand shows of the evening, as a face looking down at it gathers
/// it.
const SAND_LIGHT = vec3f(0.72, 0.6, 0.44) * (SUN_LIGHT * SUN_DIR.y + SKY_FILL);

/// What a ray leaving the cube along \`dir\` shows, blurred by \`lod\`: the sky,
/// and under the horizon the sea and the sand.
fn surround(dir: vec3f, lod: f32) -> vec3f {
  let up = normalize(vec3f(dir.x, abs(dir.y) + 0.01, dir.z));
  let sky = skyRadiance(up, lod);
  let sea = sky * 0.45 + vec3f(0.02, 0.05, 0.07);
  let ground = mix(sea, SAND_LIGHT, smoothstep(0.04, 0.3, -dir.y));
  return mix(sky, ground, smoothstep(-0.01, 0.02 + 0.02 * lod, -dir.y));
}

/// \`light\` as the shell gives it back: a low sun and gold sand warm it a
/// little, where their colour taken whole would turn black and grey brown.
fn cooled(light: vec3f) -> vec3f {
  let level = dot(light, vec3f(0.2126, 0.7152, 0.0722));
  return mix(light, level * vec3f(0.95, 1.0, 1.07), 0.8);
}

struct Band {
  /// 1 in a near-black band, 0 in a grey one, between where they blur.
  dark: f32,
  /// How much of the point is the line between two bands.
  line: f32,
  /// Which band, the first 0, and how tall it is, in \`share\`.
  level: f32,
  tall: f32,
  /// 0 where bands are told apart, 1 where a pixel holds several.
  blurred: f32,
}

/// The floors as bands on a face, each half the one before: \`share\` runs from
/// 1 at the first band's start to 0, where they are too many to tell apart.
fn bandAt(share: f32, pixel: f32) -> Band {
  let r = clamp(share, 1e-5, 1.0);
  let level = floor(-log2(r));
  let size = exp2(-level);
  let tall = 0.5 * size;
  let within = (size - r) / tall;
  let blurred = smoothstep(0.3, 1.4, pixel / tall);
  let odd = level - 2.0 * floor(0.5 * level);
  // The line between two bands is 12 mm wide, a share of the cube's 5 m.
  let wide = min(0.0024, 0.1 * tall);
  let edge = min(within, 1.0 - within) * tall;
  let line = 1.0 - smoothstep(wide - pixel, wide + pixel, edge);
  return
    Band(
      mix(1.0 - odd, 0.5, blurred),
      mix(line, 0.3, blurred),
      level,
      tall,
      blurred,
    );
}

/// A sparse lattice of small lights \`cell\` metres apart at \`at\`, each
/// coming and going on a beat of its own.
fn lattice(at: vec2f, cell: f32, salt: u32, pixel: f32) -> f32 {
  let p = at / cell;
  let home = vec2i(floor(p));
  let h = cellHash(home, salt);
  let on = step(0.62, unitOf(h));
  // One in some thirty is a bright one.
  let bright = 1.0 + 6.0 * step(0.965, unitOf(mix32(h + 41u)));
  let off = fract(p) - 0.5;
  let beats = 300.0 + floor(unitOf(mix32(h + 13u)) * 600.0);
  let lit =
    0.5 + 0.5 * cos(
      TURN * (beats * frame.clock.x / HOUR + unitOf(mix32(h + 29u))),
    );
  let size = max(0.02, pixel / cell);
  return
    on
      * bright
      * lit
      * lit
      * (0.02 * 0.02)
      / (size * size)
      * (1.0 - smoothstep(0.0, size, length(off)));
}

struct Face {
  /// The point, the way its face looks, and the unit way to the eye.
  world: vec3f,
  normal: vec3f,
  toEye: vec3f,
  /// The point on its face, in metres, and that face's axes in the world.
  on: vec2f,
  along: vec3f,
  down: vec3f,
  /// How wide a pixel is there, in metres.
  pixel: f32,
  /// How much of the sun reaches it.
  sun: f32,
}

/// The light of a point of the shell's material in band \`band\`; \`depth\`
/// is how many layers of lights stand under its surface where it is black,
/// \`glance\` how much of a mirror it is seen along itself.
fn shellFace(f: Face, band: Band, depth: i32, glance: f32) -> vec3f {
  let facing = dot(f.normal, f.toEye);
  let grazing = pow(1.0 - clamp(facing, 0.0, 1.0), 5.0);
  let towards = max(dot(f.normal, SUN_DIR), 0.0);
  let sunlit = step(0.0, dot(f.normal, SUN_DIR)) * f.sun;

  // The colour of the grey, the black and the line between two bands.
  let base =
    mix(vec3f(0.012, 0.0132, 0.0152), vec3f(0.008, 0.009, 0.011), band.dark);
  let albedo = mix(base, vec3f(0.05, 0.052, 0.058), band.line);
  let fill =
    SKY_FILL * (0.5 + 0.5 * f.normal.y) + SAND_LIGHT * (0.5 - 0.5 * f.normal.y);
  let sunLight = mix(cooled(SUN_LIGHT), SUN_LIGHT, band.dark);
  var light = albedo * (sunLight * towards * f.sun + fill);

  // The mirror in it: sharp in the black, a satin blur in the grey, with a faint
  // cool sheen where a face that mirrors is seen along itself.
  let mirror = mix(0.11, 0.06, band.dark);
  let share = mirror + max(glance - mirror, 0.0) * grazing;
  let blur = mix(3.2, 0.4, band.dark);
  let film =
    vec3f(0.86, 0.97, 1.1) + 0.06 * cos(
      TURN * (vec3f(0.0, 0.33, 0.67)
        + 1.3 * (1.0 - facing)
        + 0.11 * band.level),
    );
  let tint =
    mix(
      vec3f(1.0),
      film,
      0.3 * smoothstep(0.1, 0.5, glance) * (1.0 - facing) * (1.0 - facing),
    );
  let mirrored = surround(reflect(-f.toEye, f.normal), blur);
  // Cooled in the black too: gold sand mirrored whole would turn it brown.
  light += cooled(mirrored) * share * tint;

  // The sun's own sheen on the brushed grey, drawn out down the face.
  let mid = normalize(SUN_DIR + f.toEye);
  let across = dot(mid, f.along);
  let sheen =
    pow(max(1.0 - across * across, 0.0), 400.0) * pow(
      max(dot(f.normal, mid), 0.0),
      24.0,
    );
  let skim = pow(1.0 - max(dot(mid, f.toEye), 0.0), 5.0);
  light +=
    sunLight
      * sunlit
      * (1.0 - band.dark)
      * sheen
      * (0.03 + 0.97 * skim)
      * 0.8
      * tint;

  // The lights under the black, each layer deeper and farther apart.
  let slide =
    vec2f(dot(f.toEye, f.along), dot(f.toEye, f.down)) / max(facing, 0.2);
  let metres = band.tall * 5.0;
  var under = 0.0;
  for (var layer = 0; layer < depth; layer++) {
    let deep = f32(layer + 1);
    let cell = max(0.25 * metres, 0.02) * (0.6 + 0.4 * deep);
    under +=
      lattice(
        f.on - slide * cell * (0.4 + 0.8 * f32(layer)),
        cell,
        SHELL_SALT + 71u + u32(layer),
        f.pixel,
      ) / deep;
  }
  light +=
    vec3f(0.62, 0.84, 1.0)
      * under
      * (0.6 + 0.5 * f32(depth))
      * band.dark
      * (1.0 - band.blurred)
      * (1.0 - band.line);

  // The lines' own light, a beat of it running down the floors each minute.
  let beat =
    0.5 + 0.5 * cos(TURN * (60.0 * frame.clock.x / HOUR - 0.125 * band.level));
  light += vec3f(0.5, 0.78, 1.0) * band.line * (0.45 + 1.4 * pow(beat, 6.0));
  return light;
}
`,dQ.u,d2.f,sJ.c,sI.f,mR),mA=e=>(my.indexOf(e)-.5).toFixed(1),mT=(0,e4.K)("shell/shader-numbers",`
const SHELL_TOP_FROM = ${mA("top")};
const SHELL_UNDERSIDE_FROM = ${mA("underside")};
const SHELL_REVEAL_FROM = ${mA("reveal")};
const SHELL_STILE_FROM = ${mA("stile")};
const SHELL_RUNG_FROM = ${mA("rung")};
`),mE=(0,e4.K)("cube/widgets/outdoors/surface/shell/lib/shell-shader",`
/// The ladder's wood where the weather has left it brown, and where the sun
/// has bleached it silver.
const WOOD_BROWN = vec3f(0.13, 0.092, 0.06);
const WOOD_SILVER = vec3f(0.19, 0.186, 0.178);

struct ShellVertex {
  @location(0) at: vec3f,
  @location(1) facing: vec3f,
  @location(2) on: vec2f,
  @location(3) kind: f32,
}

struct ShellSeen {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) facing: vec3f,
  @location(2) on: vec2f,
  @location(3) @interpolate(flat) kind: f32,
}

@vertex
fn vertexMain(v: ShellVertex) -> ShellSeen {
  // A ladder that is gone is drawn nowhere: its triangles close to a point.
  let gone = v.kind > SHELL_STILE_FROM && cubeState.ladder.x < 0.5;
  let clip = select(clipOf(v.at), vec4f(0.0), gone);
  return ShellSeen(clip, v.at, v.facing, v.on, v.kind);
}

/// How far in from a cap's edge a point of it is: 1 at the edge, 0 at the
/// middle.
fn outward(on: vec2f) -> f32 {
  let off = abs(on / CUBE_METRES - 0.5) * 2.0;
  return max(off.x, off.y);
}

/// The ladder's wood at \`grain\`, metres along a member and round it:
/// its colour there, weathered grey-brown, the grain running along, split
/// by drying checks and carrying the odd knot. \`worn\` is how much hands
/// and feet have rubbed the place smooth and pale.
fn wood(grain: vec2f, worn: f32) -> vec3f {
  // The grain wanders a little from straight, as the tree grew.
  let wander = 0.004 * valueNoise(grain * vec2f(2.5, 9.0), SHELL_SALT + 81u);
  let fibre =
    fbm(vec2f(grain.x * 6.0, (grain.y + wander) * 330.0), SHELL_SALT + 82u, 3);
  let ring =
    0.5 + 0.5 * cos(
      TURN * ((grain.y + wander) * 95.0 + 2.0 * valueNoise(
        grain * vec2f(1.3, 40.0),
        SHELL_SALT + 83u,
      )),
    );
  let bleached = fbm(grain * vec2f(1.7, 30.0), SHELL_SALT + 84u, 3);
  let check =
    smoothstep(
      0.86,
      0.93,
      valueNoise(
        vec2f(grain.x * 3.0, (grain.y + wander) * 260.0),
        SHELL_SALT + 85u,
      ),
    ) * smoothstep(
      0.35,
      0.6,
      valueNoise(grain * vec2f(4.0, 12.0), SHELL_SALT + 86u),
    );
  let knot =
    1.0 - smoothstep(
      0.0,
      0.12,
      worley(grain * vec2f(4.5, 55.0), SHELL_SALT + 87u).x,
    );
  let silver = clamp(0.35 + 0.9 * bleached + 0.4 * worn, 0.0, 1.0);
  var colour = mix(WOOD_BROWN, WOOD_SILVER, silver);
  colour *= 0.5 + 0.45 * fibre + 0.3 * ring * (1.0 - 0.6 * worn);
  colour = mix(colour, WOOD_BROWN * 0.35, 0.8 * knot);
  return colour * (1.0 - 0.75 * check * (1.0 - worn));
}

@fragment
fn fragmentMain(s: ShellSeen) -> Scene {
  let flat = normalize(s.facing);
  var normal = flat;
  let metres = metresTo(s.world);
  let toEye = (frame.eye.xyz - s.world) / metres;
  let pixel = max(length(fwidth(s.world)), 1e-4);
  // A face seen from behind is the inside of the shell, which the rooms are.
  if (dot(flat, toEye) < 0.0) {
    discard;
  }
  var light: vec3f;

  if (s.kind > SHELL_STILE_FROM) {
    // The ladder: its grain runs up a stile and along a rung.
    let off = s.world - LADDER_FOOT;
    let up = dot(off, LADDER_UP);
    let across = dot(off, LADDER_ACROSS);
    let out = dot(off, LADDER_OUT);
    let isRung = s.kind > SHELL_RUNG_FROM;
    var grain: vec2f;
    var worn = 0.0;
    if (isRung) {
      // A rung is a round bar: lit as one, and worn where it is stepped on.
      let step = round((up - LADDER_RUNGS.x) / LADDER_SIZE.w);
      let spoke = vec2f(up - LADDER_RUNGS.x - step * LADDER_SIZE.w, out);
      normal = normalize(LADDER_UP * spoke.x + LADDER_OUT * spoke.y);
      let turn = atan2(spoke.y, spoke.x);
      grain =
        vec2f(across + 7.0 * step, 0.5 * LADDER_RUNGS.z * turn + 0.31 * step);
      worn =
        (1.0 - smoothstep(0.05, 0.16, abs(across))) * smoothstep(
          -0.3,
          0.6,
          cos(turn),
        );
    } else {
      // A stile's four faces are four cuts of one piece: each its own way
      // through the grain, the two stiles two pieces.
      let side = sign(across);
      let through = dot(abs(flat), abs(LADDER_ACROSS));
      grain =
        vec2f(
          up + 11.0 * side,
          mix(across, out, through) + 0.07 * through + 0.19 * side,
        );
      // Hands have rubbed the stiles' edges where a climber holds them.
      worn = 0.35 * smoothstep(0.5, 2.5, up) * (1.0 - through);
    }
    let albedo = wood(grain, worn);
    let sun = cubeShadow(s.world + normal * 0.004);
    let towards = max(dot(normal, SUN_DIR), 0.0);
    let fill =
      SKY_FILL * (0.5 + 0.5 * normal.y) + SAND_LIGHT * (0.5 - 0.5 * normal.y);
    // Rubbed wood takes a dull polish, which the low sun finds.
    let mid = normalize(SUN_DIR + toEye);
    let polish = 0.05 * worn * pow(max(dot(normal, mid), 0.0), 30.0);
    light =
      albedo * (SUN_LIGHT * towards * sun + fill) + SUN_LIGHT * sun * polish;
  } else {
    let sun = cubeShadow(s.world + normal * 0.004);
    var face =
      Face(
        s.world,
        normal,
        toEye,
        s.on,
        cross(vec3f(0.0, -1.0, 0.0), normal),
        vec3f(0.0, -1.0, 0.0),
        pixel,
        sun,
      );
    var band: Band;
    var depth = 2;
    var glance = 0.5;
    var bounce = vec3f(0.0);
    if (s.kind > SHELL_REVEAL_FROM) {
      // The reveal: the grey all the way through the wall.
      band = Band(0.0, 0.0, 1.0, 1.0, 0.0);
      face.along = vec3f(0.0, 0.0, 1.0);
      face.down = vec3f(-1.0, 0.0, 0.0);
    } else if (s.kind > SHELL_UNDERSIDE_FROM) {
      // The underside: the floors go on outward from its middle, over a
      // well of lights.
      let pixelShare = pixel / (0.5 * CUBE_METRES);
      band = bandAt(1.0 - outward(s.on), pixelShare);
      band.dark = mix(1.0, band.dark, 0.35);
      // Its lines are for whoever looks up at it; seen along it from the
      // beach they would run together, so only its rim is lit there.
      let rim = smoothstep(0.98, 0.988, outward(s.on));
      band.line =
        max(band.line * smoothstep(0.08, 0.35, dot(normal, toEye)), rim);
      face.along = vec3f(1.0, 0.0, 0.0);
      face.down = vec3f(0.0, 0.0, 1.0);
      depth = 5;
      // Seen from the beach it is all glance: left a mirror, it would show
      // the sand as bright as the gap under it.
      glance = 0.1;
      // Toward its edges it faces the sand the sun still reaches, which
      // lights it from below.
      bounce =
        cooled(SAND_LIGHT) * 0.035 * smoothstep(0.55, 1.0, outward(s.on));
    } else if (s.kind > SHELL_TOP_FROM) {
      // The top: the first floor's black folds over the edge, and the rest
      // halve inward to the middle.
      band = bandAt(outward(s.on), pixel / (0.5 * CUBE_METRES));
      face.along = vec3f(0.0, 0.0, 1.0);
      face.down = vec3f(1.0, 0.0, 0.0);
    } else {
      band = bandAt(1.0 - s.on.y / CUBE_METRES, pixel / CUBE_METRES);
    }
    light = shellFace(face, band, depth, glance) + bounce;
  }
  return lit(aerial(light, -toEye, metres), metres);
}
`,dJ.f,dQ.u,mn,ma,tS,tz,ml,dZ.f,sJ.c,sI.f,mL,mR,mT),mN={seam:[dJ.f,d2.f,dZ.f,dX.f,tc,tq,ml],sky:[mf],skyClouds:[d3.f],sand:[mx],shell:[mE],sea:[d1.f]},mz=[d9(d5.f,`
fn groundHeight(xz: vec2f) -> f32 {
  return islandHeight(xz);
}

fn groundRise(xz: vec2f) -> vec2f {
  return shoreRise(xz);
}
`,tc,tq),d9(d4,`
fn groundWetness(xz: vec2f, t: f32) -> vec2f {
  return shoreWetness(xz, t);
}
`,tB),d9(d6.f,`
fn seaLevel(xz: vec2f, t: f32) -> f32 {
  return waterLevel(xz, t);
}

fn shoreCusp(xz: vec2f) -> f32 {
  return cuspAt(xz);
}
`,tq,tD),d9(d8.f,`
fn sunShadow(p: vec3f) -> f32 {
  return cubeShadow(p);
}
`,ml)];async function mI(e){let{messages:t}=await e.getCompilationInfo(),r=t.filter(({type:e})=>"error"===e);return 0===r.length?null:r.map(({lineNum:e,linePos:t,message:r})=>`${String(e)}:${String(t)} ${r}`).join("; ")}async function mF(e,t,r){let a=e.createShaderModule({label:t,code:r}),l=await mI(a);if(null!==l)throw Error(`${t}: ${l}`);return a}let m_=["sky","sand","shell","sea"],mG=async({device:e,shader:t,pipeline:r})=>{let a=function(){let{spokes:e,rings:t}=mw,r=new Uint32Array((t-1)*e*6),a=0;for(let l=0;l<t-1;l+=1)for(let t=0;t<e;t+=1){let n=l*e+t,s=l*e+(t+1)%e,o=n+e,i=s+e;r.set([n,o,i,n,i,s],a),a+=6}return r}(),l=e.createBuffer({label:"sand indices",size:a.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(l,0,a);let n=await r({label:"sand",module:await t("sand",[mx]),depth:"solid",cullMode:"none"});return{draw(e){e.setPipeline(n),e.setIndexBuffer(l,"uint32"),e.drawIndexed(a.length)},dispose(){l.destroy()}}};e.i(615666);var mD=e.i(89430),mj=e.i(124498),mP=e.i(556284);let mC=2*Math.PI;function mW({inverse:e,eye:t},r,a){let[l=0,n=0,s=0,o=1]=[0,1,2,3].map(t=>r*(e[t]??0)+a*(e[4+t]??0)+.5*(e[8+t]??0)+(e[12+t]??0));return[l/o-t[0],n/o-t[1],s/o-t[2]]}let mq=async({device:e,shader:t,pipeline:r})=>{let a=(0,mD.f)(e,mP.s),l=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{}},{binding:1,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,sampler:{}},...[2,3,4].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,texture:{viewDimension:"2d-array"}}))]}),n=await r({label:"sea",module:await t("sea",mN.sea),depth:"solid",vertex:"seaVertex",fragment:"seaFragment",groups:[l],cullMode:"none"}),s=new Float32Array(4),o=e.createBuffer({size:s.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i=function(){let e=new Uint32Array((mj.L-1)*mj.Q*6),t=mj.Q+1,r=0;for(let a=0;a<mj.L-1;a+=1)for(let l=0;l<mj.Q;l+=1){let n=a*t+l,s=n+t;e.set([n,n+1,s,n+1,s+1,s],r),r+=6}return e}(),u=e.createBuffer({size:i.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(u,0,i);let f=e.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:o}},{binding:1,resource:e.createSampler({addressModeU:"repeat",addressModeV:"repeat",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:16})},{binding:2,resource:a.shift},{binding:3,resource:a.slope},{binding:4,resource:a.moment}]});return{prepare:(t,r)=>{a.run(t,r);let{yaw:l,sector:n}=function(e){let[t,,r]=mW(e,0,0),a=Math.atan2(r,t),l=0;for(let t=0;t<9;t+=1){let r=2*t/8-1;for(let[t,n]of[[-1,r],[1,r],[r,-1],[r,1]]){let[r,s,o]=mW(e,t,n);if(s>.05*Math.hypot(r,o))continue;let i=Math.atan2(o,r)-a;l=Math.max(l,Math.abs((0,N.D)(i)))}}let n=2*l*1.15;return{yaw:a,sector:n>.7*mC?mC:n}}(r),i=n/mj.Q;s.set([Math.round(l/i)*i,n]),e.queue.writeBuffer(o,0,s)},draw:e=>{e.setPipeline(n),e.setBindGroup(1,f),e.setIndexBuffer(u,"uint32"),e.drawIndexed(i.length)},dispose:()=>{a.dispose(),o.destroy(),u.destroy()}}},mH=[3,3,2,1],mB={1:"float32",2:"float32x2",3:"float32x3"},m$=Float32Array.BYTES_PER_ELEMENT,mU="rgba16float",mK={sky:async({device:e,layout:t,group:r,shader:a,pipeline:l})=>{let n=await a("sky clouds",mN.skyClouds),s=await e.createRenderPipelineAsync({label:"sky clouds",layout:e.createPipelineLayout({bindGroupLayouts:[t]}),vertex:{module:n,entryPoint:"cloudVertex"},fragment:{module:n,entryPoint:"cloudFragment",targets:[{format:mU}]}}),o=e.createBindGroupLayout({label:"sky backdrop clouds",entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),i=e.createSampler({magFilter:"linear",minFilter:"linear"}),u=await l({label:"sky",module:await a("sky",mN.sky),depth:"backdrop",vertex:"backdropVertex",groups:[o]}),f=null;return{prepare(t,a,l){let n=t.beginRenderPass({label:"sky clouds",colorAttachments:[{view:((t,r)=>{let a=Math.max(1,Math.ceil(t.width/4/r)),l=Math.max(1,Math.ceil(t.height/4/r));if(f?.width===a&&f.height===l)return f;f?.sky.destroy();let n=e.createTexture({label:"sky clouds",size:[a,l],format:mU,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return f={width:a,height:l,sky:n,group:e.createBindGroup({layout:o,entries:[{binding:0,resource:n.createView()},{binding:1,resource:i}]})}})(a,l).sky.createView(),loadOp:"clear",storeOp:"store"}]});n.setPipeline(s),n.setBindGroup(0,r),n.draw(3),n.end()},draw(e){null!==f&&(e.setPipeline(u),e.setBindGroup(1,f.group),e.draw(3))},dispose(){f?.sky.destroy()}}},sand:mG,shell:async({device:e,shader:t,pipeline:r})=>{let a,l,n,s=new Float32Array([...function(){let{min:e,max:t}=tx,[r,a]=[t[0]-e[0],t[1]-e[1]],l=[0,-a,0],n=(e,t)=>({corner:e,u:t,v:l,onFace:[0,0],kind:"side"}),s={from:ty.min[2]-e[2],to:ty.max[2]-e[2],head:t[1]-ty.max[1],sill:t[1]-ty.min[1]},o=(r,a,l,n)=>({corner:[t[0],t[1]-l,e[2]+r],u:[0,0,a-r],v:[0,l-n,0],onFace:[r,l],kind:"side"});return[n([e[0],t[1],t[2]],[0,0,-r]),n([t[0],t[1],t[2]],[-r,0,0]),n([e[0],t[1],e[2]],[r,0,0]),o(0,s.from,0,a),o(s.to,r,0,a),o(s.from,s.to,0,s.head),o(s.from,s.to,s.sill,a)]}(),...function(){let{min:e,max:t}=tx,r=t[0]-e[0];return[{corner:[e[0],t[1],e[2]],u:[0,0,r],v:[r,0,0],onFace:[0,0],kind:"top"},{corner:[e[0],e[1],e[2]],u:[r,0,0],v:[0,0,r],onFace:[0,0],kind:"underside"}]}(),...function(){let{min:e,max:t}=ty,[r,a]=[t[1]-e[1],t[2]-e[2]],l=[-mk,0,0],n=tx.max[0];return[{corner:[n,e[1],e[2]],u:[0,r,0],v:l,onFace:[0,0],kind:"reveal"},{corner:[n,e[1],t[2]],u:l,v:[0,r,0],onFace:[0,0],kind:"reveal"},{corner:[n,t[1],e[2]],u:[0,0,a],v:l,onFace:[0,0],kind:"reveal"}]}(),...(a=(0,th.g)(tA.foot,tT,tA.length/2),[...[-1,1].flatMap(e=>{var t,r;return t=(0,th.g)(a,tE,e*tA.wide/2),r=[(0,th.F)(tT,tA.length/2),(0,th.F)(tE,tA.stile.across/2),(0,th.F)(tN,tA.stile.through/2)],mM.flatMap(([e,a,l])=>[1,-1].map(n=>{let s=(0,th.g)(t,r[e],n),[o,i]=n>0?[r[a],r[l]]:[r[l],r[a]];return{corner:(0,th.g)((0,th.g)(s,o,-1),i,-1),u:(0,th.F)(o,2),v:(0,th.F)(i,2),onFace:[0,0],kind:"stile"}}))}),...tA.rungs.flatMap(e=>{let t,r,a;return t=tA.rung.tall/2,r=e=>{let r=e/8*2*Math.PI;return(0,th.g)((0,th.F)(tT,t*Math.cos(r)),tN,t*Math.sin(r))},a=(0,th.g)(e,tE,-tA.wide/2),Array.from({length:8},(e,t)=>{let l=r(t);return{corner:(0,th.g)(a,l),u:(0,th.F)(tE,tA.wide),v:(0,th.g)(r(t+1),l,-1),onFace:[0,0],kind:"rung"}})})])].flatMap(e=>(function({corner:e,u:t,v:r,onFace:a,kind:l}){let[n,s,o]=(0,th.t)(t,r),i=Math.hypot(n,s,o),[u,f]=[Math.hypot(...t),Math.hypot(...r)],c=my.indexOf(l);return[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]].flatMap(([l,h])=>[...(0,th.g)((0,th.g)(e,t,l),r,h),n/i,s/i,o/i,a[0]+l*u,a[1]+h*f,c])})(e))),o=e.createBuffer({label:"shell vertices",size:s.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(o,0,s);let i=await r({label:"shell",module:await t("shell",mN.shell),depth:"solid",buffers:[(l=0,n=mH.map((e,t)=>{let r={shaderLocation:t,offset:l,format:mB[e]};return l+=e*m$,r}),{arrayStride:9*m$,attributes:n})],cullMode:"none"});return{draw:e=>{e.setPipeline(i),e.setVertexBuffer(0,o),e.draw(s.length/9)},dispose:()=>{o.destroy()}}},sea:mq},mY=m_.filter(e=>"sea"!==e),mV=m_.filter(e=>"sea"===e);async function mZ(e,{targets:t,depthFormat:r}){let a=e.createBuffer({size:4*dQ.c,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),n=[a,l],s=e.createBindGroupLayout({entries:n.map((e,t)=>({binding:t,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}}))}),o=e.createBindGroup({layout:s,entries:n.map((e,t)=>({binding:t,resource:{buffer:e}}))}),i={device:e,layout:s,group:o,shader:async(t,r)=>{let a,l,n,s;return mF(e,`The outdoor ${t} shader`,`diagnostic(off, derivative_uniformity);
${(a=new Map(mz.map(e=>[e.id,e])),l=new Map,n=new Set,s=e=>{let t=l.get(e);if(void 0!==t)return t;if(d7.has(e)){let t=a.get(e.id);if(void 0===t)throw Error(`Nothing supplies the world's ${e.id}`);let r=s(t);return l.set(e,r),r}if(n.has(e))throw Error(`${e.id} needs a slot whose supply needs it`);n.add(e);let r={...e,needs:e.needs.map(e=>s(e))};return n.delete(e),l.set(e,r),r},(0,e4.a)(r.map(e=>s(e))))}`)},pipeline:async({label:a,module:l,depth:n,vertex:o="vertexMain",fragment:i="fragmentMain",buffers:u=[],groups:f=[],cullMode:c="back"})=>e.createRenderPipelineAsync({label:a,layout:e.createPipelineLayout({bindGroupLayouts:[s,...f]}),vertex:{module:l,entryPoint:o,buffers:u},fragment:{module:l,entryPoint:i,targets:t},primitive:{topology:"triangle-list",cullMode:c},depthStencil:{format:r,depthWriteEnabled:"solid"===n,depthCompare:"solid"===n?"greater":"always"}})},u=new Map(await Promise.all(m_.map(async e=>[e,await mK[e](i)]))),f=(e,t)=>{for(let r of(e.setBindGroup(0,o),t))u.get(r)?.draw(e)};return{prepare:(t,r,n)=>{for(let s of(e.queue.writeBuffer(a,0,(0,dQ.C)(r)),e.queue.writeBuffer(l,0,(({ladderGone:e})=>new Float32Array([+(!0!==e),0,0,0]))(r)),u.values()))s.prepare?.(t,r,n)},behind:e=>{f(e,mY)},over:e=>{f(e,mV)},dispose:()=>{for(let e of u.values())e.dispose();a.destroy(),l.destroy()}}}let mX=24,mQ=e=>Math.tan(dV.A/2)*e;function mJ({yaw:e,elevation:t}){let r=Math.cos(t);return[r*Math.cos(e),Math.sin(t),r*Math.sin(e)]}let m0=(e,t,r,a,{roll:l=0,far:n=mX*a,fov:s=dV.A}={})=>{var o;let i,u;return(0,dY.F)((o=.004*a,i=1/Math.tan(s/2),u=n-o,Float32Array.of(i/r,0,0,0,0,i,0,0,0,0,o/u,-1,0,0,o*n/u,0)),function(e,t,r=0){let a=(0,th.Z)([-t[0],-t[1],-t[2]]),l=(0,th.Z)((0,th.t)([0,1,0],a)),n=(0,th.t)(a,l),s=dK(l,Math.cos(r),n,-Math.sin(r)),o=dK(n,Math.cos(r),l,Math.sin(r));return Float32Array.of(s[0],o[0],a[0],0,s[1],o[1],a[1],0,s[2],o[2],a[2],0,-(0,th.Y)(s,e),-(0,th.Y)(o,e),-(0,th.Y)(a,e),1)}(t,mJ(e),l))},m1=d0.q/e5.F,m2=(g=tb([0,0,0]),v=e=>tb(e).map((e,t)=>e-(g[t]??0)),Float32Array.of(...v([1,0,0]),0,...v([0,1,0]),0,...v([0,0,1]),0,...g,1));var m3=e.i(946413);let m5={...(0,E.O)(m3.n,"sold"),viewer:null};var m4=e.i(560706);e.i(241696);var m6=e.i(471388),m8=e.i(730794);e.i(851490);var m7=e.i(349197),m9=e.i(33722);e.i(721599);var pe=e.i(614838),pt=e.i(676760);let pr={absorbed:0,going:0,lives:null,jolted:null},pa=[{within:.8,every:25},{within:1.4,every:50},{within:2.2,every:125}],pl=e=>uf(e).decor.some(({thing:e})=>"arcade-cabinet"===e),pn=Array.from({length:36},(e,t)=>t.toString(36).toUpperCase()),ps=(e,t)=>Math.min(t,Math.max(0,Math.round(e))),po=[.27,.5],pi=[.72,.68],pu={tall:.075*tp.c,rod:.012*tp.c,ball:.036*tp.c,tips:.042*tp.c},pf={wide:.045*tp.c,up:.016*tp.c,down:.004*tp.c},pc=.025*tp.c,ph={tipped:[0,0],buttonDown:0};function pd({corners:e,normal:t},{tipped:r,buttonDown:a}){let[l,n,,s]=e,o=(0,ei.T)(n,l),i=(0,ei.T)(s,l),[u,f]=[(0,th.Z)(o),(0,th.Z)(i)],c=([e,t])=>(0,ei.Y)((0,ei.Y)(l,(0,th.F)(o,e)),(0,th.F)(i,t)),h=(0,ei.Y)((0,th.F)(u,r[0]*pu.tips),(0,th.F)(f,r[1]*pu.tips)),d=c(po),m=(0,ei.Y)((0,ei.Y)(d,(0,th.F)(t,pu.tall)),h),p=(0,F.h)(pf.up,pf.down,a);return{x:u,y:f,foot:d,top:m,button:c(pi),stands:p}}function pm(e,t){let{normal:r,room:a}=e,{x:l,y:n,foot:s,top:o,button:i,stands:u}=pd(e,t),f=(e,t,r,s)=>(0,ei.e)((0,ei.T)(e,(0,th.F)((0,ei.Y)(l,n),r/2)),[(0,th.F)(l,r),(0,th.F)(n,r),t],a,"plastic",s);return[...f(s,(0,ei.T)(o,s),pu.rod,0xc0c4c8),...f((0,ei.T)(o,(0,th.F)(r,pu.ball/2)),(0,th.F)(r,pu.ball),pu.ball,0xe0241c),...f(i,(0,th.F)(r,u),pf.wide,0xf0b818)]}let pp=40*Math.PI/180,pg={height:.64,lowered:.115},pv={height:.5,lowered:.28},pw=({corners:[e,,t]})=>(0,ei.c)(e,t,.5),pb=({normal:e})=>e[1]>.7,px=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),py=({u:e,v:t,yaw:r},a,l)=>Math.abs(px(r,Math.atan2(l-t,a-e)));var pk=e.i(841470),pM=e.i(655851);let pS="screen";var pO=e.i(315779);let pR=Float32Array.from({length:256},(e,t)=>(t/255)**2.2);function pL(e,{data:t,ranges:r},a){if(0===t.byteLength)return null;let l=e.createBuffer({size:t.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});return e.queue.writeBuffer(l,0,t),{buffer:l,runs:r.map(e=>({...e,pipeline:a(e.n)}))}}function pA(e,{buffer:t,runs:r}){for(let{pipeline:a,firstVertex:l,count:n}of(e.setVertexBuffer(0,t),r))e.setPipeline(a),e.draw(n,1,l)}var pT=e.i(763051);let pE={tube:0,marquee:1,sheen:2,pool:3},pN=(0,e4.K)("lib/glass-parts",`
const MARQUEE_PART = ${String(pE.marquee)}u;
const POOL_PART = ${String(pE.pool)}u;
`),pz=(0,e4.K)("cube/pages/cube/lib/lens-stage",`
struct Uniforms {
  viewProjection: mat4x4f,
  /// The eye, in its own frame.
  eye: vec4f,
  /// Seconds into the shared clock's hour, which hour, and the screen's size.
  clock: vec4f,
  /// What the outside's lens is set to: its exposure, how far the eyelids
  /// are open, 0 shut to 1, and how far indoors the eye is, 0 to 1.
  lens: vec4f,
  /// The state the eye is in: how far a drowsy one darkens the frame's
  /// corners, 0 not at all, and how absorbed it is, as a \`Lens\` has it.
  state: vec4f,
  /// A burning body's fire: where it is in the eye's frame, and in \`w\` how
  /// strong, 0 where nothing burns.
  fire: vec4f,
  /// The flame in the viewer's hand: from the eye to it, in the eye's own
  /// frame, and its strength, 0 where there is none.
  glow: vec4f,
}

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

/// \`colour\` at \`uv\`, darkened towards the corners as far as the drowsy eye
/// says: what hides the blur a turn brings in at the frame's edge.
fn vignetted(colour: vec3f, uv: vec2f) -> vec3f {
  let out = length(uv - 0.5) * 1.25;
  return colour * (1.0 - uniforms.state.x * smoothstep(0.35, 1.0, out));
}

fn lensOf(at: vec4f) -> Lens {
  var l: Lens;
  l.pixel = at.xy;
  l.size = uniforms.clock.zw;
  l.uv = at.xy / l.size;
  l.time = uniforms.clock.x;
  l.hour = u32(uniforms.clock.y);
  l.absorbed = uniforms.state.y;
  return l;
}
`,sz),pI=[{name:"position",type:"vec3f",format:"float32x3",words:3},{name:"normal",type:"vec3f",format:"float32x3",words:3},{name:"local",type:"vec3f",format:"float32x3",words:3},{name:"tex",type:"vec2f",format:"float32x2",words:2},{name:"kind",type:"u32",format:"uint32",words:1},{name:"seed",type:"u32",format:"uint32",words:1},{name:"flags",type:"u32",format:"uint32",words:1},{name:"paint",type:"u32",format:"uint32",words:1},{name:"cell",type:"u32",format:"uint32",words:1}],pF=pI.reduce((e,{words:t})=>e+t,0),p_=e=>pI.slice(0,pI.findIndex(t=>t.name===e)).reduce((e,{words:t})=>e+t,0),pG={arrayStride:4*pF,attributes:pI.map(({name:e,format:t},r)=>({shaderLocation:r,offset:4*p_(e),format:t}))},pD=e=>pI.map(({name:t,type:r},a)=>`  @location(${String(a)})${e&&"u32"===r?" @interpolate(flat)":""} ${t}: ${r},`).join("\n"),pj=(0,e4.K)("pages/cube/vertex",`
struct VertexIn {
${pD(!1)}
};

struct Varying {
  @builtin(position) clip: vec4f,
${pD(!0)}
};

@vertex
fn vertexMain(in: VertexIn) -> Varying {
  var out: Varying;
  out.clip = uniforms.viewProjection * vec4f(in.position, 1.0);
${pI.map(({name:e})=>`  out.${e} = in.${e};`).join("\n")}
  return out;
}
`,pz),pP=(0,e4.K)("cube/pages/cube/lib/glass-stage",`
@group(1) @binding(0) var picture: texture_2d<f32>;
@group(1) @binding(1) var marquee: texture_2d<f32>;
@group(1) @binding(2) var tubeSampler: sampler;
/// The picture's own light, all of it run together.
@group(1) @binding(3) var<uniform> thrown: vec4f;

/// A full turn, in radians.
const TURN = 6.28318531;

/// What the scene pass takes: light and how far off it is, then the mirror a
/// glass is and the plane it reflects off.
struct Tube {
  @location(0) light: vec4f,
  @location(1) mirror: vec4f,
  @location(2) plane: vec4f,
}

/// The most taps a pixel takes along each side where it covers many dots.
const MOST_TAPS = 6.0;

/// \`drawn\` at \`uv\`, \`across\` dots of it to a pixel: its dots with soft edges
/// where they are larger than a pixel, and all that a pixel covers where they
/// are smaller, so that a far glass does not glitter.
fn seenOn(drawn: texture_2d<f32>, uv: vec2f, across: vec2f) -> vec3f {
  let size = vec2f(textureDimensions(drawn));
  let dots = uv * size;
  let edge = floor(dots - 0.5) + 0.5;
  let between = dots - edge;
  let width = clamp(across, vec2f(0.55), vec2f(1.0));
  let snapped =
    edge + clamp((between - 0.5) / width + 0.5, vec2f(0.0), vec2f(1.0));
  // A tap already takes in two dots a side.
  let taps = clamp(ceil(across * 0.5), vec2f(1.0), vec2f(MOST_TAPS));
  var sum = vec3f(0.0);
  for (var i = 0.0; i < taps.x; i += 1.0) {
    for (var j = 0.0; j < taps.y; j += 1.0) {
      let off = (vec2f(i, j) + 0.5) / taps - 0.5;
      let at = select(snapped, dots + off * across, taps > vec2f(1.0));
      let shown = textureSampleLevel(drawn, tubeSampler, at / size, 0.0).rgb;
      sum += pow(shown, vec3f(2.2));
    }
  }
  return sum / (taps.x * taps.y);
}

/// The face's normal at \`off\` from its middle, -1 to 1 each way, as a tube's
/// face bulges.
fn bulging(in: Varying, off: vec2f) -> vec3f {
  let p1 = dpdx(in.position);
  let p2 = dpdy(in.position);
  let t1 = dpdx(in.tex);
  let t2 = dpdy(in.tex);
  let turn = sign(t1.x * t2.y - t2.x * t1.y);
  let across = normalize((p1 * t2.y - p2 * t1.y) * turn + vec3f(1e-12));
  let down = normalize((p2 * t1.x - p1 * t2.x) * turn + vec3f(1e-12));
  return normalize(in.normal + 0.16 * (across * off.x + down * off.y));
}

fn farOf(in: Varying) -> f32 {
  return length(in.position - uniforms.eye.xyz) * ROOM.x;
}

/// A tube's picture at \`tex\`: bent as its face is, in lines and stripes of
/// phosphor where the eye is near enough to tell them, their mean light where
/// it is not.
fn tubeLight(tex: vec2f, footprint: vec2f) -> vec3f {
  let size = vec2f(textureDimensions(picture));
  let off = tex * 2.0 - 1.0;
  let bent = off * (1.0 + 0.028 * off.yx * off.yx) * 1.012;
  let corner = max(abs(bent) - vec2f(0.94), vec2f(0.0));
  let rim = 1.0 - smoothstep(0.035, 0.06, length(corner * vec2f(1.0, 0.8)));
  let uv = bent * 0.5 + 0.5;
  let across = max(footprint * size, vec2f(1e-4));
  let shown = seenOn(picture, uv, across);
  let dots = uv * size;
  let lines = 1.0 - smoothstep(0.2, 0.5, across.y);
  let scan = 1.0 - 0.34 * lines * cos(TURN * dots.y);
  let stripes = 0.3 * (1.0 - smoothstep(0.1, 0.3, across.x));
  let mask = 1.0 + stripes * cos(TURN * (dots.x - vec3f(0.17, 0.5, 0.83)));
  let shade = 1.0 - 0.22 * dot(off * off, off * off) * 0.5;
  // What the glass itself scatters, so that black is not quite black.
  let haze = thrown.rgb * 0.05 + vec3f(0.0025, 0.003, 0.004);
  return (shown * scan * mask * 2.05 * shade + haze) * rim;
}

/// The panel at \`tex\`, two lamps lying behind it.
fn panelLight(tex: vec2f, footprint: vec2f) -> vec3f {
  let across = footprint * vec2f(textureDimensions(marquee));
  let shown = seenOn(marquee, tex, max(across, vec2f(1e-4)));
  let lamp = abs(abs(tex.y - 0.5) - 0.2);
  let ends = smoothstep(0.0, 0.06, tex.x) * smoothstep(0.0, 0.06, 1.0 - tex.x);
  let behind = (0.7 + 0.6 * exp(-lamp * lamp * 40.0)) * mix(0.55, 1.0, ends);
  return (shown * 1.9 + vec3f(0.012)) * behind;
}

@fragment
fn glassFragment(in: Varying) -> Tube {
  let footprint = fwidth(in.tex);
  let off = in.tex * 2.0 - 1.0;
  let isPanel = in.paint == MARQUEE_PART;
  let normal = select(bulging(in, off), normalize(in.normal), isPanel);
  let tube = tubeLight(in.tex, footprint);
  let light = select(tube, panelLight(in.tex, footprint), isPanel);
  let sight = normalize(in.position - uniforms.eye.xyz);
  let along = pow(1.0 - max(dot(normal, -sight), 0.0), 5.0);
  let strength = select(0.05 + 0.6 * along, 0.02 + 0.3 * along, isPanel);
  return
    Tube(
      vec4f(light, farOf(in)),
      vec4f(vec3f(0.012), strength),
      vec4f(normal, 0.02),
    );
}

/// The light a glass throws, laid over what it falls on: a pool on the floor
/// before it, or a sheen on its own panel. What it falls on keeps its distance
/// and its mirror.
@fragment
fn thrownFragment(in: Varying) -> @location(0) vec4f {
  let away = in.tex.y;
  let across = 1.0 - smoothstep(0.1, 1.0, abs(in.tex.x * 2.0 - 1.0));
  let pool =
    across * (1.0 - away) * (1.0 - away) * smoothstep(-0.05, 0.1, away);
  let share = select(0.17 - 0.11 * away, 0.16 * pool, in.paint == POOL_PART);
  // Eyes used to the dark find a dim glass's light sooner than a bright one's.
  let found = 0.5 / (0.12 + max(thrown.r, max(thrown.g, thrown.b)));
  return vec4f(thrown.rgb * share * found, 0.0);
}
`,pj,pz,pN,sz),pC=(0,e4.K)("cube/pages/cube/lib/daylight-lens",`
/// How far the film parts red from blue, as \`through\` takes it: a quarter
/// of a pixel at the frame's lower edge, where the outdoors is sparks and
/// grain a pixel wide that a wider parting would colour.
const FRINGE = 0.0005;

/// Where the outside's film leaves the room's curve, in exposed light, and
/// how slowly it nears white past there: daylight runs from sunlit sand to a
/// sky forty times brighter beside the sun, and the room's shoulder prints
/// all of that range white.
const KNEE = 1.0;
const TAIL = 0.6;

/// Exposed light to display colour: the room's film up to \`KNEE\`, then a
/// tail that keeps telling brighter from bright up to the sun's disc.
fn daylightFilm(colour: vec3f) -> vec3f {
  let x = max(colour, vec3f(0.0));
  let knee = vec3f(KNEE);
  let top = filmic(knee);
  let tail = 1.0 - (1.0 - top) * pow(knee / max(x, knee), vec3f(TAIL));
  return pow(select(filmic(min(x, knee)), tail, x > knee), vec3f(1.0 / 2.2));
}

/// How much of the pixel at \`uv\` shows between eyelids \`open\` of the way open.
fn betweenLids(uv: vec2f, open: f32) -> f32 {
  let across = uv.x - 0.5;
  let gap = open * (0.76 - 0.9 * across * across);
  let soft = 0.02 + 0.14 * (1.0 - open);
  return 1.0 - smoothstep(gap - soft, gap + soft * 0.25, abs(uv.y - 0.5));
}

@fragment
fn lensFragment(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let l = lensOf(at);
  let film = daylightFilm(through(l, 0.03, FRINGE) * uniforms.lens.x);
  let seen = mix(film, themeLens(l), uniforms.lens.z);
  return vec4f(vignetted(seen, l.uv) * betweenLids(l.uv, uniforms.lens.y), 1.0);
}
`,pz,sG);var pW=e.i(442071);let pq=(0,e4.K)("cube/pages/cube/lib/floor-lens",`
@fragment
fn lensFragment(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let l = lensOf(at);
  return vec4f(vignetted(themeLens(l), l.uv), 1.0);
}
`,pz),pH=(0,e4.K)("cube/pages/cube/lib/floor-stage",`
@group(1) @binding(0) var board: texture_2d<f32>;
@group(1) @binding(1) var boardSampler: sampler;

fn surfOf(in: Varying) -> Surf {
  var s: Surf;
  s.kind = in.kind;
  s.normal = normalize(in.normal);
  s.p = in.local * ROOM.x;
  s.cell = vec2u(in.cell, in.cell >> 8u) & vec2u(63u);
  let wide = vec2f(s.cell) * ROOM.xz + s.p.xz;
  if (abs(s.normal.y) > 0.5) {
    s.uv = wide;
  } else if (abs(s.normal.x) > abs(s.normal.z)) {
    s.uv = vec2f(wide.y, s.p.y);
  } else {
    s.uv = vec2f(wide.x, s.p.y);
  }
  s.seed = in.seed;
  s.flags = in.flags;
  let paint =
    vec3f(
      vec3u(in.paint >> 16u, in.paint >> 8u, in.paint) & vec3u(255u),
    ) / 255.0;
  s.paint = pow(paint, vec3f(2.2));
  let to = in.position - uniforms.eye.xyz;
  s.far = length(to) * ROOM.x;
  s.view = normalize(to);
  s.pixel = in.clip.xy;
  s.screen = in.clip.xy / uniforms.clock.zw;
  s.time = uniforms.clock.x;
  s.hour = u32(uniforms.clock.y);
  return s;
}

fn materialOf(s: Surf) -> Material {
  if (inRestroom(s)) {
    return restroomMaterial(s);
  }
  return themeMaterial(s);
}

fn lightOf(s: Surf, m: Material) -> vec3f {
  if (inRestroom(s)) {
    return restroomLight(s, m);
  }
  return themeLight(s, m);
}

/// What a burning body's fire adds to a point of \`albedo\`. Nothing shades it,
/// so past a wall it still reaches what faces it, and it dies out a little
/// over a room away.
fn firelight(in: Varying, normal: vec3f, albedo: vec3f) -> vec3f {
  let to = (uniforms.fire.xyz - in.position) * ROOM.x;
  let d2 = dot(to, to);
  let span = max(1.0 - d2 / (1.7 * ROOM.x * ROOM.x), 0.0);
  let facing = max(dot(normal, to) / sqrt(d2 + 1e-6), 0.0);
  return
    albedo
      * vec3f(2.6, 1.02, 0.2)
      * (uniforms.fire.w * facing * span * span / (0.6 + 0.35 * d2));
}

/// A match's light on something white a metre off, facing it.
const MATCHLIGHT = vec3f(1.0, 0.5, 0.18);

/// What \`m\` gives back at \`s\` of the light of the flame in the viewer's hand:
/// next to the eye, so whatever the eye sees it lights, with no shadow to be
/// seen.
fn matchlit(s: Surf, m: Material) -> vec3f {
  if (uniforms.glow.w <= 0.0) {
    return vec3f(0.0);
  }
  let to = uniforms.glow.xyz * ROOM.x - s.view * s.far;
  let d2 = dot(to, to);
  let facing = max(dot(normalize(s.normal + m.relief), to / sqrt(d2)), 0.0);
  // The hands that hold it are too close for the law that lights a room.
  return m.albedo * MATCHLIGHT * (uniforms.glow.w * facing / (0.35 + d2));
}

/// What the fire near by and the match in hand add to \`m\` at \`s\`.
fn flamelit(in: Varying, s: Surf, m: Material) -> vec3f {
  return firelight(in, s.normal, m.albedo) + matchlit(s, m);
}

/// A point as the scene pass writes it: its light and how far off it is,
/// and its mirror, the share it shows and what the lamps would put there,
/// then the plane it reflects off and how fast the reflection blurs.
struct Scene {
  @location(0) light: vec4f,
  @location(1) mirror: vec4f,
  @location(2) plane: vec4f,
}

/// \`light\`, \`lightOf\`'s for \`s\`, with the mirror it left.
fn sceneOf(s: Surf, light: vec3f) -> Scene {
  return
    Scene(
      vec4f(light, s.far),
      vec4f(mirroring.fallback, mirroring.strength),
      vec4f(mirroring.normal, mirroring.blur),
    );
}

@fragment
fn fragmentMain(in: Varying) -> Scene {
  let s = surfOf(in);
  var m = materialOf(s);
  if (s.kind == OWNED) {
    m = ownedMark(s, in.cell >> 16u, m);
  }
  return sceneOf(s, lightOf(s, m) + flamelit(in, s, m));
}

/// A walker leaves the room's light and distance intact behind it. The
/// mirror target holds the walker instead, tagged by a negative distance.
@fragment
fn walkerFragment(in: Varying) -> @location(1) vec4f {
  let s = surfOf(in);
  return walkerOf(in, s, materialOf(s));
}

/// What a walker made of \`m\` leaves at \`s\`.
fn walkerOf(in: Varying, s: Surf, m: Material) -> vec4f {
  let light = lightOf(s, m) + firelight(in, s.normal, m.albedo);
  return vec4f(light, -s.far);
}

/// What is drawn on a board, as the paper it is drawn on.
fn drawnOn(in: Varying) -> Material {
  let drawn = textureSample(board, boardSampler, in.tex).rgb;
  return matte(pow(drawn, vec3f(2.2)));
}

/// The lettered face of a badge, on the walker who wears it.
@fragment
fn badgeFragment(in: Varying) -> @location(1) vec4f {
  let m = drawnOn(in);
  return walkerOf(in, surfOf(in), m);
}

@fragment
fn boardFragment(in: Varying) -> Scene {
  let m = drawnOn(in);
  let s = surfOf(in);
  var light = lightOf(s, m) + flamelit(in, s, m);
  if (s.kind == HELD) {
    light = max(light, 0.3 * m.albedo);
  }
  return sceneOf(s, light);
}
`,pz,pj,sz,sX,sZ);function pB(e,t=e){let{air:r}=uf(t);return s8({...uf(e),air:r},pH,pq,pW.f)}let p$={exposure:.3,eyelids:1};var pU=e.i(804785),pK=e.i(754682),pY=e.i(765754),pV=e.i(997953);let pZ=(0,e4.K)("ui/reflection-numbers",`
const SIGHT = ${String(d0.b)};
`),pX=(0,e4.K)("cube/pages/cube/ui/reflection-pass",`
struct View {
  viewProjection: mat4x4f,
  /// From clip space back to the frame the mesh is in.
  inverse: mat4x4f,
  /// The eye, and how many metres one unit of the frame is.
  eye: vec4f,
  /// The screen in pixels, focal length (zero without walkers), top blur level.
  size: vec4f,
}

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var scene: texture_2d<f32>;
@group(0) @binding(2) var mirror: texture_2d<f32>;
@group(0) @binding(3) var plane: texture_2d<f32>;
@group(0) @binding(4) var blurSampler: sampler;

/// Steps of the walk, and halvings that close in on what it passed behind.
const STEPS = 24;
const CLOSING = 6;
/// How many times its own length the walk's last halving may lie behind a
/// face it met: a face seen edge-on hides much depth in one pixel.
const SLANT = 8.0;
/// The longest walk, in metres.
const REACH = 14.0;
/// How far behind what the scene shows the walk may be, past its own step,
/// and still be taken for having struck it, in metres.
const THICK = 0.4;
/// The share of a distance the scene's half-float depth cannot tell apart.
const BLUNT = 0.004;
/// Pixels the walk goes before anything can hide it.
const LEAVING = 2.0;
/// What \`behind\` says of a point off the screen.
const OFF = -1e9;
/// Levels below the one a blur that wide would pick: a level is a box, and
/// a box blurs harder than an edge spread that wide.
const SHARPEN = 1.0;
/// Samples along the blur's long side, and the longest it runs, as a share
/// of the screen's height.
const TAPS = 5;
const LONGEST = 0.15;

/// Where \`p\` lands on the screen, 0 to 1 from the top left; z is 0 for a
/// point behind the eye.
fn onScreen(p: vec3f) -> vec3f {
  let clip = view.viewProjection * vec4f(p, 1.0);
  if (clip.w <= 1e-5) {
    return vec3f(0.0);
  }
  let ndc = clip.xy / clip.w;
  return vec3f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5, 1.0);
}

/// Metres from the eye to what the scene shows at \`texel\`, \`SIGHT\` where
/// it holds infinity or no number, which would spread through every sum.
fn metresAt(texel: vec2i) -> f32 {
  let metres = textureLoad(scene, texel, 0).a;
  return select(SIGHT, metres, metres < SIGHT);
}

fn onFrame(texel: vec2i) -> vec2i {
  return clamp(texel, vec2i(0), vec2i(view.size.xy) - 1);
}

/// Where the point \`t\` units along the walk lands, and how many metres it
/// lies behind what the scene shows there, past what the scene's depth can
/// tell apart: negative in front, \`OFF\` off the screen. Within \`LEAVING\`
/// pixels of \`origin\`, where the walk set out, it is always in front: a
/// pixel of a floor seen along its length spans more depth than the walk's
/// first steps climb, so the floor there would hide the walk from itself.
fn behind(
  start: vec3f,
  ray: vec3f,
  t: f32,
  origin: vec2f,
  stepMetres: f32,
) -> vec4f {
  let q = start + ray * t;
  let at = onScreen(q);
  if (at.z == 0.0 || any(at.xy < vec2f(0.0)) || any(at.xy > vec2f(1.0))) {
    return vec4f(at.xy, OFF, 0.0);
  }
  if (length((at.xy - origin) * view.size.xy) < LEAVING) {
    return vec4f(at.xy, -1.0, 0.0);
  }
  let far = length(q - view.eye.xyz) * view.eye.w;
  let texel = onFrame(vec2i(at.xy * view.size.xy));
  // A walker closer to the eye than this step can hide a room on screen
  // while the reflected ray passes behind them.
  if (view.size.z > 0.0) {
    let walker = -textureLoad(mirror, texel, 0).a;
    if (walker > 0.0 && far - walker <= stepMetres + 0.02) {
      return vec4f(at.xy, far - walker, -1.0);
    }
  }
  let shown = metresAt(texel);
  return vec4f(at.xy, far - shown - (BLUNT * shown + 0.01), 1.0);
}

/// The walk from \`start\`, seen at \`origin\`, along \`ray\`: where on the
/// screen it struck, how many units it ran (negative for a walker), and
/// how far to trust it, 0 where it struck nothing.
fn walk(start: vec3f, ray: vec3f, origin: vec2f) -> vec4f {
  let reach = REACH / view.eye.w;
  var before = 0.0;
  for (var i = 1; i <= STEPS; i++) {
    // Steps lengthen with the walk: short beside the surface it leaves, as
    // long as a far wall's detail on the screen at its end.
    let share = f32(i) / f32(STEPS);
    let t = reach * share * share;
    let stepMetres = (t - before) * view.eye.w;
    let out = behind(start, ray, t, origin, stepMetres);
    if (out.z == OFF) {
      return vec4f(0.0);
    }
    if (out.z > 0.0) {
      var near = before;
      var far = t;
      var hit = out;
      for (var k = 0; k < CLOSING; k++) {
        let mid = 0.5 * (near + far);
        let probe = behind(start, ray, mid, origin, stepMetres);
        if (probe.z > 0.0) {
          far = mid;
          hit = probe;
        } else {
          near = mid;
        }
      }
      // Closed in on a face it met, the walk ends just behind it; still far
      // behind what is shown, it passed behind something standing in front.
      if (hit.z > (far - near) * view.eye.w * SLANT + THICK) {
        return vec4f(0.0);
      }
      let at = hit.xy;
      let edge = min(min(at.x, 1.0 - at.x), min(at.y, 1.0 - at.y));
      let trust =
        smoothstep(0.0, 0.08, edge) * (1.0 - smoothstep(0.6, 1.0, far / reach));
      return vec4f(at, hit.w * far, trust);
    }
    before = t;
  }
  return vec4f(0.0);
}

/// The way from the eye through \`uv\` on the screen, unit length.
fn sightAt(uv: vec2f) -> vec3f {
  return sightThrough(view.inverse, view.eye.xyz, uv);
}

/// What the scene shows at \`texel\`, as a point of the frame.
fn shownAt(texel: vec2i) -> vec3f {
  let at = onFrame(texel);
  let uv = (vec2f(at) + 0.5) / view.size.xy;
  return view.eye.xyz + sightAt(uv) * (metresAt(at) / view.eye.w);
}

/// Metres the face shown at \`texel\` runs across one pixel along \`axis\`,
/// taken toward the neighbour on the same face, the nearer of the two.
fn stride(texel: vec2i, axis: vec2i) -> f32 {
  let p = shownAt(texel);
  let ahead = length(shownAt(texel + axis) - p);
  let back = length(shownAt(texel - axis) - p);
  return max(min(ahead, back) * view.eye.w, 1e-4);
}

/// The scene at \`uv\` blurred \`soft\` metres across the face it shows there,
/// as a rough mirror shows it: a face seen aslant blurs along its slant in
/// fewer pixels than across, so the blur is a level as sharp as its short
/// side, drawn out by taps along its long one.
fn blurred(uv: vec2f, soft: f32) -> vec3f {
  let texel = vec2i(uv * view.size.xy);
  let spread =
    soft / vec2f(stride(texel, vec2i(1, 0)), stride(texel, vec2i(0, 1)));
  let short = min(spread.x, spread.y);
  let long = min(max(spread.x, spread.y), LONGEST * view.size.y);
  // No sharper than the gap between taps, so they run together.
  let level =
    clamp(
      log2(max(max(short, long / f32(TAPS)), 1.0)) - SHARPEN,
      0.0,
      view.size.w,
    );
  let way =
    select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), spread.x > spread.y)
      * long
      / view.size.xy;
  var sum = vec3f(0.0);
  for (var j = 0; j < TAPS; j++) {
    let off = (f32(j) / f32(TAPS - 1) - 0.5) * way;
    sum += textureSampleLevel(scene, blurSampler, uv + off, level).rgb;
  }
  return sum / f32(TAPS);
}

/// Only the room has blur levels. A tap outside the walker sees that room.
fn walkerLight(uv: vec2f, soft: f32, room: vec3f) -> vec3f {
  let pixel = uv * view.size.xy;
  let centre = textureLoad(mirror, onFrame(vec2i(pixel)), 0);
  let radius = 0.25 * soft * view.size.y * view.size.z / -centre.a;
  if (radius < 0.5) {
    return centre.rgb;
  }
  var sum = centre.rgb;
  const neighbours = 4;
  let axes =
    array<vec2f, neighbours>(
      vec2f(1, 0),
      vec2f(-1, 0),
      vec2f(0, 1),
      vec2f(0, -1),
    );
  for (var i = 0; i < neighbours; i++) {
    let at = vec2i(pixel + axes[i] * radius);
    let sample = textureLoad(mirror, onFrame(at), 0);
    sum += select(room, sample.rgb, sample.a < 0.0);
  }
  return sum / f32(neighbours + 1);
}

@fragment
fn reflectionMain(@builtin(position) pixel: vec4f) -> @location(0) vec4f {
  let texel = vec2i(pixel.xy);
  let lit = textureLoad(scene, texel, 0);
  let left = textureLoad(mirror, texel, 0);
  if (left.a < 0.0) {
    return vec4f(left.rgb, -left.a);
  }
  if (left.a == 0.0) {
    return lit;
  }
  let facing = textureLoad(plane, texel, 0);
  let uv = pixel.xy / view.size.xy;
  let sight = sightAt(uv);
  let start = view.eye.xyz + sight * (metresAt(texel) / view.eye.w);
  let struck = walk(start, reflect(sight, normalize(facing.xyz)), uv);
  var shown = left.rgb;
  if (struck.w > 0.0) {
    let soft = facing.w * abs(struck.z) * view.eye.w;
    var reflected = blurred(struck.xy, soft);
    if (struck.z < 0.0) {
      reflected = walkerLight(struck.xy, soft, reflected);
    }
    shown = mix(left.rgb, reflected, struck.w);
  }
  return vec4f(lit.rgb + left.a * shown, lit.a);
}
`,pZ,pV.f),pQ=(0,e4.a)([pX,pW.f]),pJ=["rgba16float","rgba16float"];function p0(e){let t,r=(0,pK.m)(e,pT.s),a=(t=e.createShaderModule({code:pQ}),e.createRenderPipeline({layout:"auto",vertex:{module:t,entryPoint:"coverVertex"},fragment:{module:t,entryPoint:"reflectionMain",targets:[{format:pT.s}]}})),l=e.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),n=e.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),s=null,o=(t,r,a,l=1)=>e.createTexture({size:[t,r],format:a,mipLevelCount:l,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return{attachments:(t,i,u)=>{let{chain:f,mirror:c,plane:h}=((t,i)=>{if(s?.width===t&&s.height===i)return s;for(let e of s?.textures??[])e.destroy();let u=Math.min(6,(0,pK.X)(t,i)),f=o(t,i,pT.s,u),[c,h]=pJ,d=o(t,i,c),m=o(t,i,h),p=o(t,i,pT.s),g=d.createView(),v=m.createView();return s={width:t,height:i,textures:[f,d,m,p],chain:r(f),mirror:g,plane:v,lit:p.createView(),reflecting:e.createBindGroup({layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}},{binding:1,resource:f.createView()},{binding:2,resource:g},{binding:3,resource:v},{binding:4,resource:l}]})}})(t,i),[d]=f.levels;if(void 0===d)throw Error("The scene has no levels");let m={r:0,g:0,b:0,a:0};return[{view:d,clearValue:u},{view:c,clearValue:m},{view:h,clearValue:m}].map(e=>({...e,loadOp:"clear",storeOp:"store"}))},run:(t,{viewProjection:r,eye:l},o,i,u=pY.y)=>{if(null===s)throw Error("No scene was drawn to reflect");let{width:f,height:c,chain:h,reflecting:d,lit:m}=s,p=Math.hypot(r[1]??0,r[5]??0,r[9]??0),g=new Float32Array(40);return g.set(r,0),g.set((0,dY.T)(r),16),g.set([...l,tp.G],32),g.set([f,c,o?p:0,h.levels.length-1],36),e.queue.writeBuffer(n,0,g),h.fill(t,u),(0,pU.f)(t,a,[d],m,{stamp:i,scissored:{repeat:u,width:f,height:c}}),m},dispose:()=>{for(let e of s?.textures??[])e.destroy();n.destroy()}}}let p1=[pT.s,...pJ].map(e=>({format:e})),p2=p1.map((e,t)=>1===t?e:{...e,writeMask:0}),p3=(e,t)=>`${String(e)}/${String(t)}`,p5={color:{srcFactor:"one",dstFactor:"one"},alpha:{srcFactor:"zero",dstFactor:"one"}};async function p4(e,t){let r=GPUShaderStage.FRAGMENT,a=e.createBindGroupLayout({entries:[{binding:0,visibility:r,texture:{}},{binding:1,visibility:r,texture:{}},{binding:2,visibility:r,sampler:{}},{binding:3,visibility:r,buffer:{}}]}),l=await mF(e,"The machines' glasses' shader",(0,e4.a)([pP])),n=async(r,n,s)=>e.createRenderPipelineAsync({layout:e.createPipelineLayout({bindGroupLayouts:[t,a]}),vertex:{module:l,entryPoint:"vertexMain",buffers:[pG]},fragment:{module:l,entryPoint:r,targets:n},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:{format:pT.V,depthWriteEnabled:s,depthCompare:"greater"}}),[s,o]=await Promise.all([n("glassFragment",p1,!0),n("thrownFragment",p1.map((e,t)=>0===t?{...e,blend:p5}:{...e,writeMask:0}),!1)]);return{bindings:a,glass:s,thrown:o}}let p6={wide:320,tall:80},p8=(e,{wide:t,tall:r})=>e.createTexture({size:[t,r],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),p7=e=>({hour:Math.floor(e/36e5),seconds:e%36e5/1e3});var p9=e.i(872952);let ge=e=>({...e,u:.5,v:.5,yaw:0,elevation:0,scale:1,eyeAbove:0}),gt=ge({n:1,x:0n,y:0n}),gr=e=>e.eyeAbove<0?(0,l_.o)(e):e,ga=[0,0,0,0];function gl(e,t){let r=ga,a=0;for(let{hangs:l,shines:n,room:s}of t){let{origin:t,roomSide:o}=(0,l_.N)(e,s),i=t[0]+l[0]*o,u=t[1]+l[1]*o,f=t[2]+l[2]*o,c=n/(.1+Math.hypot(i-.5,u,f-.5)**2);c>a&&(a=c,r=[i,u,f,n*o])}return r}let gn=(e,t)=>({board:(0,sL.E)((0,sL.g)(e),.12,.95),ink:t?(0,sL.E)(0,0,.42):(0,sL.E)(355,.7,.42),price:(0,sL.E)((0,sL.g)(e),.6,.18)}),gs=e=>(function(e,t){let r=Math.floor(t),a=t-r,l=e(r);if(0===a)return l;let n=e(r+1);return[l[0]+(n[0]-l[0])*a,l[1]+(n[1]-l[1])*a,l[2]+(n[2]-l[2])*a]})(e=>uf(e).air,e),go=Math.PI/2,gi=({opens:e},t)=>t>=e+950,gu=({room:e,isEast:t,toward:r})=>({...(0,Z.T)(e),isEast:t,toward:r}),gf=({x:e,y:t,u:r,v:a},l)=>Math.hypot(Number(l.x-e)+.5-r,Number(l.y-t)+.5-a);var gc=e.i(572195),gh=e.i(772496),gd=e.i(408755),gm=e.i(107628),gp=e.i(235218);let gg=(e,t)=>([r,a,l])=>{let[n,s]=[r-t,l-t];return 0===e?[r,a,l]:1===e?[t-s,a,t+n]:2===e?[t-n,a,t-s]:[t+s,a,t-n]},gv=([e,t,r,a],l)=>[l(e),l(t),l(r),l(a)],gw=(e,t,r)=>e.map(e=>({...e,corners:gv(e.corners,t),normal:r(e.normal),...e.normals&&{normals:gv(e.normals,r)}})),gb=(e,t,r)=>({point:([a,l,n])=>gg(e,.5)([1-r-n,l,t+a]),direction:([t,r,a])=>gg(e,0)([-a,r,t])}),gx=e=>{let[t,r]=[Math.cos(e),Math.sin(e)];return([e,a,l])=>[e*t+l*r,a,l*t-e*r]},gy=(e,t)=>e.filter(({corners:e,normal:r})=>{let a=t=>r[t]<-.99&&e.every(e=>e[t]<1e-9);return!(a(1)||t&&a(2))}),gk=.25,gM={from:.18,to:.42,least:1/3,most:2/3};function gS(e){let t=e.flatMap(e=>e.corners),r=e=>t.map(t=>t[e]);return{least:[Math.min(...r(0)),Math.min(...r(1)),Math.min(...r(2))],most:[Math.max(...r(0)),Math.max(...r(1)),Math.max(...r(2))]}}let gO=(e,t,r=0)=>[0,1,2].every(a=>e.least[a]<t.most[a]+r&&t.least[a]<e.most[a]+r),gR=(e,t)=>[0,1,2].every(r=>e.least[r]>t.least[r]-1e-9&&e.most[r]<t.most[r]+1e-9),gL=({least:e})=>e[1]>1e-6,gA=({least:e,most:t})=>gz(e[0],e[2],t[0],t[2]),gT=(e,t)=>gL(e)!==gL(t)&&gO(gA(e),gA(t),.06),gE=(e,t)=>!t.some(t=>gO(e,t,-1e-9)),gN={least:[tp.H,0,tp.H],most:[1-tp.H,tp.F,1-tp.H]};function gz(e,t,r,a){return{least:[e,0,t],most:[r,tp.F,a]}}function gI(e,t){let r=e5.R.from/tp.G-.03,a=e5.R.to/tp.G+.03;return({east:gz(1-t,r,1,a),south:gz(r,1-t,a,1),west:gz(0,r,t,a),north:gz(r,0,a,t)})[e]}let gF=["east","south","west","north"],g_=({doors:e},t=gk)=>gF.filter((t,r)=>!0===e[r]).map(e=>gI(e,t));function gG({least:e,most:t},r){let[a,l]=[gg(r,.5)(e),gg(r,.5)(t)],n=e=>[e(a[0],l[0]),e(a[1],l[1]),e(a[2],l[2])];return{least:n(Math.min),most:n(Math.max)}}function gD(e){let{hole:t,closed:r,room:a,isRestroom:l}=e,n=(e,t,r)=>gz(e-r,t-r,e+r,t+r),s=function({hole:e,closed:t,doors:r}){if(null===e)return null;let{u:a,v:l}=(0,A.H)(e),n=e=>t[e]&&!r[e];return n(2*(0===e.qx))?[e.qx,l]:n(0===e.qy?3:1)?[a,e.qy]:[e.qx,e.qy]}(e);return[...r.flatMap((e,t)=>e&&l?[]:[gG(e?{least:[1-tp.H-.1,gM.from,gM.least],most:[1,gM.to,gM.most]}:gz(1-gk,0,1,1),t)]),...null===t?[]:[n((0,A.H)(t).u,(0,A.H)(t).v,eJ.d/2+.15)],...null===s?[]:[n(s[0],s[1],.15)],...g_(e),...1===a.n?[gI(e5.R.wall,gk)]:[]]}let gj=e=>(0,eu.f)(e,1/tp.G),gP=([e,t,r])=>[e,-r,t],gC=e=>e.map(([e,t,r,a])=>[gP(e),gP(t),gP(r),gP(a)]);function gW(e){let t=(t,r,a)=>t.map(([t,l,n,s])=>({corners:[gj(t),gj(l),gj(n),gj(s)],normal:(0,eU.f)((0,eK.f)((0,ei.T)(l,t),(0,ei.T)(s,t))),room:e,surface:r,...void 0===a?{}:{paint:a}})),r=(t,[r,a,l],n,s)=>(0,ei.e)(gj(t),[gj(r),gj(a),gj(l)],e,n,s),a=(e,r,a,l,n,s,o)=>{let{around:i,end:u}=function([e,t,r],a,l,{sides:n=8,top:s=a}){let o=(t,a)=>Array.from({length:n},(l,s)=>{let o=(s+.5)*2*Math.PI/n;return[e+t*Math.sin(o),a,r+t*Math.cos(o)]}),i=o(a,t),u=o(s,t+l),f=(a,l)=>a[l%n]??[e,t,r];return{around:i.map((e,t)=>[e,f(i,t+1),f(u,t+1),f(u,t)]),end:Array.from({length:n/2-1},(e,t)=>[f(u,t),f(u,t+1),f(u,n-2-t),f(u,n-1-t)])}}(r,a,l,o);return[...t(e(i),n,s),...null===o.lid?[]:t(e(u),n,o.lid??s)]};return{depth:(e.n-1)/(ea.L-1),sheet:(e,r,a)=>t([e],r,a),panel:(t,r,a,l,n)=>[(0,ei.O)(gj(t),gj(r),gj(a),e,l,n)],slab:r,block:([e,t,a],[l,n,s],o,i)=>r([e-l/2,t,a],[[l,0,0],[0,n,0],[0,0,s]],o,i),beam:(e,t,a,l,n)=>{let s=(0,ei.T)(t,e),o=(0,eK.f)(ei.w,s),i=1e-9>Math.hypot(...o)?[1,0,0]:(0,eU.f)(o),u=(0,eK.f)((0,eU.f)(s),i);return r((0,ei.T)(e,(0,eu.f)((0,ei.Y)(i,u),a/2)),[(0,eu.f)(i,a),(0,eu.f)(u,a),s],l,n)},vessel:(t,r,a,l)=>{let n,s;return(n=(e,a)=>{let l=t[Math.min(Math.max(e,0),t.length-1)];if(void 0===l)throw RangeError("A vessel needs a turn");return function({y:e,forth:t,half:[r,a],square:l=0,fall:n=0},s){let o=2*Math.PI*s,[i,u]=[Math.cos(o),Math.sin(o)],f=1+l*(1/Math.max(Math.abs(i),Math.abs(u))-1);return[i*f*r,e-n*u,Math.max(t+u*f*a,0)]}(l,(a+r)%r/r)},s=(e,t)=>{let r=(0,ei.T)(n(e+1,t),n(e-1,t)),a=(0,ei.T)(n(e,t+1),n(e,t-1)),l=(0,eK.f)(r,a);return 1e-9>Math.hypot(...l)?[0,0===e?-1:1,0]:(0,eU.f)(l)},t.slice(1).flatMap((e,t)=>Array.from({length:r},(e,r)=>{let a=e=>[e(t,r),e(t+1,r),e(t+1,r+1),e(t,r+1)],l=a(s),[o,i,u,f]=l,c=(0,ei.Y)((0,ei.Y)(o,i),(0,ei.Y)(u,f));return{corners:a(n),normals:l,normal:1e-9>Math.hypot(...c)?o:(0,eU.f)(c)}})).filter(({corners:e})=>e.some(e=>e[2]>1e-9))).map(({corners:[t,r,n,s],normal:o,normals:i})=>({corners:[gj(t),gj(r),gj(n),gj(s)],normal:o,normals:i,room:e,surface:a,...void 0===l?{}:{paint:l}}))},prism:(e,t,r,l,n,s={})=>a(e=>e,e,t,r,l,n,s),disc:([e,t,r],l,n,s,o,i={})=>a(gC,[e,r,-t],l,n,s,o,i)}}let gq=(e,t)=>e[Math.floor(t*e.length)]??e[0],gH=([e,t],r,a)=>[e+Math.sin(r)*a,t+Math.cos(r)*a];function gB({depth:e},t,{base:r,chin:a,stoutness:l,across:n}){let s=Math.min(1,n/.66),o=r=>(t(r)-.5)*2*e,i=n-.044,u=[l*(.84+.12*t(4)),r],f=[l+s*(.05+.07*t(5)),a+.1*s],c=[f[0]-s*(.25+.05*t(6)),f[1]+s*(.05+.04*t(7))],h=gH(c,-(.1+.18*t(8)),3*(i-.05)/4+.05),d=[Math.max(.2,h[0]+s*(.1+.16*t(11))+.2*o(12)),h[1]+s*(.05+.05*t(13))],m=gH(d,(t(14)-.5)*.5+.4*o(15),(i-.02)/4+.02);return{across:n,front:[u,[u[0]+.12*o(10),a],f,c,h,d,m],rake:.22*o(16)}}function g$([e,t],[r,a],l,n){let s=Math.hypot(r-e,a-t),[o,i]=[(r-e)/s,(a-t)/s],u=(r,a)=>[r,t+i*a-.003*o,e+o*a+.003*i],[f,c,h]=[n,s-n,l/2];return[u(-h,f),u(h,f),u(h,c),u(-h,c)]}let gU=(e,t,[r,a],[l,n])=>[[e,a,r],[t,a,r],[t,n,l],[e,n,l]];function gK(e,t,[r,a],[l,n]){let s=([t,r])=>[e,r,t];return t>0?[s(l),s(r),s(a),s(n)]:[s(r),s(l),s(n),s(a)]}let gY=([e,t],r)=>[e+(r<2?0:.03),t];function gV({sheet:e},{across:t,front:r,rake:a},{body:l,art:n,edge:s,panel:o,black:i,steel:u}){let f=t/2,c=t-.044,[h,d,m,p,g,v,w]=r,b=([e,t,r])=>[e+a*(t-h[1]),t,r],x=([t,r,a,l],n,s)=>e([b(t),b(r),b(a),b(l)],n,s),y=r.slice(1).map((e,t)=>{let a=r[t]??h;return{nth:t,low:a,high:e,lowRim:gY(a,t),highRim:gY(e,t+1)}}),k=d[1]-h[1],M=e=>{let t=e*(f+.003),[r,a]=[h[1]+.1*k,.8*k],l=h[0]/2,[n,s]=[l+a/8,l-a/8],o=(e,r)=>[t,r,e];return e>0?[o(s,r),o(s,r+a),o(n,r+a),o(n,r)]:[o(n,r),o(n,r+a),o(s,r+a),o(s,r)]},S=Math.min(.26,.45*k),O=([e,t],[r,a],l)=>gU(e,e+r,[h[0]+(d[0]-h[0])*((t-h[1])/k)+l,t],[h[0]+(d[0]-h[0])*((t+a-h[1])/k)+l,t+a]),R=h[1]+.3*k;return[x(g$(p,g,c-.05,.025),"screen",n),x(g$(v,w,c-.02,.01),"screen",n),x(g$(m,p,c-.05,.015),"plastic",o),x(M(1),"plastic",n),x(M(-1),"plastic",n),...y.flatMap(({nth:e,low:t,high:r,lowRim:a,highRim:n})=>[x(gU(-c/2,c/2,t,r),"wood",0===e?l:i),...[1,-1].flatMap(o=>[x(gK(o*f,o,[[0,t[1]],[0,r[1]]],[a,n]),"wood",l),x(o>0?gU(c/2,f,a,n):gU(-f,-c/2,a,n),"plastic",s),...e<2||e>4?[]:[x(gK(o*c/2,-o,[t,r],[a,n]),"wood",i)]])]),x(gU(-f,f,gY(w,6),[0,w[1]]),"wood",l),x(gU(-f,f,[0,w[1]],[0,h[1]]),"wood",l),x(O([-S/2,R],[S,S],.003),"metal",u),...[-S/3,S/6].map(e=>x(O([e,R+.55*S],[S/6,.25*S],.006),"screen",0xff7020))].flat()}let gZ=[1317434,1710620,3806266,1325610,4855316,5913116,0xb8b0a0],gX=[0xd02020,0xe8b010,2121928,2134080,0xd050a0,1616040,0xe87018],gQ=e=>{let t=gq(gX,e(1));return{body:gq(gZ,e(0)),art:t,edge:.35>e(3)?789518:gq(gX,e(2)),panel:2368552,black:789518,steel:5263958}},gJ={"arcade-cabinet":{cornered:!0,rowed:!0,islanded:!0,build:(e,t)=>{let r=t(9),a=gQ(t);if(r<.12){let r=gB(e,t,{base:.74,chin:.82,stoutness:.46,across:.5});return[gV(e,r,a),e.block([0,.7,.02],[.56,.04,.56],"wood",789518),e.block([0,0,.12],[.34,.7,.3],"wood",789518)].flat()}let l=gB(e,t,{base:0,chin:.82+.06*t(18),stoutness:.62+.1*t(19),across:r>.86?.92:.62+.08*t(17)});return gV(e,l,a)}},"cocktail-cabinet":{gap:[.35,1],turn:.5,islanded:!0,build:({block:e,panel:t},r)=>{let{body:a,art:l,edge:n}=gQ(r),[s,o,i]=[.62,.7,.74],u=.09+o;return[t([-.26,i+.003,.2+.39],[.52,0,0],[0,0,-.39],"screen",l),t([-.22,i-.14,u+.003],[.44,0,0],[0,.11,0],"screen",l),t([-.24,i-.151,u+.14],[.48,0,0],[0,0,-.13],"plastic",2368552),...[1,-1].map(e=>t([e*(s/2+.003),i-.17,.44+.28*e],[0,0,-.56*e],[0,.14,0],"plastic",l)),e([0,i-.2,.09],[s,.18,o],"wood",a),e([0,i-.02,.07],[s+.06,.02,o+.04],"plastic",n),e([0,i-.17,u],[.52,.018,.15],"wood",789518),e([0,.04,.3],[.2,i-.24,.28],"wood",789518),e([0,0,.16],[.5,.04,.56],"metal",5263958)].flat()}}},g0=[6974010,0xa87a2a,5913130,2775642,8006192,6974064],g1=e=>Math.min(255,e+24),g2=e=>g1(e>>16)<<16|g1(e>>8&255)<<8|g1(255&e),g3=(e,t)=>({block:r},a)=>{let l=gq(g0,a(0)),n=(e-.4)/t;return[r([0,.1,0],[e,.3,.9],"fabric",l),r([0,.4,0],[e,.45,.25],"fabric",l),r([-e/2+.1,.4,.25],[.2,.2,.65],"fabric",l),r([e/2-.1,.4,.25],[.2,.2,.65],"fabric",l),...Array.from({length:t},(e,a)=>r([(a-(t-1)/2)*n,.4,.25],[n-.02,.12,.62],"fabric",g2(l))),r([0,0,.06],[e-.1,.1,.06],"wood",4861980),r([0,0,.78],[e-.1,.1,.06],"wood",4861980)].flat()},g5={sofa:{build:g3(1.9,2)},armchair:{build:g3(.95,1),cornered:!0},"floor-lamp":{cornered:!0,gap:[.03,.12],build:({prism:e,beam:t},r)=>[e([0,0,.23],.16,.03,"metal",1447706),t([0,.03,.23],[0,1.4,.23],.025,"metal",0xb09a60),e([0,1.36,.23],.21,.3,"paper",0xf0dcb0,{top:.13,lid:gq([0xf0dcb0,0xfff4d0],r(0))})].flat()},tv:{build:({block:e,panel:t,beam:r})=>[e([0,0,0],[1.1,.45,.42],"wood",4861980),e([0,.45,.02],[.72,.56,.38],"plastic",2762274),t([-.32,.51,.401],[.48,0,0],[0,.42,0],"screen",0xc8d4e0),t([.2,.51,.401],[.12,0,0],[0,.42,0],"rubber",1447706),e([.26,.82,.4],[.05,.05,.02],"metal",0xb0b0a8),e([.26,.72,.4],[.05,.05,.02],"metal",0xb0b0a8),r([0,1.01,.2],[-.3,1.45,.16],.012,"metal",0xb0b0a8),r([0,1.01,.2],[.3,1.45,.16],.012,"metal",0xb0b0a8)].flat()},bed:{build:({block:e},t)=>{let r=gq([8006192,2767466,5925434,0xa88a3a,9079440],t(0));return[e([0,0,0],[1,.88,.06],"wood",4861980),e([0,0,.1],[.84,.15,1.85],"wood",1447706),e([0,.15,.06],[.96,.2,1.96],"wood",4861980),e([0,.35,.08],[.9,.17,1.9],"fabric",0xd8d2c0),e([0,.52,.12],[.6,.1,.36],"fabric",0xeeeae0),e([0,.5,.62],[.94,.045,1.38],"fabric",r)].flat()}},mattress:{gap:[.02,.3],build:({slab:e,panel:t},r)=>.45>r(0)?[e([-.45,0,.4],[[.9,0,0],[0,1.86,-.38],[0,.04,.19]],"fabric",0xd8d2c0),...[.15,.4,.65,.9].map(e=>t([-.45,1.86*e+.041,.4+-.38*e+.191],[.9,0,0],[0,.05,-.0102],"fabric",8030880))].flat():[e([-.45,0,0],[[.9,0,0],[0,.19,0],[0,0,1.9]],"fabric",0xd8d2c0),...[.2,.6,1,1.4,1.8].map(e=>t([-.45,.191,e],[.9,0,0],[0,0,-.05],"fabric",8030880))].flat()},wardrobe:{build:({block:e,panel:t,slab:r},a)=>{let l=gq([4861980,6965802,2761244],a(0)),n=.4>a(1),s=(e,r,a)=>t([e,.08,.601],[.57,0,0],[0,1.86,0],r,a);return[e([0,0,0],[1.2,2,.6],"wood",l),e([0,2,0],[1.26,.05,.63],"wood",l),s(.01,"wood",g2(l)),e([.07,1,.6],[.02,.14,.03],"metal",0xb09a60),...n?[s(-.58,"rubber",328966),r([-.58,.08,.6],[[.5132548483410257,0,.24793035444340122],[0,1.86,0],[-.008699310682224605,0,.018008942047053538]],"wood",g2(l))]:[s(-.58,"wood",g2(l)),e([-.07,1,.6],[.02,.14,.03],"metal",0xb09a60)]].flat()}},bookshelf:{build:({block:e,panel:t},r)=>{let a=[8006186,2771562,3824186,0xa88a4a,4864602,0xc8c0a8];return[e([0,0,0],[.9,1.9,.3],"wood",5913634),...Array.from({length:5},(e,l)=>{let n=.1+.36*l;return[t([-.41,n,.301],[.82,0,0],[0,.32,0],"rubber",526086),...[0,1,2].map(e=>t([-.4+.27*e+.04*r(6*l+e),n,.302],[.12+.1*r(6*l+e+3),0,0],[0,.2+.09*r(40+3*l+e),0],"paper",gq(a,r(60+3*l+e))))].flat()})].flat()}},rug:{gap:[.2,.6],turn:.3,build:({panel:e},t)=>{let r=gq([8003364,2046554,5921338,9071162],t(0)),a=(t,r,a)=>e([-.8+t,r,1.1-t],[1.6-2*t,0,0],[0,0,-(1.1-2*t)],"fabric",a);return[a(0,.008,0xd8c8a0),a(.07,.009,r),a(.2,.01,0xd8c8a0),a(.24,.011,r),a(.42,.012,g2(r))].flat()}}},g4=[0xd02020,0xe8b010,2121928,2134080,0xd050a0],g6={desk:{build:({block:e,panel:t},r)=>{let a=.5>r(0)?1:-1;return[e([0,.7,0],[1.4,.03,.7],"wood",0xb89868),e([-.67,0,.02],[.03,.7,.64],"metal",9080710),e([.67,0,.02],[.03,.7,.64],"metal",9080710),e([0,.3,.02],[1.31,.38,.02],"metal",9080710),e([.44*a,.12,.1],[.4,.58,.56],"metal",0x9a9f96),e([-(.2*a),.73,.2],[.07,.1,.07],"plastic",1842464),e([-(.2*a),.83,.2],[.5,.33,.04],"plastic",1842464),t([-(.2*a)-.23,.85,.241],[.46,0,0],[0,.29,0],"screen",0x9ab8d8),e([-(.2*a),.73,.42],[.4,.02,.13],"plastic",0xd8d8d0)].flat()}},"office-chair":{gap:[.15,.7],turn:Math.PI,build:({block:e},t)=>{let r=gq([2763828,2046554,5906212],t(0));return[e([0,.04,.27],[.6,.04,.06],"plastic",1842464),e([0,.04,0],[.06,.04,.6],"plastic",1842464),e([0,.08,.27],[.06,.34,.06],"metal",9080710),e([0,.42,.07],[.48,.07,.46],"fabric",r),e([0,.55,.07],[.44,.5,.06],"fabric",r),e([-.26,.62,.15],[.05,.03,.3],"plastic",1842464),e([.26,.62,.15],[.05,.03,.3],"plastic",1842464),e([-.26,.49,.28],[.04,.13,.04],"plastic",1842464),e([.26,.49,.28],[.04,.13,.04],"plastic",1842464)].flat()}},"filing-cabinet":{build:({block:e,panel:t},r)=>{let a=gq([9080710,7305834,0xa8a088],r(0));return[e([0,0,0],[.47,1.32,.62],"metal",a),...[0,1,2,3].flatMap(l=>{let n=.04+.32*l,s=l===Math.floor(8*r(1))?.12:.006;return[s>.1?e([0,n,.62],[.43,.29,s],"metal",a):t([-.215,n,.62+s],[.43,0,0],[0,.29,0],"metal",0xb0b4aa),e([0,n+.19,.62+s],[.13,.02,.02],"metal",1842464)]})].flat()}},"water-cooler":{cornered:!0,build:({block:e,panel:t,prism:r})=>[e([0,0,0],[.32,.95,.32],"plastic",0xd8d8d0),r([0,1,.16],.135,.36,"glass",5937872,{top:.12}),r([0,.95,.16],.05,.05,"glass",5937872,{lid:null}),t([-.11,.52,.321],[.22,0,0],[0,.26,0],"rubber",1842464),e([-.05,.68,.32],[.03,.05,.035],"plastic",0xc02020),e([.05,.68,.32],[.03,.05,.035],"plastic",2117824),e([0,.52,.32],[.22,.02,.07],"plastic",0x9a9a94)].flat()},copier:{build:({block:e,panel:t})=>[e([0,0,0],[.6,.6,.6],"plastic",0x9a9a94),e([0,.6,0],[.66,.3,.62],"plastic",0xd8d8d0),e([0,.9,.04],[.6,.07,.44],"plastic",0xb4b4ac),e([.1,.9,.5],[.42,.03,.12],"plastic",1842464),t([.02,.931,.6],[.14,0,0],[0,0,-.08],"screen",8048800),e([-.45,.68,.14],[.24,.02,.36],"plastic",0xb4b4ac),t([-.55,.701,.46],[.2,0,0],[0,0,-.29],"paper",0xf0f0ea),t([-.28,.2,.601],[.56,0,0],[0,.015,0],"rubber",1842464),t([-.28,.4,.601],[.56,0,0],[0,.015,0],"rubber",1842464)].flat()},whiteboard:{build:({block:e,panel:t},r)=>{let a=gq([1714810,8002074,1727018],r(0));return[e([0,1,0],[1.2,.9,.02],"metal",0xb8b8b0),t([-.57,1.03,.021],[1.14,0,0],[0,.84,0],"plastic",0xf2f2ee),e([0,.98,0],[.8,.02,.06],"metal",0xb8b8b0),...[0,1,2,3].map(e=>t([-.48+.2*r(2+e),1.72-.14*e,.022],[.3+.5*r(6+e),0,0],[0,.012,0],"plastic",a)),t([.1,1.15,.022],[.3,.22,0],[0,.012,0],"plastic",a)].flat()}},"cubicle-screen":{build:({block:e,panel:t},r)=>[e([0,.08,0],[.05,1.4,1.4],"fabric",gq([7043722,8026730,9071194],r(0))),e([0,1.48,0],[.06,.03,1.42],"metal",9080710),e([0,0,1.4],[.06,1.51,.04],"metal",9080710),e([0,0,.2],[.34,.03,.06],"metal",9080710),e([0,0,1.1],[.34,.03,.06],"metal",9080710),t([.026,1,.75],[0,0,-.21],[0,.3,0],"paper",0xf0eee0),t([.026,.95,1.05],[0,0,-.2],[0,.2,0],"paper",0xf0e070),t([-.026,1.05,.5],[0,0,.3],[0,.21,0],"paper",0xe8e8e0)].flat()},bin:{gap:[.02,.2],cornered:!0,build:({block:e,prism:t},r)=>[t([0,0,.17],.13,.32,"plastic",3816512,{top:.16,lid:657930}),....6>r(0)?e([.03,.3,.12],[.12,.06,.1],"paper",0xe8e6dc):[]].flat()},"server-rack":{build:({block:e,panel:t},r)=>[e([0,0,0],[.6,2,1],"metal",1447706),t([-.26,.06,1.001],[.52,0,0],[0,1.88,0],"glass",790548),...Array.from({length:9},(e,a)=>t([-.22,.2+.19*a,1.002],[.1+.34*r(a),0,0],[0,.014,0],"screen",.25>r(20+a)?0xff9020:3211120)),e([0,.9,1],[.03,.2,.03],"metal",9080710)].flat()},"wall-clock":{build:({disc:e,beam:t,panel:r},a)=>{let l=12*a(0),n=(e,r,a)=>t([0,2,.05],[Math.sin(2*e*Math.PI)*r,2+Math.cos(2*e*Math.PI)*r,.05],a,"plastic",1447706);return[e([0,2,0],.17,.04,"plastic",1447706,{lid:0xf0efe8}),...[0,1,2,3].map(e=>{let[t,a]=[[0,.13],[.13,0],[0,-.13],[-.13,0]][e]??[0,0];return r([t-.01,2+a-.01,.041],[.02,0,0],[0,.02,0],"plastic",1447706)}),n(l/12,.08,.016),n(l%1,.12,.01)].flat()}},"notice-board":{build:({block:e,panel:t},r)=>[e([0,1.1,0],[1,.7,.025],"wood",9071176),t([-.47,1.13,.026],[.94,0,0],[0,.64,0],"paper",0xa87848),...Array.from({length:7},(e,a)=>{let l=.1+.12*r(a),n=.1+.16*r(10+a),s=(r(20+a)-.5)*.05;return t([-.44+a%4*.22+.04*r(30+a),1.16+.3*(a<4)+.04*r(40+a),.028],[l,s,0],[-s,n,0],"paper",gq([0xf0eee4,0xf0eee4,0xf2e070,0xf0b0b8,0xb0d8f0],r(50+a)))})].flat()},"exit-sign":{build:({block:e,panel:t})=>{let r=(e,r,a,l)=>t([e,2.14+r,.051],[a,0,0],[0,l,0],"screen",0xd0ffe0),a=(e,r)=>t([e,2.14,.051],[.02,0,0],[r,.1,0],"screen",0xd0ffe0);return[e([0,2.1,0],[.46,.18,.05],"plastic",944688),r(-.19,0,.02,.1),r(-.17,0,.05,.02),r(-.17,.04,.04,.02),r(-.17,.08,.05,.02),a(-.09,.06),a(-.03,-.06),r(.03,0,.02,.1),r(.11,0,.02,.1),r(.08,.08,.08,.02)].flat()}},vent:{build:({block:e,panel:t})=>[e([0,.18,0],[.5,.32,.015],"metal",0xc4c4bc),...Array.from({length:6},(e,r)=>t([-.22,.215+.045*r,.016],[.44,0,0],[0,.025,0],"rubber",657930))].flat()},radiator:{build:({block:e})=>[...Array.from({length:8},(t,r)=>e([-.42+.12*r,.15,.03],[.09,.6,.09],"metal",0xe6e4da)),e([.55,.17,.05],[.14,.05,.05],"metal",0xb8bcc0)].flat()},socket:{build:({block:e,panel:t})=>[e([0,.28,0],[.16,.09,.012],"plastic",0xe6e4da),...[-.055,-.025,.025,.055].map(e=>t([e-.006,.31,.013],[.012,0,0],[0,.03,0],"rubber",657930))].flat()},"fire-extinguisher":{build:({block:e,prism:t,panel:r,beam:a})=>[e([0,.55,0],[.12,.04,.03],"metal",1447706),t([0,.3,.1],.08,.45,"metal",0xc01410),e([0,.75,.07],[.05,.05,.06],"metal",0xc01410),e([0,.8,.05],[.07,.05,.12],"plastic",1447706),a([.04,.8,.1],[.11,.45,.1],.025,"rubber",1447706),r([-.03,.45,.176],[.06,0,0],[0,.16,0],"paper",0xf0eee4)].flat()},payphone:{build:({block:e,panel:t,beam:r})=>[e([-.27,.9,0],[.02,.95,.3],"plastic",0x9aa8b0),e([.27,.9,0],[.02,.95,.3],"plastic",0x9aa8b0),e([0,1.85,0],[.56,.1,.32],"plastic",2050714),e([0,1.05,0],[.3,.5,.15],"metal",2763824),e([-.09,1.2,.15],[.06,.26,.05],"plastic",789516),r([-.09,1.2,.17],[.02,.92,.12],.015,"metal",0xb8bcc0),t([0,1.2,.151],[.1,0,0],[0,.13,0],"metal",0xb8bcc0),t([0,1.4,.151],[.1,0,0],[0,.04,0],"screen",6344832),t([.02,1.08,.151],[.06,0,0],[0,.05,0],"rubber",1447706)].flat()},pipe:{cornered:!0,build:({block:e,prism:t,disc:r},a)=>{let l=gq([8027256,9058842,3828298],a(0));return[t([-.07,0,.1],.055,2.3,"metal",l,{sides:6,lid:null}),t([.08,0,.07],.03,2.3,"metal",0xb0a890,{sides:6,lid:null}),e([0,.5,0],[.26,.04,.05],"metal",1447706),e([0,1.8,0],[.26,.04,.05],"metal",1447706),t([-.07,1.36,.1],.07,.05,"metal",l,{sides:6}),r([-.07,1.1,.16],.09,.02,"metal",0xc02018),e([-.07,1.085,.1],[.03,.03,.07],"metal",1447706)].flat()}},mirror:{build:({block:e,panel:t})=>[e([0,.95,0],[.6,.92,.02],"wood",3811868),t([-.27,.98,.021],[.54,0,0],[0,.86,0],"glass",0x9aacb4),e([0,.88,0],[.5,.02,.1],"wood",3811868)].flat()},window:{build:({block:e,panel:t},r)=>[t([-.5,.9,.01],[1,0,0],[0,1.1,0],"glass",gq([791588,4864592,0xa8b4b8],r(0))),e([0,.86,0],[1.14,.04,.11],"wood",0xe6e4da),e([0,2,0],[1.1,.05,.05],"wood",0xe6e4da),e([-.525,.9,0],[.05,1.1,.05],"wood",0xe6e4da),e([.525,.9,0],[.05,1.1,.05],"wood",0xe6e4da),e([0,.9,0],[.04,1.1,.035],"wood",0xe6e4da),e([0,1.5,0],[1,.04,.035],"wood",0xe6e4da)].flat()},curtain:{build:({block:e,panel:t},r)=>{let a=gq([0xb08a2a,6954794,5925450,0xc8c0b0],r(0)),l=e=>[-.6+1.2*e/12,e%2==0?.03:.09];return[e([0,2.17,.02],[1.3,.03,.03],"metal",0xb8bcc0),...Array.from({length:12},(e,r)=>{let[n,s]=l(r),[o,i]=l(r+1);return t([n,.08,s],[o-n,0,i-s],[0,2.09,0],"fabric",a)})].flat()}},"potted-plant":{cornered:!0,gap:[.02,.1],build:({prism:e,beam:t},r)=>{let{pot:a,stem:l,lean:n,out:s,foliage:o,sides:i}=s0,u=s0.tall(r(0)),f=gq([2779690,3832368,2054714],r(1));return[e([0,0,s],a.foot,a.height,"plastic",0x9a5030,{top:a.rim,lid:2759184}),t([0,a.height,s],[n,a.height+u,s],l,"wood",4861980),...o.slice(1).map((t,r)=>{let a=o[r]??t,l=(([e,t],r)=>e+t*r)(a.at,u);return e([0===r?0:n,l,s],a.radius,(([e,t],r)=>e+t*r)(t.at,u)-l,"foliage",f,{sides:i,top:t.radius})})].flat()}},"cardboard-box":{gap:[.02,.4],turn:.5,build:({block:e,panel:t},r)=>{let a=(r,a,l,n)=>[...e([r,a,l],[n,.7*n,.8*n],"paper",0xa8824e),...t([r-.03,a+.7*n+.001,l+.8*n],[.06,0,0],[0,0,-(.8*n)],"paper",0xd8c490),...t([r-.03,a+.45*n,l+.8*n+.001],[.06,0,0],[0,.25*n,0],"paper",0xd8c490)];return[a(0,0,0,.55),.5>r(0)?a(.05,.385,.03,.4):[],.35>r(1)?a(.52,0,.06,.38):[]].flat()}},bench:{build:({block:e},t)=>{let r=gq([9067056,6978138,0x9a8a6a],t(0));return[...[.02,.16,.3].map(t=>e([0,.42,t],[1.5,.04,.12],"wood",r)),e([0,.58,0],[1.5,.1,.03],"wood",r),e([0,.74,0],[1.5,.1,.03],"wood",r),...[-.62,.62].flatMap(t=>[e([t,0,.03],[.05,.42,.4],"metal",1447706),e([t,.42,.03],[.05,.44,.04],"metal",1447706)])].flat()}},locker:{build:({block:e,panel:t},r)=>{let a=gq([5925498,5929562,0xa89a78,0xb05a2a,8026744],r(0)),l=Math.floor(6*r(1));return[e([0,0,0],[.92,1.8,.45],"metal",a),...[-.3,0,.3].flatMap((r,n)=>[t([r-.14,.08,.451],[.28,0,0],[0,1.68,0],"metal",n===l?657932:0xc8c8c0),...n===l?[e([r-.14,.08,.45],[.015,1.68,.27],"metal",a)]:[t([r-.1,1.5,.452],[.2,0,0],[0,.02,0],"rubber",1447706),t([r-.1,1.44,.452],[.2,0,0],[0,.02,0],"rubber",1447706),e([r+.1,.9,.45],[.02,.1,.03],"metal",1447706)]])].flat()}},"vending-machine":{build:({block:e,panel:t},r)=>[e([0,0,0],[.9,1.83,.8],"plastic",gq([0xb01c1c,1850010,1866314,0xd8d4c8],r(0))),t([-.39,.55,.801],[.56,0,0],[0,1.15,0],"screen",0xffeec8),...Array.from({length:12},(e,a)=>t([-.36+a%4*.135,.62+.36*Math.floor(a/4),.802],[.09,0,0],[0,.2,0],"plastic",gq([0xc03020,2121920,0xd0a020,3182656,8401040],r(1+a)))),t([-.39,.2,.801],[.56,0,0],[0,.22,0],"rubber",1447706),t([.23,.9,.801],[.14,0,0],[0,.3,0],"metal",0xb0b4b8),t([.24,1.3,.801],[.12,0,0],[0,.06,0],"screen",0xff6030)].flat()},"wet-floor-sign":{gap:[.25,.6],turn:Math.PI,build:({slab:e,panel:t})=>[0,1].flatMap(r=>{let a=0===r?1:-1,l=.2+.16*a,n=.2+.015*a,s=(e,r,s)=>t([-a*(.15-s),.62*e,l+e*(n-l)+.004*a],[a*(.3-2*s),0,0],[0,(r-e)*.62,(r-e)*(n-l)],"plastic",1447706);return[e([-.15,0,1===a?l-.012:l],[[.3,0,0],[0,.62,n-l],[0,0,.012]],"plastic",0xf2c200),s(.25,.6,.06),s(.7,.8,.11)].flat()})},"traffic-cone":{gap:[.1,.6],turn:.8,build:({block:e,prism:t})=>[e([0,0,0],[.36,.03,.36],"rubber",0xe85010),t([0,.03,.18],.13,.5,"plastic",0xf05a10,{top:.03}),t([0,.25,.18],.086,.1,"plastic",0xf0f0e8,{top:.066,lid:null})].flat()},ladder:{cornered:!0,build:({beam:e,block:t})=>[...[-.2,.2].map(t=>e([t,.03,.62],[t,2.1,.03],.05,"metal",0xb0b4b8)),...Array.from({length:6},(e,r)=>{let a=(r+.7)/6.6;return t([0,2.1*a,.62+-.59*a-.02],[.36,.03,.04],"metal",0xb0b4b8)})].flat()},...g5,"shopping-cart":{gap:[.1,.6],turn:1.2,build:({block:e,panel:t,beam:r})=>[e([0,.5,.12],[.5,.42,.8],"metal",0xc0c4c8),t([-.22,.921,.9],[.44,0,0],[0,0,-.76],"rubber",789518),...[.62,.76].flatMap(e=>[t([.251,e,.9],[0,0,-.76],[0,.03,0],"rubber",1447706),t([-.251,e,.14],[0,0,.76],[0,.03,0],"rubber",1447706)]),e([0,1,0],[.56,.04,.04],"plastic",0xc02020),r([-.23,.12,.2],[-.23,1,.03],.03,"metal",0xc0c4c8),r([.23,.12,.2],[.23,1,.03],.03,"metal",0xc0c4c8),e([0,.1,.12],[.44,.03,.82],"metal",0xc0c4c8),e([0,0,.16],[.46,.1,.08],"rubber",1447706),e([0,0,.82],[.46,.1,.08],"rubber",1447706)].flat()},"chair-stack":{cornered:!0,build:({block:e,beam:t,slab:r},a)=>{let l=gq([0xd06020,2775706,9079428,0x9a2a2a],a(0)),n=.45+3*.1;return[...Array.from({length:4},(t,r)=>e([0,.45+.1*r,.06+.035*r],[.46,.03,.44],"plastic",l)),r([-.22,.48,.03],[[.44,0,0],[0,n-.45+.42,.125],[0,-.01,.03]],"plastic",l),...[-.2,.2].flatMap(e=>[t([e,.02,.04],[e,n,.2],.025,"metal",0xc0c4c8),t([e,0,.56],[e,n,.56],.025,"metal",0xc0c4c8)])].flat()}},slide:{build:({block:e,slab:t},r)=>{let a=gq(g4,r(0)),l=gq([2775706,2783802,9079428],r(1)),n=[0,-.92,1.75];return[e([-.27,0,.02],[.04,1.6,.6],"metal",l),e([.27,0,.02],[.04,1.6,.6],"metal",l),e([0,1.05,.02],[.5,.05,.6],"metal",l),...[.3,.6].map(t=>e([-.34,t,.1],[.1,.03,.44],"metal",l)),t([-.25,1.06,.62],[[.5,0,0],[0,.035,.018],n],"plastic",a),t([-.25,1.09,.62],[[.03,0,0],[0,.11,.057],n],"plastic",a),t([.22,1.09,.62],[[.03,0,0],[0,.11,.057],n],"plastic",a),e([0,0,2.3],[.44,.14,.05],"metal",l)].flat()}},"pool-ladder":{build:({beam:e,block:t})=>[...[-.24,.24].flatMap(t=>[e([t,0,.5],[t,.85,.5],.04,"metal",0xc0c4c8),e([t,.85,.5],[t,1.02,.36],.04,"metal",0xc0c4c8),e([t,1.02,.36],[t,1.02,.02],.04,"metal",0xc0c4c8)]),...[.2,.45,.7].map(e=>t([0,e,.45],[.48,.03,.1],"plastic",0xe8e8e0))].flat()},balloon:{gap:[.1,.6],build:({prism:e,block:t,beam:r},a)=>{let l=gq(g4,a(0)),n=(a(1)-.5)*.2;return[e([0,2,.15],.05,.1,"rubber",l,{sides:6,top:.14,lid:null}),e([0,2.1,.15],.14,.09,"rubber",l,{sides:6,lid:null}),e([0,2.19,.15],.14,.11,"rubber",l,{sides:6,top:.06}),t([0,1.97,.135],[.03,.03,.03],"rubber",l),r([0,1.97,.15],[n,.95,.15],.008,"paper",0xf0f0ea)].flat()}},mannequin:{gap:[.05,.5],turn:.7,build:({block:e,prism:t,beam:r},a)=>{let l=gq([0xd8cdbf,0xc8b8a8,0xe8e4dc,2763308],a(0)),n=a(1),s=[.3+.25*n,.82+.9*n,.2+(a(2)-.3)*.3];return[t([0,0,.2],.2,.025,"metal",0xc0c4c8),e([-.09,.025,.13],[.13,.85,.14],"plastic",l),e([.09,.025,.13],[.13,.85,.14],"plastic",l),e([0,.875,.11],[.36,.58,.19],"plastic",l),e([0,1.455,.16],[.09,.08,.09],"plastic",l),e([0,1.535,.11],[.16,.22,.19],"plastic",l),r([-.22,1.42,.2],[-.25,.82,.22],.09,"plastic",l),r([.22,1.42,.2],s,.09,"plastic",l)].flat()}},"lab-bench":{build:({block:e,panel:t,prism:r,beam:a},l)=>{let n=[3194976,3174608,0xd09020,0xc03080];return[e([0,0,.06],[1.7,.1,.6],"plastic",1447706),e([0,.1,.03],[1.76,.76,.68],"wood",0xa8b4b8),e([0,.86,0],[1.8,.04,.75],"rubber",789518),...[-.585,0,.585].map(e=>t([e-.27,.14,.711],[.54,0,0],[0,.68,0],"wood",0xc0ccd0)),...[-.4,-.22].map((e,t)=>r([e,.9,.4],.07,.17,"glass",gq(n,l(t)),{sides:6,top:.02})),e([-.7,.9,.3],[.16,.03,.22],"metal",1447706),a([-.7,.93,.34],[-.7,1.2,.38],.05,"metal",0xd8d8d0),a([-.7,1.02,.44],[-.7,1.3,.5],.04,"metal",1447706)].flat()}},tank:{build:({block:e,panel:t},r)=>{let a=gq([2050618,2771546,4868639],r(0)),l=-.3+.5*r(1);return[e([0,0,0],[1,.6,.5],"metal",9080722),e([0,.6,.02],[.96,.62,.46],"glass",a),e([0,1.22,0],[1,.04,.5],"metal",1447706),e([0,.58,0],[1,.04,.5],"metal",1447706),t([l,.8,.481],[.1,.03,0],[-.02,.3,0],"skin",0xc8c0a8),t([l+.03,1.08,.481],[.12,0,0],[0,.09,0],"skin",0xc8c0a8),t([l+.3,.7,.481],[.02,0,0],[0,.02,0],"glass",0xa8c8c0),t([l+.32,.86,.481],[.03,0,0],[0,.03,0],"glass",0xa8c8c0),t([l+.29,1.04,.481],[.02,0,0],[0,.02,0],"glass",0xa8c8c0)].flat()}},barrel:{gap:[.02,.3],cornered:!0,build:({prism:e,block:t,panel:r},a)=>{let l=gq([2050682,9058842,0xd0a010,2775610],a(0));return[e([0,0,.3],.29,.88,"metal",l,{lid:3816510}),e([0,.28,.3],.3,.03,"metal",l,{lid:null}),e([0,.58,.3],.3,.03,"metal",l,{lid:null}),t([.12,.88,.26],[.06,.02,.06],"metal",1447706),r([-.09,.36,.572],[.18,0,0],[0,.18,0],"paper",0xf0d020)].flat()}},crate:{gap:[.02,.3],turn:.4,build:({block:e,panel:t})=>[e([0,0,0],[.8,.8,.8],"wood",0xb08a58),t([-.4,0,.801],[.1,0,0],[.7,.8,0],"wood",9070652),t([-.4,0,.802],[.8,0,0],[0,.1,0],"wood",9070652),t([-.4,.7,.802],[.8,0,0],[0,.1,0],"wood",9070652),t([.401,0,.8],[0,0,-.1],[0,.8,-.7],"wood",9070652),t([.402,0,.8],[0,0,-.8],[0,.1,0],"wood",9070652),t([.402,.7,.8],[0,0,-.8],[0,.1,0],"wood",9070652),t([-.401,0,0],[0,0,.1],[0,.8,.7],"wood",9070652),t([-.402,0,0],[0,0,.8],[0,.1,0],"wood",9070652),t([-.402,.7,0],[0,0,.8],[0,.1,0],"wood",9070652),t([-.4,.801,.8],[.1,0,0],[.7,0,-.8],"wood",9070652),t([-.15,.3,.803],[.3,0,0],[0,.05,0],"rubber",1447706)].flat()},drain:{gap:[.3,.8],build:({panel:e},t)=>{let[r,a,l]=.5>t(0)?[.32,.32,5]:[1.2,.18,12];return[e([-r/2,.006,a],[r,0,0],[0,0,-a],"metal",5921882),...Array.from({length:l},(t,n)=>e([-r/2+.03+n*(r-.06)/l,.007,a-.03],[(r-.06)/l*.55,0,0],[0,0,-(a-.06)],"rubber",263172))].flat()}},"cable-reel":{gap:[.02,.3],build:({disc:e,panel:t})=>[e([0,.5,0],.5,.05,"wood",0xb08a58),e([0,.5,.05],.31,.5,"rubber",921104,{lid:null}),e([0,.5,.55],.5,.05,"wood",0xb08a58),t([-.07,.43,.601],[.14,0,0],[0,.14,0],"rubber",328965),...[[-.25,0],[.25,0],[0,-.25],[0,.25]].map(([e=0,r=0])=>t([e-.02,.48+r,.601],[.04,0,0],[0,.04,0],"metal",9080722))].flat()},monolith:{gap:[.3,.7],build:({block:e})=>e([0,0,0],[1,2.25,.25],"glass",263173)},staircase:{build:({panel:e,beam:t})=>[...Array.from({length:10},(t,r)=>{let a=(r+1)*.2,l=(10-r)*.24;return[e([-.45,a,l],[.9,0,0],[0,0,-.24],"plastic",9210500),e([-.45,a-.2,l],[.9,0,0],[0,.2,0],"plastic",9210500),e([.45,0,l],[0,0,-.24],[0,a,0],"plastic",9210500),e([-.45,0,l-.24],[0,0,.24],[0,a,0],"plastic",9210500)].flat()}),t([.45-.03,1.05,2.4],[.45-.03,2.25,.3],.04,"metal",9080722),t([.45-.03,.2,2.38],[.45-.03,1.05,2.38],.04,"metal",9080722)].flat()},...gJ},g8=(e,t,r)=>(function(e,t,r=0){let a=gx(r);return gw(e,e=>(0,ei.Y)(a(e),t),a)})(e,(0,eu.f)(t,1/tp.G),r),g7=[0,1,2,3],g9={from:tp.H*tp.G,to:(1-tp.H)*tp.G},ve=({wall:e,from:t,to:r},a)=>gG(gz(1-tp.H-a/tp.G,t/tp.G,1-tp.H,r/tp.G),e),vt=(e,t)=>g7.flatMap(r=>(function(e,t,r){let a=ve({wall:0,...g9},t),l=r.map(t=>gG(t,(4-e)%4)).filter(e=>gO(e,a,-1e-9)).map(({least:e,most:t})=>({from:e[2]*tp.G,to:t[2]*tp.G})).toSorted((e,t)=>e.from-t.from),{from:n,to:s}=g9,o=[],i=n;for(let t of[...l,{from:s,to:s}])t.from>i&&o.push({wall:e,from:i,to:t.from}),i=Math.max(i,t.to);return o})(r,e,t)),vr=(e,t,r)=>vt(e,t).map(({wall:e,from:t,to:r})=>({wall:e,from:Math.max(t,.26),to:Math.min(r,tp.G-.26)})).filter(e=>(({from:e,to:t})=>t-e)(e)>=r);function va(e){let{least:t,most:r}=ve(e,.1);return[(t[0]+r[0])/2*tp.G,(t[2]+r[2])/2*tp.G]}function vl(e,t){let[[r,a],[l,n]]=[va(e),va(t)];return Math.hypot(r-l,a-n)}function vn({block:e,beam:t,prism:r},a,l,n){let s=r([0,l,n],.022,.02,"metal",0xc4c8cc,{sides:6});return .5>a(0)?[s,t([0,l,n],[0,l+.2,n],.02,"metal",0xc4c8cc),t([0,l+.2,n-.01],[0,l+.2,n+.13],.02,"metal",0xc4c8cc),t([0,l+.205,n+.13],[0,l+.15,n+.13],.018,"metal",0xc4c8cc),e([-.08,l,n-.015],[.03,.045,.03],"metal",0xc4c8cc),e([.08,l,n-.015],[.03,.045,.03],"metal",0xc4c8cc)].flat():[s,r([0,l,n],.02,.1,"metal",0xc4c8cc,{sides:6}),t([0,l+.075,n],[0,l+.055,n+.13],.024,"metal",0xc4c8cc),r([0,l+.105,n],.027,.02,"metal",0xc4c8cc)].flat()}let vs=({prism:e,beam:t},r,a)=>[e([0,r-.22,a],.018,.22,"metal",0xc4c8cc,{sides:6}),e([0,r-.26,a],.035,.09,"metal",0xc4c8cc,{sides:6}),t([0,r-.19,a],[0,r-.19,0],.03,"metal",0xc4c8cc)].flat(),vo={dark:["trim",3421238],speckled:["trim",0xb0aca0],steel:["metal",9212050]},vi={dryer:({block:e,disc:t,prism:r},a)=>[e([0,1.12,0],[.28,.24,.15],.5>a(1)?"metal":"plastic",.5>a(1)?0xc4c8cc:0xf4f3ec),t([0,1.24,.15],.036,.014,"metal",0xc4c8cc,{lid:9212050}),r([0,1.06,.09],.035,.06,"metal",9212050)].flat(),towels:(e,t)=>{let{block:r,panel:a}=e,l=.5>t(1)?0xc4c8cc:0xf4f3ec,n=.05+.13*t(2);return[r([0,1.2,0],[.29,.36,.11],"metal",l),a([-.05,1.28,.111],[.1,0,0],[0,.16,0],"plastic",1316119),a([-.1,1.2-n,.075],[.2,0,0],[0,n,-.015],"paper",0xece8dc),g6.bin.build(e,t)].flat()},"changing-table":({block:e,panel:t})=>{let r=(e,r,a,l)=>t([e,r,.101],[a,0,0],[0,l,0],"plastic",2771578);return[e([0,.88,0],[.86,.5,.1],"plastic",0xb4b2a6),e([0,1.32,.1],[.3,.03,.02],"plastic",9210496),t([-.38,.93,.1005],[.76,0,0],[0,.34,0],"plastic",0xa6a498),r(-.09,1.08,.13,.05),r(.055,1.08,.05,.05),r(-.12,1.055,.24,.012)].flat()}},vu={wide:.62,gap:.014,foot:.2,head:1.9},vf={foot:.16,head:1.98,thick:.024},vc=({hinge:e})=>"left"===e?1:-1,vh=J.F.uniform(0,1),vd=J.F.over(J.F.key({k:J.F.int}),vh),vm=["dryer","towels","changing-table"],vp=J.F.struct({restroom:J.F.struct({bank:J.F.struct({place:vh,count:vh,corner:vh,deep:vh,roomy:vh,hinge:vh,wide:vh,look:vd}),stall:J.F.over(J.F.key({i:J.F.int}),J.F.struct({shut:vh,angle:vh,look:vd})),sinks:J.F.struct({place:vh,count:vh,along:vh,look:vd}),urinals:J.F.struct({here:vh,count:vh,look:vd}),hung:J.F.over(J.F.key(vm),J.F.struct({here:vh,look:vd})),loose:J.F.over(J.F.key(["wet-floor-sign","mop","pipes"]),J.F.struct({here:vh,look:vd,spot:J.F.over(J.F.key({t:J.F.int}),J.F.struct({u:vh,v:vh}))}))})}),vg=e=>t=>e.at({k:t}),vv=(e,t)=>e[Math.floor(t*e.length)],vw=[1,0,1,0],vb={dryer:{share:.65,size:[.45,.24]},towels:{share:.6,size:[.5,.46]},"changing-table":{share:.3,size:[1,.24]}};function vx(e,{from:t,to:r,spaced:a},{count:l,along:n=.5,look:s}){let o=(0,F.O)(Math.floor((({from:e,to:t})=>t-e)(e)/a),1,r),i=Math.min(t,o),u=i+Math.floor(l*(o-i+1)),f=e.from+n*((({from:e,to:t})=>t-e)(e)-u*a);return{...e,from:f,to:f+u*a,middles:Array.from({length:u},(e,t)=>f+(t+.5)*a),vary:vg(s)}}let vy=e=>e.toSorted((e,t)=>(({from:e,to:t})=>t-e)(t)-(({from:e,to:t})=>t-e)(e)),vk=(e,t,r)=>gz((e-r)/tp.G,(t-r)/tp.G,(e+r)/tp.G,(t+r)/tp.G);function vM(e){let t,r=(t=e.grain,(0,J.P)(vp,(0,Q.D)(String(t))).restroom),a=[...gD(e),gz(.4,.4,.6,.6)],l=function(e,{bank:t,stall:r},a){let l=(0,F.h)(1.45,1.58,t.deep),n=function({doors:e},{place:t},r,a){let l=vt(r,a).map(e=>({stretch:e,most:Math.min(5,Math.floor((({from:e,to:t})=>t-e)(e)/.86))})).filter(({most:e})=>e>=2),n=l.filter(({stretch:{wall:t}})=>!e.some((e,r)=>e&&(r===t||vw[r]===t))),s=n.length>0?n:l,o=Math.max(...s.map(({most:e})=>e)),i=s.filter(({most:e})=>e>=Math.min(o,3)),u=i.filter(({stretch:t})=>!0===e[(t.wall+2)%4]),f=vv([...i,...u],t);if(void 0===f)throw Error("No wall for a restroom’s stalls");return f}(e,t,l,a),{wall:s,from:o,to:i}=n.stretch,u=function({stretch:e,most:t},{count:r,roomy:a}){let l=Math.min(t,3),n=l+Math.floor(r*(t-l+1)),s=(({from:e,to:t})=>t-e)(e)-.86*n,o=a<.4&&s>.74,i=n-!!o,u=(({from:e,to:t})=>t-e)(e)-1.5*!!o,f=u-1.02*i<.8?u/i:1.02;return[...Array.from({length:i},()=>f),...o?[1.5]:[]]}(n,t),f=t.corner<.5,c=t.hinge<.5?"left":"right",h=Math.floor(t.wide*u.length),d=0,m=u.map((e,t)=>{let a=f?o+d:i-d-e,l={from:a,to:a+e};d+=e;let{shut:n,angle:u,look:m}=r.at({i:t}),p=n<.35?0:(0,F.h)(.12,1.45,u),g=Math.min(e,1.02)/2;return{wall:s,...l,vary:vg(m),door:{midway:e<=1.02?(({from:e,to:t})=>(e+t)/2)(l):"left"===c?l.from+g:l.to-g,angle:t===h?(0,F.h)(1.38,1.5,u):p,hinge:c},isForDrawing:t===h}});return{wall:s,from:f?o:i-d,to:f?o+d:i,deep:l,stalls:m,vary:vg(t.look)}}(e,r,[...a,...g_(e,2/tp.G)]);a.push(ve(l,l.deep+.75));let n=vy(vr(.56,a,.8)),s=vv(n.filter(e=>(({from:e,to:t})=>t-e)(e)>=2.2),r.sinks.place)??n[0];if(void 0===s)throw Error("No wall for a restroom’s sinks");let o=vx(s,{from:2,to:4,spaced:.78},{here:0,...r.sinks});a.push(ve(o,.56+.6));let[i]=vy(vr(.4,a,1.5)),u=void 0===i||r.urinals.here>.6?null:vx(i,{from:2,to:4,spaced:.72},r.urinals);null!==u&&a.push(ve(u,.4));let f=(e,t,r)=>{let l,[n]=(l=vr(r,a,t),l.flatMap(e=>[{...e,to:e.from+t},{...e,from:e.to-t}]).toSorted((t,r)=>vl(t,e)-vl(r,e)));return void 0===n?null:(a.push(ve(n,r)),{...(0,E.O)(n,"wall"),midway:(({from:e,to:t})=>(e+t)/2)(n)})},c=vm.flatMap(e=>{let{here:t,look:a}=r.hung.at(e),{share:l,size:n}=vb[e],s=t<l?f(o,...n):null;return null===s?[]:[{as:e,...s,vary:vg(a)}]}),h=r.loose.at("mop"),d=h.here<.22?f(l,.5,.45):null,m=r.loose.at("wet-floor-sign"),p=r.loose.at("pipes");return{bank:l,sinks:o,urinals:u,hung:c,pipes:p.here<.6?{vary:vg(p.look)}:null,mop:null===d?null:{...d,vary:vg(h.look)},sign:m.here<.3?function({look:e,spot:t},r){let{from:a,to:l}=g9;for(let n=0;n<8;n+=1){let{u:s,v:o}=t.at({t:n}),i=(0,F.h)(a+.3,l-.3,s),u=(0,F.h)(a+.3,l-.3,o);if(gE(vk(i,u,.3),r))return{at:[i,u],turn:e.at({k:0}),vary:vg(e)}}return null}(m,a):null}}function vS(e){if(!e.isRestroom)return null;let{bank:t}=vM(e),r=t.stalls.find(({isForDrawing:e})=>e);if(void 0===r)throw Error("No stall for a drawing");let{point:a,direction:l}=gb(t.wall,r.door.midway/tp.G,tp.H),[n,,s]=a([0,0,0]),[o,,i]=l([0,0,1]);return{at:{u:n,v:s},facing:{u:o,v:i},hungAt:.29,stall:ve(r,t.deep)}}let vO=({at:e,facing:t,hungAt:r},a,l)=>(0,gc.f)({at:{u:e.u-t.u*tp.H,v:e.v-t.v*tp.H},facing:t,onPost:!1},{width:G.P.wide,height:G.P.long,hungAt:r},a,l);var vR=e.i(93699);let vL=.5-tp.H+.004;function vA(e,{off:t,...r}){let a=gS(e),{wall:l,firstAt:n}=r,{point:s,direction:o}=gb(l,n-a.least[0],tp.H+t-a.least[2]);return{...r,lastAt:n+a.most[0]-a.least[0],quads:gw(e,s,o)}}function vT({round:e},t,r){let{least:a,most:l}=gS(e),n=l[0]-a[0],s=r?.565:.435-n;return s<gk||s+n>1-gk?null:vA(e,{wall:t,off:vL,firstAt:s,isMidway:!0})}let vE=Array.from({length:6},(e,t)=>({attempt:t,beside:null}));function vN({whose:e,zones:t,taken:r},a,l){for(let n of function*(e,{made:t,recipe:r,draw:a},l){if(l?.isMidway!==!0){for(let n of[...null===l?[]:[!0,!1].map(e=>({attempt:0,beside:{of:l,isAfter:e}})),...vE])yield function({closed:e},{quads:t,off:r},a,{spot:l},{attempt:n,beside:s}){let o,i,{side:u,along:f,end:c}=l.at({t:n}),h=e.flatMap((e,t)=>e?[t]:[]),d=s?.of.wall??h[Math.floor(u*h.length)];if(void 0===d)return null;let m=t=>!0===e[(d+t)%4],p=e=>m(e)?.045:gk,g=gS(t),v=g.most[0]-g.least[0],[w,b]=[p(3),1-p(1)-v],x=t.filter(e=>{let{least:t,most:r}=gS([e]);return r[1]>gM.from+1e-9&&t[1]<gM.to-1e-9}),y=0===x.length?null:gS(x),k=(null===y?[[w,b]]:[[w,Math.min(b,gM.least-(y.most[0]-g.least[0]))],[Math.max(w,gM.most-(y.least[0]-g.least[0])),b]]).filter(([e,t])=>e<=t),M=null===s?(i=(o=[...m(3)?[k.at(0)?.[0]]:[],...m(1)?[k.at(-1)?.[1]]:[]])[Math.floor(c*o.length)],a&&n<2&&void 0!==i?i:function(e,t){let r=t*e.reduce((e,[t,r])=>e+r-t,0);for(let[t,a]of e){if(r<=a-t)return t+r;r-=a-t}return e.at(-1)?.[1]??null}(k,f)):(({of:e,isAfter:t},r)=>t?e.lastAt+.008:e.firstAt-.008-r)(s,v),S=null===s||k.some(([e,t])=>null!==M&&e<=M&&M<=t);return null!==M&&S?vA(t,{wall:d,off:r,firstAt:M,isMidway:!1}):null}(e,t,!0===r.cornered,a,n)}if(!0!==r.islanded)return;let n=e.grain%2;for(let e of[n,n+2])yield vT(t,e,!0),yield vT(t,e,!1)}(e,a,l)){if(null===n)continue;let e=gS(n.quads);if(gR(e,gN)&&n.quads.every(e=>gE(gS([e]),t))&&!r.some(t=>gO(e,t,.004)||gT(e,t)))return n}return null}let vz=J.F.uniform(0,1),vI=J.F.struct({thing:J.F.over(J.F.key(["desk","office-chair","filing-cabinet","water-cooler","copier","whiteboard","cubicle-screen","bin","server-rack","potted-plant","wall-clock","notice-board","exit-sign","vent","radiator","socket","fire-extinguisher","cardboard-box","bench","locker","vending-machine","payphone","wet-floor-sign","traffic-cone","ladder","pipe","mirror","window","curtain","sofa","armchair","floor-lamp","tv","bed","mattress","wardrobe","bookshelf","rug","shopping-cart","arcade-cabinet","chair-stack","slide","pool-ladder","balloon","mannequin","lab-bench","tank","barrel","crate","drain","cable-reel","monolith","staircase","cocktail-cabinet"]),J.F.struct({extra:vz,item:J.F.over(J.F.key({i:J.F.int}),J.F.struct({look:J.F.over(J.F.key({k:J.F.int}),vz),turn:J.F.uniform(-1,1),gap:vz,spot:J.F.over(J.F.key({t:J.F.int}),J.F.struct({side:vz,along:vz,end:vz}))}))}))});function vF(e,t,r){let a=t.build(gW(e.room),e=>r.look.at({k:e})),l=void 0===t.gap&&void 0===t.turn,n=gx((t.turn??0)*r.turn),[s,o]=t.gap??[0,0];return{quads:gw(gy(a,l),n,n),round:gw(gy(a,!1),n,n),off:.002+(s+r.gap*(o-s))/tp.G}}function v_(e,t){if(e.isRestroom)return function(e){let t,r=gW(e.room),{stalls:a,counter:l}=s$[sK(e.grain)]??s$[0],{bank:n,sinks:s,urinals:o,hung:i,pipes:u,mop:f,sign:c}=vM(e),h=(e,t,r,a=0)=>{let{point:l,direction:n}=gb(t,a/tp.G,tp.H);return{thing:e,quads:gw(gy(r,!0),l,n)}},d=g6.drain.build(r,s.vary);return[h("stalls",n.wall,function(e,t,[r,a]){let{block:l}=e,{from:n,to:s,deep:o,stalls:i}=t,{foot:u,head:f,thick:c}=vf,h=f-u,d=o-.03,m=o-.038,p=[...n>g9.from+.01?[n+c/2]:[],...s<g9.to-.01?[s-c/2]:[]],g=i.map(e=>e.from).filter(e=>e>n+.01),v=(e,t,r,a)=>l([e,f,r],[t,.045,a],"metal",9212050);return[[...g,...p].flatMap(e=>[...l([e,u,0],[c,h,d],"plastic",r),...l([e,u,0],[c+.006,.02,d],"metal",9212050)]),(function({from:e,to:t,stalls:r}){let a=r.map(({door:e})=>e.midway).toSorted((e,t)=>e-t),l=vu.wide/2,n=[e,...a.map(e=>e+l)],s=[...a.map(e=>e-l),t];return n.map((e,r)=>[e,s[r]??t])})(t).flatMap(([e,t])=>{let a=(e+t)/2;return[l([a,u,d],[t-e,h,.03],"plastic",r),...[e+.006,t-.006].map(e=>l([e,u,d-.002],[.012,h,.036],"metal",0xc4c8cc)),l([a,0,d],[Math.min(t-e,.07),u,.03],"metal",0xc4c8cc)].flat()}),v((({from:e,to:t})=>(e+t)/2)(t),(({from:e,to:t})=>t-e)(t),m,.046),p.flatMap(e=>v(e,.034,0,m)),i.flatMap(t=>{let{midway:r,angle:l}=t.door,n=vc(t.door);return[...g8(function({block:e,disc:t,panel:r},a,l){let n=vc(a),{thick:s}=vf,{gap:o,foot:i,head:u}=vu,f=vu.wide-2*o,c=n*(o+f/2),h=c+n*(f/2-.055);return[e([c,i,-s],[f,u-i,s],"plastic",l),r([c-f/2+.02,i+.02,.001],[f-.04,0,0],[0,.17,0],"metal",9212050),t([h,1.02,0],.03,.012,"metal",0xc4c8cc),r([h-.019,1.02-.001,.0125],[.038,0,0],[0,.015,0],"plastic",0===a.angle?0xc01814:2132544),e([h,.85,0],[.018,.11,.032],"metal",0xc4c8cc),e([h,.99,-s-.02],[.05,.06,.02],"metal",9212050),...[i+.16,u-.24].map(t=>e([.012*n,t,-s],[.05,.08,.03],"metal",0xc4c8cc))].flat()}(e,t.door,a),[r-n*vu.wide/2,0,o-.004],n*l),...function(e,t){let{from:r,to:a,vary:l,door:n,isForDrawing:s}=t,o=(({from:e,to:t})=>t-e)(t)>1.2,i=o?r+a-n.midway:(({from:e,to:t})=>(e+t)/2)(t),u=(t,r)=>e.beam(t,r,.032,"metal",0xc4c8cc);return[g8(function({vessel:e,block:t,disc:r,panel:a},l,n){let s=gq([1316119,0xf4f3ec,null],l(1)**1.6),[o,i]=n?[.4,.36]:[1.5,.32];return[e([{y:0,forth:.35,half:[.115,.24],square:.3},{y:.15,forth:.35,half:[.1,.22]},{y:.28,forth:.41,half:[.15,.24]},{y:.39,forth:.44,half:[.185,.255]},{y:.4,forth:.45,half:[.13,.19]},{y:.3,forth:.45,half:[.11,.16]},{y:.2,forth:.42,half:[.04,.06]}],12,"plastic",0xf4f3ec),a([-.07,.25,.53],[.14,0,0],[0,0,-.19],"plastic",5925998),t([0,.16,0],[.18,.22,.24],"plastic",0xf4f3ec),null===s?[]:e([{y:.4,forth:.44,half:[.19,.26]},{y:.422,forth:.44,half:[.19,.26]},{y:.422,forth:.455,half:[.12,.175]},{y:.39,forth:.455,half:[.12,.175]}],12,"plastic",s),t([0,o,.01],[.38,i,.16],"plastic",0xf4f3ec),t([0,o+i,0],[.4,.03,.18],"plastic",0xf4f3ec),n?r([.1,o+i-.07,.17],.022,.02,"metal",0xc4c8cc):[t([0,.42,.05],[.035,o-.42,.035],"metal",0xc4c8cc),t([.17,1.05,.12],[.006,.5,.006],"metal",0xc4c8cc),t([.17,.98,.108],[.03,.08,.03],"plastic",1316119)].flat()].flat()}(e,l,s||.6>l(2)),[i,0,0]),g8(function({block:e,disc:t,panel:r},a){let l=.035+.025*a(3),n=.05+.22*a(4)**2;return[e([.035,.74,0],[.07,.03,.14],"metal",0xc4c8cc),t([.07,.72,.015],l,.11,"paper",0xf0eee6),t([.07,.72,.005],.014,.13,"metal",9212050),r([.07+l,.72-n,.125],[0,0,-.11],[0,n,0],"paper",0xf0eee6)].flat()}(e,l),[Math.max(r,i-.52)+.012,0,.72]),(({block:e,prism:t},r,a)=>.4>r(5)?[e([a,0,.12],[.16,.42,.2],"plastic",0xb8bab4),e([a,.42,.11],[.17,.03,.22],"plastic",9212050)].flat():[t([a,0,.1],.045,.13,"plastic",0xf4f3ec),t([a,.13,.1],.01,.24,"plastic",0xf4f3ec)].flat())(e,l,i+.3),o?[u([a-.06,.75,.2],[a-.06,.75,.95]),u([i-.36,.95,.05],[i+.36,.95,.05])].flat():[]].flat()}(e,t)]})].flat()}(r,n,a)),h("sinks",s.wall,function(e,t,r){let{block:a,panel:l}=e,{from:n,to:s,middles:o,vary:i}=t,[u,f]=[(({from:e,to:t})=>(e+t)/2)(t),(({from:e,to:t})=>t-e)(t)],c=f/o.length,h=vo[r],d=.55>i(2),m=(e,t,r,n)=>[a([e,r,0],[t,n,.018],"metal",9212050),l([e-t/2+.022,r+.022,.0185],[t-.044,0,0],[0,n-.044,0],"glass",0xaab8b8)].flat(),p=e=>i(10+e);return[o.flatMap(t=>g8(d?[e.vessel([{y:.85,forth:.27,half:[c/2,.27],square:1},{y:.85,forth:.3,half:[.21,.15]}],16,...h),e.vessel([{y:.85,forth:.3,half:[.222,.162]},{y:.858,forth:.3,half:[.212,.152]},{y:.84,forth:.3,half:[.195,.135]},{y:.75,forth:.295,half:[.15,.1]},{y:.71,forth:.29,half:[.02,.02]}],16,"plastic",0xf4f3ec),vn(e,p,.85,.09),vs(e,.71,.29)].flat():[e.block([0,1.086,0],[.44,.014,.115],"metal",0xc4c8cc),e.vessel([{y:.66,forth:.14,half:[.1,.14]},{y:.74,forth:.19,half:[.21,.19],square:.2},{y:.83,forth:.215,half:[.265,.215],square:.5},{y:.85,forth:.215,half:[.255,.21],square:.5},{y:.842,forth:.255,half:[.195,.135],square:.15},{y:.77,forth:.25,half:[.16,.11]},{y:.72,forth:.24,half:[.02,.02]}],16,"plastic",0xf4f3ec),vn(e,p,.846,.07),vs(e,.68,.16)].flat(),[t,0,0])),d?[a([u,.85-.17,.52],[f,.17,.02],...h),...[n+.01,s-.01].map(e=>a([e,.85-.17,0],[.02,.17,.52],...h)),a([u,.85,0],[f,.09,.012],...h)].flat():[],.5>i(3)?m(u,f-.08,1.14,.8):o.flatMap(e=>m(e,.46,1.14,.76)),o.slice(1).filter((e,t)=>t%2==0).flatMap(e=>{let t=e-c/2;return[a([t,.97,0],[.09,.15,.085],"plastic",.5>i(4)?0xf4f3ec:1316119),a([t,.955,.05],[.03,.015,.03],"metal",0xc4c8cc)].flat()})].flat()}(r,s,l)),h("drain",s.wall,g8(d,[0,0,.7]),(({from:e,to:t})=>(e+t)/2)(s)),...null===o?[]:[h("urinals",o.wall,(t=a[0],o.middles.flatMap((e,a)=>[...g8((({vessel:e,block:t,disc:r,beam:a})=>[e([{y:.5,forth:.1,half:[.07,.1]},{y:.58,forth:.14,half:[.155,.15],fall:.02},{y:.76,forth:.155,half:[.19,.175],fall:.12,square:.15},{y:.88,forth:.15,half:[.19,.17],fall:.25,square:.25},{y:.875,forth:.15,half:[.16,.135],fall:.25,square:.15},{y:.7,forth:.14,half:[.14,.11],fall:.12},{y:.6,forth:.13,half:[.03,.03]}],16,"plastic",0xf4f3ec),t([0,.6,0],[.34,.6,.022],"plastic",0xf4f3ec),a([0,1.12,.045],[0,1.4,.045],.026,"metal",0xc4c8cc),a([0,1.39,.045],[0,1.39,0],.03,"metal",0xc4c8cc),r([0,1.3,.05],.03,.045,"metal",0xc4c8cc),a([0,.52,.08],[0,.4,.08],.04,"metal",0xc4c8cc),a([0,.41,.08],[0,.41,0],.04,"metal",0xc4c8cc)].flat())(r),[e,0,0]),...0===a||.4>o.vary(0)?[]:r.block([e-(({from:e,to:t})=>t-e)(o)/o.middles.length/2,.55,0],[.02,.85,.4],"plastic",t)])))],...i.map(({as:e,wall:t,midway:a,vary:l})=>h(e,t,vi[e](r,l),a)),...null===u?[]:[h("pipes",n.wall,function(e,{from:t,to:r},a){let l=gq([8027256,0xf4f3ec,4876888],a(0)),n=(a,n,s)=>g8(e.disc([0,0,0],s,r-t,"metal",l,{sides:8}),[t,a,n],Math.PI/2),s=t>g9.from+.01?t+.12:r-.12;return[n(2.17,.1,.055),n(2.2,.24,.025),e.prism([s,0,.1],.055,2.17,"metal",l,{lid:null}),e.prism([s,2.06,.1],.07,.04,"metal",l)].flat()}(r,n,u.vary))],...null===f?[]:[h("mop",f.wall,function({prism:e,beam:t,block:r,vessel:a},l){let n=.12*(l(1)-.5);return[a([{y:.05,forth:.24,half:[.13,.11],square:.5},{y:.32,forth:.24,half:[.17,.145],square:.5},{y:.32,forth:.24,half:[.155,.13],square:.5},{y:.24,forth:.24,half:[.14,.12],square:.5}],8,"plastic",0xe0b010),e([0,.23,.24],.12,.01,"rubber",1843226),...[-.1,.1].map(e=>r([e,0,.22],[.03,.05,.05],"rubber",1316119)),r([0,.32,.3],[.26,.08,.05],"plastic",0xe0b010),t([.03,.26,.23],[.03+n,1.42,.03],.026,"wood",0xb08c5c),e([.03,.24,.23],.09,.14,"fabric",0x9a9688,{top:.03})].flat()}(r,f.vary),f.midway)],...null===c?[]:[{thing:"wet-floor-sign",quads:g8(g8(gy(g6["wet-floor-sign"].build(r,c.vary),!1),[0,0,-.2]),[c.at[0],0,c.at[1]],2*Math.PI*c.turn)}]]}(e);let r=(0,J.P)(vI,(0,Q.D)(String(e.grain))),a=gD(e),l=[],n=[],s=0;for(let{thing:o,perRoom:i}of t){let t=g6[o],u=r.thing.at(o),f=Math.floor(i)+ +(u.extra<i%1),c=null;for(let r=0;r<f;r+=1){let i=u.item.at({i:r}),f=vF(e,t,i);if(s+(!0===t.islanded?f.round:f.quads).length>250)continue;let h=vN({whose:e,zones:a,taken:l},{made:f,recipe:t,draw:i},!0===t.rowed?c:null);if(null===h)continue;c=h;let{quads:d}=h;l.push(gS(d)),n.push({thing:o,quads:d}),s+=d.length}}return n}let vG=new Set(["crate","cardboard-box","barrel","desk","filing-cabinet","copier","lab-bench","tv","bench","mattress","sofa","armchair","bed","office-chair","chair-stack","radiator","cable-reel","staircase","sinks"]),vD=1.4/tp.G,vj=.004/tp.G,vP=5e-4/tp.G,vC=.001/tp.G,vW=J.F.uniform(0,1),vq=J.F.over(J.F.key({t:J.F.int}),J.F.struct({top:vW,across:vW,along:vW,yaw:J.F.uniform(0,2*Math.PI)})),vH=J.F.struct({matchbox:J.F.struct({here:vW,kind:vW,count:vW,spot:vq})});function vB({room:e},t){let r=gN.least[0]+vC,a=gN.most[0]-vC;return{quad:{corners:[[r,0,r],[r,0,a],[a,0,a],[a,0,r]],normal:[0,1,0],room:e,surface:"paper",paint:0},thing:t}}let v$=({hole:e},[t,,r])=>null===e||(0,A.k)({u:t,v:r},e)>eJ.d/2+.06;function vU({corners:e},[t,,r]){let a=e.map((a,l)=>{let n=e[(l+1)%4]??a;return(n[0]-a[0])*(r-a[2])-(n[2]-a[2])*(t-a[0])});return a.every(e=>e>=0)||a.every(e=>e<=0)}function vK({corners:e},t,r){let[a,l,n,s]=e,o=e=>(a[e]*(1-t)+l[e]*t)*(1-r)+(s[e]*(1-t)+n[e]*t)*r;return[o(0),o(1),o(2)]}function vY({quad:e,thing:t},r,a,l){let n=function({long:e,wide:t},[r,a,l],n){let[s,o]=[Math.cos(n),Math.sin(n)];return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([n=0,i=0])=>{let[u,f]=[n*e/2,i*t/2];return[r+u*s-f*o,a,l+u*o+f*s]})}(r,a,l);if(!n.every(t=>vU(e,t)))return null;let[s,o]=[n.map(e=>e[0]),n.map(e=>e[2])],i={least:[Math.min(...s),a[1]+1e-9,Math.min(...o)],most:[Math.max(...s),1/0,Math.max(...o)]},u=t.map(e=>gS([e])).filter(e=>gO(e,i,1e-9)).map(({most:e})=>e[1]),f=Math.max(a[1],...u);return f-a[1]>vj?null:{at:[a[0],f+vP,a[2]],yaw:l}}let vV=({quads:e},t)=>e.filter(({normal:e,corners:t})=>e[1]>.999&&t[0][1]<=vD).map(t=>({quad:t,thing:e})).filter(({quad:e})=>{let{least:r,most:a}=gS([e]);return Math.min(a[0]-r[0],a[2]-r[2])>t}),vZ=e=>e.filter(({thing:e})=>vG.has(e)).flatMap(e=>vV(e,ry.Z.wide));function vX(e,t){let{matchbox:r}=(0,J.P)(vH,(0,Q.D)(String(e.grain)));if(16*r.here>=1)return null;let a=v_(e,t),l=vZ(a),n=vB(e,a.flatMap(({quads:e})=>e));for(let t=0;t<16;t+=1){let a=r.spot.at({t}),s=t<8&&l.length>0,o=s?l[Math.floor(a.top*l.length)]??n:n,i=vK(o.quad,a.across,a.along);if(!s&&!v$(e,i))continue;let u=vY(o,ry.Z,i,a.yaw);if(null===u)continue;let f=s&&r.kind<.35;return{...(0,E.O)(e,"room"),...u,as:f?"matchbox":"matches",matches:f?1+Math.floor(vR.u*r.count**2):1}}return null}var vQ=e.i(69765);let vJ=e=>ci.H.flatMap(t=>Array.from({length:e[t]??0},()=>t)),v0=2*Math.max(...Object.values(a7.x).map(({wide:e})=>e)),v1={desk:{kinds:vJ({ballpoint:3,pencil:2}),oneIn:7},"lab-bench":{kinds:vJ({ballpoint:3,pencil:2,marker:2}),oneIn:7},whiteboard:{kinds:["marker"],oneIn:3},mirror:{kinds:["lipstick"],oneIn:7},sinks:{kinds:["lipstick"],oneIn:7}},v2=vJ({ballpoint:6,marker:6,pencil:6,crayon:5,lipstick:1}),v3=J.F.struct({pen:J.F.struct({here:J.F.uniform(0,1),kind:J.F.uniform(0,1),ink:J.F.uniform(0,1),spot:vq})}),v5=(e,t)=>null===e?t:{...t,thing:[...t.thing,...(0,ry.F)((0,_.H)({...e,as:"matchbox"}),1,e.room,{paper:0,prints:[]})]};function v4(e,t,{decor:r,strewn:a=[]}){let{pen:l}=(0,J.P)(v3,(0,Q.D)(String(e.grain))),n=0===a.length?v2:a,s=e=>{let{kinds:t,oneIn:r}=v1[e]??{kinds:vG.has(e)?n:[],oneIn:35};return l.here*r<1?t:[]},o=35*l.here<1,i=e.isRestroom?["sinks"]:r.map(({thing:e})=>e);if(!o&&!i.some(e=>s(e).length>0))return null;let u=v_(e,r),f=u.flatMap(({quads:e})=>e),c=[...u.flatMap(e=>vV(e,v0).map(t=>({top:t,kinds:s(e.thing)}))),{top:vB(e,f),kinds:o?a:[]}].filter(({kinds:e})=>e.length>0);for(let r=0;r<8;r+=1){let a=l.spot.at({t:r}),{top:n,kinds:s=[]}=c[Math.floor(a.top*c.length)]??{},o=s[Math.floor(l.kind*s.length)];if(void 0===n||void 0===o)break;let i=vK(n.quad,a.across,a.along);if(!v$(e,i))continue;let u=a7.x[o],f=function({corners:[e,t,r]},a,l){let[n,s]=[(0,ei.T)(t,e),(0,ei.T)(r,t)],[o,i]=Math.hypot(...n)>Math.hypot(...s)?[n,s]:[s,n];return Math.hypot(...i)>1.5*a?l:Math.atan2(o[2],o[0])+(l<Math.PI?0:Math.PI)}(n.quad,u.long,a.yaw),h=vY(v5(t,n),u,i,f);if(null!==h)return{...(0,E.O)(e,"room"),...h,as:"pen",kind:o,ink:(0,vQ.Z)(o,l.ink)}}return null}let v6=tp.F-.25*tp.c;function v8(e,{room:t,step:r}){if(!(0,uc.U)(e,t,r))return null;let a=(0,Z.m)(t,r),l=Z.A.indexOf(r),[n,s]=[Z.A[(l+1)%4],Z.A[(l+3)%4]];if(void 0===n||void 0===s)return null;let o=(0,uc.U)(e,a,n)&&!(0,uc.U)(e,a,s)?s:n,i=e=>.5+.26*r[e]+.18*o[e],u=[i(0),v6,i(1)],[f,c]=[.5-r[0]-u[0],.5-r[1]-u[2]];return{room:a,at:u,yaw:Math.atan2(c,f),elevation:-Math.atan2(v6,Math.hypot(f,c))}}function v7({yaw:e,elevation:t},r){let a=1.6*Math.sin(2*Math.PI*r/24);return{yaw:e+.3*(0,F.O)(a,-1,1),elevation:t}}function v9({yaw:e,elevation:t}){let[r,a]=[Math.cos(t),Math.sin(t)],l=gx(Math.PI/2-e);return([e,t,n])=>l([e,t*r+n*a,n*r-t*a])}function we(e,t){let r=v7(e,t),a=v9(r)([0,0,.23*tp.c]),[l,n,s]=(0,ei.Y)(e.at,a);return{...e.room,...r,u:l,v:s,eyeAbove:n,scale:1}}function wt(e){let{least:t,most:r}=gS([e]);return(r[0]-t[0])*(r[2]-t[2])}let wr=[.5,0,.5],wa=(e,t)=>Math.hypot(e[0]-t[0],e[2]-t[2]),wl=([e,,t])=>Math.atan2(e-.5,.5-t);function wn(e,t,r,a=0){let l=Array.from({length:11},(e,t)=>(t+1)/12);for(let n of l.flatMap(t=>l.map(r=>vK(e.quad,t,r))).toSorted((e,t)=>wa(e,r)-wa(t,r))){let r=vY(e,t,n,wl(n)+a);if(null!==r)return r}return null}let ws=(e,{box:t})=>(0,Z.h)(e.room)===(0,Z.h)(t.room)?t:vX(e,uf(e.room.n).decor);async function wo(e){let t=(0,el.R)((0,ea.k)(e.seed)),r=(0,gp.f)(e.seed),a={...(0,E.O)(m3.n,"sold"),viewer:null},l=async(n,s)=>{let o=await (0,A.T)(e,n),[i]=n.flatMap(e=>{let t=o(e);return null===t?[]:[(0,A.i)(e,t)]});if(void 0===i)throw Error("No room of the world has a place for a gift");let u=[...(0,uc.W)(t,i)].flat(),f=await (0,A.T)(e,[...n,...u]),c=(0,n_._)(f),h=u.filter(e=>null===(0,n_.u)(t,a,e,c)).map(e=>(0,gh.C)(t,r,e,f(e))),d=s??function(e){for(let t of e){let{room:e}=t;for(let r of vZ(v_(t,uf(e.n).decor)).toSorted((e,t)=>wt(t.quad)-wt(e.quad))){let t=wn(r,ry.Z,wr);if(null!==t)return{room:e,...t,as:"matchbox",matches:1,isWelcome:!0}}}return null}(h),m=d&&function(e,t){for(let{room:r,tops:a,isUnderBox:l}of e.flatMap(e=>{let r,{room:a}=e,l=ws(e,{box:t}),{decor:n}=uf(a.n);return(r=vQ.k.kind,v_(e,n).filter(({thing:e})=>v1[e]?.kinds.includes(r)??!1).map(e=>vV(e,v0).map(e=>v5(l,e)))).map(e=>({room:a,tops:e,isUnderBox:l===t&&e.some(({quad:e})=>vU(e,t.at))}))}).toSorted((e,t)=>Number(e.isUnderBox)-Number(t.isUnderBox)))for(let e of a){let a=l?function({quad:e},t){let[r,a,l]=vK(e,.5,.5);return[2*r-t[0],a,2*l-t[2]]}(e,t.at):wr,n=wn(e,a7.x[vQ.k.kind],a,.5);if(null!==n)return{room:r,...n,as:"pen",...vQ.k,isWelcome:!0}}return null}(h,d);return d&&m?{box:d,pen:m}:l(u,d)};return l([{n:1,x:0n,y:0n}],null)}let wi=e=>[...new Set(e.flatMap(({ranges:e})=>e.map(({n:e})=>e)))],wu=[[0,1],[1,1],[1,0],[0,0]],wf=[0,1,2,0,2,3],wc={position:p_("position"),normal:p_("normal"),local:p_("local"),tex:p_("tex"),kind:p_("kind"),seed:p_("seed"),flags:p_("flags"),paint:p_("paint"),cell:p_("cell")};function wh(e,t){let r=e.toSorted((e,t)=>e.room.n-t.room.n),a=new ArrayBuffer(r.length*wf.length*pF*4),l=new Float32Array(a),n=new Uint32Array(a),s=[],o=0;for(let e of r){let{corners:r,normal:a,normals:i,printed:u,room:f,surface:c,paint:h}=e,{origin:d,roomSide:m,seed:p,flags:g,cell:v}=t(f),w=sA.indexOf(c),b=s.at(-1),{n:x}=f;for(let e of(b?.n===x?b.count+=wf.length:s.push({n:x,firstVertex:o/pF,count:wf.length}),wf)){let[t,s,f]=r[e],[c,b,x]=i?.[e]??a,[y,k]=u?.[e]??wu[e];l[o+wc.position]=t,l[o+wc.position+1]=s,l[o+wc.position+2]=f,l[o+wc.normal]=c,l[o+wc.normal+1]=b,l[o+wc.normal+2]=x,l[o+wc.local]=(t-d[0])/m,l[o+wc.local+1]=(s-d[1])/m,l[o+wc.local+2]=(f-d[2])/m,l[o+wc.tex]=y,l[o+wc.tex+1]=k,n[o+wc.kind]=w,n[o+wc.seed]=p,n[o+wc.flags]=g,n[o+wc.paint]=h??0,n[o+wc.cell]=v,o+=pF}}return{data:a,ranges:s}}let wd=[1,2,3,0],wm=[3,0,1,2],wp=e=>[e(0),e(1),e(2),e(3)],wg=(1n<<6n)-1n;e.i(681593);var wv=e.i(399714);function ww(e,t){let r=(4n**BigInt(e.n-1)-1n)/3n;return`${String(r+(0,h0.N)(e))}${String(t).padStart(2,"0")}`}let wb=.003*tp.c,wx=.002*tp.c,wy={wide:1.3*tp.c,long:.85*tp.c,over:.003*tp.c},wk=({corners:e,normal:t,room:r},a,l)=>{let n=(0,th.F)(t,l),[s,o,i,u]=e;return{room:r,normal:t,corners:[(0,ei.Y)(s,n),(0,ei.Y)(o,n),(0,ei.Y)(i,n),(0,ei.Y)(u,n)],surface:"screen",paint:pE[a]}},wM=([e,,t],r)=>[e,r,t];async function wS(){var e;let t=await wo(T.H);return e=(0,Z.h)(t.box.room),az.set(e,aE),t}let wO=null,wR=async()=>wO??=wS();var wL=e.i(137908);let wA=[42,470];function wT(e,t,r,a=256){let l=new OffscreenCanvas(512,a),n=l.getContext("2d");if(null===n)throw Error("No 2D canvas to draw a board on");let s=(e,t,r,a,l)=>{n.fillStyle=(0,sL.f)(e),n.fillRect(t,r,a,l)};s(r,0,0,512,a),s(t,14,14,484,a-28);let o=(0,aM.P)(e),i=(e,t,r,l,s,[o,i]=wA)=>{let u=Math.min(r,(i-o)/t);(0,h7.D)(n,e,{leftPixel:(o+i-t*u)/2,baseline:a*s+u/2,pixelsPerUnit:u,nibPixels:u*h7.k,inkColour:(0,sL.f)(l)})};return{canvas:l,fill:(e,t)=>{s(e,14,14,484,a*t)},block:s,ink:i,write:(e,t,r,a,{lead:l,hand:n,span:s}={})=>{let u=l?.advance??0,f=(0,ak.P)((0,aS.Q)(e,o),1,u),c=void 0===n?f:(0,h9.f)(f,n);i([...l?.lines??[],...c],u+(0,aS.L)(e,o),t,r,a,s)}}}let wE=(0,sL.E)(48,.12,.93),wN=(0,sL.E)(210,.05,.72),wz=(0,sL.E)(205,.22,.48),wI=(0,sL.E)(215,.2,.16),wF=(0,sL.E)(203,.34,.42),w_=(0,sL.E)(42,.26,.8),wG=(0,sL.E)(38,.16,.56),wD={1:[.59],2:[.44,.74]},wj=[186,488];var wP=e.i(268062);let wC=["SOME DOORS ARE","MORE EQUAL","THAN OTHERS"],wW={key:"",boards:[]},wq=420*ci.a.tall/ci.a.wide,wH={light:(0,sL.f)((0,sL.E)(44,.75,.78)),dark:(0,sL.f)((0,sL.E)(36,.65,.36)),under:"rgb(0 0 0 / 28%)"},wB=(0,sL.E)(32,.42,.58),w$=(0,sL.E)(24,.45,.32),wU=(0,sL.E)(20,.25,.12),wK=.286-.011,wY={low:[.014,.062375],high:[.346,.286-.011-.007-.005]},wV=wY.high[0]-wY.low[0],wZ=wY.high[1]-wY.low[1],wX=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r],wQ=e=>1.6/2**(e-1),wJ=e=>2**(e-1)/tp.G,w0=[["M",1],["CM",.01],["MM",.001],["µM",1e-6],["NM",1e-9],["PM",1e-12],["FM",1e-15],["AM",1e-18],["ZM",1e-21],["YM",1e-24]],w1=e=>String(Number(e.toPrecision(2)));function w2(e){let[t,r]=w0.find(([,t])=>e>=.9995*t)??w0.at(-1)??["M",1];return`${w1(e/r)} ${t}`}var w3=aM;let w5=2*Math.PI,w4=(...e)=>(0,ak.k)(e),w6=(...e)=>{let[t]=e;return void 0===t?[]:(0,ak.k)([...e,t])};function w8(e,t,r,a,l,n){let s=Math.max(4,Math.ceil(28*Math.abs(n-l)));return Array.from({length:s+1},(o,i)=>{let u=(l+(n-l)*i/s)*w5;return[e+r*Math.cos(u),t+a*Math.sin(u)]})}let w7=(e,t,r,a=r)=>w8(e,t,r,a,0,1),w9=(e,t,r,a)=>Array.from({length:a},(l,n)=>w8(e,t,r,r,n/a,(n+.5)/a)),be=(e,t,r,a)=>[e+r*Math.cos(a*w5),t+r*Math.sin(a*w5)],bt=(e,t,r,a,l,n=0)=>Array.from({length:l},(s,o)=>{let i=n+o/l;return[be(e,t,r,i),be(e,t,a,i)]}),br=(e,t,r,a,l=0)=>Array.from({length:a+1},(n,s)=>be(e,t,r,l+s/a)),ba=(e,t,r=.012)=>[[e,t],[e,t+r]];function bl(e,t,r,a){let[l,n]=[t[0]-e[0],t[1]-e[1]],s=Math.hypot(l,n)||1,o=Math.ceil(16*r);return Array.from({length:o+1},(t,i)=>{let u=i/o,f=a*Math.sin(u*r*w5);return[e[0]+l*u-n/s*f,e[1]+n*u+l/s*f]})}let bn=(e,t,r,a,l=1)=>Array.from({length:a},(n,s)=>be(e,t,r*((s+.5)/a)**(l/2),.381966*s)),bs=(e,t,r,a,l=w3.O)=>(0,ak.P)((0,aS.Q)(e,l),a,t,r),bo=(e,t,r,a,l)=>Array.from({length:73},(n,s)=>{let o=s/72;return be(e,t,r*(1+l*Math.sin(o*a*w5)),o)}),bi=[w6([0,.2],[.2,.4],[.7,.38],[1,.22],[.8,.02],[.25,0]),...w8(.5,.2,.47,.18,0,1).map((e,t)=>((...e)=>e)(e,w8(.5,.2,.53,.24,0,1)[t]??e)),w7(.55,.2,.12,.07),w7(.66,.26,.03),w4([.42,.34],[.36,.2],[.44,.12]),...bt(.2,.2,.02,.06,6),...bt(.84,.18,.02,.06,6)],bu=[w7(.5,.5,.38),w7(.5,.5,.43),...bt(.5,.5,.45,.5,44),w7(.56,.55,.1),ba(.58,.56)],bf=[w7(.5,.5,.38),...bt(.5,.5,.38,.5,26),w7(.5,.66,.06,.04),w7(.36,.42,.04,.06),w7(.64,.42,.04,.06)],bc=[bo(.5,.5,.46,5,.1),w7(.5,.52,.17),ba(.52,.54),...[.14,.3,.47,.62,.8].flatMap((e,t)=>{let r;return r=1.1+t%3*.25,[((...e)=>e)(be(.5,.5,.46,e),be(.5,.5,r,e+.01)),((...e)=>e)(be(.5,.5,.6*r,e+.006),be(.5,.5,.95*r,e+.06)),((...e)=>e)(be(.5,.5,.75*r,e+.008),be(.5,.5,1.05*r,e-.04))]}),((...e)=>e)([.96,.5],[2.4,.46],[3.6,.56])],bh=[bo(.5,.5,.46,7,.06),w7(.36,.56,.13,.11),w7(.56,.62,.12,.1),w7(.64,.42,.11,.12),((...e)=>e)([.46,.6],[.48,.62]),((...e)=>e)([.62,.53],[.63,.55]),...bn(.5,.5,.4,16).map(([e,t])=>ba(e,t,.008))],bd=[w7(.5,.5,.5),w7(.5,.5,.22),w8(.5,.5,.36,.36,.55,.8),w8(.5,.5,.29,.29,.58,.77)],bm=[w7(.42,.42,.42,.38),w7(.86,.72,.14,.13),w7(.34,.48,.12),w7(.56,.32,.15,.13),w8(.16,.2,.05,.05,0,.5),w8(.5,.74,.05,.05,.5,1)],bp=[w6([0,.18],[0,.36],[1,.36],[1,0],[0,0]),bl([.02,.2],[-1.3,.45],3.5,.06),bl([.02,.16],[-1.4,.1],3.5,.06),bl([.04,.1],[-1.2,-.25],3,.06),bl([.25,.18],[.75,.18],3.5,.07),...[.15,.3,.45,.6,.75,.9].flatMap(e=>[((...e)=>e)([e,.36],[e+.02,.43]),((...e)=>e)([e-.03,0],[e-.05,-.07])])],bg=[bl([-1.25,.3],[2.25,.3],3.5,.26),((...e)=>e)([-1.25,.3],[2.25,.3]),((...e)=>e)([0,.72],[1,.72]),((...e)=>e)([0,.66],[0,.78]),((...e)=>e)([1,.66],[1,.78])],bv=[br(.5,.5,.34,6,1/12),br(.5,.5,.26,6,1/12),...bt(.5,.5,.36,.5,54),...bt(.5,.5,.02,.1,5,.05)],bw=[((...e)=>e)([.3,1],[.42,.9],[.42,.7],[.3,.6],[.18,.7],[.18,.9],[.3,1]),((...e)=>e)([.24,.58],[.36,.58]),((...e)=>e)([.26,.58],[.26,.2],[.34,.2],[.34,.58]),...[.26,.32,.38,.44,.5].map(e=>((...e)=>e)([.26,e],[.34,e])),((...e)=>e)([.2,.2],[.4,.2],[.38,.16],[.22,.16],[.2,.2]),((...e)=>e)([.3,.16],[.3,.1]),((...e)=>e)([.22,.18],[.06,.36],[0,0]),((...e)=>e)([.38,.18],[.54,.36],[.6,0]),((...e)=>e)([.24,.17],[.14,.3],[.12,0]),((...e)=>e)([.36,.17],[.46,.3],[.48,0])],bb=[w7(.5,.5,.38),...bt(.5,.5,.38,.47,28),...Array.from({length:28},(e,t)=>{let r=t/28;return t%3==0?((...e)=>e)(be(.5,.5,.47,r-.008),be(.5,.5,.47,r+.008)):w7(...be(.5,.5,.485,r),.015)}),...bn(.5,.5,.26,8).map(([e,t],r)=>bl([e-.06,t],[e+.06,t+r%2*.04],1.5,.02))],bx=[br(.5,.5,.5,6,1/12),br(.5,.5,.26,3,.25),...[.25,7/12,11/12].flatMap(e=>[((...e)=>e)(be(.5,.5,.26,e),be(.5,.5,.5,e)),((...e)=>e)(be(.5,.5,.26,e),be(.5,.5,.5,e+1/6)),((...e)=>e)(be(.5,.5,.26,e),be(.5,.5,.5,e-1/6))])],by=(e,t)=>{let r=1-2*e-.02;return[w7(.2,1-e,.8*e,e),w4([.05,t+.04],[.07,r],[.33,r],[.35,t+.04]),((...e)=>e)([.12,r-.08],[.13,t]),((...e)=>e)([.28,r-.08],[.27,t]),((...e)=>e)([.13,t],[.14,.01],[.19,.01],[.2,t-.05],[.21,.01],[.26,.01],[.27,t])]},bk=by(.07,.47),bM=by(.12,.36),bS=[w7(.45,.33,.27,.12),w7(.8,.42,.1,.09),((...e)=>e)([.73,.48],[.75,.58],[.8,.51]),((...e)=>e)([.82,.51],[.87,.58],[.88,.47]),w4([.19,.36],[.05,.4],[.02,.58],[.1,.6]),((...e)=>e)([.27,.24],[.26,.02],[.31,.02]),((...e)=>e)([.36,.22],[.36,.02],[.41,.02]),((...e)=>e)([.58,.22],[.58,.02],[.63,.02]),((...e)=>e)([.67,.25],[.68,.02],[.73,.02]),ba(.83,.44),((...e)=>e)([.88,.4],[.98,.43]),((...e)=>e)([.88,.39],[.98,.37])],bO=[w4([.04,.06],[.02,.5],[.7,.62],[.8,.22]),((...e)=>e)([.8,.22],[.99,.12],[.82,.06]),((...e)=>e)([.06,.06],[.84,.06]),...bt(.42,.1,.24,.36,15,.04).slice(0,7),...bt(.42,.1,.33,.46,19,.03).slice(0,9),ba(.86,.17),((...e)=>e)([.25,.06],[.25,.01],[.3,.01]),((...e)=>e)([.65,.06],[.65,.01],[.7,.01])],bR=[w6([.1,.2],[.3,.5],[.7,.47],[1,.18],[.7,.04],[.2,.04]),w7(.72,.43,.09,.1),ba(.86,.25),w4([.12,.16],[-.2,.08],[-.4,.3],[-.7,.2]),((...e)=>e)([.95,.17],[1.08,.24]),((...e)=>e)([.95,.15],[1.09,.13]),((...e)=>e)([.35,.07],[.33,.01],[.4,.01]),((...e)=>e)([.75,.08],[.76,.01],[.83,.01])],bL=[Array.from({length:Math.ceil(24*2.6)+1},(e,t)=>{let r=t/(24*2.6);return be(.42,.34,.27+-.25*r,.6-2.6*r)}),w4([.08,.06],[.6,.02],[.86,.04],[.95,.3]),w4([.95,.3],[.9,.36],[.72,.2],[.68,.22]),((...e)=>e)([.03,.02],[.9,.02]),((...e)=>e)([.92,.32],[.99,.5]),((...e)=>e)([.87,.31],[.88,.5])],bA=[w4([.7,.07],[.12,.07],[.12,.21],[1,.21],[1,0],[0,0],[0,.28],[.8,.28])],bT=[w7(.3,.3,.26,.16),((...e)=>e)([.2,.16],[.2,.44]),((...e)=>e)([.32,.14],[.32,.46]),((...e)=>e)([.44,.17],[.44,.43]),w7(.66,.32,.13),w7(.87,.3,.09,.1),w6([.62,.44],[.5,.74],[.2,.74],[.3,.55]),w6([.68,.45],[.74,.68],[.52,.8],[.56,.6]),((...e)=>e)([.92,.38],[.97,.52],[1,.5]),((...e)=>e)([.6,.21],[.55,.08],[.5,.02]),((...e)=>e)([.68,.19],[.68,.08],[.72,.02]),((...e)=>e)([.76,.22],[.82,.1],[.88,.04]),((...e)=>e)([.04,.3],[0,.29])],bE=(e,t,r)=>((...e)=>e)(e,t,r),bN=[w7(.2,.27,.18,.12),w7(.5,.26,.13,.07),w7(.78,.29,.1,.09),bE([.42,.21],[.3,.14],[.22,0]),bE([.5,.19],[.5,.1],[.46,0]),bE([.58,.21],[.68,.12],[.74,0]),bE([.42,.31],[.3,.44],[.2,.42]),bE([.58,.31],[.66,.46],[.74,.44]),((...e)=>e)([.85,.35],[.93,.47],[1,.42]),((...e)=>e)([.82,.37],[.86,.5],[.93,.5])],bz=[w7(.3,.25,.22,.12),((...e)=>e)([.22,.14],[.22,.36]),((...e)=>e)([.34,.13],[.34,.37]),w7(.6,.3,.13,.12),w7(.82,.3,.09,.1),w7(.85,.33,.05,.06),w6([.62,.4],[.3,.64],[0,.52],[.3,.4]),bE([.54,.2],[.46,.1],[.4,0]),bE([.62,.18],[.64,.08],[.6,0]),bE([.68,.2],[.78,.1],[.84,0]),((...e)=>e)([.9,.36],[.96,.42])],bI=[w6([.15,.32],[.3,.66],[.7,.7],[.92,.46],[.8,.24],[.4,.2]),((...e)=>e)([.36,.26],[.34,.62]),((...e)=>e)([.5,.24],[.5,.66]),((...e)=>e)([.64,.25],[.66,.64]),bE([.42,.24],[.16,.14],[.5,.03]),((...e)=>e)([.5,.03],[.62,0]),bE([.6,.24],[.56,.12],[.7,.04]),bE([.74,.25],[.78,.14],[.9,.08]),ba(.82,.44),((...e)=>e)([.9,.4],[1,.36])],bF=[w6([.04,.32],[.1,.52],[.5,.56],[.86,.52],[.98,.36],[.9,.2],[.5,.16],[.1,.18]),w8(.28,.36,.04,.17,-.25,.25),w8(.5,.36,.04,.19,-.25,.25),w8(.72,.36,.04,.17,-.25,.25),...[.14,.36,.58,.8].flatMap(e=>[w4([e,.2],[e-.02,.03],[e+.1,.03],[e+.1,.19]),((...e)=>e)([e+.02,.05],[e,0]),((...e)=>e)([e+.06,.05],[e+.08,0])]),w7(.975,.35,.025,.04),ba(.9,.42)],b_=[w7(.5,.4,.34,.28),w8(.5,.52,.3,.1,.55,.95),...[.05,.15,.35,.45,.55,.65,.85,.95].map(e=>bE(be(.5,.4,.29,e),be(.5,.4,.42,e+.02),be(.5,.4,.5,e-.02))),((...e)=>e)([.82,.44],[.92,.5]),((...e)=>e)([.82,.36],[.92,.32]),...bt(.5,.4,.3,.36,9,.02).slice(0,4)],bG=[w6([.1,.5],[.05,.9],[.5,1.02],[.9,.9],[.86,.5],[.5,.4]),w6([.14,.32],[.12,.06],[.5,-.02],[.82,.08],[.8,.32]),bl([-.8,.38],[1.7,.38],9,.025),w4([.5,.56],[.44,.8],[.6,.9],[.56,1.1],[.7,1.3])],bD=[((...e)=>e)([.45,0],[.45,.45],[.1,.95]),((...e)=>e)([.55,0],[.55,.45],[.9,.95]),((...e)=>e)([.33,.5],[.02,.9]),((...e)=>e)([.67,.5],[.98,.9]),((...e)=>e)([.45,.4],[.55,.4]),((...e)=>e)([.45,.33],[.55,.33]),((...e)=>e)([.28,.69],[.21,.65]),((...e)=>e)([.72,.69],[.79,.65])],bj=(e,t,r)=>[w6(be(e,t,.25,r),be(e,t,.29,r+.2),be(e,t,.24,r+.42),be(e,t,.3,r+.62),be(e,t,.25,r+.82)),bl(be(e,t,.16,r+.1),be(e,t,.16,r+.4),4,.02),bl(be(e,t,.14,r+.6),be(e,t,.17,r+.9),4,.02),br(e,t,.04,4,r)],bP=[...bj(.29,.71,.1),...bj(.71,.71,.35),...bj(.29,.29,.6),...bj(.71,.29,.85)],bC=1/3.4,bW=(e,t)=>[e,bC*(1+Math.cos((e+t)*w5))],bq=[...[0,.4].map(e=>Array.from({length:129},(t,r)=>bW(r/32-1.5,e))),...Array.from({length:40},(e,t)=>{let r=(t+.5)/10-1.5;return[bW(r,0),bW(r,.4)]})],bH=(e,t,r=.05)=>{let a=Math.hypot(t[0]-e[0],t[1]-e[1])||1,[l,n]=[(t[0]-e[0])/a,(t[1]-e[1])/a];return[[e[0]+l*r,e[1]+n*r],[t[0]-l*r,t[1]-n*r]]},bB=[0,1,2,3,4,5].map(e=>be(.5,.5,.27,e/6)),b$=[...bB.flatMap((e,t)=>{let r=bB[(t+1)%6]??e,a=be(.5,.5,.45,t/6+.02);return[w7(...e,.05),bH(e,r),...1===t?[]:[bH(e,a,.045),w7(...a,.04)]]}),...bs("O",.6,.78,.07)],bU=[w7(.5,.5,.5),br(.5,.5,.17,5,.25),...[0,1,2,3,4].flatMap(e=>{let t=.25+e/5,r=be(.5,.5,.31,t),a=be(.5,.5,.42,t+.055),l=be(.5,.5,.42,t-.055);return[((...e)=>e)(be(.5,.5,.17,t),r),((...e)=>e)(a,r,l),((...e)=>e)(a,be(.5,.5,.42,t+.145)),((...e)=>e)(a,be(.5,.5,.5,t+.07)),((...e)=>e)(l,be(.5,.5,.5,t-.07))]})],bK=[w7(.5,.42,.3),w7(.2,.68,.19),w7(.8,.68,.19),...bs("O",.45,.36,.12),...bs("H",.16,.63,.1),...bs("H",.76,.63,.1)],bY=e=>[w7(.5,.5,.03),...e.flatMap((t,r)=>{let a=.5*(r+1)/e.length-.03;return[w7(.5,.5,a),...Array.from({length:t},(e,r)=>w7(...be(.5,.5,a,.07+r/t),.022))]})],bV=bY([2,4]),bZ=bY([2]),bX=[...bn(.5,.5,.5,260,2.6).map(([e,t])=>ba(e,t,.006)),w7(.5,.5,.012)],bQ=bn(.5,.5,.5,14).map(([e,t])=>ba(e,t,.006)),bJ=[bl([-1.25,.3],[2.25,.3],3.5,.18),bl([-1.25,.3],[2.25,.3],3.5,-.18),((...e)=>e)([0,.66],[1,.66]),((...e)=>e)([0,.6],[0,.72]),((...e)=>e)([1,.6],[1,.72])],b0=(e,t)=>{let r=.5/Math.sqrt(e)/1.05;return bn(.5,.5,.5-r,e).flatMap(([a,l],n)=>{let s=n%Math.max(Math.round(e/t),1)==0;return[w7(a,l,r),...s?[((...e)=>e)([a-r/2,l],[a+r/2,l]),((...e)=>e)([a,l-r/2],[a,l+r/2])]:[]]})},b1=b0(60,24),b2=b0(12,6),b3=b0(4,2),b5=[be(.5,.5,.24,.25),be(.5,.5,.24,7/12),be(.5,.5,.24,11/12)],b4=[...w9(.5,.5,.5,30),...b5.flatMap((e,t)=>{let r=b5[(t+1)%3]??e;return[w7(...e,.07),bl(e,r,5,.03).slice(14,-14)]}),...bs("U",.47,.71,.06),...bs("U",.265,.35,.06),...bs("D",.68,.35,.06)],b6=[ba(.5,.5,.01),...w9(.5,.5,.5,24)],b8=(e,t)=>"function"==typeof e?e(t):e,b7=[.5,.5],b9=[.5,.7];function xe(e){let[t,r,a,l]=(0,ak.a)(b8(e,1));return[a-t,l-r]}let xt=(e,t,r,a,l=b7,n=xe(a))=>({name:e,metres:t,measured:r,sketch:a,focus:l,body:n}),xr=(e,t,r,a)=>({name:e,metres:t,unsizedNote:r,sketch:a,focus:b7,body:b7}),xa=[.5,.4],xl=[1,.6],xn=[xt("A GROWN-UP",1.7,"TALL",bk,[.2,.86]),xt("A TODDLER",.85,"TALL",bM,[.2,.8]),xt("A CAT",.46,"LONG",bS,[.7,.36]),xt("A HEDGEHOG",.22,"LONG",bO,[.6,.25]),xt("A MOUSE",.09,"LONG WITHOUT ITS TAIL",bR,[.6,.25],[1,.5]),xt("A GARDEN SNAIL",.045,"LONG",bL,[.5,.3]),xt("A PAPERCLIP",.03,"LONG",bA,[.5,.14]),xt("A HONEYBEE",.013,"LONG",bT,[.6,.38]),xt("AN ANT",.006,"LONG",bN,[.6,.27]),xt("A FRUIT FLY",.003,"LONG",bz,[.6,.3]),xt("A FLEA",.002,"LONG",bI,[.6,.35]),xt("A WATER BEAR",7e-4,"LONG",bF,[.6,.3]),xt("A DUST MITE",35e-5,"LONG",b_,[.5,.4]),xt("A PARAMECIUM",2e-4,"LONG",bi,[.5,.2]),xt("A HUMAN EGG CELL",1e-4,"ACROSS",bu,b9),xt("A GRAIN OF POLLEN",4e-5,"ACROSS",bf,b9),xt("A NERVE CELL",2e-5,"ACROSS ITS BODY",bc,b7,[1,1]),xt("A WHITE BLOOD CELL",12e-6,"ACROSS",bh,b9),xt("A RED BLOOD CELL",65e-7,"ACROSS",bd,b9),xt("A YEAST CELL",3e-6,"LONG WITH ITS BUD",bm,[.6,.6]),xt("A BACTERIUM",2e-6,"LONG WITHOUT ITS TAILS",bp,[.4,.18],[1,.36]),xt("A WAVE OF RED LIGHT",7e-7,"FROM CREST TO CREST",bg,xa,xl),xt("A GIANT VIRUS",4e-7,"ACROSS",bv,b9),xt("A VIRUS THAT PREYS ON BACTERIA",2e-7,"TALL",bw,[.3,.3]),xt("A FLU VIRUS",1e-7,"ACROSS",bb,b9),xt("A POLIO VIRUS",3e-8,"ACROSS",bx,b9),xt("A RIBOSOME",25e-9,"TALL",bG,[.5,.45],[.9,1]),xt("AN ANTIBODY",12e-9,"TALL",bD,[.5,.62]),xt("A PROTEIN: HAEMOGLOBIN",6e-9,"ACROSS",bP,b9),xt("DNA",34e-10,"TO ONE TURN",bq,[.5,.3],[1,.6]),xt("A MOLECULE OF SUGAR",9e-10,"ACROSS",b$),xt("A CAGE OF 60 CARBON ATOMS",71e-11,"ACROSS",bU,b9),xt("A MOLECULE OF WATER",28e-11,"ACROSS",bK,[.5,.55]),xt("A CARBON ATOM",15e-11,"ACROSS",bV,b9),xt("A HYDROGEN ATOM",106e-12,"ACROSS",bX),xt("A HELIUM ATOM",62e-12,"ACROSS",bZ,[.72,.6]),xr("THE INSIDE OF AN ATOM",2e-11,"NEARLY ALL OF IT IS EMPTY. NOTHING HERE IS YOUR SIZE.",bQ),xt("AN X-RAY",1e-11,"FROM CREST TO CREST",bJ,xa,xl),xt("A WAVE OF LIGHT AS HEAVY AS AN ELECTRON",243e-14,"FROM CREST TO CREST",bJ,xa,xl),xt("A GAMMA RAY",1e-12,"FROM CREST TO CREST",bJ,xa,xl),xt("THE NUCLEUS OF A URANIUM ATOM",15e-15,"ACROSS",b1,b9),xt("THE NUCLEUS OF A CARBON ATOM",55e-16,"ACROSS",b2,b9),xt("THE NUCLEUS OF A HELIUM ATOM",34e-16,"ACROSS",b3,b9),xt("A PROTON",17e-16,"ACROSS",b4,b9),xr("THE INSIDE OF A PROTON",1e-16,"QUARKS COME AND GO. NONE OF THEM HAS A SIZE.",e=>bn(.5,.5,.46,Math.max(3,21-3*(e-52))).flatMap(([t,r],a)=>{let l=be(t,r,.11,.137*a+.21*e);return[w7(t,r,.022),w7(...l,.022),bl([t,r],l,3,.014).slice(9,-9)]})),xt("A QUARK",86e-20,"ACROSS AT THE MOST, IF IT HAS A SIZE",b6,b9),xr("?",1e-19,"NOTHING IS KNOWN TO BE YOUR SIZE.",e=>bs("?",.25,0,1,(0,aM.P)(e)))];function xs(e,t){let r=Math.abs(Math.log(e.metres/wQ(t)));if(void 0===e.measured)return r;let a=e.metres*wJ(t);return r+ +Math.log(Math.max(e.body[0]*a/wV,e.body[1]*a/wZ,1))}function xo(e){let t={cost:1/0,path:[]};for(let r of e)r.cost<t.cost&&(t=r);return t}let xi=function(){let e=xn.map((e,t)=>t),t=e.map(e=>({cost:xs(xn[e]??xr("",1,"",[]),1),path:[e]}));for(let r=2;r<=66;r+=1){let a=t;t=e.map(e=>{let t=xo(a.slice(0,e+1).map((t,r)=>({...t,cost:t.cost+.6*(r===e)}))),l=xn[e];return{cost:t.cost+(void 0===l?0:xs(l,r)),path:[...t.path,e]}})}return xo(t).path}(),xu=e=>(0,sL.E)((0,sL.g)(e),.3,.17),xf=e=>(0,sL.E)((0,sL.g)(e),.14,.46),xc=.36-.028;function xh(e,t,r,a,l="left"){let n=(0,aS.L)(e,t)*r,s=Math.min(1,xc/n);return(0,ak.P)((0,aS.Q)(e,t),r*s,"left"===l?.014:.346-n*s,a)}function xd([e,t],r,a,l){return t-e<=l-a?(a+l)/2-(e+t)/2:Math.min(Math.max((a+l)/2-r,l-t),a-e)}let xm={width:.36,height:.3,hungAt:.27};var xp=e.i(973764);function xg(e,t,r,a,l,n){let{board:s,ink:o,price:i}=gn(e.n,t),{canvas:u,write:f}=wT(e.n,s,o),c=function(e){let t=[];for(let r of e.split(/(?<=-)/)){let e=t.at(-1);void 0===e||e.length+r.length>19?t.push(r):t[t.length-1]=e+r}return t}(r),h=c.length+2,d=Math.min(.265,.84/h),m=u.height*d*.68,p=e=>.5+(e-(h-1)/2)*d;for(let[e,t]of c.entries())f(t,m,i,p(e));return f(a.toUpperCase(),m,o,p(h-2)),f(l,m,i,p(h-1),{lead:n}),u}let xv={signOf:()=>null,lyingIn:()=>null,penIn:()=>null,pinIn:()=>null,settingOf:()=>null},xw=(0,ea.k)(T.H.seed),xb=(0,el.R)(xw),xx=(0,gp.f)(T.H.seed),xy=e=>uf(e).pillar,xk=(e,t)=>wh(e.map(e=>({...e,surface:"paper"})),t),xM=([e,t,r])=>Math.hypot(e-.5,t,r-.5)>=1.5,xS=(e,t)=>new Map(e.flatMap(e=>{let r=t(e);return null===r?[]:[[(0,Z.h)(e.room),r]]}));async function xO(e,t,r,a,l=null,n=!1){var s;let o,i,u,f,c,h,d,m=(0,uc.j)(e,mX,(0,el.I)(xb,n?null:a)),p=null===l?m:function(e,{near:t,above:r,...a}){let l=t.filter(t=>(0,nt.D)(e,t)),n=new Set(l.map(e=>(0,Z.h)((0,uc.m)(e))));return{...a,near:l,above:r.filter(e=>n.has((0,Z.h)(e)))}}(l,m),g=await (0,A.T)(T.H,(0,uc.G)(p)),v=(0,uc.V)(p,g),w=await (0,A.T)(T.H,v.below),b=t=>t.n>e.n?w(t):g(t),x=(0,n_.e)(xb,r,v,b),y=new Map(x.filter(({room:t})=>t.n===e.n).map(({room:e,sign:t})=>[(0,Z.h)(e),t])),k=e=>(0,n_.G)(r,e),M=e=>k((0,Z.h)(e)),S=x.flatMap(({room:t,sign:r})=>(0,n_.E)(r,t,(0,l_.N)(e,t))),O=(o=new Map,i=e=>xb.isRestroom(e)||xx.room.at(e).lamp>=uf(e.n).dark,u=new Map,f=e=>{let t=(0,Z.h)(e),r=u.get(t)??(0,gh.Q)(xb,e);return u.set(t,r),r},t=>{let r=(0,Z.h)(t),a=o.get(r)??(t=>{var r;let a,l,n,s,o,u,{grain:c}=xx.room.at(t);return{...(0,l_.N)(e,t),seed:c,flags:function({closed:e,lampsOn:t,litBeside:r,litAcross:a,waysAcross:[l,n],wallsBeside:[s,o],isRestroom:i},u=0){return(sT(e)|16*!!t|sT(r)<<5|(i?u:sT(a))<<9|sT(l)<<13|sT(n)<<17|sT(s)<<21|sT(o)<<25|0x20000000*!!i)>>>0}((r=xb.isRestroom,a=f(t),l=e=>(0,Z.m)(t,Z.A[e]),n=(e,t)=>!a[e]&&!f(l(e))[t],s=wp(e=>n(e,wd[e])),o=wp(e=>n(wd[e],e)),u=(e,t)=>{let r=l(e);return(0,Z.C)(r.n,r.x,r.y)&&f(r)[t]},{closed:a,lampsOn:i(t),litBeside:wp(e=>!a[e]&&i(l(e))),litAcross:wp(e=>(s[e]||o[e])&&i((0,Z.m)(l(e),Z.A[wd[e]]))),waysAcross:[s,o],wallsBeside:[wp(e=>u(wd[e],e)),wp(e=>u(wm[e],e))],isRestroom:r(t)}),sK(c)),cell:(({x:e,y:t})=>Number(e&wg)|Number(t&wg)<<8)(t)|(({beside:e,across:t})=>sT(e)|sT(t)<<4)(nz(t,k))<<16}})(t);return o.set(r,a),a}),L=e=>xk(e,O),N=[...v.near,...v.below].map(e=>(0,gh.C)(xb,xx,e,b(e))),z=N.map(e=>{var t;let r,a,l;return{setting:e,...(r=v_(e,(t=uf(e.room.n)).decor),{quads:(l=null===(a=function(e,t,r){if(1===e.room.n||e.isRestroom)return null;let{decor:a}=t;if(a.some(({thing:e})=>e in gJ))return null;let l=vX(e,a),n=[l,v4(e,l,t)];return function(e,t,r){let a=(0,J.P)(vI,(0,Q.D)(String(e.grain))).thing.at(t);if(a.extra>=.025)return null;let l={...g6[t],islanded:!1},n=a.item.at({i:0}),s=vN({whose:e,zones:gD(e),taken:r},{made:vF(e,l,n),recipe:l,draw:n},null);return null===s?null:{thing:t,...(0,E.O)(s,"quads")}}(e,"arcade-cabinet",[...r.map(({quads:e})=>gS(e)),...n.flatMap(e=>null===e?[]:[(([e,,t])=>({least:[e-.08,0,t-.08],most:[e+.08,1,t+.08]}))(e.at)])])}(e,t,r))?r:[...r,a]).flatMap(({quads:e})=>e),cabinets:l.filter(({thing:e})=>e in gJ).map((e,t)=>(function({quads:e},t){let[r,a,l,n,s]=e;if(!r||!a||!l||!n||!s)throw Error("A cabinet lacks a face a machine is known by");let{room:o}=r;return{room:o,ordinal:t,glass:r,marquee:a,panel:l,bands:[n,s]}})(e,t))})}}),I=z.flatMap(({setting:t,quads:r})=>(0,gh.n)(r,(0,l_.N)(e,t.room))),D=await wR(),j=xS(N,e=>ws(e,D)),P=xS(N,e=>((e,t,{pen:r})=>(0,Z.h)(e.room)===(0,Z.h)(r.room)?r:v4(e,t,uf(e.room.n)))(e,j.get((0,Z.h)(e.room))??null,D)),C=xS(N,e=>e),W=xS(N,vS),q=(t,r)=>[...t].flatMap(([t,a])=>r.has(t)?[]:(0,gh.n)((e=>{let[t,{room:r}]=[(0,_.H)(e),e];return"pen"===e.as?(0,a8.A)(t,1,r,e):"matchbox"===e.as?(0,ry.F)(t,1,r,aI((0,Z.h)(r))):(0,aj.C)((0,aj.v)(t,1),1,r)})(a),(0,l_.N)(e,a.room)));return{faces:(t,r)=>{var n;return wh((n=[...(0,eJ.A)(xw,e,v,b,t,M,xy,a),...S,...I,...q(j,r.taken),...q(P,r.pens)],null===l?n:n.filter(({corners:e})=>e.some(([e,,t])=>(0,nt.v)(l,e,t)>nY.e+1e-4))),O)},stood:t=>wh([...Map.groupBy(t,({room:e})=>(0,Z.h)(e)).values()].flatMap(t=>void 0===t[0]?[]:(0,gh.n)(t,(0,l_.N)(e,t[0].room))),O),isAfar:({room:t,feet:r})=>{let{origin:a,roomSide:l}=(0,l_.N)(e,t);return xM((0,ei.Y)(a,(0,eu.f)(r,l)))},badges:t=>{let r;return r=t.flatMap(({says:t,face:r})=>{let{room:a}=r,[l]=(0,gh.n)([r],(0,l_.N)(e,a));return void 0===l||xM(l.corners[0])?[]:[{says:t,face:l}]}),[...Map.groupBy(r,({says:e,face:t})=>`badge/${String(t.room.n)}/${e}`)].flatMap(([e,t])=>{let[r]=t;return void 0===r?[]:{id:e,image:()=>(function(e,t){let{canvas:r,fill:a,block:l,write:n}=wT(t,wE,wN,Math.round(512/wL.q));a(wz,.17),l(wF,30,84,140,206),l(w_,68,122,64,78),l(wG,120,122,12,78),l(wG,68,200,64,10),l(w_,46,210,108,64);let s=e.split(" ");for(let[e,t]of(1===s.length?wD[1]:wD[2]).entries())n(s[e]??"",.25*r.height,wI,t,{span:wj});return r})(r.says,r.face.room.n),scenery:L(t.map(({face:e})=>e))}})},boards:[...((e,t,{sold:r},{signs:a,owned:l,called:n},s)=>t.map(({room:t,sign:o})=>{let{kind:i}=o,u=(0,Z.h)(t),f=r.get(u)?.owner??"",c=n.replace("{room}",(0,h0.e)(t)).toUpperCase();return{id:`sign/${u}/${(0,n_.H)(i)?f:i}`,image:(0,n_.H)(i)?()=>xg(t,!0,c,l,(0,d$.f)(f)):()=>xg(t,!1,c,a[i],(0,db.f)((0,h1.u)("room",t.n)),xp.f),scenery:s((0,n_.h)(o,t,(0,l_.N)(e,t)))}}))(e,x,r,t,L),...(c=(0,gd.I)(xb,v,b),[...Map.groupBy(c,({room:e})=>e.n)].map(([t,r])=>({id:`poster/${String(t)}`,image:()=>(function(e){let t=new OffscreenCanvas(1024,Math.round(1024/.36*.3)),r=t.getContext("2d");if(null===r)throw Error("No 2D canvas to paint a poster on");var a=function(e){var t;let r,a,l,n,s=function(e){let t=xn[xi[Math.min(Math.max(e,1),66)-1]??0];if(void 0===t)throw Error(`No poster for floor ${e}`);return t}(e),o=(0,aM.P)(e),[i="",u=""]=function(e,t){var r;let{name:a,metres:l,measured:n,unsizedNote:s}=e;return void 0===n?[a,s??""]:[a,`${w2(l)} ${n}. ${(r=l/wQ(t))>1.25?`${w1(r)} TIMES YOUR SIZE`:r<.8?`${w1(1/r)} TIMES SMALLER THAN YOU`:"YOUR SIZE"}.`]}(s,e),f=[[.014,wK-.007],[.346,wK-.007]];return[{part:"paper",sheetWide:.36,sheetTall:.3,tint:(0,sL.E)((0,sL.g)(e),.16,.9)},{part:"title",strokes:[...xh("ACTUAL SIZE",aM.O,.011,wK),...xh(`YOU: ${w2(wQ(e))}`,aM.O,.011,wK,"right"),f],nibWide:.011*.12,tint:xf(e)},function(e,t){let{low:r,high:a}=wY,l=b8(e.sketch,t),[n,s,o,i]=(0,ak.a)(l),u=Math.min(wV/(o-n),wZ/(i-s)),f=void 0===e.measured?.8*u:e.metres*wJ(t),c=[xd([n*f,o*f],e.focus[0]*f,r[0],a[0]),xd([s*f,i*f],e.focus[1]*f,r[1],a[1])],h=Math.max(o-n,i-s)*f;return{part:"drawing",strokes:function(e,t){let r=[];for(let a of e){let e=[];for(let[l,n]of(r.push(e),a.slice(0,-1).entries())){let s=a[l+1]??n,[o,i]=function(e,t,{low:r,high:a}){let[l,n]=[0,1];for(let s of[0,1]){let o=e[s],i=t[s]-o;if(0===i){if(o<r[s]||o>a[s])return null}else{let[e,t]=[(r[s]-o)/i,(a[s]-o)/i].toSorted((e,t)=>e-t);if((l=Math.max(l,e??0))>(n=Math.min(n,t??1)))return null}}return[l,n]}(n,s,t)??[1,0];(o>0||o>i)&&e.length>0&&(e=[],r.push(e)),o<=i&&(0===e.length&&e.push(wX(n,s,o)),e.push(wX(n,s,i)),i<1&&(e=[],r.push(e)))}}return r.filter(e=>e.length>1)}((0,ak.P)(l,f,...c),wY),nibWide:Math.min(Math.max(h/60,25e-5),.0015),tint:xu(t)}}(s,e),{part:"ruler",strokes:(t=.12/wJ(e),r=10**Math.floor(Math.log10(t)),l=(a=([5,2,1].find(e=>e*r<=1.000001*t)??1)*r)*wJ(e),n=[0,1,2,3,4,5].map(e=>{let t=.014+l*e/5;return[[t,.047375],[t,.047375+(e%5==0?.005:.0025)]]}),[[[.014,.047375],[.014+l,.047375]],...n,...(0,ak.P)((0,aS.Q)(w2(a),aM.O),.007,.014+l+.007,.047375)]),nibWide:84e-5,tint:xf(e)},{part:"caption",strokes:[...xh(i,o,.0085,.014+.0085*1.75),...xh(u,o,.0085,.014)],nibWide:.00102,tint:xu(e)}]}(e),l=1024/.36;let n=0;for(let e of a)"paper"===e.part?(n=e.sheetTall,r.fillStyle=(0,sL.f)(e.tint),r.fillRect(0,0,e.sheetWide*l,e.sheetTall*l)):(0,h7.D)(r,e.strokes,{leftPixel:0,baseline:n*l,pixelsPerUnit:l,nibPixels:e.nibWide*l,inkColour:(0,sL.f)(e.tint)});return t})(t),scenery:xk(r.flatMap(({room:t,mount:r})=>(0,gc.f)(r,xm,t,(0,l_.N)(e,t))),O)}))),...function(e,t,r,a){let l=(0,wP.q)(e,r),[n]=l;if(void 0===n)return[];let{n:s}=n.room;return[{id:`hint/${String(s)}`,image:()=>(function(e){let{board:t,price:r}=gn(e,!1),{canvas:a,write:l}=wT(e,r,t,362);for(let[e,r]of wC.entries())l(r,33,t,.26+.24*e);return a})(s),scenery:a(l.flatMap(e=>(0,wP.G)(e,(0,l_.N)(t,e.room))))}]}(xw,e,v,L)],plaques:(s=(0,gm.T)(xw,v),h=null,t=>{let r,a,l,n,o=Math.floor(t/1e3);return h?.second!==o&&(h={second:o,plaques:(r=1e3*o,n=[...l=Map.groupBy(a=s.flatMap(e=>{let t,a,l=(0,nt.U)(e,r,xw);if(null===l)return[];let{until:n}=l;return[{plaque:e,when:null===n?"BACK SHORTLY":`BACK IN ${a=Math.floor((t=Math.max(0,Math.ceil((n-r)/1e3)))/60),`${String(a)}:${String(t%60).padStart(2,"0")}`}`,...(0,gm.Q)(e)}]}),({plaque:{n:e,hand:t},when:r})=>`plaque/${String(e)}/${String(t)}/${r}`)].flatMap(([t,r])=>{let[a]=r;if(void 0===a)return[];let{plaque:{n:l,hand:n},when:s}=a;return[{id:t,image:()=>(function(e,t,r){let{canvas:a,write:l}=wT(e,wB,w$,192);return l("CLOSED FOR MAINTENANCE",40,wU,.36,{hand:t}),l(r,46,wU,.7,{hand:t}),a})(l,n,s),scenery:L(r.flatMap(({plank:t})=>(0,gh.n)([t],(0,l_.N)(e,t.room))))}]}),{key:[...l.keys()].join(" "),boards:n,cords:a.flatMap(({cords:e})=>e)})}),h.plaques}),pinned:(d=N.flatMap(({room:t})=>{let r=(0,Z.h)(t),a=W.get(r);return void 0===a?[]:[{room:r,scenery:L(vO(a,t,(0,l_.N)(e,t)))}]}),({drawings:e},t)=>{let r=d.flatMap(({room:r,scenery:a})=>{let l=e.get(r),n=void 0===l?null:t(r,l);return null===n?[]:[{id:`drawing/${r}/${l}`,image:e=>(function(e,t,r){let a=420>>r,l=new OffscreenCanvas(a,wq>>r),n=l.getContext("2d");if(null===n)throw Error("No 2D canvas to pin a drawing on");hL(n,l,e),hG(n,t,l);let[s,o]=[a/2,a*G.g.down],i=a*G.g.radius,u=(e,t,r,a)=>{n.fillStyle=a,n.beginPath(),n.arc(s+e*i,o+t*i,r*i,0,7),n.fill()};return u(.25,.45,1.1,wH.under),u(0,0,1,wH.dark),u(-.12,-.14,.78,wH.light),l})(r,n,e),drawnTo:4,scenery:a}]});return 0===r.length?wW:{key:r.map(({id:e})=>e).join(" "),boards:r}}),leaf:e=>null===a?[]:(0,nY.K)(a,null!==e&&(0,nK.Q)(e,a)?e:{...a,angle:0}),signOf:e=>y.get((0,Z.h)(e))??null,lyingIn:e=>j.get((0,Z.h)(e))??null,penIn:e=>P.get((0,Z.h)(e))??null,pinIn:e=>W.get((0,Z.h)(e))??null,settingOf:e=>C.get((0,Z.h)(e))??null,settings:N,machines:z.flatMap(({setting:t,cabinets:r})=>{let a,l;return a=(0,l_.N)(e,t.room),l=e=>wh((0,gh.n)(e,a),O),r.map(e=>{let{ordinal:r,glass:n,marquee:s,panel:o,bands:i}=e,{origin:u,roomSide:f}=a;return{id:`${(0,Z.h)(t.room)}/${String(r)}`,slot:function({room:e},t){let r=function({n:e,x:t,y:r},a){let[l,n]=t<r?[t,r]:[r,t],s=ww({n:e,x:l,y:n},a);return(0,wv.f)(s).happens("twin",1/24)?s:ww({n:e,x:t,y:r},a)}(e,t),a=(0,wv.f)(r).under("strange"),l=a.share("one"),n=(e.n-1)/(ea.L-1),s=pl(e.n)?(l+a.share("other"))/2*function({x:e,y:t}){let r=Math.max(Number(e),Number(t));return .35+.65*(0,F.Y)(r/12)}(e):.35*l+.65*n;return{number:r,strangeness:(0,F.Y)(s)}}(t,r),built:e,centredAt:(0,ei.Y)(u,(0,th.F)(pw(n),f)),faces:n.normal,glazing:()=>({lit:l([wk(n,"tube",wb),wk(s,"marquee",wb)]),thrown:l([wk(o,"sheen",wx),...(function({room:e,glass:t,panel:r}){if(pb(t))return[];let[a,l]=r.corners,n=(0,th.Z)(wM(t.normal,0)),s=(0,th.Z)(wM((0,ei.T)(l,a),0)),o=wM((0,ei.c)(a,l,.5),wy.over),i=(0,th.F)(s,wy.wide/2),u=(0,ei.Y)(o,(0,th.F)(n,wy.long));return[{room:e,normal:[0,1,0],corners:[(0,ei.T)(u,i),(0,ei.Y)(u,i),(0,ei.Y)(o,i),(0,ei.T)(o,i)]}]})(e).map(e=>wk(e,"pool",0))]),bands:l(i.map(e=>({...wk(e,"marquee",wx),surface:"paper"})))})}})}),cctvs:((e,{sold:t},r)=>r.flatMap(r=>Z.A.flatMap(a=>{let l=(0,Z.m)(r,a),n=t.get((0,Z.h)(l))?.owner;if(void 0===n)return[];let s=(0,R.l)(e,nN(l,e=>t.get(e)?.owner===n)),o=(0,Z.h)(s.room)===(0,Z.h)(l)&&(0,Z.h)((0,Z.m)(l,s.step))===(0,Z.h)(r)?v8(e,s):null;return null===o?[]:[o]})))(xb,r,v.near),rooms:new Map([...v.near,...v.below,...v.above].map(e=>[(0,Z.h)(e),e]))}}async function xR(e){let t=await fetch(`${eg.n}${(0,ci.f)(e)}`).catch(()=>null);return t?.ok!==!0?null:ci.y.nullable().parse(await t.json())}let xL=({onError:e},t)=>(function(e,t,r,{hung:a}={}){let l=new Map;return(n,s)=>{let o=l.get(n),i=o?.pinned===s;if(i&&null!==o.drawing)return o.drawing;let u=a?.get(n);if(void 0!==u)return a?.delete(n),l.set(n,{pinned:s,drawing:u,askAt:1/0}),u;if(i&&r()<o.askAt)return null;let f={pinned:s,drawing:null,askAt:1/0};return l.set(n,f),e(n).then(e=>{f.drawing=e,f.askAt=r()+1e4}).catch(t),null}})(xR,e,()=>performance.now(),t),xA={width:840,height:840*ci.a.tall/ci.a.wide},xT=e=>()=>{let t=new OffscreenCanvas(xA.width,xA.height),r=t.getContext("2d");if(null===r)throw Error("No 2D canvas to draw a sheet on");return e(r,xA),t};var xE=e.i(837727);let xN=({cctvs:e},t)=>e.flatMap(e=>(function(e,t){let{block:r,disc:a}=gW(e.room),l=v9(v7(e,t)),n=t=>(0,ei.Y)(e.at,t),s=[r([0,.04,-.015],[.03,.21,.03],"metal",0xdcdad0),r([0,.23,-.05],[.1,.02,.1],"metal",0xdcdad0)],o=[r([0,-.055,-.12],[.12,.11,.3],"metal",0xdcdad0),r([0,.055,-.14],[.15,.012,.37],"metal",0xdcdad0),r([0,-.048,.18],[.104,.096,.008],"plastic",1316120),a([0,.004,.188],.036,.022,"glass",1316120,{lid:2765896}),r([.036,-.04,.188],[.014,.014,.004],"screen",0xff2a18)];return[...gw(s.flat(),n,e=>e),...gw(o.flat(),e=>n(l(e)),l)]})(e,t)),xz=({boards:e},t,{n:r})=>[...wi([t,...e.map(e=>e.scenery)]),r];function xI(e,t){let r=null,a=!1;return({mesh:l,lenses:n},{clock:s,epochMs:o,among:i,walkers:u,badges:f,...c})=>{let{cords:h,...d}=l.plaques(o),m=l.pinned(c.world,t),p=`${d.key}#${m.key}`;(r?.mesh!==l||r.key!==p)&&(e.uploadBoards([...l.boards,...d.boards,...m.boards]),r={mesh:l,key:p});let{quads:g,heard:v}=function(e,t,{portalNear:r,world:a,offHook:l}){let n=null===l?null:(0,Z.h)(l),s=[],o=[];for(let l of e.settings){let{room:e}=l,i=(0,xE.p)(l,e.n,t,r,a,null!==n&&(0,Z.h)(e)===n);for(let t of(s.push(...i.quads),i.sounds))o.push({...t,room:e})}return s.push(...xN(e,3600*t.hour+t.seconds)),{quads:s,heard:o}}(l,s,c),w=[...i,...g,...h].filter(({room:e})=>n.has(e.n)),b=w.length+u.length>0;return(b||a)&&(e.uploadMoving(l.stood(w),l.stood(u),l.badges(f)),a=b),v}}let xF=({isEast:e,toward:t,...r})=>`${(0,Z.h)(r)}${e?"e":"s"}${String(t)}`;var x_=e.i(758045),xG=e.i(514287),xD=e.i(801236),xj=e.i(38055),xP=e.i(718367);let xC="near",xW=x_.z.string().regex(/^-?\d+$/u),xq=nn.z.object({world:x_.z.string(),reach:xG.z.number().int(),n:xG.z.number().int(),x:xW,y:xW,wall:nn.z.object({x:xW,y:xW,isEast:xD.z.boolean()}).nullable()}),xH=({x:e,y:t})=>({x:String(e),y:String(t)}),xB=null;function x$(t,r,a){let l=`${t} ${(0,xP.v)((0,ea.k)(t))}`,n=new Map,s=new Set,o=xB??=e.r(123567)(Worker,{type:"module"}),{port1:i,port2:u}=new MessageChannel,f=!0,c=(0,xj.L)("cube-portals-near",e=>{e.createObjectStore(xC,{keyPath:["world","reach","n","x","y"]})}).then(e=>(e?.addEventListener("versionchange",()=>{e.close()}),e)),h=async()=>f?c:void 0,d=()=>{f=!1},m=async e=>{let t=await h();if(void 0===t)return;let a=t.transaction(xC,"readonly").objectStore(xC);return(0,xj.r)(a.get((e=>{let{x:t,y:a}=xH(e);return[l,r,e.n,t,a]})(e)))},p=async(e,t)=>{let a=await h();if(void 0===a)return;let n=a.transaction(xC,"readwrite").objectStore(xC),{n:s}=e,o={world:l,reach:r,n:s,...xH(e),wall:null===t?null:(({isEast:e,...t})=>({...xH(t),isEast:e}))(t)};n.put(o),await (0,xj.j)(n.transaction)},g=e=>{a(Error(`portal search: ${e.message}`))};o.addEventListener("error",g),o.postMessage(u,[u]),i.addEventListener("message",e=>{let t=e.data;"failed"in t?a(Error(`portal search: ${t.failed}`)):(n.set((0,Z.h)(t.room),t.wall),p(t.room,t.wall).catch(d))}),i.start();let v=async e=>{let a=await m(e).catch(d);if(void 0===a)return void i.postMessage({room:e,seed:t,reach:r},[]);let{wall:l}=xq.parse(a);n.set((0,Z.h)(e),null===l?null:(({n:e},{x:t,y:r,isEast:a})=>({n:e,x:BigInt(t),y:BigInt(r),isEast:a}))(e,l))};return{near:e=>{let t=(0,Z.h)(e);return n.has(t)||s.has(t)||(s.add(t),v(e).catch(e=>{a((0,lw.a)(e))})),n.get(t)},dispose:()=>{o.removeEventListener("error",g),i.close()}}}let xU={high:1,medium:.75,low:.5},xK={high:"medium",medium:"low",low:"high"},xY="KeyQ";e.i(351558);var xV=e.i(716062);e.i(690356);var xZ=e.i(683042);function xX({viewProjection:e,eye:t,seconds:r,hour:a,width:l,height:n,outside:s,vignette:o,absorbed:i,fire:u,handLight:f}){let c=new Float32Array(40);return c.set(e,0),c.set([...t,1],16),c.set([r,a,l,n],20),null!==s&&c.set([s.exposure,s.eyelids,s.indoors??0],24),c.set([o,i],28),c.set(u,32),null!==f&&c.set([...f.off,f.bright],36),c}function xQ(e,t){let r=e.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),a=e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:r}}]});return{buffer:r,group:a}}let xJ="rgba8unorm";async function x0(e,t){let r=await e.lost;"destroyed"!==r.reason&&t(Error(`WebGPU device lost: ${r.message}`))}function x1(e,t,r){let a=[],l=e=>{for(let{buffer:e}of a)e.destroy();a=e};return{upload:a=>{l(a.flatMap(a=>{let l=pL(e,a.scenery,r);return null===l?[]:[{...l,group:t.groupOf(a)}]})),t.keepOnly(new Set(a.map(({id:e})=>e)))},draw:e=>{for(let t of a)e.setBindGroup(1,t.group),pA(e,t)},dispose:()=>{l([]),t.dispose()}}}let x2=(0,e4.K)("cube/pages/cube/ui/portal-pass",`
struct Doorway {
  viewProjection: mat4x4f,
}

@group(0) @binding(0) var<uniform> doorway: Doorway;
@group(0) @binding(1) var beyond: texture_2d<f32>;

@vertex
fn doorwayVertex(@location(0) corner: vec3f) -> @builtin(position) vec4f {
  return doorway.viewProjection * vec4f(corner, 1.0);
}

struct Laid {
  @location(0) light: vec4f,
  @location(1) mirror: vec4f,
  @location(2) plane: vec4f,
}

@fragment
fn doorwayMain(@builtin(position) at: vec4f) -> Laid {
  return Laid(textureLoad(beyond, vec2i(at.xy), 0), vec4f(0.0), vec4f(0.0));
}
`);function x3(e,{reflection:t,depth:r,clear:[a,l,n],size:s,stamp:o},i){return(0,pY.x)(e,{colorAttachments:t.attachments(s.width,s.height,{r:a,g:l,b:n,a:1e4}),depthStencilAttachment:{view:r.of(s),depthClearValue:0,depthLoadOp:"clear",depthStoreOp:"discard"},...void 0===o?{}:{timestampWrites:o}},i,s)}let x5=(0,e4.K)("cube/pages/cube/ui/underlay",`
struct Underlay {
  viewProjection: mat4x4f,
  /// From clip space back to the frame the mesh is in.
  inverse: mat4x4f,
  /// The eye, and how many metres one unit of the frame is.
  eye: vec4f,
  /// The frame in pixels.
  size: vec4f,
}

@group(0) @binding(0) var<uniform> underlay: Underlay;
@group(0) @binding(1) var outside: texture_2d<f32>;

struct Laid {
  @location(0) light: vec4f,
  @location(1) mirror: vec4f,
  @location(2) plane: vec4f,
  @builtin(frag_depth) depth: f32,
}

@fragment
fn underlayMain(@builtin(position) at: vec4f) -> Laid {
  let seen = textureLoad(outside, vec2i(at.xy), 0);
  let uv = at.xy / underlay.size.xy;
  let sight = sightThrough(underlay.inverse, underlay.eye.xyz, uv);
  let shown = underlay.eye.xyz + sight * (seen.a / underlay.eye.w);
  let clip = underlay.viewProjection * vec4f(shown, 1.0);
  // Where sight ends is the far plane: 0, the clip depth being reversed.
  let near = seen.a < SIGHT && clip.w > 0.0;
  let depth = select(0.0, clamp(clip.z / clip.w, 0.0, 1.0), near);
  return Laid(seen, vec4f(0.0), vec4f(0.0), depth);
}
`,pZ,pV.f);async function x4(e,t,r){var a,l;let n,s,o,i,u,f,c,h,d,m,p,g,v,w,b,x,y,k,M,S,O,R,L,A,T,N,z,I,F,_,G;if(!("gpu"in navigator))return null;let D=await navigator.gpu.requestAdapter();if(null===D)return null;let j=D.features.has("timestamp-query"),P=await D.requestDevice({requiredFeatures:j?["timestamp-query"]:[]});x0(P,r).catch(e=>{r((0,lw.a)(e))});let C=j?(0,sf.F)(P,sc,r):null,W=e.getContext("webgpu");if(null===W)return null;let q=navigator.gpu.getPreferredCanvasFormat();W.configure({device:P,format:q,alphaMode:"opaque"});let H=(n={uniform:P.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}}]}),board:P.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),lens:P.createBindGroupLayout({entries:[{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:4,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]})},s=P.createPipelineLayout({bindGroupLayouts:[n.uniform,n.lens]}),o=P.createPipelineLayout({bindGroupLayouts:[n.uniform]}),i=P.createPipelineLayout({bindGroupLayouts:[n.uniform,n.board]}),u=async e=>P.createRenderPipelineAsync({layout:s,vertex:{module:e,entryPoint:"coverVertex"},fragment:{module:e,entryPoint:"lensFragment",targets:[{format:q}]}}),f=async()=>u(await mF(P,"The outside lens's shader",s8(uf(1),pH,pC,pW.f))),c=null,h=new Map,d=new Map,m=async(e,r)=>{let a=await mF(P,r===e?`Floor ${String(e)}'s shader`:`Floor ${String(e)}'s shader in floor ${String(r)}'s air`,t(e,r)),l=async(e,t,r=p1)=>P.createRenderPipelineAsync({layout:e,vertex:{module:a,entryPoint:"vertexMain",buffers:[pG]},fragment:{module:a,entryPoint:t,targets:r},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:{format:pT.V,depthWriteEnabled:!0,depthCompare:"greater"}}),[n,s,f,c,h]=await Promise.all([l(o,"fragmentMain"),l(o,"walkerFragment",p2),l(i,"badgeFragment",p2),l(i,"boardFragment"),u(a)]),m={faces:n,walkers:s,badges:f,boards:c,lens:h};return d.set(p3(e,r),m),m},{layouts:n,outsideLens:async()=>c??=f(),prepare:async(e,t)=>{await Promise.all(e.map(async e=>{let r=p3(e,t??e),a=h.get(r)??m(e,t??e);return h.set(r,a),a}))},of:(e,t=e)=>{let r=d.get(p3(e,t));if(void 0===r)throw Error(`Floor ${String(e)} is drawn in floor ${String(t)}'s air before it was prepared`);return r}}),{layouts:B,prepare:$,outsideLens:U,of:K}=H,Y=(p=null,g=null,v=async()=>{let[e,t]=await Promise.all([mZ(P,{targets:p1,depthFormat:pT.V}),U()]);p={layers:e,lens:t}},{prepare:async()=>g??=v(),made:()=>{if(null===p)throw Error("The outside is drawn before it was prepared");return p},dispose:()=>{p?.layers.dispose()}}),V=xQ(P,B.uniform),Z=xQ(P,B.uniform),X=P.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),Q=(a=B.board,w=(0,pK.m)(P,xJ),b=P.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8}),()=>{let e=new Map;return{groupOf:t=>{let{id:r}=t,l=e.get(r);if(void 0!==l)return l.group;let n=(({image:e,drawnTo:t=0})=>{let r=e(0),{width:a,height:l}=r,n=P.createTexture({size:[a,l],format:xJ,mipLevelCount:(0,pK.X)(a,l),usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),s=(e,t)=>{P.queue.copyExternalImageToTexture({source:e},{texture:n,mipLevel:t},[e.width,e.height])};s(r,0);let o=P.createCommandEncoder();w(n).fill(o),P.queue.submit([o.finish()]);for(let r=1;r<=t;r+=1)s(e(r),r);return n})(t),s=P.createBindGroup({layout:a,entries:[{binding:0,resource:n.createView()},{binding:1,resource:b}]});return e.set(r,{texture:n,group:s}),s},keepOnly:t=>{for(let[r,{texture:a}]of e)t.has(r)||(a.destroy(),e.delete(r))},dispose:()=>{for(let{texture:t}of e.values())t.destroy();e.clear()}}}),J=()=>{var e;let t,a,l,n,s,o,i,u;return e=function(e,{layouts:t,of:r},a,l){let n=null,s=!1,o=[],i=new Map,u=[],f=(r,{bindings:l})=>{let n=i.get(r);if(void 0!==n)return n;let s=p8(e,m4.q),o=p8(e,p6),u=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),f={picture:s,marquee:o,light:u,group:e.createBindGroup({layout:l,entries:[{binding:0,resource:s.createView()},{binding:1,resource:o.createView()},{binding:2,resource:a},{binding:3,resource:{buffer:u}}]}),printed:e.createBindGroup({layout:t.board,entries:[{binding:0,resource:o.createView()},{binding:1,resource:a}]}),isPainted:!1,isTitled:!1};return i.set(r,f),f},c=(t,{pixels:r,wide:a,tall:l})=>{e.queue.writeTexture({texture:t},r,{bytesPerRow:4*a},[a,l])},h=()=>{for(let e of u)for(let t of[e.lit,e.thrown,e.bands])t?.buffer.destroy();u=[]},d=()=>{if(null===n)return;let{glass:t,thrown:a}=n;h(),u=o.map(({id:l,lit:n,thrown:s,bands:o})=>({id:l,lit:pL(e,n,()=>t),thrown:pL(e,s,()=>a),bands:pL(e,o,e=>r(e).boards)}))},m=async()=>{n=await p4(e,t.uniform),d()},p=(e,{picture:t,marquee:r,light:a})=>{t.destroy(),r.destroy(),a.destroy(),i.delete(e)};return{upload:e=>{o=e;let t=new Set(e.map(({id:e})=>e));for(let[e,r]of i)t.has(e)||p(e,r);d(),0===e.length||s||(s=!0,m().catch(e=>{l((0,lw.a)(e))}))},paint:(t,r)=>{if(null===n)return;let a=f(t,n);c(a.picture,r),e.queue.writeBuffer(a.light,0,Float32Array.from([...function({pixels:e}){let[t,r,a,l]=[0,0,0,0];for(let n=0;n<e.length;n+=244)t+=pR[e[n]??0]??0,r+=pR[e[n+1]??0]??0,a+=pR[e[n+2]??0]??0,l+=1;return 0===l?[0,0,0]:[t/l,r/l,a/l]}(r),1])),a.isPainted=!0},title:(e,t)=>{if(null===n)return;let r=f(e,n);c(r.marquee,t),r.isTitled=!0},isReady:()=>null!==n,isTitled:e=>i.get(e)?.isTitled??!1,draw:(e,t)=>{e.setBindGroup(0,t);let r=u.flatMap(({id:e,...t})=>{let r=i.get(e);return r?.isPainted===!0?[{machine:r,...t}]:[]});for(let{machine:t,lit:a,bands:l}of r)null!==a&&(e.setBindGroup(1,t.group),pA(e,a)),null!==l&&t.isTitled&&(e.setBindGroup(1,t.printed),pA(e,l));for(let{machine:t,thrown:a}of r)null!==a&&(e.setBindGroup(1,t.group),pA(e,a))},dispose:()=>{for(let[e,t]of(h(),i))p(e,t)}}}(P,H,X,r),t=(e,t)=>pL(P,e,e=>K(e)[t]),a=null,l=null,n=null,o=(s=e=>x1(P,Q(),t=>K(t)[e]))("boards"),i=s("boards"),u=s("badges"),{upload:e=>{let r=t(e,"faces");a?.buffer.destroy(),a=r},uploadMoving:(e,r,a)=>{let s=t(e,"faces");l?.buffer.destroy(),l=s,n?.buffer.destroy(),n=t(r,"walkers"),u.upload(a)},uploadBoards:o.upload,uploadHeld:i.upload,glasses:e,isWalked:()=>null!==n,draw:(t,r)=>{t.setBindGroup(0,r),null!==a&&pA(t,a),null!==l&&pA(t,l),o.draw(t),e.draw(t,r),i.draw(t),null!==n&&pA(t,n),u.draw(t)},dispose:()=>{a?.buffer.destroy(),l?.buffer.destroy(),n?.buffer.destroy(),o.dispose(),i.dispose(),u.dispose(),e.dispose()}}},ee=J(),et=(0,xV.f)(P),er=p0(P),ea=p0(P),el=(0,pT.q)(P),en=(0,pT.q)(P),es=(x=P.createShaderModule({code:(0,e4.a)([x5,pW.f])}),y=P.createRenderPipeline({layout:"auto",vertex:{module:x,entryPoint:"coverVertex"},fragment:{module:x,entryPoint:"underlayMain",targets:p1},depthStencil:{format:pT.V,depthWriteEnabled:!0,depthCompare:"always"}}),k=P.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),M=new Map,{draw:(e,t,{viewProjection:r,eye:a},{width:l,height:n})=>{let s=new Float32Array(40);s.set(r,0),s.set((0,dY.T)(r),16),s.set([...a,tp.G],32),s.set([l,n],36),P.queue.writeBuffer(k,0,s),e.setPipeline(y),e.setBindGroup(0,(e=>{let t=M.get(e);if(void 0!==t)return t;M.size>=2&&M.clear();let r=P.createBindGroup({layout:y.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:k}},{binding:1,resource:e}]});return M.set(e,r),r})(t)),e.draw(3)},dispose:()=>{k.destroy(),M.clear()}}),eo=(l=B.uniform,S=p0(P),O=(0,pT.q)(P),R=xQ(P,l),L=P.createShaderModule({code:(0,e4.a)([x2])}),A=P.createRenderPipeline({layout:"auto",vertex:{module:L,entryPoint:"doorwayVertex",buffers:[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]}]},fragment:{module:L,entryPoint:"doorwayMain",targets:p1},primitive:{topology:"triangle-list",cullMode:"none"},depthStencil:{format:pT.V,depthWriteEnabled:!0,depthCompare:"greater"}}),T=P.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),N=P.createBuffer({size:72,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),z=null,I=null,F=null,_=1,G=x1(P,Q(),e=>K(e,_).badges),{upload:(e,t)=>{_=t;let r=null===e?null:pL(P,e,e=>K(e,t).faces);z?.buffer.destroy(),z=r},shoot:(e,t,{uniforms:r,group:a,...l})=>{if(null===z)return null;P.queue.writeBuffer(R.buffer,0,r);let n=pL(P,t.door,e=>K(e).faces);I?.buffer.destroy(),I=n;let s=x3(e,{...l,reflection:S,depth:O},pY.y);return s.setBindGroup(0,R.group),pA(s,z),F?.buffer.destroy(),F=null===t.moving?null:pL(P,t.moving,e=>K(e,_).walkers),G.upload(t.badges),null!==I&&(s.setBindGroup(0,a),pA(s,I)),null!==F&&(s.setBindGroup(0,R.group),pA(s,F),G.draw(s)),s.end(),S.run(e,t.seen,null!==F)},lay:(e,t,r,a)=>{P.queue.writeBuffer(T,0,Float32Array.from(r)),P.queue.writeBuffer(N,0,a),e.setPipeline(A),e.setBindGroup(0,P.createBindGroup({layout:A.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:T}},{binding:1,resource:t}]})),e.setVertexBuffer(0,N),e.draw(6)},dispose:()=>{z?.buffer.destroy(),I?.buffer.destroy(),F?.buffer.destroy(),G.dispose(),S.dispose(),O.dispose(),R.buffer.destroy(),T.destroy(),N.destroy()}}),ei=(0,xZ.f)(P,{unitMetres:tp.G,skyMetres:d0.b,consoleName:l7,drowsiness:1}),eu=l9({build:()=>"a897044d"});return{adapter:`${D.info.vendor} ${D.info.architecture}`.trim(),prepare:$,own:ee,stage:J,uploadBeyond:eo.upload,prepareOutside:Y.prepare,draw:({viewProjection:t,eye:r,clear:a,lens:l,outdoors:n,detail:s,waking:o,through:i,fire:u,seconds:f,hour:c,handLight:h,absorbed:d,stage:m=ee})=>{let p=(0,E.O)(e,"width","height"),g=null===n?null:o?"all":"outside",v=ei.lowPass(p,g),w=v??p,b=e=>v?.shift(e)??e,x="number"==typeof l,y={seconds:f,hour:c,fire:u,handLight:h,absorbed:d,outside:x?null:l};P.queue.writeBuffer(V.buffer,0,xX({...y,...p,viewProjection:t,eye:r,vignette:ei.vignette()}));let k={viewProjection:b(t),eye:r};null!==v&&P.queue.writeBuffer(Z.buffer,0,xX({...y,...v,...k,vignette:0}));let M=(null===v?V:Z).group,S=ei.repeats(),O=C?.stamping()===!0?C:null,R=P.createCommandEncoder(),L=null===n?null:Y.made().layers;if(null!==n){let e=b(n.viewProjection);L?.prepare(R,{...n,viewProjection:e,inverse:(0,dY.T)(e),sun:sJ.K,seconds:f,hour:c,...w},null===v?s:s/v.share)}let A=null===i||null!==v?null:eo.shoot(R,i,{uniforms:xX({...y,...p,...i.seen,vignette:0}),clear:a,size:p,...(0,E.O)(V,"group")}),T=v?.drawing==="outside",N={reflection:er,depth:el,clear:a,size:w};(0,pY.V)(S,e=>{let t=O?.stamp("scene",!0),r=x3(R,{...N,stamp:t},e);L?.behind(r),T||m.draw(r,M),null!==i&&null!==A&&eo.lay(r,A,k.viewProjection,i.opening),L?.over(r),r.end()});let z=(0,pY.V)(S,e=>er.run(R,k,m.isWalked(),O?.stamp("mirrors"),e)),I={viewProjection:t,eye:r},F=null===v?z:ei.resolve(R,z,I,O?.stamp("resolve")),_={reflection:ea,depth:en,size:p},G=T?(0,pY.V)(S,e=>{let t=x3(R,{..._,clear:a},e);return es.draw(t,F,I,p),m.draw(t,V.group),t.end(),ea.run(R,I,m.isWalked(),void 0,e)}):F,D=(0,pY.V)(S,e=>et.run(R,G,p.width,p.height,e)),j=P.createBindGroup({layout:B.lens,entries:[{binding:2,resource:G},{binding:3,resource:D},{binding:4,resource:X}]}),q=W.getCurrentTexture().createView();(0,pY.V)(S,e=>{(0,pU.f)(R,x?K(l).lens:Y.made().lens,[V.group,j],q,{stamp:O?.stamp("lens",!0),scissored:{repeat:e,...p}})}),O?.copy(R,null===v?["resolve"]:[]),P.queue.submit([R.finish()]),O?.read()},drawn:async()=>P.queue.onSubmittedWorkDone(),...(0,sf.m)(C),dispose:()=>{C?.dispose(),Y.dispose(),ee.dispose(),el.dispose(),en.dispose(),er.dispose(),ea.dispose(),es.dispose(),eo.dispose(),ei.dispose(),eu.dispose(),et.dispose(),V.buffer.destroy(),Z.buffer.destroy(),P.destroy()}}}e.i(468685);var x6=e.i(469850);let x8=[{lines:["hello? is mother there?","hello. is this the front desk?","sorry, wrong floor.","sorry. i wanted the other you.","i would like to order a chair, please. a small one.","is the lift working yet?","hello. i am calling about the room.","can you put me through to the top?","i have been waiting on this line for {count} hours.","hello. this is lost and found. we have you.","you do not know me. good.","is this a good time?","hello? can you turn the light down?","do you have a room with a window?","someone left a body at the front desk. is it yours?","hello? hello? no. it is only breathing.","who gave you this phone?","oh. i thought this was the outside.","can you hear me? i cannot hear me.","is it still morning where you are?"]},{lines:["you picked up. nobody picks up.","you took so long.","i thought you would be taller.","i can hear the room you are in.","do not turn around. it is only me.","i am in the next room. say nothing.","i am calling from floor {there}. how is it down there?","you are on floor {here}. i counted.","we met on floor {above}. you do not remember.","i let it ring so you would come closer.","is it still there? behind you?","you left the door open.","put the phone down slowly.","stay on the line. it moves when you stop.","who is that with you?","i can see the light under your door.","you sound smaller.","how tall are you now?","it is you. it is always you.","good. now we both know where you are.","do not say your name. it is listening.","i called every room. you are the last one.","walk to the wall. now knock.","you were asleep when you came in. do you remember?","someone is in your room. do not go back."]},{who:"child",lines:["mother? it is dark here.","i am very small now. come and find me.","i counted to {count}. where are you?","are you hiding too?","can you come and play?","i went down the hole. it was easy.","my room is smaller than your room.","they said not to answer. you answered.","the man with no face is my friend.","did you bring the light?","i found your hand. do you want it back?","i am not allowed to say my name.","it is my turn to hide. do not look.","there is a lady in the wall. she says hello.","i am not crying. it is the other one.","when are you coming home?","the cat told me your name.","i can fit under the door now.","is this the end of the game?","one, two, three. i can see you."]},{who:"woman",lines:["please come home. it is getting small in here.","i kept your room the same.","i only went down one floor.","the baby is asleep. do not wake it.","the water is still running. nobody is in it.","he was here a minute ago.","i hear walking. nobody is walking.","i cannot find the stairs. were there stairs?","it was so big when i came in.","is she with you? she is very small.","i have been calling and calling.","i can hear the baby. it is under the floor.","do not cry. it can hear you when you cry.","i put the light on for you. come up.","tell him i waited."]},{who:"man",lines:["i went down for a minute. that was {count} years ago.","i am the one who cleans the floor below you.","do not send anyone. please send someone.","i had a door. now it is a wall.","there were {count} of us. now there is one.","i have the key. there is no door for it.","tell them i am still on floor {there}.","the ladder is gone. i looked.","i can fix the light. i cannot fix the dark.","who is this? no. who is this?","i am holding the door. i cannot hold it long.","do you have a light? he is cold.","my hands are small. the phone is not.","it is my job to call. it is your job to answer.","i walked for {count} days. it is the same room."]},{lines:["do not take the pill.","take the pill. it is nearly time.","do not light it. it runs.","it stands still until it burns.","it does not like the water. run to the water.","do not go down to floor {below}.","do not answer the next phone.","if it knocks, do not knock back.","if you see yourself, let them go first.","count the doors. now count them again.","never sleep on floor {here}.","do not look at it. it has not seen you.","if the light goes out, stay where you are.","keep one hand on the wall. your hand.","when the door opens, it is not for you.","do not follow the cat.","hold your breath. good. now wait.","if they stand still, walk. if they walk, run."]},{lines:["every floor is half the floor above it. so are you.","there are {count} rooms behind you. there was one.","the rooms were here before the building.","nobody built this. we only clean it.","the walls are thin. everything is thin.","floor {below} is full. please go down.","this floor is not finished. do not look under it.","your room is ready. it is very small.","there is no floor {here}. where are you?","the way up is closed. it was never open.","the building is asleep. walk slowly.","you came in on floor one. nobody goes out on floor one.","it is the same light in every room.","the last floor is the size of a hand."]},{heardFrom:6,lines:["i was you on floor {above}.","we are all using your voice now.","this is the last phone. it is always the last phone.","you have been standing there for {count} years.","there is no one on this line.","it is warm in here. it is not a phone.","you called me.","put it down. put it down. put it down.","the breathing is not me.","when you put this down, i can move.","something is holding the phone for me.","i have your face. do you want it back?","how many hands do you have now?","are you still the one who came in?","you put the phone down a minute ago. who is this?","listen. that is you, on the floor below.","do not wake up. we are still in here.","you are not lost. you are kept.","it is not dark. you have no eyes.","i am so small now that i am everywhere."]}],x7=["{name}?","{name}.","hello? can i talk to {name}, please?","is {name} there? do not say yes.","i am looking for {name}. is this the right room?","can you put {name} on the phone? the other {name}.","listen, {name}. do not say anything.","{name}, do not put the phone down.","do not turn around, {name}.","if you see {name}, do not say hello.","do not let {name} in.","next on the list is {name}. is that right?","one bed. one light. one {name}.","we have a {name} on floor {here}. is that you?","the last name on the wall is {name}. it is still wet.","you do not sound like {name}.","oh. i thought you were {name}.","that is not {name}. {name} is asleep.","are you still {name} down there?","who told you to answer to {name}?","what did you do with {name}?","no, it is only {name}. say nothing.","wait. {name} is on the line. it can hear us.","it picked up. it says it is {name}.","she is talking to {name} now. be quiet.","it can say {name} now. it could not before.","i put {name} on the door so i would remember.","tell {name} i am still waiting.","there is another {name} on this line.","say it back to me. {name}.","good morning, {name}. you are late.","sorry, {name}. it was you or me.","i had a name too, {name}.","we will keep the name, {name}. you can go."],x9=J.F.uniform(0,1);function ye(e){let t=(0,Q.D)(String(Math.abs(Math.trunc(e))));return e=>x9.decode(t(`voice/${e}`))}let yt=(e,t)=>r=>e(`${t}/${r}`),yr=(e,t)=>e[Math.floor(t*e.length)]??e[0],ya=(e,t,r)=>e+Math.floor(r*(t-e+1)),yl=(e,t,r)=>e+(t-e)*r;var yn=e.i(3015),ys=e.i(643182),yo=e.i(280907);let yi={a:"ax",about:"ax b aw1 t",above:"ax b ah1 v",again:"ax g eh1 n",ago:"ax g ow1",ah:"aa1",all:"ao1 l",allowed:"ax l aw1 d",always:"ao1 l w ey z",am:"ae m",and:"ae n d",another:"ax n ah1 dh er",answer:"ae1 n s er",answered:"ae1 n s er d",anyone:"eh1 n iy w ah n",anything:"eh1 n iy th ih ng",are:"aa r",around:"ax r aw1 n d",asleep:"ax s l iy1 p",at:"ae t",attention:"ax t eh1 n sh ax n",baby:"b ey1 b iy",back:"b ae1 k",be:"b iy1",bed:"b eh1 d",been:"b ih1 n",before:"b ih f ao1 r",behind:"b ih hh ay1 n d",below:"b ih l ow1",big:"b ih1 g",body:"b aa1 d iy",both:"b ow1 th",breath:"b r eh1 th",breathing:"b r iy1 dh ih ng",bring:"b r ih1 ng",building:"b ih1 l d ih ng",built:"b ih1 l t",burns:"b er1 n z",call:"k ao1 l",called:"k ao1 l d",calling:"k ao1 l ih ng",came:"k ey1 m",can:"k ae n",cannot:"k ae1 n aa t",carpet:"k aa1 r p ax t",cat:"k ae1 t",chair:"ch eh1 r",chairs:"ch eh1 r z",clean:"k l iy1 n",cleaning:"k l iy1 n ih ng",cleans:"k l iy1 n z",closed:"k l ow1 z d",closer:"k l ow1 s er",closing:"k l ow1 z ih ng",cold:"k ow1 l d",come:"k ah1 m",coming:"k ah1 m ih ng",could:"k uh1 d",count:"k aw1 n t",counted:"k aw1 n t ih d",course:"k ao1 r s",cry:"k r ay1",crying:"k r ay1 ih ng",dark:"d aa1 r k",days:"d ey1 z",deep:"d iy1 p",desk:"d eh1 s k",did:"d ih1 d",do:"d uw1",does:"d ah z",door:"d ao1 r",doors:"d ao1 r z",down:"d aw1 n",easy:"iy1 z iy",eight:"ey1 t",eighteen:"ey t iy1 n",eighty:"ey1 t iy",eleven:"ih l eh1 v ax n",end:"eh1 n d",every:"eh1 v r iy",everyone:"eh1 v r iy w ah n",everything:"eh1 v r iy th ih ng",everywhere:"eh1 v r iy w eh r",eyes:"ay1 z",face:"f ey1 s",feed:"f iy1 d",fifteen:"f ih f t iy1 n",fifty:"f ih1 f t iy",find:"f ay1 n d",fine:"f ay1 n",finished:"f ih1 n ih sh t",first:"f er1 s t",fit:"f ih1 t",five:"f ay1 v",fix:"f ih1 k s",floor:"f l ao1 r",follow:"f aa1 l ow",for:"f ao r",forty:"f ao1 r t iy",found:"f aw1 n d",four:"f ao1 r",fourteen:"f ao r t iy1 n",friend:"f r eh1 n d",from:"f r ah m",front:"f r ah1 n t",full:"f uh1 l",game:"g ey1 m",gave:"g ey1 v",getting:"g eh1 t ih ng",go:"g ow1",goes:"g ow1 z",going:"g ow1 ih ng",gone:"g ao1 n",good:"g uh1 d",ha:"hh aa1",had:"hh ae1 d",half:"hh ae1 f",hand:"hh ae1 n d",hands:"hh ae1 n d z",has:"hh ae1 z",hatch:"hh ae1 ch",have:"hh ae1 v",he:"hh iy1",hear:"hh iy1 r",hello:"hh ax l ow1",here:"hh iy1 r",hide:"hh ay1 d",hiding:"hh ay1 d ih ng",him:"hh ih m",hold:"hh ow1 l d",holding:"hh ow1 l d ih ng",hole:"hh ow1 l",home:"hh ow1 m",hours:"aw1 er z",how:"hh aw1",huh:"hh ah1",hup:"hh ah1 p",i:"ay1",if:"ih1 f",in:"ih n",is:"ih z",it:"ih t",job:"jh aa1 b",keep:"k iy1 p",kept:"k eh1 p t",key:"k iy1",knock:"n aa1 k",knocks:"n aa1 k s",know:"n ow1",la:"l aa1",ladder:"l ae1 d er",lady:"l ey1 d iy",last:"l ae1 s t",late:"l ey1 t",left:"l eh1 f t",let:"l eh1 t",lift:"l ih1 f t",light:"l ay1 t",like:"l ay1 k",line:"l ay1 n",list:"l ih1 s t",listen:"l ih1 s ax n",listening:"l ih1 s ax n ih ng",long:"l ao1 ng",loo:"l uw1",look:"l uh1 k",looked:"l uh1 k t",looking:"l uh1 k ih ng",lost:"l ao1 s t",man:"m ae1 n",many:"m eh1 n iy",me:"m iy1",met:"m eh1 t",mind:"m ay1 n d",minute:"m ih1 n ax t",mm:"m m m",more:"m ao1 r",morning:"m ao1 r n ih ng",mother:"m ah1 dh er",move:"m uw1 v",moves:"m uw1 v z",must:"m ah1 s t",my:"m ay",name:"n ey1 m",nearly:"n iy1 r l iy",never:"n eh1 v er",next:"n eh1 k s t",nice:"n ay1 s",nine:"n ay1 n",nineteen:"n ay n t iy1 n",ninety:"n ay1 n t iy",no:"n ow1",nobody:"n ow1 b aa d iy",not:"n aa1 t",nothing:"n ah1 th ih ng",now:"n aw1",of:"ax v",oh:"ow1",okay:"ow k ey1",on:"aa1 n",one:"w ah1 n",only:"ow1 n l iy",oof:"uw1 f",open:"ow1 p ax n",opens:"ow1 p ax n z",or:"ao r",order:"ao1 r d er",other:"ah1 dh er",out:"aw1 t",outside:"aw t s ay1 d",ow:"aw1",owner:"ow1 n er",phone:"f ow1 n",picked:"p ih1 k t",picks:"p ih1 k s",pill:"p ih1 l",play:"p l ey1",please:"p l iy1 z",progress:"p r aa1 g r eh s",put:"p uh1 t",quiet:"k w ay1 ax t",ready:"r eh1 d iy",remember:"r ih m eh1 m b er",right:"r ay1 t",ring:"r ih1 ng",room:"r uw1 m",rooms:"r uw1 m z",run:"r ah1 n",running:"r ah1 n ih ng",runs:"r ah1 n z",said:"s eh1 d",same:"s ey1 m",say:"s ey1",says:"s eh1 z",see:"s iy1",seen:"s iy1 n",send:"s eh1 n d",seriously:"s iy1 r iy ax s l iy",seven:"s eh1 v ax n",seventeen:"s eh v ax n t iy1 n",seventy:"s eh1 v ax n t iy",she:"sh iy1",six:"s ih1 k s",sixteen:"s ih k s t iy1 n",sixty:"s ih1 k s t iy",size:"s ay1 z",sleep:"s l iy1 p",slowly:"s l ow1 l iy",small:"s m ao1 l",smaller:"s m ao1 l er",so:"s ow1",someone:"s ah1 m w ah n",something:"s ah1 m th ih ng",sorry:"s aa1 r iy",sound:"s aw1 n d",staff:"s t ae1 f",stairs:"s t eh1 r z",stand:"s t ae1 n d",standing:"s t ae1 n d ih ng",stands:"s t ae1 n d z",stay:"s t ey1",still:"s t ih1 l",stop:"s t aa1 p",sure:"sh uh1 r",take:"t ey1 k",talk:"t ao1 k",talking:"t ao1 k ih ng",tall:"t ao1 l",taller:"t ao1 l er",tell:"t eh1 l",ten:"t eh1 n",than:"dh ae n",thank:"th ae1 ng k",thanks:"th ae1 ng k s",that:"dh ae1 t",the:"dh ax",them:"dh eh m",there:"dh eh1 r",they:"dh ey1",thin:"th ih1 n",things:"th ih1 ng z",thirteen:"th er t iy1 n",thirty:"th er1 t iy",this:"dh ih1 s",thought:"th ao1 t",three:"th r iy1",through:"th r uw1",time:"t ay1 m",to:"t uw",told:"t ow1 l d",too:"t uw1",took:"t uh1 k",top:"t aa1 p",turn:"t er1 n",twelve:"t w eh1 l v",twenty:"t w eh1 n t iy",two:"t uw1",under:"ah1 n d er",until:"ax n t ih1 l",up:"ah1 p",us:"ah1 s",using:"y uw1 z ih ng",very:"v eh1 r iy",visitors:"v ih1 z ih t er z",voice:"v oy1 s",wait:"w ey1 t",waited:"w ey1 t ih d",waiting:"w ey1 t ih ng",wake:"w ey1 k",walk:"w ao1 k",walked:"w ao1 k t",walking:"w ao1 k ih ng",wall:"w ao1 l",walls:"w ao1 l z",want:"w aa1 n t",wanted:"w aa1 n t ih d",warm:"w ao1 r m",was:"w ah z",water:"w ao1 t er",way:"w ey1",we:"w iy",went:"w eh1 n t",were:"w er",wet:"w eh1 t",what:"w ah1 t",when:"w eh1 n",where:"w eh1 r",who:"hh uw1",why:"w ay1",will:"w ih l",window:"w ih1 n d ow",with:"w ih th",working:"w er1 k ih ng",would:"w uh1 d",wrong:"r ao1 ng",wtf:"w ah1 t dh ax f ah1 k",yeah:"y ae1",years:"y iy1 r z",yes:"y eh1 s",yet:"y eh1 t",you:"y uw1",your:"y ao r",yours:"y ao1 r z",yourself:"y er s eh1 l f",zero:"z iy1 r ow"};function yu(e){let t=yi[e.toLowerCase()];return{spelling:e,sounds:void 0===t?(0,yo.f)(e):t.split(" ").map(e=>{let t=e.endsWith("1"),r=t?e.slice(0,-1):e;if(!(0,yn.u)(r))throw Error(`Not a phone: ${e}`);return t?{phone:r,stress:t}:{phone:r}})}}let yf={b:["b"],d:["d"],f:["f"],g:["g"],k:["k"],l:["l"],m:["m"],n:["n"],p:["p"],r:["r"],s:["s"],t:["t"],v:["v"],z:["z"]},yc={...yf,c:["k"],h:["hh"],j:["jh"],q:["k","w"],w:["w"],x:["z"],y:["y"]},yh=/[ei]/,yd={...yf,c:["k"],q:["k"],x:["k","s"]},ym={a:["ae"],e:["eh"],i:["ih"],o:["aa"],u:["ah"]},yp={ah:["aa"],eh:["eh"],ih:["ih"],oh:["ow"],uh:["ah"],ar:["aa","r"],er:["er"],ir:["er"],or:["ao","r"],ur:["er"],aw:["ao"],ew:["y","uw"],iw:["iy","w"],ow:["aw"],uw:["uw"],ay:["ey"],ey:["ey"],iy:["iy"],oy:["oy"],uy:["ay"]},yg=["ah"],yv={...ys.f,beats:.12},yw={announcement:["attention please","this floor is now closed","please go down to the next floor","you are now smaller","visitors please stay the same size","this lift is out of order","thank you for waiting","will the owner of a small body please come back for it","cleaning in progress","all staff please come to the front desk","there is no floor below this one","the doors are closing","have a nice way down","please do not feed the chairs","the building thanks you"],hello:["hello?","hello? anyone?","is someone there?","hello, hello?","where is everyone?","who left the light on?"]},yb=["zero","one","two","three","four","five","six","seven","eight","nine"],yx={iy:["ih","ey"],ih:["iy","eh"],eh:["ih","ae"],ae:["eh","aa"],aa:["ae","ao"],ao:["aa","ow"],uh:["uw","ah"],uw:["uh","ow"],ah:["aa","ax"],ax:["ah","ih"],er:["ax","ah"],ey:["iy","ay"],ay:["oy","ey"],ow:["uw","aw"],aw:["ow","aa"],oy:["ay","ow"]},yy={p:"b",b:"p",t:"d",d:"t",k:"g",g:"k",s:"sh",sh:"s",z:"zh",zh:"z",f:"th",th:"f",v:"dh",dh:"v",l:"r",r:"l",m:"n",n:"ng",w:"v",ch:"jh",jh:"ch"},yk=(e,t,r)=>e.map(e=>({phone:e,rank:t(`has/${e}`)})).toSorted((e,t)=>e.rank-t.rank).slice(0,r).map(({phone:e})=>e),yM=["first","last","penult"],yS=(e,t)=>e[Math.floor(t*e.length)]??"ax",yO=new Set(["w","y","r","l"]),yR=e=>e,yL=(e,t,r=.08)=>({phone:"hh",beats:e,loud:t,ease:r}),yA=(e,[t,r],a,l={})=>({phone:e,note:t,slide:r,beats:a,...l}),yT=e=>({text:"ugh…",phones:[yA("ah",[2,-2],.5,{ease:.08}),yA("ax",[-2,-7-2*e("depth")],1.1+e("long"),{ease:.25}),yL(1.1,.6,.3)]}),yE=e=>({text:"(sigh)",phones:[yL(.4,.5,.15),yL(1.3+e("long"),.9,.35)]}),yN=()=>({text:"(exhale)",phones:[yL(.7,.5,.2)]}),yz=()=>({text:"hm.",phones:[yL(.12,.5,.03),yA("m",[1,-4],.7,{ease:.1})]}),yI=()=>({text:"hm?",phones:[yA("m",[-1,6],.55,{ease:.06})]}),yF=e=>{let t=ya(2,5,e("count")),r=.3>e("asks"),a=ya(0,3,e("from")),l=Array.from({length:t},(l,n)=>{let s=n===t-1,o=s?r?6:-5:ya(-2,2,e(`turn/${n}`)),i=a;return a+=s?o:Math.round(o/2),[yA("m",[i,i],.14,{loud:.7}),yA("ax",[i,i+o],s?.5:.28,{loud:.6,ease:.04})]}).flat();return{text:`${Array.from({length:t},()=>"hm").join("-")}${r?"?":"…"}`,phones:l}},y_=[yI,e=>{let t=ya(1,2,e("count"));return{text:Array.from({length:t},()=>"heh").join(" "),phones:Array.from({length:t},(e,t)=>[yL(.2,.9,.02),yA("eh",[3-3*t,1-3*t],.22,{loud:.8})]).flat()}},yT,()=>({text:"pff",phones:[{phone:"p"},{phone:"f",beats:1,loud:1.6,ease:.15}]}),e=>({text:"tsk",phones:[{phone:"t"},{phone:"s",beats:.1},{phone:"pau",beats:.4},...yE(e).phones]}),yz,yE,e=>({text:"mm",phones:[yA("m",[-2,-6],.9+e("long"),{loud:.8,ease:.2})]}),yN],yG=[()=>({text:"oof",phones:[yA("uh",[4,-3],.3),{phone:"f",beats:.6,loud:1.4,ease:.1}]}),()=>({text:"hup",phones:[yL(.12,.8,.02),yA("ah",[5,2],.2),{phone:"p"}]}),()=>({text:"mf",phones:[yA("m",[2,-2],.3),{phone:"f",beats:.35,loud:1.3,ease:.06}]}),()=>({text:"ah",phones:[yA("aa",[3,-4],.35,{ease:.05}),yL(.4,.4,.12)]}),yN],yD=[yF,yF,yF,yz,yI,yE],yj=({text:e,phones:t})=>({text:e,phones:t,tune:"flat"}),yP=/^(?<letters>[^!,.?]*)(?<mark>[!,.?]*)$/,yC=e=>e?.word.sounds[0]?.named!==void 0,yW={...ys.f,beats:.35},yq={...ys.f,beats:.08};function yH(e,t){let r=e.map(({word:e,mark:t})=>e.spelling+t).join(" ");return{text:r,phones:e.flatMap((t,r)=>{var a;return[...t.word.sounds,...void 0===(a=e[r+1])?[]:t.rest?[ys.f]:yC(a)?[yW]:yC(t)?[yq]:[]]}),tune:t??(r.endsWith("?")?"rise":"fall")}}let yB=(e,t)=>{let r=function(e){let t,r,a,l,n,s,o,i,u;if(e<=8)return yR;let f=ye(e),c=Math.min(1,(e-8)/12),h=(t=new Map([...yn.b,...yn.c].map(e=>{let t;return[e,(t=yx[e])?f(`drift/${e}`)<c?yr(t,f(`drift/${e}/to`)):e:f(`bend/${e}`)<.45*c?yy[e]??e:e]})),r=e=>t.get(e)??e,e=>{let t=e.sounds.map(e=>({...e,phone:r(e.phone)}));return t.every(({phone:t},r)=>t===e.sounds[r]?.phone)?e:{spelling:(0,yo.Y)(t),sounds:t}});if(e<20)return h;let d=(a=yk(yn.c,f,ya(6,11,f("consonants"))),l=yk(yn.b,f,ya(3,6,f("vowels"))),n=.55+.4*f("onset"),s=.1+.5*f("coda"),o=.4*f("cluster"),i=yr(yM,f("lean")),u=a.filter(e=>yO.has(e)),e=>{let t=e.sounds.filter(({phone:e})=>(0,yn.k)(e)),r=Math.max(1,t.length),c={first:0,last:r-1,penult:Math.max(0,r-2)},h=yt(f,`coin/${e.spelling.toLowerCase()}`),d=Array.from({length:r},(e,r)=>{var f,d;let m,p,{note:g,beats:v}=t[r]??{};return f=yt(h,String(r)),d={phone:yS(l,h(`${r}/v`)),...r===c[i]&&{stress:!0},...void 0!==g&&{note:g},...void 0!==v&&{beats:v}},p=(m=f("onset")<n?yS(a,f("c")):void 0)&&!yO.has(m)&&u.length>0&&f("cluster")<o?yS(u,f("cc")):void 0,[...m?[{phone:m}]:[],...p?[{phone:p}]:[],d,...f("coda")<s?[{phone:yS(a,f("k"))}]:[]]}).flat();return{spelling:(0,yo.Y)(d),sounds:d}}),m=.5+.5*(e-20)/5;return e=>f(`coins/${e.spelling.toLowerCase()}`)<m?d(e):h(e)}(t);return e.map(e=>yC(e)?e:{...e,word:r(e.word)})},y$=(e,t=1,{tune:r,name:a=null}={})=>yH(yB(e.split(/\s+/).filter(Boolean).map(e=>{let t,r,{letters:l=e,mark:n=""}=yP.exec(e)?.groups??{};return{word:"{name}"===l?(r=(t=a??"Nam Namnam").toLowerCase().replace(" ","").match(/[a-z]{1,3}(?=(?:[a-z]{3})*$)/g)??[],{spelling:a??"…",sounds:r.flatMap((e,a)=>{let l,n=a>0&&a===r.length-2;return[...n&&t.includes(" ")?[yv]:[],...(l=0===a||n,(function(e){if(1===e.length){let t=yc[e];if(void 0!==t)return[...t,...yg]}let[t="",r="",a=""]=e.padStart(3),l=ym[r],n=yd[a],s=yp[r+a]??(l&&n&&[...l,...n]),o="c"===t&&yh.test(r)?["s"]:" "===t?[]:yc[t];if(void 0===o||void 0===s)throw Error(`Not a syllable of a name: ${e}`);return[...o,...s]})(e).map(e=>({phone:e,...l&&(0,yn.k)(e)&&{stress:!0}})))]}).map(e=>({...e,named:null===a?"lost":"heard"}))}):yu(l),mark:n,rest:""!==n}}),t),r),yU=e=>(t,r)=>y$(yr(yw[e],r("line")),t),yK=(e,t,r)=>({...e,sounds:e.sounds.map(e=>(0,yn.k)(e.phone)?{...e,note:t,beats:r}:e)}),yY=[0,2,4,7,9,12,14],yV=[[2,1],[1,1,1],[1,2],[3]],yZ=[-2,-1,-1,0,1,1,2],yX={waking:(e,t)=>yj({text:"mmh… ugh…",phones:[yL(.5,.35,.2),yA("m",[-3,-1],.6+.4*t("hum"),{loud:.6,ease:.2}),yA("ax",[-1,-5],.7,{loud:.8,ease:.15}),yA("ah",[-4,-9-2*t("depth")],1.2+t("long"),{ease:.3}),yL(1.3,.5,.35)]}),wonder:(e,t)=>yj(yI()),"first-shrink":(e,t)=>yj({text:"huh? huh?!",phones:[yL(.2,.7,.03),yA("ah",[-1,8],.55),yL(.5,.35,.12),{phone:"pau",beats:.5},yL(.15,.8,.03),yA("ah",[3,13],.65),yL(.6,.4,.15)]}),"second-shrink":(e,t)=>yj(yT(t)),shrink:(e,t)=>{var r;let a,l;return r=t("which"),a=Math.min(4,y_.length),l=Math.round(Math.min(1,Math.max(0,(e-3)/30))*(y_.length-a)),yj((y_[l+Math.floor(r*a)]??y_[0])(t))},landing:(e,t)=>yj(yr(yG,t("which"))(t)),mutter:(e,t)=>yj(yr(yD,t("which"))(t)),announcement:(e,t)=>({...yU("announcement")(e,t),chime:!0}),numbers:function(e,t){return yH(yB(Array.from({length:5},(e,r)=>({word:yu(yr(yb,t(`digit/${r}`))),mark:"",rest:!0})),e),"flat")},hello:yU("hello"),laugh:function(e,t){return yH(Array.from({length:ya(3,6,t("count"))},(e,r)=>({word:yK(yu("ha"),8-2*r+ya(-1,1,t(`step/${r}`)),.35),mark:"",rest:!1})),"flat")},lullaby:function(e,t){let r=[0,1].flatMap(e=>yr(yV,t(`bar/${e}`))),a=ya(2,4,t("from"));return yH(yB(r.map((e,r)=>{let l=yr(yZ,t(`step/${r}`));return a=Math.min(yY.length-1,Math.max(0,a+l)),{word:yK(yu(.6>t(`syllable/${r}`)?"la":"loo"),yY[a]??0,e),mark:"",rest:!1}}),e),"flat")}},yQ=(e,t,r)=>yX[e](t,yt(ye(r),`${t}/${e}`));var yJ=e.i(14648);let y0=[[.083,.34],[.147,.22],[.231,.13]];function y1(e){let t=(0,uO.A)(380,e),r=(0,uO.A)(3200,e),a=[0,0],l=[0,0];return e=>{let n=e;for(let e of[0,1])a[e]=(a[e]??0)+t*(n-(a[e]??0)),n-=a[e]??0,l[e]=(l[e]??0)+r*(n-(l[e]??0)),n=l[e]??0;return n}}let y2=[659.3,523.3],y3=["visitor","building","somewhere"],y5=["buzz","whistle","whisper","whistle"],y4=e=>({source:yr(y5,e("source")),hertz:yl(45,420,e("pitch")**2),tract:yl(.6,1.7,e("tract")),tempo:yl(.6,1.2,e("pace")),airy:yl(0,.6,e("breath")),lilt:yl(0,.4,e("lilt")),unsteady:0}),y6={child:{hertz:[265,340],tract:[1.3,1.45]},woman:{hertz:[185,245],tract:[1.13,1.22]},man:{hertz:[88,135],tract:[.92,1.02]}},y8=["child","woman","man"],y7=(e,t,r=yr(y8,t("throat")))=>{let{hertz:a,tract:l}=y6[r],n=t("pitch");return{source:e>=24&&.25>t("whisper")?"whisper":"throat",hertz:yl(a[0],a[1],n),tract:yl(l[0],l[1],n),tempo:yl(.78,1.05,t("pace")),airy:yl(.1,.5,t("breath")),lilt:yl(.5,1,t("lilt")),unsteady:1}};function y9(e,t){let r=t+1e3*y3.indexOf(e),a=ye(r);return{...t>49?y4(a):({visitor:()=>{let e;return{source:"throat",hertz:yl(124,108,e=Math.min(1,(t-1)/39)),tract:1,tempo:yl(1,.82,e),airy:yl(.55,.8,e),lilt:1,unsteady:1}},building:()=>{let e;return{source:"throat",hertz:yl(105,190,e=a("pitch")),tract:yl(.97,1.14,e),tempo:yl(.86,.98,a("pace")),airy:.1,lilt:yl(.45,.8,a("lilt")),unsteady:.3}},somewhere:()=>y7(t,a)})[e](),piped:"building"===e,seed:r}}function ke(e,t,r){let a=yt(ye(t),"caller");return{...e>49?y4(a):y7(e,a,r),piped:!1,seed:t}}let kt=["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],kr=["twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"],ka=(e,t)=>e.map((e,r)=>({item:e,rank:t(`rank/${r}`)})).toSorted((e,t)=>e.rank-t.rank).map(({item:e})=>e);function kl({n:e,there:t,dice:r,name:a}){let l={here:e,above:Math.max(1,e-1),below:e+1,there:t,count:ya(2,99,r("count"))};return e=>y$(e.replaceAll(/{(\w+)}/g,(e,t)=>{let r=l[t];return void 0===r?e:function(e){let[t,r]=[Math.floor(e/10),e%10],a=yb[r]??"";if(0===t)return a;if(1===t)return kt[r]??"";let l=kr[t-2]??"";return 0===r?l:`${l} ${a}`}(r)}),t,{name:a})}let kn=(e,{there:t,seed:r},a=!1)=>[yQ(e,t,r),yQ(e,t,a?r:r+1)],ks=[[54,e=>{let{n:t,there:r,seed:a,dice:l}=e,n=x8.filter(({heardFrom:e=1})=>t>=e),s=l("list")*n.reduce((e,{lines:t})=>e+t.length,0),{who:o,lines:i}=n.find(e=>(s-=e.lines.length)<0)??x8[0],u=kl(e),[f=i[0],...c]=ka(i,l),h=ya(0,2,l("more")),d=10*l("laughs")<1;return{lines:[u(f),...c.slice(0,h).map(e=>u(e)),...d?[yQ("laugh",r,a)]:[]],voice:ke(r,a,o)}}],[20,e=>{let{there:t,seed:r,dice:a}=e,l=kl(e),[n=x7[0],s=n]=ka(x7,a),o=10*a("insists")<3;return{lines:[l(n),...o?[l(s)]:[]],voice:ke(t,r)}}],[6,e=>({lines:kn("numbers",e,!0),voice:ke(e.there,e.seed)})],[5,e=>({lines:kn("laugh",e),voice:ke(e.there,e.seed)})],[6,e=>({lines:kn("lullaby",e),voice:ke(e.there,e.seed,.5>e.dice("sings")?"child":"woman")})],[4,({n:e,seed:t})=>({lines:[yQ("announcement",e,t)],voice:y9("building",e)})],[5,({n:e,seed:t})=>({lines:[yQ("wonder",e,t),yQ("first-shrink",e,t)],voice:y9("visitor",e)})]];var ko=e.i(510669);function ki(e,t){let r=t(),a=t(),l=0;return n=>{for(l+=e*n;l>=1;)l-=1,r=a,a=t();return r+(a-r)*(0,F.j)(0,1,l)}}let ku=[[880,130],[1420,150],[2750,130],[3350,150],[4500,260]],kf=[480,1250];function kc(e){let t=Math.exp(-2*Math.PI*130/e),r=0,a=0;return e=>(a=t*(a+e-r),r=e,a)}let kh=[-12,-7,5,7,12];var kd=e.i(443494),km=e.i(681761);let kp={position:[1,0,-.3],dulledAt:2e4,reverb:0,levels:{call:.5}},kg=()=>{},kv={ringing:()=>null,press:()=>!1,way:()=>null,follow:kg,offHook:()=>null,stop:kg},kw={beings:[],showers:[]},kb={"comes up":{kind:"match-found"},rasps:{kind:"strike",catches:!0},flares:null,"burns down":null,"goes out":{kind:"blow-out"},lands:{kind:"match-found"}},kx=e=>(0,gh.C)(es,xx,e,null),ky=async()=>new Promise(e=>{requestAnimationFrame(()=>{e()})}),kk=e=>async t=>{e(t),await ky(),await ky()};var kM=e.i(262838),kS=e.i(342130);function kO(e,{own:t,shows:r},{rooms:a,settingOf:l,isAfar:n},s,{epochMs:o,portalNear:i}){let u=[],f=[],c=[],h=performance.now(),d=new Map;for(let[t,{to:r,being:a}]of e)void 0===a&&d.set(t,r);for(let m of(null!==t&&d.set(t.id,t.at),e.values())){let{being:e,to:t}=m;if(!a.has(t.room)||!s.has(t.n)||!r(m))continue;let p=e?.back===void 0?null:l(t),g=e?.back===void 0||null===p?null:(0,kS.v)({setting:p,epochNow:o/1e3,portalNear:i},e.back.beat),v={...fQ(m,h,d),poses:g};u.push(...(0,kM.J)(v,o,n(v)));let w=(0,kM.h)(v,o);null!==w&&f.push(w);let b=void 0===e?(0,wL.d)(v,o/1e3):null;null!==b&&c.push(b)}return{quads:u,fires:f,badges:c}}let kR=new Map,kL=e=>{let{u:t,v:r,yaw:a,eyeAbove:l,scale:n}=e;return{room:(0,Z.h)(e),u:t,v:r,yaw:a,eyeAbove:l,scale:n}};function kA(e,t,r){var a;let l="eye"in(a=t)?0:1!==a.n?1:1-Math.min(1,function(e){let t=0,r=0;for(let a=0;a<17;a+=1)for(let l=0;l<13;l+=1){let n=.85*(2*a/16-1),s=.6*(2*l/12-1),o=.5**((n*n+s*s)/.09);r+=o,function(e,t,r){let[a,l,n]=(0,tm.V)(mJ({yaw:e.yaw+t,elevation:e.elevation+r}));if(a<=0)return!1;let[s,o,i]=(0,tm.u)([e.u,e.eyeAbove,e.v]),u=(1-s)/a,f=(i+u*n)*tp.G,c=(o+u*l)*tp.G;return f>e5.w.from&&f<e5.w.to&&c>0&&c<e5.w.height}(e,n,s)&&(t+=o)}return t/r}(a)/.07);return l+(e-l)*Math.exp(-r/(l<e?.5:6))}let kT=(e,{exposure:t,eyelids:r}=p$)=>({exposure:t,eyelids:r,indoors:e}),kE=e=>({room:(0,Z.T)(e),at:[0,0,0],yaw:0});var kN=e.i(595722);function kz({pose:{n:e}},{aim:t,target:r},a){let l=e=>{let t=null!==a&&a.balance<e.price;return{tag:e,why:t?"short":null}};if(null!==r)return l({on:"arson",price:(0,h1.u)("mannequin",e)});if(t?.at==="pin"){let t={on:"pin",price:(0,h1.u)("drawing",e)};return a?.sheets.length===0?{tag:t,why:"no-sheet"}:l(t)}return t?.at==="find"?function(e,t,r){if("haunted-sheet"===e.as){let t=e.as;return r({on:t,price:(0,h1.u)(t,e.room.n)})}if("pen"===e.as)return r({on:!0===e.isWelcome?"first-pen":e.kind,price:(0,h1.u)(...(0,a8.q)(e))});let a=t=>({on:!0===e.isWelcome?"welcome":"matchbox"===e.as?"matchbox":"match",price:(0,h1.u)(...(0,kN.c)(e,t))}),l=null===t?null:(0,kN.J)(t.matchboxes,e);return"string"==typeof l?{tag:a(e.matches),why:l}:r(a(l?.gained??e.matches))}(t.find,a,l):null}let kI=({as:e,room:t})=>`${e}/${(0,Z.h)(t)}`,kF=(e,t)=>"strokes"===e?void 0:t,k_=({n:e,x:t,y:r})=>({n:e,x:t,y:r}),kG=()=>void 0;function kD({canvas:e,unsupported:t,floor:r,nowhere:a,inventory:l,account:n,told:s,controls:o,jotter:i,paused:u,onMenu:f,gone:c,veil:h,...d}){let{offer:m,denials:p,tapped:g}=d,v=(0,O.useRef)(null),[w,b]=(0,O.useState)(null),[x,y]=(0,O.useState)(!1),[k,M]=(0,O.useState)(!1),[_,P]=(0,O.useState)(null),[C,W]=(0,O.useState)(null),[q,B]=(0,O.useState)(!1),[U,K]=(0,O.useState)(null),[Y,J]=(0,O.useState)(null),[ee,et]=(0,O.useState)(null),{isHandsUp:el,out:ef,presses:ed,lower:eg,hooks:eb}=function(){let[e,t]=(0,O.useState)(!1),[r,a]=(0,O.useState)(null),[l,n]=(0,O.useState)(0),[{hooks:s,lower:o}]=(0,O.useState)(()=>{let e=!1;return{hooks:{setHandsUp:t,setBoxOut:a,showBoxes:()=>{n(e=>e+1)},isLowered:()=>e},lower:t=>{e=t}}});return{isHandsUp:e,out:r,presses:l,lower:o,hooks:s}}(),ez=(0,O.useSyncExternalStore)(dz,dI,()=>!1),[eI,ej]=(0,O.useState)(!1),[eP,eC]=(0,O.useState)(!1),eV=(0,O.useRef)(kG),{veiled:eX,isVeiled:e4,isVeiledRef:e6,setDying:e8,cover:e7,lift:e9}=function(e){let[t,r]=(0,O.useState)(dq),a=(0,O.useRef)(null!==t),l=(0,O.useCallback)(t=>{a.current||e.current(),a.current=!0,r(t)},[e]),n=(0,O.useCallback)(()=>{lQ()||(a.current=!0,r(e=>dW(e)?"loading":e))},[]),s=(0,O.useCallback)(async({ready:e})=>{await e(),null===st.E.death()&&(a.current=!1,r(e=>"loading"===e||"dark"===e||"seen"===e?dC[e]:e))},[]);return{veiled:t,isVeiled:!dW(t),setDying:l,cover:n,lift:s,isVeiledRef:a}}(eV),{hold:te,isHeld:tt}=function({paused:e,onMenu:t},r){let a=(0,O.useRef)(!1),l=(0,O.useRef)(e),n=(0,O.useRef)(t);(0,O.useEffect)(()=>{l.current=e,n.current=t});let s=(0,O.useCallback)(e=>{a.current=e},[]),o=(0,O.useCallback)(()=>a.current||l.current||r.current||"idle"!==(0,h$.n)().step.at,[r]);return(0,O.useEffect)(()=>dD(()=>{null!==document.pointerLockElement||o()||n.current()}),[o]),{hold:s,isHeld:o}}({paused:u,onMenu:f},e6),{hasSheet:tr,out:ta,shown:tl,hooks:tn,jot:ts}=function(e,t){let r=((0,st.U)().purse?.sheets??[]).length>0,[a,l]=(0,O.useState)(null),[n,s]=(0,O.useState)("flat"),o=(0,O.useRef)(null),i=(0,O.useCallback)(e=>{o.current=e},[]),[u]=(0,O.useState)(()=>({laid:()=>o.current,setSheetHeld:s,drawnOn:hV,spend:e=>{hU.draw(e,[])}})),f=(0,O.useCallback)((t,r=null)=>{let a=st.E.told().purse?.sheets??[],n=null===t?cp:cg,o=r??n(a,hU.jotted());null!==o&&(hU.raise(o,a),e(!0),l({sheet:o,pinIn:t,isLeaving:!1}),s(e=>"up"===e?"coming":e))},[e]),c=a?.pinIn??null,h=(0,O.useCallback)(e=>{f(c,e)},[f,c]),d=(0,O.useCallback)(()=>{e(!1),l(e=>e&&{...e,isLeaving:!0})},[e]),m=a?.isLeaving===!0&&"up"!==n?null:a;return ne("KeyJ",(0,O.useCallback)(()=>{m?.isLeaving===!1?d():r&&!t()&&f(null)},[m,r,t,f,d])),{hasSheet:r,out:m,shown:{how:n,lay:i,onSwap:h,onClose:d},hooks:u,jot:f}}(te,tt),to=function(e,t){let{purse:r}=(0,st.U)(),[a,l]=(0,O.useState)(!1),[n,s]=(0,O.useState)(null),o=(0,O.useCallback)(()=>{e(!0),l(!0),null!==document.pointerLockElement&&document.exitPointerLock()},[e]),i=(0,O.useCallback)(()=>{e(!1),l(!1)},[e]);(0,O.useEffect)(()=>{let e=e=>{let{code:r,repeat:l,ctrlKey:n,metaKey:s,altKey:u}=e;"KeyI"!==r||l||n||s||u||(a?i():t()||o())};return globalThis.addEventListener("keydown",e),()=>{globalThis.removeEventListener("keydown",e)}},[a,o,i,t]);let u=(0,O.useCallback)(e=>{s({held:e}),o()},[o]),{held:f}=n??{held:r};return{opened:a,held:f,open:o,openWith:u,carry:s,close:i}}(te,tt),{openWith:ti,carry:tu,open:tf,close:tc,opened:td}=to,{held:tg,opened:tv,open:tx,close:ty}=function(e){let t=(0,dF.f)(),[r,a]=(0,O.useState)(!1),l=(0,O.useCallback)(()=>{e(!0),a(!0)},[e]),n=(0,O.useCallback)(()=>{e(!1),a(!1)},[e]);return(0,O.useEffect)(()=>{let e=l9({giveCubles:async(e=d_)=>await st.E.ask({do:"free",count:e})??st.E.purse()?.balance,resetWorld:dG,account:l});return()=>{e.dispose()}},[l]),{held:t,opened:r,open:l,close:n}}(te),tk=tg.identity?.id??null,tM=(0,st.U)(),{altered:tS,purse:tO,gift:tR}=tM,tL=(0,O.useRef)(null),tA=function(e,t,r){let{sold:a}=e,l=(0,O.useRef)({sold:a,viewer:t});return(0,O.useEffect)(()=>{l.current={sold:a,viewer:t},r.current?.refresh()},[e,a,t,r]),(0,O.useCallback)(()=>l.current,[])}(tS,tk,tL),{open:tT,sale:tE}=function(e,t,r){let[a,l]=(0,O.useState)(null),{buy:n,forget:s,...o}=function(e){let{ask:t,...r}=dP(e);return{...r,buy:({room:e,sign:{at:r,facing:a,onPost:l}})=>{t({do:"buy",room:(0,Z.h)(e),mount:{at:r,facing:a,onPost:l}})}}}(t);return{open:(0,O.useCallback)(e=>{r(!0),l(e)},[r]),sale:{...o,offer:null===a?null:function(e,t){let r=(0,Z.h)(e.room);if(!t.sold.has(r))return e;let a=(0,n_.G)(t,r)?"yours":"theirs";return{...e,sign:{...e.sign,kind:a}}}(a,e),onBuy:()=>{null!==a&&n(a)},onClose:()=>{r(!1),l(null),s()}}}}({...(0,E.O)(tS,"sold"),viewer:tk},p,te),{offer:tz,onClose:tI}=tE,{visit:tF,goOn:t_}=function({gone:e}){let[t,r]=(0,O.useState)({start:e,opens:!0}),[a,l]=(0,O.useState)(e);return a!==e&&(l(e),r({start:e,opens:!1})),(0,O.useEffect)(()=>{let e=()=>{r({start:null,opens:!1})};return globalThis.addEventListener("popstate",e),()=>{globalThis.removeEventListener("popstate",e)}},[]),{visit:t,goOn:(0,O.useCallback)(e=>{l2(),r({start:e,opens:!1})},[])}}({gone:c}),{here:tG,...tD}=function(e){let[t]=(0,O.useState)(()=>({passTimes:()=>e.current?.passTimes()??null,timing:t=>{e.current?.timing(t)},here:()=>e.current?.here()??null}));return t}(tL);if(null!==w)throw w;if((0,O.useEffect)(()=>{eV.current=()=>{tI(),ty(),tc(),tl.onClose()}}),(0,O.useEffect)(()=>st.E.attend(),[]),(0,O.useEffect)(()=>{let e=v.current;if(null===e)return;let t=new URLSearchParams(globalThis.location.search),r=!0;return dH(tF,t).then(async a=>{if(!r)return;if(null===a)return void M(!0);let l=function(e,{pose:t,resumable:r,ashore:a,isArrival:l,...n},s,{copy:o,lots:i},u,{setFloor:f,setFailure:c,setMissing:h,setInReach:d,setDoor:m,setWay:p,setPill:g,setMatches:v,setHandsUp:w,setBoxOut:b,showBoxes:x,isLowered:y,openInventory:k,carry:M,setFree:S,open:O,signIn:_,jot:P,offering:C,laid:W,setSheetHeld:q,drawnOn:B,spend:U,...K}){var Y,J,ee,et,el,ef,ed,eg;let eb,ez,eI,ej,eP,eC,eV,eX,e4,e6,e8,e7,e9,te,tt,tr,ta,tl,tn,ts,to,ti,tu,tf,tc,td,tg,tv,tx,ty,tk,tM,tS,tO,tR,tL,tA,tT,tE,tz,tI,tF,t_,tG,tD,tj,tP,tC,tW,tq,tH,tB,tX,t1,t9,re,rt,rr,ra,rl,rs,rM,rS,rO,rR,rA,rT,rE,rF,r_,rD,rP,rC,rW,rq,rH,rB,r$,rU,rK,rY,rV,rZ,rX,rQ,rJ,r0,r1,r2,r3,r5,r4,r6,r8,r7,r9,ae,at,ar,aa,al=s?null:(eb=new Set,ez=new Set,eI=lx,ej=!1,(eP=()=>{let e=lb.f.isOn("run");eI=null===e?lx:{...lx,runsUnheld:e},ej||=null!==e})(),eC=lb.f.subscribe(e=>{"wrote"!==e&&eP()}),eV=0,eX=0,e4=new Set,e6=null,e8=null,e7=null,e9=[],te=null,tt=null,tr=0,ta=0,tl=!1,tn=!1,ts=({pointerType:e})=>{tn="touch"===e},to=t=>{if("touch"!==t.pointerType)return;let{pointerId:r,clientX:a,clientY:l,timeStamp:n}=t,s={id:r,x:a,y:l,landed:n,strayed:0},{left:o,width:i}=e.getBoundingClientRect();if(a<o+i/2){if(null!==te)return;te={...s,dx:0,dy:0}}else{if(null!==tt)return;tt=s}e.setPointerCapture(r)},ti=e=>{let{pointerId:t,clientX:r,clientY:a}=e;te?.id===t?(te.dx=r-te.x,te.dy=a-te.y,te.strayed=Math.max(te.strayed,Math.hypot(te.dx,te.dy))):tt?.id===t&&(tr+=(r-tt.x)*.006,ta-=(a-tt.y)*.006,tt.strayed+=Math.hypot(r-tt.x,a-tt.y),tt.x=r,tt.y=a)},tu=e=>{let{pointerId:t,timeStamp:r,type:a}=e,l=te?.id===t?te:tt?.id===t?tt:null;null===l||("pointerup"===a&&r-l.landed<300&&l.strayed<12&&(tl=!0),l===te?te=null:tt=null)},globalThis.addEventListener("pointerdown",ts,!0),e.addEventListener("pointerdown",to),e.addEventListener("pointermove",ti),e.addEventListener("pointerup",tu),e.addEventListener("pointercancel",tu),tf={read(){let e=null===te?0:Math.hypot(te.dx,te.dy),t=Math.max(56,e),r={walk:null===te?0:-te.dy/t,strafe:null===te?0:te.dx/t,running:e>100,yawBy:tr,elevationBy:ta,use:tl};return tr=0,ta=0,tl=!1,r},touching:()=>tn,dispose(){globalThis.removeEventListener("pointerdown",ts,!0),e.removeEventListener("pointerdown",to),e.removeEventListener("pointermove",ti),e.removeEventListener("pointerup",tu),e.removeEventListener("pointercancel",tu)}},tc=()=>{document.pointerLockElement===e||tf.touching()||Promise.resolve(e.requestPointerLock()).catch(e=>{c((0,lw.a)(e))})},td=t=>{document.pointerLockElement===e&&(eV+=.0025*t.movementX,eX-=.0025*t.movementY)},tg=e=>{var t,r,a;let l,{code:n,key:s,type:o,ctrlKey:i,metaKey:u,repeat:f,target:c,timeStamp:h}=e,d=c instanceof HTMLElement&&(c.isContentEditable||c instanceof HTMLTextAreaElement||c instanceof HTMLSelectElement||c instanceof HTMLInputElement&&!["button","checkbox","radio","range","reset","submit"].includes(c.type))||i||u;if("keydown"===o&&!f&&!d){let e;t=e9,e8=(null===(e=lL.exec(n))||lR.test(t.join(" "))?null:Number(e[1]))??e8,e9=[...e9,n].slice(-6);let r=lO.exec(e9.join(" "));null!==r&&(e7=Number(`${r[1]??""}${r[2]??""}`),e9=[])}if("keydown"!==o||f||d||(e6=(r=s,a=n,l=r.toLowerCase(),(/^[a-z]$/u.test(l)?Object.hasOwn(lM,l)?lM[l]:null:Object.hasOwn(lS,a)?lS[a]:null)??e6)),Object.hasOwn(lk,n)){if(d||C())return;e.preventDefault(),"keydown"!==o||f||e4.add(lk[n]);return}if(lA.has(n)){if("keyup"===o?ez.delete(n):ez.add(n),"keydown"===o&&!f&&!d){let e=function(e,t){let{runsUnheld:r,pressedAt:a}=e;return null!==a&&t-a<=.3?{runsUnheld:!r,pressedAt:null}:{runsUnheld:r,pressedAt:t}}(eI,h/1e3);e.runsUnheld!==eI.runsUnheld&&lb.f.set("run",e.runsUnheld),eI=e,ej=!0}return}!Object.hasOwn(ly,n)||("keyup"===o?eb.delete(n):d||(e.preventDefault(),eb.add(n)))},tv=()=>{eb.clear(),ez.clear()},e.addEventListener("click",tc),document.addEventListener("mousemove",td),globalThis.addEventListener("keydown",tg),globalThis.addEventListener("keyup",tg),globalThis.addEventListener("blur",tv),{read(){let{walk:e,strafe:t,yawBy:r,elevationBy:a,running:l,use:n}=tf.read(),s={...eW,walk:e,strafe:t,yawBy:eV+r,elevationBy:eX+a,running:l||eI.runsUnheld!==ez.size>0,use:e4.has("use")||n,fire:e4.has("fire"),view:e4.has("view"),answer:e6,slot:e8,goTo:e7};for(let e of eb){let{axis:t,sign:r}=ly[e];s[t]+=r}return eV=0,eX=0,e4.clear(),e6=null,e8=null,e7=null,s},shifted:()=>ej,say:e=>{e6=e},press:e=>{e4.add(e)},dispose(){eC(),tf.dispose(),e.removeEventListener("click",tc),document.removeEventListener("mousemove",td),globalThis.removeEventListener("keydown",tg),globalThis.removeEventListener("keyup",tg),globalThis.removeEventListener("blur",tv),document.pointerLockElement===e&&document.exitPointerLock()}}),an=null===al?null:(Y=()=>{let{player:e}=u.told();return null===e?null:(0,d$.f)(e)},ty=function({follow:e,hush:t},r){let a,l,n=function(e){let{add:t,stop:r}=fm(),a=(0,Q.D)("0"),l=new Map,n=new Map,s=(e,r,a)=>{let l=e.get(r);return void 0===l&&(l=a(),e.set(r,l),t(l)),l.render(0)?l:null},o=(e,t)=>{let r=n.get(e)??{said:new Map,heardAt:t};return r.heardAt=t,n.set(e,r),r.said};return{shot:e=>s(l,e,()=>fg(()=>fy[e](a(`bodies/${e}`),32e3))),loop:e=>s(l,e,()=>fk[e](a(`bodies/${e}`),32e3)),step:(e,t,r)=>{let n=`step/${e}/${String(t)}/${String((r%6+6)%6)}`;return s(l,n,()=>{var r;let l;return r=r=>{var l;let s,o,i,u;return s=uA(e,t,l=a(n),r),i=1+.07*(o=um(l+1))(),u=.35+.65*(0,F.Y)(t),uy(Math.max(uL(e),.18),r,(e,t)=>{let r=e-.035,a=uT.reduce((t,a)=>t+uk(a,e,i)+.35*uk(a,r,1.31*i),0),l=.35*o()*ug(e,.004)*Math.min(1,e/5e-4);return .55*(s[t]??0)+u*(a+l)})},{rate:32e3,get samples(){return l??fp},render:e=>(e>0&&(l??=r(32e3)),void 0!==l)}})},scream:(t,r,a)=>{let l=o(t,a);return l.delete(String(r-2)),s(l,String(r),()=>fg(()=>e.scream(t,r)))},relief:(t,r)=>s(o(t,r),"relief",()=>fg(()=>e.relief(t))),forget:e=>{for(let[t,{heardAt:r}]of n)e-r>6e4&&n.delete(t)},stop:r}}(r),s=new Map,o=new Map,i=(a=null,{burn:(t,r)=>{if(null!==a&&a.struckAt!==t&&l(.05),null===t)return;let s=(r-t)/1e3;if(null===a){if(s>=ev.$)return;let r=e(fS);if(null===r)return;a={struckAt:t,source:r,flame:null,ended:!1}}a.source.place({position:[...fM],dulledAt:16e3,reverb:.15,levels:{flame:.13*((0,F.Y)((s-.5)/(1.4-.5))*(.55+(1-.55)*(0,F.Y)((ev.$-s)/3))),end:.3}});let o=n.loop("match"),i=n.shot("burntDown");if(s>=ev.$){if(a.ended||null===i)return;a.ended=!0,a.flame?.(.12),a.source.play("end",i)}else null!==o&&(a.flame??=a.source.play("flame",o,{loop:!0}))},letGo:l=e=>{a?.source.letGo(e),a=null}}),u=(e,t,r,a,[l,n])=>{if(null===a||e.played.has(r))return;e.played.add(r);let s=(n-l)/1e3;s>=(({samples:e,rate:t})=>e.length/t)(a)||e.held.push(e.source.play(t,a,{after:Math.max(0,-s),into:Math.max(0,s)}))},f=(t,r,a)=>{var l;let o,i,f,c,{id:h,gait:d,from:m,being:p}=t,{state:g,since:v}=p,w=`${g}/${String(v)}`,b=s.get(h);if(void 0===b){let t=e(fA);if(null===t)return;b={source:t,state:w,gait:d,played:new Set,held:[],fire:null},s.set(h,b)}if(b.state!==w){for(let e of(b.state=w,b.played.clear(),b.held.splice(0)))e(.07);"lit"!==g&&(b.fire?.(.5),b.fire=null)}b.source.place({...fL(m),levels:fE(t,r)}),((e,t,r)=>{let{seed:a,being:{state:l,since:s}}=t,o=t=>{u(e,"burst",t,n.shot(t),[s,r])};switch(l){case"lit":{o("ignition"),((e,{being:t,seed:r},a)=>{let l=Math.max(0,Math.floor(((a-t.since)/1e3-.3)/2.7)),s={turn:l,late:0===l?0:(0,Q.D)(String(r))(`cry/${String(l)}/late`)/0x100000000},o=Math.floor(t.since/1e3)+l,i=n.scream(r,o,a);if(n.scream(r,o+1,a),null===i)return;let f=t.since+1e3*(({turn:e,late:t},r)=>.3+2.7*e+t*Math.max(0,2.7-r))(s,(({samples:e,rate:t})=>e.length/t)(i));u(e,"voice",`cry/${String(l)}`,i,[f,a])})(e,t,r);let l=n.loop("fire");null!==l&&(e.fire??=fN(e.source,"fire",l,a,r)),n.shot("hiss");return}case"doused":o("hiss"),u(e,"voice","relief",n.relief(a,r),[s+1100,r]),n.shot("stinger");return;case"hunting":return n.shot("stinger");case"lunging":return o("stinger");case"homing":return;default:throw TypeError(`Not a state: ${String(l)}`)}})(b,t,a),l=b,o="lit"===t.being.state?1:.12,i=Math.floor(l.gait),f=Math.floor(t.gait),l.gait=t.gait,c=n.step(t.footing,o,f),f===i||Math.abs(f-i)>2||null===c||l.source.play("steps",c)},c=({id:t,seed:r,from:a,taken:l},s)=>{let i=o.get(t);if(void 0===i){let r=e(fT);if(null===r)return;i={source:r,poured:!1},o.set(t,i)}let u=fR(fO.water,a);if(i.source.place({...fL(a),levels:{tile:l?.4*u:u,body:l?u:0}}),i.poured)return;let f=n.loop("tile"),c=n.loop("body");null!==f&&null!==c&&(i.poured=!0,fN(i.source,"tile",f,r,s),fN(i.source,"body",c,r,s))};return{hear:(e,r)=>{let a=function({beings:e,showers:t}){let r=new Set([...e.filter(e=>Object.values(fE(e)).some(e=>e>0)),...t.filter(({from:e})=>fR(fO.water,e)>0)].toSorted((e,t)=>e.from.sidesOff-t.from.sidesOff).slice(0,16));return{beings:e.filter(e=>r.has(e)),showers:t.filter(e=>r.has(e))}}(e);fz(s,a.beings),fz(o,a.showers),n.forget(r),i.burn(e.struckAt??null,r);let l=function(e){let t=0;for(let r of e)t+=fE(r).voice;return Math.min(1,Math.sqrt(2/Math.max(t,2)))}(a.beings);for(let e of a.beings)f(e,l,r);for(let e of a.showers)c(e,r);t(Math.min(1,...a.beings.filter(({being:{state:e}})=>"hunting"===e||"lunging"===e).map(({from:e})=>(({sidesOff:e,walls:t})=>t>0?1:.3+.7*(0,F.Y)(e/2.2)**1.5)(e))))},dispose:()=>{n.stop(),fz(s,[]),fz(o,[]),i.letGo(.3)}}}(tx=function(){let e,t,r,a,l=1,n=0,s=fm();function o(){if(void 0===e||void 0===t)return;let r=e.place;void 0!==r&&function(e,t){fC(e,t,0);let[r]=t.loops;for(let a of(r?.addEventListener("ended",()=>{t.level.disconnect(),e.sends.disconnect(t.send)}),t.loops))a.stop(e.context.currentTime+1)}(e,r),e.place=function({context:e,master:t,sends:r,toneLeft:a},l){let n=e.sampleRate,s=new GainNode(e,{gain:0});s.connect(t);let o=new ConvolverNode(e,{buffer:fF(e,["left","right"].map(e=>(function(e,t,r){let a=Math.max(.08,e),l=um(t),n=ub(a,r),s=(0,uO.s)("low",r),o=new Float32Array(n),i=0,u=0;for(let e=0;e<n;e+=1){let t=e/n;e%64==0&&(u=800+9e3*Math.exp(-3*t));let r=s(l(),u,.7)*ug(t,1);o[e]=r,i+=r*r}let f=Math.min(n-1,.06*(1+a)*r);for(let e=0;e<6;e+=1){let t=Math.floor(up(l)*f),r=(o[t]??0)+(0>l()?-1:1)/(2+e);i+=r*r-(o[t]??0)**2,o[t]=r}let c=1/Math.sqrt(i);return o.map(e=>e*c)})(l.echo,fD(`echo/${l.echo}/${e}`),n)),n)}),i=new GainNode(e,{gain:2.5});o.connect(i).connect(s),r.connect(o);let u=new GainNode(e,{gain:a});u.connect(s);let f=new GainNode(e,{gain:.5});u.connect(f).connect(o);let c=[fP(e,(0,fI.f)(fj,e,()=>fF(e,[function(e,t){let r=um(e),a=ub(4,t),l=ub(.5,t),n=(0,uO.s)("low",t),s=(0,uO.s)("band",t),o=new Float32Array(a+l);for(let e=0;e<o.length;e+=1){let t=r(),l=1+.25*Math.sin(ud*e/a);o[e]=l*(.5*n(t,900,.6)+.8*s(t,320,.9))}let i=new Float32Array(a);for(let e=0;e<a;e+=1){let t=o[e]??0,r=e/l,n=r<1?Math.sqrt(r)*t+Math.sqrt(1-r)*(o[a+e]??0):t;i[e]=Math.tanh(n)}return i}(fD("air"),e.sampleRate)],e.sampleRate)),.16*l.air,u)];return l.hum>0&&c.push(fP(e,fF(e,[function(e,t,r){if(!(e>0))return new Float32Array(1);let a=um(t),l=Math.max(1,Math.round(2*e)),n=ub(l/e,r),s=Array.from({length:Math.max(1,Math.min(40,Math.floor(5e3/e)))},(t,r)=>{let l=r+1,n=1+4*Math.exp(-(((l*e-2800)/900)**2));return{k:l,level:(1===l?1:(l%2==1?.5:.3)/l**.9)*n*(.4+.6*up(a)),phase:ud*up(a)}}),o=s.reduce((e,{level:t})=>e+t,0),i=Float64Array.from({length:4096},(e,t)=>s.reduce((e,{k:r,level:a,phase:l})=>e+a*Math.sin(r*ud*t/4096+l),0)),u=new Float32Array(n);for(let e=0;e<n;e+=1){let t=l*e/n%1*4096,r=Math.floor(t),a=i[r]??0,s=a+(t-r)*((i[(r+1)%4096]??0)-a),f=1+.06*Math.sin(3*ud*e/n);u[e]=.6/o*f*s}return u}(l.hum,fD(`hum/${l.hum}`),n)],n),.05,u)),{send:o,level:s,tone:u,loops:c}}(e,t),fC(e,e.place,1)}function i(t,r,{loudness:a=1,stereo:l=0,reverb:n=0,spatial:s},o=1,u=0){let f;if(e?.context.state!=="running")return null;let{context:c,master:h,sends:d}=e,m=new AudioBufferSourceNode(c,{buffer:fF(c,[t],r),playbackRate:o});if(void 0===s)f=m.connect(new StereoPannerNode(c,{pan:l}));else{let[e,t,r]=s.position;f=(s.muffled?m.connect(new BiquadFilterNode(c,{type:"lowpass",frequency:1200,Q:-3})):m).connect(new PannerNode(c,{panningModel:"HRTF",rolloffFactor:0,positionX:e,positionY:t,positionZ:r}))}let p=new GainNode(c,{gain:a});f.connect(p).connect(h);let g=new GainNode(c,{gain:a*n});return f.connect(g).connect(d),m.addEventListener("ended",()=>{p.disconnect(),g.disconnect()}),m.start(0,u*o),e=>{let t=c.currentTime;for(let{gain:r}of[p,g])r.setTargetAtTime(0,t,e/6);m.stop(t+e)}}return{isHeard:()=>e?.context.state==="running"&&void 0!==t,follow:t=>{if(e?.context.state!=="running")return null;let{context:r,master:a,sends:l}=e;return fG(r,{out:a,sends:l},t)},speaker(){if(e?.context.state!=="running")return null;let{context:t,master:r}=e;return{context:t,out:r}},outlet(){if(e?.context.state!=="running")return null;let{context:t,master:r,sends:a}=e;return function(e,t){let{gains:r,place:a,letGo:l}=fG(e,t,["heard"]),n=new GainNode(e);for(let e of r.values())n.connect(e);return{context:e,out:n,place:a,letGo:t=>{n.gain.setTargetAtTime(0,e.currentTime,t/6),l(t)}}}(t,{out:r,sends:a})},unlock(){if(void 0===e){if("u"<typeof AudioContext)return;let t=new AudioContext,r=new GainNode(t,{gain:.8});r.connect(new DynamicsCompressorNode(t,{threshold:-14,knee:12,ratio:4,attack:.004,release:.2})).connect(t.destination),e={context:t,master:r,sends:new GainNode(t),toneLeft:1,place:void 0},o()}let{context:t}=e;t.resume().catch(e=>{"closed"!==t.state&&reportError(e)})},setPlace(e,r){let a;l=r;let n=void 0===t||(a=t).hum!==e.hum||a.air!==e.air||a.echo!==e.echo;t=e,n&&o()},cue(r,a=0){if(e?.context.state!=="running"||void 0===t)return null;let s="seed"in r?r.seed:fD(`${r.kind}/${n+=1}`),o=e.context.sampleRate,{playbackRate:u,...f}=function(e,t){if("from"in e){let r="footfall"===e.kind?e.scale:1,a="footfall"===e.kind?e.spatial:void 0,{rightward:l,roomsAway:n}=e.from;return{loudness:(0,F.Y)(e.loud)*Math.sqrt(r)/(1+(n/.6)**2),stereo:l*(0,F.Y)(n/.3),reverb:(0,F.Y)(.35+.5*n),playbackRate:"footfall"===e.kind?(r/t)**-.35:1,...void 0===a?{}:{spatial:a}}}let r=uB.has(e.kind)?Math.min(1,Math.max(.25,t)):1;return{loudness:u$[e.kind]*Math.sqrt(r),stereo:0,reverb:.3,playbackRate:r**-.35}}(r,l);return i(function(e,t,r,a){var l,n,s,o;switch(e.kind){case"step":case"footfall":return function(e,t,r,a){let l=uA(e,t,r,a),n=(0,F.Y)((t-.6)/.4);if(0===n)return l;let s=uA(e,.35*n,r+1,a),o=um(r+2),i=(0,uO.s)("band",a),u=Math.round(.1*a);return uy(uL(e)+.1,a,(e,t)=>{let r=i(o(),1500,.7)*uw((e-.07)/.08);return(l[t]??0)+n*(.6*(s[t-u]??0)+.3*r)})}(e.footing,e.strength,r,a);case"jump":let i,u,f;return i=um(r),u=(0,uO.s)("band",a),f=(0,uO.s)("band",a),uy(.22,a,e=>{let t=e/.22;return 1.2*(u(i(),1700-800*t,1.4)*uw(t/.6))+.8*(f(i(),500+900*t,.8)*uw(t))});case"landing":let c,h,d,m,p;return l=e.speed,h=[uA(t,c=(0,F.Y)(l/1),r,a),uA(t,.85*c,r+1,a)],d=um(r+2),m=(0,uO.s)("band",a),p=Math.round(.028*a),uy(Math.max(uL(t)+.028,.3),a,(e,t)=>{let r=h.reduce((e,r,a)=>e+(r[t-a*p]??0),0),a=c*c*m(d(),1200,1)*uw((e-.03)/.22);return r+c*uk(uN,e)+a});case"pill":let g,v,w,b,x,y;return v=1+.08*(g=um(r))(),w=.07*(1+.2*g()),b=(0,uO.s)("band",a),x=(0,uO.s)("band",a),y=(e,t)=>t*(uz.reduce((t,r)=>t+uk(r,e,v),0)+.5*g()*ug(e,.003)),uy(w+.12,a,e=>.6*b(g(),3400,.8)*uw(e/w)+.5*x(g()*ug(e,.004),420*v,5)+y(e,.6)+y(e-w,1));case"swallow":let k,M,S,O,R,L,A;return M=1+.1*(k=um(r))(),S=.09+.02*k(),O=(0,uO.s)("band",a),R=(0,uO.s)("band",a),L=(0,uO.s)("band",a),A=0,uy(.62,a,e=>{let t=1.5*O(k(),2100*M,4)*ug(e,.012),r=(e-S)/.17,l=M*(230+520*(2*r-1)**2+260*r);return A+=l/a,t+uw(r)**.7*(.9*Math.sin(ud*A)+R(k(),2.2*l,6))+.5*L(k(),1500,1)*uw((e-.34)/.28)});case"rung":return function(e,t,r,a){let{seconds:l,modes:n,rattle:s}=u_[e],{push:o,weight:i,pitch:u}=uG[t],f=um(r),c=u*(1+.05*f()),h=n.map(()=>.55+.45*Math.abs(f())),d=(0,uO.s)("band",a),m=.02+.015*Math.abs(f());return uy(l,a,e=>o*(n.reduce((t,r,a)=>t+(h[a]??1)*uk(r,e,c),0)+.5*f()*ug(e,.006)+s.force*d(f(),s.hz*c,s.resonance)*ug(e-m,s.dies)+uk(i,e)))}(e.ladder,e.limb,r,a);case"splash":let T,E,N,z,I,_,G;return n=e.strength,T=(0,F.Y)(n),E=um(r),N=.45+.75*T,z=Array.from({length:Math.round(4+14*T)},()=>({closes:.03+(N-.12)*up(E)**1.6,hz:(520+2400*up(E)**2)*(1.3-.5*T),force:.12+.3*up(E),dies:.045})),I=(0,uO.s)("low",a),_=(0,uO.s)("band",a),G=(0,uO.s)("high",a),uy(N,a,e=>{let t=e/N,r=2.2*T*I(E(),260-90*T,.9)*ug(e,.07),a=(.5+.9*T)*_(E(),(2600-900*T)*2**(-1.6*t),.6)*uw(.12+.88*t)**.5*ug(e,1.4*N),l=.35*G(E(),4200,.7)*uw((t-.15)/.85),n=0;for(let{closes:t,hz:r,force:a,dies:l}of z){let s=e-t;s<0||s>2*l||(n+=a*Math.sin(r*(1+4*s)*ud*s)*ug(s,l))}return(.3+.7*T)*(r+a+l+n)});case"breath":let D,j,P,C,W;return s=e.effort,D=(0,F.Y)(s),P=(2.6-1.4*D)*(1+.08*(j=um(r))()),C=.12+.5*D,W=(0,uO.s)("band",a),uy(P,a,e=>{let t=e/P,r=uw(t/.42);return C*(.7*r+uw((t-.48)/.52))*3*W(j(),r>0?2300-500*D:1400-400*D,1.1)});case"grunt":let q,H,B,$,U;return H=105*(1+.12*(q=um(r))()),B=.26*(1+.15*q()),$=uE.map(()=>(0,uO.s)("band",a)),U=0,uy(B,a,e=>{let t=e/B,r=(U+=H*(1-.3*t)/a)%1*2-1+.3*q(),l=$.reduce((e,t,a)=>e+t(r,uE[a]??0,5),0);return 1.6*uw(.08+.92*t)**.6*l});case"shrink":let K,Y,V,Z,X;return Y=98*(1+.04*(K=um(r))()),V=(0,uO.s)("band",a),Z=[0,0,0],X=(e,t)=>{let r=(Z[e]??0)+t/a;return Z[e]=r,Math.sin(ud*r)},uy(3,a,e=>{let t=e/3,r=Y*2**t,a=.6+.4*X(2,4+12*t*t),l=X(0,r)+.8*X(1,r*Math.SQRT2*1.01),n=V(K(),400*8**t,4)*t,s=Math.sin(41*ud*e);return uw(t)**.6*(.3*a*l+.9*n+.3*s)});case"matchbox":let Q,J,ee,et;return J=.95+.1*up(Q=um(r)),ee=(0,uO.s)("band",a),et=(0,uO.s)("band",a),uy(.5,a,e=>{let t=(0,F.Y)(e/.34),r=.75+.25*Math.sin(31*ud*e),a=ee(Q(),J*(1300+900*t),.9)*uw(t),l=et(Q()*ug(e-.34,.025),620,1.4),n=0;for(let{at:t,force:r}of uj)for(let a of uD)n+=r*uk(a,e-t,J);return .8*r*a+2*l+.8*n});case"match-found":let er,ea,el;return er=um(r),ea=uP.map(({at:e,force:t})=>({at:e+.012*up(er),tune:1.2+.4*up(er),force:t})),el=(0,uO.s)("band",a),uy(.24,a,e=>{let t=0;for(let{at:r,tune:a,force:l}of ea)for(let n of uD)t+=l*uk(n,e-r,a);return t+.25*el(er(),3e3,.8)*uw(e/.24)});case"cap":let en,es,eo,ei;return es=.92+.16*up(en=um(r)),eo=(0,uO.s)("band",a),ei=(0,uO.s)("band",a),uy(.2,a,e=>1.2*(eo(en(),2700*es,3)*uw(e/.055))+uC.reduce((t,r)=>t+uk(r,e-.055,es),0)+1.6*ei(en()*ug(e-.055,.02),540,1.6));case"sheet":return uq(.5,9,r,a);case"strike":let eu,ef,ec,eh,ed,em,ep,eg;return o=e.catches,ef=1+.12*(eu=um(r))(),ec=(0,uO.s)("band",a),eh=(0,uO.s)("high",a),ed=(0,uO.s)("band",a),em=(0,uO.s)("low",a),ep=[.22,.29].map(e=>e+.03*eu()),eg=0,uy(o?1.5:.42,a,e=>{let t=e/.17,r=.35+.65*(Math.sin(ud*(eg+=(150+420*(0,F.Y)(t))/a))>.2),l=2.2*ec(eu(),ef*(2600+2400*(0,F.Y)(t)),1.4)*r*uw(.06+.94*t)**.5;if(!o){let t=ep.reduce((t,r)=>t+ug(e-r,.006),0);return l+.5*eh(eu()*t,2400,.8)}let n=e-.12;return n<0?l:l+Math.min(1,n/.05)*(.9*(eh(eu(),4200,.7)*ug(n,.5))+1.6*(ed(eu(),700+1900*ug(n,.6),.6)*ug(n,.9))+.55*(Math.sin(92*ud*n)*ug(n,.16)+2*em(eu(),240,.7)*ug(n,.35)))+em(.09*(1+Math.sin(9*ud*n+3*Math.sin(2.3*ud*e)))*uw(n/1.38)*3*eu(),900,.7)});case"blow-out":let ev,ew,eb,ex;return ev=um(r),ew=(0,uO.s)("band",a),eb=(0,uO.s)("low",a),ex=(0,uO.s)("high",a),uy(.6,a,e=>{let t=e/.3;return uw(.1+.9*t)**.7*(1.6*ew(ev(),1500-700*(0,F.Y)(t),.9)+eb(ev(),420,.7))+.1*ex(ev(),5200,.8)*uw(e/.6)});case"gift":let ey,ek,eM;return ek=1+.04*(ey=um(r))(),eM=(e,t,r)=>t*(uW.reduce((t,a)=>t+uk(a,e,ek*r),0)+.2*ey()*ug(e,.003)),uy(.6,a,e=>eM(e,.55,.94)+eM(e-.075,.8,1.06));case"kill":let eS,eO,eR,eL;return eO=1+.05*(eS=um(r))(),eR=(0,uO.s)("band",a),eL=[{at:0,force:1.5},{at:.085+.01*eS(),force:.8},{at:.15+.015*eS(),force:1}],uy(.46,a,e=>{let t=0,r=0;for(let{at:a,force:l}of eL)for(let n of(r+=l*ug(e-a,.05),uF))t+=l*uk(n,e-a,eO);return t+1.8*eR(eS()*r,1900,.5)});case"ring":let eA;return eA=1+.06*um(r)(),uy(1.25,a,e=>{let t=e%.65,r=e<1.1?Math.min(1,t/.005,Math.max(0,(.45-t)/.02)):0,a=Math.sin(440*ud*eA*e)+Math.sin(480*ud*eA*e)+.4*Math.sin(1760*ud*eA*e);return .3*r*(.6+.4*Math.sin(20*ud*e))*a});case"knock":let eT,eE,eN;return eE=1+.1*(eT=um(r))(),uy(.17*(eN=Array.from({length:2+Math.floor(3*up(eT))},(e,t)=>.17*t+.02*eT()+.02)).length+.15,a,e=>eN.reduce((t,r)=>t+uI.reduce((t,a)=>t+uk(a,e-r,eE),0)+.3*eT()*ug(e-r,.004),0));case"thud":let ez,eI,eF,e_;return eI=52*(1+.15*(ez=um(r))()),eF=(0,uO.s)("low",a),e_=0,uy(.7,a,e=>.9*(Math.sin(ud*(e_+=eI*(.6+.4*ug(e,.2))/a))*ug(e,.4))+1.5*eF(ez(),220,.7)*ug(e,.12));case"steps":let eG,eD,ej,eP;return eG=um(r),eD=Array.from({length:6},(e,l)=>({at:Math.round((.52*l+.03*eG()+.03)*a),samples:uA(t,.6-.08*l,r+1+l,a)})),ej=(0,uO.s)("low",a),uy(eP=3.12+uL(t),a,(e,t)=>{let r=e/eP;return 2*(1-.8*r)*ej(eD.reduce((e,{at:r,samples:a})=>e+(a[t-r]??0),0),6e3*.12**r,.7)});case"creak":let eC,eW,eq,eH,eB,e$;return eW=1+.2*(eC=um(r))(),eq=(0,uO.s)("band",a),eH=(0,uO.s)("band",a),eB=0,e$=0,uy(1.6,a,e=>{let t=e/1.6;e$+=(eC()-e$)*(8/a),eB+=(22+30*t+60*e$)/a;let r=+(eB%1<.08);eB%=1;let l=eq(r,720*eW,9)+.6*eH(r,1650*eW,12);return 1.8*uw(t)**.5*l});case"rustle":return uq(1.2,26,r,a);case"pop":let eU,eK,eY;return eK=70*(1+.2*(eU=um(r))()),eY=(0,uO.s)("low",a),uy(.35,a,e=>{let t=eY(eU(),5200*ug(e,.05)+300,.7),r=Math.sin(ud*eK*e)*ug(e,.12);return 3*t*ug(e,.06)+.8*r});case"mew":let eV,eZ,eX,eQ,eJ;return eZ=1+.12*(eV=um(r))(),eX=(0,uO.s)("band",a),eQ=(0,uO.s)("band",a),eJ=0,uy(.7,a,e=>{let t=e/.7,r=eZ*(520+300*Math.sin(Math.PI*Math.min(1,1.4*t))),l=2*(eJ=(eJ+r/a)%1)-1+.08*eV(),n=1-.6*t,s=eX(l,900+500*n,6)+.7*eQ(l,2200+900*n,8);return 1.4*uw(t)**.5*s});case"scrape":let e0,e1,e2,e3;return e1=1+.15*(e0=um(r))(),e2=(0,uO.s)("band",a),e3=(0,uO.s)("low",a),uy(.9,a,e=>{let t=e/.9,r=.55+.45*Math.sin(ud*(17+6*t)*e)**2,a=e0();return uw(t)**.4*r*(2.4*e2(a,520*e1,2.5)+3*e3(a,140,.9))});default:throw TypeError(`Not a cue: ${String(e)}`)}}(r,t.footing,s,o),o,f,u,a)},setOutside(t,l){var n,o,i,u,f;if(null===t){a?.stop(),a=void 0;return}if(void 0===r){let e,t,a;for(let l of(r={roar:(e=e=>[ff[e](fD(`${e}/left`),fu[e]),ff[e](fD(`${e}/right`),fu[e])])("roar"),hiss:e("hiss"),fizz:e("fizz"),wash:e("wash"),wind:e("wind"),buffet:e("buffet"),hum:fc((n=fu.hum,t=[{tuned:1,throb:.25,weight:.33},{tuned:(1+Math.sqrt(5))/2,throb:.35,weight:.18}],uM(120,n,(e,r)=>{let a=e/r,l=0;for(let e of t)l+=fo(e,a,120,!1);return l}))),under:fc((o=fu.under,a={tuned:1.5,throb:.2,weight:.13},uM(60,o,(e,t)=>{let r=e/t,l=60*r,n=0;for(let e of fi)n+=.2*Math.sin(ud*e*l);return fo(a,r,60,!0)+n})))},u5))for(let e of r[l])s.add(e)}if(e?.context.state==="running"){let n,s,o,c;(a??=(i=e.context,u=e.master,f=r,(n=new GainNode(i,{gain:0})).connect(u),n.gain.setTargetAtTime(1,i.currentTime,.5),(s=new BiquadFilterNode(i,{type:"lowpass",frequency:2e4,Q:fd})).connect(n),(o=new BiquadFilterNode(i,{type:"lowpass",frequency:2e4,Q:2.5})).connect(n),c=new Map,{set:(e,t)=>{let r=i.currentTime;for(let{frequency:t}of[s,o])t.setTargetAtTime(e.muffle,r,.05);for(let a of u5){let l=c.get(a);if(void 0===l){if(void 0===(l=function(e,t){let r=f[e];if(!r.every(e=>e.render(0)))return;let a=new GainNode(i,{gain:0});a.gain.setTargetAtTime(1,i.currentTime,.5);let l="hum"===e?o:n;a.connect(fh.has(e)?s:l);let u=new ChannelMergerNode(i,{numberOfInputs:2});u.connect(a);let c=[],h=(e,r)=>{let a=new GainNode(i,{gain:0});a.connect(u,0,e);let l=i.createBuffer(1,r.samples.length,r.rate);l.getChannelData(0).set(r.samples);let n=new AudioBufferSourceNode(i,{buffer:l,loop:!0});return n.connect(a),n.start(0,t%r.seconds),c.push(n),a};return{sources:c,ears:[h(0,r[0]),h(1,r[1])]}}(a,t)))continue;c.set(a,l)}let{leftEar:u,rightEar:h}=e.layers[a];for(let[e,t]of[u,h].entries()){let a=l.ears[e]?.gain;void 0!==a&&a.setTargetAtTime(t,r,t<a.value?.07:.06)}}},stop:()=>{let e=i.currentTime;for(let{sources:t}of(n.gain.setTargetAtTime(0,e,.5),c.values()))for(let r of t)r.stop(e+1.5);setTimeout(()=>{n.disconnect()},1500)}})).set(t,l)}},play(e,t,r={}){i(e,t,r)},hush(t){if(void 0===e||e.toneLeft===t)return;e.toneLeft=t;let{context:r,place:a}=e;a?.tone.gain.setTargetAtTime(t,r.currentTime,.3)},dispose(){s.stop(),e?.context.close().catch(reportError),e=void 0}}}(),{scream:(e,t)=>{var r;let a;return a=yt(ye(e),"howl"),function({screamsAt:e,throat:t,torn:r,drive:a},l){let n,s,o,i,u,f,c,h,d=(0,ko.f)(Math.floor(0x100000000*l("noise"))),m=yl(.1,.34,l("gasp")),p=yl(.8,2.15,l("holds")),g=yl(0,9,l("height")),v=yl(.03,.22,l("attack")),w=-yl(6,14,l("from")),b=yl(.12,.75,l("peak")),x=yl(.4,.75,l("fails")),y=yl(1,18,l("falls")),k=.35>l("sobs")?yl(5,8,l("sobs/rate")):0,M=.35>l("chokes"),S=yl(.2,.55,l("chokes/at"))*p,O=yl(.05,.14,l("chokes/for")),R=yl(-5,5,l("chokes/after")),L=Array.from({length:Math.floor(3*l("breaks"))},(e,t)=>{let r=e=>l(`break/${String(t)}/${e}`);return{at:yl(.15,.95,r("at"))*p,lasts:yl(.04,.16,r("lasts")),by:kh[Math.floor(kh.length*r("by"))]??0}}),A=(n=0,s=1,o=1,i=!1,u=0,({beating:e,wild:t,halved:r,gusts:a})=>{(n+=e*s/32e3)>=1&&(n-=Math.floor(n),i=!i,s=Math.max(.4,1+(.012+.3*t*t)*d()),o=(1-.65*t*Math.abs(d()))*(i?1-.75*r:1));let l=n<.42?.16*Math.sin(Math.PI*n/.42):n<.51?-Math.sin(Math.PI*(n-.42)/.09):0,f=n<.51?1:.25,c=o*l+d()*f*(a+.12*t),h=c+9*(c-u);return u=c,h}),T={beating:0,wild:0,halved:0,gusts:0},E=(f=ku.map(()=>(0,uO.i)(32e3)),{shape:(e,r)=>{for(let[a,l]of f.entries()){let[n,s]=ku[a]??ku[0],o=kf[a],i=void 0===o?n*t:(o+(n-o)*e)*(1+.07*r);l.tune(i,s)}},run:e=>{let t=e;for(let e of f)t=e.run(t);return t}}),N=(c=Math.exp(-1/960),h=0,e=>(h=c*h+(1-c)*e*e,e/Math.sqrt(h+1e-9))),z=ki(4,d),I=ki(19,d),_=ki(3.5,d),G=ki(2.5,d),D=ki(3,d),j=new Float32Array(Math.round((m+p+.12)*32e3)),P=Math.round(32),C=0,W=0,q=[kc(32e3),kc(32e3)],H=t=>{let a=t-m,l=a/p,n=(0,F.j)(x,1,l),s=L.find(({at:e,lasts:t})=>a>=e&&a<e+t),o=1.6*z(.001)+I(.001)*(.5+1.6*n),i=w*(1-(0,F.j)(0,v,a))+g*Math.sin(Math.PI*(0,F.Y)(l)**(Math.log(.5)/Math.log(b)))+o+(M?R*(0,F.j)(0,O,a-S):0)+(s?.by??0)-y*n**1.5,u=(0,F.Y)(r*(.75+.6*_(.001))+.35*!!s+.45*n+.4*(1-(0,F.j)(0,2*v,a))),f=(0,F.Y)(1.6*G(.001)+.5*r-.2),c=a<0,h=c?.35:(0,F.j)(-.02,v,a)-.25*n,d=D(.001),A=I(0),N=M&&a>S&&a<S+O;T.beating=e*2**(i/12),T.wild=u,T.halved=f,T.gusts=.05+.3*n,E.shape(h,d),W=c?.16*Math.sin(Math.PI*t/m)**.7:(0,F.j)(0,.04,a)*(1-(0,F.j)(.8,1.05,l))*(N?.08:1)*(1-.35*n)*(1+.25*n*A)*(1-.7*n*!!(k>0&&Math.sin(2*Math.PI*k*a)>.1))},B=0;return{rate:32e3,samples:j,render:e=>{let t=Math.min(j.length,B+e);for(;B<t;B+=1){B%P==0&&H(B/32e3);let e=B<32e3*m?d():A(T);C+=.00625*(W-C);let t=Math.tanh(.5*a*N(E.run(e)));for(let e of q)t=e(t);j[B]=.58*C*t}return B===j.length}}}({screamsAt:yl(245,330,(r=yt(a,"throat"))("pitch")),throat:yl(.86,.98,r("tract")),torn:yl(.3,.5,r("torn")),drive:yl(1.2,1.6,r("drive"))},yt(a,String(t)))},relief:e=>{let t,r;return(0,x6.w)((t=yt(ye(e),"relief"),yj({text:"ooh… aah…",phones:[yA("uw",[4,9],.45,{loud:.7,ease:.08}),yL(.3,.6,.08),yA("aa",[7,-4-3*t("depth")],1.4+.5*t("long"),{loud:.8,ease:.3}),yL(1,.7,.3)]})),{source:"throat",hertz:yl(105,145,(r=ye(e))("mannequin/pitch")),tract:yl(.94,1.02,r("mannequin/tract")),tempo:yl(1,1.2,r("mannequin/pace")),airy:yl(.2,.45,r("mannequin/breath")),lilt:1,unsteady:1,rough:yl(.15,.4,r("mannequin/rough")),piped:!1,seed:e},32e3)}}),tk="",tM=[],tS=(e,t,r)=>{if(e.n!==kd.p)return[];let a=`${(0,Z.h)(e)}/${String(Math.floor(r))}`;if(a!==tk){let t;tk=a,fB(t=new Map,e,5),tM=[...t.values()].flatMap(e=>{let t=(0,km.l)(kx(e),e.n,r);return null===t?[]:[{room:e,...t}]})}let l=[e,...t];return tM.filter(({until:e})=>r<e).map(({room:t,foot:[r,a,n]})=>({id:(0,Z.h)(t),seed:(0,T.t)(`shower/${(0,Z.h)(t)}`),from:fH(es,e,{room:t,at:[r,a+.05,n]}),taken:l.some(e=>(0,Z.h)(e)===(0,Z.h)(t)&&.12>Math.hypot(e.u-r,e.v-n))}))},tO=new Map,tR=function({scape:e,clack:t,unring:r,settingAt:a,word:l,nameOf:n,rate:s}){let o=fm(),i=null,u=null,f=(e,t)=>{let r=(0,Z.h)(e);return u?.key!==r&&(u={key:r,setting:a(e)}),(0,xE.G)(u.setting,e.n,t/1e3)},c=()=>{o.stop(),i?.ear?.letGo(.03),i=null,t()};return{ringing:(e,t)=>f(e,t)?.phone??null,press:(e,a,u)=>{if(null!==i)return c(),!0;let{pose:h}=e,d=a?.at==="phone"&&(({act:e})=>null===e)(e)?f(h,u):null;if(null===d)return!1;let{n:m,x:p,y:g}=h,v={n:m,x:p,y:g},w=function({lines:e,pause:t,voice:r},a){return function(e){let{rate:t}=e,r=new Float32Array(e.samples.length),a=y1(t),l=0;return{rate:t,samples:r,render:t=>{if(0===l&&!e.render(t))return!1;let n=Math.min(r.length,l+t);for(;l<n;l+=1){let t=a(e.samples[l]??0);r[l]=Math.tanh(2.2*1.6*t)}return l===r.length}}}(function(e,{rate:t,pause:r}){let a=Math.round(r*t),l=[],n=0;for(let{samples:t}of e)l.push(n),n+=t.length+a;let s=new Float32Array(Math.max(0,n-a)),o=0;return{rate:t,samples:s,render:t=>{for(;;){let r=e[o];if(void 0===r)return!0;if(!r.render(t))return!1;s.set(r.samples,l[o]),o+=1}}}}(e.map(e=>(0,x6.w)(e,r,a)),{rate:a,pause:t}))}(function(e,t,r){let a=yt(ye(t),"call"),l=ya(1,e,a("from")**3),n=100*a("kind"),[,s]=ks.find(([e])=>(n-=e)<0)??ks[0];return{...s({n:e,there:l,seed:t,dice:a,name:r}),pause:yl(.5,1.5,a("pause"))}}(m,l(`phone/${(0,Z.h)(v)}/${d.ring}`),n()),s);return o.add(w),r(v),t(),i={room:v,...d,pickedUp:u/1e3,call:w,ear:null,goesAt:null},!0},way:e=>null===i?e?.at==="phone"?"answer":null:"hang-up",follow:(t,r)=>{if(null===i)return;let a=r/1e3,{room:l,phone:n,pickedUp:s,call:o,goesAt:u}=i;if((0,Z.h)(l)!==(0,Z.h)(t)||Math.hypot(n[0]-t.u,n[2]-t.v)>.6||null!==u&&a>=u)return void c();if(null!==u||!o.render(0))return;let f=Math.max(0,.9-(a-s)),h=e.follow(["call"]);h?.place(kp),h?.play("call",o,{after:f});let d=o.samples.length/o.rate;i={...i,ear:h,goesAt:a+f+d+1.1}},offHook:()=>i?.room??null,stop:()=>{o.stop(),i?.ear?.letGo(.03),i=null}}}({scape:tx,settingAt:kx,word:T.t,nameOf:Y,rate:32e3,clack:()=>{tx.cue({kind:"pill"})},unring:e=>{tO.get((0,Z.h)(e))?.(.02)}}),tL=()=>{tx.unlock()},e.addEventListener("pointerdown",tL),globalThis.addEventListener("keydown",tL),tA=new Map,tT=-1/0,tE=null,tz=!1,tI=!1,tF=(e,t)=>{let{n:r,x:a,y:l}="eye"in t?gt:t,{grain:n}=xx.room.at({n:r,x:a,y:l}),s=yQ(e,r,n);tx.play(function(e,t){let{samples:r,render:a}=(0,x6.w)(e,t,32e3);a(1/0);let l=!0===e.chime?function(e){let t=new Float32Array(Math.round((.42*y2.length+.38+.35)*32e3));for(let[r,a]of y2.entries()){let l=a*e/150,n=Math.round(.42*r*32e3);for(let e=n;e<t.length;e+=1){let r=(e-n)/32e3,a=2*Math.PI*l*r,s=Math.sin(a)+.3*Math.sin(2.76*a);t[e]=(t[e]??0)+.5*s*Math.exp(-r/(.38/3))}}return t}(t.hertz):new Float32Array(0),n=new Float32Array(l.length+r.length);if(n.set(l.map(e=>.5*e),0),n.set(r,l.length),!t.piped)return n;let s=function(e){let t=new Float32Array(e.length+Math.round(14400)),r=y1(32e3),a=e.map(e=>r(e)),l=(0,yJ.c)(a);if(0===l)return t;for(let[e,r]of a.entries()){let a=Math.tanh(2.2*r/l);for(let[r,l]of(t[e]=(t[e]??0)+a,y0)){let n=e+Math.round(32e3*r);t[n]=(t[n]??0)+l*a}}return t}(n);return(0,x6.r)(s,32e3),s}(s,y9("visitor",r)),32e3)},{phone:tR,arcade:(0,E.O)(tx,"speaker","outlet"),footfall:e=>{tx.cue(e)},gift:e=>{e?!tz&&tx.isHeard()&&(tz=!0,tx.cue({kind:"gift"})):tz=!1},body:(e,t,r)=>{let{sound:a,scale:l}=function(e){if("eye"in e)return{sound:fa,scale:1};let{sound:t}=uf(e.n);return{sound:t,...(0,E.O)(e,"scale")}}(t);for(let n of(tx.setPlace(a,l),e)){let e=function(e,t){if("say"===e.cue)return null;if("match"===e.cue)return kb[e.does];if("step"===e.cue){let{strength:r,ground:a}=e;return{kind:"step",strength:r,footing:a??t.footing}}if("rung"===e.cue)return{kind:"rung",...(0,E.O)(e,"limb"),ladder:"wood"};if("splash"===e.cue)return{kind:"splash",...(0,E.O)(e,"strength")};if("landing"===e.cue){let{speed:t}=e;return{kind:"landing",speed:t}}return{kind:e.cue}}(n,a);if(null!==e&&tx.cue(e),"match"===n.cue&&("flares"===n.does&&(tE=r),("goes out"===n.does||"lands"===n.does)&&(tE=null)),"say"!==n.cue)continue;let{moment:l}=n;tF("shrink"===l&&tI?"second-shrink":l,t),("first-shrink"===l||"shrink"===l)&&(tI="first-shrink"===l)}},outside:(e,t)=>{"eye"in e&&(tR.stop(),ty.hear({...kw,struckAt:tE},t));let r=performance.now();if(r-tT<50)return;tT=r;let{seconds:a}=p7(t);tx.setOutside(function(e,t,r){if("eye"in t){let{eye:a,yaw:l}=t;return function(e,t,r){let{at:a,gaze:l}=t,n=function({coast:e},{at:t,gaze:r},a){let l={breaking:{leftEar:0,rightEar:0},running:{leftEar:.02,rightEar:.02},draining:{leftEar:0,rightEar:0}},n={u:t[0],v:t[1]};for(let t of e.shore){let s=function(e,t,r){let a=uY(t.water.shore,r),l=uY(t.water.breaks,r),n=uZ(e,a[0]??0,l[0]??0);for(let t=1;t<=10;t+=1){let r=.2*t,s=uZ(e,a[t]??0,l[t]??0);for(let e of["breaking","running","draining"])n[e]=Math.max(n[e],s[e]*Math.exp(-3*r/uV[e]))}return n}(e,t,a);for(let e of["breaking","running","draining"]){let[a,o]="breaking"===e?t.breaks:t.shore,{rightward:i,roomsAway:u}=uH(n,r,{u:a,v:o});u8(l[e],s[e]/(1+(u/u4[e])**2),i*(0,F.Y)(u/3))}}return l}(e,t,r),s={u:a[0],v:a[1]},o=Math.abs(a[0]-e.cube[0]),i=Math.abs(a[1]-e.cube[1]),u=Math.hypot(Math.max(0,o-u6),Math.max(0,i-u6)),f=(0,F.Y)((u6-Math.max(o,i))/1.2),c=uH(s,l,{u:e.cube[0],v:e.cube[1]}),h={leftEar:0,rightEar:0};u8(h,1/(1+(u/3.5)**2),.85*c.rightward*(0,F.Y)(c.roomsAway/(2*u6)));let d=function(e){let t=e/3600,r=0;for(let{turns:e,starts:a,weight:l}of u2)r+=l*Math.sin(ud*(e*t+a));return(0,F.Y)((r/u3+.12)/.62)**2}(r),m=uH(s,l,{u:a[0]+-.8,v:a[1]+.6}).rightward,p=(.5+.5*d)**1.5*(1-.5*f),g=(.2+.8*d)*(1-.7*f),v=e=>1+.15*Math.sin(ud*(17*r/3600+e));return{layers:{roar:u7(n.breaking,.84),hiss:u7(n.running,.95),fizz:u7(n.draining,.8),wash:{leftEar:.08*v(u1.left),rightEar:.08*v(u1.right)},wind:{leftEar:.16*p*(1-.25*m),rightEar:.16*p*(1+.25*m)},buffet:{leftEar:.3*g*(.3+.7*Math.max(0,-m)),rightEar:.3*g*(.3+.7*Math.max(0,m))},hum:u7(h,.62),under:u9(.35*f)},muffle:2e4}}(e,{at:[a[0],a[2]],gaze:l},r)}return 1===t.n?fe:null}(fr,e,a),a)},rooms:(e,t,r,a)=>{let l=a/1e3;for(let[e,t]of tA)l-t>60&&tA.delete(e);for(let{room:t,cue:a,source:n,loudness:s,sinceEpoch:o}of e){if(t.n!==r.n)continue;let e=`${(0,Z.h)(t)}/${a}/${String(o)}`;if(tA.has(e))continue;tA.set(e,o);let i={u:Number(t.x-r.x)+n[0],v:Number(t.y-r.y)+n[2]},u=tx.cue({kind:a,seed:(0,T.t)(e),from:uH(r,r.yaw,i),loud:s},Math.max(0,l-o));"ring"===a&&null!==u&&tO.set((0,Z.h)(t),u)}ty.hear({beings:t.flatMap(({id:e,at:t,being:a,gait:l})=>{if(void 0===a)return[];let{footing:n}=uf(t.n).sound,s=t.eyeAbove-(1-.95)*eG.$*t.scale,o=fH(es,r,{room:t,at:[t.u,s,t.v]});return[{id:e,seed:fU(e),being:a,gait:l,footing:n,from:o}]}),showers:tS(r,t.map(({at:e})=>e),l),struckAt:tE},a)},dispose:()=>{tR.stop(),ty.dispose(),e.removeEventListener("pointerdown",tL),globalThis.removeEventListener("keydown",tL),tx.dispose()}}),as=an?.phone??kv,ao=null===an?null:(J=an.footfall,t_=new Map,tG=new Map,tD=null,tj=kR,tP=kR,tC=kR,tW=kR,tq=!0,tH=null,tB=0,tX=null,t1=u.epoch(),t9=null,re=!1,rt=null,rr=({to:e,being:t})=>null!==rt&&void 0!==t&&e.n===rt.n&&1>Math.hypot(...(0,l_.C)(rt,e)),ra=u.onPresence(e=>{var t,r,a,l,n;let s,o,{id:i,pose:u,step:f,being:c}=e;if(t=c?.doors??[],r=tG.get(i)??[],a=Date.now(),0===(s=[...r.filter(e=>e.opens<=a&&!(({room:e,isEast:r})=>t.some(t=>t.room===e&&t.isEast===r))(e)),...t].filter(e=>!gi(e,a))).length?tG.delete(i):tG.set(i,s),null===u||null===tD)return void t_.delete(i);let h=fK(u);if((l=tD,n=void 0!==c,o=tj.has((0,Z.h)(h)),n?o||h.n===l.n:o&&f$(l.n,h.n))?fZ(t_,e,h):t_.delete(i),void 0!==f){let e=function(e,t,r,a){let{n:l,u:n,v:s,scale:o}=t,i=l!==e.n;if(Math.min(l,e.n)<sR.u||Math.abs(l-e.n)>1||!i&&e.n<sR.J)return null;let{from:u,sideThere:f,sidesOff:c,position:h}=fW(e,{room:t,at:[n,0,s]}),d=i?c:u.roomsAway;if(d>=3)return null;let{footing:m}=uf(l).sound;return{kind:"footfall",strength:r,footing:m,scale:o*f,seed:(0,T.t)(a),from:{...u,roomsAway:d},loud:i?.32:.55,spatial:{position:h,muffled:i}}}(tD,h,f.strength,`${i}/${String(f.count)}`);null!==e&&J(e)}}),rl=()=>{u.tend(),u.epoch()!==t1&&(t1=u.epoch(),t_.clear(),tG.clear(),tH=null)},rs=e=>{let t=null===tX?e:{...e,arrived:tX},r=!re&&tC!==kR&&void 0!==e.watch;u.move(t,r?()=>{re=!0}:void 0)&&(tX=null,tH=e,tB=performance.now(),tq=!1)},{arrive:e=>{tX=(0,Z.h)(e)},view:(e,t=kR)=>{(tC!==e||tW!==t)&&(tq=!0),t9??=performance.now(),tC=e,tW=t},met:()=>re||tH?.ashore===!0||null!==u.death()||null!==t9&&performance.now()-t9>3e3,move:e=>{let t;rl();let r=gr(e.pose);if(tD=r,null!==u.death())return;let{n:a}=r,l=a<sR.u?void 0:e.cues.find(e=>"step"===e.cue)?.strength,n=kL(r),s=tq||null===tH||!0===tH.ashore||n.room!==tH.pose.room,o=a>=sR.J||null!==u.purse();if(!(!s&&void 0===l&&(!o||performance.now()-tB<100||null!==tH&&(t=tH.pose,t.u===n.u&&t.v===n.v&&t.yaw===n.yaw&&t.eyeAbove===n.eyeAbove&&t.scale===n.scale)))){let e;if(!s)return void rs({pose:n,step:l});fB(e=new Map([...tC,...tW??[]]),r,3),tP=function(e,t){let r=new Map;if(e.n<sR.u)return r;for(let[a,{n:l}]of(e.n>sR.u&&fB(r,(0,uc.m)(e),2),e.n<ea.L&&fB(r,{n:e.n+1,x:2n*e.x,y:2n*e.y},6,2),t))f$(e.n,l)&&r.delete(a);return r}(r,tj=e),rs({pose:n,step:l,watch:[...tj.keys()],listen:[...tP.keys()]})}},ashore:e=>{rl(),tH?.ashore!==!0&&null===u.death()&&(t_.clear(),tj=kR,tP=kR,rs({pose:kL(e),ashore:!0,watch:[],listen:[]}))},without:e=>{rt=e;let t=[...t_.values()].find(e=>rr(e));return void 0===t?null:function(e,t){let{yaw:r,going:a,being:l}=fQ(e,t),{n,x:s,y:o,u:i,v:u}=fY(e,t),f=l?.state==="lunging"?l.since:null,{seed:c}=l??{};return{n,x:s,y:o,u:i,v:u,yaw:r,going:a,since:f,seed:c}}(t,performance.now())},ajar:e=>null===tD?null:function(e,t,r,a){let l=null,n=1/0;for(let s of e){let e=gu(s);if(gi(s,a)||e.n!==t.n)continue;let o=(0,nt.V)((0,nY.S)((0,nt.b)(e,t)));if(!r.has((0,Z.h)(o)))continue;let i=gf(t,o);i<n&&(n=i,l={...e,angle:function(e,t){let r=(t-e)/1e3,a=(0,F.j)(.45,.95,r);return go*(0,F.h)((0,F.j)(0,.3,r),0,a)}(s.opens,a)})}return l}([...tG.values()].flat(),tD,tC,e),bodies:()=>[...function*(e,t){for(let[r,a]of e){let{being:e}=a,l=fY(a,t),n=fV(a,t);yield void 0===e?{id:r,at:l,gait:n}:{id:r,at:l,gait:n,being:e}}}(t_,performance.now())],positions:e=>(function*(e,t,r){for(let a of e){let{to:e,being:l}=a;e.n===t&&void 0===l&&(yield fY(a,r))}})(t_.values(),e,performance.now()),draw:(e,t,r)=>kO(t_,{own:tD&&{id:u.told().body??"",at:tD},shows:e=>!rr(e)},e,t,r),dispose:()=>{ra(),t_.clear()}});!0===l&&ao?.arrive(t);let ai=(rM=new Map,rS=new Set,e=>{let t=(0,Z.h)(e),r=rM.get(t);if(void 0!==r)return r;if(!rS.has(t)){rS.add(t);let{n:r,x:a,y:l}=e;(0,A.l)(T.H,r,a,l).then(e=>{let n;rM.set(t,e&&(n={n:r,x:a,y:l},{quarter:e,shelf:(0,X.o)(en,n,e),shrinkLook:eo(n)}))}).catch(c)}return null}),au=()=>{document.pointerLockElement===e&&document.exitPointerLock()},af=s?dU.f:u,ac=function({altered:e,purse:t},{laid:r,setSheetHeld:a,drawnOn:l,spend:n}){let s=null,o=null,i=null,u=!1,f=new Map;return{hanging:{drawn:()=>{if(null===s)throw Error("A sheet is pinned that never was out");return{sheet:s,strokes:l((0,G.G)(s))}},hang:(e,t)=>{o=t,f.set(e,t.strokes),n((0,G.G)(t.sheet))}},hung:f,pin:()=>{u=!0},heard:({pose:e},a)=>{let l=r(),n=(t()?.sheets??[]).map(e=>(0,G.G)(e));i=null!==l&&n.includes((0,G.G)(l.sheet))?l:null;let o=u?function({n:e,x:t,y:r},{pinIn:a}){let l={n:e,x:t,y:r},n=a(l);if(null===n)return null;let[s]=vO(n,l,(0,l_.N)(l,l));if(void 0===s)throw Error("A sheet that hangs has no face");let{corners:o,normal:i}=s;return{centred:(0,ei.c)(o[0],o[2],.5),faceward:i,lengthwise:ei.w}}(e,a):null;if(u=!1,null===i)return{spread:null,pin:o};let{sheet:f,held:c,isTurned:h}=i;return s=f,{spread:{sheet:(({room:e,beat:t})=>({...kE(e),as:"haunted-sheet",beat:t}))(f),held:c,isTurned:h},pin:o}},inHands:(t,r)=>{let n=(({act:t,pose:r})=>t?.act==="pinning"&&t.isDone&&e().drawings.has((0,Z.h)(r)))(t)?null:((e,t=1/0)=>lm(e,t)?.held??null)(t,r),s=null===n?null:(0,G.u)(n.sheet),u=null!==i&&(0,G.G)(i.sheet)===s;if(a(u&&null===t.act&&$(t.found)?"up":"coming"),null===n||null===s)return null;let f=u&&i?.isInked===!0;return{...n,drawing:f?cc:null!==o&&(0,G.G)(o.sheet)===s?o.strokes:l(s)}},rest:()=>{i=null,a("flat")}}}(af,{laid:W,setSheetHeld:q,drawnOn:B,spend:U}),ah=function(e,{show:t,signIn:r,jot:a,drawn:l,hang:n}){let s,o,{altered:i,took:u}=(s=[],o=null,{took:e=>{s.push(e)},altered:()=>{let t=e.altered(),{matchboxes:r=[],pens:a=[]}=e.purse()??{},l={finds:r.map(({room:e})=>e),pens:a.map(({room:e})=>e)};if(r.length+a.length+s.length===0)return t;let n=JSON.stringify([l,s.length]);return(o?.of!==t||o.own!==n)&&(o={of:t,own:n,seen:function(e,t,r){let a=new Set([...e.taken,...r.finds]),l=new Set([...e.pens,...r.pens]),n=new Map(e.sheets);for(let e of t){let t=(0,Z.h)(e.room);"pen"===e.as?l.add(t):"haunted-sheet"!==e.as?a.add(t):e.beat>(n.get(t)??-1/0)&&n.set(t,e.beat)}return{...e,taken:a,pens:l,sheets:n}}(t,s,l)}),o.seen}}),f=new Set,c=null,h=null,d=null,m=null,p=null,g=null,v=e=>{let r=JSON.stringify(e);r!==d&&t(e),d=r},w=()=>e.purse()?.matchboxes??[],b=e=>{"denied"!==p&&(p=e)},x=e=>{h={line:e,until:performance.now()+4e3}},y=e=>{x({says:"refused",why:e})},k=(t,r)=>{let a=e=>{null!==e&&y(e),r(e)};e.ask(t).then(a,()=>{a("away")})},M=(t,a)=>{let l=e.purse(),n=kz(a,t,l);return null===n||(null!==l?null===n.why:(e.isSignedIn()?y("away"):r(),!1))};return{altered:i,around:({pose:e,match:t},{lyingIn:r,penIn:a,settingOf:l,pinIn:n,portalNear:s},o)=>{let{mannequins:u,taken:c,pens:h,sheets:d,drawings:m}=i(),p=k_(e),g=(0,Z.h)(p),v=l(p),w=m.has(g)?null:n(p);return{finds:[c.has(g)?null:r(p),h.has(g)?null:a(p),null===v?null:(0,xE.q)(v,p.n,o,d)].flatMap(e=>null===e||f.has(kI(e))?[]:[e]),chest:null===v||null===t?null:(0,kS.x)({setting:v,epochNow:o,portalNear:s,mannequins:u},e),pin:null!==w&&(({stall:{least:e,most:t}},{u:r,v:a})=>r>=e[0]&&r<=t[0]&&a>=e[2]&&a<=t[2])(w,e)?w:null}},press:(e,t)=>!!M({aim:e,target:null},t)&&(e?.at==="pin"&&a(k_(t.pose)),!0),fire:(e,t)=>M({aim:null,target:e},t),order:e=>{"object"==typeof e&&"pen"in e?g=(({room:e,kind:t,ink:r})=>({...kE(e),as:"pen",kind:t,ink:r}))(e.pen):b(e)},slot:(e,t)=>{let r=cb(w(),eO(t))[e-1]?.room;void 0!==r&&b({box:r})},heard:({match:e})=>{var t,r;let a,l,n={match:p,penSeen:g};p=null,g=null;let s=w().find(({room:t})=>t===e?.box);return{...n,told:c?.told??null,left:s?.matches??null,successor:null===e?null:(t=w(),r=e.box,a=t.findIndex(({room:e})=>e===r),l=[...t.slice(a+1),...t.slice(0,Math.max(a,0))],l.find(({matches:e})=>e>0)?.room??null)}},follow:(t,r)=>{let{cues:a,act:s,match:o}=t;(t=>{let r=function(e,t){let{pose:r,match:a,found:l}=e,n=function({act:e,found:t}){return t?.told===null?"take":e?.act!=="lighting"&&e?.act!=="pinning"||"touching"!==e.stage?null:"lighting"===e.act?"light":"pin"}(e);if(null===n)return null;if("take"===n&&null!==l)return(({as:e,room:t})=>"pen"===e||"haunted-sheet"===e?{do:"pick",what:e,room:(0,Z.h)(t)}:{do:"take",room:(0,Z.h)(t)})(l.find);if("pin"===n)return{do:"pin",room:(0,Z.h)(r),...t()};if(null===a)throw Error("A mannequin is lit with no match in the hand");return{do:"light",room:(0,Z.h)(r),...(0,E.O)(a,"box")}}(t,l);if(null===r){c=null;return}let a=JSON.stringify(r,kF);if(c?.about===a)return;let s={about:a,told:null};c=s;let o="take"===r.do||"pick"===r.do?t.found?.find??null:null;null!==o&&f.add(kI(o)),k(r,t=>{if(null!==o){let r,a;f.delete(kI(o)),null===t&&(u(o),null!==(a=null===(r=e.purse())?null:(({as:e},{sheets:t,pens:r})=>"pen"!==e&&"haunted-sheet"!==e?null:0===t.length?"needs-sheet":0===r.length?"needs-pen":"draw")(o,r))&&x({says:a}))}"pin"===r.do&&null===t&&n(r.room,r),s.told=null===t?"done":"refused"})})(t);let i=a.some(e=>"match"===e.cue&&"flares"===e.does);null!==o&&i&&k({do:"strike",...(0,E.O)(o,"box")},e=>{null!==e&&(p="denied")}),null!==h&&performance.now()>h.until&&(h=null),s?.act!=="lighting"&&(m=null===s?kz(t,r,e.purse()):null);let d=(({act:e,match:t},r)=>{let a=h?.line??null;if(a?.says==="refused")return a;if(null!==e)return null;if(null!==m){let{tag:e,why:t}=m;return"short"===t?{says:t}:null!==t?{says:"refused",why:t}:"arson"===e.on?{says:"light"}:{says:"pin"===e.on?"pin":"take"}}if(null!==a)return a;if(null===t||r)return null;let l=cx(w(),t.box,t.box);return eM(t)?{says:"strike",key:l}:eR(t)?{says:"burn",key:l}:null})(t,null!==r.aim),g=m?.tag??null;v(null===d&&null===g?null:{line:d,tag:g})},rest:()=>{v(null)}}}(af,{...ac.hanging,show:v,signIn:()=>{_(),au()},jot:P}),ad=null!==al&&r,am=()=>(function(e,{hatch:t,fell:r=e},a,l,n){let s=e,o={hatch:t,fell:r},i=!1,u=null,f=null,c=0,h=0;return(e,t,r,d=!1)=>{c+=r;let{n:m,x:p,y:g}=e;if(d&&(s=m,i=!0),!t)return;if(m===s+1)s=m,o={hatch:{x:p,y:g},fell:m};else if(m!==s)return void n(Error(`Floor ${String(m)} was not landed on from ${String(s)}`));let v=(({n:e,x:t,y:r,u:a,v:l,yaw:n,elevation:s})=>({n:e,x:t,y:r,u:a,v:l,yaw:n,elevation:s}))(e),w=null!==f&&!lK(v,f);if(f=v,null!==u&&(lK(v,u)||lU(v,u)&&w&&c<.5))return;u=v,c=0;let b=h+=1,{fell:x,...y}=o;a({...y,...x===m?{}:{fell:x},at:v}).then(e=>{b===h&&(l(e,i),i=!1)}).catch(n)}})(t.n,n,async e=>(0,L.o)(T.H,e),l1,c),ap=ad&&null===a?am():null,ag=!1,av=e=>{e instanceof KeyboardEvent&&e.code===xY||(ag=!0)};null!==al&&"asleep"===a&&(globalThis.addEventListener("keydown",av),e.addEventListener("pointerdown",av,{once:!0}));let aw=lG(t),ab=(rO=0,(e,t,r)=>{let a=e>=3&&!t&&rO<6;return a&&(rO+=r),a}),{reach:ax,unreach:ay,offer:ak}=(({setFloor:e,setInReach:t,setDoor:r,open:a},l)=>({reach:(a,l,n)=>{e(a.n),t(n?.at==="sign"&&null!==l?l.kind:null),r(n?.at==="door")},unreach:()=>{e(null),t(null),r(!1)},offer:({n:e,x:t,y:r},n)=>{a({room:{n:e,x:t,y:r},sign:n}),l()}}))({setFloor:f,setInReach:d,setDoor:m,open:O},au),aS=function({reach:e,unreach:t,offer:r}){let a=lV,l=null,n=!1;return{now:()=>a,onFrame:(a,s,{signOf:o})=>{if(n)t();else{let t=o(a),n=lF(a,{...lE,shelf:null,sign:t});e(a,t,n),null!==l&&n?.at==="sign"&&null!==t&&r(a,t)}return l?.resolve(),l=null,{pose:a,taken:null,moving:[]}},install:({ready:e,setPose:t,setEye:r,adapter:s},{setPill:o,setMatches:i,openInventory:u,carry:f})=>{Object.assign(globalThis,{__cubePlay:{ready:e,setPose:async(...e)=>(n=!1,t(...e)),setEye:async(...e)=>(n=!0,r(...e)),setPill:kk(o),setMatches:kk(i),openInventory:kk(u),carry:kk(f),adapter:s,setClock:e=>{a=e},press:async()=>(l??=Promise.withResolvers()).promise}})}}}({reach:ax,unreach:ay,offer:ak}),aO=()=>null===al?aS.now():Date.now(),aR={...es,beyond:e=>(0,nt.T)(e,aO())},{isDoor:aL}=aR,aA=(e,t)=>({sign:t.signOf(e.pose),phone:as.ringing(e.pose,aO()),...ah.around(e,t,aO()/1e3)}),aT=(ee=null===al?null:a,et={now:aO,woken:()=>ag,sounded:(e,t)=>{an?.body(e,t,aO())},awoke:()=>{ad&&l3()},climbedIn:()=>{ad&&(ap??=am())},out:(e,t)=>{ay(),ah.rest(),ac.rest(),w(!1),b(null),g(null),S(t),p(e)}},rR=()=>p7(et.now()).seconds,rT=null===(rA=null===ee?null:("asleep"===ee?function(e,t){let{land:r,wake:a}=e;return rp(tK(r,a.at,{yaw:a.seaward,elevation:0},t),{track:t7(e),playedFor:0,into:"island"},{asleep:!0,ladderGone:!1,sawCube:!1,gazeHeld:0})}:function(e,t){let r=t7(e);return((e,{land:t},r,a)=>{let l=rg(e,1,t,r);return{roamer:l,scene:null,asleep:!1,ladderGone:a,sawCube:a,gazeHeld:0,shot:t6(l),cues:D,entered:!1}})(tJ(r,r.runs),e,t,!1)})(rn,rR())),rE=+(null===rA),rF="unseen",r_=null,{isOut:()=>null!==rA,eye:()=>null===rA?null:ru(rA.shot,rn),frame:(e,t)=>{if(null===rA)throw Error("The body is inside the cube");let r=rA,a=rR(),l=function(e,t,r,a,l,n){let{scene:s,roamer:o,ladderGone:i,asleep:u,sawCube:f,gazeHeld:c}=e;if(u&&!n)return{...e,cues:D};let h={asleep:!1,ladderGone:i,sawCube:f,gazeHeld:0};if(null!==s){let{track:e,playedFor:t,into:n}=s,i=t+r,u=tJ(e,i),f=(({cues:e,runs:t},r,a)=>e.filter(([e])=>e>=r&&(e<a||a>=t)).map(([,e])=>e))(e,t,i).map(e=>(function(e,{x:t,y:r,z:a},l,n,s){return"step"!==e.cue||void 0!==e.ground?e:r-n.height(t,a)>(t$+.3)*l?e:{...e,ground:tZ(n.level(t,a,s)-n.height(t,a))}})(e,u,o.scale,l.land,a)),c=i>=e.runs;return{roamer:c?{...o,...t8(u),strode:0,paces:0,stroke:0,cues:f}:o,scene:c?null:{...s,playedFor:i},...h,shot:u,cues:f,entered:c&&"island"!==n}}let d={...e,...h,entered:!1};if(t.use&&rb(d,l,a)){var m,p,g;let e,t,r;return rp(o,{track:(m=t6(o),e=tJ(p=function({land:e,ladder:t,arrival:r,cube:a}){let{foot:l,top:n,rungs:s}=t,{yaw:o,far:i}=t3([l[0],l[2]],[n[0],n[2]]),[u,f]=[Math.cos(o),Math.sin(o)],c=[l[0]-.5*u,l[2]-.5*f],h=s.map((e,t)=>{let r=e+1.5,a=Math.min((r-n[1])/(n[1]-l[1])*i-.2,-.1),s=t%2==0?1:-1;return{mark:.5+.56*(t+1),x:n[0]+a*u-.035*s*f,y:r,z:n[2]+a*f+.035*s*u,roll:.025*s}}),d=.5+.56*(s.length+1),m=o+.87*(Math.sign(t2(t3([l[0],l[2]],t5(a)).yaw,o)-o)||1),[p,g,v]=r;return t0([{mark:0,x:c[0],y:e.height(...c)+t$,z:c[1],yaw:o,elevation:0,roll:0,...t4},{mark:.5,yaw:o,elevation:.3,exposure:1},...h,{mark:.5+(d-.5)*.7,yaw:m},{mark:d-1.12,elevation:.2},{mark:d,x:n[0]-.1*u,y:n[1]+t$-.12,z:n[2]-.1*f,yaw:o,elevation:0,roll:0,exposure:1},{mark:d+1.5,x:p,y:g,z:v,yaw:o,elevation:0},{mark:d+2.3}],[...s.flatMap((e,t)=>{let r=.5+.56*t;return[[r+.196,{cue:"rung",limb:"hand"}],[r+.85*.56,{cue:"rung",limb:"foot"}]]}),[d-.1,{cue:"step",strength:.5}],[d+.9,{cue:"step",strength:.4}]])}(l),0),t=t2(m.yaw,e.yaw),g=t0([{mark:0,...m,yaw:t},{mark:.8,...e}]),r=g.runs,{...tQ(e=>{let t;return[...g[e],...(t=p[e],t.map(([e,...t])=>[e+r,...t]))]}),runs:r+p.runs,cues:[...g.cues,...p.cues.map(([e,t])=>[e+r,t])]}),playedFor:0,into:"cube"},h)}let v=function(e,t,r,a,l){let{scale:n,eye:[s,o,i],paces:u}=e,f=eq(e,t,r),c=(e,t)=>l.level(e,t,a)-l.height(e,t),h=t.running?eG.j:eG.F,d=(0,F.h)(h,.32*eG.j,(0,F.k)((0,F.C)(c(s,i),0,1.3*n)))*tp.G*n,m=eG.j*tp.G*n,[p,g]=eH(t,f.yaw,d*r),[v,w]=function(e,t,r,a){let l=[e,t];for(let e of[0,1])for(let{min:[e,,t],max:[n,,s]}of r){let[r,o]=l,i=Math.min(n,Math.max(e,r)),u=Math.min(s,Math.max(t,o)),[f,c]=[r-i,o-u],h=Math.hypot(f,c);if(h>=a)continue;if(h>0){let e=a/h;l=[i+f*e,u+c*e];continue}let d=[[r-e,[e-a,o]],[n-r,[n+a,o]],[o-t,[r,t-a]],[s-o,[r,s+a]]],m=d[0];for(let e of d)e[0]<m[0]&&(m=e);[,l]=m}return l}(s+p,i+g,l.solids,.3*n),b=Math.hypot(v-s,w-i),x=tV(l,[v,o,w],a,n),y=e.stroke+(x?b/(1.5*n):0),k=tY(l,v,w,a,y,n),M=(0,F.h)(o,k,1-Math.exp(-r/.12)),S=e.strode+b,O=(x?1.5:tU*eD(t))*n,R=S>=O&&r>0,L=c(v,w),A=r>0?Math.min(1,b/r/m):0,T=x?{cue:"splash",strength:.25+.5*A}:L>.25*n?{cue:"splash",strength:(0,F.h)(.2,.7,A)}:{cue:"step",strength:A,ground:tZ(L)};return{...f,roll:0,scale:n,eye:[v,M,w],strode:R?S%O:S,paces:u+ +!!R,stroke:y,cues:R?[T]:D}}(o,t,r,a,(({land:e,ladder:t},r)=>r?e:{...e,solids:[...e.solids,t.solid]})(l,i)),w=Math.hypot((0,N.D)(v.yaw-o.yaw),v.elevation-o.elevation)<=.1*r?c+r:0,b=!f&&w>=.4&&function({eye:[e,t,r],yaw:a,elevation:l},{min:n,max:s}){let[o,i]=[Math.cos(a),Math.sin(a)],[u,f]=[Math.cos(l),Math.sin(l)];return[n[0],s[0]].every(a=>[n[1],s[1]].every(l=>[n[2],s[2]].every(n=>{let[s,c,h]=[a-e,l-t,n-r],d=s*o+h*i,m=d*u+c*f;return m>0&&Math.abs(-s*i+h*o)<=rm*m&&Math.abs(c*u-d*f)<=rm*m})))}(v,l.cube);return{...d,roamer:v,shot:t6(v),gazeHeld:w,sawCube:f||b,cues:b?[...v.cues,rw]:v.cues}}(r,e,t,a,rn,et.woken()),{cues:n,shot:s,asleep:o,scene:i}=l,u=t8(s);return(et.sounded(n,u),l.entered)?{inside:(e=>{if(rA=null,null!==r_){let{u:t,v:r,yaw:a,elevation:l}=e,n={...r_,pose:{...r_.pose,u:t,v:r,yaw:a,elevation:l}};return r_=null,n}return rT=!0,et.climbedIn(),lG(e)})(ri(s))}:(null===r.scene||null!==i||l.ladderGone||et.awoke(),rA=l,et.out(o?"wake":(({scene:e})=>e?.into==="sill"&&e.playedFor>=1)(l)?"gone":rb(l,rn,a)?"climb":null,!o&&null===i),rE=kA(rE,ru(s,rn),t),{inside:null,shown:{outside:u,moving:(({scene:e,shot:{x:t,y:r,z:a},roamer:{scale:l}},{ladder:n,cube:s})=>e?.into==="cube"&&t>s.max[0]?function(e,{foot:t,top:r,rungs:a},l){let[,n,s]=e,o=(0,tm.m)((0,eu.f)(tN,-1));return rd.flatMap((i,u)=>{let[f]=a.filter((e,t)=>t%2===u).toSorted((e,t)=>Math.abs(e-n)-Math.abs(t-n)),c="left"===i?1:-1;if(void 0===f)return[];let h=(f-t[1])/(r[1]-t[1]),d=[t[0]+(r[0]-t[0])*h,f,t[2]+.11*c*l],m=[e[0],n-.22*l,s+.19*c*l];return Math.hypot(d[0]-m[0],d[1]-m[1])>.7*l?[]:(0,rc.I)(tb(d),o,tb(m),i,l,rh)})}([t,r,a],n,l):[])(l,rn),lens:kT(rE,(({exposure:e,lids:t})=>({exposure:p$.exposure*e,eyelids:t}))(s))}})},ladderGone:()=>rT,lensIn:(e,t)=>kT(rE=kA(rE,e,t)),held:(e,{walk:t,strafe:r})=>{if("seen"===rF&&0===t&&0===r&&(rF="free"),!(({n:e,x:t,y:r})=>1===e&&t===ro.x&&r===ro.y)(e.pose))return e;let a={...e,pose:rf(e.pose)};if("seen"===rF)return a;let l=(({u:e,v:t,eyeAbove:r,yaw:a,elevation:l})=>{let[n,s,o]=tw([e,r,t]);return{x:n,y:s,z:o,yaw:(0,tm.j)(a),elevation:l,roll:0,...t4}})(a.pose),{scale:n}=a.pose;if("free"===rF){let e;e=rR(),rA=rp(rg(l,n,rn.land,e),{track:function(e,t,{land:r,cube:a}){let l=a.max[0]+.5*t,n=t$*t,s=r.height(l,e.z)+n,{y:o}=e,i=Math.sqrt(2*Math.max(0,o-s)/9.8),u=.2+i;return t0([{mark:0,...e,roll:0},{mark:.2,x:a.max[0]+.15*t,y:o},{mark:u,x:l,exposure:1,ease:"linear"},{mark:u,y:s,ease:"in"},{mark:u+.12,y:s-.3*n,ease:"out"},{mark:u+.55,y:s}],[[u,{cue:"landing",speed:9.8*i/tp.G}]])}(l,n,rn),playedFor:0,into:"island"},rv)}else{let e;r_=a,rF="seen",e=rR(),rA=rp(rg(l,n,rn.land,e),{track:function(e,t,{cube:r,ladder:a}){let l=r.max[0]+.25*t,n=e.y-.1*t,[s,o,i]=a.foot,{yaw:u,far:f}=t3([l,e.z],[s,i]),c={x:l,y:n,yaw:t2(u,e.yaw),elevation:Math.atan2(o-n,f)};return t0([{mark:0,...e,roll:0},{mark:.7,...c},{mark:1.9,...c},{mark:3.2,...(0,E.O)(e,"y","yaw","elevation"),x:r.max[0]-.5*t}],[[1.3,{cue:"say",moment:"wonder"}]])}(l,n,rn),playedFor:0,into:"sill"},rv)}return a}}),aE=(el={...K,taken:e=>ao?.without(e)??null,contact:()=>an?.footfall({kind:"kill"})},rD=globalThis.matchMedia("(prefers-reduced-motion: reduce)"),rP=null,rC="seen",rW=null,{seen:e=>{let t;return null===rP?e:(t=rP.room,{...e,mannequins:new Map(e.mannequins).set((0,Z.h)(t),null)})},frame:(e,t,r)=>{let a=u.death();if(null===rP){let l,n,s,o;if(null===a)return rW={eye:e,dt:t},null;l=f3(a.pose),n=e.n===l.n&&1>Math.hypot(...(0,l_.C)(l,e))&&e.eyeAbove>0?e:l,s=el.taken(f2(a)),o=null!==r.settingOf(n),rP={scene:function(e,t){let{pose:r,pace:a,by:l,still:n}=t,{scale:s}=e.by,[o,i]=(0,l_.C)(r,l??f2(e)),u=Math.atan2(i,o),f=null===l?function(e,t){for(let r=0;r<=12;r+=1)for(let a of[1,-1]){let l=t+a*r*f1/24;if(f4(e,l,f0.ahead))return l}return t}(r,u):u,c=null===l?function(e,t){let{ahead:r,farthest:a}=f0,l=r;for(;l<a&&f4(e,t,l+.04);)l+=.04;return l}(r,f):Math.hypot(o,i),h=Math.abs((0,N.D)(f-r.yaw))/Math.PI,{sidesPerSecond:d,jaws:m,aboutTurn:p}=fJ,g=n?.5:m+Math.max(0,c-.18)/d+h*p,v=(e,t)=>{let r=n?0:t*g/2;return f5(e+r)?r:0};return{...t,contact:g,comesFrom:f,outset:c,slides:[v(r.u,a[0]),v(r.v,a[1])],scale:s,seed:l?.seed??fU(`death/${String(e.at)}`)}}(a,{pose:n,pace:n===e?(e=>{if(null===rW||0===rW.dt||rW.eye.n!==e.n)return[0,0];let[t,r]=(0,l_.C)(rW.eye,e);return Math.hypot(t,r)/rW.dt>1.5*eG.j?[0,0]:[t/rW.dt,r/rW.dt]})(e):[0,0],by:o?s:null,epochMs:Date.now(),still:rD.matches}),room:(0,Z.T)(a.pose.room),t:o?0:-.9}}else null!==r.settingOf(rP.scene.pose)&&(rP.t+=t);u.tend();let{scene:l,room:n,t:s}=rP,{pose:o,killer:i,epochMs:f}=function(e,t){let{pose:r,epochMs:a,contact:l,comesFrom:n,slides:s,scale:o,still:i}=e,{u,v:f,eyeAbove:c,yaw:h,elevation:d}=r,m=function({outset:e,contact:t,still:r},a){if(r)return a<0?e:.205;let l=Math.min(e,.18);return(0,F.h)(e,l,(0,F.C)(a,0,t)**1.3)}(e,t),p=i?Number(t>=0):(0,F.k)((0,F.C)(t,0,.6*l)),g=i?0:(0,F.C)(m,.205,.18),v=i?0:.011*(0,F.C)(t,l,l+.3),w=1-(1-(0,F.C)(t,0,l))**2,b=i?0:.006*p*(1-g),x=Math.atan2(.345*o-c,m)*(1-g),y={...r,u:u+w*s[0]+v*Math.cos(n),v:f+w*s[1]+v*Math.sin(n),yaw:h+p*(0,N.D)(n-h)+b*Math.sin(43*t),elevation:(0,F.h)(d,x,p)+b*Math.sin(31*t)},k={...y,u:u+w*s[0],v:f+w*s[1]};return{pose:y,killer:function({by:e,comesFrom:t,scale:r,seed:a,epochMs:l,still:n},{eyeAbove:s,...o},i,u,f){let{u:c,v:h,...d}=function({n:e,x:t,y:r,u:a,v:l}){let[n,s]=[Math.floor(a),Math.floor(l)];return{n:e,x:t+BigInt(n),y:r+BigInt(s),u:a-n,v:l-s}}({...o,u:o.u+i*Math.cos(t),v:o.v+i*Math.sin(t)}),[m,p]=(0,l_.C)({...d,u:c,v:h},o),g=t+Math.PI,v=(e?.going.footfalls??0)+5*f;return{room:d,feet:[c,0,h],yaw:null===e?g:e.yaw+u*(0,N.D)(g-e.yaw),scale:r,going:n||f<0?sO.I:{footfalls:v,swiftness:eG.j},being:f<0?{state:"hunting",since:l,seed:a}:{state:"lunging",seed:a,since:null!==e||n?e?.since??l-1e3:l},watches:[c+m,s,h+p]}}(e,k,m,p,t),epochMs:a+1e3*t}}(l,s),c=s-l.contact;"seen"===rC&&c>=0&&(rC="hit",el.contact()),"hit"===rC&&c>=.3&&(rC="dark",u.rise());let h=u.purse();if("dark"===rC&&c>=2.1+4*(null===h)){let e,t;rC="risen",el.rise(null===(t=function(e,t){let r=null;for(let a of e){let e=Math.abs(a.n-t.n),[l,n]=function(e,t){let[r,a]=[2n*t.x+1n,2n*t.y+1n],l=BigInt(Math.abs(e-t.n));return e<t.n?[r>>l,a>>l]:[r<<l,a<<l]}(a.n,t),[s,o]=[2n*a.x+1n-l,2n*a.y+1n-n],i=s*s+o*o;(null===r||e<r.floors||e===r.floors&&i<r.across)&&(r={room:a,floors:e,across:i})}return r?.room??null}([...(e=h?.holdings??new Map).keys()].map(e=>(0,Z.T)(e)),n))?{...f6((0,R.x)(1)),ashore:"asleep"}:f9(nN(t,t=>e.has(t)),e))}let d=("seen"===rC||"hit"===rC)&&null!==r.settingOf(l.pose);return el.setDying(d?"seen":"dark"),{pose:o,moving:d?(0,kM.J)(i,f):[]}}}),aN=(e,t)=>null===t&&null===as.offHook()&&(({act:e})=>null===e)(e)&&null===e.match&&null===e.found,az=(e,t)=>{let{pose:r,door:a}=e;ao?.move(e);let l=aT.lensIn(r,t),n={pose:r,ladderGone:aT.ladderGone(),taken:(({pill:e})=>e)(e),door:(0,I.n)(a),pushed:ao?.ajar(aO())??null,handLight:function(e){let t=function(e){let{match:t,thrown:r,pose:a,act:l}=e;if(t?.state==="lit"){let{match:e}=a1(a,l,t);return{...a$(t,a.scale),foot:(0,aj.g)(e,a.scale,t.burnt)}}let n=r?.from.n===a.n?a3(r):null;if(null===r||null===n)return null;let{x:s,y:o}=r.from;return{...n,foot:(0,ei.Y)(n.foot,[Number(s-a.x),0,Number(o-a.y)])}}(e);if(null===t)return null;let{eye:r,up:a}=eY(e.pose),{foot:l,reaches:n,bright:s}=t;return{off:(0,ei.T)((0,ei.Y)(l,(0,eu.f)(a,n/2)),r),bright:s}}(e)};return 1===r.n?{...n,lens:l}:n},aF=(t,r)=>{let a=mQ(e.clientWidth/e.clientHeight);return{...az(t,r),moving:function(e,t=1/0){let{pose:r,thrown:a}=e,l=function(e,t){let{pose:r,act:a,match:l}=e,n=a?.act==="taking"?function(e,t){let{n:r,x:a,y:l,scale:n}=e,s={n:r,x:a,y:l},{from:o,to:i,gone:u,pinch:f,wristTurn:c,holds:h}=eZ(t),d=(0,X.f)(t.shelf),m=eY(e),[p,g]=[lh(o,m,d.centre,n),lh(i,m,d.centre,n)],v=(0,ei.c)(p.pill,g.pill,u),w={at:v,arm:(0,ei.c)(p.arm,g.arm,u),palm:(0,ei.c)(p.palm,g.palm,u),wristTurn:c},b=rI(w,f,n,s);if(!h)return b;let x=(0,rx.q)(rN(w),rL),y=(0,eu.f)(d.axis,0>(0,e$.f)(d.axis,x)?-1:1),k="shelf"===o?(0,j.y)(u,0,.35):"shelf"===i?1-(0,j.y)(u,.65,1):1;return[...b,...(0,lf.x)(v,(0,eU.f)((0,ei.c)(y,x,k)),1,s)]}(r,a):a?.act==="shrinking"?function(e,t,r){let{handsUp:a,turned:l}=er(t,r);if(a<=0)return[];let{n,x:s,y:o,scale:i}=e,{eye:u,ahead:f,right:c,up:h}=eY(e),[d,m,p]=ld;return[1,-1].flatMap(e=>{let t=[f,(0,eu.f)(c,e),h],r=(0,ei.Y)(u,(0,eu.f)((0,rx.q)(t,[d,m,p-(1-a)*.09]),i)),g=(0,eU.f)((0,rx.q)(t,[.9,-.3,.45])),v=t[1],w=(0,ei.v)(v,g),b=(0,eK.f)(g,w),x=0>(0,e$.f)(b,f)?b:(0,eu.f)(b,-1),y=l*Math.PI,[k,M]=[Math.cos(y),Math.sin(y)];return(0,rx.A)(r,[g,(0,ei.Y)((0,eu.f)(w,k),(0,eu.f)(x,M)),(0,ei.Y)((0,eu.f)(x,k),(0,eu.f)(w,-M))],i,{n,x:s,y:o},rk.I)})}(r,a.shrinkLook,a.actFor):lm(e,t)?.quads??[];return null!==l&&l.handsUp>0?[...n,...function(e,t,r){let{pose:a,act:l}=e,{n,x:s,y:o,scale:i}=a,u={n,x:s,y:o},{box:f,head:c,match:h,coming:d,drawn:m}=a1(a,l,t,r),{state:p,stateFor:g,caughtFor:v,burnt:w}=t,b={facing:eY(a),room:u},x=(0,aj.g)(h,i,w),y=null===f?[]:[...rI(f.coming,rG,i,u),...(0,ry.F)(f.at,i,u,aI(t.box))];return"empty"===p?y:[...y,...rI(d,"thrown"===p?1-(0,j.y)(g,0,.07):1,i,u),..."thrown"===p?[]:(0,aj.C)(h,i,u,w),...m>0?function(e,t,r,a){let l=aK[Math.floor(12*r)%aK.length]??aK[0],{right:n,up:s}=a.facing,o=.09*t;return l.map(([r,l])=>aH((0,ei.Y)(e,(0,ei.Y)((0,eu.f)(n,r*t),(0,eu.f)(s,l*t))),[[0,-o],[o,0],[0,o],[-o,0]],a,aC[2].paint,"flame"))}(c,2.2*m*rx.g*i,m,b):[],..."lit"===p?aU(x,a$(t,i).reaches,v,b):[],..."out"===p?aY(()=>({over:x,plume:aq*i}),g,b):[]]}(e,l,t)]:n}(e,t);return null===a?l:[...l,...function(e,t){let{from:r,was:a,thrownFor:l}=e,{n,x:s,y:o,scale:i}=r,u={facing:t,room:{n,x:s,y:o}},f=a2(e),c=e3(e),{leftFor:h}=c,{match:d,drawnAt:m}=f(c),p=a3(e),g=({downFor:e})=>(0,F.h)(a.burnt,1,(0,j.y)(e,0,1.2)),v="lit"===a.state?0:a.stateFor;return[...h>0?(0,aj.C)(d,m,u.room,g(c)):[],...null===p?[]:aU(p.foot,p.reaches,p.caughtFor,u),...aY(t=>{let r=e3({...e,thrownFor:Math.max(0,t-v)}),a=f(r);return{over:(0,aj.g)(a.match,a.drawnAt,g(r)),plume:aq*i*(0,F.h)(1,5,(({crossed:e})=>Math.min(1,e))(r))}},v+l,u,v+l+h)]}(a,eY(r))]}(t,a),sheet:ac.inHands(t,a)}},a_=(ef=an?.arcade??null,ed=an&&u,rq=null,rH=()=>rq??=(0,m7.f)(),rB=new Map,r$=({slot:e,built:{room:t}})=>(rB.has(t.n)||rB.set(t.n,function(e){if(pl(e))return null;let t=(0,aM.P)(e),r=pn.flatMap(e=>{var r;let a,l,n,s,o,i=(0,aM.L)(e,t);return i===(0,aM.L)(e,aM.O)?[]:[[e,(l=Math.min(...a=(r=i.lines).flat().map(([e])=>e)),s=Math.min(6,4/Math.max(n=Math.max(...a)-l,.01)),o=(4-n*s)/2,r.map(e=>e.map(([e,t])=>`${String(ps(o+(e-l)*s,4))}${String(ps((1-t)*6,6))}`).filter((e,t,r)=>e!==r[t-1]).join(" ")).join("|"))]]});return 0===r.length?null:Object.fromEntries(r)}(t.n)),rH().at(e,rB.get(t.n))),rU=ed&&(0,pe.f)(ed),rK=ed&&(0,pt.f)(ed),rY=ed&&function({onSeated:e,epoch:t},r){let a=new Map,l=t(),n=e=>{a.get(e)?.fed?.dispose(),a.delete(e)},s=()=>{for(let e of a.keys())n(e)},o=()=>{l!==t()&&(l=t(),s())},i=e(e=>{o();let{seat:t,machine:r}=e;if("refused"!==t){if("press"===t){let t=a.get(r);void 0!==t&&(({fed:e,early:t},{presses:r,until:a})=>{null!==e?e.feed(r,a):(t.presses.push(...r),t.until=Math.max(t.until,a))})(t,e);return}n(r),"free"!==t&&a.set(r,{coin:"coin"===t?e:null,early:{presses:[],until:0},fed:null,ranAt:performance.now(),isSeenOut:!1})}}),u=({coin:e,early:t},a)=>{if(null===e)return null;let l=r(a);if(l?.text!==e.text)return null;let n=(0,pO.f)(l,e.seed);return n.feed(t.presses,t.until),n},f=e=>{let t=a.get(e);return void 0===t||t.isSeenOut?null:t.fed};return{isTaken:e=>(o(),a.has(e)),frame:e=>{if(o(),0===a.size)return;let t=performance.now();for(let{standing:r,theirs:l}of e.flatMap(e=>{let t=a.get(e.id);return void 0===t?[]:[{standing:e,theirs:t}]}).toSorted((e,t)=>e.theirs.ranAt-t.theirs.ranAt)){let e=t+4-performance.now();if(e<0)return;l.fed??=u(l,r);let{fed:a,ranAt:n}=l;null!==a&&(a.run((t-n)/1e3,e),l.ranAt=t,l.isSeenOut=a.isOver()&&a.isCaughtUp())}},paint:(e,t)=>{let r=f(e);return r?.paint(t),null!==r},playAt:f,dispose:()=>{i(),s()}}}(ed,e=>r$(e).held()),eg=e=>{let t=r$(e),r=t.held(),a=t.play(ef?.speaker()??null);return null===r||null===a?null:(0,m9.f)({play:a,...(0,E.O)(r,"picture")},{hear:()=>{((e,t)=>{let r=r$(e).held();if(null===r)return;let a=(0,m8.Q)(m6.f.games(),{...(0,E.O)(r,"text"),...(0,E.O)(r.words,"title"),nth:null,best:t.standing().score,isFeat:t.isFeat(),places:[e.id]});m6.f.keepGames(a)})(e,a)},offer:()=>rU?.offer(e.id,a)??null})},rV=null,rZ=e=>{e.turn?.dispose(),e.turn=null},rX=()=>{null!==rV&&rK?.letGo(),rV?.pad.dispose(),null!==rV&&rZ(rV),rV=null},rQ=()=>{null!==rV&&(rV.isRising=!0)},rJ=()=>{null!==rV&&(rV.wantsUp=!0,rV.turn?.getUp()!==!1&&rQ())},r0=e=>{var t;let r=null===rV?null:(t=rV,t.turn?.isOver()===!0&&(rZ(t),t.wantsUp&&rQ()),null===t.turn&&t.isWanted&&!t.isRising&&(t.turn=eg(t.at),t.isWanted=null===t.turn),t.turn);return null!==rV&&null!==r&&(r.frame(rV.unspent,rV.bitsHeld,e),rV.unspent=0,!0)},r2={offered:r1=(e,t,r=null)=>{let a=null===rV?function(e,t){let[r]=t.filter(({built:t})=>(0,Z.h)(t.room)===(0,Z.h)(e)).flatMap(t=>{let{glass:r}=t.built,[a,,l]=pw(r),[n,s]=[a-e.u,l-e.v],o=Math.hypot(n,s),i=r.normal[0]*n+r.normal[2]*s<0,u=py(e,a,l),f=pb(r);return o<.36&&u<pp&&(i||f)?[{at:t,off:o}]:[]}).toSorted((e,t)=>e.off-t.off);return r?.at??null}(e,t):null;return null===a||null===r||function(e,{glass:t},r){let[a,,l]=pw(t);return py(e,a,l)<py(e,r.u,r.v)}(e,a.built,r)?a:null},take:(e,t)=>{let r,a,l,n,s,o=r1(e,t);return null!==o&&(rV={stoodAt:e,at:o,glided:0,isRising:!1,wantsUp:!1,pad:(r=(0,pk.f)(),a=null!==document.pointerLockElement,l=e=>{let{code:t,type:a,repeat:l}=e;if("keyup"===a)return void r.letGo(t);"Escape"===t&&e.stopImmediatePropagation(),"Escape"!==t&&"KeyE"!==t||l||rJ();let n=(0,pM.f)(t);void 0!==n&&(e.preventDefault(),r.take(t,n))},n=()=>{a&&null===document.pointerLockElement&&rJ()},s=()=>{r.dropAll()},globalThis.addEventListener("keydown",l,!0),globalThis.addEventListener("keyup",l,!0),globalThis.addEventListener("blur",s),document.addEventListener("pointerlockchange",n),{read:()=>r.look()|(0,sa.b)(),hold:e=>{0===e?r.letGo(pS):r.take(pS,e)},dispose:()=>{globalThis.removeEventListener("keydown",l,!0),globalThis.removeEventListener("keyup",l,!0),globalThis.removeEventListener("blur",s),document.removeEventListener("pointerlockchange",n)}}),bitsHeld:0,leant:ph,turn:null,isWanted:!0,unspent:0},rK?.take(o.id,rQ),!0)},eye:(e,t,r)=>{var a,l;let n;if(null===rV)return null;let s=rV;if(s.isRising&&0===s.glided)return rX(),null;let o=(s.isRising?-e:e)/.6;s.glided=Math.min(1,Math.max(0,s.glided+o));let i=r||s.isRising?0:s.pad.read();null===s.turn&&i>s.bitsHeld&&(s.isWanted=!0),s.bitsHeld=i,s.leant=function({tipped:[e,t],buttonDown:r},a,l){let n=e=>Number((a&e)!=0),s=l/.05,o=(e,t)=>e+(0,F.O)(t-e,-s,s);return{tipped:[o(e,n(sr.h.right)-n(sr.h.left)),o(t,n(sr.h.up)-n(sr.h.down))],buttonDown:o(r,n(sr.h.button))}}(s.leant,i,e),r||(s.unspent+=e);let u=function({glass:e,panel:t},{scale:r},a){let{n:l,x:n,y:s}=e.room,[o,i,,u]=e.corners,f=pw(e),c=pb(e),{height:h,lowered:d}=c?pv:pg,[m,,p]=(0,ei.T)(pw(t),f),g=c?(0,th.Z)((0,ei.Y)((0,th.F)(e.normal,.8775825618903728),(0,th.F)((0,th.Z)([m,0,p]),.479425538604203))):e.normal,v=Math.max(Math.hypot(...(0,ei.T)(u,o))/(2*Math.tan(eG.A/2)*h),Math.hypot(...(0,ei.T)(i,o))/(2*mQ(a)*.94)),[w,b,x]=(0,ei.Y)(f,(0,th.F)(g,v));return{n:l,x:n,y:s,u:w,v:x,eyeAbove:b,scale:r,yaw:Math.atan2(-g[2],-g[0]),elevation:-Math.asin(g[1])-d}}(s.at.built,s.stoodAt,t);return a=s.stoodAt,l=s.glided,n=(0,F.j)(0,1,l),{...a,u:(0,F.h)(a.u,u.u,n),v:(0,F.h)(a.v,u.v,n),eyeAbove:(0,F.h)(a.eyeAbove,u.eyeAbove,n),yaw:a.yaw+px(a.yaw,u.yaw)*n,elevation:(0,F.h)(a.elevation,u.elevation,n)}},getUp:rJ,played:()=>{if(null===rV)return null;let{at:e,turn:t}=rV;return{...(0,E.O)(e,"id"),...(0,E.O)(rV,"glided","leant"),play:t?.play??null,paint:r0}},heed:()=>{if(null===rV||rV.isRising)return null;let{turn:e}=rV;return{lives:e?.isInHand()===!0?e.play.standing().lives:null}},hold:e=>{rV?.pad.hold(e)},dispose:rX},r3=ef&&function({outlet:e},t,r){let a=new Map,l=(e,{outlet:t,stop:r})=>{a.delete(e),t.letGo(.25),setTimeout(r,250)},n=(l,n)=>{let s=t(l);if(null===s.held())return null;let o=e();if(null===o)return null;let i=(0,E.O)(o,"context","out"),u=r(l.id),f={outlet:o,stop:u?.hear(i)??s.call(i,n),of:u};return a.set(l.id,f),f};return{hear:(e,t,s,o)=>{var i,u;let f,c,h=(i=e.map(({id:e,built:{room:r,glass:a}})=>({id:e,reach:fH(es,t,{room:r,at:pw(a)})})),u=new Set(a.keys()),f=null===o?1:.3,c=({id:e,loudness:t})=>t*(u.has(e)?1.25:1),i.filter(({id:e})=>e!==o).map(({id:e,reach:t})=>({id:e,reach:t,loudness:f*fR(fO.machine,t)})).filter(({loudness:e})=>e>0).toSorted((e,t)=>c(t)-c(e)).slice(0,4));for(let[e,t]of a)h.some(t=>t.id===e)&&t.of===r(e)||l(e,t);for(let{id:t,reach:r,loudness:l}of h){let o=e.find(e=>e.id===t);if(void 0===o)continue;let i=a.get(t)??n(o,s);i?.outlet.place({...fL(r),levels:{heard:l}})}},dispose:()=>{for(let{stop:e}of a.values())e();a.clear()}}}(ef,r$,e=>rY?.playAt(e)??null),r5=pr,r4=globalThis.matchMedia("(prefers-reduced-motion: reduce)"),r6=null,r8=performance.now(),r7=(0,m4.D)(),r9=(0,m4.D)(p6.wide,p6.tall),ae=new Map,at=[],ar=null,{frame:e=>{let t,r,{frame:a,seenFrom:l,glasses:n,epochMs:s}=e;if(at=e.machines,r=Math.min(((t=performance.now())-r8)/1e3,.1),r8=t,r5=function(e,t,r,a=!1){let l=null===t?0:null===t.lives?.35:1,n=l>e.absorbed?1.2:.75,s=e.absorbed-l,o=(e.going+n*s)*r,i=Math.exp(-n*r),u=t?.lives??null,f=null!==u&&null!==e.lives&&u<e.lives,c=null===e.jolted?null:e.jolted+r;return{absorbed:Math.min(1,Math.max(0,l+(s+o)*i)),going:(e.going-n*o)*i,lives:u,jolted:null!==c&&c<1.3?c:f&&!a?0:null}}(r5,r2.heed(),r,r4.matches),rY?.frame(at),r3?.hear(at,l,s,r2.played()?.id??null),0===at.length&&null===ar)return[];let{eye:o}=(0,l_._)(a,l),i={eye:o,looks:mJ(l)},u=function(e,{eye:t,looks:r},a){return e.flatMap(({id:e,centredAt:l,faces:n})=>{let s=(0,ei.T)(l,t),o=Math.hypot(...s);if(o>3.4||(0,th.Y)(n,s)>=0)return[];let i=-.1>(0,th.Y)(r,s),u=o*(i?2.5:1)*(a.has(e)?.85:1),f=i?void 0:pa.find(({within:e})=>o<=e);return[{id:e,counts:u,stays:f?.every??1/0}]}).toSorted((e,t)=>e.counts-t.counts).slice(0,16).map(({id:e,stays:t})=>({id:e,stays:t}))}(at,i,new Set(ae.keys())),f=u.flatMap(({id:e})=>at.filter(t=>t.id===e));((e,t,{glasses:r},a)=>{let l=e.map(({id:e})=>e).toSorted((e,t)=>e.localeCompare(t)).join(" ");if(ar?.key===l&&ar.from===at)return;for(let e of(ar=0===at.length?null:{key:l,from:at},r.upload(t.map(e=>({...(0,E.O)(e,"id"),...e.glazing()}))),ae.keys()))t.some(t=>t.id===e)||ae.delete(e);let n=function(e,{eye:t},r){let a=new Map(r.map(({id:e},t)=>[e,t-r.length]));return e.map(e=>{let{id:r,centredAt:l}=e,n=Math.hypot(...(0,ei.T)(l,t));return{machine:e,turn:a.get(r)??n}}).toSorted((e,t)=>e.turn-t.turn).slice(0,48).map(({machine:e})=>e)}(at,a,e);(n.length>0||null!==rq)&&rH().seek(n.map(({slot:e})=>e))})(u,f,e,i),n.isReady()&&((e,t,{epochMs:r,glasses:a})=>{let l=performance.now(),n=()=>performance.now()-l>3,s=r2.played();for(let o of(null!==s&&t.has(s.id)&&s.paint(r7)&&(a.paint(s.id,r7),ae.set(s.id,l)),e.map(({id:e,stays:t})=>{let r=ae.get(e);return{id:e,late:void 0===r?1/0:(l-r)/t}}).filter(({late:e})=>e>=1).toSorted((e,t)=>e.late===t.late?0:t.late-e.late).map(({id:e})=>e))){let e=t.get(o);if(void 0===e)continue;let s=r$(e);!a.isTitled(o)&&s.marquee(r9)&&a.title(o,r9);let i=s.held(),u=null===i?[]:rU?.at(o,i);if((rY?.paint(o,r7)===!0||s.show({epochMs:r},r7,u))&&(a.paint(o,r7),ae.set(o,l),n()))return}})(u.map(({id:e,stays:t})=>({id:e,stays:n.isTitled(e)?t:Math.min(t,120)})),new Map(f.map(e=>[e.id,e])),e);let c=r2.played();return rK?.tell(c?.play??null),f.flatMap(({id:e,centredAt:[t,r,a],built:{panel:n}})=>{if(c?.id===e){let{leant:e,glided:t}=c,r=r4.matches?Math.floor(t):(0,F.j)(.4,1,t);return[...pm(n,e),...function(e,{normal:t,room:r},{ball:a,fingertip:l},n){if(n<=0)return[];let{scale:s}=e,o=rj(eY(e),s),i=(e,r)=>{let a=([e,t,a])=>o([e,"right"===r?t:-t,a]);return{at:(0,ei.c)(a(lg),e,n),arm:a(lp),palm:(0,eu.f)(t,-1),side:r}};return[...rz(i(a,"left"),rk.$,rk.z,s,r),...rz(i(l,"right"),rk.x,lv,s,r)]}(l,n,function(e,t){let{normal:r}=e,{top:a,button:l,stands:n}=pd(e,t);return{ball:a,fingertip:(0,ei.Y)(l,(0,th.F)(r,n+(1-t.buttonDown)*pc))}}(n,e),r)]}return Math.hypot(t-o[0],r-o[1],a-o[2])>1.6?[]:pm(n,ph)})},offers:aa=(e,t)=>{let r=r2.offered(e,at,t);return null===r?null:rY?.isTaken(r.id)===!0?"taken":"play"},take:e=>"play"===aa(e)&&r2.take(e,at),...(0,E.O)(r2,"eye","getUp","hold"),absorbed:()=>r6??function({absorbed:e,jolted:t}){if(null===t)return e;let r=t/1.3;return e*(1-.28*(4*r*(1-r))**2)}(r5),absorb:e=>{r6=e},quit:r2.dispose,dispose:()=>{r2.dispose(),rK?.dispose(),r3?.dispose(),rY?.dispose(),rq?.dispose(),rq=null}}),aG=(e,t,r)=>{if(null!==as.offHook())return null;let a=t?.shelf??null,l=lz(e,{...r,shelf:a,isDoor:aL});return l?.at==="sign"&&aN(e,null)&&null!==a_.offers(e.pose,r.sign?.at)?null:l},aD=function(e,{start:t,arcade:r,others:a,copy:l,lots:n,altered:s,hung:o,onFrame:i,onHeard:u,offHook:f,now:c,onError:h,onUnsupported:d}){let m,p,g,v,w=t,b=null,x=[],y=null,k=null,M=null,S=null,O={},R=null,L=null,A=null,N=null,z={},I=null,F=null,_=null,D=(0,sf.A)(()=>I),j=0,P=()=>null!==k&&null!==(0,nt.T)(k,c()),C=e=>`${(0,Z.h)(e)}#${String(j)}#${null===k?"":`${(0,Z.h)(k)}${String(k.isEast)}${P()?">":""}`}`,W=null,q="",H=null,B=null,$=0,U=performance.now(),K=!1,Y=Promise.withResolvers(),{hinted:V,...X}=(m="high",p=null,g="high",globalThis.addEventListener("keydown",v=({code:e,repeat:t,ctrlKey:r,metaKey:a})=>{e!==xY||t||r||a||(m=xK[m],p=performance.now())}),{ratioFor:e=>{let t,r;return t=g=e?m:"high",r=globalThis.devicePixelRatio,xU[t]*r},detail:()=>xU[g],hinted:e=>{let t;return null!==p&&performance.now()-p<2e3?(t=m,`quality-${t}`):e},dispose:()=>{globalThis.removeEventListener("keydown",v)}}),Q=()=>L??s(),J=function({copy:e,lots:t,emptied:r,onError:a,renderer:l}){let n=null,s=null,o=Promise.resolve(),i=async(a,o,i)=>{let u=ge((0,nt.V)(i)),f=await xO(u,e,t(),null,i),c=f.faces(null,r()),h=wi([c]);await Promise.all([l()?.prepare(h,o.n),l()?.prepare([i.n])]),s===a&&(l()?.uploadBeyond(c,o.n),n={key:a,way:o,far:i,mesh:f,floors:new Set(h)})};return{through:({door:e,leaf:t,at:r,frame:l,mesh:u,others:f,...c})=>{let{epochMs:h,portalNear:d,...m}=c;if(e?.n!==l.n)return null;let p=(0,nt.b)(e,r),g=(0,nt.T)(p,h);if(null===g)return null;let v=`${xF(p)}>${xF(g)}`;if(n?.key!==v&&s!==v&&(s=v,o=i(v,p,g).catch(a)),null===n||xF(n.way)!==xF(p))return null;let w=(0,nt.G)(l,p,n.far),{mesh:b,floors:x}=n,{rooms:y}=b,k=f?.draw(b,x,{epochMs:h,portalNear:d}),M=[...k?.quads??[],...xN(b,h/1e3)];return{rooms:y,moving:0===M.length?null:b.stood(M),badges:b.badges(k?.badges??[]),seen:{...function({from:e,to:t,turn:r},{viewProjection:a,eye:l}){let n=Math.cos(r),s=Math.sin(r),o=t.u-(n*e.u-s*e.v),i=t.v-(s*e.u+n*e.v),u=Float32Array.of(n,0,s,0,0,1,0,0,-s,0,n,0,o,0,i,1),[f,c,h]=l,d=[f-o,c,h-i];return{viewProjection:(0,dY.F)(a,u),eye:[n*d[0]+s*d[2],c,-s*d[0]+n*d[2]]}}(w,m),fire:gl((0,nt.V)(n.far),k?.fires??[])},opening:function({u:e,v:t},{isEast:r,toward:a}){let l=(e5.z.to-e5.z.from)/2,n=a*nY.e,s=(a,l)=>r?[e+n,l,t+a]:[e+a,l,t+n],{height:o}=e5.z,[i,u,f,c]=[s(-l,0),s(l,0),s(l,o),s(-l,o)],h=[i,u,f,i,f,c].flat();if(18!==h.length)throw Error("A doorway opening is two triangles");return Float32Array.from(h)}(w.to,p),door:u.stood([...(0,nY.g)(e),...t])}},settled:async()=>o}}({copy:l,lots:n,emptied:Q,onError:h,renderer:()=>K?null:I}),ee=x$(T.H.seed,p9.t,h),et=()=>null===b?"":(0,Z.h)(b.room),er=async(e,t,r)=>{let a=await xO(e,l,n(),r,null,P()),s=et(),o=Q(),i=a.faces(b,o),u=xz(a,i,e);await Promise.all([I?.prepare(u),1===e.n?I?.prepareOutside():null]),K||null===I||(I.own.upload(i),q=s,H=o,W={key:t,pose:e,mesh:a,lenses:new Set(u)})},ea=e=>{let t=C(e);if(B?.key!==t){let r=er(e,t,k);r.catch(h),B={key:t,done:r}}return B},el=()=>{if(null===I||null===F)return;let t=R??A,l=null===t?gr(w):gt;if(W?.key!==C(l)&&ea(l),null===W||!function(e,t){if(e.n===t.n){let r=BigInt(mX),a=e=>e<=r&&e>=-r;return a(t.x-e.x)&&a(t.y-e.y)}let[r,a]=e.n<t.n?[e,t]:[t,e];return a.n-r.n==1&&(0,Z.h)((0,uc.m)(a))===(0,Z.h)(r)}(W.pose,l))return;let n=1===W.pose.n;if(null!==t&&!n)return;let o=Q();(et()!==q||o!==H)&&(I.own.upload(W.mesh.faces(b,o)),q=et(),H=o);let{key:i,lenses:h,mesh:d}=W,m=c(),p=p7(m),g={epochMs:m,portalNear:ee.near},v=d.leaf(k),y=r.frame({frame:W.pose,seenFrom:l,...(0,E.O)(d,"machines"),...(0,E.O)(I.own,"glasses"),epochMs:m}),L=a?.draw(d,h,g),T=F(W,{...g,clock:p,world:s(),offHook:f(),among:[...x,...y,...v,...O.moving??[]],walkers:L?.quads??[],badges:L?.badges??[]});_?.(W,null===t?S:null),u(T,t?.outside??w);let{width:G,height:D}=e,{eye:j,side:P}=null===t?(0,l_._)(W.pose,l):{eye:tb(t.outside.eye),side:1},B=P*l.scale,$=l.n-Math.log2(l.scale),U=n&&(null!==t||1===l.n),K={viewProjection:m0(null===t?l:(({yaw:e,elevation:t})=>({yaw:(0,tm.r)(e),elevation:t}))(t.outside),j,G/D,B,U?{roll:t?.outside.roll,far:m1}:{}),eye:j},V={...K,door:k,leaf:v,at:l,frame:W.pose,mesh:d},er=null===t?J.through({...V,...g,others:a}):null;a?.view(d.rooms,er?.rooms),!(h4>0)&&(I.draw({...K,handLight:M,absorbed:r.absorbed(),through:er,fire:gl(W.pose,[...O.fires??[],...L?.fires??[]]),clear:gs($),detail:X.detail(),waking:null!==t,lens:t?.lens??(U?O.lens??N:null)??(h.has(l.n)?l.n:W.pose.n),outdoors:U?{...null===t?(({viewProjection:e,eye:t})=>({viewProjection:(0,dY.F)(e,m2),eye:tw(t)}))(K):(({eye:e,yaw:t,elevation:r,roll:a},l)=>({viewProjection:m0({yaw:t,elevation:r},e,l,e5.F,{roll:a,far:d0.q}),eye:e}))(t.outside,G/D),...(0,E.O)(R??z,"ladderGone")}:null,...p}),i===C(l)&&(a?.met()??!0)&&Y.resolve())},en=()=>{hP(e,X.ratioFor(null!==R||null!==A||1===gr(w).n))},es=e=>{var t,r;let a=Math.min((e-U)/1e3,.1);U=e;let{outside:l,lens:n,ladderGone:s,...o}=i(w,a,{...W?.mesh??xv,portalNear:ee.near});({pose:w,taken:b,moving:x}=o),t=y=o.door??O.door??null,r=o.pushed??null,k=null===t||null===r?t??r:(0,nK.Q)(t,r)&&r.angle>t.angle?r:t,M=o.handLight??O.handLight??null,S=o.sheet??O.sheet??null,b??=O.taken??null,z={ladderGone:s},N=n??null,A=void 0===l?null:{outside:l,lens:n??p$},en(),el(),$=requestAnimationFrame(es)};(async()=>{var t;let r,a,l,n=await x4(e,pB,h);K?n?.dispose():null===n?d():(I=n,F=xI(n.own,xL({onError:h},{hung:o})),t=n.own,r=!1,a=null,l=0,_=({mesh:e,lenses:n},s)=>{let o=s?.facets.every(({room:e})=>n.has(e.n))&&null!==s?(({stood:e},{sheet:t,facets:r,drawing:n})=>{n!==a&&(l+=1),a=n;let s=(0,G.u)(t),o=t=>e(t.map(e=>({...e,surface:"held"})));return[{id:`held/${s}/${String(l)}`,image:xT((e,t)=>{hL(e,t,s),hG(e,n,t)}),scenery:o(r)},{id:`held/${s}/back`,image:xT((e,t)=>{dl(e,t,s)}),scenery:o((0,G.z)(r))}]})(e,s):[];(r||o.length>0)&&t.uploadHeld(o),r=o.length>0},D.settle(I),$=requestAnimationFrame(es))})().catch(e=>{h((0,lw.a)(e))});let eo=async e=>{await ea(e).done,en(),el(),await J.settled(),el(),await I?.drawn()};return{ready:async()=>Y.promise,setPose:async(e,t={})=>{await Y.promise;let{absorbed:a=null,emptied:l}=t;r.absorb(a),w=e,O=t,R=null,L=void 0===l?null:{taken:new Set(l),pens:new Set(l)},({door:k=null,handLight:M=null,sheet:S=null,taken:b=null}=t),y=k,await eo(gr(e))},setEye:async(e,t=p$,{moving:r=[],...a}={})=>{await Y.promise,R={outside:e,lens:t,...a},O={moving:r},await eo(gt)},here:()=>{if(null!==R||null!==A||null===W)return null;let t=2*Math.atan(mQ(e.width/e.height)),r=mX*w.scale;return{pose:w,across:t,reach:r,opened:y,ajar:k,epochMs:c(),walkers:a?.positions}},adapter:()=>I?.adapter??"none",...D.timed,hinted:V,refresh:()=>{j+=1},dispose:()=>{K=!0,cancelAnimationFrame($),X.dispose(),ee.dispose(),I?.dispose()}}}(e,{arcade:a_,others:ao,start:t,copy:o,lots:s?()=>m5:i,altered:()=>aE.seen(ah.altered()),...(0,E.O)(as,"offHook"),...(0,E.O)(ac,"hung"),onFrame:null===al?aS.onFrame:(t,r,a)=>{var l,n,s;let o=aE.frame(t,r,a);if(null!==o)return a_.quit(),ac.rest(),{...o,taken:null};let i=al.read(),u=C()?eW:i;if(aT.isOut()){let e=aT.frame(u,r);return null===e.inside?(ao?.ashore(rf(t)),{pose:t,taken:null,ladderGone:aT.ladderGone(),...e.shown}):aF(aw=e.inside,r)}null!==u.slot&&(ah.slot(u.slot,aw.match),x());let c=a_.eye(r,e.clientWidth/e.clientHeight,C());if(null!==c)return p("leave"),ac.rest(),{...az(aw,r),pose:c,moving:[]};let h=ai(t),d={...aw,pose:t},m=aA(d,a),v=aG(d,h,m),k=u.use&&!as.press(d,v,aO()),M=k&&v?.at==="sign"?a.signOf(t):null;if(k&&aN(d,v)&&a_.take(t))return ay(),f(t.n),S(!1),aF(aw,r);let O=k&&(!(({act:e})=>null===e)(aw)||ah.press(v,d)),L=u.fire&&(!(({act:e})=>null===e)(aw)||ah.fire(lN(d,m),d));aw=function(e,t,r,a,l,n=lE){let{isDoor:s,beyond:o}=a,i={...e,door:(0,I.t)(e.door,s)},{pose:u,act:f,door:c}=i,h=t.use?lz(i,{...n,shelf:l?.shelf??null,isDoor:s}):null,d=t.fire?lN(i,n):null,m={...a,ajar:(0,I.F)(c)},p=function(e,t){let{pose:r,act:a,pill:l}=e;return null===l||a?.act==="taking"||null!==t&&function(e,t){let{eye:r,ahead:a}=eY(e),l=(0,eU.f)((0,ei.T)((0,X.f)(t).centre,r));return(0,e$.f)(a,l)>.3153223623952687}(r,t.shelf)?e:{...e,pill:null}}(function(e,t,r,a,l,{aim:n,target:s}){let{pose:o,act:i}=e;return i?.act==="taking"?eQ({...e,act:i},t,r):i?.act==="lighting"?eF({...e,act:i},t,r):i?.act==="pinning"?e_({...e,act:i},t,r):i?.act==="shrinking"?function(e,t,r,a){let{pose:l,act:n}=e,{shrinkLook:s,actFor:o,yaw:i,elevation:u}=n,f=o+r,c=(({hands:e,glance:t})=>e+t>0?.4+e+t:0)(s),h=eB(o<c?{...l,yaw:i,elevation:u}:l,lD(t),r,a),d=f<c?(({aside:e,toHands:t},r,a)=>({yaw:r+e,elevation:a+(-1-a)*t}))(er(s,f),i,u):(0,E.O)(h,"yaw","elevation"),{sayAt:m,moment:p}=s,g=2**-(0,j.y)(f,0,2),v=f>=Math.max(2,c);return{...e,pose:{...l,...d,scale:g,eyeAbove:eG.$*g},act:v?null:{...n,actFor:f},cues:o<m&&f>=m?[{cue:"say",moment:p}]:D}}({...e,act:i},t,r,a):i?.act==="falling"?function(e,t,r,a){var l,n;let s,{pose:o,act:i}=e,u=i.actFor+r,f=eB(o,lD(t),r,a);if(u>=lC){let t;return{...lG((t={...f,...i.to},{...(0,l_.o)(t),scale:1,eyeAbove:eG.$})),...(0,E.O)(e,"match"),act:{act:"landing",actFor:0},cues:[{cue:"landing",speed:lP/.5},{cue:"say",moment:"landing"}]}}return{...e,pose:{...f,...(l=i.from,n=i.to,s=(0,j.y)(u,0,lj),{u:l.u+(n.u-l.u)*s,v:l.v+(n.v-l.v)*s}),eyeAbove:Math.max(-l_.S,.16*u-.4*u*u)+eG.$*o.scale},act:{...i,actFor:u},cues:D}}({...e,act:i},t,r,a):null===i&&null!==t.goTo&&t.goTo>=1&&t.goTo<=ea.L?lG({...(0,R.x)(t.goTo),...(0,E.O)(o,"yaw","elevation")}):null===i&&n?.at==="pill"&&null!==l?eQ(function(e,t){let{pose:r}=e,{n:a,yaw:l,elevation:n}=r;return{...e,act:{act:"taking",stage:"reaching",actFor:0,asks:1===a,...t,yaw:l,elevation:n,aim:em(r,(0,X.f)(t.shelf).centre),from:"down",wristTurn:0},cues:D}}(e,l),t,r):null===i&&null!==s?eF(function(e,t){let{pose:r,match:a}=e,l=(0,ei.X)(eh(r,ec(t)).yaw),n=(0,ei.T)(t,(0,eu.f)(l,.008)),s=em(r,n),o={...ep(r,s,.1),...(0,E.O)(s,"yaw")};return{...e,act:{act:"lighting",...eN(r,n,o,a?.state==="lit")},cues:D}}(e,s),t,r):null===i&&null!==t.pin?e_(((e,t)=>{let{pose:r,found:a}=e,{centred:l}=t;return{...e,act:{act:"pinning",...eN(r,l,em(r,l),$(a)),...(0,E.O)(t,"faceward")},cues:D}})(e,t.pin),t,r):function(e,t,r,a,l){let n,{pose:s,act:o}=e,i=eB(s,t,r,a),u=(o?.actFor??0)+r,f=null!==o&&u<.5,c=f?{...i,eyeAbove:eG.$*(1-.3*Math.sin(Math.PI*Math.min(1,Math.max(0,u/.5))**.6))}:i,h=Math.hypot(...(0,l_.C)(s,c))/s.scale,d=e.strode+h,m=.15*eD(t),p=d>=m&&r>0,g=p?[{cue:"step",strength:Math.min(1,h/r/eG.j)}]:D,v={...e,pose:c,strode:p?d%m:d};if(f)return{...v,act:{act:"landing",actFor:u},cues:g};if(c.scale<1&&null!==l&&(n=l.quarter,(0,A.k)(c,n)<lB)){var w;let e,t=(0,E.O)(c,"u","v");return{...v,act:{act:"falling",actFor:0,from:t,to:(w=l.quarter,e=(0,A.H)(w),{u:l$(t.u,e.u),v:l$(t.v,e.v)})},cues:[...g,{cue:"jump"}]}}return{...v,act:null,cues:g}}(e,t,r,a,l)}(i,t,r,m,l,{aim:h,target:d}),l),g=p.act?.act,v=function(e,t,r,a,l){let n,{act:s,found:o}=e,i=s?.act==="pinning"||null===s&&t.act?.act==="pinning";if(i)return V(t.found,{told:null,spread:null,penSeen:null,isPinning:i},a);let u=null===s&&l?.at==="find";return V(u?(n=l.find,{...H,find:n,stage:"reaching",wasCarried:!1,told:null}):(({act:e,match:t},{fire:r,view:a,match:l},n)=>null!==e||null!==n||(r||a)&&null!==t||null!==l&&"denied"!==l)(e,r,l)?null:o,{told:u?null:r.told,spread:null===s?r.spread:null,penSeen:null===s?r.penSeen:null,isPinning:i},a)}(i,p,t,r,h),w=function(e,t,r,{busy:a,tucked:l,isLighting:n,isCalled:s}){let{match:o,left:i,fire:u,view:f,isLowered:c}=t;if(null===e){var h;return eE(a||null===(h=o)||"string"==typeof h?null:"view"in h?ey(h.view,null):ex(h.box))}let d=c&&"fresh"===e.state&&!e.isEager,m=e.stateFor+r,p=l?eL(e.handsUp,0,r/.25):eL(e.handsUp,e.away||d?0:1,r/.5),g=null===e.flickedFor?null:e.flickedFor+r,v="lit"===e.state?.1+.9*(0,F.C)(m,0,ev.$):e.burnt,w="lit"===e.state||e.caughtFor>0?e.caughtFor+r:0,b=function(e,t,r){if(null===e)return null;let a=e.isOver?e.viewedFor:e.viewedFor+t,l=e.isOver||r||a>=2.9,n=l?Math.max(0,e.broughtUp-t/.3):Math.min(1,e.broughtUp+t/.45);return l&&0===n?null:{...e,viewedFor:a,isOver:l,broughtUp:n}}(e.viewing,r,a||l||d||s||u||f||e.away||null!==o&&"denied"!==o),x={...e,stateFor:m,caughtFor:w,burnt:v,handsUp:p,flickedFor:g,viewing:b},y=null===o||a?x:function(e,t){if("denied"===t)return e;if("object"==typeof t&&"view"in t){var r;let a;return r=t.view,a=eO(e),"struck"===e.state?e:ek(e)||eS(e)?{...e,guest:r,next:a,away:e.away||ek(e)}:{...eT(e,a),guest:r}}let a={...e,guest:null},l="away"===t?null:t.box;if(a.viewing?.isGuest===!0&&!a.away)return{...a,away:!0,next:l};if(eS(a))return ek(a)&&l===a.box?{...a,away:!1,next:null}:{...a,next:l===a.next?null:l};if("struck"===a.state)return a;let n=l===a.box?null:l;return ek(a)?{...a,away:!0,next:n}:eT(a,n)}(x,o);if(y.away&&0===p){let e=function(e,{left:t,successor:r}){let{box:a,next:l,state:n}=e;return 0===t&&(l===a||"thrown"===n)&&(null===l||l===a)?r:l}(y,t),{guest:r,isEager:a}=y;return null===r||a?eE(null===e?null:ex(e,a)):eE(ey(r,e))}if("thrown"!==y.state&&(g??0)>=.25)return{...eE({...eA(y,"thrown"),away:!0}),letGo:y};switch(y.state){case"fresh":{if(0===i&&!y.away)return eE({...eA(y,"empty"),away:!0,next:y.box});let t=y.isEager||u&&!a;if(t&&!a&&eM(y))return eE({...eA(y,"struck"),isEager:!1});let r=f&&null===e.viewing&&!y.away&&!t&&!a&&!l&&!d;return eE({...y,isEager:t,viewing:r?ew(!1):b})}case"struck":if(m>=.45)return eE(eA(y,"lit"),[{cue:"match",does:"flares"}]);return eE(y,e.stateFor<.25&&m>=.25?[{cue:"match",does:"rasps"}]:D);case"lit":{let e=m>=ev.$&&!n;if(e||"denied"===o)return eE({...eA(y,"out"),next:y.box},[{cue:"match",does:e?"burns down":"goes out"}]);return eE(y)}case"out":return eE(m>=.6&&!l?eT(y,y.next):y);case"empty":{let e=null===b||b.isOver;return eE({...y,away:y.away||e,isEager:y.isEager||u&&!a})}case"thrown":return eE(y);default:throw TypeError(`Not a state: ${String(y.state)}`)}}(p.match,t,r,{busy:null!==f,tucked:null!==v.found||"taking"===g||"shrinking"===g,isLighting:f?.act==="lighting",isCalled:null!==h}),b=(({pose:e,thrown:t},r,a,l,n)=>null===r?function(e,t){if(null===e)return{thrown:e,cues:D};let r=e.thrownFor+t,a=e1(e),l=e.thrownFor<a&&r>=a;return{thrown:r>=e2(e)+1.1?null:{...e,thrownFor:r},cues:l?[{cue:"match",does:"lands"}]:D}}(t,a):{thrown:function(e,t,r,a){let{x:l,y:n,yaw:s,elevation:o,scale:i}=t,[u,f]=[Math.cos(s)*i,Math.sin(s)*i],{aside:c}=e0,h=function(e){let{near:t,far:r,under:a}=e0,l=eG.$/Math.tan(Math.max(.01,a-e));return(0,F.O)(l,t,r)}(o),d=(0,z.Z)(t,h*u-c*f,h*f+c*u,r),[m,p]=[Number(d.x-l),Number(d.y-n)];return{from:t,was:e,landing:{u:d.u+m,v:d.v+p},plunging:!(0,Z.C)(d.n,d.x,d.y)||0===m&&0===p&&null!==a&&(0,A.k)(d,a)<eJ.d/2,thrownFor:0}}(r,e,l,n?.quarter??null),cues:D})(p,w.letGo,r,m,l),x={...p,...(0,E.O)(w,"match"),...(0,E.O)(v,"found"),...(0,E.O)(b,"thrown"),cues:[...p.cues,...v.cues,...w.cues,...b.cues]},y=(0,I.H)(u,x.pose,x.door,o),k=null===y?x:{...x,...y},M=null===f&&null===k.act&&h?.at==="door"?h.door:null;return{...k,door:(0,I.q)(k.door,k.pose,M,r)}}(d,{...u,use:O,fire:L,isLowered:y(),...ah.heard(d),...ac.heard(d,a)},r,aR,h,m);let T=(0,I.I)(t,aw);T&&null===ap&&(l=aw.pose.n,globalThis.history.pushState(null,"",l5(l)));let{pose:N,cues:_,match:G,found:P}=aw=aT.held(aw,u);an?.body(_,N,aO());let W=(({act:e})=>null===e)(aw);u.goTo===N.n&&N.n!==t.n&&(ad=!1,ap=null,n=N.n,globalThis.history.replaceState(null,"",l5(n)),ao?.arrive(N));let q=aA(aw,a),B=aG(aw,h,q);ax(N,a.signOf(N),B),ah.follow(aw,{aim:B,target:lN(aw,q)}),as.follow(N,aO()),w(null!==G||null!==P),b(eO(G)),null!==M&&W&&ak(t,M),g((({act:e})=>e?.act==="taking"&&e.asks&&"inspecting"===e.stage&&e.actFor>=.7)(s=aw)?"ask":(({act:e})=>null===e)(s)&&B?.at==="pill"?"take":null),S(!0);let U=ab(N.n,al.shifted(),r);return p(as.way(B)??(aN(aw,B)?a_.offers(N):null)??(U?"run":null)),ap?.(N,W,r,T),aF(aw,r)},onHeard:(e,t)=>{let r=aO();an?.outside(aT.eye()??t,r);let a=ao?.bodies()??[];an?.gift(null!==u.told().gift),aT.isOut()||an?.rooms(e,a,aw.pose,r)},now:aO,onError:c,onUnsupported:()=>{h(!0)}});return s&&aS.install(aD,{setPill:g,setMatches:v,openInventory:k,carry:e=>{M(e),b(e.out),x(),S(!0)}}),{...aD,answer:e=>{al?.say(e)},press:e=>{al?.press(e)},...(0,E.O)(ah,"order"),...(0,E.O)(ac,"pin"),...(0,E.O)(a_,"getUp","hold"),dispose:()=>{al?.dispose(),globalThis.removeEventListener("keydown",av),e.removeEventListener("pointerdown",av),a_.dispose(),ao?.dispose(),an?.dispose(),aD.dispose()}}}(e,a,t.has(lY),{copy:m,lots:tA},st.E,{setFloor:P,setFailure:b,setMissing:y,setInReach:W,setDoor:B,setWay:e=>{K(tL.current?.hinted(e)??e)},setPill:J,setMatches:et,...eb,...tn,openInventory:ti,carry:tu,setFree:eC,open:tT,signIn:tx,jot:ts,offering:tt,setDying:e8,rise:t_});tL.current=l,await e9(l)}).catch(b),()=>{r=!1,tL.current?.dispose(),tL.current=null,P(null),e7()}},[m,tA,tF,t_,tT,ti,tu,tx,ts,tt,e8,e7,e9,eb,tn]),k)return(0,S.jsx)("p",{className:si.default.notice,children:a});if(x)return(0,S.jsx)("p",{className:si.default.notice,children:t});let tj=eP&&!u&&!td,tP="leave"===U,tC=to.held?.matchboxes??[],tW=function(e,{ways:t,pill:r,matches:a,door:l,offer:n,denials:s,tapped:o,atlas:i}){let u={ways:t,pill:r,matches:{...a,refused:s,away:null},door:l,offer:n,atlas:i,answers:{yes:"Y",no:"N"}};return e?{ways:{...t,...o.ways,run:""},pill:{...r,...o.pill},matches:{...u.matches,...o.matches},door:{...l,...o.door},offer:{...n,...o.offer},atlas:{...i,...o.atlas},...(0,E.O)(o,"answers")}:u}(ez,d),tq=null!==_&&!u,tH=(0,S.jsx)("canvas",{ref:v,className:si.default.cube,"aria-label":e,tabIndex:0}),tB=(0,S.jsx)(dB,{veiled:eX,copy:h});return e4?(0,S.jsxs)(S.Fragment,{children:[tH,tB]}):(0,S.jsxs)(S.Fragment,{children:[tH,tB,(0,S.jsxs)("div",{className:(0,l6.f)(si.default.over,null!==ta&&si.default.hush),children:[null!==_&&(0,S.jsx)("p",{className:si.default.floor,"aria-live":"polite",children:(0,l4.f)(r,{floor:_})}),ez&&eP&&!u&&(0,S.jsx)(su,{copy:{...(0,E.O)(g,"menu"),inventory:l.title},onMenu:f,onInventory:tf}),(0,S.jsx)(sh,{...tD}),(0,S.jsx)(dO,{gift:tR,isHome:tF.start?.ashore===null,copy:s,onThanked:st.E.thanked}),tq&&(0,S.jsx)(dM,{...(0,E.O)(m,"cubles"),told:s}),tP?ez&&(0,S.jsx)(so,{copy:g.arcade,sitting:tL}):(0,S.jsxs)(n8,{here:tG,lots:tA,touch:ez,copy:tW.atlas,onWhole:eg,children:[tj&&(0,S.jsx)(hQ,{boxes:tC,out:ef,copy:l.matchbox}),ez&&tj&&(0,S.jsx)(sw,{hasBox:null!==ef,hasSheet:tr,copy:g.hands,onPress:e=>{tL.current?.press(e)},onJot:e=>{ts(null,e)}})]}),(0,S.jsx)(cr,{prompt:null!==tz||td?null:ee,isTaxRead:tq&&null===tz&&!td,onBack:t_,pill:Y,isHandsUp:el,isSeated:tP,copy:tW,...(0,E.O)(m,"cubles"),...(0,E.O)(tW,"answers"),onAnswer:e=>{tL.current?.answer(e)},onAway:()=>{tt()||tL.current?.order("away")},children:null===tz?function({offer:e,door:t,ways:r},{inReach:a,atDoor:l,way:n}){return"yours"===a?e.hintYours:"theirs"===a?e.hintTheirs:null!==a?e.hint:l?t.open:null===n?"":r[n]}(tW,{inReach:C,atDoor:q,way:U}):""}),(0,S.jsx)(hJ,{boxes:tC,presses:ed,out:ef}),ez&&!eI&&eP&&(0,S.jsx)(dR,{copy:o,onShown:()=>{ej(!0)}})]}),(0,S.jsx)(h5,{...tE,...(0,E.O)(p,"away"),known:null!==tk,balance:tO?.balance??null,onSignIn:()=>{tI(),tx()},copy:m}),(0,S.jsx)(hZ,{...(0,E.O)(to,"opened","held"),copy:l,...(0,E.O)(m,"cubles"),onClose:tc,out:ef,...(0,E.O)(n,"sins"),onOrder:e=>{tL.current?.order(e),tc(),v.current?.click()},onJot:e=>{tc(),ts(null,e)}}),(0,S.jsx)(dw,{out:ta,...tl,denials:p,copy:i,...(0,E.O)(m,"cubles"),onPin:()=>{tL.current?.pin()}}),(0,S.jsx)(se.AccountDialog,{opened:!u&&(tv||"idle"!==tg.step.at),account:tg,owned:tM,copy:n,onLoggedOut:l0,...(0,E.O)(m,"cubles"),onClose:ty})]})}var kj=e.i(415740);e.i(815692);var kP=e.i(549975),kC=e.i(428499),kW=e.i(959552),kq=e.i(381686);let kH=84*Math.PI/180,kB=J.F.struct({tears:J.F.over(J.F.key({stretch:J.F.int}),J.F.struct({strike:J.F.pick(30),top:J.F.uniform(0,1),tall:J.F.uniform(.02,.12),aside:J.F.uniform(-.04,.04)}))}),{tears:k$}=(0,J.P)(kB,T.t),kU={quads:[],fires:[],badges:[]};async function kK({copy:e,lots:t,onError:r},a){let l,n,s,o,i=document.createElement("canvas"),u=await x4(i,pB,r);if(null===u)return null;let f=globalThis.matchMedia("(prefers-reduced-motion: reduce)"),c=new Set,h=new Map,d=x$(T.H.seed,p9.t,r),m=(l=new Map,n=a.epoch(),s=null,o=a.onPresence(e=>{let{id:t,pose:r}=e;null===r?l.delete(t):fZ(l,e,fK(r))}),{draw:(e,t,r)=>{a.epoch()!==n&&(n=a.epoch(),l.clear(),s=null);let{rooms:o}=e;s!==o&&a.film([...o.keys()])&&(s=o);let{body:i}=a.told(),u=a.standsAt();return kO(l,{own:null===i||null===u?null:{id:i,at:fK(u)},shows:({being:e})=>void 0!==e},e,t,r)},dispose:()=>{o(),l.clear(),null!==s&&a.film([])}}),p=xL({onError:r}),g=!1,v=0,w=new IntersectionObserver(e=>{for(let{target:t,isIntersecting:r}of e)for(let e of c)e.canvas===t&&(e.isInView=r)}),b=async r=>{let{pose:l}=r;h.set(r,null);let n=await xO(l,e,t(),null),s=n.faces(null,a.altered()),o=xz(n,s,l);if(await u.prepare(o),g)return;let i=u.stage();i.upload(s),h.set(r,{mesh:n,lenses:new Set(o),stage:i,perform:xI(i,p),...(0,E.O)(i,"dispose")})},x=(e,t)=>{let{canvas:r,take:l,isLive:n}=e,{pose:s}=l,o=r.getContext("2d");if(null===o)return;let h=Date.now(),p=p7(h),{mesh:g,lenses:v,stage:w,perform:b}=t,x={epochMs:h,portalNear:d.near},{quads:y,fires:k,badges:M}=n?m.draw(g,v,x):kU;b(t,{...x,clock:p,world:a.altered(),offHook:null,among:[],walkers:y,badges:M}),(e=>{let{width:t,height:r}=hD(([...c].find(({isLive:e})=>e)??e).canvas),[a,l]=[t,r].map(e=>Math.ceil(.6*e));void 0!==a&&void 0!==l&&(Math.abs(i.width-a)>1&&(i.width=a),Math.abs(i.height-l)>1&&(i.height=l))})(e);let S=n&&!f.matches,O=S?l.turned(h/1e3):s,{eye:R}=(0,l_._)(s,O),L=i.width/i.height;u.draw({viewProjection:m0(O,R,L,O.scale,{fov:kH}),eye:R,stage:w,handLight:null,absorbed:0,through:null,fire:gl(s,k),clear:gs(s.n),detail:1,waking:!1,lens:s.n,outdoors:null,...p}),hP(r),o.imageSmoothingQuality="high",o.drawImage(i,0,0,r.width,r.height),S&&function(e,t){let r,a=0===(r=k$.at({stretch:Math.floor(t/160)})).strike?r:null;if(null===a)return;let{canvas:l}=e,{width:n,height:s}=l,o=Math.floor(a.top*s),i=Math.ceil(a.tall*s),u=a.aside*n;e.drawImage(l,0,o,n,i,u,o,n,i)}(o,h),r.dataset.drawn="",e.drawn=void 0===d.near(s)?"early":"whole",e.shotAt=h},y=()=>{v=requestAnimationFrame(y);let e=[...c].filter(e=>(e=>{let{canvas:t,take:r,isLive:a,isInView:l,drawn:n,shotAt:s}=e;if(!l)return!1;if("not"===n)return!0;if(a){let e=f.matches?1e3:80;return Date.now()-s>=e}return t.width!==hD(t).width||"early"===n&&void 0!==d.near(r.pose)})(e)),[t,a]=[e.filter(({isLive:e})=>e),e.filter(({isLive:e})=>!e)],l=[...t,...a].find(({take:e})=>!h.has(e));for(let e of(void 0===l||[...h.values()].includes(null)||b(l.take).catch(r),[...a,...t])){let t=h.get(e.take)??null;if(null!==t)return void x(e,t)}};return v=requestAnimationFrame(y),{hang:(e,t,r)=>{let a={canvas:e,take:t,isLive:r,isInView:!1,drawn:"not",shotAt:0};return(h.get(t)??null)===null&&delete e.dataset.drawn,c.add(a),w.observe(e),()=>{w.unobserve(e),c.delete(a)}},dispose:()=>{for(let e of(g=!0,cancelAnimationFrame(v),w.disconnect(),d.dispose(),m.dispose(),h.values()))e?.dispose();c.clear(),u.dispose()}}}var kY=e.i(724573);function kV({pictures:e,label:t,take:r,isLive:a=!1}){let l=(0,O.useRef)(null);return((0,O.useEffect)(()=>{let t=l.current;if(null!==t&&null!==e&&"none"!==e)return e.hang(t,r,a)},[e,r,a]),"none"===e)?null:(0,S.jsx)("canvas",{ref:l,className:kY.default.picture,"aria-label":t})}let kZ=({room:e},{room:t})=>e.n-t.n||Number(e.y-t.y)||Number(e.x-t.x),kX=()=>({...(0,E.O)(st.E.altered(),"sold"),viewer:st.E.told().player}),kQ=({suite:e},t)=>e.some(e=>(0,Z.h)(e)===t);function kJ({home:{room:e,suite:t},copy:r,offer:a}){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("strong",{children:(0,l4.f)(a.called,{room:(0,h0.e)(e)})}),(0,S.jsx)("span",{children:(0,l4.f)(r.floor,{floor:e.n})}),t.length>1&&(0,S.jsx)("span",{children:(0,l4.f)(r.suite,{rooms:t.length})})]})}function k0({rooms:e,offer:t,denials:r,told:a,onGone:l,onClose:n}){let{purse:s}=(0,st.U)(),o=function(){let e=(0,st.U)().purse?.holdings,[t,r]=(0,O.useState)({of:void 0,all:[]});if(e!==t.of){let a=e??new Map;r({of:e,all:(function(e){let t=new Map(e.map(e=>[(0,Z.h)(e),e])),r=[];for(let e of t.values()){let a=nN(e,e=>t.has(e));for(let e of a)t.delete((0,Z.h)(e));r.push(a)}return r})([...a.keys()].map(e=>(0,Z.T)(e))).map(e=>{let r=t.all.find(t=>t.suite.length===e.length&&kQ(t,(0,Z.h)(e[0])));if(void 0!==r)return r;let l=f9(e,a),n=(0,E.O)(l.pose,"n","x","y");return{key:(0,Z.h)(n),room:n,suite:e,start:l,take:function(e){let t=v8(es,(0,R.l)(es,e));if(null===t)throw Error(`No camera hangs over ${(0,Z.h)(e[0])}`);return{pose:we(t,0),turned:e=>we(t,e)}}(e)}}).toSorted(kZ)})}return t.all}(),i=function(e,t){let[r,a]=(0,O.useState)(null),[l,n]=(0,O.useState)(null);if(null!==l)throw l;return(0,O.useEffect)(()=>{let r=null,l=!1;return kK({copy:e,lots:t,onError:n},st.E).then(e=>{l?e?.dispose():(r=e,a(e??"none"))}).catch(n),()=>{l=!0,r?.dispose()}},[e,t]),r}(t,kX),{asking:u,refusal:f,ask:c,forget:h}=dP(r),[d,m]=(0,O.useState)(null),[p]=(0,O.useState)(()=>st.E.standsAt()?.room??null),g=o.find(e=>kQ(e,d??p))??o[0]??null,v=(0,O.useRef)(null);(0,O.useEffect)(()=>(v.current?.showModal(),h6()),[]);let w=({key:e})=>{u||e===g?.key||(h(),m(e))},b=e=>{let{key:t,start:r}=e;u||kQ(e,p)||c({do:"go",room:t},()=>{l(r)})};return(0,S.jsx)("dialog",{ref:v,className:kY.default.rooms,"aria-label":e.title,onClose:n,children:(0,S.jsxs)("div",{className:kY.default.body,tabIndex:-1,children:[(0,S.jsxs)("header",{className:kY.default.head,children:[(0,S.jsx)("h2",{children:e.title}),null!==s&&(0,S.jsxs)("p",{children:[(0,l4.f)(t.held,{balance:(0,S.jsx)(sy.d,{sum:s.balance,label:t.cubles})}),(0,S.jsx)(dM,{isBeside:!0,...(0,E.O)(t,"cubles"),told:a})]})]}),(0,S.jsxs)("div",{className:kY.default.load,children:[(0,S.jsx)("ul",{className:kY.default.list,children:o.map(r=>{let{key:a,take:l}=r;return(0,S.jsx)("li",{children:(0,S.jsxs)("button",{type:"button",className:kY.default.row,"aria-current":r===g,onPointerEnter:({pointerType:e})=>{"touch"!==e&&w(r)},onFocus:({currentTarget:e})=>{e.matches(":focus-visible")&&w(r)},onClick:()=>{r===g?b(r):w(r)},children:[(0,S.jsx)(kV,{label:e.still,pictures:i,take:l}),(0,S.jsxs)("span",{className:kY.default.named,children:[(0,S.jsx)(kJ,{home:r,copy:e,offer:t}),kQ(r,p)&&(0,S.jsx)("span",{children:e.here})]})]})},a)})}),null!==g&&(0,S.jsxs)("section",{className:kY.default.shown,children:["none"!==i&&(0,S.jsxs)("div",{className:kY.default.view,children:[(0,S.jsx)(kV,{isLive:!0,label:e.picture,pictures:i,...(0,E.O)(g,"take")}),(0,S.jsx)("p",{className:kq.default.marks,"aria-hidden":!0,children:e.rec}),(0,S.jsx)("div",{className:kY.default.map,children:(0,S.jsx)(n9,{label:e.map,lots:kX,...(0,E.O)(g,"room")})})]}),(0,S.jsxs)("div",{className:kY.default.way,children:[(0,S.jsx)("p",{className:kY.default.named,children:(0,S.jsx)(kJ,{home:g,copy:e,offer:t})}),kQ(g,p)?(0,S.jsx)("p",{children:e.here}):(0,S.jsx)("button",{type:"button",className:kY.default.go,disabled:u,"aria-busy":u,onClick:()=>{b(g)},children:(0,l4.f)(e.go,{tax:(0,S.jsx)(sy.d,{sum:(0,h1.i)({on:"teleportation"}),label:t.cubles})})}),null!==f&&(0,S.jsx)("p",{className:kY.default.refusal,role:"alert",children:f})]})]})]}),(0,S.jsx)("form",{method:"dialog",children:(0,S.jsx)("button",{type:"submit",className:kY.default.close,children:e.close})})]})})}function k1({menu:e,account:t,rooms:r,offer:a,denials:l,told:n,copyrightYears:s,onStart:o,onResume:i,onGone:u}){let f=(0,dF.f)(),c=(0,st.U)(),{identity:h,step:d}=f,[m,p]=(0,O.useState)(!1),[g,v]=(0,O.useState)(!1),w=((0,st.U)().purse?.holdings.size??0)>0,b=(0,O.useRef)(null);(0,O.useEffect)(()=>void 0===i?void 0:dD(i),[i]);let x=(e,t)=>(0,S.jsx)("button",{type:"button",className:kW.default.item,onClick:t,children:e});return(0,S.jsxs)("main",{className:(0,l6.f)(kW.default.menu,void 0!==i&&kW.default.over),children:[(0,S.jsx)("h1",{className:kW.default.title,children:e.title}),(0,S.jsxs)("nav",{className:kW.default.items,children:[void 0===i?(0,S.jsxs)(S.Fragment,{children:[null!==h&&x(e.continue,()=>{o(!0)}),x(e.play,()=>{o(!1)})]}):x(e.continue,i),null!==h&&w&&x(r.title,()=>{v(!0)}),null!==h&&x(e.account,()=>{p(!0)})]}),(0,S.jsx)(hB,{...(0,E.O)(t,"sins")}),null===h&&(0,S.jsxs)("section",{className:kW.default.signIn,children:[(0,S.jsx)("p",{children:t.why}),(0,S.jsx)(kC.f,{label:t.google,onClick:h$.O})]}),(0,S.jsx)(se.AccountDialog,{opened:m||"idle"!==d.at,account:f,copy:t,owned:c,onLoggedOut:l0,...(0,E.O)(a,"cubles"),onClose:()=>{p(!1)}}),g&&(0,S.jsx)(k0,{rooms:r,offer:a,denials:l,onGone:u,told:n,onClose:()=>{v(!1)}}),(0,S.jsx)("button",{type:"button",className:kW.default.quiet,onClick:()=>{b.current?.showModal()},children:e.about}),(0,S.jsx)("dialog",{ref:b,className:kW.default.about,"aria-label":e.about,children:(0,S.jsxs)("div",{className:kW.default.aboutBody,children:[(0,S.jsx)("h2",{children:e.about}),e.aboutText.map(e=>(0,S.jsx)("p",{children:e},e)),(0,S.jsx)("form",{method:"dialog",children:(0,S.jsx)("button",{type:"submit",className:kW.default.item,children:e.close})})]})}),(0,S.jsxs)("footer",{className:kW.default.foot,children:[(0,S.jsx)(kj.default,{href:"/legal/privacy",children:e.privacy}),(0,S.jsx)("a",{href:kP.a,children:(0,l4.f)(e.credit,{years:s})})]})]})}var k2=e.i(734606);let k3=e=>(globalThis.addEventListener("hashchange",e),()=>{globalThis.removeEventListener("hashchange",e)}),k5=()=>{let e,t;return e=new URLSearchParams(globalThis.location.search),t=globalThis.location.hash.slice(1),e.has(lY)||e.has(lZ)||""!==t},k4=()=>!1;e.s(["CubeStart",0,function(e){let t=(0,O.useSyncExternalStore)(k3,k5,k4),[r,a]=(0,O.useState)(!1),[l,n]=(0,O.useState)(!1),[s,o]=(0,O.useState)(null),i=t||r,u=function(e,t){let{identity:r}=(0,dF.f)(),{player:a}=(0,st.U)(),[l,n]=(0,O.useState)(!1),s=null!==r&&!lQ(),o=s&&null===a&&!l;return(0,k2.f)(s&&(o||!t)),(0,O.useEffect)(()=>{let e=setTimeout(()=>{n(!0)},4e3);return()=>{clearTimeout(e)}},[]),(0,O.useEffect)(()=>st.E.onChange(()=>{null!==st.E.death()&&e()}),[e]),o}((0,O.useCallback)(()=>{a(!0),n(!1)},[]),i),f=e=>{e&&l3(),a(!0)},c=e=>{l2(),o(e),a(!0),n(!1)};return u?(0,S.jsx)(dB,{veiled:"loading",copy:e.veil}):i?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(kD,{...e,paused:l,gone:s,onMenu:()=>{n(!0)}}),l&&(0,S.jsx)(k1,{...e,onStart:f,onGone:c,onResume:()=>{n(!1)}})]}):(0,S.jsx)(k1,{...e,onStart:f,onGone:c})}],499625)},960860,e=>{e.v({clearing:"_8YLbsG_clearing",controls:"_8YLbsG_controls","controls-fade":"_8YLbsG_controls-fade",controlsGone:"_8YLbsG_controlsGone",controlsHalf:"_8YLbsG_controlsHalf",controlsLook:"_8YLbsG_controlsLook",controlsStick:"_8YLbsG_controlsStick",controlsUse:"_8YLbsG_controlsUse",corner:"_8YLbsG_corner",cube:"_8YLbsG_cube",floor:"_8YLbsG_floor",frameRate:"_8YLbsG_frameRate",hint:"_8YLbsG_hint",hintBrief:"_8YLbsG_hintBrief",hintLow:"_8YLbsG_hintLow",hush:"_8YLbsG_hush",key:"_8YLbsG_key",keycap:"_8YLbsG_keycap",lifting:"_8YLbsG_lifting",loading:"_8YLbsG_loading","loading-in":"_8YLbsG_loading-in",menu:"_8YLbsG_menu",notice:"_8YLbsG_notice",over:"_8YLbsG_over",told:"_8YLbsG_told",veil:"_8YLbsG_veil","veil-lift":"_8YLbsG_veil-lift"})},381686,e=>{e.v({blink:"y86TzW_blink",marks:"y86TzW_marks",roll:"y86TzW_roll"})},641127,e=>{e.v({button:"BeVCta_button",fire:"BeVCta_fire",hands:"BeVCta_hands",small:"BeVCta_small"})},487091,e=>{e.v({inventory:"DDi7IG_inventory",key:"DDi7IG_key",kind:"DDi7IG_kind",tab:"DDi7IG_tab",tabs:"DDi7IG_tabs",thing:"DDi7IG_thing",things:"DDi7IG_things"})},970614,e=>{e.v({choice:"HnO1vW_choice",inUse:"HnO1vW_inUse",row:"HnO1vW_row",standing:"HnO1vW_standing",unseen:"HnO1vW_unseen"})},64460,e=>{e.v({away:"ktsPNa_away",body:"ktsPNa_body",desk:"ktsPNa_desk",drawnOn:"ktsPNa_drawnOn",flat:"ktsPNa_flat",full:"ktsPNa_full",going:"ktsPNa_going",jotter:"ktsPNa_jotter","jotter-in":"ktsPNa_jotter-in",layer:"ktsPNa_layer",more:"ktsPNa_more",penless:"ktsPNa_penless",pens:"ktsPNa_pens",quiet:"ktsPNa_quiet",sheet:"ktsPNa_sheet",sheets:"ktsPNa_sheets",tools:"ktsPNa_tools",turned:"ktsPNa_turned",way:"ktsPNa_way"})},198885,e=>{e.v({count:"H_5Zja_count",left:"H_5Zja_left",match:"H_5Zja_match",unseen:"H_5Zja_unseen"})},491266,e=>{e.v({album:"iRGdKW_album",fold:"iRGdKW_fold",kept:"iRGdKW_kept",keptEmpty:"iRGdKW_keptEmpty",keptLine:"iRGdKW_keptLine",label:"iRGdKW_label",row:"iRGdKW_row","row-told":"iRGdKW_row-told",slot:"iRGdKW_slot",slotCount:"iRGdKW_slotCount",slotKey:"iRGdKW_slotKey",slotOut:"iRGdKW_slotOut"})},62329,e=>{e.v({brass:"Yzpl_a_brass",dark:"Yzpl_a_dark",eraser:"Yzpl_a_eraser",pale:"Yzpl_a_pale",paper:"Yzpl_a_paper",pen:"Yzpl_a_pen",steel:"Yzpl_a_steel",wood:"Yzpl_a_wood"})},123567,e=>{e.v(e.r(510914).f("static/chunks/turbopack-worker-1hrsqshz0gfey.js",["static/chunks/3vb75ik21edg9.js","static/chunks/2fne-6nch2bgx.js","static/chunks/14x-2uw9b58-p.js","static/chunks/0aizx36mb-8dm.js","static/chunks/turbopack-3n7r_e8451nn-.js","static/chunks/turbopack-077hmtqrhcoji.js"]))},748192,e=>{e.v({pin:"OdXxvq_pin",why:"OdXxvq_why"})},264332,e=>{e.v({count:"_3JaGFa_count",pile:"_3JaGFa_pile",several:"_3JaGFa_several",sheet:"_3JaGFa_sheet"})},563895,e=>{e.v({sins:"wqjobG_sins"})},104660,e=>{e.v({beside:"WDvvfq_beside",fall:"WDvvfq_fall",gone:"WDvvfq_gone",has:"WDvvfq_has",held:"WDvvfq_held",paid:"WDvvfq_paid",spent:"WDvvfq_spent",unseen:"WDvvfq_unseen",up:"WDvvfq_up"})},959552,e=>{e.v({about:"yN3KYW_about",aboutBody:"yN3KYW_aboutBody",foot:"yN3KYW_foot",item:"yN3KYW_item",items:"yN3KYW_items",menu:"yN3KYW_menu","menu-up":"yN3KYW_menu-up",over:"yN3KYW_over",quiet:"yN3KYW_quiet",signIn:"yN3KYW_signIn",title:"yN3KYW_title"})},398139,e=>{e.v({charred:"ty6spG_charred",countdown:"ty6spG_countdown",owed:"ty6spG_owed",passing:"ty6spG_passing",sin:"ty6spG_sin",tag:"ty6spG_tag"})},724573,e=>{e.v({body:"Ljf1yG_body",close:"Ljf1yG_close",go:"Ljf1yG_go",head:"Ljf1yG_head",list:"Ljf1yG_list",load:"Ljf1yG_load",map:"Ljf1yG_map",named:"Ljf1yG_named",picture:"Ljf1yG_picture",refusal:"Ljf1yG_refusal",rooms:"Ljf1yG_rooms",row:"Ljf1yG_row",shown:"Ljf1yG_shown",view:"Ljf1yG_view",way:"Ljf1yG_way"})}]);