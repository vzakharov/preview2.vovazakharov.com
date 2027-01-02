(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,858270,946413,e=>{"use strict";var t=e.i(754118);e.i(414680);var n=e.i(93699),a=e.i(587136);let r={taken:new Set,sold:new Map,mannequins:new Map,sheets:new Map,pens:new Set,drawings:new Map},s=e=>t=>t.about===e;e.s(["n",0,r,"e",0,function(e){let t=[...e.values()];return{taken:new Set(t.filter(s("find")).map(({room:e})=>e)),sold:new Map(t.filter(s("room")).map(({room:e,seq:t,owner:n})=>[e,{seq:t,owner:n}])),mannequins:new Map(t.filter(s("mannequin")).map(({room:e,beat:t})=>[e,t])),sheets:new Map(t.filter(s("haunted-sheet")).map(({room:e,beat:t})=>[e,t])),pens:new Set(t.filter(s("pen")).map(({room:e})=>e)),drawings:new Map(t.filter(s("drawing")).map(({room:e,receipt:t,fate:n,redrawn:a,creature:r})=>[e,{pinnedAt:t.at,fate:n,redrawn:a,creature:r}]))}},"Q",0,({pinnedAt:e,redrawn:t})=>t??e,"z",0,({sold:e,drawings:t})=>n=>e.has(n)||t.has(n),"R",0,function(e,r){let l=[...e.values()],o=l.filter(s("player")).find(e=>e.player===r);return{balance:o?.balance??0,reserved:l.filter(s("drawing")).filter(({receipt:e})=>e.by===r).reduce((e,{reserved:t})=>e+t,0),matchboxes:o?.matchboxes??[],pens:o?.pens??[],sheets:o?.hauntedSheets??[],cubons:o?.cubons??[],holdings:new Set(l.filter(s("room")).filter(({owner:e})=>e===r).map(({room:e})=>e)),deeds:function(e,r){let s=new Map;for(let l of e){let e=function(e,r){if("scores"===e.about){let n=(0,a.h)(e.machine);return e.best.some(e=>e.player===r)&&null!==n?[n,(0,t.O)(e,"about","machine","text")]:null}return"drawing"!==e.about||(0,n.r)(e)!==r?null:[e.room,(0,t.O)(e,"about")]}(l,r);if(null===e)continue;let[o,i]=e;s.set(o,[...s.get(o)??[],i])}return s}(l,r)}}],946413),e.s([],858270)},465361,359372,375583,958156,e=>{"use strict";e.i(99354);var t=e.i(303018),n=e.i(195387);e.i(186104);var a=e.i(738745),r=e.i(98792),s=e.i(837560),l=e.i(66589),o=e.i(624056),i=e.i(760864),c=e.i(10012);let u=(e,t,n)=>(0,c.k)((0,c.C)(e,t,n));e.s(["B",0,(e,[t,n,a,r])=>u(e,t,n)*(1-u(e,a,r)),"y",0,u],359372);let h=50*Math.PI/180;function f(e,t){let n=t.u-e.u,a=t.v-e.v,r=Math.hypot(n,a);return!(r>.48)&&Math.cos(e.yaw)*n+Math.sin(e.yaw)*a>=r*Math.cos(h)}e.s(["d",0,.48,"Z",0,(e,{at:t,facing:n})=>(e.u-t.u)*n.u+(e.v-t.v)*n.v>0&&f(e,t),"H",0,f],375583);let d=Math.PI/2,p=e=>{let{n:t,x:n,y:a,isEast:r,toward:s}=e;return{n:t,x:n,y:a,isEast:r,toward:s,angle:function({openFor:e,shutAt:t}){let n=e=>d*u(e,0,.9);return null===t?n(e):n(t)*(1-u(e-t,0,.9))}(e)}};function m({x:e,y:t},n,a,r){let[s,l]=n.isEast?[1+r,a]:[a,1+r];return{u:s+Number(n.x-e),v:l+Number(n.y-t)}}let w=(e,n)=>m(e,n,t.z.middle,0);function v(e,t){let{u:n,v:a}=w(e,t);return Math.hypot(n-e.u,a-e.v)}let b=({angle:e,...t})=>({...t,openFor:.9*(0,c.e)(e/d),shutAt:null}),M=(e,{n:t,x:n,y:a})=>e.n===t&&e.x===n&&e.y===a;e.s(["M",0,d,"F",0,e=>e?.shutAt===null?p(e):null,"H",0,function(e,t,n,a){if(null===n||void 0===a)return null;let r=(0,s.S)(n),o=[n,r].find(n=>M(t,(0,l.V)(n))&&M(e,(0,l.V)((0,s.S)(n)))),i=void 0===o?null:a(o);if(void 0===o||null===i)return null;let{n:c,x:u,y:h,isEast:f}=i;return{pose:(0,l.x)(t,o,i),door:{...n,n:c,x:u,y:h,isEast:f}}},"e",0,function(e,t,n){if(null===n||0===n.angle||n.n!==e.n||v(e,n)>.2)return t;let a=b(n);return t?.shutAt===null&&(0,r.Q)(t,n)&&t.openFor>=a.openFor?t:a},"q",0,function(e,t,n,a){let s=null===e?null:function(e,t,n){if(t.n!==e.n)return null;let a=e.openFor+n;if(null!==e.shutAt)return a-e.shutAt>=.9?null:{...e,openFor:a};let r=v(t,e)>.48;return{...e,openFor:a,shutAt:r?a:null}}(e,t,a),l=null!==s&&null===s.shutAt;return null===n||l&&(0,r.Q)(s,n)?s:n},"f",0,(e,t)=>(0,a.X)(e).filter(n=>f(e,w(e,n))&&t(n)).map(e=>({...e,openFor:0,shutAt:null})),"B",0,w,"I",0,(e,{pose:t,door:n})=>null!==n&&t.n!==e.n,"t",0,M,"$",0,m,"A",0,(e,t)=>null!==t&&t.angle>0&&(0,r.Q)(e,t)?b(t):e,"u",0,function(e,t){return e?.shutAt!==null||void 0===t||t(e)?e:{...e,shutAt:e.openFor}},"n",0,e=>null===e?null:p(e)],958156);let g=e=>n.u*e,E=[[0,1]],y=[[0,.5]],S=[[.5,1]],x=[],A=[[0,t.z.from],[t.z.to,1]],F=(e,t,[n,a])=>e.cutsOf(t).map(({corner:e})=>{let[t,r]=(0,o.d)(e);return{a:{u:t.u+n,v:t.v+a},b:{u:r.u+n,v:r.v+a}}});function _(e,t){let{n,x:c,y:u}=e,{slants:h=o.b}=t,f=t.ajar??null,p=e=>(0,r.Q)(e,a.L.wall)||null!==f&&(0,r.Q)(e,f)?A:h.stands(e,0)?h.stands(e,1)?E:y:h.stands(e,1)?S:x,w=[...null===f||f.angle<d&&M(e,(0,l.V)(f))?[]:[function(e,t){let{hinge:n,edge:a}=(0,s.t)(t);return{a:m(e,t,n,0),b:m(e,t,...a)}}(e,f)],...F(h,e,[0,0]),...i.A.flatMap(t=>F(h,(0,i.m)(e,t),t))];for(let e of[-1,0,1]){let a=BigInt(e);for(let r of[0,1]){let s=BigInt(r-1),l={n,x:c+s,y:u+a,isEast:!0};if(!t.isOpenEast(n,l.x,l.y))for(let[t,n]of p(l))w.push({a:{u:r,v:e+t},b:{u:r,v:e+n}});let o={n,x:c+a,y:u+s,isEast:!1};if(!t.isOpenSouth(n,o.x,o.y))for(let[t,n]of p(o))w.push({a:{u:e+t,v:r},b:{u:e+n,v:r}})}}return w}function O(e){if(e>=1)return[e-1,1n];if(e>=0)return[e,0n];let t=e+1;return t<1?[t,-1n]:[0,0n]}e.s(["H",0,g,"Z",0,function(e,t,n,a){let r=g(e.scale),s=Math.max(1,Math.ceil(Math.hypot(t,n)/(r/2))),{x:l,y:o,u:i,v:c}=e,u=_(e,a);for(let h=0;h<s;h+=1){({u:i,v:c}=function(e,t,n){let{u:a,v:r}=e;for(let e=0;e<4;e+=1){let e=!1;for(let s of t){let t=function({a:e,b:t},n){let a=t.u-e.u,r=t.v-e.v,s=Math.min(1,Math.max(0,((n.u-e.u)*a+(n.v-e.v)*r)/(a*a+r*r)));return{u:e.u+s*a,v:e.v+s*r}}(s,{u:a,v:r}),l=Math.hypot(a-t.u,r-t.v);if(l<n&&l>0){let s=n/l;a=t.u+(a-t.u)*s,r=t.v+(r-t.v)*s,e=!0}}if(!e)break}return{u:a,v:r}}({u:i+t/s,v:c+n/s},u,r));let[h,f]=O(i),[d,p]=O(c);i=h,c=d,(0n!==f||0n!==p)&&(l+=f,o+=p,u=_({...e,x:l,y:o},a))}return{...e,x:l,y:o,u:i,v:c}}],465361)},172401,58776,378989,963741,e=>{"use strict";let t,n,a,r,s,l,o,i,c,u,h,f;var d,p=e.i(415809),m=e.i(599565),m=m,w=e.i(38055),v=e.i(758045),b=e.i(891889),M=e.i(514287),g=e.i(955871),E=e.i(801236);let y=v.z.string().regex(/^-?\d+$/u),S=b.z.strictObject({world:v.z.string(),n:M.z.number().int(),x:y,y:y,what:g.z.enum(["room","east","south","east-opened","south-opened","east-portal","south-portal","east-crossed","south-crossed","walked"])}),x=b.z.strictObject({at:M.z.number()}),A=x.extend({name:g.z.enum(["map","run","voices"]),on:E.z.boolean().nullable()}),F=x.extend({player:v.z.string(),on:E.z.boolean()}),_=b.z.strictObject({switches:p.z.array(A).default([]),voices:p.z.array(F).default([])}).extend({seen:p.z.array(S).default([])}),O={seen:[],switches:[],voices:[]},R={seen:["world","n","x","y","what"],switches:["name"],voices:["player"]},L=(e,t)=>t.map(t=>e[t]);function H(e,t,n,a=()=>!1){let r=e=>L(e,n).join("/"),s=new Map(t.map(e=>[r(e),e]));return e.filter(e=>{let t=s.get(r(e));return void 0===t||a(e,t)})}let W=({at:e},t)=>e>t.at,$=(e,t)=>({seen:H(t.seen,e.seen,R.seen),switches:H(t.switches,e.switches,R.switches,W),voices:H(t.voices,e.voices,R.voices,W)}),k=(e,t)=>({...e,switches:H(e.switches,t.switches,R.switches),voices:H(e.voices,t.voices,R.voices)}),I=e=>Object.values(e).every(e=>0===e.length);e.s(["m",0,O,"y",0,R,"N",0,I,"Q",0,_,"O",0,L,"p",0,k,"M",0,$,"P",0,S,"b",0,function(e,t){let{seen:n,switches:a,voices:r}=k(e,t);return{seen:[...n,...t.seen],switches:[...a,...t.switches],voices:[...r,...t.voices]}}],58776);let T=Object.keys(R);async function P(){let e=await (0,w.L)("cube-kept",e=>{for(let[t,n]of Object.entries(R))e.objectStoreNames.contains(t)||e.createObjectStore(t,{keyPath:["owner",...n]})},T.length);return e?.addEventListener("versionchange",()=>{e.close()}),e}let N=e=>IDBKeyRange.bound(e,[...e,[]]);async function D(e,t){return p.z.array(m.looseObject({})).parse(await (0,w.r)(e.getAll(t))).map(e=>Object.fromEntries(Object.entries(e).filter(([e])=>"owner"!==e)))}async function j(e,t){let n=N([t]),a=await Promise.all(T.map(async t=>[t,await D(e.objectStore(t),n)]));return _.parse(Object.fromEntries(a))}let q=async(e,t)=>j(e.transaction(T,"readonly"),t);async function C(e,t,n,a){let r=e.transaction("seen","readonly").objectStore("seen");return _.parse({seen:await D(r,N([t,n,a]))}).seen}function B(e,t,n){for(let[a,r]of Object.entries(n)){let n=e.objectStore(a);for(let e of r)n.put({owner:t,...e})}}function U(e,t,n){let{seen:a,switches:r,voices:s}=R;for(let[l,o]of Object.entries({seen:n.seen.map(e=>L(e,a)),switches:n.switches.map(e=>L(e,r)),voices:n.voices.map(e=>L(e,s))})){let n=e.objectStore(l);for(let e of o)n.delete([t,...e])}}async function z(e,t,n){let a=e.transaction(T,"readwrite");B(a,t,n),await (0,w.j)(a)}async function K(e,t,n){let a=e.transaction(T,"readwrite"),r=await j(a,t),s=$(r,n);return I(s)||(B(a,t,s),await (0,w.j)(a)),{held:r,gained:s}}async function Y(e,t){let n=await P();if(void 0===n)return null;try{return await K(n,e,t)}finally{n.close()}}async function G(e,t){let n=e.transaction(T,"readwrite"),[a,r]=await Promise.all([j(n,""),j(n,t)]);I(a)||(B(n,t,$(r,a)),U(n,"",a),await (0,w.j)(n))}async function V(e,t,n){let a=e.transaction(T,"readwrite"),r=$(n,await j(a,t));U(a,t,k(n,r)),await (0,w.j)(a)}e.s(["U",0,"","Z",0,V,"a",0,G,"Q",0,K,"o",0,Y,"w",0,P,"x",0,z,"q",0,q,"p",0,C],378989);let Q="cube-map",Z="seen",X=[{name:"map",key:"cube.map",on:"on",off:"off"},{name:"run",key:"cube.runsUnheld",on:"run",off:"walk"}];async function J(e){if(!(await indexedDB.databases()).some(({name:e})=>e===Q))return;let t=await (0,w.L)(Q,e=>{e.createObjectStore(Z)});if(void 0===t)return;let n=t.transaction(Z,"readonly"),a=p.z.array(S).parse(await (0,w.r)(n.objectStore(Z).getAll()));await e({...O,seen:a});let r=t.transaction(Z,"readwrite");r.objectStore(Z).clear(),await (0,w.j)(r),t.close(),indexedDB.deleteDatabase(Q)}async function ee(e){let t=[];for(let{name:e,key:n,on:a,off:r}of X){let s=localStorage.getItem(n);(s===a||s===r)&&t.push({name:e,on:s===a,at:0})}if(0!==t.length)for(let{key:n}of(await e({...O,switches:t}),X))localStorage.removeItem(n)}async function et(e){await ee(e),await J(e)}let en=(d=e=>{reportError(e)},t=null,n=!1,a=Promise.withResolvers(),r=new Map,s=new Map,l=!1,o=new Set,i=e=>{for(let t of o)t(e)},c=e=>{let t=$({...O,switches:[...r.values()],voices:[...s.values()]},{...O,...e});for(let e of t.switches)r.set(e.name,e);for(let e of t.voices)s.set(e.player,e)},u=async(e,n)=>{let a=e&&await q(e,n);t===n&&(void 0!==a&&c(a),i("joined"))},h=async e=>{let t=await P();if(void 0!==t)return await et(async n=>{await K(t,e,n)}).catch(d),t},f=async e=>{if(n)return;let r=t,s=await a.promise;if(void 0===s)return;let l=null===r||""===r?t:r;null!==l&&(await z(s,l,e),l===t&&i("wrote"))},{belongTo:async e=>{let n=e??"",o=t;if(o!==n){t=n,l=!1,null===o?h(n).then(a.resolve,a.reject):""!==o&&(r.clear(),s.clear(),i("left"));try{let e=await a.promise;""===o&&void 0!==e&&await G(e,n),await u(e,n)}finally{t===n&&(l=!0)}}},keeps:async()=>await a.promise!==void 0,floor:async(e,n)=>{let r=await a.promise;return void 0===r||null===t?[]:C(r,t,e,n)},map:async()=>{let e=await a.promise;return void 0===e||null===t?[]:(await q(e,t)).seen},see:async e=>f({...O,seen:[...e]}),isOn:e=>r.get(e)?.on??null,set:(e,t)=>{let n={name:e,on:t,at:Date.now()};r.set(e,n),f({...O,switches:[n]}).catch(d)},hears:e=>l&&r.get("voices")?.on!==!1&&s.get(e)?.on!==!1,hear:(e,t)=>{let n={player:e,on:t,at:Date.now()};s.set(e,n),f({...O,voices:[n]}).catch(d)},all:async e=>{let t=await a.promise;return void 0===t?null:q(t,e)},gain:(e,n)=>{e===t&&(c(n),i("joined"))},drop:async(e,t)=>{let n=await a.promise;void 0!==n&&await V(n,e,t)},finish:()=>{n=!0},subscribe:e=>(o.add(e),()=>{o.delete(e)})});e.s(["f",0,en],963741),e.s([],172401)},914394,887398,118269,937343,429256,e=>{"use strict";let t=e=>{let t=e[0],n=e.at(-1);return e.length>2&&void 0!==t&&void 0!==n&&t[0]===n[0]&&t[1]===n[1]},n=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],a=(e,t)=>[n(e,t,.25),n(e,t,.75)];function r(e,n=3){if(e.length<3)return e;if(t(e)){let t=e.slice(0,-1);for(let e=0;e<n;e+=1)t=function(e){return e.flatMap((t,n)=>a(t,e[(n+1)%e.length]??t))}(t);let r=t[0];return void 0===r?t:[...t,r]}let s=e;for(let e=0;e<n;e+=1)s=function(e){let t=e.slice(0,-1).flatMap((t,n)=>a(t,e[n+1]??t)),n=e[0],r=e.at(-1);return void 0===n||void 0===r?[]:[n,...t.slice(1,-1),r]}(s);return s}let s=(e,t)=>e.map(e=>e.map(e=>t(e))),l=(e,t,n=0,a=0)=>s(e,([e,r])=>[e*t+n,r*t+a]);function o(e){let t=e.flat();if(0===t.length)return[0,0,0,0];let n=t.map(([e])=>e),a=t.map(([,e])=>e);return[Math.min(...n),Math.min(...a),Math.max(...n),Math.max(...a)]}e.s(["a",0,o,"i",0,t,"C",0,s,"P",0,l,"k",0,r],887398);let i=(e,t=0)=>(Number.parseInt(e,16)-t)/12;function c(e){let t=e.startsWith("~"),n=3*!!e.startsWith("_"),a=e.replace(/^[~_]/u,"").split(" ").map(e=>[i(e.charAt(0)),i(e.charAt(1),n)]);return t?r(a):a}let u=e=>({lines:e,advance:o(e)[2]+.25}),h=new Map(Object.entries({A:["00 4c 80","13 73"],B:["00 0c","~0c 7c 76 06","~06 86 80 00"],C:["~89 8c 0c 00 80 83"],D:["00 0c","~0c 8c 80 00"],E:["80 00 0c 8c","06 66"],F:["00 0c 8c","06 66"],G:["~89 8c 0c 00 80 85","85 45"],H:["00 0c","80 8c","06 86"],I:["20 2c","00 40","0c 4c"],J:["~6c 60 00 03"],K:["00 0c","8c 05","37 80"],L:["0c 00 80"],M:["00 0c 46 8c 80"],N:["00 0c 80 8c"],O:["~00 80 8c 0c 00"],P:["00 0c","~0c 8c 85 05"],Q:["~00 80 8c 0c 00","53 80"],R:["00 0c","~0c 8c 85 05","45 80"],S:["~8a 8c 0c 06 86 80 00 02"],T:["4c 40","0c 8c"],U:["~0c 00 80 8c"],V:["0c 40 8c"],W:["0c 20 47 60 8c"],X:["00 8c","0c 80"],Y:["0c 46 8c","46 40"],Z:["0c 8c 00 80"],0:["~00 60 6c 0c 00"],1:["09 3c 30","00 60"],2:["~09 0c 6c 66 00","00 60"],3:["~0b 0c 6c 66 26","~26 66 60 00 01"],4:["50 5c 03 73"],5:["6c 0c 07","~07 67 60 00 01"],6:["~6b 6c 0c 00 60 66 06"],7:["0c 6c 20"],8:["~16 56 5c 1c 16","~00 60 66 06 00"],9:["~01 00 60 6c 0c 06 66"],".":["00 01"],",":["_14 11 00"],"!":["0c 04","01 00"],"?":["~09 0c 6c 66 36 34","31 30"],":":["07 08","00 01"],";":["07 08","_14 11 00"],"-":["06 46"],"–":["06 86"],_:["00 60"],"'":["0c 0a"],'"':["0c 0a","2c 2a"],"(":["~2c 0a 02 20"],")":["~0c 2a 22 00"],"/":["00 6c"],"+":["06 66","39 33"],"=":["04 64","08 68"],"%":["00 6c","~09 29 2c 0c 09","~40 60 63 43 40"],"&":["~80 19 1c 5c 58 04 00 50 84"],"#":["20 3c","50 6c","04 84","08 88"],$:["~6a 6c 0c 06 66 60 00 02","3c 30"],"*":["39 33","07 65","05 67"],"×":["03 69","09 63"],"~":["~05 07 37 35 65 67"],µ:["09 00","~09 03 63 69","69 63"],"→":["06 86","59 86 53"],"←":["86 06","39 06 33"],"↑":["40 4c","19 4c 79"],"↓":["4c 40","13 40 73"]}).map(([e,t])=>[e,u(t.map(e=>c(e)))])),f=u(["00 60 6c 0c 00"].map(e=>c(e))),d={lines:[],advance:.5},p=[...h.keys()];e.i(812361);var m=e.i(789137),w=e.i(393592);let v=w.F.struct({hand:w.F.over(w.F.key({hand:w.F.int}),w.F.struct({slant:w.F.normal(),shake:w.F.over(w.F.key({x:w.F.int,y:w.F.int}),w.F.struct({dx:w.F.normal(),dy:w.F.normal()}))}))}),b=(0,w.P)(v,e=>(0,m.D)("0")(`cube/lettering/scrawl/${e}`)),M=e=>e*e*(3-2*e);e.s(["f",0,function(e,t){let{slant:n,shake:a}=b.hand.at({hand:t});return s(e,([e,t])=>{let[r,s]=[e/.35,t/.35],[l,o]=[Math.floor(r),Math.floor(s)],[i,c]=[M(r-l),M(s-o)],u=(e,t)=>a.at({x:l+e,y:o+t}),[h,f,d,p]=[u(0,0),u(1,0),u(0,1),u(1,1)],m=e=>(h[e]*(1-i)+f[e]*i)*(1-c)+(d[e]*(1-i)+p[e]*i)*c;return[e+t*n*.1+.05*m("dx"),t+.05*m("dy")]})}],118269);var g=e.i(10012);let E=w.F.struct({sort:w.F.uniform(0,1),column:w.F.pick(3),low:w.F.pick(4),high:w.F.pick(3),lean:w.F.pick(2),reach:w.F.pick(3)}),y=w.F.struct({floor:w.F.over(w.F.key({n:w.F.int}),w.F.struct({slant:w.F.uniform(-.22,.22),round:w.F.uniform(0,1),weights:w.F.struct({stem:w.F.uniform(.3,1),bowl:w.F.uniform(.2,1),hook:w.F.uniform(.1,1),bar:w.F.uniform(.2,1),dot:w.F.uniform(0,.6)}),glyph:w.F.over(w.F.key({code:w.F.int,attempt:w.F.int}),w.F.struct({extra:w.F.pick(3),wide:w.F.pick(3),spine:E,second:E,third:E,fourth:E}))}))}),S=(0,w.P)(y,e=>(0,m.D)("0")(`cube/lettering/${e}`)),x=["stem","bowl","hook","bar","dot"],A=[0,0,3,6],F=[12,9,6],_={stem:({stemCell:e,footCell:t,headCell:n})=>[[e,t],[e,n]],bowl:({stemCell:e,footCell:t,headCell:n,leanCell:a,round:s})=>s?r([[e,n],[a,n],[a,t],[e,t]]):[[e,n],[a,(n+t)/2],[e,t]],hook({stemCell:e,footCell:t,headCell:n,leanCell:a,round:s,part:l}){let o=0===l.reach?t:n,i=[[e,o],[a,o],[a,o+(o===t?3:-3)]];return s?r(i):i},bar({footCell:e,headCell:t,wide:n,part:a}){if(0!==a.lean)return[[0,e],[n,t]];let r=e+a.reach*(t-e)/2;return[[0,r],[n,r]]},dot:({leanCell:e,part:t})=>[[e,1.5+3*t.low],[e,2.5+3*t.low]]};function O(e,t,n,a){let r=e.column*n/2,s=A[e.low]??0,l=F[e.high]??12,o=0===r?1:r===n?-1:2*e.lean-1,i=n/2*(r===n/2?1:1+e.reach/2),c=Math.min(Math.max(r+o*i,0),n);return _[t]({stemCell:r,footCell:s,headCell:l-s>=3?l:12,leanCell:c,wide:n,round:a,part:e})}function R(e,t,n){let a=e.glyph.at({code:t,attempt:n}),r=4+2*a.wide,l=e.round>.5,i=a.spine.sort<.6?"stem":"bowl",c=[a.second,a.third,a.fourth].slice(0,a.extra+1),h=s([O(a.spine,i,r,l),...c.map(t=>O(t,function(e,t){let n=e*x.reduce((e,n)=>e+t[n],0);for(let e of x)if((n-=t[e])<0)return e;return"stem"}(t.sort,e.weights),r,l))],([e,t])=>[e/12,t/12]),f=s(h,([t,n])=>[t+e.slant*n,n]),[d]=o(f);return u(s(f,([e,t])=>[e-d,t]))}let L=e=>e.lines.map(e=>e.map(([e,t])=>`${e.toFixed(3)},${t.toFixed(3)}`)).join("|"),H=p.filter(e=>/^[\dA-Z]$/.test(e)),W=new Map,$=e=>({storey:e,strangeness:(0,g.C)(e,8,40),looseness:(0,g.C)(e,53,66)}),k=$(1),I=w.F.struct({floor:w.F.over(w.F.key({n:w.F.int}),w.F.struct({swap:w.F.over(w.F.key({code:w.F.int}),w.F.uniform(0,1)),drift:w.F.over(w.F.key({code:w.F.int,piece:w.F.int}),w.F.struct({dx:w.F.normal(),dy:w.F.normal(),turn:w.F.normal()}))}))}),T=(0,w.P)(I,e=>(0,m.D)("0")(`cube/lettering/decay/${e}`));function P(e,t){let n=e.toUpperCase(),a=n.codePointAt(0)??0,{storey:r,strangeness:l}=t;return function(e,t,n){let{looseness:a,storey:r}=n;if(0===a)return e;let{drift:l}=T.floor.at({n:r}),o=Math.max(1,Math.round(8*(1-a)/.5)),i=(a>.5?e.lines.flatMap(e=>(function(e,t){let n=[];for(let a=0;a<e.length-1;a+=t)n.push(e.slice(a,a+t+1));return 0===n.length?[e]:n})(e,o)):e.lines).flatMap((e,n)=>{let{dx:r,dy:o,turn:i}=l.at({code:t,piece:n}),[c,u]=function(e){let[t,n]=[0,0];for(let[a,r]of e)t+=a,n+=r;let a=Math.max(e.length,1);return[t/a,n/a]}(e),h=.9*i*a,[f,d]=[Math.cos(h),Math.sin(h)];return s([e],([e,t])=>{let[n,s]=[e-c,t-u];return[c+n*f-s*d+.3*r*a,u+n*d+s*f+.3*o*a]})});return{...e,lines:i}}((l>0&&T.floor.at({n:r}).swap.at({code:a})<l?(function(e){let t=W.get(e);if(void 0!==t)return t;let n=S.floor.at({n:e}),a=new Set,r=new Map;for(let e of H){let t=e.codePointAt(0)??0,s=R(n,t,0);for(let e=1;e<6&&a.has(L(s));e+=1)s=R(n,t,e);a.add(L(s)),r.set(e,s)}return W.set(e,r),r})(r).get(n):void 0)??(""===e.trim()?d:h.get(e)??h.get(e.toUpperCase())??f),a,t)}e.s(["O",0,k,"L",0,P,"P",0,$],937343),e.s(["L",0,function(e,t){let n=0;for(let a of e)n+=P(a,t).advance;return n},"Q",0,function(e,t,n=0){let a=[],r=0;for(let s of e){let{lines:e,advance:o}=P(s,t);a.push(...l(e,1,r)),r+=o+n}return a}],429256),e.s([],914394)},796515,e=>{"use strict";let t=e=>Math.atan2(Math.sin(e),Math.cos(e)),n=2*Math.PI,a=(e,n,a)=>e+a*t(n-e);e.s(["F",0,(e,t)=>a(e,t,1),"M",0,e=>(e%n+n)%n,"D",0,t,"h",0,a])},530434,942815,334461,e=>{"use strict";var t=e.i(555249);let n=(0,t.K)("gpu/shared/shader/hash",`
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
`);e.s(["f",0,n],942815),e.s([],530434),e.i(812361);var a=e.i(789137),r=e.i(393592);let s=2*Math.PI,l=3600/420,o=3600/420*9.81/s,i=[Math.SQRT1_2,-Math.SQRT1_2],c=[[31,13,1],[53,17,1],[89,17,1]],u=[[19,9,.22],[37,9,.16],[61,13,.1]],h=e=>r.F.struct({cycles:r.F.pick(e),weight:r.F.uniform(.75,1.25),start:r.F.uniform(0,1)}),f=e=>r.F.struct({slow:h(e[0]?.[1]??1),middle:h(e[1]?.[1]??1),quick:h(e[2]?.[1]??1)}),d=(0,a.D)("0"),p=(0,r.P)(r.F.struct({drift:f(c),sets:f(u)}),e=>d(`island/sea/swell/${e}`));function m({slow:e,middle:t,quick:n},a,r,s){let l=[e,t,n].map(({cycles:e,weight:t,start:n},r)=>{let[s=1,,l=1]=a[r]??[];return{cycles:s+e,share:l*t,start:n}}),o=l.reduce((e,{share:t})=>e+t,0);return l.map(({cycles:e,share:t,start:n})=>[e,r*t/o*s(e),n])}let w=m(p.drift,c,.165,e=>420/(s*e)),v=m(p.sets,u,.47,()=>1),b=(e,t)=>e.reduce((e,[n,a,r])=>e+a*Math.sin(s*(n*t/3600+r)),0),M=e=>e.map(([e,n,a])=>`${(0,t.W)(n)} * sin(${(0,t.W)(s)} * fract(${(0,t.W)(e)} * tau / ${(0,t.W)(3600)} + ${(0,t.W)(a)}))`).join("\n    + "),g=(1-Math.exp(-3))/3,E=(0,t.K)("outside/swell",`
fn swellDrift(tau: f32) -> f32 {
  return ${M(w)};
}

fn setsAt(tau: f32) -> f32 {
  return 1.0
    + ${M(v)};
}
`);e.s(["n",0,.955,"j",0,3,"M",0,g,"O",0,o,"Y",0,3600,"B",0,l,"o",0,s,"w",0,9.81,"y",0,"0","$",0,.4,"p",0,i,"R",0,E,"a",0,420,"H",0,function(e){let t=Math.min(Math.max((e-.955)/(1-.955),0),1),n=Math.exp(-3*e);return 2.1*(n+t*t*(3-2*t)*(1-n)-g)},"Z",0,function(e){let t=e*l;for(let n=0;n<5;n+=1)t=(e-b(w,t))*l;return t},"e",0,function(e,t){let n=Math.sqrt(1-t*t),a=Math.cos(s*e);return n*(a-t/(1+n))/(1-t*a)},"x",0,e=>1+b(v,e),"N",0,e=>420*e/3600+b(w,e)],334461)},211076,555249,997953,e=>{"use strict";let t=(e,t,...n)=>({id:e,listing:t,needs:n}),n=e=>Number.isInteger(e)?e.toFixed(1):String(e);e.s(["a",0,function(e){let t=new Map,n=e=>{let a=t.get(e.id);if(void 0!==a){if(a!==e)throw Error(`Two WGSL pieces are both named ${e.id}`);return}for(let t of e.needs)n(t);t.set(e.id,e)};for(let t of e)n(t);return[...t.values()].map(({listing:e})=>e.trim()).join("\n\n")},"W",0,n,"E",0,e=>`vec${String(e.length)}f(${e.map(e=>n(e)).join(", ")})`,"K",0,t],555249);let a=t("gpu/shared/view/sight-line",`
/// The way from \`eye\` through \`uv\` on the screen, unit length; \`inverse\` takes
/// clip space back to the frame the mesh is in.
fn sightThrough(inverse: mat4x4f, eye: vec3f, uv: vec2f) -> vec3f {
  let along = inverse * vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.5, 1.0);
  return normalize(along.xyz / along.w - eye);
}
`);e.s(["f",0,a],997953),e.s([],211076)},838275,e=>{"use strict";e.s(["t",0,(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],"Y",0,(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],"g",0,(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],"F",0,(e,t)=>[e[0]*t,e[1]*t,e[2]*t],"Z",0,([e,t,n])=>{let a=Math.hypot(e,t,n);return[e/a,t/a,n/a]}])},69589,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Y])},219810,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.F])},908138,82566,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Z],908138),e.s(["f",()=>t.t],82566)},958383,e=>{"use strict";e.s(["f",0,function(e){let t=e>>>0;return()=>{let e=t=t+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}}])},632756,e=>{"use strict";var t=e.i(10012);let n={ground:6360,top:6460,rayleigh:{scatter:[.005802,.013558,.0331],height:8},mie:{scatter:[.04,.043,.047],absorb:[.004,.004,.0045],height:1.2,g:.8},ozone:{absorb:[65e-5,.001881,85e-6],centre:25,half:15},albedo:[.04,.05,.065]},a={width:128,height:64},r={width:8,height:24},s=n.ground,l=n.top,o=Math.sqrt(l*l-s*s),i=e=>[e(0),e(1),e(2)],c=e=>({rayleigh:Math.exp(-e/n.rayleigh.height),mie:Math.exp(-e/n.mie.height),ozone:Math.max(0,1-Math.abs(e-n.ozone.centre)/n.ozone.half)}),u=e=>{let t=c(e);return{rayleigh:i(e=>n.rayleigh.scatter[e]*t.rayleigh),mie:i(e=>n.mie.scatter[e]*t.mie)}},h=e=>{let t=c(e);return i(e=>n.rayleigh.scatter[e]*t.rayleigh+(n.mie.scatter[e]+n.mie.absorb[e])*t.mie+n.ozone.absorb[e]*t.ozone)},f=(e,t)=>-e*t+Math.sqrt(Math.max(0,e*e*(t*t-1)+l*l)),d=(e,t)=>{let n=e*e*(t*t-1)+s*s;return t<0&&n>=0?-e*t-Math.sqrt(n):null},p=(e,t)=>{let n=f(e,t)/40,a=[0,0,0];for(let r=0;r<40;r++){let l=(r+.5)*n,o=h(Math.max(0,Math.sqrt(l*l+2*e*t*l+e*e)-s));for(let e of[0,1,2])a[e]=(a[e]??0)+o[e]*n}return i(e=>a[e]??0)},m=({width:e,height:t},n)=>{let a=new Float32Array(e*t*4);for(let r=0;r<t;r++)for(let s=0;s<e;s++){let l=n(s/(e-1),r/(t-1));a.set([...l,1],(r*e+s)*4)}return{width:e,height:t,data:a}},w=(e,n,a)=>{let r=(0,t.Y)(n)*(e.width-1),s=(0,t.Y)(a)*(e.height-1),l=Math.min(Math.floor(r),e.width-2),o=Math.min(Math.floor(s),e.height-2),c=r-l,u=s-o,h=(t,n,a)=>e.data[((o+n)*e.width+l+t)*4+a]??0;return i(e=>(h(0,0,e)*(1-c)+h(1,0,e)*c)*(1-u)+(h(0,1,e)*(1-c)+h(1,1,e)*c)*u)},v=e=>{let t=null;return()=>(t??={value:e()}).value},b=v(()=>m(a,(e,t)=>{let n,a,r,c,{r:u,mu:h}=(c=(r=l-(a=Math.hypot(n=t*o,s)))+e*(n+o-r),{r:a,mu:Math.min(1,Math.max(-1,0===c?1:(o*o-n*n-c*c)/(2*a*c)))}),f=p(u,h);return i(e=>Math.exp(-f[e]))})),M=(e,t)=>{let n,a;return null!==d(e,t)?[0,0,0]:w(b(),...(n=Math.sqrt(Math.max(0,e*e-s*s)),a=l-e,[(f(e,t)-a)/(n+o-a),n/o]))},g=v(()=>{let e=p(s,1),t=i(t=>Math.exp(-e[t])),n=Math.max(...t);return i(e=>n/t[e])}),E=(e,t,n)=>Math.sqrt(Math.max(0,n*n+2*e*t*n+e*e)),y=1/(4*Math.PI),S=({r:e,mu:t,sun:n,between:a},r,l,o)=>{let c=[0,0,0],u=[1,1,1],f=0;for(let d=0;d<l;d++){let p=r*((d+1)/l)**2,m=p-f,w=f+.5*m;f=p;let v=E(e,t,w),b=h(Math.max(0,v-s)),M=i(e=>Math.exp(-b[e]*m)),g=i(e=>(u[e]??0)*(1-M[e])/Math.max(b[e],1e-9)),y=o(v,(e*n+w*a)/v,g);for(let e of[0,1,2])c[e]=(c[e]??0)+g[e]*y[e],u[e]=(u[e]??0)*M[e]}return{light:i(e=>c[e]??0),through:i(e=>u[e]??0)}},x=(e,t)=>{let n=d(e,t);return null===n?{reach:f(e,t),lands:!1}:{reach:n,lands:!0}},A=e=>{let t=M(s,e);return i(a=>n.albedo[a]*t[a]*Math.max(0,e)/Math.PI)},F=v(()=>m(r,(e,t)=>((e,t)=>{let n=[0,0,0],a=[0,0,0];for(let r=0;r<6;r++)for(let l=0;l<6;l++){let o=1-2*(r+.5)/6,c=o*t+Math.sqrt(Math.max(0,(1-o*o)*(1-t*t)))*Math.cos(Math.PI*(l+.5)/6),{reach:h,lands:f}=x(e,o),d=[0,0,0],p=S({r:e,mu:o,sun:t,between:c},h,16,(e,t,n)=>{let a=u(e-s),r=M(e,t);for(let e of[0,1,2])d[e]=(d[e]??0)+n[e]*(a.rayleigh[e]+a.mie[e]);return i(e=>(a.rayleigh[e]+a.mie[e])*r[e]*y)}),m=f?A((e*t+h*c)/s):[0,0,0];for(let e of[0,1,2])n[e]=(n[e]??0)+(p.light[e]+p.through[e]*m[e])/36,a[e]=(a[e]??0)+(d[e]??0)/36}return i(e=>(n[e]??0)/(1-Math.min(.95,a[e]??0)))})(s+.01+t*t*(l-s-.02),-.2+.7*e)));e.s(["C",0,n,"$",0,g,"G",0,h,"B",0,A,"U",0,S,"t",0,i,"A",0,x,"W",0,w,"X",0,F,"D",0,(e,n)=>[(n- -.2)/.7,Math.sqrt((0,t.Y)((e-s)/(l-s)))],"V",0,u,"i",0,M])},839100,744630,e=>{"use strict";var t=e.i(555249);e.i(211076);var n=e.i(838275),a=e.i(632756);let r=a.C.ground+.002,s=(e,t)=>{let s=(0,n.Y)(e,t),{reach:l,lands:o}=(0,a.A)(r,e[1]),i={r:r,mu:e[1],sun:t[1],between:s},c=[0,0,0],u=[0,0,0],{light:h,through:f}=(0,a.U)(i,l,32,(e,t,n)=>{let r=(0,a.V)(e-a.C.ground),s=(0,a.i)(e,t),l=(0,a.W)((0,a.X)(),...(0,a.D)(e,t));for(let e of[0,1,2])c[e]=(c[e]??0)+n[e]*r.rayleigh[e]*s[e],u[e]=(u[e]??0)+n[e]*r.mie[e]*s[e];return(0,a.t)(e=>(r.rayleigh[e]+r.mie[e])*l[e])}),d=o?(0,a.B)((r*t[1]+l*s)/a.C.ground):[0,0,0];return{rayleigh:(0,a.t)(e=>c[e]??0),mie:(0,a.t)(e=>u[e]??0),many:(0,a.t)(e=>h[e]+f[e]*d[e])}},l=(e,t)=>{var r,l;let o,i,c,u;return r=s(e,t),i=3/(16*Math.PI)*(1+(o=l=(0,n.Y)(e,t))*o),u=3/(8*Math.PI)*((1-(c=a.C.mie.g)*c)*(1+l*l))/((2+c*c)*(1+c*c-2*c*l)**1.5),(0,a.t)(e=>r.rayleigh[e]*i+r.mie[e]*u+r.many[e])},o=(e,t)=>{let n=Math.hypot(e[0],e[2]),r=[0,0,0];for(let a=0;a<8;a++){let s=Math.sqrt((a+.5)/8),o=Math.sqrt(1-s*s);for(let a=0;a<8;a++){let i=Math.PI*(a+.5)/8,c=l([o*Math.cos(i),t*s,o*Math.sin(i)],[n,e[1],0]);for(let e of[0,1,2])r[e]=(r[e]??0)+c[e]}}return(0,a.t)(e=>(r[e]??0)*Math.PI/64)},i=4*Math.PI/180,c=Math.PI/4,u=e=>{let t=(0,a.i)(r,e[1]),n=8/Math.max(...t),s=e=>(0,a.t)(t=>e[t]*n);return{white:n,sun:s(t),sky:s(o(e,1)),ground:s(o(e,-1)),horizon:s((e=>{let t=Math.hypot(e[0],e[2]),n=[0,0,0];for(let a=0;a<8;a++){let r=c+(Math.PI-c)*(a+.5)/8,s=l([Math.cos(i)*Math.cos(r),Math.sin(i),Math.cos(i)*Math.sin(r)],[t,e[1],0]);for(let e of[0,1,2])n[e]=(n[e]??0)+s[e]}return(0,a.t)(e=>(n[e]??0)*Math.PI/8)})(e))}};e.s(["w",0,r,"Q",0,l,"R",0,u,"B",0,s],744630);let h=Math.PI/180,f=9*h,d=-31*h,p=[Math.cos(f)*Math.cos(d),Math.sin(f),Math.cos(f)*Math.sin(d)],m=u(p),w=m.white,v=m.sun,b=m.sky,M=m.ground,g=m.horizon,E=(0,t.K)("outside/sun",`
const SUN_DIR = ${(0,t.E)(p)};
const SUN_LIGHT = ${(0,t.E)(v)};
const SKY_FILL = ${(0,t.E)(b)};
const GROUND_FILL = ${(0,t.E)(M)};
const HORIZON_FILL = ${(0,t.E)(g)};
`);e.s(["c",0,E,"K",0,p,"d",0,v,"N",0,w],839100)},650727,570029,e=>{"use strict";e.i(317683),e.i(675131),e.i(702239);var t=e.i(748618),n=e.i(257349),a=e.i(555249),r=e.i(687944),s=e.i(969716);e.i(530434);let l=(0,a.K)("outside/shore-wetness-numbers",`
const WAVES_BACK = ${(0,a.W)(6)};
const NEVER_WET = ${(0,a.W)(1e3)};
const DRY_SECONDS = ${(0,a.W)(28)};
const FILM_FROM = ${(0,a.W)(.4)};
const FILM_TO = ${(0,a.W)(5)};
`),o=(0,a.K)("nature/shared/shore/wetness",`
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
`,l,s.f,r.f,t.f,n.U);e.s(["f",0,o],570029),e.s([],650727)},317683,675131,e=>{"use strict";e.i(530434);var t=e.i(555249),n=e.i(334461);e.i(812361);var a=e.i(789137),r=e.i(393592);let s=[[4.5,3,.07],[10,6,.1],[21,12,.12]],l=r.F.struct({longer:r.F.uniform(0,1),start:r.F.uniform(0,1)}),o=(0,a.D)(n.y),i=(0,r.P)(r.F.struct({short:l,middle:l,long:l}),e=>o(`island/sea/cusps/${e}`)),c=[i.short,i.middle,i.long].map(({longer:e,start:t},n)=>{let[a=1,r=0,l=0]=s[n]??[];return[1/(a+r*e),l,t]});e.s(["$",0,c,"O",0,e=>c.reduce((t,[a,r,s])=>t+r*Math.sin(n.o*(a*e+s)),1)],675131);let u=(0,t.K)("outside/shore-cusped",`
fn cusped(across: f32) -> f32 {
  return 1.0
    + ${c.map(([e,a,r])=>`${(0,t.W)(a)} * sin(${(0,t.W)(n.o)} * (${(0,t.W)(e)} * across + ${(0,t.W)(r)}))`).join("\n    + ")};
}
`);e.s(["f",0,u],317683)},257349,e=>{"use strict";e.i(530434);var t=e.i(555249),n=e.i(334461);let a=1/12,r=Math.sqrt(30/n.w)/a,s=[.8,1.15],l=(0,t.K)("outside/water-level-numbers",`
const SWELL_FEELS = ${(0,t.W)(30)};
const BEACH_SLOPE = ${(0,t.W)(a)};
const SHORE_SHALLOWEST = ${(0,t.W)(.3)};
const SHORE_LAG = ${(0,t.W)(r)};
const SHORE_FACING_REACH = ${(0,t.W)(4)};
const SHORE_LEE = ${(0,t.W)(.3)};
const SHOALS_FROM = ${(0,t.W)(4.55)};
const SURF_SHARE = ${(0,t.W)(.62)};
const BREAKS_FROM = ${(0,t.W)(s[0])};
const BREAKS_TO = ${(0,t.W)(s[1])};
const RUNUP_SHARE = ${(0,t.W)(.55)};
const SHEET_THICK = ${(0,t.W)(1.5)};
const SHEET_GATHERS = ${(0,t.W)(.5)};
const SHEET_REACHES = ${(0,t.W)(.6)};
const SHEET_SINKS = ${(0,t.W)(.1)};
const SHEET_SINKS_UNDER = ${(0,t.W)(.01)};
const DRY_UNDER = ${(0,t.W)(.03)};
const SHORE_ROUND = ${(0,t.W)(.012)};
`);e.s(["$",0,a,"f",0,s,"x",0,.03,"W",0,.55,"c",0,.5,"Y",0,.6,"P",0,.1,"Q",0,.01,"E",0,1.5,"Z",0,4.55,"w",0,4,"u",0,r,"L",0,.3,"U",0,l,"m",0,.012,"n",0,.3,"H",0,.62,"a",0,30])},748618,e=>{"use strict";var t=e.i(555249),n=e.i(334461),a=e.i(386004),r=e.i(687944),s=e.i(969716),l=e.i(257349);let o=(0,t.K)("nature/shared/shore/shore-level",`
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
`,n.R,s.f,a.f,r.f,l.U);e.s(["f",0,o])},702239,e=>{"use strict";var t=e.i(10012),n=e.i(334461),a=e.i(257349);let r=e=>Math.max(-e,0)+a.n;function s(e){let t=Math.sqrt(Math.min(e/a.a,1));return a.u*(1-t)*(1-t)}let l=(e,t)=>e*Math.max(1,(a.Z/r(t))**.25);function o(e,r,s,l){let o=(0,n.Z)(e),i=r-o,c=Math.sqrt(2*n.w*(a.W*n.$*l*(0,n.x)(o))),u=Math.max(s,0)/a.$,h=c-.5*n.w*a.$*i-u/Math.max(i,.001);return i<=0||h<=0?0:a.E*h*h/(9*n.w)*(0,t.j)(0,a.c,i)*Math.exp(Math.min(s,0)/.25)}e.s(["V",0,e=>(0,t.h)(a.L,1,(0,t.j)(-.6,.7,e)),"k",0,s,"W",0,r,"m",0,function(e,t,s){var l;let o,i=(o=Math.sqrt(Math.min((l=r(s))/a.a,1)),a.u*(1-o)/Math.sqrt(l*a.a)),c=1/n.O;return(c+i*e)/Math.sqrt(c*c+2*c*i*e+i*i*t*t)},"i",0,function(e,i,c,u,h){let f,d,p,m,w,v,b=h-e/n.O-s(r(i)),M=c*u,g=Math.floor((0,n.N)(b)),E=Math.max(o(g,b,i,M),o(g-1,b,i,M)),y=i<0?(d=l(f=.5*n.$*c*(0,n.x)(b),i)/Math.max(-(.5*a.H*i),1e-4),p=.5*a.H*Math.max(-i,0),m=Math.min(l(f,i),p),v=(w=(0,n.N)(b))-Math.floor(w),m*(0,t.h)((0,n.e)(v,.75*Math.min(d,1)),(0,n.H)(v),(0,t.j)(a.f[0],a.f[1],d))):i-a.x*(0,t.j)(0,.05,i);if(E<=0)return y;let S=Math.max(i,0)+E-(i<0?a.P*(1-(0,t.j)(0,a.Q,E)):0);return(0,t.h)(y,.5*(y+S+Math.sqrt((y-S)*(y-S)+a.m*a.m)),(0,t.j)(-a.Y,-.1,i))}])},464455,e=>{"use strict";e.i(334461),e.i(386004),e.i(687944),e.s([])},386004,687944,e=>{"use strict";e.i(530434);var t=e.i(555249),n=e.i(334461);let a=(0,t.K)("outside/swell-course",`
const SWELL_RUNS = ${(0,t.E)(n.p)};
const SWELL_RUNS_X = ${(0,t.W)(n.p[0])};
const SWELL_RUNS_Z = ${(0,t.W)(n.p[1])};
/// Seconds the open swell takes over a metre.
const SWELL_PACE = ${(0,t.W)(1/n.O)};
`);e.s(["f",0,a],386004);let r=(0,t.K)("outside/swell-numbers",`
const SEA_GRAVITY = ${(0,t.W)(n.w)};
const SWELL_HEIGHT = ${(0,t.W)(n.$)};
const HOUR_SECONDS = ${(0,t.W)(n.Y)};
const RADIANS_A_TURN = ${(0,t.W)(n.o)};
const WAVES = ${(0,t.W)(n.a)};
const PERIOD = ${(0,t.W)(n.B)};
const BORE_FACE = ${(0,t.W)(n.n)};
const BORE_FACE_SPAN = ${(0,t.W)(1-n.n)};
const BORE_FALL = ${(0,t.W)(n.j)};
const BORE_MEAN = ${(0,t.W)(n.M)};
`);e.s(["f",0,r],687944)},969716,e=>{"use strict";var t=e.i(555249),n=e.i(334461),a=e.i(687944);let r=(0,t.K)("nature/shared/swell/swell-train",`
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
`,n.R,a.f);e.s(["f",0,r])},38055,e=>{"use strict";async function t(e){return new Promise((t,n)=>{e.addEventListener("success",()=>{t(e.result)}),e.addEventListener("error",()=>{n(e.error??Error("IndexedDB request failed"))})})}async function n(e){return new Promise((t,n)=>{e.addEventListener("complete",()=>{t()});let a=()=>{n(e.error??Error("IndexedDB write aborted"))};e.addEventListener("error",a),e.addEventListener("abort",a)})}async function a(e,t,n=1){let r,s;try{r=globalThis.indexedDB.open(e,n)}catch{return}r.addEventListener("upgradeneeded",()=>{t(r.result)});let l=!1,o=new Promise(e=>{r.addEventListener("success",()=>{l?r.result.close():e(r.result)}),r.addEventListener("error",()=>{e(void 0)})}),i=new Promise(e=>{s=setTimeout(()=>{e(void 0)},2e3)}),c=await Promise.race([o,i]);return clearTimeout(s),void 0===c&&(l=!0),c}e.s(["r",0,t,"j",0,n,"L",0,a])}]);