(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function o(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=o(a);fetch(a.href,r)}})();var Tt=!1,Pt=!1,B=[],kt=-1,tt=!1,Yt=!1;function ra(e){ca(e)}function na(){Yt=!0}function da(){Yt=!1,$o()}function ca(e){B.includes(e)||(B.push(e),e._x_schedulerPriority!==void 0&&(tt=!0)),$o()}function Kt(e){let t=B.indexOf(e);t!==-1&&t>kt&&B.splice(t,1)}function $o(){if(!Pt&&!Tt){if(Yt)return;Tt=!0,queueMicrotask(la)}}function la(){Tt=!1,Pt=!0;for(let e=0;e<B.length;e++)tt&&pa(e),B[e](),kt=e;B.length=0,kt=-1,tt=!1,Pt=!1}function pa(e){let t=new Map,o=B.slice(e).sort((i,a)=>ua(i,a,t));for(let i=0;i<o.length;i++)B[e+i]=o[i];tt=!1}function ua(e,t,o){return yt(e)?yt(t)?Co(e._x_schedulerPriority.el,o)-Co(t._x_schedulerPriority.el,o)||e._x_schedulerPriority.order-t._x_schedulerPriority.order:-1:yt(t)?1:0}function yt(e){return e._x_schedulerPriority!==void 0}function Co(e,t){if(t.has(e))return t.get(e);let o=0,i=e;for(;e;)o++,e._x_teleportBack?e=e._x_teleportBack:typeof ShadowRoot=="function"&&e.parentNode instanceof ShadowRoot?e=e.parentNode.host:e=e.parentElement;return t.set(i,o),o}var ye,ue,xe,Oo,ga=0,_t=!0;function ma(e){_t=!1,e(),_t=!0}function ha(e){ye=e.reactive,xe=e.release,ue=t=>e.effect(t,{scheduler:o=>{_t?ra(o):o()}}),Oo=e.raw}function Mo(e){ue=e}function fa(e){let t=()=>{};return[(i,a)=>{let r=(a==null?void 0:a.priority)==="structural"?ga++:void 0,s=ue(i);return r!==void 0&&s!==void 0&&(s._x_schedulerPriority={el:e,order:r}),e._x_effects||(e._x_effects=new Set,e._x_runEffects=()=>{e._x_effects.forEach(n=>n())}),e._x_effects.add(s),t=()=>{s!==void 0&&(e._x_effects.delete(s),xe(s))},s},()=>{t()}]}function Uo(e,t){let o=!0,i,a,r=ue(()=>{let s=e(),n=JSON.stringify(s);if(!o&&(typeof s=="object"||s!==i)){let d=typeof i=="object"?JSON.parse(a):i;queueMicrotask(()=>{t(s,d)})}i=s,a=n,o=!1});return()=>{Kt(r),xe(r)}}async function Sa(e){na();try{await e(),await Promise.resolve()}finally{da()}}var Bo=[],zo=[],No=[];function ba(e){No.push(e)}function Xt(e,t){typeof t=="function"?(e._x_cleanups||(e._x_cleanups=[]),e._x_cleanups.push(t)):(t=e,zo.push(t))}function Vo(e){Bo.push(e)}function Go(e,t,o){e._x_attributeCleanups||(e._x_attributeCleanups={}),e._x_attributeCleanups[t]||(e._x_attributeCleanups[t]=[]),e._x_attributeCleanups[t].push(o)}function jo(e,t){e._x_attributeCleanups&&Object.entries(e._x_attributeCleanups).forEach(([o,i])=>{(t===void 0||t.includes(o))&&(i.forEach(a=>a()),delete e._x_attributeCleanups[o])})}function va(e){var t,o;for((t=e._x_effects)==null||t.forEach(Kt);(o=e._x_cleanups)!=null&&o.length;)e._x_cleanups.pop()()}var nt=new MutationObserver(dt),Zt=!1;function Qt(){nt.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Zt=!0}function qo(){ya(),nt.disconnect(),Zt=!1}var X=[];function ya(){let e=nt.takeRecords();X.push(()=>e.length>0&&dt(e));let t=X.length;queueMicrotask(()=>{if(X.length===t)for(;X.length>0;)X.shift()()})}function xa(){for(;X.length>0;)X.shift()();let e=nt.takeRecords();e.length>0&&dt(e)}function v(e){if(!Zt)return e();qo();try{return e()}finally{Qt()}}var Jt=!1,ot=[];function wa(){Jt=!0}function Aa(){Jt=!1,dt(ot),ot=[]}function dt(e){if(Jt){ot=ot.concat(e);return}let t=[],o=new Set,i=new Map,a=new Map;for(let r=0;r<e.length;r++)if(!e[r].target._x_ignoreMutationObserver&&(e[r].type==="childList"&&(e[r].removedNodes.forEach(s=>{s.nodeType===1&&s._x_marker&&o.add(s)}),e[r].addedNodes.forEach(s=>{if(s.nodeType===1){if(o.has(s)){o.delete(s);return}s._x_marker||t.push(s)}})),e[r].type==="attributes")){let s=e[r].target,n=e[r].attributeName,d=e[r].oldValue,c=()=>{i.has(s)||i.set(s,[]),i.get(s).push({name:n,value:s.getAttribute(n)})},l=()=>{a.has(s)||a.set(s,[]),a.get(s).push(n)};s.hasAttribute(n)&&d===null?c():s.hasAttribute(n)?(l(),c()):l()}a.forEach((r,s)=>{jo(s,r)}),i.forEach((r,s)=>{Bo.forEach(n=>n(s,r))});for(let r of o)t.some(s=>s.contains(r))||zo.forEach(s=>s(r));for(let r of t)r.isConnected&&No.forEach(s=>s(r));t=null,o=null,i=null,a=null}function Yo(e){return ae(ie(e))}function Ge(e,t,o){return e._x_dataStack=[t,...ie(o||e)],()=>{e._x_dataStack=e._x_dataStack.filter(i=>i!==t)}}function ie(e){return e._x_dataStack?e._x_dataStack:typeof ShadowRoot=="function"&&e instanceof ShadowRoot?ie(e.host):e.parentNode?ie(e.parentNode):[]}function ae(e){return new Proxy({objects:e},Ca)}function Ko(e,t){return e===null||e===Object.prototype?null:Object.prototype.hasOwnProperty.call(e,t)?e:Ko(Object.getPrototypeOf(e),t)}var Ca={ownKeys({objects:e}){return Array.from(new Set(e.flatMap(t=>Object.keys(t))))},has({objects:e},t){return t==Symbol.unscopables?!1:e.some(o=>Object.prototype.hasOwnProperty.call(o,t)||Reflect.has(o,t))},get({objects:e},t,o){return t=="toJSON"?Ma:Reflect.get(e.find(i=>Reflect.has(i,t))||{},t,o)},set({objects:e},t,o,i){let a;for(const s of e)if(a=Ko(s,t),a)break;a||(a=e[e.length-1]);const r=Object.getOwnPropertyDescriptor(a,t);return r!=null&&r.set&&(r!=null&&r.get)?r.set.call(i,o)||!0:Reflect.set(a,t,o)}};function Ma(){return Reflect.ownKeys(this).reduce((t,o)=>(t[o]=Reflect.get(this,o),t),{})}function eo(e,t=()=>{}){let o=a=>typeof a=="object"&&!Array.isArray(a)&&a!==null,i=(a,r="")=>{Object.entries(Object.getOwnPropertyDescriptors(a)).forEach(([s,{value:n,enumerable:d}])=>{if(d===!1||n===void 0||typeof n=="object"&&n!==null&&n.__v_skip)return;let c=r===""?s:`${r}.${s}`;typeof n=="object"&&n!==null&&n._x_interceptor?a[s]=n.initialize(e,c,s,t):o(n)&&n!==a&&!(n instanceof Element)&&i(n,c)})};return i(e)}function Xo(e,t=()=>{}){let o={initialValue:void 0,_x_interceptor:!0,initialize(i,a,r,s){return e(this.initialValue,()=>Ra(i,a),n=>Lt(i,a,n),a,r,s)}};return t(o),i=>{if(typeof i=="object"&&i!==null&&i._x_interceptor){let a=o.initialize.bind(o);o.initialize=(r,s,n,d)=>{let c=i.initialize(r,s,n,d);return o.initialValue=c,a(r,s,n,d)}}else o.initialValue=i;return o}}function Ra(e,t){return t.split(".").reduce((o,i)=>o[i],e)}function Lt(e,t,o){if(typeof t=="string"&&(t=t.split(".")),t.length===1)e[t[0]]=o;else{if(t.length===0)throw error;return e[t[0]]||(e[t[0]]={}),Lt(e[t[0]],t.slice(1),o)}}var Zo={};function L(e,t){Zo[e]=t}function Fe(e,t){let o=Ia(t);return Object.entries(Zo).forEach(([i,a])=>{Object.defineProperty(e,`$${i}`,{get(){return a(t,o)},enumerable:!1})}),e}function Ia(e){let[t,o]=ai(e),i={interceptor:Xo,...t};return Xt(e,o),i}function Ea(e,t,o,...i){try{return o(...i)}catch(a){ve(a,e,t)}}function ve(...e){return Qo(...e)}var Qo=Ta;function Da(e){Qo=e}function Ta(e,t,o=void 0){e=Object.assign(e??{message:"No error message given."},{el:t,expression:o}),console.warn(`Alpine Expression Error: ${e.message}

${o?'Expression: "'+o+`"

`:""}`,t),setTimeout(()=>{throw e},0)}var be=!0;function Jo(e){let t=be;be=!1;let o=e();return be=t,o}function ee(e,t,o={}){let i;return R(e,t)(a=>i=a,o),i}function R(...e){return ei(...e)}var ei=()=>{};function Pa(e){ei=e}var ti;function ka(e){ti=e}function _a(e,t){let o={};Fe(o,e);let i=[o,...ie(e)],a=typeof t=="function"?La(i,t):Ha(i,t,e);return Ea.bind(null,e,t,a)}function La(e,t){return(o=()=>{},{scope:i={},params:a=[],context:r}={})=>{if(!be){$e(o,t,ae([i,...e]),a);return}let s=t.apply(ae([i,...e]),a);$e(o,s)}}var xt={};function Wa(e,t){if(xt[e])return xt[e];let o=Object.getPrototypeOf(async function(){}).constructor,i=/^[\n\s]*if.*\(.*\)/.test(e.trim())||/^(let|const)\s/.test(e.trim())?`(async()=>{ ${e} })()`:e,r=(()=>{try{let s=new o(["__self","scope"],`with (scope) { __self.result = ${i} }; __self.finished = true; return __self.result;`);return Object.defineProperty(s,"name",{value:`[Alpine] ${e}`}),s}catch(s){return ve(s,t,e),Promise.resolve()}})();return xt[e]=r,r}function Ha(e,t,o){let i=Wa(t,o);return(a=()=>{},{scope:r={},params:s=[],context:n}={})=>{i.result=void 0,i.finished=!1;let d=ae([r,...e]);if(typeof i=="function"){let c=i.call(n,i,d).catch(l=>ve(l,o,t));i.finished?($e(a,i.result,d,s,o),i.result=void 0):c.then(l=>{$e(a,l,d,s,o)}).catch(l=>ve(l,o,t)).finally(()=>i.result=void 0)}}}function $e(e,t,o,i,a){if(be&&typeof t=="function"){let r=t.apply(o,i);r instanceof Promise?r.then(s=>$e(e,s,o,i)).catch(s=>ve(s,a,t)):e(r)}else typeof t=="object"&&t instanceof Promise?t.then(r=>e(r)):e(t)}function Fa(...e){return ti(...e)}function $a(e,t,o={}){let i={};Fe(i,e);let a=[i,...ie(e)],r=ae([o.scope??{},...a]),s=o.params??[];if(t.includes("await")){let n=Object.getPrototypeOf(async function(){}).constructor,d=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(async()=>{ ${t} })()`:t;return new n(["scope"],`with (scope) { let __result = ${d}; return __result }`).call(o.context,r)}else{let n=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(()=>{ ${t} })()`:t,c=new Function(["scope"],`with (scope) { let __result = ${n}; return __result }`).call(o.context,r);return typeof c=="function"&&be?c.apply(r,s):c}}var to="x-";function se(e=""){return to+e}function Oa(e){to=e}var it={};function x(e,t){return it[e]=t,{before(o){if(!it[o]){console.warn(String.raw`Cannot find directive \`${o}\`. \`${e}\` will use the default order of execution`);return}const i=J.indexOf(o);J.splice(i>=0?i:J.indexOf("DEFAULT"),0,e)}}}function Ua(e){return Object.keys(it).includes(e)}function ct(e,t,o){if(t=Array.from(t),e._x_virtualDirectives){let r=Object.entries(e._x_virtualDirectives).map(([n,d])=>({name:n,value:d})),s=oi(r);r=r.map(n=>s.find(d=>d.name===n.name)?{name:`x-bind:${n.name}`,value:`"${n.value}"`}:n),t=t.concat(r)}let i={};return t.map(ni((r,s)=>i[r]=s)).filter(ci).map(Na(i,o)).sort(Va).map(r=>za(e,r))}function oi(e){return Array.from(e).map(ni()).filter(t=>!ci(t))}var Wt=!1,Te=new Map,ii=Symbol();function Ba(e){Wt=!0;let t=Symbol();ii=t,Te.set(t,[]);let o=()=>{for(;Te.get(t).length;)Te.get(t).shift()();Te.delete(t)},i=()=>{Wt=!1,o()};e(o),i()}function ai(e){let t=[],o=n=>t.push(n),[i,a]=fa(e);return t.push(a),[{Alpine:we,effect:i,cleanup:o,evaluateLater:R.bind(R,e),evaluate:ee.bind(ee,e)},()=>t.forEach(n=>n())]}function za(e,t){let o=()=>{},i=it[t.type]||o,[a,r]=ai(e);Go(e,t.original,r);let s=()=>{e._x_ignore||e._x_ignoreSelf||(i.inline&&i.inline(e,t,a),i=i.bind(i,e,t,a),Wt?Te.get(ii).push(i):i())};return s.runCleanups=r,s}var si=(e,t)=>({name:o,value:i})=>(o.startsWith(e)&&(o=o.replace(e,t)),{name:o,value:i}),ri=e=>e;function ni(e=()=>{}){return({name:t,value:o})=>{let{name:i,value:a}=di.reduce((r,s)=>s(r),{name:t,value:o});return i!==t&&e(i,t),{name:i,value:a}}}var di=[];function oo(e){di.push(e)}function ci({name:e}){return li().test(e)}var li=()=>new RegExp(`^${to}([^:^.]+)\\b`);function Na(e,t){return({name:o,value:i})=>{o===i&&(i="");let a=o.match(li()),r=o.match(/:([a-zA-Z0-9\-_:]+)/),s=o.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],n=t||e[o]||o;return{type:a?a[1]:null,value:r?r[1]:null,modifiers:s.map(d=>d.replace(".","")),expression:i,original:n}}}var Ht="DEFAULT",J=["ignore","ref","id","data","anchor","bind","init","for","model","modelable","transition","show","if",Ht,"teleport"];function Va(e,t){let o=J.indexOf(e.type)===-1?Ht:e.type,i=J.indexOf(t.type)===-1?Ht:t.type;return J.indexOf(o)-J.indexOf(i)}function re(e,t){if(typeof ShadowRoot=="function"&&e instanceof ShadowRoot){Array.from(e.children).forEach(a=>re(a,t));return}let o=!1;if(t(e,()=>o=!0),o)return;let i=e.firstElementChild;for(;i;)re(i,t),i=i.nextElementSibling}var z=!1;function N(e,t=()=>{}){return(...o)=>z?t(...o):e(...o)}function Ga(e){return(...t)=>z&&e(...t)}var pi=[];function je(e){pi.push(e)}function ja(e,t){pi.forEach(o=>o(e,t)),z=!0,ui(()=>{$(t,(o,i)=>{i(o,()=>{})})}),z=!1}var Ft=!1;function qa(e,t){t._x_dataStack||(t._x_dataStack=e._x_dataStack),z=!0,Ft=!0,ui(()=>{Ya(t)}),z=!1,Ft=!1}function Ya(e){let t=!1;$(e,(i,a)=>{re(i,(r,s)=>{if(t&&es(r))return s();t=!0,a(r,s)})})}function ui(e){let t=ue;Mo((o,i)=>{let a=t(o);return xe(a),()=>{}}),e(),Mo(t)}var lt=0;function Ka(e,t){let o=e._x_deferInit;o||(o=e._x_deferInit={pending:0,ownsIgnore:!e._x_ignore,queuedAttributes:new Map},o.ownsIgnore&&(e._x_ignore=!0),lt++),o.pending++,Promise.resolve(t).catch(i=>{try{ve(i,e)}catch(a){setTimeout(()=>{throw a},0)}}).then(()=>Xa(e,o))}function Xa(e,t){t.pending--,!(t.pending>0)&&(xa(),!(t.pending>0)&&e._x_deferInit===t&&(delete e._x_deferInit,t.ownsIgnore&&delete e._x_ignore,lt--,e.isConnected&&(Qa(t),$(e))))}function Za(e,t){if(lt===0)return!1;let o=T(e,i=>i._x_deferInit);return o?(gi(o._x_deferInit,e,t.map(({name:i})=>i)),!0):!1}function gi(e,t,o){let i=e.queuedAttributes.get(t);(!i||i.marker!==t._x_marker)&&(i={marker:t._x_marker,names:new Set},e.queuedAttributes.set(t,i)),o.forEach(a=>i.names.add(a))}function Qa(e){e.queuedAttributes.forEach((t,o)=>{if(!o.isConnected||!o._x_marker||o._x_marker!==t.marker)return;let i=T(o,r=>r._x_deferInit);if(i){gi(i._x_deferInit,o,Array.from(t.names));return}let a=Array.from(t.names).filter(r=>o.hasAttribute(r)).map(r=>({name:r,value:o.getAttribute(r)}));a.length!==0&&ct(o,a).forEach(r=>r())})}je((e,t)=>{lt!==0&&(!e||e.nodeType!==1||!t||t.nodeType!==1||T(e,o=>o._x_deferInit)&&(t._x_ignore=!0))});function Pe(e,t,o={},i={}){return e.dispatchEvent(new CustomEvent(t,{detail:o,bubbles:!0,composed:!0,cancelable:!0,...i}))}function F(e,...t){console.warn(`Alpine Warning: ${e}`,...t)}var Ro=!1;function Ja(){Ro&&F("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),Ro=!0,document.body||F("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),Pe(document,"alpine:init"),Pe(document,"alpine:initializing"),Qt(),ba(t=>$(t,re)),Xt(t=>ge(t)),Vo((t,o)=>{Za(t,o)||ct(t,o).forEach(i=>i())});let e=t=>!pt(t.parentElement,!0);Array.from(document.querySelectorAll(fi().join(","))).filter(e).forEach(t=>{$(t)}),Pe(document,"alpine:initialized"),setTimeout(()=>{is()})}var io=[],mi=[];function hi(){return io.map(e=>e())}function fi(){return io.concat(mi).map(e=>e())}function Si(e){io.push(e)}function bi(e){mi.push(e)}function pt(e,t=!1){return T(e,o=>{if((t?fi():hi()).some(a=>o.matches(a)))return!0})}function T(e,t){if(e){if(t(e))return e;if(e._x_teleportBack)return T(e._x_teleportBack,t);if(e.parentNode instanceof ShadowRoot)return T(e.parentNode.host,t);if(e.parentElement)return T(e.parentElement,t)}}function es(e){return hi().some(t=>e.matches(t))}var vi=[];function ts(e){vi.push(e)}var os=1;function $(e,t=re,o=()=>{}){T(e,i=>i._x_ignore)||Ba(()=>{t(e,(i,a)=>{i._x_marker||(o(i,a),vi.forEach(r=>r(i,a)),ct(i,i.attributes).forEach(r=>r()),i._x_ignore||(i._x_marker=os++),i._x_ignore&&a())})})}function ge(e,t=re){t(e,o=>{va(o),jo(o),delete o._x_marker})}function is(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([t,o,i])=>{Ua(o)||i.some(a=>{if(document.querySelector(a))return F(`found "${a}", but missing ${t} plugin`),!0})})}var $t=[],ao=!1;function so(e=()=>{}){return queueMicrotask(()=>{ao||setTimeout(()=>{Ot()})}),new Promise(t=>{$t.push(()=>{e(),t()})})}function Ot(){for(ao=!1;$t.length;)$t.shift()()}function as(){ao=!0}function ro(e,t){return Array.isArray(t)?Io(e,t.join(" ")):typeof t=="object"&&t!==null?ss(e,t):typeof t=="function"?ro(e,t()):Io(e,t)}function Ut(e){return e.split(/\s/).filter(Boolean)}function Io(e,t){let o=a=>Ut(a).filter(r=>!e.classList.contains(r)).filter(Boolean),i=a=>(e.classList.add(...a),()=>{e.classList.remove(...a)});return t=t===!0?t="":t||"",i(o(t))}function ss(e,t){let o=Object.entries(t).flatMap(([s,n])=>n?Ut(s):!1).filter(Boolean),i=Object.entries(t).flatMap(([s,n])=>n?!1:Ut(s)).filter(Boolean),a=[],r=[];return i.forEach(s=>{e.classList.contains(s)&&(e.classList.remove(s),r.push(s))}),o.forEach(s=>{e.classList.contains(s)||(e.classList.add(s),a.push(s))}),()=>{r.forEach(s=>e.classList.add(s)),a.forEach(s=>e.classList.remove(s))}}function ut(e,t){return typeof t=="object"&&t!==null?rs(e,t):ns(e,t)}function rs(e,t){let o={};return Object.entries(t).forEach(([i,a])=>{o[i]=e.style[i],i.startsWith("--")||(i=ds(i)),e.style.setProperty(i,a)}),setTimeout(()=>{e.style.length===0&&e.removeAttribute("style")}),()=>{ut(e,o)}}function ns(e,t){let o=e.getAttribute("style",t);return e.setAttribute("style",t),()=>{e.setAttribute("style",o||"")}}function ds(e){return e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function Bt(e,t=()=>{}){let o=!1;return function(){o?t.apply(this,arguments):(o=!0,e.apply(this,arguments))}}x("transition",(e,{value:t,modifiers:o,expression:i},{evaluate:a})=>{typeof i=="function"&&(i=a(i)),i!==!1&&(!i||typeof i=="boolean"?ls(e,o,t):cs(e,i,t))});function cs(e,t,o){yi(e,ro,""),{enter:a=>{e._x_transition.enter.during=a},"enter-start":a=>{e._x_transition.enter.start=a},"enter-end":a=>{e._x_transition.enter.end=a},leave:a=>{e._x_transition.leave.during=a},"leave-start":a=>{e._x_transition.leave.start=a},"leave-end":a=>{e._x_transition.leave.end=a}}[o](t)}function ls(e,t,o){yi(e,ut);let i=!t.includes("in")&&!t.includes("out")&&!o,a=i||t.includes("in")||["enter"].includes(o),r=i||t.includes("out")||["leave"].includes(o);t.includes("in")&&!i&&(t=t.filter((w,V)=>V<t.indexOf("out"))),t.includes("out")&&!i&&(t=t.filter((w,V)=>V>t.indexOf("out")));let s=!t.includes("opacity")&&!t.includes("scale"),n=s||t.includes("opacity"),d=s||t.includes("scale"),c=n?0:1,l=d?Ee(t,"scale",95)/100:1,p=Ee(t,"delay",0)/1e3,m=Ee(t,"origin","center"),S="opacity, transform",P=Ee(t,"duration",150)/1e3,u=Ee(t,"duration",75)/1e3,y="cubic-bezier(0.4, 0.0, 0.2, 1)";a&&(e._x_transition.enter.during={transformOrigin:m,transitionDelay:`${p}s`,transitionProperty:S,transitionDuration:`${P}s`,transitionTimingFunction:y},e._x_transition.enter.start={opacity:c,transform:`scale(${l})`},e._x_transition.enter.end={opacity:1,transform:"scale(1)"}),r&&(e._x_transition.leave.during={transformOrigin:m,transitionDelay:`${p}s`,transitionProperty:S,transitionDuration:`${u}s`,transitionTimingFunction:y},e._x_transition.leave.start={opacity:1,transform:"scale(1)"},e._x_transition.leave.end={opacity:c,transform:`scale(${l})`})}function yi(e,t,o={}){e._x_transition||(e._x_transition={enter:{during:o,start:o,end:o},leave:{during:o,start:o,end:o},in(i=()=>{},a=()=>{}){zt(e,t,{during:this.enter.during,start:this.enter.start,end:this.enter.end},i,a)},out(i=()=>{},a=()=>{}){zt(e,t,{during:this.leave.during,start:this.leave.start,end:this.leave.end},i,a)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(e,t,o,i){const a=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let r=()=>a(o);if(t){e._x_transition&&(e._x_transition.enter||e._x_transition.leave)?e._x_transition.enter&&(Object.entries(e._x_transition.enter.during).length||Object.entries(e._x_transition.enter.start).length||Object.entries(e._x_transition.enter.end).length)?e._x_transition.in(o):r():e._x_transition?e._x_transition.in(o):r();return}e._x_hidePromise=e._x_transition?new Promise((s,n)=>{e._x_transition.out(()=>{},()=>s(i)),e._x_transitioning&&e._x_transitioning.beforeCancel(()=>n({isFromCancelledTransition:!0}))}):Promise.resolve(i),queueMicrotask(()=>{let s=xi(e);s?(s._x_hideChildren||(s._x_hideChildren=[]),s._x_hideChildren.push(e)):a(()=>{let n=d=>{let c=Promise.all([d._x_hidePromise,...(d._x_hideChildren||[]).map(n)]).then(([l])=>l==null?void 0:l());return delete d._x_hidePromise,delete d._x_hideChildren,c};n(e).catch(d=>{if(!d.isFromCancelledTransition)throw d})})})};function xi(e){let t=e.parentNode;if(t)return t._x_hidePromise?t:xi(t)}function zt(e,t,{during:o,start:i,end:a}={},r=()=>{},s=()=>{}){if(e._x_transitioning&&e._x_transitioning.cancel(),Object.keys(o).length===0&&Object.keys(i).length===0&&Object.keys(a).length===0){r(),s();return}let n,d,c;ps(e,{start(){n=t(e,i)},during(){d=t(e,o)},before:r,end(){n(),c=t(e,a)},after:s,cleanup(){d(),c()}})}function ps(e,t){let o,i,a,r=Bt(()=>{v(()=>{o=!0,i||t.before(),a||(t.end(),Ot()),t.after(),e.isConnected&&t.cleanup(),delete e._x_transitioning})});e._x_transitioning={beforeCancels:[],beforeCancel(s){this.beforeCancels.push(s)},cancel:Bt(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();r()}),finish:r},v(()=>{t.start(),t.during()}),as(),requestAnimationFrame(()=>{if(o)return;let s=Number(getComputedStyle(e).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,n=Number(getComputedStyle(e).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;s===0&&(s=Number(getComputedStyle(e).animationDuration.replace("s",""))*1e3),v(()=>{t.before()}),i=!0,requestAnimationFrame(()=>{o||(v(()=>{t.end()}),Ot(),setTimeout(e._x_transitioning.finish,s+n),a=!0)})})}function Ee(e,t,o){if(e.indexOf(t)===-1)return o;const i=e[e.indexOf(t)+1];if(!i||t==="scale"&&isNaN(i))return o;if(t==="duration"||t==="delay"){let a=i.match(/([0-9]+)ms/);if(a)return a[1]}return t==="origin"&&["top","right","left","center","bottom"].includes(e[e.indexOf(t)+2])?[i,e[e.indexOf(t)+2]].join(" "):i}function wi(e,t,o,i=[]){switch(e._x_bindings||(e._x_bindings=ye({})),e._x_bindings[t]=o,t=i.includes("camel")?vs(t):t,t){case"value":us(e,o);break;case"style":ms(e,o);break;case"class":gs(e,o);break;case"selected":case"checked":hs(e,t,o);break;default:no(e,t,o);break}}function us(e,t){if(co(e))e.attributes.value===void 0&&(e.value=t);else if(at(e))Number.isInteger(t)?e.value=t:!Array.isArray(t)&&typeof t!="boolean"&&![null,void 0].includes(t)?e.value=String(t):Array.isArray(t)?e.checked=t.some(o=>ys(o,e.value)):e.checked=!!t;else if(e.tagName==="SELECT")bs(e,t);else if(e.tagName==="OPTION")no(e,"value",t);else{if(e.value===t&&(typeof t!="object"||t===null))return;e.value=t===void 0?"":t}}function gs(e,t){e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedClasses=ro(e,t)}function ms(e,t){e._x_undoAddedStyles&&e._x_undoAddedStyles(),e._x_undoAddedStyles=ut(e,t)}function hs(e,t,o){no(e,t,o),Ss(e,t,o)}function no(e,t,o){[null,void 0,!1].includes(o)&&ws(t)?e.removeAttribute(t):(Ai(t)&&(o=t),As(o)&&(o=JSON.stringify(o)),fs(e,t,o))}function fs(e,t,o){e.getAttribute(t)!=o&&e.setAttribute(t,o)}function Ss(e,t,o){e[t]!==o&&(e[t]=o)}function bs(e,t){const o=[].concat(t).map(i=>i+"");Array.from(e.options).forEach(i=>{i.selected=o.includes(i.value)})}function vs(e){return e.toLowerCase().replace(/-(\w)/g,(t,o)=>o.toUpperCase())}function ys(e,t){return e==t}function Je(e){return[1,"1","true","on","yes",!0].includes(e)?!0:[0,"0","false","off","no",!1].includes(e)?!1:e?!!e:null}var xs=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function Ai(e){return xs.has(e)}function ws(e){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(e)}function As(e){return typeof e=="object"&&e!==null}function Cs(e,t,o){return e._x_bindings&&e._x_bindings[t]!==void 0?e._x_bindings[t]:Ci(e,t,o)}function Ms(e,t,o,i=!0){if(e._x_bindings&&e._x_bindings[t]!==void 0)return e._x_bindings[t];if(e._x_inlineBindings&&e._x_inlineBindings[t]!==void 0){let a=e._x_inlineBindings[t];return a.extract=i,Jo(()=>ee(e,a.expression))}return Ci(e,t,o)}function Ci(e,t,o){let i=e.getAttribute(t);return i===null?typeof o=="function"?o():o:i===""?!0:Ai(t)?!![t,"true"].includes(i):i}function at(e){return e.type==="checkbox"||e.localName==="ui-checkbox"||e.localName==="ui-switch"}function co(e){return e.type==="radio"||e.localName==="ui-radio"}function Mi(e,t){let o;return function(){const i=this,a=arguments,r=function(){o=null,e.apply(i,a)};clearTimeout(o),o=setTimeout(r,t)}}function Ri(e,t){let o;return function(){let i=this,a=arguments;o||(e.apply(i,a),o=!0,setTimeout(()=>o=!1,t))}}function Ii({get:e,set:t},{get:o,set:i}){let a=!0,r,s=ue(()=>{let n=e(),d=o();if(a)i(wt(n)),a=!1;else{let c=JSON.stringify(n),l=JSON.stringify(d);c!==r?i(wt(n)):c!==l&&t(wt(d))}r=JSON.stringify(e()),JSON.stringify(o())});return()=>{Kt(s),xe(s)}}function wt(e){return typeof e=="object"?JSON.parse(JSON.stringify(e)):e}function Rs(e){(Array.isArray(e)?e:[e]).forEach(o=>o(we))}var U={},Eo=!1;function Is(e,t){if(Eo||(U=ye(U),Eo=!0),t===void 0)return U[e];U[e]=t,typeof t=="object"&&t!==null&&t._x_interceptor?U[e]=t.initialize(U,e,e,()=>{}):eo(U[e]),typeof t=="object"&&t!==null&&t.hasOwnProperty("init")&&typeof t.init=="function"&&U[e].init()}function Es(){return U}var Ei={};function Ds(e,t){let o=typeof t!="function"?()=>t:t;return e instanceof Element?Di(e,o()):(Ei[e]=o,()=>{})}function Ts(e){return Object.entries(Ei).forEach(([t,o])=>{Object.defineProperty(e,t,{get(){return(...i)=>o(...i)}})}),e}function Di(e,t,o){let i=[];for(;i.length;)i.pop()();let a=Object.entries(t).map(([s,n])=>({name:s,value:n})),r=oi(a);return a=a.map(s=>r.find(n=>n.name===s.name)?{name:`x-bind:${s.name}`,value:`"${s.value}"`}:s),ct(e,a,o).map(s=>{i.push(s.runCleanups),s()}),()=>{for(;i.length;)i.pop()()}}var Ti={};function Ps(e,t){Ti[e]=t}function ks(e,t){return Object.entries(Ti).forEach(([o,i])=>{Object.defineProperty(e,o,{get(){return(...a)=>i.bind(t)(...a)},enumerable:!1})}),e}var _s={get reactive(){return ye},get release(){return xe},get effect(){return ue},get raw(){return Oo},get transaction(){return Sa},version:"3.17.5",flushAndStopDeferringMutations:Aa,dontAutoEvaluateFunctions:Jo,disableEffectScheduling:ma,startObservingMutations:Qt,stopObservingMutations:qo,setReactivityEngine:ha,onAttributeRemoved:Go,onAttributesAdded:Vo,closestDataStack:ie,skipDuringClone:N,onlyDuringClone:Ga,addRootSelector:Si,addInitSelector:bi,setErrorHandler:Da,interceptClone:je,addScopeToNode:Ge,deferMutations:wa,mapAttributes:oo,evaluateLater:R,interceptInit:ts,initInterceptors:eo,injectMagics:Fe,setEvaluator:Pa,setRawEvaluator:ka,mergeProxies:ae,extractProp:Ms,findClosest:T,onElRemoved:Xt,closestRoot:pt,destroyTree:ge,interceptor:Xo,transition:zt,setStyles:ut,mutateDom:v,deferInit:Ka,directive:x,entangle:Ii,throttle:Ri,debounce:Mi,evaluate:ee,evaluateRaw:Fa,initTree:$,nextTick:so,prefixed:se,prefix:Oa,plugin:Rs,magic:L,store:Is,start:Ja,clone:qa,cloneNode:ja,bound:Cs,$data:Yo,watch:Uo,walk:re,data:Ps,bind:Ds},we=_s;function Ls(e){const t=Object.create(null);for(const o of e.split(","))t[o]=1;return o=>o in t}var Oe=Object.assign,Ws=Object.prototype.hasOwnProperty,Nt=(e,t)=>Ws.call(e,t),Ue=Array.isArray,ke=e=>Pi(e)==="[object Map]",Hs=e=>typeof e=="string",qe=e=>typeof e=="symbol",Be=e=>e!==null&&typeof e=="object",Fs=Object.prototype.toString,Pi=e=>Fs.call(e),ki=e=>Pi(e).slice(8,-1),lo=e=>Hs(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,$s=e=>{const t=Object.create(null);return o=>t[o]||(t[o]=e(o))},Os=$s(e=>e.charAt(0).toUpperCase()+e.slice(1)),Z=(e,t)=>!Object.is(e,t);function ne(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var g,At=new WeakSet,Do=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,At.has(this)&&(At.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Us(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,To(this),Li(this);const e=g,t=_;g=this,_=!0;try{return this.fn()}finally{g!==this&&ne("Active effect was not restored correctly - this is likely a Vue internal bug."),Wi(this),g=e,_=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)go(e);this.deps=this.depsTail=void 0,To(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?At.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Vt(this)&&this.run()}get dirty(){return Vt(this)}},_i=0,_e,Le;function Us(e,t=!1){if(e.flags|=8,t){e.next=Le,Le=e;return}e.next=_e,_e=e}function po(){_i++}function uo(){if(--_i>0)return;if(Le){let t=Le;for(Le=void 0;t;){const o=t.next;t.next=void 0,t.flags&=-9,t=o}}let e;for(;_e;){let t=_e;for(_e=void 0;t;){const o=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){e||(e=i)}t=o}}if(e)throw e}function Li(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Wi(e){let t,o=e.depsTail,i=o;for(;i;){const a=i.prevDep;i.version===-1?(i===o&&(o=a),go(i),zs(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=a}e.deps=t,e.depsTail=o}function Vt(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Bs(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Bs(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===st)||(e.globalVersion=st,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Vt(e))))return;e.flags|=2;const t=e.dep,o=g,i=_;g=e,_=!0;try{Li(e);const a=e.fn(e._value);(t.version===0||Z(a,e._value))&&(e.flags|=128,e._value=a,t.version++)}catch(a){throw t.version++,a}finally{g=o,_=i,Wi(e),e.flags&=-3}}function go(e,t=!1){const{dep:o,prevSub:i,nextSub:a}=e;if(i&&(i.nextSub=a,e.prevSub=void 0),a&&(a.prevSub=i,e.nextSub=void 0),o.subsHead===e&&(o.subsHead=a),o.subs===e&&(o.subs=i,!i&&o.computed)){o.computed.flags&=-5;for(let r=o.computed.deps;r;r=r.nextDep)go(r,!0)}!t&&!--o.sc&&o.map&&o.map.delete(o.key)}function zs(e){const{prevDep:t,nextDep:o}=e;t&&(t.nextDep=o,e.prevDep=void 0),o&&(o.prevDep=t,e.nextDep=void 0)}function Ns(e,t){e.effect instanceof Do&&(e=e.effect.fn);const o=new Do(e);t&&Oe(o,t);try{o.run()}catch(a){throw o.stop(),a}const i=o.run.bind(o);return i.effect=o,i}function Vs(e){e.effect.stop()}var _=!0,Hi=[];function Gs(){Hi.push(_),_=!1}function js(){const e=Hi.pop();_=e===void 0?!0:e}function To(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const o=g;g=void 0;try{t()}finally{g=o}}}var st=0,qs=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Ys=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0,this.subsHead=void 0}track(e){if(!g||!_||g===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==g)t=this.activeLink=new qs(g,this),g.deps?(t.prevDep=g.depsTail,g.depsTail.nextDep=t,g.depsTail=t):g.deps=g.depsTail=t,Fi(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const o=t.nextDep;o.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=o),t.prevDep=g.depsTail,t.nextDep=void 0,g.depsTail.nextDep=t,g.depsTail=t,g.deps===t&&(g.deps=o)}return g.onTrack&&g.onTrack(Oe({effect:g},e)),t}trigger(e){this.version++,st++,this.notify(e)}notify(e){po();try{for(let t=this.subsHead;t;t=t.nextSub)t.sub.onTrigger&&!(t.sub.flags&8)&&t.sub.onTrigger(Oe({effect:t.sub},e));for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{uo()}}};function Fi(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)Fi(i)}const o=e.dep.subs;o!==e&&(e.prevSub=o,o&&(o.nextSub=e)),e.dep.subsHead===void 0&&(e.dep.subsHead=e),e.dep.subs=e}}var Gt=new WeakMap,te=Symbol("Object iterate"),jt=Symbol("Map keys iterate"),ze=Symbol("Array iterate");function D(e,t,o){if(_&&g){let i=Gt.get(e);i||Gt.set(e,i=new Map);let a=i.get(o);a||(i.set(o,a=new Ys),a.map=i,a.key=o),a.track({target:e,type:t,key:o})}}function j(e,t,o,i,a,r){const s=Gt.get(e);if(!s){st++;return}const n=d=>{d&&d.trigger({target:e,type:t,key:o,newValue:i,oldValue:a,oldTarget:r})};if(po(),t==="clear")s.forEach(n);else{const d=Ue(e),c=d&&lo(o);if(d&&o==="length"){const l=Number(i);s.forEach((p,m)=>{(m==="length"||m===ze||!qe(m)&&m>=l)&&n(p)})}else switch((o!==void 0||s.has(void 0))&&n(s.get(o)),c&&n(s.get(ze)),t){case"add":d?c&&n(s.get("length")):(n(s.get(te)),ke(e)&&n(s.get(jt)));break;case"delete":d||(n(s.get(te)),ke(e)&&n(s.get(jt)));break;case"set":ke(e)&&n(s.get(te));break}}uo()}function fe(e){const t=f(e);return t===e?t:(D(t,"iterate",ze),ce(e)?t:t.map(le))}function mo(e){return D(e=f(e),"iterate",ze),e}function H(e,t){return de(e)?Vi(e)?Ne(le(t)):Ne(t):le(t)}var Ks={__proto__:null,[Symbol.iterator](){return Ct(this,Symbol.iterator,e=>H(this,e))},concat(...e){return fe(this).concat(...e.map(t=>Ue(t)?fe(t):t))},entries(){return Ct(this,"entries",e=>(e[1]=H(this,e[1]),e))},every(e,t){return O(this,"every",e,t,void 0,arguments)},filter(e,t){return O(this,"filter",e,t,o=>o.map(i=>H(this,i)),arguments)},find(e,t){return O(this,"find",e,t,o=>H(this,o),arguments)},findIndex(e,t){return O(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return O(this,"findLast",e,t,o=>H(this,o),arguments)},findLastIndex(e,t){return O(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return O(this,"forEach",e,t,void 0,arguments)},includes(...e){return Mt(this,"includes",e)},indexOf(...e){return Mt(this,"indexOf",e)},join(e){return fe(this).join(e)},lastIndexOf(...e){return Mt(this,"lastIndexOf",e)},map(e,t){return O(this,"map",e,t,void 0,arguments)},pop(){return De(this,"pop")},push(...e){return De(this,"push",e)},reduce(e,...t){return Po(this,"reduce",e,t)},reduceRight(e,...t){return Po(this,"reduceRight",e,t)},shift(){return De(this,"shift")},some(e,t){return O(this,"some",e,t,void 0,arguments)},splice(...e){return De(this,"splice",e)},toReversed(){return fe(this).toReversed()},toSorted(e){return fe(this).toSorted(e)},toSpliced(...e){return fe(this).toSpliced(...e)},unshift(...e){return De(this,"unshift",e)},values(){return Ct(this,"values",e=>H(this,e))}};function Ct(e,t,o){const i=mo(e),a=i[t]();return i!==e&&!ce(e)&&(a._next=a.next,a.next=()=>{const r=a._next();return r.done||(r.value=o(r.value)),r}),a}var Xs=Array.prototype;function O(e,t,o,i,a,r){const s=mo(e),n=s!==e&&!ce(e),d=s[t];if(d!==Xs[t]){const p=d.apply(e,r);return n?le(p):p}let c=o;s!==e&&(n?c=function(p,m){return o.call(this,H(e,p),m,e)}:o.length>2&&(c=function(p,m){return o.call(this,p,m,e)}));const l=d.call(s,c,i);return n&&a?a(l):l}function Po(e,t,o,i){const a=mo(e),r=a!==e&&!ce(e);let s=o,n=!1;a!==e&&(r?(n=i.length===0,s=function(c,l,p){return n&&(n=!1,c=H(e,c)),o.call(this,c,H(e,l),p,e)}):o.length>3&&(s=function(c,l,p){return o.call(this,c,l,p,e)}));const d=a[t](s,...i);return n?H(e,d):d}function Mt(e,t,o){const i=f(e);D(i,"iterate",ze);const a=i[t](...o);return(a===-1||a===!1)&&lr(o[0])?(o[0]=f(o[0]),i[t](...o)):a}function De(e,t,o=[]){Gs(),po();const i=f(e)[t].apply(e,o);return uo(),js(),i}var Zs=Ls("__proto__,__v_isRef,__isVue"),$i=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(qe));function Qs(e){qe(e)||(e=String(e));const t=f(this);return D(t,"has",e),t.hasOwnProperty(e)}var Oi=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,o){if(t==="__v_skip")return e.__v_skip;const i=this._isReadonly,a=this._isShallow;if(t==="__v_isReactive")return!i;if(t==="__v_isReadonly")return i;if(t==="__v_isShallow")return a;if(t==="__v_raw")return o===(i?a?dr:zi:a?nr:Bi).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(o)?e:void 0;const r=Ue(e);if(!i){let n;if(r&&(n=Ks[t]))return n;if(t==="hasOwnProperty")return Qs}const s=Reflect.get(e,t,We(e)?e:o);if((qe(t)?$i.has(t):Zs(t))||(i||D(e,"get",t),a))return s;if(We(s)){const n=r&&lo(t)?s:s.value;return i&&Be(n)?qt(n):n}return Be(s)?i?qt(s):ho(s):s}},Js=class extends Oi{constructor(e=!1){super(!1,e)}set(e,t,o,i){let a=e[t];const r=Ue(e)&&lo(t);if(!this._isShallow){const d=de(a);if(!ce(o)&&!de(o)&&(a=f(a),o=f(o)),!r&&We(a)&&!We(o))return d?(ne(`Set operation on key "${String(t)}" failed: target is readonly.`,e[t]),!0):(a.value=o,!0)}const s=r?Number(t)<e.length:Nt(e,t),n=Reflect.set(e,t,o,We(e)?e:i);return e===f(i)&&n&&(s?Z(o,a)&&j(e,"set",t,o,a):j(e,"add",t,o)),n}deleteProperty(e,t){const o=Nt(e,t),i=e[t],a=Reflect.deleteProperty(e,t);return a&&o&&j(e,"delete",t,void 0,i),a}has(e,t){const o=Reflect.has(e,t);return(!qe(t)||!$i.has(t))&&D(e,"has",t),o}ownKeys(e){return D(e,"iterate",Ue(e)?"length":te),Reflect.ownKeys(e)}},er=class extends Oi{constructor(e=!1){super(!0,e)}set(e,t){return ne(`Set operation on key "${String(t)}" failed: target is readonly.`,e),!0}deleteProperty(e,t){return ne(`Delete operation on key "${String(t)}" failed: target is readonly.`,e),!0}},tr=new Js,or=new er,Ke=e=>Reflect.getPrototypeOf(e);function ir(e,t,o){return function(...i){const a=this.__v_raw,r=f(a),s=ke(r),n=e==="entries"||e===Symbol.iterator&&s,d=e==="keys"&&s,c=a[e](...i),l=t?Ne:le;return!t&&D(r,"iterate",d?jt:te),Oe(Object.create(c),{next(){const{value:p,done:m}=c.next();return m?{value:p,done:m}:{value:n?[l(p[0]),l(p[1])]:l(p),done:m}}})}}function Xe(e){return function(...t){{const o=t[0]?`on key "${t[0]}" `:"";ne(`${Os(e)} operation ${o}failed: target is readonly.`,f(this))}return e==="delete"?!1:e==="clear"?void 0:this}}function ar(e,t){const o={get(a){const r=this.__v_raw,s=f(r),n=f(a);e||(Z(a,n)&&D(s,"get",a),D(s,"get",n));const{has:d}=Ke(s),c=e?Ne:le;if(d.call(s,a))return c(r.get(a));if(d.call(s,n))return c(r.get(n));r!==s&&r.get(a)},get size(){const a=this.__v_raw;return!e&&D(f(a),"iterate",te),a.size},has(a){const r=this.__v_raw,s=f(r),n=f(a);return e||(Z(a,n)&&D(s,"has",a),D(s,"has",n)),a===n?r.has(a):r.has(a)||r.has(n)},forEach(a,r){const s=this,n=s.__v_raw,d=f(n),c=e?Ne:le;return!e&&D(d,"iterate",te),n.forEach((l,p)=>a.call(r,c(l),c(p),s))}};return Oe(o,e?{add:Xe("add"),set:Xe("set"),delete:Xe("delete"),clear:Xe("clear")}:{add(a){const r=f(this),s=Ke(r),n=f(a),d=!ce(a)&&!de(a)?n:a;return s.has.call(r,d)||Z(a,d)&&s.has.call(r,a)||Z(n,d)&&s.has.call(r,n)||(r.add(d),j(r,"add",d,d)),this},set(a,r){!ce(r)&&!de(r)&&(r=f(r));const s=f(this),{has:n,get:d}=Ke(s);let c=n.call(s,a);c?ko(s,n,a):(a=f(a),c=n.call(s,a));const l=d.call(s,a);return s.set(a,r),c?Z(r,l)&&j(s,"set",a,r,l):j(s,"add",a,r),this},delete(a){const r=f(this),{has:s,get:n}=Ke(r);let d=s.call(r,a);d?ko(r,s,a):(a=f(a),d=s.call(r,a));const c=n?n.call(r,a):void 0,l=r.delete(a);return d&&j(r,"delete",a,void 0,c),l},clear(){const a=f(this),r=a.size!==0,s=ke(a)?new Map(a):new Set(a),n=a.clear();return r&&j(a,"clear",void 0,void 0,s),n}}),["keys","values","entries",Symbol.iterator].forEach(a=>{o[a]=ir(a,e)}),o}function Ui(e,t){const o=ar(e);return(i,a,r)=>a==="__v_isReactive"?!e:a==="__v_isReadonly"?e:a==="__v_raw"?i:Reflect.get(Nt(o,a)&&a in i?o:i,a,r)}var sr={get:Ui(!1)},rr={get:Ui(!0)};function ko(e,t,o){const i=f(o);if(i!==o&&t.call(e,i)){const a=ki(e);ne(`Reactive ${a} contains both the raw and reactive versions of the same object${a==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var Bi=new WeakMap,nr=new WeakMap,zi=new WeakMap,dr=new WeakMap;function cr(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function ho(e){return de(e)?e:Ni(e,!1,tr,sr,Bi)}function qt(e){return Ni(e,!0,or,rr,zi)}function Ni(e,t,o,i,a){if(!Be(e))return ne(`value cannot be made ${t?"readonly":"reactive"}: ${String(e)}`),e;if(e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const r=a.get(e);if(r)return r;const s=cr(ki(e));if(s===0)return e;const n=new Proxy(e,s===2?i:o);return a.set(e,n),n}function Vi(e){return de(e)?Vi(e.__v_raw):!!(e&&e.__v_isReactive)}function de(e){return!!(e&&e.__v_isReadonly)}function ce(e){return!!(e&&e.__v_isShallow)}function lr(e){return e?!!e.__v_raw:!1}function f(e){const t=e&&e.__v_raw;return t?f(t):e}var le=e=>Be(e)?ho(e):e,Ne=e=>Be(e)?qt(e):e;function We(e){return e?e.__v_isRef===!0:!1}L("nextTick",()=>so);L("dispatch",e=>Pe.bind(Pe,e));L("watch",(e,{evaluateLater:t,cleanup:o})=>(i,a)=>{let r=t(i),n=Uo(()=>{let d;return r(c=>d=c),d},a);o(n)});L("store",Es);L("data",e=>Yo(e));L("root",e=>pt(e));L("refs",e=>(e._x_refs_proxy||(e._x_refs_proxy=ae(pr(e))),e._x_refs_proxy));function pr(e){let t=[];return T(e,o=>{o._x_refs&&t.push(o._x_refs)}),t}var Rt={};function Gi(e){return Rt[e]||(Rt[e]=0),++Rt[e]}function ur(e,t){return T(e,o=>{if(o._x_ids&&o._x_ids[t])return!0})}function gr(e,t){e._x_ids||(e._x_ids={}),e._x_ids[t]||(e._x_ids[t]=Gi(t))}L("id",(e,{cleanup:t})=>(o,i=null)=>{let a=`${o}${i?`-${i}`:""}`;return mr(e,a,t,()=>{let r=ur(e,o),s=r?r._x_ids[o]:Gi(o);return i?`${o}-${s}-${i}`:`${o}-${s}`})});je((e,t)=>{e._x_id&&(t._x_id=e._x_id)});function mr(e,t,o,i){if(e._x_id||(e._x_id={}),e._x_id[t])return e._x_id[t];let a=i();return e._x_id[t]=a,o(()=>{delete e._x_id[t]}),a}L("el",e=>e);ji("Focus","focus","focus");ji("Persist","persist","persist");function ji(e,t,o){L(t,i=>F(`You can't use [$${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${o}`,i))}x("modelable",(e,{expression:t},{effect:o,evaluateLater:i,cleanup:a})=>{let r=i(t),s=()=>{let l;return r(p=>l=p),l},n=i(`${t} = __placeholder`),d=l=>n(()=>{},{scope:{__placeholder:l}}),c=s();d(c),queueMicrotask(()=>{if(!e._x_model)return;e._x_removeModelListeners.default();let l=e._x_model.get,p=e._x_model.setWithModifiers,m=Ii({get(){return l()},set(S){p(S)}},{get(){return s()},set(S){d(S)}});a(m)})});x("teleport",(e,{modifiers:t,expression:o},{cleanup:i})=>{e.tagName.toLowerCase()!=="template"&&F("x-teleport can only be used on a <template> tag",e);let a=_o(o),r=e.content.cloneNode(!0).firstElementChild;e._x_teleport=r,r._x_teleportBack=e,e.setAttribute("data-teleport-template",!0),r.setAttribute("data-teleport-target",!0),e._x_forwardEvents&&e._x_forwardEvents.forEach(n=>{r.addEventListener(n,d=>{d.stopPropagation(),e.dispatchEvent(new d.constructor(d.type,d))})}),Ge(r,{},e);let s=(n,d,c)=>{c.includes("prepend")?d.parentNode.insertBefore(n,d):c.includes("append")?d.parentNode.insertBefore(n,d.nextSibling):d.appendChild(n)};v(()=>{N(()=>{s(r,a,t),$(r)})()}),e._x_teleportPutBack=()=>{let n=_o(o);v(()=>{s(e._x_teleport,n,t)})},i(()=>v(()=>{r.remove(),ge(r)}))});var hr=document.createElement("div");function _o(e){let t=N(()=>document.querySelector(e),()=>hr)();return t||F(`Cannot find x-teleport element for selector: "${e}"`),t}var qi=()=>{};qi.inline=(e,{modifiers:t},{cleanup:o})=>{t.includes("self")?e._x_ignoreSelf=!0:e._x_ignore=!0,o(()=>{t.includes("self")?delete e._x_ignoreSelf:delete e._x_ignore})};x("ignore",qi);x("effect",N((e,{expression:t},{effect:o})=>{o(R(e,t))}));function Se(e,t,o,i){let a=e,r=d=>i(d),s={},n=(d,c)=>l=>c(d,l);return o.includes("dot")&&(t=fr(t)),o.includes("camel")&&(t=Sr(t)),o.includes("capture")&&(s.capture=!0),o.includes("window")&&(a=window),o.includes("document")&&(a=document),o.includes("passive")&&(s.passive=o[o.indexOf("passive")+1]!=="false"),r=Yi(o,r),o.includes("prevent")&&(r=n(r,(d,c)=>{c.preventDefault(),d(c)})),o.includes("stop")&&(r=n(r,(d,c)=>{c.stopPropagation(),d(c)})),o.includes("once")&&(r=n(r,(d,c)=>{d(c),a.removeEventListener(t,r,s)})),(o.includes("away")||o.includes("outside"))&&(a=document,r=n(r,(d,c)=>{e.contains(c.target)||c.target.isConnected!==!1&&(e.offsetWidth<1&&e.offsetHeight<1||e._x_isShown!==!1&&d(c))})),o.includes("self")&&(r=n(r,(d,c)=>{c.target===e&&d(c)})),t==="submit"&&(r=n(r,(d,c)=>{c.target._x_pendingModelUpdates&&c.target._x_pendingModelUpdates.forEach(l=>l()),d(c)})),(vr(t)||Ki(t))&&(r=n(r,(d,c)=>{xr(c,o)||d(c)})),a.addEventListener(t,r,s),()=>{a.removeEventListener(t,r,s)}}function Yi(e,t){if(e.includes("debounce")){let o=e[e.indexOf("debounce")+1]||"invalid-wait",i=rt(o.split("ms")[0])?Number(o.split("ms")[0]):250;t=Mi(t,i)}if(e.includes("throttle")){let o=e[e.indexOf("throttle")+1]||"invalid-wait",i=rt(o.split("ms")[0])?Number(o.split("ms")[0]):250;t=Ri(t,i)}return t}function fr(e){return e.replace(/-/g,".")}function Sr(e){return e.toLowerCase().replace(/-(\w)/g,(t,o)=>o.toUpperCase())}function rt(e){return!Array.isArray(e)&&!isNaN(e)}function br(e){return[" ","_"].includes(e)?e:e.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function vr(e){return["keydown","keyup"].includes(e)}function Ki(e){return["contextmenu","click","mouse"].some(t=>e.includes(t))}var yr=["window","document","prevent","stop","once","capture","self","away","outside","passive","dot","camel","preserve-scroll","blur","change","lazy","number","boolean","trim","fill","unintrusive","parent"];function xr(e,t){let o=t.filter((r,s)=>r==="false"&&t[s-1]==="passive"?!1:!yr.includes(r));if(o.includes("debounce")){let r=o.indexOf("debounce");o.splice(r,rt((o[r+1]||"invalid-wait").split("ms")[0])?2:1)}if(o.includes("throttle")){let r=o.indexOf("throttle");o.splice(r,rt((o[r+1]||"invalid-wait").split("ms")[0])?2:1)}if(o.length===0||o.length===1&&Lo(e.key).includes(o[0]))return!1;const a=["ctrl","shift","alt","meta","cmd","super"].filter(r=>o.includes(r));return o=o.filter(r=>!a.includes(r)),!(a.length>0&&a.filter(s=>((s==="cmd"||s==="super")&&(s="meta"),e[`${s}Key`])).length===a.length&&(Ki(e.type)||Lo(e.key).includes(o[0])))}function Lo(e){if(!e)return[];e=br(e);let t={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return t[e]=e,Object.keys(t).map(o=>{if(t[o]===e)return o}).filter(o=>o)}x("model",(e,{modifiers:t,expression:o},{effect:i,cleanup:a})=>{let r=e;t.includes("parent")&&(r=T(e,u=>u!==e));let s=R(r,o),n;typeof o=="string"?n=R(r,`${o} = __placeholder`):typeof o=="function"&&typeof o()=="string"?n=R(r,`${o()} = __placeholder`):n=()=>{};let d=()=>{let u;return s(y=>u=y),Wo(u)?u.get():u},c=u=>{let y;s(w=>y=w),Wo(y)?y.set(u):n(()=>{},{scope:{__placeholder:u}})};typeof o=="string"&&e.type==="radio"&&v(()=>{e.hasAttribute("name")||e.setAttribute("name",o)});let l=t.includes("change")||t.includes("lazy"),p=t.includes("blur"),m=t.includes("enter"),S=l||p||m,P;if(z)P=()=>{};else if(S){let u=[],y=w=>c(Ze(e,t,w,d()));if(l&&u.push(Se(e,"change",t,y)),p&&(u.push(Se(e,"blur",t,y)),e.form)){let w=e.form,V=()=>y({target:e});w._x_pendingModelUpdates||(w._x_pendingModelUpdates=[]),w._x_pendingModelUpdates.push(V),a(()=>{w._x_pendingModelUpdates&&w._x_pendingModelUpdates.splice(w._x_pendingModelUpdates.indexOf(V),1)})}m&&u.push(Se(e,"keydown",t,w=>{w.key==="Enter"&&y(w)})),P=()=>u.forEach(w=>w())}else{let u=e.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(e.type)?"change":"input";P=Se(e,u,t,y=>{c(Ze(e,t,y,d()))})}if(t.includes("fill")&&([void 0,null,""].includes(d())||at(e)&&Array.isArray(d())||e.tagName.toLowerCase()==="select"&&e.multiple)&&c(Ze(e,t,{target:e},d())),e._x_removeModelListeners||(e._x_removeModelListeners={}),e._x_removeModelListeners.default=P,a(()=>e._x_removeModelListeners.default()),e.form){let u=Se(e.form,"reset",[],y=>{so(()=>e._x_model&&e._x_model.set(Ze(e,t,{target:e},d())))});a(()=>u())}if(e._x_model={get(){return d()},set(u){c(u)},setWithModifiers:Yi(t,c)},e._x_forceModelUpdate=u=>{u===void 0&&typeof o=="string"&&o.match(/\./)&&(u=""),v(()=>{at(e)?Array.isArray(u)?e.checked=u.some(y=>y==e.value):e.checked=!!u:co(e)?typeof u=="boolean"?e.checked=Je(e.value)===u:e.checked=e.value==u:wi(e,"value",u)})},e.tagName==="SELECT"){let u=new MutationObserver(()=>{e._x_forceModelUpdate(d())});u.observe(e,{childList:!0}),a(()=>u.disconnect())}i(()=>{let u=d();t.includes("unintrusive")&&document.activeElement.isSameNode(e)||e._x_forceModelUpdate(u)})});function Ze(e,t,o,i){return v(()=>{if(o instanceof CustomEvent&&o.detail!==void 0)return o.detail!==null&&o.detail!==void 0?o.detail:o.target.value;if(at(e))if(Array.isArray(i)){let a=null;return t.includes("number")?a=It(o.target.value):t.includes("boolean")?a=Je(o.target.value):a=o.target.value,o.target.checked?i.includes(a)?i:i.concat([a]):i.filter(r=>!wr(r,a))}else return o.target.checked;else{if(e.tagName.toLowerCase()==="select"&&e.multiple)return t.includes("number")?Array.from(o.target.selectedOptions).map(a=>{let r=a.value||a.text;return It(r)}):t.includes("boolean")?Array.from(o.target.selectedOptions).map(a=>{let r=a.value||a.text;return Je(r)}):Array.from(o.target.selectedOptions).map(a=>a.value||a.text);{let a;return co(e)?o.target.checked?a=o.target.value:a=i:a=o.target.value,t.includes("number")?It(a):t.includes("boolean")?Je(a):t.includes("trim")?a.trim():a}}})}function It(e){let t=e?parseFloat(e):null;return Ar(t)?t:e}function wr(e,t){return e==t}function Ar(e){return!Array.isArray(e)&&!isNaN(e)}function Wo(e){return e!==null&&typeof e=="object"&&typeof e.get=="function"&&typeof e.set=="function"}x("cloak",e=>{if(z)return e.removeAttribute(se("cloak"));queueMicrotask(()=>v(()=>e.removeAttribute(se("cloak"))))});bi(()=>`[${se("init")}]`);x("init",N((e,{expression:t},{evaluate:o})=>typeof t=="string"?!!t.trim()&&o(t,{},!1):o(t,{},!1)));x("text",(e,{expression:t},{effect:o,evaluateLater:i})=>{let a=i(t);o(()=>{a(r=>{v(()=>{e.textContent=r})})})});x("html",(e,{expression:t},{effect:o,evaluateLater:i})=>{let a=i(t);o(()=>{a(r=>{v(()=>{Array.from(e.children).forEach(s=>ge(s)),e.innerHTML=r??"",e._x_ignoreSelf=!0,$(e),delete e._x_ignoreSelf})})},{priority:"structural"})});oo(si(":",ri(se("bind:"))));var Xi=(e,{value:t,modifiers:o,expression:i,original:a},{effect:r,cleanup:s})=>{if(!t){let d={};Ts(d),R(e,i)(l=>{Di(e,l,a)},{scope:d});return}if(t==="key")return Cr(e,i);if(e._x_inlineBindings&&e._x_inlineBindings[t]&&e._x_inlineBindings[t].extract)return;let n=R(e,i);r(()=>n(d=>{d===void 0&&typeof i=="string"&&i.match(/\./)&&(d=""),v(()=>wi(e,t,d,o))})),s(()=>{e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedStyles&&e._x_undoAddedStyles()})};Xi.inline=(e,{value:t,modifiers:o,expression:i})=>{t&&(e._x_inlineBindings||(e._x_inlineBindings={}),e._x_inlineBindings[t]={expression:i,extract:!1})};x("bind",Xi);function Cr(e,t){e._x_keyExpression=t}Si(()=>`[${se("data")}]`);var K=Symbol();x("data",(e,{expression:t},{cleanup:o})=>{if(Rr(e))return;let i=e[K];if((i==null?void 0:i.expression)===t)return;t=t===""?"{}":t;let a={};Fe(a,e);let r={};ks(r,a);let s=ee(e,t,{scope:r});(s===void 0||s===!0)&&(s={}),Fe(s,e);let n;if(i!=null&&i.reactiveData){n=i.reactiveData,Mr(n,s);let c={expression:t};e[K]=c,queueMicrotask(()=>{e[K]===c&&delete e[K]})}else n=ye(s);eo(n,o);let d=Ge(e,n);N(()=>{n.init&&ee(e,n.init)})(),o(()=>{n.destroy&&ee(e,n.destroy),d();let c={reactiveData:n};e[K]=c,queueMicrotask(()=>{e[K]===c&&delete e[K]})})});function Mr(e,t){Object.keys(t).forEach(o=>{let i=Object.getOwnPropertyDescriptor(t,o),a=Object.getOwnPropertyDescriptor(e,o);i.get||i.set||a!=null&&a.get||a!=null&&a.set?(a&&delete e[o],a||(e[o]=void 0),i.get||i.set?Object.defineProperty(e,o,i):e[o]=t[o]):e[o]=t[o]}),Object.keys(e).filter(o=>!Object.prototype.hasOwnProperty.call(t,o)).forEach(o=>delete e[o])}je((e,t)=>{e._x_dataStack&&(t._x_dataStack=e._x_dataStack,t.setAttribute("data-has-alpine-state",!0))});function Rr(e){return z?Ft?!0:e.hasAttribute("data-has-alpine-state"):!1}x("show",(e,{modifiers:t,expression:o},{effect:i})=>{let a=R(e,o);e._x_doHide||(e._x_doHide=()=>{v(()=>{e.style.setProperty("display","none",t.includes("important")?"important":void 0)})}),e._x_doShow||(e._x_doShow=()=>{v(()=>{e.style.length===1&&e.style.display==="none"?e.removeAttribute("style"):e.style.removeProperty("display")})});let r=()=>{e._x_doHide(),e._x_isShown=!1},s=()=>{e._x_doShow(),e._x_isShown=!0},n=()=>setTimeout(s),d=Bt(p=>p?s():r(),p=>{typeof e._x_toggleAndCascadeWithTransitions=="function"?e._x_toggleAndCascadeWithTransitions(e,p,s,r):p?n():r()}),c,l=!0;i(()=>a(p=>{!l&&p===c||(t.includes("immediate")&&(p?n():r()),d(p),c=p,l=!1)}))});x("for",N((e,{expression:t},{effect:o,cleanup:i})=>{let a=Dr(t),r=R(e,a.items),s=R(e,e._x_keyExpression||"index");e._x_lookup=new Map,o(()=>Er(e,a,r,s),{priority:"structural"}),i(()=>{e._x_lookup.forEach(n=>v(()=>{ge(n),n.remove()})),delete e._x_lookup,delete e._x_lastRenderedEl})}));function Ir(e){return t=>{Object.entries(t).forEach(([o,i])=>{e[o]=i})}}function Er(e,t,o,i){o(a=>{Pr(a)&&(a=Array.from({length:a},(c,l)=>l+1)),a==null&&(a=[]),a instanceof Set&&(a=Array.from(a)),a instanceof Map&&(a=Array.from(a));let r=e._x_lookup,s=new Map;e._x_lookup=s;let n=kr(a),d=Object.entries(a).map(([c,l])=>{n||(c=parseInt(c));let p=Tr(t,l,c,a),m;return i(S=>{typeof S=="object"&&F("x-for key cannot be an object, it must be a string or an integer",e),r.has(S)&&(s.set(S,r.get(S)),r.delete(S)),m=S},{scope:{index:c,...p}}),[m,p]});v(()=>{r.forEach(p=>{ge(p),p.remove()});let c=new Set,l=e;d.forEach(([p,m])=>{if(s.has(p)){let u=s.get(p);u._x_refreshXForScope(m),l.nextElementSibling!==u&&(l.nextElementSibling&&u.replaceWith(l.nextElementSibling),l.after(u)),l=u,u._x_currentIfEl&&(u.nextElementSibling!==u._x_currentIfEl&&l.after(u._x_currentIfEl),l=u._x_currentIfEl);return}e.content.children.length>1&&F("x-for templates require a single root element, additional elements will be ignored.",e);let S=document.importNode(e.content,!0).firstElementChild,P=ye(m);Ge(S,P,e),S._x_refreshXForScope=Ir(P),s.set(p,S),c.add(S),l.after(S),l=S}),c.forEach(p=>$(p)),l!==e?e._x_lastRenderedEl=l:delete e._x_lastRenderedEl})})}function Dr(e){let t=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,o=/^\s*\(|\)\s*$/g,i=/([\s\S]*?)\b(?:in|of)\b([\s\S]*)/,a=e.match(i);if(!a)return;let r={};r.items=a[2].trim();let s=a[1].replace(o,"").trim(),n=s.match(t);return n?(r.item=s.replace(t,"").trim(),r.index=n[1].trim(),n[2]&&(r.collection=n[2].trim())):r.item=s,r}function Tr(e,t,o,i){let a={};return/^\[.*\]$/.test(e.item)&&Array.isArray(t)?e.item.replace("[","").replace("]","").split(",").map(s=>s.trim()).forEach((s,n)=>{a[s]=t[n]}):/^\{.*\}$/.test(e.item)&&!Array.isArray(t)&&typeof t=="object"?e.item.replace("{","").replace("}","").split(",").map(s=>s.trim()).forEach(s=>{a[s]=t[s]}):a[e.item]=t,e.index&&(a[e.index]=o),e.collection&&(a[e.collection]=i),a}function Pr(e){return typeof e!="object"&&!isNaN(e)}function kr(e){return typeof e=="object"&&!Array.isArray(e)}function Zi(){}Zi.inline=(e,{expression:t},{cleanup:o})=>{let i=pt(e);i&&(i._x_refs||(i._x_refs={}),i._x_refs[t]=e,o(()=>delete i._x_refs[t]))};x("ref",Zi);x("if",N((e,{expression:t},{effect:o,cleanup:i})=>{e.tagName.toLowerCase()!=="template"&&F("x-if can only be used on a <template> tag",e);let a=R(e,t),r=()=>{if(e._x_currentIfEl)return e._x_currentIfEl;let n=e.content.cloneNode(!0).firstElementChild;return Ge(n,{},e),v(()=>{e.after(n),$(n)}),e._x_currentIfEl=n,e._x_lastRenderedEl=n,e._x_undoIf=()=>{v(()=>{ge(n),n.remove()}),delete e._x_currentIfEl,delete e._x_lastRenderedEl},n},s=()=>{e._x_undoIf&&(e._x_undoIf(),delete e._x_undoIf)};o(()=>a(n=>{n?r():s()}),{priority:"structural"}),i(()=>e._x_undoIf&&e._x_undoIf())}));x("id",(e,{expression:t},{evaluate:o})=>{o(t).forEach(a=>gr(e,a))});je((e,t)=>{e._x_ids&&(t._x_ids=e._x_ids)});oo(si("@",ri(se("on:"))));x("on",N((e,{value:t,modifiers:o,expression:i},{cleanup:a})=>{let r=i?R(e,i):()=>{};e.tagName.toLowerCase()==="template"&&(e._x_forwardEvents||(e._x_forwardEvents=[]),e._x_forwardEvents.includes(t)||e._x_forwardEvents.push(t));let s=Se(e,t,o,n=>{r(()=>{},{scope:{$event:n},params:[n]})});a(()=>s())}));gt("Collapse","collapse","collapse");gt("Intersect","intersect","intersect");gt("Focus","trap","focus");gt("Mask","mask","mask");function gt(e,t,o){x(t,i=>F(`You can't use [x-${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${o}`,i))}we.setEvaluator(_a);we.setRawEvaluator($a);we.setReactivityEngine({reactive:ho,effect:(e,t={})=>{let o;return o=Ns(e,{scheduler:()=>{o&&(t.scheduler?t.scheduler(o):o())}}),o},release:Vs,raw:f});var _r=we,Qi=_r;/*! Bundled license information:

@vue/shared/dist/shared.esm-bundler.js:
  (**
  * @vue/shared v3.5.41
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/reactivity/dist/reactivity.esm-bundler.js:
  (**
  * @vue/reactivity v3.5.41
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)
*/const A="https://assets.raggiesoft.com/desktop-apps/windows/apps",W=`${A}/installer-studio`,C="https://assets.raggiesoft.com/raggiesoft-studio/boxes",Lr="https://assets.raggiesoft.com/raggiesoft-studio/logo/raggiesoft-studio-logo.svg",Wr=`${C}/box-raggiesoft-studio-suite.png`,Hr=`${C}/box-installer-studio.png`,Fr=`${C}/box-training-studio.png`,$r=`${C}/box-help-studio.png`,Or=`${C}/box-document-studio.png`,Ur=`${C}/box-localization-studio.png`,Br=`${C}/box-launcher-studio.png`,zr=`${C}/box-showcase-studio.png`,He=`${A}/raggiesoft-studio-suite/releases/v0.10.0`,Ve=`${He}/raggiesoft-studio-suite-v0.10.0-setup.exe`,Nr=`${He}/raggiesoft-studio-suite-v0.10.0-offline-setup.exe`,E=`${W}/releases/v0.10.0`,pe=`${E}/raggiesoft-installer-studio-v0.10.0-setup.exe`,Ae=`${E}/raggiesoft-installer-studio-v0.10.0-offline-setup.exe`,Et="https://assets.raggiesoft.com/desktop-apps/windows/studio-apps-manifest.json",Vr=`${W}/raggiesoft-installer-studio-setup.exe`,Ji="https://assets.raggiesoft.com/desktop-apps/windows/apps/accessibility-studio/raggiesoft-accessibility-studio-setup.exe",b=`${W}/screenshots`,Qe="https://assets.raggiesoft.com/raggiesoft-studio/mockups",Q="https://assets.raggiesoft.com/raggiesoft-studio/previews",et="https://github.com/raggiesoft/installer-studio",Gr="https://github.com/raggiesoft/accessibility-studio",jr="/installer-studio/vpat/raggiesoft-installer-studio-vpat-2.5.html",qr="Fictitious Persons & Entities Disclaimer: All sample narrative characters, bands (including The Stardust Engine), biographies, universities (including Commonwealth Polytechnic Institute / CPI, Virginia Dominion University / VDU, The Forgers, and The Crucible), corporations (including OmniCorp, Apex Records, Prairie Coachworks, and Sainte-Claire), transit agencies (BRT and CVTA), in-universe legal filings, and events referenced in RaggieSoft sample content packs are works of fiction. In real life, RaggieSoft, RaggieSoft Studio, RaggieSoft Media, Engine Room Records, Ocean View Archives, and RaggieSoft Story Crossroads are unincorporated personal creative and software imprints of Michael P. Ragsdale (not registered corporations or LLCs).",k={dialogId:"dlg-box-suite-complete",imgUrl:`${C}/box-raggiesoft-studio-suite.png`,badge:"Collector’s Slipcase • Complete 8-Product Enterprise & Publisher Suite",title:"RaggieSoft Studio — Complete Eight-Tool Workstation Suite",alt:"3D 1990s-style Collector’s Edition retail box for RaggieSoft Studio Suite featuring eight jewel-toned crystalline obelisks converging around a brass armillary sphere over a perspective grid, embossed 8-Tools Enterprise Edition gold foil seal, and eight-color spine wrap.",detailHtml:"Anchored by our flagship <strong>Installer Studio v0.10.0</strong>, <strong>RaggieSoft Studio Suite v0.10.0</strong>, and <strong>Accessibility Studio v1.0.1</strong>, expanded with <strong>Training Studio v0.7.1</strong> (bandwidth-proof SCORM 1.2, 2004, xAPI &amp; cmi5 courseware), <strong>Help Studio v0.7.1</strong> (<code>.CHM</code> / <code>.hlp</code> migration &amp; native <code>F1</code> clients), <strong>Showcase Studio v0.5.2</strong>, <strong>Document Studio</strong> (<code>PDF/UA-1</code>), <strong>Localization Studio</strong>, and <strong>Launcher Studio</strong>."},Yr=[{dialogId:"dlg-box-installer",imgUrl:`${C}/box-installer-studio.png`,badge:"1 • Flagship v0.10.0 Shipping • Convertible UI & .ico Suite",title:"RaggieSoft Installer Studio",alt:"3D 1990s-style retail box for RaggieSoft Installer Studio featuring interlocking chrome, brass, and royal-cobalt glass puzzle cubes and gears above a perspective blueprint grid.",summaryHtml:"<strong>Install Without Limits.</strong> Zero-dependency static <code>/MT</code> Win32 C++20 visual IDE with <strong>3-Mode Convertible Commercial UI</strong>, <strong>11 Multi-DPI <code>.ico</code> Assets</strong>, <strong>Dialog Sampler</strong>, &amp; CLI compiling <code>x64</code> &amp; <code>ARM64</code> <code>.msi</code>, <strong>RaggieScript MSI</strong>, <strong>Read-Only Verified Add-Ons</strong>, &amp; <strong>Unified Suites</strong>.",detailHtml:"28 years in the making (since the 1998 Visual Basic 6.0 Package &amp; Deployment Wizard): live-switchable <em>Workstation Classic</em>, <em>Fluent Compact (<code>Ctrl+P</code>)</em>, &amp; <em>Tabbed Ribbon</em> chrome, 11 <code>16px</code>&ndash;<code>256px</code> ARGB <code>.ico</code> assets, all 11 wizard styles selectable across every project type, interactive <code>DialogSampler.exe</code>, <code>[HostApp]</code> read-only location verification, DVD/Web Workload Suites, <code>RsscMsiCa.dll</code>, <code>RsPatch.exe</code>, DRY <code>RsUpdate.exe</code>, offline ECDSA <code>.rswlic</code> licensing, and read/write <code>MSI Prism</code>.",actionHref:"/installer-studio",actionLabel:"Installer Studio Hub →",secondaryHref:"/download#installer-studio",secondaryLabel:"Download v0.10.0"},{dialogId:"dlg-box-a11y",imgUrl:`${C}/box-accessibility-studio.png`,badge:"2 • v1.0.1 Shipping (.NET 11) • .a11yproj",title:"RaggieSoft Accessibility Studio",alt:"3D 1990s-style retail box for RaggieSoft Accessibility Studio featuring a crystal optical prism refracting light into emerald, gold, and sapphire pathways above a golden bridge arch.",summaryHtml:"<strong>Audit, Diff &amp; Refactor WCAG 2.2.</strong> Source-level HTML5, WAI-ARIA, CSS contrast, and WebVTT caption IDE with Monaco side-by-side Guided Fix diffs, live Chromium emulation, and headless CI/CD SARIF 2.1.0 gates.",detailHtml:"Pinpoints exact 1-based line and column violations across web portals, templates, and caption tracks, previews safe source fixes before touching disk, and exports executive HTML5 &amp; Revised Section 508 matrices.",actionHref:"/accessibility-studio",actionLabel:"Accessibility Studio →",secondaryHref:"/download",secondaryLabel:"Download v1.0.1"},{dialogId:"dlg-box-training",imgUrl:`${C}/box-training-studio.png`,badge:"3 • v0.7.1 Shipping (.NET 11) • .rstp",title:"RaggieSoft Training Studio",alt:"3D 1990s-style retail box for RaggieSoft Training Studio featuring a brushed-brass and royal-amethyst crystal lighthouse-chronometer beacon radiating golden checkpoint rings and soundwave arcs.",summaryHtml:"<strong>Bandwidth-Proof SCORM 1.2 &amp; 2004.</strong> Compiles plain-text <code>.rstp</code> + Markdown slides, compact Opus/AAC audio, and verified <code>.vtt</code> captions into <code>&lt;50 KB</code> proxy-resilient players with offline checkpoint queues and Auto-VPAT 2.5.",detailHtml:"Built to replace 400 MB progressive MP4 compliance courses that stall on Oracle Taleo and Workday WAN links—featuring atomic 10-second cue commits, locked forward scrubbers, and a compile-time WCAG 2.2 AA gate.",actionHref:"/training-studio",actionLabel:"Try Live LMS Demo →"},{dialogId:"dlg-box-help",imgUrl:`${C}/box-help-studio.png`,badge:"4 • v0.7.1 Static C++20 Shipping • .rshp / .rssc / .chm / .hlp",title:"RaggieSoft Help Studio",alt:"3D 1990s-style retail box for RaggieSoft Help Studio featuring an illuminated crystal codex on a bronze pedestal beneath floating golden index folders and a brass compass rose.",summaryHtml:"<strong>Modern Offline F1 Help + 3-Column Reference Portals + .CHM/.HLP Rescue.</strong> Imports legacy HTML Help (<code>.chm</code>, <code>.hhp</code>) AND 1990s WinHelp (<code>.hlp</code>, <code>.cnt</code>, Word <code>.rtf</code>) into modular <code>.rshm</code> packs, single-EXE <code>Help.exe</code> viewers, and searchable Reference Portals.",detailHtml:"100% static <code>/MT</code> Win32 C++20 across <code>x64</code> &amp; <code>ARM64</code>: 9-view IDE with <code>use help;</code> <code>RaggieScript</code> sandbox, offline <code>.rswlic</code> ECDSA P-256 licensing, Cross-Suite Federated Search, sub-5ms Named Pipe <code>F1</code> routing, and Auto-VPAT 2.5.",actionHref:"/help-studio",actionLabel:"Explore Help Studio →"},{dialogId:"dlg-box-document",imgUrl:`${C}/box-document-studio.png`,badge:"5 • Architecture Preview • .rsdp",title:"RaggieSoft Document Studio",alt:"3D 1990s-style retail box for RaggieSoft Document Studio featuring ruby-garnet crystal tablets and golden hierarchical tag-tree pyramids over a crimson-obsidian grid.",summaryHtml:"<strong>Tagged PDF/UA-1 Without Tag-Tree Pain.</strong> Compiles plain-text <code>.rsdp</code> manifests and Markdown into machine-verified ISO 14289-1 <code>PDF/UA-1</code> manuals, policies, certificates, and Section 508 / ADA Title II forms.",detailHtml:"Eliminates hours of manual Acrobat tag-tree repair every time a municipal policy, employee handbook, or board packet changes—enforcing reading order, table header scopes, and alt text at compile time.",actionHref:"/document-studio",actionLabel:"Explore Document Studio →"},{dialogId:"dlg-box-localization",imgUrl:`${C}/box-localization-studio.png`,badge:"6 • Architecture Preview • .rsloc",title:"RaggieSoft Localization Studio",alt:"3D 1990s-style retail box for RaggieSoft Localization Studio featuring a sapphire-indigo crystal polyhedron encircled by three brass orbital rings and mirrored crystal prisms.",summaryHtml:"<strong>Safe App, Installer &amp; Caption Translation.</strong> Side-by-side <code>.RESX</code>, <code>XLIFF 2.1</code>, <code>.rsip</code>, <code>.rstp</code>, and multilingual <code>WebVTT</code> IDE with locked format tokens, <code>&amp;</code> mnemonic clash checks, and <code>BCP 47</code> gates.",detailHtml:"Prevents broken <code>{0}</code> / <code>$(ARCH)</code> placeholders, duplicate keyboard accelerators, and unreadable <code>&gt;25 CPS</code> translated closed captions across desktop software, installers, and training modules.",actionHref:"/localization-studio",actionLabel:"Explore Localization →"},{dialogId:"dlg-box-launcher",imgUrl:`${C}/box-launcher-studio.png`,badge:"7 • Design Preview • .rslp",title:"RaggieSoft Launcher Studio",alt:"3D 1990s-style retail box for RaggieSoft Launcher Studio featuring a chrome and electric-cyan glass astrolabe launching golden spheres across an indigo wireframe globe.",summaryHtml:"<strong>White-Label Desktop App Hubs.</strong> Visual IDE &amp; <code>.rslp</code> compiler for building publisher-branded Windows 11 app shelves and <code>SHA-256</code> + Authenticode-verified delta updaters hosted on any static CDN.",detailHtml:"Inspired by our production RaggieSoft Launcher: zero database servers, zero forced user accounts, zero store gatekeepers, and native <code>x64</code> &amp; <code>ARM64</code> update verification.",actionHref:"/launcher-studio",actionLabel:"Explore Launcher Studio →"},{dialogId:"dlg-box-showcase",imgUrl:`${C}/box-showcase-studio.png`,badge:"8 • v0.5.2 Static C++20 Shipping • .rssp + .rssc",title:"RaggieSoft Showcase Studio",alt:"3D 1990s-style retail box for RaggieSoft Showcase Studio featuring an iridescent optical disc, ruby sphere, teal crystal pyramid, and brass soundwave ribbon.",summaryHtml:"<strong>Accessible Collector Menus &amp; Bespoke Installers.</strong> Compiles <code>.rssp</code> manifests into zero-dependency static <code>/MT</code> Win32 C++20 launchpads—supporting 1990s painted <code>.BMP</code> CD-ROM art, Windows 11 <code>FluentMica</code>, and shared DRY Studio Dialog Designers.",detailHtml:"100% static <code>/MT</code> Win32 C++20 across <code>x64</code> &amp; <code>ARM64</code>: shares <code>RaggieSoftVisualCanvas.hpp</code> DRY with Installer Studio, backs rectangular &amp; polygon hotspots with Win32 <code>BUTTON</code> UIA peers, decodes Media Foundation + <code>.vtt</code> audio, and packs rollback-safe <code>_support\\</code> canvas setups.",actionHref:"/showcase-studio",actionLabel:"Explore Showcase Studio →"}],oe={showcase90s:{dialogId:"dlg-mockup-showcase-90s",imgUrl:`${Qe}/mockup-showcase-1990s-bmp-a11y.png`,badge:"Showcase Studio Runtime • 1990s .BMP Mode + WCAG 2.2 AA Safeguards",title:"1990s Painted .BMP CD-ROM Showcase — Upgraded with Modern Accessibility",alt:"RaggieSoft Showcase Studio 1990s painted bitmap CD-ROM collector menu displaying classic 3D beveled artwork over a teal wash alongside a high-contrast dual-ring keyboard focus indicator, Alt+Key mnemonics, UI Automation screen-reader readout, and Windows High-Contrast override status bar.",summaryHtml:"Preserves the beloved <code>640&times;480</code> / <code>800&times;600</code> painted <code>.BMP</code> CD-ROM look on a classic <code>#008080</code> desktop wash while backing every painted hotspot with an invisible Win32 <code>BUTTON</code> UI Automation proxy, dual-ring <code>Tab</code> / 4-way arrow focus, muted-by-default captioned audio, and instant <code>SPI_GETHIGHCONTRAST</code> override.",detailHtml:"In the 1990s, painted bitmap menus were completely inaccessible to blind, low-vision, and keyboard-only users because buttons were just flat pixels on a single background image. Showcase Studio solves this cleanly in Win32 C++20: authors place rectangular or polygon hotspots over any retro <code>.BMP</code>/<code>.PNG</code> canvas, and the runtime creates real windowless/child UI Automation <code>Button</code> peers with <code>Alt+Key</code> mnemonics, dual black/gold high-contrast focus frames, and automatic OS Contrast Theme fallback."},showcaseModern:{dialogId:"dlg-mockup-showcase-modern",imgUrl:`${Qe}/mockup-showcase-modern-fluent.png`,badge:"Showcase Studio Runtime • Windows 11 Fluent Mica 16:9 Mode",title:"Modern Windows 11 Fluent Mica 16:9 Collector’s Edition Launchpad",alt:"RaggieSoft Showcase Studio modern widescreen 16:9 Windows 11 FluentMica collector launchpad showing left category navigation, cosmic hero banner, accessible action cards for installing desktop apps, opening offline books, and playing captioned bonus tracks.",summaryHtml:"Compiles the exact same <code>.rssp</code> project structure into a crisp Per-Monitor V2 DPI Windows 11 <code>DWMSBT_MAINWINDOW</code> Mica launchpad with rounded <code>8px</code> action cards, live Light &harr; Dark palette switching, and one-click handoff to signed <code>Setup.exe</code> packages.",detailHtml:"Designed for USB box sets, downloadable ISO collector editions, multi-package suite front-ends, offline press kits, and museum or classroom kiosks—booting in under 40ms from static <code>/MT</code> C++20 on <code>x64</code> and <code>ARM64</code> with zero browser engine bloat."},showcaseIde:{dialogId:"dlg-mockup-showcase-ide",imgUrl:`${Qe}/mockup-showcase-studio-ide.png`,badge:"ShowcaseStudio.exe • Visual Page, Hotspot & Focus-Matrix IDE",title:"ShowcaseStudio.exe — Visual Canvas, 4-Way Focus Graph & WCAG Inspector",alt:"RaggieSoft Showcase Studio Win32 C++20 IDE mockup showing the Pages and Assets tree on the left, central interactive hotspot canvas with directional Up/Down/Left/Right focus arrows, and right-hand Inspector with UI Automation labels and High-Contrast preview.",summaryHtml:"Author multi-page interactive menus visually with a hierarchical <code>Pages &amp; Assets</code> tree, visual 4-way arrow/D-pad focus-routing overlays, live WCAG 2.2 AA accessibility lint gates, and a 100% comment-preserving plain-text <code>.rssp</code> manifest.",detailHtml:"Borrowing the best ideas from classic card-based multimedia builders and set-top disc authoring tools, the central canvas draws explicit directional focus links (<code>FocusUp</code>, <code>FocusDown</code>, <code>FocusLeft</code>, <code>FocusRight</code>) and refuses to compile unlabeled hotspots unless every interactive region exposes a human-readable UI Automation name."},launcherIde:{dialogId:"dlg-mockup-launcher-ide",imgUrl:`${Qe}/mockup-launcher-studio-ide.png`,badge:"LauncherStudio.exe • White-Label Desktop Hub & Static-CDN Updater IDE",title:"LauncherStudio.exe — Branded Desktop App Hub & Catalog Compiler",alt:"RaggieSoft Launcher Studio IDE mockup showing the Catalog Channels and App Shelves tree on the left, live branded Publisher Hub preview in the center with Install and Update tiles, and SHA-256 + Authenticode static-CDN settings on the right.",summaryHtml:"Design your own zero-account, custom-branded Windows 11 desktop application hub, offline eBook/audio library shelf, and static-CDN delta updater using diff-friendly <code>.rslp</code> manifests—with live Light/Dark/High-Contrast WCAG 2.2 AA verification.",detailHtml:"Publish a static signed <code>catalog.json</code> alongside your <code>.msi</code>, <code>.msp</code>, or <strong>RaggieScript EXE</strong> (<code>Engine = raggiescript</code>) packages on any HTTPS server, S3 bucket, or Cloudflare R2 bucket—zero database servers to maintain, zero forced customer logins, and mandatory <code>SHA-256</code> + <code>WinVerifyTrust</code> signature verification before any update executes."}},fo=[{dialogId:"dlg-v0100-ui-classic",imgUrl:`${b}/v0100-ide-classic-ui.png`,badge:"New in v0.10.0 • Mode 1: Workstation Classic",title:"Convertible UI Mode 1: Workstation Classic (Menu Bar + Vector Icon Toolbar)",alt:"RaggieSoft Installer Studio v0.10.0 running in Workstation Classic UI mode showing the custom InstallerStudio.ico title-bar icon, Dark Menu Bar (File, View, Wizards, Build, Tools, Help), grouped multi-DPI vector toolbar with Royal Cobalt Build split-button, flush 28px Features mini-toolbar, and 24px status bar.",summaryHtml:"<strong>Commercial Workstation Chrome:</strong> Retires prototype text-button grids in favor of an owner-drawn Dark/Light/High-Contrast Menu Bar (with <code>&amp;Help</code> strictly rightmost), grouped multi-DPI GDI+ vector toolbar icons, a <code>[&#9654; Build &#9662;]</code> split-button, flush <code>28px</code> in-pane mini-toolbars, and a clickable <code>24px</code> status bar.",detailHtml:"Every Studio workstation opens <code>SW_SHOWMAXIMIZED</code> by default and draws toolbar icons mathematically at the active monitor DPI (<code>100%&ndash;250%</code>) so moving windows between laptop and external displays stays razor-sharp with zero blurry bitmaps.",actionHref:"https://raggiesoft.dev/ui-shell",actionLabel:"Try Live Interactive Shell →"},{dialogId:"dlg-v0100-ui-compact",imgUrl:`${b}/v0100-ide-compact-ui.png`,badge:"New in v0.10.0 • Mode 2: Fluent Compact (Ctrl+P)",title:"Convertible UI Mode 2: Fluent Compact + Instant Ctrl+P Quick Jump",alt:"RaggieSoft Installer Studio v0.10.0 running in Fluent Compact UI mode showing inline top menus, centered Search views, commands, or symbols (Ctrl+P) quick-jump pill, UI mode switcher button, and compact 38px command strip.",summaryHtml:"<strong>Maximum Vertical Workspace:</strong> Unifies the menu strip and a centered <code>Ctrl+P</code> Quick Command &amp; View Search pill into a single compact header above a slim <code>38px</code> command strip—giving <code>SysTreeView32</code> hierarchies, Dialog Designers, and <code>RaggieScript</code> editors maximum vertical room.",detailHtml:"Press <code>Ctrl+P</code> from anywhere in the IDE to fuzzy-jump straight to any of the 12 authoring views, launch any of the 8 guided AeroWizards, or run packaging and validation commands without touching the mouse.",actionHref:"/installer-studio/screenshots",actionLabel:"Full Screenshot Tour →"},{dialogId:"dlg-v0100-ui-ribbon",imgUrl:`${b}/v0100-ide-ribbon-ui.png`,badge:"New in v0.10.0 • Mode 3: Tabbed Ribbon (42px / 76px)",title:"Convertible UI Mode 3: LibreOffice-Style Category Tabs & Expanded Ribbon",alt:"RaggieSoft Installer Studio v0.10.0 running in Tabbed Ribbon UI mode showing Home, Wizards, Packaging, RaggieScript, and Help category tabs with expanded 76px large vector icons and clear text labels.",summaryHtml:"<strong>Discoverable Category Tabs:</strong> Groups commands into clean <em>Home</em>, <em>Wizards</em>, <em>Packaging</em>, <em>RaggieScript</em>, and <em>Help</em> category tabs—toggleable in one click between a <code>42px</code> Simplified Single-Row Ribbon and a <code>76px</code> Expanded Labeled Ribbon.",detailHtml:"Users can also keep the classic Menu Bar pinned above the Tabbed Ribbon via <em>View &rarr; User Interface...</em> so traditional <code>Alt+F</code> / <code>Alt+B</code> / <code>Alt+H</code> mnemonics remain visible alongside visual ribbon groups.",actionHref:"/download#installer-studio",actionLabel:"Download v0.10.0 →"},{dialogId:"dlg-v0100-ui-switcher",imgUrl:`${b}/v0100-ui-switcher-dialog.png`,badge:"New in v0.10.0 • Per-Tool or Suite-Wide Sync",title:"Zero-Restart UI Mode Chooser — Per-Tool or Across All Studio Apps",alt:"Select User Interface Mode modal dialog in RaggieSoft Installer Studio v0.10.0 showing Workstation Classic, Fluent Compact, and Tabbed Ribbon radio choices, ribbon customization checkboxes, and unclipped Apply to RaggieSoft Installer Studio and Apply to All RaggieSoft Studio Apps buttons.",summaryHtml:"<strong>Your Workflow, Your Choice:</strong> Open <em>View &rarr; User Interface...</em> (or click the right-hand <code>UI &#9662;</code> pill) to apply your preferred layout <strong>just to the current tool</strong> or <strong>across all RaggieSoft Studio workstations</strong> in under 16ms—with zero restart!",detailHtml:"Persists clean UTF-8 JSON to <code>%LOCALAPPDATA%\\RaggieSoft\\ui-preferences.json</code> and broadcasts <code>RaggieSoft.Studio.UiPreferencesChanged</code> via <code>HWND_BROADCAST</code> so every open Studio IDE morphs simultaneously.",actionHref:"https://raggiesoft.dev/ui-shell",actionLabel:"Inspect Schema v2 →"},{dialogId:"dlg-v0100-msiprism-compact",imgUrl:`${b}/v0100-msiprism-compact-ui.png`,badge:"New in v0.10.0 • MSI Prism Convertible UI + MsiPrism.ico",title:"RaggieSoft MSI Prism v0.10.0 — Convertible Shell, Flush Row Bar & Rightmost Help",alt:"RaggieSoft MSI Prism v0.10.0 in Fluent Compact mode showing custom optical prism title-bar icon, File View Table Tools Help menu order with Help strictly rightmost, Ctrl+P search pill, SQL query bar, and flush 28px Add/Edit/Delete/Export JSON row mini-toolbar.",summaryHtml:"<strong>Suite-Wide Consistency:</strong> <code>msiprism.exe</code> adopts the exact same 3-mode Convertible UI Shell, flush <code>28px</code> row-action mini-toolbar, <code>24px</code> database status bar, rightmost <code>&amp;Help</code> menu, and bespoke optical-prism <code>MsiPrism.ico</code> emblem.",detailHtml:"Switch UI modes suite-wide inside Installer Studio while MSI Prism is open side-by-side and watch both windows update their chrome instantaneously.",actionHref:"/download#msi-prism",actionLabel:"Get MSI Prism v0.10.0 →"},{dialogId:"dlg-v0100-icons",imgUrl:`${b}/v0100-icon-suite-sheet.png`,badge:"New in v0.10.0 • 11 Multi-DPI (16px–256px) ARGB .ico Assets",title:"Complete 11-Asset Windows 11 Application & Explorer Document .ico Suite",alt:"Contact sheet of all 11 bespoke RaggieSoft Installer Studio v0.10.0 multi-resolution (16px to 256px 7-frame 32-bit ARGB) icons: InstallerStudio, SetupWizard, MsiPrism, DialogSampler, SelfExtractor, RsPatch, RsUpdate, HelpViewer, and .rsip, .rsis, and .rssc Explorer document badges.",summaryHtml:"<strong>Zero Generic Windows Icons Anywhere:</strong> Every executable across the 12-binary toolchain embeds a bespoke 7-frame (<code>16</code>, <code>20</code>, <code>24</code>, <code>32</code>, <code>48</code>, <code>64</code>, and <code>256px</code>) 32-bit ARGB <code>.ico</code> resource—verified automatically by <code>RT_GROUP_ICON &ge; 1</code> in <code>insttests.exe</code>!",detailHtml:"Includes distinct Windows Explorer document-badge icons for <code>.rsip</code> Installer Projects, <code>.rsis</code> Multi-Product Suites, and <code>.rssc</code> <code>RaggieScript</code> source files so developers can tell every file apart at a glance in File Explorer, Taskbar, and Alt+Tab.",actionHref:"/download#installer-studio",actionLabel:"Download v0.10.0 Suite →"}],Kr=[{dialogId:"dlg-ide-features",imgUrl:`${b}/ide-features-tree.png`,badge:"Setup Architecture • Included In Tiers",title:"1. Dedicated Features Hierarchy & Plain-English Inclusion Tiers",alt:"RaggieSoft Installer Studio v0.5.0 Visual IDE showing the categorized 12-view left sidebar tree and the dedicated All Features hierarchy with plain-English Minimal and Typical inclusion badges, Move Up/Down ordering, DisallowAbsent lock, and Included In dropdown.",summaryHtml:"Organize root features and nested sub-features inside an <code>All Features</code> <code>SysTreeView32</code>, choose plain-English <strong>Included In</strong> tiers (<em>Minimal / Compact</em>, <em>Typical / Express</em>, <em>Complete Only</em>, or <em>Hidden</em>) instead of raw MSI <code>InstallLevel</code> numbers, and reorder display priority with <strong>Move Up / Move Down</strong>.",detailHtml:"Clicking any node in the <code>All Features</code> tree populates its ID, display title, plain-English <code>Included In</code> setup tier, parent feature, <code>DisallowAbsent</code> lock, and consumer description—updating the underlying <code>.rsip</code> AST while preserving 100% of comments and <code>@include</code> directives."},{dialogId:"dlg-ide-registry",imgUrl:`${b}/ide-registry-tree.png`,badge:"Setup Architecture • RegEdit Hierarchy",title:"2. RegEdit-Style Registry Tree, Feature Filter & .REG Importer",alt:"RaggieSoft Installer Studio v0.4.5 Registry view displaying HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE\\Software\\RaggieSoft\\Installer Studio, HKEY_USERS, and HKMU folders on the left alongside typed REG_SZ values on the right.",summaryHtml:"Navigate target registry keys just like Windows Registry Editor across <code>HKCR</code>, <code>HKCU</code>, <code>HKLM</code>, <code>HKU</code>, and <code>HKMU</code> nested folders, inspect typed <code>REG_SZ</code> / <code>REG_EXPAND_SZ</code> / <code>REG_DWORD</code> values on the right, filter keys by Feature, or import <code>.reg</code> scripts in one click.",detailHtml:"Every registry value automatically receives either a deterministic 64-bit MSI Component GUID or binds to an explicit <code>[Component.*]</code> KeyPath—supporting formatted Windows Installer tokens like <code>[INSTALLDIR]</code> and <code>[ProductVersion]</code>."},{dialogId:"dlg-ide-folders",imgUrl:`${b}/ide-destination-folders.png`,badge:"Dual-Tree Explorer • ICE18 / ICE38 / ICE64",title:"3. Destination Computer & Folder Contents Dual Trees",alt:"RaggieSoft Installer Studio v0.4.5 Files and Folders view showing the Destination Computer folder tree on the left and the filtered Staged Contents tree with Component and KeyPath badges on the right.",summaryHtml:"Map files and <code>CreateFolder</code> directories across 9 standard Windows Installer roots (<code>INSTALLDIR</code>, <code>ProgramData</code>, <code>AppData</code>, <code>StartMenu</code>, <code>Desktop</code>, <code>System32</code>, <code>Fonts</code>) with automatic UUIDv5 File KeyPaths and <code>ICE38</code> per-user registry KeyPaths.",detailHtml:"Selecting any root or subfolder on the left immediately filters the right-hand <code>Staged Contents</code> tree, showing each payload’s owning Feature, deterministic or explicit Component, and KeyPath rule."},{dialogId:"dlg-ide-runtimes",imgUrl:`${b}/ide-runtimes-msm.png`,badge:"Application Information • Pre-MSI Broker",title:"4. Pre-MSI Application Runtimes & 64-Bit .MSM Tree",alt:"RaggieSoft Installer Studio v0.4.5 Application Runtimes and Merge Modules tree grouping Pre-MSI Runtime Prerequisites and Windows Installer .MSM Merge Modules with 32-bit ARGB vector icons.",summaryHtml:"Stage unlimited <code>.NET</code>, <code>WebView2</code>, <code>VC++</code>, or custom runtimes (<code>WinHTTP</code> download, <code>LZMS</code> offline embed, or <code>Redist\\</code>) with custom reboot exit-code latching (<code>3010, 1641, 23</code>) alongside native 64-bit <code>.msm</code> Merge Modules.",detailHtml:"All prerequisites execute under one unified UAC elevation session before <code>msiexec</code> starts, while 64-bit <code>.msm</code> modules merge SQL rows and CAB streams directly in C++20 without 32-bit COM dependencies."},{dialogId:"dlg-ide-designer",imgUrl:`${b}/ide-wizard-designer.png`,badge:"v0.9.3 • 11 Friendly Styles + WCAG Auto-Fix",title:"5. Live 11-Style C++ Wizard Designer & WCAG 2.2 AA Contrast Enforcer",alt:"RaggieSoft Installer Studio v0.9.3 C++ Wizard Designer showcasing the 11 Setup.exe styles dropdown with friendly labels (Full-Screen 1995 Teal Backdrop) and Classic 4-Card Typical/Compact/Complete/Custom Setup Types rendered live alongside the Auto-Fix WCAG button and WCAG 2.2 AA PASS badge.",summaryHtml:"Switch live across all <strong>11 <code>SetupWizard.exe</code> styles</strong> using human-friendly Studio labels (from <em>Full-Screen 1995 Teal Backdrop</em> &amp; <em>Full-Screen 1995 Cobalt Backdrop</em> through <em>Classic Wizard &rsquo;95</em>, <em>Windows Aero Wizard</em>, <em>Windows 11 Fluent Mica</em>, and <em>RaggieSoft Glass</em>), pick <strong>Typical / Compact / Complete / Custom</strong> Setup Types, and click <strong>Auto-Fix WCAG</strong> to guarantee dual-theme contrast.",detailHtml:"Every compiled package pairs selectable era-spanning C++20 wizard ergonomics (honoring <code>SPI_GETHIGHCONTRAST</code> automatically) with genuine relational Windows Installer <code>Dialog</code> and <code>Control</code> SQL tables inside <code>Product.msi</code>."}],Xr=[{dialogId:"dlg-wiz-acme-teal",imgUrl:`${b}/setupwizard-fullscreen-teal.png`,badge:"1995 Desktop Teal • #008080 Classic Callback",title:"6. Full-Screen 1995 Teal Backdrop & 4-Card Classic Setup Types",alt:"SetupWizard.exe running in Full-Screen 1995 Teal Backdrop mode displaying the classic 1995 #008080 Teal desktop wash, drop-shadowed italic serif title, floating 3D Billboard card, bottom-right 3D sunken progress gauge, and centered #C0C0C0 3D beveled dialog with Typical, Compact, Complete, and Custom Setup Types.",summaryHtml:"An unmistakable tribute to mid-1990s <strong><code>#008080</code> Desktop Teal</strong> setups—pairing a drop-shadowed italic serif product banner, floating <code>[Billboard.*]</code> card, bottom-right 3D sunken progress gauge, and 4-card <strong>Typical / Compact / Complete / Custom</strong> Setup Types.",detailHtml:"Under the nostalgic <code>#008080</code> Teal wash and <code>#C0C0C0</code> 3D beveled chrome runs 100% modern Per-Monitor V2 DPI scaling, full keyboard &amp; screen-reader UI Automation, and instant <code>SPI_GETHIGHCONTRAST</code> Windows Contrast Theme fallback."},{dialogId:"dlg-wiz-blue-wash",imgUrl:`${b}/setupwizard-fullscreen-blue.png`,badge:"1995 Cobalt Wash • #000080 → #000000",title:"7. Full-Screen 1995 Cobalt Backdrop + Billboards & 3D Gauge",alt:"SetupWizard.exe running in Full-Screen 1995 Cobalt Backdrop mode displaying the classic 1995 #000080 to #000000 Cobalt-Blue gradient backdrop, italic Times New Roman drop-shadowed Setup title, floating 3D Billboard card, docked 3D sunken progress gauge, and floating #C0C0C0 3D beveled Setup Type dialog.",summaryHtml:"Brings back the iconic 1995 full-screen <strong><code>#000080 &rarr; #000000</code> Cobalt-Blue</strong> gradient wash with a drop-shadowed serif product title, floating 3D beveled dialog, rotating installation billboards, and a docked 3D sunken progress gauge.",detailHtml:"Ideal for classic retro utilities like <em>StoreTrainer</em> and collector editions—while keeping Windows 11 <code>x64</code>/<code>ARM64</code> transactional MSI safety and single-UAC elevation intact."},{dialogId:"dlg-wiz-95",imgUrl:`${b}/setupwizard-wizard95.png`,badge:"Classic 3D Sheet • #C0C0C0 Beveled Chrome",title:"8. Classic Wizard ’95 (3D Beveled) & 164px Left Graphic Rail",alt:"SetupWizard.exe running in standalone Classic Wizard 95 mode with a classic #C0C0C0 3D beveled window sheet, 164px sunken vertical graphic rail on the left, etched horizontal footer rule, and classic 3D beveled push buttons.",summaryHtml:"Standalone classic 1995 desktop wizard geometry featuring a crisp <code>#C0C0C0</code> 3D face, <code>164px</code> sunken left vertical graphic rail across every wizard step, two-line etched horizontal rules, and <code>EDGE_RAISED</code> / <code>EDGE_SUNKEN</code> 3D push buttons.",detailHtml:"Automatically yields to OS semantic colors whenever a Windows Contrast Theme (<em>Aquatic</em>, <em>Desert</em>, <em>Dusk</em>, <em>Night Sky</em>) is enabled."},{dialogId:"dlg-wiz-mica",imgUrl:`${b}/setupwizard-fluent-mica.png`,badge:"Modern Native Chrome • Windows 11 Fluent Mica",title:"9. Windows 11 Fluent Mica Surface & 7-Stage Vertical Progress Rail",alt:"SetupWizard.exe running in Windows 11 Fluent Mica mode featuring a 7-stage vertical step-progress rail on the left (Welcome, License, Setup Type, Customize, Ready, Installing, Completed) alongside accessible Dark Mode option cards.",summaryHtml:"Modern Windows 11 native <code>DWMSBT_TABBEDWINDOW</code> Mica surface in zero-dependency Win32 C++20 featuring a 7-stage left vertical step-progress rail with live completion checkmarks.",detailHtml:"Gives modern Windows 11 desktop apps a clean Fluent step-rail aesthetic with zero <code>WinUI 3</code>, <code>.NET</code>, or <code>WebView2</code> runtime dependencies."},{dialogId:"dlg-wiz-dark",imgUrl:`${b}/setupwizard-setup-type.png`,badge:"SetupWizard.exe • Windows 11 Dark Mode",title:"10. Accessible Option Cards & Custom-Subclassed Dark Buttons",alt:"SetupWizard.exe v0.5.0 running in Windows 11 Dark Mode displaying Express, Compact, and Custom Setup option cards alongside slate-navy Back and Cancel buttons and a Royal Cobalt Next button.",summaryHtml:"Genuine Win32 <code>BS_AUTORADIOBUTTON</code> option cards (<code>&ge; 68px</code> tall, exceeding WCAG 2.5.8) and custom-subclassed <code>&lt; Back</code>, Royal Cobalt <code>Next &gt;</code>, and <code>Cancel</code> buttons expose full UI Automation roles and keyboard mnemonics.",detailHtml:"Screen readers (Narrator, NVDA, and JAWS) announce every option card’s title, recommendation, description, and <code>Alt+Key</code> accelerator cleanly—with zero jarring white legacy buttons in Dark Mode."},{dialogId:"dlg-wiz-light",imgUrl:`${b}/setupwizard-setup-type-light.png`,badge:"Live Broadcast • WM_SETTINGCHANGE(ImmersiveColorSet)",title:"11. Sub-16ms Live OS Dark ↔ Light Palette Hot-Swap",alt:"The exact same open SetupWizard.exe v0.5.0 window after receiving WM_SETTINGCHANGE ImmersiveColorSet, dynamically flipped into crisp Windows 11 Light Mode without restarting.",summaryHtml:"Toggle Windows 11 (or automatic sunset/sunrise utilities) between Dark Mode, Light Mode, or Contrast Themes mid-install and the open wizard flips its titlebar, cards, and buttons live in under 16 milliseconds.",detailHtml:"No process restart required: <code>IsLiveThemeBroadcast</code> refreshes DWM immersive titlebars, GDI brushes, vector glyphs, checkboxes, and push buttons on the fly."},{dialogId:"dlg-wiz-tree",imgUrl:`${b}/setupwizard-selection-tree.png`,badge:"SetupWizard.exe • Custom Setup & Modify",title:"12. Authentic 32-Bit ARGB Windows Installer SelectionTree",alt:"SetupWizard.exe v0.5.0 Custom Features page showing the Windows Installer SelectionTree with 32-bit ARGB split-dropdown state icons and live disk space cost card.",summaryHtml:"Reads <code>Feature</code>, <code>FeatureComponents</code>, and <code>File</code> SQL tables directly from <code>Product.msi</code> in under 2ms—rendering crisp 32-bit ARGB split-dropdown icons, <code>DisallowAbsent</code> locks, and live byte costing.",detailHtml:"User choices translate directly into canonical <code>ADDLOCAL</code>, <code>REMOVE</code>, and <code>ADVERTISE</code> properties passed to <code>MsiInstallProductW</code> during fresh installs and Maintenance Modify."}],ea=[{dialogId:"dlg-prev-suite-dual",imgUrl:`${Q}/preview-v090-suite-workloads.png`,badge:"Shipped in v0.9.3 • Multi-Step Unified Workload Suite (.rsip / .rsis)",title:"Multi-Step Suite Wizard, Maintenance Mode & Monotonic Dual-Bar Rollback",alt:"Real Windows 11 C++20 capture of RaggieSoft Studio Suite showing billboard cards above a monotonic 58% Overall Suite Progress bar, live 64% Current Component progress bar, and Cancel rollback button.",summaryHtml:"<strong>Full Multi-Step Wizard, Maintenance Mode &amp; Zero 2 GB PE Limit:</strong> Guides users through <em>Welcome &rarr; Setup Type (Express/Typical/Compact/Complete/Custom) &rarr; Checklist &rarr; Ready &rarr; Installing</em> with rotating billboards and byte-weighted Dual Progress Bars.",detailHtml:"Powers both the 7-tool <strong>RaggieSoft Studio Suite v0.9.3</strong> (<code>Delivery = web</code> with <code>bcrypt.dll</code> SHA-256 verification) and multi-gigabyte DVD/USB box sets (<code>Delivery = side-by-side</code> <code>packages\\</code>), with Suite Maintenance Mode (<em>Modify / Repair / Remove</em> + <code>--suite-uninstall</code>) and 100% Cancel LIFO session rollback.",actionHref:"/download",actionLabel:"Download Studio Suite v0.9.3 →"},{dialogId:"dlg-prev-sfx-compact",imgUrl:`${Q}/preview-v060-sfx-compact.png`,badge:"Shipped in v0.6.0 • Self-Extractor & Standalone rswsfx.exe",title:"Compact LZMS Self-Extractor & %TEMP% Software Wrapper",alt:"Real Windows 11 Dark Mode C++20 capture of Portable Zip Utility Self-Extracting Archive showing destination folder C:\\RaggieSoft\\Samples\\ZipUtility, live 42% LZMS unpacking progress bar, Open document after extraction checkbox, and Extract button.",summaryHtml:"<strong><code>PackageKind = sfx</code> + Standalone <code>rswsfx.exe</code>:</strong> Compresses any folder or <code>.zip</code> into a zero-dependency <code>LZMS</code> single-file <code>.exe</code>—or extracts silently to <code>%TEMP%</code> to run your inner setup, wait on child cleanup helpers (<code>_ISDEL.EXE</code>), and scrub <code>%TEMP%</code> afterward.",detailHtml:"Ships inside every edition of Installer Studio (including <strong>Essentials</strong> and <strong>Community</strong>) and as a dedicated standalone desktop utility for instant single-file archives with automatic Dark Mode, Light Mode, and Windows Contrast Theme compliance.",actionHref:"/download",actionLabel:"Download Self-Extractor →"},{dialogId:"dlg-prev-aero-dark",imgUrl:`${Q}/preview-v060-aerowizard-true-dark.png`,badge:"Shipped in v0.9.3 • 8 Guided IDE AeroWizards",title:"True Dark Mode Native Win32 AeroWizards (SFX, Add-Ons, Native & Suites)",alt:"Real Windows 11 Dark Mode C++20 capture of InstallerStudio.exe Self-Extracting .EXE and Simple Native Setup Wizard showing dark titlebar, back navigation button, cyan instruction heading, dark combobox and text inputs, and Next/Cancel buttons.",summaryHtml:"<strong>8 Guided Wizards in <code>InstallerStudio.exe</code>:</strong> Expands the IDE wizard shelf with guided <strong>Self-Extractor / Simple Native Setup</strong>, <strong>Host-Aware Add-On</strong>, and <strong>Unified Multi-Product Suite</strong> AeroWizards rendered natively in crisp Windows 11 Dark &amp; Light Mode.",detailHtml:"Replaces stock light-only shell wizard chrome in Dark Mode with Per-Monitor V2 DPI custom-painted AeroWizard command surfaces, human-friendly Studio style names, full <code>Alt+Key</code> mnemonics, and lossless comment-preserving <code>.rsip</code> generation.",actionHref:"/raggiescript",actionLabel:"Explore RaggieScript →"},{dialogId:"dlg-prev-v070-cpp-designer",imgUrl:`${Q}/preview-v070-cpp-dialog-designer.png`,badge:"Shipped in v0.7.0 • WYSIWYG C++ Dialog Stage",title:"Interactive C++ SetupWizard Page Designer & Shared Studio Canvas",alt:"Real Windows 11 Dark Mode C++20 capture of InstallerStudio.exe C++ Wizard Designer editing custom EndpointSetup dialog with 8-grip gold selection handles on EndpointEdit, #Tab + Alt+Key mnemonic badges, and Export -> .rssc button.",summaryHtml:"<strong><code>[Dialog.*]</code> + <code>[Control.*]</code> WYSIWYG Stage:</strong> Click, drag, resize with 8 corner/edge grips, nudge with <code>Arrow</code> / <code>Shift+Arrow</code> keys, verify <code>#Tab</code> &amp; <code>Alt+Key</code> mnemonics live, or export straight to <code>RaggieScript</code> (<code>.rssc</code>)!",detailHtml:"Built on our shared zero-dependency <code>RaggieSoftVisualCanvas.hpp</code> authoring SDK across the RaggieSoft Studio suite—forwarding bound properties directly into <code>Product.msi</code> <code>SecureCustomProperties</code>.",actionHref:"/installer-studio/docs",actionLabel:"Read Dialog Docs →"},{dialogId:"dlg-prev-v070-msi-designer",imgUrl:`${Q}/preview-v070-msi-dialog-designer.png`,badge:"Shipped in v0.7.0 • 370×270 DLU MSI.DLL Form Stage",title:"Interactive 370×270 DLU MSI.DLL SQL Dialog Designer",alt:"Real Windows 11 Dark Mode C++20 capture of InstallerStudio.exe MSI.DLL Dialog Designer editing ServerConfigDlg (370x270 DLU) with 10-DLU alignment grid, 8-grip selection handles on MsiUrlEdit, #Tab + Alt+P badges, and Export -> .rssc button.",summaryHtml:"<strong><code>[MsiDialog.*]</code> + <code>[MsiControl.*]</code> SQL Stage:</strong> Visually author <code>370&times;270</code> DLU Windows Installer dialogs with a <code>10-DLU</code> snap grid, smart alignment guides, <code>TabOrder</code> sorting, and one-click <code>.rssc</code> export.",detailHtml:"Compiles directly into relational <code>Dialog</code>, <code>Control</code>, <code>ControlEvent</code>, <code>RadioButton</code>, <code>ComboBox</code>, and <code>ListBox</code> SQL tables inside <code>Product.msi</code>.",actionHref:"https://raggiescript.raggiesoft.dev",actionLabel:"RaggieScript Portal →"}],Zr=[{dialogId:"dlg-dialog-sampler",imgUrl:`${b}/dialog-sampler.png`,badge:"DialogSampler.exe • v0.9.3 Interactive 11-Style × 7-Persona Gallery",title:"13. RaggieSoft Dialog & Wizard Sampler — Zero-Mutation Live Wizard Explorer",alt:"RaggieSoft Dialog and Wizard Sampler v0.9.3 native Win32 C++20 gallery showing all 11 categorized Wizard Styles with clean human-friendly names on the left, live miniature Windows Aero Wizard Add-On Host Verified preview on top right, WCAG 2.2 AA contrast enforcer, and ready-to-copy .rsip configuration snippet.",summaryHtml:"Browse and click-test <strong>all 11 RaggieSoft Wizard Styles</strong> across <strong>7 live project personas</strong> (Standard App, Add-On Host Verified, Add-On Host Missing, Suite First-Run, Suite Maintenance Hub, SFX Archive, and Declarative <code>RaggieScript</code> <code>ui.*</code>) in 100% safe simulation mode—with zero disk or registry changes!",detailHtml:'Bundled inside Installer Studio (<code>bin\\&lt;arch&gt;\\DialogSampler.exe</code> &amp; IDE <em>Wizards</em> menu) and available as a standalone executable on <a href="/download#dialog-sampler">/download</a>, presenting pure human-friendly Studio labels alongside live WCAG 2.2 AA contrast snapping and one-click <code>[UI]</code> <code>.rsip</code> snippet export.'},{dialogId:"dlg-addon-verify-loc",imgUrl:`${b}/setupwizard-addon-verify-locations.png`,badge:"SetupWizard.exe • v0.9.3 Read-Only Add-On Location Verification",title:"14. Host-Aware Add-On Installer — Parent Wizard Style Match + Read-Only Location Lock",alt:"Escape Velocity - Ad Astra Book Add-On Setup running in AeroWizard style showing the HOST VERIFIED READ-ONLY emerald status pill, read-only Verified Parent Application path, and read-only Verified Add-On Content Library Folder with no Browse button.",summaryHtml:"<code>PackageKind = addon</code> matches any of <strong>all 11 parent application Wizard Styles</strong> while strictly locking destination locations as read-only (<code>AllowChangeFolder = false</code>, <code>ES_READONLY</code>, and hidden <code>Browse...</code>) so users can verify where their book, album, or plugin will land without breaking host library discovery.",detailHtml:"If <code>RequireHostInstalled = true</code> and the parent application is missing, setup blocks orphaned files and switches the primary action to <code>&amp;Get Host App...</code>."},{dialogId:"dlg-help-viewer",imgUrl:`${b}/helpviewer-contents.png`,badge:"RaggieSoftHelp.exe • Named Pipe F1 IPC",title:"15. Zero-Dependency Native C++20 Offline Help Viewer",alt:"RaggieSoftHelp.exe v0.5.0 native C++20 offline Help Viewer showing the 32-bit ARGB Contents tree on the left and formatted MSI SelectionTree documentation on the right.",summaryHtml:"Press <code>F1</code> inside any IDE view to open searchable offline HTML5 chapters in under 5ms via Named Pipe IPC—rendered natively through <code>System32\\Msftedit.dll</code> with zero <code>.NET</code> or <code>WebView2</code> dependencies.",detailHtml:'The exact same <code>help/raggiesoft.installer-studio/</code> HTML5 topics ship inside the installer and power the web documentation under <a href="/installer-studio/docs">/installer-studio/docs</a>.'},{dialogId:"dlg-msiprism",imgUrl:`${b}/msiprism-sql-inspector.png`,badge:"msiprism.exe • Bundled & Standalone Read/Write SQL Editor",title:"16. RaggieSoft MSI Prism — 64-Bit Read/Write MSI, MSM, MST & MSP SQL Table Editor",alt:"RaggieSoft MSI Prism displaying a categorized 5-folder SQL schema tree on the left with 32-bit ARGB table icons, interactive MSI SQL query bar, and relational Feature rows on the right.",summaryHtml:"Open or create any <code>.msi</code>, <code>.msm</code>, or <code>.msp</code> database into a categorized 5-group <code>SysTreeView32</code> schema tree, <strong>add, edit, or delete relational rows and binary streams directly</strong>, run live <code>CREATE / SELECT / INSERT / UPDATE / DELETE</code> MSI SQL queries, export JSON, or generate <code>.mst</code> / <code>.msp</code> deltas—available both inside Installer Studio and as a <strong>standalone desktop tool</strong>.",detailHtml:"Groups all 44+ Windows Installer SQL tables into <em>Metadata &amp; Streams</em>, <em>Core Packaging Tables</em>, <em>Registry, Shortcuts &amp; Classes</em>, <em>Dialogs &amp; UI Controls</em>, and <em>Sequences, Locators &amp; Actions</em>, with headless <code>--exec-sql</code> and <code>--export-table-json</code> CLI automation."}];function me(){return`
    <aside class="calc-panel" aria-label="Signed Binary and Temporary Windows SmartScreen Reputation Notice" style="margin-top: 1.15rem; padding: 1rem 1.2rem;">
      <span class="eyebrow" style="margin-bottom: 0.25rem;">Signed Binary Notice • Why Windows SmartScreen Still Prompts Temporarily</span>
      <p style="margin: 0 0 0.55rem 0; font-size: 0.95rem;">
        <strong>100% Cryptographically Signed:</strong>
        Every official RaggieSoft Studio download—including Universal Web &amp; Offline <code>Setup.exe</code> launchers,
        inner <code>x64</code> &amp; <code>ARM64</code> <code>.msi</code> databases, <strong>Installer Studio
        <code>v0.9.3</code></strong> (plus our hash-frozen <code>v0.5.0</code> baseline), <strong>RaggieSoft Studio Suite
        <code>v0.9.3</code></strong>, and <strong>Accessibility Studio <code>v1.0.1</code></strong>—is Dual-Layer
        Authenticode-signed via <strong>Microsoft Azure Artifact Signing</strong> (<code>Verified publisher: Michael Ragsdale</code>,
        RFC 3161 timestamped, and verified with <code>signtool verify /pa</code>).
      </p>
      <p style="margin: 0; font-size: 0.92rem; color: var(--text-muted);">
        <strong>Why SmartScreen may still say &ldquo;Windows protected your PC&rdquo; right now:</strong>
        Our Microsoft Public Trust signing certificate is brand-new (issued <strong>November 25, 2026</strong>). Under
        Microsoft&rsquo;s current SmartScreen rules, newly issued certificates start at zero download reputation until initial
        install volume and <strong>Microsoft Security Intelligence (WDSI)</strong> review complete (already submitted).
        To install safely while reputation clears: click <strong>More info</strong>, confirm Windows shows
        <strong><code>Publisher: Michael Ragsdale</code></strong> (never <em>&ldquo;Unknown publisher&rdquo;</em>), and click
        <strong>Run anyway</strong>.
        <a href="/installer-studio/faq#smartscreen">Full details in the FAQ &rarr;</a>
      </p>
    </aside>
  `}function M(e){const t=e.actionHref?`
        <div class="btn-row" style="margin-top: auto; padding-top: 0.55rem;">
          <a class="btn btn-primary" href="${e.actionHref}" style="font-size: 0.84rem; padding: 0.42rem 0.8rem;">${e.actionLabel??"Explore Product →"}</a>
          ${e.secondaryHref?`<a class="btn btn-outline" href="${e.secondaryHref}" style="font-size: 0.84rem; padding: 0.42rem 0.8rem;">${e.secondaryLabel??"Download"}</a>`:""}
        </div>`:"";return`
    <figure class="shot-card">
      <button
        type="button"
        class="shot-preview-btn"
        data-open-dialog="${e.dialogId}"
        aria-haspopup="dialog"
        aria-label="Open full-size view: ${e.title}"
      >
        <img src="${e.imgUrl}" alt="${e.alt}" loading="lazy" />
        <span class="shot-zoom-pill">Full-Size View</span>
      </button>
      <figcaption>
        <span class="eyebrow" style="margin-bottom: 0;">${e.badge}</span>
        <strong>${e.title}</strong>
        <span>${e.summaryHtml}</span>${t}
      </figcaption>
    </figure>

    <dialog id="${e.dialogId}" class="shot-lightbox" aria-labelledby="${e.dialogId}-title">
      <div class="shot-lightbox-panel">
        <div class="shot-lightbox-header">
          <div>
            <span class="eyebrow" style="color: #fde68a; margin-bottom: 0.15rem;">${e.badge}</span>
            <h3 id="${e.dialogId}-title" class="shot-lightbox-title">${e.title}</h3>
          </div>
          <button type="button" class="shot-lightbox-close" data-close-dialog aria-label="Close full-size screenshot dialog">
            Close (Esc)
          </button>
        </div>
        <div class="shot-lightbox-stage">
          <img src="${e.imgUrl}" alt="${e.alt}" loading="lazy" />
        </div>
        <div class="shot-lightbox-caption">
          ${e.detailHtml}
        </div>
      </div>
    </dialog>
  `}function Qr(){return`
    <section class="hero" aria-labelledby="suite-hero-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Studio • Eight-Tool Developer, Compliance &amp; Publishing Suite</span>
          <h1 id="suite-hero-title">Zero-Bloat Engineering Tools Built on Plain-Text Manifests &amp; WCAG 2.2 AA.</h1>
          <p class="lead">
            Anchored by our pride-and-joy <strong>Installer Studio <code>v0.10.0</code></strong> (28 years in the making since
            the 1998 Visual Basic 6.0 Package &amp; Deployment Wizard—now featuring our <strong>3-Mode Convertible Commercial UI</strong>
            and <strong>11 Multi-DPI Windows 11 <code>.ico</code> Assets</strong>) and <strong>Accessibility Studio <code>v1.0.1</code></strong>,
            <strong>RaggieSoft Studio</strong> unites focused developer tools that replace bloated, legacy enterprise
            authoring suites—joined by <strong>Training Studio <code>v0.7.1</code></strong> (bandwidth-proof SCORM 1.2,
            2004, xAPI &amp; cmi5 courseware), <strong>Help Studio <code>v0.7.1</code></strong> (turnkey <code>.CHM</code> / <code>.HLP</code>
            rescue, native <code>F1</code> clients &amp; 3-column Reference Portals), <strong>Showcase Studio <code>v0.5.2</code></strong>,
            <strong>Document Studio</strong>, <strong>Localization Studio</strong>, and <strong>Launcher Studio</strong>.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="/download">Suite Download Center (v0.10.0 Suite &amp; Tools) &rarr;</a>
            <a class="btn btn-outline" href="${Ve}">Get Studio Suite v0.10.0</a>
            <a class="btn btn-outline" href="/installer-studio/screenshots">v0.10.0 Convertible UI &amp; Icon Tour &rarr;</a>
            <a class="btn btn-outline" href="/installer-studio">Installer Studio (v0.10.0 Flagship) &rarr;</a>
            <a class="btn btn-outline" href="/editions">Suite Editions &amp; Free Community &rarr;</a>
          </div>
          ${me()}
        </div>
        <figure class="hero-box-showcase">
          <button
            type="button"
            class="shot-preview-btn"
            data-open-dialog="${k.dialogId}"
            aria-haspopup="dialog"
            aria-label="Open full-size 1200 by 960 box view: ${k.title}"
            style="border-bottom: 0;"
          >
            <img
              src="${Wr}"
              width="1200"
              height="960"
              alt="${k.alt}"
            />
            <span class="shot-zoom-pill">Full 1200&times;960 Box</span>
          </button>
        </figure>
      </div>
      <dialog id="${k.dialogId}" class="shot-lightbox" aria-labelledby="${k.dialogId}-title">
        <div class="shot-lightbox-panel">
          <div class="shot-lightbox-header">
            <div>
              <span class="eyebrow" style="color: #fde68a; margin-bottom: 0.15rem;">${k.badge}</span>
              <h3 id="${k.dialogId}-title" class="shot-lightbox-title">${k.title}</h3>
            </div>
            <button type="button" class="shot-lightbox-close" data-close-dialog aria-label="Close full-size screenshot dialog">
              Close (Esc)
            </button>
          </div>
          <div class="shot-lightbox-stage">
            <img src="${k.imgUrl}" alt="${k.alt}" loading="lazy" />
          </div>
          <div class="shot-lightbox-caption">
            ${k.detailHtml}
          </div>
        </div>
      </dialog>
    </section>

    <section aria-labelledby="box-shelf-heading">
      <span class="eyebrow">Complete 8-Product Lineup • Symmetrical 4&times;2 Product Quick Cards</span>
      <h2 id="box-shelf-heading" style="margin-top: 0.25rem;">Explore All Eight RaggieSoft Studio Products</h2>

      <!-- Balanced 4x2 (Desktop) / 2x4 (Tablet) / 1x8 (Mobile) Quick Product Cards -->
      <div class="grid-4x2">
        ${Yr.map(M).join(`
`)}
      </div>
    </section>

    <section id="v0100-convertible-ui" aria-labelledby="home-v0100-tour-heading">
      <span class="eyebrow">New in v0.10.0 • Live Convertible Commercial UI &amp; 11 Multi-DPI .ico Assets (Click Any Image for 1:1 View)</span>
      <h2 id="home-v0100-tour-heading" style="margin-top: 0.25rem;">Tour the v0.10.0 Convertible UI Shell &amp; Custom Windows 11 Icon Suite</h2>
      <p>
        Switch live—per tool or across the entire RaggieSoft Studio suite with zero restart—between
        <strong>Workstation Classic</strong> (owner-drawn Menu Bar + multi-DPI vector toolbar),
        <strong>Fluent Compact (<code>Ctrl+P</code> Quick Jump)</strong>, and
        <strong>Tabbed Ribbon (<code>42px</code> Compact / <code>76px</code> Expanded)</strong>, paired with 11 bespoke
        <code>16px</code>&ndash;<code>256px</code> 32-bit ARGB application and Explorer document icons:
      </p>
      <div class="shot-grid">
        ${fo.map(M).join(`
`)}
      </div>
    </section>

    <section aria-labelledby="pipeline-heading">
      <span class="eyebrow">How All Eight Tools Fit Together • Two Symmetrical 4-Stage Workflows</span>
      <h2 id="pipeline-heading" style="margin-top: 0.25rem;">End-to-End Enterprise Compliance &amp; Software Publishing Lifecycle</h2>
      <div class="pipeline-grid">
        <div class="pipeline-step">
          <span class="pipeline-num">1 • Installer Studio</span>
          <h3>Package &amp; Dual-Sign</h3>
          <p style="margin-bottom: 0;">
            Our <code>v0.9.3</code> C++20 flagship compiles native <code>x64</code> &amp; <code>ARM64</code> <code>.msi</code>
            databases, 11-style <code>SetupWizard.exe</code> installers, Unified Suites, Add-Ons, and VPAT 2.5 reports.
          </p>
        </div>
        <div class="pipeline-step">
          <span class="pipeline-num">2 • Accessibility Studio</span>
          <h3>Audit &amp; Refactor</h3>
          <p style="margin-bottom: 0;">
            Verify HTML5, WAI-ARIA, CSS contrast, and <code>.vtt</code> captions in our <code>.NET 11</code> IDE &amp; CI/CD
            OASIS SARIF 2.1.0 scanner.
          </p>
        </div>
        <div class="pipeline-step">
          <span class="pipeline-num">3 • Training Studio</span>
          <h3>Resilient SCORM</h3>
          <p style="margin-bottom: 0;">
            Compile <code>.rstp</code> + Markdown into <code>&lt;50 KB</code> proxy-proof SCORM 1.2 &amp; 2004 compliance courses
            with offline queues &amp; Auto-VPAT.
          </p>
        </div>
        <div class="pipeline-step">
          <span class="pipeline-num">4 • Help Studio</span>
          <h3>Native <code>F1</code> &amp; <code>.CHM</code> Import</h3>
          <p style="margin-bottom: 0;">
            Migrate legacy HTML Help Workshop (<code>.hhp</code>/<code>.chm</code>) projects into modular <code>.rshm</code>
            packs or standalone C++20 <code>F1</code> clients.
          </p>
        </div>
        <div class="pipeline-step">
          <span class="pipeline-num">5 • Document Studio</span>
          <h3>Tagged <code>PDF/UA-1</code></h3>
          <p style="margin-bottom: 0;">
            Compile plain-text <code>.rsdp</code> handbooks, policies, and ADA Title II / Section 508 forms without manual
            Acrobat tag-tree repair.
          </p>
        </div>
        <div class="pipeline-step">
          <span class="pipeline-num">6 • Localization Studio</span>
          <h3>Safe Translation</h3>
          <p style="margin-bottom: 0;">
            Translate <code>.RESX</code>, <code>XLIFF</code>, <code>.rsip</code>, and <code>.vtt</code> captions while locking
            <code>{0}</code> tokens, <code>&amp;</code> mnemonics, and <code>&le;25 CPS</code> speed.
          </p>
        </div>
        <div class="pipeline-step">
          <span class="pipeline-num">7 • Launcher Studio</span>
          <h3>Branded App Hubs</h3>
          <p style="margin-bottom: 0;">
            Deliver ongoing <code>SHA-256</code> + Authenticode-verified updates from any static HTTPS host or CDN without
            store gatekeepers.
          </p>
        </div>
        <div class="pipeline-step">
          <span class="pipeline-num">8 • Showcase Studio</span>
          <h3>Collector Editions</h3>
          <p style="margin-bottom: 0;">
            Present USB/ISO collector editions in 1990s painted <code>.BMP</code> menus with UIA safeguards or modern Windows 11
            <code>FluentMica</code>.
          </p>
        </div>
      </div>
    </section>

    <section aria-labelledby="lab-v060-heading">
      <span class="eyebrow">Shipped in v0.6.0&ndash;v0.9.3 • Real Native Win32 C++20 Captures (Click for 1:1 View)</span>
      <h2 id="lab-v060-heading" style="margin-top: 0.25rem;">Unified Dual-Bar Suites, %TEMP% Self-Extractors, True Dark AeroWizards &amp; Dual Dialog Stages</h2>
      <p>
        Shipping today in <strong>Installer Studio <code>v0.9.3</code></strong> and <strong>RaggieSoft Studio Suite <code>v0.9.3</code></strong>:
        multi-product <code>.rsis</code> Suites with <strong>zero-reset monotonic Overall + Component dual progress bars</strong> and
        100% Cancel LIFO rollback, compact <code>LZMS</code> self-extractors (<code>_ISDEL.EXE</code>-aware <code>%TEMP%</code> wrappers +
        standalone <code>rswsfx.exe</code>), Dual WYSIWYG Dialog Designers, and Suite-wide
        <a href="/raggiescript"><strong><code>RaggieScript</code> (<code>.rssc</code>)</strong></a>!
      </p>
      <div class="shot-grid">
        ${ea.map(M).join(`
`)}
      </div>
    </section>

    <section aria-labelledby="upcoming-mockups-heading">
      <span class="eyebrow">Early Design Previews • Click Any Mockup for Full-Size 1280&times;800 Inspection</span>
      <h2 id="upcoming-mockups-heading" style="margin-top: 0.25rem;">Preview Upcoming Showcase Studio &amp; Launcher Studio Concepts</h2>
      <div class="shot-grid">
        ${M(oe.showcase90s)}
        ${M(oe.showcaseModern)}
        ${M(oe.launcherIde)}
      </div>
    </section>

    <section class="calc-panel" aria-labelledby="shared-dna-heading">
      <span class="eyebrow">Shared RaggieSoft Studio Engineering Standards</span>
      <h2 id="shared-dna-heading" style="margin-top: 0.25rem;">Seven Non-Negotiable Commitments Across All Studio Tools</h2>
      <div class="table-wrap" style="margin-bottom: 0;">
        <table>
          <caption>Shared Architectural Standards Across the RaggieSoft Studio Suite</caption>
          <thead>
            <tr>
              <th scope="col">Engineering Pillar</th>
              <th scope="col">Suite-Wide Implementation</th>
              <th scope="col">Developer &amp; Customer Benefit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Switchable Studio UI Shell</th>
              <td>Live-switchable <strong>Workstation Classic</strong>, <strong>Fluent Compact (<code>Ctrl+P</code>)</strong>, and <strong>Tabbed Ribbon (<code>42px</code>/<code>76px</code>)</strong> + <code>F11</code> Focus Mode via <code>RaggieSoftStudioShell.hpp</code> (<a href="https://raggiesoft.dev/ui-shell">Live Showcase on raggiesoft.dev/ui-shell &rarr;</a>)</td>
              <td>Every developer chooses classic menus + icon toolbars, a ultra-slim command bar, or categorized ribbons—synchronized instantly across open Studio tools via <code>ui-preferences.json</code>.</td>
            </tr>
            <tr>
              <th scope="row">Plain-Text Diffable Projects</th>
              <td>Comment-preserving <code>.rsip</code> (Installer), <code>.a11yproj</code> (Accessibility), <code>.rstp</code> (Training), <code>.rshp</code> (Help), <code>.rsdp</code> (Document), <code>.rsloc</code> (Localization), <code>.rslp</code> (Launcher), and <code>.rssp</code> (Showcase)</td>
              <td>Clean Git pull-request diffs, zero opaque binary lock-in, and deterministic AI coding-agent authoring.</td>
            </tr>
            <tr>
              <th scope="row">WCAG 2.2 AA &amp; Auto-VPAT 2.5</th>
              <td>Compile-time accessibility gates, <code>&ge; 4.5:1</code> Dark/Light contrast, <code>forced-colors</code> / <code>SPI_GETHIGHCONTRAST</code> overrides, and HTML5 VPAT 2.5 generation</td>
              <td>Every developer IDE and every exported installer, SCORM course, help manual, PDF, and launcher passes accessibility procurement out of the box.</td>
            </tr>
            <tr>
              <th scope="row">Native <code>x64</code> &amp; <code>ARM64</code> Silicon</th>
              <td>First-class Windows 11 <code>x64</code> and native <code>ARM64</code> binaries (.NET 11 &amp; static <code>/MT</code> C++20) paired with <code>IsWow64Process2</code> universal launchers</td>
              <td>Instant cold startup on both Intel/AMD workstations and Snapdragon Windows on ARM laptops without emulation penalties.</td>
            </tr>
            <tr>
              <th scope="row">Unified Offline <code>F1</code> Help</th>
              <td>Modular <code>.rshm.json</code> HTML5 manuals &amp; legacy <code>.hhp</code>/<code>.chm</code> migration rendered in <code>&lt; 5ms</code> by zero-dependency <code>RaggieSoftHelp.exe</code></td>
              <td>Press <code>F1</code> anywhere—even on air-gapped networks or UNC shares where legacy <code>.CHM</code> files fail.</td>
            </tr>
            <tr>
              <th scope="row">Public Trust Signing</th>
              <td>Dual-Layer Microsoft Azure Artifact Signing + RFC 3161 SHA-256 timestamps + <code>bcrypt.dll</code> digest checks</td>
              <td>Cryptographic tamper protection across inner payloads, outer bootstrappers, and static-CDN catalog updates.</td>
            </tr>
            <tr>
              <th scope="row">Zero Telemetry &amp; 4-Tier Suite Symmetry</th>
              <td>All 8 tools &amp; All-Access Suite bundles share <a href="/installer-studio/editions"><code>Community == Architect</code></a>, <code>Essentials</code>, <code>Developer</code> (with <strong><code>RaggieScript</code></strong> across all 8 tools!), and <code>Architect</code></td>
              <td>Hobbyists, students, educators, and OSS maintainers get the full 8-tool <strong>RaggieSoft Studio Community Suite</strong> free with zero watermarks, while commercial teams scale cleanly.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `}function Ce(e){return`
    <section class="calc-panel" aria-label="${e.productName} Four-Edition Lineup and Roadmap Status">
      <span class="eyebrow">Suite-Wide 4-Edition Symmetry • ${e.statusNote}</span>
      <h2 style="margin-top: 0.25rem;">${e.productName} — Four Named Editions (<code>Community == Architect</code>)</h2>
      <p style="margin-top: 0;">
        Available standalone or bundled inside the 8-tool <strong>All-Access RaggieSoft Studio Suite</strong>—including the free
        <strong>RaggieSoft Studio Community Edition Suite</strong> for hobbyists, students, educators, and open-source authors.
      </p>
      <div class="pipeline-grid" style="margin-bottom: 1rem;">
        <article class="pipeline-step">
          <span class="pipeline-num">Free • Hobbyist, EDU &amp; OSS</span>
          <h3>Community Edition</h3>
          <p style="margin-bottom: 0;"><strong>100% technical parity with Architect Edition</strong>, zero watermarks, and full publisher ownership.</p>
        </article>
        <article class="pipeline-step">
          <span class="pipeline-num">Commercial Tier 1 • 1 Seat</span>
          <h3>Essentials Edition</h3>
          <p style="margin-bottom: 0;">${e.essentialsSummary}</p>
        </article>
        <article class="pipeline-step">
          <span class="pipeline-num">Commercial Tier 2 • + CI/CD</span>
          <h3>Developer Edition</h3>
          <p style="margin-bottom: 0;">${e.developerSummary}</p>
        </article>
        <article class="pipeline-step">
          <span class="pipeline-num">Commercial Tier 3 • Enterprise</span>
          <h3>Architect Edition</h3>
          <p style="margin-bottom: 0;">${e.architectSummary}</p>
        </article>
      </div>
      <div class="btn-row" style="margin-top: 0.5rem;">
        <a class="btn btn-primary" href="/editions">Compare All 8 Products &amp; Suite Bundles &rarr;</a>
        <a class="btn btn-outline" href="/raggiescript">Explore RaggieScript (.rssc) Profile &rarr;</a>
      </div>
    </section>
  `}function Jr(){return`
    <section class="hero" aria-labelledby="suite-editions-title">
      <span class="eyebrow">All 8 Studio Products + All-Access Suites • Community == 100% Architect Parity</span>
      <h1 id="suite-editions-title">RaggieSoft Studio Editions &amp; All-Access Suite Matrix</h1>
      <p class="lead">
        Every product in the <strong>8-tool RaggieSoft Studio lineup</strong>—<em>Installer</em>, <em>Showcase</em>,
        <em>Launcher</em>, <em>Help</em>, <em>Training</em>, <em>Document</em>, <em>Localization</em>, and
        <em>Accessibility Studio</em>—adopts the exact same four named editions (<strong>Community</strong>,
        <strong>Essentials</strong>, <strong>Developer</strong>, and <strong>Architect</strong>), available individually or as a
        unified <strong>All-Access RaggieSoft Studio Suite</strong> license—explicitly including our free
        <strong>RaggieSoft Studio Community Edition Suite</strong>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/download">Suite Download Center (v0.9.3 &amp; Tools)</a>
        <a class="btn btn-outline" href="/download/previous-versions">Previous Versions (v0.5.0&ndash;v0.9.3)</a>
        <a class="btn btn-outline" href="/installer-studio/editions">Detailed 26-Row Installer Matrix &rarr;</a>
        <a class="btn btn-outline" href="/raggiescript">Explore RaggieScript (.rssc) &rarr;</a>
      </div>
      ${me()}
    </section>

    <section class="lms-sandbox" aria-labelledby="edition-recommender-heading" x-data="{ orgType: 'indie', toolScope: 'suite' }">
      <span class="eyebrow">Interactive Licensing Advisor • Zero-Account Evaluation</span>
      <h2 id="edition-recommender-heading" style="margin-top: 0.25rem;">Which Edition or All-Access Suite Fits Your Workflow?</h2>
      <div class="calc-controls" style="margin-top: 0.85rem;">
        <div class="field-group">
          <label for="rec-org">1. Who is building and shipping?</label>
          <select id="rec-org" x-model="orgType" style="border-radius: 0.5rem; border: 1px solid var(--border); background: var(--bg); color: var(--text);">
            <option value="indie">Hobbyist, Student, Educator, Non-Profit, OSS, or Micro-Indie</option>
            <option value="solo_isv">Commercial Solo ISV / Desktop App Publisher (Guided No-Code)</option>
            <option value="team_ci">Commercial Engineering Team (RaggieScript + Headless CI/CD)</option>
            <option value="enterprise">Enterprise, Government / Section 508, or Multi-Product Suite Publisher</option>
          </select>
        </div>
        <div class="field-group">
          <label for="rec-scope">2. How many Studio tools do you need?</label>
          <select id="rec-scope" x-model="toolScope" style="border-radius: 0.5rem; border: 1px solid var(--border); background: var(--bg); color: var(--text);">
            <option value="suite">2+ Tools (Packaging + Help + A11y + Showcase / Full 8-Tool Suite)</option>
            <option value="single">Just 1 Standalone Tool (e.g., Installer Studio or Training Studio)</option>
            <option value="sfx_only">Only Basic Folder / .ZIP Self-Extractors (%TEMP% Wrapper)</option>
          </select>
        </div>
      </div>

      <div class="lms-sim-card" aria-live="polite">
        <div x-show="toolScope === 'sfx_only'">
          <span class="release-badge">Recommended: Standalone Self-Extractor Utility (rswsfx.exe)</span>
          <h3>Standalone RaggieSoft Self-Extractor (<code>rswsfx.exe</code> — Shipped in <code>v0.9.3</code>)</h3>
          <p style="margin-bottom: 0;">
            If you only need to wrap a folder or <code>.zip</code> into a signed <code>LZMS</code> single-file <code>.exe</code>
            (including silent extraction to <code>%TEMP%</code>, launching an inner setup, waiting on child cleanup helpers like
            <code>_ISDEL.EXE</code>, and scrubbing <code>%TEMP%</code> afterward), our standalone <strong>Self-Extractor</strong>
            desktop &amp; CLI utility (<code>rswsfx.exe --pack</code>) handles the job without needing a full MSI authoring IDE—and
            is also bundled inside every edition of Installer Studio!
          </p>
        </div>
        <div x-show="toolScope !== 'sfx_only' && orgType === 'indie'" style="display: none;">
          <span class="release-badge">Recommended: Free Community Edition (100% Architect Parity)</span>
          <h3 x-text="toolScope === 'suite' ? 'RaggieSoft Studio Community Edition Suite (All 8 Tools — Free)' : 'Standalone Community Edition (100% Architect Parity — Free)'">RaggieSoft Studio Community Edition Suite</h3>
          <p style="margin-bottom: 0;">
            Unlocks <strong>100% of Architect Edition</strong> across all 8 Studio tools—including <code>RaggieScript</code>
            (<code>.rssc</code>), Showcase Studio bespoke <code>_support\\</code> canvas installers, <code>.rsis</code> Dual-Bar
            Suites, <code>.MSP</code> binary-delta patches, and automated HTML5 VPAT 2.5 exports—with <strong>zero watermarks</strong>!
          </p>
        </div>
        <div x-show="toolScope !== 'sfx_only' && orgType === 'solo_isv'" style="display: none;">
          <span class="release-badge">Recommended: Commercial Tier 1 — Essentials</span>
          <h3 x-text="toolScope === 'suite' ? 'All-Access RaggieSoft Studio Essentials Suite' : 'Standalone Product — Essentials Edition'">All-Access RaggieSoft Studio Essentials Suite</h3>
          <p style="margin-bottom: 0;">
            Built for 1-workstation guided commercial shipping: native <code>x64</code> &amp; <code>ARM64</code> <code>.MSI</code> +
            <code>Setup.exe</code>, <code>sfx</code> self-extractors, <code>.MSM</code> Merge Module consumption, Major Upgrades,
            WCAG 2.2 AA runtime UI, and full Authenticode / Azure Artifact Signing.
          </p>
        </div>
        <div x-show="toolScope !== 'sfx_only' && orgType === 'team_ci'" style="display: none;">
          <span class="release-badge">Recommended: Commercial Tier 2 — Developer</span>
          <h3 x-text="toolScope === 'suite' ? 'All-Access RaggieSoft Studio Developer Suite' : 'Standalone Product — Developer Edition'">All-Access RaggieSoft Studio Developer Suite</h3>
          <p style="margin-bottom: 0;">
            Unlocks <strong><code>RaggieScript</code> (<code>.rssc</code>)</strong> across your tools, <code>.MSM</code> Merge Module
            creation, custom C++ &amp; <code>MSI.DLL</code> dialog designers, legacy <code>.CHM</code> / VB6 <code>.vbp</code> /
            <code>.slnx</code> importers, <code>msiprism.exe</code>, SARIF 2.1.0 gates, and headless GitHub Actions / Azure DevOps build agents.
          </p>
        </div>
        <div x-show="toolScope !== 'sfx_only' && orgType === 'enterprise'" style="display: none;">
          <span class="release-badge">Recommended: Commercial Tier 3 — Architect</span>
          <h3 x-text="toolScope === 'suite' ? 'All-Access RaggieSoft Studio Architect Suite (Complete 8-Tool Flagship)' : 'Standalone Product — Architect Edition'">All-Access RaggieSoft Studio Architect Suite</h3>
          <p style="margin-bottom: 0;">
            Unlocks <strong>Unified Multi-Product <code>.rsis</code> Suites</strong> (monotonic Dual-Bar progress + dynamic
            <code>ARPSYSTEMCOMPONENT</code> adoption), <strong>Showcase Studio bespoke <code>_support\\</code> canvas installers</strong>,
            <code>.MSP</code> binary-delta patches, federated cross-product Help &amp; Translation Memory, and one-command
            <strong>HTML5 VPAT 2.5</strong> conformance reports across every tool.
          </p>
        </div>
      </div>
    </section>

    <section aria-labelledby="eight-tool-matrix-heading" x-data="{ suiteCat: 'all' }">
      <span class="eyebrow">Complete 8-Product × 4-Edition Master Table</span>
      <h2 id="eight-tool-matrix-heading" style="margin-top: 0.25rem;">How Community, Essentials, Developer &amp; Architect Map Across All 8 Tools</h2>
      <div class="btn-row" role="group" aria-label="Filter 8-tool edition matrix by discipline" style="margin-bottom: 1rem;">
        <button type="button" class="btn" :class="suiteCat === 'all' ? 'btn-primary' : 'btn-outline'" @click="suiteCat = 'all'">All 8 Studio Products</button>
        <button type="button" class="btn" :class="suiteCat === 'pkg' ? 'btn-primary' : 'btn-outline'" @click="suiteCat = 'pkg'">Packaging, Hubs &amp; Showcase (3)</button>
        <button type="button" class="btn" :class="suiteCat === 'docs' ? 'btn-primary' : 'btn-outline'" @click="suiteCat = 'docs'">Help, Docs, Localization, Training &amp; A11y (5)</button>
      </div>

      <div class="table-wrap">
        <table>
          <caption>Suite-Wide Edition Capabilities Across All 8 RaggieSoft Studio Tools (Community Permanently Equals Architect)</caption>
          <thead>
            <tr>
              <th scope="col">RaggieSoft Studio Product</th>
              <th scope="col">Essentials<br /><small>(Tier 1: Guided 1-Seat)</small></th>
              <th scope="col">Developer<br /><small>(Tier 2: RaggieScript &amp; CI/CD)</small></th>
              <th scope="col">Architect &amp; Community<br /><small>(Tier 3 / Free Community Parity)</small></th>
            </tr>
          </thead>
          <tbody>
            <tr x-show="suiteCat === 'all' || suiteCat === 'pkg'">
              <th scope="row"><a href="/installer-studio">1. Installer Studio</a><br /><small><code>.rsip</code> / <code>.rsis</code> • C++20</small></th>
              <td><code>.MSI</code> + <code>Setup.exe</code>, <code>sfx</code> + <code>rswsfx.exe</code>, consume <code>.MSM</code>, Major Upgrades, 11 Wizard Styles, Azure Signing</td>
              <td>+ Compile <code>.MSM</code>, <strong><code>RaggieScript</code></strong> (<code>installer.*</code>), Custom C++ &amp; SQL Dialogs, <code>.slnx</code>/VB6 <code>.vbp</code> importers, <code>msiprism</code>, CI/CD</td>
              <td>+ <strong>Unified <code>.rsis</code> Dual-Bar Suites</strong>, <code>.MSP</code> binary-delta patches &amp; <code>.MST</code>, Disk Spanning / <code>msiexec /a</code>, <code>.rswpak</code>, <strong>Auto-VPAT 2.5</strong></td>
            </tr>
            <tr x-show="suiteCat === 'all' || suiteCat === 'pkg'">
              <th scope="row"><a href="/showcase-studio">2. Showcase Studio</a><br /><small><code>.rssp</code> • C++20</small></th>
              <td>Visual 1990s <code>.BMP</code> &amp; <code>FluentMica</code> menus, declarative launch actions, 4-way focus matrix, High-Contrast fallback</td>
              <td>+ <strong><code>RaggieScript</code></strong> (<code>showcase.*</code> reactive menus, <code>msi.isInstalled</code> Install &harr; Launch states), custom templates, CI/CD</td>
              <td>+ <strong>Bespoke Full-Canvas Self-Extracting Installers</strong> (<code>_support\\</code> staging, <code>fs.*</code>, <code>reg.*</code>, <code>shortcut.*</code>, UAC manifest, rollback), Suite front-door, Kiosk Mode, <strong>Auto-VPAT 2.5</strong></td>
            </tr>
            <tr x-show="suiteCat === 'all' || suiteCat === 'pkg'">
              <th scope="row"><a href="/launcher-studio">3. Launcher Studio</a><br /><small><code>.rslp</code> • .NET 11</small></th>
              <td>Guided single-channel branded desktop app/media hub + static <code>catalog.json</code> + SHA-256 / Authenticode check</td>
              <td>+ <strong><code>RaggieScript</code></strong> (<code>launcher.*</code> pre-launch/GPU checks), <code>stable</code>/<code>beta</code> rings, delta updates, CI/CD</td>
              <td>+ Air-gapped Intranet / UNC mirror mode, enterprise GPO templates, multi-brand hubs, <strong>Auto-VPAT 2.5</strong></td>
            </tr>
            <tr x-show="suiteCat === 'all' || suiteCat === 'docs'">
              <th scope="row"><a href="/help-studio">4. Help Studio</a><br /><small><code>.rshp</code> + <code>.rssc</code> • Static /MT C++20</small></th>
              <td>Visual Markdown/HTML5 &rarr; <code>.rshm</code> module + standalone zero-dependency <code>Help.exe</code> + 3-column Reference Portal</td>
              <td>+ <strong>Legacy <code>.CHM</code> / WinHelp <code>.HLP</code>+<code>.CNT</code> Decompilers</strong>, <strong><code>RaggieScript</code></strong> (<code>use help;</code>), C++/C#/VB6 <code>F1</code> SDK, CI/CD</td>
              <td>+ <strong>Cross-Suite Federated Help Search</strong> (merging N product manuals), conditional OEM tags, <strong>Auto-VPAT 2.5</strong></td>
            </tr>
            <tr x-show="suiteCat === 'all' || suiteCat === 'docs'">
              <th scope="row"><a href="/training-studio">5. Training Studio</a><br /><small><code>.rstp</code> • .NET 11</small></th>
              <td>Visual <code>.rstp</code> + Markdown + <code>.vtt</code> &rarr; <code>&lt;50 KB</code> proxy-proof SCORM 1.2 &amp; 2004 <code>.zip</code></td>
              <td>+ <strong><code>RaggieScript</code></strong> (<code>training.*</code> ES2022 branching scenarios &amp; custom rubrics), Hostile LMS Simulator, CI/CD</td>
              <td>+ <strong><code>audit-scorm</code> Third-Party SCORM <code>.zip</code> Auditor</strong>, multi-course curricula, <strong>Auto-VPAT 2.5</strong></td>
            </tr>
            <tr x-show="suiteCat === 'all' || suiteCat === 'docs'">
              <th scope="row"><a href="/document-studio">6. Document Studio</a><br /><small><code>.rsdp</code> • .NET 11</small></th>
              <td>Visual <code>.rsdp</code> + Markdown &rarr; machine-verified ISO 14289-1 Tagged <code>PDF/UA-1</code> + accessible HTML5</td>
              <td>+ <strong>Accessible Fillable AcroForm Builder</strong>, <strong><code>RaggieScript</code></strong> (<code>document.*</code> JSON/CSV batch merge), CI/CD</td>
              <td>+ Full Matterhorn Protocol Certificate, <code>PDF/A-2a + PDF/UA-1</code> dual archival stamp, <strong>Auto-VPAT 2.5</strong></td>
            </tr>
            <tr x-show="suiteCat === 'all' || suiteCat === 'docs'">
              <th scope="row"><a href="/localization-studio">7. Localization Studio</a><br /><small><code>.rsloc</code> • .NET 11</small></th>
              <td>Side-by-side <code>.RESX</code>, <code>XLIFF 2.1</code>, <code>.rsip</code>, <code>.rstp</code> &amp; <code>.vtt</code> editor + locked placeholder tokens</td>
              <td>+ Automated Win32 <code>&amp;</code> mnemonic clash solver, <code>&le;22 CPS</code> caption gate, <strong><code>RaggieScript</code></strong> (<code>localization.*</code>), CI/CD</td>
              <td>+ <strong>Cross-Suite Shared Translation Memory &amp; Glossary</strong> across apps/help/SCORM + Multilingual VPAT 2.5</td>
            </tr>
            <tr x-show="suiteCat === 'all' || suiteCat === 'docs'">
              <th scope="row"><a href="/accessibility-studio">8. Accessibility Studio</a><br /><small><code>.a11yproj</code> • .NET 11</small></th>
              <td>Desktop IDE (<code>AccessibilityStudio.exe</code>) single-project WCAG 2.2 AA source audit &amp; Monaco Guided Fix diffs</td>
              <td>+ <strong><code>RaggieScript</code></strong> (<code>a11y.*</code> custom org rules), headless <code>a11y-studio-cli</code> CI/CD gates &amp; SARIF 2.1.0</td>
              <td>+ <strong>Executive HTML5 VPAT 2.5 Generator</strong>, multi-repo portfolio rollups, &amp; Enterprise GPO MSI</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `}function en(){return`
    <section class="hero" aria-labelledby="rssc-hero-title">
      <span class="eyebrow">RaggieScript v1.3 (.rssc) • 31 Namespaces, defer, ?., Built-In Test Runner, StoreScript &amp; Two-Way .NET Host SDK</span>
      <h1 id="rssc-hero-title">One Clean Curly-Brace Language Across All Eight Studio Tools &amp; Consumer Apps.</h1>
      <p class="lead">
        <strong><code>RaggieScript</code> v1.3 (<code>.rssc</code>)</strong> combines familiar C# / TypeScript curly-brace syntax
        (<code>struct</code>, <code>enum</code>, <code>match</code>, first-class <code>=&gt;</code> closures, <code>defer</code> LIFO
        cleanup, <code>?.</code> optional chaining, built-in <code>test "..."</code> suites, and gradual static type inference
        <code>RSW701</code>&ndash;<code>RSW715</code>) with a compact static <code>/MT</code> C++20 <strong>Linear Stack Bytecode VM
        (<code>RSWBC2</code>)</strong>, a <strong>Per-Monitor V2 DPI Declarative In-Window Win32 Wizard UI Engine</strong>, Reg-Free COM
        <code>.manifest</code> generation, <strong><code>StoreScript</code> (<code>use storescript;</code> for StoreTrainer)</strong>,
        <strong><code>Story Crossroads</code> (<code>use crossroads;</code>)</strong>, a <strong>two-way managed <code>.NET</code> Host SDK
        (<code>RaggieScript.Core</code> v1.3)</strong>, and a zero-<code>eval()</code> <code>ES2022</code> transpiler!
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="https://raggiescript.raggiesoft.dev">Open Full 17-Chapter Language Portal (raggiescript.raggiesoft.dev) &rarr;</a>
        <a class="btn btn-outline" href="#rssc-playground">Try 7-Profile Code Playground &darr;</a>
        <a class="btn btn-outline" href="https://raggiescript.raggiesoft.dev/storescript-and-crossroads.html">StoreScript &amp; Story Crossroads &rarr;</a>
        <a class="btn btn-outline" href="https://finsharp.raggiesoft.dev">Explore Sibling Fin# Portal (finsharp.raggiesoft.dev) &rarr;</a>
      </div>
    </section>

    <section id="rssc-playground" class="lms-sandbox" aria-labelledby="rssc-play-heading" x-data="{ profile: 'showcase' }">
      <span class="eyebrow">Interactive 7-Profile Language Explorer • Compile-Time Capability Sandbox</span>
      <h2 id="rssc-play-heading" style="margin-top: 0.25rem;">Inspect How <code>RaggieScript</code> Adapts Across Studio Hosts, StoreScript &amp; Standalone EXEs</h2>
      <div class="btn-row" role="tablist" aria-label="Select RaggieScript Host Profile" style="margin-bottom: 1rem;">
        <button type="button" class="btn" :class="profile === 'showcase' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(profile === 'showcase')" @click="profile = 'showcase'">1. Showcase _support\\ Canvas Installer</button>
        <button type="button" class="btn" :class="profile === 'installer' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(profile === 'installer')" @click="profile = 'installer'">2. Deferred-UAC + Reg-Free COM</button>
        <button type="button" class="btn" :class="profile === 'msisql' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(profile === 'msisql')" @click="profile = 'msisql'">3. Direct MSI SQL &amp; .MST Surgeon</button>
        <button type="button" class="btn" :class="profile === 'microapp' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(profile === 'microapp')" @click="profile = 'microapp'">4. Standalone Micro-App + FFI</button>
        <button type="button" class="btn" :class="profile === 'training' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(profile === 'training')" @click="profile = 'training'">5. Training SCORM Branching</button>
        <button type="button" class="btn" :class="profile === 'a11y' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(profile === 'a11y')" @click="profile = 'a11y'">6. Custom A11y &amp; Localization Gate</button>
        <button type="button" class="btn" :class="profile === 'storescript' ? 'btn-primary' : 'btn-outline'" role="tab" :aria-selected="String(profile === 'storescript')" @click="profile = 'storescript'">7. StoreScript &amp; Story Crossroads</button>
      </div>

      <div x-show="profile === 'showcase'">
        <p style="margin-top: 0;">
          <strong>Profile: <code>use showcase; use installer;</code> (Showcase Studio — Community &amp; Architect):</strong>
          Bundle payload files inside an embedded self-extracting <code>_support\\</code> staging directory, stamp your exact UAC
          manifest (<code>Uac.Deferred</code>, <code>Uac.AsInvoker</code>, <code>Uac.HighestAvailable</code>, or <code>Uac.RequireAdministrator</code>), and
          drive full file copy/extraction, Registry keys, and Start Menu shortcuts from a custom-painted <code>.BMP</code> or
          <code>FluentMica</code> canvas—with automatic rollback journaling!
        </p>
        <pre aria-label="RaggieScript Showcase Studio Bespoke Canvas Installer with _support Directory">use std;
use showcase;
use installer; // Unlocked in Showcase Studio Community &amp; Architect Editions

showcase "Starlight Collector's Box Set" {
  style:      CanvasStyle.RetroBmp95;       // Or CanvasStyle.FluentMica16x9
  uac:        Uac.Deferred;                 // Runs canvas un-elevated; prompts UAC only on Install!
  supportDir: "./_support";                 // Bundled into self-extracting EXE &amp; unpacked on demand
  autoPlay:   false;                        // Enforced false by WCAG 2.2 SC 1.4.2
}

let destDir: path = sys.programFiles / "Starlight" / "CollectorEdition";

on hotspot("BtnInstall").click {
  installer.runTransaction(productId: "{7C91E240-41B0-4F92-9A2E-88B12044E901}") {
    // Every fs.*, reg.*, and shortcut.* call auto-journals to .rsw-rollback.jnl!
    fs.copyTree(from: sys.supportDir / "CoreGame", to: destDir, progress: "MainProgressBar");
    fs.copy(from: sys.supportDir / "Soundtrack-Lossless.pak", to: destDir / "Audio" / "Soundtrack.pak");

    reg.writeString(Hive.HKLM, "Software\\Starlight\\CollectorEdition", "InstallPath", str(destDir));
    shortcut.create(ShortcutLocation.StartMenu, "Starlight Collector's Edition", destDir / "Starlight.exe");
    shortcut.create(ShortcutLocation.Desktop,   "Starlight Collector's Edition", destDir / "Starlight.exe");
  }
  showcase.setHotspotLabel("BtnInstall", "&amp;Launch Collector's Edition");
}</pre>
      </div>

      <div x-show="profile === 'installer'" style="display: none;">
        <p style="margin-top: 0;">
          <strong>Profile: <code>use installer;</code> (Commit-Time Deferred UAC + Restart Manager + Build-Time <code>compile.json</code>):</strong>
          Because <code>RSW701</code> statically guarantees <code>wizard { ... }</code> cannot mutate the PC, setting
          <code>uac: Uac.Deferred</code> keeps the PE manifest at <code>asInvoker</code>—running the entire wizard un-elevated and
          spawning <code>--elevated-rssc-worker</code> right when the user clicks <strong>Install</strong> (just like
          <code>MsiSetExternalUIRecord</code> installers!).
        </p>
        <pre aria-label="RaggieScript Zero-MSI Native Installer with Deferred UAC and Restart Manager">use std;
use installer;

package "Sample Studio Workbench" {
  id:      "{9B4E20A1-7C93-4D62-9B44-524147474950}";
  version: v"1.2.0";
  scope:   Scope.Machine;
  uac:     Uac.Deferred;           // Zero upfront UAC! Elevates Commit worker on &amp;Install
  style:   WizardStyle.FluentMica;
}

const buildMeta = compile.json("build-manifest.json"); // Harvested straight into RSWBC1 bytecode!
param installDir: path = sys.programFiles / "Sample Studio" / "Workbench";
feature "core" { title: "Core Workbench"; inCompact: true; required: true; }
payload AppBins { from "..\\publish\\win-\${arch}\\*" -&gt; installDir; }

wizard {
  step Welcome     { ui.welcome("Welcome to Sample Studio Workbench (\${buildMeta.channel})"); }
  step Destination { ui.folderPicker(label: "&amp;Destination folder:", bind: ref installDir); }
  step Ready       { ui.readySummary(installButton: "&amp;Install"); }
}

install {
  let locks = proc.getLockingProcesses([installDir / "Workbench.exe"]);
  if (len(locks) &gt; 0) { proc.restartManagerShutdown([installDir / "Workbench.exe"]); }
  fs.extract(AppBins);
  reg.writeString(Hive.HKLM, r"SoftwareSampleStudioWorkbench", "Version", "1.2.0");
  shortcut.create(ShortcutLocation.StartMenu, "Sample Studio Workbench", installDir / "Workbench.exe");
}</pre>
      </div>

      <div x-show="profile === 'msisql'" style="display: none;">
        <p style="margin-top: 0;">
          <strong>Profile: <code>msi.*</code> Direct Relational SQL &amp; External-UI Engine:</strong>
          Want full scriptable control over Windows Installer <code>.msi</code>, <code>.msm</code>, and <code>.mst</code> files?
          Query or mutate any MSI SQL table directly (<code>CREATE TABLE</code>, <code>SELECT</code>, <code>INSERT</code>,
          <code>UPDATE</code>, <code>DELETE</code>), edit <code>SummaryInformation</code> &amp; <code>Binary</code> streams, emit
          <code>.mst</code> GPO transforms, or drive <code>msi.install</code> / <code>msi.repair</code> through live
          <code>MsiSetExternalUIRecord</code> progress!
        </p>
        <pre aria-label="RaggieScript Direct MSI Relational SQL Table Surgeon">use installer;

// Create or open any .msi database and execute parameterized MSI SQL DDL &amp; DML directly!
msi.createDatabase("Baseline.msi");
msi.execSql("Baseline.msi", "CREATE TABLE &#96;Property&#96; (&#96;Property&#96; CHAR(72) NOT NULL, &#96;Value&#96; CHAR(0) LOCALIZABLE PRIMARY KEY &#96;Property&#96;)");
msi.setProperty("Baseline.msi", "Manufacturer", "RaggieSoft");
msi.setSummary("Baseline.msi", 7 /* PID_TEMPLATE */, "x64;1033");

fs.copy("Baseline.msi", "EnterpriseCustomized.msi");
msi.setProperty("EnterpriseCustomized.msi", "DISABLE_TELEMETRY", "1");
msi.generateTransform("Baseline.msi", "EnterpriseCustomized.msi", "EnterprisePolicy.mst");

let props = msi.query("EnterpriseCustomized.msi", "SELECT &#96;Property&#96;, &#96;Value&#96; FROM &#96;Property&#96;");</pre>
      </div>

      <div x-show="profile === 'microapp'" style="display: none;">
        <p style="margin-top: 0;">
          <strong>Profile: <code>app "..."</code> (Standalone <code>raggiescript.exe pack-exe</code> + 64-Bit <code>ffi.call</code>):</strong>
          Build single-file zero-dependency native Windows diagnostic utilities, config patchers, and <code>_support\\</code>
          helpers with direct 64-bit native DLL FFI (<code>ffi.call</code>) across <code>x64</code> and <code>ARM64</code>.
        </p>
        <pre aria-label="RaggieScript Standalone General-Purpose Windows Utility">// Compile into a single portable .exe: raggiescript.exe pack-exe diag.rssc AudioDiag.exe --support-dir=./_support
app "Audio Endpoint Diagnostic Utility" {
  version:    1.0.0;
  publisher:  "RaggieSoft";
  uac:        Uac.AsInvoker;
  supportDir: "./_support";
}

param cfgPath: path = sys.localAppData / "SampleStudio" / "audio-settings.json";
let currentPid = ffi.call("kernel32.dll", "GetCurrentProcessId", "uint", []);

if (!fs.exists(cfgPath)) {
  fs.writeJson(cfgPath, { sampleRateHz: 48000, arch: sys.arch(), telemetry: false });
}
const digest = crypto.sha256File(cfgPath);
ui.taskDialog(
  title: "Audio Endpoint Diagnostic Utility",
  heading: "Audio Configuration Verified (\${sys.arch()} • PID \${currentPid})",
  body: "Active profile path:\\n\${cfgPath}",
  detailsTitle: "Cryptographic &amp; OS details",
  detailsBody: "SHA-256: \${digest}\\nKernel Version: \${sys.osVersion()} (Build \${sys.osBuild()})"
);</pre>
      </div>

      <div x-show="profile === 'training'" style="display: none;">
        <p style="margin-top: 0;">
          <strong>Profile: <code>use training;</code> (Training Studio — Sandboxed ES2022 Target, Zero Filesystem/Network Access):</strong>
          Author deterministic branching scenarios and weighted quiz rubrics that transpile into clean, <code>eval()</code>-free
          ES2022 inside <code>&lt;50 KB</code> SCORM 1.2 &amp; SCORM 2004 packages.
        </p>
        <pre aria-label="RaggieScript Training Studio SCORM Branching Rubric">use training; // Filesystem, Registry &amp; Process namespaces forbidden at compile time!

scenario "CaptionComplianceCheck" {
  on answer(questionId: "Q3_ReadingSpeed", choice: selected) {
    if (selected == "Over30Cps") {
      course.routeRemediation(slideId: "Slide04_CaptionPacing");
      course.announcePolite("Reviewing WCAG caption reading-speed guidance before retry.");
    } else {
      course.awardPoints(points: 25, objectiveId: "OBJ_WCAG_CAPTIONS");
    }
  }
}</pre>
      </div>

      <div x-show="profile === 'a11y'" style="display: none;">
        <p style="margin-top: 0;">
          <strong>Profile: <code>use a11y; use localization;</code> (Accessibility &amp; Localization Studio CI/CD Rules):</strong>
          Enforce organization-specific design tokens, ARIA landmarks, and localized caption constraints emitting OASIS SARIF 2.1.0.
        </p>
        <pre aria-label="RaggieScript Custom Accessibility and Localization Lint Rule">use a11y;
use localization;

rule "ORG-A11Y-014: Brand Dialog Buttons Must Preserve Keyboard Accelerators" {
  severity: Severity.Error;
  on localizedString(src, target, locale) {
    if (localization.findMnemonic(src) != "" &amp;&amp; localization.findMnemonic(target) == "") {
      a11y.reportViolation("ORG-A11Y-014", locale, "Missing '&amp;' keyboard accelerator in locale " + locale);
    }
  }
}</pre>
      </div>

      <div x-show="profile === 'storescript'" style="display: none;">
        <p style="margin-top: 0;">
          <strong>Profile: <code>use storescript;</code> &amp; <code>use crossroads;</code> (Consumer Sandboxes — StoreTrainer &amp; Story Crossroads):</strong>
          <code>StoreScript</code> runs 100% in memory on an explicit player save-file buffer (<code>RSW702</code> blocks <code>fs.*</code>,
          <code>reg.*</code>, <code>proc.*</code>, &amp; <code>net.*</code>!), providing automatic save snapshots, <code>"??"</code> wildcard
          signature scanning, clamped little-endian integer/float writes, and IEEE CRC-32 checksum recalculation!
        </p>
        <pre aria-label="RaggieScript StoreScript Save-File Trainer Sandbox">use storescript; // Zero raw OS filesystem, registry, process, or network calls allowed (RSW702)!

const meta = storescript.profile("cedar-run-tactics", "Cedar Run Tactics — Campaign Save Utility", "*.sav");

fn applyCreditsBoost(requestedCredits: int) : map {
  const backupId = storescript.backupSave("pre-credits-boost");
  defer { log("StoreScript session finished (snapshot=\${backupId})"); }

  const tagOffset = storescript.findPatternHex("43 52 45 44 ?? ??"); // "CRED" + 2-byte version wildcard
  if (tagOffset &lt; 0) { return { ok: false }; }

  storescript.writeI32LE(tagOffset + 6, math.clamp(requestedCredits, 0, 999999), min: 0, max: 999999);
  const crc = storescript.crc32Range(4, storescript.size() - 4);
  storescript.writeU32LE(0, crc);
  return { ok: true, backupId: backupId, crc32: crc };
}</pre>
      </div>
    </section>

    <section aria-labelledby="rssc-stdlib-heading" x-data="{ nsFilter: '' }">
      <span class="eyebrow">Shipped Static /MT C++20 &amp; .NET 11 Standard Library • 31 Built-In Win32, Studio &amp; Consumer Namespaces</span>
      <h2 id="rssc-stdlib-heading" style="margin-top: 0.25rem;">Complete <code>RaggieScript v1.3</code> Standard Library &amp; <code>raggiescript.exe</code> CLI Reference</h2>
      <p>
        Compiled directly into <code>raggiescript.exe</code>, <code>instbuild.exe</code>, <code>SetupWizard.exe</code>, and
        <code>RaggieSoft.RaggieScript.Core</code> across Windows 11 <code>x64</code>, <code>ARM64</code>, <code>.NET</code>, and
        <code>ES2022</code>—with compile-time <code>RSW701</code> phase isolation, <code>RSW702</code> capability sandboxing,
        <code>defer</code> LIFO cleanup, <code>?.</code> optional chaining, and atomic <code>.rsw-rollback.jnl</code> undo journaling!
      </p>
      <div class="field-group" style="max-width: 28rem; margin-bottom: 1rem;">
        <label for="rssc-ns-search">Filter namespaces or capabilities (e.g., <code>storescript</code>, <code>com</code>, <code>test</code>, <code>7z</code>, <code>crossroads</code>):</label>
        <input id="rssc-ns-search" type="search" x-model="nsFilter" placeholder="Filter 31 namespaces &amp; CLI subcommands..." style="border-radius: 0.5rem; border: 1px solid var(--border); background: var(--bg); color: var(--text); padding: 0.5rem 0.75rem;" />
      </div>
      <div class="table-wrap">
        <table>
          <caption>RaggieScript v1.3 31-Namespace Standard Library &amp; CLI Subcommands</caption>
          <thead>
            <tr>
              <th scope="col">Namespace / CLI</th>
              <th scope="col">Key Methods &amp; Primitives</th>
              <th scope="col">Architectural Advantage</th>
            </tr>
          </thead>
          <tbody>
            <tr x-show="!nsFilter || 'raggiescript cli check test json compile disasm run fmt lsp transpile-es2022 pack-exe support'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>raggiescript.exe</code></th>
              <td><code>check [--diagnostics=json]</code>, <strong><code>test [--json]</code></strong>, <code>compile</code> (<code>RSWBC2</code>), <code>disasm</code>, <code>fmt</code>, <code>lsp</code>, <code>transpile-es2022</code>, <code>run</code>, <code>pack-exe</code></td>
              <td>Gradual static binder (<code>RSW701</code>&ndash;<code>RSW715</code>), built-in unit test runner, formatter, JSON-RPC 2.0 LSP, &amp; zero-<code>eval()</code> ES2022!</td>
            </tr>
            <tr x-show="!nsFilter || 'sys time math map array defer optional chaining scorm stopwatch clamp lerp arch arm64 x64 prism osbuild osversion'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>sys.*</code>, <code>time.*</code>, <code>math.*</code>, <code>map.*</code>, <code>array.*</code></th>
              <td><code>sys.isEmulatedUnderPrism()</code>, <code>time.{nowUtc,stopwatchMs,formatScormDuration}</code>, <code>math.{clamp,lerp,round}</code>, <code>map.{keys,entries,merge}</code>, <code>array.{map,filter,reduce,find,sort,unique}</code></td>
              <td>Pierces ARM64 Prism via <code>IsWow64Process2</code> + SCORM 2004 ISO durations + functional collection pipelines!</td>
            </tr>
            <tr x-show="!nsFilter || 'com regfree manifest vb6 activex ocx font ttf otf sign cert authenticode thumbprint mutex port activesetup'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>com.*</code>, <code>font.*</code>, <code>sign.*</code>, <code>cert.*</code>, <code>mutex.*</code>, <code>activesetup.*</code></th>
              <td><code>com.{inspectTypeLib,generateRegFreeManifest}</code>, <code>font.{isInstalled,install}</code>, <code>sign.inspect</code>, <code>cert.importTrustedPublisher</code>, <code>mutex.{isHeld,waitRelease}</code>, <code>net.findFreePort</code>, <code>activesetup.register</code></td>
              <td>Zero-<code>HKCR</code> VB6/ActiveX Reg-Free COM Side-by-Side <code>.manifest</code> generation, zero-reboot fonts, &amp; <code>&lt;1ms</code> Wizard port/mutex probes!</td>
            </tr>
            <tr x-show="!nsFilter || 'fs extract copy copytree readjson writejson islocked fileversion ntfs'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>fs.*</code></th>
              <td><code>extract</code>, <code>copy</code>, <code>copyTree</code>, <code>isLocked</code>, <code>fileVersion</code>, <code>readJson</code>/<code>writeJson</code>, <code>setNtfsCompression</code></td>
              <td>Every mutating file operation backs up existing files to <code>.rswbak</code> for instant LIFO rollback!</td>
            </tr>
            <tr x-show="!nsFilter || 'reg registry wow32 native64 both hklm hkcu listsubkeys'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>reg.*</code></th>
              <td><code>exists</code>, <code>readString</code>, <code>readDword</code>, <code>listSubkeys</code>, <code>writeString</code>, <code>writeDword</code>, <code>deleteKeyTree</code></td>
              <td>Stateless <code>view: RegView.Native64 | Wow32 | Both</code> eliminates global 32/64-bit mode toggle bugs!</td>
            </tr>
            <tr x-show="!nsFilter || 'proc run elevated desktop token de-elevate explorer dll ffi restart manager rstrtmgr lock'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>proc.*</code> &amp; <code>ffi.*</code></th>
              <td><code>run(..., token: Token.Current | Elevated | Desktop)</code>, <code>getLockingProcesses</code>, <code>restartManagerShutdown</code>, <code>ffi.call</code></td>
              <td><code>Token.Desktop</code> Explorer de-elevation, Windows Restart Manager (<code>Rstrtmgr.dll</code>), &amp; 64-bit native DLL FFI!</td>
            </tr>
            <tr x-show="!nsFilter || 'msi sql query execsql createtable property summary stream transform mst externalui'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>msi.*</code> (SQL &amp; Runtime)</th>
              <td><code>createDatabase</code>, <code>query</code>, <code>execSql</code>, <code>getProperty</code>/<code>setProperty</code>, <code>setSummary</code>, <code>importStream</code>, <code>generateTransform</code>, <code>install</code>, <code>repair</code></td>
              <td>Direct relational MSI SQL table DDL/DML + <code>.mst</code> transforms + live <code>MsiSetExternalUIRecord</code> progress!</td>
            </tr>
            <tr x-show="!nsFilter || 'ui taskdialog commandlinks shield pickfolder progress deferred uac'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>ui.*</code>, <code>wizard.*</code> &amp; <code>Uac.Deferred</code></th>
              <td><code>ui.taskDialog</code> (Command Links, UAC shields, <code>detailsBody</code>, <code>verifyText</code>), <code>pickFolder</code>, <code>progress</code>, <code>wizard.back()</code>, <code>Uac.Deferred</code></td>
              <td>Runs <code>wizard { ... }</code> un-elevated (<code>asInvoker</code>) and spawns <code>--elevated-rssc-worker</code> only on Install!</td>
            </tr>
            <tr x-show="!nsFilter || 'prereq dotnet webview2 shortcut shell env appendpath arp svc task firewall acl ini xml json crypto archive 7z lzma zip cab tar zst iso wim rswpak net compile'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>archive.*</code>, <code>compile.*</code>, <code>prereq.*</code>, <code>env.*</code>, <code>arp.*</code>, <code>svc.*</code>, <code>net.*</code>, <code>crypto.*</code></th>
              <td><code>archive.{create,extract,create7z,extract7z,createLzma,extractLzma,createZip,createPak,createCab,createTar,createZst,createIso,createWim,list,verify}</code>, <code>compile.json</code>, <code>env.appendPath</code>, <code>crypto.verifyAuthenticode</code></td>
              <td>Zero-DLL Windows 11 multi-format archiving (<code>.7z</code>, <code>.zip</code>, <code>.rswpak</code>, <code>.cab</code>, <code>.tar.zst</code>, <code>.iso</code>, <code>.wim</code>) with Zip-Slip &amp; LIFO rollback protection!</td>
            </tr>
            <tr x-show="!nsFilter || 'storescript storetrainer save crc32 findpatternhex crossroads book reader interactive novel showcase training scorm a11y localization vtt document launcher help'.includes(nsFilter.toLowerCase())">
              <th scope="row"><code>storescript.*</code>, <code>crossroads.*</code> &amp; 7 Studio Sandboxes</th>
              <td><code>storescript.{profile,backupSave,findPatternHex,writeI32LE,writeU32LE,crc32Range,setJson}</code>, <code>crossroads.{visit,adjustStat,offerOption}</code>, <code>showcase.*</code>, <code>training.*</code>, <code>a11y.parseVttCues</code>, <code>localization.tokensMatch</code></td>
              <td><code>RSW702</code> capability-sandboxed save-file trainer DSL for <em>StoreTrainer</em>, branching scenes for <em>Story Crossroads</em>, &amp; 8-tool Studio automation!</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="rssc-editors-heading">
      <span class="eyebrow">First-Class Authoring Experience • Integrated Win32 IDE + Every Popular Code Editor</span>
      <h2 id="rssc-editors-heading" style="margin-top: 0.25rem;">Syntax Highlighting &amp; Live Diagnostics Everywhere You Write <code>.rssc</code></h2>
      <div class="grid-2x2">
        <article class="card card-highlight">
          <h3>1. Integrated RichEdit 5.0 Editor in <code>InstallerStudio.exe</code></h3>
          <p style="margin-bottom: 0;">
            Author <code>.rssc</code>, <code>.rsip</code>, <code>.rsis</code>, and <code>.rsii</code> files directly inside
            <code>InstallerStudio.exe</code> with native <code>Msftedit.dll</code> Dark, Light, and High-Contrast syntax
            highlighting, a synchronized line-number gutter, <code>F7</code> <code>RSW701</code>/<code>RSW702</code> validation,
            and one-key <code>F5</code> compilation.
          </p>
        </article>
        <article class="card card-highlight">
          <h3>2. Official VS Code Extension (<code>vscode-raggiescript</code> <code>.vsix</code>)</h3>
          <p style="margin-bottom: 0;">
            Full TextMate grammar for <code>.rssc</code> and <code>.rsip</code>/<code>.rsis</code>, rich snippets, and live
            on-save <code>raggiescript.exe check --diagnostics=json</code> squiggles pinpointing exact 1-based lines and columns.
          </p>
        </article>
        <article class="card">
          <h3>3. Notepad++ (Light &amp; Dark UDL) &amp; Sublime Text</h3>
          <p style="margin-bottom: 0;">
            Ready-to-import Notepad++ User Defined Language XML definitions (tuned for both Light and Dark themes) alongside a
            modern YAML <code>RaggieScript.sublime-syntax</code> grammar for Sublime Text 4.
          </p>
        </article>
        <article class="card">
          <h3>4. Vim / Neovim, KDE Kate &amp; GitHub Linguist</h3>
          <p style="margin-bottom: 0;">
            Ships <code>ftdetect</code> + <code>syntax/raggiescript.vim</code> for Vim and Neovim, KSyntaxHighlighting XML for
            KDE Kate/KWrite, and repository <code>.gitattributes</code> mappings for clean pull-request diffs on GitHub.
          </p>
        </article>
      </div>
    </section>

    <section class="calc-panel" aria-labelledby="finsharp-bridge-heading">
      <span class="eyebrow">Compiler Engineering Cross-Pollination • RaggieSoft Labs</span>
      <h2 id="finsharp-bridge-heading" style="margin-top: 0.25rem;">From <code>RaggieScript</code> Phase Isolation to Zo&euml;'s <code>Fin#</code> Linear-Type Compiler</h2>
      <p>
        <code>RaggieScript</code>'s compile-time separation between side-effect-free <code>wizard { ... }</code> steps and
        double-entry journaled <code>install { ... }</code> blocks shares architectural DNA with our experimental
        <strong>RaggieSoft Labs</strong> research project on <a href="https://raggiesoft.dev/labs/finsharp"><strong><code>Fin#</code>
        (<em>Financial Sharp</em> — <code>raggiesoft.dev/labs/finsharp</code>)</strong></a>—a domain-specific <code>.NET</code> /
        Roslyn-inspired financial compiler enforcing conservation of capital at compile time!
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="https://raggiesoft.dev/labs/finsharp">Visit Fin# Compiler Lab on raggiesoft.dev &rarr;</a>
        <a class="btn btn-outline" href="/editions">View Suite-Wide Editions Matrix</a>
      </div>
    </section>
  `}function tn(){return`
    <section class="hero" aria-labelledby="training-studio-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Training Studio • v0.7.1 Shipping (.NET 11) • SCORM 1.2 / 2004, xAPI, cmi5 &amp; .pptx Importer</span>
          <h1 id="training-studio-title">Bandwidth-Proof WCAG 2.2 AA Compliance Courseware — Zero 400 MB MP4 Stalls.</h1>
          <p class="lead">
            Born from rescuing a 14-slide municipal ADA Title II training module that baked static slides into 400+ MB
            progressive <code>.mp4</code> files and stalled across congested enterprise WAN proxies,
            <strong>RaggieSoft Training Studio</strong> (<code>rstbuild</code>) compiles Git-diffable <code>.rstp</code>
            manifests, Markdown slides, compact <code>48 kbps</code> Opus / AAC voiceovers, and verified <code>.vtt</code>
            captions into self-contained <strong>SCORM 1.2</strong> and <strong>SCORM 2004 (4th Ed.)</strong> packages
            (<code>&lt;50 KB</code> player) with an <strong>automatic HTML5 VPAT 2.5 report</strong> in the box.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="#hostile-lms-demo">Try Interactive Proxy-Drop Simulator &darr;</a>
            <a class="btn btn-outline" href="/training-studio/live-player/index.html">Launch Full Compiled 3-Slide Player &rarr;</a>
            <a class="btn btn-outline" href="/training-studio/ada-title-ii-fundamentals-vpat-2.5.html">View Auto-Generated VPAT 2.5</a>
            <a class="btn btn-outline" href="/training-studio/ada-title-ii-fundamentals-scorm12.zip">Download SCORM 1.2 Sample (181 KB)</a>
          </div>
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${Fr}"
            width="1200"
            height="960"
            alt="3D boxed software render of RaggieSoft Training Studio — Zero-Bloat SCORM 1.2 and 2004 Courseware Compiler."
          />
        </figure>
      </div>
    </section>

    <section id="hostile-lms-demo" class="lms-sandbox" aria-labelledby="lms-demo-heading"
      x-data="{
        curSec: 12,
        maxWatched: 12,
        duration: 45,
        proxyDown: false,
        http206Stall: false,
        walPending: false,
        syncText: 'Progress Saved (slide-1@12.0s)',
        logs: [
          '[12:00:01] [SCORM 1.2] OK   LMSInitialize("")',
          '[12:00:01] [SCORM 1.2] OK   LMSSetValue(cmi.core.lesson_status = incomplete)',
          '[12:00:10] [SCORM 1.2] OK   LMSSetValue(cmi.core.lesson_location = slide-1@10.0s)',
          '[12:00:10] [SCORM 1.2] OK   LMSCommit("") -> 214 / 4,096 chars'
        ],
        advanceTenSec() {
          if (this.http206Stall) return;
          this.curSec = Math.min(this.duration, this.curSec + 10);
          this.maxWatched = Math.max(this.maxWatched, this.curSec);
          const bm = 'slide-1@' + this.curSec.toFixed(1) + 's';
          if (this.proxyDown) {
            this.walPending = true;
            this.syncText = 'Offline / Proxy Drop — Held in Local WAL (' + bm + ')';
            this.logs.unshift('[WAL QUEUE] SAVED locally -> ' + bm + ' (LMSCommit blocked by HTTP 502)');
          } else {
            this.walPending = false;
            this.syncText = 'Progress Saved (' + bm + ')';
            this.logs.unshift('[SCORM 1.2] OK   LMSCommit(' + bm + ') -> 218 / 4,096 chars');
          }
        },
        toggleProxy() {
          this.proxyDown = !this.proxyDown;
          if (this.proxyDown) {
            this.syncText = 'Proxy Dropped — Write-Ahead Queue Armed';
            this.logs.unshift('[FAULT INJ] Enterprise WAN Proxy set to HTTP 502 Bad Gateway');
          } else {
            const bm = 'slide-1@' + this.curSec.toFixed(1) + 's';
            this.walPending = false;
            this.syncText = 'Reconnected — Queued Checkpoint Replayed (' + bm + ')';
            this.logs.unshift('[RECOVERY ] OK   Replayed WAL -> LMSCommit(' + bm + ') succeeded!');
          }
        },
        toggleStall() {
          this.http206Stall = !this.http206Stall;
          this.logs.unshift(this.http206Stall
            ? '[FAULT INJ] HTTP 206 Byte-Range Stalled -> Exponential Backoff Armed (1s, 2s, 4s)'
            : '[RECOVERY ] Chunk stream resumed cleanly at ' + this.curSec.toFixed(1) + 's (Zero F12 needed!)');
        }
      }"
    >
      <span class="eyebrow">Interactive Architecture Proof • Test Fault Recovery Right in Your Browser</span>
      <h2 id="lms-demo-heading" style="margin-top: 0.25rem;">"Hostile Enterprise LMS" Fault-Injection Simulator</h2>
      <p style="margin-top: 0;">
        Toggle a corporate proxy drop below, advance the lesson timer, and watch the Write-Ahead Log (WAL) protect every
        watched second—then restore connectivity to watch the atomic <code>LMSCommit()</code> replay automatically.
      </p>

      <div class="btn-row" role="group" aria-label="Fault Injection Controls">
        <button type="button" class="btn btn-primary" @click="advanceTenSec()" :disabled="http206Stall">
          +10s Watch Time (Trigger Cue Checkpoint)
        </button>
        <button type="button" class="btn btn-outline" @click="toggleProxy()" :aria-pressed="proxyDown.toString()">
          <span x-text="proxyDown ? 'Restore LMS Network (Replay Queue)' : 'Simulate Proxy Drop (HTTP 502)'">Simulate Proxy Drop (HTTP 502)</span>
        </button>
        <button type="button" class="btn btn-outline" @click="toggleStall()" :aria-pressed="http206Stall.toString()">
          <span x-text="http206Stall ? 'Clear HTTP 206 Stream Stall' : 'Simulate HTTP 206 Range Stall'">Simulate HTTP 206 Range Stall</span>
        </button>
      </div>

      <div class="lms-sandbox-grid">
        <div class="lms-sim-card">
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
            <strong>Slide 1: ADA Title II Digital Access</strong>
            <span class="status-pill" :class="proxyDown || http206Stall ? 'status-next' : 'status-shipped'" x-text="syncText">
              Progress Saved (slide-1@12.0s)
            </span>
          </div>
          <label for="demo-scrubber" style="font-size:0.86rem; font-weight:600; display:block; margin-bottom:0.35rem;">
            Compliance Scrubber (Rewind anytime; forward drag locked past Watched Horizon)
          </label>
          <input
            id="demo-scrubber"
            type="range"
            min="0"
            max="45"
            step="1"
            style="width:100%; accent-color:#7c3aed;"
            :value="curSec"
            @input="if (Number($event.target.value) > maxWatched) { $event.target.value = maxWatched; curSec = maxWatched; } else { curSec = Number($event.target.value); }"
          />
          <div style="display:flex; justify-content:space-between; font-size:0.84rem; color:var(--text-muted); margin-top:0.3rem;">
            <span>Current Position: <strong x-text="curSec + 's / 45s'">12s / 45s</strong></span>
            <span>Unlocked Horizon: <strong x-text="maxWatched + 's'">12s</strong></span>
          </div>
        </div>

        <div class="lms-sim-card">
          <strong>Live <code>window.API</code> &amp; Write-Ahead Queue Telemetry</strong>
          <pre class="lms-log-pre" aria-live="polite" x-text="logs.join('\\n')">[12:00:01] [SCORM 1.2] OK   LMSInitialize("")</pre>
        </div>
      </div>
    </section>

    <section class="calc-panel" aria-labelledby="captivate-vs-rsts">
      <span class="eyebrow">Why Municipalities, Hospitals, Universities &amp; Enterprises Switch</span>
      <h2 id="captivate-vs-rsts" style="margin-top: 0.25rem;">Legacy Video-Heavy eLearning vs. RaggieSoft Training Studio</h2>
      <div class="table-wrap" style="margin-bottom: 0;">
        <table>
          <caption>Architectural Comparison Between Legacy SCORM Exports and RaggieSoft Training Studio</caption>
          <thead>
            <tr>
              <th scope="col">Enterprise Failure Mode</th>
              <th scope="col">Legacy Video-Baked SCORM Packages</th>
              <th scope="col">RaggieSoft Training Studio (<code>.rstp</code>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Slide Payload Size</th>
              <td><code>400+ MB</code> progressive <code>.mp4</code> per static slide</td>
              <td>Semantic HTML5/CSS3 + <code>48 kbps</code> Opus audio (<code>~181 KB</code> entire 3-slide sample!)</td>
            </tr>
            <tr>
              <th scope="row">Congested Proxy / WAN Behavior</th>
              <td>Silent <code>HTTP 206</code> byte-range freezes requiring Chrome <code>F12</code></td>
              <td>Visible buffer telemetry + automatic exponential-backoff chunk recovery &amp; HLS skit slicing</td>
            </tr>
            <tr>
              <th scope="row">SCORM Bookmark Reliability</th>
              <td>Lost watch time if session drops before slide exit</td>
              <td>Atomic 10-second cue <code>LMSCommit()</code> + <code>localStorage</code>/<code>IndexedDB</code> Write-Ahead Queue</td>
            </tr>
            <tr>
              <th scope="row">LMS Compatibility</th>
              <td>Single brittle wrapper exceeding <code>4,096</code>-char limits</td>
              <td>Dual <strong>SCORM 1.2</strong> (Oracle Taleo) &amp; <strong>SCORM 2004 4th Ed.</strong> (Workday / DoD)</td>
            </tr>
            <tr>
              <th scope="row">ADA Title II &amp; Section 508 Proof</th>
              <td>Allows exporting uncaptioned, unlabeled slides</td>
              <td>Compile-time WCAG 2.2 AA gate (<code>Exit Code 2</code>) + tailored HTML5 <strong>VPAT 2.5</strong> bundled</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    ${Ce({productName:"RaggieSoft Training Studio",statusNote:"v0.7.1 Visual IDE & CLI Shipping • Live SCORM Demo Above",essentialsSummary:"Visual <code>.rstp</code> + Markdown + verified <code>.vtt</code> compiler emitting <code>&lt;50 KB</code> proxy-proof SCORM 1.2 &amp; 2004 packages.",developerSummary:"Adds <code>RaggieScript</code> (<code>training.*</code> branching scenarios &amp; custom rubrics), embedded Hostile LMS Simulator, &amp; CI/CD.",architectSummary:"Adds <code>rstbuild audit-scorm</code> legacy third-party SCORM <code>.zip</code> compliance auditor, multi-course curricula, &amp; Auto-VPAT 2.5."})}
  `}function on(){return`
    <section class="hero" aria-labelledby="help-studio-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Help Studio v0.7.1 • Static /MT Win32 C++20 • .CHM/.HLP Rescue, RaggieScript ('use help;') &amp; Federated Search</span>
          <h1 id="help-studio-title">Context Help That Wakes Up on F1 — Plus Turnkey .CHM/.HLP Rescue &amp; 3-Column Reference Portals.</h1>
          <p class="lead">
            Millions of desktop, CAD, laboratory, and industrial Windows applications still depend on 1990s Compiled HTML Help
            (<code>.chm</code> — blocked over network shares under Mark-of-the-Web) or classic WinHelp (<code>.hlp</code> +
            <code>.cnt</code> — completely removed from Windows 10 and 11).
            <strong>RaggieSoft Help Studio (<code>v0.7.1</code>)</strong> is a 100% zero-dependency static <code>/MT</code>
            Win32 C++20 suite (<code>HelpStudio.exe</code> 9-View IDE, <code>rshbuild.exe</code>, &amp; <code>RaggieSoftHelp.exe</code>)
            with offline ECDSA P-256 <code>.rswlic</code> licensing, sandboxed <strong><code>RaggieScript v1.3</code> (<code>use help;</code>)</strong>
            hooks, <strong>Cross-Suite Federated Search</strong>, raw <strong><code>.chm</code> / <code>.hlp</code> / <code>.cnt</code> /
            Word footnote <code>.rtf</code></strong> decompilers, <strong>3-column RaggieSoft Reference Portals</strong>, and VPAT 2.5!
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="https://raggiescript.raggiesoft.dev">See Live Dogfood Site: raggiescript.raggiesoft.dev &rarr;</a>
            <a class="btn btn-outline" href="https://finsharp.raggiesoft.dev">See Live Dogfood Site: finsharp.raggiesoft.dev &rarr;</a>
            <a class="btn btn-outline" href="/help-studio/web-manual/index.html">Help Studio Manual</a>
            <a class="btn btn-outline" href="/help-studio/raggiesoft-help-studio-help-vpat-2.5.html">Auto-VPAT 2.5</a>
            <a class="btn btn-outline" href="/help-studio/llms-full.txt">.rshp Grammar (llms-full.txt)</a>
          </div>
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${$r}"
            width="1200"
            height="960"
            alt="3D boxed software render of RaggieSoft Help Studio — Modern Offline F1 Help and Turnkey HTML Help .CHM &amp; WinHelp .HLP Migration."
          />
        </figure>
      </div>
    </section>

    <section aria-labelledby="help-pillars-heading">
      <span class="eyebrow">100% Zero-Dependency Static /MT Win32 C++20 Across x64 &amp; ARM64</span>
      <h2 id="help-pillars-heading" style="margin-top: 0.25rem;">Core Capabilities of RaggieSoft Help Studio v0.7.0</h2>
      <div class="grid-2x2">
        <article class="card card-highlight">
          <h3>1. Raw <code>.CHM</code> (<code>ITSF/LZX</code>) &amp; WinHelp <code>.HLP</code>/<code>.CNT</code> Decompilers</h3>
          <p>
            Decompiles binary <code>.chm</code> (<code>LZX</code> streams + <code>#IVB</code> context IDs), <code>.hhp</code>/<code>.hhc</code>/<code>.hhk</code>,
            AND bricked 1990s <code>.hlp</code> (<code>3F 5F 03 00</code> B+ tree + <code>LZ77</code>) + <code>.cnt</code> / Word footnote
            <code>.rtf</code> archives—scrubbing Microsoft Word <code>MsoNormal</code> &amp; FrontPage <code>color:black</code> soup automatically!
          </p>
        </article>
        <article class="card card-highlight">
          <h3>2. Modular <code>.rshm</code> Pack, Single-EXE <code>LZMS</code> Viewer &amp; Direct Rescue Mode</h3>
          <p>
            Ship shared <code>module.rshm.json</code> packs, stamp a single-file <code>LZMS</code>-compressed
            <code>&lt;YourProduct&gt;Help.exe</code> (zero loose files, UNC-share safe!), OR double-click raw <code>.chm</code> and
            <code>.hlp</code> files directly in <code>RaggieSoftHelp.exe</code> on Windows 11!
          </p>
        </article>
        <article class="card">
          <h3>3. Sub-5ms Named Pipe <code>F1</code> Routing &amp; Drop-In SDKs</h3>
          <p>
            Auto-emits <code>RaggieSoftHelpSdk.hpp</code> (1-line <code>WM_HELP</code> &amp; <code>HtmlHelpCompatW</code> C++ shims),
            <code>RaggieSoftHelpSdk.cs</code> (.NET), <code>RaggieSoftHelp.bas</code> (Classic Visual Basic 6!), and TypeScript constants.
          </p>
        </article>
        <article class="card">
          <h3>4. Single-Source Offline Help + Full Standalone Learn Websites + VPAT 2.5</h3>
          <p>
            Every <code>.rshp</code> build compiles offline desktop help, a complete 3-column standalone web portal (powering
            <a href="https://raggiescript.raggiesoft.dev"><code>raggiescript.raggiesoft.dev</code></a> and
            <a href="https://finsharp.raggiesoft.dev"><code>finsharp.raggiesoft.dev</code></a> with <code>Ctrl+K</code> instant
            symbol search, A&ndash;Z API index, <code>sitemap.xml</code>, &amp; <code>llms-full.txt</code>), and HTML5 VPAT 2.5.
          </p>
        </article>
      </div>
    </section>

    <section aria-labelledby="help-shots-heading">
      <span class="eyebrow">Real Native Windows 11 C++20 Captures • Zero Mockups</span>
      <h2 id="help-shots-heading" style="margin-top: 0.25rem;">Inside <code>HelpStudio.exe</code> &amp; Live WinHelp <code>.HLP</code> Rescue</h2>
      <div class="grid-2x2">
        <article class="card">
          <img src="${Q}/helpstudio-ide-topics.png" alt="Real Windows 11 Dark Mode capture of HelpStudio.exe v0.7.0 showing the 9-view tree-first sidebar, TOC hierarchy, Markdown/HTML5 source editor, and live in-process Msftedit.dll F1 preview." style="width:100%;height:auto;border-radius:8px;margin-bottom:0.75rem;" />
          <h3>9-View Tree-First C++20 IDE, <code>use help;</code> Scripting &amp; Live Preview</h3>
          <p style="margin-bottom:0;">Includes 2-column Reference Portal settings, sandboxed <code>RaggieScript v1.3</code> (<code>use help;</code>) editor, offline <code>.rswlic</code> P-256 activation, and live <code>Msftedit.dll</code> preview.</p>
        </article>
        <article class="card">
          <img src="${Q}/helpstudio-viewer-legacy-rescue.png" alt="Real Windows 11 Dark Mode capture of RaggieSoftHelp.exe v0.7.0 opening StoreTrainer 1.1 Classic WinHelp .HLP and .CNT directly in Legacy WinHelp Rescue Mode with Cross-Suite Federated Search." style="width:100%;height:auto;border-radius:8px;margin-bottom:0.75rem;" />
          <h3>Federated Suite Search &amp; Direct <code>.HLP</code> + <code>.CNT</code> / <code>.CHM</code> Rescue</h3>
          <p style="margin-bottom:0;">Searches across all installed Studio <code>HelpModules</code> at once and opens 1990s <code>3F 5F 03 00</code> WinHelp binaries and UNC-share <code>.chm</code> archives directly in memory.</p>
        </article>
      </div>
    </section>

    <section class="lms-sandbox" aria-labelledby="help-sim-heading" x-data="{ ctxId: 'IDH_WIZARD_STYLES', hcMode: false }">
      <span class="eyebrow">Interactive Preview • Sub-5ms Named Pipe F1 Context Routing</span>
      <h2 id="help-sim-heading" style="margin-top: 0.25rem;">Try Legacy <code>HtmlHelpW</code> / <code>WinHelpW</code> &rarr; Native Dark-Mode <code>RaggieSoftHelp.exe</code> Routing</h2>
      <div class="btn-row" role="group" aria-label="Simulate pressing F1 on a dialog control" style="margin-bottom: 1rem;">
        <button type="button" class="btn" :class="ctxId === 'IDH_WIZARD_STYLES' ? 'btn-primary' : 'btn-outline'" @click="ctxId = 'IDH_WIZARD_STYLES'">Press F1 in Wizard Designer (0x1040)</button>
        <button type="button" class="btn" :class="ctxId === 'IDH_COMPONENT_KEYPATH' ? 'btn-primary' : 'btn-outline'" @click="ctxId = 'IDH_COMPONENT_KEYPATH'">Press F1 in Classic VB6 Form (&amp;H1001)</button>
        <button type="button" class="btn" :class="ctxId === 'IDH_CHM_UNC_SHARE' ? 'btn-primary' : 'btn-outline'" @click="ctxId = 'IDH_CHM_UNC_SHARE'">Test Network UNC Share (\\\\fileserver\\help)</button>
        <button type="button" class="btn btn-outline" @click="hcMode = !hcMode" x-text="hcMode ? 'Disable High-Contrast Preview' : 'Toggle High-Contrast (SPI_GETHIGHCONTRAST)'">Toggle High-Contrast</button>
      </div>
      <div class="lms-sim-card" :style="hcMode ? 'background:#000000; color:#ffff00; border:2px solid #00ffff;' : ''" aria-live="polite">
        <p style="margin: 0 0 0.45rem; font-family: monospace; font-size: 0.86rem;">
          <strong>Named Pipe IPC:</strong> <code>\\\\.\\pipe\\RaggieSoft.HelpViewer.IPC.&lt;User&gt;</code> &bull; Context Symbol: <code x-text="ctxId">IDH_WIZARD_STYLES</code> &bull; Latency: <strong>1.8 ms</strong> (Zero IE <code>mshtml.dll</code>!)
        </p>
        <div x-show="ctxId === 'IDH_WIZARD_STYLES'">
          <h3 style="margin-top: 0.25rem;">Topic Resolved: <code>selection-tree-and-dialogs.html#wizard-styles</code></h3>
          <p style="margin-bottom: 0;">Imported cleanly from legacy <code>[MAP] #define IDH_WIZARD_STYLES 0x1040</code> &amp; binary <code>#IVB</code> tables—rendered natively via <code>System32\\Msftedit.dll</code> with full Dark Mode &amp; High-Contrast compliance.</p>
        </div>
        <div x-show="ctxId === 'IDH_COMPONENT_KEYPATH'" style="display: none;">
          <h3 style="margin-top: 0.25rem;">Classic WinHelp &amp; VB6 Rescued: <code>storetrainer-classic.hlp</code> &rarr; <code>IDH_MAIN_WINDOW</code></h3>
          <p style="margin-bottom: 0;">Generated <code>RaggieSoftHelp.bas</code> &amp; <code>RaggieSoftHelpSdk.hpp</code> wake up modern Windows 11 context help in 1 line—replacing dead <code>WinHlp32.exe</code> calls forever.</p>
        </div>
        <div x-show="ctxId === 'IDH_CHM_UNC_SHARE'" style="display: none;">
          <h3 style="margin-top: 0.25rem;">UNC &amp; Mark-of-the-Web Safe: Renders 100% Intact Over Corporate File Shares</h3>
          <p style="margin-bottom: 0;">Unlike legacy <code>.chm</code> files (which render blank <em>&ldquo;Navigation to the webpage was canceled&rdquo;</em> panes over UNC paths), <code>.rshm</code> modules and single-EXE <code>LZMS</code> viewers run cleanly anywhere.</p>
        </div>
      </div>
    </section>

    ${Ce({productName:"RaggieSoft Help Studio",statusNote:"v0.7.0 Shipping • Static /MT Win32 C++20 IDE, RaggieScript, Federated Search & .CHM/.HLP Rescue",essentialsSummary:"Visual <code>.rshp</code> Markdown/HTML5 IDE compiling modular <code>.rshm</code> packs, single-EXE <code>LZMS</code> <code>Help.exe</code> clients, &amp; 3-column Reference Portals.",developerSummary:"Adds turnkey raw <code>.CHM</code> / <code>.hhp</code> &amp; WinHelp <code>.HLP</code> / <code>.cnt</code> / Word <code>.rtf</code> decompilers, <code>RaggieScript v1.3</code> (<code>use help;</code>), &amp; C++/C#/VB6/TS <code>F1</code> SDKs.",architectSummary:"Adds Cross-Suite Federated Help Search across multi-product installations, OEM conditional build tags, &amp; Auto-VPAT 2.5."})}
  `}function an(){return`
    <section class="hero" aria-labelledby="doc-studio-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Document Studio • Deterministic ISO 14289-1 PDF/UA-1 Compiler</span>
          <h1 id="doc-studio-title">Compile Verified Tagged PDF/UA-1 Handbooks &amp; Forms from Plain Text.</h1>
          <p class="lead">
            Municipalities, universities, hospitals, and federal contractors lose thousands of engineering hours manually
            repairing broken tag trees whenever a Word or desktop-publishing document is re-exported to PDF.
            <strong>RaggieSoft Document Studio</strong> compiles Git-diffable <code>.rsdp</code> manifests and Markdown
            directly into machine-verified <strong>Tagged <code>PDF/UA-1</code></strong> documents and accessible HTML5
            forms—failing the build if table scopes, reading order, bookmarks, or alt text are missing.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="/accessibility-studio">Pair with Accessibility Studio v1.0 &rarr;</a>
            <a class="btn btn-outline" href="/">Back to 8-Tool Suite Overview</a>
          </div>
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${Or}"
            width="1200"
            height="960"
            alt="3D boxed software render of RaggieSoft Document Studio — Tagged PDF/UA-1 Without Tag-Tree Pain."
          />
        </figure>
      </div>
    </section>

    <section aria-labelledby="doc-pillars-heading">
      <span class="eyebrow">Zero Manual Tag-Tree Repair on Every Revision</span>
      <h2 id="doc-pillars-heading" style="margin-top: 0.25rem;">Core Architectural Pillars of Document Studio</h2>
      <div class="grid-2x2">
        <article class="card card-highlight">
          <h3>1. Authentic Structure Tree Generation (<code>&lt;Document&gt;</code>, <code>&lt;H1&gt;..&lt;H6&gt;</code>, <code>&lt;Table&gt;</code>)</h3>
          <p>Emits genuine PDF/UA-1 structure trees, <code>/Lang</code> catalogs, embedded subset fonts, and <code>/Scope</code> table headers automatically on every build.</p>
        </article>
        <article class="card card-highlight">
          <h3>2. Dual Output: Print-Ready Tagged PDF + Responsive WCAG 2.2 AA HTML5</h3>
          <p>Publish official board packets, SOPs, and training completion certificates simultaneously as accessible web pages and archival tagged PDFs.</p>
        </article>
        <article class="card">
          <h3>3. Compile-Time Matterhorn &amp; Section 508 Gate</h3>
          <p>Blocks untagged figures, skipped heading hierarchies, unlabeled form fields, and low-contrast callouts in CI/CD before distribution.</p>
        </article>
        <article class="card">
          <h3>4. Deterministic Reproducible Builds</h3>
          <p>Plain-text <code>.rsdp</code> + Markdown diffs cleanly in Git pull requests so legal, HR, and engineering teams can review exact policy wording changes.</p>
        </article>
      </div>
    </section>

    ${Ce({productName:"RaggieSoft Document Studio",statusNote:"Coming Soon • Zero-Acrobat ISO 14289-1 PDF/UA-1 Compiler",essentialsSummary:"Visual <code>.rsdp</code> + Markdown compiler emitting machine-verified Tagged <code>PDF/UA-1</code> handbooks &amp; accessible HTML5 companions.",developerSummary:"Adds Accessible Fillable AcroForm Builder (<code>/TU</code> tooltips &amp; <code>/Tabs /S</code>), <code>RaggieScript</code> CSV/JSON batch data-merge, &amp; CI/CD.",architectSummary:"Adds full Matterhorn Protocol verification certificate, dual <code>PDF/A-2a + PDF/UA-1</code> archival stamping, &amp; Auto-VPAT 2.5."})}
  `}function sn(){return`
    <section class="hero" aria-labelledby="loc-studio-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Localization Studio • Multilingual Compliance &amp; Caption Timing IDE</span>
          <h1 id="loc-studio-title">Translate Installers, Apps, Help &amp; Captions Without Breaking Accessibility.</h1>
          <p class="lead">
            Software and training localization routinely introduces silent regressions: broken <code>{0}</code> or
            <code>$(ARCH)</code> tokens, duplicate <code>&amp;</code> keyboard mnemonics on Windows dialogs, missing
            <code>BCP 47</code> language attributes, and translated <code>.vtt</code> closed captions that exceed readable
            characters-per-second (<code>&gt;25 CPS</code>) limits. <strong>RaggieSoft Localization Studio</strong>
            (<code>.rsloc</code>) validates every target language at compile time.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="/training-studio">See Multilingual WebVTT Gate in Training Studio &rarr;</a>
            <a class="btn btn-outline" href="/">Back to 8-Tool Suite Overview</a>
          </div>
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${Ur}"
            width="1200"
            height="960"
            alt="3D boxed software render of RaggieSoft Localization Studio — Safe App, Installer, and Caption Translation."
          />
        </figure>
      </div>
    </section>

    <section aria-labelledby="loc-pillars-heading">
      <span class="eyebrow">Unified Across .rsip, .rstp, .rshp, .RESX &amp; XLIFF 2.1</span>
      <h2 id="loc-pillars-heading" style="margin-top: 0.25rem;">Core Architectural Pillars of Localization Studio</h2>
      <div class="grid-2x2">
        <article class="card card-highlight">
          <h3>1. Placeholder &amp; Variable Token Lock</h3>
          <p>Protects <code>$(ARCH)</code>, <code>[INSTALLDIR]</code>, <code>{0}</code>, and Markdown cue tags so translated builds never crash at runtime.</p>
        </article>
        <article class="card card-highlight">
          <h3>2. Automatic Dialog <code>&amp;</code> Keyboard Accelerator Solver</h3>
          <p>Detects colliding <code>Alt+Key</code> mnemonics per dialog or wizard page across every target language and suggests conflict-free accelerators.</p>
        </article>
        <article class="card">
          <h3>3. Multilingual WebVTT Reading-Speed (<code>&le;25 CPS</code>) Verifier</h3>
          <p>Audits translated SCORM and video caption tracks where expanded romance or Germanic phrasing pushes cue timing past comfortable Deaf/ESL reading speeds.</p>
        </article>
        <article class="card">
          <h3>4. <code>BCP 47</code> Language Tag &amp; RTL Layout Inspector</h3>
          <p>Validates IETF <code>BCP 47</code> subtags and previews right-to-left (<code>dir="rtl"</code>) mirroring across web, SCORM, and desktop UI layouts.</p>
        </article>
      </div>
    </section>

    <section class="lms-sandbox" aria-labelledby="loc-sim-heading" x-data="{ checkCase: 'vtt_cps' }">
      <span class="eyebrow">Interactive Compile-Time Gate Preview • rsloc --validate</span>
      <h2 id="loc-sim-heading" style="margin-top: 0.25rem;">Test Live Placeholder, Win32 <code>&amp;</code> Accelerator &amp; WebVTT Speed Checks</h2>
      <div class="btn-row" role="group" aria-label="Select Localization Validation Scenario" style="margin-bottom: 1rem;">
        <button type="button" class="btn" :class="checkCase === 'vtt_cps' ? 'btn-primary' : 'btn-outline'" @click="checkCase = 'vtt_cps'">1. Translated WebVTT Overrun (31.4 CPS)</button>
        <button type="button" class="btn" :class="checkCase === 'mnemonic' ? 'btn-primary' : 'btn-outline'" @click="checkCase = 'mnemonic'">2. Duplicate Alt+Key Dialog Clash</button>
        <button type="button" class="btn" :class="checkCase === 'token_ok' ? 'btn-primary' : 'btn-outline'" @click="checkCase = 'token_ok'">3. Verified Clean Build (0 Errors)</button>
      </div>
      <div class="lms-sim-card" aria-live="polite">
        <div x-show="checkCase === 'vtt_cps'">
          <span class="release-badge">Blocked at Compile Time • Diagnostic RSLOC018</span>
          <h3><code>es-MX/slide02.vtt</code> Cue #04 Exceeds 22.0 CPS Reading Threshold (Measured: <code>31.4 CPS</code>)</h3>
          <pre class="lms-log-pre">[RSLOC018] ERROR es-MX/slide02.vtt:14:1 — Cue 00:12.000 --&gt; 00:14.800 (2.80s) contains 88 chars (31.4 CPS &gt; 22.0 CPS max).
Suggested Guided Fix: Split into two synchronized cues at clause boundary (15.7 CPS each) or extend cue end to 00:16.100.</pre>
        </div>
        <div x-show="checkCase === 'mnemonic'" style="display: none;">
          <span class="release-badge">Blocked at Compile Time • Diagnostic RSLOC009</span>
          <h3><code>de-DE/SetupStrings.rslang</code> Duplicate <code>Alt+A</code> Accelerator on <code>ReadyDlg</code></h3>
          <pre class="lms-log-pre">[RSLOC009] ERROR de-DE/SetupStrings.rslang:42 — Both "&amp;Abbrechen" (Cancel) and "&amp;Aktualisieren" (Update) claim Alt+A on ReadyDlg!
Suggested Solver Fix: Reassign Cancel to "A&amp;bbrechen" (Alt+B — conflict-free across all 6 controls on ReadyDlg).</pre>
        </div>
        <div x-show="checkCase === 'token_ok'" style="display: none;">
          <span class="release-badge">Build Verified • Exit Code 0</span>
          <h3>All 12 Locales Passed Token Lock (<code>$(ARCH)</code>, <code>[INSTALLDIR]</code>, <code>{0}</code>), Mnemonics &amp; <code>&le;22 CPS</code> Gates</h3>
          <pre class="lms-log-pre">[OK] rsloc --validate workspace.rsloc: 1,420 strings, 36 WebVTT tracks, 0 broken tokens, 0 mnemonic collisions.</pre>
        </div>
      </div>
    </section>

    ${Ce({productName:"RaggieSoft Localization Studio",statusNote:"Coming Soon • Safe Multilingual App, Installer & Caption IDE",essentialsSummary:"Side-by-side <code>.RESX</code>, <code>XLIFF 2.1</code>, <code>.rsip</code>, <code>.rstp</code>, &amp; <code>.vtt</code> editor with locked variable tokens.",developerSummary:"Adds automated Win32 <code>&amp;</code> mnemonic clash solver, <code>&le;22 CPS</code> caption gate, <code>RaggieScript</code> rules, &amp; CI/CD.",architectSummary:"Adds Cross-Suite Shared Translation Memory &amp; Terminology Glossary across apps/help/SCORM plus Multilingual VPAT 2.5."})}
  `}function rn(){return`
    <section class="hero" aria-labelledby="launcher-studio-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Studio • Upcoming Desktop Hub &amp; Static-CDN Updater IDE</span>
          <h1 id="launcher-studio-title">RaggieSoft Launcher Studio — Build Your Own Branded Desktop Hub.</h1>
          <p class="lead">
            Independent software studios, game/utility creators, authors, musicians, and enterprise internal-tools teams often
            maintain multiple desktop applications and downloadable media archives—yet building a polished, accessible desktop
            hub and delta patcher from scratch takes months. Inspired directly by our production
            <a href="https://launcher.raggiesoft.com">RaggieSoft Launcher</a>, <strong>RaggieSoft Launcher Studio</strong> turns
            that zero-account, static-CDN architecture into a visual IDE and plain-text <code>.rslp</code> compiler for everyone.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="#launcher-mockup-section">Inspect Launcher Studio IDE Mockup &darr;</a>
            <a class="btn btn-outline" href="https://launcher.raggiesoft.com">See Live RaggieSoft Launcher Inspiration</a>
            <a class="btn btn-outline" href="/download#installer-studio">Download Installer Studio v0.9.3 Today</a>
          </div>
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${Br}"
            width="1200"
            height="960"
            alt="3D boxed software render of RaggieSoft Launcher Studio — Custom Desktop App Hubs and Static-CDN Delta Updaters."
          />
        </figure>
      </div>
    </section>

    <section id="launcher-mockup-section" aria-labelledby="launcher-shot-heading">
      <span class="eyebrow">High-DPI Workstation Concept • Click Image for Full 1280&times;800 Lightbox</span>
      <h2 id="launcher-shot-heading" style="margin-top: 0.25rem;">Visual Catalog Tree, Live Branded Hub Preview &amp; Signing Inspector</h2>
      <div class="shot-grid" style="grid-template-columns: minmax(0, 1fr); max-width: 58rem;">
        ${M(oe.launcherIde)}
      </div>
    </section>

    <section aria-labelledby="launcher-pillars-heading">
      <span class="eyebrow">Zero Gatekeepers • Zero Forced Logins • Zero Database Servers</span>
      <h2 id="launcher-pillars-heading" style="margin-top: 0.25rem;">Core Architectural Pillars of Launcher Studio</h2>
      <div class="grid-2x2">
        <article class="card card-highlight">
          <div>
            <h3>1. Static-CDN Catalog Publishing (<code>catalog.json</code>)</h3>
            <p>
              Host your entire update channel on any static HTTPS web server, DigitalOcean Spaces bucket, Amazon S3 bucket, or
              Cloudflare R2 bucket. <code>lncbuild.exe</code> compiles your <code>.rslp</code> project into a deterministic,
              signed <code>catalog.json</code> manifest—requiring zero backend SQL databases, zero Docker containers, and zero
              recurring server maintenance.
            </p>
          </div>
        </article>

        <article class="card">
          <div>
            <h3>2. Multi-Content Shelves: Apps, Books &amp; Audio</h3>
            <p>
              First-class support for both transactional Windows Installer applications (<code>.msi</code> / <code>.msp</code>
              built with <a href="/installer-studio">Installer Studio</a>) and multi-gigabyte <strong>RaggieScript EXE</strong>
              (<code>Engine = raggiescript</code>) offline content packs (illustrated eBooks, lossless/streaming audio albums, sample packs, and documentation sets).
            </p>
          </div>
        </article>

        <article class="card">
          <div>
            <h3>3. Mandatory SHA-256 &amp; <code>WinVerifyTrust</code> Security</h3>
            <p>
              Every catalog item stamps exact byte sizes and <code>SHA-256</code> digests at build time. Before launching any
              downloaded installer or applying a patch, the client verifies both the cryptographic hash via Windows
              <code>bcrypt.dll</code> and the publisher’s Authenticode signature via <code>WinVerifyTrust</code>.
            </p>
          </div>
        </article>

        <article class="card">
          <div>
            <h3>4. WCAG 2.2 AA Contrast &amp; Full Keyboard / Gamepad Nav</h3>
            <p>
              Customize Light Mode, Dark Mode, and brand accent tokens with the same live W3C luminance enforcer shipped in
              Installer Studio <code>v0.9.3</code>—guaranteeing <code>&ge; 4.5:1</code> button contrast, clean <code>Tab</code>
              and arrow-key shelf navigation, screen-reader download progress announcements, and instant
              <code>SPI_GETHIGHCONTRAST</code> compliance.
            </p>
          </div>
        </article>
      </div>
    </section>

    <section aria-labelledby="rslp-sample-heading">
      <span class="eyebrow">Git-Diffable &amp; AI-Agent Friendly</span>
      <h2 id="rslp-sample-heading" style="margin-top: 0.25rem;">Draft Plain-Text <code>.rslp</code> Launcher Project Grammar</h2>
      <p>
        Just like <code>.rsip</code> in Installer Studio, every visual edit inside <code>LauncherStudio.exe</code> round-trips
        losslessly to a human-readable INI manifest whose comments survive GUI saves byte-for-byte:
      </p>
      <pre aria-label="Draft .rslp RaggieSoft Launcher Project Manifest">; Sample .rslp manifest — compiles branded Launcher.exe + static-CDN catalog.json
[Launcher]
Name              = Starlight Creative Hub
Publisher         = Starlight Audio &amp; Interactive
Version           = 1.0.0
UpgradeCode       = {4D81C2F0-91A4-4E7B-8C12-7F39A50E21B8}
CatalogUrl        = https://cdn.example-owned-domain/launcher/catalog.json
RequireSignature  = true

[Branding]
WindowStyle       = fluentmica
AccentLight       = #1D4ED8
AccentDark        = #38BDF8
EnforceWcagAA     = true

[Shelf.Apps]
Title             = Desktop Applications
Layout            = cards

[Item.SynthWorkstation]
Shelf             = Apps
PackageEngine     = msi
ProjectRef        = ..installersSynthWorkstation.rsip
ReleaseNotesFile  = .
otessynth-1.4.0.md

[Shelf.CompanionMedia]
Title             = Offline Liner Notes &amp; Soundtracks
Layout            = covers</pre>
    </section>

    ${Ce({productName:"RaggieSoft Launcher Studio",statusNote:"Coming Soon • Zero-Account Desktop Hub & Static-CDN Updater IDE",essentialsSummary:"Guided <code>.rslp</code> single-channel desktop app &amp; media shelf compiler emitting signed static <code>catalog.json</code> feeds.",developerSummary:"Adds <code>RaggieScript</code> (<code>launcher.*</code> pre-launch/GPU checks), <code>stable</code>/<code>beta</code> release rings, binary deltas, &amp; CI/CD.",architectSummary:"Adds air-gapped Intranet / UNC mirror mode, enterprise GPO policy templates, multi-brand white-label hubs, &amp; Auto-VPAT 2.5."})}
  `}function nn(){return`
    <section class="hero" aria-labelledby="showcase-studio-title" x-data="{ eraTab: 'bmp90s' }">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Studio • Accessible Interactive Launchpads &amp; Collector Menus</span>
          <h1 id="showcase-studio-title">RaggieSoft Showcase Studio — 1990s CD-ROM Magic, Rebuilt with WCAG 2.2 AA Safeguards.</h1>
          <p class="lead">
            Remember opening a boxed PC release in 1996 and greeting an illustrated multimedia launchpad with custom artwork,
            liner notes, bonus tracks, and one-click install actions? <strong>RaggieSoft Showcase Studio</strong> revives that art
            form for <strong>commemorative USB box sets, downloadable ISO collector editions, multi-package installer suites,
            offline press kits, and accessible classroom kiosks</strong>—compiling plain-text <code>.rssp</code> projects into
            zero-dependency static <code>/MT</code> Win32 C++20 executables for <code>x64</code> and <code>ARM64</code>.
          </p>
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${zr}"
            width="1200"
            height="960"
            alt="3D boxed software render of RaggieSoft Showcase Studio — 1990s Painted .BMP CD-ROM Menus with WCAG 2.2 AA Safeguards and Windows 11 FluentMica."
          />
        </figure>
      </div>

      <div style="margin-top: 1.5rem; border-top: 1px solid var(--border); padding-top: 1.35rem;">
        <span class="eyebrow">Interactive Era &amp; Workstation Switcher (Click Any Tab, Then Click Image for 1:1 Zoom)</span>
        <div class="btn-row" role="tablist" aria-label="Showcase Studio Visual Modes" style="margin-top: 0.45rem;">
          <button
            type="button"
            class="btn"
            :class="eraTab === 'bmp90s' ? 'btn-primary' : 'btn-outline'"
            role="tab"
            :aria-selected="String(eraTab === 'bmp90s')"
            @click="eraTab = 'bmp90s'"
          >
            1. 1990s Painted .BMP + WCAG Safeguards
          </button>
          <button
            type="button"
            class="btn"
            :class="eraTab === 'fluent' ? 'btn-primary' : 'btn-outline'"
            role="tab"
            :aria-selected="String(eraTab === 'fluent')"
            @click="eraTab = 'fluent'"
          >
            2. Modern Windows 11 FluentMica (16:9)
          </button>
          <button
            type="button"
            class="btn"
            :class="eraTab === 'ide' ? 'btn-primary' : 'btn-outline'"
            role="tab"
            :aria-selected="String(eraTab === 'ide')"
            @click="eraTab = 'ide'"
          >
            3. ShowcaseStudio.exe Canvas IDE
          </button>
        </div>

        <div x-show="eraTab === 'bmp90s'" style="margin-top: 1.15rem;">
          <p style="margin-top: 0;">
            <strong>Classic 1990s Painted <code>.BMP</code> Aesthetic — Fixed for Every User:</strong> Keep authentic
            <code>#008080</code> / <code>#000080</code> desktop washes, beveled <code>#C0C0C0</code> frames, and custom pixel
            art while automatically adding dual-ring keyboard focus indicators, <code>Alt+Key</code> accelerators, real Win32
            UI Automation screen-reader peers, and live Windows Contrast Theme fallback.
          </p>
        </div>
        <div x-show="eraTab === 'fluent'" style="margin-top: 1.15rem; display: none;">
          <p style="margin-top: 0;">
            <strong>Modern Windows 11 <code>FluentMica</code> Widescreen Mode:</strong> Render a crisp Per-Monitor V2 DPI
            <code>16:9</code> collector launchpad with category rails, accessible Dark/Light action cards, captioned audio
            previews, and direct handoff to signed <code>Setup.exe</code> / <code>.msi</code> installers.
          </p>
        </div>
        <div x-show="eraTab === 'ide'" style="margin-top: 1.15rem; display: none;">
          <p style="margin-top: 0;">
            <strong>Visual Page, Hotspot, 4-Way Focus &amp; Shared DRY Dialog Designer:</strong> Map pages, rectangular &amp; polygon
            hotspots, directional <code>Up/Down/Left/Right</code> arrow routing, and custom <code>440&times;240</code> installer
            dialogs (powered by the exact same <code>RaggieSoftVisualCanvas.hpp</code> DRY C++20 designer engine as Installer Studio)
            inside a zero-dependency static <code>/MT</code> Win32 C++20 IDE.
          </p>
        </div>
      </div>
    </section>

    <section aria-labelledby="showcase-gallery-heading">
      <span class="eyebrow">All Three High-DPI Concept Captures • Click Any Card to Open Full-Size 1280&times;800 Modal</span>
      <h2 id="showcase-gallery-heading" style="margin-top: 0.25rem;">Inspect 1990s .BMP Mode, Modern FluentMica Mode &amp; the Canvas IDE</h2>
      <div class="shot-grid">
        ${M(oe.showcase90s)}
        ${M(oe.showcaseModern)}
        ${M(oe.showcaseIde)}
      </div>
    </section>

    <section aria-labelledby="a11y-rescue-heading">
      <span class="eyebrow">Accessibility Engineering Deep Dive</span>
      <h2 id="a11y-rescue-heading" style="margin-top: 0.25rem;">How Showcase Studio Solves Six Classic 1990s Multimedia Accessibility Failures</h2>
      <div class="table-wrap">
        <table>
          <caption>1990s Bitmap Menu Limitations vs. RaggieSoft Showcase Studio Win32 C++20 Safeguards</caption>
          <thead>
            <tr>
              <th scope="col">1990s CD-ROM Menu Failure</th>
              <th scope="col">Showcase Studio Runtime Safeguard</th>
              <th scope="col">Standard Met</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Flat painted pixels invisible to screen readers</th>
              <td>Every canvas hotspot spawns a synchronized Win32 child <code>BUTTON</code> / <code>IAccessible</code> UI Automation proxy exposing <code>Name</code>, <code>Description</code>, <code>Role</code>, and <code>Shortcut</code> to Narrator, NVDA, and JAWS</td>
              <td>WCAG 2.2 SC 4.1.2 &amp; Section 508 502.3</td>
            </tr>
            <tr>
              <th scope="row">Mouse-only hover regions with zero keyboard access</th>
              <td>Deterministic <code>Tab</code> order plus explicit 4-way <code>FocusUp / Down / Left / Right</code> arrow &amp; Xbox/D-pad focus matrix rendered with a high-contrast dual black/gold outer/inner focus frame</td>
              <td>WCAG 2.2 SC 2.1.1 &amp; SC 2.4.11</td>
            </tr>
            <tr>
              <th scope="row">Hardcoded bitmaps illegible in High Contrast</th>
              <td>Listens for <code>SPI_GETHIGHCONTRAST</code> and <code>WM_SYSCOLORCHANGE</code>, automatically replacing decorative bitmaps with crisp <code>COLOR_WINDOW</code>, <code>COLOR_WINDOWTEXT</code>, and <code>2px</code> <code>COLOR_HIGHLIGHT</code> semantic cards</td>
              <td>WCAG 2.2 SC 1.4.11 &amp; Section 508 502.2</td>
            </tr>
            <tr>
              <th scope="row">Tiny fixed <code>640&times;480</code> postage stamp on 4K displays</th>
              <td>Per-Monitor V2 DPI scaling with selectable integer nearest-neighbor pixel-art upscaling (preserving razor-sharp retro pixels!) or vector layout reflow</td>
              <td>WCAG 2.2 SC 1.4.4 &amp; SC 1.4.10</td>
            </tr>
            <tr>
              <th scope="row">Unstoppable loud startup music loops</th>
              <td>Audio is muted or opt-in by default (<code>AutoPlayAudio = false</code>), provides a persistent <code>Alt+M</code> Mute toggle, and supports synchronized <code>.vtt</code> caption overlays for spoken commentary</td>
              <td>WCAG 2.2 SC 1.4.2 &amp; SC 1.2.2</td>
            </tr>
            <tr>
              <th scope="row">Flashing transitions &amp; forced animations</th>
              <td>Queries OS animation preferences (<code>SPI_GETCLIENTAREAANIMATION</code>) to disable wipes/particles automatically when reduced motion is enabled</td>
              <td>WCAG 2.2 SC 2.3.3</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="rssp-sample-heading">
      <span class="eyebrow">Plain-Text Authoring • Compiles to Zero-Dependency x64 &amp; ARM64</span>
      <h2 id="rssp-sample-heading" style="margin-top: 0.25rem;">Draft Plain-Text <code>.rssp</code> Showcase Project Grammar</h2>
      <pre aria-label="Draft .rssp RaggieSoft Showcase Project Manifest">; Sample .rssp manifest — supports both 1990s .BMP retro art &amp; modern FluentMica!
[Showcase]
Title             = RaggieSoft Collector's Box Set
Version           = 1.0.0
PresentationStyle = retro_bmp95          ; retro_bmp95 | fluentmica_16x9 | kiosk_fullscreen
CanvasSize        = 800x600
IntegerPixelScale = true
BackdropWash      = #008080
AutoPlayAudio     = false                ; Enforced false by default for WCAG 1.4.2

[Page.MainMenu]
BackgroundBitmap  = .art\boxset-main-800x600.bmp
HighContrastTitle = Collector's Box Set — Main Menu

[Hotspot.InstallApps]
Page              = MainMenu
Bounds            = 48, 132, 312, 64
Label             = &amp;Install Desktop Applications
Description       = Launches the signed x64 and ARM64 application suite installer.
Action            = run_installer
Target            = .packages\raggiesoft-apps-setup.exe
FocusDown         = BrowseBooks
FocusRight        = PlaySoundtrack

[Hotspot.BrowseBooks]
Page              = MainMenu
Bounds            = 48, 212, 312, 64
Label             = Open Offline &amp;Book Library
Description       = Opens the illustrated Ocean View Archives offline reader.
Action            = goto_page
TargetPage        = BooksShelf
FocusUp           = InstallApps</pre>
    </section>

    <section class="calc-panel" aria-labelledby="showcase-bespoke-installer-heading">
      <span class="eyebrow">Community &amp; Architect Editions • Bespoke Full-Canvas Self-Extracting Installers</span>
      <h2 id="showcase-bespoke-installer-heading" style="margin-top: 0.25rem;">Build Heavily Themed Custom Installers with <code>_support\\</code> Staging, Registry, Shortcuts &amp; UAC</h2>
      <p>
        Ever wished you could build a richly illustrated, non-rectangular or full-canvas installation experience that standard
        wizard templates simply cannot express—without losing clean rollback or Windows <em>Installed apps</em> registration?
        In <strong>Community</strong> and <strong>Architect</strong> editions, <strong>Showcase Studio</strong> unlocks the
        <code>installer.*</code> <a href="/raggiescript"><code>RaggieScript</code></a> namespace directly inside your
        <code>.rssp</code> project:
      </p>
      <div class="grid-2x2" style="margin-bottom: 0;">
        <article class="card card-highlight">
          <h3>1. Self-Extracting <code>_support\\</code> Payload Directory</h3>
          <p style="margin-bottom: 0;">
            Designate any files or folders to travel inside an embedded <code>_support\\</code> staging archive inside your single
            <code>.exe</code>, then unpack or <code>fs.copy()</code> / <code>fs.extract()</code> them onto the PC with live canvas
            progress bars and automatic temp cleanup.
          </p>
        </article>
        <article class="card card-highlight">
          <h3>2. Selectable UAC Manifests (<code>asInvoker</code> | <code>highestAvailable</code> | <code>requireAdministrator</code>)</h3>
          <p style="margin-bottom: 0;">
            Stamp your exact Win32 execution level onto the compiled Showcase <code>.exe</code>—or browse lore/music un-elevated as
            <code>asInvoker</code> and trigger single-UAC split-worker elevation only when the user clicks <strong>Install</strong>!
          </p>
        </article>
        <article class="card">
          <h3>3. Full Registry, Start Menu / Desktop Shortcuts &amp; File Copy APIs</h3>
          <p style="margin-bottom: 0;">
            Call <code>reg.writeString</code> / <code>reg.writeDword</code>, <code>shortcut.create</code>, and <code>fs.copyTree</code>
            directly from hotspot events—with every mutating call automatically journaled to <code>.rsw-rollback.jnl</code> for
            clean cancellation rollback and native <code>Uninstall.exe</code> generation!
          </p>
        </article>
        <article class="card">
          <h3>4. Official Front-Door of the 8-Tool RaggieSoft Studio Suite</h3>
          <p style="margin-bottom: 0;">
            Powers the interactive Suite Showcase front-end of RaggieSoft Studio itself—detecting already-installed tools via
            <code>msi.isInstalled</code> and handing off seamlessly to our monotonic Dual-Bar Suite engine.
          </p>
        </article>
      </div>
    </section>

    <section class="lms-sandbox" aria-labelledby="showcase-live-sim-heading" x-data="{ skin: 'bmp95', uacMode: 'asInvoker', uiaAnnouncement: 'Button 1 of 3: Install Collector Suite (Alt+I). Launches transactional _support extraction.', scriptTrace: '[READY] ShowcaseStub.exe booted in 19ms (AutoPlayAudio=false, UIA Peers=3).' }">
      <span class="eyebrow">Interactive Runtime Canvas Simulator • UI Automation + RaggieScript Trace</span>
      <h2 id="showcase-live-sim-heading" style="margin-top: 0.25rem;">Test a Live Showcase Canvas Across 1990s <code>.BMP</code>, <code>FluentMica</code> &amp; High Contrast</h2>
      <div class="btn-row" role="group" aria-label="Switch Live Showcase Canvas Skin" style="margin-bottom: 1rem;">
        <button type="button" class="btn" :class="skin === 'bmp95' ? 'btn-primary' : 'btn-outline'" @click="skin = 'bmp95'; scriptTrace = '[THEME] Switched to 1990s #008080 .BMP + #C0C0C0 3D bevels (IntegerPixelScale=true).'">1990s #008080 .BMP Skin</button>
        <button type="button" class="btn" :class="skin === 'mica11' ? 'btn-primary' : 'btn-outline'" @click="skin = 'mica11'; scriptTrace = '[THEME] Switched to Windows 11 DWMSBT_MAINWINDOW FluentMica 16:9 layout.'">Windows 11 FluentMica</button>
        <button type="button" class="btn" :class="skin === 'hc' ? 'btn-primary' : 'btn-outline'" @click="skin = 'hc'; scriptTrace = '[A11Y] SPI_GETHIGHCONTRAST active: decorative bitmaps replaced with OS semantic colors.'">OS High-Contrast Theme</button>
      </div>

      <div class="lms-sim-card" :style="skin === 'bmp95' ? 'background:#008080; color:#0f172a; border:3px outset #e2e8f0;' : (skin === 'hc' ? 'background:#000000; color:#ffffff; border:2px solid #ffff00;' : '')">
        <div :style="skin === 'bmp95' ? 'background:#c0c0c0; padding:1rem; border:2px outset #ffffff;' : ''">
          <p style="margin-top: 0; font-weight: 700;">Collector's Box Set — Interactive Canvas Hotspots (Click or Tab + Enter):</p>
          <div class="btn-row" style="margin-top: 0.5rem;">
            <button type="button" class="btn btn-primary" @click="uiaAnnouncement = 'Installing from _support\\\\CoreApp to Program Files (Overall Progress: 100%, Rollback Journal Verified).'; scriptTrace = '[RSSC] installer.runTransaction -> fs.copyTree(sys.supportDir / &quot;CoreApp&quot;, destDir) + reg.writeString + shortcut.create [OK]'">1. &amp;Install App from _support</button>
            <button type="button" class="btn btn-outline" :style="skin === 'bmp95' ? 'background:#e2e8f0; color:#0f172a; border:2px outset #ffffff;' : (skin === 'hc' ? 'color:#ffff00; border-color:#ffff00;' : '')" @click="uiaAnnouncement = 'Copied bonus PDF/UA-1 liner notes to Documents folder.'; scriptTrace = '[RSSC] fs.copy(sys.supportDir / &quot;LinerNotes-PDFUA.pdf&quot;, sys.documentsDir) [OK]'">2. Copy Bonus &amp;Liner Notes</button>
            <button type="button" class="btn btn-outline" :style="skin === 'bmp95' ? 'background:#e2e8f0; color:#0f172a; border:2px outset #ffffff;' : (skin === 'hc' ? 'color:#ffff00; border-color:#ffff00;' : '')" @click="uiaAnnouncement = 'Playing commentary track with synchronized WebVTT captions enabled.'; scriptTrace = '[RSSC] audio.play(&quot;commentary.opus&quot;, captions: &quot;commentary.vtt&quot;, autoPlay: false) [OK]'">3. Play Captioned &amp;Audio Preview</button>
          </div>
        </div>
        <pre class="lms-log-pre" aria-live="polite" style="margin-top: 0.85rem;">[Narrator / NVDA UIA]: <span x-text="uiaAnnouncement"></span>
<span x-text="scriptTrace"></span></pre>
      </div>
    </section>

    ${Ce({productName:"RaggieSoft Showcase Studio",statusNote:"v0.5.2 Static /MT C++20 Shipping (x64 & ARM64) • Shared DRY Studio Canvas + _support\\ Installers",essentialsSummary:"Visual <code>.rssp</code> 1990s <code>.BMP</code> &amp; Windows 11 <code>FluentMica</code> menus, Rect &amp; Polygon hotspots, <code>.vtt</code> audio, &amp; 4-way focus routing.",developerSummary:"Adds <code>RaggieScript</code> (<code>showcase.*</code> reactive menus &amp; live <code>MsiUpgradeCode</code> state switching), templates, &amp; CI/CD.",architectSummary:"Adds Bespoke Full-Canvas Self-Extracting Installers (<code>_support\\</code>, <code>fs.*</code>, <code>reg.*</code>, <code>shortcut.*</code>, UAC), Suite front-door, Kiosk Mode, &amp; Auto-VPAT 2.5."})}
  `}function dn(){return`
    <section class="hero" aria-labelledby="hero-title" x-data="{ previewTab: 'aero' }">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Studio Flagship • v0.10.0 Shipping for Windows 11 x64 &amp; ARM64</span>
          <h1 id="hero-title">RaggieSoft Installer Studio — Install Without Limits.</h1>
          <p class="lead">
            Now in <strong><code>v0.10.0</code></strong> with our <strong>3-Mode Convertible Commercial UI Shell</strong>
            (<em>Workstation Classic</em>, <em>Fluent Compact <code>Ctrl+P</code></em>, &amp; <em>Tabbed Ribbon</em>—live-switchable
            per-tool or suite-wide) and <strong>11 bespoke <code>16px</code>&ndash;<code>256px</code> ARGB <code>.ico</code> assets</strong>!
            Compile genuine relational Windows Installer (<code>.msi</code>) databases, <strong>RaggieScript MSI</strong>
            (<code>RsscMsiCa.dll</code>), 64-bit Merge Modules (<code>.msm</code>), Binary-Delta Patches (<code>RsPatch.exe</code>),
            <strong>Multi-Step Unified Suites</strong>, <strong>Read-Only Verified Add-On Installers</strong>, <code>LZMS</code>
            Self-Extractors, <strong>RaggieScript EXE</strong>, and <strong><code>DialogSampler.exe</code></strong> in zero-dependency
            static <code>/MT</code> Win32 C++20.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="${pe}">Download Installer Studio v0.10.0 (Auto-Detects CPU)</a>
            <a class="btn btn-outline" href="${Ae}">Full Offline v0.10.0 (x64 + ARM64 in One EXE)</a>
            <a class="btn btn-outline" href="${Ve}">Studio Suite v0.10.0</a>
            <a class="btn btn-outline" href="#v0100-tour">Tour Convertible UI &amp; Icons &darr;</a>
            <a class="btn btn-outline" href="/download/previous-versions#installer-studio">Previous Versions (v0.5.0&ndash;v0.9.3)</a>
            <a class="btn btn-outline" href="/installer-studio/editions">Editions &amp; Matrix</a>
          </div>
          ${me()}
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${Hr}"
            width="1200"
            height="960"
            alt="Collector's Edition 3D boxed software render of RaggieSoft Installer Studio — Install Without Limits (Native C++20 for x64 and ARM64)."
          />
        </figure>
      </div>

      <div style="margin-top: 2rem; border-top: 1px solid var(--border); padding-top: 1.5rem;">
        <div class="btn-row" role="tablist" aria-label="Installer Output and Source Preview">
          <button type="button" class="btn" :class="previewTab === 'aero' ? 'btn-primary' : 'btn-outline'"
                  role="tab" :aria-selected="String(previewTab === 'aero')" @click="previewTab = 'aero'">
            1. C++20 AeroWizard &amp; Glass UI
          </button>
          <button type="button" class="btn" :class="previewTab === 'wiz97' ? 'btn-primary' : 'btn-outline'"
                  role="tab" :aria-selected="String(previewTab === 'wiz97')" @click="previewTab = 'wiz97'">
            2. Native MSI.DLL Dialog Tables
          </button>
          <button type="button" class="btn" :class="previewTab === 'rsip' ? 'btn-primary' : 'btn-outline'"
                  role="tab" :aria-selected="String(previewTab === 'rsip')" @click="previewTab = 'rsip'">
            3. AI-Friendly .rsip v0.9 Manifest
          </button>
        </div>

        <div x-show="previewTab === 'aero'" style="margin-top: 1rem;">
          <pre aria-label="Modern Win32 AeroWizard and RaggieSoft Glass SetupWizard.exe Preview">+--------------------------------------------------------------------------+
|  RAGGIESOFT  •  SAMPLE STUDIO APP SETUP                        [ - ][ x ]|
|  Choose how you would like to install Sample Studio App         [60x60]  |
+--------------------------------------------------------------------------+
|  [48x48 Bolt]    (o) Express Setup (Recommended)                         |
|                      One-click setup into default folder &amp; shortcuts     |
|  [48x48 Cube]    ( ) Compact Core Setup                                  |
|                      Essential core feature files with minimal footprint |
|  [48x48 Sliders] ( ) Custom Setup (Choose Features, Folder &amp; Shortcuts)  |
|                      Pick MSI SelectionTree features, path &amp; extensions  |
|                                                                          |
|  [Sample Studio • WCAG 2.2 AA]          [ &lt; Back ] [ &amp;Next &gt; ] [ Cancel ]|
+--------------------------------------------------------------------------+</pre>
        </div>

        <div x-show="previewTab === 'wiz97'" style="margin-top: 1rem; display: none;">
          <pre aria-label="Native MSI.DLL Express vs Custom Dialog Table Preview">+--------------------------------------------------------------------------+
|  Sample Studio App Setup — Native MSI.DLL Dialog Table (370x270 DLU)     |
+--------------------------------------------------------------------------+
|  Choose Setup Mode (SetupTypeDlg -&gt; CustomizeDlg / VerifyReadyDlg)       |
|                                                                          |
|  Every compiled .msi also carries the full Express / Compact / Custom +  |
|  SelectionTree + BrowseDlg + Quick Check &amp; Repair (pecms) vs Full        |
|  Reinstall (vomus) workflow directly in relational MSI SQL tables—plus   |
|  custom [MsiDialog.*] &amp; [MsiControl.*] forms designed in the IDE!        |
|                                                                          |
|                                         [ &lt; Back ] [ Next &gt; ] [ Cancel ] |
+--------------------------------------------------------------------------+</pre>
        </div>

        <div x-show="previewTab === 'rsip'" style="margin-top: 1rem; display: none;">
          <pre aria-label="Plain-Text .rsip v0.5 Project Manifest Example">; Comment-preserving .rsip v0.5 manifest — survives GUI edits byte-for-byte!
[Package]
Name              = Sample Studio IDE
Version           = 1.0.0
Manufacturer      = Sample Studio
UpgradeCode       = {8F4E20A1-7C93-4D62-9B44-1029384756AB}
Architecture      = $(ARCH)
Scope             = machine

[Install]
DefaultSubdir     = Sample StudioIDE
MainExecutable    = SampleIde.exe

[UI]
WizardLayout      = aerowizard
SetupTypePreset   = express_custom
InstallButtonText = &amp;Install

[Prerequisite.DotNet10]
Preset            = DotNet10Desktop
Distribution      = download
RebootExitCodes   = 3010, 1641, 23

[Payload.App]
Source            = ..publishwin-$(ARCH)SampleIde.exe</pre>
        </div>
      </div>
    </section>

    <section id="v0100-tour" aria-labelledby="is-v0100-tour-heading">
      <span class="eyebrow">Headline Feature in v0.10.0 • Click Any Screenshot for Full 1:1 Native Resolution</span>
      <h2 id="is-v0100-tour-heading" style="margin-top: 0.25rem;">v0.10.0 Spotlight: 3-Mode Convertible Commercial UI &amp; 11-Asset Multi-DPI .ico Suite</h2>
      <p>
        Inspired by classic commercial IDEs and LibreOffice's user-selectable interface philosophy, <strong><code>v0.10.0</code></strong>
        replaces top grids of wide text buttons with a live-switchable vector shell (<em>Workstation Classic</em>,
        <em>Fluent Compact <code>Ctrl+P</code></em>, and <em>Tabbed Ribbon</em>) plus 11 bespoke 7-frame ARGB Windows 11
        application and Explorer document icons:
      </p>
      <div class="shot-grid">
        ${fo.map(M).join(`
`)}
      </div>
    </section>

    <section class="calc-panel" aria-labelledby="roadmap-heading">
      <span class="eyebrow">28 Years in the Making (1998–2026) • Why I Built This</span>
      <h2 id="roadmap-heading" style="margin-top: 0.25rem;">From Visual Basic 6.0 in 1998 to Zero-Bloat Win32 C++20</h2>
      <p>
        Ever since I started learning Visual Basic 6.0 back in 1998, I spent 28 years searching for the right Windows
        installation tool—shipping software across more than a dozen packaging engines spanning every era of Windows
        deployment: the limited-edition setup wizard bundled in the Visual Studio 6.0 box, classic procedural script
        installers, 3D-beveled commercial suites, interactive CD-ROM multimedia autorun builders (yes, at one point I even
        tried bending an autorun menu builder into an application installer!), lightweight open-source script packagers, and
        heavyweight enterprise MSI and XML toolchains.
      </p>
      <p>
        Every Windows installer ultimately marshals calls down into the exact same <code>msi.dll</code> and
        <code>cabinet.dll</code> libraries Microsoft already ships inside <code>C:\\Windows\\System32</code>. Yet every tool I
        tried forced a painful tradeoff between multi-gigabyte IDE bloat, 32-bit legacy debt, opaque binary project files,
        steep XML boilerplate, or broken Windows 11 Dark Mode and screen-reader accessibility.
      </p>
      <p>
        <strong>RaggieSoft Installer Studio</strong> takes everything those eras got right—plain-text diffable manifests,
        authentic relational <code>.msi</code> compliance, hierarchical tree editors, single-file <code>LZMS</code> solid
        compression, and classic-to-modern wizard ergonomics—and rebuilds it from first principles as original, MIT-licensed
        native Win32 C++20 software for <code>x64</code> and <code>ARM64</code>.
      </p>
      <div class="card-grid" style="margin-top: 1.25rem;">
        <article class="card">
          <div>
            <h3>Shipping Today in Technical Preview (<code>v0.10.0</code>)</h3>
            <ul class="feature-list">
              <li><strong>3-Mode Convertible Commercial UI Shell &amp; 11 Multi-DPI <code>.ico</code> Assets (<code>v0.10.0</code>)</strong>: Live-switchable <em>Workstation Classic</em>, <em>Fluent Compact (<code>Ctrl+P</code>)</em>, and <em>Tabbed Ribbon</em> chrome (synced per-tool or suite-wide with zero restart), default <code>SW_SHOWMAXIMIZED</code> startup, rightmost <code>&amp;Help</code> menus, and 11 bespoke 7-frame ARGB <code>.ico</code> emblems across every executable and Explorer document type</li>
              <li><strong>All 11 Era-Spanning Wizard Styles &amp; Interactive <code>DialogSampler.exe</code></strong>: Switch from 1995 <strong>Microsoft ACME <code>#008080</code> Teal</strong>, <strong><code>#000080</code> Cobalt Backdrop</strong>, &amp; <em>Classic Wizard &rsquo;95</em> through <em>Windows Aero Wizard</em>, <em>Windows 11 Fluent Mica</em>, &amp; <em>Compact Single-Dialog Setup</em> across every project type—and preview all 11 styles &times; 7 personas live in <code>DialogSampler.exe</code> with WCAG 2.2 AA Auto-Contrast</li>
              <li><strong>Multi-Step Unified Suites, Read-Only Verified Add-Ons &amp; <code>RaggieScript MSI</code></strong>: Ship <code>PackageKind = suite</code> (<code>embedded | side-by-side | web</code> + Maintenance Mode &amp; 100% Cancel LIFO undo), host-aware <code>PackageKind = addon</code> content packs with read-only location verification, and <code>Engine = raggiescript-msi</code> (<code>RsscMsiCa.dll</code>)</li>
              <li><strong>Complete Servicing (<code>RsPatch.exe</code> + DRY <code>RsUpdate.exe</code>) &amp; Offline <code>.rswlic</code> Licensing</strong>: Declarative <code>[Upgrade]</code> Major/Minor/Small servicing, <code>msdelta.dll</code> binary deltas, 100% DRY <code>apps-manifest.json</code> static-CDN updates, Dual-Layer Azure Artifact Signing, and <code>&lt;0.2ms</code> ECDSA P-256 offline licensing (<a href="/installer-studio/editions"><code>Community == 100% Architect</code> parity</a>)</li>
            </ul>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="/installer-studio/screenshots">Take the Visual Screenshot Tour &rarr;</a>
            <a class="btn btn-outline" href="/installer-studio/editions">Compare All 4 Editions</a>
            <a class="btn btn-outline" href="/installer-studio/faq">Frequently Asked Questions</a>
          </div>
        </article>
        <article class="card">
          <div>
            <h3>Focused Path to <code>v1.0.0 GA</code> (Dogfood North Star)</h3>
            <ul class="feature-list">
              <li><strong><code>v0.6.0</code> &amp; <code>v0.7.0</code> (Shipped) — SFX <code>.EXE</code>, Disk Spanning, <code>RaggieScript</code> &amp; Dual Dialog Stages</strong>: <code>rswsfx.exe</code> + <code>%TEMP%</code> software wrappers, multi-disc <code>CAB1..N.cab</code> sets, <code>RSWBC2</code> bytecode VM, turnkey <code>RsDialog</code> functions, and shared C++ &amp; <code>370&times;270</code> <code>MSI.DLL</code> WYSIWYG designers</li>
              <li><strong><code>v0.8.0</code> (Shipped) — Complete Servicing, <code>RsPatch.exe</code>, DRY <code>RsUpdate.exe</code> &amp; Offline <code>.rswlic</code></strong>: Declarative <code>[Upgrade]</code> servicing, <code>--plan-update</code> Component-Rule verifier, binary-delta patching, and zero-telemetry NIST P-256 ECDSA offline licensing</li>
              <li><strong><code>v0.9.0</code>&ndash;<code>v0.10.0</code> (Shipped) — Convertible Commercial UI, 11 Multi-DPI <code>.ico</code> Assets, Suites, Verified Add-Ons &amp; <code>DialogSampler.exe</code></strong>: 3-mode live-switchable Studio Shell, 11 custom Windows 11 icons, DVD/Web Workload Suites with Maintenance Mode &amp; LIFO rollback, 11-style verified <code>[HostApp]</code> Add-Ons, hybrid <code>RaggieScript MSI</code>, and interactive <code>DialogSampler.exe</code></li>
              <li><strong><code>v1.0.0 GA</code> (Next Release) — AI-First Packaging Engine, Clean-Room Importers &amp; Production Cutover</strong>: Built-in local <code>instbuild --mcp</code> server over <code>stdio</code>, <code>--init-ai</code> <code>AGENTS.md</code> scaffolding, <code>--format=json|sarif</code> + <code>--fix</code>, <code>rsip.ebnf</code> + JSON Schemas, clean-room <code>.msi</code> / <code>.slnx</code> / VB6 <code>.vbp</code> Reg-Free COM importers, Signing Studio, <code>--emit-winget</code>, and Major Upgrade cutover to <code>%PROGRAMFILES%\\RaggieSoft\\RaggieSoft Studio\\Installer Studio</code></li>
            </ul>
          </div>
          <a class="btn btn-primary" href="/installer-studio/roadmap">Read Full v1.0 Engineering Roadmap</a>
        </article>
      </div>
    </section>

    <section aria-labelledby="matrix-heading">
      <span class="eyebrow">Core Engineering Design Principles</span>
      <h2 id="matrix-heading">The "Zero-Bloat" Architecture Matrix</h2>
      <div class="table-wrap">
        <table>
          <caption>Technical Architecture Goals for RaggieSoft Installer Studio</caption>
          <thead>
            <tr>
              <th scope="col">Design Pillar</th>
              <th scope="col">RaggieSoft Installer Studio</th>
              <th scope="col">Why It Matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Toolchain Footprint</th>
              <td><strong>Compact static <code>/MT</code> binaries</strong> (<code>InstallerStudio.exe</code>, <code>instbuild.exe</code>, <code>SetupWizard.exe</code>, <code>msiprism.exe</code> &amp; <code>RaggieSoftHelp.exe</code>)</td>
              <td>Instant cold startup on local developer workstations and CI runners without multi-gigabyte framework installs.</td>
            </tr>
            <tr>
              <th scope="row">Runtime Dependencies</th>
              <td><strong>Zero third-party DLLs</strong> (<code>System32\\msi.dll</code>, <code>cabinet.dll</code>, <code>gdiplus.dll</code> &amp; <code>Msftedit.dll</code> only)</td>
              <td>Even the offline <code>F1</code> Help Viewer runs natively in C++20 on stock Windows 11 (<code>x64</code> &amp; <code>ARM64</code>) with zero <code>.NET</code> or <code>WebView2</code> requirements.</td>
            </tr>
            <tr>
              <th scope="row">Tree-First Visual IDE</th>
              <td><strong>12 Views + 20 32-Bit ARGB Vector Tree Icons</strong></td>
              <td>Dedicated <strong>Features</strong>, <strong><code>RegEdit</code> Registry</strong>, <strong>Dual Folder</strong>, <strong>Runtimes</strong>, and <strong>Shortcuts</strong> trees with <code>DarkMode_Explorer</code> chevrons.</td>
            </tr>
            <tr>
              <th scope="row">Windows Installer Rules</th>
              <td><strong>ICE18, ICE38, ICE64 &amp; ICE80 Enforced</strong></td>
              <td>Validates Single-Directory Component rules, <code>HKCU</code> user-profile KeyPaths, <code>CreateFolder</code>, and 64-bit component attributes before <code>msi.dll</code> runs.</td>
            </tr>
            <tr>
              <th scope="row">White-Label &amp; Parity</th>
              <td><strong><a href="/installer-studio/editions"><code>Community == Architect</code></a> + 100% Author-Owned <code>VERSIONINFO</code></strong></td>
              <td>Community Edition enjoys full Architect feature parity across all 4 tiers (<code>Community</code>, <code>Essentials</code>, <code>Developer</code>, <code>Architect</code>), and compiled <code>Setup.exe</code> / <code>.msi</code> files carry your publisher identity with zero watermarks.</td>
            </tr>
            <tr>
              <th scope="row">AI Agent Native</th>
              <td><strong><code>--emit-ai-spec</code> + <code>--diagnostics=json</code></strong></td>
              <td>Coding agents read deterministic <code>/installer-studio/llms-full.txt</code> and <code>SKILL.md</code> specs to write, lint, and compile installers from scratch.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="suite-heading">
      <span class="eyebrow">Five Native Binaries in One Cohesive Toolkit</span>
      <h2 id="suite-heading">Toolkit Spotlight: IDE, CLI Compiler, Setup Wizard, MSI Prism &amp; Help Viewer</h2>
      <div class="card-grid">
        <article class="card">
          <div>
            <h3><code>InstallerStudio.exe</code> — 12-View Tree-First IDE</h3>
            <p>
              Features a 4-category sidebar tree, dedicated <strong>Features</strong> and <strong><code>RegEdit</code> Registry</strong>
              trees (with <code>.REG</code> import), Dual Folder &amp; Contents trees, 8 guided Win32 <strong>AeroWizards</strong>,
              Dual Dialog Designers, and a 100% comment-preserving <code>.rsip</code> AST!
            </p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/screenshots">Explore IDE Screenshots</a>
        </article>

        <article class="card card-highlight">
          <div>
            <h3><code>instbuild.exe</code> — Headless CI &amp; AI Spec Compiler</h3>
            <p>
              Sub-millisecond <code>--validate --diagnostics=json</code> linting, automated <code>--emit-vpat</code> WCAG 2.2 AA
              conformance reports, and built-in <code>--emit-ai-spec</code> generation (<code>llms.txt</code>, <code>llms-full.txt</code>,
              <code>SKILL.md</code>) emitted directly from the C++20 <code>constexpr</code> grammar.
            </p>
          </div>
          <a class="btn btn-primary" href="/installer-studio/llms-full.txt">View Complete /llms-full.txt</a>
        </article>

        <article class="card">
          <div>
            <h3><code>msiprism.exe</code> &amp; <code>RaggieSoftHelp.exe</code></h3>
            <p>
              Inspect relational SQL tables grouped across 5 schema categories in 64-bit Dark Mode with <strong>MSI Prism</strong>,
              and browse searchable offline HTML5 documentation in under 5ms via Named Pipe <code>F1</code> IPC inside
              <strong>RaggieSoft Help Viewer</strong>.
            </p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/docs">Browse Distributed Manual</a>
        </article>
      </div>
    </section>
  `}function cn(){return`
    <section class="hero" aria-labelledby="editions-page-title">
      <span class="eyebrow">Official Product Matrix • Community == 100% Architect Parity</span>
      <h1 id="editions-page-title">Editions, Feature Matrix &amp; RaggieScript</h1>
      <p class="lead">
        <strong>RaggieSoft Installer Studio</strong> is organized into four clear editions—<strong>Community</strong>,
        <strong>Essentials</strong>, <strong>Developer</strong>, and <strong>Architect</strong>—built around two permanent
        commitments: <strong>Community Edition maintains 100% technical feature parity with Architect Edition</strong> for
        hobbyists, solo creators, educators, and open-source maintainers, and <strong>runtime WCAG 2.2 AA accessibility and
        Authenticode signing are never paywalled in any commercial tier</strong>.
      </p>
      <p style="margin-top: 0.5rem; color: var(--text-muted);">
        <em>Commercial licensing opens alongside <code>v1.0.0 GA</code>; during active Technical Preview, <code>v0.10.0</code> (plus all historical releases from <code>v0.5.0</code> onward) is free to download and evaluate with full Architect parity unlocked.</em>
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${pe}">Download Technical Preview v0.10.0 (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${Ae}">Full Offline v0.10.0 (x64 + ARM64 in One EXE)</a>
        <a class="btn btn-outline" href="/download/previous-versions#installer-studio">Previous Versions Archive</a>
        <a class="btn btn-outline" href="#edition-comparison-matrix">Jump to Full Matrix &darr;</a>
      </div>
      ${me()}
    </section>

    <section aria-labelledby="four-editions-heading">
      <span class="eyebrow">At-a-Glance Tier Positioning</span>
      <h2 id="four-editions-heading" style="margin-top: 0.25rem;">Four Named Editions Built Around Real Engineering Workflows</h2>
      <div class="pipeline-grid">
        <article class="pipeline-step">
          <span class="pipeline-num">Free • Hobbyist, Solo, EDU &amp; OSS</span>
          <h3>Community Edition</h3>
          <p>
            <strong>100% feature parity with Architect Edition (<code>Community == Architect</code>)</strong>. Every MSI table,
            <code>RaggieScript</code> compiler, custom dialog designer, <code>.MSM</code> builder, <code>.MSP</code> patcher,
            <code>.rsis</code> Suite chainer, and VPAT 2.5 generator unlocked with <strong>zero watermarks</strong>.
          </p>
        </article>

        <article class="pipeline-step">
          <span class="pipeline-num">Commercial Tier 1 • 1 Workstation</span>
          <h3>Essentials Edition</h3>
          <p>
            Guided, no-code commercial packaging: relational <code>.MSI</code> + Universal <code>Setup.exe</code>
            (<code>x64</code> &amp; <code>ARM64</code>), Folder/<code>.ZIP</code> Self-Extractor (<code>sfx</code> +
            <code>%TEMP%</code> wrapper), 6 AeroWizards, 11 Wizard Styles, Pre-MSI Runtimes, <strong><code>.MSM</code>
            consumption</strong>, and <strong>Major Upgrades</strong>.
          </p>
        </article>

        <article class="pipeline-step">
          <span class="pipeline-num">Commercial Tier 2 • + CI/CD Agents</span>
          <h3>Developer Edition</h3>
          <p>
            Everything in <strong>Essentials</strong> plus <strong>compiling new <code>.MSM</code> Merge Modules</strong>,
            <strong><code>RaggieScript</code> (<code>.rssc</code>)</strong> &amp; <strong>RaggieScript EXE</strong>
            (<code>Engine = raggiescript</code>), From-Scratch C++ &amp; <code>MSI.DLL</code> Dialog Designers, VS/VB6 importers,
            <code>msiprism.exe</code>, <code>RsUpdate.exe</code> (DRY <code>apps-manifest.json</code>), and commercial CI/CD runners.
          </p>
        </article>

        <article class="pipeline-step">
          <span class="pipeline-num">Commercial Tier 3 • Enterprise &amp; 508</span>
          <h3>Architect Edition</h3>
          <p>
            Everything in <strong>Developer</strong> plus <strong>Multi-Product Unified <code>.rsis</code> Suites</strong>
            (<em>Showcase Studio</em> front-door + dynamic <code>ARPSYSTEMCOMPONENT</code>), <strong><code>.MSP</code>
            binary-delta patches &amp; <code>.MST</code> transforms</strong>, Disk Spanning / <code>msiexec /a</code>,
            <code>.rswpak</code> CDN packs, and <strong>Automated HTML5 VPAT 2.5</strong>.
          </p>
        </article>
      </div>
    </section>

    <section id="edition-comparison-matrix" class="calc-panel" aria-labelledby="matrix-table-heading" x-data="{ matrixCat: 'all' }">
      <span class="eyebrow">Complete Capability Breakdown</span>
      <h2 id="matrix-table-heading" style="margin-top: 0.25rem;">Product Editions Comparison Matrix</h2>
      <div class="btn-row" role="group" aria-label="Filter product matrix rows by capability group" style="margin-bottom: 1rem;">
        <button type="button" class="btn" :class="matrixCat === 'all' ? 'btn-primary' : 'btn-outline'" @click="matrixCat = 'all'">All Capabilities (25)</button>
        <button type="button" class="btn" :class="matrixCat === 'core' ? 'btn-primary' : 'btn-outline'" @click="matrixCat = 'core'">Core MSI, SFX, UI &amp; Signing</button>
        <button type="button" class="btn" :class="matrixCat === 'dev' ? 'btn-primary' : 'btn-outline'" @click="matrixCat = 'dev'">RaggieScript, .MSM, Dialogs &amp; CI/CD</button>
        <button type="button" class="btn" :class="matrixCat === 'arch' ? 'btn-primary' : 'btn-outline'" @click="matrixCat = 'arch'">Suites, .MSP Deltas &amp; VPAT 2.5</button>
      </div>

      <div class="table-wrap" style="margin-bottom: 0;">
        <table>
          <caption>Feature Comparison Across Community, Essentials, Developer, and Architect Editions of RaggieSoft Installer Studio</caption>
          <thead>
            <tr>
              <th scope="col">Capability / Subsystem</th>
              <th scope="col">Community<br /><small>(Free — Hobbyist, EDU &amp; OSS)</small></th>
              <th scope="col">Essentials<br /><small>(Commercial Tier 1)</small></th>
              <th scope="col">Developer<br /><small>(Commercial Tier 2)</small></th>
              <th scope="col">Architect<br /><small>(Commercial Tier 3)</small></th>
            </tr>
          </thead>
          <tbody>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">100% Publisher-Owned <code>VERSIONINFO</code> (Zero Watermarks)</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">Native <code>x64</code>, <code>ARM64</code> &amp; Universal Single-EXE (Web + Offline)</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">Relational <code>.MSI</code> Compiler + <code>ICE18</code>/<code>38</code>/<code>64</code>/<code>80</code> Linter</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">WCAG 2.2 AA Runtime UI, Dark/Light Mode &amp; Contrast Themes</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">8 Guided AeroWizards, All 11 Wizard Styles Across All Project Types, &amp; <code>DialogSampler.exe</code></th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">Host-Aware Add-On / Content Pack Installers (<code>addon</code> + Read-Only <code>[HostApp]</code> Verification)</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">Built-In Setup Types (<code>Express/Custom</code> &amp; <code>Typical/Compact/Complete</code>)</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">Basic Folder / <code>.ZIP</code> Self-Extractor (<code>sfx</code> + <code>%TEMP%</code> Wrapper)</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">Standalone Self-Extractor Desktop Utility (<code>rswsfx.exe</code>)</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">Pre-MSI Runtime Prerequisites (<code>.NET 11 / 10</code>, <code>WebView2</code>, <code>VC++</code>)</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row">Dual-Layer Authenticode &amp; Microsoft Azure Artifact Signing</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core'">
              <th scope="row"><strong>Consume</strong> Existing <code>.MSM</code> Merge Modules (<code>[MergeModule.*]</code>)</th>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'core' || matrixCat === 'arch'">
              <th scope="row">Application Version Servicing (<code>1.0.0</code> &rarr; <code>1.0.1</code>)</th>
              <td><strong>Major + <code>.MSP</code> Delta</strong></td>
              <td><strong>Major Upgrade Only</strong><br /><small>(Fresh <code>ProductCode</code>)</small></td>
              <td><strong>Major Upgrade Only</strong><br /><small>(Fresh <code>ProductCode</code>)</small></td>
              <td><strong>Major + <code>.MSP</code> Binary-Delta</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'dev'">
              <th scope="row"><strong>Create / Compile</strong> New <code>.MSM</code> Merge Modules (<code>PackageKind = msm</code>)</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'dev'">
              <th scope="row"><code>RaggieScript</code> (<code>.rssc</code>), <strong>RaggieScript MSI</strong> (<code>Engine = raggiescript-msi</code> + <code>RsscMsiCa.dll</code>), &amp; <strong>RaggieScript EXE</strong> (<code>Engine = raggiescript</code>)</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'dev'">
              <th scope="row">From-Scratch C++ (<code>[Dialog.*]</code>) &amp; <code>370&times;270</code> <code>MSI.DLL</code> Dialog Designers</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'dev'">
              <th scope="row">Custom Author-Defined <code>[SetupType.&lt;Id&gt;]</code> Cards &amp; <code>@include</code> <code>.rsii</code> Libraries</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'dev'">
              <th scope="row">Solution &amp; Legacy Importers (<code>.slnx</code>, <code>.csproj</code>, VB6 <code>.vbp</code> Reg-Free COM, <code>.msi</code>)</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'dev'">
              <th scope="row"><code>msiprism.exe</code> 64-Bit SQL Inspector, <code>RsUpdate.exe</code> &amp; <code>--emit-winget</code></th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'dev'">
              <th scope="row">Headless CI/CD Build Agents (GitHub Actions / Azure DevOps)</th>
              <td>OSS &amp; Personal Repos</td>
              <td>1 Workstation Seat</td>
              <td><strong>Commercial CI/CD</strong></td>
              <td><strong>Commercial CI/CD</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'arch'">
              <th scope="row">Multi-Product Unified <code>.rsis</code> Suites + <em>Showcase Studio</em> Front-Door</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'arch'">
              <th scope="row"><code>.MSP</code> Binary-Delta Patches (<code>RsPatch.exe</code>, <code>--plan-update</code>) &amp; <code>.MST</code> Transforms</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'arch'">
              <th scope="row">Multi-Volume Disk Spanning (<code>CAB1..N.cab</code>), Loose Media &amp; <code>msiexec /a</code></th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'arch'">
              <th scope="row">Granular On-Demand CDN Feature Packs (<code>.rswpak</code>)</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'arch'">
              <th scope="row">Automated HTML5 VPAT 2.5 Conformance Report Generator (<code>--emit-vpat</code>)</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
            </tr>
            <tr x-show="matrixCat === 'all' || matrixCat === 'arch'">
              <th scope="row">Windows 11 Pro Sandbox (<code>.wsb</code>) Setup Capture &amp; <code>--emit-sbom</code> (<code>v1.1+</code>)</th>
              <td><strong>Yes</strong></td>
              <td>&mdash;</td>
              <td>&mdash;</td>
              <td><strong>Yes</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="tier-design-notes-heading">
      <span class="eyebrow">Key Licensing &amp; Technical Design Choices</span>
      <h2 id="tier-design-notes-heading" style="margin-top: 0.25rem;">How Essentials, Standalone Self-Extractor &amp; Upgrades Work</h2>
      <div class="grid-2x2">
        <article class="card card-highlight">
          <div>
            <h3>1. Why Community Edition Equals Architect Edition</h3>
            <p>
              Independent hobbyists, students, educators, and open-source maintainers deserve industrial-grade packaging tools
              without crippled dialogs or nag banners. <strong>Community Edition</strong> unlocks 100% of
              <strong>Architect Edition</strong>—from <code>RaggieScript</code> to <code>.rsis</code> Suites and VPAT 2.5—while
              keeping compiled <code>VERSIONINFO</code> and wizard chrome 100% publisher-owned.
            </p>
          </div>
        </article>

        <article class="card">
          <div>
            <h3>2. <code>.MSM</code> Consumption &amp; Major Upgrades in Essentials</h3>
            <p>
              <strong>Essentials Edition</strong> consumes existing 32-bit and 64-bit <code>.MSM</code> Merge Modules
              (<code>[MergeModule.*]</code>) so teams can bundle vendor redistributables cleanly, while reserving new
              <code>.MSM</code> creation for <strong>Developer+</strong>. Shipping <code>1.0.0</code> &rarr; <code>1.0.1</code>
              in <strong>Essentials</strong> performs an atomic <code>MSI.DLL</code> <strong>Major Upgrade</strong> (minting a
              fresh <code>ProductCode</code> under your permanent <code>UpgradeCode</code>) without <code>.MSP</code> patch
              overhead.
            </p>
          </div>
        </article>

        <article class="card">
          <div>
            <h3>3. Standalone Folder / <code>.ZIP</code> Self-Extractor Tool</h3>
            <p>
              In addition to <code>PackageKind = sfx</code> inside the main IDE, our lightweight <strong>Self-Extractor</strong>
              will also ship as a dedicated standalone utility—compressing any folder or <code>.zip</code> into an
              <code>LZMS</code> single-file <code>.exe</code> with selectable UAC level, Dark/Light/Contrast UI, and a
              <strong>Software Installation <code>%TEMP%</code> wrapper</strong> that automatically waits for child process trees
              and classic cleanup helpers like <code>_ISDEL.EXE</code> before scrubbing <code>%TEMP%</code>!
            </p>
          </div>
        </article>

        <article class="card">
          <div>
            <h3>4. Suite-Wide Editions, <code>RaggieScript</code> Everywhere &amp; Dual-Bar Suites</h3>
            <p>
              All <strong>8 RaggieSoft Studio products</strong> (plus All-Access <strong>Studio Suite</strong> bundles,
              including free <em>RaggieSoft Studio Community</em>) share the exact same <code>Community</code>,
              <code>Essentials</code>, <code>Developer</code>, and <code>Architect</code> tiers—with
              <strong><code>RaggieScript</code> (<code>.rssc</code>)</strong> spanning all 8 tools via host-specific subsets and
              Unified Suite Setups rendering <strong>monotonic Overall + Current Component dual progress bars</strong>!
            </p>
          </div>
        </article>
      </div>
    </section>

    <section id="raggiescript-preview" class="calc-panel" aria-labelledby="raggiescript-heading">
      <span class="eyebrow">Shipped Since v0.7.0 • Community, Developer &amp; Architect Editions</span>
      <h2 id="raggiescript-heading" style="margin-top: 0.25rem;"><code>RaggieScript</code> (<code>.rssc</code>) Zero-MSI &amp; Hybrid MSI Scripting Engine</h2>
      <p>
        When you want full programmatic control—either with <strong>zero <code>msi.dll</code> dependency</strong> and zero
        <code>Global_MSIExecute</code> mutex contention (<code>Engine = raggiescript</code>) OR embedded inside a relational
        <code>.msi</code> via <code>RsscMsiCa.dll</code> (<code>Engine = raggiescript-msi</code>)—<strong><code>RaggieScript</code>
        (<code>.rssc</code>)</strong> compiles clean C# / TypeScript-style curly-brace scripts directly into compact
        <code>RSWBC2</code> SHA-256 bytecode (<code>&lt; 50 KB</code> static <code>/MT</code> C++20 VM with
        <code>/DELAYLOAD:msi.dll</code>).
      </p>
      <ul class="feature-list">
        <li><strong>Compile-Time Phase Isolation</strong>: <code>wizard { ... }</code> is strictly side-effect-free UI and pre-flight probing with an automatic <strong><code>&larr; Back</code></strong> navigation state stack (calling mutating operations inside <code>wizard</code> is caught at compile time via <code>RSW701</code>).</li>
        <li><strong>Automatic Double-Entry Rollback &amp; Uninstaller Ledger</strong>: Every mutating statement in <code>install { ... }</code> (<code>fs.extract</code>, <code>reg.writeString</code>, <code>shortcut.create</code>, <code>env.appendPath</code>) automatically writes its inverse undo entry to <code>.rsw-rollback.jnl</code> for instant mid-install cancellation rollback and records clean removal metadata for signed native <code>Uninstall.exe</code>.</li>
      </ul>
      <pre aria-label="RaggieScript .rssc Standalone Native Installer Preview">// Standalone RaggieScript (.rssc) project — compiles via: instbuild.exe setup.rssc --arch=x64
package "Sample Studio Workbench" {
  id:        "{9B4E20A1-7C93-4D62-9B44-524147474950}";
  version:   1.2.0;
  publisher: "Sample Studio";
  scope:     Scope.Machine;
  uac:       Uac.AsInvoker;
  style:     WizardStyle.AeroWizard;
}

param installDir: path   = sys.programFiles / "Sample Studio" / "Workbench";
param serverUrl:  string = "https://raggiesoftstudio.com";

payload CoreFiles { from "..\\publish\\win-\${arch}\\*" -&gt; installDir; }

wizard {
  step Welcome     { ui.welcome("Welcome to Sample Studio Workbench"); }
  step Destination { ui.folderPicker(label: "Install &amp;location:", bind: ref installDir); }
  step Endpoint when (!sys.isSilent) {
    ui.textBox(label: "&amp;Server URL:", bind: ref serverUrl);
  }
  step Ready       { ui.readySummary(installButton: "&amp;Install"); }
}

install {
  fs.extract(CoreFiles);
  reg.writeString(Hive.HKLM, "Software\\SampleStudio\\Workbench", "Endpoint", serverUrl);
  shortcut.create(ShortcutLocation.StartMenu, "Sample Studio Workbench", installDir / "Workbench.exe");
}</pre>
      <div class="btn-row" style="margin-top: 1rem;">
        <a class="btn btn-primary" href="/installer-studio/EDITIONS_AND_RAGGIESCRIPT.md">Open Raw Editions &amp; RaggieScript Spec (.md)</a>
        <a class="btn btn-outline" href="/installer-studio/roadmap">View v0.6 &rarr; v1.0 Roadmap</a>
      </div>
    </section>
  `}function ln(){return`
    <section class="hero" aria-labelledby="tour-title">
      <span class="eyebrow">Real Native Win32 C++20 Captures • v0.10.0 on Windows 11</span>
      <h1 id="tour-title">v0.10.0 Visual Tour: Convertible UI, Custom .ico Suite &amp; Full-Size Screenshots</h1>
      <p class="lead">
        Every window on this page is rendered natively at runtime by static <code>/MT</code> Win32 C++20 executables
        (<code>InstallerStudio.exe</code>, <code>DialogSampler.exe</code>, <code>SetupWizard.exe</code>,
        <code>RaggieSoftHelp.exe</code>, and <code>msiprism.exe</code>)—now showcasing <strong><code>v0.10.0</code>'s 3-Mode
        Convertible Commercial UI</strong>, <strong>11 multi-DPI (<code>16px</code>&ndash;<code>256px</code>) ARGB <code>.ico</code>
        assets</strong>, <strong>all 11 selectable era-spanning wizard styles</strong>, and live Dark &harr; Light hot-swapping.
        <strong>Click or press Enter on any screenshot to inspect it at full 1:1 native size.</strong>
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${pe}">Download Installer Studio v0.10.0 (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${Ae}">Full Offline v0.10.0 (x64 + ARM64 in One EXE)</a>
        <a class="btn btn-outline" href="https://raggiesoft.dev/ui-shell">Interactive UI Shell Sandbox</a>
        <a class="btn btn-outline" href="/installer-studio/changelog">v0.10.0 Release Notes</a>
        <a class="btn btn-outline" href="/installer-studio/roadmap">Explore v1.0 Roadmap</a>
      </div>
      ${me()}
    </section>

    <section id="convertible-ui-and-icons" aria-labelledby="tour-v0100-heading">
      <span class="eyebrow">New in v0.10.0 • Live Convertible Commercial UI Shell &amp; 11 Multi-DPI .ico Emblems</span>
      <h2 id="tour-v0100-heading" style="margin-top: 0.25rem;">Featured Tour: Three Live-Switchable UI Modes &amp; Complete Windows 11 Icon Suite</h2>
      <p>
        Switch live via <em>View &rarr; User Interface...</em> (or the top-right <code>UI &#9662;</code> / bottom-right status pill)
        on a <strong>per-tool</strong> or <strong>suite-wide</strong> basis with zero restart—paired with 11 crisp 7-frame ARGB
        application and Explorer document icons across every binary:
      </p>
      <div class="shot-grid">
        ${fo.map(M).join(`
`)}
      </div>
    </section>

    <section aria-labelledby="tour-ide-heading">
      <span class="eyebrow">Part 1 • 12-View Tree-First Visual IDE (InstallerStudio.exe)</span>
      <h2 id="tour-ide-heading" style="margin-top: 0.25rem;">Hierarchical Project Authoring Without Flat Spreadsheet Clutter</h2>
      <p>
        Instead of cramming features, folders, registry keys, runtimes, and shortcuts into flat spreadsheets,
        <code>InstallerStudio.exe</code> organizes every subsystem into keyboard-accessible <code>SysTreeView32</code>
        hierarchies with 20 anti-aliased 32-bit ARGB icons—synchronized 1:1 with a comment-preserving plain-text
        <code>.rsip</code> AST.
      </p>
      <div class="shot-grid">
        ${Kr.map(M).join(`
`)}
      </div>
    </section>

    <section aria-labelledby="tour-wiz-heading">
      <span class="eyebrow">Part 2 • Accessible Customer Runtime (SetupWizard.exe)</span>
      <h2 id="tour-wiz-heading" style="margin-top: 0.25rem;">WCAG 2.2 AA Setup Cards, Live OS Theme Switching &amp; MSI SelectionTree</h2>
      <p>
        Customer-facing installers respect the user's Windows 11 Dark Mode, Light Mode, and Contrast Theme settings from
        the very first pixel—and flip palettes live in under 16ms if sunset hits mid-installation.
      </p>
      <div class="shot-grid">
        ${Xr.map(M).join(`
`)}
      </div>
    </section>

    <section aria-labelledby="tour-tools-heading">
      <span class="eyebrow">Part 3 • Built-In Companion Tools (RaggieSoftHelp.exe &amp; msiprism.exe)</span>
      <h2 id="tour-tools-heading" style="margin-top: 0.25rem;">Instant F1 Offline Documentation &amp; 64-Bit SQL Database Inspection</h2>
      <div class="shot-grid">
        ${Zr.map(M).join(`
`)}
      </div>
    </section>

    <section id="v060-lab-previews" aria-labelledby="tour-lab-heading">
      <span class="eyebrow">Part 4 • Shipped in v0.6.0&ndash;v0.9.3 • Suites, SFX, AeroWizards &amp; Dual Dialog Stages</span>
      <h2 id="tour-lab-heading" style="margin-top: 0.25rem;">Dual WYSIWYG Dialog Designers, Monotonic Dual-Bar Suites &amp; Compact SFX</h2>
      <p>
        Captured directly from our shipping Win32 C++20 builds across <code>v0.6.0</code> through <code>v0.9.3</code>:
      </p>
      <div class="shot-grid">
        ${ea.map(M).join(`
`)}
      </div>
    </section>
  `}function pn(){return`
    <section class="hero" aria-labelledby="roadmap-page-title">
      <span class="eyebrow">Open Engineering Plan • v0.10.0 Shipped &rarr; v1.0.0 GA Dogfood Cutover</span>
      <h1 id="roadmap-page-title">Public Engineering Roadmap</h1>
      <p class="lead">
        <strong>RaggieSoft Installer Studio</strong> is built in the open as original, zero-dependency native Win32 C++20
        software for Windows 11 <code>x64</code> and <code>ARM64</code>. Our <strong><code>v1.0.0 GA</code> North Star</strong>
        is clear and practical: reaching the exact point where <strong>100% of RaggieSoft's own Windows applications, classic
        VB6 utilities (<em>StoreTrainer</em>), interactive novels, and supporter audio archives</strong> are packaged, signed,
        updated, and distributed exclusively with Installer Studio—paired with a genuine, zero-guesswork
        <strong>AI-First Packaging Engine</strong> and permanent
        <strong><a href="/installer-studio/editions">Community == 100% Architect parity</a></strong>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${et}/blob/main/ROADMAP.md">View ROADMAP.md on GitHub</a>
        <a class="btn btn-outline" href="/installer-studio/ROADMAP.md">Open Raw ROADMAP.md</a>
        <a class="btn btn-outline" href="/installer-studio/editions">Editions &amp; Matrix</a>
        <a class="btn btn-outline" href="/installer-studio/screenshots">Visual Tour (v0.10.0)</a>
        <a class="btn btn-outline" href="/installer-studio/faq">Read FAQ</a>
      </div>
    </section>

    <section aria-labelledby="roadmap-matrix-heading">
      <span class="eyebrow">At-a-Glance Schedule</span>
      <h2 id="roadmap-matrix-heading">Milestone Overview Matrix</h2>
      <div class="table-wrap">
        <table>
          <caption>RaggieSoft Installer Studio Milestones from Technical Preview to v1.0.0 GA and Post-1.0</caption>
          <thead>
            <tr>
              <th scope="col">Milestone</th>
              <th scope="col">Primary Focus</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row"><code>v0.1.0</code> – <code>v0.5.1</code></th>
              <td>Selectable Era-Spanning Wizard Styles (<code>FullScreenBlue</code> &amp; <code>FullScreenTeal</code> <code>#008080</code> ACME Callback, <code>Wizard95</code>..<code>FluentMica</code>), Classic &amp; Custom Setup Types, Configurable Outer <code>Setup.exe</code> UAC Level + UAC-Off Admin Gate, Polite Cross-Product <code>Global_MSIExecute</code> Auto-Queue, WCAG Auto-Contrast, Microsoft Azure Artifact Signing, Universal Web &amp; Offline EXEs (<code>x64 + ARM64</code>), 12-View IDE, <code>SelectionTree</code>, Pre-MSI Runtimes, 64-bit <code>.MSM</code>, &amp; native <code>F1</code> Help</td>
              <td><span class="status-pill status-shipped">Shipped</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v0.6.0</code></th>
              <td>Lightweight Self-Extracting <code>.EXE</code> Builder (<code>PackageKind = sfx</code> + <code>%TEMP%</code> Software Wrapper &amp; Standalone <code>rswsfx.exe</code>), Multi-Volume Disk Spanning (<code>CAB1..N.cab</code>), Loose Uncompressed Source Media (<code>msiexec.exe /a</code> Admin Installs), <code>.rswpak</code> Packs, <code>.NET 11</code> presets, Read/Write <code>msiprism.exe</code>, &amp; Monotonic Dual-Bar Suites</td>
              <td><span class="status-pill status-shipped">Shipped</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v0.7.0</code></th>
              <td><strong><code>RaggieScript</code> (<code>.rssc</code>)</strong> <code>RSWBC2</code> VM + <code>fmt</code> + Turnkey <strong><code>RsDialog</code> Wizard Suite</strong> (<code>RsWelcome</code>..<code>RsFinish</code>), Shared <code>RaggieSoftVisualCanvas</code> <strong>Dual WYSIWYG Dialog Designers</strong> (C++ <code>SetupWizard.exe</code> + <code>370&times;270</code> <code>MSI.DLL</code> SQL), &amp; Declarative Non-Clobbering <code>[Environment.*]</code> <code>PATH</code> + <code>[IniFile.*]</code></td>
              <td><span class="status-pill status-shipped">Shipped</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v0.8.0</code></th>
              <td>Declarative <code>[Upgrade]</code> Major/Minor/Small Servicing, <code>instbuild --plan-update</code> Component-Rule Verifier (<code>RSW080</code>&ndash;<code>RSW088</code>), <code>RsPatch.exe</code> (<code>msdelta.dll</code> <code>.msp</code> &amp; <code>.rswpatch</code> Binary Deltas), 100% DRY <code>RsUpdate.exe</code> (<code>apps-manifest.json</code> shared with Launcher), &amp; Zero-Telemetry ECDSA P-256 <code>.rswlic</code> Offline Licensing</td>
              <td><span class="status-pill status-shipped">Shipped</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v0.9.0</code> – <code>v0.10.0</code></th>
              <td><strong>3-Mode Convertible Commercial UI Shell &amp; 11 Multi-DPI <code>.ico</code> Assets (<code>v0.10.0</code>)</strong>, Multi-Step Unified Suites (<code>PackageKind = suite</code>, <code>embedded | side-by-side | web</code>, Maintenance Mode &amp; 100% Cancel LIFO Rollback), Host-Aware Read-Only Verified Add-Ons (<code>PackageKind = addon</code> + <code>[HostApp]</code>), Hybrid <strong><code>RaggieScript MSI</code></strong> (<code>RsscMsiCa.dll</code>), All 11 Wizard Styles Everywhere, Interactive <strong><code>DialogSampler.exe</code></strong>, &amp; Suite-Wide Human-Friendly Studio UX</td>
              <td><span class="status-pill status-shipped">Shipped (Current)</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v1.0.0 GA</code></th>
              <td><strong>AI-First Packaging Engine</strong> (built-in local <code>instbuild --mcp</code> over <code>stdio</code>, <code>--init-ai</code> <code>AGENTS.md</code>, <code>--format=json|sarif</code> + <code>--fix</code>, <code>rsip.ebnf</code> + JSON Schemas), Clean-Room Safe Importers (compiled <code>.msi</code>/<code>.msm</code>, Visual Studio <code>.slnx</code>/<code>.csproj</code>/<code>.vcxproj</code> Opt-In build, &amp; VB6 <code>.vbp</code> Reg-Free COM), Signing Studio UI, <code>VcRedist2026</code> + <code>--emit-winget</code>, &amp; Major Upgrade Cutover to <code>%PROGRAMFILES%\\RaggieSoft\\RaggieSoft Studio\\Installer Studio</code></td>
              <td><span class="status-pill status-next">Next GA Release</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v1.1+</code> (Post-1.0)</th>
              <td>Open-Source Script &amp; Ecosystem Importers (Inno Setup <code>.iss</code>, NSIS <code>.nsi</code>, WiX <code>.wxs</code>, WinGet <code>.yaml</code>, <code>package.json</code>/<code>pyproject.toml</code>/<code>Cargo.toml</code>), Windows Restart Manager (<code>Rstrtmgr.dll</code>), Disposable Windows 11 Pro Sandbox (<code>.wsb</code>) Setup Capture, Visual Studio <code>.vsix</code>, Services/Firewall/Config Patchers, in-process <code>.MSIXBUNDLE</code>, 20-lang <code>I18N</code> + RTL, &amp; <code>--emit-sbom</code></td>
              <td><span class="status-pill">Post-1.0</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <div x-data="{ phaseFilter: 'all' }">
      <section aria-label="Filter Roadmap Milestones" style="margin-bottom: 1.5rem;">
        <div class="btn-row" role="group" aria-label="Show all milestones or focus on one release">
          <button type="button" class="btn" :class="phaseFilter === 'all' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'all'">All Milestones</button>
          <button type="button" class="btn" :class="phaseFilter === 'shipped' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'shipped'">v0.1–v0.5.1 (Shipped)</button>
          <button type="button" class="btn" :class="phaseFilter === 'v06' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'v06'">v0.6 (SFX &amp; Suites • Shipped)</button>
          <button type="button" class="btn" :class="phaseFilter === 'v07' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'v07'">v0.7 (RaggieScript &amp; Dialogs • Shipped)</button>
          <button type="button" class="btn" :class="phaseFilter === 'v08' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'v08'">v0.8 (Servicing &amp; .rswlic • Shipped)</button>
          <button type="button" class="btn" :class="phaseFilter === 'v09' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'v09'">v0.9.0–v0.10.0 (Shipped Current)</button>
          <button type="button" class="btn" :class="phaseFilter === 'v10' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'v10'">v1.0.0 GA &amp; v1.1+ (Next)</button>
        </div>
      </section>

      <section x-show="phaseFilter === 'all' || phaseFilter === 'shipped'" aria-labelledby="phase-shipped-heading" class="calc-panel">
        <span class="status-pill status-shipped">Shipped • v0.1.0 – v0.5.1</span>
        <h2 id="phase-shipped-heading" style="margin-top: 0.5rem;">Core C++20 Foundation, Era-Spanning Wizards, UAC Timing &amp; Azure Signing</h2>
        <ul class="feature-list">
          <li><strong>Configurable UAC Timing, UAC-Off Admin Gate &amp; Polite Cross-Product Auto-Queue (<code>v0.5.1</code>)</strong>: Outer <code>Setup.exe</code> <code>RequestedExecutionLevel</code> (<code>asInvoker</code> | <code>highestAvailable</code> | <code>requireAdministrator</code>), <code>CheckTokenMembership</code> when <code>EnableLUA = 0</code>, per-product single-instance focus handoff, and polite <code>Global_MSIExecute</code> auto-queuing with amber <code>ITaskbarList3</code> progress instead of MSI <code>Error 1618</code>.</li>
          <li><strong>Era-Spanning Wizard Styles, Classic Setup Types &amp; WCAG Auto-Contrast (<code>v0.5.0</code>)</strong>: Classic 1995 ACME <code>#008080</code> Teal &amp; Cobalt washes, <em>Classic Wizard &rsquo;95 / &rsquo;97</em>, <em>Windows Aero Wizard</em>, <em>Windows 11 Fluent Mica</em>, <em>One-Click Express Splash</em>, <em>Unattended Progress Banner</em>, &amp; <em>16:9 Media Autorun</em>, plus <strong>Typical / Compact / Complete / Custom</strong> Setup Types and one-click WCAG 2.2 AA Auto-Contrast.</li>
          <li><strong>Dual-Layer Microsoft Azure Artifact Signing, Universal EXEs &amp; 12-View IDE (<code>v0.3.0</code>–<code>v0.4.5</code>)</strong>: Public Trust Authenticode signing with ARM64 <code>/dlib</code> auto-matching, Prism-piercing <code>IsWow64Process2</code> Smart Web Stubs + Combined Offline Universal EXEs, plain-English Feature Inclusion tiers, <code>RegEdit</code> Registry &amp; Dual Folder trees, 64-bit <code>.MSM</code> merging, and native <code>RaggieSoftHelp.exe</code>.</li>
        </ul>
        <div class="btn-row">
          <a class="btn btn-primary" href="/installer-studio/screenshots">Explore Live v0.10.0 Screenshots</a>
          <a class="btn btn-outline" href="/installer-studio/changelog">Read Full v0.1.0 &rarr; v0.10.0 Changelog</a>
        </div>
      </section>

      <section x-show="phaseFilter === 'all' || phaseFilter === 'v06'" aria-labelledby="phase-v06-heading" class="card" style="margin-bottom: 1.5rem;">
        <div>
          <span class="status-pill status-shipped">Shipped • v0.6.0</span>
          <h2 id="phase-v06-heading" style="margin-top: 0.5rem;">SFX <code>.EXE</code> Builder (<code>rswsfx.exe</code>), Disk Spanning, Loose Source Media (<code>msiexec /a</code>), Read/Write MSI Prism &amp; Dual-Bar Suites</h2>
          <ul class="feature-list">
            <li><strong>Self-Extracting Archive Builder (<code>PackageKind = sfx</code> &amp; Standalone <code>rswsfx.exe</code>)</strong>: Zero-dependency Dark-Mode-aware <code>LZMS</code> single-file <code>.exe</code> builder plus <code>_ISDEL.EXE</code>-aware <code>%TEMP%</code> software installation wrappers.</li>
            <li><strong>Multi-Volume Disk Spanning, Loose Media &amp; Standalone Read/Write <code>msiprism.exe</code></strong>: Numbered external <code>CAB1..CABN.cab</code> volumes, <code>msiexec.exe /a</code> administrative installs, <code>.rswpak</code> on-demand feature packs, and 64-bit interactive MSI/MSM/MST/MSP SQL editing.</li>
          </ul>
        </div>
      </section>

      <section x-show="phaseFilter === 'all' || phaseFilter === 'v07'" aria-labelledby="phase-v07-heading" class="card" style="margin-bottom: 1.5rem;">
        <div>
          <span class="status-pill status-shipped">Shipped • v0.7.0</span>
          <h2 id="phase-v07-heading" style="margin-top: 0.5rem;"><code>RaggieScript</code> (<code>.rssc</code>) <code>RSWBC2</code> VM, Turnkey <code>RsDialog</code> Functions &amp; Shared Dual WYSIWYG Dialog Designers</h2>
          <ul class="feature-list">
            <li><strong><code>RaggieScript</code> (<code>.rssc</code>) &amp; C++20 <code>RSWBC2</code> Bytecode VM</strong>: Compile-time <code>wizard</code> vs. <code>install</code> phase isolation (<code>RSW701</code>), 12 turnkey <code>RsWelcome</code>..<code>RsFinish</code> wizard calls with automatic <code>&larr; Back</code> rewinding, <code>.rsw-rollback.jnl</code> undo ledger, and <code>/DELAYLOAD:msi.dll</code> zero-MSI execution.</li>
            <li><strong>Shared Cross-Studio <code>RaggieSoftVisualCanvas.hpp</code> Dual Dialog Designers &amp; Non-Clobbering <code>PATH</code></strong>: Drag/resize WYSIWYG editors for both C++ <code>SetupWizard.exe</code> (<code>[Dialog.*]</code>) and <code>370&times;270</code> DLU <code>MSI.DLL</code> SQL forms (<code>[MsiDialog.*]</code>), plus safe segment-only <code>[Environment.*]</code> <code>PATH</code> and <code>[IniFile.*]</code> management.</li>
          </ul>
        </div>
      </section>

      <section x-show="phaseFilter === 'all' || phaseFilter === 'v08'" aria-labelledby="phase-v08-heading" class="card" style="margin-bottom: 1.5rem;">
        <div>
          <span class="status-pill status-shipped">Shipped • v0.8.0</span>
          <h2 id="phase-v08-heading" style="margin-top: 0.5rem;">Complete Servicing (<code>[Upgrade]</code> &amp; <code>--plan-update</code>), <code>RsPatch.exe</code>, DRY <code>RsUpdate.exe</code> &amp; Offline <code>.rswlic</code> Licensing</h2>
          <ul class="feature-list">
            <li><strong>Declarative Servicing &amp; Binary Deltas</strong>: Major/Minor/Small MSI servicing, automated <code>--plan-update</code> Component-Rule checks (<code>RSW080</code>&ndash;<code>RSW088</code>), native <code>msdelta.dll</code> <code>RsPatch.exe</code> (<code>.msp</code> &amp; <code>.rswpatch</code>), and zero-service <code>RsUpdate.exe</code> sharing 100% DRY <code>apps-manifest.json</code> with RaggieSoft Launcher.</li>
            <li><strong>Zero-Telemetry Offline Cryptographic <code>.rswlic</code> Licensing (<code>bcrypt.dll</code>)</strong>: Verified 100% offline in <code>&lt;0.2ms</code> via NIST P-256 ECDSA—automatically presenting <strong>Community Edition</strong> (<code>100% Architect Parity</code>, zero watermarks) whenever no <code>.rswlic</code> file is present, with zero activation servers and zero hardware lock-in.</li>
          </ul>
        </div>
      </section>

      <section x-show="phaseFilter === 'all' || phaseFilter === 'v09'" aria-labelledby="phase-v09-heading" class="card" style="margin-bottom: 1.5rem;">
        <div>
          <span class="status-pill status-shipped">Shipped Current • v0.9.0 – v0.9.3</span>
          <h2 id="phase-v09-heading" style="margin-top: 0.5rem;">Multi-Step Unified Suites, Read-Only Verified Add-Ons, <code>RaggieScript MSI</code> (<code>RsscMsiCa.dll</code>), <code>DialogSampler.exe</code> &amp; Friendly Studio UX</h2>
          <ul class="feature-list">
            <li><strong>Unified Workload Suites &amp; Host-Aware Add-On Installers</strong>: <code>PackageKind = suite</code> (<code>embedded | side-by-side | web</code>, Maintenance Mode, &amp; 100% Cancel LIFO session rollback) and <code>PackageKind = addon</code> matching all 11 parent Wizard Styles while enforcing read-only location verification (<code>AllowChangeFolder = false</code>, <code>RSW056</code>).</li>
            <li><strong>Hybrid <code>RaggieScript MSI</code>, Interactive <code>DialogSampler.exe</code> &amp; Human-Friendly Studio Labels</strong>: Embedded static <code>/MT</code> <code>RsscMsiCa.dll</code> Type 1 Custom Actions with 100% silent <code>msiexec /qn</code> parity, zero-mutation 11-Style &times; 7-Persona <code>DialogSampler.exe</code> gallery, and clean human-friendly property names across every Studio IDE.</li>
          </ul>
        </div>
      </section>

      <section x-show="phaseFilter === 'all' || phaseFilter === 'v10'" aria-labelledby="phase-v10-heading" class="card">
        <div>
          <span class="status-pill status-next">Next Release • v1.0.0 GA &amp; v1.1+</span>
          <h2 id="phase-v10-heading" style="margin-top: 0.5rem;"><code>v1.0.0 GA</code> AI-First Packaging Engine, Clean-Room Importers, Signing Studio &amp; Unified <code>RaggieSoft Studio</code> Path Cutover</h2>
          <ul class="feature-list">
            <li><strong>AI-First Packaging Architecture (<code>instbuild --mcp</code>, <code>--init-ai</code> &amp; Formal Schemas)</strong>: Built-in local JSON-RPC 2.0 Model Context Protocol server over <code>stdio</code> (zero Node/Python sidecars), <code>instbuild --init-ai</code> (<code>AGENTS.md</code> + coding-agent pointers), deterministic exit codes (<code>0</code>&ndash;<code>5</code>), structured <code>--format=json|sarif</code> diagnostics + <code>--fix</code> auto-remediation, and formal <code>rsip.ebnf</code> + Draft 2020-12 JSON Schemas.</li>
            <li><strong>100% Clean-Room Safe Project &amp; <code>.MSI</code> Importers</strong>: Vendor-neutral compiled <code>.msi</code> / <code>.msm</code> database decompiler via Windows <code>msi.dll</code>, Visual Studio <code>.slnx</code> / <code>.csproj</code> / <code>.vcxproj</code> / <code>CMakeLists.txt</code> importer (with strictly Opt-In build hook), and Classic Visual Basic 6.0 (<code>.vbp</code>) Reg-Free COM importer—followed in <code>v1.1+</code> by open-source Inno Setup (<code>.iss</code>), NSIS (<code>.nsi</code>), WiX (<code>.wxs</code>), WinGet (<code>.yaml</code>), and <code>package.json</code> / <code>pyproject.toml</code> / <code>Cargo.toml</code> importers.</li>
            <li><strong>Signing Studio, <code>--emit-winget</code> &amp; Major Upgrade Cutover</strong>: Interactive Certificate Store / Azure Artifact Signing Studio UI, <code>VcRedist2026</code> runtime preset refresh, multi-file WinGet YAML export, and seamless Major Upgrade migration to <code>C:\\Program Files\\RaggieSoft\\RaggieSoft Studio\\Installer Studio\\</code>—followed in <code>v1.1+</code> by Windows Restart Manager, disposable <code>.wsb</code> Sandbox Setup Capture, <code>.vsix</code>, Services/Firewall patchers, in-process <code>.MSIXBUNDLE</code>, 20+ language <code>I18N</code> + RTL, and <code>--emit-sbom</code>.</li>
          </ul>
        </div>
      </section>
    </div>
  `}function un(){return`
    <section class="hero" aria-labelledby="docs-title">
      <span class="eyebrow">Single-Source Offline &amp; Web Manual • Schema v0.9</span>
      <h1 id="docs-title">User Guide, .rsip Reference &amp; AI Specifications</h1>
      <p class="lead">
        Every chapter below is compiled from the <strong>exact same HTML5 documentation module</strong>
        (<code>help/raggiesoft.installer-studio/</code>) distributed inside RaggieSoft Installer Studio and displayed offline
        by <code>RaggieSoftHelp.exe</code> whenever you press <code>F1</code> in the IDE—alongside our machine-readable
        <a href="/installer-studio/llms-full.txt">/installer-studio/llms-full.txt</a> and
        <a href="/installer-studio/SKILL.md">SKILL.md</a> coding-agent specs.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/installer-studio/docs/welcome-overview">Start Reading Chapter 1 &rarr;</a>
        <a class="btn btn-outline" href="/installer-studio/docs/updates-and-patching">New: Updates &amp; Patching (Ch. 9) &rarr;</a>
        <a class="btn btn-outline" href="/installer-studio/llms.txt">Open Installer /llms.txt</a>
        <a class="btn btn-outline" href="/installer-studio/llms-full.txt">Open Complete /llms-full.txt</a>
        <a class="btn btn-outline" href="/installer-studio/SKILL.md">Download AI SKILL.md</a>
      </div>
    </section>

    <section aria-labelledby="manual-chapters-heading">
      <span class="eyebrow">Official Distributed Help Module (9 Chapters)</span>
      <h2 id="manual-chapters-heading">Browse Documentation Chapters</h2>
      <div class="card-grid">
        <article class="card">
          <div>
            <span class="eyebrow">Chapter 1 • Getting Started</span>
            <h3><a href="/installer-studio/docs/welcome-overview" style="color: inherit; text-decoration: none;">Overview, Editions &amp; Hybrid .rsip Architecture</a></h3>
            <p>Meet the 5 static <code>/MT</code> C++20 executables, the 4 official editions (<code>Community == Architect</code> parity, <code>Essentials</code>, <code>Developer</code>, <code>Architect</code>), and <code>.rsip</code> / <code>.rsis</code> / <code>.rsii</code> / <code>.rssc</code> files.</p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/docs/welcome-overview">Read Chapter 1</a>
        </article>

        <article class="card">
          <div>
            <span class="eyebrow">Chapter 2 • Visual IDE &amp; Wizards</span>
            <h3><a href="/installer-studio/docs/ide-and-aerowizards" style="color: inherit; text-decoration: none;">Tree-First Visual IDE &amp; 8 Guided AeroWizards</a></h3>
            <p>Tour the categorized views of <code>InstallerStudio.exe</code>, the 8 native Win32 AeroWizards, Features &amp; Registry trees, File Associations, and lossless AST saving.</p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/docs/ide-and-aerowizards">Read Chapter 2</a>
        </article>

        <article class="card">
          <div>
            <span class="eyebrow">Chapter 3 • Windows Installer Engine</span>
            <h3><a href="/installer-studio/docs/components-and-keypaths" style="color: inherit; text-decoration: none;">Destination Folders, Components &amp; KeyPath Rules</a></h3>
            <p>Enforce Microsoft Single-Directory (<code>RSW031</code>), <code>ICE38</code> HKCU User-Profile KeyPaths (<code>RSW032</code>), and <code>ICE18</code> <code>CreateFolder</code> rules.</p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/docs/components-and-keypaths">Read Chapter 3</a>
        </article>

        <article class="card">
          <div>
            <span class="eyebrow">Chapter 4 • Windows Installer Engine</span>
            <h3><a href="/installer-studio/docs/runtimes-and-merge-modules" style="color: inherit; text-decoration: none;">Pre-MSI Runtime Prerequisites &amp; .MSM Merge Modules</a></h3>
            <p>Distribute <code>.NET</code>, <code>WebView2</code>, <code>VC++</code>, or custom runtimes via <code>WinHTTP</code> download, <code>LZMS</code> embed, or <code>Redist\\</code> plus 64-bit <code>.MSM</code> merging.</p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/docs/runtimes-and-merge-modules">Read Chapter 4</a>
        </article>

        <article class="card">
          <div>
            <span class="eyebrow">Chapter 5 • Wizard UI &amp; Dialogs</span>
            <h3><a href="/installer-studio/docs/selection-tree-and-dialogs" style="color: inherit; text-decoration: none;">MSI SelectionTree, C++ Glass Wizard &amp; MSI.DLL Dialogs</a></h3>
            <p>Customize <code>SetupWizard.exe</code>, the authentic 32-bit ARGB MSI <code>SelectionTree</code>, and <code>370&times;270</code> <code>MSI.DLL</code> SQL dialogs.</p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/docs/selection-tree-and-dialogs">Read Chapter 5</a>
        </article>

        <article class="card">
          <div>
            <span class="eyebrow">Chapter 6 • CLI &amp; AI Automation</span>
            <h3><a href="/installer-studio/docs/cli-and-ai-agents" style="color: inherit; text-decoration: none;">Headless CLI (instbuild.exe) &amp; AI Agent Authoring</a></h3>
            <p>Compile <code>x64</code> and <code>ARM64</code> packages in CI/CD, validate with JSON diagnostics, and generate from-scratch projects with coding agents.</p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/docs/cli-and-ai-agents">Read Chapter 6</a>
        </article>

        <article class="card">
          <div>
            <span class="eyebrow">Chapter 7 • Compliance &amp; Security</span>
            <h3><a href="/installer-studio/docs/accessibility-and-vpat" style="color: inherit; text-decoration: none;">WCAG 2.2 AA Accessibility, Dark Mode &amp; VPAT 2.5</a></h3>
            <p>UI Automation roles, High Contrast themes, Dark Mode button/checkbox/header subclasses, and automated HTML5 VPAT 2.5 exports.</p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/docs/accessibility-and-vpat">Read Chapter 7</a>
        </article>

        <article class="card">
          <div>
            <span class="eyebrow">Chapter 8 • Compliance &amp; Security</span>
            <h3><a href="/installer-studio/docs/msiprism-and-patches" style="color: inherit; text-decoration: none;">MSI Prism SQL Inspector, Signing, .MST &amp; .MSP</a></h3>
            <p>Inspect <code>.msi</code>/<code>.msm</code>/<code>.msp</code> relational tables in <code>msiprism.exe</code>, apply Dual-Layer Authenticode signing, and emit <code>.mst</code>/<code>.msp</code> deltas.</p>
          </div>
          <a class="btn btn-outline" href="/installer-studio/docs/msiprism-and-patches">Read Chapter 8</a>
        </article>

        <article class="card card-highlight">
          <div>
            <span class="eyebrow">Chapter 9 • Updates, Servicing &amp; Patching (New in v0.8.0)</span>
            <h3><a href="/installer-studio/docs/updates-and-patching" style="color: inherit; text-decoration: none;">Major/Minor/Small Servicing, RsPatch.exe &amp; DRY RsUpdate.exe</a></h3>
            <p>Configure <code>[Upgrade]</code>, verify Component Rules via <code>--plan-update</code> (<code>RSW080</code>&ndash;<code>RSW086</code>), compile <code>msdelta.dll</code> <code>.msp</code> &amp; <strong>RaggieScript EXE</strong> <code>.rswpatch</code> deltas, and publish shared <code>apps-manifest.json</code> feeds.</p>
          </div>
          <a class="btn btn-primary" href="/installer-studio/docs/updates-and-patching">Read Chapter 9</a>
        </article>
      </div>
    </section>

    <section class="calc-panel" aria-labelledby="quick-index-heading">
      <span class="eyebrow">Direct Topic Anchors (Synced with module.rshm.json)</span>
      <h2 id="quick-index-heading" style="margin-top: 0.25rem;">Quick Keyword Index</h2>
      <div class="btn-row">
        <a class="btn btn-outline" href="/installer-studio/editions">Editions &amp; Feature Matrix</a>
        <a class="btn btn-outline" href="/installer-studio/docs/updates-and-patching">[Upgrade], RsPatch &amp; RsUpdate</a>
        <a class="btn btn-outline" href="/installer-studio/docs/welcome-overview#editions">Community == Architect Parity</a>
        <a class="btn btn-outline" href="/installer-studio/docs/components-and-keypaths#component-rules">ICE18 &amp; ICE38 Component Rules</a>
        <a class="btn btn-outline" href="/installer-studio/docs/runtimes-and-merge-modules#prerequisites">[Prerequisite.*] Pre-MSI Runtimes</a>
        <a class="btn btn-outline" href="/installer-studio/docs/runtimes-and-merge-modules#mergemodules">[MergeModule.*] (.MSM)</a>
        <a class="btn btn-outline" href="/installer-studio/docs/selection-tree-and-dialogs#selection-tree">MSI SelectionTree</a>
        <a class="btn btn-outline" href="/installer-studio/docs/selection-tree-and-dialogs#uac-elevation-timing">RequestedExecutionLevel &amp; UAC (v0.5.1)</a>
        <a class="btn btn-outline" href="/installer-studio/docs/cli-and-ai-agents#ai-specs">llms.txt &amp; SKILL.md</a>
        <a class="btn btn-outline" href="/installer-studio/docs/accessibility-and-vpat#vpat-export">VPAT 2.5 Export</a>
        <a class="btn btn-outline" href="/installer-studio/docs/msiprism-and-patches#msiprism">MSI Prism Inspector</a>
      </div>
    </section>

    <section aria-labelledby="search-schema-heading" x-data="{ q: '' }">
      <h2 id="search-schema-heading">Interactive .rsip v0.5 &amp; .rsis Section Filter</h2>
      <div class="field-group" style="max-width: 32rem; margin-bottom: 1rem;">
        <label for="schema-filter">Filter manifest sections &amp; capabilities:</label>
        <input id="schema-filter" type="search" placeholder="Type Feature, Registry, Prerequisite, MergeModule, Component, MsiDialog..."
               x-model="q" style="width: 100%; padding: 0.6rem 0.8rem; border-radius: 0.5rem; border: 1px solid var(--border); background: var(--surface); color: var(--text);" />
      </div>

      <div class="table-wrap">
        <table>
          <caption>Complete .rsip v0.5 Project, .rsis Suite &amp; .rsii Include Sections</caption>
          <thead>
            <tr>
              <th scope="col">Section / Directive</th>
              <th scope="col">File Type</th>
              <th scope="col">Key Fields &amp; Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr x-show="!q || 'include rsii shared template dialog'.includes(q.toLowerCase())">
              <th scope="row"><code>@include "file.rsii"</code></th>
              <td><code>.rsip</code> / <code>.rsii</code></td>
              <td>Inherits shared dialog workflows, <code>[Requirements]</code>, or <code>[Signing]</code> blocks without losing comments on IDE save.</td>
            </tr>
            <tr x-show="!q || 'package name version upgradecode msi msm raggiescript uac requestedexecutionlevel requireadministrator highestavailable asinvoker enablelua'.includes(q.toLowerCase())">
              <th scope="row"><code>[Package]</code> &amp; <code>[Install]</code></th>
              <td><code>.rsip</code> (Required)</td>
              <td><code>Name</code>, 3-part <code>Version</code>, <code>Manufacturer</code>, <code>UpgradeCode</code>, <code>Engine</code> (<code>msi|raggiescript</code>), <code>Architecture</code> (<code>x64|arm64</code>), <code>Scope</code>, <code>RequestedExecutionLevel</code> (<code>asInvoker|highestAvailable|requireAdministrator</code>), <code>DefaultSubdir</code>, <code>MainExecutable</code>.</td>
            </tr>
            <tr x-show="!q || 'upgrade servicing major minor small hotfix baselinemsi msp rswpatch rsupdate updatefeedurl migratefeatures removeexistingproducts'.includes(q.toLowerCase())">
              <th scope="row"><code>[Upgrade]</code></th>
              <td><code>.rsip</code> (v0.8.0+)</td>
              <td><code>Strategy</code> (<code>major|minor|small_hotfix</code>), <code>Schedule</code> (<code>early</code> <code>1525</code> | <code>late</code> <code>6550</code>), <code>MigrateFeatures</code> (<code>257</code>), <code>BaselineMsi</code>, and DRY <code>UpdateFeedUrl</code> (<code>apps-manifest.json</code> for <code>RsUpdate.exe</code> &amp; Launcher).</td>
            </tr>
            <tr x-show="!q || 'feature parent subfeature inclusion level minimal typical complete disallowabsent selectiontree'.includes(q.toLowerCase())">
              <th scope="row"><code>[Feature.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (Optional)</td>
              <td><code>Title</code>, <code>Description</code>, plain-English <code>Inclusion</code> (<code>minimal|typical|complete|hidden</code>), <code>Parent</code> hierarchy, <code>DisallowAbsent</code>, and <code>AllowAdvertise</code>.</td>
            </tr>
            <tr x-show="!q || 'registry hklm hkcu hkcr hku hkmu dword reg'.includes(q.toLowerCase())">
              <th scope="row"><code>[Registry.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (Optional)</td>
              <td><code>Root</code> (<code>HKLM|HKCU|HKCR|HKU|HKMU</code>), <code>Key</code>, <code>Name</code>, <code>Type</code> (<code>string|expand_string|dword</code>), <code>Value</code>, <code>Feature</code>, and optional <code>Component</code>.</td>
            </tr>
            <tr x-show="!q || 'prerequisite runtime dotnet webview2 vcredist reboot lzms'.includes(q.toLowerCase())">
              <th scope="row"><code>[Prerequisite.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (Optional)</td>
              <td><code>Preset</code> (<code>DotNet10Desktop</code>, <code>EdgeWebView2</code>, <code>VcRedist2022</code>, <code>Custom</code>), <code>Distribution</code> (<code>download|embedded|side-by-side</code>), and <code>RebootExitCodes</code>.</td>
            </tr>
            <tr x-show="!q || 'mergemodule msm shared library cab'.includes(q.toLowerCase())">
              <th scope="row"><code>[MergeModule.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (Optional)</td>
              <td>Merges 64-bit <code>.msm</code> SQL tables and CAB payloads into <code>TargetRoot</code> / <code>Feature</code> using native C++20 <code>msi.dll</code> + <code>Cabinet.lib</code> FDI.</td>
            </tr>
            <tr x-show="!q || 'component keypath keyfile ice18 ice38 permanent'.includes(q.toLowerCase())">
              <th scope="row"><code>[Component.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (Optional)</td>
              <td>Enforces Microsoft Component Rules: single <code>TargetRoot</code>/<code>TargetSubdir</code>, <code>KeyPathKind</code> (<code>auto|file|registry|folder</code>), <code>KeyPathTarget</code>, <code>Permanent</code>, <code>NeverOverwrite</code>.</td>
            </tr>
            <tr x-show="!q || 'folder createfolder removefolder ice64'.includes(q.toLowerCase())">
              <th scope="row"><code>[Folder.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (Optional)</td>
              <td>Creates destination subdirectories under any of 9 standard MSI roots via <code>CreateFolder</code> + automatic ICE64 <code>RemoveFolder</code> cleanup.</td>
            </tr>
            <tr x-show="!q || 'payload source targetroot cab'.includes(q.toLowerCase())">
              <th scope="row"><code>[Payload.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (1+ Required)</td>
              <td><code>Source</code> (supports <code>$(ARCH)</code>), <code>TargetRoot</code>, <code>TargetSubdir</code>, optional explicit <code>Component</code> (or automatic 1-file UUIDv5 Component).</td>
            </tr>
            <tr x-show="!q || 'fileassociation extension progid verb mime icon'.includes(q.toLowerCase())">
              <th scope="row"><code>[FileAssociation.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (Optional)</td>
              <td><code>Extension</code>, <code>ProgId</code>, <code>Description</code>, <code>TargetFile</code>, <code>Verbs</code>, <code>ContentType</code>, and <code>Advertise</code>.</td>
            </tr>
            <tr x-show="!q || 'shortcut startmenu desktop lnk'.includes(q.toLowerCase())">
              <th scope="row"><code>[Shortcut.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (Optional)</td>
              <td><code>Name</code>, <code>TargetFile</code>, <code>Location</code> (<code>StartMenu|Desktop</code>), <code>Arguments</code>, and <code>Feature</code> with automatic <code>ICE38</code> KeyPaths.</td>
            </tr>
            <tr x-show="!q || 'ui aerowizard glass wizardlayout wizard95 fluentmica fullscreenblue fullscreenteal acme setuptype billboard msidialogpreset'.includes(q.toLowerCase())">
              <th scope="row"><code>[UI]</code>, <code>[SetupType.*]</code>, <code>[Billboard.*]</code> &amp; <code>[MsiDialog.*]</code></th>
              <td><code>.rsip</code> / <code>.rsii</code></td>
              <td>10 <code>WizardLayout</code> styles (<code>standard|wizard95|wizard97|aerowizard|fluentmica|oneclick|passivetoast|fullscreenblue|fullscreenteal|autorun16x9</code>), <code>SetupTypePreset</code> (<code>express_custom|win95_classic</code>), custom <code>[SetupType.*]</code> &amp; <code>[Billboard.*]</code> cards, plus custom <code>370&times;270</code> SQL dialogs!</td>
            </tr>
            <tr x-show="!q || 'hostapp addon content pack book music plugin upgradecode registrykey refreshargs'.includes(q.toLowerCase())">
              <th scope="row"><code>[HostApp]</code></th>
              <td><code>.rsip</code> (<code>PackageKind = addon</code>, v0.9.0+)</td>
              <td>Verifies installed host app (<code>Name</code>, <code>UpgradeCode</code>, <code>RegistryKey</code>, <code>Executable</code>), exits with <code>1605</code> silently when missing or offers <code>&amp;Get Host App...</code>, unpacks to <code>ContentTargetRoot</code>/<code>ContentSubdir</code>, and pings live hosts via <code>RefreshArgs</code>.</td>
            </tr>
            <tr x-show="!q || 'suitepackage suite embedded side-by-side web workload sha256 rollbackboundary rollback_new arpsystemcomponent'.includes(q.toLowerCase())">
              <th scope="row"><code>[SuitePackage.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (<code>PackageKind = suite</code>, v0.9.0+)</td>
              <td><code>Delivery</code> (<code>embedded|side-by-side|web</code>), <code>Engine</code> (<code>msi|raggiescript|addon|exe</code>), <code>DownloadUrl</code>, <code>Sha256X64</code>/<code>Sha256Arm64</code>, <code>RollbackBoundary</code>, <code>ForwardInstallDir</code>, and <code>SuiteRollbackPolicy = rollback_new</code> LIFO session rollback.</td>
            </tr>
            <tr x-show="!q || 'suite project buildorder rsis slnx'.includes(q.toLowerCase())">
              <th scope="row"><code>[Suite]</code> &amp; <code>[Project.&lt;Id&gt;]</code></th>
              <td><code>.rsis</code> Suite</td>
              <td>Groups multiple <code>.rsip</code> projects with <code>[Variable]</code> tokens, <code>Category</code> filters, ordered <code>BuildOrder</code> execution, and direct <code>F5</code> Suite compilation in <code>InstallerStudio.exe</code>.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="ci-heading">
      <h2 id="ci-heading">GitHub Actions &amp; AI Agent CLI Quickstart</h2>
      <pre aria-label="GitHub Actions x64 and ARM64 Packaging Workflow">name: Package Windows x64 &amp; ARM64 Installers
on: [push]
jobs:
  package:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v4
      - name: Lint .rsis Suite &amp; Microsoft Component Rules (JSON)
        run: .\\bin\\x64\\instbuild.exe .\\MySuite.rsis --validate --diagnostics=json
      - name: Compile .MSI, LZMS Setup.exe &amp; VPAT 2.5 HTML5 Report
        run: .\\bin\\x64\\instbuild.exe .\\MySuite.rsis --with-vpat</pre>
    </section>
  `}function gn(){return`
    <section class="hero" aria-labelledby="faq-title">
      <span class="eyebrow">Technical &amp; Consumer Questions Answered • v0.9.3</span>
      <h1 id="faq-title">Frequently Asked Questions</h1>
      <p class="lead">
        Clear, honest answers about Dual-Layer Microsoft Azure Artifact Signing, why our universal installer targets
        64-bit <code>x64</code> and <code>ARM64</code> (skipping extinct <code>IA-64</code> and 32-bit <code>x86</code>
        host OS builds while still supporting legacy 32-bit app payloads), plain-English setup tiers, accessibility, and our
        official four-edition lineup (<a href="/installer-studio/editions"><code>Community == Architect</code> parity</a>).
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${pe}">Download Installer Studio v0.9.3 (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${Ae}">Full Offline v0.9.3 (x64 + ARM64 in One EXE)</a>
        <a class="btn btn-outline" href="/installer-studio/docs">Read Distributed Manual</a>
        <a class="btn btn-outline" href="/installer-studio/roadmap">View v1.0 Roadmap</a>
      </div>
    </section>

    <section aria-labelledby="faq-downloads-heading">
      <span class="eyebrow">Part 1 • Downloads, Authenticode Signing &amp; Supported Processors</span>
      <h2 id="faq-downloads-heading" style="margin-top: 0.25rem;">Code Signing, CPU Detection &amp; Architecture Choices</h2>
      <div class="grid-2x2">
        <article id="smartscreen" class="card card-highlight">
          <div>
            <h3>1. Why does Windows SmartScreen still warn temporarily even though every download is cryptographically signed?</h3>
            <p>
              <strong>Every <code>v0.9.3</code> (and preserved <code>v0.5.0</code> baseline) installer and inner executable is 100%
              Authenticode-signed via Microsoft Azure Artifact Signing</strong> under verified Public Trust identity
              (<strong>Michael Ragsdale</strong>, chaining to <em>Microsoft Identity Verification Root Certificate Authority 2020</em>
              with RFC 3161 SHA-256 timestamps from <code>http://timestamp.acs.microsoft.com</code> and verified via
              <code>signtool verify /pa</code>).
            </p>
            <p>
              <strong>Why SmartScreen still prompts temporarily:</strong> Since mid-2024, Microsoft retired automatic Day-1
              SmartScreen bypasses for all newly issued certificates (including EV and cloud HSM keys). Because our Azure
              Artifact Signing identity went live on <strong>November 25, 2026</strong>, Windows Defender SmartScreen displays
              <em>&ldquo;Windows protected your PC&rdquo;</em> until initial download reputation builds and
              <strong>Microsoft Security Intelligence (WDSI)</strong> completes its review of our submitted <code>v0.5.0</code>
              binaries (which are hash-frozen on the CDN during review).
            </p>
            <p>
              <strong>How to verify authenticity before running:</strong> Click <strong>More info</strong> on the SmartScreen
              dialog and confirm Windows displays <strong><code>Publisher: Michael Ragsdale</code></strong> before clicking
              <strong>Run anyway</strong>.
            </p>
          </div>
        </article>

        <article id="which-download" class="card">
          <div>
            <h3>2. I don't know whether my Windows PC is <code>AMD64</code> (<code>x64</code>) or <code>ARM64</code>. Which file do I download?</h3>
            <p>
              Either of our two universal buttons works on <strong>both</strong> Intel/AMD <code>x64</code> and Snapdragon /
              Windows on ARM <code>ARM64</code> computers automatically:
            </p>
            <ul class="feature-list">
              <li><strong>Smart Web Setup (<code>raggiesoft-installer-studio-setup.exe</code>, ~862 KB)</strong>: Queries <code>IsWow64Process2</code> at launch (piercing Windows 11 Prism emulation in under 0.1ms), downloads <em>only</em> your processor's native signed installer over HTTPS, verifies its SHA-256 checksum, and runs it natively.</li>
              <li><strong>Full Offline Universal Installer (<code>raggiesoft-installer-studio-offline-setup.exe</code>, ~3.9 MB)</strong>: Packs <em>both</em> signed <code>x64</code> and <code>ARM64</code> native installers inside one portable file for offline or air-gapped PCs and USB drives.</li>
            </ul>
          </div>
        </article>

        <article id="why-no-ia64-x86" class="card">
          <div>
            <h3>3. Why are <code>IA-64</code> (Itanium) and 32-bit <code>x86</code> host OS builds skipped?</h3>
            <p>
              Every supported Windows desktop, laptop, and workstation in late 2026 runs a 64-bit operating system kernel
              (<code>IMAGE_FILE_MACHINE_AMD64</code> <code>0x8664</code> or <code>IMAGE_FILE_MACHINE_ARM64</code> <code>0xAA64</code>):
            </p>
            <ul class="feature-list">
              <li><strong><code>IA-64</code> (Intel Itanium) is museum hardware</strong>: Skipping Itanium lets <code>instbuild.exe</code> strictly guard against emitting <code>PID_TEMPLATE = Intel64;1033</code> (which meant Itanium and causes <code>msiexec</code> on Intel Core and AMD Ryzen PCs to reject the MSI!), using strictly <code>x64;1033</code> and <code>Arm64;1033</code> instead.</li>
              <li><strong>32-bit <code>x86</code> Windows OS is retired</strong>: Windows 11 has never shipped a 32-bit operating system image, and 32-bit Windows 10 reached End of Support in October 2025.</li>
            </ul>
          </div>
        </article>

        <article id="legacy-32bit-apps" class="card">
          <div>
            <h3>4. Can a 64-bit Installer Studio still package legacy 32-bit applications (such as classic Visual Basic 6.0 programs)?</h3>
            <p>
              <strong>Yes!</strong> Skipping 32-bit <em>host OS</em> builds does not prevent a 64-bit <code>instbuild.exe</code>
              from packaging legacy 32-bit payload applications running via <code>SysWOW64</code>. Our <code>v1.0.0</code>
              roadmap includes a clean-room <strong>Visual Basic 6.0 (<code>.vbp</code>) Importer</strong> emitting
              <code>Intel;1033</code> metadata and zero-elevation <strong>Reg-Free COM</strong> side-by-side manifests.
            </p>
          </div>
        </article>
      </div>
    </section>

    <section aria-labelledby="faq-authoring-heading">
      <span class="eyebrow">Part 2 • Setup Types, Inclusion Tiers, Editions &amp; AI Agents</span>
      <h2 id="faq-authoring-heading" style="margin-top: 0.25rem;">Plain-English Authoring, Accessibility &amp; Official Product Editions</h2>
      <div class="card-grid">
        <article id="install-level" class="card">
          <div>
            <h3>5. What is "Included In" (<code>Minimal</code>, <code>Typical</code>, <code>Complete</code>) vs. Windows Installer <code>InstallLevel</code>?</h3>
            <p>
              RaggieSoft Installer Studio replaces cryptic numeric <code>Feature.Level</code> thresholds with plain-English
              <strong>Included In</strong> tiers (<code>minimal</code>, <code>typical</code>, <code>complete</code>, and
              <code>hidden</code>) paired with classic <strong>Typical / Compact / Complete / Custom</strong> or modern
              <strong>Express / Compact / Custom</strong> Setup Types!
            </p>
          </div>
        </article>

        <article id="community-parity" class="card">
          <div>
            <h3>6. How do Community, Essentials, Developer, and Architect editions compare—and is Community really 100% Architect parity?</h3>
            <p>
              <strong>Yes, permanently.</strong> <strong>Community Edition</strong> (free for hobbyists, solo creators, students,
              educators, and open source) maintains 100% technical feature parity with <strong>Architect Edition</strong> with zero
              watermarks. For commercial teams, <strong>Essentials</strong> covers guided <code>.MSI</code> + <code>Setup.exe</code>,
              <code>sfx</code> self-extractors, <code>.MSM</code> consumption, and Major Upgrades; <strong>Developer</strong> adds
              <code>.MSM</code> creation, <code>RaggieScript</code> (<code>.rssc</code>), custom dialog designers, and CI/CD agents;
              and <strong>Architect</strong> adds <code>.rsis</code> Suites, <code>.MSP</code> binary-delta patches, and HTML5 VPAT 2.5.
              <a href="/installer-studio/editions">View the full Editions Matrix &rarr;</a>
            </p>
          </div>
        </article>

        <article id="ai-agents-v1" class="card">
          <div>
            <h3>7. How do AI coding agents use Installer Studio?</h3>
            <p>
              <code>.rsip</code> projects and <code>.rsis</code> suites are diff-friendly plain-text INI manifests whose comments
              survive GUI saves byte-for-byte. Coding agents read our compiler-emitted
              <a href="/installer-studio/llms-full.txt">/installer-studio/llms-full.txt</a> and
              <a href="/installer-studio/SKILL.md">SKILL.md</a> specs and lint manifests via
              <code>instbuild.exe --validate --diagnostics=json</code>.
            </p>
          </div>
        </article>

        <article id="uac-elevation-timing" class="card">
          <div>
            <h3>8. Can I stamp outer <code>Setup.exe</code> as <code>asInvoker</code>, <code>highestAvailable</code>, or <code>requireAdministrator</code>—and what if UAC is turned off?</h3>
            <p>
              <strong>Yes (shipped since <code>v0.5.1</code>):</strong> <code>[Package] RequestedExecutionLevel</code> gives you a
              direct choice of <code>asInvoker</code> (default just-in-time elevation on <strong>Install</strong>),
              <code>highestAvailable</code>, or <code>requireAdministrator</code> (<code>0.0s</code> launch elevation) stamped
              into the outer <code>Setup.exe</code> manifest. And even if UAC is completely disabled on the PC
              (<code>EnableLUA = 0</code>), <code>SetupWizard.exe</code> still verifies true <code>BUILTINAdministrators</code>
              rights via Win32 <code>CheckTokenMembership</code> (plus MSI <code>Privileged</code> checks) whenever
              <code>Scope = machine</code>!
              <a href="/installer-studio/docs/selection-tree-and-dialogs#uac-elevation-timing">Full manifest &amp; UAC-off guide &rarr;</a>
            </p>
          </div>
        </article>
      </div>
    </section>
  `}function mn(){return`
    <section class="hero" aria-labelledby="chg-title">
      <span class="eyebrow">Public Engineering Log • Signed Universal x64 &amp; Native ARM64</span>
      <h1 id="chg-title">Version History &amp; Release Notes</h1>
      <p class="lead">
        Follow every milestone of <strong>RaggieSoft Installer Studio</strong> as it evolves in public as original,
        zero-dependency native Win32 C++20 software.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${pe}">Download Latest v0.10.0 (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${Ae}">Full Offline v0.10.0 (x64 + ARM64 in One EXE)</a>
        <a class="btn btn-outline" href="${Ve}">Studio Suite v0.10.0</a>
        <a class="btn btn-outline" href="/download/previous-versions#installer-studio">Previous Versions (v0.5.0&ndash;v0.9.3)</a>
      </div>
    </section>

    <section aria-labelledby="v0100-heading" class="calc-panel">
      <span class="release-badge">Latest Release • December 3, 2026</span>
      <h2 id="v0100-heading" style="margin-top: 0.25rem;">v0.10.0 — 3-Mode Convertible Commercial UI Shell, 11-Asset Multi-DPI .ico Suite, Rightmost &amp;Help &amp; SetupWizard UX Polish</h2>
      <ul class="feature-list">
        <li><strong>Live 3-Mode Convertible Commercial UI Shell (<code>RaggieSoftStudioShell.hpp</code> + <code>RaggieSoftStudioIcons.hpp</code>)</strong>: Replaced prototype top text-button grids across <code>InstallerStudio.exe</code> and <code>msiprism.exe</code> with three live-switchable commercial layouts—<strong>Workstation Classic</strong> (owner-drawn Dark/Light/HC Menu Bar + grouped multi-DPI vector toolbar + <code>[&#9654; Build &#9662;]</code> split-button), <strong>Fluent Compact</strong> (inline Menu + centered <code>Ctrl+P</code> Quick Command &amp; View Search + slim <code>38px</code> strip), and <strong>Tabbed Ribbon</strong> (toggleable <code>42px</code> Simplified / <code>76px</code> Expanded Ribbon)—paired with flush <code>28px</code> in-pane mini-toolbars, a <code>24px</code> status bar, and instant zero-restart per-tool or suite-wide preference sync (<code>HWND_BROADCAST</code>).</li>
        <li><strong>Complete 11-Asset Multi-DPI (<code>16px</code>&ndash;<code>256px</code>) 32-Bit ARGB <code>.ico</code> &amp; Explorer Document Suite</strong>: Embedded bespoke 7-frame PNG-compressed ARGB icons across all 12 compiled executables (<code>InstallerStudio.ico</code>, <code>SetupWizard.ico</code>, <code>MsiPrism.ico</code>, <code>DialogSampler.ico</code>, <code>SelfExtractor.ico</code>, <code>RsPatch.ico</code>, <code>RsUpdate.ico</code>, <code>HelpViewer.ico</code>—enforced by <code>RT_GROUP_ICON &ge; 1</code> in <code>insttests.exe</code>) plus distinct File Explorer document icons for <code>.rsip</code>, <code>.rsis</code>, and <code>.rssc</code> files.</li>
        <li><strong>Suite-Wide Windows Ergonomics &amp; SetupWizard Polish</strong>: Enforced <code>&amp;Help</code> as the rightmost menu across all RaggieSoft Studio tools, defaulted all Studio IDEs and desktop tools to <code>SW_SHOWMAXIMIZED</code> on interactive startup, added DPI-measured unclipped buttons on the UI Mode Switcher dialog, synchronized <code>PBS_SMOOTH</code> progress fill 1:1 on fast NVMe installs, and upgraded <code>SetupWizard.exe</code>'s <code>Select Program Features</code> details card with 2-line titles and automatic vertical scrolling whenever <code>FeatureDescription</code> overflows (98/98 self-tests passing).</li>
      </ul>
    </section>

    <section aria-labelledby="v093-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
      <span class="release-badge">Milestone • November 28, 2026</span>
      <h2 id="v093-heading" style="margin-top: 0.25rem;">v0.9.3 — Suite-Wide Human-Friendly Studio Property UX Across Installer Studio, Dialog Sampler, Showcase, Help, Book &amp; Training Studio</h2>
      <ul class="feature-list">
        <li><strong>Pure Human-Friendly Studio Labels Across All 11 Wizard Styles &amp; Personas</strong>: Replaced raw internal schema slugs in <code>DialogSampler.exe</code>, <code>InstallerStudio.exe</code> (all 12 IDE views and all 8 AeroWizards), and <code>rswsfx.exe</code> with clear, descriptive display names (<em>RaggieSoft Glass</em>, <em>Classic Wizard &rsquo;95 (3D Beveled)</em>, <em>Classic Wizard &rsquo;97 (Top-Banner Sheet)</em>, <em>Windows Aero Wizard</em>, <em>Windows 11 Fluent Mica</em>, <em>One-Click Express Splash</em>, <em>Unattended Progress Banner</em>, <em>Full-Screen 1995 Cobalt Backdrop</em>, <em>Full-Screen 1995 Teal Backdrop</em>, <em>16:9 Media &amp; Disc Autorun</em>, and <em>Compact Single-Dialog Setup</em>)—while keeping 100% lossless plain-text <code>.rsip</code> token serialization on disk!</li>
        <li><strong>Suite-Wide IDE Polish Across Showcase Studio <code>v0.5.2</code>, Help Studio <code>v0.7.1</code>, Training Studio <code>v0.7.1</code> &amp; Book SDK <code>v1.0.1</code></strong>: Audited and upgraded property dropdowns, tree labels, dialog selectors, and form captions across the entire RaggieSoft Studio workstation suite so every visual property control speaks plain, approachable engineering English rather than internal manifest keys.</li>
      </ul>
      </div>
    </section>

    <section aria-labelledby="v092-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
      <span class="release-badge">Milestone • November 28, 2026</span>
      <h2 id="v092-heading" style="margin-top: 0.25rem;">v0.9.2 — All 11 Wizard Styles Across Every Project Type, Read-Only Verified Add-On Locations &amp; Interactive DialogSampler.exe</h2>
      <ul class="feature-list">
        <li><strong>All 11 Wizard Styles Selectable Across Every UI-Bearing Project Type</strong>: Unlocked all 11 <code>[UI] WizardLayout</code> styles (<code>standard</code>, <code>wizard95</code>, <code>wizard97</code>, <code>aerowizard</code>, <code>fluentmica</code>, <code>oneclick</code>, <code>passivetoast</code>, <code>fullscreenblue</code>, <code>fullscreenteal</code>, <code>autorun16x9</code>, and <code>simple</code>) at runtime for <code>PackageKind = addon</code>, <code>PackageKind = sfx</code>, and declarative native setups—and exposed the full 11-style selector across all 4 IDE project-creation AeroWizards plus <code>WizardStyle.Simple</code> in RaggieScript.</li>
        <li><strong>Strict Read-Only Location Verification on Add-On Installers (<code>PackageKind = addon</code>)</strong>: Add-On / Content Pack installers can now visually match any parent application's wizard chrome while strictly locking <code>AllowChangeFolder = false</code> across the compiler, manifest parser, validator (<code>RSW056</code>), and all 11 runtime styles (<code>ES_READONLY</code> destination &amp; hidden <code>Browse...</code>)—presenting a clear <strong>Verify Host &amp; Content Location</strong> step so users can confirm where books, albums, or plugins will land without breaking host library discovery!</li>
        <li><strong>Interactive Dialog &amp; Wizard Sampler (<code>DialogSampler.exe</code>)</strong>: New zero-dependency static <code>/MT</code> Win32 C++20 desktop gallery (<code>bin\\&lt;arch&gt;\\DialogSampler.exe</code>, IDE <em>Wizards</em> menu, Start Menu shortcut, and standalone download) for browsing and click-testing all <strong>11 Wizard Styles &times; 7 Project Personas</strong> in 100% safe simulation mode (zero disk/registry changes), complete with WCAG 2.2 AA contrast snapping and one-click <code>[UI]</code> <code>.rsip</code> snippet export (87/87 self-tests passing).</li>
      </ul>
      </div>
    </section>

    <section aria-labelledby="v091-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
      <span class="release-badge">Milestone • November 28, 2026</span>
      <h2 id="v091-heading" style="margin-top: 0.25rem;">v0.9.1 — RaggieScript MSI Hybrid Engine (RsscMsiCa.dll), All 11 Suite Wizard Styles, Suite Maintenance Mode &amp; Universal Cancel LIFO Rollback</h2>
      <ul class="feature-list">
        <li><strong>Mode 3: &ldquo;RaggieScript MSI&rdquo; Hybrid Engine (<code>Engine = raggiescript-msi</code> + Static <code>/MT</code> <code>RsscMsiCa.dll</code>)</strong>: Combines a full <code>ICE18</code>/<code>38</code>/<code>64</code>/<code>80</code>-verified <code>Product.msi</code> (<code>#201</code>) with RaggieScript v1.3 un-elevated <code>wizard { ... }</code> UI (<code>#225 RSWBC2</code> + <code>msi.setSessionProperty</code> + <code>feature.select</code>/<code>deselect</code> property handoff) AND our zero-dependency static <code>/MT</code> C++20 <code>Type 1</code> Custom Action runner (<strong><code>RsscMsiCa.dll</code></strong>, <code>x64</code> &amp; <code>ARM64</code>) embedded straight inside <code>Product.msi</code>'s <code>Binary</code> table—executing <code>[CustomAction.&lt;Id&gt;]</code> Immediate, Deferred, Rollback (<code>.jnl</code> LIFO undo + <code>RollbackFunction</code>), and Commit actions with 100% headless <code>msiexec /i Product.msi /qn</code> GPO &amp; Intune parity!</li>
        <li><strong>All 11 Wizard Styles on Multi-Step Suites + Formatted MSI <code>ActionData</code> &amp; Hidden Finish <code>Cancel</code></strong>: <code>SuiteSetupWizardApp</code> now supports all 11 <code>[UI] WizardLayout</code> styles (<code>standard</code>, <code>wizard95</code>, <code>wizard97</code>, <code>aerowizard</code>, <code>fluentmica</code>, <code>oneclick</code>, <code>passivetoast</code>, <code>fullscreenblue</code>, <code>fullscreenteal</code>, <code>autorun16x9</code>, <code>simple</code>), formats child MSI <code>INSTALLLOGMODE_ACTIONDATA</code> records cleanly via <code>MsiFormatRecordW</code> so raw <code>[1]</code> placeholders never appear, and both disables and hides <code>Cancel</code> on every Finish dialog across Suite, MSI, Add-On, and RaggieScript wizards.</li>
        <li><strong>Suite Maintenance Mode (<code>--suite-manage</code> vs. <code>--suite-uninstall</code>) &amp; Universal Cancel 100% LIFO Rollback</strong>: Re-launching an installed Suite or clicking <em>Modify</em> opens <strong>Suite Maintenance Mode</strong> (<em>&amp;Modify</em>, <em>&amp;Repair</em>, <em>&amp;Remove</em>), clicking <em>Uninstall</em> in Windows <em>Settings &rarr; Apps</em> routes directly to <code>--suite-uninstall</code>, and clicking <em>Cancel</em> across MSI, RaggieScript EXE, RaggieScript MSI, Add-On, and Suite runtimes asks <em>&ldquo;Are You Sure? (Yes/No)&rdquo;</em> and unwinds 100% of session changes in LIFO order.</li>
      </ul>
      </div>
    </section>

    <section aria-labelledby="v090-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Milestone • November 27, 2026</span>
        <h2 id="v090-heading" style="margin-top: 0.25rem;">v0.9.0 — First-Class Unified Suites (embedded | side-by-side | web), LIFO Session Rollback &amp; Host-Aware Add-On Installers</h2>
        <ul class="feature-list">
          <li><strong>Unified Suite Project Type (<code>PackageKind = suite</code> + <code>.rsis</code> <code>F5</code> Build)</strong>: Supports <code>Delivery = embedded | side-by-side | web</code> (DVD-scale <code>&lt;OutputDir&gt;\\packages\\</code> side-by-side media eliminating the 2 GB Win32 PE resource ceiling, plus live TLS 1.2/1.3 <code>WinHTTP</code> Workload Suites verified via <code>bcrypt.dll</code> <code>Sha256X64</code>/<code>Sha256Arm64</code>), <code>SuiteRollbackPolicy = rollback_new</code> + <code>RollbackBoundary = true</code> LIFO rollback of newly installed session packages without disturbing pre-existing standalone installs, and deferred <code>--elevated-suite-worker</code> single-UAC execution—powering both the <strong>7-Tool RaggieSoft Studio Suite v0.9.0</strong> and a <strong>43-package <code>1.47 GB</code> Collector's Box Set stress test</strong>.</li>
          <li><strong>Host-Aware Add-On / Content Pack Project Type (<code>PackageKind = addon</code> + <code>[HostApp]</code> — Unlocked Across All 4 Editions)</strong>: Dedicated project type and AeroWizard (<code>IDM_WIZ_ADDON</code>) that discovers installed host applications via MSI <code>UpgradeCode</code>, <code>HKCU</code>/<code>HKLM</code> Registry, or fallback paths, exits cleanly with <code>ERROR_UNKNOWN_PRODUCT</code> (<code>1605</code>) in <code>/s</code> silent mode when the host is missing (never dumping orphaned files), displays an accessible <code>&amp;Get Host App...</code> prompt in GUI mode, pings running hosts via <code>RefreshArgs</code>, and hides content packs from Windows <em>Installed apps</em> by default—upgrading all <strong>70 Ocean View Book &amp; Engine Room Records Album installers</strong> (84/84 self-tests passing).</li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="v080-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Milestone • November 27, 2026</span>
        <h2 id="v080-heading" style="margin-top: 0.25rem;">v0.8.0 — Complete Servicing, Update &amp; Offline .rswlic Licensing System ([Upgrade], --plan-update, RsPatch.exe &amp; DRY RsUpdate.exe)</h2>
      <ul class="feature-list">
        <li><strong>Declarative <code>[Upgrade]</code> Servicing &amp; Zero-1638 Minor Upgrades</strong>: Full support for Windows Installer <strong>Major Upgrades</strong> (<code>Schedule = early | late</code> at sequence <code>1525</code> vs. <code>6550</code>, <code>MigrateFeatures</code> <code>Attributes = 257</code>), <strong>Minor Upgrades</strong> (<code>BaselineMsi</code> <code>ProductCode</code> inheritance + automatic <code>REINSTALL=ALL REINSTALLMODE=vomus</code> detection in <code>SetupWizard.exe</code>), <strong>Small Update Hotfixes</strong> (<code>--allow-small-update</code>), and <strong>RaggieScript EXE</strong> (<code>Engine = raggiescript</code>) retired-file pruning with <code>.rswbak</code> rollback.</li>
        <li><strong><code>instbuild.exe --plan-update</code>, <code>RsPatch.exe</code> (<code>msdelta.dll</code>) &amp; Offline <code>.rswlic</code> Certificates</strong>: Automated Microsoft Component-Rule verifier (<code>RSW080</code>&ndash;<code>RSW086</code>), native <code>CreateDeltaB</code> / <code>ApplyDeltaB</code> binary-delta compiler for <code>.MSP</code> and <strong>RaggieScript EXE</strong> <code>.rswpatch</code> deltas, and zero-telemetry NIST P-256 ECDSA <code>.rswlic</code> offline edition verification via <code>bcrypt.dll</code> (<code>No License File == Community Edition</code>).</li>
        <li><strong><code>RsUpdate.exe</code> — 100% DRY Static-CDN Updater Shared with RaggieSoft Launcher</strong>: Zero-service white-label Win32 C++20 updater consuming the exact same <code>apps-manifest.json</code> JSON array schema as RaggieSoft Launcher (with <code>instbuild.exe --emit-update-manifest</code>, delta-first auto-selection, SHA-256 verification, <code>--check</code> exit code <code>10</code>, and opt-in user scheduled tasks; 82/82 self-tests passing).</li>
      </ul>
      </div>
    </section>

    <section aria-labelledby="v070-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Milestone • November 27, 2026</span>
        <h2 id="v070-heading" style="margin-top: 0.25rem;">v0.7.0 — Shared Cross-Studio Visual Canvas SDK, Dual Dialog Designers, Turnkey RsDialog &amp; [Environment]/[IniFile]</h2>
        <ul class="feature-list">
          <li><strong>Shared Cross-Studio 2D Visual Canvas SDK (<code>RaggieSoftVisualCanvas.hpp</code>)</strong>: Zero-dependency Win32 C++20 authoring engine shared across Installer Studio, Showcase Studio, Launcher Studio, and Document Studio—featuring bi-directional logical-to-screen viewports, 8-grip selection handles, sibling/center smart alignment guides, WCAG 2.2 AA <code>Arrow</code> / <code>Shift+Arrow</code> keyboard nudging, <code>#Tab</code> + <code>Alt+Key</code> badges, and one-click <code>-&gt; .rssc</code> export.</li>
          <li><strong>Dual Interactive WYSIWYG Dialog Designers + Turnkey <code>RsDialog</code> Suite</strong>: Interactive drag/resize authoring for both <code>SetupWizard.exe</code> (<code>[Dialog.*]</code> / <code>[Control.*]</code>) and <code>370&times;270</code> DLU <code>MSI.DLL</code> SQL forms (<code>[MsiDialog.*]</code> / <code>[MsiControl.*]</code>), paired with 12 turnkey <code>RsWelcome</code>..<code>RsFinishReboot</code> functions, automatic <code>DialogResult.Back</code> step rewinding, <code>RSWBC2</code> SHA-256 bytecode, and <code>raggiescript.exe fmt [--check]</code> (<code>Ctrl+Shift+F</code>).</li>
          <li><strong>Declarative Non-Clobbering <code>[Environment.*]</code> <code>PATH</code> &amp; <code>[IniFile.*]</code></strong>: Safe segment-only <code>PATH</code> append/prepend and uninstall cleanup across both <code>Engine = msi</code> and <strong>RaggieScript EXE</strong> (<code>Engine = raggiescript</code>), plus <code>RSW066</code>&ndash;<code>RSW069</code> validator gates (78/78 self-tests passing).</li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="v060-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Milestone • November 2026</span>
        <h2 id="v060-heading" style="margin-top: 0.25rem;">v0.6.0 — 4-Edition Engine, RaggieScript (.rssc), Read/Write MSI Prism, rswsfx.exe &amp; Monotonic Dual-Bar Suites</h2>
        <ul class="feature-list">
          <li><strong>Official Four-Edition Governance (<code>Community == 100% Architect</code>) &amp; Standalone Tools</strong>: Shipped live <code>Community</code>, <code>Essentials</code>, <code>Developer</code>, and <code>Architect</code> tier rules, standalone 64-bit read/write <strong>RaggieSoft MSI Prism</strong> (<code>msiprism.exe</code>), and standalone <strong>RaggieSoft Self-Extractor</strong> (<code>rswsfx.exe</code> with <code>_ISDEL.EXE</code>-aware <code>%TEMP%</code> cleanup).</li>
          <li><strong><code>RaggieScript</code> (<code>.rssc</code>), Deferred UAC, Disk Spanning, Loose Media &amp; Suites</strong>: Added <code>Uac.Deferred</code> un-elevated wizard -> elevated commit handoff, multi-volume <code>CAB1..N.cab</code> spanning, <code>msiexec /a</code> loose media, <code>.rswpak</code> on-demand feature packs, True Dark AeroWizards, and byte-weighted monotonic Dual-Bar <code>.rsis</code> Suites.</li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="v051-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Milestone • November 2026</span>
        <h2 id="v051-heading" style="margin-top: 0.25rem;">v0.5.1 — Selectable PE UAC Execution Levels, $(VERSION) Tokens &amp; Active MSI Queue Discovery</h2>
        <ul class="feature-list">
          <li>Added <code>[Package] RequestedExecutionLevel</code> (<code>asInvoker</code>, <code>highestAvailable</code>, <code>requireAdministrator</code>), <code>CheckTokenMembership</code> UAC-disabled verification, <code>UpgradeCode</code> single-instance mutexes, <code>_MSIExecute</code> queue waiting, and automatic <code>$(VERSION)</code> manifest expansion.</li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="v050-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Signed Public Baseline • November 25, 2026</span>
        <h2 id="v050-heading" style="margin-top: 0.25rem;">v0.5.0 — 10 Selectable Wizard Styles, Classic &amp; Custom Setup Types, Billboards &amp; WCAG Auto-Contrast</h2>
      <ul class="feature-list">
        <li><strong>10 Selectable First-Party Wizard Styles (<code>[UI] WizardLayout</code>)</strong>: Shipped <code>standard</code>, <code>wizard95</code> (<code>#C0C0C0</code> 3D beveled sheet + <code>164px</code> sunken left graphic rail across every page), <code>wizard97</code>, <code>aerowizard</code>, <code>fluentmica</code>, <code>oneclick</code>, <code>passivetoast</code>, <code>fullscreenblue</code>, <code>fullscreenteal</code> (1995 <code>#008080</code> ACME callback), and <code>autorun16x9</code>—all yielding automatically to <code>SPI_GETHIGHCONTRAST</code>.</li>
        <li><strong>Classic Windows 95 &amp; Author-Defined Setup Types + <code>[Billboard.*]</code></strong>: Added 4-card <code>win95_classic</code> Setup Types (<strong>Typical</strong>, <strong>Compact</strong>, <strong>Complete</strong>, <strong>Custom</strong>), repeatable <code>[SetupType.&lt;Id&gt;]</code> cards, floating 3D <code>[Billboard.&lt;Id&gt;]</code> showcase cards, and expanded <code>MSI.DLL</code> <code>ActionData</code> file/byte progress formatting.</li>
        <li><strong>Live WCAG 2.2 AA Brand Contrast Enforcer (<code>RswWcagContrast.hpp</code> &amp; <code>RSW055</code>)</strong>: Added W3C relative luminance validation in <code>instbuild.exe --validate</code> plus a one-click <strong>Auto-Fix WCAG</strong> button in <code>InstallerStudio.exe</code>.</li>
      </ul>
      </div>
    </section>

    <section aria-labelledby="v045-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Milestone • November 2026</span>
        <h2 id="v045-heading" style="margin-top: 0.25rem;">v0.4.5 — Microsoft Azure Artifact Signing, ARM64 /dlib Dispatch &amp; Pre-Signed Template Safety</h2>
        <ul class="feature-list">
          <li><strong>100% Cryptographically Signed Release via Microsoft Azure Artifact Signing</strong>: Dual-Layer Public Trust Authenticode signing with RFC 3161 SHA-256 timestamps across all inner C++20 executables, <code>x64</code>/<code>ARM64</code> <code>.msi</code> databases, and Universal outer <code>Setup.exe</code> launchers.</li>
          <li><strong>Architecture-Aware <code>/dlib</code> SignTool Dispatch &amp; Local Temp Resource Stamping</strong>: Automatic PE <code>Machine</code> matching for <code>Azure.CodeSigning.Dlib.dll</code> on Windows 11 ARM64 plus clean <code>ImageRemoveCertificate</code> stripping.</li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="v044-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Milestone • November 2026</span>
        <h2 id="v044-heading" style="margin-top: 0.25rem;">v0.4.4 — Plain-English Feature Inclusion Tiers &amp; Public FAQ</h2>
        <ul class="feature-list">
          <li>Replaced raw numeric <code>InstallLevel</code> inputs with human-friendly <strong>Included In</strong> tiers (<code>minimal</code>, <code>typical</code>, <code>complete</code>, <code>hidden</code>) and launched the public <a href="/installer-studio/faq">FAQ</a>.</li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="v043-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Milestone • November 2026</span>
        <h2 id="v043-heading" style="margin-top: 0.25rem;">v0.4.3 — CPU-Aware Smart Web Stub &amp; Combined Offline Universal Single-EXE (x64 + ARM64)</h2>
        <ul class="feature-list">
          <li>Added <code>IsWow64Process2</code> Prism-piercing Smart Web Stubs and Combined Offline Universal EXEs with build-stamped <code>SHA-256</code> verification.</li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="v040-v042-heading" class="card" style="margin-bottom: 1.5rem;">
      <div>
        <span class="release-badge">Milestones • November 2026</span>
        <h2 id="v040-v042-heading" style="margin-top: 0.25rem;">v0.4.0 – v0.4.2 — 12-View Tree-First IDE, Dark-Mode Push Buttons &amp; Native C++20 Help</h2>
        <ul class="feature-list">
          <li>Shipped 32-bit ARGB vector <code>SysTreeView32</code> hierarchies, dedicated Features &amp; <code>RegEdit</code> Registry trees, sub-16ms live Dark &harr; Light palette hot-swapping, and zero-dependency <code>RaggieSoftHelp.exe</code>.</li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="v010-v030-heading" class="card">
      <div>
        <span class="release-badge">Initial Milestones • November 2026</span>
        <h2 id="v010-v030-heading" style="margin-top: 0.25rem;">v0.1.0 – v0.3.0 — Static /MT C++20 Foundation, Component Rules, LZMS, Pre-MSI Runtimes &amp; .MSM</h2>
        <ul class="feature-list">
          <li>Established the static <code>/MT</code> C++20 compiler, deterministic UUIDv5 GUIDs, <code>ICE18/38/64/80</code> validation, Windows <code>LZMS</code> compression, Pre-MSI <code>[Prerequisite.*]</code> broker, 64-bit <code>.MSM</code> merger, and <code>SelectionTree</code>.</li>
        </ul>
      </div>
    </section>
  `}function Ho(){return`
    <section class="hero" aria-labelledby="vpat-title">
      <span class="eyebrow">WCAG 2.2 Level AA • ADA Title II • Revised Section 508</span>
      <h1 id="vpat-title">Accessibility &amp; VPAT 2.5 Engineering</h1>
      <p class="lead">
        Accessibility shouldn't start only after an app is installed—users relying on screen readers, keyboard navigation,
        or Windows Contrast Themes have to get through the installer first. RaggieSoft Installer Studio engineers WCAG 2.2 AA
        and Revised Section 508 conformance directly into <code>SetupWizard.exe</code>, <code>InstallerStudio.exe</code>,
        <code>RaggieSoftHelp.exe</code>, and <code>instbuild.exe</code>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${jr}">Open Sample Live VPAT 2.5 Report (HTML5)</a>
        <a class="btn btn-outline" href="/accessibility-studio">Explore Sibling Accessibility Studio IDE &rarr;</a>
        <a class="btn btn-outline" href="/installer-studio/screenshots">View Dark &amp; Light Mode Captures</a>
      </div>
    </section>

    <section aria-labelledby="proof-heading">
      <h2 id="proof-heading">How Our Native Win32 Suite Guarantees Accessibility &amp; Dark Mode Contrast</h2>
      <div class="card-grid">
        <article class="card">
          <div>
            <h3>Full-Card Subclassed <code>BS_AUTORADIOBUTTON</code> Targets</h3>
            <p>
              Instead of tiny unlabeled radio dots paired with non-focusable graphic labels, every setup option card is a true
              Win32 <code>BS_AUTORADIOBUTTON</code> (<code>&ge; 68px</code> tall, exceeding WCAG 2.5.8) exposing native UI Automation
              <code>RadioButton</code> roles and full descriptions to Narrator, NVDA, and JAWS.
            </p>
          </div>
        </article>
        <article class="card">
          <div>
            <h3>Dark-Mode Buttons, Checkboxes, Trees &amp; Headers</h3>
            <p>
              Shared Win32 subclasses and 32-bit PARGB <code>StudioTreeIcon</code> image lists override stock light-only
              controls so every push button, checkbox, <code>SysTreeView32</code> node, report column header, and focus ring
              maintains high WCAG contrast across Dark and Light modes.
            </p>
          </div>
        </article>
        <article class="card">
          <div>
            <h3>Windows Contrast Themes &amp; Per-Monitor V2 DPI</h3>
            <p>
              Honors <code>SPI_GETHIGHCONTRAST</code> using pure OS <code>GetSysColor</code> tokens, themes RichEdit license &amp;
              offline help articles for <code>&ge; 15:1</code> contrast, and scales cleanly with Windows 11's <code>TextScaleFactor</code>.
            </p>
          </div>
        </article>
      </div>

      <div class="table-wrap">
        <table>
          <caption>Automated --emit-vpat Contrast &amp; Section 508 Verification Matrix</caption>
          <thead>
            <tr>
              <th scope="col">Audit Criterion</th>
              <th scope="col">Measured Runtime Behavior</th>
              <th scope="col">Standard</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Header Banner &amp; ListView Column Headers (<code>#F8FAFC</code> on <code>#0B132B</code>)</th>
              <td>17.4:1 relative luminance ratio</td>
              <td>WCAG 2.2 SC 1.4.3 / 1.4.6</td>
              <td><strong>Supports (AAA)</strong></td>
            </tr>
            <tr>
              <th scope="row">Dark Mode Surface, TreeView &amp; Checkbox Text (<code>#F8FAFC</code> on <code>#0D1426</code>)</th>
              <td>16.9:1 relative luminance ratio + Mica frame</td>
              <td>WCAG 2.2 SC 1.4.3</td>
              <td><strong>Supports (AAA)</strong></td>
            </tr>
            <tr>
              <th scope="row">Light Mode Surface Text (<code>#0F172A</code> on <code>#F4F7FB</code>)</th>
              <td>16.1:1 relative luminance ratio</td>
              <td>WCAG 2.2 SC 1.4.3</td>
              <td><strong>Supports (AAA)</strong></td>
            </tr>
            <tr>
              <th scope="row">Forced High Contrast Themes (<code>SPI_GETHIGHCONTRAST</code>)</th>
              <td>Switches decorative gradients to <code>COLOR_WINDOW</code> / <code>COLOR_WINDOWTEXT</code> / <code>COLOR_HIGHLIGHT</code></td>
              <td>WCAG 2.2 SC 1.4.11 &amp; Section 508 502.2</td>
              <td><strong>Supports</strong></td>
            </tr>
            <tr>
              <th scope="row">Automated Per-Product ACR Generation</th>
              <td><code>instbuild.exe --emit-vpat &lt;project.rsip&gt; &lt;out-dir&gt;</code> emits product-specific HTML5 VPAT 2.5</td>
              <td>ADA Title II &amp; Revised Section 508</td>
              <td><strong>Built Into CLI &amp; IDE</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `}function hn(){return`
    <section class="hero" aria-labelledby="sec-title">
      <span class="eyebrow">Static /MT C++20 • Minimal SBOM • Air-Gap Friendly</span>
      <h1 id="sec-title">Security, Dual-Signing &amp; Zero-Telemetry Pledge</h1>
      <p class="lead">
        RaggieSoft Installer Studio is compiled directly from first-party C++20 source with <code>cl.exe /MT</code> and the stock
        Windows 11 SDK—linking only OS-resident <code>System32</code> libraries with zero third-party packages, zero outbound IDE
        telemetry, and zero cryptocurrency/blockchain code.
      </p>
      ${me()}
    </section>

    <section aria-labelledby="sec-pillars">
      <h2 id="sec-pillars">Four Pillars of Clean Engineering</h2>
      <div class="grid-2x2">
        <article class="card">
          <div>
            <h3>1. Static <code>/MT</code> Compilation &amp; Minimal SBOM</h3>
            <p>
              No NuGet dependency graph, no npm runtime, no Chromium bundle, and no external DLLs—even
              <code>RaggieSoftHelp.exe</code> renders offline topics natively via <code>System32\\Msftedit.dll</code>.
            </p>
          </div>
        </article>
        <article class="card">
          <div>
            <h3>2. Dual-Layer Authenticode &amp; Azure Artifact Signing</h3>
            <p>
              When <code>[Signing] Enabled = true</code> (or <code>RSW_SIGN_ENABLED=1</code>), <code>instbuild.exe</code> signs the inner
              <code>Product.msi</code> first, strips any template certificate table cleanly via <code>ImageRemoveCertificate</code>, embeds
              the signed database into <code>Setup.exe</code> via <code>UpdateResourceW</code>, and signs the outer executable—automatically
              matching <code>x64</code>/<code>ARM64</code> <code>signtool.exe</code> to <code>Azure.CodeSigning.Dlib.dll</code>.
            </p>
          </div>
        </article>
        <article class="card">
          <div>
            <h3>3. Prism-Piercing OS &amp; Silicon Verification</h3>
            <p>
              Calls <code>RtlGetVersion</code> inside <code>ntdll.dll</code> (bypassing <code>GetVersionEx</code> manifest shims) and <code>IsWow64Process2</code>
              to detect true ARM64 vs. x64 silicon even under Windows 11 Prism emulation, plus SHA-256 <code>bcrypt.dll</code> payload verification.
            </p>
          </div>
        </article>
        <article class="card">
          <div>
            <h3>4. Permanent Zero-Telemetry &amp; Zero-Crypto Pledge</h3>
            <p>
              Neither <code>InstallerStudio.exe</code>, <code>instbuild.exe</code>, <code>msiprism.exe</code>, nor <code>RaggieSoftHelp.exe</code> phones home
              to a license server or bundles cryptocurrency payment SDKs.
            </p>
          </div>
        </article>
      </div>
    </section>
  `}function fn(){const e=`${A}/msi-prism/releases/v0.10.0`,t=`${A}/self-extractor/releases/v0.10.0`,o=`${A}/accessibility-studio/releases/v1.0.1`,i=`${A}/help-studio/releases/v0.7.1`,a=`${A}/training-studio/releases/v0.7.1`,r=`${A}/showcase-studio/releases/v0.5.2`,s=`${A}/raggiescript/releases`;return`
    <section class="hero" aria-labelledby="dl-hero-title">
      <span class="eyebrow">Centralized Suite Download Center • Windows 11 Native x64 &amp; ARM64 • SHA-256 Verified</span>
      <h1 id="dl-hero-title">Download RaggieSoft Studio — Complete Suite Hub</h1>
      <p class="lead">
        One centralized Download Center for the entire <strong>RaggieSoft Studio</strong> suite—now featuring our multi-step
        <strong>RaggieSoft Studio Suite <code>v0.10.0</code></strong> alongside <strong>Installer Studio
        <code>v0.10.0</code></strong> (3-Mode Convertible Commercial UI Shell, 11 multi-DPI Windows 11 <code>.ico</code> assets,
        interactive <strong><code>DialogSampler.exe</code></strong>, read-only verified <code>PackageKind = addon</code> content packs,
        <code>RsscMsiCa.dll</code>, <code>RsPatch.exe</code>, DRY <code>RsUpdate.exe</code>, &amp; offline ECDSA <code>.rswlic</code>
        licensing). Need any earlier build from <code>v0.5.0</code> through <code>v0.9.3</code>? Visit
        <a href="/download/previous-versions"><strong><code>/download/previous-versions</code></strong></a>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${Ve}">RaggieSoft Studio Suite v0.10.0 (Workload Setup)</a>
        <a class="btn btn-outline" href="${pe}">Installer Studio v0.10.0 Smart Web Setup</a>
        <a class="btn btn-outline" href="${E}/RaggieSoft-DialogSampler-v0.10.0-x64.exe">DialogSampler.exe (x64)</a>
        <a class="btn btn-outline" href="${E}/RaggieSoft-DialogSampler-v0.10.0-arm64.exe">DialogSampler.exe (ARM64)</a>
        <a class="btn btn-outline" href="/download/previous-versions">Previous Versions Archive (42 Releases) &rarr;</a>
        <a class="btn btn-outline" href="${Et}">DRY studio-apps-manifest.json</a>
      </div>
      ${me()}
    </section>

    <section id="studio-suite" class="calc-panel" aria-labelledby="dl-suite-v0100-heading">
      <span class="release-badge">Updated in v0.10.0 • Multi-Step Suite Wizard • Convertible UI &amp; Full .ico Suite</span>
      <h2 id="dl-suite-v0100-heading" style="margin-top: 0.25rem;">RaggieSoft Studio Suite <code>v0.10.0</code> — Unified Workload Installer</h2>
      <p>
        Choose <em>Typical</em>, <em>Compact</em>, <em>Complete</em>, or <em>Custom</em> across <strong>Installer Studio v0.10.0</strong>,
        <strong>Accessibility Studio v1.0.1</strong>, <strong>Help Studio v0.7.1</strong>, <strong>Training Studio v0.7.1</strong>,
        <strong>Showcase Studio v0.5.2</strong>, <strong>Publishing Studio v1.0.0</strong>, <strong>MSI Prism v0.10.0</strong>, and
        <strong>Self-Extractor v0.10.0</strong>. Streams only selected native <code>x64</code> or <code>ARM64</code> <code>.msi</code>
        packages via TLS 1.2/1.3 <code>WinHTTP</code>, verifies <code>SHA-256</code> via <code>bcrypt.dll</code>, provides
        <em>Modify / Repair / Remove</em> Maintenance Mode, and unwinds newly installed session packages on Cancel.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${Ve}">raggiesoft-studio-suite-v0.10.0-setup.exe (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${Nr}">Universal Launcher EXE (x64 + ARM64)</a>
        <a class="btn btn-outline" href="${He}/raggiesoft-studio-suite-v0.10.0-x64-setup.exe">x64 Suite Setup</a>
        <a class="btn btn-outline" href="${He}/raggiesoft-studio-suite-v0.10.0-arm64-setup.exe">ARM64 Suite Setup</a>
        <a class="btn btn-outline" href="${He}/raggiesoft-studio-suite-installer-vpat-2.5.html">HTML5 VPAT 2.5</a>
      </div>
    </section>

    <section id="installer-studio" class="calc-panel" aria-labelledby="dl-is-v0100-heading">
      <span class="release-badge">Flagship Current Release • v0.10.0 • Convertible UI + 11 .ico Assets • Community == Architect</span>
      <h2 id="dl-is-v0100-heading" style="margin-top: 0.25rem;">1. RaggieSoft Installer Studio <code>v0.10.0</code> — All Package Formats</h2>
      <p>
        Includes <code>InstallerStudio.exe</code> (12-View IDE + 3-mode Convertible Commercial UI Shell + 11 multi-DPI Windows 11
        <code>.ico</code> assets + offline ECDSA <code>.rswlic</code> verification), <code>DialogSampler.exe</code> (interactive
        11-style &times; 7-persona simulation gallery), <code>instbuild.exe</code> (<code>PackageKind = msi|msm|sfx|addon|suite</code>
        &amp; <code>Engine = raggiescript-msi</code>), <code>SetupWizard.exe</code>, <code>RsscMsiCa.dll</code>, <code>RsPatch.exe</code>,
        <code>RsUpdate.exe</code>, <code>raggiescript.exe</code>, <code>msiprism.exe</code>, <code>rswsfx.exe</code>, and
        <code>RaggieSoftHelp.exe</code>.
      </p>
      <div class="table-wrap">
        <table>
          <caption>RaggieSoft Installer Studio v0.10.0 Downloadable Binaries and Compliance Artifacts</caption>
          <thead>
            <tr>
              <th scope="col">Package Format</th>
              <th scope="col">Target Architecture / Deployment Use Case</th>
              <th scope="col">Direct Download</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Smart CPU-Aware Web Setup (<code>.exe</code>)</th>
              <td>Auto-detects true <code>x64</code> vs. <code>ARM64</code> silicon via <code>IsWow64Process2</code> and fetches only your CPU's native installer.</td>
              <td><a class="btn btn-primary" href="${pe}">raggiesoft-installer-studio-v0.10.0-setup.exe</a></td>
            </tr>
            <tr>
              <th scope="row">Combined Universal Offline Setup (<code>.exe</code>)</th>
              <td>Single air-gapped portable executable bundling both native <code>x64</code> and <code>ARM64</code> installers.</td>
              <td><a class="btn btn-outline" href="${Ae}">raggiesoft-installer-studio-v0.10.0-offline-setup.exe</a></td>
            </tr>
            <tr>
              <th scope="row">Native <code>x64</code> Bootstrapper &amp; Enterprise <code>.MSI</code></th>
              <td>Intel Core / Xeon &amp; AMD Ryzen workstations, Active Directory GPO, Microsoft Intune, and SCCM.</td>
              <td>
                <div class="btn-row">
                  <a class="btn btn-outline" href="${E}/raggiesoft-installer-studio-v0.10.0-x64-setup.exe">x64 Setup.exe</a>
                  <a class="btn btn-outline" href="${E}/raggiesoft-installer-studio-v0.10.0-x64.msi">x64 .MSI</a>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">Native <code>ARM64</code> Bootstrapper &amp; Enterprise <code>.MSI</code></th>
              <td>Snapdragon X Elite / Plus &amp; Windows 11 on ARM workstations (zero Prism emulation overhead).</td>
              <td>
                <div class="btn-row">
                  <a class="btn btn-outline" href="${E}/raggiesoft-installer-studio-v0.10.0-arm64-setup.exe">ARM64 Setup.exe</a>
                  <a class="btn btn-outline" href="${E}/raggiesoft-installer-studio-v0.10.0-arm64.msi">ARM64 .MSI</a>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">Standalone Dialog Sampler (<code>DialogSampler.exe</code>)</th>
              <td>Zero-install portable Win32 C++20 gallery previewing all 11 Wizard Styles &times; 7 project personas in 100% safe simulation mode.</td>
              <td>
                <div class="btn-row">
                  <a class="btn btn-outline" href="${E}/RaggieSoft-DialogSampler-v0.10.0-x64.exe">x64 DialogSampler.exe</a>
                  <a class="btn btn-outline" href="${E}/RaggieSoft-DialogSampler-v0.10.0-arm64.exe">ARM64 DialogSampler.exe</a>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">Checksums &amp; Section 508 VPAT 2.5</th>
              <td>Deterministic SHA-256 verification manifest and compiler-emitted HTML5 WCAG 2.2 AA / Revised Section 508 report.</td>
              <td>
                <div class="btn-row">
                  <a class="btn btn-outline" href="${E}/SHA256SUMS.txt">SHA256SUMS.txt</a>
                  <a class="btn btn-outline" href="${E}/raggiesoft-installer-studio-installer-vpat-2.5.html">HTML5 VPAT 2.5</a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style="margin: 0.75rem 0 0; font-size: 0.92rem; color: var(--text-muted);">
        Need the Microsoft Azure Artifact Signed <code>v0.5.0</code> baseline or <code>v0.5.1</code>&ndash;<code>v0.9.3</code> builds?
        Visit <a href="/download/previous-versions#installer-studio"><strong>Previous Versions &amp; Release Archive</strong></a>.
      </p>
    </section>

    <section id="studio-tools" aria-labelledby="dl-companions-heading">
      <span class="eyebrow">Packaged with Installer Studio v0.10.0 • Native x64 &amp; ARM64</span>
      <h2 id="dl-companions-heading" style="margin-top: 0.25rem;">2. All Active RaggieSoft Studio Workstations &amp; Companion Utilities</h2>
      <div class="card-grid">
        <article id="dialog-sampler" class="card">
          <div>
            <span class="release-badge">Updated in v0.10.0 • DialogSampler.ico + SW_SHOWMAXIMIZED</span>
            <h3>RaggieSoft Dialog Sampler (<code>DialogSampler.exe</code>)</h3>
            <p>
              Interactive zero-dependency Win32 C++20 gallery letting you live-test all <strong>11 Wizard Styles</strong> across
              <strong>7 project personas</strong> (Standard, Verified Add-On, Blocked Add-On, Suite, Maintenance, SFX, &amp;
              RaggieScript <code>ui.*</code>) with zero disk or registry changes.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${E}/RaggieSoft-DialogSampler-v0.10.0-x64.exe">x64 DialogSampler.exe</a>
            <a class="btn btn-outline" href="${E}/RaggieSoft-DialogSampler-v0.10.0-arm64.exe">ARM64 DialogSampler.exe</a>
          </div>
        </article>

        <article id="msi-prism" class="card">
          <div>
            <span class="release-badge">Standalone Utility • v0.10.0 Convertible UI</span>
            <h3>RaggieSoft MSI Prism (<code>msiprism.exe</code>)</h3>
            <p>
              Standalone 64-bit Dark/Light read/write relational SQL table editor with 3-mode Convertible UI, flush row
              mini-toolbar, <code>MsiPrism.ico</code>, JSON exporter, and <code>--exec-sql</code> CLI for <code>.msi</code>,
              <code>.msm</code>, <code>.mst</code>, and <code>.msp</code> databases.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${e}/raggiesoft-msi-prism-v0.10.0-setup.exe">Smart Web Setup</a>
            <a class="btn btn-outline" href="${e}/raggiesoft-msi-prism-v0.10.0-offline-setup.exe">Universal Offline EXE</a>
            <a class="btn btn-outline" href="${e}/raggiesoft-msi-prism-v0.10.0-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${e}/raggiesoft-msi-prism-v0.10.0-arm64.msi">ARM64 .MSI</a>
          </div>
        </article>

        <article id="self-extractor" class="card">
          <div>
            <span class="release-badge">Standalone Utility • v0.10.0</span>
            <h3>RaggieSoft Self-Extractor (<code>rswsfx.exe</code>)</h3>
            <p>
              Standalone Win32 C++20 desktop &amp; <code>--pack</code> CLI builder for <code>LZMS</code> folder/<code>.zip</code>
              self-extracting <code>.exe</code> archives and <code>_ISDEL.EXE</code>-aware <code>%TEMP%</code> software wrappers.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${t}/raggiesoft-self-extractor-v0.10.0-setup.exe">Smart Web Setup</a>
            <a class="btn btn-outline" href="${t}/raggiesoft-self-extractor-v0.10.0-offline-setup.exe">Universal Offline EXE</a>
            <a class="btn btn-outline" href="${t}/raggiesoft-self-extractor-v0.10.0-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${t}/raggiesoft-self-extractor-v0.10.0-arm64.msi">ARM64 .MSI</a>
          </div>
        </article>

        <article id="accessibility-studio" class="card">
          <div>
            <span class="release-badge">v1.0.1 + Signed v1.0.0 (.NET 11)</span>
            <h3>RaggieSoft Accessibility Studio</h3>
            <p>
              Source-level WCAG 2.2 AA &amp; Revised Section 508 HTML5, WAI-ARIA, CSS contrast, and WebVTT IDE with side-by-side
              Monaco Guided Fix diffs and OASIS SARIF 2.1.0 CI/CD CLI.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${o}/raggiesoft-accessibility-studio-v1.0.1-setup.exe">v1.0.1 Web Setup</a>
            <a class="btn btn-outline" href="${o}/raggiesoft-accessibility-studio-v1.0.1-offline-setup.exe">v1.0.1 Offline EXE</a>
            <a class="btn btn-outline" href="${Ji}">Signed v1.0.0</a>
            <a class="btn btn-outline" href="${o}/SHA256SUMS.txt">SHA-256</a>
          </div>
        </article>

        <article id="help-studio" class="card">
          <div>
            <span class="release-badge">Static /MT C++20 • v0.7.1</span>
            <h3>RaggieSoft Help Studio</h3>
            <p>
              Zero-dependency 9-view <code>HelpStudio.exe</code> IDE, <code>rshbuild.exe</code> (<code>use help;</code> RaggieScript + offline <code>.rswlic</code>),
              and <code>RaggieSoftHelp.exe</code> federated viewer importing <code>.chm</code> / WinHelp <code>.hlp</code> into <code>F1</code> packs &amp; Reference Portals.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${i}/raggiesoft-help-studio-v0.7.1-setup.exe">Smart Web Setup</a>
            <a class="btn btn-outline" href="${i}/raggiesoft-help-studio-v0.7.1-offline-setup.exe">Universal Offline v0.7.1</a>
            <a class="btn btn-outline" href="${i}/raggiesoft-help-studio-v0.7.1-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${i}/raggiesoft-help-studio-v0.7.1-arm64.msi">ARM64 .MSI</a>
          </div>
        </article>

        <article id="training-studio" class="card">
          <div>
            <span class="release-badge">.NET 11 SCORM, xAPI &amp; cmi5 • v0.7.1</span>
            <h3>RaggieSoft Training Studio</h3>
            <p>
              Visual IDE (<code>TrainingStudio.exe</code>) and <code>rstbuild</code> CLI compiling plain-text <code>.rstp</code> +
              PowerPoint <code>.pptx</code> + verified <code>.vtt</code> captions into <code>&lt;50 KB</code> proxy-proof SCORM 1.2, 2004, xAPI &amp; cmi5 packages.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${a}/raggiesoft-training-studio-v0.7.1-setup.exe">Smart Web Setup</a>
            <a class="btn btn-outline" href="${a}/raggiesoft-training-studio-v0.7.1-offline-setup.exe">Universal Offline v0.7.1</a>
            <a class="btn btn-outline" href="${a}/raggiesoft-training-studio-v0.7.1-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${a}/raggiesoft-training-studio-v0.7.1-arm64.msi">ARM64 .MSI</a>
          </div>
        </article>

        <article id="showcase-studio" class="card">
          <div>
            <span class="release-badge">Static /MT C++20 &amp; .NET 11 • v0.5.2 + RaggieScript v1.3</span>
            <h3>RaggieSoft Showcase Studio &amp; RaggieScript v1.3 SDK</h3>
            <p>
              Author accessible 1990s <code>.BMP</code> &amp; Windows 11 Fluent Mica collector menus, or grab standalone
              <code>raggiescript.exe</code> v1.3.0 CLI binaries (<code>StoreScript</code> + <code>test</code> runner), offline
              <code>RaggieScriptHelp.exe</code>, and the <code>.NET</code> NuGet package.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${r}/raggiesoft-showcase-studio-v0.5.2-setup.exe">Showcase v0.5.2 Setup</a>
            <a class="btn btn-outline" href="${r}/raggiesoft-showcase-studio-v0.5.2-offline-setup.exe">Offline v0.5.2</a>
            <a class="btn btn-outline" href="${s}/v1.3.0/RaggieSoft.RaggieScript.Core.1.3.0.nupkg">RaggieScript.Core 1.3.0 (.nupkg)</a>
            <a class="btn btn-outline" href="${s}/v1.3.0/RaggieScriptHelp.exe">RaggieScriptHelp.exe (v1.3)</a>
          </div>
        </article>
      </div>
    </section>

    <section id="update-manifest" class="calc-panel" aria-labelledby="dl-feed-heading">
      <span class="eyebrow">100% DRY Static-CDN Servicing • Shared by RsUpdate.exe &amp; RaggieSoft Launcher</span>
      <h2 id="dl-feed-heading" style="margin-top: 0.25rem;">3. Unified Studio Update Feed (<code>studio-apps-manifest.json</code>)</h2>
      <p style="margin-bottom: 0.75rem;">
        Generated directly by <code>instbuild.exe --emit-update-manifest</code>, our static JSON feed powers both standalone
        <strong><code>RsUpdate.exe</code></strong> clients and <strong>RaggieSoft Launcher</strong> shelves with zero backend servers:
      </p>
      <pre aria-label="Headless RsUpdate.exe Check and Apply CLI Example">RsUpdate.exe --manifest=${Et} --app-id=installer-studio --check
RsUpdate.exe --manifest=${Et} --app-id=installer-studio --apply /s</pre>
    </section>
  `}function Sn(){const e=l=>`${A}/raggiesoft-studio-suite/releases/${l}`,t=l=>`${W}/releases/${l}`,o=l=>`${A}/msi-prism/releases/${l}`,i=l=>`${A}/self-extractor/releases/${l}`,a=`${A}/accessibility-studio`,r=l=>`${A}/accessibility-studio/releases/${l}`,s=l=>`${A}/help-studio/releases/${l}`,n=l=>`${A}/training-studio/releases/${l}`,d=l=>`${A}/showcase-studio/releases/${l}`,c=l=>`${A}/raggiescript/releases/${l}`;return`
    <section class="hero" aria-labelledby="prev-ver-title">
      <span class="eyebrow">Centralized Suite Release Archive • Every Produced Binary Preserved</span>
      <h1 id="prev-ver-title">Previous Versions &amp; Complete Suite Binary Archive</h1>
      <p class="lead">
        Every versioned build across the entire <strong>RaggieSoft Studio</strong> suite is published to an immutable CDN directory
        so historical Smart Web Stubs, CI/CD pipelines, and regression tests never hit a broken link—including our preserved
        <strong><code>v0.5.0</code></strong> and <strong><code>v1.0.0</code> Microsoft Azure Artifact Signed baselines</strong>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/download">&larr; Back to Suite Download Center (Latest v0.10.0)</a>
        <a class="btn btn-outline" href="/installer-studio/changelog">Read Full Release Notes (v0.1.0&ndash;v0.10.0)</a>
      </div>
    </section>

    <section id="installer-studio" class="calc-panel" aria-labelledby="archive-table-heading" x-data="{ prodFilter: 'all' }">
      <span class="eyebrow">Direct Binary Matrix • Filter by Product Family</span>
      <h2 id="archive-table-heading" style="margin-top: 0.25rem;">All Produced RaggieSoft Studio &amp; Installer Studio Releases (42 Builds)</h2>
      <div class="btn-row" role="group" aria-label="Filter release archive by product" style="margin-bottom: 1rem;">
        <button type="button" class="btn" :class="prodFilter === 'all' ? 'btn-primary' : 'btn-outline'" @click="prodFilter = 'all'">All Suite Releases (42)</button>
        <button type="button" class="btn" :class="prodFilter === 'installer' ? 'btn-primary' : 'btn-outline'" @click="prodFilter = 'installer'">Studio Suite &amp; Installer Studio (v0.5.0&ndash;v0.10.0)</button>
        <button type="button" class="btn" :class="prodFilter === 'utilities' ? 'btn-primary' : 'btn-outline'" @click="prodFilter = 'utilities'">Dialog Sampler, MSI Prism, Self-Extractor &amp; RaggieScript</button>
        <button type="button" class="btn" :class="prodFilter === 'studios' ? 'btn-primary' : 'btn-outline'" @click="prodFilter = 'studios'">Help, Training, Showcase &amp; A11y Studio</button>
      </div>

      <div class="table-wrap" style="margin-bottom: 0;">
        <table>
          <caption>Complete Historical Binary Download Matrix Across All RaggieSoft Studio Products and Versions</caption>
          <thead>
            <tr>
              <th scope="col">Product &amp; Version</th>
              <th scope="col">Universal Installers (Web Stub / Offline Combined)</th>
              <th scope="col">Native x64 (.exe &amp; .msi)</th>
              <th scope="col">Native ARM64 (.exe &amp; .msi)</th>
              <th scope="col">VPAT 2.5 &amp; Checksums</th>
            </tr>
          </thead>
          <tbody>
            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>RaggieSoft Studio Suite <code>v0.10.0</code></strong><br /><small>Current • Convertible UI Shell, 11 Multi-DPI .ico Assets &amp; 8 Workloads</small></th>
              <td>
                <a href="${e("v0.10.0")}/raggiesoft-studio-suite-v0.10.0-setup.exe">Smart Web Setup</a> •
                <a href="${e("v0.10.0")}/raggiesoft-studio-suite-v0.10.0-offline-setup.exe">Universal Suite EXE</a>
              </td>
              <td>
                <a href="${e("v0.10.0")}/raggiesoft-studio-suite-v0.10.0-x64-setup.exe">x64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.10.0")}/raggiesoft-studio-suite-v0.10.0-arm64-setup.exe">ARM64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.10.0")}/raggiesoft-studio-suite-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${e("v0.10.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.10.0</code></strong><br /><small>Current • 3-Mode Convertible Commercial UI, 11 Multi-DPI .ico Assets &amp; Rightmost Help</small></th>
              <td>
                <a href="${t("v0.10.0")}/raggiesoft-installer-studio-v0.10.0-setup.exe">Smart Web Setup</a> •
                <a href="${t("v0.10.0")}/raggiesoft-installer-studio-v0.10.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.10.0")}/raggiesoft-installer-studio-v0.10.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.10.0")}/raggiesoft-installer-studio-v0.10.0-x64.msi">x64 .MSI</a> •
                <a href="${t("v0.10.0")}/RaggieSoft-DialogSampler-v0.10.0-x64.exe">x64 Sampler</a>
              </td>
              <td>
                <a href="${t("v0.10.0")}/raggiesoft-installer-studio-v0.10.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.10.0")}/raggiesoft-installer-studio-v0.10.0-arm64.msi">ARM64 .MSI</a> •
                <a href="${t("v0.10.0")}/RaggieSoft-DialogSampler-v0.10.0-arm64.exe">ARM64 Sampler</a>
              </td>
              <td>
                <a href="${t("v0.10.0")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.10.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>RaggieSoft Studio Suite <code>v0.9.3</code></strong><br /><small>Previous Release • Suite-Wide Human-Friendly Studio UX &amp; All 11 Wizard Styles</small></th>
              <td>
                <a href="${e("v0.9.3")}/raggiesoft-studio-suite-v0.9.3-setup.exe">Smart Web Setup</a> •
                <a href="${e("v0.9.3")}/raggiesoft-studio-suite-v0.9.3-offline-setup.exe">Universal Suite EXE</a>
              </td>
              <td>
                <a href="${e("v0.9.3")}/raggiesoft-studio-suite-v0.9.3-x64-setup.exe">x64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.9.3")}/raggiesoft-studio-suite-v0.9.3-arm64-setup.exe">ARM64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.9.3")}/raggiesoft-studio-suite-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${e("v0.9.3")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.9.3</code></strong><br /><small>Previous Release • Pure Friendly Studio Labels Across DialogSampler.exe &amp; All 12 IDE Views</small></th>
              <td>
                <a href="${t("v0.9.3")}/raggiesoft-installer-studio-v0.9.3-setup.exe">Smart Web Setup</a> •
                <a href="${t("v0.9.3")}/raggiesoft-installer-studio-v0.9.3-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.9.3")}/raggiesoft-installer-studio-v0.9.3-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.9.3")}/raggiesoft-installer-studio-v0.9.3-x64.msi">x64 .MSI</a> •
                <a href="${t("v0.9.3")}/RaggieSoft-DialogSampler-v0.9.3-x64.exe">x64 Sampler</a>
              </td>
              <td>
                <a href="${t("v0.9.3")}/raggiesoft-installer-studio-v0.9.3-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.9.3")}/raggiesoft-installer-studio-v0.9.3-arm64.msi">ARM64 .MSI</a> •
                <a href="${t("v0.9.3")}/RaggieSoft-DialogSampler-v0.9.3-arm64.exe">ARM64 Sampler</a>
              </td>
              <td>
                <a href="${t("v0.9.3")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.9.3")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>RaggieSoft Studio Suite <code>v0.9.2</code></strong><br /><small>Previous Release • All 11 Wizard Styles, Multi-Step Suite Wizard &amp; Cancel LIFO Rollback</small></th>
              <td>
                <a href="${e("v0.9.2")}/raggiesoft-studio-suite-v0.9.2-setup.exe">Smart Web Setup</a> •
                <a href="${e("v0.9.2")}/raggiesoft-studio-suite-v0.9.2-offline-setup.exe">Universal Suite EXE</a>
              </td>
              <td>
                <a href="${e("v0.9.2")}/raggiesoft-studio-suite-v0.9.2-x64-setup.exe">x64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.9.2")}/raggiesoft-studio-suite-v0.9.2-arm64-setup.exe">ARM64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.9.2")}/raggiesoft-studio-suite-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${e("v0.9.2")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.9.2</code></strong><br /><small>Previous Release • DialogSampler.exe, 11-Style Verified Add-Ons &amp; Selectable Project Wizards</small></th>
              <td>
                <a href="${t("v0.9.2")}/raggiesoft-installer-studio-v0.9.2-setup.exe">Smart Web Setup</a> •
                <a href="${t("v0.9.2")}/raggiesoft-installer-studio-v0.9.2-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.9.2")}/raggiesoft-installer-studio-v0.9.2-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.9.2")}/raggiesoft-installer-studio-v0.9.2-x64.msi">x64 .MSI</a> •
                <a href="${t("v0.9.2")}/RaggieSoft-DialogSampler-v0.9.2-x64.exe">x64 Sampler</a>
              </td>
              <td>
                <a href="${t("v0.9.2")}/raggiesoft-installer-studio-v0.9.2-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.9.2")}/raggiesoft-installer-studio-v0.9.2-arm64.msi">ARM64 .MSI</a> •
                <a href="${t("v0.9.2")}/RaggieSoft-DialogSampler-v0.9.2-arm64.exe">ARM64 Sampler</a>
              </td>
              <td>
                <a href="${t("v0.9.2")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.9.2")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>RaggieSoft Studio Suite <code>v0.9.1</code></strong><br /><small>Previous Release • Multi-Step Suite Wizard, Maintenance Mode &amp; Cancel LIFO Rollback</small></th>
              <td>
                <a href="${e("v0.9.1")}/raggiesoft-studio-suite-v0.9.1-setup.exe">Smart Web Setup</a> •
                <a href="${e("v0.9.1")}/raggiesoft-studio-suite-v0.9.1-offline-setup.exe">Universal Suite EXE</a>
              </td>
              <td>
                <a href="${e("v0.9.1")}/raggiesoft-studio-suite-v0.9.1-x64-setup.exe">x64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.9.1")}/raggiesoft-studio-suite-v0.9.1-arm64-setup.exe">ARM64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.9.1")}/raggiesoft-studio-suite-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${e("v0.9.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.9.1</code></strong><br /><small>Previous Release • RaggieScript MSI (RsscMsiCa.dll), Multi-Step Suites &amp; WCAG Hardening</small></th>
              <td>
                <a href="${t("v0.9.1")}/raggiesoft-installer-studio-v0.9.1-setup.exe">Smart Web Setup</a> •
                <a href="${t("v0.9.1")}/raggiesoft-installer-studio-v0.9.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.9.1")}/raggiesoft-installer-studio-v0.9.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.9.1")}/raggiesoft-installer-studio-v0.9.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.9.1")}/raggiesoft-installer-studio-v0.9.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.9.1")}/raggiesoft-installer-studio-v0.9.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.9.1")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.9.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>RaggieSoft Studio Suite <code>v0.9.0</code></strong><br /><small>Previous Release • Unified 7-Tool Workload Chainer (Delivery = web + rollback_new)</small></th>
              <td>
                <a href="${e("v0.9.0")}/raggiesoft-studio-suite-v0.9.0-setup.exe">Smart Web Setup</a> •
                <a href="${e("v0.9.0")}/raggiesoft-studio-suite-v0.9.0-offline-setup.exe">Universal Suite EXE</a>
              </td>
              <td>
                <a href="${e("v0.9.0")}/raggiesoft-studio-suite-v0.9.0-x64-setup.exe">x64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.9.0")}/raggiesoft-studio-suite-v0.9.0-arm64-setup.exe">ARM64 Suite Setup.exe</a>
              </td>
              <td>
                <a href="${e("v0.9.0")}/raggiesoft-studio-suite-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${e("v0.9.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.9.0</code></strong><br /><small>Previous Release • Unified Suites (embedded/side-by-side/web) &amp; [HostApp] Add-Ons</small></th>
              <td>
                <a href="${t("v0.9.0")}/raggiesoft-installer-studio-v0.9.0-setup.exe">Smart Web Setup</a> •
                <a href="${t("v0.9.0")}/raggiesoft-installer-studio-v0.9.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.9.0")}/raggiesoft-installer-studio-v0.9.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.9.0")}/raggiesoft-installer-studio-v0.9.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.9.0")}/raggiesoft-installer-studio-v0.9.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.9.0")}/raggiesoft-installer-studio-v0.9.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.9.0")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.9.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.8.0</code></strong><br /><small>Previous Release • [Upgrade], --plan-update, RsPatch, DRY RsUpdate &amp; .rswlic</small></th>
              <td>
                <a href="${t("v0.8.0")}/raggiesoft-installer-studio-v0.8.0-setup.exe">Smart Web Setup</a> •
                <a href="${t("v0.8.0")}/raggiesoft-installer-studio-v0.8.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.8.0")}/raggiesoft-installer-studio-v0.8.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.8.0")}/raggiesoft-installer-studio-v0.8.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.8.0")}/raggiesoft-installer-studio-v0.8.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.8.0")}/raggiesoft-installer-studio-v0.8.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.8.0")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.8.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.7.0</code></strong><br /><small>Shared Canvas, Dual Designers &amp; Turnkey RsDialog</small></th>
              <td>
                <a href="${t("v0.7.0")}/raggiesoft-installer-studio-v0.7.0-setup.exe">Smart Web Setup</a> •
                <a href="${t("v0.7.0")}/raggiesoft-installer-studio-v0.7.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.7.0")}/raggiesoft-installer-studio-v0.7.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.7.0")}/raggiesoft-installer-studio-v0.7.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.7.0")}/raggiesoft-installer-studio-v0.7.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.7.0")}/raggiesoft-installer-studio-v0.7.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.7.0")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.7.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.6.0</code></strong><br /><small>4-Edition Engine, RaggieScript, MSI Prism &amp; Suites</small></th>
              <td>
                <a href="${t("v0.6.0")}/raggiesoft-installer-studio-v0.6.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.6.0")}/raggiesoft-installer-studio-v0.6.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.6.0")}/raggiesoft-installer-studio-v0.6.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.6.0")}/raggiesoft-installer-studio-v0.6.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.6.0")}/raggiesoft-installer-studio-v0.6.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.6.0")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.6.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.5.1</code></strong><br /><small>Selectable UAC Levels, $(VERSION) &amp; Queue Beacon</small></th>
              <td>
                <a href="${t("v0.5.1")}/raggiesoft-installer-studio-v0.5.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.5.1")}/raggiesoft-installer-studio-v0.5.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.5.1")}/raggiesoft-installer-studio-v0.5.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.5.1")}/raggiesoft-installer-studio-v0.5.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.5.1")}/raggiesoft-installer-studio-v0.5.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${t("v0.5.1")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.5.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.5.0</code></strong><br /><small>Azure Artifact Signed Public Baseline (Preserved)</small></th>
              <td>
                <a href="${Vr}">Smart Web Setup (Signed)</a> •
                <a href="${W}/raggiesoft-installer-studio-offline-setup.exe">Offline Universal EXE (Signed)</a>
              </td>
              <td>
                <a href="${W}/raggiesoft-installer-studio-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${W}/raggiesoft-installer-studio-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${W}/raggiesoft-installer-studio-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${W}/raggiesoft-installer-studio-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${W}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft MSI Prism <code>v0.10.0</code></strong><br /><small>Current • 3-Mode Convertible UI, Flush Row Bar, Rightmost Help &amp; MsiPrism.ico</small></th>
              <td>
                <a href="${o("v0.10.0")}/raggiesoft-msi-prism-v0.10.0-setup.exe">Smart Web Setup</a> •
                <a href="${o("v0.10.0")}/raggiesoft-msi-prism-v0.10.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${o("v0.10.0")}/raggiesoft-msi-prism-v0.10.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${o("v0.10.0")}/raggiesoft-msi-prism-v0.10.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.10.0")}/raggiesoft-msi-prism-v0.10.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${o("v0.10.0")}/raggiesoft-msi-prism-v0.10.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.10.0")}/raggiesoft-msi-prism-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${o("v0.10.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft MSI Prism <code>v0.9.3</code></strong><br /><small>Previous Release • Rebuilt with v0.9.3 Engine &amp; Friendly Studio UX</small></th>
              <td>
                <a href="${o("v0.9.3")}/raggiesoft-msi-prism-v0.9.3-setup.exe">Smart Web Setup</a> •
                <a href="${o("v0.9.3")}/raggiesoft-msi-prism-v0.9.3-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${o("v0.9.3")}/raggiesoft-msi-prism-v0.9.3-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${o("v0.9.3")}/raggiesoft-msi-prism-v0.9.3-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.9.3")}/raggiesoft-msi-prism-v0.9.3-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${o("v0.9.3")}/raggiesoft-msi-prism-v0.9.3-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.9.3")}/raggiesoft-msi-prism-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${o("v0.9.3")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft MSI Prism <code>v0.9.2</code></strong><br /><small>Previous Release • Rebuilt with v0.9.2 Engine &amp; All 11 Wizard Styles</small></th>
              <td>
                <a href="${o("v0.9.2")}/raggiesoft-msi-prism-v0.9.2-setup.exe">Smart Web Setup</a> •
                <a href="${o("v0.9.2")}/raggiesoft-msi-prism-v0.9.2-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${o("v0.9.2")}/raggiesoft-msi-prism-v0.9.2-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${o("v0.9.2")}/raggiesoft-msi-prism-v0.9.2-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.9.2")}/raggiesoft-msi-prism-v0.9.2-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${o("v0.9.2")}/raggiesoft-msi-prism-v0.9.2-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.9.2")}/raggiesoft-msi-prism-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${o("v0.9.2")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft MSI Prism <code>v0.9.1</code></strong><br /><small>Previous Release • Rebuilt with v0.9.1 Engine, Cancel Confirm &amp; Web Stub</small></th>
              <td>
                <a href="${o("v0.9.1")}/raggiesoft-msi-prism-v0.9.1-setup.exe">Smart Web Setup</a> •
                <a href="${o("v0.9.1")}/raggiesoft-msi-prism-v0.9.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${o("v0.9.1")}/raggiesoft-msi-prism-v0.9.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${o("v0.9.1")}/raggiesoft-msi-prism-v0.9.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.9.1")}/raggiesoft-msi-prism-v0.9.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${o("v0.9.1")}/raggiesoft-msi-prism-v0.9.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.9.1")}/raggiesoft-msi-prism-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${o("v0.9.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft MSI Prism <code>v0.9.0</code></strong><br /><small>Previous Release • Rebuilt with v0.9.0 Engine &amp; Web Stub</small></th>
              <td>
                <a href="${o("v0.9.0")}/raggiesoft-msi-prism-v0.9.0-setup.exe">Smart Web Setup</a> •
                <a href="${o("v0.9.0")}/raggiesoft-msi-prism-v0.9.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${o("v0.9.0")}/raggiesoft-msi-prism-v0.9.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${o("v0.9.0")}/raggiesoft-msi-prism-v0.9.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.9.0")}/raggiesoft-msi-prism-v0.9.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${o("v0.9.0")}/raggiesoft-msi-prism-v0.9.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.9.0")}/raggiesoft-msi-prism-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${o("v0.9.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft MSI Prism <code>v0.8.0</code></strong><br /><small>Previous Release • v0.8.0 Servicing &amp; Web Stub</small></th>
              <td>
                <a href="${o("v0.8.0")}/raggiesoft-msi-prism-v0.8.0-setup.exe">Smart Web Setup</a> •
                <a href="${o("v0.8.0")}/raggiesoft-msi-prism-v0.8.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${o("v0.8.0")}/raggiesoft-msi-prism-v0.8.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${o("v0.8.0")}/raggiesoft-msi-prism-v0.8.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.8.0")}/raggiesoft-msi-prism-v0.8.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${o("v0.8.0")}/raggiesoft-msi-prism-v0.8.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.8.0")}/raggiesoft-msi-prism-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${o("v0.8.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft MSI Prism <code>v0.6.0</code></strong><br /><small>Previous Release • 64-Bit Read/Write SQL Editor</small></th>
              <td><a href="${o("v0.6.0")}/raggiesoft-msi-prism-v0.6.0-offline-setup.exe">Offline Universal EXE</a></td>
              <td>
                <a href="${o("v0.6.0")}/raggiesoft-msi-prism-v0.6.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${o("v0.6.0")}/raggiesoft-msi-prism-v0.6.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.6.0")}/raggiesoft-msi-prism-v0.6.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${o("v0.6.0")}/raggiesoft-msi-prism-v0.6.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.6.0")}/raggiesoft-msi-prism-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${o("v0.6.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft Self-Extractor <code>v0.10.0</code></strong><br /><small>Current • SelfExtractor.ico, SW_SHOWMAXIMIZED &amp; v0.10.0 Engine</small></th>
              <td>
                <a href="${i("v0.10.0")}/raggiesoft-self-extractor-v0.10.0-setup.exe">Smart Web Setup</a> •
                <a href="${i("v0.10.0")}/raggiesoft-self-extractor-v0.10.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${i("v0.10.0")}/raggiesoft-self-extractor-v0.10.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${i("v0.10.0")}/raggiesoft-self-extractor-v0.10.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.10.0")}/raggiesoft-self-extractor-v0.10.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${i("v0.10.0")}/raggiesoft-self-extractor-v0.10.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.10.0")}/raggiesoft-self-extractor-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${i("v0.10.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft Self-Extractor <code>v0.9.3</code></strong><br /><small>Previous Release • Rebuilt with v0.9.3 Engine &amp; Friendly UAC Selector</small></th>
              <td>
                <a href="${i("v0.9.3")}/raggiesoft-self-extractor-v0.9.3-setup.exe">Smart Web Setup</a> •
                <a href="${i("v0.9.3")}/raggiesoft-self-extractor-v0.9.3-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${i("v0.9.3")}/raggiesoft-self-extractor-v0.9.3-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${i("v0.9.3")}/raggiesoft-self-extractor-v0.9.3-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.9.3")}/raggiesoft-self-extractor-v0.9.3-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${i("v0.9.3")}/raggiesoft-self-extractor-v0.9.3-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.9.3")}/raggiesoft-self-extractor-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${i("v0.9.3")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft Self-Extractor <code>v0.9.2</code></strong><br /><small>Previous Release • Rebuilt with v0.9.2 Engine &amp; All 11 Wizard Styles</small></th>
              <td>
                <a href="${i("v0.9.2")}/raggiesoft-self-extractor-v0.9.2-setup.exe">Smart Web Setup</a> •
                <a href="${i("v0.9.2")}/raggiesoft-self-extractor-v0.9.2-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${i("v0.9.2")}/raggiesoft-self-extractor-v0.9.2-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${i("v0.9.2")}/raggiesoft-self-extractor-v0.9.2-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.9.2")}/raggiesoft-self-extractor-v0.9.2-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${i("v0.9.2")}/raggiesoft-self-extractor-v0.9.2-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.9.2")}/raggiesoft-self-extractor-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${i("v0.9.2")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft Self-Extractor <code>v0.9.1</code></strong><br /><small>Previous Release • Rebuilt with v0.9.1 Engine, Cancel Confirm &amp; Web Stub</small></th>
              <td>
                <a href="${i("v0.9.1")}/raggiesoft-self-extractor-v0.9.1-setup.exe">Smart Web Setup</a> •
                <a href="${i("v0.9.1")}/raggiesoft-self-extractor-v0.9.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${i("v0.9.1")}/raggiesoft-self-extractor-v0.9.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${i("v0.9.1")}/raggiesoft-self-extractor-v0.9.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.9.1")}/raggiesoft-self-extractor-v0.9.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${i("v0.9.1")}/raggiesoft-self-extractor-v0.9.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.9.1")}/raggiesoft-self-extractor-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${i("v0.9.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft Self-Extractor <code>v0.9.0</code></strong><br /><small>Previous Release • Rebuilt with v0.9.0 Engine &amp; Web Stub</small></th>
              <td>
                <a href="${i("v0.9.0")}/raggiesoft-self-extractor-v0.9.0-setup.exe">Smart Web Setup</a> •
                <a href="${i("v0.9.0")}/raggiesoft-self-extractor-v0.9.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${i("v0.9.0")}/raggiesoft-self-extractor-v0.9.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${i("v0.9.0")}/raggiesoft-self-extractor-v0.9.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.9.0")}/raggiesoft-self-extractor-v0.9.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${i("v0.9.0")}/raggiesoft-self-extractor-v0.9.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.9.0")}/raggiesoft-self-extractor-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${i("v0.9.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft Self-Extractor <code>v0.8.0</code></strong><br /><small>Previous Release • v0.8.0 Servicing &amp; Web Stub</small></th>
              <td>
                <a href="${i("v0.8.0")}/raggiesoft-self-extractor-v0.8.0-setup.exe">Smart Web Setup</a> •
                <a href="${i("v0.8.0")}/raggiesoft-self-extractor-v0.8.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${i("v0.8.0")}/raggiesoft-self-extractor-v0.8.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${i("v0.8.0")}/raggiesoft-self-extractor-v0.8.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.8.0")}/raggiesoft-self-extractor-v0.8.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${i("v0.8.0")}/raggiesoft-self-extractor-v0.8.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.8.0")}/raggiesoft-self-extractor-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${i("v0.8.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft Self-Extractor <code>v0.6.0</code></strong><br /><small>Previous Release • LZMS &amp; %TEMP% Wrapper Builder</small></th>
              <td><a href="${i("v0.6.0")}/raggiesoft-self-extractor-v0.6.0-offline-setup.exe">Offline Universal EXE</a></td>
              <td>
                <a href="${i("v0.6.0")}/raggiesoft-self-extractor-v0.6.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${i("v0.6.0")}/raggiesoft-self-extractor-v0.6.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.6.0")}/raggiesoft-self-extractor-v0.6.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${i("v0.6.0")}/raggiesoft-self-extractor-v0.6.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.6.0")}/raggiesoft-self-extractor-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${i("v0.6.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieScript CLI &amp; .NET SDK <code>v1.0.0&ndash;v1.3.0</code></strong><br /><small>31 Namespaces, StoreScript, Test CLI, Offline Help &amp; NuGet SDK</small></th>
              <td>
                <a href="${c("v1.3.0")}/RaggieSoft.RaggieScript.Core.1.3.0.nupkg">Core 1.3.0 .nupkg</a> •
                <a href="${c("v1.2.0")}/RaggieSoft.RaggieScript.Core.1.2.0.nupkg">1.2.0 .nupkg</a> •
                <a href="${c("v1.1.0")}/RaggieSoft.RaggieScript.Core.1.1.0.nupkg">1.1.0 .nupkg</a>
              </td>
              <td>
                <a href="${c("v1.3.0")}/raggiescript-v1.3.0-x64.exe">v1.3.0 x64.exe</a> •
                <a href="${c("v1.0.0")}/raggiescript-v1.0.0-x64.exe">v1.0.0 x64.exe</a>
              </td>
              <td>
                <a href="${c("v1.3.0")}/raggiescript-v1.3.0-arm64.exe">v1.3.0 arm64.exe</a> •
                <a href="${c("v1.0.0")}/raggiescript-v1.0.0-arm64.exe">v1.0.0 arm64.exe</a>
              </td>
              <td>
                <a href="${c("v1.3.0")}/RaggieScriptHelp.exe">RaggieScriptHelp.exe (v1.3)</a> •
                <a href="${c("v1.3.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Accessibility Studio <code>v1.0.1</code></strong><br /><small>Current • Rebuilt with v0.8.0 Servicing &amp; Web Stub</small></th>
              <td>
                <a href="${r("v1.0.1")}/raggiesoft-accessibility-studio-v1.0.1-setup.exe">Smart Web Setup</a> •
                <a href="${r("v1.0.1")}/raggiesoft-accessibility-studio-v1.0.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${r("v1.0.1")}/raggiesoft-accessibility-studio-v1.0.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${r("v1.0.1")}/raggiesoft-accessibility-studio-v1.0.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${r("v1.0.1")}/raggiesoft-accessibility-studio-v1.0.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${r("v1.0.1")}/raggiesoft-accessibility-studio-v1.0.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${r("v1.0.1")}/raggiesoft-accessibility-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${r("v1.0.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Accessibility Studio <code>v1.0.0</code></strong><br /><small>Azure Artifact Signed Public Baseline (Preserved)</small></th>
              <td>
                <a href="${Ji}">Smart Web Setup (Signed)</a> •
                <a href="${a}/raggiesoft-accessibility-studio-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${a}/raggiesoft-accessibility-studio-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${a}/raggiesoft-accessibility-studio-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${a}/raggiesoft-accessibility-studio-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${a}/raggiesoft-accessibility-studio-arm64.msi">ARM64 .MSI</a>
              </td>
              <td><a href="${a}/raggiesoft-accessibility-studio-installer-vpat-2.5.html">VPAT 2.5</a></td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Help Studio <code>v0.7.1</code></strong><br /><small>Current • Friendly Portal Property Labels, 9-View IDE &amp; Federated Search</small></th>
              <td>
                <a href="${s("v0.7.1")}/raggiesoft-help-studio-v0.7.1-setup.exe">Smart Web Setup</a> •
                <a href="${s("v0.7.1")}/raggiesoft-help-studio-v0.7.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${s("v0.7.1")}/raggiesoft-help-studio-v0.7.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${s("v0.7.1")}/raggiesoft-help-studio-v0.7.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.7.1")}/raggiesoft-help-studio-v0.7.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${s("v0.7.1")}/raggiesoft-help-studio-v0.7.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.7.1")}/raggiesoft-help-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${s("v0.7.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Help Studio <code>v0.7.0</code></strong><br /><small>Previous Release • 9-View IDE, RaggieScript ('use help;'), .rswlic &amp; Federated Search</small></th>
              <td>
                <a href="${s("v0.7.0")}/raggiesoft-help-studio-v0.7.0-setup.exe">Smart Web Setup</a> •
                <a href="${s("v0.7.0")}/raggiesoft-help-studio-v0.7.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${s("v0.7.0")}/raggiesoft-help-studio-v0.7.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${s("v0.7.0")}/raggiesoft-help-studio-v0.7.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.7.0")}/raggiesoft-help-studio-v0.7.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${s("v0.7.0")}/raggiesoft-help-studio-v0.7.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.7.0")}/raggiesoft-help-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${s("v0.7.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Help Studio <code>v0.6.1</code></strong><br /><small>Previous Release • Rebuilt with Installer Studio v0.8.0 Engine</small></th>
              <td>
                <a href="${s("v0.6.1")}/raggiesoft-help-studio-v0.6.1-setup.exe">Smart Web Setup</a> •
                <a href="${s("v0.6.1")}/raggiesoft-help-studio-v0.6.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${s("v0.6.1")}/raggiesoft-help-studio-v0.6.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${s("v0.6.1")}/raggiesoft-help-studio-v0.6.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.6.1")}/raggiesoft-help-studio-v0.6.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${s("v0.6.1")}/raggiesoft-help-studio-v0.6.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.6.1")}/raggiesoft-help-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${s("v0.6.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Help Studio <code>v0.6.0</code></strong><br /><small>Previous Release • Static 3-Column Reference Portal Compiler</small></th>
              <td><a href="${s("v0.6.0")}/raggiesoft-help-studio-v0.6.0-offline-setup.exe">Offline Universal EXE</a></td>
              <td>
                <a href="${s("v0.6.0")}/raggiesoft-help-studio-v0.6.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${s("v0.6.0")}/raggiesoft-help-studio-v0.6.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.6.0")}/raggiesoft-help-studio-v0.6.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${s("v0.6.0")}/raggiesoft-help-studio-v0.6.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.6.0")}/raggiesoft-help-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${s("v0.6.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Help Studio <code>v0.5.0</code></strong><br /><small>Initial Release • .CHM/.HLP Rescue &amp; F1 Viewer</small></th>
              <td><a href="${s("v0.5.0")}/raggiesoft-help-studio-v0.5.0-offline-setup.exe">Offline Universal EXE</a></td>
              <td>
                <a href="${s("v0.5.0")}/raggiesoft-help-studio-v0.5.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${s("v0.5.0")}/raggiesoft-help-studio-v0.5.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.5.0")}/raggiesoft-help-studio-v0.5.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${s("v0.5.0")}/raggiesoft-help-studio-v0.5.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.5.0")}/raggiesoft-help-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${s("v0.5.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Training Studio <code>v0.7.1</code></strong><br /><small>Current • Friendly SCORM/xAPI/cmi5 Selectors &amp; .pptx Importer</small></th>
              <td>
                <a href="${n("v0.7.1")}/raggiesoft-training-studio-v0.7.1-setup.exe">Smart Web Setup</a> •
                <a href="${n("v0.7.1")}/raggiesoft-training-studio-v0.7.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${n("v0.7.1")}/raggiesoft-training-studio-v0.7.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${n("v0.7.1")}/raggiesoft-training-studio-v0.7.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.7.1")}/raggiesoft-training-studio-v0.7.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${n("v0.7.1")}/raggiesoft-training-studio-v0.7.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.7.1")}/raggiesoft-training-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${n("v0.7.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Training Studio <code>v0.7.0</code></strong><br /><small>Previous Release • SCORM 1.2/2004, xAPI, cmi5 &amp; .pptx Importer</small></th>
              <td>
                <a href="${n("v0.7.0")}/raggiesoft-training-studio-v0.7.0-setup.exe">Smart Web Setup</a> •
                <a href="${n("v0.7.0")}/raggiesoft-training-studio-v0.7.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${n("v0.7.0")}/raggiesoft-training-studio-v0.7.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${n("v0.7.0")}/raggiesoft-training-studio-v0.7.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.7.0")}/raggiesoft-training-studio-v0.7.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${n("v0.7.0")}/raggiesoft-training-studio-v0.7.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.7.0")}/raggiesoft-training-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${n("v0.7.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Training Studio <code>v0.5.1</code></strong><br /><small>Previous Release • Rebuilt with Installer Studio v0.8.0 Engine</small></th>
              <td>
                <a href="${n("v0.5.1")}/raggiesoft-training-studio-v0.5.1-setup.exe">Smart Web Setup</a> •
                <a href="${n("v0.5.1")}/raggiesoft-training-studio-v0.5.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${n("v0.5.1")}/raggiesoft-training-studio-v0.5.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${n("v0.5.1")}/raggiesoft-training-studio-v0.5.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.5.1")}/raggiesoft-training-studio-v0.5.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${n("v0.5.1")}/raggiesoft-training-studio-v0.5.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.5.1")}/raggiesoft-training-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${n("v0.5.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Training Studio <code>v0.5.0</code></strong><br /><small>Previous Release • Proxy-Proof SCORM 1.2/2004</small></th>
              <td><a href="${n("v0.5.0")}/raggiesoft-training-studio-v0.5.0-offline-setup.exe">Offline Universal EXE</a></td>
              <td>
                <a href="${n("v0.5.0")}/raggiesoft-training-studio-v0.5.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${n("v0.5.0")}/raggiesoft-training-studio-v0.5.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.5.0")}/raggiesoft-training-studio-v0.5.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${n("v0.5.0")}/raggiesoft-training-studio-v0.5.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.5.0")}/raggiesoft-training-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${n("v0.5.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Showcase Studio <code>v0.5.2</code></strong><br /><small>Current • Friendly Canvas &amp; Dialog Menus, 1990s .BMP &amp; Fluent Mica</small></th>
              <td>
                <a href="${d("v0.5.2")}/raggiesoft-showcase-studio-v0.5.2-setup.exe">Smart Web Setup</a> •
                <a href="${d("v0.5.2")}/raggiesoft-showcase-studio-v0.5.2-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${d("v0.5.2")}/raggiesoft-showcase-studio-v0.5.2-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${d("v0.5.2")}/raggiesoft-showcase-studio-v0.5.2-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${d("v0.5.2")}/raggiesoft-showcase-studio-v0.5.2-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${d("v0.5.2")}/raggiesoft-showcase-studio-v0.5.2-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${d("v0.5.2")}/raggiesoft-showcase-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${d("v0.5.2")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Showcase Studio <code>v0.5.1</code></strong><br /><small>Previous Release • Rebuilt with Installer Studio v0.8.0 Engine</small></th>
              <td>
                <a href="${d("v0.5.1")}/raggiesoft-showcase-studio-v0.5.1-setup.exe">Smart Web Setup</a> •
                <a href="${d("v0.5.1")}/raggiesoft-showcase-studio-v0.5.1-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${d("v0.5.1")}/raggiesoft-showcase-studio-v0.5.1-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${d("v0.5.1")}/raggiesoft-showcase-studio-v0.5.1-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${d("v0.5.1")}/raggiesoft-showcase-studio-v0.5.1-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${d("v0.5.1")}/raggiesoft-showcase-studio-v0.5.1-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${d("v0.5.1")}/raggiesoft-showcase-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${d("v0.5.1")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Showcase Studio <code>v0.5.0</code></strong><br /><small>Previous Release • 1990s .BMP, FluentMica &amp; _support\\</small></th>
              <td><a href="${d("v0.5.0")}/raggiesoft-showcase-studio-v0.5.0-offline-setup.exe">Offline Universal EXE</a></td>
              <td>
                <a href="${d("v0.5.0")}/raggiesoft-showcase-studio-v0.5.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${d("v0.5.0")}/raggiesoft-showcase-studio-v0.5.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${d("v0.5.0")}/raggiesoft-showcase-studio-v0.5.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${d("v0.5.0")}/raggiesoft-showcase-studio-v0.5.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${d("v0.5.0")}/raggiesoft-showcase-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${d("v0.5.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `}const Fo=[{path:"/",navGroup:"suite",navLabel:"Suite Overview",seoTitle:"RaggieSoft Studio — 8-Tool Packaging, A11y & Publishing",seoDescription:"Eight native Windows 11 x64 & ARM64 developer tools: Installer Studio v0.10.0, Convertible UI, Studio Suite, A11y, Training, Help & Showcase.",renderBody:Qr},{path:"/download",navGroup:"suite",navLabel:"Downloads",seoTitle:"Suite Download Center — RaggieSoft Studio (x64 & ARM64)",seoDescription:"Download RaggieSoft Studio: Studio Suite v0.10.0, Installer Studio v0.10.0 (Convertible UI & .ico Suite), Dialog Sampler, MSI Prism, Help & A11y.",renderBody:fn},{path:"/download/previous-versions",navGroup:"suite",seoTitle:"Previous Versions & Release Archive | RaggieSoft Studio",seoDescription:"Complete archive of all RaggieSoft Studio & Installer Studio releases (v0.10.0 down to v0.5.0) across x64, ARM64, Universal EXE, MSI, and VPAT 2.5.",renderBody:Sn},{path:"/editions",navGroup:"suite",navLabel:"Editions",seoTitle:"Suite Editions & Licensing Matrix | RaggieSoft Studio",seoDescription:"Compare Community (100% Architect parity), Essentials, Developer, and Architect editions across all 8 RaggieSoft Studio tools and All-Access Suites.",renderBody:Jr},{path:"/raggiescript",navGroup:"suite",navLabel:"RaggieScript",seoTitle:"RaggieScript (.rssc) — Studio & Micro-App Language",seoDescription:"Explore RaggieScript (.rssc): our C-family bytecode scripting language spanning all 8 RaggieSoft Studio tools, bespoke installers, and Windows micro-apps.",renderBody:en},{path:"/installer-studio",navGroup:"installer-studio",navLabel:"Overview",seoTitle:"RaggieSoft Installer Studio v0.10 — Native C++20 Packager",seoDescription:"Win32 C++20 MSI, Suite, Add-On & RaggieScript IDE (x64 & ARM64) with 3-Mode Convertible UI, 11 Multi-DPI .ico Assets, RsPatch, and Auto-VPAT 2.5.",renderBody:dn},{path:"/installer-studio/editions",navGroup:"installer-studio",navLabel:"Editions",seoTitle:"Editions & Product Matrix | RaggieSoft Installer Studio",seoDescription:"Compare Community (100% Architect parity), Essentials, Developer, and Architect editions of RaggieSoft Installer Studio, plus RaggieScript (.rssc).",renderBody:cn},{path:"/installer-studio/screenshots",navGroup:"installer-studio",navLabel:"Screenshots",seoTitle:"v0.10 Convertible UI & Icon Tour | Installer Studio",seoDescription:"Full-size Windows 11 tour of RaggieSoft Installer Studio v0.10.0: 3-Mode Convertible UI, 11 Multi-DPI .ico Assets, Dialog Sampler & 11 Wizard Styles.",renderBody:ln},{path:"/installer-studio/roadmap",navGroup:"installer-studio",navLabel:"Roadmap",seoTitle:"Public Engineering Roadmap | RaggieSoft Installer Studio",seoDescription:"Human-readable engineering roadmap for RaggieSoft Installer Studio from v0.5.0 through v1.0 GA across Windows 11 x64 and ARM64.",renderBody:pn},{path:"/installer-studio/docs",navGroup:"installer-studio",navLabel:"Docs & AI Spec",seoTitle:"Documentation & .rsip v0.9 Spec | Installer Studio",seoDescription:"Searchable .rsip v0.9 project and .rsis suite reference covering [SuitePackage], [HostApp] Add-Ons, [Upgrade], RsPatch, RsUpdate, and /llms.txt.",renderBody:un},{path:"/installer-studio/faq",navGroup:"installer-studio",navLabel:"FAQ",seoTitle:"FAQ — Azure Signing, ARM64/x64 & Setup Types | RaggieSoft",seoDescription:"Answers on Microsoft Azure Artifact Signing, why IA-64 and 32-bit x86 host builds are skipped, Setup Types, and Community == Architect parity.",renderBody:gn},{path:"/installer-studio/changelog",navGroup:"installer-studio",navLabel:"Changelog",seoTitle:"Version History & Changelog (v0.10.0) | Installer Studio",seoDescription:"Release notes and engineering changelog for RaggieSoft Installer Studio from v0.1.0 through v0.10.0 across Windows 11 x64 and ARM64.",renderBody:mn},{path:"/installer-studio/vpat",navGroup:"installer-studio",navLabel:"Accessibility & VPAT",seoTitle:"WCAG 2.2 AA & VPAT 2.5 Engineering | Installer Studio",seoDescription:"Inspect how SetupWizard.exe, InstallerStudio.exe, and RaggieSoftHelp.exe deliver UI Automation, Dark Mode contrast, and VPAT 2.5 reports.",renderBody:Ho},{path:"/installer-studio/accessibility",navGroup:"installer-studio",seoTitle:"Accessible Windows Installer Architecture | RaggieSoft",seoDescription:"Native Win32 UI Automation, NVDA/JAWS/Narrator progress, High Contrast themes, and automated --emit-vpat reports in RaggieSoft Installer Studio.",renderBody:Ho},{path:"/installer-studio/security",navGroup:"installer-studio",navLabel:"Security",seoTitle:"Security, Static /MT C++20 & Signing | Installer Studio",seoDescription:"Static /MT Win32 C++20 compilation, dual-layer Azure Artifact Signing, offline CI builds, and our permanent zero-telemetry, zero-crypto pledge.",renderBody:hn},{path:"/training-studio",navGroup:"suite",navLabel:"Training Studio",seoTitle:"RaggieSoft Training Studio — WCAG 2.2 AA SCORM Compiler",seoDescription:"Compile plain-text .rstp + Markdown slides into bandwidth-proof <50 KB SCORM 1.2 & 2004 packages with offline checkpointing and Auto-VPAT 2.5.",renderBody:tn},{path:"/help-studio",navGroup:"suite",navLabel:"Help Studio",seoTitle:"RaggieSoft Help Studio — Offline F1 Help & .CHM Import",seoDescription:"Migrate legacy Microsoft HTML Help (.hhp, .hhc, .hhk, .chm) into modular .rshm packs or standalone zero-dependency Win32 C++20 F1 help clients.",renderBody:on},{path:"/document-studio",navGroup:"suite",navLabel:"Document Studio",seoTitle:"RaggieSoft Document Studio — Tagged PDF/UA-1 Compiler",seoDescription:"Compile plain-text .rsdp manifests and Markdown into machine-verified ISO 14289-1 Tagged PDF/UA-1 handbooks, policies, and Section 508 forms.",renderBody:an},{path:"/localization-studio",navGroup:"suite",navLabel:"Localization Studio",seoTitle:"RaggieSoft Localization Studio — .RESX, XLIFF & WebVTT",seoDescription:"Side-by-side .RESX, XLIFF 2.1, .rsip, .rstp, and WebVTT localization IDE with locked format tokens, & mnemonic checks, and <=25 CPS caption gates.",renderBody:sn},{path:"/launcher-studio",navGroup:"suite",navLabel:"Launcher Studio",seoTitle:"RaggieSoft Launcher Studio — Custom Desktop App Hubs",seoDescription:"Visual IDE and .rslp manifest compiler for building white-label Windows 11 x64 & ARM64 desktop app hubs, offline shelves, and static-CDN updaters.",renderBody:rn},{path:"/showcase-studio",navGroup:"suite",navLabel:"Showcase Studio",seoTitle:"RaggieSoft Showcase Studio — Accessible Collector Menus",seoDescription:"Author classic 1990s .BMP CD-ROM menus with WCAG 2.2 AA safeguards and modern Windows 11 FluentMica launchpads in zero-dependency Win32 C++20.",renderBody:nn}];function bn(e,t){const o=Fo.find(h=>h.path===e),i=e==="/installer-studio"||e.startsWith("/installer-studio/"),a=e.startsWith("/installer-studio/docs/")?"/installer-studio/docs":e==="/installer-studio/accessibility"?"/installer-studio/vpat":e,r=[{href:"/installer-studio",label:"Installer Studio",meta:"v0.10.0 • Convertible UI &amp; .ico Suite",isCurrent:e==="/installer-studio",isSection:i&&e!=="/installer-studio"},{href:"/accessibility-studio",label:"Accessibility Studio",meta:"v1.0.1 • WCAG 2.2 &amp; SARIF",isCurrent:!1,isSection:!1},{href:"/training-studio",label:"Training Studio",meta:"v0.7.1 • SCORM 1.2/2004 &amp; xAPI",isCurrent:e==="/training-studio",isSection:!1},{href:"/help-studio",label:"Help Studio",meta:"v0.8.0 • Offline F1 &amp; .CHM/.HLP",isCurrent:e==="/help-studio",isSection:!1},{href:"/showcase-studio",label:"Showcase Studio",meta:"v0.6.0 • .BMP &amp; FluentMica Menus",isCurrent:e==="/showcase-studio",isSection:!1},{href:"/document-studio",label:"Document Studio",meta:"Tagged ISO PDF/UA-1",isCurrent:e==="/document-studio",isSection:!1},{href:"/localization-studio",label:"Localization Studio",meta:".RESX, XLIFF &amp; WebVTT",isCurrent:e==="/localization-studio",isSection:!1},{href:"/launcher-studio",label:"Launcher Studio",meta:"Desktop App Hubs &amp; Updaters",isCurrent:e==="/launcher-studio",isSection:!1}],s=i||r.some(h=>h.isCurrent||h.isSection),n=r.map(h=>{const G=h.isCurrent?' aria-current="page"':"";return`<li><a class="studio-dropdown-link${h.isSection?" is-section-active":""}" href="${h.href}"${G}><strong>${h.label}</strong><span>${h.meta}</span></a></li>`}).join(`
                  `),d=r.map(h=>{const G=h.isCurrent?' aria-current="page"':"";return`<li class="mobile-only-nav-item"><a class="nav-link${h.isSection?" is-section-active":""}" href="${h.href}"${G}>${h.label}</a></li>`}).join(`
              `),c=e==="/"?' aria-current="page"':"",l=e==="/editions"?' aria-current="page"':"",p=e==="/raggiescript"?' aria-current="page"':"",m=e==="/download"?' aria-current="page"':"",S=e==="/download/previous-versions"?" is-section-active":"",P=[`<li><a class="nav-link" href="/"${c}>Suite</a></li>`,`<li class="studio-nav-dropdown" x-data="{ open: false }" @mouseenter="open = true" @mouseleave="open = false" @click.outside="open = false" @keydown.escape.window="open = false">
                <button type="button" class="nav-link studio-dropdown-btn${s?" is-section-active":""}" :aria-expanded="open.toString()" aria-controls="studio-products-menu" @click="open = !open">
                  <span>Products</span>
                  <span class="studio-caret" aria-hidden="true">&#9662;</span>
                </button>
                <ul id="studio-products-menu" class="studio-dropdown-menu" :class="open ? 'is-open' : ''" aria-label="RaggieSoft Studio Tools">
                  ${n}
                </ul>
              </li>`,d,`<li><a class="nav-link" href="/editions"${l}>Editions</a></li>`,`<li><a class="nav-link" href="/raggiescript"${p}>RaggieScript</a></li>`,`<li><a class="nav-link nav-link-cta${S}" href="/download"${m}>Download</a></li>`].join(`
              `),u=Fo.filter(h=>h.navGroup==="installer-studio"&&!!h.navLabel),y=i?`
      <div class="product-subnav">
        <div class="product-subnav-inner">
          <span class="product-subnav-label">Installer Studio v0.10.0:</span>
          <nav aria-label="Installer Studio Product Pages">
            <ul class="product-subnav-list">
              ${u.map(h=>{const G=h.path===a?' aria-current="page"':"";return`<li><a class="product-subnav-link" href="${h.path}"${G}>${h.navLabel}</a></li>`}).join(`
              `)}
              <li><a class="product-subnav-link" href="/download#installer-studio">Suite Downloads</a></li>
              <li><a class="product-subnav-link" href="/download/previous-versions#installer-studio">Previous Versions</a></li>
              <li><a class="product-subnav-link" href="${et}">GitHub</a></li>
            </ul>
          </nav>
        </div>
      </div>`:"",w=i?`
          <div class="mobile-product-subnav">
            <span class="mobile-product-subnav-title">Installer Studio v0.10.0 Pages</span>
            <nav aria-label="Installer Studio Mobile Sub-Pages">
              <ul class="nav-list">
                ${u.map(h=>{const G=h.path===a?' aria-current="page"':"";return`<li><a class="nav-link" href="${h.path}"${G}>${h.navLabel}</a></li>`}).join(`
                `)}
                <li><a class="nav-link" href="/download#installer-studio">Suite Downloads (v0.10.0)</a></li>
                <li><a class="nav-link" href="/download/previous-versions#installer-studio">Previous Versions</a></li>
                <li><a class="nav-link" href="${et}">Installer Studio GitHub</a></li>
              </ul>
            </nav>
          </div>`:"",V=o?o.renderBody():`
        <section class="hero" aria-labelledby="err-title">
          <span class="eyebrow">HTTP 404 • Route Not Found</span>
          <h1 id="err-title">Page Not Found</h1>
          <p class="lead">The requested RaggieSoft Studio suite or product documentation page could not be found.</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="/">Open RaggieSoft Studio Suite Overview</a>
            <a class="btn btn-outline" href="/download">Suite Download Center (v0.10.0)</a>
            <a class="btn btn-outline" href="/download/previous-versions">Previous Versions Archive</a>
          </div>
        </section>
      `,ta=`
    <header class="site-header" data-theme="dark">
      <div class="header-inner">
        <a class="brand-link" href="/" title="${i?"Installer Studio v0.10.0 • Zero-Dependency Win32 C++20 for x64 &amp; ARM64":e==="/training-studio"?"Training Studio v0.7.1 • Bandwidth-Proof WCAG 2.2 AA SCORM, xAPI &amp; cmi5":e==="/help-studio"?"Help Studio • Native Offline F1 Help &amp; Legacy .CHM / .HHP Migration":e==="/document-studio"?"Document Studio • Deterministic ISO 14289-1 Tagged PDF/UA-1 Compiler":e==="/localization-studio"?"Localization Studio • Multilingual .RESX, XLIFF &amp; WebVTT Compliance IDE":e==="/launcher-studio"?"Launcher Studio • Branded Desktop App Hubs &amp; Static-CDN Updaters":e==="/showcase-studio"?"Showcase Studio • Accessible 1990s .BMP, FluentMica &amp; _support\\ Installers":e==="/editions"?"Suite-Wide Editions • Community == 100% Architect Parity Across All 8 Tools":e==="/raggiescript"?"RaggieScript (.rssc) • Unified Studio &amp; Windows Micro-App Scripting Engine":"Eight-Tool Packaging, Accessibility, Training, Help &amp; Publishing Suite"}">
          <img class="brand-mark" src="${Lr}" width="28" height="28" alt="" aria-hidden="true" />
          <span class="brand-title">RaggieSoft Studio</span>
        </a>

        <button
          type="button"
          class="rs-mobile-header-toggle studio-mobile-toggle"
          data-rs-mobile-toggle
          data-open-label="Open RaggieSoft Studio and RaggieSoft network menu"
          data-close-label="Close RaggieSoft Studio and RaggieSoft network menu"
          aria-expanded="false"
          aria-controls="header-navigation-panel"
          aria-label="Open RaggieSoft Studio and RaggieSoft network menu"
        >
          <svg class="rs-icon-bars" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <svg class="rs-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div id="header-navigation-panel" class="header-nav-panel" data-rs-collapsible="true">
          <nav aria-label="RaggieSoft Studio Suite Navigation">
            <ul class="nav-list">
              ${P}
            </ul>
          </nav>${w}
        </div>
      </div>
    </header>${y}

    <main id="main-content" class="container" tabindex="-1">
      ${V}
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-links">
          <a href="/">Suite Overview (8 Tools)</a>
          <a href="/download">Suite Download Center (v0.10.0)</a>
          <a href="/download/previous-versions">Previous Versions Archive</a>
          <a href="/editions">Suite Editions &amp; Bundles</a>
          <a href="/raggiescript">RaggieScript (.rssc)</a>
          <a href="/installer-studio">Installer Studio (v0.10.0)</a>
          <a href="/accessibility-studio">Accessibility Studio (v1.0.1)</a>
          <a href="/training-studio">Training Studio (v0.7.1)</a>
          <a href="/help-studio">Help Studio (.CHM / F1)</a>
          <a href="/document-studio">Document Studio (PDF/UA-1)</a>
          <a href="/localization-studio">Localization Studio</a>
          <a href="/launcher-studio">Launcher Studio</a>
          <a href="/showcase-studio">Showcase Studio</a>
          <a href="/installer-studio/editions">Installer Editions</a>
          <a href="/installer-studio/screenshots">Installer Screenshots</a>
          <a href="/installer-studio/roadmap">Installer Roadmap</a>
          <a href="/installer-studio/docs">Installer Docs &amp; Spec</a>
          <a href="/installer-studio/faq">Installer FAQ</a>
          <a href="/installer-studio/changelog">Changelog</a>
          <a href="/installer-studio/vpat">VPAT 2.5</a>
          <a href="/installer-studio/security">Security</a>
          <a href="/llms.txt">Suite /llms.txt</a>
          <a href="/installer-studio/llms-full.txt">Installer /llms-full.txt</a>
          <a href="/training-studio/llms-full.txt">Training /llms-full.txt</a>
          <a href="${et}">Installer GitHub</a>
          <a href="${Gr}">Accessibility GitHub</a>
          <a href="https://raggiesoft.dev/ui-shell">Switchable UI Shell Showcase</a>
          <a href="https://raggiesoft.dev">Engineered by RaggieSoft (raggiesoft.dev)</a>
          <a href="https://raggiesoft.com/about/privacy">Privacy Policy</a>
          <a href="https://raggiesoft.com/about/terms">Terms of Service</a>
          <a href="https://raggiesoft.com/about/ai-disclaimer">AI &amp; Creative Process | RaggieSoft Governance</a>
        </div>
        <p>
          Copyright &copy; 2026 Michael P. Ragsdale / RaggieSoft. Open-source software code licensed under the MIT License;
          documentation licensed under CC BY-SA 4.0. Feedback &amp; engineering inquiries:
          <a href="mailto:hello@michaelpragsdale.com">hello@michaelpragsdale.com</a>.
        </p>
        <p class="disclaimer-box">${qr}</p>
      </div>
    </footer>
  `;function oa(h){return h.replace(/<table\b([^>]*)>([\s\S]*?)<\/table>/gi,(G,mt,So)=>{const bo=[],vo=So.match(/<thead\b[^>]*>([\s\S]*?)<\/thead>/i);if(vo){const Re=/<th\b[^>]*>([\s\S]*?)<\/th>/gi;let I;for(;(I=Re.exec(vo[1]))!==null;){const Ie=I[1].replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&bull;/g,"•").replace(/&ndash;/g,"–").replace(/&mdash;/g,"—").replace(/\s+/g," ").trim();bo.push(Ie)}}let Me=So.replace(/<thead\b([^>]*)>/gi,(Re,I)=>/\brole=/i.test(I)?`<thead${I}>`:`<thead${I} role="rowgroup">`).replace(/<tbody\b([^>]*)>/gi,(Re,I)=>/\brole=/i.test(I)?`<tbody${I}>`:`<tbody${I} role="rowgroup">`);Me=Me.replace(/<thead\b([^>]*)>([\s\S]*?)<\/thead>/gi,(Re,I,Ie)=>{const ht=Ie.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi,(ia,Y,ft)=>{const St=/\brole=/i.test(Y)?Y:`${Y} role="row"`,bt=ft.replace(/<th\b([^>]*)>/gi,(yo,Ye)=>/\brole=/i.test(Ye)?`<th${Ye}>`:`<th${Ye} role="columnheader">`);return`<tr${St}>${bt}</tr>`});return`<thead${I}>${ht}</thead>`}),Me=Me.replace(/<tbody\b([^>]*)>([\s\S]*?)<\/tbody>/gi,(Re,I,Ie)=>{const ht=Ie.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi,(ia,Y,ft)=>{const St=/\brole=/i.test(Y)?Y:`${Y} role="row"`;let bt=0;const yo=ft.replace(/<(th|td)\b([^>]*)>([\s\S]*?)<\/\1>/gi,(Ye,aa,he,xo)=>{const sa=bt++;if(aa.toLowerCase()==="th")return`<th${/\brole=/i.test(he)?he:`${he} role="rowheader"`}>${xo}</th>`;let vt=/\brole=/i.test(he)?he:`${he} role="cell"`;const wo=bo[sa]||"";if(wo&&!/\bdata-label=/i.test(vt)){const Ao=wo.replace(/"/g,"&quot;");vt+=` data-label="${Ao}"`}return`<td${vt}>${xo}</td>`});return`<tr${St}>${yo}</tr>`});return`<tbody${I}>${ht}</tbody>`});let q=mt;return/\brole=/i.test(q)||(q+=' role="table"'),/\bclass="([^"]*)"/i.test(q)?q=q.replace(/\bclass="([^"]*)"/i,'class="$1 rs-mobile-cards"'):q+=' class="rs-mobile-cards"',`<table${q}>${Me}</table>`})}return{html:oa(ta)}}const Dt=document.getElementById("app");if(Dt&&Dt.innerHTML.includes("SSR_OUTLET")){const e=window.location.pathname.replace(/\.html$/i,"").replace(/\/+$/,"")||"/";Dt.innerHTML=bn(e).html}document.addEventListener("click",e=>{const t=e.target;if(!t)return;const o=t.closest("[data-open-dialog]");if(o){const a=o.getAttribute("data-open-dialog"),r=a?document.getElementById(a):null;r&&typeof r.showModal=="function"&&r.showModal();return}const i=t.closest("[data-close-dialog]");if(i){const a=i.closest("dialog");a&&a.close();return}t.tagName==="DIALOG"&&t.classList.contains("shot-lightbox")&&t.close()});window.Alpine=Qi;Qi.start();
