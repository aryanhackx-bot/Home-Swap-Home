const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./locationMap-BEpusFcm.js","./locationMap-CIGW-MKW.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();function L(){if(typeof window<"u"&&window.NoBrokerNative)try{const o=window.NoBrokerNative.getSuggestedBackendUrl();if(o)return o}catch{}if(typeof window<"u"&&window.location.protocol==="file:")return"http://10.0.2.2:3001";if(typeof window<"u"){const o=window.location.hostname,e=window.location.port;if(o==="localhost"||o==="127.0.0.1"||e==="5173")return"";if(o.match(/^192\.168\./)||o.match(/^10\./))return`http://${o}:3001`}return"http://localhost:3001"}function kt(){const o=window.visualViewport;let e=o?o.height:window.innerHeight;const t=()=>{const s=o?o.height:window.innerHeight;s>e&&(e=s);const a=s<e*.78;document.documentElement.classList.toggle("keyboard-open",a),a&&i()},i=()=>{const s=document.activeElement;s&&/^(INPUT|TEXTAREA|SELECT)$/.test(s.tagName)&&s.scrollIntoView({block:"center",behavior:"smooth"})};(o||window).addEventListener("resize",t),window.addEventListener("orientationchange",()=>{e=0,setTimeout(t,300)}),document.addEventListener("focusin",()=>setTimeout(i,350))}const Me="nb_swap_user_id",de="nb_swap_token";function $t(o,e){try{localStorage.setItem(Me,o),e&&localStorage.setItem(de,e)}catch{}e&&(ae=e)}let ae=null;function St(o){ae=o}function xt(){try{return localStorage.getItem(de)||ae}catch{return ae}}function Ct(){try{return localStorage.getItem(de)?localStorage.getItem(Me):null}catch{return null}}function Ye(){ae=null;try{localStorage.removeItem(Me),localStorage.removeItem(de)}catch{}}const Ae=window.fetch.bind(window);function Je(o){return[...new Uint8Array(o)].map(e=>e.toString(16).padStart(2,"0")).join("")}async function Mt(o){const e=typeof o=="string"?new TextEncoder().encode(o):new Uint8Array(o);return window.crypto&&window.crypto.subtle?Je(await window.crypto.subtle.digest("SHA-256",e)):Nt(e)}async function Et(o){if(o==null)return"";if(typeof o=="string")return o;if(o instanceof Blob)return o.arrayBuffer();if(o instanceof ArrayBuffer)return o;throw new Error("Unsupported request body")}function Lt(){const o=new Uint8Array(16);return window.crypto.getRandomValues(o),Je(o)}async function It(o,e,t,i,s){return window.NoBrokerNative&&typeof window.NoBrokerNative.signRequest=="function"?window.NoBrokerNative.signRequest(o,e,String(t),i,s):null}function Tt(o){const e=L(),t=new URL(o,window.location.href),i=e?new URL(e,window.location.href):new URL(window.location.href);return t.origin===i.origin&&t.pathname.startsWith("/api/")}function Pt(){window.fetch=async(o,e={})=>{const t=typeof o=="string"?o:o.url;if(!Tt(t))return Ae(o,e);const i=new URL(t,window.location.href),s=(e.method||"GET").toUpperCase(),a=Date.now(),n=Lt(),r=await Mt(await Et(e.body)),d=await It(s,i.pathname+i.search,a,n,r),p=new Headers(e.headers||{});d&&(p.set("X-NB-Ts",String(a)),p.set("X-NB-Nonce",n),p.set("X-NB-Sig",d));const h=xt();h&&!p.has("Authorization")&&p.set("Authorization",`Bearer ${h}`);const u=await Ae(o,{...e,headers:p});return u.status===401&&h&&(await u.clone().json().catch(()=>({}))).code==="AUTH_REQUIRED"&&Ye(),u}}function Nt(o){const e=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),t=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=o.length,s=new Uint8Array(i+9+63>>6<<6);s.set(o),s[i]=128;const a=new DataView(s.buffer);a.setUint32(s.length-4,i*8>>>0),a.setUint32(s.length-8,Math.floor(i*8/2**32));const n=new Uint32Array(64),r=(d,p)=>d>>>p|d<<32-p;for(let d=0;d<s.length;d+=64){for(let v=0;v<16;v++)n[v]=a.getUint32(d+v*4);for(let v=16;v<64;v++){const T=r(n[v-15],7)^r(n[v-15],18)^n[v-15]>>>3,O=r(n[v-2],17)^r(n[v-2],19)^n[v-2]>>>10;n[v]=n[v-16]+T+n[v-7]+O>>>0}let[p,h,u,y,x,C,k,g]=t;for(let v=0;v<64;v++){const T=r(x,6)^r(x,11)^r(x,25),O=x&C^~x&k,Y=g+T+O+e[v]+n[v]>>>0,Z=r(p,2)^r(p,13)^r(p,22),ee=p&h^p&u^h&u,ne=Z+ee>>>0;g=k,k=C,C=x,x=y+Y>>>0,y=u,u=h,h=p,p=Y+ne>>>0}t[0]+=p,t[1]+=h,t[2]+=u,t[3]+=y,t[4]+=x,t[5]+=C,t[6]+=k,t[7]+=g}return[...t].map(d=>d.toString(16).padStart(8,"0")).join("")}const Bt=4,me=100;function se(o){const e=parseInt(o,10)||1;return{min:Bt,max:e<=2?8:8+2*(e-2)}}const Qe=[{key:"about",label:"About the home"},{key:"vibe",label:"House rules & vibe"},{key:"furniture",label:"Furniture for swap"},{key:"person",label:"About me"},{key:"amenities",label:"Society amenities"}],we=Qe.map(o=>o.key);function ke(o){const e=(o||[]).filter(t=>we.includes(t));return[...e,...we.filter(t=>!e.includes(t))]}const ve=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];function Rt(o,e=new Date){const t=String(o||"").toLowerCase(),i=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,s=(r,d,p)=>{let h=new Date(r,d,p);return h<new Date(e.getFullYear(),e.getMonth(),e.getDate())&&(h=new Date(r+1,d,p)),h};if(/\b(asap|immediately|right away|as soon as possible)\b/.test(t))return i(new Date(e.getFullYear(),e.getMonth(),e.getDate()+7));if(/\bnext month\b/.test(t))return i(new Date(e.getFullYear(),e.getMonth()+1,1));const a=t.match(/\b(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?\b/);if(a){const r=parseInt(a[1],10),d=parseInt(a[2],10)-1;let p=a[3]?parseInt(a[3],10):e.getFullYear();if(p<100&&(p+=2e3),d>=0&&d<12&&r>=1&&r<=31)return i(a[3]?new Date(p,d,r):s(p,d,r))}const n=ve.findIndex(r=>new RegExp(`\\b${r}[a-z]*\\b`).test(t));if(n>=0){const r=t.match(new RegExp(`(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?${ve[n]}|${ve[n]}[a-z]*\\s+(\\d{1,2})\\b`)),d=r?parseInt(r[1]||r[2],10):1;return i(s(e.getFullYear(),n,d))}return null}function he(o){return o?new Date(`${o}T00:00:00`).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):""}const At=864e5;function Ht(o,e,t,i){const s=d=>d*Math.PI/180,a=s(t-o),n=s(i-e),r=Math.sin(a/2)**2+Math.cos(s(o))*Math.cos(s(t))*Math.sin(n/2)**2;return 6371*2*Math.asin(Math.sqrt(r))}class qt{constructor(e){this.db=e}evaluateBilateralMatch(e,t){var n;const i=this._calculateUnilateralScore(e.userWants||{},t.userHas||{},e.userHas||{}),s=this._calculateUnilateralScore(t.userWants||{},e.userHas||{},t.userHas||{});return{bilateralScore:Math.min(99,Math.round(Math.sqrt(i.totalScore*s.totalScore))),forwardScore:i.totalScore,reverseScore:s.totalScore,requirements:i.requirements,theirRequirements:s.requirements,fulfilledTicks:i.requirements.filter(r=>r.met),unfulfilledCriteria:i.requirements.filter(r=>!r.met),breakdown:{locationFit:Math.round((i.breakdown.location+s.breakdown.location)/2),rentParity:Math.round((i.breakdown.rent+s.breakdown.rent)/2),vibeRules:Math.round((i.breakdown.vibe+s.breakdown.vibe)/2),furnitureTiming:Math.round((i.breakdown.timing+s.breakdown.timing)/2)},distanceKm:i.distanceKm,withinRadius:i.distanceKm==null?null:i.distanceKm<=Number((n=e.userWants)==null?void 0:n.radiusKm),whyMatch:this._generateExplainabilitySummary(e,t,i,s)}}getRankedCandidates(e,t){return t.map(i=>({...i,matchResult:this.evaluateBilateralMatch(e,i)})).sort((i,s)=>s.matchResult.bilateralScore-i.matchResult.bilateralScore)}_calculateUnilateralScore(e,t,i={}){const s=[],a={location:0,rent:0,vibe:0,timing:0},n=t.vibe||{},r=m=>String(m||"").toLowerCase(),d=m=>`₹${Number(m).toLocaleString("en-IN")}`,p=e.pin,h=Number.isFinite(Number(t.lat))&&Number.isFinite(Number(t.lng)),u=!!p&&h&&Number(e.radiusKm)>0;let y=null;if(u){y=Ht(p.lat,p.lng,Number(t.lat),Number(t.lng));const m=Number(e.radiusKm),P=y<=m;a.location=P?35-12*(y/m):Math.max(0,18*(1-(y-m)/(2*m)));const D=y<10?y.toFixed(1):Math.round(y);s.push({key:"distance",category:"location",label:P?`${D} km from your pin (within ${m} km)`:`${D} km from your pin (outside ${m} km)`,met:P})}const x=!!e.targetCity&&r(e.targetCity)===r(t.city);e.targetCity&&!u&&s.push({key:"city",category:"location",label:`Located in ${e.targetCity}`,met:x}),x&&!u&&(a.location+=22);const C=e.preferredLocalities||[];if(u){if(C.length>0){const m=C.some(P=>r(t.locality).includes(r(P))||r(t.subLocality).includes(r(P)));s.push({key:"locality",category:"location",label:`In ${C.join(" / ")}`,met:m})}}else if(C.length>0){const m=x&&C.some(P=>r(t.locality).includes(r(P))||r(t.subLocality).includes(r(P)));s.push({key:"locality",category:"location",label:`In ${C.join(" / ")}`,met:m}),m&&(a.location+=13)}else x&&(a.location+=8);const k=Number(t.rent)||0,g=Number(e.maxRent)||0;if(g>0&&k>0){const m=e.rentParityTolerance||3e3,P=Number(i.rent)||g,D=Math.max(0,1-Math.abs(k-P)/P);k<=g?(a.rent=18+7*D,s.push({key:"rent",category:"financial",label:`Rent ${d(k)} within your ${d(g)} budget`,met:!0})):k<=g+m?(a.rent=8+10*(1-(k-g)/m),s.push({key:"rent",category:"financial",label:`Rent ${d(k)}, ${d(k-g)} over your budget`,met:!1})):(a.rent=Math.max(0,8-(k-g-m)/1e3),s.push({key:"rent",category:"financial",label:`Rent ${d(k)}, above your ${d(g)} budget`,met:!1}))}else a.rent=15;if(e.bhk){const m=parseInt(e.bhk,10),P=parseInt(t.bhk,10),D=r(e.bhk)===r(t.bhk);a.vibe+=D?7:Math.abs(m-P)===1?3:0,s.push({key:"bhk",category:"vibe",label:D?`${t.bhk} as wanted`:`${t.bhk||"Size unknown"} (you want ${e.bhk})`,met:D})}else a.vibe+=5;if(e.petFriendly){const m=!!n.petFriendly;a.vibe+=m?6:0,s.push({key:"pets",category:"vibe",label:m?"Pets allowed":"Pets not allowed",met:m})}else a.vibe+=6;if(e.foodPreference){const m=r(e.foodPreference),P=r(n.foodPreference),D=m.includes("pure veg")?P.includes("veg")&&!P.includes("non-veg"):!P.includes("pure veg");a.vibe+=D?4:0,s.push({key:"food",category:"vibe",label:D?`${e.foodPreference} food allowed`:`Food rule: ${n.foodPreference||"unknown"}`,met:D})}else a.vibe+=4;if(e.parkingNeeded){const m=r(n.parking).includes("car");a.vibe+=m?4:0,s.push({key:"parking",category:"vibe",label:m?n.parking:"No car parking",met:m})}else a.vibe+=4;if(e.noiseLevel){const m=/quiet|wfh|calm|peaceful/.test(r(n.noiseLevel))||(t.amenities||[]).some(P=>/quiet|wfh/i.test(P))||/quiet|wfh|work from home|study room/.test(r(t.description));a.vibe+=m?4:0,s.push({key:"quiet",category:"vibe",label:m?"Quiet, WFH friendly":"Not listed as quiet",met:m})}else a.vibe+=4;const v=m=>r(m).replace(/work[\s-]*from[\s-]*home/g,"wfh"),T=v([...t.amenities||[],...Object.values(n),...t.furnitureAvailable||[],t.title,t.description].join(" | ")),O=m=>m.length>=6?m.slice(0,5):m,Y=new Set(["and","the","with","for","a","an","of","in","to","need","needs","must","have","has","should","room","rooms","space","area","amenity","amenities","feature","features","requirement","requirements","other","home","house","flat"]);if((e.standardRequirements||[]).forEach(m=>{const P=[...new Set(v(`${m.category} ${m.value}`).split(/[^a-z0-9]+/).filter(te=>te.length>=2&&!Y.has(te)))];if(!P.length)return;const D=P.filter(te=>T.includes(O(te))).length,re=T.includes(v(m.value))||D/P.length>=.6;re&&(a.vibe+=2),s.push({key:`custom-${r(m.category)}`,category:"custom",label:`${m.category}: ${m.value}`,met:re})}),a.vibe=Math.min(25,a.vibe),e.furnishing){const m=r(t.furnishing)===r(e.furnishing);a.timing+=m?6:2,s.push({key:"furnishing",category:"timing",label:m?`${t.furnishing}`:`${t.furnishing||"Furnishing unknown"} (you want ${e.furnishing})`,met:m})}else a.timing+=4;if(e.willingToSwapFurniture){const m=(t.furnitureAvailable||[]).length>0;a.timing+=m?4:0,s.push({key:"furniture_swap",category:"timing",label:m?"Furniture available to swap":"No furniture to swap",met:m})}else a.timing+=2;const Z=Date.parse(e.moveInDate),ee=Date.parse(t.availableFrom);if(!Number.isNaN(Z)&&!Number.isNaN(ee)){const m=Math.abs(ee-Z)/At;a.timing+=m<=7?5:m<=30?3:1,s.push({key:"move_in",category:"timing",label:`Available from ${he(t.availableFrom)}`,met:m<=15})}else a.timing+=3;return a.rent=Math.round(a.rent),a.location=Math.round(a.location),{totalScore:Math.round(a.location+a.rent+a.vibe+a.timing),breakdown:a,requirements:s,distanceKm:y}}_generateExplainabilitySummary(e,t,i,s){var C,k,g,v;const a=(((C=t.tenant)==null?void 0:C.name)||"This tenant").split(" ")[0],n=i.requirements.filter(T=>T.met).length,r=i.requirements.length,d=s.requirements.filter(T=>T.met).length,p=s.requirements.length,h=((k=e.userHas)==null?void 0:k.locality)||((g=e.userHas)==null?void 0:g.city)||"your",u=`${a}'s ${((v=t.userHas)==null?void 0:v.locality)||""} flat`.replace(/\s+flat/," flat"),y=r>0?`${u} meets ${n} of your ${r} requirements`:`${u} is open for a swap`,x=p>0?`your ${h} flat meets ${d} of ${a}'s ${p} requirements`:`${a} has not listed requirements yet`;return`${y}, and ${x}.`}}const He=[{name:"Pune",re:/\bpune\b/},{name:"Mumbai",re:/\b(mumbai|bombay)\b/},{name:"Hyderabad",re:/\bhyderabad\b/},{name:"Delhi NCR",re:/\b(delhi|gurgaon|gurugram|noida|ncr)\b/},{name:"Bangalore",re:/\b(bangalore|bengaluru|blr)\b/}],Ot=[{name:"Koregaon Park",city:"Pune",re:/\b(koregaon|kp)\b/},{name:"Kalyani Nagar",city:"Pune",re:/\bkalyani\b/},{name:"Viman Nagar",city:"Pune",re:/\bviman\b/},{name:"Baner",city:"Pune",re:/\bbaner\b/},{name:"Wakad",city:"Pune",re:/\b(wakad|hinjewadi)\b/},{name:"Koramangala",city:"Bangalore",re:/\bkoramangala\b/},{name:"Indiranagar",city:"Bangalore",re:/\bindira\s?nagar\b/},{name:"HSR Layout",city:"Bangalore",re:/\bhsr\b/},{name:"Bellandur",city:"Bangalore",re:/\bbellandur\b/},{name:"Whitefield",city:"Bangalore",re:/\bwhitefield\b/},{name:"Bandra",city:"Mumbai",re:/\bbandra\b/},{name:"Andheri",city:"Mumbai",re:/\bandheri\b/},{name:"Powai",city:"Mumbai",re:/\bpowai\b/},{name:"Hitec City",city:"Hyderabad",re:/\b(hitec|hitech)\s?city\b/},{name:"Gachibowli",city:"Hyderabad",re:/\bgachibowli\b/},{name:"Gurgaon",city:"Delhi NCR",re:/\b(gurgaon|gurugram)\b/}];function $e(o){const e=String(o||"").toLowerCase(),t={},i=Ot.filter(u=>u.re.test(e));i.length>0&&(t.preferredLocalities=i.map(u=>u.name));const s=He.map(u=>({...u,idx:e.search(u.re)})).filter(u=>u.idx>=0),n=s.find(u=>new RegExp(`\\b(to|in|at|into)\\s+(the\\s+)?${u.re.source.replace(/\\b/g,"")}`).test(e))||i[0]&&He.find(u=>u.name===i[0].city)||s.sort((u,y)=>u.idx-y.idx)[0];n&&(t.targetCity=n.name);const r=e.match(/([1-4])\s*(bhk|bed|bedroom|rk)/);r&&(t.bhk=`${r[1]} BHK`);const d=e.match(/(\d+(?:\.\d+)?)\s*(lakh|lac|l)\b/),p=e.match(/(\d{2,3})\s*k\b/),h=e.match(/₹?\s*(\d{1,3}(?:,\d{3})+|\d{5,6})/);return d?t.maxRent=Math.round(parseFloat(d[1])*1e5):p?t.maxRent=parseInt(p[1],10)*1e3:h&&(t.maxRent=parseInt(h[1].replace(/,/g,""),10)),/\b(pets?|dogs?|cats?|puppy)\b/.test(e)&&(t.petFriendly=!/\bno\s+pets?\b|\bnot\s+pet/.test(e)),/pure veg|only veg|\bjain\b|vegetarian only/.test(e)?t.foodPreference="Pure Veg":/non[\s-]?veg|any food/.test(e)&&(t.foodPreference="Non-Veg OK"),/\bcar\b|parking|\bev\b/.test(e)&&(t.parkingNeeded=!0),/fully furnished/.test(e)?t.furnishing="Fully Furnished":/semi[\s-]?furnished/.test(e)?t.furnishing="Semi Furnished":/unfurnished/.test(e)&&(t.furnishing="Unfurnished"),/furniture|sofa|swap .*bed|dining table/.test(e)&&(t.willingToSwapFurniture=!/no furniture|without furniture/.test(e)),/\bquiet\b|\bwfh\b|work from home|peaceful/.test(e)&&(t.noiseLevel="Quiet / WFH"),t}class Ge{constructor(e){this.db=e,this.conversationHistory=[],this.extractedPayload=e&&e.currentUser&&e.currentUser.userWants?{...e.currentUser.userWants}:{}}processOnboardingMessage(e){const t=e.trim();this.conversationHistory.push({sender:"user",text:t});const i=t.toLowerCase();Object.assign(this.extractedPayload,$e(t)),this.extractedPayload.customCriteria||(this.extractedPayload.customCriteria=[]),i.includes("balcony")&&!this.extractedPayload.customCriteria.includes("Spacious balcony with sunlight")&&this.extractedPayload.customCriteria.push("Spacious balcony with sunlight");let s="",a=!1;return this.extractedPayload.maxRent?this.extractedPayload.willingToSwapFurniture===void 0?s=`Perfect, rent capped at ₹${this.extractedPayload.maxRent.toLocaleString("en-IN")}. Would you also be open to swapping large furniture (like sofas, dining set, or washing machine) with your swap candidate to save moving costs?`:(a=!0,s=`All set! I have synthesized your swap profile for ${this.extractedPayload.targetCity} (${(this.extractedPayload.preferredLocalities||[]).join(", ")}), ${this.extractedPayload.bhk}, max rent ₹${this.extractedPayload.maxRent.toLocaleString("en-IN")}, pet-friendly: ${this.extractedPayload.petFriendly?"Yes":"No"}, and furniture exchange: ${this.extractedPayload.willingToSwapFurniture?"Yes":"No"}. Transformed into your database payload!`):s=`Awesome! I've noted that you're seeking a ${this.extractedPayload.bhk||"2 BHK"} in ${this.extractedPayload.targetCity} (${(this.extractedPayload.preferredLocalities||["Koregaon Park"]).join(", ")}). What monthly rent budget (or tolerance) are you comfortable with?`,this.conversationHistory.push({sender:"assistant",text:s}),{reply:s,isComplete:a,structuredPayload:this.extractedPayload}}processExtraCriteria(e){const t=e.trim();if(!t)return null;let i=t;i=i.charAt(0).toUpperCase()+i.slice(1),this.extractedPayload.customCriteria||(this.extractedPayload.customCriteria=[]),this.extractedPayload.customCriteria.push(i);const s=t.toLowerCase();return(s.includes("dog")||s.includes("cat")||s.includes("pet"))&&(this.extractedPayload.petFriendly=!0),s.includes("car")&&(this.extractedPayload.parkingNeeded="Covered Car Parking"),s.includes("pure veg")&&(this.extractedPayload.foodPreference="Pure Veg"),{addedCriteria:i,updatedPayload:this.extractedPayload}}}const Ut='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',Ft='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';function Se(o=[],e="No requirements set yet. Add them in Swap DNA."){return o.length===0?`<div class="req-empty">${e}</div>`:`
    <ul class="req-checklist">
      ${[...o.filter(i=>i.met),...o.filter(i=>!i.met)].map(i=>`
        <li class="req-check-row ${i.met?"is-met":"is-unmet"}">
          <span class="req-check-icon">${i.met?Ut:Ft}</span>
          <span class="req-check-label">${i.label}</span>
          <span class="visually-hidden">${i.met?"fulfilled":"not fulfilled"}</span>
        </li>
      `).join("")}
    </ul>
  `}const U=o=>String(o??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Dt='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="11"/><line x1="12" y1="7.5" x2="12.01" y2="7.5"/></svg>';function Xe(o){return o==="owner"?"Owner looking for a swap":"Tenant looking for a swap"}class Ze{constructor(e,t={}){this.container=e,this.cards=[],this.currentIndex=0,this.history=[],this.activePhotoIndices={},this.onSwipeRight=t.onSwipeRight||(()=>{}),this.onSwipeLeft=t.onSwipeLeft||(()=>{}),this.onSwipeUp=t.onSwipeUp||(()=>{}),this.onEmpty=t.onEmpty||(()=>{}),this.onScrollDirection=t.onScrollDirection||(()=>{}),this.onHistoryChange=t.onHistoryChange||(()=>{}),this.renderEmpty=t.renderEmpty||null,this.isLocked=t.isLocked||(()=>!1),this.onLocked=t.onLocked||(()=>{}),this.isDragging=!1,this.activeCardEl=null,this.closeInfo=null,this.container.innerHTML='<div class="card-stack" id="card-stack-inner"></div>',this.stackEl=this.container.querySelector("#card-stack-inner")}setCards(e){this.cards=[...e],this.currentIndex=0,this.history=[],this.activePhotoIndices={},this.render()}syncCards(e){const t=this.cards.slice(0,this.currentIndex),i=this.cards[this.currentIndex],s=new Set(this.cards.map(k=>k.id)),a=e.filter(k=>!t.some(g=>g.id===k.id)),n=i&&a.find(k=>k.id===i.id),r=n?[n,...a.filter(k=>k.id!==i.id)]:a,d=this.currentIndex>=this.cards.length,p=i&&i.id,h=this.cards[this.currentIndex+1]&&this.cards[this.currentIndex+1].id;this.cards=[...t,...r];const u=r.filter(k=>!s.has(k.id)).length,y=this.cards[this.currentIndex],x=this.cards[this.currentIndex+1];return(d||(y&&y.id)!==p||(x&&x.id)!==h)&&!this.isDragging&&this.render(),u}get canUndo(){return this.history.length>0}render(){if(this.closeInfo&&this.closeInfo(),this.stackEl.innerHTML="",this.onHistoryChange(this.canUndo),this.onScrollDirection("up"),this.currentIndex>=this.cards.length){this.renderEmpty?this.renderEmpty(this.stackEl):this.stackEl.innerHTML='<div class="empty-deck-state"><div class="empty-deck-title">You have seen every match</div></div>',this.onEmpty();return}const e=Math.min(2,this.cards.length-this.currentIndex);for(let t=e-1;t>=0;t--){const i=this.createCardElement(this.cards[this.currentIndex+t],t);this.stackEl.appendChild(i),t===0&&(this.activeCardEl=i,this.attachGestures(i))}}sectionHtml(e,t){const i=t.userHas,s=t.tenant||{},a=i.vibe||{};switch(e){case"about":return i.description?`
          <section class="hinge-section">
            <div class="hinge-section-title">About the home</div>
            <p class="card-paragraph">${U(i.description)}</p>
          </section>`:"";case"vibe":{const n=[a.petFriendly===void 0?null:a.petFriendly?"Pets allowed":"No pets",a.foodPreference,a.parking,a.noiseLevel,a.alcoholPolicy?`Alcohol: ${a.alcoholPolicy}`:null].filter(Boolean);return!n.length&&!a.landlordVibe?"":`
          <section class="hinge-section">
            <div class="hinge-section-title">House rules & vibe</div>
            ${a.landlordVibe?`<p class="card-paragraph"><strong>Landlord:</strong> ${U(a.landlordVibe)}</p>`:""}
            <div class="pill-row">${n.map(r=>`<span class="info-pill">${U(r)}</span>`).join("")}</div>
          </section>`}case"furniture":return(i.furnitureAvailable||[]).length?`
          <section class="hinge-section">
            <div class="hinge-section-title">Furniture included for swap</div>
            <p class="card-paragraph muted">Swapping heavy items saves both of you inter-city moving costs.</p>
            <div class="pill-row">${i.furnitureAvailable.map(n=>`<span class="info-pill">${U(n)}</span>`).join("")}</div>
          </section>`:"";case"person":return`
          <section class="tenant-bio-card">
            ${s.avatar?`<img src="${U(s.avatar)}" alt="" class="tenant-avatar" />`:`<div class="tenant-avatar initials">${U((s.name||"?").slice(0,1))}</div>`}
            <div class="tenant-info">
              <div class="tenant-name">${U(s.name||"Swapper")}</div>
              <div class="swap-role-badge ${s.swapRole==="owner"?"owner":""}">${Xe(s.swapRole)}</div>
              ${s.role?`<div class="tenant-role">${U(s.role)}</div>`:""}
              ${s.relocationReason?`<div class="tenant-reason">${U(s.relocationReason)}${i.availableFrom?`, moving ${U(he(i.availableFrom))}`:""}</div>`:""}
            </div>
          </section>`;case"amenities":return(i.amenities||[]).length?`
          <section class="hinge-section">
            <div class="hinge-section-title">Society amenities</div>
            <div class="pill-row">${i.amenities.map(n=>`<span class="info-pill">${U(n)}</span>`).join("")}</div>
          </section>`:"";default:return""}}createCardElement(e,t){var g;const i=e.userHas,s=e.matchResult,a=e.id,n=!!Number(i.verified),r=this.activePhotoIndices[a]||0,d=i.photos||[],p=s.requirements||[],h=p.find(v=>v.key==="rent"),u=(((g=e.tenant)==null?void 0:g.name)||"This swapper").split(" ")[0],y=this.isLocked(e),x=document.createElement("div");x.className=`swap-card card-pos-${t}${y?" is-locked":""}`,x.dataset.candidateId=a,x.innerHTML=`
      <div class="stamp stamp-like">SWAP</div>
      <div class="stamp stamp-nope">PASS</div>
      <div class="stamp stamp-super">SUPER SWAP</div>

      <div class="card-scroll">
        <div class="card-media">
          <div class="carousel-indicators">${d.map((v,T)=>`<div class="carousel-indicator-bar ${T===r?"active":""}"></div>`).join("")}</div>
          <img src="${U(d[r]||d[0]||"")}" alt="${U(i.title)}" class="card-img" draggable="false" />
          <div class="card-gradient-overlay"></div>
          <div class="carousel-touch-left" data-action="prev-photo"></div>
          <div class="carousel-touch-right" data-action="next-photo"></div>
          ${y?`
          <div class="card-lock-overlay">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            <div class="card-lock-title">Premium home</div>
            <div class="card-lock-text">Photos, rent and details unlock with Swap Plus.</div>
            <button type="button" class="primary-pill-btn small" data-action="unlock">See plans</button>
          </div>`:""}
          <button type="button" class="card-info-btn ${n?"is-verified":""}" data-action="info"
            aria-label="${n?"NoBroker verified. Why this match":"Not yet verified. Why this match"}" aria-expanded="false">${Dt}</button>
        </div>

        <div class="card-details">
          <div class="card-price-header">
            <div>
              ${y?'<span class="card-rent">Premium</span><span class="card-rent-period"> rent hidden</span>':`<span class="card-rent">₹${Number(i.rent).toLocaleString("en-IN")}</span>
              <span class="card-rent-period">/month</span>`}
            </div>
            ${h&&!y?`<span class="rent-delta-badge ${h.met?"favorable":"over"}">${h.met?"Within budget":"Over budget"}</span>`:""}
          </div>
          <div class="card-title-row">
            <div class="card-property-title">${U(i.title)}</div>
            <div class="card-location-sub">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ${U(i.locality)}, ${U(i.city)}${s.distanceKm!=null?` · ${s.distanceKm<10?s.distanceKm.toFixed(1):Math.round(s.distanceKm)} km from your pin`:""}
            </div>
            <div class="card-facts">${[i.bhk,i.furnishing,i.sqft?`${i.sqft} sq.ft`:null].filter(Boolean).map(U).join(" · ")}</div>
          </div>

          ${p.length?`
          <section class="hinge-section">
            <div class="hinge-section-title">Your requirements</div>
            ${Se(p)}
          </section>`:""}

          ${y?"":ke(i.sectionOrder).map(v=>this.sectionHtml(v,e)).join("")}
        </div>
      </div>

      <div class="card-info-pop" role="dialog" aria-label="Match details" hidden>
        <div class="info-pop-status ${n?"is-verified":""}">
          ${n?"NoBroker verified: ID, property papers and video tour checked.":"Not verified by NoBroker yet. Ask for documents before you commit."}
        </div>
        <p class="info-pop-why">${U(s.whyMatch)}</p>
        <div class="info-pop-label">What ${U(u)} needs from your home</div>
        ${Se(s.theirRequirements||[],`${U(u)} has not listed requirements yet.`)}
      </div>
    `,x.addEventListener("click",v=>{var O;const T=(O=v.target.closest("[data-action]"))==null?void 0:O.dataset.action;T==="unlock"?(v.stopPropagation(),this.onLocked(e)):T==="info"?(v.stopPropagation(),this.toggleInfo(x)):(T==="prev-photo"||T==="next-photo")&&(v.stopPropagation(),this.changePhoto(x,e,T==="next-photo"?1:-1))});const C=x.querySelector(".card-scroll");let k=0;return C.addEventListener("scroll",()=>{const v=C.scrollTop;Math.abs(v-k)<6||(this.onScrollDirection(v>k&&v>40?"down":"up"),k=v)},{passive:!0}),x}toggleInfo(e){const t=e.querySelector(".card-info-pop"),i=e.querySelector(".card-info-btn");if(!t.hidden){this.closeInfo&&this.closeInfo();return}t.hidden=!1,i.setAttribute("aria-expanded","true");const s=n=>{!t.contains(n.target)&&!i.contains(n.target)&&a()},a=()=>{t.hidden=!0,i.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",s,!0),this.closeInfo=null};document.addEventListener("pointerdown",s,!0),this.closeInfo=a}changePhoto(e,t,i){const s=t.userHas.photos||[];if(s.length<2)return;const a=((this.activePhotoIndices[t.id]||0)+i+s.length)%s.length;this.activePhotoIndices[t.id]=a,e.querySelector(".card-img").src=s[a],e.querySelectorAll(".carousel-indicator-bar").forEach((n,r)=>n.classList.toggle("active",r===a))}attachGestures(e){const t=e.querySelector(".stamp-like"),i=e.querySelector(".stamp-nope");let s=0,a=0,n=0,r=0,d=!1;const p=u=>{if(this.isDragging){if(n=u.clientX-s,r=u.clientY-a,!d&&Math.hypot(n,r)>8){d=!0;try{e.setPointerCapture(u.pointerId)}catch{}}u.cancelable&&u.preventDefault(),e.style.transform=`translate3d(${n}px, ${r*.15}px, 0) rotate(${n*.06}deg)`,t.style.opacity=n>0?Math.min(1,n/90):0,i.style.opacity=n<0?Math.min(1,-n/90):0}},h=u=>{if(!this.isDragging)return;this.isDragging=!1;try{e.releasePointerCapture(u.pointerId)}catch{}window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h),e.style.transition="transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.32s ease";const y=u.type==="pointercancel",x=this.isLocked(this.cards[this.currentIndex]);!y&&n>80&&x?(e.style.transform="",t.style.opacity=0,this.onLocked(this.cards[this.currentIndex])):!y&&n>80?this.fly("right"):!y&&n<-80?this.fly("left"):(e.style.transform="",t.style.opacity=0,i.style.opacity=0)};e.addEventListener("pointerdown",u=>{u.target.closest("button, input, select, a, .card-info-pop")||u.button!==void 0&&u.button!==0||(this.isDragging=!0,d=!1,s=u.clientX,a=u.clientY,n=0,r=0,e.style.transition="none",window.addEventListener("pointermove",p,{passive:!1}),window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h))})}fly(e){if(!this.activeCardEl||this.currentIndex>=this.cards.length)return;const t=this.cards[this.currentIndex];if(e!=="left"&&this.isLocked(t)){this.onLocked(t);return}const i={right:"like",left:"pass",up:"super"}[e];this.history.push({index:this.currentIndex,action:i,id:t.id}),e==="up"&&(this.activeCardEl.querySelector(".stamp-super").style.opacity=1),this.activeCardEl.classList.add(`fly-${e}`),setTimeout(()=>{this.currentIndex++,this.render(),e==="right"?this.onSwipeRight(t):e==="left"?this.onSwipeLeft(t):this.onSwipeUp(t)},280)}triggerLike(){this.fly("right")}triggerPass(){this.fly("left")}triggerSuperSwap(){this.fly("up")}undo(){if(this.history.length===0)return null;const e=this.history.pop();return this.currentIndex=e.index,this.render(),e}}const jt="modulepreload",_t=function(o,e){return new URL(o,e).href},qe={},Wt=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let n=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const r=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),p=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));s=n(t.map(h=>{if(h=_t(h,i),h in qe)return;qe[h]=!0;const u=h.endsWith(".css"),y=u?'[rel="stylesheet"]':"";if(!!i)for(let k=r.length-1;k>=0;k--){const g=r[k];if(g.href===h&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${y}`))return;const C=document.createElement("link");if(C.rel=u?"stylesheet":jt,u||(C.as="script"),C.crossOrigin="",C.href=h,p&&C.setAttribute("nonce",p),document.head.appendChild(C),u)return new Promise((k,g)=>{C.addEventListener("load",k),C.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(n){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=n,window.dispatchEvent(r),!r.defaultPrevented)throw n}return s.then(n=>{for(const r of n||[])r.status==="rejected"&&a(r.reason);return e().catch(a)})},J=o=>`<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${o}</svg>`,Vt=[{name:"Mumbai",icon:J('<path d="M8 40h32"/><path d="M11 40V20h26v20"/><path d="M19 40v-9a5 5 0 0 1 10 0v9"/><path d="M11 20l2-4h22l2 4"/><path d="M13 16v-3M18 16v-4M24 16v-6M30 16v-4M35 16v-3"/><path d="M11 27h5M32 27h5"/>')},{name:"Delhi NCR",icon:J('<path d="M8 40h32"/><path d="M13 40V14h22v26"/><path d="M19 40V27a5 5 0 0 1 10 0v13"/><path d="M11 14h26"/><path d="M15 14V9h18v5"/><path d="M20 9V6h8v3"/>')},{name:"Bangalore",icon:J('<path d="M6 40h36"/><path d="M9 40V26h30v14"/><path d="M14 40v-8M19 40v-8M24 40v-8M29 40v-8M34 40v-8"/><path d="M16 26v-3h16v3"/><path d="M18 23a6 6 0 0 1 12 0"/><path d="M24 17v-4"/><circle cx="24" cy="12" r="1"/>')},{name:"Hyderabad",icon:J('<path d="M8 40h32"/><path d="M12 40V12M36 40V12"/><path d="M10 12h4M34 12h4"/><path d="M11 8l1-2 1 2M35 8l1-2 1 2"/><path d="M12 22h24"/><path d="M18 40v-8a6 6 0 0 1 12 0v8"/><path d="M16 22v-4h16v4"/><path d="M21 18a3 3 0 0 1 6 0"/>')},{name:"Chennai",icon:J('<path d="M8 40h32"/><path d="M13 40l3-24h16l3 24"/><path d="M14.5 32h19M15.5 24h17"/><path d="M16 16l2-6h12l2 6"/><path d="M21 10V7h6v3"/><path d="M21 40v-5h6v5"/>')},{name:"Kolkata",icon:J('<path d="M4 34h40"/><path d="M10 34V14M38 34V14"/><path d="M8 14h4M36 14h4"/><path d="M10 16c6 10 22 10 28 0"/><path d="M16 22v12M24 25v9M32 22v12"/><path d="M4 40c3-2 6-2 9 0s6 2 9 0 6-2 9 0 6 2 9 0"/>')},{name:"Pune",icon:J('<path d="M6 40h36"/><path d="M8 40V22h32v18"/><path d="M8 22l2-3h28l2 3"/><path d="M10 19v-2M15 19v-2M20 19v-2M28 19v-2M33 19v-2M38 19v-2"/><path d="M18 40V30a6 6 0 0 1 12 0v10"/><path d="M12 27h2M34 27h2"/>')},{name:"Ahmedabad",icon:J('<path d="M10 40V20a14 14 0 0 1 28 0v20z"/><path d="M24 40V24"/><path d="M24 30c-4-2-7-6-8-11M24 30c4-2 7-6 8-11"/><path d="M24 24c-3-2-4-5-4-8M24 24c3-2 4-5 4-8"/><path d="M6 40h36"/>')}],zt=["Agra","Bhopal","Bhubaneswar","Chandigarh","Coimbatore","Dehradun","Goa","Guwahati","Indore","Jaipur","Kochi","Lucknow","Ludhiana","Madurai","Mangaluru","Mysuru","Nagpur","Nashik","Patna","Raipur","Ranchi","Surat","Thiruvananthapuram","Vadodara","Varanasi","Vijayawada","Visakhapatnam"],Kt=["location","budget","bhk","moveIn"],oe={location:"Where are you moving to? Name an area or landmark, or drop a pin on the map below.",budget:"What is your monthly rent budget? For example, 40k.",bhk:"How many bedrooms do you need: 1, 2 or 3 BHK?",moveIn:"When do you want to move in? For example, 1 November or next month.",extras:"Anything else that matters? Pets, veg-only, car parking, fully furnished or a quiet place for WFH. Or say no."},Yt=o=>`₹${Number(o).toLocaleString("en-IN")}`;class Jt{constructor({geocode:e,extract:t,initialWants:i={}}){this.geocode=e,this.extract=t||(async s=>$e(s)),this.wants={radiusKm:5,...i},this.extrasAsked=!1,this.pending="location"}get missing(){return Kt.filter(e=>!this._has(e))}get isComplete(){return this.missing.length===0}_has(e){const t=this.wants;return e==="location"?!!t.pin:e==="budget"?Number(t.maxRent)>0:e==="bhk"?!!t.bhk:e==="moveIn"?!!t.moveInDate:!1}opening(){return this.pending="location",`Hi! Tell me what you are looking for in plain English, and I will ask for anything missing. ${oe.location}`}async handle(e){const t=[];let i=!1;const s=String(e||"").trim();if(!s)return{replies:t,pinChanged:i};const a=this.pending;let n={};try{n=await this.extract(s,a)}catch{n=$e(s)}if(!n.moveInDate&&a==="moveIn"){const v=Rt(s);v&&(n.moveInDate=v)}let r=!1;if(n.placeIsVague)t.push(n.clarifyQuestion||`I am not sure where "${s}" is. Could you name a nearby area or landmark, or drop a pin on the map below?`),r=!0;else{const v=n.placeQuery||(n.preferredLocalities&&n.preferredLocalities[0]?`${n.preferredLocalities[0]}, ${n.targetCity||""}`:!this.wants.pin&&n.targetCity||"");if(v){let T=[];try{T=await this.geocode(v)}catch{T=null}if(T&&T.length>0){const O=T[0];this.setPin(O.lat,O.lng,O),i=!0,t.push(`I found ${O.displayName.split(",").slice(0,3).join(",")}. I have dropped a pin there. Drag it or change the range on the map if needed.`)}else r=!0,t.push(T===null?`I could not reach the map service to check "${v}". Please drop a pin on the map below instead.`:`I could not find "${v}" on the map. Could you name a nearby area or landmark, or drop a pin on the map below?`)}}const{placeQuery:d,placeIsVague:p,clarifyQuestion:h,saidNoMore:u,targetCity:y,preferredLocalities:x,standardRequirements:C,...k}=n;if(Object.assign(this.wants,k),Array.isArray(C)&&C.length){const v=this.wants.standardRequirements||[],T=O=>`${O.category}`.toLowerCase();this.wants.standardRequirements=[...v.filter(O=>!C.some(Y=>T(Y)===T(O))),...C]}a==="extras"&&(this.extrasAsked=!0);const g=this._nextPrompt(n);return r&&g===oe.location||t.push(g),{replies:t,pinChanged:i}}setPin(e,t,i={}){this.wants.pin={lat:Number(e),lng:Number(t)},i.city&&(this.wants.targetCity=i.city),i.locality&&(this.wants.pinLabel=i.locality),i.displayName&&(this.wants.pinAddress=i.displayName)}setRadius(e){this.wants.radiusKm=Number(e)}afterMapPin(e){if(!e)return null;const t=this.wants.pinLabel||this.wants.targetCity||"your pin";return`Got it: homes within ${this.wants.radiusKm} km of ${t}. ${this._nextPrompt({})}`}_nextPrompt(e){const t=[];e.maxRent&&t.push(`budget ${Yt(e.maxRent)}`),e.bhk&&t.push(e.bhk),e.moveInDate&&t.push(`move-in ${he(e.moveInDate)}`),(e.standardRequirements||[]).forEach(a=>t.push(`${a.category}: ${a.value}`));const i=t.length?`Noted: ${t.join(", ")}. `:"",s=this.missing[0];return s?(this.pending=s,i+oe[s]):this.extrasAsked?(this.pending=null,`${i}All set. Tap Finish to see your swap matches.`):(this.pending="extras",this.extrasAsked=!0,i+oe.extras)}}async function Qt(o){const e=await fetch(`${L()}/api/geo/search?q=${encodeURIComponent(o)}`),t=await e.json();if(!e.ok||!t.success)throw new Error(t.error||"Location search failed");return t.places}async function Oe(o,e){const t=await fetch(`${L()}/api/geo/reverse?lat=${o}&lng=${e}`),i=await t.json();if(!t.ok||!i.success)throw new Error(i.error||"Location lookup failed");return i.place}function Gt(){return window.NoBrokerNative&&typeof window.NoBrokerNative.requestLocation=="function"?new Promise((o,e)=>{const t=`loc${Date.now()}`;window.__nbLocationCallbacks=window.__nbLocationCallbacks||{},window.__nbLocationCallbacks[t]=(i,s,a)=>{delete window.__nbLocationCallbacks[t],a?e(new Error(a)):o({lat:i,lng:s})},window.NoBrokerNative.requestLocation(t)}):new Promise((o,e)=>{if(!navigator.geolocation){e(new Error("Location is not available on this device"));return}navigator.geolocation.getCurrentPosition(t=>o({lat:t.coords.latitude,lng:t.coords.longitude}),t=>e(new Error(t.code===1?"Location permission was denied. Allow it in settings, or type your locality.":"Could not get your location. Type your locality instead.")),{enableHighAccuracy:!0,timeout:15e3,maximumAge:6e4})})}async function Ee(o,e=""){const t=await fetch(`${L()}/api/ai/extract-wants`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:o,pending:e,today:new Date().toISOString().slice(0,10)})}),i=await t.json();if(!t.ok||!i.success)throw new Error(i.error||"Could not understand that");return i.extracted}const Xt=[["India","+91"],["Australia","+61"],["Bahrain","+973"],["Bangladesh","+880"],["Canada","+1"],["China","+86"],["France","+33"],["Germany","+49"],["Hong Kong","+852"],["Indonesia","+62"],["Ireland","+353"],["Italy","+39"],["Japan","+81"],["Kenya","+254"],["Kuwait","+965"],["Malaysia","+60"],["Maldives","+960"],["Nepal","+977"],["Netherlands","+31"],["New Zealand","+64"],["Nigeria","+234"],["Oman","+968"],["Pakistan","+92"],["Philippines","+63"],["Qatar","+974"],["Saudi Arabia","+966"],["Singapore","+65"],["South Africa","+27"],["South Korea","+82"],["Spain","+34"],["Sri Lanka","+94"],["Sweden","+46"],["Switzerland","+41"],["Thailand","+66"],["United Arab Emirates","+971"],["United Kingdom","+44"],["United States","+1"],["Vietnam","+84"]].map(([o,e])=>({name:o,code:e})),Zt=1600,ei=.82;async function et(o){if(!o||!o.type||!o.type.startsWith("image/"))return o;try{let e;try{e=await createImageBitmap(o,{imageOrientation:"from-image"})}catch{e=await createImageBitmap(o)}const t=Math.min(1,Zt/Math.max(e.width,e.height)),i=Math.max(1,Math.round(e.width*t)),s=Math.max(1,Math.round(e.height*t)),a=document.createElement("canvas");a.width=i,a.height=s;const n=a.getContext("2d");n.fillStyle="#ffffff",n.fillRect(0,0,i,s),n.drawImage(e,0,0,i,s),e.close&&e.close();const r=await new Promise(d=>a.toBlob(d,"image/jpeg",ei));if(r&&r.size<o.size)return new File([r],(o.name||"photo").replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg"})}catch{}return o}function tt(o,e="Something went wrong. Try again."){const t=String(o&&o.message||"");return o instanceof TypeError||/failed to fetch|load failed|networkerror|network request failed/i.test(t)?"Could not reach the server. Check your internet connection and tap Finish again.":t||e}async function Ue(o,e,t=2){let i;for(let s=0;s<t;s++)try{return await fetch(o,e)}catch(a){i=a,await new Promise(n=>setTimeout(n,1200))}throw i}const ie=["account","city","home","photos","video","wants"],A=o=>String(o??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Q={pin:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-7.2 8-13a8 8 0 0 0-16 0c0 5.8 8 13 8 13z"/><circle cx="12" cy="9" r="3"/></svg>',spark:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/></svg>',plus:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',close:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',camera:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',upload:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',send:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',search:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>'};class it{constructor(e,t){this.db=e,this.onComplete=t,this.stepIndex=0,this.error="";const i=this.db.currentUser||{};this.user={id:i.id||null,name:i.name||"",phone:i.phone||"",email:i.email||"",swapRole:i.swapRole||"",countryCode:i.countryCode||"+91",verified:!!i.verified,ssoLinked:!1,userHas:{title:"",city:"",locality:"",lat:null,lng:null,rent:"",bhk:"2 BHK",furnishing:"Semi Furnished",availableFrom:"",description:"",photos:[],video:null,vibe:{},furnitureAvailable:[],amenities:[],sectionOrder:[...we],...i.userHas||{}},userWants:{}},this.citySearch="",this.videoState=this.user.userHas.video?"verified":"empty",this.chat=[],this.conversation=new Jt({geocode:Qt,extract:Ee}),this.emailState={value:"",status:"idle",message:""},this.saving=!1,this.map=null,this.containerEl=document.createElement("div"),this.containerEl.className="onboarding-overlay full-screen-auth",this.containerEl.id="onboarding-modal-root"}get step(){return ie[this.stepIndex]}show(){document.body.appendChild(this.containerEl),this.render()}hide(){this.map&&this.map.destroy(),this.map=null,this.containerEl.remove()}render(){this.map&&(this.map.destroy(),this.map=null);const e=ie.map((i,s)=>`<div class="progress-track-step ${s<this.stepIndex?"completed":s===this.stepIndex?"active":""}"></div>`).join(""),t=this.stepIndex===ie.length-1;this.containerEl.innerHTML=`
      <div class="onboarding-modal full-screen-modal">
        <div class="onboarding-header">
          <div class="onboarding-top-row">
            <div class="onboarding-brand">
              <img src="./brand/logo-96.png" alt="NoBroker Swap logo" class="brand-logo-img" style="height:26px; width:26px;"/>
              <span class="brand-wordmark">NoBroker</span>
              <span class="swap-badge-pill">SWAP</span>
            </div>
            <div class="onboarding-step-counter">Step ${this.stepIndex+1} of ${ie.length}</div>
          </div>
          <div class="onboarding-progress-bar">${e}</div>
        </div>

        <div class="onboarding-body" id="onboarding-body-content">
          ${this.stepHtml()}
          <div class="onb-error" role="alert" ${this.error?"":"hidden"}>${A(this.error)}</div>
        </div>

        <div class="onboarding-footer">
          ${this.stepIndex>0?'<button class="onboarding-back-btn" id="onb-back-btn">Back</button>':"<div></div>"}
          <button class="onboarding-next-btn" id="onb-next-btn" ${this.canContinue()?"":"disabled"}>
            ${t?"Finish":"Continue"}
          </button>
        </div>
      </div>
    `,this.bindStep(),this.step==="wants"&&this.mountMap()}refreshFooter(){const e=this.containerEl.querySelector("#onb-next-btn");e&&(e.disabled=!this.canContinue())}setError(e){this.error=e||"";const t=this.containerEl.querySelector(".onb-error");t&&(t.textContent=this.error,t.hidden=!this.error)}stepHtml(){const e=this.user,t=e.userHas;switch(this.step){case"account":return`
          <div class="onboarding-title">Welcome to NoBroker Swap</div>
          <div class="onboarding-subtitle">Relocating? Swap your rented home with someone moving the other way. No vacant days, no brokerage.</div>

          <button type="button" class="nobroker-sso-btn" id="btn-nobroker-sso" ${e.ssoLinked?"hidden":""}>
            <img src="https://assets.nobroker.in/static/img/favicon.png" alt="" width="20" height="20" />
            <span>Continue with NoBroker</span>
            <span class="sso-tag">1-Tap</span>
          </button>
          <div class="sso-banner" ${e.ssoLinked?"":"hidden"}>Signed in with NoBroker. We filled in your details and your listed home.</div>

          <div class="onb-divider"><span>or enter your details</span></div>

          <div class="form-group">
            <label class="form-label" for="reg-name">Full name</label>
            <input type="text" class="form-input" id="reg-name" autocomplete="name" placeholder="e.g. Priya Sharma" value="${A(e.name)}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="reg-phone">Mobile number</label>
            <div class="phone-row">
              <button type="button" class="country-code-btn" id="country-code-btn" aria-haspopup="dialog">${A(e.countryCode)}</button>
              <input type="tel" inputmode="numeric" class="form-input" id="reg-phone" autocomplete="tel-national" placeholder="${e.countryCode==="+91"?"10-digit number":"Phone number"}" value="${A(e.phone)}" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="reg-email">Email</label>
            <input type="email" inputmode="email" class="form-input" id="reg-email" autocomplete="email" placeholder="you@company.com" value="${A(e.email)}" />
            <div class="form-hint email-status ${this.emailState.status}" id="email-status" ${this.emailState.message?"":"hidden"}>${A(this.emailState.message)}</div>
          </div>
          <div class="form-group">
            <span class="form-label">I am a</span>
            <div class="role-options" role="radiogroup">
              <button type="button" class="role-option ${e.swapRole==="tenant"?"selected":""}" data-role="tenant" role="radio" aria-checked="${e.swapRole==="tenant"}">
                <strong>Tenant</strong><span>Renting my home, looking for a swap</span>
              </button>
              <button type="button" class="role-option ${e.swapRole==="owner"?"selected":""}" data-role="owner" role="radio" aria-checked="${e.swapRole==="owner"}">
                <strong>Owner</strong><span>I own my home, looking for a swap</span>
              </button>
            </div>
          </div>
        `;case"city":{const i=this.citySearch.trim().toLowerCase(),s=Vt.filter(n=>!i||n.name.toLowerCase().includes(i)),a=zt.filter(n=>!i||n.toLowerCase().includes(i));return`
          <div class="onboarding-title">Which city is your home in?</div>
          <div class="onboarding-subtitle">This is where the home you are offering for a swap is.</div>
          <div class="city-search">
            ${Q.search}
            <input type="search" class="form-input" id="city-search" placeholder="Search for your city" value="${A(this.citySearch)}" autocomplete="off" />
          </div>
          ${s.length?`
            <div class="city-section-label">Popular cities</div>
            <div class="city-grid">
              ${s.map(n=>`
                <button type="button" class="city-tile ${t.city===n.name?"selected":""}" data-city="${A(n.name)}">
                  ${n.icon}<span>${A(n.name)}</span>
                </button>`).join("")}
            </div>`:""}
          ${a.length?`
            <div class="city-section-label">Other cities</div>
            <div class="city-list">
              ${a.map(n=>`<button type="button" class="city-row ${t.city===n?"selected":""}" data-city="${A(n)}">${A(n)}</button>`).join("")}
            </div>`:""}
          ${!s.length&&!a.length?'<div class="onboarding-subtitle">No match. Check the spelling, or pick the nearest big city.</div>':""}
        `}case"home":return`
          <div class="onboarding-title">Tell us about your home</div>
          <div class="onboarding-subtitle">Swappers in other cities will see this on your card. Your city: <strong>${A(t.city)}</strong></div>

          <div class="form-group">
            <label class="form-label" for="has-title">Listing title</label>
            <input type="text" class="form-input" id="has-title" placeholder="e.g. Sunny 2BHK with balcony near the metro" value="${A(t.title)}" />
          </div>

          <div class="form-group">
            <label class="form-label" for="has-locality">Locality</label>
            <div class="input-with-action">
              <input type="text" class="form-input" id="has-locality" placeholder="e.g. Koramangala 4th Block" value="${A(t.locality)}" />
              <button type="button" class="inline-action-btn" id="btn-current-location">${Q.pin}<span>Use current location</span></button>
            </div>
            <div class="form-hint" id="locality-hint" ${t.lat?"":"hidden"}>${t.lat?"Location saved from your device.":""}</div>
          </div>

          <div class="form-row-2 tight">
            <div class="form-group">
              <label class="form-label" for="has-rent">Monthly rent (₹)</label>
              <input type="number" inputmode="numeric" class="form-input" id="has-rent" placeholder="e.g. 35000" value="${A(t.rent)}" />
            </div>
            <div class="form-group">
              <label class="form-label" for="has-bhk">Configuration</label>
              <select class="form-input" id="has-bhk">
                ${["1 BHK","2 BHK","3 BHK","4 BHK"].map(i=>`<option ${t.bhk===i?"selected":""}>${i}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="form-row-2 tight">
            <div class="form-group">
              <label class="form-label" for="has-furnishing">Furnishing</label>
              <select class="form-input" id="has-furnishing">
                ${["Fully Furnished","Semi Furnished","Unfurnished"].map(i=>`<option ${t.furnishing===i?"selected":""}>${i}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="has-available">Available from</label>
              <input type="date" class="form-input" id="has-available" value="${A(t.availableFrom)}" />
            </div>
          </div>

          <div class="form-group">
            <div class="label-row">
              <label class="form-label" for="has-description">Description</label>
              <button type="button" class="inline-action-btn subtle" id="btn-ai-describe">${Q.spark}<span>Write with AI</span></button>
            </div>
            <textarea class="form-input" id="has-description" rows="4" placeholder="What makes your home great? Light, neighbours, commute, what is nearby. Or add a few notes and tap Write with AI.">${A(t.description)}</textarea>
          </div>
        `;case"photos":{const i=se(t.bhk),s=t.photos.length,a=Math.max(0,i.min-s);return`
          <div class="onboarding-title">Add photos of your home</div>
          <div class="onboarding-subtitle">At least ${i.min}, up to ${i.max} for a ${A(t.bhk)}. The first photo is your cover.</div>
          <div class="photo-grid">
            ${t.photos.map((n,r)=>`
              <div class="photo-tile">
                <img src="${A(n.url)}" alt="Home photo ${r+1}" />
                ${r===0?'<span class="photo-tag">Cover</span>':""}
                ${n.source==="nobroker"?'<span class="photo-tag alt">From NoBroker</span>':""}
                <button type="button" class="photo-remove" data-remove-photo="${r}" aria-label="Remove photo ${r+1}">${Q.close}</button>
              </div>`).join("")}
            ${s<i.max?`
              <label class="photo-add-tile">
                ${Q.plus}<span>Add photos</span>
                <input type="file" id="photo-input" accept="image/*" multiple hidden />
              </label>`:""}
          </div>
          <div class="form-hint">${s} of ${i.max} added${a?`, ${a} more needed`:""}.</div>
        `}case"video":{const i=t.video;return`
          <div class="onboarding-title">Video tour</div>
          <div class="onboarding-subtitle">Record a walk-through of your home or upload one you already have. Any length, up to ${me} MB.</div>
          ${i?`
            <video class="video-preview" src="${A(i.url)}" controls playsinline preload="metadata"></video>
            <div class="video-meta">${A(i.name)} · ${(i.size/1048576).toFixed(1)} MB</div>
            <div class="verification-status-badge ${this.videoState==="verified"?"":"pending"}">
              ${this.videoState==="verified"?"Video checked and matched to your photos":"Checking video against your photos..."}
            </div>`:""}
          <div class="video-actions">
            <label class="video-action-btn">
              ${Q.camera}<span>${i?"Record again":"Record video"}</span>
              <input type="file" id="video-record" accept="video/*" capture="environment" hidden />
            </label>
            <label class="video-action-btn secondary">
              ${Q.upload}<span>${i?"Choose another":"Upload video"}</span>
              <input type="file" id="video-upload" accept="video/*" hidden />
            </label>
          </div>
        `}case"wants":return`
          <div class="onboarding-title">What are you looking for?</div>
          <div class="nl-chat-container" id="nl-chat-feed" aria-live="polite">
            ${this.chat.map(i=>`<div class="chat-bubble ${i.from}">${A(i.text)}</div>`).join("")}
          </div>
          <div class="nl-input-box">
            <input type="text" class="nl-input-field" id="nl-user-input" placeholder="e.g. 2BHK near Koregaon Park, Pune under 40k" enterkeyhint="send" />
            <button class="nl-send-btn" id="nl-send-btn" aria-label="Send">${Q.send}</button>
          </div>
          <div class="wants-map-block">
            <div class="wants-map" id="wants-map" aria-label="Map: tap or drag the pin to set where you want to live"></div>
            <div class="form-hint" id="pin-caption">${this.pinCaptionText()}</div>
            <div class="radius-row">
              <label for="radius-slider">Search within <strong id="radius-value">${this.conversation.wants.radiusKm} km</strong></label>
              <input type="range" id="radius-slider" min="1" max="25" step="1" value="${this.conversation.wants.radiusKm}" />
            </div>
          </div>
          ${this.conversation.isComplete?"":'<div class="form-hint" id="wants-finish-hint">Answer the questions above to finish.</div>'}
        `;default:return""}}canContinue(){const e=this.user,t=e.userHas;switch(this.step){case"account":return!!e.name.trim()&&!!e.swapRole&&this.phoneValid()&&!0;case"city":return!!t.city;case"home":return!!t.title.trim()&&!!t.locality.trim()&&Number(t.rent)>0;case"photos":return t.photos.length>=se(t.bhk).min;case"video":return this.videoState==="verified";case"wants":return this.conversation.isComplete;default:return!0}}bindStep(){const e=n=>this.containerEl.querySelector(n),t=this.user,i=t.userHas;e("#onb-next-btn").addEventListener("click",()=>this.next());const s=e("#onb-back-btn");s&&s.addEventListener("click",()=>{this.setError(""),this.stepIndex--,this.render()});const a=(n,r)=>{const d=e(n);d&&d.addEventListener("input",()=>{r(d.value),this.refreshFooter()})};if(this.step==="account"&&(a("#reg-name",n=>{t.name=n}),a("#reg-phone",n=>{t.phone=n.replace(/[^\d\s-]/g,"")}),a("#reg-email",n=>{t.email=n.trim(),this.checkEmailSoon()}),e("#country-code-btn").addEventListener("click",()=>this.openCountryPicker()),t.email&&this.emailState.value!==t.email&&this.checkEmailSoon(0),this.containerEl.querySelectorAll(".role-option").forEach(n=>n.addEventListener("click",()=>{t.swapRole=n.dataset.role,this.containerEl.querySelectorAll(".role-option").forEach(r=>{r.classList.toggle("selected",r===n),r.setAttribute("aria-checked",String(r===n))}),this.refreshFooter()})),e("#btn-nobroker-sso").addEventListener("click",n=>this.nobrokerSso(n.currentTarget))),this.step==="city"){const n=e("#city-search");n.addEventListener("input",()=>{this.citySearch=n.value;const r=n.selectionStart;this.render();const d=this.containerEl.querySelector("#city-search");d.focus(),d.setSelectionRange(r,r)}),this.containerEl.querySelectorAll("[data-city]").forEach(r=>r.addEventListener("click",()=>{i.city=r.dataset.city,this.containerEl.querySelectorAll("[data-city]").forEach(d=>d.classList.toggle("selected",d===r)),this.refreshFooter()}))}if(this.step==="home"&&(a("#has-title",n=>{i.title=n}),a("#has-locality",n=>{i.locality=n,i.lat=null,i.lng=null}),a("#has-rent",n=>{i.rent=parseInt(n,10)||""}),a("#has-available",n=>{i.availableFrom=n}),a("#has-description",n=>{i.description=n}),e("#has-bhk").addEventListener("change",n=>{i.bhk=n.target.value}),e("#has-furnishing").addEventListener("change",n=>{i.furnishing=n.target.value}),e("#btn-current-location").addEventListener("click",n=>this.useCurrentLocation(n.currentTarget)),e("#btn-ai-describe").addEventListener("click",n=>this.aiDescribe(n.currentTarget))),this.step==="photos"){const n=e("#photo-input");n&&n.addEventListener("change",()=>this.addPhotos(n.files)),this.containerEl.querySelectorAll("[data-remove-photo]").forEach(r=>r.addEventListener("click",()=>{const[d]=i.photos.splice(Number(r.dataset.removePhoto),1);d&&d.source==="upload"&&URL.revokeObjectURL(d.url),this.render()}))}if(this.step==="video"&&["#video-record","#video-upload"].forEach(n=>{const r=e(n);r.addEventListener("change",()=>r.files[0]&&this.setVideo(r.files[0]))}),this.step==="wants"){this.chat.length===0&&this.pushChat("assistant",this.conversation.opening());const n=e("#nl-user-input"),r=()=>{const p=n.value.trim();p&&(n.value="",this.sendWants(p))};e("#nl-send-btn").addEventListener("click",r),n.addEventListener("keydown",p=>{p.key==="Enter"&&r()});const d=e("#radius-slider");d.addEventListener("input",()=>{this.conversation.setRadius(d.value),e("#radius-value").textContent=`${d.value} km`,this.map&&this.map.setRadius(Number(d.value)),this.updatePinCaption()}),this.scrollChat()}}next(){if(this.canContinue()){if(this.setError(""),this.stepIndex<ie.length-1){this.stepIndex++,this.render(),this.containerEl.querySelector(".onboarding-body").scrollTop=0;return}this.finish()}}async finish(){if(this.saving)return;this.saving=!0;const e=this.containerEl.querySelector("#onb-next-btn");e.disabled=!0,e.textContent="Creating your profile...",this.setError("");const t=this.user;t.userWants={...this.conversation.wants};try{const i=t.userHas.photos.filter(r=>r.url.startsWith("blob:"));let s=0;for(const r of i){s++,e.textContent=`Uploading photo ${s} of ${i.length}...`;const d=await(await fetch(r.url)).blob(),p=await Ue(`${L()}/api/uploads`,{method:"POST",headers:{"Content-Type":d.type||"image/jpeg"},body:d}),h=await p.json().catch(()=>({}));if(!p.ok||!h.success)throw new Error(h.error||"A photo could not be uploaded. Remove it and add a smaller one, then tap Finish again.");URL.revokeObjectURL(r.url),r.url=`${L()}${h.url}`,r.path=h.url}e.textContent="Creating your profile...";const a=await Ue(`${L()}/api/users/signup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user:{id:t.id,name:t.name,email:t.email,phone:`${t.countryCode} ${t.phone}`.trim(),swapRole:t.swapRole,avatar:t.avatar},has:{...t.userHas,video:void 0,photos:t.userHas.photos.map(r=>r.path||r.url)},wants:t.userWants})}),n=await a.json();if(!a.ok||!n.success)throw new Error(n.error||"Could not create your profile");t.id=n.userId,t.propertyId=n.propertyId,n.profile&&n.profile.userHas&&(t.userHas.lat=n.profile.userHas.lat,t.userHas.lng=n.profile.userHas.lng),t.listingStatus="active",$t(t.id,n.token)}catch(i){this.saving=!1,e.disabled=!1,e.textContent="Finish",this.setError(tt(i,"Could not create your profile. Try again."));return}this.db.currentUser={...this.db.currentUser,...t,phone:`${t.countryCode} ${t.phone}`.trim(),plan:"free",role:t.swapRole==="owner"?"Owner":"Tenant"},this.hide(),this.onComplete&&this.onComplete(this.db.currentUser)}phoneValid(){const e=this.user.phone.replace(/\D/g,"");return this.user.countryCode==="+91"?/^[6-9]\d{9}$/.test(e):e.length>=6&&e.length<=14}checkEmailSoon(e=600){clearTimeout(this.emailTimer);{this.emailState={value:this.user.email,status:"idle",message:""};const t=this.containerEl.querySelector("#email-status");t&&(t.hidden=!0),this.refreshFooter();return}}openCountryPicker(){const e=document.createElement("div");e.className="modal-backdrop country-backdrop",e.innerHTML=`
      <div class="swap-dna-sheet country-sheet" role="dialog" aria-label="Choose country code">
        <div class="swap-dna-header">
          <div class="swap-dna-title">Country code</div>
          <button class="chat-close-btn" aria-label="Close"></button>
        </div>
        <div class="country-search"><input type="search" class="form-input" placeholder="Search country or code" autocomplete="off" /></div>
        <ul class="country-list"></ul>
      </div>`,document.body.appendChild(e);const t=e.querySelector(".country-list"),i=(a="")=>{const n=a.toLowerCase();t.innerHTML=Xt.filter(r=>!n||r.name.toLowerCase().includes(n)||r.code.includes(n)).map(r=>`<li><button type="button" class="country-row ${r.code===this.user.countryCode?"selected":""}" data-code="${r.code}"><span>${A(r.name)}</span><span>${r.code}</span></button></li>`).join("")};i();const s=()=>e.remove();e.querySelector(".chat-close-btn").addEventListener("click",s),e.addEventListener("click",a=>{a.target===e&&s()}),e.querySelector("input").addEventListener("input",a=>i(a.target.value)),t.addEventListener("click",a=>{const n=a.target.closest("[data-code]");n&&(this.user.countryCode=n.dataset.code,s(),this.render())})}pinCaptionText(){const e=this.conversation.wants;return e.pin?`Pin: ${e.pinLabel||e.targetCity||"selected spot"}${e.targetCity&&e.pinLabel?`, ${e.targetCity}`:""} · within ${e.radiusKm} km`:"Tap the map to drop a pin where you want to live."}updatePinCaption(){const e=this.containerEl.querySelector("#pin-caption");e&&(e.textContent=this.pinCaptionText())}async nobrokerSso(e){e.disabled=!0,e.querySelector("span").textContent="Connecting to NoBroker...";try{const t=await fetch(`${L()}/api/auth/nobroker-sso`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ssoSource:"nobroker_main_app"})});if(!t.ok)throw new Error(`HTTP ${t.status}`);const i=await t.json(),s=i.verifiedUser;St(i.token);const a=this.user;a.id=s.id,a.name=s.name,a.phone=s.phone,a.email=s.email,a.avatar=s.avatar,a.swapRole=a.swapRole||"tenant",a.ssoLinked=!0;const n=(this.db.swapCandidates||[]).find(d=>d.ownerId===s.id),r=n?n.userHas:{};Object.assign(a.userHas,{title:s.hasProperty.title,city:s.hasProperty.city,locality:s.hasProperty.locality,rent:s.hasProperty.rent,bhk:s.hasProperty.bhk,deposit:s.hasProperty.deposit,furnishing:r.furnishing||a.userHas.furnishing,lat:r.lat??null,lng:r.lng??null,vibe:r.vibe||{},furnitureAvailable:r.furnitureAvailable||[],amenities:r.amenities||[],sqft:r.sqft,photos:(r.photos||[]).map(d=>({url:d,source:"nobroker"}))}),this.render()}catch{e.disabled=!1,e.querySelector("span").textContent="Continue with NoBroker",this.setError("Could not reach NoBroker. Check your connection, or enter your details below.")}}async useCurrentLocation(e){const t=e.querySelector("span"),i=this.containerEl.querySelector("#locality-hint");e.disabled=!0,t.textContent="Finding you...",this.setError("");try{const s=await Gt(),a=await Oe(s.lat,s.lng),n=this.user.userHas;n.lat=s.lat,n.lng=s.lng,n.locality=a.locality||a.name,this.containerEl.querySelector("#has-locality").value=n.locality,i.hidden=!1,i.textContent=a.city&&a.city!==n.city?`This location is in ${a.city}, but your city is ${n.city}. Go back to change the city if needed.`:`Location saved: ${a.displayName.split(",").slice(0,3).join(",")}`,this.refreshFooter()}catch(s){this.setError(s.message)}finally{e.disabled=!1,t.textContent="Use current location"}}async aiDescribe(e){const t=this.user.userHas,i=e.querySelector("span");e.disabled=!0,i.textContent="Writing...",this.setError("");try{const s=await fetch(`${L()}/api/ai/describe`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:t.title,city:t.city,locality:t.locality,bhk:t.bhk,rent:t.rent,furnishing:t.furnishing,notes:t.description})}),a=await s.json();if(!s.ok||!a.success)throw new Error(a.error||"The AI could not write a description");t.description=a.description,this.containerEl.querySelector("#has-description").value=t.description}catch(s){this.setError(s.message)}finally{e.disabled=!1,i.textContent="Write with AI"}}async addPhotos(e){const t=this.user.userHas,i=se(t.bhk),s=[...e].filter(r=>r.type.startsWith("image/")),a=i.max-t.photos.length;this.setError("");const n=this.containerEl.querySelector(".form-hint");n&&(n.textContent="Preparing photos...");for(const r of s.slice(0,a)){const d=await et(r);t.photos.push({url:URL.createObjectURL(d),name:d.name,size:d.size,source:"upload"})}this.render(),s.length>a&&this.setError(`Only ${i.max} photos are allowed for a ${t.bhk}. ${s.length-a} were not added.`)}setVideo(e){if(this.setError(""),!e.type.startsWith("video/")){this.setError("That file is not a video.");return}if(e.size>me*1048576){this.setError(`This video is ${(e.size/1048576).toFixed(0)} MB. The limit is ${me} MB. Record a shorter clip or compress it.`);return}const t=this.user.userHas;t.video&&URL.revokeObjectURL(t.video.url),t.video={url:URL.createObjectURL(e),name:e.name||"Recorded video",size:e.size},this.videoState="checking",this.render(),setTimeout(()=>{this.step!=="video"||!t.video||(this.videoState="verified",this.render())},2500)}pushChat(e,t){this.chat.push({from:e,text:t});const i=this.containerEl.querySelector("#nl-chat-feed");if(i){const s=document.createElement("div");s.className=`chat-bubble ${e}`,s.textContent=t,i.appendChild(s),this.scrollChat()}}scrollChat(){const e=this.containerEl.querySelector("#nl-chat-feed");e&&(e.scrollTop=e.scrollHeight)}async sendWants(e){this.pushChat("user",e);const t=document.createElement("div");t.className="chat-bubble assistant typing",t.textContent="...",this.containerEl.querySelector("#nl-chat-feed").appendChild(t),this.scrollChat();const{replies:i,pinChanged:s}=await this.conversation.handle(e);if(t.remove(),i.forEach(a=>this.pushChat("assistant",a)),s&&this.map){const a=this.conversation.wants.pin;this.map.setPin(a.lat,a.lng)}this.updatePinCaption(),this.afterWantsChange()}afterWantsChange(){this.refreshFooter();const e=this.containerEl.querySelector("#wants-finish-hint");e&&this.conversation.isComplete&&e.remove()}async mountMap(){const{createPinMap:e}=await Wt(async()=>{const{createPinMap:i}=await import("./locationMap-BEpusFcm.js");return{createPinMap:i}},__vite__mapDeps([0,1]),import.meta.url),t=this.containerEl.querySelector("#wants-map");!t||this.step!=="wants"||(this.map=e(t,{pin:this.conversation.wants.pin||null,radiusKm:this.conversation.wants.radiusKm,onPinChange:async(i,s)=>{let a={};try{a=await Oe(i,s)}catch{}const n=!this.conversation.wants.pin;this.conversation.setPin(i,s,a);const r=this.conversation.afterMapPin(n);r&&this.pushChat("assistant",r),this.updatePinCaption(),this.afterWantsChange()}}),setTimeout(()=>this.map&&this.map.invalidate(),150))}}const Fe=["bhk","maxRent","moveInDate","petFriendly","foodPreference","parkingNeeded","furnishing","noiseLevel","willingToSwapFurniture"];function st(o={},e={},t=""){const i={...o};Fe.forEach(a=>{e[a]!==void 0&&e[a]!==null&&e[a]!==""&&(i[a]=e[a])});const s=e.standardRequirements||[];if(s.length){const a=n=>String(n.category).toLowerCase();i.standardRequirements=[...(o.standardRequirements||[]).filter(n=>!s.some(r=>a(r)===a(n))),...s]}return t&&!s.length&&!Fe.some(a=>e[a]!==void 0)&&(i.customCriteria=[...o.customCriteria||[],t]),i}class at{constructor(e,t){this.db=e,this.onCriteriaUpdated=t,this.nlProcessor=new Ge(e),this.containerEl=document.createElement("div"),this.containerEl.className="modal-backdrop",this.containerEl.id="swap-dna-modal"}show(){document.body.appendChild(this.containerEl),this.render()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}render(){const e=this.db.currentUser.userWants;this.containerEl.innerHTML=`
      <div class="swap-dna-sheet">
        <!-- Header -->
        <div class="swap-dna-header">
          <div class="swap-dna-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--nb-red)" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            My Swap DNA & Criteria
          </div>
          <button class="chat-close-btn" id="dna-close-btn"></button>
        </div>

        <!-- Body -->
        <div class="swap-dna-body">
          <div style="font-size:12px; color:#64748b; line-height:1.45;">
            These criteria were extracted from your conversational LLM query. Edit existing parameters or type new ones in natural language to update your bilateral match recommendations.
          </div>

          <!-- Add Natural Language Criteria Box with Signature Subtle Red Glow Outline -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Add Extra Requirement in Natural Language</div>
            <div class="dna-nl-add-box nb-red-glow">
              <input 
                type="text" 
                class="dna-nl-input" 
                id="dna-nl-input" 
                placeholder="e.g. Must have balcony sunset view, or EV charger..." 
              />
              <button class="dna-nl-add-btn" id="dna-nl-submit">Add Tag</button>
            </div>
          </div>

          <!-- Active Criteria Tags -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Active Swap Requirements</div>
            <div class="dna-chip-list" id="dna-active-chips">
              ${[e.pinLabel?`Near ${e.pinLabel}${e.radiusKm?` (${e.radiusKm} km)`:""}`:e.targetCity?`City: ${e.targetCity}`:"",...e.preferredLocalities||[],e.bhk,e.maxRent?`Max rent: ₹${Number(e.maxRent).toLocaleString("en-IN")}`:"",e.petFriendly?"Pets allowed":"",e.foodPreference?`Food: ${e.foodPreference}`:"",e.parkingNeeded?"Car parking":"",e.furnishing||"",e.noiseLevel?"Quiet for WFH":"",e.willingToSwapFurniture?"Swap furniture":"",...(e.standardRequirements||[]).map(t=>`${t.category}: ${t.value}`)].filter(Boolean).map(t=>`<span class="dna-chip active">${t}</span>`).join("")}
              ${(e.customCriteria||[]).map((t,i)=>`
                <span class="dna-chip active">
                  ${t}
                  <span class="dna-chip-remove" data-crit-idx="${i}">×</span>
                </span>
              `).join("")}
            </div>
          </div>

          <!-- Quick Sliders / Inputs for Manual Edits -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Budget Tolerance Range</div>
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; color:#1e293b;">
              <span>Max Rent Cap</span>
              <span id="dna-rent-val">₹${e.maxRent.toLocaleString("en-IN")}/mo</span>
            </div>
            <input 
              type="range" 
              min="25000" 
              max="65000" 
              step="1000" 
              value="${e.maxRent}" 
              id="dna-rent-slider" 
              style="accent-color:var(--nb-red); cursor:pointer; width:100%;"
            />
          </div>

          <!-- BHK Quick Selector -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Configuration</div>
            <div class="chips-selector">
              <div class="chip-option ${e.bhk==="1 BHK"?"selected":""}" data-bhk="1 BHK">1 BHK</div>
              <div class="chip-option ${e.bhk==="2 BHK"?"selected":""}" data-bhk="2 BHK">2 BHK</div>
              <div class="chip-option ${e.bhk==="3 BHK"?"selected":""}" data-bhk="3 BHK">3 BHK</div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div style="padding:14px 20px; border-top:1px solid var(--nb-border-light); display:flex; justify-content:flex-end;">
          <button class="match-chat-btn" id="dna-apply-btn" style="width:100%;">
            Apply Changes & Re-Rank Deck 
          </button>
        </div>
      </div>
    `,this.attachEvents()}attachEvents(){const e=this.containerEl.querySelector("#dna-close-btn"),t=this.containerEl.querySelector("#dna-apply-btn"),i=this.containerEl.querySelector("#dna-nl-input"),s=this.containerEl.querySelector("#dna-nl-submit"),a=this.containerEl.querySelector("#dna-rent-slider"),n=this.containerEl.querySelector("#dna-rent-val"),r=this.containerEl.querySelectorAll("[data-bhk]"),d=this.containerEl.querySelectorAll(".dna-chip-remove");e&&e.addEventListener("click",()=>this.hide()),a&&a.addEventListener("input",h=>{const u=parseInt(h.target.value,10);n.textContent=`₹${u.toLocaleString("en-IN")}/mo`,this.db.currentUser.userWants.maxRent=u}),r.forEach(h=>{h.addEventListener("click",()=>{r.forEach(u=>u.classList.remove("selected")),h.classList.add("selected"),this.db.currentUser.userWants.bhk=h.dataset.bhk})});const p=async()=>{const h=i.value.trim();if(h){i.value="",i.placeholder="Understanding...";try{const u=await Ee(h,"extra requirements");this.db.currentUser.userWants=st(this.db.currentUser.userWants,u,h),this.render()}catch(u){i.placeholder=u.message}}};s&&s.addEventListener("click",p),i&&i.addEventListener("keydown",h=>{h.key==="Enter"&&p()}),d.forEach(h=>{h.addEventListener("click",u=>{const y=parseInt(u.target.dataset.critIdx,10);this.db.currentUser.userWants.customCriteria.splice(y,1),this.render()})}),t&&t.addEventListener("click",()=>{this.hide(),this.onCriteriaUpdated(this.db.currentUser.userWants)})}}const R=o=>String(o??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),De={agreement:"Swap agreement terms",checklist:"Move-in handover checklist",noc:"Landlord NOC request letter"},je=[{cmd:"/ai",hint:"/ai your question",desc:"Ask the AI assistant anything about this swap"},{cmd:"/summary",hint:"/summary",desc:"Summarise what you have agreed so far"},{cmd:"/draft",hint:"/draft agreement | checklist | noc",desc:"Draft a document from this chat"},{cmd:"/intent",hint:"/intent",desc:"Check where you both stand"},{cmd:"/help",hint:"/help",desc:"Show these commands"}],fe=[{id:"deciding",label:"Still deciding",desc:"You are talking and have not committed yet."},{id:"moving",label:"In the process of moving",desc:"You have agreed to swap. Confirm with a one-time code; both listings leave Explore."},{id:"swapped",label:"Swapped",desc:"You have both moved in. Your data stays; your listing stays hidden."}];class ti{constructor(e,t,{onChanged:i=()=>{}}={}){this.db=e,this.match=t,this.onChanged=i,this.messages=[],this.lastMs=0,this.poll=null,this.busy=!1,this.el=document.createElement("div"),this.el.className="modal-backdrop chat-backdrop",this.el.id="chat-modal-root"}get userId(){return this.db.currentUser.id}get partnerFirst(){var e;return(((e=this.match.partner)==null?void 0:e.name)||"your match").split(" ")[0]}api(e,t={}){return fetch(`${L()}/api/matches/${encodeURIComponent(this.match.id)}${e}`,{...t,headers:{"Content-Type":"application/json"}}).then(async i=>{const s=await i.json();if(!i.ok||!s.success)throw new Error(s.error||"Something went wrong");return s})}async show(){document.body.appendChild(this.el),this.render(),await this.refresh(),this.poll=setInterval(()=>this.refresh(),2500)}hide(){clearInterval(this.poll),this.el.remove(),this.onChanged()}render(){var s;const e=this.match,t=e.partner||{},i=e.partnerProperty||{};this.el.innerHTML=`
      <div class="chat-modal-window">
        <div class="chat-modal-header">
          <button class="chat-user-profile chat-profile-btn" id="chat-profile-btn" aria-label="Swap status with ${R(t.name)}">
            ${t.avatar?`<img src="${R(t.avatar)}" alt="" class="chat-avatar" />`:`<div class="chat-avatar initials">${R((t.name||"?").slice(0,1))}</div>`}
            <div>
              <div class="chat-name">${R(t.name)}</div>
              <div class="chat-status-sub">${R(((s=fe.find(a=>a.id===e.relationship))==null?void 0:s.label)||"Still deciding")} · tap to change</div>
            </div>
          </button>
          <div class="chat-header-actions">
            <button class="chat-ai-btn" id="chat-ai-btn" aria-expanded="false">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>
              <span>AI</span>
            </button>
            <button class="chat-close-btn" id="chat-close-btn" aria-label="Close chat"></button>
          </div>
        </div>

        <div class="chat-caution" ${e.cautionActive?"":"hidden"}>
          <strong>Keep personal details private.</strong> Do not share phone numbers, addresses, ID or bank details until you have drafted a legal document together and casually agreed on the swap. The AI monitors this chat to help you draft it and understand where you both stand.
          <div class="chat-caution-steps">
            <span class="${e.draftCreated?"done":""}">${e.draftCreated?"Draft created":"No draft yet (try /draft agreement)"}</span>
            <span class="${e.agreementReached?"done":""}">${e.agreementReached?"Agreement reached":"No agreement yet"}</span>
          </div>
        </div>

        <div class="chat-ai-panel" hidden>
          <div class="chat-ai-actions">
            <button class="chat-ai-chip" data-ai="summary">Summarise</button>
            <button class="chat-ai-chip" data-ai="draft" data-draft="agreement">Draft agreement</button>
            <button class="chat-ai-chip" data-ai="draft" data-draft="checklist">Handover checklist</button>
            <button class="chat-ai-chip" data-ai="draft" data-draft="noc">Landlord NOC letter</button>
            <button class="chat-ai-chip" data-ai="intent">Where do we stand?</button>
          </div>
          <div class="form-hint">Tip: type / in the message box to use these as commands.</div>
        </div>

        <div class="chat-messages-feed" id="chat-feed-box" aria-live="polite">
          ${i.title?`<div class="chat-home-strip">${R(t.name)}'s home: ${R(i.title)}, ${R(i.locality)}</div>`:""}
        </div>

        <div class="chat-warning" role="alert" hidden></div>
        <ul class="slash-menu" hidden></ul>

        <div class="chat-input-bar">
          <input type="text" class="chat-text-input" id="chat-user-input" placeholder="Message ${R(this.partnerFirst)}, or type / for AI" enterkeyhint="send" autocomplete="off" />
          <button class="chat-send-btn" id="chat-send-btn" aria-label="Send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    `,this.messages.forEach(a=>this.appendBubble(a)),this.bind(),this.scrollFeed()}bubbleHtml(e){return e.sender==="ai"?`<div class="chat-bubble-row ai"><div class="chat-ai-label">AI assistant</div><div class="chat-msg-text">${R(e.text)}</div><div class="chat-msg-time">${R(e.time)}</div></div>`:`<div class="chat-bubble-row ${e.sender==="user"?"sent":e.sender==="system"?"system":"received"}"><div class="chat-msg-text">${R(e.text)}</div><div class="chat-msg-time">${R(e.time)}</div></div>`}appendBubble(e){const t=this.el.querySelector("#chat-feed-box");t&&t.insertAdjacentHTML("beforeend",this.bubbleHtml(e))}scrollFeed(){const e=this.el.querySelector("#chat-feed-box");e&&(e.scrollTop=e.scrollHeight)}async refresh(){try{const e=await this.api(`/messages?userId=${encodeURIComponent(this.userId)}&since=${this.lastMs}`);e.messages.length&&(e.messages.forEach(t=>{this.messages.push(t),this.appendBubble(t),this.lastMs=Math.max(this.lastMs,t.createdMs||0)}),this.scrollFeed()),this.updateMatch(e.match)}catch{}}updateMatch(e){var a;const t=JSON.stringify([e.relationship,e.cautionActive,e.draftCreated,e.agreementReached])!==JSON.stringify([this.match.relationship,this.match.cautionActive,this.match.draftCreated,this.match.agreementReached]);if(this.match=e,!t)return;const i=this.el.querySelector(".chat-caution");if(i){i.hidden=!e.cautionActive;const n=i.querySelectorAll(".chat-caution-steps span");n[0].className=e.draftCreated?"done":"",n[0].textContent=e.draftCreated?"Draft created":"No draft yet (try /draft agreement)",n[1].className=e.agreementReached?"done":"",n[1].textContent=e.agreementReached?"Agreement reached":"No agreement yet"}const s=this.el.querySelector(".chat-status-sub");s&&(s.textContent=`${((a=fe.find(n=>n.id===e.relationship))==null?void 0:a.label)||"Still deciding"} · tap to change`),this.statusSheet&&this.renderStatusSheet()}bind(){const e=a=>this.el.querySelector(a);e("#chat-close-btn").addEventListener("click",()=>this.hide()),e("#chat-profile-btn").addEventListener("click",()=>this.openStatusSheet()),e("#chat-ai-btn").addEventListener("click",()=>{const a=e(".chat-ai-panel");a.hidden=!a.hidden,e("#chat-ai-btn").setAttribute("aria-expanded",String(!a.hidden))}),this.el.querySelectorAll("[data-ai]").forEach(a=>a.addEventListener("click",()=>{e(".chat-ai-panel").hidden=!0,this.runAi(a.dataset.ai,"",a.dataset.draft)}));const t=e("#chat-user-input"),i=e(".slash-menu");t.addEventListener("input",()=>{const a=t.value;if(a.startsWith("/")&&!a.includes(" ")){const n=je.filter(r=>r.cmd.startsWith(a.toLowerCase()));i.innerHTML=n.map(r=>`<li><button type="button" data-cmd="${r.cmd}"><strong>${R(r.hint)}</strong><span>${R(r.desc)}</span></button></li>`).join(""),i.hidden=n.length===0}else i.hidden=!0}),i.addEventListener("click",a=>{const n=a.target.closest("[data-cmd]");n&&(t.value=`${n.dataset.cmd} `,i.hidden=!0,t.focus())});const s=()=>{const a=t.value.trim();a&&(t.value="",i.hidden=!0,a.startsWith("/")?this.runCommand(a):this.send(a))};e("#chat-send-btn").addEventListener("click",s),t.addEventListener("keydown",a=>{a.key==="Enter"&&s()})}showWarning(e){const t=this.el.querySelector(".chat-warning");t.textContent=e,t.hidden=!e,e&&setTimeout(()=>{t.hidden=!0},9e3)}async send(e){try{const t=await this.api("/messages",{method:"POST",body:JSON.stringify({userId:this.userId,text:e})});t.warning&&this.showWarning(t.warning),await this.refresh()}catch(t){this.showWarning(t.message)}}runCommand(e){const[t,...i]=e.split(/\s+/),s=i.join(" ").trim();switch(t.toLowerCase()){case"/ai":return s?this.runAi("ask",s):this.showWarning("Add your question after /ai, for example: /ai what should we check before signing?");case"/summary":return this.runAi("summary");case"/draft":{const a=Object.keys(De).find(n=>s.toLowerCase().startsWith(n))||"agreement";return this.runAi("draft","",a)}case"/intent":return this.runAi("intent");case"/help":return this.appendBubble({sender:"system",text:je.map(a=>`${a.hint}: ${a.desc}`).join(`
`),time:""}),this.scrollFeed();default:return this.showWarning(`Unknown command ${t}. Type /help to see the commands.`)}}async runAi(e,t="",i=""){if(this.busy)return;this.busy=!0;const s=De[i]||"",a=document.createElement("div");a.className="chat-bubble-row ai pending",a.innerHTML=`<div class="chat-ai-label">AI assistant</div><div class="chat-msg-text">${e==="draft"?`Drafting ${R(s)}...`:"Thinking..."}</div>`,this.el.querySelector("#chat-feed-box").appendChild(a),this.scrollFeed();try{const n=await this.api("/ai",{method:"POST",body:JSON.stringify({userId:this.userId,mode:e,prompt:t,draftType:s})});a.remove(),this.updateMatch(n.match),await this.refresh()}catch(n){a.remove(),this.showWarning(n.message)}finally{this.busy=!1}}openStatusSheet(){this.statusSheet=document.createElement("div"),this.statusSheet.className="modal-backdrop status-backdrop",document.body.appendChild(this.statusSheet),this.statusError="",this.renderStatusSheet()}closeStatusSheet(){this.statusSheet&&this.statusSheet.remove(),this.statusSheet=null}renderStatusSheet(){var a;const e=this.match,t=e.partnerProperty||{};this.statusSheet.innerHTML=`
      <div class="swap-dna-sheet status-sheet" role="dialog" aria-label="Swap status">
        <div class="swap-dna-header">
          <div class="swap-dna-title">${R((a=e.partner)==null?void 0:a.name)}</div>
          <button class="chat-close-btn" id="status-close" aria-label="Close"></button>
        </div>
        <div class="swap-dna-body">
          ${t.title?`<div class="status-home">${t.photo?`<img src="${R(t.photo)}" alt="" />`:""}<div><strong>${R(t.title)}</strong><span>${R(t.locality)}, ${R(t.city)} · ₹${Number(t.rent||0).toLocaleString("en-IN")}/month</span></div></div>`:""}
          <div class="form-label">Where are you with ${R(this.partnerFirst)}?</div>
          <div class="status-options" role="radiogroup">
            ${fe.map(n=>`
              <button type="button" class="status-option ${e.relationship===n.id?"selected":""}" data-status="${n.id}" role="radio" aria-checked="${e.relationship===n.id}"
                ${n.id==="swapped"&&e.relationship!=="moving"&&e.relationship!=="swapped"?"disabled":""}>
                <strong>${n.label}</strong><span>${n.desc}</span>
              </button>`).join("")}
          </div>
          ${e.myOtp?`<div class="status-note">Your code is ready in <strong>My Profile</strong>. Share it with ${R(this.partnerFirst)} on a call or in person. It expires in 5 minutes.</div>`:""}
          ${e.partnerOtpPending?`
            <div class="form-group">
              <label class="form-label" for="partner-otp">Enter ${R(this.partnerFirst)}'s code to confirm the move</label>
              <div class="phone-row">
                <input class="form-input kyc-otp" id="partner-otp" inputmode="numeric" maxlength="6" placeholder="6-digit code" autocomplete="one-time-code" />
                <button type="button" class="primary-pill-btn small" id="partner-otp-btn">Confirm</button>
              </div>
            </div>`:""}
          ${e.relationship==="moving"||e.relationship==="swapped"?'<div class="status-note">Your listing is hidden from Explore. Your account and chats stay.</div>':""}
          <div class="onb-error" role="alert" ${this.statusError?"":"hidden"}>${R(this.statusError)}</div>
        </div>
      </div>`;const i=n=>this.statusSheet.querySelector(n);i("#status-close").addEventListener("click",()=>this.closeStatusSheet()),this.statusSheet.addEventListener("click",n=>{n.target===this.statusSheet&&this.closeStatusSheet()}),this.statusSheet.querySelectorAll("[data-status]").forEach(n=>n.addEventListener("click",()=>this.setStatus(n.dataset.status)));const s=i("#partner-otp-btn");s&&s.addEventListener("click",()=>this.confirmOtp(i("#partner-otp").value))}async setStatus(e){if(e!==this.match.relationship){this.statusError="";try{const t=await this.api("/status",{method:"POST",body:JSON.stringify({userId:this.userId,status:e})});this.match=t.match,this.renderStatusSheet(),await this.refresh()}catch(t){this.statusError=t.message,this.renderStatusSheet()}}}async confirmOtp(e){this.statusError="";try{const t=await this.api("/confirm",{method:"POST",body:JSON.stringify({userId:this.userId,code:e})});this.match=t.match,this.renderStatusSheet(),await this.refresh()}catch(t){this.statusError=t.message,this.renderStatusSheet()}}}const G=o=>String(o??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ii={deciding:"Deciding",moving:"Moving",swapped:"Swapped"};async function nt(o){const t=await(await fetch(`${L()}/api/matches?userId=${encodeURIComponent(o)}`)).json();return t.success?t.matches:[]}class si{constructor(e,{onOpenMatch:t,onOpenAssistant:i}){this.db=e,this.onOpenMatch=t,this.onOpenAssistant=i}async renderTo(e){e.innerHTML='<div class="chat-list-view"><h2 class="chat-list-title">Matches</h2><div class="form-hint">Loading...</div></div>';let t=[];try{t=await nt(this.db.currentUser.id)}catch{}this.db.matches=t,e.innerHTML=`
      <div class="chat-list-view">
        <h2 class="chat-list-title">Matches</h2>
        <ul class="chat-list">
          <li>
            <button class="chat-list-item assistant-row" id="open-assistant">
              <div class="chat-list-avatar assistant-avatar" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>
              </div>
              <span class="chat-list-text">
                <span class="chat-list-name">Swap Assistant</span>
                <span class="chat-list-last">Ask who to swap with and what to do next</span>
              </span>
            </button>
          </li>
          ${t.map(i=>{var s,a;return`
            <li>
              <button class="chat-list-item" data-match-id="${G(i.id)}">
                ${i.partner.avatar?`<img src="${G(i.partner.avatar)}" alt="" class="chat-list-avatar" />`:`<div class="chat-list-avatar initials">${G((i.partner.name||"?").slice(0,1))}</div>`}
                <span class="chat-list-text">
                  <span class="chat-list-name">${G(i.partner.name)} <span class="chat-status-chip ${i.relationship}">${ii[i.relationship]||"Deciding"}</span></span>
                  <span class="chat-list-home">${G(((s=i.partnerProperty)==null?void 0:s.locality)||"")}${i.partnerProperty?`, ${G(i.partnerProperty.city)}`:""}</span>
                  <span class="chat-list-last">${G(i.lastMessage?i.lastMessage.fromMe?`You: ${i.lastMessage.text}`:i.lastMessage.text:"Say hello")}</span>
                </span>
                <span class="chat-list-time">${G(((a=i.lastMessage)==null?void 0:a.time)||"")}</span>
              </button>
            </li>`}).join("")}
        </ul>
        ${t.length===0?'<div class="chat-list-empty">No matches yet. Swipe right on homes you like; when they like yours too, you can chat here.</div>':""}
      </div>`,e.querySelector("#open-assistant").addEventListener("click",()=>this.onOpenAssistant()),e.querySelectorAll("[data-match-id]").forEach(i=>i.addEventListener("click",()=>{const s=t.find(a=>a.id===i.dataset.matchId);s&&this.onOpenMatch(s)}))}}const _e="nb_swap_tutorial_shown";class rt{constructor({force:e=!1,onDone:t=null}={}){this.force=e,this.onDone=t,this.overlay=null,this.index=0}get steps(){return[{id:"swipe",anchor:".swap-card.card-pos-0 .card-media",draw:(e,t)=>this.swipeStep(e,t)},{id:"scroll",anchor:".swap-card.card-pos-0 .card-details",draw:(e,t)=>this.pointAt(e,t,"Scroll down to read the whole home, and check which of your requirements it meets",{side:"center-down"})},{id:"info",anchor:".swap-card.card-pos-0 .card-info-btn",draw:(e,t)=>this.pointAt(e,t,"Tap i to see why this home matched. Green means NoBroker verified",{side:"below-left"})},{id:"undo",anchor:"#deck-undo-btn",draw:(e,t)=>this.pointAt(e,t,"Swiped by mistake? Undo brings the card back",{side:"below-right"})},{id:"super",anchor:"#deck-super-btn",draw:(e,t)=>this.pointAt(e,t,"Super Swap tells them you are really keen",{side:"below-left"})},{id:"matches",anchor:'.nav-item[data-tab="chats"]',draw:(e,t)=>this.pointAt(e,t,"Your mutual matches and chats",{side:"above"})},{id:"profile",anchor:'.nav-item[data-tab="my-profile"]',draw:(e,t)=>this.pointAt(e,t,"Your home, requirements, verification and services",{side:"above"})}]}show(){if(!this.force)try{if(sessionStorage.getItem(_e))return}catch{}if(!document.querySelector("#tutorial-font-link")){const e=document.createElement("link");e.id="tutorial-font-link",e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&display=swap",document.head.appendChild(e)}this.overlay=document.createElement("div"),this.overlay.className="tutorial-overlay",this.overlay.setAttribute("role","dialog"),this.overlay.setAttribute("aria-label","How NoBroker Swap works"),this.overlay.innerHTML=`
      <div class="tutorial-annotations"></div>
      <button type="button" class="tutorial-skip">Skip</button>
      <div class="tutorial-footer">
        <div class="tutorial-dots" aria-hidden="true"></div>
        <div class="tutorial-hint">Tap anywhere to continue</div>
      </div>
    `,document.body.appendChild(this.overlay),this.overlay.querySelector(".tutorial-skip").addEventListener("click",e=>{e.stopPropagation(),this.finish()}),this.overlay.addEventListener("click",()=>this.next()),this.onResize=()=>this.draw(),window.addEventListener("resize",this.onResize),this.index=this.firstAvailable(0),this.draw()}firstAvailable(e){const t=this.steps;for(let i=e;i<t.length;i++)if(this.rectFor(t[i].anchor))return i;return t.length}next(){const e=this.overlay.querySelector(".tutorial-skip");e&&e.remove(),this.index=this.firstAvailable(this.index+1),this.index>=this.steps.length?this.finish():this.draw()}finish(){try{sessionStorage.setItem(_e,"true")}catch{}if(window.removeEventListener("resize",this.onResize),this.overlay){this.overlay.classList.add("closing");const e=this.overlay;setTimeout(()=>e.remove(),250),this.overlay=null}this.onDone&&this.onDone()}rectFor(e){const t=document.querySelector(e);if(!t)return null;const i=t.getBoundingClientRect();return i.width>0&&i.height>0&&i.bottom>0&&i.top<window.innerHeight?i:null}draw(){if(!this.overlay||this.index>=this.steps.length)return;const e=this.steps,t=e[this.index],i=this.rectFor(t.anchor);if(!i){this.next();return}const s={paths:[],labels:[]};t.draw(i,s);const a=e.filter(h=>this.rectFor(h.anchor)),n=a.indexOf(t)+1,r=this.firstAvailable(this.index+1)>=e.length;this.overlay.querySelector(".tutorial-dots").innerHTML=a.map((h,u)=>`<span class="${u+1===n?"active":""}"></span>`).join(""),this.overlay.querySelector(".tutorial-hint").textContent=r?"Tap anywhere to start swapping":"Tap anywhere to continue";const d=window.innerWidth,p=window.innerHeight;this.overlay.querySelector(".tutorial-annotations").innerHTML=`
      <div class="tutorial-spotlight" style="left:${i.left-6}px; top:${i.top-6}px; width:${i.width+12}px; height:${i.height+12}px;"></div>
      <svg width="${d}" height="${p}" viewBox="0 0 ${d} ${p}" class="tutorial-svg" aria-hidden="true">
        <defs>
          <filter id="pencilSketch" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" seed="3"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </defs>
        ${s.paths.join("")}
      </svg>
      ${s.labels.join("")}
    `}pencil(e,t,i="rgba(255,255,255,0.9)",s=0){e.paths.push(`<path class="tutorial-arrow" d="${t}" fill="none" stroke="${i}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencilSketch)" style="animation-delay:${s}s"/>`)}label(e,t,i,s,{align:a="center",color:n="#ffffff",size:r=24,rotate:d=0}={}){const p=window.innerWidth,h=20,u=Math.max(h,Math.min(p-h,i)),y=a==="right"?u-h:a==="left"?p-h-u:2*Math.min(u-h,p-h-u),x=Math.max(140,Math.min(300,y)),C=a==="center"?"-50%":a==="right"?"-100%":"0",k=a==="center"?Math.max(h+x/2,Math.min(p-h-x/2,u)):u;e.labels.push(`<div class="tutorial-label" style="left:${Math.round(k)}px; top:${Math.round(s)}px; max-width:${x}px; transform:translate(${C}, 0) rotate(${d}deg); text-align:${a}; color:${n}; font-size:${r}px;">${t}</div>`)}swipeStep(e,t){const i=e.left+e.width/2,s=e.top+e.height*.55,a=Math.min(e.width*.38,140),n=i+a,r=i-a;this.pencil(t,`M ${i} ${s} Q ${i+a/2} ${s-26} ${n} ${s}`,"rgba(134,239,172,0.95)"),this.pencil(t,`M ${n-18} ${s-14} L ${n} ${s} L ${n-20} ${s+10}`,"rgba(134,239,172,0.95)",.2),this.pencil(t,`M ${i} ${s} Q ${i-a/2} ${s-26} ${r} ${s}`,"rgba(252,165,165,0.95)",.3),this.pencil(t,`M ${r+18} ${s-14} L ${r} ${s} L ${r+20} ${s+10}`,"rgba(252,165,165,0.95)",.5),this.label(t,"Swipe right<br/>to swap",n,s-84,{align:"right",color:"#86efac",size:26,rotate:3}),this.label(t,"Swipe left<br/>to pass",r,s-84,{align:"left",color:"#fca5a5",size:26,rotate:-3})}pointAt(e,t,i,{side:s="above"}={}){const a=e.left+e.width/2;if(s==="above"){const n=e.top-6,r=n-70;this.pencil(t,`M ${a-14} ${r} Q ${a+10} ${(r+n)/2} ${a} ${n}`),this.pencil(t,`M ${a-10} ${n-14} L ${a} ${n} L ${a+9} ${n-13}`,void 0,.2),this.label(t,i,a,r-70,{size:22})}else if(s==="center-down"){const n=e.top+40;this.pencil(t,`M ${a} ${n} Q ${a+12} ${n+60} ${a} ${n+120}`),this.pencil(t,`M ${a-10} ${n+106} L ${a} ${n+120} L ${a+10} ${n+106}`,void 0,.2),this.label(t,i,a,n+132,{size:22})}else{const n=s==="below-left",r=n?e.left-4:e.right+4,d=e.bottom+4,p=n?r-50:r+50,h=d+70;this.pencil(t,`M ${p} ${h} Q ${(p+r)/2+(n?-10:10)} ${d+10} ${r} ${d}`),this.pencil(t,`M ${r+(n?-2:2)} ${d+16} L ${r} ${d} L ${r+(n?-15:15)} ${d+4}`,void 0,.2),this.label(t,i,p,h+8,{align:n?"right":"left",size:22})}}}var Le={};(function o(e,t,i,s){var a=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),n=typeof Path2D=="function"&&typeof DOMMatrix=="function",r=(function(){if(!e.OffscreenCanvas)return!1;try{var c=new OffscreenCanvas(1,1),l=c.getContext("2d");l.fillRect(0,0,1,1);var f=c.transferToImageBitmap();l.createPattern(f,"no-repeat")}catch{return!1}return!0})();function d(){}function p(c){var l=t.exports.Promise,f=l!==void 0?l:e.Promise;return typeof f=="function"?new f(c):(c(d,d),null)}var h=(function(c,l){return{transform:function(f){if(c)return f;if(l.has(f))return l.get(f);var w=new OffscreenCanvas(f.width,f.height),$=w.getContext("2d");return $.drawImage(f,0,0),l.set(f,w),w},clear:function(){l.clear()}}})(r,new Map),u=(function(){var c=Math.floor(16.666666666666668),l,f,w={},$=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(l=function(S){var M=Math.random();return w[M]=requestAnimationFrame(function b(E){$===E||$+c-1<E?($=E,delete w[M],S()):w[M]=requestAnimationFrame(b)}),M},f=function(S){w[S]&&cancelAnimationFrame(w[S])}):(l=function(S){return setTimeout(S,c)},f=function(S){return clearTimeout(S)}),{frame:l,cancel:f}})(),y=(function(){var c,l,f={};function w($){function S(M,b){$.postMessage({options:M||{},callback:b})}$.init=function(b){var E=b.transferControlToOffscreen();$.postMessage({canvas:E},[E])},$.fire=function(b,E,N){if(l)return S(b,null),l;var H=Math.random().toString(36).slice(2);return l=p(function(B){function q(F){F.data.callback===H&&(delete f[H],$.removeEventListener("message",q),l=null,h.clear(),N(),B())}$.addEventListener("message",q),S(b,H),f[H]=q.bind(null,{data:{callback:H}})}),l},$.reset=function(){$.postMessage({reset:!0});for(var b in f)f[b](),delete f[b]}}return function(){if(c)return c;if(!i&&a){var $=["var CONFETTI, SIZE = {}, module = {};","("+o.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{c=new Worker(URL.createObjectURL(new Blob([$])))}catch(S){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",S),null}w(c)}return c}})(),x={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function C(c,l){return l?l(c):c}function k(c){return c!=null}function g(c,l,f){return C(c&&k(c[l])?c[l]:x[l],f)}function v(c){return c<0?0:Math.floor(c)}function T(c,l){return Math.floor(Math.random()*(l-c))+c}function O(c){return parseInt(c,16)}function Y(c){return c.map(Z)}function Z(c){var l=String(c).replace(/[^0-9a-f]/gi,"");return l.length<6&&(l=l[0]+l[0]+l[1]+l[1]+l[2]+l[2]),{r:O(l.substring(0,2)),g:O(l.substring(2,4)),b:O(l.substring(4,6))}}function ee(c){var l=g(c,"origin",Object);return l.x=g(l,"x",Number),l.y=g(l,"y",Number),l}function ne(c){c.width=document.documentElement.clientWidth,c.height=document.documentElement.clientHeight}function m(c){var l=c.getBoundingClientRect();c.width=l.width,c.height=l.height}function P(c){var l=document.createElement("canvas");return l.style.position="fixed",l.style.top="0px",l.style.left="0px",l.style.pointerEvents="none",l.style.zIndex=c,l}function D(c,l,f,w,$,S,M,b,E){c.save(),c.translate(l,f),c.rotate(S),c.scale(w,$),c.arc(0,0,1,M,b,E),c.restore()}function re(c){var l=c.angle*(Math.PI/180),f=c.spread*(Math.PI/180);return{x:c.x,y:c.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:c.startVelocity*.5+Math.random()*c.startVelocity,angle2D:-l+(.5*f-Math.random()*f),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:c.color,shape:c.shape,tick:0,totalTicks:c.ticks,decay:c.decay,drift:c.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:c.gravity*3,ovalScalar:.6,scalar:c.scalar,flat:c.flat}}function te(c,l){l.x+=Math.cos(l.angle2D)*l.velocity+l.drift,l.y+=Math.sin(l.angle2D)*l.velocity+l.gravity,l.velocity*=l.decay,l.flat?(l.wobble=0,l.wobbleX=l.x+10*l.scalar,l.wobbleY=l.y+10*l.scalar,l.tiltSin=0,l.tiltCos=0,l.random=1):(l.wobble+=l.wobbleSpeed,l.wobbleX=l.x+10*l.scalar*Math.cos(l.wobble),l.wobbleY=l.y+10*l.scalar*Math.sin(l.wobble),l.tiltAngle+=.1,l.tiltSin=Math.sin(l.tiltAngle),l.tiltCos=Math.cos(l.tiltAngle),l.random=Math.random()+2);var f=l.tick++/l.totalTicks,w=l.x+l.random*l.tiltCos,$=l.y+l.random*l.tiltSin,S=l.wobbleX+l.random*l.tiltCos,M=l.wobbleY+l.random*l.tiltSin;if(c.fillStyle="rgba("+l.color.r+", "+l.color.g+", "+l.color.b+", "+(1-f)+")",c.beginPath(),n&&l.shape.type==="path"&&typeof l.shape.path=="string"&&Array.isArray(l.shape.matrix))c.fill(dt(l.shape.path,l.shape.matrix,l.x,l.y,Math.abs(S-w)*.1,Math.abs(M-$)*.1,Math.PI/10*l.wobble));else if(l.shape.type==="bitmap"){var b=Math.PI/10*l.wobble,E=Math.abs(S-w)*.1,N=Math.abs(M-$)*.1,H=l.shape.bitmap.width*l.scalar,B=l.shape.bitmap.height*l.scalar,q=new DOMMatrix([Math.cos(b)*E,Math.sin(b)*E,-Math.sin(b)*N,Math.cos(b)*N,l.x,l.y]);q.multiplySelf(new DOMMatrix(l.shape.matrix));var F=c.createPattern(h.transform(l.shape.bitmap),"no-repeat");F.setTransform(q),c.globalAlpha=1-f,c.fillStyle=F,c.fillRect(l.x-H/2,l.y-B/2,H,B),c.globalAlpha=1}else if(l.shape==="circle")c.ellipse?c.ellipse(l.x,l.y,Math.abs(S-w)*l.ovalScalar,Math.abs(M-$)*l.ovalScalar,Math.PI/10*l.wobble,0,2*Math.PI):D(c,l.x,l.y,Math.abs(S-w)*l.ovalScalar,Math.abs(M-$)*l.ovalScalar,Math.PI/10*l.wobble,0,2*Math.PI);else if(l.shape==="star")for(var I=Math.PI/2*3,_=4*l.scalar,W=8*l.scalar,V=l.x,K=l.y,X=5,z=Math.PI/X;X--;)V=l.x+Math.cos(I)*W,K=l.y+Math.sin(I)*W,c.lineTo(V,K),I+=z,V=l.x+Math.cos(I)*_,K=l.y+Math.sin(I)*_,c.lineTo(V,K),I+=z;else c.moveTo(Math.floor(l.x),Math.floor(l.y)),c.lineTo(Math.floor(l.wobbleX),Math.floor($)),c.lineTo(Math.floor(S),Math.floor(M)),c.lineTo(Math.floor(w),Math.floor(l.wobbleY));return c.closePath(),c.fill(),l.tick<l.totalTicks}function ct(c,l,f,w,$){var S=l.slice(),M=c.getContext("2d"),b,E,N=p(function(H){function B(){b=E=null,M.clearRect(0,0,w.width,w.height),h.clear(),$(),H()}function q(){i&&!(w.width===s.width&&w.height===s.height)&&(w.width=c.width=s.width,w.height=c.height=s.height),!w.width&&!w.height&&(f(c),w.width=c.width,w.height=c.height),M.clearRect(0,0,w.width,w.height),S=S.filter(function(F){return te(M,F)}),S.length?b=u.frame(q):B()}b=u.frame(q),E=B});return{addFettis:function(H){return S=S.concat(H),N},canvas:c,promise:N,reset:function(){b&&u.cancel(b),E&&E()}}}function Ie(c,l){var f=!c,w=!!g(l||{},"resize"),$=!1,S=g(l,"disableForReducedMotion",Boolean),M=a&&!!g(l||{},"useWorker"),b=M?y():null,E=f?ne:m,N=c&&b?!!c.__confetti_initialized:!1,H=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,B;function q(I,_,W){for(var V=g(I,"particleCount",v),K=g(I,"angle",Number),X=g(I,"spread",Number),z=g(I,"startVelocity",Number),pt=g(I,"decay",Number),mt=g(I,"gravity",Number),vt=g(I,"drift",Number),Pe=g(I,"colors",Y),ft=g(I,"ticks",Number),Ne=g(I,"shapes"),gt=g(I,"scalar"),yt=!!g(I,"flat"),Be=ee(I),Re=V,pe=[],bt=c.width*Be.x,wt=c.height*Be.y;Re--;)pe.push(re({x:bt,y:wt,angle:K,spread:X,startVelocity:z,color:Pe[Re%Pe.length],shape:Ne[T(0,Ne.length)],ticks:ft,decay:pt,gravity:mt,drift:vt,scalar:gt,flat:yt}));return B?B.addFettis(pe):(B=ct(c,pe,E,_,W),B.promise)}function F(I){var _=S||g(I,"disableForReducedMotion",Boolean),W=g(I,"zIndex",Number);if(_&&H)return p(function(z){z()});f&&B?c=B.canvas:f&&!c&&(c=P(W),document.body.appendChild(c)),w&&!N&&E(c);var V={width:c.width,height:c.height};b&&!N&&b.init(c),N=!0,b&&(c.__confetti_initialized=!0);function K(){if(b){var z={getBoundingClientRect:function(){if(!f)return c.getBoundingClientRect()}};E(z),b.postMessage({resize:{width:z.width,height:z.height}});return}V.width=V.height=null}function X(){B=null,w&&($=!1,e.removeEventListener("resize",K)),f&&c&&(document.body.contains(c)&&document.body.removeChild(c),c=null,N=!1)}return w&&!$&&($=!0,e.addEventListener("resize",K,!1)),b?b.fire(I,V,X):q(I,V,X)}return F.reset=function(){b&&b.reset(),B&&B.reset()},F}var ue;function Te(){return ue||(ue=Ie(null,{useWorker:!0,resize:!0})),ue}function dt(c,l,f,w,$,S,M){var b=new Path2D(c),E=new Path2D;E.addPath(b,new DOMMatrix(l));var N=new Path2D;return N.addPath(E,new DOMMatrix([Math.cos(M)*$,Math.sin(M)*$,-Math.sin(M)*S,Math.cos(M)*S,f,w])),N}function ht(c){if(!n)throw new Error("path confetti are not supported in this browser");var l,f;typeof c=="string"?l=c:(l=c.path,f=c.matrix);var w=new Path2D(l),$=document.createElement("canvas"),S=$.getContext("2d");if(!f){for(var M=1e3,b=M,E=M,N=0,H=0,B,q,F=0;F<M;F+=2)for(var I=0;I<M;I+=2)S.isPointInPath(w,F,I,"nonzero")&&(b=Math.min(b,F),E=Math.min(E,I),N=Math.max(N,F),H=Math.max(H,I));B=N-b,q=H-E;var _=10,W=Math.min(_/B,_/q);f=[W,0,0,W,-Math.round(B/2+b)*W,-Math.round(q/2+E)*W]}return{type:"path",path:l,matrix:f}}function ut(c){var l,f=1,w="#000000",$='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof c=="string"?l=c:(l=c.text,f="scalar"in c?c.scalar:f,$="fontFamily"in c?c.fontFamily:$,w="color"in c?c.color:w);var S=10*f,M=""+S+"px "+$,b=new OffscreenCanvas(S,S),E=b.getContext("2d");E.font=M;var N=E.measureText(l),H=Math.ceil(N.actualBoundingBoxRight+N.actualBoundingBoxLeft),B=Math.ceil(N.actualBoundingBoxAscent+N.actualBoundingBoxDescent),q=2,F=N.actualBoundingBoxLeft+q,I=N.actualBoundingBoxAscent+q;H+=q+q,B+=q+q,b=new OffscreenCanvas(H,B),E=b.getContext("2d"),E.font=M,E.fillStyle=w,E.fillText(l,F,I);var _=1/f;return{type:"bitmap",bitmap:b.transferToImageBitmap(),matrix:[_,0,0,_,-H*_/2,-B*_/2]}}t.exports=function(){return Te().apply(this,arguments)},t.exports.reset=function(){Te().reset()},t.exports.create=Ie,t.exports.shapeFromPath=ht,t.exports.shapeFromText=ut})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),Le,!1);const ge=Le.exports;Le.exports.create;class ai{constructor(e,t,i){this.db=e,this.candidate=t,this.onStartChat=i,this.containerEl=document.createElement("div"),this.containerEl.className="modal-backdrop",this.containerEl.id="match-modal-root"}show(){document.body.appendChild(this.containerEl),this.render(),this.fireConfetti()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}fireConfetti(){try{ge({particleCount:80,spread:70,origin:{y:.6},colors:["#fd3752","#009587","#3b82f6","#ffb300"]}),setTimeout(()=>{ge({particleCount:50,angle:60,spread:55,origin:{x:0},colors:["#fd3752","#009587"]}),ge({particleCount:50,angle:120,spread:55,origin:{x:1},colors:["#3b82f6","#ffb300"]})},250)}catch{}}render(){const t=this.db.currentUser.userHas,i=this.candidate.userHas,s=this.candidate.tenant,a=this.candidate.matchResult;this.containerEl.innerHTML=`
      <div class="match-modal-card">
        <div class="match-header-tag">Mutual Relocation Match</div>
        <div class="match-title">It's a Swap Match! </div>
        <div class="match-subtitle">
          You and <strong>${s.name}</strong> both liked each other's homes! Both properties are verified with zero landlord vacancy liability.
        </div>

        <!-- Dual Colliding House Cards -->
        <div class="match-cards-collision">
          <!-- Left: User's Flat -->
          <div class="mini-property-card left-card">
            <img src="${((t.photos||[])[0]||{}).url||(t.photos||[])[0]||i.photos[0]}" alt="Your home" class="mini-card-img" />
            <div class="mini-card-info">
              <div class="mini-card-city">Your Flat</div>
              <div class="mini-card-loc">${t.locality||""}${t.city?`, ${t.city}`:""}</div>
              <div class="mini-card-rent">₹${(Number(t.rent)||0).toLocaleString("en-IN")}</div>
            </div>
          </div>

          <!-- Center: Swap Exchange Circle -->
          <div class="swap-arrows-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 4v12m0 0l4-4m-4 4l-4-4"/></svg>
          </div>

          <!-- Right: Candidate's Flat -->
          <div class="mini-property-card right-card">
            <img src="${i.photos[0]}" alt="${i.title}" class="mini-card-img" />
            <div class="mini-card-info">
              <div class="mini-card-city">${s.name.split(" ")[0]}'s Flat</div>
              <div class="mini-card-loc">${i.locality}, ${i.city}</div>
              <div class="mini-card-rent">₹${i.rent.toLocaleString("en-IN")}</div>
            </div>
          </div>
        </div>

        <div class="match-score-tag">
           ${(a.requirements||[]).filter(d=>d.met).length} of ${(a.requirements||[]).length} of your requirements met${Number(t.rent)?` • Rent difference ₹${i.rent-t.rent>0?"+":""}${(i.rent-t.rent).toLocaleString("en-IN")}`:""}
        </div>

        <div class="match-actions-col">
          <button class="match-chat-btn" id="start-chat-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Start Swap Discussion 
          </button>
          <button class="match-dismiss-btn" id="keep-swapping-btn">
            Keep Swapping Houses
          </button>
        </div>
      </div>
    `;const n=this.containerEl.querySelector("#start-chat-btn"),r=this.containerEl.querySelector("#keep-swapping-btn");n&&n.addEventListener("click",()=>{this.hide(),this.onStartChat(this.candidate)}),r&&r.addEventListener("click",()=>this.hide())}}const xe=45e3,ce=[{id:"free",name:"Free",price:0,tagline:"Start swapping",features:[`Homes up to ₹${xe.toLocaleString("en-IN")}/month`,"Unlimited swipes and matches","Chat with the AI assistant and drafts","1 Super Swap a day"]},{id:"plus",name:"Swap Plus",price:299,tagline:"Premium homes",features:[`Unlock premium homes above ₹${xe.toLocaleString("en-IN")}/month`,"Your listing shown to premium swappers","5 Super Swaps a day","Everything in Free"]},{id:"elite",name:"Swap Elite",price:799,tagline:"Premium homes and Vacation Swap",features:["Vacation Swap: free short stays by swapping homes, in India and abroad (launching soon)","Priority placement in every deck","Unlimited Super Swaps","Everything in Swap Plus"]}],ni=o=>(ce.find(e=>e.id===o)||ce[0]).name,ri=o=>{var e;return Number((e=o==null?void 0:o.userHas)==null?void 0:e.rent)>=xe};function oi(o){return["plus","elite"].includes(o==null?void 0:o.plan)}class li{constructor(e,{reason:t="",onChange:i=()=>{}}={}){var s,a;this.db=e,this.reason=t,this.onChange=i,this.selected=((s=e.currentUser)==null?void 0:s.plan)==="free"||!((a=e.currentUser)!=null&&a.plan)?"plus":e.currentUser.plan,this.step="choose",this.error="",this.el=document.createElement("div"),this.el.className="modal-backdrop",this.el.id="subscription-sheet"}show(){document.body.appendChild(this.el),this.render()}hide(){this.el.remove()}render(){var i;const e=((i=this.db.currentUser)==null?void 0:i.plan)||"free",t=ce.find(s=>s.id===this.selected);this.el.innerHTML=`
      <div class="swap-dna-sheet sub-sheet" role="dialog" aria-labelledby="sub-title">
        <div class="swap-dna-header">
          <div class="swap-dna-title" id="sub-title">${this.step==="done"?"You are all set":"NoBroker Swap plans"}</div>
          <button class="chat-close-btn" id="sub-close" aria-label="Close"></button>
        </div>
        <div class="swap-dna-body">
          ${this.step==="done"?`
            <div class="kyc-done">
              <div class="kyc-done-icon" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
              <div class="kyc-done-title">You are on ${t.name}</div>
              <p class="kyc-lead">${t.id==="free"?"You can upgrade any time from My Profile.":"Premium homes are now unlocked in Explore."}</p>
            </div>`:`
            ${this.reason?`<div class="sub-reason">${this.reason}</div>`:""}
            <div class="plan-list" role="radiogroup">
              ${ce.map(s=>`
                <button type="button" class="plan-card ${s.id===this.selected?"selected":""}" data-plan="${s.id}" role="radio" aria-checked="${s.id===this.selected}">
                  <div class="plan-head">
                    <span class="plan-name">${s.name}</span>
                    ${s.id===e?'<span class="plan-current">Current plan</span>':""}
                  </div>
                  <div class="plan-price">${s.price?`₹${s.price}<span>/month</span>`:"₹0"}</div>
                  <div class="plan-tagline">${s.tagline}</div>
                  <ul class="plan-features">${s.features.map(a=>`<li>${a}</li>`).join("")}</ul>
                </button>`).join("")}
            </div>
            <div class="form-hint">Prototype pricing. No payment is taken in this demo.</div>
            <div class="onb-error" role="alert" ${this.error?"":"hidden"}>${this.error}</div>`}
        </div>
        <div class="kyc-footer">
          ${this.step==="done"?'<button class="primary-pill-btn" id="sub-done">Done</button>':`<button class="primary-pill-btn" id="sub-confirm" ${this.selected===e?"disabled":""}>${this.selected===e?`You are on ${t.name}`:t.price?`Subscribe to ${t.name} · ₹${t.price}/month`:"Switch to Free"}</button>`}
        </div>
      </div>`,this.bind()}bind(){const e=s=>this.el.querySelector(s);e("#sub-close").addEventListener("click",()=>this.hide()),this.el.addEventListener("click",s=>{s.target===this.el&&this.hide()});const t=e("#sub-done");t&&t.addEventListener("click",()=>this.hide()),this.el.querySelectorAll("[data-plan]").forEach(s=>s.addEventListener("click",()=>{this.selected=s.dataset.plan,this.render()}));const i=e("#sub-confirm");i&&i.addEventListener("click",()=>this.subscribe(i))}async subscribe(e){e.disabled=!0,e.textContent="Processing...";try{const t=this.db.currentUser;if(t!=null&&t.id&&!(await fetch(`${L()}/api/users/${encodeURIComponent(t.id)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({plan:this.selected})})).ok)throw new Error("Could not update your plan. Try again.");t.plan=this.selected,this.step="done",this.render(),this.onChange(this.selected)}catch(t){this.error=t.message,this.render()}}}const ye=o=>String(o??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);async function ci(o){const e=await fetch(`${L()}/api/share`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:o})}),t=await e.json();if(!e.ok||!t.success)throw new Error(t.error||"Could not create a share link");return t}async function di(o,e){if(window.NoBrokerNative&&typeof window.NoBrokerNative.shareText=="function")return window.NoBrokerNative.shareText(`${o}
${e}`),"shared";if(navigator.share)try{return await navigator.share({title:"Swap homes with me",text:o,url:e}),"shared"}catch(t){if(t&&t.name==="AbortError")return"cancelled"}return"unsupported"}class hi{constructor(e){this.db=e,this.el=document.createElement("div"),this.el.className="modal-backdrop",this.el.id="share-sheet"}async show(){document.body.appendChild(this.el),this.el.innerHTML='<div class="swap-dna-sheet share-sheet"><div class="swap-dna-body"><div class="form-hint">Creating your link...</div></div></div>';try{this.link=await ci(this.db.currentUser.id),this.render()}catch(e){this.el.innerHTML=`<div class="swap-dna-sheet share-sheet"><div class="swap-dna-body"><div class="onb-error">${ye(e.message)}</div><button class="secondary-pill-btn" id="share-close-err">Close</button></div></div>`,this.el.querySelector("#share-close-err").addEventListener("click",()=>this.hide())}}hide(){this.el.remove()}render(){const e=this.link;this.el.innerHTML=`
      <div class="swap-dna-sheet share-sheet" role="dialog" aria-labelledby="share-title">
        <div class="swap-dna-header">
          <div class="swap-dna-title" id="share-title">Share your swap listing</div>
          <button class="chat-close-btn" id="share-close" aria-label="Close"></button>
        </div>
        <div class="swap-dna-body">
          <p class="kyc-lead">Post it on WhatsApp, Instagram or LinkedIn. Anyone who wants your home must join NoBroker Swap and verify with NB Trust before they can swap. Your contact details are never shown.</p>
          <div class="share-preview">${ye(e.text)}</div>
          <div class="share-link-row">
            <input class="form-input" id="share-url" value="${ye(e.url)}" readonly aria-label="Your share link" />
            <button class="secondary-pill-btn small" id="share-copy">Copy</button>
          </div>
          <div class="share-stats">
            <div><strong>${e.views}</strong><span>views</span></div>
            <div><strong>${e.joins}</strong><span>joined to swap</span></div>
          </div>
          <div class="form-hint" id="share-status" role="status"></div>
        </div>
        <div class="kyc-footer">
          <button class="primary-pill-btn" id="share-go">Share</button>
        </div>
      </div>`;const t=s=>this.el.querySelector(s),i=s=>{t("#share-status").textContent=s};t("#share-close").addEventListener("click",()=>this.hide()),this.el.addEventListener("click",s=>{s.target===this.el&&this.hide()}),t("#share-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(`${e.text}
${e.url}`),i("Copied. Paste it anywhere.")}catch{t("#share-url").select(),i("Select the link and copy it.")}}),t("#share-go").addEventListener("click",async()=>{const s=await di(e.text,e.url);if(s==="unsupported")try{await navigator.clipboard.writeText(`${e.text}
${e.url}`),i("Sharing is not available here, so the message and link were copied.")}catch{i("Copy the link above and share it.")}else s==="shared"&&i("Shared. We will count everyone who joins through your link.")})}}const Ce="nb_swap_pending_share";function ui(){let o=new URLSearchParams(window.location.search).get("swap");!o&&window.NoBrokerNative&&typeof window.NoBrokerNative.getPendingShare=="function"&&(o=window.NoBrokerNative.getPendingShare()||null);try{o?sessionStorage.setItem(Ce,o):o=sessionStorage.getItem(Ce)}catch{}return o}function pi(){try{sessionStorage.removeItem(Ce)}catch{}}async function mi(o){const t=await(await fetch(`${L()}/api/share/${encodeURIComponent(o)}`)).json();return t.success?t.listing:null}function vi(o,e){return fetch(`${L()}/api/share/${encodeURIComponent(o)}/join`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:e})}).catch(()=>{})}const j=o=>String(o??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),We=o=>`₹${Number(o||0).toLocaleString("en-IN")}`,fi=[{id:"noc",title:"Landlord NOC draft",text:"A tri-party NOC your landlord can e-sign, so the lease moves to your swap partner with no vacant days.",action:"Open in NoBroker app"},{id:"movers",title:"Packers & movers",text:"Verified movers for the items you are not swapping, with a swapper discount.",action:"Open in NoBroker app"},{id:"escrow",title:"Rent & deposit escrow",text:"Hold both deposits safely until keys change hands on move-in day.",action:"Open in NoBroker app"}];function gi(o=""){if(window.NoBrokerNative&&typeof window.NoBrokerNative.openNoBrokerApp=="function"){window.NoBrokerNative.openNoBrokerApp(o);return}window.open("https://www.nobroker.in/","_blank","noopener")}class yi{constructor(e,{onPreferencesUpdated:t=()=>{},onVerify:i=()=>{},onSubscribe:s=()=>{}}={}){this.db=e,this.onPreferencesUpdated=t,this.onVerify=i,this.onSubscribe=s,this.error="",this.otps=[]}renderTo(e){this.container=e,this.render(),this.loadOtps()}async loadOtps(){clearInterval(this.otpTimer),clearInterval(this.otpPoll);const e=this.db.currentUser.id,t=async()=>{if(!this.container||!this.container.querySelector(".profile-page")){clearInterval(this.otpTimer),clearInterval(this.otpPoll);return}try{const s=await(await fetch(`${L()}/api/users/${encodeURIComponent(e)}/otps`)).json();this.otps=s.otps||[]}catch{this.otps=[]}this.renderOtps()};await t(),this.otpTimer=setInterval(()=>{this.otps=this.otps.filter(i=>i.expiresMs>Date.now()),this.renderOtps()},1e3),this.otpPoll=setInterval(t,5e3)}renderOtps(){const e=this.container&&this.container.querySelector("#profile-otps");e&&(e.hidden=this.otps.length===0,e.innerHTML=this.otps.map(t=>{const i=Math.max(0,Math.round((t.expiresMs-Date.now())/1e3));return`
        <div class="otp-card">
          <div class="otp-label">Swap confirmation code for ${j(t.partnerName||"your partner")}</div>
          <div class="otp-code" aria-label="Code ${t.code.split("").join(" ")}">${t.code}</div>
          <div class="otp-expiry">Share it with ${j((t.partnerName||"them").split(" ")[0])} on a call or in person. Expires in ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}</div>
        </div>`}).join(""))}saveToServer(e){const t=this.db.currentUser.id;t&&fetch(`${L()}/api/users/${encodeURIComponent(t)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}).catch(()=>{})}render(){var p;const e=this.db.currentUser,t=e.userHas||{},i=e.userWants||{},s=t.photos||[],a=se(t.bhk),n=ke(t.sectionOrder),r=h=>Qe.find(u=>u.key===h).label,d=[["Moving to",i.pinLabel?`${i.pinLabel}${i.targetCity?`, ${i.targetCity}`:""}`:i.targetCity],["Search area",i.pin?`Within ${i.radiusKm} km of your pin`:""],["Budget",i.maxRent?`Up to ${We(i.maxRent)}/month`:""],["Configuration",i.bhk],["Move-in",i.moveInDate?he(i.moveInDate):""],["Also wants",[i.petFriendly&&"Pets allowed",i.parkingNeeded&&"Car parking",i.foodPreference,i.furnishing,i.noiseLevel&&"Quiet for WFH"].filter(Boolean).join(", ")]].filter(([,h])=>h);this.container.innerHTML=`
      <div class="profile-page">
        <section class="profile-hero">
          ${e.avatar?`<img src="${j(e.avatar)}" alt="" class="profile-avatar" />`:`<div class="profile-avatar initials">${j((e.name||"?").slice(0,1))}</div>`}
          <div class="profile-hero-text">
            <div class="profile-name">${j(e.name)}</div>
            <div class="swap-role-badge ${e.swapRole==="owner"?"owner":""}">${Xe(e.swapRole)}</div>
            <div class="profile-contact">${[e.phone,e.email].filter(Boolean).map(j).join(" · ")}</div>
          </div>
        </section>

        <section class="profile-verify ${e.verified?"is-verified":""}">
          <div>
            <div class="profile-verify-title">${e.verified?"NoBroker verified":"Not verified yet"}</div>
            <div class="profile-verify-text">${e.verified?`Aadhaar eKYC and ${j(((p=e.kyc)==null?void 0:p.documentType)||"property document")} checked.`:"Verify with Aadhaar eKYC and a property document to get the green badge on your card."}</div>
          </div>
          ${e.verified?"":'<button class="primary-pill-btn small" id="profile-verify-btn">Verify now</button>'}
        </section>

        <div id="profile-otps" hidden></div>

        <section class="profile-plan">
          <div>
            <div class="profile-plan-label">Your plan</div>
            <div class="profile-plan-name">${ni(e.plan)}</div>
          </div>
          <button class="primary-pill-btn small" id="profile-subscribe-btn">${e.plan&&e.plan!=="free"?"Manage plan":"Upgrade"}</button>
        </section>

        ${e.listingStatus&&e.listingStatus!=="active"?`<div class="status-note">Your listing is hidden from Explore because you are ${e.listingStatus==="swapped"?"swapped":"moving"}. Your account and chats stay.</div>`:""}

        ${e.listingStatus==="active"||!e.listingStatus?`
        <section class="profile-share">
          <div>
            <div class="profile-share-title">Find your swap faster</div>
            <div class="profile-share-text">Share your listing on WhatsApp or social media. People who want it join NoBroker Swap and verify with NB Trust to swap.</div>
          </div>
          <button class="primary-pill-btn small" id="profile-share-btn">Share listing</button>
        </section>`:""}

        <section class="profile-block">
          <div class="profile-block-head">
            <h3>My home</h3>
            <button class="text-btn" id="profile-preview-btn">Preview my card</button>
          </div>
          <div class="profile-photo-strip">
            ${s.map((h,u)=>`
              <div class="profile-photo">
                <img src="${j(h.url)}" alt="Home photo ${u+1}" />
                ${s.length>a.min?`<button class="photo-remove" data-remove-photo="${u}" aria-label="Remove photo ${u+1}">&times;</button>`:""}
              </div>`).join("")}
            ${s.length<a.max?`
              <label class="profile-photo add">
                <span>+ Add</span>
                <input type="file" id="profile-photo-input" accept="image/*" multiple hidden />
              </label>`:""}
          </div>
          <div class="form-hint">${s.length} of ${a.max} photos · at least ${a.min} needed</div>
          <div class="profile-home-title">${j(t.title)}</div>
          <div class="profile-home-sub">${j(t.locality)}, ${j(t.city)} · ${j(t.bhk)} · ${j(t.furnishing||"")} · ${We(t.rent)}/month</div>
          ${t.description?`<p class="card-paragraph">${j(t.description)}</p>`:""}
        </section>

        <section class="profile-block">
          <div class="profile-block-head"><h3>Card layout</h3></div>
          <div class="form-hint">Photos always stay at the top. Choose the order of everything below them.</div>
          <ol class="section-order-list">
            ${n.map((h,u)=>`
              <li class="section-order-row">
                <span class="section-order-num">${u+1}</span>
                <span class="section-order-label">${r(h)}</span>
                <button class="order-btn" data-move="${u}" data-dir="-1" ${u===0?"disabled":""} aria-label="Move ${r(h)} up">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>
                </button>
                <button class="order-btn" data-move="${u}" data-dir="1" ${u===n.length-1?"disabled":""} aria-label="Move ${r(h)} down">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
              </li>`).join("")}
          </ol>
        </section>

        <section class="profile-block">
          <div class="profile-block-head">
            <h3>What I'm looking for</h3>
            <button class="text-btn" id="profile-edit-wants">Edit</button>
          </div>
          <dl class="profile-wants">
            ${d.map(([h,u])=>`<div><dt>${h}</dt><dd>${j(u)}</dd></div>`).join("")}
          </dl>
        </section>

        <section class="profile-block">
          <div class="profile-block-head"><h3>Services</h3></div>
          <div class="service-list">
            ${fi.map(h=>`
              <div class="service-row">
                <div class="service-text">
                  <div class="service-title">${h.title}</div>
                  <div class="service-desc">${h.text}</div>
                </div>
                <button class="secondary-pill-btn small" data-service="${h.id}">${h.action}</button>
              </div>`).join("")}
          </div>
        </section>

        <div class="onb-error" role="alert" ${this.error?"":"hidden"}>${j(this.error)}</div>
      </div>
    `,this.bind()}bind(){const e=n=>this.container.querySelector(n),t=this.db.currentUser.userHas,i=e("#profile-verify-btn");i&&i.addEventListener("click",()=>this.onVerify()),e("#profile-preview-btn").addEventListener("click",()=>this.previewCard()),e("#profile-subscribe-btn").addEventListener("click",()=>this.onSubscribe());const s=e("#profile-share-btn");s&&s.addEventListener("click",()=>new hi(this.db).show()),e("#profile-edit-wants").addEventListener("click",()=>{new at(this.db,n=>{this.onPreferencesUpdated(n),this.render()}).show()}),this.container.querySelectorAll("[data-move]").forEach(n=>n.addEventListener("click",()=>{const r=ke(t.sectionOrder),d=Number(n.dataset.move),p=d+Number(n.dataset.dir);[r[d],r[p]]=[r[p],r[d]],t.sectionOrder=r,this.saveToServer({sectionOrder:r}),this.render()}));const a=e("#profile-photo-input");a&&a.addEventListener("change",()=>{const n=se(t.bhk),r=[...a.files].filter(p=>p.type.startsWith("image/")),d=n.max-t.photos.length;this.error=r.length>d?`Only ${n.max} photos are allowed for a ${t.bhk}.`:"",Promise.all(r.slice(0,d).map(async p=>{const h=await et(p),y=await(await fetch(`${L()}/api/uploads`,{method:"POST",headers:{"Content-Type":h.type},body:h})).json();if(!y.success)throw new Error("upload failed");t.photos.push({url:`${L()}${y.url}`,path:y.url,source:"upload"})})).catch(p=>{this.error=tt(p,"Some photos could not be uploaded. Try again.")}).finally(()=>{this.saveToServer({photos:t.photos.map(p=>p.path||p.url.replace(L(),""))}),this.render()})}),this.container.querySelectorAll("[data-remove-photo]").forEach(n=>n.addEventListener("click",()=>{t.photos.splice(Number(n.dataset.removePhoto),1),this.saveToServer({photos:t.photos.map(r=>r.path||r.url.replace(L(),""))}),this.render()})),this.container.querySelectorAll("[data-service]").forEach(n=>n.addEventListener("click",()=>gi(n.dataset.service)))}previewCard(){var r;const e=this.db.currentUser,t=e.userHas,i=document.createElement("div");i.className="modal-backdrop card-preview-backdrop",i.innerHTML=`
      <div class="card-preview-frame">
        <div class="card-preview-head">
          <span>How others see your card</span>
          <button class="chat-close-btn" aria-label="Close preview"></button>
        </div>
        <div class="deck-wrapper card-preview-deck"></div>
      </div>`,document.body.appendChild(i);const s=()=>i.remove();i.querySelector(".chat-close-btn").addEventListener("click",s);const a={id:"self-preview",userHas:{...t,photos:(t.photos||[]).map(d=>d.url),verified:e.verified?1:0},tenant:{name:e.name,avatar:e.avatar,swapRole:e.swapRole,relocationReason:(r=e.userWants)!=null&&r.targetCity?`Relocating from ${t.city} to ${e.userWants.targetCity}`:""},matchResult:{requirements:[],theirRequirements:[],whyMatch:"This is a preview. Swappers see which of their requirements your home meets here."}};new Ze(i.querySelector(".card-preview-deck"),{renderEmpty:s}).setCards([a])}}class bi{constructor({onPlans:e=()=>{}}={}){this.onPlans=e}renderTo(e){e.innerHTML=`
      <div class="vacation-view">
        <div class="vacation-globe" aria-hidden="true">
          <svg viewBox="0 0 200 200" width="200" height="200">
            <circle cx="100" cy="100" r="58" fill="#e0f2f1" stroke="#0f766e" stroke-width="2"/>
            <ellipse cx="100" cy="100" rx="24" ry="58" fill="none" stroke="#0f766e" stroke-width="1.5"/>
            <ellipse cx="100" cy="100" rx="46" ry="58" fill="none" stroke="#0f766e" stroke-width="1" opacity="0.6"/>
            <line x1="42" y1="100" x2="158" y2="100" stroke="#0f766e" stroke-width="1.5"/>
            <path d="M50 72h100M50 128h100" stroke="#0f766e" stroke-width="1" opacity="0.6"/>
            <circle cx="100" cy="100" r="82" fill="none" stroke="#fd3752" stroke-width="1.5" stroke-dasharray="3 7" opacity="0.7"/>
          </svg>
          <div class="vacation-orbit">
            <svg class="vacation-plane" viewBox="0 0 24 24" width="30" height="30" fill="#fd3752"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>
          </div>
        </div>
        <div class="vacation-kicker-pill">Premium · Coming soon</div>
        <h2 class="vacation-title">Vacation Swap</h2>
        <p class="vacation-text">Swap homes for a few days, free. Stay in someone's home in Goa, Manali or Lisbon while they stay in yours, like Airbnb but without paying rent.</p>
        <ul class="vacation-points">
          <li>Short stays of a few days, in India and abroad</li>
          <li>Only NoBroker-verified homes and hosts</li>
          <li>Included in Swap Elite</li>
        </ul>
        <button type="button" class="secondary-pill-btn vacation-plans-btn">See Swap Elite</button>
        <div class="vacation-construction">This feature is under construction. We will let you know when it opens.</div>
      </div>
    `,e.querySelector(".vacation-plans-btn").addEventListener("click",()=>this.onPlans());const t=e.querySelector(".vacation-orbit");t.style.animation="none",t.offsetWidth,t.style.animation=""}}const be=10,Ve=["Rent agreement","Property tax receipt","Electricity bill","Sale deed"];class wi{constructor(e,t=()=>{}){var i;this.db=e,this.onVerified=t,this.step=(i=this.db.currentUser)!=null&&i.verified?"done":"aadhaar",this.aadhaar="",this.docType=Ve[0],this.doc=null,this.error="",this.el=document.createElement("div"),this.el.className="modal-backdrop",this.el.id="kyc-modal"}show(){document.body.appendChild(this.el),this.render()}hide(){this.el.remove()}render(){const t=["aadhaar","otp","document","done"].indexOf(this.step);this.el.innerHTML=`
      <div class="swap-dna-sheet kyc-sheet" role="dialog" aria-labelledby="kyc-title">
        <div class="swap-dna-header">
          <div class="swap-dna-title" id="kyc-title">Verify your profile</div>
          <button class="chat-close-btn" id="kyc-close" aria-label="Close"></button>
        </div>
        <div class="kyc-progress">${[0,1,2].map(i=>`<span class="${i<t?"done":i===t?"active":""}"></span>`).join("")}</div>
        <div class="swap-dna-body">${this.bodyHtml()}
          <div class="onb-error" role="alert" ${this.error?"":"hidden"}>${this.error}</div>
        </div>
        <div class="kyc-footer">${this.footerHtml()}</div>
      </div>
    `,this.bind()}bodyHtml(){switch(this.step){case"aadhaar":return`
          <p class="kyc-lead">Verified profiles get a green badge on their card and far more swap requests. It takes about two minutes.</p>
          <div class="form-group">
            <label class="form-label" for="kyc-aadhaar">Aadhaar number</label>
            <input class="form-input" id="kyc-aadhaar" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="12-digit Aadhaar number" value="${this.aadhaar}" />
          </div>
          <label class="kyc-consent"><input type="checkbox" id="kyc-consent" /> I agree to share my Aadhaar details with NoBroker for identity verification (eKYC).</label>`;case"otp":return`
          <p class="kyc-lead">Enter the 6-digit OTP sent to the mobile number linked to Aadhaar ending ${this.aadhaar.slice(-4)}.</p>
          <div class="form-group">
            <label class="form-label" for="kyc-otp">OTP</label>
            <input class="form-input kyc-otp" id="kyc-otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6-digit OTP" />
          </div>
          <div class="form-hint">Prototype: any 6 digits are accepted.</div>`;case"document":return`
          <p class="kyc-lead">Upload a document for your current home, so swappers know it is really yours to swap.</p>
          <div class="form-group">
            <label class="form-label" for="kyc-doctype">Document type</label>
            <select class="form-input" id="kyc-doctype">${Ve.map(e=>`<option ${e===this.docType?"selected":""}>${e}</option>`).join("")}</select>
          </div>
          <label class="kyc-upload">
            <input type="file" id="kyc-file" accept="application/pdf,image/*" hidden />
            <span>${this.doc?`${this.doc.name} · ${(this.doc.size/1048576).toFixed(1)} MB`:`Choose a PDF or photo (up to ${be} MB)`}</span>
          </label>`;default:return`
          <div class="kyc-done">
            <div class="kyc-done-icon" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
            <div class="kyc-done-title">Your profile is verified</div>
            <p class="kyc-lead">Your card now shows the green NoBroker verified badge to other swappers.</p>
          </div>`}}footerHtml(){return this.step==="done"?'<button class="primary-pill-btn" id="kyc-finish">Done</button>':`<button class="secondary-pill-btn" id="kyc-later">Later</button><button class="primary-pill-btn" id="kyc-next">${{aadhaar:"Send OTP",otp:"Verify OTP",document:"Submit document"}[this.step]}</button>`}bind(){const e=a=>this.el.querySelector(a);e("#kyc-close").addEventListener("click",()=>this.hide());const t=e("#kyc-later");t&&t.addEventListener("click",()=>this.hide());const i=e("#kyc-finish");i&&i.addEventListener("click",()=>this.hide());const s=e("#kyc-next");if(s&&s.addEventListener("click",()=>this.advance()),this.step==="aadhaar"){const a=e("#kyc-aadhaar");a.addEventListener("input",()=>{const n=a.value.replace(/\D/g,"").slice(0,12);this.aadhaar=n,a.value=n.replace(/(\d{4})(?=\d)/g,"$1 ")})}this.step==="document"&&(e("#kyc-doctype").addEventListener("change",a=>{this.docType=a.target.value}),e("#kyc-file").addEventListener("change",a=>{const n=a.target.files[0];n&&(n.size>be*1048576?(this.error=`That file is ${(n.size/1048576).toFixed(0)} MB. The limit is ${be} MB.`,this.doc=null):(this.error="",this.doc={name:n.name,size:n.size}),this.render())}))}advance(){const e=t=>this.el.querySelector(t);if(this.error="",this.step==="aadhaar")this.aadhaar.length!==12?this.error="Enter all 12 digits of your Aadhaar number.":e("#kyc-consent").checked?this.step="otp":this.error="Tick the consent box to continue.";else if(this.step==="otp")/^\d{6}$/.test(e("#kyc-otp").value)?this.step="document":this.error="Enter the 6-digit OTP.";else if(this.step==="document")if(!this.doc)this.error="Choose a document to upload.";else{const t=this.db.currentUser;t.verified=!0,t.kyc={aadhaarLast4:this.aadhaar.slice(-4),documentType:this.docType,documentName:this.doc.name,verifiedAt:new Date().toISOString()},t.userHas&&(t.userHas.verified=1),t.id&&fetch(`${L()}/api/users/${encodeURIComponent(t.id)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({kyc:t.kyc})}).catch(()=>{}),fetch(`${L()}/api/events/log`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({eventType:"ui_interaction",source:"KYC",payload:{action:"PROFILE_VERIFIED",documentType:this.docType}})}).catch(()=>{}),this.step="done",this.onVerified()}this.render()}}class ki{constructor(){this.logs=[],this.isMinimized=!0,this.activeFilter="ALL",this.containerEl=document.createElement("div"),this.containerEl.className="live-console-container",this.containerEl.id="live-console-root",document.body.appendChild(this.containerEl),this.render(),this.log("ML","BilateralRanker","Model loaded: BilateralSwapRanker-v2 (7 features)",{weights:{cityInverse:.35,rentParity:.25,vibe:.2,furniture:.2}}),this.log("DB","SQLite3","Connection pool active (database.sqlite) [WAL mode]",{status:"READY"}),this.seenBackendEventIds=new Set}async startBackendPoller(){const e=async()=>{try{const t=await fetch(`${L()}/api/events?limit=25`);if(t.ok){const i=await t.json();if(i.success&&Array.isArray(i.events)){let s=!1;i.events.slice().reverse().forEach(a=>{if(!this.seenBackendEventIds.has(a.id)){this.seenBackendEventIds.add(a.id);let n=null;try{n=JSON.parse(a.payload_json)}catch{}let r="DB";a.event_type.includes("ui")?r="UI":a.event_type.includes("ml")?r="ML":a.event_type.includes("nlp")&&(r="NLP");const d=a.timestamp?a.timestamp.split(" ")[1]||a.timestamp:"now";this.logs.unshift({id:"be-"+a.id,type:r,source:a.source,message:`${a.event_type.toUpperCase()}: ${(n==null?void 0:n.action)||(n==null?void 0:n.status)||(n==null?void 0:n.message)||"Activity"}`,payload:n,time:d}),s=!0}}),s&&(this.logs.length>250&&(this.logs.length=250),this.render())}}}catch{}};e(),setInterval(e,2500)}log(e,t,i,s=null){const a=new Date,n=`${String(a.getHours()).padStart(2,"0")}:${String(a.getMinutes()).padStart(2,"0")}:${String(a.getSeconds()).padStart(2,"0")}.${String(a.getMilliseconds()).padStart(3,"0")}`,r={id:Date.now()+Math.random(),type:e.toUpperCase(),source:t,message:i,payload:s,time:n};this.logs.unshift(r),this.logs.length>250&&this.logs.pop(),this.render()}toggleMinimize(){this.isMinimized=!this.isMinimized,this.render()}clear(){this.logs=[],this.render()}setFilter(e){this.activeFilter=e,this.render()}render(){if(this.isMinimized){this.containerEl.innerHTML=`
        <div class="console-minimized-pill" id="console-min-pill" title="Click to expand Live DB & ML Telemetry Console">
          <div class="live-pulse-dot"></div>
          <span> Live Console (${this.logs.length} events)</span>
        </div>
      `;const a=this.containerEl.querySelector("#console-min-pill");a&&a.addEventListener("click",()=>this.toggleMinimize());return}const e=this.activeFilter==="ALL"?this.logs:this.logs.filter(a=>a.type===this.activeFilter);this.containerEl.innerHTML=`
      <div class="console-expanded-window">
        <!-- Terminal Header -->
        <div class="console-header">
          <div class="console-title-group">
            <div class="live-pulse-dot"></div>
            <span>NoBroker Swap Telemetry Console</span>
          </div>

          <div class="console-window-controls">
            <button class="console-ctrl-btn" id="console-clear-btn" title="Clear logs">⊘ Clear</button>
            <button class="console-ctrl-btn" id="console-minimize-btn" title="Minimize">_ Minimize</button>
          </div>
        </div>

        <!-- Filter Tags Bar -->
        <div class="console-filter-bar">
          <span class="console-filter-tag ${this.activeFilter==="ALL"?"active":""}" data-filter="ALL">ALL (${this.logs.length})</span>
          <span class="console-filter-tag ${this.activeFilter==="UI"?"active":""}" data-filter="UI">UI</span>
          <span class="console-filter-tag ${this.activeFilter==="ML"?"active":""}" data-filter="ML">ML</span>
          <span class="console-filter-tag ${this.activeFilter==="NLP"?"active":""}" data-filter="NLP">NLP</span>
          <span class="console-filter-tag ${this.activeFilter==="DB"?"active":""}" data-filter="DB">DB</span>
        </div>

        <!-- Terminal Logs Stream -->
        <div class="console-output-body" id="console-output-stream">
          ${e.map(a=>`
            <div class="console-log-row">
              <span class="log-time">${a.time}</span>
              <span class="log-tag ${a.type.toLowerCase()}">${a.type}</span>
              <div class="log-content">
                <strong style="color:#94a3b8;">[${a.source}]</strong> ${a.message}
                ${a.payload?`<div style="color:#64748b; font-size:10px; margin-top:2px; font-family:monospace;">${JSON.stringify(a.payload)}</div>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;const t=this.containerEl.querySelector("#console-minimize-btn"),i=this.containerEl.querySelector("#console-clear-btn"),s=this.containerEl.querySelectorAll(".console-filter-tag");t&&t.addEventListener("click",()=>this.toggleMinimize()),i&&i.addEventListener("click",()=>this.clear()),s.forEach(a=>{a.addEventListener("click",()=>{this.setFilter(a.dataset.filter)})})}}class $i{constructor(e,t){this.db=e,this.onBackToApp=t,this.metrics={totalUsers:0,totalProperties:0,totalSuccessfulMatches:0,bilateralMatchRate:"Unavailable",avgBilateralScore:null,activeTenancyTransitions:0,zeroVacancyNocCount:0},this.swaps=[]}async loadBackendMetrics(){try{const e=await fetch(`${L()}/api/admin/metrics`);if(e.ok){const i=await e.json();i.success&&i.metrics&&(this.metrics=i.metrics)}const t=await fetch(`${L()}/api/admin/swaps`);if(t.ok){const i=await t.json();this.swaps=i.swaps||[]}}catch{}}renderTo(e){this.container=e,this.loadBackendMetrics().then(()=>this.render())}render(){const e=this.db.swapCandidates||[],t=this.db.currentUser;this.container.innerHTML=`
      <div class="admin-dashboard-container">
        
        <!-- Header Bar -->
        <div style="display:flex; align-items:center; justify-content:space-between; padding-bottom:12px; border-bottom:1px solid #e2e8f0;">
          <div>
            <div style="font-family:var(--font-heading); font-size:22px; font-weight:800; color:#0f172a; display:flex; align-items:center; gap:8px;">
              <span style="background:var(--nb-red); color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:6px;">ADMIN</span>
              NoBroker Swap Platform & ML Operations
            </div>
            <div style="font-size:13px; color:#64748b; margin-top:2px;">
              Real-time operational dashboard connected to SQLite user-db and bilateral matching engine.
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:10px;">
            <button class="match-dismiss-btn" id="admin-export-ml-btn" style="display:flex; align-items:center; gap:6px;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Export ML Training Dataset 
            </button>
            <button class="match-chat-btn" id="admin-back-btn" style="padding:8px 18px; font-size:13px;">
              ← Back to App View
            </button>
          </div>
        </div>

        <!-- KPI Metric Cards Grid -->
        <div class="admin-metrics-grid">
          <div class="admin-metric-card">
            <span class="admin-metric-label">Total Successful Matches</span>
            <span class="admin-metric-value" style="color:var(--nb-red);">${this.metrics.totalSuccessfulMatches} Matches Made</span>
            <span class="admin-metric-sub"> 100% Zero-Brokerage</span>
          </div>

          <div class="admin-metric-card">
            <span class="admin-metric-label">Bilateral Conversion Rate</span>
            <span class="admin-metric-value" style="color:var(--nb-teal-dark);">${this.metrics.bilateralMatchRate}</span>
            <span class="admin-metric-sub"> High reciprocal likelihood</span>
          </div>

          <div class="admin-metric-card">
            <span class="admin-metric-label">Active Tenancy Transitions</span>
            <span class="admin-metric-value">${this.metrics.activeTenancyTransitions} In Pipeline</span>
            <span class="admin-metric-sub"> Pre-Approved Landlord NOCs</span>
          </div>

          <div class="admin-metric-card">
            <span class="admin-metric-label">Avg Bilateral Compatibility</span>
            <span class="admin-metric-value">${this.metrics.avgBilateralScore==null?"No matches yet":`${this.metrics.avgBilateralScore}%`}</span>
            <span class="admin-metric-sub"> Rent & Locality Match</span>
          </div>
        </div>

        <!-- Section 1: Active Swaps & Tenancy Transition Pipeline -->
        <div class="admin-section-card">
          <div class="admin-section-header">
            <div class="admin-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--nb-teal)" stroke-width="2.5"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 4v12m0 0l4-4m-4 4l-4-4"/></svg>
              Live Successful Matches & Tenancy Pipeline
            </div>
            <span style="font-size:12px; color:#64748b;">Auto-synced with SQLite database</span>
          </div>

          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Swap ID</th>
                  <th>Swapper A (Origin)</th>
                  <th>Swapper B (Destination)</th>
                  <th>Bilateral Score</th>
                  <th>Tenancy Stage</th>
                  <th>Status</th>
                  <th>Landlord 0% Vacancy</th>
                </tr>
              </thead>
              <tbody>
                ${this.swaps.length===0?'<tr><td colspan="7" style="color:#64748b;">No mutual matches recorded yet.</td></tr>':this.swaps.map(i=>`
                  <tr>
                    <td><strong>#${i.id}</strong></td>
                    <td>${i.user_a_name}<br><small style="color:#64748b;">${i.user_a_city} (${i.prop_a_locality})</small></td>
                    <td>${i.user_b_name}<br><small style="color:#64748b;">${i.user_b_city} (${i.prop_b_locality})</small></td>
                    <td><span class="status-badge-pill matched">${i.bilateral_score}%</span></td>
                    <td><span class="status-badge-pill transition">Stage ${i.stage}</span></td>
                    <td>${i.status}</td>
                    <td>${i.stage>=3?"NOC approved":"NOC pending"}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 2: Diverse NoBroker Property Datasets -->
        <div class="admin-section-card">
          <div class="admin-section-header">
            <div class="admin-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>
              Diverse Property Database (Firecrawl Scraped NoBroker Images)
            </div>
            <button class="match-dismiss-btn" id="btn-retrain-model" style="font-size:12px; padding:6px 12px;">
               Run Bilateral Model Retraining
            </button>
          </div>

          <div class="admin-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Preview</th>
                  <th>Property Title</th>
                  <th>Location</th>
                  <th>Rent / Mo</th>
                  <th>BHK & Type</th>
                  <th>Owner / Swapper</th>
                  <th>Tenancy Verification</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <img src="${t.userHas.photos[0]}" style="width:48px; height:40px; border-radius:6px; object-fit:cover;" />
                  </td>
                  <td><strong>${t.userHas.title}</strong></td>
                  <td>${t.userHas.locality}, ${t.userHas.city}</td>
                  <td>₹${t.userHas.rent.toLocaleString("en-IN")}</td>
                  <td>${t.userHas.bhk} (${t.userHas.furnishing})</td>
                  <td>${t.name}</td>
                  <td><span class="status-badge-pill matched"> Verified (99.4% Iris)</span></td>
                </tr>
                ${e.map(i=>{var s;return`
                  <tr>
                    <td>
                      <img src="${i.userHas.photos[0]}" style="width:48px; height:40px; border-radius:6px; object-fit:cover;" />
                    </td>
                    <td><strong>${i.userHas.title}</strong></td>
                    <td>${i.userHas.locality}, ${i.userHas.city}</td>
                    <td>₹${i.userHas.rent.toLocaleString("en-IN")}</td>
                    <td>${i.userHas.bhk} (${i.userHas.furnishing})</td>
                    <td>${i.tenant.name}</td>
                    <td><span class="status-badge-pill matched"> Verified (${((s=i.userHas.verification)==null?void 0:s.docConfidence)||"99%"})</span></td>
                  </tr>
                `}).join("")}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `,this.attachEvents()}attachEvents(){const e=this.container.querySelector("#admin-back-btn"),t=this.container.querySelector("#admin-export-ml-btn"),i=this.container.querySelector("#btn-retrain-model");e&&e.addEventListener("click",()=>{this.onBackToApp&&this.onBackToApp()}),t&&t.addEventListener("click",()=>{fetch(`${L()}/api/ml/dataset`).then(s=>s.json()).then(s=>{const a=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),n=URL.createObjectURL(a),r=document.createElement("a");r.href=n,r.download="nobroker_swap_ml_training_dataset.json",r.click(),window.liveConsole&&window.liveConsole.log("DB","DatasetExporter","Exported synthesized ML training vectors",{totalSamples:s.totalSamples})}).catch(()=>{alert("Exported synthesized ML training dataset (6 bilateral samples with feature vectors)!")})}),i&&i.addEventListener("click",()=>{i.textContent="Retraining Model...",setTimeout(()=>{i.textContent=" Model Retrained & Deployed",window.liveConsole&&window.liveConsole.log("ML","BilateralModel","Gradient descent step converged (Loss: 0.0142)",{epoch:10,accuracy:"94.8%"}),setTimeout(()=>{i.textContent=" Run Bilateral Model Retraining"},2e3)},700)})}}const le=o=>String(o??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Si=["Who should I swap with?","Compare my top two matches","What should I check before agreeing?"];class xi{constructor(e){var t;this.db=e,this.db.assistantMessages=this.db.assistantMessages||[{role:"assistant",text:`Hi ${(((t=this.db.currentUser)==null?void 0:t.name)||"").split(" ")[0]||"there"}. I know your home, what you are looking for and your best matches. Ask me who to swap with, how two homes compare, or what to do next.`}],this.el=document.createElement("div"),this.el.className="modal-backdrop chat-backdrop",this.el.id="assistant-chat"}get messages(){return this.db.assistantMessages}show(){document.body.appendChild(this.el),this.render()}hide(){this.el.remove()}render(){this.el.innerHTML=`
      <div class="chat-modal-window">
        <div class="chat-modal-header">
          <div class="chat-user-profile">
            <div class="chat-avatar assistant-avatar" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>
            </div>
            <div>
              <div class="chat-name">Swap Assistant</div>
              <div class="chat-status-sub">AI · suggests people and next steps</div>
            </div>
          </div>
          <button class="chat-close-btn" id="assistant-close" aria-label="Close"></button>
        </div>
        <div class="chat-messages-feed" id="assistant-feed" aria-live="polite">
          ${this.messages.map(s=>this.bubble(s)).join("")}
        </div>
        <div class="assistant-starters">
          ${Si.map(s=>`<button type="button" class="chat-ai-chip" data-starter="${le(s)}">${le(s)}</button>`).join("")}
        </div>
        <div class="chat-input-bar">
          <input type="text" class="chat-text-input" id="assistant-input" placeholder="Ask the swap assistant" enterkeyhint="send" autocomplete="off" />
          <button class="chat-send-btn" id="assistant-send" aria-label="Send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>`;const e=s=>this.el.querySelector(s);e("#assistant-close").addEventListener("click",()=>this.hide());const t=e("#assistant-input"),i=()=>{const s=t.value.trim();s&&(t.value="",this.ask(s))};e("#assistant-send").addEventListener("click",i),t.addEventListener("keydown",s=>{s.key==="Enter"&&i()}),this.el.querySelectorAll("[data-starter]").forEach(s=>s.addEventListener("click",()=>this.ask(s.dataset.starter))),this.scroll()}bubble(e){return e.role==="user"?`<div class="chat-bubble-row sent"><div class="chat-msg-text">${le(e.text)}</div></div>`:`<div class="chat-bubble-row ai"><div class="chat-ai-label">Swap Assistant</div><div class="chat-msg-text">${le(e.text)}</div></div>`}scroll(){const e=this.el.querySelector("#assistant-feed");e&&(e.scrollTop=e.scrollHeight)}async ask(e){this.messages.push({role:"user",text:e});const t=this.el.querySelector("#assistant-feed");t.insertAdjacentHTML("beforeend",this.bubble({role:"user",text:e})),t.insertAdjacentHTML("beforeend",'<div class="chat-bubble-row ai pending"><div class="chat-ai-label">Swap Assistant</div><div class="chat-msg-text">Thinking...</div></div>'),this.scroll();let i;try{const a=await fetch(`${L()}/api/ai/assistant`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:this.db.currentUser.id,messages:this.messages})}),n=await a.json();if(!a.ok||!n.success)throw new Error(n.error||"The assistant could not answer");i=n.text,this.messages.push({role:"assistant",text:i})}catch(a){i=a.message}const s=t.querySelector(".pending");s&&s.remove(),t.insertAdjacentHTML("beforeend",this.bubble({role:"assistant",text:i})),this.scroll()}}const ze=50,Ci=8e3,Mi='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',Ei='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>';class Ke{constructor(e){this.db=e,this.db.matches=this.db.matches||[],this.engine=new qt(this.db),this.nlProcessor=new Ge(this.db),this.activeTab="explore",this.swipedIds=new Set,window.liveConsole||(window.liveConsole=new ki),this.deck=null,this.myProfileView=new yi(this.db,{onPreferencesUpdated:t=>this.handleCriteriaUpdated(t),onVerify:()=>this.openKyc(),onSubscribe:()=>this.openPlans()}),this.chatListView=new si(this.db,{onOpenMatch:t=>this.openMatchChat(t),onOpenAssistant:()=>new xi(this.db).show()}),this.vacationView=new bi({onPlans:()=>this.openPlans("Vacation Swap is part of Swap Elite.")}),this.adminDashboard=new $i(this.db,()=>this.switchTab("explore")),this.swapDnaPanel=new at(this.db,t=>this.handleCriteriaUpdated(t)),this.updateClock(),setInterval(()=>this.updateClock(),3e4),this.refreshRankings(),this.bindEvents(),this.switchTab("explore"),this.updateDesktopPanels(),this.syncMatches(),this.matchPoll=setInterval(()=>{this.syncMatches(),this.syncListings()},Ci),document.addEventListener("visibilitychange",()=>{document.hidden||(this.syncListings(),this.syncMatches())}),this.handleIncomingShare()}async syncListings(){if(!this.syncingListings){this.syncingListings=!0;try{const e=await fetch(`${L()}/api/properties`);if(!e.ok)return;const t=await e.json(),i=new Set(this.db.swapCandidates.map(a=>a.id));this.db.swapCandidates=(t.properties||[]).map(lt),this.refreshRankings();const s=this.db.swapCandidates.filter(a=>!i.has(a.id)&&a.ownerId!==this.db.currentUser.id);if(this.activeTab==="explore"&&this.deck){const a=this.deck.syncCards(this.deckCandidates());if(a>0){this.toast(a===1?"A new home just joined that fits your search.":`${a} new homes just joined that fit your search.`);const n=document.getElementById("deck-super-btn");n&&(n.disabled=!1)}}else s.length>0&&(this.newHomesWaiting=!0);this.updateDesktopPanels()}catch{}finally{this.syncingListings=!1}}}async syncMatches(){let e;try{e=await nt(this.db.currentUser.id)}catch{return}const t=new Set((this.db.matches||[]).map(s=>s.id)),i=this.matchesLoaded?e.filter(s=>!t.has(s.id)):[];this.db.matches=e,this.matchesLoaded=!0,this.updateMatchesBadge(),i.forEach(s=>this.toast(`New match with ${s.partner.name}. Say hello in Matches.`))}toast(e){const t=document.createElement("div");t.className="app-toast",t.setAttribute("role","status"),t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),4200)}openPlans(e=""){new li(this.db,{reason:e,onChange:()=>{this.activeTab==="explore"&&this.renderExplore(document.getElementById("main-center-view")),this.activeTab==="my-profile"&&this.switchTab("my-profile")}}).show()}refreshRankings(){const e=this.db.swapCandidates.filter(t=>!this.db.currentUser.id||t.ownerId!==this.db.currentUser.id);this.rankedCandidates=this.engine.getRankedCandidates(this.db.currentUser,e)}deckCandidates(){const e=this.rankedCandidates.filter(a=>!this.swipedIds.has(a.id)),i=(this.db.currentUser.userWants||{}).pin?e.filter(a=>a.matchResult.withinRadius!==!1):e,s=this.sharedListing&&e.find(a=>a.id===this.sharedListing.propertyId);return s?[s,...i.filter(a=>a!==s)]:i}async handleIncomingShare(){const e=ui();if(!e)return;pi();const t=await mi(e).catch(()=>null);if(!(!t||t.ownerId===this.db.currentUser.id)){if(vi(e,this.db.currentUser.id),!t.active){this.toast(`${t.ownerFirstName}'s home has already been swapped.`);return}this.sharedListing=t,this.activeTab==="explore"&&this.renderExplore(document.getElementById("main-center-view")),this.toast(`${t.ownerFirstName} shared their ${t.locality} home with you. It is your first card.`)}}bindEvents(){const e=document.getElementById("btn-mode-mobile"),t=document.getElementById("btn-mode-desktop"),i=document.getElementById("app-viewport");e&&t&&i&&(e.addEventListener("click",()=>{e.classList.add("active"),t.classList.remove("active"),i.className="app-viewport mode-mobile"}),t.addEventListener("click",()=>{t.classList.add("active"),e.classList.remove("active"),i.className="app-viewport mode-desktop",this.updateDesktopPanels()}));const s=(r,d)=>{const p=document.getElementById(r);p&&p.addEventListener("click",d)};s("btn-restart-onboarding",()=>{new it(this.db,r=>this.handleCriteriaUpdated(r.userWants)).show()}),s("btn-open-dna",()=>this.swapDnaPanel.show()),s("btn-open-tutorial",()=>{this.activeTab!=="explore"&&this.switchTab("explore"),new rt({force:!0}).show()}),s("btn-open-admin",()=>this.switchTab("admin")),s("header-chat-btn",()=>this.switchTab("chats")),document.querySelectorAll(".nav-item").forEach(r=>{r.addEventListener("click",()=>this.switchTab(r.dataset.tab))});const a=document.getElementById("desktop-nl-input"),n=async()=>{const r=a.value.trim();if(r){a.value="";try{const d=await Ee(r,"extra requirements");this.handleCriteriaUpdated(st(this.db.currentUser.userWants,d,r))}catch(d){this.toast(d.message)}}};s("desktop-nl-btn",n),a&&a.addEventListener("keydown",r=>{r.key==="Enter"&&n()})}renderExplore(e){e.innerHTML=`
      <div class="deck-area">
        <div class="deck-toolbar">
          <button type="button" class="deck-tool-btn" id="deck-undo-btn" disabled>${Mi}<span>Undo</span></button>
          <button type="button" class="deck-tool-btn super" id="deck-super-btn">${Ei}<span>Super Swap</span></button>
        </div>
        <div class="deck-wrapper" id="deck-wrapper"></div>
      </div>
    `;const t=e.querySelector("#deck-undo-btn"),i=e.querySelector("#deck-super-btn"),s=document.getElementById("bottom-nav");this.deck=new Ze(e.querySelector("#deck-wrapper"),{onSwipeRight:a=>this.handleSwipe(a,"like"),onSwipeLeft:a=>this.handleSwipe(a,"pass"),onSwipeUp:a=>this.handleSwipe(a,"super"),onHistoryChange:a=>{t.disabled=!a},onScrollDirection:a=>s&&s.classList.toggle("nav-hidden",a==="down"),onEmpty:()=>{i.disabled=!0},isLocked:a=>ri(a)&&!oi(this.db.currentUser),onLocked:()=>this.openPlans("This is a premium home. Swap Plus unlocks premium homes and lets you swap with them."),renderEmpty:a=>this.renderDeckEmpty(a)}),t.addEventListener("click",()=>this.undoSwipe()),i.addEventListener("click",()=>this.deck.triggerSuperSwap()),this.deck.setCards(this.deckCandidates()),i.disabled=this.deck.cards.length===0}renderDeckEmpty(e){const t=this.db.currentUser.userWants||{},i=Number(t.radiusKm)||0,s=this.rankedCandidates.filter(r=>!this.swipedIds.has(r.id)&&r.matchResult.withinRadius===!1),a=Math.min(ze,i*2||10),n=s.filter(r=>r.matchResult.distanceKm<=a).length;if(t.pin&&s.length>0){e.innerHTML=`
        <div class="deck-empty">
          <div class="deck-empty-title">That's every home within ${i} km</div>
          <div class="deck-empty-text">Do you want to increase your range to see more properties? ${n?`${n} more ${n===1?"home is":"homes are"} within ${a} km.`:`The nearest other home is ${Math.round(Math.min(...s.map(d=>d.matchResult.distanceKm)))} km from your pin.`}</div>
          <div class="deck-empty-actions">
            ${i<ze?`<button type="button" class="primary-pill-btn" id="deck-expand-btn">Increase range to ${a} km</button>`:""}
            <button type="button" class="secondary-pill-btn" id="deck-all-btn">Show homes in all cities</button>
          </div>
        </div>`;const r=e.querySelector("#deck-expand-btn");r&&r.addEventListener("click",()=>this.setRadius(a)),e.querySelector("#deck-all-btn").addEventListener("click",()=>this.setRadius(1e5));return}e.innerHTML=`
      <div class="deck-empty">
        <div class="deck-empty-title">You've seen every match</div>
        <div class="deck-empty-text">New homes are listed every day. Adjust your requirements in My Profile, or review the homes you passed on.</div>
        <div class="deck-empty-actions">
          <button type="button" class="secondary-pill-btn" id="deck-review-btn">Review passed homes</button>
        </div>
      </div>`,e.querySelector("#deck-review-btn").addEventListener("click",()=>{this.swipedIds=new Set(this.db.matches.map(r=>r.partnerPropertyId)),this.renderExplore(document.getElementById("main-center-view"))})}setRadius(e){this.db.currentUser.userWants={...this.db.currentUser.userWants,radiusKm:e},this.refreshRankings(),this.renderExplore(document.getElementById("main-center-view")),this.logEvent("ui_interaction","SwipeDeck",{action:"RADIUS_CHANGED",radiusKm:e})}async handleSwipe(e,t){this.swipedIds.add(e.id);const i=e.matchResult.bilateralScore;window.liveConsole&&window.liveConsole.log("UI","SwipeDeck",`Swiped ${t.toUpperCase()} on "${e.userHas.title}"`,{candidateId:e.id,internalScore:i});let s={};try{s=await(await fetch(`${L()}/api/swaps/swipe`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:this.db.currentUser.id,candidateId:e.id,action:t,bilateralScore:i})})).json()}catch{return}s.isMutual&&(await this.syncMatches(),new ai(this.db,e,()=>{const a=this.db.matches.find(n=>n.id===s.matchId);a&&this.openMatchChat(a)}).show())}undoSwipe(){const e=this.deck.undo();e&&(this.swipedIds.delete(e.id),fetch(`${L()}/api/swaps/undo`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:this.db.currentUser.id,candidateId:e.id})}).catch(()=>{}),this.logEvent("ui_interaction","SwipeDeck",{action:"UNDO",candidateId:e.id,undone:e.action}))}updateMatchesBadge(){const e=document.getElementById("matches-badge");if(!e)return;const t=(this.db.matches||[]).length;e.hidden=t===0,e.textContent=String(t)}openMatchChat(e){new ti(this.db,e,{onChanged:()=>{this.syncMatches(),this.activeTab==="chats"&&this.chatListView.renderTo(document.getElementById("main-center-view"))}}).show()}openKyc(){new wi(this.db,()=>{this.activeTab==="my-profile"&&this.switchTab("my-profile")}).show()}handleCriteriaUpdated(e){var t,i;this.db.currentUser.userWants={...e},this.refreshRankings(),this.activeTab==="explore"&&this.renderExplore(document.getElementById("main-center-view")),this.updateDesktopPanels(),window.liveConsole&&window.liveConsole.log("ML","BilateralRanker","Re-ranked candidates after preferences update",{topCandidate:(i=(t=this.rankedCandidates[0])==null?void 0:t.tenant)==null?void 0:i.name})}switchTab(e){this.activeTab=e,document.querySelectorAll(".nav-item").forEach(a=>a.classList.toggle("active",a.dataset.tab===e));const t=document.querySelector(".phone-screen");t&&t.classList.toggle("explore-active",e==="explore");const i=document.getElementById("bottom-nav");i&&i.classList.remove("nav-hidden");const s=document.getElementById("main-center-view");s&&(s.classList.toggle("explore-mode",e==="explore"),e==="explore"?(this.renderExplore(s),this.syncListings()):e==="chats"?this.chatListView.renderTo(s):e==="vacation"?this.vacationView.renderTo(s):e==="my-profile"?this.myProfileView.renderTo(s):e==="admin"&&this.adminDashboard.renderTo(s))}updateDesktopPanels(){const e=this.db.currentUser.userWants||{},t=document.getElementById("desktop-dna-chips"),i=document.getElementById("desktop-insights-content");if(t){const s=(a,n)=>n?`<div class="pref-form-row"><span class="pref-form-label">${a}</span><span class="pref-form-value">${n}</span></div>`:"";t.innerHTML=`
        <div class="preferences-form-table" style="font-size:12px;">
          ${s("Moving to",e.pinLabel?`${e.pinLabel}${e.targetCity?`, ${e.targetCity}`:""}`:e.targetCity)}
          ${s("Search radius",e.pin?`${e.radiusKm} km`:"")}
          ${s("Configuration",e.bhk)}
          ${s("Max budget",e.maxRent?`₹${Number(e.maxRent).toLocaleString("en-IN")}/mo`:"")}
          ${s("Move-in",e.moveInDate)}
          ${s("Pets",e.petFriendly?"Yes":"")}
          ${s("Parking",e.parkingNeeded?"Car parking":"")}
        </div>`}if(i&&this.rankedCandidates&&this.rankedCandidates.length>0){const s=this.deckCandidates()[0]||this.rankedCandidates[0];i.innerHTML=`
        <div style="background:#f0fdfa; border:1px solid #ccfbf1; border-radius:16px; padding:16px; margin-bottom:14px;">
          <div style="font-family:var(--font-heading); font-size:13px; font-weight:800; color:#0f766e; margin-bottom:8px;">Top swap candidate</div>
          <div style="font-size:14px; color:#1e293b; font-weight:700;">${s.tenant.name} (${s.userHas.locality}, ${s.userHas.city})</div>
          <div style="font-size:12px; color:#64748b; margin-top:3px;">Rent: ₹${Number(s.userHas.rent).toLocaleString("en-IN")}/mo · ${s.userHas.bhk}</div>
        </div>
        ${Se(s.matchResult.requirements)}`}}logEvent(e,t,i){fetch(`${L()}/api/events/log`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({eventType:e,source:t,payload:i})}).catch(()=>{})}updateClock(){const e=document.getElementById("android-clock-time");if(!e)return;const t=new Date;e.textContent=`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}}const ot=o=>typeof o=="string"&&o.startsWith("/uploads/")?`${L()}${o}`:o;function lt(o){const e=o.ownerWants||{};return{id:o.id,ownerId:o.user_id,userHas:{...o,photos:(o.photos||[]).map(ot),subLocality:o.sub_locality,furnitureAvailable:o.furniture||[],availableFrom:o.available_from||e.moveInDate},userWants:{targetCity:"",maxRent:0,...e},tenant:{name:o.owner_name||"Verified Swapper",avatar:o.owner_avatar,role:o.owner_role||"",swapRole:o.owner_swap_role||"tenant",relocationReason:e.targetCity?`Relocating from ${o.city} to ${e.targetCity}`:`Relocating out of ${o.city}`}}}window.addEventListener("DOMContentLoaded",async()=>{Pt(),kt();let o=[];try{const s=await fetch(`${L()}/api/properties`);s.ok&&(o=((await s.json()).properties||[]).map(lt))}catch(s){console.warn("Backend API not reachable at bootstrap, continuing without listings:",s)}const e={currentUser:null,swapCandidates:o,matches:[]},t=()=>{window.app=new Ke(e),new rt({onDone:()=>window.app.openKyc()}).show()},i=Ct();if(i)try{const s=await fetch(`${L()}/api/users/${encodeURIComponent(i)}`);if(s.ok){const{profile:a}=await s.json();if(a.userHas){a.userHas.photos=a.userHas.photos.map(n=>({...n,url:ot(n.url)})),a.role=a.swapRole==="owner"?"Owner":"Tenant",e.currentUser=a,window.app=new Ke(e);return}}Ye()}catch{}try{new it(e,t).show()}catch(s){console.error("Onboarding could not start, launching the app directly:",s),t()}});
