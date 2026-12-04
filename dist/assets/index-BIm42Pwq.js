(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function o(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(i){if(i.ep)return;i.ep=!0;const s=o(i);fetch(i.href,s)}})();var Tt=!1,Et=!1,U=[],kt=-1,et=!1,qt=!1;function ra(e){ca(e)}function na(){qt=!0}function da(){qt=!1,Fo()}function ca(e){U.includes(e)||(U.push(e),e._x_schedulerPriority!==void 0&&(et=!0)),Fo()}function Yt(e){let t=U.indexOf(e);t!==-1&&t>kt&&U.splice(t,1)}function Fo(){if(!Et&&!Tt){if(qt)return;Tt=!0,queueMicrotask(la)}}function la(){Tt=!1,Et=!0;for(let e=0;e<U.length;e++)et&&pa(e),U[e](),kt=e;U.length=0,kt=-1,et=!1,Et=!1}function pa(e){let t=new Map,o=U.slice(e).sort((a,i)=>ua(a,i,t));for(let a=0;a<o.length;a++)U[e+a]=o[a];et=!1}function ua(e,t,o){return vt(e)?vt(t)?Ao(e._x_schedulerPriority.el,o)-Ao(t._x_schedulerPriority.el,o)||e._x_schedulerPriority.order-t._x_schedulerPriority.order:-1:vt(t)?1:0}function vt(e){return e._x_schedulerPriority!==void 0}function Ao(e,t){if(t.has(e))return t.get(e);let o=0,a=e;for(;e;)o++,e._x_teleportBack?e=e._x_teleportBack:typeof ShadowRoot=="function"&&e.parentNode instanceof ShadowRoot?e=e.parentNode.host:e=e.parentElement;return t.set(a,o),o}var ve,ue,ye,Bo,ga=0,Pt=!0;function ma(e){Pt=!1,e(),Pt=!0}function ha(e){ve=e.reactive,ye=e.release,ue=t=>e.effect(t,{scheduler:o=>{Pt?ra(o):o()}}),Bo=e.raw}function Io(e){ue=e}function fa(e){let t=()=>{};return[(a,i)=>{let s=(i==null?void 0:i.priority)==="structural"?ga++:void 0,r=ue(a);return s!==void 0&&r!==void 0&&(r._x_schedulerPriority={el:e,order:s}),e._x_effects||(e._x_effects=new Set,e._x_runEffects=()=>{e._x_effects.forEach(n=>n())}),e._x_effects.add(r),t=()=>{r!==void 0&&(e._x_effects.delete(r),ye(r))},r},()=>{t()}]}function Uo(e,t){let o=!0,a,i,s=ue(()=>{let r=e(),n=JSON.stringify(r);if(!o&&(typeof r=="object"||r!==a)){let d=typeof a=="object"?JSON.parse(i):a;queueMicrotask(()=>{t(r,d)})}a=r,i=n,o=!1});return()=>{Yt(s),ye(s)}}async function ba(e){na();try{await e(),await Promise.resolve()}finally{da()}}var $o=[],No=[],zo=[];function Sa(e){zo.push(e)}function Kt(e,t){typeof t=="function"?(e._x_cleanups||(e._x_cleanups=[]),e._x_cleanups.push(t)):(t=e,No.push(t))}function Vo(e){$o.push(e)}function Go(e,t,o){e._x_attributeCleanups||(e._x_attributeCleanups={}),e._x_attributeCleanups[t]||(e._x_attributeCleanups[t]=[]),e._x_attributeCleanups[t].push(o)}function jo(e,t){e._x_attributeCleanups&&Object.entries(e._x_attributeCleanups).forEach(([o,a])=>{(t===void 0||t.includes(o))&&(a.forEach(i=>i()),delete e._x_attributeCleanups[o])})}function va(e){var t,o;for((t=e._x_effects)==null||t.forEach(Yt);(o=e._x_cleanups)!=null&&o.length;)e._x_cleanups.pop()()}var rt=new MutationObserver(nt),Xt=!1;function Zt(){rt.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Xt=!0}function qo(){ya(),rt.disconnect(),Xt=!1}var X=[];function ya(){let e=rt.takeRecords();X.push(()=>e.length>0&&nt(e));let t=X.length;queueMicrotask(()=>{if(X.length===t)for(;X.length>0;)X.shift()()})}function wa(){for(;X.length>0;)X.shift()();let e=rt.takeRecords();e.length>0&&nt(e)}function v(e){if(!Xt)return e();qo();try{return e()}finally{Zt()}}var Qt=!1,tt=[];function xa(){Qt=!0}function Ca(){Qt=!1,nt(tt),tt=[]}function nt(e){if(Qt){tt=tt.concat(e);return}let t=[],o=new Set,a=new Map,i=new Map;for(let s=0;s<e.length;s++)if(!e[s].target._x_ignoreMutationObserver&&(e[s].type==="childList"&&(e[s].removedNodes.forEach(r=>{r.nodeType===1&&r._x_marker&&o.add(r)}),e[s].addedNodes.forEach(r=>{if(r.nodeType===1){if(o.has(r)){o.delete(r);return}r._x_marker||t.push(r)}})),e[s].type==="attributes")){let r=e[s].target,n=e[s].attributeName,d=e[s].oldValue,c=()=>{a.has(r)||a.set(r,[]),a.get(r).push({name:n,value:r.getAttribute(n)})},l=()=>{i.has(r)||i.set(r,[]),i.get(r).push(n)};r.hasAttribute(n)&&d===null?c():r.hasAttribute(n)?(l(),c()):l()}i.forEach((s,r)=>{jo(r,s)}),a.forEach((s,r)=>{$o.forEach(n=>n(r,s))});for(let s of o)t.some(r=>r.contains(s))||No.forEach(r=>r(s));for(let s of t)s.isConnected&&zo.forEach(r=>r(s));t=null,o=null,a=null,i=null}function Yo(e){return ae(ie(e))}function Ve(e,t,o){return e._x_dataStack=[t,...ie(o||e)],()=>{e._x_dataStack=e._x_dataStack.filter(a=>a!==t)}}function ie(e){return e._x_dataStack?e._x_dataStack:typeof ShadowRoot=="function"&&e instanceof ShadowRoot?ie(e.host):e.parentNode?ie(e.parentNode):[]}function ae(e){return new Proxy({objects:e},Aa)}function Ko(e,t){return e===null||e===Object.prototype?null:Object.prototype.hasOwnProperty.call(e,t)?e:Ko(Object.getPrototypeOf(e),t)}var Aa={ownKeys({objects:e}){return Array.from(new Set(e.flatMap(t=>Object.keys(t))))},has({objects:e},t){return t==Symbol.unscopables?!1:e.some(o=>Object.prototype.hasOwnProperty.call(o,t)||Reflect.has(o,t))},get({objects:e},t,o){return t=="toJSON"?Ia:Reflect.get(e.find(a=>Reflect.has(a,t))||{},t,o)},set({objects:e},t,o,a){let i;for(const r of e)if(i=Ko(r,t),i)break;i||(i=e[e.length-1]);const s=Object.getOwnPropertyDescriptor(i,t);return s!=null&&s.set&&(s!=null&&s.get)?s.set.call(a,o)||!0:Reflect.set(i,t,o)}};function Ia(){return Reflect.ownKeys(this).reduce((t,o)=>(t[o]=Reflect.get(this,o),t),{})}function Jt(e,t=()=>{}){let o=i=>typeof i=="object"&&!Array.isArray(i)&&i!==null,a=(i,s="")=>{Object.entries(Object.getOwnPropertyDescriptors(i)).forEach(([r,{value:n,enumerable:d}])=>{if(d===!1||n===void 0||typeof n=="object"&&n!==null&&n.__v_skip)return;let c=s===""?r:`${s}.${r}`;typeof n=="object"&&n!==null&&n._x_interceptor?i[r]=n.initialize(e,c,r,t):o(n)&&n!==i&&!(n instanceof Element)&&a(n,c)})};return a(e)}function Xo(e,t=()=>{}){let o={initialValue:void 0,_x_interceptor:!0,initialize(a,i,s,r){return e(this.initialValue,()=>Ra(a,i),n=>_t(a,i,n),i,s,r)}};return t(o),a=>{if(typeof a=="object"&&a!==null&&a._x_interceptor){let i=o.initialize.bind(o);o.initialize=(s,r,n,d)=>{let c=a.initialize(s,r,n,d);return o.initialValue=c,i(s,r,n,d)}}else o.initialValue=a;return o}}function Ra(e,t){return t.split(".").reduce((o,a)=>o[a],e)}function _t(e,t,o){if(typeof t=="string"&&(t=t.split(".")),t.length===1)e[t[0]]=o;else{if(t.length===0)throw error;return e[t[0]]||(e[t[0]]={}),_t(e[t[0]],t.slice(1),o)}}var Zo={};function L(e,t){Zo[e]=t}function He(e,t){let o=Ma(t);return Object.entries(Zo).forEach(([a,i])=>{Object.defineProperty(e,`$${a}`,{get(){return i(t,o)},enumerable:!1})}),e}function Ma(e){let[t,o]=ai(e),a={interceptor:Xo,...t};return Kt(e,o),a}function Da(e,t,o,...a){try{return o(...a)}catch(i){Se(i,e,t)}}function Se(...e){return Qo(...e)}var Qo=Ea;function Ta(e){Qo=e}function Ea(e,t,o=void 0){e=Object.assign(e??{message:"No error message given."},{el:t,expression:o}),console.warn(`Alpine Expression Error: ${e.message}

${o?'Expression: "'+o+`"

`:""}`,t),setTimeout(()=>{throw e},0)}var be=!0;function Jo(e){let t=be;be=!1;let o=e();return be=t,o}function ee(e,t,o={}){let a;return R(e,t)(i=>a=i,o),a}function R(...e){return ei(...e)}var ei=()=>{};function ka(e){ei=e}var ti;function Pa(e){ti=e}function _a(e,t){let o={};He(o,e);let a=[o,...ie(e)],i=typeof t=="function"?La(a,t):Ha(a,t,e);return Da.bind(null,e,t,i)}function La(e,t){return(o=()=>{},{scope:a={},params:i=[],context:s}={})=>{if(!be){Oe(o,t,ae([a,...e]),i);return}let r=t.apply(ae([a,...e]),i);Oe(o,r)}}var yt={};function Wa(e,t){if(yt[e])return yt[e];let o=Object.getPrototypeOf(async function(){}).constructor,a=/^[\n\s]*if.*\(.*\)/.test(e.trim())||/^(let|const)\s/.test(e.trim())?`(async()=>{ ${e} })()`:e,s=(()=>{try{let r=new o(["__self","scope"],`with (scope) { __self.result = ${a} }; __self.finished = true; return __self.result;`);return Object.defineProperty(r,"name",{value:`[Alpine] ${e}`}),r}catch(r){return Se(r,t,e),Promise.resolve()}})();return yt[e]=s,s}function Ha(e,t,o){let a=Wa(t,o);return(i=()=>{},{scope:s={},params:r=[],context:n}={})=>{a.result=void 0,a.finished=!1;let d=ae([s,...e]);if(typeof a=="function"){let c=a.call(n,a,d).catch(l=>Se(l,o,t));a.finished?(Oe(i,a.result,d,r,o),a.result=void 0):c.then(l=>{Oe(i,l,d,r,o)}).catch(l=>Se(l,o,t)).finally(()=>a.result=void 0)}}}function Oe(e,t,o,a,i){if(be&&typeof t=="function"){let s=t.apply(o,a);s instanceof Promise?s.then(r=>Oe(e,r,o,a)).catch(r=>Se(r,i,t)):e(s)}else typeof t=="object"&&t instanceof Promise?t.then(s=>e(s)):e(t)}function Oa(...e){return ti(...e)}function Fa(e,t,o={}){let a={};He(a,e);let i=[a,...ie(e)],s=ae([o.scope??{},...i]),r=o.params??[];if(t.includes("await")){let n=Object.getPrototypeOf(async function(){}).constructor,d=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(async()=>{ ${t} })()`:t;return new n(["scope"],`with (scope) { let __result = ${d}; return __result }`).call(o.context,s)}else{let n=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(()=>{ ${t} })()`:t,c=new Function(["scope"],`with (scope) { let __result = ${n}; return __result }`).call(o.context,s);return typeof c=="function"&&be?c.apply(s,r):c}}var eo="x-";function se(e=""){return eo+e}function Ba(e){eo=e}var ot={};function x(e,t){return ot[e]=t,{before(o){if(!ot[o]){console.warn(String.raw`Cannot find directive \`${o}\`. \`${e}\` will use the default order of execution`);return}const a=J.indexOf(o);J.splice(a>=0?a:J.indexOf("DEFAULT"),0,e)}}}function Ua(e){return Object.keys(ot).includes(e)}function dt(e,t,o){if(t=Array.from(t),e._x_virtualDirectives){let s=Object.entries(e._x_virtualDirectives).map(([n,d])=>({name:n,value:d})),r=oi(s);s=s.map(n=>r.find(d=>d.name===n.name)?{name:`x-bind:${n.name}`,value:`"${n.value}"`}:n),t=t.concat(s)}let a={};return t.map(ni((s,r)=>a[s]=r)).filter(ci).map(za(a,o)).sort(Va).map(s=>Na(e,s))}function oi(e){return Array.from(e).map(ni()).filter(t=>!ci(t))}var Lt=!1,Te=new Map,ii=Symbol();function $a(e){Lt=!0;let t=Symbol();ii=t,Te.set(t,[]);let o=()=>{for(;Te.get(t).length;)Te.get(t).shift()();Te.delete(t)},a=()=>{Lt=!1,o()};e(o),a()}function ai(e){let t=[],o=n=>t.push(n),[a,i]=fa(e);return t.push(i),[{Alpine:we,effect:a,cleanup:o,evaluateLater:R.bind(R,e),evaluate:ee.bind(ee,e)},()=>t.forEach(n=>n())]}function Na(e,t){let o=()=>{},a=ot[t.type]||o,[i,s]=ai(e);Go(e,t.original,s);let r=()=>{e._x_ignore||e._x_ignoreSelf||(a.inline&&a.inline(e,t,i),a=a.bind(a,e,t,i),Lt?Te.get(ii).push(a):a())};return r.runCleanups=s,r}var si=(e,t)=>({name:o,value:a})=>(o.startsWith(e)&&(o=o.replace(e,t)),{name:o,value:a}),ri=e=>e;function ni(e=()=>{}){return({name:t,value:o})=>{let{name:a,value:i}=di.reduce((s,r)=>r(s),{name:t,value:o});return a!==t&&e(a,t),{name:a,value:i}}}var di=[];function to(e){di.push(e)}function ci({name:e}){return li().test(e)}var li=()=>new RegExp(`^${eo}([^:^.]+)\\b`);function za(e,t){return({name:o,value:a})=>{o===a&&(a="");let i=o.match(li()),s=o.match(/:([a-zA-Z0-9\-_:]+)/),r=o.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],n=t||e[o]||o;return{type:i?i[1]:null,value:s?s[1]:null,modifiers:r.map(d=>d.replace(".","")),expression:a,original:n}}}var Wt="DEFAULT",J=["ignore","ref","id","data","anchor","bind","init","for","model","modelable","transition","show","if",Wt,"teleport"];function Va(e,t){let o=J.indexOf(e.type)===-1?Wt:e.type,a=J.indexOf(t.type)===-1?Wt:t.type;return J.indexOf(o)-J.indexOf(a)}function re(e,t){if(typeof ShadowRoot=="function"&&e instanceof ShadowRoot){Array.from(e.children).forEach(i=>re(i,t));return}let o=!1;if(t(e,()=>o=!0),o)return;let a=e.firstElementChild;for(;a;)re(a,t),a=a.nextElementSibling}var $=!1;function N(e,t=()=>{}){return(...o)=>$?t(...o):e(...o)}function Ga(e){return(...t)=>$&&e(...t)}var pi=[];function Ge(e){pi.push(e)}function ja(e,t){pi.forEach(o=>o(e,t)),$=!0,ui(()=>{O(t,(o,a)=>{a(o,()=>{})})}),$=!1}var Ht=!1;function qa(e,t){t._x_dataStack||(t._x_dataStack=e._x_dataStack),$=!0,Ht=!0,ui(()=>{Ya(t)}),$=!1,Ht=!1}function Ya(e){let t=!1;O(e,(a,i)=>{re(a,(s,r)=>{if(t&&es(s))return r();t=!0,i(s,r)})})}function ui(e){let t=ue;Io((o,a)=>{let i=t(o);return ye(i),()=>{}}),e(),Io(t)}var ct=0;function Ka(e,t){let o=e._x_deferInit;o||(o=e._x_deferInit={pending:0,ownsIgnore:!e._x_ignore,queuedAttributes:new Map},o.ownsIgnore&&(e._x_ignore=!0),ct++),o.pending++,Promise.resolve(t).catch(a=>{try{Se(a,e)}catch(i){setTimeout(()=>{throw i},0)}}).then(()=>Xa(e,o))}function Xa(e,t){t.pending--,!(t.pending>0)&&(wa(),!(t.pending>0)&&e._x_deferInit===t&&(delete e._x_deferInit,t.ownsIgnore&&delete e._x_ignore,ct--,e.isConnected&&(Qa(t),O(e))))}function Za(e,t){if(ct===0)return!1;let o=E(e,a=>a._x_deferInit);return o?(gi(o._x_deferInit,e,t.map(({name:a})=>a)),!0):!1}function gi(e,t,o){let a=e.queuedAttributes.get(t);(!a||a.marker!==t._x_marker)&&(a={marker:t._x_marker,names:new Set},e.queuedAttributes.set(t,a)),o.forEach(i=>a.names.add(i))}function Qa(e){e.queuedAttributes.forEach((t,o)=>{if(!o.isConnected||!o._x_marker||o._x_marker!==t.marker)return;let a=E(o,s=>s._x_deferInit);if(a){gi(a._x_deferInit,o,Array.from(t.names));return}let i=Array.from(t.names).filter(s=>o.hasAttribute(s)).map(s=>({name:s,value:o.getAttribute(s)}));i.length!==0&&dt(o,i).forEach(s=>s())})}Ge((e,t)=>{ct!==0&&(!e||e.nodeType!==1||!t||t.nodeType!==1||E(e,o=>o._x_deferInit)&&(t._x_ignore=!0))});function Ee(e,t,o={},a={}){return e.dispatchEvent(new CustomEvent(t,{detail:o,bubbles:!0,composed:!0,cancelable:!0,...a}))}function H(e,...t){console.warn(`Alpine Warning: ${e}`,...t)}var Ro=!1;function Ja(){Ro&&H("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),Ro=!0,document.body||H("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),Ee(document,"alpine:init"),Ee(document,"alpine:initializing"),Zt(),Sa(t=>O(t,re)),Kt(t=>ge(t)),Vo((t,o)=>{Za(t,o)||dt(t,o).forEach(a=>a())});let e=t=>!lt(t.parentElement,!0);Array.from(document.querySelectorAll(fi().join(","))).filter(e).forEach(t=>{O(t)}),Ee(document,"alpine:initialized"),setTimeout(()=>{is()})}var oo=[],mi=[];function hi(){return oo.map(e=>e())}function fi(){return oo.concat(mi).map(e=>e())}function bi(e){oo.push(e)}function Si(e){mi.push(e)}function lt(e,t=!1){return E(e,o=>{if((t?fi():hi()).some(i=>o.matches(i)))return!0})}function E(e,t){if(e){if(t(e))return e;if(e._x_teleportBack)return E(e._x_teleportBack,t);if(e.parentNode instanceof ShadowRoot)return E(e.parentNode.host,t);if(e.parentElement)return E(e.parentElement,t)}}function es(e){return hi().some(t=>e.matches(t))}var vi=[];function ts(e){vi.push(e)}var os=1;function O(e,t=re,o=()=>{}){E(e,a=>a._x_ignore)||$a(()=>{t(e,(a,i)=>{a._x_marker||(o(a,i),vi.forEach(s=>s(a,i)),dt(a,a.attributes).forEach(s=>s()),a._x_ignore||(a._x_marker=os++),a._x_ignore&&i())})})}function ge(e,t=re){t(e,o=>{va(o),jo(o),delete o._x_marker})}function is(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([t,o,a])=>{Ua(o)||a.some(i=>{if(document.querySelector(i))return H(`found "${i}", but missing ${t} plugin`),!0})})}var Ot=[],io=!1;function ao(e=()=>{}){return queueMicrotask(()=>{io||setTimeout(()=>{Ft()})}),new Promise(t=>{Ot.push(()=>{e(),t()})})}function Ft(){for(io=!1;Ot.length;)Ot.shift()()}function as(){io=!0}function so(e,t){return Array.isArray(t)?Mo(e,t.join(" ")):typeof t=="object"&&t!==null?ss(e,t):typeof t=="function"?so(e,t()):Mo(e,t)}function Bt(e){return e.split(/\s/).filter(Boolean)}function Mo(e,t){let o=i=>Bt(i).filter(s=>!e.classList.contains(s)).filter(Boolean),a=i=>(e.classList.add(...i),()=>{e.classList.remove(...i)});return t=t===!0?t="":t||"",a(o(t))}function ss(e,t){let o=Object.entries(t).flatMap(([r,n])=>n?Bt(r):!1).filter(Boolean),a=Object.entries(t).flatMap(([r,n])=>n?!1:Bt(r)).filter(Boolean),i=[],s=[];return a.forEach(r=>{e.classList.contains(r)&&(e.classList.remove(r),s.push(r))}),o.forEach(r=>{e.classList.contains(r)||(e.classList.add(r),i.push(r))}),()=>{s.forEach(r=>e.classList.add(r)),i.forEach(r=>e.classList.remove(r))}}function pt(e,t){return typeof t=="object"&&t!==null?rs(e,t):ns(e,t)}function rs(e,t){let o={};return Object.entries(t).forEach(([a,i])=>{o[a]=e.style[a],a.startsWith("--")||(a=ds(a)),e.style.setProperty(a,i)}),setTimeout(()=>{e.style.length===0&&e.removeAttribute("style")}),()=>{pt(e,o)}}function ns(e,t){let o=e.getAttribute("style",t);return e.setAttribute("style",t),()=>{e.setAttribute("style",o||"")}}function ds(e){return e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function Ut(e,t=()=>{}){let o=!1;return function(){o?t.apply(this,arguments):(o=!0,e.apply(this,arguments))}}x("transition",(e,{value:t,modifiers:o,expression:a},{evaluate:i})=>{typeof a=="function"&&(a=i(a)),a!==!1&&(!a||typeof a=="boolean"?ls(e,o,t):cs(e,a,t))});function cs(e,t,o){yi(e,so,""),{enter:i=>{e._x_transition.enter.during=i},"enter-start":i=>{e._x_transition.enter.start=i},"enter-end":i=>{e._x_transition.enter.end=i},leave:i=>{e._x_transition.leave.during=i},"leave-start":i=>{e._x_transition.leave.start=i},"leave-end":i=>{e._x_transition.leave.end=i}}[o](t)}function ls(e,t,o){yi(e,pt);let a=!t.includes("in")&&!t.includes("out")&&!o,i=a||t.includes("in")||["enter"].includes(o),s=a||t.includes("out")||["leave"].includes(o);t.includes("in")&&!a&&(t=t.filter((C,z)=>z<t.indexOf("out"))),t.includes("out")&&!a&&(t=t.filter((C,z)=>z>t.indexOf("out")));let r=!t.includes("opacity")&&!t.includes("scale"),n=r||t.includes("opacity"),d=r||t.includes("scale"),c=n?0:1,l=d?Me(t,"scale",95)/100:1,p=Me(t,"delay",0)/1e3,m=Me(t,"origin","center"),b="opacity, transform",k=Me(t,"duration",150)/1e3,u=Me(t,"duration",75)/1e3,y="cubic-bezier(0.4, 0.0, 0.2, 1)";i&&(e._x_transition.enter.during={transformOrigin:m,transitionDelay:`${p}s`,transitionProperty:b,transitionDuration:`${k}s`,transitionTimingFunction:y},e._x_transition.enter.start={opacity:c,transform:`scale(${l})`},e._x_transition.enter.end={opacity:1,transform:"scale(1)"}),s&&(e._x_transition.leave.during={transformOrigin:m,transitionDelay:`${p}s`,transitionProperty:b,transitionDuration:`${u}s`,transitionTimingFunction:y},e._x_transition.leave.start={opacity:1,transform:"scale(1)"},e._x_transition.leave.end={opacity:c,transform:`scale(${l})`})}function yi(e,t,o={}){e._x_transition||(e._x_transition={enter:{during:o,start:o,end:o},leave:{during:o,start:o,end:o},in(a=()=>{},i=()=>{}){$t(e,t,{during:this.enter.during,start:this.enter.start,end:this.enter.end},a,i)},out(a=()=>{},i=()=>{}){$t(e,t,{during:this.leave.during,start:this.leave.start,end:this.leave.end},a,i)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(e,t,o,a){const i=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let s=()=>i(o);if(t){e._x_transition&&(e._x_transition.enter||e._x_transition.leave)?e._x_transition.enter&&(Object.entries(e._x_transition.enter.during).length||Object.entries(e._x_transition.enter.start).length||Object.entries(e._x_transition.enter.end).length)?e._x_transition.in(o):s():e._x_transition?e._x_transition.in(o):s();return}e._x_hidePromise=e._x_transition?new Promise((r,n)=>{e._x_transition.out(()=>{},()=>r(a)),e._x_transitioning&&e._x_transitioning.beforeCancel(()=>n({isFromCancelledTransition:!0}))}):Promise.resolve(a),queueMicrotask(()=>{let r=wi(e);r?(r._x_hideChildren||(r._x_hideChildren=[]),r._x_hideChildren.push(e)):i(()=>{let n=d=>{let c=Promise.all([d._x_hidePromise,...(d._x_hideChildren||[]).map(n)]).then(([l])=>l==null?void 0:l());return delete d._x_hidePromise,delete d._x_hideChildren,c};n(e).catch(d=>{if(!d.isFromCancelledTransition)throw d})})})};function wi(e){let t=e.parentNode;if(t)return t._x_hidePromise?t:wi(t)}function $t(e,t,{during:o,start:a,end:i}={},s=()=>{},r=()=>{}){if(e._x_transitioning&&e._x_transitioning.cancel(),Object.keys(o).length===0&&Object.keys(a).length===0&&Object.keys(i).length===0){s(),r();return}let n,d,c;ps(e,{start(){n=t(e,a)},during(){d=t(e,o)},before:s,end(){n(),c=t(e,i)},after:r,cleanup(){d(),c()}})}function ps(e,t){let o,a,i,s=Ut(()=>{v(()=>{o=!0,a||t.before(),i||(t.end(),Ft()),t.after(),e.isConnected&&t.cleanup(),delete e._x_transitioning})});e._x_transitioning={beforeCancels:[],beforeCancel(r){this.beforeCancels.push(r)},cancel:Ut(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();s()}),finish:s},v(()=>{t.start(),t.during()}),as(),requestAnimationFrame(()=>{if(o)return;let r=Number(getComputedStyle(e).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,n=Number(getComputedStyle(e).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;r===0&&(r=Number(getComputedStyle(e).animationDuration.replace("s",""))*1e3),v(()=>{t.before()}),a=!0,requestAnimationFrame(()=>{o||(v(()=>{t.end()}),Ft(),setTimeout(e._x_transitioning.finish,r+n),i=!0)})})}function Me(e,t,o){if(e.indexOf(t)===-1)return o;const a=e[e.indexOf(t)+1];if(!a||t==="scale"&&isNaN(a))return o;if(t==="duration"||t==="delay"){let i=a.match(/([0-9]+)ms/);if(i)return i[1]}return t==="origin"&&["top","right","left","center","bottom"].includes(e[e.indexOf(t)+2])?[a,e[e.indexOf(t)+2]].join(" "):a}function xi(e,t,o,a=[]){switch(e._x_bindings||(e._x_bindings=ve({})),e._x_bindings[t]=o,t=a.includes("camel")?vs(t):t,t){case"value":us(e,o);break;case"style":ms(e,o);break;case"class":gs(e,o);break;case"selected":case"checked":hs(e,t,o);break;default:ro(e,t,o);break}}function us(e,t){if(no(e))e.attributes.value===void 0&&(e.value=t);else if(it(e))Number.isInteger(t)?e.value=t:!Array.isArray(t)&&typeof t!="boolean"&&![null,void 0].includes(t)?e.value=String(t):Array.isArray(t)?e.checked=t.some(o=>ys(o,e.value)):e.checked=!!t;else if(e.tagName==="SELECT")Ss(e,t);else if(e.tagName==="OPTION")ro(e,"value",t);else{if(e.value===t&&(typeof t!="object"||t===null))return;e.value=t===void 0?"":t}}function gs(e,t){e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedClasses=so(e,t)}function ms(e,t){e._x_undoAddedStyles&&e._x_undoAddedStyles(),e._x_undoAddedStyles=pt(e,t)}function hs(e,t,o){ro(e,t,o),bs(e,t,o)}function ro(e,t,o){[null,void 0,!1].includes(o)&&xs(t)?e.removeAttribute(t):(Ci(t)&&(o=t),Cs(o)&&(o=JSON.stringify(o)),fs(e,t,o))}function fs(e,t,o){e.getAttribute(t)!=o&&e.setAttribute(t,o)}function bs(e,t,o){e[t]!==o&&(e[t]=o)}function Ss(e,t){const o=[].concat(t).map(a=>a+"");Array.from(e.options).forEach(a=>{a.selected=o.includes(a.value)})}function vs(e){return e.toLowerCase().replace(/-(\w)/g,(t,o)=>o.toUpperCase())}function ys(e,t){return e==t}function Qe(e){return[1,"1","true","on","yes",!0].includes(e)?!0:[0,"0","false","off","no",!1].includes(e)?!1:e?!!e:null}var ws=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function Ci(e){return ws.has(e)}function xs(e){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(e)}function Cs(e){return typeof e=="object"&&e!==null}function As(e,t,o){return e._x_bindings&&e._x_bindings[t]!==void 0?e._x_bindings[t]:Ai(e,t,o)}function Is(e,t,o,a=!0){if(e._x_bindings&&e._x_bindings[t]!==void 0)return e._x_bindings[t];if(e._x_inlineBindings&&e._x_inlineBindings[t]!==void 0){let i=e._x_inlineBindings[t];return i.extract=a,Jo(()=>ee(e,i.expression))}return Ai(e,t,o)}function Ai(e,t,o){let a=e.getAttribute(t);return a===null?typeof o=="function"?o():o:a===""?!0:Ci(t)?!![t,"true"].includes(a):a}function it(e){return e.type==="checkbox"||e.localName==="ui-checkbox"||e.localName==="ui-switch"}function no(e){return e.type==="radio"||e.localName==="ui-radio"}function Ii(e,t){let o;return function(){const a=this,i=arguments,s=function(){o=null,e.apply(a,i)};clearTimeout(o),o=setTimeout(s,t)}}function Ri(e,t){let o;return function(){let a=this,i=arguments;o||(e.apply(a,i),o=!0,setTimeout(()=>o=!1,t))}}function Mi({get:e,set:t},{get:o,set:a}){let i=!0,s,r=ue(()=>{let n=e(),d=o();if(i)a(wt(n)),i=!1;else{let c=JSON.stringify(n),l=JSON.stringify(d);c!==s?a(wt(n)):c!==l&&t(wt(d))}s=JSON.stringify(e()),JSON.stringify(o())});return()=>{Yt(r),ye(r)}}function wt(e){return typeof e=="object"?JSON.parse(JSON.stringify(e)):e}function Rs(e){(Array.isArray(e)?e:[e]).forEach(o=>o(we))}var B={},Do=!1;function Ms(e,t){if(Do||(B=ve(B),Do=!0),t===void 0)return B[e];B[e]=t,typeof t=="object"&&t!==null&&t._x_interceptor?B[e]=t.initialize(B,e,e,()=>{}):Jt(B[e]),typeof t=="object"&&t!==null&&t.hasOwnProperty("init")&&typeof t.init=="function"&&B[e].init()}function Ds(){return B}var Di={};function Ts(e,t){let o=typeof t!="function"?()=>t:t;return e instanceof Element?Ti(e,o()):(Di[e]=o,()=>{})}function Es(e){return Object.entries(Di).forEach(([t,o])=>{Object.defineProperty(e,t,{get(){return(...a)=>o(...a)}})}),e}function Ti(e,t,o){let a=[];for(;a.length;)a.pop()();let i=Object.entries(t).map(([r,n])=>({name:r,value:n})),s=oi(i);return i=i.map(r=>s.find(n=>n.name===r.name)?{name:`x-bind:${r.name}`,value:`"${r.value}"`}:r),dt(e,i,o).map(r=>{a.push(r.runCleanups),r()}),()=>{for(;a.length;)a.pop()()}}var Ei={};function ks(e,t){Ei[e]=t}function Ps(e,t){return Object.entries(Ei).forEach(([o,a])=>{Object.defineProperty(e,o,{get(){return(...i)=>a.bind(t)(...i)},enumerable:!1})}),e}var _s={get reactive(){return ve},get release(){return ye},get effect(){return ue},get raw(){return Bo},get transaction(){return ba},version:"3.17.5",flushAndStopDeferringMutations:Ca,dontAutoEvaluateFunctions:Jo,disableEffectScheduling:ma,startObservingMutations:Zt,stopObservingMutations:qo,setReactivityEngine:ha,onAttributeRemoved:Go,onAttributesAdded:Vo,closestDataStack:ie,skipDuringClone:N,onlyDuringClone:Ga,addRootSelector:bi,addInitSelector:Si,setErrorHandler:Ta,interceptClone:Ge,addScopeToNode:Ve,deferMutations:xa,mapAttributes:to,evaluateLater:R,interceptInit:ts,initInterceptors:Jt,injectMagics:He,setEvaluator:ka,setRawEvaluator:Pa,mergeProxies:ae,extractProp:Is,findClosest:E,onElRemoved:Kt,closestRoot:lt,destroyTree:ge,interceptor:Xo,transition:$t,setStyles:pt,mutateDom:v,deferInit:Ka,directive:x,entangle:Mi,throttle:Ri,debounce:Ii,evaluate:ee,evaluateRaw:Oa,initTree:O,nextTick:ao,prefixed:se,prefix:Ba,plugin:Rs,magic:L,store:Ms,start:Ja,clone:qa,cloneNode:ja,bound:As,$data:Yo,watch:Uo,walk:re,data:ks,bind:Ts},we=_s;function Ls(e){const t=Object.create(null);for(const o of e.split(","))t[o]=1;return o=>o in t}var Fe=Object.assign,Ws=Object.prototype.hasOwnProperty,Nt=(e,t)=>Ws.call(e,t),Be=Array.isArray,ke=e=>ki(e)==="[object Map]",Hs=e=>typeof e=="string",je=e=>typeof e=="symbol",Ue=e=>e!==null&&typeof e=="object",Os=Object.prototype.toString,ki=e=>Os.call(e),Pi=e=>ki(e).slice(8,-1),co=e=>Hs(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Fs=e=>{const t=Object.create(null);return o=>t[o]||(t[o]=e(o))},Bs=Fs(e=>e.charAt(0).toUpperCase()+e.slice(1)),Z=(e,t)=>!Object.is(e,t);function ne(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var g,xt=new WeakSet,To=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,xt.has(this)&&(xt.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Us(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Eo(this),Li(this);const e=g,t=_;g=this,_=!0;try{return this.fn()}finally{g!==this&&ne("Active effect was not restored correctly - this is likely a Vue internal bug."),Wi(this),g=e,_=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)uo(e);this.deps=this.depsTail=void 0,Eo(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?xt.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){zt(this)&&this.run()}get dirty(){return zt(this)}},_i=0,Pe,_e;function Us(e,t=!1){if(e.flags|=8,t){e.next=_e,_e=e;return}e.next=Pe,Pe=e}function lo(){_i++}function po(){if(--_i>0)return;if(_e){let t=_e;for(_e=void 0;t;){const o=t.next;t.next=void 0,t.flags&=-9,t=o}}let e;for(;Pe;){let t=Pe;for(Pe=void 0;t;){const o=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(a){e||(e=a)}t=o}}if(e)throw e}function Li(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Wi(e){let t,o=e.depsTail,a=o;for(;a;){const i=a.prevDep;a.version===-1?(a===o&&(o=i),uo(a),Ns(a)):t=a,a.dep.activeLink=a.prevActiveLink,a.prevActiveLink=void 0,a=i}e.deps=t,e.depsTail=o}function zt(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&($s(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function $s(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===at)||(e.globalVersion=at,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!zt(e))))return;e.flags|=2;const t=e.dep,o=g,a=_;g=e,_=!0;try{Li(e);const i=e.fn(e._value);(t.version===0||Z(i,e._value))&&(e.flags|=128,e._value=i,t.version++)}catch(i){throw t.version++,i}finally{g=o,_=a,Wi(e),e.flags&=-3}}function uo(e,t=!1){const{dep:o,prevSub:a,nextSub:i}=e;if(a&&(a.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=a,e.nextSub=void 0),o.subsHead===e&&(o.subsHead=i),o.subs===e&&(o.subs=a,!a&&o.computed)){o.computed.flags&=-5;for(let s=o.computed.deps;s;s=s.nextDep)uo(s,!0)}!t&&!--o.sc&&o.map&&o.map.delete(o.key)}function Ns(e){const{prevDep:t,nextDep:o}=e;t&&(t.nextDep=o,e.prevDep=void 0),o&&(o.prevDep=t,e.nextDep=void 0)}function zs(e,t){e.effect instanceof To&&(e=e.effect.fn);const o=new To(e);t&&Fe(o,t);try{o.run()}catch(i){throw o.stop(),i}const a=o.run.bind(o);return a.effect=o,a}function Vs(e){e.effect.stop()}var _=!0,Hi=[];function Gs(){Hi.push(_),_=!1}function js(){const e=Hi.pop();_=e===void 0?!0:e}function Eo(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const o=g;g=void 0;try{t()}finally{g=o}}}var at=0,qs=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Ys=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0,this.subsHead=void 0}track(e){if(!g||!_||g===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==g)t=this.activeLink=new qs(g,this),g.deps?(t.prevDep=g.depsTail,g.depsTail.nextDep=t,g.depsTail=t):g.deps=g.depsTail=t,Oi(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const o=t.nextDep;o.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=o),t.prevDep=g.depsTail,t.nextDep=void 0,g.depsTail.nextDep=t,g.depsTail=t,g.deps===t&&(g.deps=o)}return g.onTrack&&g.onTrack(Fe({effect:g},e)),t}trigger(e){this.version++,at++,this.notify(e)}notify(e){lo();try{for(let t=this.subsHead;t;t=t.nextSub)t.sub.onTrigger&&!(t.sub.flags&8)&&t.sub.onTrigger(Fe({effect:t.sub},e));for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{po()}}};function Oi(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let a=t.deps;a;a=a.nextDep)Oi(a)}const o=e.dep.subs;o!==e&&(e.prevSub=o,o&&(o.nextSub=e)),e.dep.subsHead===void 0&&(e.dep.subsHead=e),e.dep.subs=e}}var Vt=new WeakMap,te=Symbol("Object iterate"),Gt=Symbol("Map keys iterate"),$e=Symbol("Array iterate");function T(e,t,o){if(_&&g){let a=Vt.get(e);a||Vt.set(e,a=new Map);let i=a.get(o);i||(a.set(o,i=new Ys),i.map=a,i.key=o),i.track({target:e,type:t,key:o})}}function G(e,t,o,a,i,s){const r=Vt.get(e);if(!r){at++;return}const n=d=>{d&&d.trigger({target:e,type:t,key:o,newValue:a,oldValue:i,oldTarget:s})};if(lo(),t==="clear")r.forEach(n);else{const d=Be(e),c=d&&co(o);if(d&&o==="length"){const l=Number(a);r.forEach((p,m)=>{(m==="length"||m===$e||!je(m)&&m>=l)&&n(p)})}else switch((o!==void 0||r.has(void 0))&&n(r.get(o)),c&&n(r.get($e)),t){case"add":d?c&&n(r.get("length")):(n(r.get(te)),ke(e)&&n(r.get(Gt)));break;case"delete":d||(n(r.get(te)),ke(e)&&n(r.get(Gt)));break;case"set":ke(e)&&n(r.get(te));break}}po()}function he(e){const t=f(e);return t===e?t:(T(t,"iterate",$e),ce(e)?t:t.map(le))}function go(e){return T(e=f(e),"iterate",$e),e}function W(e,t){return de(e)?Vi(e)?Ne(le(t)):Ne(t):le(t)}var Ks={__proto__:null,[Symbol.iterator](){return Ct(this,Symbol.iterator,e=>W(this,e))},concat(...e){return he(this).concat(...e.map(t=>Be(t)?he(t):t))},entries(){return Ct(this,"entries",e=>(e[1]=W(this,e[1]),e))},every(e,t){return F(this,"every",e,t,void 0,arguments)},filter(e,t){return F(this,"filter",e,t,o=>o.map(a=>W(this,a)),arguments)},find(e,t){return F(this,"find",e,t,o=>W(this,o),arguments)},findIndex(e,t){return F(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return F(this,"findLast",e,t,o=>W(this,o),arguments)},findLastIndex(e,t){return F(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return F(this,"forEach",e,t,void 0,arguments)},includes(...e){return At(this,"includes",e)},indexOf(...e){return At(this,"indexOf",e)},join(e){return he(this).join(e)},lastIndexOf(...e){return At(this,"lastIndexOf",e)},map(e,t){return F(this,"map",e,t,void 0,arguments)},pop(){return De(this,"pop")},push(...e){return De(this,"push",e)},reduce(e,...t){return ko(this,"reduce",e,t)},reduceRight(e,...t){return ko(this,"reduceRight",e,t)},shift(){return De(this,"shift")},some(e,t){return F(this,"some",e,t,void 0,arguments)},splice(...e){return De(this,"splice",e)},toReversed(){return he(this).toReversed()},toSorted(e){return he(this).toSorted(e)},toSpliced(...e){return he(this).toSpliced(...e)},unshift(...e){return De(this,"unshift",e)},values(){return Ct(this,"values",e=>W(this,e))}};function Ct(e,t,o){const a=go(e),i=a[t]();return a!==e&&!ce(e)&&(i._next=i.next,i.next=()=>{const s=i._next();return s.done||(s.value=o(s.value)),s}),i}var Xs=Array.prototype;function F(e,t,o,a,i,s){const r=go(e),n=r!==e&&!ce(e),d=r[t];if(d!==Xs[t]){const p=d.apply(e,s);return n?le(p):p}let c=o;r!==e&&(n?c=function(p,m){return o.call(this,W(e,p),m,e)}:o.length>2&&(c=function(p,m){return o.call(this,p,m,e)}));const l=d.call(r,c,a);return n&&i?i(l):l}function ko(e,t,o,a){const i=go(e),s=i!==e&&!ce(e);let r=o,n=!1;i!==e&&(s?(n=a.length===0,r=function(c,l,p){return n&&(n=!1,c=W(e,c)),o.call(this,c,W(e,l),p,e)}):o.length>3&&(r=function(c,l,p){return o.call(this,c,l,p,e)}));const d=i[t](r,...a);return n?W(e,d):d}function At(e,t,o){const a=f(e);T(a,"iterate",$e);const i=a[t](...o);return(i===-1||i===!1)&&lr(o[0])?(o[0]=f(o[0]),a[t](...o)):i}function De(e,t,o=[]){Gs(),lo();const a=f(e)[t].apply(e,o);return po(),js(),a}var Zs=Ls("__proto__,__v_isRef,__isVue"),Fi=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(je));function Qs(e){je(e)||(e=String(e));const t=f(this);return T(t,"has",e),t.hasOwnProperty(e)}var Bi=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,o){if(t==="__v_skip")return e.__v_skip;const a=this._isReadonly,i=this._isShallow;if(t==="__v_isReactive")return!a;if(t==="__v_isReadonly")return a;if(t==="__v_isShallow")return i;if(t==="__v_raw")return o===(a?i?dr:Ni:i?nr:$i).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(o)?e:void 0;const s=Be(e);if(!a){let n;if(s&&(n=Ks[t]))return n;if(t==="hasOwnProperty")return Qs}const r=Reflect.get(e,t,Le(e)?e:o);if((je(t)?Fi.has(t):Zs(t))||(a||T(e,"get",t),i))return r;if(Le(r)){const n=s&&co(t)?r:r.value;return a&&Ue(n)?jt(n):n}return Ue(r)?a?jt(r):mo(r):r}},Js=class extends Bi{constructor(e=!1){super(!1,e)}set(e,t,o,a){let i=e[t];const s=Be(e)&&co(t);if(!this._isShallow){const d=de(i);if(!ce(o)&&!de(o)&&(i=f(i),o=f(o)),!s&&Le(i)&&!Le(o))return d?(ne(`Set operation on key "${String(t)}" failed: target is readonly.`,e[t]),!0):(i.value=o,!0)}const r=s?Number(t)<e.length:Nt(e,t),n=Reflect.set(e,t,o,Le(e)?e:a);return e===f(a)&&n&&(r?Z(o,i)&&G(e,"set",t,o,i):G(e,"add",t,o)),n}deleteProperty(e,t){const o=Nt(e,t),a=e[t],i=Reflect.deleteProperty(e,t);return i&&o&&G(e,"delete",t,void 0,a),i}has(e,t){const o=Reflect.has(e,t);return(!je(t)||!Fi.has(t))&&T(e,"has",t),o}ownKeys(e){return T(e,"iterate",Be(e)?"length":te),Reflect.ownKeys(e)}},er=class extends Bi{constructor(e=!1){super(!0,e)}set(e,t){return ne(`Set operation on key "${String(t)}" failed: target is readonly.`,e),!0}deleteProperty(e,t){return ne(`Delete operation on key "${String(t)}" failed: target is readonly.`,e),!0}},tr=new Js,or=new er,Ye=e=>Reflect.getPrototypeOf(e);function ir(e,t,o){return function(...a){const i=this.__v_raw,s=f(i),r=ke(s),n=e==="entries"||e===Symbol.iterator&&r,d=e==="keys"&&r,c=i[e](...a),l=t?Ne:le;return!t&&T(s,"iterate",d?Gt:te),Fe(Object.create(c),{next(){const{value:p,done:m}=c.next();return m?{value:p,done:m}:{value:n?[l(p[0]),l(p[1])]:l(p),done:m}}})}}function Ke(e){return function(...t){{const o=t[0]?`on key "${t[0]}" `:"";ne(`${Bs(e)} operation ${o}failed: target is readonly.`,f(this))}return e==="delete"?!1:e==="clear"?void 0:this}}function ar(e,t){const o={get(i){const s=this.__v_raw,r=f(s),n=f(i);e||(Z(i,n)&&T(r,"get",i),T(r,"get",n));const{has:d}=Ye(r),c=e?Ne:le;if(d.call(r,i))return c(s.get(i));if(d.call(r,n))return c(s.get(n));s!==r&&s.get(i)},get size(){const i=this.__v_raw;return!e&&T(f(i),"iterate",te),i.size},has(i){const s=this.__v_raw,r=f(s),n=f(i);return e||(Z(i,n)&&T(r,"has",i),T(r,"has",n)),i===n?s.has(i):s.has(i)||s.has(n)},forEach(i,s){const r=this,n=r.__v_raw,d=f(n),c=e?Ne:le;return!e&&T(d,"iterate",te),n.forEach((l,p)=>i.call(s,c(l),c(p),r))}};return Fe(o,e?{add:Ke("add"),set:Ke("set"),delete:Ke("delete"),clear:Ke("clear")}:{add(i){const s=f(this),r=Ye(s),n=f(i),d=!ce(i)&&!de(i)?n:i;return r.has.call(s,d)||Z(i,d)&&r.has.call(s,i)||Z(n,d)&&r.has.call(s,n)||(s.add(d),G(s,"add",d,d)),this},set(i,s){!ce(s)&&!de(s)&&(s=f(s));const r=f(this),{has:n,get:d}=Ye(r);let c=n.call(r,i);c?Po(r,n,i):(i=f(i),c=n.call(r,i));const l=d.call(r,i);return r.set(i,s),c?Z(s,l)&&G(r,"set",i,s,l):G(r,"add",i,s),this},delete(i){const s=f(this),{has:r,get:n}=Ye(s);let d=r.call(s,i);d?Po(s,r,i):(i=f(i),d=r.call(s,i));const c=n?n.call(s,i):void 0,l=s.delete(i);return d&&G(s,"delete",i,void 0,c),l},clear(){const i=f(this),s=i.size!==0,r=ke(i)?new Map(i):new Set(i),n=i.clear();return s&&G(i,"clear",void 0,void 0,r),n}}),["keys","values","entries",Symbol.iterator].forEach(i=>{o[i]=ir(i,e)}),o}function Ui(e,t){const o=ar(e);return(a,i,s)=>i==="__v_isReactive"?!e:i==="__v_isReadonly"?e:i==="__v_raw"?a:Reflect.get(Nt(o,i)&&i in a?o:a,i,s)}var sr={get:Ui(!1)},rr={get:Ui(!0)};function Po(e,t,o){const a=f(o);if(a!==o&&t.call(e,a)){const i=Pi(e);ne(`Reactive ${i} contains both the raw and reactive versions of the same object${i==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var $i=new WeakMap,nr=new WeakMap,Ni=new WeakMap,dr=new WeakMap;function cr(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function mo(e){return de(e)?e:zi(e,!1,tr,sr,$i)}function jt(e){return zi(e,!0,or,rr,Ni)}function zi(e,t,o,a,i){if(!Ue(e))return ne(`value cannot be made ${t?"readonly":"reactive"}: ${String(e)}`),e;if(e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const s=i.get(e);if(s)return s;const r=cr(Pi(e));if(r===0)return e;const n=new Proxy(e,r===2?a:o);return i.set(e,n),n}function Vi(e){return de(e)?Vi(e.__v_raw):!!(e&&e.__v_isReactive)}function de(e){return!!(e&&e.__v_isReadonly)}function ce(e){return!!(e&&e.__v_isShallow)}function lr(e){return e?!!e.__v_raw:!1}function f(e){const t=e&&e.__v_raw;return t?f(t):e}var le=e=>Ue(e)?mo(e):e,Ne=e=>Ue(e)?jt(e):e;function Le(e){return e?e.__v_isRef===!0:!1}L("nextTick",()=>ao);L("dispatch",e=>Ee.bind(Ee,e));L("watch",(e,{evaluateLater:t,cleanup:o})=>(a,i)=>{let s=t(a),n=Uo(()=>{let d;return s(c=>d=c),d},i);o(n)});L("store",Ds);L("data",e=>Yo(e));L("root",e=>lt(e));L("refs",e=>(e._x_refs_proxy||(e._x_refs_proxy=ae(pr(e))),e._x_refs_proxy));function pr(e){let t=[];return E(e,o=>{o._x_refs&&t.push(o._x_refs)}),t}var It={};function Gi(e){return It[e]||(It[e]=0),++It[e]}function ur(e,t){return E(e,o=>{if(o._x_ids&&o._x_ids[t])return!0})}function gr(e,t){e._x_ids||(e._x_ids={}),e._x_ids[t]||(e._x_ids[t]=Gi(t))}L("id",(e,{cleanup:t})=>(o,a=null)=>{let i=`${o}${a?`-${a}`:""}`;return mr(e,i,t,()=>{let s=ur(e,o),r=s?s._x_ids[o]:Gi(o);return a?`${o}-${r}-${a}`:`${o}-${r}`})});Ge((e,t)=>{e._x_id&&(t._x_id=e._x_id)});function mr(e,t,o,a){if(e._x_id||(e._x_id={}),e._x_id[t])return e._x_id[t];let i=a();return e._x_id[t]=i,o(()=>{delete e._x_id[t]}),i}L("el",e=>e);ji("Focus","focus","focus");ji("Persist","persist","persist");function ji(e,t,o){L(t,a=>H(`You can't use [$${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${o}`,a))}x("modelable",(e,{expression:t},{effect:o,evaluateLater:a,cleanup:i})=>{let s=a(t),r=()=>{let l;return s(p=>l=p),l},n=a(`${t} = __placeholder`),d=l=>n(()=>{},{scope:{__placeholder:l}}),c=r();d(c),queueMicrotask(()=>{if(!e._x_model)return;e._x_removeModelListeners.default();let l=e._x_model.get,p=e._x_model.setWithModifiers,m=Mi({get(){return l()},set(b){p(b)}},{get(){return r()},set(b){d(b)}});i(m)})});x("teleport",(e,{modifiers:t,expression:o},{cleanup:a})=>{e.tagName.toLowerCase()!=="template"&&H("x-teleport can only be used on a <template> tag",e);let i=_o(o),s=e.content.cloneNode(!0).firstElementChild;e._x_teleport=s,s._x_teleportBack=e,e.setAttribute("data-teleport-template",!0),s.setAttribute("data-teleport-target",!0),e._x_forwardEvents&&e._x_forwardEvents.forEach(n=>{s.addEventListener(n,d=>{d.stopPropagation(),e.dispatchEvent(new d.constructor(d.type,d))})}),Ve(s,{},e);let r=(n,d,c)=>{c.includes("prepend")?d.parentNode.insertBefore(n,d):c.includes("append")?d.parentNode.insertBefore(n,d.nextSibling):d.appendChild(n)};v(()=>{N(()=>{r(s,i,t),O(s)})()}),e._x_teleportPutBack=()=>{let n=_o(o);v(()=>{r(e._x_teleport,n,t)})},a(()=>v(()=>{s.remove(),ge(s)}))});var hr=document.createElement("div");function _o(e){let t=N(()=>document.querySelector(e),()=>hr)();return t||H(`Cannot find x-teleport element for selector: "${e}"`),t}var qi=()=>{};qi.inline=(e,{modifiers:t},{cleanup:o})=>{t.includes("self")?e._x_ignoreSelf=!0:e._x_ignore=!0,o(()=>{t.includes("self")?delete e._x_ignoreSelf:delete e._x_ignore})};x("ignore",qi);x("effect",N((e,{expression:t},{effect:o})=>{o(R(e,t))}));function fe(e,t,o,a){let i=e,s=d=>a(d),r={},n=(d,c)=>l=>c(d,l);return o.includes("dot")&&(t=fr(t)),o.includes("camel")&&(t=br(t)),o.includes("capture")&&(r.capture=!0),o.includes("window")&&(i=window),o.includes("document")&&(i=document),o.includes("passive")&&(r.passive=o[o.indexOf("passive")+1]!=="false"),s=Yi(o,s),o.includes("prevent")&&(s=n(s,(d,c)=>{c.preventDefault(),d(c)})),o.includes("stop")&&(s=n(s,(d,c)=>{c.stopPropagation(),d(c)})),o.includes("once")&&(s=n(s,(d,c)=>{d(c),i.removeEventListener(t,s,r)})),(o.includes("away")||o.includes("outside"))&&(i=document,s=n(s,(d,c)=>{e.contains(c.target)||c.target.isConnected!==!1&&(e.offsetWidth<1&&e.offsetHeight<1||e._x_isShown!==!1&&d(c))})),o.includes("self")&&(s=n(s,(d,c)=>{c.target===e&&d(c)})),t==="submit"&&(s=n(s,(d,c)=>{c.target._x_pendingModelUpdates&&c.target._x_pendingModelUpdates.forEach(l=>l()),d(c)})),(vr(t)||Ki(t))&&(s=n(s,(d,c)=>{wr(c,o)||d(c)})),i.addEventListener(t,s,r),()=>{i.removeEventListener(t,s,r)}}function Yi(e,t){if(e.includes("debounce")){let o=e[e.indexOf("debounce")+1]||"invalid-wait",a=st(o.split("ms")[0])?Number(o.split("ms")[0]):250;t=Ii(t,a)}if(e.includes("throttle")){let o=e[e.indexOf("throttle")+1]||"invalid-wait",a=st(o.split("ms")[0])?Number(o.split("ms")[0]):250;t=Ri(t,a)}return t}function fr(e){return e.replace(/-/g,".")}function br(e){return e.toLowerCase().replace(/-(\w)/g,(t,o)=>o.toUpperCase())}function st(e){return!Array.isArray(e)&&!isNaN(e)}function Sr(e){return[" ","_"].includes(e)?e:e.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function vr(e){return["keydown","keyup"].includes(e)}function Ki(e){return["contextmenu","click","mouse"].some(t=>e.includes(t))}var yr=["window","document","prevent","stop","once","capture","self","away","outside","passive","dot","camel","preserve-scroll","blur","change","lazy","number","boolean","trim","fill","unintrusive","parent"];function wr(e,t){let o=t.filter((s,r)=>s==="false"&&t[r-1]==="passive"?!1:!yr.includes(s));if(o.includes("debounce")){let s=o.indexOf("debounce");o.splice(s,st((o[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(o.includes("throttle")){let s=o.indexOf("throttle");o.splice(s,st((o[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(o.length===0||o.length===1&&Lo(e.key).includes(o[0]))return!1;const i=["ctrl","shift","alt","meta","cmd","super"].filter(s=>o.includes(s));return o=o.filter(s=>!i.includes(s)),!(i.length>0&&i.filter(r=>((r==="cmd"||r==="super")&&(r="meta"),e[`${r}Key`])).length===i.length&&(Ki(e.type)||Lo(e.key).includes(o[0])))}function Lo(e){if(!e)return[];e=Sr(e);let t={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return t[e]=e,Object.keys(t).map(o=>{if(t[o]===e)return o}).filter(o=>o)}x("model",(e,{modifiers:t,expression:o},{effect:a,cleanup:i})=>{let s=e;t.includes("parent")&&(s=E(e,u=>u!==e));let r=R(s,o),n;typeof o=="string"?n=R(s,`${o} = __placeholder`):typeof o=="function"&&typeof o()=="string"?n=R(s,`${o()} = __placeholder`):n=()=>{};let d=()=>{let u;return r(y=>u=y),Wo(u)?u.get():u},c=u=>{let y;r(C=>y=C),Wo(y)?y.set(u):n(()=>{},{scope:{__placeholder:u}})};typeof o=="string"&&e.type==="radio"&&v(()=>{e.hasAttribute("name")||e.setAttribute("name",o)});let l=t.includes("change")||t.includes("lazy"),p=t.includes("blur"),m=t.includes("enter"),b=l||p||m,k;if($)k=()=>{};else if(b){let u=[],y=C=>c(Xe(e,t,C,d()));if(l&&u.push(fe(e,"change",t,y)),p&&(u.push(fe(e,"blur",t,y)),e.form)){let C=e.form,z=()=>y({target:e});C._x_pendingModelUpdates||(C._x_pendingModelUpdates=[]),C._x_pendingModelUpdates.push(z),i(()=>{C._x_pendingModelUpdates&&C._x_pendingModelUpdates.splice(C._x_pendingModelUpdates.indexOf(z),1)})}m&&u.push(fe(e,"keydown",t,C=>{C.key==="Enter"&&y(C)})),k=()=>u.forEach(C=>C())}else{let u=e.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(e.type)?"change":"input";k=fe(e,u,t,y=>{c(Xe(e,t,y,d()))})}if(t.includes("fill")&&([void 0,null,""].includes(d())||it(e)&&Array.isArray(d())||e.tagName.toLowerCase()==="select"&&e.multiple)&&c(Xe(e,t,{target:e},d())),e._x_removeModelListeners||(e._x_removeModelListeners={}),e._x_removeModelListeners.default=k,i(()=>e._x_removeModelListeners.default()),e.form){let u=fe(e.form,"reset",[],y=>{ao(()=>e._x_model&&e._x_model.set(Xe(e,t,{target:e},d())))});i(()=>u())}if(e._x_model={get(){return d()},set(u){c(u)},setWithModifiers:Yi(t,c)},e._x_forceModelUpdate=u=>{u===void 0&&typeof o=="string"&&o.match(/\./)&&(u=""),v(()=>{it(e)?Array.isArray(u)?e.checked=u.some(y=>y==e.value):e.checked=!!u:no(e)?typeof u=="boolean"?e.checked=Qe(e.value)===u:e.checked=e.value==u:xi(e,"value",u)})},e.tagName==="SELECT"){let u=new MutationObserver(()=>{e._x_forceModelUpdate(d())});u.observe(e,{childList:!0}),i(()=>u.disconnect())}a(()=>{let u=d();t.includes("unintrusive")&&document.activeElement.isSameNode(e)||e._x_forceModelUpdate(u)})});function Xe(e,t,o,a){return v(()=>{if(o instanceof CustomEvent&&o.detail!==void 0)return o.detail!==null&&o.detail!==void 0?o.detail:o.target.value;if(it(e))if(Array.isArray(a)){let i=null;return t.includes("number")?i=Rt(o.target.value):t.includes("boolean")?i=Qe(o.target.value):i=o.target.value,o.target.checked?a.includes(i)?a:a.concat([i]):a.filter(s=>!xr(s,i))}else return o.target.checked;else{if(e.tagName.toLowerCase()==="select"&&e.multiple)return t.includes("number")?Array.from(o.target.selectedOptions).map(i=>{let s=i.value||i.text;return Rt(s)}):t.includes("boolean")?Array.from(o.target.selectedOptions).map(i=>{let s=i.value||i.text;return Qe(s)}):Array.from(o.target.selectedOptions).map(i=>i.value||i.text);{let i;return no(e)?o.target.checked?i=o.target.value:i=a:i=o.target.value,t.includes("number")?Rt(i):t.includes("boolean")?Qe(i):t.includes("trim")?i.trim():i}}})}function Rt(e){let t=e?parseFloat(e):null;return Cr(t)?t:e}function xr(e,t){return e==t}function Cr(e){return!Array.isArray(e)&&!isNaN(e)}function Wo(e){return e!==null&&typeof e=="object"&&typeof e.get=="function"&&typeof e.set=="function"}x("cloak",e=>{if($)return e.removeAttribute(se("cloak"));queueMicrotask(()=>v(()=>e.removeAttribute(se("cloak"))))});Si(()=>`[${se("init")}]`);x("init",N((e,{expression:t},{evaluate:o})=>typeof t=="string"?!!t.trim()&&o(t,{},!1):o(t,{},!1)));x("text",(e,{expression:t},{effect:o,evaluateLater:a})=>{let i=a(t);o(()=>{i(s=>{v(()=>{e.textContent=s})})})});x("html",(e,{expression:t},{effect:o,evaluateLater:a})=>{let i=a(t);o(()=>{i(s=>{v(()=>{Array.from(e.children).forEach(r=>ge(r)),e.innerHTML=s??"",e._x_ignoreSelf=!0,O(e),delete e._x_ignoreSelf})})},{priority:"structural"})});to(si(":",ri(se("bind:"))));var Xi=(e,{value:t,modifiers:o,expression:a,original:i},{effect:s,cleanup:r})=>{if(!t){let d={};Es(d),R(e,a)(l=>{Ti(e,l,i)},{scope:d});return}if(t==="key")return Ar(e,a);if(e._x_inlineBindings&&e._x_inlineBindings[t]&&e._x_inlineBindings[t].extract)return;let n=R(e,a);s(()=>n(d=>{d===void 0&&typeof a=="string"&&a.match(/\./)&&(d=""),v(()=>xi(e,t,d,o))})),r(()=>{e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedStyles&&e._x_undoAddedStyles()})};Xi.inline=(e,{value:t,modifiers:o,expression:a})=>{t&&(e._x_inlineBindings||(e._x_inlineBindings={}),e._x_inlineBindings[t]={expression:a,extract:!1})};x("bind",Xi);function Ar(e,t){e._x_keyExpression=t}bi(()=>`[${se("data")}]`);var K=Symbol();x("data",(e,{expression:t},{cleanup:o})=>{if(Rr(e))return;let a=e[K];if((a==null?void 0:a.expression)===t)return;t=t===""?"{}":t;let i={};He(i,e);let s={};Ps(s,i);let r=ee(e,t,{scope:s});(r===void 0||r===!0)&&(r={}),He(r,e);let n;if(a!=null&&a.reactiveData){n=a.reactiveData,Ir(n,r);let c={expression:t};e[K]=c,queueMicrotask(()=>{e[K]===c&&delete e[K]})}else n=ve(r);Jt(n,o);let d=Ve(e,n);N(()=>{n.init&&ee(e,n.init)})(),o(()=>{n.destroy&&ee(e,n.destroy),d();let c={reactiveData:n};e[K]=c,queueMicrotask(()=>{e[K]===c&&delete e[K]})})});function Ir(e,t){Object.keys(t).forEach(o=>{let a=Object.getOwnPropertyDescriptor(t,o),i=Object.getOwnPropertyDescriptor(e,o);a.get||a.set||i!=null&&i.get||i!=null&&i.set?(i&&delete e[o],i||(e[o]=void 0),a.get||a.set?Object.defineProperty(e,o,a):e[o]=t[o]):e[o]=t[o]}),Object.keys(e).filter(o=>!Object.prototype.hasOwnProperty.call(t,o)).forEach(o=>delete e[o])}Ge((e,t)=>{e._x_dataStack&&(t._x_dataStack=e._x_dataStack,t.setAttribute("data-has-alpine-state",!0))});function Rr(e){return $?Ht?!0:e.hasAttribute("data-has-alpine-state"):!1}x("show",(e,{modifiers:t,expression:o},{effect:a})=>{let i=R(e,o);e._x_doHide||(e._x_doHide=()=>{v(()=>{e.style.setProperty("display","none",t.includes("important")?"important":void 0)})}),e._x_doShow||(e._x_doShow=()=>{v(()=>{e.style.length===1&&e.style.display==="none"?e.removeAttribute("style"):e.style.removeProperty("display")})});let s=()=>{e._x_doHide(),e._x_isShown=!1},r=()=>{e._x_doShow(),e._x_isShown=!0},n=()=>setTimeout(r),d=Ut(p=>p?r():s(),p=>{typeof e._x_toggleAndCascadeWithTransitions=="function"?e._x_toggleAndCascadeWithTransitions(e,p,r,s):p?n():s()}),c,l=!0;a(()=>i(p=>{!l&&p===c||(t.includes("immediate")&&(p?n():s()),d(p),c=p,l=!1)}))});x("for",N((e,{expression:t},{effect:o,cleanup:a})=>{let i=Tr(t),s=R(e,i.items),r=R(e,e._x_keyExpression||"index");e._x_lookup=new Map,o(()=>Dr(e,i,s,r),{priority:"structural"}),a(()=>{e._x_lookup.forEach(n=>v(()=>{ge(n),n.remove()})),delete e._x_lookup,delete e._x_lastRenderedEl})}));function Mr(e){return t=>{Object.entries(t).forEach(([o,a])=>{e[o]=a})}}function Dr(e,t,o,a){o(i=>{kr(i)&&(i=Array.from({length:i},(c,l)=>l+1)),i==null&&(i=[]),i instanceof Set&&(i=Array.from(i)),i instanceof Map&&(i=Array.from(i));let s=e._x_lookup,r=new Map;e._x_lookup=r;let n=Pr(i),d=Object.entries(i).map(([c,l])=>{n||(c=parseInt(c));let p=Er(t,l,c,i),m;return a(b=>{typeof b=="object"&&H("x-for key cannot be an object, it must be a string or an integer",e),s.has(b)&&(r.set(b,s.get(b)),s.delete(b)),m=b},{scope:{index:c,...p}}),[m,p]});v(()=>{s.forEach(p=>{ge(p),p.remove()});let c=new Set,l=e;d.forEach(([p,m])=>{if(r.has(p)){let u=r.get(p);u._x_refreshXForScope(m),l.nextElementSibling!==u&&(l.nextElementSibling&&u.replaceWith(l.nextElementSibling),l.after(u)),l=u,u._x_currentIfEl&&(u.nextElementSibling!==u._x_currentIfEl&&l.after(u._x_currentIfEl),l=u._x_currentIfEl);return}e.content.children.length>1&&H("x-for templates require a single root element, additional elements will be ignored.",e);let b=document.importNode(e.content,!0).firstElementChild,k=ve(m);Ve(b,k,e),b._x_refreshXForScope=Mr(k),r.set(p,b),c.add(b),l.after(b),l=b}),c.forEach(p=>O(p)),l!==e?e._x_lastRenderedEl=l:delete e._x_lastRenderedEl})})}function Tr(e){let t=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,o=/^\s*\(|\)\s*$/g,a=/([\s\S]*?)\b(?:in|of)\b([\s\S]*)/,i=e.match(a);if(!i)return;let s={};s.items=i[2].trim();let r=i[1].replace(o,"").trim(),n=r.match(t);return n?(s.item=r.replace(t,"").trim(),s.index=n[1].trim(),n[2]&&(s.collection=n[2].trim())):s.item=r,s}function Er(e,t,o,a){let i={};return/^\[.*\]$/.test(e.item)&&Array.isArray(t)?e.item.replace("[","").replace("]","").split(",").map(r=>r.trim()).forEach((r,n)=>{i[r]=t[n]}):/^\{.*\}$/.test(e.item)&&!Array.isArray(t)&&typeof t=="object"?e.item.replace("{","").replace("}","").split(",").map(r=>r.trim()).forEach(r=>{i[r]=t[r]}):i[e.item]=t,e.index&&(i[e.index]=o),e.collection&&(i[e.collection]=a),i}function kr(e){return typeof e!="object"&&!isNaN(e)}function Pr(e){return typeof e=="object"&&!Array.isArray(e)}function Zi(){}Zi.inline=(e,{expression:t},{cleanup:o})=>{let a=lt(e);a&&(a._x_refs||(a._x_refs={}),a._x_refs[t]=e,o(()=>delete a._x_refs[t]))};x("ref",Zi);x("if",N((e,{expression:t},{effect:o,cleanup:a})=>{e.tagName.toLowerCase()!=="template"&&H("x-if can only be used on a <template> tag",e);let i=R(e,t),s=()=>{if(e._x_currentIfEl)return e._x_currentIfEl;let n=e.content.cloneNode(!0).firstElementChild;return Ve(n,{},e),v(()=>{e.after(n),O(n)}),e._x_currentIfEl=n,e._x_lastRenderedEl=n,e._x_undoIf=()=>{v(()=>{ge(n),n.remove()}),delete e._x_currentIfEl,delete e._x_lastRenderedEl},n},r=()=>{e._x_undoIf&&(e._x_undoIf(),delete e._x_undoIf)};o(()=>i(n=>{n?s():r()}),{priority:"structural"}),a(()=>e._x_undoIf&&e._x_undoIf())}));x("id",(e,{expression:t},{evaluate:o})=>{o(t).forEach(i=>gr(e,i))});Ge((e,t)=>{e._x_ids&&(t._x_ids=e._x_ids)});to(si("@",ri(se("on:"))));x("on",N((e,{value:t,modifiers:o,expression:a},{cleanup:i})=>{let s=a?R(e,a):()=>{};e.tagName.toLowerCase()==="template"&&(e._x_forwardEvents||(e._x_forwardEvents=[]),e._x_forwardEvents.includes(t)||e._x_forwardEvents.push(t));let r=fe(e,t,o,n=>{s(()=>{},{scope:{$event:n},params:[n]})});i(()=>r())}));ut("Collapse","collapse","collapse");ut("Intersect","intersect","intersect");ut("Focus","trap","focus");ut("Mask","mask","mask");function ut(e,t,o){x(t,a=>H(`You can't use [x-${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${o}`,a))}we.setEvaluator(_a);we.setRawEvaluator(Fa);we.setReactivityEngine({reactive:mo,effect:(e,t={})=>{let o;return o=zs(e,{scheduler:()=>{o&&(t.scheduler?t.scheduler(o):o())}}),o},release:Vs,raw:f});var _r=we,Qi=_r;/*! Bundled license information:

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
*/const w="https://assets.raggiesoft.com/desktop-apps/windows/apps",ho=`${w}/installer-studio`,A="https://assets.raggiesoft.com/raggiesoft-studio/boxes",Lr="https://assets.raggiesoft.com/raggiesoft-studio/logo/raggiesoft-studio-logo.svg",Wr=`${A}/box-raggiesoft-studio-suite.png`,Hr=`${A}/box-installer-studio.png`,Or=`${A}/box-training-studio.png`,Fr=`${A}/box-help-studio.png`,Br=`${A}/box-document-studio.png`,Ur=`${A}/box-localization-studio.png`,$r=`${A}/box-launcher-studio.png`,Nr=`${A}/box-showcase-studio.png`,zr=`${A}/box-publishing-studio.png`,Vr=`${A}/box-audio-studio.png`,Ji=`${w}/publishing-studio/releases/v0.1.0`,Gr=`${Ji}/raggiesoft-publishing-studio-v0.1.0-setup.exe`,jr=`${Ji}/raggiesoft-publishing-studio-v0.1.0-offline-setup.exe`,We=`${w}/raggiesoft-studio-suite/releases/v0.1.0`,ze=`${We}/raggiesoft-studio-suite-v0.1.0-setup.exe`,qr=`${We}/raggiesoft-studio-suite-v0.1.0-offline-setup.exe`,D=`${ho}/releases/v0.1.0`,pe=`${D}/raggiesoft-installer-studio-v0.1.0-setup.exe`,xe=`${D}/raggiesoft-installer-studio-v0.1.0-offline-setup.exe`,Mt="https://assets.raggiesoft.com/desktop-apps/windows/studio-apps-manifest.json",S=`${ho}/screenshots`,Ze="https://assets.raggiesoft.com/raggiesoft-studio/mockups",Q="https://assets.raggiesoft.com/raggiesoft-studio/previews",Je="https://github.com/raggiesoft/installer-studio",Yr="https://github.com/raggiesoft/accessibility-studio",Kr="/installer-studio/vpat/raggiesoft-installer-studio-vpat-2.5.html",Xr="Fictitious Persons & Entities Disclaimer: All sample narrative characters, bands (including The Stardust Engine), biographies, universities (including Commonwealth Polytechnic Institute / CPI, Virginia Dominion University / VDU, The Forgers, and The Crucible), corporations (including OmniCorp, Apex Records, Prairie Coachworks, and Sainte-Claire), transit agencies (BRT and CVTA), in-universe legal filings, and events referenced in RaggieSoft sample content packs are works of fiction. In real life, RaggieSoft, RaggieSoft Home, RaggieSoft Studio, RaggieSoft Media, Engine Room Records, Ocean View Archives, and RaggieSoft Story Crossroads are unincorporated personal creative and software imprints of Michael P. Ragsdale (not registered corporations or LLCs).",P={dialogId:"dlg-box-suite-complete",imgUrl:`${A}/box-raggiesoft-studio-suite.png`,badge:"Collector’s Slipcase • Complete 8-Product Enterprise & Publisher Suite",title:"RaggieSoft Studio — Complete Eight-Tool Workstation Suite",alt:"3D 1990s-style Collector’s Edition retail box for RaggieSoft Studio Suite featuring eight jewel-toned crystalline obelisks converging around a brass armillary sphere over a perspective grid, embossed 8-Tools Enterprise Edition gold foil seal, and eight-color spine wrap.",detailHtml:"Anchored by our flagship <strong>Installer Studio v0.1.0</strong>, <strong>RaggieSoft Studio Suite v0.1.0</strong>, and <strong>Accessibility Studio v0.1.0</strong>, expanded with <strong>Training Studio v0.1.0</strong> (bandwidth-proof SCORM 1.2, 2004, xAPI &amp; cmi5 courseware), <strong>Help Studio v0.1.0</strong> (<code>.CHM</code> / <code>.hlp</code> migration &amp; native <code>F1</code> clients), <strong>Showcase Studio v0.1.0</strong>, <strong>Document Studio</strong> (<code>PDF/UA-1</code>), <strong>Localization Studio</strong>, and <strong>Launcher Studio</strong>."},Zr=[{dialogId:"dlg-box-installer",imgUrl:`${A}/box-installer-studio.png`,badge:"1 • Flagship v0.1.0 Shipping • Convertible UI & .ico Suite",title:"RaggieSoft Installer Studio",alt:"3D 1990s-style retail box for RaggieSoft Installer Studio featuring interlocking chrome, brass, and royal-cobalt glass puzzle cubes and gears above a perspective blueprint grid.",summaryHtml:"<strong>Install Without Limits.</strong> Zero-dependency static <code>/MT</code> Win32 C++20 visual IDE with <strong>3-Mode Convertible Commercial UI</strong>, <strong>11 Multi-DPI <code>.ico</code> Assets</strong>, <strong>Dialog Sampler</strong>, &amp; CLI compiling <code>x64</code> &amp; <code>ARM64</code> <code>.msi</code>, <strong>RaggieScript MSI</strong>, <strong>Read-Only Verified Add-Ons</strong>, &amp; <strong>Unified Suites</strong>.",detailHtml:"28 years in the making (since the 1998 Visual Basic 6.0 Package &amp; Deployment Wizard): live-switchable <em>Workstation Classic</em>, <em>Fluent Compact (<code>Ctrl+P</code>)</em>, &amp; <em>Tabbed Ribbon</em> chrome, 11 <code>16px</code>&ndash;<code>256px</code> ARGB <code>.ico</code> assets, all 11 wizard styles selectable across every project type, interactive <code>DialogSampler.exe</code>, <code>[HostApp]</code> read-only location verification, DVD/Web Workload Suites, <code>RsscMsiCa.dll</code>, <code>RsPatch.exe</code>, DRY <code>RsUpdate.exe</code>, offline ECDSA <code>.rswlic</code> licensing, and read/write <code>MSI Prism</code>.",actionHref:"/installer-studio",actionLabel:"Installer Studio Hub →",secondaryHref:"/download#installer-studio",secondaryLabel:"Download v0.1.0"},{dialogId:"dlg-box-a11y",imgUrl:`${A}/box-accessibility-studio.png`,badge:"2 • v0.1.0 Shipping (.NET 11) • .a11yproj",title:"RaggieSoft Accessibility Studio",alt:"3D 1990s-style retail box for RaggieSoft Accessibility Studio featuring a crystal optical prism refracting light into emerald, gold, and sapphire pathways above a golden bridge arch.",summaryHtml:"<strong>Audit, Diff &amp; Refactor WCAG 2.2.</strong> Source-level HTML5, WAI-ARIA, CSS contrast, and WebVTT caption IDE with Monaco side-by-side Guided Fix diffs, live Chromium emulation, and headless CI/CD SARIF 2.1.0 gates.",detailHtml:"Pinpoints exact 1-based line and column violations across web portals, templates, and caption tracks, previews safe source fixes before touching disk, and exports executive HTML5 &amp; Revised Section 508 matrices.",actionHref:"/accessibility-studio",actionLabel:"Accessibility Studio →",secondaryHref:"/download",secondaryLabel:"Download v0.1.0"},{dialogId:"dlg-box-training",imgUrl:`${A}/box-training-studio.png`,badge:"3 • v0.1.0 Shipping (.NET 11) • .rstp",title:"RaggieSoft Training Studio",alt:"3D 1990s-style retail box for RaggieSoft Training Studio featuring a brushed-brass and royal-amethyst crystal lighthouse-chronometer beacon radiating golden checkpoint rings and soundwave arcs.",summaryHtml:"<strong>Bandwidth-Proof SCORM 1.2 &amp; 2004.</strong> Compiles plain-text <code>.rstp</code> + Markdown slides, compact Opus/AAC audio, and verified <code>.vtt</code> captions into <code>&lt;50 KB</code> proxy-resilient players with offline checkpoint queues and Auto-VPAT 2.5.",detailHtml:"Built to replace 400 MB progressive MP4 compliance courses that stall on Oracle Taleo and Workday WAN links—featuring atomic 10-second cue commits, locked forward scrubbers, and a compile-time WCAG 2.2 AA gate.",actionHref:"/training-studio",actionLabel:"Try Live LMS Demo →"},{dialogId:"dlg-box-help",imgUrl:`${A}/box-help-studio.png`,badge:"4 • v0.1.0 Static C++20 Shipping • .rshp / .rssc / .chm / .hlp",title:"RaggieSoft Help Studio",alt:"3D 1990s-style retail box for RaggieSoft Help Studio featuring an illuminated crystal codex on a bronze pedestal beneath floating golden index folders and a brass compass rose.",summaryHtml:"<strong>Modern Offline F1 Help + 3-Column Reference Portals + .CHM/.HLP Rescue.</strong> Imports legacy HTML Help (<code>.chm</code>, <code>.hhp</code>) AND 1990s WinHelp (<code>.hlp</code>, <code>.cnt</code>, Word <code>.rtf</code>) into modular <code>.rshm</code> packs, single-EXE <code>Help.exe</code> viewers, and searchable Reference Portals.",detailHtml:"100% static <code>/MT</code> Win32 C++20 across <code>x64</code> &amp; <code>ARM64</code>: 9-view IDE with <code>use help;</code> <code>RaggieScript</code> sandbox, offline <code>.rswlic</code> ECDSA P-256 licensing, Cross-Suite Federated Search, sub-5ms Named Pipe <code>F1</code> routing, and Auto-VPAT 2.5.",actionHref:"/help-studio",actionLabel:"Explore Help Studio →"},{dialogId:"dlg-box-document",imgUrl:`${A}/box-document-studio.png`,badge:"5 • Architecture Preview • .rsdp",title:"RaggieSoft Document Studio",alt:"3D 1990s-style retail box for RaggieSoft Document Studio featuring ruby-garnet crystal tablets and golden hierarchical tag-tree pyramids over a crimson-obsidian grid.",summaryHtml:"<strong>Tagged PDF/UA-1 Without Tag-Tree Pain.</strong> Compiles plain-text <code>.rsdp</code> manifests and Markdown into machine-verified ISO 14289-1 <code>PDF/UA-1</code> manuals, policies, certificates, and Section 508 / ADA Title II forms.",detailHtml:"Eliminates hours of manual Acrobat tag-tree repair every time a municipal policy, employee handbook, or board packet changes—enforcing reading order, table header scopes, and alt text at compile time.",actionHref:"/document-studio",actionLabel:"Explore Document Studio →"},{dialogId:"dlg-box-localization",imgUrl:`${A}/box-localization-studio.png`,badge:"6 • Architecture Preview • .rsloc",title:"RaggieSoft Localization Studio",alt:"3D 1990s-style retail box for RaggieSoft Localization Studio featuring a sapphire-indigo crystal polyhedron encircled by three brass orbital rings and mirrored crystal prisms.",summaryHtml:"<strong>Safe App, Installer &amp; Caption Translation.</strong> Side-by-side <code>.RESX</code>, <code>XLIFF 2.1</code>, <code>.rsip</code>, <code>.rstp</code>, and multilingual <code>WebVTT</code> IDE with locked format tokens, <code>&amp;</code> mnemonic clash checks, and <code>BCP 47</code> gates.",detailHtml:"Prevents broken <code>{0}</code> / <code>$(ARCH)</code> placeholders, duplicate keyboard accelerators, and unreadable <code>&gt;25 CPS</code> translated closed captions across desktop software, installers, and training modules.",actionHref:"/localization-studio",actionLabel:"Explore Localization →"},{dialogId:"dlg-box-launcher",imgUrl:`${A}/box-launcher-studio.png`,badge:"7 • Design Preview • .rslp",title:"RaggieSoft Launcher Studio",alt:"3D 1990s-style retail box for RaggieSoft Launcher Studio featuring a chrome and electric-cyan glass astrolabe launching golden spheres across an indigo wireframe globe.",summaryHtml:"<strong>White-Label Desktop App Hubs.</strong> Visual IDE &amp; <code>.rslp</code> compiler for building publisher-branded Windows 11 app shelves and <code>SHA-256</code> + Authenticode-verified delta updaters hosted on any static CDN.",detailHtml:"Inspired by our production RaggieSoft Launcher: zero database servers, zero forced user accounts, zero store gatekeepers, and native <code>x64</code> &amp; <code>ARM64</code> update verification.",actionHref:"/launcher-studio",actionLabel:"Explore Launcher Studio →"},{dialogId:"dlg-box-showcase",imgUrl:`${A}/box-showcase-studio.png`,badge:"8 • v0.1.0 Static C++20 Shipping • .rssp + .rssc",title:"RaggieSoft Showcase Studio",alt:"3D 1990s-style retail box for RaggieSoft Showcase Studio featuring an iridescent optical disc, ruby sphere, teal crystal pyramid, and brass soundwave ribbon.",summaryHtml:"<strong>Accessible Collector Menus &amp; Bespoke Installers.</strong> Compiles <code>.rssp</code> manifests into zero-dependency static <code>/MT</code> Win32 C++20 launchpads—supporting 1990s painted <code>.BMP</code> CD-ROM art, Windows 11 <code>FluentMica</code>, and shared DRY Studio Dialog Designers.",detailHtml:"100% static <code>/MT</code> Win32 C++20 across <code>x64</code> &amp; <code>ARM64</code>: shares <code>RaggieSoftVisualCanvas.hpp</code> DRY with Installer Studio, backs rectangular &amp; polygon hotspots with Win32 <code>BUTTON</code> UIA peers, decodes Media Foundation + <code>.vtt</code> audio, and packs rollback-safe <code>_support\\</code> canvas setups.",actionHref:"/showcase-studio",actionLabel:"Explore Showcase Studio →"}],oe={showcase90s:{dialogId:"dlg-mockup-showcase-90s",imgUrl:`${Ze}/mockup-showcase-1990s-bmp-a11y.png`,badge:"Showcase Studio Runtime • 1990s .BMP Mode + WCAG 2.2 AA Safeguards",title:"1990s Painted .BMP CD-ROM Showcase — Upgraded with Modern Accessibility",alt:"RaggieSoft Showcase Studio 1990s painted bitmap CD-ROM collector menu displaying classic 3D beveled artwork over a teal wash alongside a high-contrast dual-ring keyboard focus indicator, Alt+Key mnemonics, UI Automation screen-reader readout, and Windows High-Contrast override status bar.",summaryHtml:"Preserves the beloved <code>640&times;480</code> / <code>800&times;600</code> painted <code>.BMP</code> CD-ROM look on a classic <code>#008080</code> desktop wash while backing every painted hotspot with an invisible Win32 <code>BUTTON</code> UI Automation proxy, dual-ring <code>Tab</code> / 4-way arrow focus, muted-by-default captioned audio, and instant <code>SPI_GETHIGHCONTRAST</code> override.",detailHtml:"In the 1990s, painted bitmap menus were completely inaccessible to blind, low-vision, and keyboard-only users because buttons were just flat pixels on a single background image. Showcase Studio solves this cleanly in Win32 C++20: authors place rectangular or polygon hotspots over any retro <code>.BMP</code>/<code>.PNG</code> canvas, and the runtime creates real windowless/child UI Automation <code>Button</code> peers with <code>Alt+Key</code> mnemonics, dual black/gold high-contrast focus frames, and automatic OS Contrast Theme fallback."},showcaseModern:{dialogId:"dlg-mockup-showcase-modern",imgUrl:`${Ze}/mockup-showcase-modern-fluent.png`,badge:"Showcase Studio Runtime • Windows 11 Fluent Mica 16:9 Mode",title:"Modern Windows 11 Fluent Mica 16:9 Collector’s Edition Launchpad",alt:"RaggieSoft Showcase Studio modern widescreen 16:9 Windows 11 FluentMica collector launchpad showing left category navigation, cosmic hero banner, accessible action cards for installing desktop apps, opening offline books, and playing captioned bonus tracks.",summaryHtml:"Compiles the exact same <code>.rssp</code> project structure into a crisp Per-Monitor V2 DPI Windows 11 <code>DWMSBT_MAINWINDOW</code> Mica launchpad with rounded <code>8px</code> action cards, live Light &harr; Dark palette switching, and one-click handoff to signed <code>Setup.exe</code> packages.",detailHtml:"Designed for USB box sets, downloadable ISO collector editions, multi-package suite front-ends, offline press kits, and museum or classroom kiosks—booting in under 40ms from static <code>/MT</code> C++20 on <code>x64</code> and <code>ARM64</code> with zero browser engine bloat."},showcaseIde:{dialogId:"dlg-mockup-showcase-ide",imgUrl:`${Ze}/mockup-showcase-studio-ide.png`,badge:"ShowcaseStudio.exe • Visual Page, Hotspot & Focus-Matrix IDE",title:"ShowcaseStudio.exe — Visual Canvas, 4-Way Focus Graph & WCAG Inspector",alt:"RaggieSoft Showcase Studio Win32 C++20 IDE mockup showing the Pages and Assets tree on the left, central interactive hotspot canvas with directional Up/Down/Left/Right focus arrows, and right-hand Inspector with UI Automation labels and High-Contrast preview.",summaryHtml:"Author multi-page interactive menus visually with a hierarchical <code>Pages &amp; Assets</code> tree, visual 4-way arrow/D-pad focus-routing overlays, live WCAG 2.2 AA accessibility lint gates, and a 100% comment-preserving plain-text <code>.rssp</code> manifest.",detailHtml:"Borrowing the best ideas from classic card-based multimedia builders and set-top disc authoring tools, the central canvas draws explicit directional focus links (<code>FocusUp</code>, <code>FocusDown</code>, <code>FocusLeft</code>, <code>FocusRight</code>) and refuses to compile unlabeled hotspots unless every interactive region exposes a human-readable UI Automation name."},launcherIde:{dialogId:"dlg-mockup-launcher-ide",imgUrl:`${Ze}/mockup-launcher-studio-ide.png`,badge:"LauncherStudio.exe • White-Label Desktop Hub & Static-CDN Updater IDE",title:"LauncherStudio.exe — Branded Desktop App Hub & Catalog Compiler",alt:"RaggieSoft Launcher Studio IDE mockup showing the Catalog Channels and App Shelves tree on the left, live branded Publisher Hub preview in the center with Install and Update tiles, and SHA-256 + Authenticode static-CDN settings on the right.",summaryHtml:"Design your own zero-account, custom-branded Windows 11 desktop application hub, offline eBook/audio library shelf, and static-CDN delta updater using diff-friendly <code>.rslp</code> manifests—with live Light/Dark/High-Contrast WCAG 2.2 AA verification.",detailHtml:"Publish a static signed <code>catalog.json</code> alongside your <code>.msi</code>, <code>.msp</code>, or <strong>RaggieScript EXE</strong> (<code>Engine = raggiescript</code>) packages on any HTTPS server, S3 bucket, or Cloudflare R2 bucket—zero database servers to maintain, zero forced customer logins, and mandatory <code>SHA-256</code> + <code>WinVerifyTrust</code> signature verification before any update executes."}},fo=[{dialogId:"dlg-v0100-ui-classic",imgUrl:`${S}/v0100-ide-classic-ui.png`,badge:"New in v0.1.0 • Mode 1: Workstation Classic",title:"Convertible UI Mode 1: Workstation Classic (Menu Bar + Vector Icon Toolbar)",alt:"RaggieSoft Installer Studio v0.1.0 running in Workstation Classic UI mode showing the custom InstallerStudio.ico title-bar icon, Dark Menu Bar (File, View, Wizards, Build, Tools, Help), grouped multi-DPI vector toolbar with Royal Cobalt Build split-button, flush 28px Features mini-toolbar, and 24px status bar.",summaryHtml:"<strong>Commercial Workstation Chrome:</strong> Retires prototype text-button grids in favor of an owner-drawn Dark/Light/High-Contrast Menu Bar (with <code>&amp;Help</code> strictly rightmost), grouped multi-DPI GDI+ vector toolbar icons, a <code>[&#9654; Build &#9662;]</code> split-button, flush <code>28px</code> in-pane mini-toolbars, and a clickable <code>24px</code> status bar.",detailHtml:"Every Studio workstation opens <code>SW_SHOWMAXIMIZED</code> by default and draws toolbar icons mathematically at the active monitor DPI (<code>100%&ndash;250%</code>) so moving windows between laptop and external displays stays razor-sharp with zero blurry bitmaps.",actionHref:"https://raggiesoft.dev/ui-shell",actionLabel:"Try Live Interactive Shell →"},{dialogId:"dlg-v0100-ui-compact",imgUrl:`${S}/v0100-ide-compact-ui.png`,badge:"New in v0.1.0 • Mode 2: Fluent Compact (Ctrl+P)",title:"Convertible UI Mode 2: Fluent Compact + Instant Ctrl+P Quick Jump",alt:"RaggieSoft Installer Studio v0.1.0 running in Fluent Compact UI mode showing inline top menus, centered Search views, commands, or symbols (Ctrl+P) quick-jump pill, UI mode switcher button, and compact 38px command strip.",summaryHtml:"<strong>Maximum Vertical Workspace:</strong> Unifies the menu strip and a centered <code>Ctrl+P</code> Quick Command &amp; View Search pill into a single compact header above a slim <code>38px</code> command strip—giving <code>SysTreeView32</code> hierarchies, Dialog Designers, and <code>RaggieScript</code> editors maximum vertical room.",detailHtml:"Press <code>Ctrl+P</code> from anywhere in the IDE to fuzzy-jump straight to any of the 12 authoring views, launch any of the 8 guided AeroWizards, or run packaging and validation commands without touching the mouse.",actionHref:"/installer-studio/screenshots",actionLabel:"Full Screenshot Tour →"},{dialogId:"dlg-v0100-ui-ribbon",imgUrl:`${S}/v0100-ide-ribbon-ui.png`,badge:"New in v0.1.0 • Mode 3: Tabbed Ribbon (42px / 76px)",title:"Convertible UI Mode 3: LibreOffice-Style Category Tabs & Expanded Ribbon",alt:"RaggieSoft Installer Studio v0.1.0 running in Tabbed Ribbon UI mode showing Home, Wizards, Packaging, RaggieScript, and Help category tabs with expanded 76px large vector icons and clear text labels.",summaryHtml:"<strong>Discoverable Category Tabs:</strong> Groups commands into clean <em>Home</em>, <em>Wizards</em>, <em>Packaging</em>, <em>RaggieScript</em>, and <em>Help</em> category tabs—toggleable in one click between a <code>42px</code> Simplified Single-Row Ribbon and a <code>76px</code> Expanded Labeled Ribbon.",detailHtml:"Users can also keep the classic Menu Bar pinned above the Tabbed Ribbon via <em>View &rarr; User Interface...</em> so traditional <code>Alt+F</code> / <code>Alt+B</code> / <code>Alt+H</code> mnemonics remain visible alongside visual ribbon groups.",actionHref:"/download#installer-studio",actionLabel:"Download v0.1.0 →"},{dialogId:"dlg-v0100-ui-switcher",imgUrl:`${S}/v0100-ui-switcher-dialog.png`,badge:"New in v0.1.0 • Per-Tool or Suite-Wide Sync",title:"Zero-Restart UI Mode Chooser — Per-Tool or Across All Studio Apps",alt:"Select User Interface Mode modal dialog in RaggieSoft Installer Studio v0.1.0 showing Workstation Classic, Fluent Compact, and Tabbed Ribbon radio choices, ribbon customization checkboxes, and unclipped Apply to RaggieSoft Installer Studio and Apply to All RaggieSoft Studio Apps buttons.",summaryHtml:"<strong>Your Workflow, Your Choice:</strong> Open <em>View &rarr; User Interface...</em> (or click the right-hand <code>UI &#9662;</code> pill) to apply your preferred layout <strong>just to the current tool</strong> or <strong>across all RaggieSoft Studio workstations</strong> in under 16ms—with zero restart!",detailHtml:"Persists clean UTF-8 JSON to <code>%LOCALAPPDATA%\\RaggieSoft\\ui-preferences.json</code> and broadcasts <code>RaggieSoft.Studio.UiPreferencesChanged</code> via <code>HWND_BROADCAST</code> so every open Studio IDE morphs simultaneously.",actionHref:"https://raggiesoft.dev/ui-shell",actionLabel:"Inspect Schema v2 →"},{dialogId:"dlg-v0100-msiprism-compact",imgUrl:`${S}/v0100-msiprism-compact-ui.png`,badge:"New in v0.1.0 • MSI Prism Convertible UI + MsiPrism.ico",title:"RaggieSoft MSI Prism v0.1.0 — Convertible Shell, Flush Row Bar & Rightmost Help",alt:"RaggieSoft MSI Prism v0.1.0 in Fluent Compact mode showing custom optical prism title-bar icon, File View Table Tools Help menu order with Help strictly rightmost, Ctrl+P search pill, SQL query bar, and flush 28px Add/Edit/Delete/Export JSON row mini-toolbar.",summaryHtml:"<strong>Suite-Wide Consistency:</strong> <code>msiprism.exe</code> adopts the exact same 3-mode Convertible UI Shell, flush <code>28px</code> row-action mini-toolbar, <code>24px</code> database status bar, rightmost <code>&amp;Help</code> menu, and bespoke optical-prism <code>MsiPrism.ico</code> emblem.",detailHtml:"Switch UI modes suite-wide inside Installer Studio while MSI Prism is open side-by-side and watch both windows update their chrome instantaneously.",actionHref:"/download#msi-prism",actionLabel:"Get MSI Prism v0.1.0 →"},{dialogId:"dlg-v0100-icons",imgUrl:`${S}/v0100-icon-suite-sheet.png`,badge:"New in v0.1.0 • 11 Multi-DPI (16px–256px) ARGB .ico Assets",title:"Complete 11-Asset Windows 11 Application & Explorer Document .ico Suite",alt:"Contact sheet of all 11 bespoke RaggieSoft Installer Studio v0.1.0 multi-resolution (16px to 256px 7-frame 32-bit ARGB) icons: InstallerStudio, SetupWizard, MsiPrism, DialogSampler, SelfExtractor, RsPatch, RsUpdate, HelpViewer, and .rsip, .rsis, and .rssc Explorer document badges.",summaryHtml:"<strong>Zero Generic Windows Icons Anywhere:</strong> Every executable across the 12-binary toolchain embeds a bespoke 7-frame (<code>16</code>, <code>20</code>, <code>24</code>, <code>32</code>, <code>48</code>, <code>64</code>, and <code>256px</code>) 32-bit ARGB <code>.ico</code> resource—verified automatically by <code>RT_GROUP_ICON &ge; 1</code> in <code>insttests.exe</code>!",detailHtml:"Includes distinct Windows Explorer document-badge icons for <code>.rsip</code> Installer Projects, <code>.rsis</code> Multi-Product Suites, and <code>.rssc</code> <code>RaggieScript</code> source files so developers can tell every file apart at a glance in File Explorer, Taskbar, and Alt+Tab.",actionHref:"/download#installer-studio",actionLabel:"Download v0.1.0 Suite →"}],Qr=[{dialogId:"dlg-ide-features",imgUrl:`${S}/ide-features-tree.png`,badge:"Setup Architecture • Included In Tiers",title:"1. Dedicated Features Hierarchy & Plain-English Inclusion Tiers",alt:"RaggieSoft Installer Studio v0.1.0 Visual IDE showing the categorized 12-view left sidebar tree and the dedicated All Features hierarchy with plain-English Minimal and Typical inclusion badges, Move Up/Down ordering, DisallowAbsent lock, and Included In dropdown.",summaryHtml:"Organize root features and nested sub-features inside an <code>All Features</code> <code>SysTreeView32</code>, choose plain-English <strong>Included In</strong> tiers (<em>Minimal / Compact</em>, <em>Typical / Express</em>, <em>Complete Only</em>, or <em>Hidden</em>) instead of raw MSI <code>InstallLevel</code> numbers, and reorder display priority with <strong>Move Up / Move Down</strong>.",detailHtml:"Clicking any node in the <code>All Features</code> tree populates its ID, display title, plain-English <code>Included In</code> setup tier, parent feature, <code>DisallowAbsent</code> lock, and consumer description—updating the underlying <code>.rsip</code> AST while preserving 100% of comments and <code>@include</code> directives."},{dialogId:"dlg-ide-registry",imgUrl:`${S}/ide-registry-tree.png`,badge:"Setup Architecture • RegEdit Hierarchy",title:"2. RegEdit-Style Registry Tree, Feature Filter & .REG Importer",alt:"RaggieSoft Installer Studio v0.1.0 Registry view displaying HKEY_CLASSES_ROOT, HKEY_CURRENT_USER, HKEY_LOCAL_MACHINE\\Software\\RaggieSoft\\Installer Studio, HKEY_USERS, and HKMU folders on the left alongside typed REG_SZ values on the right.",summaryHtml:"Navigate target registry keys just like Windows Registry Editor across <code>HKCR</code>, <code>HKCU</code>, <code>HKLM</code>, <code>HKU</code>, and <code>HKMU</code> nested folders, inspect typed <code>REG_SZ</code> / <code>REG_EXPAND_SZ</code> / <code>REG_DWORD</code> values on the right, filter keys by Feature, or import <code>.reg</code> scripts in one click.",detailHtml:"Every registry value automatically receives either a deterministic 64-bit MSI Component GUID or binds to an explicit <code>[Component.*]</code> KeyPath—supporting formatted Windows Installer tokens like <code>[INSTALLDIR]</code> and <code>[ProductVersion]</code>."},{dialogId:"dlg-ide-folders",imgUrl:`${S}/ide-destination-folders.png`,badge:"Dual-Tree Explorer • ICE18 / ICE38 / ICE64",title:"3. Destination Computer & Folder Contents Dual Trees",alt:"RaggieSoft Installer Studio v0.1.0 Files and Folders view showing the Destination Computer folder tree on the left and the filtered Staged Contents tree with Component and KeyPath badges on the right.",summaryHtml:"Map files and <code>CreateFolder</code> directories across 9 standard Windows Installer roots (<code>INSTALLDIR</code>, <code>ProgramData</code>, <code>AppData</code>, <code>StartMenu</code>, <code>Desktop</code>, <code>System32</code>, <code>Fonts</code>) with automatic UUIDv5 File KeyPaths and <code>ICE38</code> per-user registry KeyPaths.",detailHtml:"Selecting any root or subfolder on the left immediately filters the right-hand <code>Staged Contents</code> tree, showing each payload’s owning Feature, deterministic or explicit Component, and KeyPath rule."},{dialogId:"dlg-ide-runtimes",imgUrl:`${S}/ide-runtimes-msm.png`,badge:"Application Information • Pre-MSI Broker",title:"4. Pre-MSI Application Runtimes & 64-Bit .MSM Tree",alt:"RaggieSoft Installer Studio v0.1.0 Application Runtimes and Merge Modules tree grouping Pre-MSI Runtime Prerequisites and Windows Installer .MSM Merge Modules with 32-bit ARGB vector icons.",summaryHtml:"Stage unlimited <code>.NET</code>, <code>WebView2</code>, <code>VC++</code>, or custom runtimes (<code>WinHTTP</code> download, <code>LZMS</code> offline embed, or <code>Redist\\</code>) with custom reboot exit-code latching (<code>3010, 1641, 23</code>) alongside native 64-bit <code>.msm</code> Merge Modules.",detailHtml:"All prerequisites execute under one unified UAC elevation session before <code>msiexec</code> starts, while 64-bit <code>.msm</code> modules merge SQL rows and CAB streams directly in C++20 without 32-bit COM dependencies."},{dialogId:"dlg-ide-designer",imgUrl:`${S}/ide-wizard-designer.png`,badge:"v0.1.0 • 11 Friendly Styles + WCAG Auto-Fix",title:"5. Live 11-Style C++ Wizard Designer & WCAG 2.2 AA Contrast Enforcer",alt:"RaggieSoft Installer Studio v0.1.0 C++ Wizard Designer showcasing the 11 Setup.exe styles dropdown with friendly labels (Full-Screen 1995 Teal Backdrop) and Classic 4-Card Typical/Compact/Complete/Custom Setup Types rendered live alongside the Auto-Fix WCAG button and WCAG 2.2 AA PASS badge.",summaryHtml:"Switch live across all <strong>11 <code>SetupWizard.exe</code> styles</strong> using human-friendly Studio labels (from <em>Full-Screen 1995 Teal Backdrop</em> &amp; <em>Full-Screen 1995 Cobalt Backdrop</em> through <em>Classic Wizard &rsquo;95</em>, <em>Windows Aero Wizard</em>, <em>Windows 11 Fluent Mica</em>, and <em>RaggieSoft Glass</em>), pick <strong>Typical / Compact / Complete / Custom</strong> Setup Types, and click <strong>Auto-Fix WCAG</strong> to guarantee dual-theme contrast.",detailHtml:"Every compiled package pairs selectable era-spanning C++20 wizard ergonomics (honoring <code>SPI_GETHIGHCONTRAST</code> automatically) with genuine relational Windows Installer <code>Dialog</code> and <code>Control</code> SQL tables inside <code>Product.msi</code>."}],Jr=[{dialogId:"dlg-wiz-acme-teal",imgUrl:`${S}/setupwizard-fullscreen-teal.png`,badge:"1995 Desktop Teal • #008080 Classic Callback",title:"6. Full-Screen 1995 Teal Backdrop & 4-Card Classic Setup Types",alt:"SetupWizard.exe running in Full-Screen 1995 Teal Backdrop mode displaying the classic 1995 #008080 Teal desktop wash, drop-shadowed italic serif title, floating 3D Billboard card, bottom-right 3D sunken progress gauge, and centered #C0C0C0 3D beveled dialog with Typical, Compact, Complete, and Custom Setup Types.",summaryHtml:"An unmistakable tribute to mid-1990s <strong><code>#008080</code> Desktop Teal</strong> setups—pairing a drop-shadowed italic serif product banner, floating <code>[Billboard.*]</code> card, bottom-right 3D sunken progress gauge, and 4-card <strong>Typical / Compact / Complete / Custom</strong> Setup Types.",detailHtml:"Under the nostalgic <code>#008080</code> Teal wash and <code>#C0C0C0</code> 3D beveled chrome runs 100% modern Per-Monitor V2 DPI scaling, full keyboard &amp; screen-reader UI Automation, and instant <code>SPI_GETHIGHCONTRAST</code> Windows Contrast Theme fallback."},{dialogId:"dlg-wiz-blue-wash",imgUrl:`${S}/setupwizard-fullscreen-blue.png`,badge:"1995 Cobalt Wash • #000080 → #000000",title:"7. Full-Screen 1995 Cobalt Backdrop + Billboards & 3D Gauge",alt:"SetupWizard.exe running in Full-Screen 1995 Cobalt Backdrop mode displaying the classic 1995 #000080 to #000000 Cobalt-Blue gradient backdrop, italic Times New Roman drop-shadowed Setup title, floating 3D Billboard card, docked 3D sunken progress gauge, and floating #C0C0C0 3D beveled Setup Type dialog.",summaryHtml:"Brings back the iconic 1995 full-screen <strong><code>#000080 &rarr; #000000</code> Cobalt-Blue</strong> gradient wash with a drop-shadowed serif product title, floating 3D beveled dialog, rotating installation billboards, and a docked 3D sunken progress gauge.",detailHtml:"Ideal for classic retro utilities like <em>StoreTrainer</em> and collector editions—while keeping Windows 11 <code>x64</code>/<code>ARM64</code> transactional MSI safety and single-UAC elevation intact."},{dialogId:"dlg-wiz-95",imgUrl:`${S}/setupwizard-wizard95.png`,badge:"Classic 3D Sheet • #C0C0C0 Beveled Chrome",title:"8. Classic Wizard ’95 (3D Beveled) & 164px Left Graphic Rail",alt:"SetupWizard.exe running in standalone Classic Wizard 95 mode with a classic #C0C0C0 3D beveled window sheet, 164px sunken vertical graphic rail on the left, etched horizontal footer rule, and classic 3D beveled push buttons.",summaryHtml:"Standalone classic 1995 desktop wizard geometry featuring a crisp <code>#C0C0C0</code> 3D face, <code>164px</code> sunken left vertical graphic rail across every wizard step, two-line etched horizontal rules, and <code>EDGE_RAISED</code> / <code>EDGE_SUNKEN</code> 3D push buttons.",detailHtml:"Automatically yields to OS semantic colors whenever a Windows Contrast Theme (<em>Aquatic</em>, <em>Desert</em>, <em>Dusk</em>, <em>Night Sky</em>) is enabled."},{dialogId:"dlg-wiz-mica",imgUrl:`${S}/setupwizard-fluent-mica.png`,badge:"Modern Native Chrome • Windows 11 Fluent Mica",title:"9. Windows 11 Fluent Mica Surface & 7-Stage Vertical Progress Rail",alt:"SetupWizard.exe running in Windows 11 Fluent Mica mode featuring a 7-stage vertical step-progress rail on the left (Welcome, License, Setup Type, Customize, Ready, Installing, Completed) alongside accessible Dark Mode option cards.",summaryHtml:"Modern Windows 11 native <code>DWMSBT_TABBEDWINDOW</code> Mica surface in zero-dependency Win32 C++20 featuring a 7-stage left vertical step-progress rail with live completion checkmarks.",detailHtml:"Gives modern Windows 11 desktop apps a clean Fluent step-rail aesthetic with zero <code>WinUI 3</code>, <code>.NET</code>, or <code>WebView2</code> runtime dependencies."},{dialogId:"dlg-wiz-dark",imgUrl:`${S}/setupwizard-setup-type.png`,badge:"SetupWizard.exe • Windows 11 Dark Mode",title:"10. Accessible Option Cards & Custom-Subclassed Dark Buttons",alt:"SetupWizard.exe v0.1.0 running in Windows 11 Dark Mode displaying Express, Compact, and Custom Setup option cards alongside slate-navy Back and Cancel buttons and a Royal Cobalt Next button.",summaryHtml:"Genuine Win32 <code>BS_AUTORADIOBUTTON</code> option cards (<code>&ge; 68px</code> tall, exceeding WCAG 2.5.8) and custom-subclassed <code>&lt; Back</code>, Royal Cobalt <code>Next &gt;</code>, and <code>Cancel</code> buttons expose full UI Automation roles and keyboard mnemonics.",detailHtml:"Screen readers (Narrator, NVDA, and JAWS) announce every option card’s title, recommendation, description, and <code>Alt+Key</code> accelerator cleanly—with zero jarring white legacy buttons in Dark Mode."},{dialogId:"dlg-wiz-light",imgUrl:`${S}/setupwizard-setup-type-light.png`,badge:"Live Broadcast • WM_SETTINGCHANGE(ImmersiveColorSet)",title:"11. Sub-16ms Live OS Dark ↔ Light Palette Hot-Swap",alt:"The exact same open SetupWizard.exe v0.1.0 window after receiving WM_SETTINGCHANGE ImmersiveColorSet, dynamically flipped into crisp Windows 11 Light Mode without restarting.",summaryHtml:"Toggle Windows 11 (or automatic sunset/sunrise utilities) between Dark Mode, Light Mode, or Contrast Themes mid-install and the open wizard flips its titlebar, cards, and buttons live in under 16 milliseconds.",detailHtml:"No process restart required: <code>IsLiveThemeBroadcast</code> refreshes DWM immersive titlebars, GDI brushes, vector glyphs, checkboxes, and push buttons on the fly."},{dialogId:"dlg-wiz-tree",imgUrl:`${S}/setupwizard-selection-tree.png`,badge:"SetupWizard.exe • Custom Setup & Modify",title:"12. Authentic 32-Bit ARGB Windows Installer SelectionTree",alt:"SetupWizard.exe v0.1.0 Custom Features page showing the Windows Installer SelectionTree with 32-bit ARGB split-dropdown state icons and live disk space cost card.",summaryHtml:"Reads <code>Feature</code>, <code>FeatureComponents</code>, and <code>File</code> SQL tables directly from <code>Product.msi</code> in under 2ms—rendering crisp 32-bit ARGB split-dropdown icons, <code>DisallowAbsent</code> locks, and live byte costing.",detailHtml:"User choices translate directly into canonical <code>ADDLOCAL</code>, <code>REMOVE</code>, and <code>ADVERTISE</code> properties passed to <code>MsiInstallProductW</code> during fresh installs and Maintenance Modify."}],ea=[{dialogId:"dlg-prev-suite-dual",imgUrl:`${Q}/preview-v090-suite-workloads.png`,badge:"Shipped in v0.1.0 • Multi-Step Unified Workload Suite (.rsip / .rsis)",title:"Multi-Step Suite Wizard, Maintenance Mode & Monotonic Dual-Bar Rollback",alt:"Real Windows 11 C++20 capture of RaggieSoft Studio Suite showing billboard cards above a monotonic 58% Overall Suite Progress bar, live 64% Current Component progress bar, and Cancel rollback button.",summaryHtml:"<strong>Full Multi-Step Wizard, Maintenance Mode &amp; Zero 2 GB PE Limit:</strong> Guides users through <em>Welcome &rarr; Setup Type (Express/Typical/Compact/Complete/Custom) &rarr; Checklist &rarr; Ready &rarr; Installing</em> with rotating billboards and byte-weighted Dual Progress Bars.",detailHtml:"Powers both the 7-tool <strong>RaggieSoft Studio Suite v0.1.0</strong> (<code>Delivery = web</code> with <code>bcrypt.dll</code> SHA-256 verification) and multi-gigabyte DVD/USB box sets (<code>Delivery = side-by-side</code> <code>packages\\</code>), with Suite Maintenance Mode (<em>Modify / Repair / Remove</em> + <code>--suite-uninstall</code>) and 100% Cancel LIFO session rollback.",actionHref:"/download",actionLabel:"Download Studio Suite v0.1.0 →"},{dialogId:"dlg-prev-sfx-compact",imgUrl:`${Q}/preview-v060-sfx-compact.png`,badge:"Shipped in v0.1.0 • Self-Extractor & Standalone rswsfx.exe",title:"Compact LZMS Self-Extractor & %TEMP% Software Wrapper",alt:"Real Windows 11 Dark Mode C++20 capture of Portable Zip Utility Self-Extracting Archive showing destination folder C:\\RaggieSoft\\Samples\\ZipUtility, live 42% LZMS unpacking progress bar, Open document after extraction checkbox, and Extract button.",summaryHtml:"<strong><code>PackageKind = sfx</code> + Standalone <code>rswsfx.exe</code>:</strong> Compresses any folder or <code>.zip</code> into a zero-dependency <code>LZMS</code> single-file <code>.exe</code>—or extracts silently to <code>%TEMP%</code> to run your inner setup, wait on child cleanup helpers (<code>_ISDEL.EXE</code>), and scrub <code>%TEMP%</code> afterward.",detailHtml:"Ships inside every edition of Installer Studio (including <strong>Essentials</strong> and <strong>Community</strong>) and as a dedicated standalone desktop utility for instant single-file archives with automatic Dark Mode, Light Mode, and Windows Contrast Theme compliance.",actionHref:"/download",actionLabel:"Download Self-Extractor →"},{dialogId:"dlg-prev-aero-dark",imgUrl:`${Q}/preview-v060-aerowizard-true-dark.png`,badge:"Shipped in v0.1.0 • 8 Guided IDE AeroWizards",title:"True Dark Mode Native Win32 AeroWizards (SFX, Add-Ons, Native & Suites)",alt:"Real Windows 11 Dark Mode C++20 capture of InstallerStudio.exe Self-Extracting .EXE and Simple Native Setup Wizard showing dark titlebar, back navigation button, cyan instruction heading, dark combobox and text inputs, and Next/Cancel buttons.",summaryHtml:"<strong>8 Guided Wizards in <code>InstallerStudio.exe</code>:</strong> Expands the IDE wizard shelf with guided <strong>Self-Extractor / Simple Native Setup</strong>, <strong>Host-Aware Add-On</strong>, and <strong>Unified Multi-Product Suite</strong> AeroWizards rendered natively in crisp Windows 11 Dark &amp; Light Mode.",detailHtml:"Replaces stock light-only shell wizard chrome in Dark Mode with Per-Monitor V2 DPI custom-painted AeroWizard command surfaces, human-friendly Studio style names, full <code>Alt+Key</code> mnemonics, and lossless comment-preserving <code>.rsip</code> generation.",actionHref:"/raggiescript",actionLabel:"Explore RaggieScript →"},{dialogId:"dlg-prev-v070-cpp-designer",imgUrl:`${Q}/preview-v070-cpp-dialog-designer.png`,badge:"Shipped in v0.1.0 • WYSIWYG C++ Dialog Stage",title:"Interactive C++ SetupWizard Page Designer & Shared Studio Canvas",alt:"Real Windows 11 Dark Mode C++20 capture of InstallerStudio.exe C++ Wizard Designer editing custom EndpointSetup dialog with 8-grip gold selection handles on EndpointEdit, #Tab + Alt+Key mnemonic badges, and Export -> .rssc button.",summaryHtml:"<strong><code>[Dialog.*]</code> + <code>[Control.*]</code> WYSIWYG Stage:</strong> Click, drag, resize with 8 corner/edge grips, nudge with <code>Arrow</code> / <code>Shift+Arrow</code> keys, verify <code>#Tab</code> &amp; <code>Alt+Key</code> mnemonics live, or export straight to <code>RaggieScript</code> (<code>.rssc</code>)!",detailHtml:"Built on our shared zero-dependency <code>RaggieSoftVisualCanvas.hpp</code> authoring SDK across the RaggieSoft Studio suite—forwarding bound properties directly into <code>Product.msi</code> <code>SecureCustomProperties</code>.",actionHref:"/installer-studio/docs",actionLabel:"Read Dialog Docs →"},{dialogId:"dlg-prev-v070-msi-designer",imgUrl:`${Q}/preview-v070-msi-dialog-designer.png`,badge:"Shipped in v0.1.0 • 370×270 DLU MSI.DLL Form Stage",title:"Interactive 370×270 DLU MSI.DLL SQL Dialog Designer",alt:"Real Windows 11 Dark Mode C++20 capture of InstallerStudio.exe MSI.DLL Dialog Designer editing ServerConfigDlg (370x270 DLU) with 10-DLU alignment grid, 8-grip selection handles on MsiUrlEdit, #Tab + Alt+P badges, and Export -> .rssc button.",summaryHtml:"<strong><code>[MsiDialog.*]</code> + <code>[MsiControl.*]</code> SQL Stage:</strong> Visually author <code>370&times;270</code> DLU Windows Installer dialogs with a <code>10-DLU</code> snap grid, smart alignment guides, <code>TabOrder</code> sorting, and one-click <code>.rssc</code> export.",detailHtml:"Compiles directly into relational <code>Dialog</code>, <code>Control</code>, <code>ControlEvent</code>, <code>RadioButton</code>, <code>ComboBox</code>, and <code>ListBox</code> SQL tables inside <code>Product.msi</code>.",actionHref:"https://raggiescript.raggiesoft.dev",actionLabel:"RaggieScript Portal →"}],en=[{dialogId:"dlg-dialog-sampler",imgUrl:`${S}/dialog-sampler.png`,badge:"DialogSampler.exe • v0.1.0 Interactive 11-Style × 7-Persona Gallery",title:"13. RaggieSoft Dialog & Wizard Sampler — Zero-Mutation Live Wizard Explorer",alt:"RaggieSoft Dialog and Wizard Sampler v0.1.0 native Win32 C++20 gallery showing all 11 categorized Wizard Styles with clean human-friendly names on the left, live miniature Windows Aero Wizard Add-On Host Verified preview on top right, WCAG 2.2 AA contrast enforcer, and ready-to-copy .rsip configuration snippet.",summaryHtml:"Browse and click-test <strong>all 11 RaggieSoft Wizard Styles</strong> across <strong>7 live project personas</strong> (Standard App, Add-On Host Verified, Add-On Host Missing, Suite First-Run, Suite Maintenance Hub, SFX Archive, and Declarative <code>RaggieScript</code> <code>ui.*</code>) in 100% safe simulation mode—with zero disk or registry changes!",detailHtml:'Bundled inside Installer Studio (<code>bin\\&lt;arch&gt;\\DialogSampler.exe</code> &amp; IDE <em>Wizards</em> menu) and available as a standalone executable on <a href="/download#dialog-sampler">/download</a>, presenting pure human-friendly Studio labels alongside live WCAG 2.2 AA contrast snapping and one-click <code>[UI]</code> <code>.rsip</code> snippet export.'},{dialogId:"dlg-addon-verify-loc",imgUrl:`${S}/setupwizard-addon-verify-locations.png`,badge:"SetupWizard.exe • v0.1.0 Read-Only Add-On Location Verification",title:"14. Host-Aware Add-On Installer — Parent Wizard Style Match + Read-Only Location Lock",alt:"Escape Velocity - Ad Astra Book Add-On Setup running in AeroWizard style showing the HOST VERIFIED READ-ONLY emerald status pill, read-only Verified Parent Application path, and read-only Verified Add-On Content Library Folder with no Browse button.",summaryHtml:"<code>PackageKind = addon</code> matches any of <strong>all 11 parent application Wizard Styles</strong> while strictly locking destination locations as read-only (<code>AllowChangeFolder = false</code>, <code>ES_READONLY</code>, and hidden <code>Browse...</code>) so users can verify where their book, album, or plugin will land without breaking host library discovery.",detailHtml:"If <code>RequireHostInstalled = true</code> and the parent application is missing, setup blocks orphaned files and switches the primary action to <code>&amp;Get Host App...</code>."},{dialogId:"dlg-help-viewer",imgUrl:`${S}/helpviewer-contents.png`,badge:"RaggieSoftHelp.exe • Named Pipe F1 IPC",title:"15. Zero-Dependency Native C++20 Offline Help Viewer",alt:"RaggieSoftHelp.exe v0.1.0 native C++20 offline Help Viewer showing the 32-bit ARGB Contents tree on the left and formatted MSI SelectionTree documentation on the right.",summaryHtml:"Press <code>F1</code> inside any IDE view to open searchable offline HTML5 chapters in under 5ms via Named Pipe IPC—rendered natively through <code>System32\\Msftedit.dll</code> with zero <code>.NET</code> or <code>WebView2</code> dependencies.",detailHtml:'The exact same <code>help/raggiesoft.installer-studio/</code> HTML5 topics ship inside the installer and power the web documentation under <a href="/installer-studio/docs">/installer-studio/docs</a>.'},{dialogId:"dlg-msiprism",imgUrl:`${S}/msiprism-sql-inspector.png`,badge:"msiprism.exe • Bundled & Standalone Read/Write SQL Editor",title:"16. RaggieSoft MSI Prism — 64-Bit Read/Write MSI, MSM, MST & MSP SQL Table Editor",alt:"RaggieSoft MSI Prism displaying a categorized 5-folder SQL schema tree on the left with 32-bit ARGB table icons, interactive MSI SQL query bar, and relational Feature rows on the right.",summaryHtml:"Open or create any <code>.msi</code>, <code>.msm</code>, or <code>.msp</code> database into a categorized 5-group <code>SysTreeView32</code> schema tree, <strong>add, edit, or delete relational rows and binary streams directly</strong>, run live <code>CREATE / SELECT / INSERT / UPDATE / DELETE</code> MSI SQL queries, export JSON, or generate <code>.mst</code> / <code>.msp</code> deltas—available both inside Installer Studio and as a <strong>standalone desktop tool</strong>.",detailHtml:"Groups all 44+ Windows Installer SQL tables into <em>Metadata &amp; Streams</em>, <em>Core Packaging Tables</em>, <em>Registry, Shortcuts &amp; Classes</em>, <em>Dialogs &amp; UI Controls</em>, and <em>Sequences, Locators &amp; Actions</em>, with headless <code>--exec-sql</code> and <code>--export-table-json</code> CLI automation."}];function j(){return`
    <aside class="calc-panel" aria-label="Signed Binary and Temporary Windows SmartScreen Reputation Notice" style="margin-top: 1.15rem; padding: 1rem 1.2rem;">
      <span class="eyebrow" style="margin-bottom: 0.25rem;">Signed Binary Notice • Why Windows SmartScreen Still Prompts Temporarily</span>
      <p style="margin: 0 0 0.55rem 0; font-size: 0.95rem;">
        <strong>100% Cryptographically Signed:</strong>
        Every official RaggieSoft Studio download—including Universal Web &amp; Offline <code>Setup.exe</code> launchers,
        inner <code>x64</code> &amp; <code>ARM64</code> <code>.msi</code> databases, <strong>Installer Studio
        <code>v0.1.0</code></strong> (plus our hash-frozen <code>v0.1.0</code> baseline), <strong>RaggieSoft Studio Suite
        <code>v0.1.0</code></strong>, and <strong>Accessibility Studio <code>v0.1.0</code></strong>—is Dual-Layer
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
  `}function I(e){const t=e.actionHref?`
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
  `}function tn(){return`
    <section class="hero" aria-labelledby="suite-hero-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Studio • Eight-Tool Developer, Compliance &amp; Publishing Suite</span>
          <h1 id="suite-hero-title">Zero-Bloat Engineering Tools Built on Plain-Text Manifests &amp; WCAG 2.2 AA.</h1>
          <p class="lead">
            Anchored by our pride-and-joy <strong>Installer Studio <code>v0.1.0</code></strong> (28 years in the making since
            the 1998 Visual Basic 6.0 Package &amp; Deployment Wizard—now featuring our <strong>3-Mode Convertible Commercial UI</strong>
            and <strong>11 Multi-DPI Windows 11 <code>.ico</code> Assets</strong>) and <strong>Accessibility Studio <code>v0.1.0</code></strong>,
            <strong>RaggieSoft Studio</strong> unites focused developer tools that replace bloated, legacy enterprise
            authoring suites—joined by <strong>Training Studio <code>v0.1.0</code></strong> (bandwidth-proof SCORM 1.2,
            2004, xAPI &amp; cmi5 courseware), <strong>Help Studio <code>v0.1.0</code></strong> (turnkey <code>.CHM</code> / <code>.HLP</code>
            rescue, native <code>F1</code> clients &amp; 3-column Reference Portals), <strong>Showcase Studio <code>v0.1.0</code></strong>,
            <strong>Document Studio</strong>, <strong>Localization Studio</strong>, and <strong>Launcher Studio</strong>.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="/download">Suite Download Center (v0.1.0 Suite &amp; Tools) &rarr;</a>
            <a class="btn btn-outline" href="${ze}">Get Studio Suite v0.1.0</a>
            <a class="btn btn-outline" href="/installer-studio/screenshots">v0.1.0 Convertible UI &amp; Icon Tour &rarr;</a>
            <a class="btn btn-outline" href="/installer-studio">Installer Studio (v0.1.0 Flagship) &rarr;</a>
            <a class="btn btn-outline" href="/editions">Suite Editions &amp; Free Community &rarr;</a>
          </div>
          ${j()}
        </div>
        <figure class="hero-box-showcase">
          <button
            type="button"
            class="shot-preview-btn"
            data-open-dialog="${P.dialogId}"
            aria-haspopup="dialog"
            aria-label="Open full-size 1200 by 960 box view: ${P.title}"
            style="border-bottom: 0;"
          >
            <img
              src="${Wr}"
              width="1200"
              height="960"
              alt="${P.alt}"
            />
            <span class="shot-zoom-pill">Full 1200&times;960 Box</span>
          </button>
        </figure>
      </div>
      <dialog id="${P.dialogId}" class="shot-lightbox" aria-labelledby="${P.dialogId}-title">
        <div class="shot-lightbox-panel">
          <div class="shot-lightbox-header">
            <div>
              <span class="eyebrow" style="color: #fde68a; margin-bottom: 0.15rem;">${P.badge}</span>
              <h3 id="${P.dialogId}-title" class="shot-lightbox-title">${P.title}</h3>
            </div>
            <button type="button" class="shot-lightbox-close" data-close-dialog aria-label="Close full-size screenshot dialog">
              Close (Esc)
            </button>
          </div>
          <div class="shot-lightbox-stage">
            <img src="${P.imgUrl}" alt="${P.alt}" loading="lazy" />
          </div>
          <div class="shot-lightbox-caption">
            ${P.detailHtml}
          </div>
        </div>
      </dialog>
    </section>

    <section aria-labelledby="box-shelf-heading">
      <span class="eyebrow">Complete 8-Product Lineup • Symmetrical 4&times;2 Product Quick Cards</span>
      <h2 id="box-shelf-heading" style="margin-top: 0.25rem;">Explore All Eight RaggieSoft Studio Products</h2>

      <!-- Balanced 4x2 (Desktop) / 2x4 (Tablet) / 1x8 (Mobile) Quick Product Cards -->
      <div class="grid-4x2">
        ${Zr.map(I).join(`
`)}
      </div>
    </section>

    <section id="v0100-convertible-ui" aria-labelledby="home-v0100-tour-heading">
      <span class="eyebrow">New in v0.1.0 • Live Convertible Commercial UI &amp; 11 Multi-DPI .ico Assets (Click Any Image for 1:1 View)</span>
      <h2 id="home-v0100-tour-heading" style="margin-top: 0.25rem;">Tour the v0.1.0 Convertible UI Shell &amp; Custom Windows 11 Icon Suite</h2>
      <p>
        Switch live—per tool or across the entire RaggieSoft Studio suite with zero restart—between
        <strong>Workstation Classic</strong> (owner-drawn Menu Bar + multi-DPI vector toolbar),
        <strong>Fluent Compact (<code>Ctrl+P</code> Quick Jump)</strong>, and
        <strong>Tabbed Ribbon (<code>42px</code> Compact / <code>76px</code> Expanded)</strong>, paired with 11 bespoke
        <code>16px</code>&ndash;<code>256px</code> 32-bit ARGB application and Explorer document icons:
      </p>
      <div class="shot-grid">
        ${fo.map(I).join(`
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
            Our <code>v0.1.0</code> C++20 flagship compiles native <code>x64</code> &amp; <code>ARM64</code> <code>.msi</code>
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
      <span class="eyebrow">Shipped in v0.1.0 • Real Native Win32 C++20 Captures (Click for 1:1 View)</span>
      <h2 id="lab-v060-heading" style="margin-top: 0.25rem;">Unified Dual-Bar Suites, %TEMP% Self-Extractors, True Dark AeroWizards &amp; Dual Dialog Stages</h2>
      <p>
        Shipping today in <strong>Installer Studio <code>v0.1.0</code></strong> and <strong>RaggieSoft Studio Suite <code>v0.1.0</code></strong>:
        multi-product <code>.rsis</code> Suites with <strong>zero-reset monotonic Overall + Component dual progress bars</strong> and
        100% Cancel LIFO rollback, compact <code>LZMS</code> self-extractors (<code>_ISDEL.EXE</code>-aware <code>%TEMP%</code> wrappers +
        standalone <code>rswsfx.exe</code>), Dual WYSIWYG Dialog Designers, and Suite-wide
        <a href="/raggiescript"><strong><code>RaggieScript</code> (<code>.rssc</code>)</strong></a>!
      </p>
      <div class="shot-grid">
        ${ea.map(I).join(`
`)}
      </div>
    </section>

    <section aria-labelledby="upcoming-mockups-heading">
      <span class="eyebrow">Early Design Previews • Click Any Mockup for Full-Size 1280&times;800 Inspection</span>
      <h2 id="upcoming-mockups-heading" style="margin-top: 0.25rem;">Preview Upcoming Showcase Studio &amp; Launcher Studio Concepts</h2>
      <div class="shot-grid">
        ${I(oe.showcase90s)}
        ${I(oe.showcaseModern)}
        ${I(oe.launcherIde)}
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
  `}function on(){return`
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
        <a class="btn btn-primary" href="/download">Suite Download Center (v0.1.0 &amp; Tools)</a>
        <a class="btn btn-outline" href="/download/previous-versions">Release Archive (v0.1.0)</a>
        <a class="btn btn-outline" href="/installer-studio/editions">Detailed 26-Row Installer Matrix &rarr;</a>
        <a class="btn btn-outline" href="/raggiescript">Explore RaggieScript (.rssc) &rarr;</a>
      </div>
      ${j()}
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
          <h3>Standalone RaggieSoft Self-Extractor (<code>rswsfx.exe</code> — Shipped in <code>v0.1.0</code>)</h3>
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
  `}function an(){return`
    <section class="hero" aria-labelledby="rssc-hero-title">
      <span class="eyebrow">RaggieScript v0.1.0 (.rssc) • 31 Namespaces, defer, ?., Built-In Test Runner, StoreScript &amp; Two-Way .NET Host SDK</span>
      <h1 id="rssc-hero-title">One Clean Curly-Brace Language Across All Eight Studio Tools &amp; Consumer Apps.</h1>
      <p class="lead">
        <strong><code>RaggieScript</code> v0.1.0 (<code>.rssc</code>)</strong> combines familiar C# / TypeScript curly-brace syntax
        (<code>struct</code>, <code>enum</code>, <code>match</code>, first-class <code>=&gt;</code> closures, <code>defer</code> LIFO
        cleanup, <code>?.</code> optional chaining, built-in <code>test "..."</code> suites, and gradual static type inference
        <code>RSW701</code>&ndash;<code>RSW715</code>) with a compact static <code>/MT</code> C++20 <strong>Linear Stack Bytecode VM
        (<code>RSWBC2</code>)</strong>, a <strong>Per-Monitor V2 DPI Declarative In-Window Win32 Wizard UI Engine</strong>, Reg-Free COM
        <code>.manifest</code> generation, <strong><code>StoreScript</code> (<code>use storescript;</code> for StoreTrainer)</strong>,
        <strong><code>Story Crossroads</code> (<code>use crossroads;</code>)</strong>, a <strong>two-way managed <code>.NET</code> Host SDK
        (<code>RaggieScript.Core</code> v0.1.0)</strong>, and a zero-<code>eval()</code> <code>ES2022</code> transpiler!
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
      <h2 id="rssc-stdlib-heading" style="margin-top: 0.25rem;">Complete <code>RaggieScript v0.1.0</code> Standard Library &amp; <code>raggiescript.exe</code> CLI Reference</h2>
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
          <caption>RaggieScript v0.1.0 31-Namespace Standard Library &amp; CLI Subcommands</caption>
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
  `}function sn(){return`
    <section class="hero" aria-labelledby="training-studio-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Training Studio • v0.1.0 Shipping (.NET 11) • SCORM 1.2 / 2004, xAPI, cmi5 &amp; .pptx Importer</span>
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
            src="${Or}"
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

    ${Ce({productName:"RaggieSoft Training Studio",statusNote:"v0.1.0 Visual IDE & CLI Shipping • Live SCORM Demo Above",essentialsSummary:"Visual <code>.rstp</code> + Markdown + verified <code>.vtt</code> compiler emitting <code>&lt;50 KB</code> proxy-proof SCORM 1.2 &amp; 2004 packages.",developerSummary:"Adds <code>RaggieScript</code> (<code>training.*</code> branching scenarios &amp; custom rubrics), embedded Hostile LMS Simulator, &amp; CI/CD.",architectSummary:"Adds <code>rstbuild audit-scorm</code> legacy third-party SCORM <code>.zip</code> compliance auditor, multi-course curricula, &amp; Auto-VPAT 2.5."})}
  `}function rn(){return`
    <section class="hero" aria-labelledby="help-studio-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Help Studio v0.1.0 • Static /MT Win32 C++20 • .CHM/.HLP Rescue, RaggieScript ('use help;') &amp; Federated Search</span>
          <h1 id="help-studio-title">Context Help That Wakes Up on F1 — Plus Turnkey .CHM/.HLP Rescue &amp; 3-Column Reference Portals.</h1>
          <p class="lead">
            Millions of desktop, CAD, laboratory, and industrial Windows applications still depend on 1990s Compiled HTML Help
            (<code>.chm</code> — blocked over network shares under Mark-of-the-Web) or classic WinHelp (<code>.hlp</code> +
            <code>.cnt</code> — completely removed from Windows 10 and 11).
            <strong>RaggieSoft Help Studio (<code>v0.1.0</code>)</strong> is a 100% zero-dependency static <code>/MT</code>
            Win32 C++20 suite (<code>HelpStudio.exe</code> 9-View IDE, <code>rshbuild.exe</code>, &amp; <code>RaggieSoftHelp.exe</code>)
            with offline ECDSA P-256 <code>.rswlic</code> licensing, sandboxed <strong><code>RaggieScript v0.1.0</code> (<code>use help;</code>)</strong>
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
            src="${Fr}"
            width="1200"
            height="960"
            alt="3D boxed software render of RaggieSoft Help Studio — Modern Offline F1 Help and Turnkey HTML Help .CHM &amp; WinHelp .HLP Migration."
          />
        </figure>
      </div>
    </section>

    <section aria-labelledby="help-pillars-heading">
      <span class="eyebrow">100% Zero-Dependency Static /MT Win32 C++20 Across x64 &amp; ARM64</span>
      <h2 id="help-pillars-heading" style="margin-top: 0.25rem;">Core Capabilities of RaggieSoft Help Studio v0.1.0</h2>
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
          <img src="${Q}/helpstudio-ide-topics.png" alt="Real Windows 11 Dark Mode capture of HelpStudio.exe v0.1.0 showing the 9-view tree-first sidebar, TOC hierarchy, Markdown/HTML5 source editor, and live in-process Msftedit.dll F1 preview." style="width:100%;height:auto;border-radius:8px;margin-bottom:0.75rem;" />
          <h3>9-View Tree-First C++20 IDE, <code>use help;</code> Scripting &amp; Live Preview</h3>
          <p style="margin-bottom:0;">Includes 2-column Reference Portal settings, sandboxed <code>RaggieScript v0.1.0</code> (<code>use help;</code>) editor, offline <code>.rswlic</code> P-256 activation, and live <code>Msftedit.dll</code> preview.</p>
        </article>
        <article class="card">
          <img src="${Q}/helpstudio-viewer-legacy-rescue.png" alt="Real Windows 11 Dark Mode capture of RaggieSoftHelp.exe v0.1.0 opening StoreTrainer 1.1 Classic WinHelp .HLP and .CNT directly in Legacy WinHelp Rescue Mode with Cross-Suite Federated Search." style="width:100%;height:auto;border-radius:8px;margin-bottom:0.75rem;" />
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

    ${Ce({productName:"RaggieSoft Help Studio",statusNote:"v0.1.0 Shipping • Static /MT Win32 C++20 IDE, RaggieScript, Federated Search & .CHM/.HLP Rescue",essentialsSummary:"Visual <code>.rshp</code> Markdown/HTML5 IDE compiling modular <code>.rshm</code> packs, single-EXE <code>LZMS</code> <code>Help.exe</code> clients, &amp; 3-column Reference Portals.",developerSummary:"Adds turnkey raw <code>.CHM</code> / <code>.hhp</code> &amp; WinHelp <code>.HLP</code> / <code>.cnt</code> / Word <code>.rtf</code> decompilers, <code>RaggieScript v0.1.0</code> (<code>use help;</code>), &amp; C++/C#/VB6/TS <code>F1</code> SDKs.",architectSummary:"Adds Cross-Suite Federated Help Search across multi-product installations, OEM conditional build tags, &amp; Auto-VPAT 2.5."})}
  `}function nn(){return`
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
            src="${Br}"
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
  `}function dn(){return`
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
  `}function cn(){return`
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
            <a class="btn btn-outline" href="/download#installer-studio">Download Installer Studio v0.1.0 Today</a>
          </div>
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${$r}"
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
        ${I(oe.launcherIde)}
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
              Installer Studio <code>v0.1.0</code>—guaranteeing <code>&ge; 4.5:1</code> button contrast, clean <code>Tab</code>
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
  `}function ln(){return`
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
            src="${Nr}"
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
        ${I(oe.showcase90s)}
        ${I(oe.showcaseModern)}
        ${I(oe.showcaseIde)}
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

    ${Ce({productName:"RaggieSoft Showcase Studio",statusNote:"v0.1.0 Static /MT C++20 Shipping (x64 & ARM64) • Shared DRY Studio Canvas + _support\\ Installers",essentialsSummary:"Visual <code>.rssp</code> 1990s <code>.BMP</code> &amp; Windows 11 <code>FluentMica</code> menus, Rect &amp; Polygon hotspots, <code>.vtt</code> audio, &amp; 4-way focus routing.",developerSummary:"Adds <code>RaggieScript</code> (<code>showcase.*</code> reactive menus &amp; live <code>MsiUpgradeCode</code> state switching), templates, &amp; CI/CD.",architectSummary:"Adds Bespoke Full-Canvas Self-Extracting Installers (<code>_support\\</code>, <code>fs.*</code>, <code>reg.*</code>, <code>shortcut.*</code>, UAC), Suite front-door, Kiosk Mode, &amp; Auto-VPAT 2.5."})}
  `}function pn(){return`
    <section class="hero" aria-labelledby="pub-studio-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Publishing Studio • 100% Free MIT Creator IDE &amp; CLI for RaggieSoft Book Reader</span>
          <h1 id="pub-studio-title">Author Illustrated Novels, Story Crossroads Fiction &amp; Signed Indie Book Shelves.</h1>
          <p class="lead">
            <strong>RaggieSoft Publishing Studio</strong> gives independent solo authors and small presses a zero-dependency
            static <code>/MT</code> Win32 C++20 authoring studio (<code>PublishingStudio.exe</code>) and headless compiler
            (<code>rspub.exe</code>) to import <code>.epub</code>, <code>.docx</code>, and Markdown manuscripts, design
            WCAG 2.2 AA reading palettes, wire interactive <em>Story Crossroads</em> branching graphs on our shared visual
            canvas, and package Bring-Your-Own Authenticode Add-On installers for <strong>RaggieSoft Book Reader</strong>
            (part of <strong>RaggieSoft Home</strong>).
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="${Gr}">Download Publishing Studio (Smart Web Setup)</a>
            <a class="btn btn-outline" href="${jr}">Universal Offline Installer</a>
            <a class="btn btn-outline" href="/publishing-studio/web-manual/index.html">Read Online Manual &rarr;</a>
          </div>
          ${j()}
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${zr}"
            width="1200"
            height="960"
            alt="3D boxed software render of RaggieSoft Publishing Studio — Free MIT Digital Book Press and Story Crossroads IDE."
          />
        </figure>
      </div>
    </section>

    <section aria-labelledby="pub-pillars-heading">
      <span class="eyebrow">100% Free (MIT License) for Solo &amp; Commercial Publishers</span>
      <h2 id="pub-pillars-heading" style="margin-top: 0.25rem;">Core Architectural Pillars of Publishing Studio</h2>
      <div class="grid-2x2">
        <article class="card card-highlight">
          <h3>1. Inbox <code>.epub</code>, <code>.docx</code> &amp; Plain-Text Markdown Importers</h3>
          <p>Zip-Slip-safe OPF/XHTML <code>.epub</code> and OpenXML <code>.docx</code> converters turn existing manuscripts into clean YAML-frontmatter Markdown chapters inside comment-preserving <code>.rspub</code> projects.</p>
        </article>
        <article class="card card-highlight">
          <h3>2. Live Split-Pane <code>BookReader</code> Preview &amp; Story Crossroads Canvas</h3>
          <p>Preview Daylight, Sepia, Night, Warm Night, and OpenDyslexic typography side-by-side while visually wiring interactive branching routes on <code>RaggieSoftVisualCanvas.hpp</code> with orphan/cycle diagnostics (<code>RSP020</code>&ndash;<code>RSP025</code>).</p>
        </article>
        <article class="card">
          <h3>3. Compile-Time WCAG 2.2 AA Contrast &amp; Alt-Text Gates (<code>RSP012</code> / <code>RSP030</code>)</h3>
          <p>Verifies <code>&gt;= 4.5:1</code> chapter theme contrast, mandatory illustration alt text, <code>autoplay = false</code> chapter soundtracks, and exports standalone HTML5 VPAT 2.5 reports.</p>
        </article>
        <article class="card">
          <h3>4. Indie Publisher Web Shelves &amp; Bring-Your-Own Authenticode (<code>RSP040</code>)</h3>
          <p>Generates static <code>publisher-shelf.html</code> + SHA-256 JSON feeds and compiles per-user Book Reader Add-On installers signed strictly with each publisher’s own Authenticode certificate.</p>
        </article>
      </div>
    </section>
  `}function un(){return`
    <section class="hero" aria-labelledby="audio-studio-title">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Audio Studio • 100% Free MIT Creator IDE &amp; CLI for The Listening Room</span>
          <h1 id="audio-studio-title">Tap-to-Sync Timed Lyrics, Digital Liner Notes &amp; Signed HQ Album Add-Ons.</h1>
          <p class="lead">
            <strong>RaggieSoft Audio Studio</strong> is the free open-source (MIT) sister workstation to Publishing Studio,
            engineered in static <code>/MT</code> Win32 C++20 + Media Foundation / WASAPI for independent musicians and
            labels releasing albums into <strong>The Listening Room</strong> (part of <strong>RaggieSoft Home</strong>).
            Scrub waveforms at <code>0.5&times;&ndash;1.5&times;</code> pitch-preserved speed, stamp human-verified
            millisecond <code>.vtt</code> lyric cues, design accessible digital booklets, and compile Bring-Your-Own
            Authenticode album installers.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="/download">Explore Studio Downloads &rarr;</a>
            <a class="btn btn-outline" href="https://music.raggiesoft.com">Open The Listening Room</a>
            <a class="btn btn-outline" href="/">Back to Suite Overview</a>
          </div>
        </div>
        <figure class="hero-box-showcase">
          <img
            src="${Vr}"
            width="1200"
            height="960"
            alt="3D boxed software render of RaggieSoft Audio Studio — Waveform Timed-Lyric Studio and Album Packager."
          />
        </figure>
      </div>
    </section>

    <section aria-labelledby="audio-pillars-heading">
      <span class="eyebrow">Zero-Guesswork Human Lyric Verification &amp; Direct Indie Distribution</span>
      <h2 id="audio-pillars-heading" style="margin-top: 0.25rem;">Core Architectural Pillars of Audio Studio</h2>
      <div class="grid-2x2">
        <article class="card card-highlight">
          <h3>1. Visual Waveform &amp; Tap-to-Sync <code>.vtt</code> Lyric Studio</h3>
          <p>Real-time waveform scrubbing, pitch-preserved slow-down auditioning, tap-to-stamp millisecond cue boundaries, and live synchronized <em>Listening Room</em> lyric preview inside comment-preserving <code>.rsap</code> projects.</p>
        </article>
        <article class="card card-highlight">
          <h3>2. Compile-Time WCAG 2.2 AA Caption, Loudness &amp; ISO 3901 ISRC Gates</h3>
          <p>Enforces <code>&lt;= 22 CPS</code> and <code>&lt;= 2</code>-line caption readability, <code>autoplay = false</code> compliance, and strict US/ISO ISRC validation without overwriting existing catalog codes.</p>
        </article>
        <article class="card">
          <h3>3. Accessible Digital Liner-Notes Booklet Designer</h3>
          <p>Author illustrated Markdown album booklets, track-by-track credits, and verified cover art alt text with guaranteed Dark &amp; Light Mode contrast.</p>
        </article>
        <article class="card">
          <h3>4. Static Indie Label Shelves &amp; Bring-Your-Own Authenticode (<code>RSA040</code>)</h3>
          <p>100% Free (MIT) for solo artists and independent record labels; compiles static web shelves, HTML5 VPAT 2.5 reports, and per-user HQ Album Add-On installers signed with the artist’s or label’s own Authenticode certificate.</p>
        </article>
      </div>
    </section>
  `}function gn(){return`
    <section class="hero" aria-labelledby="hero-title" x-data="{ previewTab: 'aero' }">
      <div class="hero-split">
        <div>
          <span class="eyebrow">RaggieSoft Studio Flagship • v0.1.0 Shipping for Windows 11 x64 &amp; ARM64</span>
          <h1 id="hero-title">RaggieSoft Installer Studio — Install Without Limits.</h1>
          <p class="lead">
            Now in <strong><code>v0.1.0</code></strong> with our <strong>3-Mode Convertible Commercial UI Shell</strong>
            (<em>Workstation Classic</em>, <em>Fluent Compact <code>Ctrl+P</code></em>, &amp; <em>Tabbed Ribbon</em>—live-switchable
            per-tool or suite-wide) and <strong>11 bespoke <code>16px</code>&ndash;<code>256px</code> ARGB <code>.ico</code> assets</strong>!
            Compile genuine relational Windows Installer (<code>.msi</code>) databases, <strong>RaggieScript MSI</strong>
            (<code>RsscMsiCa.dll</code>), 64-bit Merge Modules (<code>.msm</code>), Binary-Delta Patches (<code>RsPatch.exe</code>),
            <strong>Multi-Step Unified Suites</strong>, <strong>Read-Only Verified Add-On Installers</strong>, <code>LZMS</code>
            Self-Extractors, <strong>RaggieScript EXE</strong>, and <strong><code>DialogSampler.exe</code></strong> in zero-dependency
            static <code>/MT</code> Win32 C++20.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="${pe}">Download Installer Studio v0.1.0 (Auto-Detects CPU)</a>
            <a class="btn btn-outline" href="${xe}">Full Offline v0.1.0 (x64 + ARM64 in One EXE)</a>
            <a class="btn btn-outline" href="${ze}">Studio Suite v0.1.0</a>
            <a class="btn btn-outline" href="#v0100-tour">Tour Convertible UI &amp; Icons &darr;</a>
            <a class="btn btn-outline" href="/download/previous-versions#installer-studio">Release Archive (v0.1.0)</a>
            <a class="btn btn-outline" href="/installer-studio/editions">Editions &amp; Matrix</a>
          </div>
          ${j()}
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
            3. AI-Friendly .rsip Manifest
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
          <pre aria-label="Plain-Text .rsip Project Manifest Example">; Comment-preserving .rsip manifest — survives GUI edits byte-for-byte!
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
      <span class="eyebrow">Headline Feature in v0.1.0 • Click Any Screenshot for Full 1:1 Native Resolution</span>
      <h2 id="is-v0100-tour-heading" style="margin-top: 0.25rem;">v0.1.0 Spotlight: 3-Mode Convertible Commercial UI &amp; 11-Asset Multi-DPI .ico Suite</h2>
      <p>
        Inspired by classic commercial IDEs and LibreOffice's user-selectable interface philosophy, <strong><code>v0.1.0</code></strong>
        replaces top grids of wide text buttons with a live-switchable vector shell (<em>Workstation Classic</em>,
        <em>Fluent Compact <code>Ctrl+P</code></em>, and <em>Tabbed Ribbon</em>) plus 11 bespoke 7-frame ARGB Windows 11
        application and Explorer document icons:
      </p>
      <div class="shot-grid">
        ${fo.map(I).join(`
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
            <h3>Shipping Today in Technical Preview (<code>v0.1.0</code>)</h3>
            <ul class="feature-list">
              <li><strong>3-Mode Convertible Commercial UI Shell &amp; 11 Multi-DPI <code>.ico</code> Assets (<code>v0.1.0</code>)</strong>: Live-switchable <em>Workstation Classic</em>, <em>Fluent Compact (<code>Ctrl+P</code>)</em>, and <em>Tabbed Ribbon</em> chrome (synced per-tool or suite-wide with zero restart), default <code>SW_SHOWMAXIMIZED</code> startup, rightmost <code>&amp;Help</code> menus, and 11 bespoke 7-frame ARGB <code>.ico</code> emblems across every executable and Explorer document type</li>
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
              <li><strong><code>v0.1.0</code> &amp; <code>v0.1.0</code> (Shipped) — SFX <code>.EXE</code>, Disk Spanning, <code>RaggieScript</code> &amp; Dual Dialog Stages</strong>: <code>rswsfx.exe</code> + <code>%TEMP%</code> software wrappers, multi-disc <code>CAB1..N.cab</code> sets, <code>RSWBC2</code> bytecode VM, turnkey <code>RsDialog</code> functions, and shared C++ &amp; <code>370&times;270</code> <code>MSI.DLL</code> WYSIWYG designers</li>
              <li><strong><code>v0.1.0</code> (Shipped) — Complete Servicing, <code>RsPatch.exe</code>, DRY <code>RsUpdate.exe</code> &amp; Offline <code>.rswlic</code></strong>: Declarative <code>[Upgrade]</code> servicing, <code>--plan-update</code> Component-Rule verifier, binary-delta patching, and zero-telemetry NIST P-256 ECDSA offline licensing</li>
              <li><strong><code>v0.1.0</code>&ndash;<code>v0.1.0</code> (Shipped) — Convertible Commercial UI, 11 Multi-DPI <code>.ico</code> Assets, Suites, Verified Add-Ons &amp; <code>DialogSampler.exe</code></strong>: 3-mode live-switchable Studio Shell, 11 custom Windows 11 icons, DVD/Web Workload Suites with Maintenance Mode &amp; LIFO rollback, 11-style verified <code>[HostApp]</code> Add-Ons, hybrid <code>RaggieScript MSI</code>, and interactive <code>DialogSampler.exe</code></li>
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
  `}function mn(){return`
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
        <em>Commercial licensing opens alongside <code>v1.0.0 GA</code>; during active Technical Preview, <code>v0.1.0</code> (across our <code>0.1.x</code> Technical Preview series) is free to download and evaluate with full Architect parity unlocked.</em>
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${pe}">Download Technical Preview v0.1.0 (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${xe}">Full Offline v0.1.0 (x64 + ARM64 in One EXE)</a>
        <a class="btn btn-outline" href="/download/previous-versions#installer-studio">Release Archive (v0.1.0)</a>
        <a class="btn btn-outline" href="#edition-comparison-matrix">Jump to Full Matrix &darr;</a>
      </div>
      ${j()}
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
      <span class="eyebrow">Shipped Since v0.1.0 • Community, Developer &amp; Architect Editions</span>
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
        <a class="btn btn-outline" href="/installer-studio/roadmap">View v0.1 &rarr; v1.0 Roadmap</a>
      </div>
    </section>
  `}function hn(){return`
    <section class="hero" aria-labelledby="tour-title">
      <span class="eyebrow">Real Native Win32 C++20 Captures • v0.1.0 on Windows 11</span>
      <h1 id="tour-title">v0.1.0 Visual Tour: Convertible UI, Custom .ico Suite &amp; Full-Size Screenshots</h1>
      <p class="lead">
        Every window on this page is rendered natively at runtime by static <code>/MT</code> Win32 C++20 executables
        (<code>InstallerStudio.exe</code>, <code>DialogSampler.exe</code>, <code>SetupWizard.exe</code>,
        <code>RaggieSoftHelp.exe</code>, and <code>msiprism.exe</code>)—now showcasing <strong><code>v0.1.0</code>'s 3-Mode
        Convertible Commercial UI</strong>, <strong>11 multi-DPI (<code>16px</code>&ndash;<code>256px</code>) ARGB <code>.ico</code>
        assets</strong>, <strong>all 11 selectable era-spanning wizard styles</strong>, and live Dark &harr; Light hot-swapping.
        <strong>Click or press Enter on any screenshot to inspect it at full 1:1 native size.</strong>
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${pe}">Download Installer Studio v0.1.0 (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${xe}">Full Offline v0.1.0 (x64 + ARM64 in One EXE)</a>
        <a class="btn btn-outline" href="https://raggiesoft.dev/ui-shell">Interactive UI Shell Sandbox</a>
        <a class="btn btn-outline" href="/installer-studio/changelog">v0.1.0 Release Notes</a>
        <a class="btn btn-outline" href="/installer-studio/roadmap">Explore v1.0 Roadmap</a>
      </div>
      ${j()}
    </section>

    <section id="convertible-ui-and-icons" aria-labelledby="tour-v0100-heading">
      <span class="eyebrow">New in v0.1.0 • Live Convertible Commercial UI Shell &amp; 11 Multi-DPI .ico Emblems</span>
      <h2 id="tour-v0100-heading" style="margin-top: 0.25rem;">Featured Tour: Three Live-Switchable UI Modes &amp; Complete Windows 11 Icon Suite</h2>
      <p>
        Switch live via <em>View &rarr; User Interface...</em> (or the top-right <code>UI &#9662;</code> / bottom-right status pill)
        on a <strong>per-tool</strong> or <strong>suite-wide</strong> basis with zero restart—paired with 11 crisp 7-frame ARGB
        application and Explorer document icons across every binary:
      </p>
      <div class="shot-grid">
        ${fo.map(I).join(`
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
        ${Qr.map(I).join(`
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
        ${Jr.map(I).join(`
`)}
      </div>
    </section>

    <section aria-labelledby="tour-tools-heading">
      <span class="eyebrow">Part 3 • Built-In Companion Tools (RaggieSoftHelp.exe &amp; msiprism.exe)</span>
      <h2 id="tour-tools-heading" style="margin-top: 0.25rem;">Instant F1 Offline Documentation &amp; 64-Bit SQL Database Inspection</h2>
      <div class="shot-grid">
        ${en.map(I).join(`
`)}
      </div>
    </section>

    <section id="v060-lab-previews" aria-labelledby="tour-lab-heading">
      <span class="eyebrow">Part 4 • Shipped in v0.1.0 • Suites, SFX, AeroWizards &amp; Dual Dialog Stages</span>
      <h2 id="tour-lab-heading" style="margin-top: 0.25rem;">Dual WYSIWYG Dialog Designers, Monotonic Dual-Bar Suites &amp; Compact SFX</h2>
      <p>
        Captured directly from our shipping Win32 C++20 builds in <code>v0.1.0</code>:
      </p>
      <div class="shot-grid">
        ${ea.map(I).join(`
`)}
      </div>
    </section>
  `}function fn(){return`
    <section class="hero" aria-labelledby="roadmap-page-title">
      <span class="eyebrow">Open Engineering Plan • v0.1.0 Public Baseline &rarr; 0.1.x Series &rarr; v1.0.0 GA</span>
      <h1 id="roadmap-page-title">Public Engineering Roadmap</h1>
      <p class="lead">
        <strong>RaggieSoft Installer Studio</strong> is built in the open as original, zero-dependency native Win32 C++20
        software for Windows 11 <code>x64</code> and <code>ARM64</code>. Every product across <strong>RaggieSoft Studio</strong>
        and our consumer desktop lineup begins cleanly at <strong><code>v0.1.0</code></strong>, advancing through deliberate
        <strong><code>0.1.x</code></strong> point releases toward our <strong><code>v1.0.0 GA</code> North Star</strong>:
        reaching the exact point where 100% of RaggieSoft's Windows applications, classic VB6 utilities, interactive novels,
        and audio archives are packaged, documented, signed, and updated exclusively with RaggieSoft Studio—with permanent
        <strong><a href="/installer-studio/editions">Community == 100% Architect parity</a></strong>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${Je}/blob/main/ROADMAP.md">View ROADMAP.md on GitHub</a>
        <a class="btn btn-outline" href="/installer-studio/ROADMAP.md">Open Raw ROADMAP.md</a>
        <a class="btn btn-outline" href="/installer-studio/editions">Editions &amp; Matrix</a>
        <a class="btn btn-outline" href="/installer-studio/screenshots">Visual Tour (v0.1.0)</a>
        <a class="btn btn-outline" href="/installer-studio/faq">Read FAQ</a>
      </div>
    </section>

    <section aria-labelledby="roadmap-matrix-heading">
      <span class="eyebrow">At-a-Glance Schedule</span>
      <h2 id="roadmap-matrix-heading">Milestone Overview Matrix</h2>
      <div class="table-wrap">
        <table>
          <caption>RaggieSoft Installer Studio Milestones from v0.1.0 Public Baseline to v1.0.0 GA and Post-1.0</caption>
          <thead>
            <tr>
              <th scope="col">Milestone</th>
              <th scope="col">Primary Focus</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row"><code>v0.1.0</code></th>
              <td><strong>Unified Suite-Wide Public Baseline</strong>: 3-Mode Convertible Commercial UI Shell (<em>Workstation Classic</em>, <em>Fluent Compact <code>Ctrl+P</code></em>, &amp; <em>Tabbed Ribbon</em>), 11 Multi-DPI (<code>16px</code>&ndash;<code>256px</code>) ARGB <code>.ico</code> Assets, 12-View C++20 IDE, All 11 Selectable Wizard Styles &amp; <code>DialogSampler.exe</code>, Relational <code>.MSI</code> / <code>.MSM</code> / <code>.MST</code> / <code>.MSP</code>, Hybrid <code>RaggieScript MSI</code> (<code>RsscMsiCa.dll</code>) &amp; <code>RaggieScript EXE</code>, Multi-Step Unified Suites, Read-Only Verified Add-Ons, <code>rswsfx.exe</code>, <code>msiprism.exe</code>, <code>RsPatch.exe</code>, DRY <code>RsUpdate.exe</code>, Offline ECDSA <code>.rswlic</code> Licensing, &amp; Microsoft Azure Artifact Signing</td>
              <td><span class="status-pill status-shipped">Shipped (Current)</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v0.1.x</code></th>
              <td><strong>Iterative Quality, Convertible UI Rollout &amp; Authoring Refinements</strong>: Continuous polish across all shipped Studio IDEs, expanded <code>RaggieScript</code> standard library &amp; reference documentation via Help Studio, dialog layout ergonomics, and real-world packaging dogfood feedback</td>
              <td><span class="status-pill status-next">Active Point-Release Track</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v0.2</code> – <code>v0.9</code></th>
              <td><strong>Remaining Studio Workstations &amp; Comprehensive Reference Manual</strong>: Native static <code>/MT</code> C++20 implementations of <em>Document Studio</em> (<code>PDF/UA-1</code>), <em>Localization Studio</em>, <em>Launcher Studio</em>, &amp; <em>Audio Studio</em>, C++20 migrations for <em>Accessibility</em> &amp; <em>Training Studio</em>, Signing Studio UI, and exhaustive NSIS/<code>MSI.CHM</code>-caliber Help Studio documentation</td>
              <td><span class="status-pill">Planned Pre-GA</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v1.0.0 GA</code></th>
              <td><strong>Production General Availability Cutover</strong>: Full 10-tool static <code>/MT</code> Win32 C++20 RaggieSoft Studio suite, complete multi-book offline &amp; web <code>F1</code> manuals with caret-aware symbol lookup, hardened clean-room OS/OSS importers, and 100% production dogfood cutover</td>
              <td><span class="status-pill">GA Target</span></td>
            </tr>
            <tr>
              <th scope="row"><code>v1.1+</code> (Post-1.0)</th>
              <td>Disposable Windows 11 Pro Sandbox (<code>.wsb</code>) Setup Capture, Visual Studio <code>.vsix</code> extension, Services/Firewall/XML/JSON config patchers, in-process <code>.MSIXBUNDLE</code>, 20-language <code>I18N</code> + RTL, &amp; CycloneDX/SPDX <code>--emit-sbom</code></td>
              <td><span class="status-pill">Post-1.0</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <div x-data="{ phaseFilter: 'all' }">
      <section aria-label="Filter Roadmap Milestones" style="margin-bottom: 1.5rem;">
        <div class="btn-row" role="group" aria-label="Show all milestones or focus on one track">
          <button type="button" class="btn" :class="phaseFilter === 'all' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'all'">All Milestones</button>
          <button type="button" class="btn" :class="phaseFilter === 'v010' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'v010'">v0.1.0 Baseline (Shipped Current)</button>
          <button type="button" class="btn" :class="phaseFilter === 'v01x' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'v01x'">v0.1.x &amp; Pre-GA (Active)</button>
          <button type="button" class="btn" :class="phaseFilter === 'v10' ? 'btn-primary' : 'btn-outline'" @click="phaseFilter = 'v10'">v1.0.0 GA &amp; v1.1+ (Target)</button>
        </div>
      </section>

      <section x-show="phaseFilter === 'all' || phaseFilter === 'v010'" aria-labelledby="phase-shipped-heading" class="calc-panel">
        <span class="status-pill status-shipped">Shipped Current • v0.1.0 Public Baseline</span>
        <h2 id="phase-shipped-heading" style="margin-top: 0.5rem;">Static /MT C++20 Foundation, Convertible Commercial UI, 11 Wizard Styles, RaggieScript, Suites &amp; Azure Signing</h2>
        <ul class="feature-list">
          <li><strong>3-Mode Convertible Commercial UI Shell &amp; 11 Multi-DPI <code>.ico</code> Assets</strong>: Live zero-restart switching across <em>Workstation Classic</em>, <em>Fluent Compact (<code>Ctrl+P</code>)</em>, and <em>Tabbed Ribbon</em> (per-tool or suite-wide via <code>HWND_BROADCAST</code>), default <code>SW_SHOWMAXIMIZED</code> startup, rightmost <code>&amp;Help</code> menus, and 7-frame ARGB icons across all 12 executables + <code>.rsip</code>/<code>.rsis</code>/<code>.rssc</code> files.</li>
          <li><strong>Complete Packaging &amp; Servicing Engines</strong>: Relational <code>.msi</code>, 64-bit <code>.msm</code>, <code>.mst</code>, <code>RsPatch.exe</code> (<code>msdelta.dll</code> <code>.msp</code> &amp; <code>.rswpatch</code>), hybrid <strong>RaggieScript MSI</strong> (<code>RsscMsiCa.dll</code>), <strong>RaggieScript EXE</strong>, <code>PackageKind = sfx</code> (<code>rswsfx.exe</code>), read-only verified <code>PackageKind = addon</code> content packs, and multi-step <code>PackageKind = suite</code> chainers across all 11 Wizard Styles.</li>
          <li><strong>Interactive <code>DialogSampler.exe</code>, Read/Write <code>msiprism.exe</code>, DRY <code>RsUpdate.exe</code> &amp; Offline <code>.rswlic</code></strong>: Safe zero-mutation 11-style &times; 7-persona wizard gallery, 64-bit SQL database editor, static-CDN updater shared with RaggieSoft Launcher, offline NIST P-256 ECDSA licensing (<code>Community == 100% Architect</code>), built-in <code>instbuild --mcp</code> server, clean-room OS/OSS importers, and Dual-Layer Microsoft Azure Artifact Signing.</li>
        </ul>
        <div class="btn-row">
          <a class="btn btn-primary" href="/installer-studio/screenshots">Explore Live v0.1.0 Screenshots</a>
          <a class="btn btn-outline" href="/installer-studio/changelog">Read v0.1.0 Release Notes</a>
        </div>
      </section>

      <section x-show="phaseFilter === 'all' || phaseFilter === 'v01x'" aria-labelledby="phase-v01x-heading" class="card" style="margin-bottom: 1.5rem;">
        <div>
          <span class="status-pill status-next">Active Track • v0.1.x &amp; Pre-GA Expansion</span>
          <h2 id="phase-v01x-heading" style="margin-top: 0.5rem;">Iterative <code>0.1.x</code> Refinements, Suite-Wide Convertible UI Rollout &amp; Extensive Help Reference</h2>
          <ul class="feature-list">
            <li><strong>Deliberate <code>0.1.x</code> Engineering Discipline</strong>: Continuous UX, compiler, validator, and runtime refinements across <code>0.1.1</code>, <code>0.1.2</code>, and subsequent point releases—reserving minor and major version milestones strictly for human-reviewed architectural leaps.</li>
            <li><strong>Extensive NSIS &amp; <code>MSI.CHM</code>-Caliber Documentation + Full 10-Tool Static C++20 Completion</strong>: Authoring deep, multi-book reference manuals for <code>.rsip</code>, <code>RaggieScript</code>, and Windows Installer internals in Help Studio alongside completing the remaining static <code>/MT</code> C++20 Studio workstations.</li>
          </ul>
        </div>
      </section>

      <section x-show="phaseFilter === 'all' || phaseFilter === 'v10'" aria-labelledby="phase-v10-heading" class="card">
        <div>
          <span class="status-pill">Target • v1.0.0 GA &amp; v1.1+</span>
          <h2 id="phase-v10-heading" style="margin-top: 0.5rem;"><code>v1.0.0 GA</code> Production Cutover &amp; Post-1.0 Enterprise Expansion</h2>
          <ul class="feature-list">
            <li><strong><code>v1.0.0 GA</code> Bar</strong>: 100% QA-verified across every RaggieSoft Studio and Consumer desktop release, complete caret-aware <code>F1</code> language &amp; schema documentation, interactive Signing Studio UI, and full 10-tool static <code>/MT</code> Win32 C++20 parity.</li>
            <li><strong><code>v1.1+</code> Expansion</strong>: Disposable Windows 11 Pro Sandbox (<code>.wsb</code>) setup capture, Visual Studio <code>.vsix</code> integration, declarative Windows Service / Firewall / scheduled-task / XML &amp; JSON config patchers, in-process <code>.MSIXBUNDLE</code> generation, 20+ language RTL/LTR localization packs, and <code>--emit-sbom</code>.</li>
          </ul>
        </div>
      </section>
    </div>
  `}function bn(){return`
    <section class="hero" aria-labelledby="docs-title">
      <span class="eyebrow">Single-Source Offline &amp; Web Manual • v0.1.0</span>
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
            <span class="eyebrow">Chapter 9 • Updates, Servicing &amp; Patching (New in v0.1.0)</span>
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
        <a class="btn btn-outline" href="/installer-studio/docs/selection-tree-and-dialogs#uac-elevation-timing">RequestedExecutionLevel &amp; UAC (v0.1.0)</a>
        <a class="btn btn-outline" href="/installer-studio/docs/cli-and-ai-agents#ai-specs">llms.txt &amp; SKILL.md</a>
        <a class="btn btn-outline" href="/installer-studio/docs/accessibility-and-vpat#vpat-export">VPAT 2.5 Export</a>
        <a class="btn btn-outline" href="/installer-studio/docs/msiprism-and-patches#msiprism">MSI Prism Inspector</a>
      </div>
    </section>

    <section aria-labelledby="search-schema-heading" x-data="{ q: '' }">
      <h2 id="search-schema-heading">Interactive .rsip &amp; .rsis Section Filter</h2>
      <div class="field-group" style="max-width: 32rem; margin-bottom: 1rem;">
        <label for="schema-filter">Filter manifest sections &amp; capabilities:</label>
        <input id="schema-filter" type="search" placeholder="Type Feature, Registry, Prerequisite, MergeModule, Component, MsiDialog..."
               x-model="q" style="width: 100%; padding: 0.6rem 0.8rem; border-radius: 0.5rem; border: 1px solid var(--border); background: var(--surface); color: var(--text);" />
      </div>

      <div class="table-wrap">
        <table>
          <caption>Complete .rsip Project, .rsis Suite &amp; .rsii Include Sections</caption>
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
              <td><code>.rsip</code> (v0.1.0+)</td>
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
              <td><code>.rsip</code> (<code>PackageKind = addon</code>, v0.1.0+)</td>
              <td>Verifies installed host app (<code>Name</code>, <code>UpgradeCode</code>, <code>RegistryKey</code>, <code>Executable</code>), exits with <code>1605</code> silently when missing or offers <code>&amp;Get Host App...</code>, unpacks to <code>ContentTargetRoot</code>/<code>ContentSubdir</code>, and pings live hosts via <code>RefreshArgs</code>.</td>
            </tr>
            <tr x-show="!q || 'suitepackage suite embedded side-by-side web workload sha256 rollbackboundary rollback_new arpsystemcomponent'.includes(q.toLowerCase())">
              <th scope="row"><code>[SuitePackage.&lt;Id&gt;]</code></th>
              <td><code>.rsip</code> (<code>PackageKind = suite</code>, v0.1.0+)</td>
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
  `}function Sn(){return`
    <section class="hero" aria-labelledby="faq-title">
      <span class="eyebrow">Technical &amp; Consumer Questions Answered • v0.1.0</span>
      <h1 id="faq-title">Frequently Asked Questions</h1>
      <p class="lead">
        Clear, honest answers about Dual-Layer Microsoft Azure Artifact Signing, why our universal installer targets
        64-bit <code>x64</code> and <code>ARM64</code> (skipping extinct <code>IA-64</code> and 32-bit <code>x86</code>
        host OS builds while still supporting legacy 32-bit app payloads), plain-English setup tiers, accessibility, and our
        official four-edition lineup (<a href="/installer-studio/editions"><code>Community == Architect</code> parity</a>).
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${pe}">Download Installer Studio v0.1.0 (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${xe}">Full Offline v0.1.0 (x64 + ARM64 in One EXE)</a>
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
              <strong>Every <code>v0.1.0</code>  installer and inner executable is 100%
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
              <strong>Microsoft Security Intelligence (WDSI)</strong> completes its review of our submitted <code>v0.1.0</code>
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
              <strong>Yes (shipped since <code>v0.1.0</code>):</strong> <code>[Package] RequestedExecutionLevel</code> gives you a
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
  `}function vn(){return`
    <section class="hero" aria-labelledby="chg-title">
      <span class="eyebrow">Public Engineering Log • Signed Universal x64 &amp; Native ARM64</span>
      <h1 id="chg-title">Version History &amp; Release Notes</h1>
      <p class="lead">
        Follow every public release of <strong>RaggieSoft Installer Studio</strong> and the unified
        <strong>RaggieSoft Studio</strong> suite—starting from our clean <strong><code>v0.1.0</code></strong>
        public baseline and advancing through deliberate <code>0.1.x</code> point releases toward <code>v1.0.0 GA</code>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${pe}">Download Latest v0.1.0 (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${xe}">Full Offline v0.1.0 (x64 + ARM64 in One EXE)</a>
        <a class="btn btn-outline" href="${ze}">Studio Suite v0.1.0</a>
        <a class="btn btn-outline" href="/download/previous-versions">Suite Binary Archive (v0.1.0)</a>
      </div>
    </section>

    <section aria-labelledby="v010-baseline-heading" class="calc-panel">
      <span class="release-badge">Current Public Baseline • v0.1.0 • December 2026</span>
      <h2 id="v010-baseline-heading" style="margin-top: 0.25rem;">v0.1.0 — Unified Suite-Wide Public Baseline: Convertible Commercial UI, Multi-DPI .ico Suite, 11 Wizard Styles, RaggieScript, Suites &amp; Azure Signing</h2>
      <ul class="feature-list">
        <li><strong>Unified <code>v0.1.0</code> Baseline Across RaggieSoft Studio &amp; Consumer Desktop Apps</strong>: Standardized every RaggieSoft Studio workstation, CLI, standalone utility, and consumer desktop app onto a clean <strong><code>v0.1.0</code></strong> version baseline (<code>0.1.x</code> point-release engineering track).</li>
        <li><strong>Live 3-Mode Convertible Commercial UI Shell &amp; 11-Asset Multi-DPI <code>.ico</code> Suite</strong>: Live zero-restart switching across <strong>Workstation Classic</strong> (owner-drawn Dark/Light/HC Menu Bar + grouped multi-DPI vector toolbar + <code>[&#9654; Build &#9662;]</code> split-button), <strong>Fluent Compact</strong> (inline Menu + centered <code>Ctrl+P</code> Quick Command Search + slim <code>38px</code> strip), and <strong>Tabbed Ribbon</strong> (<code>42px</code> Simplified / <code>76px</code> Expanded)—paired with flush <code>28px</code> mini-toolbars, a <code>24px</code> status bar, default <code>SW_SHOWMAXIMIZED</code> startup, rightmost <code>&amp;Help</code> menu ordering, and 7-frame (<code>16px</code>&ndash;<code>256px</code>) ARGB icons across all 12 executables + <code>.rsip</code>/<code>.rsis</code>/<code>.rssc</code> document types.</li>
        <li><strong>All 11 Selectable Wizard Styles, Interactive <code>DialogSampler.exe</code> &amp; WCAG 2.2 AA Runtime</strong>: <em>RaggieSoft Glass</em>, <em>Classic Wizard &rsquo;95</em>, <em>Classic Wizard &rsquo;97</em>, <em>Windows Aero Wizard</em>, <em>Windows 11 Fluent Mica</em>, <em>One-Click Express Splash</em>, <em>Unattended Progress Banner</em>, <em>Full-Screen 1995 Cobalt</em>, <em>Full-Screen 1995 Teal ACME</em>, <em>16:9 Media Autorun</em>, and <em>Compact Single-Dialog Setup</em>—all honoring OS Dark/Light Mode and High Contrast with compiler-emitted HTML5 <strong>VPAT 2.5</strong> reports.</li>
        <li><strong>Complete Packaging, Scripting &amp; Servicing Toolchain</strong>: Zero-dependency static <code>/MT</code> Win32 C++20 compiler (<code>instbuild.exe</code>, including built-in <code>--mcp</code> JSON-RPC 2.0 server, SARIF 2.1.0 diagnostics, &amp; clean-room OS/OSS importers), relational <code>.msi</code> / <code>.msm</code> / <code>.mst</code>, hybrid <strong>RaggieScript MSI</strong> (<code>RsscMsiCa.dll</code>), <strong>RaggieScript EXE</strong> (<code>RSWBC2</code> bytecode VM), read-only verified <code>[HostApp]</code> Add-On installers, multi-step <code>embedded | side-by-side | web</code> Workload Suites with Maintenance Mode &amp; 100% Cancel LIFO rollback, <code>RsPatch.exe</code> (<code>msdelta.dll</code>), 100% DRY <code>RsUpdate.exe</code>, <code>msiprism.exe</code>, <code>rswsfx.exe</code>, offline NIST P-256 ECDSA <code>.rswlic</code> licensing (<code>Community == 100% Architect</code>), and Dual-Layer Microsoft Azure Artifact Signing (98/98 C++20 self-tests passing).</li>
      </ul>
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
        <a class="btn btn-primary" href="${Kr}">Open Sample Live VPAT 2.5 Report (HTML5)</a>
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
  `}function yn(){return`
    <section class="hero" aria-labelledby="sec-title">
      <span class="eyebrow">Static /MT C++20 • Minimal SBOM • Air-Gap Friendly</span>
      <h1 id="sec-title">Security, Dual-Signing &amp; Zero-Telemetry Pledge</h1>
      <p class="lead">
        RaggieSoft Installer Studio is compiled directly from first-party C++20 source with <code>cl.exe /MT</code> and the stock
        Windows 11 SDK—linking only OS-resident <code>System32</code> libraries with zero third-party packages, zero outbound IDE
        telemetry, and zero cryptocurrency/blockchain code.
      </p>
      ${j()}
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
  `}function wn(){const e=`${w}/msi-prism/releases/v0.1.0`,t=`${w}/self-extractor/releases/v0.1.0`,o=`${w}/accessibility-studio/releases/v0.1.0`,a=`${w}/help-studio/releases/v0.1.0`,i=`${w}/training-studio/releases/v0.1.0`,s=`${w}/showcase-studio/releases/v0.1.0`,r=`${w}/publishing-studio/releases/v0.1.0`,n=`${w}/raggiescript/releases/v0.1.0`;return`
    <section class="hero" aria-labelledby="dl-hero-title">
      <span class="eyebrow">Centralized Suite Download Center • Unified v0.1.0 Baseline • Windows 11 x64 &amp; ARM64</span>
      <h1 id="dl-hero-title">Download RaggieSoft Studio — Complete Suite Hub (v0.1.0)</h1>
      <p class="lead">
        One centralized Download Center for the entire <strong>RaggieSoft Studio</strong> suite—unified at our clean
        <strong><code>v0.1.0</code></strong> public baseline across <strong>RaggieSoft Studio Suite <code>v0.1.0</code></strong>,
        <strong>Installer Studio <code>v0.1.0</code></strong> (3-Mode Convertible Commercial UI Shell, 11 multi-DPI Windows 11
        <code>.ico</code> assets, interactive <strong><code>DialogSampler.exe</code></strong>, read-only verified
        <code>PackageKind = addon</code> content packs, <code>RsscMsiCa.dll</code>, <code>RsPatch.exe</code>, DRY
        <code>RsUpdate.exe</code>, &amp; offline ECDSA <code>.rswlic</code> licensing), and all sibling Studio workstations.
        Inspect direct per-architecture binaries and checksums anytime at
        <a href="/download/previous-versions"><strong><code>/download/previous-versions</code></strong></a>.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${ze}">RaggieSoft Studio Suite v0.1.0 (Workload Setup)</a>
        <a class="btn btn-outline" href="${pe}">Installer Studio v0.1.0 Smart Web Setup</a>
        <a class="btn btn-outline" href="${D}/RaggieSoft-DialogSampler-v0.1.0-x64.exe">DialogSampler.exe (x64)</a>
        <a class="btn btn-outline" href="${D}/RaggieSoft-DialogSampler-v0.1.0-arm64.exe">DialogSampler.exe (ARM64)</a>
        <a class="btn btn-outline" href="/download/previous-versions">Suite Binary Matrix (v0.1.0) &rarr;</a>
        <a class="btn btn-outline" href="${Mt}">DRY studio-apps-manifest.json</a>
      </div>
      ${j()}
    </section>

    <section id="studio-suite" class="calc-panel" aria-labelledby="dl-suite-v010-heading">
      <span class="release-badge">v0.1.0 Public Baseline • Multi-Step Suite Wizard • Convertible UI &amp; Full .ico Suite</span>
      <h2 id="dl-suite-v010-heading" style="margin-top: 0.25rem;">RaggieSoft Studio Suite <code>v0.1.0</code> — Unified Workload Installer</h2>
      <p>
        Choose <em>Typical</em>, <em>Compact</em>, <em>Complete</em>, or <em>Custom</em> across <strong>Installer Studio v0.1.0</strong>,
        <strong>Accessibility Studio v0.1.0</strong>, <strong>Help Studio v0.1.0</strong>, <strong>Training Studio v0.1.0</strong>,
        <strong>Showcase Studio v0.1.0</strong>, <strong>Publishing Studio v0.1.0</strong>, <strong>MSI Prism v0.1.0</strong>, and
        <strong>Self-Extractor v0.1.0</strong>. Streams only selected native <code>x64</code> or <code>ARM64</code> <code>.msi</code>
        packages via TLS 1.2/1.3 <code>WinHTTP</code>, verifies <code>SHA-256</code> via <code>bcrypt.dll</code>, provides
        <em>Modify / Repair / Remove</em> Maintenance Mode, and unwinds newly installed session packages on Cancel.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${ze}">raggiesoft-studio-suite-v0.1.0-setup.exe (Auto-Detects CPU)</a>
        <a class="btn btn-outline" href="${qr}">Universal Launcher EXE (x64 + ARM64)</a>
        <a class="btn btn-outline" href="${We}/raggiesoft-studio-suite-v0.1.0-x64-setup.exe">x64 Suite Setup</a>
        <a class="btn btn-outline" href="${We}/raggiesoft-studio-suite-v0.1.0-arm64-setup.exe">ARM64 Suite Setup</a>
        <a class="btn btn-outline" href="${We}/raggiesoft-studio-suite-installer-vpat-2.5.html">HTML5 VPAT 2.5</a>
      </div>
    </section>

    <section id="installer-studio" class="calc-panel" aria-labelledby="dl-is-v010-heading">
      <span class="release-badge">Flagship Current Release • v0.1.0 • Convertible UI + 11 .ico Assets • Community == Architect</span>
      <h2 id="dl-is-v010-heading" style="margin-top: 0.25rem;">1. RaggieSoft Installer Studio <code>v0.1.0</code> — All Package Formats</h2>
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
          <caption>RaggieSoft Installer Studio v0.1.0 Downloadable Binaries and Compliance Artifacts</caption>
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
              <td><a class="btn btn-primary" href="${pe}">raggiesoft-installer-studio-v0.1.0-setup.exe</a></td>
            </tr>
            <tr>
              <th scope="row">Combined Universal Offline Setup (<code>.exe</code>)</th>
              <td>Single air-gapped portable executable bundling both native <code>x64</code> and <code>ARM64</code> installers.</td>
              <td><a class="btn btn-outline" href="${xe}">raggiesoft-installer-studio-v0.1.0-offline-setup.exe</a></td>
            </tr>
            <tr>
              <th scope="row">Native <code>x64</code> Bootstrapper &amp; Enterprise <code>.MSI</code></th>
              <td>Intel Core / Xeon &amp; AMD Ryzen workstations, Active Directory GPO, Microsoft Intune, and SCCM.</td>
              <td>
                <div class="btn-row">
                  <a class="btn btn-outline" href="${D}/raggiesoft-installer-studio-v0.1.0-x64-setup.exe">x64 Setup.exe</a>
                  <a class="btn btn-outline" href="${D}/raggiesoft-installer-studio-v0.1.0-x64.msi">x64 .MSI</a>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">Native <code>ARM64</code> Bootstrapper &amp; Enterprise <code>.MSI</code></th>
              <td>Snapdragon X Elite / Plus &amp; Windows 11 on ARM workstations (zero Prism emulation overhead).</td>
              <td>
                <div class="btn-row">
                  <a class="btn btn-outline" href="${D}/raggiesoft-installer-studio-v0.1.0-arm64-setup.exe">ARM64 Setup.exe</a>
                  <a class="btn btn-outline" href="${D}/raggiesoft-installer-studio-v0.1.0-arm64.msi">ARM64 .MSI</a>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">Standalone Dialog Sampler (<code>DialogSampler.exe</code>)</th>
              <td>Zero-install portable Win32 C++20 gallery previewing all 11 Wizard Styles &times; 7 project personas in 100% safe simulation mode.</td>
              <td>
                <div class="btn-row">
                  <a class="btn btn-outline" href="${D}/RaggieSoft-DialogSampler-v0.1.0-x64.exe">x64 DialogSampler.exe</a>
                  <a class="btn btn-outline" href="${D}/RaggieSoft-DialogSampler-v0.1.0-arm64.exe">ARM64 DialogSampler.exe</a>
                </div>
              </td>
            </tr>
            <tr>
              <th scope="row">Checksums &amp; Section 508 VPAT 2.5</th>
              <td>Deterministic SHA-256 verification manifest and compiler-emitted HTML5 WCAG 2.2 AA / Revised Section 508 report.</td>
              <td>
                <div class="btn-row">
                  <a class="btn btn-outline" href="${D}/SHA256SUMS.txt">SHA256SUMS.txt</a>
                  <a class="btn btn-outline" href="${D}/raggiesoft-installer-studio-installer-vpat-2.5.html">HTML5 VPAT 2.5</a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="studio-tools" aria-labelledby="dl-companions-heading">
      <span class="eyebrow">Packaged with Installer Studio v0.1.0 • Native x64 &amp; ARM64</span>
      <h2 id="dl-companions-heading" style="margin-top: 0.25rem;">2. All Active RaggieSoft Studio Workstations &amp; Companion Utilities (<code>v0.1.0</code>)</h2>
      <div class="card-grid">
        <article id="dialog-sampler" class="card">
          <div>
            <span class="release-badge">Portable Utility • v0.1.0 • DialogSampler.ico + SW_SHOWMAXIMIZED</span>
            <h3>RaggieSoft Dialog Sampler (<code>DialogSampler.exe</code>)</h3>
            <p>
              Interactive zero-dependency Win32 C++20 gallery letting you live-test all <strong>11 Wizard Styles</strong> across
              <strong>7 project personas</strong> (Standard, Verified Add-On, Blocked Add-On, Suite, Maintenance, SFX, &amp;
              RaggieScript <code>ui.*</code>) with zero disk or registry changes.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${D}/RaggieSoft-DialogSampler-v0.1.0-x64.exe">x64 DialogSampler.exe</a>
            <a class="btn btn-outline" href="${D}/RaggieSoft-DialogSampler-v0.1.0-arm64.exe">ARM64 DialogSampler.exe</a>
          </div>
        </article>

        <article id="msi-prism" class="card">
          <div>
            <span class="release-badge">Standalone Utility • v0.1.0 Convertible UI</span>
            <h3>RaggieSoft MSI Prism (<code>msiprism.exe</code>)</h3>
            <p>
              Standalone 64-bit Dark/Light read/write relational SQL table editor with 3-mode Convertible UI, flush row
              mini-toolbar, <code>MsiPrism.ico</code>, JSON exporter, and <code>--exec-sql</code> CLI for <code>.msi</code>,
              <code>.msm</code>, <code>.mst</code>, and <code>.msp</code> databases.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${e}/raggiesoft-msi-prism-v0.1.0-setup.exe">Smart Web Setup</a>
            <a class="btn btn-outline" href="${e}/raggiesoft-msi-prism-v0.1.0-offline-setup.exe">Universal Offline EXE</a>
            <a class="btn btn-outline" href="${e}/raggiesoft-msi-prism-v0.1.0-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${e}/raggiesoft-msi-prism-v0.1.0-arm64.msi">ARM64 .MSI</a>
          </div>
        </article>

        <article id="self-extractor" class="card">
          <div>
            <span class="release-badge">Standalone Utility • v0.1.0</span>
            <h3>RaggieSoft Self-Extractor (<code>rswsfx.exe</code>)</h3>
            <p>
              Standalone Win32 C++20 desktop &amp; <code>--pack</code> CLI builder for <code>LZMS</code> folder/<code>.zip</code>
              self-extracting <code>.exe</code> archives and <code>_ISDEL.EXE</code>-aware <code>%TEMP%</code> software wrappers.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${t}/raggiesoft-self-extractor-v0.1.0-setup.exe">Smart Web Setup</a>
            <a class="btn btn-outline" href="${t}/raggiesoft-self-extractor-v0.1.0-offline-setup.exe">Universal Offline EXE</a>
            <a class="btn btn-outline" href="${t}/raggiesoft-self-extractor-v0.1.0-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${t}/raggiesoft-self-extractor-v0.1.0-arm64.msi">ARM64 .MSI</a>
          </div>
        </article>

        <article id="accessibility-studio" class="card">
          <div>
            <span class="release-badge">v0.1.0 (.NET 11) • WCAG 2.2 &amp; SARIF 2.1.0</span>
            <h3>RaggieSoft Accessibility Studio</h3>
            <p>
              Source-level WCAG 2.2 AA &amp; Revised Section 508 HTML5, WAI-ARIA, CSS contrast, and WebVTT IDE with side-by-side
              Monaco Guided Fix diffs and OASIS SARIF 2.1.0 CI/CD CLI.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${o}/raggiesoft-accessibility-studio-v0.1.0-setup.exe">v0.1.0 Web Setup</a>
            <a class="btn btn-outline" href="${o}/raggiesoft-accessibility-studio-v0.1.0-offline-setup.exe">v0.1.0 Offline EXE</a>
            <a class="btn btn-outline" href="${o}/raggiesoft-accessibility-studio-v0.1.0-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${o}/SHA256SUMS.txt">SHA-256</a>
          </div>
        </article>

        <article id="help-studio" class="card">
          <div>
            <span class="release-badge">Static /MT C++20 • v0.1.0</span>
            <h3>RaggieSoft Help Studio</h3>
            <p>
              Zero-dependency 9-view <code>HelpStudio.exe</code> IDE, <code>rshbuild.exe</code> (<code>use help;</code> RaggieScript + offline <code>.rswlic</code>),
              and <code>RaggieSoftHelp.exe</code> federated viewer importing <code>.chm</code> / WinHelp <code>.hlp</code> into <code>F1</code> packs &amp; Reference Portals.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${a}/raggiesoft-help-studio-v0.1.0-setup.exe">Smart Web Setup</a>
            <a class="btn btn-outline" href="${a}/raggiesoft-help-studio-v0.1.0-offline-setup.exe">Universal Offline v0.1.0</a>
            <a class="btn btn-outline" href="${a}/raggiesoft-help-studio-v0.1.0-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${a}/raggiesoft-help-studio-v0.1.0-arm64.msi">ARM64 .MSI</a>
          </div>
        </article>

        <article id="training-studio" class="card">
          <div>
            <span class="release-badge">.NET 11 SCORM, xAPI &amp; cmi5 • v0.1.0</span>
            <h3>RaggieSoft Training Studio</h3>
            <p>
              Visual IDE (<code>TrainingStudio.exe</code>) and <code>rstbuild</code> CLI compiling plain-text <code>.rstp</code> +
              PowerPoint <code>.pptx</code> + verified <code>.vtt</code> captions into <code>&lt;50 KB</code> proxy-proof SCORM 1.2, 2004, xAPI &amp; cmi5 packages.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${i}/raggiesoft-training-studio-v0.1.0-setup.exe">Smart Web Setup</a>
            <a class="btn btn-outline" href="${i}/raggiesoft-training-studio-v0.1.0-offline-setup.exe">Universal Offline v0.1.0</a>
            <a class="btn btn-outline" href="${i}/raggiesoft-training-studio-v0.1.0-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${i}/raggiesoft-training-studio-v0.1.0-arm64.msi">ARM64 .MSI</a>
          </div>
        </article>

        <article id="showcase-studio" class="card">
          <div>
            <span class="release-badge">Static /MT C++20 &amp; .NET 11 • v0.1.0 + RaggieScript v0.1.0</span>
            <h3>RaggieSoft Showcase Studio &amp; RaggieScript v0.1.0 SDK</h3>
            <p>
              Author accessible 1990s <code>.BMP</code> &amp; Windows 11 Fluent Mica collector menus, or grab standalone
              <code>raggiescript.exe</code> v0.1.0 CLI binaries (<code>StoreScript</code> + <code>test</code> runner), offline
              <code>RaggieScriptHelp.exe</code>, and the <code>.NET</code> NuGet package.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${s}/raggiesoft-showcase-studio-v0.1.0-setup.exe">Showcase v0.1.0 Setup</a>
            <a class="btn btn-outline" href="${s}/raggiesoft-showcase-studio-v0.1.0-offline-setup.exe">Offline v0.1.0</a>
            <a class="btn btn-outline" href="${n}/RaggieSoft.RaggieScript.Core.0.1.0.nupkg">RaggieScript.Core 0.1.0 (.nupkg)</a>
            <a class="btn btn-outline" href="${n}/RaggieScriptHelp.exe">RaggieScriptHelp.exe (v0.1.0)</a>
          </div>
        </article>

        <article id="publishing-studio" class="card">
          <div>
            <span class="release-badge">Free MIT Digital Press • Static /MT C++20 • v0.1.0</span>
            <h3>RaggieSoft Publishing Studio</h3>
            <p>
              100% Free (MIT) static <code>/MT</code> Win32 C++20 8-view Digital Press IDE (<code>PublishingStudio.exe</code>) and
              <code>rspub.exe</code> CLI with <code>.epub</code>/<code>.docx</code>/Markdown import, Story Crossroads branch graph, and BYO-Authenticode Add-On packaging.
            </p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary" href="${r}/raggiesoft-publishing-studio-v0.1.0-setup.exe">Smart Web Setup</a>
            <a class="btn btn-outline" href="${r}/raggiesoft-publishing-studio-v0.1.0-offline-setup.exe">Universal Offline v0.1.0</a>
            <a class="btn btn-outline" href="${r}/raggiesoft-publishing-studio-v0.1.0-x64.msi">x64 .MSI</a>
            <a class="btn btn-outline" href="${r}/raggiesoft-publishing-studio-v0.1.0-arm64.msi">ARM64 .MSI</a>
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
      <pre aria-label="Headless RsUpdate.exe Check and Apply CLI Example">RsUpdate.exe --manifest=${Mt} --app-id=installer-studio --check
RsUpdate.exe --manifest=${Mt} --app-id=installer-studio --apply /s</pre>
    </section>
  `}function xn(){const e=l=>`${w}/raggiesoft-studio-suite/releases/${l}`,t=l=>`${ho}/releases/${l}`,o=l=>`${w}/msi-prism/releases/${l}`,a=l=>`${w}/self-extractor/releases/${l}`,i=l=>`${w}/accessibility-studio/releases/${l}`,s=l=>`${w}/help-studio/releases/${l}`,r=l=>`${w}/training-studio/releases/${l}`,n=l=>`${w}/showcase-studio/releases/${l}`,d=l=>`${w}/publishing-studio/releases/${l}`,c=l=>`${w}/raggiescript/releases/${l}`;return`
    <section class="hero" aria-labelledby="prev-ver-title">
      <span class="eyebrow">Centralized Suite Release Archive • Immutable Versioned CDN Directories</span>
      <h1 id="prev-ver-title">Release Archive &amp; Direct Suite Binary Matrix (v0.1.0)</h1>
      <p class="lead">
        Every public release across the <strong>RaggieSoft Studio</strong> suite is published to an immutable
        <code>releases/v&lt;X.Y.Z&gt;/</code> directory starting from our unified <strong><code>v0.1.0</code></strong>
        baseline—so Smart Web Stubs, CI/CD pipelines, and SHA-256 verification checks stay deterministic as future
        <code>0.1.x</code> point releases ship.
      </p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/download">&larr; Back to Suite Download Center (Latest v0.1.0)</a>
        <a class="btn btn-outline" href="/installer-studio/changelog">Read Release Notes (v0.1.0)</a>
      </div>
    </section>

    <section id="installer-studio" class="calc-panel" aria-labelledby="archive-table-heading" x-data="{ prodFilter: 'all' }">
      <span class="eyebrow">Direct Binary Matrix • Filter by Product Family</span>
      <h2 id="archive-table-heading" style="margin-top: 0.25rem;">All Published RaggieSoft Studio <code>v0.1.0</code> Baseline Releases (10 Packages)</h2>
      <div class="btn-row" role="group" aria-label="Filter release archive by product" style="margin-bottom: 1rem;">
        <button type="button" class="btn" :class="prodFilter === 'all' ? 'btn-primary' : 'btn-outline'" @click="prodFilter = 'all'">All Suite Releases (10)</button>
        <button type="button" class="btn" :class="prodFilter === 'installer' ? 'btn-primary' : 'btn-outline'" @click="prodFilter = 'installer'">Studio Suite &amp; Installer Studio (v0.1.0)</button>
        <button type="button" class="btn" :class="prodFilter === 'utilities' ? 'btn-primary' : 'btn-outline'" @click="prodFilter = 'utilities'">Dialog Sampler, MSI Prism, Self-Extractor &amp; RaggieScript</button>
        <button type="button" class="btn" :class="prodFilter === 'studios' ? 'btn-primary' : 'btn-outline'" @click="prodFilter = 'studios'">Help, Training, Showcase, Publishing &amp; A11y Studio</button>
      </div>

      <div class="table-wrap" style="margin-bottom: 0;">
        <table>
          <caption>Complete Direct Binary Download Matrix Across All Shipped RaggieSoft Studio v0.1.0 Products</caption>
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
              <th scope="row"><strong>RaggieSoft Studio Suite <code>v0.1.0</code></strong><br /><small>Public Baseline • Convertible UI Shell, 11 Multi-DPI .ico Assets &amp; 8 Workloads</small></th>
              <td>
                <a href="${e("v0.1.0")}/raggiesoft-studio-suite-v0.1.0-setup.exe">Smart Web Setup</a> •
                <a href="${e("v0.1.0")}/raggiesoft-studio-suite-v0.1.0-offline-setup.exe">Universal Suite EXE</a>
              </td>
              <td><a href="${e("v0.1.0")}/raggiesoft-studio-suite-v0.1.0-x64-setup.exe">x64 Suite Setup.exe</a></td>
              <td><a href="${e("v0.1.0")}/raggiesoft-studio-suite-v0.1.0-arm64-setup.exe">ARM64 Suite Setup.exe</a></td>
              <td>
                <a href="${e("v0.1.0")}/raggiesoft-studio-suite-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${e("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'installer'">
              <th scope="row"><strong>Installer Studio <code>v0.1.0</code></strong><br /><small>Public Baseline • 3-Mode Convertible Commercial UI, 11 Multi-DPI .ico Assets &amp; Rightmost Help</small></th>
              <td>
                <a href="${t("v0.1.0")}/raggiesoft-installer-studio-v0.1.0-setup.exe">Smart Web Setup</a> •
                <a href="${t("v0.1.0")}/raggiesoft-installer-studio-v0.1.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${t("v0.1.0")}/raggiesoft-installer-studio-v0.1.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${t("v0.1.0")}/raggiesoft-installer-studio-v0.1.0-x64.msi">x64 .MSI</a> •
                <a href="${t("v0.1.0")}/RaggieSoft-DialogSampler-v0.1.0-x64.exe">x64 Sampler</a>
              </td>
              <td>
                <a href="${t("v0.1.0")}/raggiesoft-installer-studio-v0.1.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${t("v0.1.0")}/raggiesoft-installer-studio-v0.1.0-arm64.msi">ARM64 .MSI</a> •
                <a href="${t("v0.1.0")}/RaggieSoft-DialogSampler-v0.1.0-arm64.exe">ARM64 Sampler</a>
              </td>
              <td>
                <a href="${t("v0.1.0")}/raggiesoft-installer-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${t("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft MSI Prism <code>v0.1.0</code></strong><br /><small>Public Baseline • 3-Mode Convertible UI, Flush Row Bar, Rightmost Help &amp; MsiPrism.ico</small></th>
              <td>
                <a href="${o("v0.1.0")}/raggiesoft-msi-prism-v0.1.0-setup.exe">Smart Web Setup</a> •
                <a href="${o("v0.1.0")}/raggiesoft-msi-prism-v0.1.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${o("v0.1.0")}/raggiesoft-msi-prism-v0.1.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${o("v0.1.0")}/raggiesoft-msi-prism-v0.1.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.1.0")}/raggiesoft-msi-prism-v0.1.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${o("v0.1.0")}/raggiesoft-msi-prism-v0.1.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${o("v0.1.0")}/raggiesoft-msi-prism-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${o("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieSoft Self-Extractor <code>v0.1.0</code></strong><br /><small>Public Baseline • LZMS Folder/.ZIP Self-Extractor &amp; %TEMP% Wrapper Builder</small></th>
              <td>
                <a href="${a("v0.1.0")}/raggiesoft-self-extractor-v0.1.0-setup.exe">Smart Web Setup</a> •
                <a href="${a("v0.1.0")}/raggiesoft-self-extractor-v0.1.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${a("v0.1.0")}/raggiesoft-self-extractor-v0.1.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${a("v0.1.0")}/raggiesoft-self-extractor-v0.1.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${a("v0.1.0")}/raggiesoft-self-extractor-v0.1.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${a("v0.1.0")}/raggiesoft-self-extractor-v0.1.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${a("v0.1.0")}/raggiesoft-self-extractor-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${a("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'utilities'">
              <th scope="row"><strong>RaggieScript CLI &amp; .NET SDK <code>v0.1.0</code></strong><br /><small>Public Baseline • 31 Namespaces, StoreScript, Test CLI, Offline Help &amp; NuGet SDK</small></th>
              <td><a href="${c("v0.1.0")}/RaggieSoft.RaggieScript.Core.0.1.0.nupkg">Core 0.1.0 .nupkg</a></td>
              <td><a href="${c("v0.1.0")}/raggiescript-v0.1.0-x64.exe">v0.1.0 x64.exe</a></td>
              <td><a href="${c("v0.1.0")}/raggiescript-v0.1.0-arm64.exe">v0.1.0 arm64.exe</a></td>
              <td>
                <a href="${c("v0.1.0")}/RaggieScriptHelp.exe">RaggieScriptHelp.exe (v0.1.0)</a> •
                <a href="${c("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Accessibility Studio <code>v0.1.0</code></strong><br /><small>Public Baseline • .NET 11 + Monaco Guided Fix Diffs &amp; SARIF 2.1.0 CLI</small></th>
              <td>
                <a href="${i("v0.1.0")}/raggiesoft-accessibility-studio-v0.1.0-setup.exe">Smart Web Setup</a> •
                <a href="${i("v0.1.0")}/raggiesoft-accessibility-studio-v0.1.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${i("v0.1.0")}/raggiesoft-accessibility-studio-v0.1.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${i("v0.1.0")}/raggiesoft-accessibility-studio-v0.1.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.1.0")}/raggiesoft-accessibility-studio-v0.1.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${i("v0.1.0")}/raggiesoft-accessibility-studio-v0.1.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${i("v0.1.0")}/raggiesoft-accessibility-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${i("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Help Studio <code>v0.1.0</code></strong><br /><small>Public Baseline • 9-View C++20 IDE, RaggieScript ('use help;'), .CHM/.HLP Rescue &amp; Federated Search</small></th>
              <td>
                <a href="${s("v0.1.0")}/raggiesoft-help-studio-v0.1.0-setup.exe">Smart Web Setup</a> •
                <a href="${s("v0.1.0")}/raggiesoft-help-studio-v0.1.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${s("v0.1.0")}/raggiesoft-help-studio-v0.1.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${s("v0.1.0")}/raggiesoft-help-studio-v0.1.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.1.0")}/raggiesoft-help-studio-v0.1.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${s("v0.1.0")}/raggiesoft-help-studio-v0.1.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${s("v0.1.0")}/raggiesoft-help-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${s("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Training Studio <code>v0.1.0</code></strong><br /><small>Public Baseline • Proxy-Proof SCORM 1.2/2004, xAPI, cmi5 &amp; .pptx Importer</small></th>
              <td>
                <a href="${r("v0.1.0")}/raggiesoft-training-studio-v0.1.0-setup.exe">Smart Web Setup</a> •
                <a href="${r("v0.1.0")}/raggiesoft-training-studio-v0.1.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${r("v0.1.0")}/raggiesoft-training-studio-v0.1.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${r("v0.1.0")}/raggiesoft-training-studio-v0.1.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${r("v0.1.0")}/raggiesoft-training-studio-v0.1.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${r("v0.1.0")}/raggiesoft-training-studio-v0.1.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${r("v0.1.0")}/raggiesoft-training-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${r("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Showcase Studio <code>v0.1.0</code></strong><br /><small>Public Baseline • 1990s .BMP, Fluent Mica &amp; _support Canvas Installers</small></th>
              <td>
                <a href="${n("v0.1.0")}/raggiesoft-showcase-studio-v0.1.0-setup.exe">Smart Web Setup</a> •
                <a href="${n("v0.1.0")}/raggiesoft-showcase-studio-v0.1.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${n("v0.1.0")}/raggiesoft-showcase-studio-v0.1.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${n("v0.1.0")}/raggiesoft-showcase-studio-v0.1.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.1.0")}/raggiesoft-showcase-studio-v0.1.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${n("v0.1.0")}/raggiesoft-showcase-studio-v0.1.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${n("v0.1.0")}/raggiesoft-showcase-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${n("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>

            <tr x-show="prodFilter === 'all' || prodFilter === 'studios'">
              <th scope="row"><strong>Publishing Studio <code>v0.1.0</code></strong><br /><small>Public Baseline • Free MIT 8-View C++20 Digital Press &amp; BYO-Authenticode Packager</small></th>
              <td>
                <a href="${d("v0.1.0")}/raggiesoft-publishing-studio-v0.1.0-setup.exe">Smart Web Setup</a> •
                <a href="${d("v0.1.0")}/raggiesoft-publishing-studio-v0.1.0-offline-setup.exe">Offline Universal EXE</a>
              </td>
              <td>
                <a href="${d("v0.1.0")}/raggiesoft-publishing-studio-v0.1.0-x64-setup.exe">x64 Setup.exe</a> •
                <a href="${d("v0.1.0")}/raggiesoft-publishing-studio-v0.1.0-x64.msi">x64 .MSI</a>
              </td>
              <td>
                <a href="${d("v0.1.0")}/raggiesoft-publishing-studio-v0.1.0-arm64-setup.exe">ARM64 Setup.exe</a> •
                <a href="${d("v0.1.0")}/raggiesoft-publishing-studio-v0.1.0-arm64.msi">ARM64 .MSI</a>
              </td>
              <td>
                <a href="${d("v0.1.0")}/raggiesoft-publishing-studio-installer-vpat-2.5.html">VPAT 2.5</a> •
                <a href="${d("v0.1.0")}/SHA256SUMS.txt">SHA256SUMS</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `}const Oo=[{path:"/",navGroup:"suite",navLabel:"Suite Overview",seoTitle:"RaggieSoft Studio — 8-Tool Packaging, A11y & Publishing",seoDescription:"Eight native Windows 11 x64 & ARM64 developer tools: Installer Studio v0.1.0, Convertible UI, Studio Suite, A11y, Training, Help & Showcase.",renderBody:tn},{path:"/download",navGroup:"suite",navLabel:"Downloads",seoTitle:"Suite Download Center — RaggieSoft Studio (x64 & ARM64)",seoDescription:"Download RaggieSoft Studio: Studio Suite v0.1.0, Installer Studio v0.1.0 (Convertible UI & .ico Suite), Dialog Sampler, MSI Prism, Help & A11y.",renderBody:wn},{path:"/download/previous-versions",navGroup:"suite",seoTitle:"Release Archive (v0.1.0) | RaggieSoft Studio",seoDescription:"Direct binary archive for all RaggieSoft Studio v0.1.0 baseline releases across Windows 11 x64, ARM64, Universal EXE, MSI, and HTML5 VPAT 2.5.",renderBody:xn},{path:"/editions",navGroup:"suite",navLabel:"Editions",seoTitle:"Suite Editions & Licensing Matrix | RaggieSoft Studio",seoDescription:"Compare Community (100% Architect parity), Essentials, Developer, and Architect editions across all 8 RaggieSoft Studio tools and All-Access Suites.",renderBody:on},{path:"/raggiescript",navGroup:"suite",navLabel:"RaggieScript",seoTitle:"RaggieScript (.rssc) — Studio & Micro-App Language",seoDescription:"Explore RaggieScript (.rssc): our C-family bytecode scripting language spanning all 8 RaggieSoft Studio tools, bespoke installers, and Windows micro-apps.",renderBody:an},{path:"/installer-studio",navGroup:"installer-studio",navLabel:"Overview",seoTitle:"RaggieSoft Installer Studio v0.1.0 — Native C++20 Packager",seoDescription:"Win32 C++20 MSI, Suite, Add-On & RaggieScript IDE (x64 & ARM64) with 3-Mode Convertible UI, 11 Multi-DPI .ico Assets, RsPatch, and Auto-VPAT 2.5.",renderBody:gn},{path:"/installer-studio/editions",navGroup:"installer-studio",navLabel:"Editions",seoTitle:"Editions & Product Matrix | RaggieSoft Installer Studio",seoDescription:"Compare Community (100% Architect parity), Essentials, Developer, and Architect editions of RaggieSoft Installer Studio, plus RaggieScript (.rssc).",renderBody:mn},{path:"/installer-studio/screenshots",navGroup:"installer-studio",navLabel:"Screenshots",seoTitle:"v0.1.0 Convertible UI & Icon Tour | Installer Studio",seoDescription:"Full-size Windows 11 tour of RaggieSoft Installer Studio v0.1.0: 3-Mode Convertible UI, 11 Multi-DPI .ico Assets, Dialog Sampler & 11 Wizard Styles.",renderBody:hn},{path:"/installer-studio/roadmap",navGroup:"installer-studio",navLabel:"Roadmap",seoTitle:"Public Engineering Roadmap | RaggieSoft Installer Studio",seoDescription:"Human-readable engineering roadmap for RaggieSoft Installer Studio from v0.1.0 through v1.0 GA across Windows 11 x64 and ARM64.",renderBody:fn},{path:"/installer-studio/docs",navGroup:"installer-studio",navLabel:"Docs & AI Spec",seoTitle:"Documentation & .rsip Spec | Installer Studio",seoDescription:"Searchable .rsip project and .rsis suite reference covering [SuitePackage], [HostApp] Add-Ons, [Upgrade], RsPatch, RsUpdate, and /llms.txt.",renderBody:bn},{path:"/installer-studio/faq",navGroup:"installer-studio",navLabel:"FAQ",seoTitle:"FAQ — Azure Signing, ARM64/x64 & Setup Types | RaggieSoft",seoDescription:"Answers on Microsoft Azure Artifact Signing, why IA-64 and 32-bit x86 host builds are skipped, Setup Types, and Community == Architect parity.",renderBody:Sn},{path:"/installer-studio/changelog",navGroup:"installer-studio",navLabel:"Changelog",seoTitle:"Version History & Changelog (v0.1.0) | Installer Studio",seoDescription:"Release notes and engineering changelog for RaggieSoft Installer Studio for RaggieSoft Installer Studio v0.1.0 across Windows 11 x64 and ARM64.",renderBody:vn},{path:"/installer-studio/vpat",navGroup:"installer-studio",navLabel:"Accessibility & VPAT",seoTitle:"WCAG 2.2 AA & VPAT 2.5 Engineering | Installer Studio",seoDescription:"Inspect how SetupWizard.exe, InstallerStudio.exe, and RaggieSoftHelp.exe deliver UI Automation, Dark Mode contrast, and VPAT 2.5 reports.",renderBody:Ho},{path:"/installer-studio/accessibility",navGroup:"installer-studio",seoTitle:"Accessible Windows Installer Architecture | RaggieSoft",seoDescription:"Native Win32 UI Automation, NVDA/JAWS/Narrator progress, High Contrast themes, and automated --emit-vpat reports in RaggieSoft Installer Studio.",renderBody:Ho},{path:"/installer-studio/security",navGroup:"installer-studio",navLabel:"Security",seoTitle:"Security, Static /MT C++20 & Signing | Installer Studio",seoDescription:"Static /MT Win32 C++20 compilation, dual-layer Azure Artifact Signing, offline CI builds, and our permanent zero-telemetry, zero-crypto pledge.",renderBody:yn},{path:"/training-studio",navGroup:"suite",navLabel:"Training Studio",seoTitle:"RaggieSoft Training Studio — WCAG 2.2 AA SCORM Compiler",seoDescription:"Compile plain-text .rstp + Markdown slides into bandwidth-proof <50 KB SCORM 1.2 & 2004 packages with offline checkpointing and Auto-VPAT 2.5.",renderBody:sn},{path:"/help-studio",navGroup:"suite",navLabel:"Help Studio",seoTitle:"RaggieSoft Help Studio — Offline F1 Help & .CHM Import",seoDescription:"Migrate legacy Microsoft HTML Help (.hhp, .hhc, .hhk, .chm) into modular .rshm packs or standalone zero-dependency Win32 C++20 F1 help clients.",renderBody:rn},{path:"/document-studio",navGroup:"suite",navLabel:"Document Studio",seoTitle:"RaggieSoft Document Studio — Tagged PDF/UA-1 Compiler",seoDescription:"Compile plain-text .rsdp manifests and Markdown into machine-verified ISO 14289-1 Tagged PDF/UA-1 handbooks, policies, and Section 508 forms.",renderBody:nn},{path:"/localization-studio",navGroup:"suite",navLabel:"Localization Studio",seoTitle:"RaggieSoft Localization Studio — .RESX, XLIFF & WebVTT",seoDescription:"Side-by-side .RESX, XLIFF 2.1, .rsip, .rstp, and WebVTT localization IDE with locked format tokens, & mnemonic checks, and <=25 CPS caption gates.",renderBody:dn},{path:"/launcher-studio",navGroup:"suite",navLabel:"Launcher Studio",seoTitle:"RaggieSoft Launcher Studio — Custom Desktop App Hubs",seoDescription:"Visual IDE and .rslp manifest compiler for building white-label Windows 11 x64 & ARM64 desktop app hubs, offline shelves, and static-CDN updaters.",renderBody:cn},{path:"/showcase-studio",navGroup:"suite",navLabel:"Showcase Studio",seoTitle:"RaggieSoft Showcase Studio — Accessible Collector Menus",seoDescription:"Author classic 1990s .BMP CD-ROM menus with WCAG 2.2 AA safeguards and modern Windows 11 FluentMica launchpads in zero-dependency Win32 C++20.",renderBody:ln},{path:"/publishing-studio",navGroup:"suite",navLabel:"Publishing Studio",seoTitle:"RaggieSoft Publishing Studio — Indie Digital Book Press",seoDescription:"Free MIT Win32 C++20 visual IDE and CLI for authoring illustrated novels, Story Crossroads interactive fiction, and signed Book Reader Add-On shelves.",renderBody:pn},{path:"/audio-studio",navGroup:"suite",navLabel:"Audio Studio",seoTitle:"RaggieSoft Audio Studio — Timed Lyrics & Album Packager",seoDescription:"Free MIT Win32 C++20 waveform timed-lyric studio, liner-notes designer, and Bring-Your-Own Authenticode album packager for The Listening Room.",renderBody:un}];function Cn(e,t){const o=Oo.find(h=>h.path===e),a=e==="/installer-studio"||e.startsWith("/installer-studio/"),i=e.startsWith("/installer-studio/docs/")?"/installer-studio/docs":e==="/installer-studio/accessibility"?"/installer-studio/vpat":e,s=[{href:"/installer-studio",label:"Installer Studio",meta:"v0.1.0 • Convertible UI &amp; .ico Suite",isCurrent:e==="/installer-studio",isSection:a&&e!=="/installer-studio"},{href:"/accessibility-studio",label:"Accessibility Studio",meta:"v0.1.0 • WCAG 2.2 &amp; SARIF",isCurrent:!1,isSection:!1},{href:"/training-studio",label:"Training Studio",meta:"v0.1.0 • SCORM 1.2/2004 &amp; xAPI",isCurrent:e==="/training-studio",isSection:!1},{href:"/help-studio",label:"Help Studio",meta:"v0.1.0 • Offline F1 &amp; .CHM/.HLP",isCurrent:e==="/help-studio",isSection:!1},{href:"/showcase-studio",label:"Showcase Studio",meta:"v0.1.0 • .BMP &amp; FluentMica Menus",isCurrent:e==="/showcase-studio",isSection:!1},{href:"/document-studio",label:"Document Studio",meta:"Tagged ISO PDF/UA-1",isCurrent:e==="/document-studio",isSection:!1},{href:"/localization-studio",label:"Localization Studio",meta:".RESX, XLIFF &amp; WebVTT",isCurrent:e==="/localization-studio",isSection:!1},{href:"/launcher-studio",label:"Launcher Studio",meta:"Desktop App Hubs &amp; Updaters",isCurrent:e==="/launcher-studio",isSection:!1},{href:"/publishing-studio",label:"Publishing Studio",meta:"Free MIT • Books &amp; Story Crossroads",isCurrent:e==="/publishing-studio",isSection:!1},{href:"/audio-studio",label:"Audio Studio",meta:"Free MIT • Timed Lyrics &amp; Albums",isCurrent:e==="/audio-studio",isSection:!1}],r=a||s.some(h=>h.isCurrent||h.isSection),n=s.map(h=>{const V=h.isCurrent?' aria-current="page"':"";return`<li><a class="studio-dropdown-link${h.isSection?" is-section-active":""}" href="${h.href}"${V}><strong>${h.label}</strong><span>${h.meta}</span></a></li>`}).join(`
                  `),d=s.map(h=>{const V=h.isCurrent?' aria-current="page"':"";return`<li class="mobile-only-nav-item"><a class="nav-link${h.isSection?" is-section-active":""}" href="${h.href}"${V}>${h.label}</a></li>`}).join(`
              `),c=e==="/"?' aria-current="page"':"",l=e==="/editions"?' aria-current="page"':"",p=e==="/raggiescript"?' aria-current="page"':"",m=e==="/download"?' aria-current="page"':"",b=e==="/download/previous-versions"?" is-section-active":"",k=[`<li><a class="nav-link" href="/"${c}>Suite</a></li>`,`<li class="studio-nav-dropdown" x-data="{ open: false }" @mouseenter="open = true" @mouseleave="open = false" @click.outside="open = false" @keydown.escape.window="open = false">
                <button type="button" class="nav-link studio-dropdown-btn${r?" is-section-active":""}" :aria-expanded="open.toString()" aria-controls="studio-products-menu" @click="open = !open">
                  <span>Products</span>
                  <span class="studio-caret" aria-hidden="true">&#9662;</span>
                </button>
                <ul id="studio-products-menu" class="studio-dropdown-menu" :class="open ? 'is-open' : ''" aria-label="RaggieSoft Studio Tools">
                  ${n}
                </ul>
              </li>`,d,`<li><a class="nav-link" href="/editions"${l}>Editions</a></li>`,`<li><a class="nav-link" href="/raggiescript"${p}>RaggieScript</a></li>`,`<li><a class="nav-link nav-link-cta${b}" href="/download"${m}>Download</a></li>`].join(`
              `),u=Oo.filter(h=>h.navGroup==="installer-studio"&&!!h.navLabel),y=a?`
      <div class="product-subnav">
        <div class="product-subnav-inner">
          <span class="product-subnav-label">Installer Studio v0.1.0:</span>
          <nav aria-label="Installer Studio Product Pages">
            <ul class="product-subnav-list">
              ${u.map(h=>{const V=h.path===i?' aria-current="page"':"";return`<li><a class="product-subnav-link" href="${h.path}"${V}>${h.navLabel}</a></li>`}).join(`
              `)}
              <li><a class="product-subnav-link" href="/download#installer-studio">Suite Downloads</a></li>
              <li><a class="product-subnav-link" href="/download/previous-versions#installer-studio">Previous Versions</a></li>
              <li><a class="product-subnav-link" href="${Je}">GitHub</a></li>
            </ul>
          </nav>
        </div>
      </div>`:"",C=a?`
          <div class="mobile-product-subnav">
            <span class="mobile-product-subnav-title">Installer Studio v0.1.0 Pages</span>
            <nav aria-label="Installer Studio Mobile Sub-Pages">
              <ul class="nav-list">
                ${u.map(h=>{const V=h.path===i?' aria-current="page"':"";return`<li><a class="nav-link" href="${h.path}"${V}>${h.navLabel}</a></li>`}).join(`
                `)}
                <li><a class="nav-link" href="/download#installer-studio">Suite Downloads (v0.1.0)</a></li>
                <li><a class="nav-link" href="/download/previous-versions#installer-studio">Previous Versions</a></li>
                <li><a class="nav-link" href="${Je}">Installer Studio GitHub</a></li>
              </ul>
            </nav>
          </div>`:"",z=o?o.renderBody():`
        <section class="hero" aria-labelledby="err-title">
          <span class="eyebrow">HTTP 404 • Route Not Found</span>
          <h1 id="err-title">Page Not Found</h1>
          <p class="lead">The requested RaggieSoft Studio suite or product documentation page could not be found.</p>
          <div class="btn-row">
            <a class="btn btn-primary" href="/">Open RaggieSoft Studio Suite Overview</a>
            <a class="btn btn-outline" href="/download">Suite Download Center (v0.1.0)</a>
            <a class="btn btn-outline" href="/download/previous-versions">Release Archive (v0.1.0)</a>
          </div>
        </section>
      `,ta=`
    <header class="site-header" data-theme="dark">
      <div class="header-inner">
        <a class="brand-link" href="/" title="${a?"Installer Studio v0.1.0 • Zero-Dependency Win32 C++20 for x64 &amp; ARM64":e==="/training-studio"?"Training Studio v0.1.0 • Bandwidth-Proof WCAG 2.2 AA SCORM, xAPI &amp; cmi5":e==="/help-studio"?"Help Studio • Native Offline F1 Help &amp; Legacy .CHM / .HHP Migration":e==="/document-studio"?"Document Studio • Deterministic ISO 14289-1 Tagged PDF/UA-1 Compiler":e==="/localization-studio"?"Localization Studio • Multilingual .RESX, XLIFF &amp; WebVTT Compliance IDE":e==="/launcher-studio"?"Launcher Studio • Branded Desktop App Hubs &amp; Static-CDN Updaters":e==="/showcase-studio"?"Showcase Studio • Accessible 1990s .BMP, FluentMica &amp; _support\\ Installers":e==="/editions"?"Suite-Wide Editions • Community == 100% Architect Parity Across All 8 Tools":e==="/raggiescript"?"RaggieScript (.rssc) • Unified Studio &amp; Windows Micro-App Scripting Engine":"Eight-Tool Packaging, Accessibility, Training, Help &amp; Publishing Suite"}">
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
              ${k}
            </ul>
          </nav>${C}
        </div>
      </div>
    </header>${y}

    <main id="main-content" class="container" tabindex="-1">
      ${z}
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-links">
          <a href="/">Suite Overview (8 Tools)</a>
          <a href="/download">Suite Download Center (v0.1.0)</a>
          <a href="/download/previous-versions">Release Archive (v0.1.0)</a>
          <a href="/editions">Suite Editions &amp; Bundles</a>
          <a href="/raggiescript">RaggieScript (.rssc)</a>
          <a href="/installer-studio">Installer Studio (v0.1.0)</a>
          <a href="/accessibility-studio">Accessibility Studio (v0.1.0)</a>
          <a href="/training-studio">Training Studio (v0.1.0)</a>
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
          <a href="${Je}">Installer GitHub</a>
          <a href="${Yr}">Accessibility GitHub</a>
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
        <p class="disclaimer-box">${Xr}</p>
      </div>
    </footer>
  `;function oa(h){return h.replace(/<table\b([^>]*)>([\s\S]*?)<\/table>/gi,(V,gt,bo)=>{const So=[],vo=bo.match(/<thead\b[^>]*>([\s\S]*?)<\/thead>/i);if(vo){const Ie=/<th\b[^>]*>([\s\S]*?)<\/th>/gi;let M;for(;(M=Ie.exec(vo[1]))!==null;){const Re=M[1].replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&bull;/g,"•").replace(/&ndash;/g,"–").replace(/&mdash;/g,"—").replace(/\s+/g," ").trim();So.push(Re)}}let Ae=bo.replace(/<thead\b([^>]*)>/gi,(Ie,M)=>/\brole=/i.test(M)?`<thead${M}>`:`<thead${M} role="rowgroup">`).replace(/<tbody\b([^>]*)>/gi,(Ie,M)=>/\brole=/i.test(M)?`<tbody${M}>`:`<tbody${M} role="rowgroup">`);Ae=Ae.replace(/<thead\b([^>]*)>([\s\S]*?)<\/thead>/gi,(Ie,M,Re)=>{const mt=Re.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi,(ia,Y,ht)=>{const ft=/\brole=/i.test(Y)?Y:`${Y} role="row"`,bt=ht.replace(/<th\b([^>]*)>/gi,(yo,qe)=>/\brole=/i.test(qe)?`<th${qe}>`:`<th${qe} role="columnheader">`);return`<tr${ft}>${bt}</tr>`});return`<thead${M}>${mt}</thead>`}),Ae=Ae.replace(/<tbody\b([^>]*)>([\s\S]*?)<\/tbody>/gi,(Ie,M,Re)=>{const mt=Re.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi,(ia,Y,ht)=>{const ft=/\brole=/i.test(Y)?Y:`${Y} role="row"`;let bt=0;const yo=ht.replace(/<(th|td)\b([^>]*)>([\s\S]*?)<\/\1>/gi,(qe,aa,me,wo)=>{const sa=bt++;if(aa.toLowerCase()==="th")return`<th${/\brole=/i.test(me)?me:`${me} role="rowheader"`}>${wo}</th>`;let St=/\brole=/i.test(me)?me:`${me} role="cell"`;const xo=So[sa]||"";if(xo&&!/\bdata-label=/i.test(St)){const Co=xo.replace(/"/g,"&quot;");St+=` data-label="${Co}"`}return`<td${St}>${wo}</td>`});return`<tr${ft}>${yo}</tr>`});return`<tbody${M}>${mt}</tbody>`});let q=gt;return/\brole=/i.test(q)||(q+=' role="table"'),/\bclass="([^"]*)"/i.test(q)?q=q.replace(/\bclass="([^"]*)"/i,'class="$1 rs-mobile-cards"'):q+=' class="rs-mobile-cards"',`<table${q}>${Ae}</table>`})}return{html:oa(ta)}}const Dt=document.getElementById("app");if(Dt&&Dt.innerHTML.includes("SSR_OUTLET")){const e=window.location.pathname.replace(/\.html$/i,"").replace(/\/+$/,"")||"/";Dt.innerHTML=Cn(e).html}document.addEventListener("click",e=>{const t=e.target;if(!t)return;const o=t.closest("[data-open-dialog]");if(o){const i=o.getAttribute("data-open-dialog"),s=i?document.getElementById(i):null;s&&typeof s.showModal=="function"&&s.showModal();return}const a=t.closest("[data-close-dialog]");if(a){const i=a.closest("dialog");i&&i.close();return}t.tagName==="DIALOG"&&t.classList.contains("shot-lightbox")&&t.close()});window.Alpine=Qi;Qi.start();
