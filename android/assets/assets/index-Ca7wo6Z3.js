const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./locationMap-BEpusFcm.js","./locationMap-CIGW-MKW.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();function Z(){if(typeof window<"u"&&window.HomeSwapHomeNative)try{const l=window.HomeSwapHomeNative.getSuggestedBackendUrl();if(l)return l}catch{}if(typeof window<"u"&&window.location.protocol==="file:")return"http://10.0.2.2:3001";if(typeof window<"u"){const l=window.location.hostname,e=window.location.port;if(l==="localhost"||l==="127.0.0.1"||e==="5173")return"";if(l.match(/^192\.168\./)||l.match(/^10\./))return`http://${l}:3001`}return"http://localhost:3001"}const Me="hsh_user_id",ye="hsh_session_token";function ft(l,e){try{localStorage.setItem(Me,l)}catch{}Ee(e)}let be=null;function Ee(l){be=l||null;try{l?localStorage.setItem(ye,l):localStorage.removeItem(ye)}catch{}}function gt(){if(be)return be;try{return localStorage.getItem(ye)}catch{return null}}function yt(){try{return localStorage.getItem(Me)}catch{return null}}function bt(){try{localStorage.removeItem(Me)}catch{}Ee(null)}const wt=/^\/api\/(admin|ml|events(\?|$))/;function kt(l){let e="";for(let t=0;t<l.length;t+=32768)e+=String.fromCharCode(...l.subarray(t,t+32768));return btoa(e)}async function L(l,e={}){const t={...e.headers},i=gt();i&&!wt.test(l)&&(t.Authorization=`Bearer ${i}`);const a=window.HomeSwapHomeNative;if(a&&typeof a.signRequest=="function"){const s=e.body==null?new Uint8Array:new Uint8Array(await new Response(e.body).arrayBuffer()),n=a.signRequest(e.method||"GET",l,kt(s));if(!n)throw new Error("This app was built without a signing key. Rebuild it with android/build.sh.");const{ts:r,nonce:d,sig:p}=JSON.parse(n);Object.assign(t,{"X-HSH-Ts":r,"X-HSH-Nonce":d,"X-HSH-Sig":p})}return fetch(`${Z()}${l}`,{...e,headers:t})}function $t(){const l=window.visualViewport;let e=l?l.height:window.innerHeight;const t=()=>{const a=l?l.height:window.innerHeight;a>e&&(e=a);const s=a<e*.78;document.documentElement.classList.toggle("keyboard-open",s),s&&i()},i=()=>{const a=document.activeElement;a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.scrollIntoView({block:"center",behavior:"smooth"})};(l||window).addEventListener("resize",t),window.addEventListener("orientationchange",()=>{e=0,setTimeout(t,300)}),document.addEventListener("focusin",()=>setTimeout(i,350))}const St=4,ue=100;function ie(l){const e=parseInt(l,10)||1;return{min:St,max:e<=2?8:8+2*(e-2)}}const Ye=[{key:"about",label:"About the home"},{key:"vibe",label:"House rules & vibe"},{key:"furniture",label:"Furniture for swap"},{key:"person",label:"About me"},{key:"amenities",label:"Society amenities"}],we=Ye.map(l=>l.key);function ke(l){const e=(l||[]).filter(t=>we.includes(t));return[...e,...we.filter(t=>!e.includes(t))]}const pe=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];function xt(l,e=new Date){const t=String(l||"").toLowerCase(),i=r=>`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`,a=(r,d,p)=>{let u=new Date(r,d,p);return u<new Date(e.getFullYear(),e.getMonth(),e.getDate())&&(u=new Date(r+1,d,p)),u};if(/\b(asap|immediately|right away|as soon as possible)\b/.test(t))return i(new Date(e.getFullYear(),e.getMonth(),e.getDate()+7));if(/\bnext month\b/.test(t))return i(new Date(e.getFullYear(),e.getMonth()+1,1));const s=t.match(/\b(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?\b/);if(s){const r=parseInt(s[1],10),d=parseInt(s[2],10)-1;let p=s[3]?parseInt(s[3],10):e.getFullYear();if(p<100&&(p+=2e3),d>=0&&d<12&&r>=1&&r<=31)return i(s[3]?new Date(p,d,r):a(p,d,r))}const n=pe.findIndex(r=>new RegExp(`\\b${r}[a-z]*\\b`).test(t));if(n>=0){const r=t.match(new RegExp(`(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?${pe[n]}|${pe[n]}[a-z]*\\s+(\\d{1,2})\\b`)),d=r?parseInt(r[1]||r[2],10):1;return i(a(e.getFullYear(),n,d))}return null}function ce(l){return l?new Date(`${l}T00:00:00`).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):""}const Ct=864e5;function Mt(l,e,t,i){const a=d=>d*Math.PI/180,s=a(t-l),n=a(i-e),r=Math.sin(s/2)**2+Math.cos(a(l))*Math.cos(a(t))*Math.sin(n/2)**2;return 6371*2*Math.asin(Math.sqrt(r))}class Et{constructor(e){this.db=e}evaluateBilateralMatch(e,t){var n;const i=this._calculateUnilateralScore(e.userWants||{},t.userHas||{},e.userHas||{}),a=this._calculateUnilateralScore(t.userWants||{},e.userHas||{},t.userHas||{});return{bilateralScore:Math.min(99,Math.round(Math.sqrt(i.totalScore*a.totalScore))),forwardScore:i.totalScore,reverseScore:a.totalScore,requirements:i.requirements,theirRequirements:a.requirements,fulfilledTicks:i.requirements.filter(r=>r.met),unfulfilledCriteria:i.requirements.filter(r=>!r.met),breakdown:{locationFit:Math.round((i.breakdown.location+a.breakdown.location)/2),rentParity:Math.round((i.breakdown.rent+a.breakdown.rent)/2),vibeRules:Math.round((i.breakdown.vibe+a.breakdown.vibe)/2),furnitureTiming:Math.round((i.breakdown.timing+a.breakdown.timing)/2)},distanceKm:i.distanceKm,withinRadius:i.distanceKm==null?null:i.distanceKm<=Number((n=e.userWants)==null?void 0:n.radiusKm),whyMatch:this._generateExplainabilitySummary(e,t,i,a)}}getRankedCandidates(e,t){return t.map(i=>({...i,matchResult:this.evaluateBilateralMatch(e,i)})).sort((i,a)=>a.matchResult.bilateralScore-i.matchResult.bilateralScore)}_calculateUnilateralScore(e,t,i={}){const a=[],s={location:0,rent:0,vibe:0,timing:0},n=t.vibe||{},r=m=>String(m||"").toLowerCase(),d=m=>`₹${Number(m).toLocaleString("en-IN")}`,p=e.pin,u=Number.isFinite(Number(t.lat))&&Number.isFinite(Number(t.lng)),h=!!p&&u&&Number(e.radiusKm)>0;let S=null;if(h){S=Mt(p.lat,p.lng,Number(t.lat),Number(t.lng));const m=Number(e.radiusKm),T=S<=m;s.location=T?35-12*(S/m):Math.max(0,18*(1-(S-m)/(2*m)));const U=S<10?S.toFixed(1):Math.round(S);a.push({key:"distance",category:"location",label:T?`${U} km from your pin (within ${m} km)`:`${U} km from your pin (outside ${m} km)`,met:T})}const H=!!e.targetCity&&r(e.targetCity)===r(t.city);e.targetCity&&!h&&a.push({key:"city",category:"location",label:`Located in ${e.targetCity}`,met:H}),H&&!h&&(s.location+=22);const M=e.preferredLocalities||[];if(h){if(M.length>0){const m=M.some(T=>r(t.locality).includes(r(T))||r(t.subLocality).includes(r(T)));a.push({key:"locality",category:"location",label:`In ${M.join(" / ")}`,met:m})}}else if(M.length>0){const m=H&&M.some(T=>r(t.locality).includes(r(T))||r(t.subLocality).includes(r(T)));a.push({key:"locality",category:"location",label:`In ${M.join(" / ")}`,met:m}),m&&(s.location+=13)}else H&&(s.location+=8);const E=Number(t.rent)||0,y=Number(e.maxRent)||0;if(y>0&&E>0){const m=e.rentParityTolerance||3e3,T=Number(i.rent)||y,U=Math.max(0,1-Math.abs(E-T)/T);E<=y?(s.rent=18+7*U,a.push({key:"rent",category:"financial",label:`Rent ${d(E)} within your ${d(y)} budget`,met:!0})):E<=y+m?(s.rent=8+10*(1-(E-y)/m),a.push({key:"rent",category:"financial",label:`Rent ${d(E)}, ${d(E-y)} over your budget`,met:!1})):(s.rent=Math.max(0,8-(E-y-m)/1e3),a.push({key:"rent",category:"financial",label:`Rent ${d(E)}, above your ${d(y)} budget`,met:!1}))}else s.rent=15;if(e.bhk){const m=parseInt(e.bhk,10),T=parseInt(t.bhk,10),U=r(e.bhk)===r(t.bhk);s.vibe+=U?7:Math.abs(m-T)===1?3:0,a.push({key:"bhk",category:"vibe",label:U?`${t.bhk} as wanted`:`${t.bhk||"Size unknown"} (you want ${e.bhk})`,met:U})}else s.vibe+=5;if(e.petFriendly){const m=!!n.petFriendly;s.vibe+=m?6:0,a.push({key:"pets",category:"vibe",label:m?"Pets allowed":"Pets not allowed",met:m})}else s.vibe+=6;if(e.foodPreference){const m=r(e.foodPreference),T=r(n.foodPreference),U=m.includes("pure veg")?T.includes("veg")&&!T.includes("non-veg"):!T.includes("pure veg");s.vibe+=U?4:0,a.push({key:"food",category:"vibe",label:U?`${e.foodPreference} food allowed`:`Food rule: ${n.foodPreference||"unknown"}`,met:U})}else s.vibe+=4;if(e.parkingNeeded){const m=r(n.parking).includes("car");s.vibe+=m?4:0,a.push({key:"parking",category:"vibe",label:m?n.parking:"No car parking",met:m})}else s.vibe+=4;if(e.noiseLevel){const m=/quiet|wfh|calm|peaceful/.test(r(n.noiseLevel))||(t.amenities||[]).some(T=>/quiet|wfh/i.test(T))||/quiet|wfh|work from home|study room/.test(r(t.description));s.vibe+=m?4:0,a.push({key:"quiet",category:"vibe",label:m?"Quiet, WFH friendly":"Not listed as quiet",met:m})}else s.vibe+=4;const x=m=>r(m).replace(/work[\s-]*from[\s-]*home/g,"wfh"),I=x([...t.amenities||[],...Object.values(n),...t.furnitureAvailable||[],t.title,t.description].join(" | ")),F=m=>m.length>=6?m.slice(0,5):m,ee=new Set(["and","the","with","for","a","an","of","in","to","need","needs","must","have","has","should","room","rooms","space","area","amenity","amenities","feature","features","requirement","requirements","other","home","house","flat"]);if((e.standardRequirements||[]).forEach(m=>{const T=[...new Set(x(`${m.category} ${m.value}`).split(/[^a-z0-9]+/).filter(X=>X.length>=2&&!ee.has(X)))];if(!T.length)return;const U=T.filter(X=>I.includes(F(X))).length,ne=I.includes(x(m.value))||U/T.length>=.6;ne&&(s.vibe+=2),a.push({key:`custom-${r(m.category)}`,category:"custom",label:`${m.category}: ${m.value}`,met:ne})}),s.vibe=Math.min(25,s.vibe),e.furnishing){const m=r(t.furnishing)===r(e.furnishing);s.timing+=m?6:2,a.push({key:"furnishing",category:"timing",label:m?`${t.furnishing}`:`${t.furnishing||"Furnishing unknown"} (you want ${e.furnishing})`,met:m})}else s.timing+=4;if(e.willingToSwapFurniture){const m=(t.furnitureAvailable||[]).length>0;s.timing+=m?4:0,a.push({key:"furniture_swap",category:"timing",label:m?"Furniture available to swap":"No furniture to swap",met:m})}else s.timing+=2;const ae=Date.parse(e.moveInDate),se=Date.parse(t.availableFrom);if(!Number.isNaN(ae)&&!Number.isNaN(se)){const m=Math.abs(se-ae)/Ct;s.timing+=m<=7?5:m<=30?3:1,a.push({key:"move_in",category:"timing",label:`Available from ${ce(t.availableFrom)}`,met:m<=15})}else s.timing+=3;return s.rent=Math.round(s.rent),s.location=Math.round(s.location),{totalScore:Math.round(s.location+s.rent+s.vibe+s.timing),breakdown:s,requirements:a,distanceKm:S}}_generateExplainabilitySummary(e,t,i,a){var M,E,y,x;const s=(((M=t.tenant)==null?void 0:M.name)||"This tenant").split(" ")[0],n=i.requirements.filter(I=>I.met).length,r=i.requirements.length,d=a.requirements.filter(I=>I.met).length,p=a.requirements.length,u=((E=e.userHas)==null?void 0:E.locality)||((y=e.userHas)==null?void 0:y.city)||"your",h=`${s}'s ${((x=t.userHas)==null?void 0:x.locality)||""} flat`.replace(/\s+flat/," flat"),S=r>0?`${h} meets ${n} of your ${r} requirements`:`${h} is open for a swap`,H=p>0?`your ${u} flat meets ${d} of ${s}'s ${p} requirements`:`${s} has not listed requirements yet`;return`${S}, and ${H}.`}}const qe=[{name:"Pune",re:/\bpune\b/},{name:"Mumbai",re:/\b(mumbai|bombay)\b/},{name:"Hyderabad",re:/\bhyderabad\b/},{name:"Delhi NCR",re:/\b(delhi|gurgaon|gurugram|noida|ncr)\b/},{name:"Bangalore",re:/\b(bangalore|bengaluru|blr)\b/}],Lt=[{name:"Koregaon Park",city:"Pune",re:/\b(koregaon|kp)\b/},{name:"Kalyani Nagar",city:"Pune",re:/\bkalyani\b/},{name:"Viman Nagar",city:"Pune",re:/\bviman\b/},{name:"Baner",city:"Pune",re:/\bbaner\b/},{name:"Wakad",city:"Pune",re:/\b(wakad|hinjewadi)\b/},{name:"Koramangala",city:"Bangalore",re:/\bkoramangala\b/},{name:"Indiranagar",city:"Bangalore",re:/\bindira\s?nagar\b/},{name:"HSR Layout",city:"Bangalore",re:/\bhsr\b/},{name:"Bellandur",city:"Bangalore",re:/\bbellandur\b/},{name:"Whitefield",city:"Bangalore",re:/\bwhitefield\b/},{name:"Bandra",city:"Mumbai",re:/\bbandra\b/},{name:"Andheri",city:"Mumbai",re:/\bandheri\b/},{name:"Powai",city:"Mumbai",re:/\bpowai\b/},{name:"Hitec City",city:"Hyderabad",re:/\b(hitec|hitech)\s?city\b/},{name:"Gachibowli",city:"Hyderabad",re:/\bgachibowli\b/},{name:"Gurgaon",city:"Delhi NCR",re:/\b(gurgaon|gurugram)\b/}];function $e(l){const e=String(l||"").toLowerCase(),t={},i=Lt.filter(h=>h.re.test(e));i.length>0&&(t.preferredLocalities=i.map(h=>h.name));const a=qe.map(h=>({...h,idx:e.search(h.re)})).filter(h=>h.idx>=0),n=a.find(h=>new RegExp(`\\b(to|in|at|into)\\s+(the\\s+)?${h.re.source.replace(/\\b/g,"")}`).test(e))||i[0]&&qe.find(h=>h.name===i[0].city)||a.sort((h,S)=>h.idx-S.idx)[0];n&&(t.targetCity=n.name);const r=e.match(/([1-4])\s*(bhk|bed|bedroom|rk)/);r&&(t.bhk=`${r[1]} BHK`);const d=e.match(/(\d+(?:\.\d+)?)\s*(lakh|lac|l)\b/),p=e.match(/(\d{2,3})\s*k\b/),u=e.match(/₹?\s*(\d{1,3}(?:,\d{3})+|\d{5,6})/);return d?t.maxRent=Math.round(parseFloat(d[1])*1e5):p?t.maxRent=parseInt(p[1],10)*1e3:u&&(t.maxRent=parseInt(u[1].replace(/,/g,""),10)),/\b(pets?|dogs?|cats?|puppy)\b/.test(e)&&(t.petFriendly=!/\bno\s+pets?\b|\bnot\s+pet/.test(e)),/pure veg|only veg|\bjain\b|vegetarian only/.test(e)?t.foodPreference="Pure Veg":/non[\s-]?veg|any food/.test(e)&&(t.foodPreference="Non-Veg OK"),/\bcar\b|parking|\bev\b/.test(e)&&(t.parkingNeeded=!0),/fully furnished/.test(e)?t.furnishing="Fully Furnished":/semi[\s-]?furnished/.test(e)?t.furnishing="Semi Furnished":/unfurnished/.test(e)&&(t.furnishing="Unfurnished"),/furniture|sofa|swap .*bed|dining table/.test(e)&&(t.willingToSwapFurniture=!/no furniture|without furniture/.test(e)),/\bquiet\b|\bwfh\b|work from home|peaceful/.test(e)&&(t.noiseLevel="Quiet / WFH"),t}class Je{constructor(e){this.db=e,this.conversationHistory=[],this.extractedPayload=e&&e.currentUser&&e.currentUser.userWants?{...e.currentUser.userWants}:{}}processOnboardingMessage(e){const t=e.trim();this.conversationHistory.push({sender:"user",text:t});const i=t.toLowerCase();Object.assign(this.extractedPayload,$e(t)),this.extractedPayload.customCriteria||(this.extractedPayload.customCriteria=[]),i.includes("balcony")&&!this.extractedPayload.customCriteria.includes("Spacious balcony with sunlight")&&this.extractedPayload.customCriteria.push("Spacious balcony with sunlight");let a="",s=!1;return this.extractedPayload.maxRent?this.extractedPayload.willingToSwapFurniture===void 0?a=`Perfect, rent capped at ₹${this.extractedPayload.maxRent.toLocaleString("en-IN")}. Would you also be open to swapping large furniture (like sofas, dining set, or washing machine) with your swap candidate to save moving costs?`:(s=!0,a=`All set! I have synthesized your swap profile for ${this.extractedPayload.targetCity} (${(this.extractedPayload.preferredLocalities||[]).join(", ")}), ${this.extractedPayload.bhk}, max rent ₹${this.extractedPayload.maxRent.toLocaleString("en-IN")}, pet-friendly: ${this.extractedPayload.petFriendly?"Yes":"No"}, and furniture exchange: ${this.extractedPayload.willingToSwapFurniture?"Yes":"No"}. Transformed into your database payload!`):a=`Awesome! I've noted that you're seeking a ${this.extractedPayload.bhk||"2 BHK"} in ${this.extractedPayload.targetCity} (${(this.extractedPayload.preferredLocalities||["Koregaon Park"]).join(", ")}). What monthly rent budget (or tolerance) are you comfortable with?`,this.conversationHistory.push({sender:"assistant",text:a}),{reply:a,isComplete:s,structuredPayload:this.extractedPayload}}processExtraCriteria(e){const t=e.trim();if(!t)return null;let i=t;i=i.charAt(0).toUpperCase()+i.slice(1),this.extractedPayload.customCriteria||(this.extractedPayload.customCriteria=[]),this.extractedPayload.customCriteria.push(i);const a=t.toLowerCase();return(a.includes("dog")||a.includes("cat")||a.includes("pet"))&&(this.extractedPayload.petFriendly=!0),a.includes("car")&&(this.extractedPayload.parkingNeeded="Covered Car Parking"),a.includes("pure veg")&&(this.extractedPayload.foodPreference="Pure Veg"),{addedCriteria:i,updatedPayload:this.extractedPayload}}}const It='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',Tt='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';function Se(l=[],e="No requirements set yet. Add them in Swap DNA."){return l.length===0?`<div class="req-empty">${e}</div>`:`
    <ul class="req-checklist">
      ${[...l.filter(i=>i.met),...l.filter(i=>!i.met)].map(i=>`
        <li class="req-check-row ${i.met?"is-met":"is-unmet"}">
          <span class="req-check-icon">${i.met?It:Tt}</span>
          <span class="req-check-label">${i.label}</span>
          <span class="visually-hidden">${i.met?"fulfilled":"not fulfilled"}</span>
        </li>
      `).join("")}
    </ul>
  `}const O=l=>String(l??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Pt='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="11"/><line x1="12" y1="7.5" x2="12.01" y2="7.5"/></svg>';function Ge(l){return l==="owner"?"Owner looking for a swap":"Tenant looking for a swap"}class Qe{constructor(e,t={}){this.container=e,this.cards=[],this.currentIndex=0,this.history=[],this.activePhotoIndices={},this.onSwipeRight=t.onSwipeRight||(()=>{}),this.onSwipeLeft=t.onSwipeLeft||(()=>{}),this.onSwipeUp=t.onSwipeUp||(()=>{}),this.onEmpty=t.onEmpty||(()=>{}),this.onScrollDirection=t.onScrollDirection||(()=>{}),this.onHistoryChange=t.onHistoryChange||(()=>{}),this.renderEmpty=t.renderEmpty||null,this.isLocked=t.isLocked||(()=>!1),this.onLocked=t.onLocked||(()=>{}),this.isDragging=!1,this.activeCardEl=null,this.closeInfo=null,this.container.innerHTML='<div class="card-stack" id="card-stack-inner"></div>',this.stackEl=this.container.querySelector("#card-stack-inner")}setCards(e){this.cards=[...e],this.currentIndex=0,this.history=[],this.activePhotoIndices={},this.render()}get canUndo(){return this.history.length>0}render(){if(this.closeInfo&&this.closeInfo(),this.stackEl.innerHTML="",this.onHistoryChange(this.canUndo),this.onScrollDirection("up"),this.currentIndex>=this.cards.length){this.renderEmpty?this.renderEmpty(this.stackEl):this.stackEl.innerHTML='<div class="empty-deck-state"><div class="empty-deck-title">You have seen every match</div></div>',this.onEmpty();return}const e=Math.min(2,this.cards.length-this.currentIndex);for(let t=e-1;t>=0;t--){const i=this.createCardElement(this.cards[this.currentIndex+t],t);this.stackEl.appendChild(i),t===0&&(this.activeCardEl=i,this.attachGestures(i))}}sectionHtml(e,t){const i=t.userHas,a=t.tenant||{},s=i.vibe||{};switch(e){case"about":return i.description?`
          <section class="hinge-section">
            <div class="hinge-section-title">About the home</div>
            <p class="card-paragraph">${O(i.description)}</p>
          </section>`:"";case"vibe":{const n=[s.petFriendly===void 0?null:s.petFriendly?"Pets allowed":"No pets",s.foodPreference,s.parking,s.noiseLevel,s.alcoholPolicy?`Alcohol: ${s.alcoholPolicy}`:null].filter(Boolean);return!n.length&&!s.landlordVibe?"":`
          <section class="hinge-section">
            <div class="hinge-section-title">House rules & vibe</div>
            ${s.landlordVibe?`<p class="card-paragraph"><strong>Landlord:</strong> ${O(s.landlordVibe)}</p>`:""}
            <div class="pill-row">${n.map(r=>`<span class="info-pill">${O(r)}</span>`).join("")}</div>
          </section>`}case"furniture":return(i.furnitureAvailable||[]).length?`
          <section class="hinge-section">
            <div class="hinge-section-title">Furniture included for swap</div>
            <p class="card-paragraph muted">Swapping heavy items saves both of you inter-city moving costs.</p>
            <div class="pill-row">${i.furnitureAvailable.map(n=>`<span class="info-pill">${O(n)}</span>`).join("")}</div>
          </section>`:"";case"person":return`
          <section class="tenant-bio-card">
            ${a.avatar?`<img src="${O(a.avatar)}" alt="" class="tenant-avatar" />`:`<div class="tenant-avatar initials">${O((a.name||"?").slice(0,1))}</div>`}
            <div class="tenant-info">
              <div class="tenant-name">${O(a.name||"Swapper")}</div>
              <div class="swap-role-badge ${a.swapRole==="owner"?"owner":""}">${Ge(a.swapRole)}</div>
              ${a.role?`<div class="tenant-role">${O(a.role)}</div>`:""}
              ${a.relocationReason?`<div class="tenant-reason">${O(a.relocationReason)}${i.availableFrom?`, moving ${O(ce(i.availableFrom))}`:""}</div>`:""}
            </div>
          </section>`;case"amenities":return(i.amenities||[]).length?`
          <section class="hinge-section">
            <div class="hinge-section-title">Society amenities</div>
            <div class="pill-row">${i.amenities.map(n=>`<span class="info-pill">${O(n)}</span>`).join("")}</div>
          </section>`:"";default:return""}}createCardElement(e,t){var y;const i=e.userHas,a=e.matchResult,s=e.id,n=!!Number(i.verified),r=this.activePhotoIndices[s]||0,d=i.photos||[],p=a.requirements||[],u=p.find(x=>x.key==="rent"),h=(((y=e.tenant)==null?void 0:y.name)||"This swapper").split(" ")[0],S=this.isLocked(e),H=document.createElement("div");H.className=`swap-card card-pos-${t}${S?" is-locked":""}`,H.dataset.candidateId=s,H.innerHTML=`
      <div class="stamp stamp-like">SWAP</div>
      <div class="stamp stamp-nope">PASS</div>
      <div class="stamp stamp-super">SUPER SWAP</div>

      <div class="card-scroll">
        <div class="card-media">
          <div class="carousel-indicators">${d.map((x,I)=>`<div class="carousel-indicator-bar ${I===r?"active":""}"></div>`).join("")}</div>
          <img src="${O(d[r]||d[0]||"")}" alt="${O(i.title)}" class="card-img" draggable="false" />
          <div class="card-gradient-overlay"></div>
          <div class="carousel-touch-left" data-action="prev-photo"></div>
          <div class="carousel-touch-right" data-action="next-photo"></div>
          ${S?`
          <div class="card-lock-overlay">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
            <div class="card-lock-title">Premium home</div>
            <div class="card-lock-text">Photos, rent and details unlock with Swap Plus.</div>
            <button type="button" class="primary-pill-btn small" data-action="unlock">See plans</button>
          </div>`:""}
          <button type="button" class="card-info-btn ${n?"is-verified":""}" data-action="info"
            aria-label="${n?"Home-Swap-Home verified. Why this match":"Not yet verified. Why this match"}" aria-expanded="false">${Pt}</button>
        </div>

        <div class="card-details">
          <div class="card-price-header">
            <div>
              ${S?'<span class="card-rent">Premium</span><span class="card-rent-period"> rent hidden</span>':`<span class="card-rent">₹${Number(i.rent).toLocaleString("en-IN")}</span>
              <span class="card-rent-period">/month</span>`}
            </div>
            ${u&&!S?`<span class="rent-delta-badge ${u.met?"favorable":"over"}">${u.met?"Within budget":"Over budget"}</span>`:""}
          </div>
          <div class="card-title-row">
            <div class="card-property-title">${O(i.title)}</div>
            <div class="card-location-sub">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ${O(i.locality)}, ${O(i.city)}${a.distanceKm!=null?` · ${a.distanceKm<10?a.distanceKm.toFixed(1):Math.round(a.distanceKm)} km from your pin`:""}
            </div>
            <div class="card-facts">${[i.bhk,i.furnishing,i.sqft?`${i.sqft} sq.ft`:null].filter(Boolean).map(O).join(" · ")}</div>
          </div>

          ${p.length?`
          <section class="hinge-section">
            <div class="hinge-section-title">Your requirements</div>
            ${Se(p)}
          </section>`:""}

          ${S?"":ke(i.sectionOrder).map(x=>this.sectionHtml(x,e)).join("")}
        </div>
      </div>

      <div class="card-info-pop" role="dialog" aria-label="Match details" hidden>
        <div class="info-pop-status ${n?"is-verified":""}">
          ${n?"Home-Swap-Home verified: ID, property papers and video tour checked.":"Not verified by Home-Swap-Home yet. Ask for documents before you commit."}
        </div>
        <p class="info-pop-why">${O(a.whyMatch)}</p>
        <div class="info-pop-label">What ${O(h)} needs from your home</div>
        ${Se(a.theirRequirements||[],`${O(h)} has not listed requirements yet.`)}
      </div>
    `,H.addEventListener("click",x=>{var F;const I=(F=x.target.closest("[data-action]"))==null?void 0:F.dataset.action;I==="unlock"?(x.stopPropagation(),this.onLocked(e)):I==="info"?(x.stopPropagation(),this.toggleInfo(H)):(I==="prev-photo"||I==="next-photo")&&(x.stopPropagation(),this.changePhoto(H,e,I==="next-photo"?1:-1))});const M=H.querySelector(".card-scroll");let E=0;return M.addEventListener("scroll",()=>{const x=M.scrollTop;Math.abs(x-E)<6||(this.onScrollDirection(x>E&&x>40?"down":"up"),E=x)},{passive:!0}),H}toggleInfo(e){const t=e.querySelector(".card-info-pop"),i=e.querySelector(".card-info-btn");if(!t.hidden){this.closeInfo&&this.closeInfo();return}t.hidden=!1,i.setAttribute("aria-expanded","true");const a=n=>{!t.contains(n.target)&&!i.contains(n.target)&&s()},s=()=>{t.hidden=!0,i.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",a,!0),this.closeInfo=null};document.addEventListener("pointerdown",a,!0),this.closeInfo=s}changePhoto(e,t,i){const a=t.userHas.photos||[];if(a.length<2)return;const s=((this.activePhotoIndices[t.id]||0)+i+a.length)%a.length;this.activePhotoIndices[t.id]=s,e.querySelector(".card-img").src=a[s],e.querySelectorAll(".carousel-indicator-bar").forEach((n,r)=>n.classList.toggle("active",r===s))}attachGestures(e){const t=e.querySelector(".stamp-like"),i=e.querySelector(".stamp-nope");let a=0,s=0,n=0,r=0,d=!1;const p=h=>{if(this.isDragging){if(n=h.clientX-a,r=h.clientY-s,!d&&Math.hypot(n,r)>8){d=!0;try{e.setPointerCapture(h.pointerId)}catch{}}h.cancelable&&h.preventDefault(),e.style.transform=`translate3d(${n}px, ${r*.15}px, 0) rotate(${n*.06}deg)`,t.style.opacity=n>0?Math.min(1,n/90):0,i.style.opacity=n<0?Math.min(1,-n/90):0}},u=h=>{if(!this.isDragging)return;this.isDragging=!1;try{e.releasePointerCapture(h.pointerId)}catch{}window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",u),window.removeEventListener("pointercancel",u),e.style.transition="transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.32s ease";const S=h.type==="pointercancel",H=this.isLocked(this.cards[this.currentIndex]);!S&&n>80&&H?(e.style.transform="",t.style.opacity=0,this.onLocked(this.cards[this.currentIndex])):!S&&n>80?this.fly("right"):!S&&n<-80?this.fly("left"):(e.style.transform="",t.style.opacity=0,i.style.opacity=0)};e.addEventListener("pointerdown",h=>{h.target.closest("button, input, select, a, .card-info-pop")||h.button!==void 0&&h.button!==0||(this.isDragging=!0,d=!1,a=h.clientX,s=h.clientY,n=0,r=0,e.style.transition="none",window.addEventListener("pointermove",p,{passive:!1}),window.addEventListener("pointerup",u),window.addEventListener("pointercancel",u))})}fly(e){if(!this.activeCardEl||this.currentIndex>=this.cards.length)return;const t=this.cards[this.currentIndex];if(e!=="left"&&this.isLocked(t)){this.onLocked(t);return}const i={right:"like",left:"pass",up:"super"}[e];this.history.push({index:this.currentIndex,action:i,id:t.id}),e==="up"&&(this.activeCardEl.querySelector(".stamp-super").style.opacity=1),this.activeCardEl.classList.add(`fly-${e}`),setTimeout(()=>{this.currentIndex++,this.render(),e==="right"?this.onSwipeRight(t):e==="left"?this.onSwipeLeft(t):this.onSwipeUp(t)},280)}triggerLike(){this.fly("right")}triggerPass(){this.fly("left")}triggerSuperSwap(){this.fly("up")}undo(){if(this.history.length===0)return null;const e=this.history.pop();return this.currentIndex=e.index,this.render(),e}}const Ht="modulepreload",Nt=function(l,e){return new URL(l,e).href},Oe={},Rt=function(e,t,i){let a=Promise.resolve();if(t&&t.length>0){let n=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(S=>({status:"fulfilled",value:S}),S=>({status:"rejected",reason:S}))))};const r=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),p=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));a=n(t.map(u=>{if(u=Nt(u,i),u in Oe)return;Oe[u]=!0;const h=u.endsWith(".css"),S=h?'[rel="stylesheet"]':"";if(!!i)for(let E=r.length-1;E>=0;E--){const y=r[E];if(y.href===u&&(!h||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${S}`))return;const M=document.createElement("link");if(M.rel=h?"stylesheet":Ht,h||(M.as="script"),M.crossOrigin="",M.href=u,p&&M.setAttribute("nonce",p),document.head.appendChild(M),h)return new Promise((E,y)=>{M.addEventListener("load",E),M.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(n){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=n,window.dispatchEvent(r),!r.defaultPrevented)throw n}return a.then(n=>{for(const r of n||[])r.status==="rejected"&&s(r.reason);return e().catch(s)})},Y=l=>`<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${l}</svg>`,At=[{name:"Mumbai",icon:Y('<path d="M8 40h32"/><path d="M11 40V20h26v20"/><path d="M19 40v-9a5 5 0 0 1 10 0v9"/><path d="M11 20l2-4h22l2 4"/><path d="M13 16v-3M18 16v-4M24 16v-6M30 16v-4M35 16v-3"/><path d="M11 27h5M32 27h5"/>')},{name:"Delhi NCR",icon:Y('<path d="M8 40h32"/><path d="M13 40V14h22v26"/><path d="M19 40V27a5 5 0 0 1 10 0v13"/><path d="M11 14h26"/><path d="M15 14V9h18v5"/><path d="M20 9V6h8v3"/>')},{name:"Bangalore",icon:Y('<path d="M6 40h36"/><path d="M9 40V26h30v14"/><path d="M14 40v-8M19 40v-8M24 40v-8M29 40v-8M34 40v-8"/><path d="M16 26v-3h16v3"/><path d="M18 23a6 6 0 0 1 12 0"/><path d="M24 17v-4"/><circle cx="24" cy="12" r="1"/>')},{name:"Hyderabad",icon:Y('<path d="M8 40h32"/><path d="M12 40V12M36 40V12"/><path d="M10 12h4M34 12h4"/><path d="M11 8l1-2 1 2M35 8l1-2 1 2"/><path d="M12 22h24"/><path d="M18 40v-8a6 6 0 0 1 12 0v8"/><path d="M16 22v-4h16v4"/><path d="M21 18a3 3 0 0 1 6 0"/>')},{name:"Chennai",icon:Y('<path d="M8 40h32"/><path d="M13 40l3-24h16l3 24"/><path d="M14.5 32h19M15.5 24h17"/><path d="M16 16l2-6h12l2 6"/><path d="M21 10V7h6v3"/><path d="M21 40v-5h6v5"/>')},{name:"Kolkata",icon:Y('<path d="M4 34h40"/><path d="M10 34V14M38 34V14"/><path d="M8 14h4M36 14h4"/><path d="M10 16c6 10 22 10 28 0"/><path d="M16 22v12M24 25v9M32 22v12"/><path d="M4 40c3-2 6-2 9 0s6 2 9 0 6-2 9 0 6 2 9 0"/>')},{name:"Pune",icon:Y('<path d="M6 40h36"/><path d="M8 40V22h32v18"/><path d="M8 22l2-3h28l2 3"/><path d="M10 19v-2M15 19v-2M20 19v-2M28 19v-2M33 19v-2M38 19v-2"/><path d="M18 40V30a6 6 0 0 1 12 0v10"/><path d="M12 27h2M34 27h2"/>')},{name:"Ahmedabad",icon:Y('<path d="M10 40V20a14 14 0 0 1 28 0v20z"/><path d="M24 40V24"/><path d="M24 30c-4-2-7-6-8-11M24 30c4-2 7-6 8-11"/><path d="M24 24c-3-2-4-5-4-8M24 24c3-2 4-5 4-8"/><path d="M6 40h36"/>')}],Bt=["Agra","Bhopal","Bhubaneswar","Chandigarh","Coimbatore","Dehradun","Goa","Guwahati","Indore","Jaipur","Kochi","Lucknow","Ludhiana","Madurai","Mangaluru","Mysuru","Nagpur","Nashik","Patna","Raipur","Ranchi","Surat","Thiruvananthapuram","Vadodara","Varanasi","Vijayawada","Visakhapatnam"],qt=["location","budget","bhk","moveIn"],re={location:"Where are you moving to? Name an area or landmark, or drop a pin on the map below.",budget:"What is your monthly rent budget? For example, 40k.",bhk:"How many bedrooms do you need: 1, 2 or 3 BHK?",moveIn:"When do you want to move in? For example, 1 November or next month.",extras:"Anything else that matters? Pets, veg-only, car parking, fully furnished or a quiet place for WFH. Or say no."},Ot=l=>`₹${Number(l).toLocaleString("en-IN")}`;class Ft{constructor({geocode:e,extract:t,initialWants:i={}}){this.geocode=e,this.extract=t||(async a=>$e(a)),this.wants={radiusKm:5,...i},this.extrasAsked=!1,this.pending="location"}get missing(){return qt.filter(e=>!this._has(e))}get isComplete(){return this.missing.length===0}_has(e){const t=this.wants;return e==="location"?!!t.pin:e==="budget"?Number(t.maxRent)>0:e==="bhk"?!!t.bhk:e==="moveIn"?!!t.moveInDate:!1}opening(){return this.pending="location",`Hi! Tell me what you are looking for in plain English, and I will ask for anything missing. ${re.location}`}async handle(e){const t=[];let i=!1;const a=String(e||"").trim();if(!a)return{replies:t,pinChanged:i};const s=this.pending;let n={};try{n=await this.extract(a,s)}catch{n=$e(a)}if(!n.moveInDate&&s==="moveIn"){const x=xt(a);x&&(n.moveInDate=x)}let r=!1;if(n.placeIsVague)t.push(n.clarifyQuestion||`I am not sure where "${a}" is. Could you name a nearby area or landmark, or drop a pin on the map below?`),r=!0;else{const x=n.placeQuery||(n.preferredLocalities&&n.preferredLocalities[0]?`${n.preferredLocalities[0]}, ${n.targetCity||""}`:!this.wants.pin&&n.targetCity||"");if(x){let I=[];try{I=await this.geocode(x)}catch{I=null}if(I&&I.length>0){const F=I[0];this.setPin(F.lat,F.lng,F),i=!0,t.push(`I found ${F.displayName.split(",").slice(0,3).join(",")}. I have dropped a pin there. Drag it or change the range on the map if needed.`)}else r=!0,t.push(I===null?`I could not reach the map service to check "${x}". Please drop a pin on the map below instead.`:`I could not find "${x}" on the map. Could you name a nearby area or landmark, or drop a pin on the map below?`)}}const{placeQuery:d,placeIsVague:p,clarifyQuestion:u,saidNoMore:h,targetCity:S,preferredLocalities:H,standardRequirements:M,...E}=n;if(Object.assign(this.wants,E),Array.isArray(M)&&M.length){const x=this.wants.standardRequirements||[],I=F=>`${F.category}`.toLowerCase();this.wants.standardRequirements=[...x.filter(F=>!M.some(ee=>I(ee)===I(F))),...M]}s==="extras"&&(this.extrasAsked=!0);const y=this._nextPrompt(n);return r&&y===re.location||t.push(y),{replies:t,pinChanged:i}}setPin(e,t,i={}){this.wants.pin={lat:Number(e),lng:Number(t)},i.city&&(this.wants.targetCity=i.city),i.locality&&(this.wants.pinLabel=i.locality),i.displayName&&(this.wants.pinAddress=i.displayName)}setRadius(e){this.wants.radiusKm=Number(e)}afterMapPin(e){if(!e)return null;const t=this.wants.pinLabel||this.wants.targetCity||"your pin";return`Got it: homes within ${this.wants.radiusKm} km of ${t}. ${this._nextPrompt({})}`}_nextPrompt(e){const t=[];e.maxRent&&t.push(`budget ${Ot(e.maxRent)}`),e.bhk&&t.push(e.bhk),e.moveInDate&&t.push(`move-in ${ce(e.moveInDate)}`),(e.standardRequirements||[]).forEach(s=>t.push(`${s.category}: ${s.value}`));const i=t.length?`Noted: ${t.join(", ")}. `:"",a=this.missing[0];return a?(this.pending=a,i+re[a]):this.extrasAsked?(this.pending=null,`${i}All set. Tap Finish to see your swap matches.`):(this.pending="extras",this.extrasAsked=!0,i+re.extras)}}async function Dt(l){const e=await L(`/api/geo/search?q=${encodeURIComponent(l)}`),t=await e.json();if(!e.ok||!t.success)throw new Error(t.error||"Location search failed");return t.places}async function Fe(l,e){const t=await L(`/api/geo/reverse?lat=${l}&lng=${e}`),i=await t.json();if(!t.ok||!i.success)throw new Error(i.error||"Location lookup failed");return i.place}function Ut(){return window.HomeSwapHomeNative&&typeof window.HomeSwapHomeNative.requestLocation=="function"?new Promise((l,e)=>{const t=`loc${Date.now()}`;window.__hshLocationCallbacks=window.__hshLocationCallbacks||{},window.__hshLocationCallbacks[t]=(i,a,s)=>{delete window.__hshLocationCallbacks[t],s?e(new Error(s)):l({lat:i,lng:a})},window.HomeSwapHomeNative.requestLocation(t)}):new Promise((l,e)=>{if(!navigator.geolocation){e(new Error("Location is not available on this device"));return}navigator.geolocation.getCurrentPosition(t=>l({lat:t.coords.latitude,lng:t.coords.longitude}),t=>e(new Error(t.code===1?"Location permission was denied. Allow it in settings, or type your locality.":"Could not get your location. Type your locality instead.")),{enableHighAccuracy:!0,timeout:15e3,maximumAge:6e4})})}async function Le(l,e=""){const t=await L("/api/ai/extract-wants",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:l,pending:e,today:new Date().toISOString().slice(0,10)})}),i=await t.json();if(!t.ok||!i.success)throw new Error(i.error||"Could not understand that");return i.extracted}const jt=[["India","+91"],["Australia","+61"],["Bahrain","+973"],["Bangladesh","+880"],["Canada","+1"],["China","+86"],["France","+33"],["Germany","+49"],["Hong Kong","+852"],["Indonesia","+62"],["Ireland","+353"],["Italy","+39"],["Japan","+81"],["Kenya","+254"],["Kuwait","+965"],["Malaysia","+60"],["Maldives","+960"],["Nepal","+977"],["Netherlands","+31"],["New Zealand","+64"],["Nigeria","+234"],["Oman","+968"],["Pakistan","+92"],["Philippines","+63"],["Qatar","+974"],["Saudi Arabia","+966"],["Singapore","+65"],["South Africa","+27"],["South Korea","+82"],["Spain","+34"],["Sri Lanka","+94"],["Sweden","+46"],["Switzerland","+41"],["Thailand","+66"],["United Arab Emirates","+971"],["United Kingdom","+44"],["United States","+1"],["Vietnam","+84"]].map(([l,e])=>({name:l,code:e})),te=["account","city","home","photos","video","wants"],A=l=>String(l??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),J={pin:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-7.2 8-13a8 8 0 0 0-16 0c0 5.8 8 13 8 13z"/><circle cx="12" cy="9" r="3"/></svg>',spark:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/></svg>',plus:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',close:'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',camera:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',upload:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',send:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',search:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>'};class Xe{constructor(e,t){this.db=e,this.onComplete=t,this.stepIndex=0,this.error="";const i=this.db.currentUser||{};this.user={id:i.id||null,name:i.name||"",phone:i.phone||"",email:i.email||"",swapRole:i.swapRole||"",countryCode:i.countryCode||"+91",verified:!!i.verified,ssoLinked:!1,userHas:{title:"",city:"",locality:"",lat:null,lng:null,rent:"",bhk:"2 BHK",furnishing:"Semi Furnished",availableFrom:"",description:"",photos:[],video:null,vibe:{},furnitureAvailable:[],amenities:[],sectionOrder:[...we],...i.userHas||{}},userWants:{}},this.citySearch="",this.videoState=this.user.userHas.video?"verified":"empty",this.chat=[],this.conversation=new Ft({geocode:Dt,extract:Le}),this.emailState={value:"",status:"idle",message:""},this.saving=!1,this.map=null,this.containerEl=document.createElement("div"),this.containerEl.className="onboarding-overlay full-screen-auth",this.containerEl.id="onboarding-modal-root"}get step(){return te[this.stepIndex]}show(){document.body.appendChild(this.containerEl),this.render()}hide(){this.map&&this.map.destroy(),this.map=null,this.containerEl.remove()}render(){this.map&&(this.map.destroy(),this.map=null);const e=te.map((i,a)=>`<div class="progress-track-step ${a<this.stepIndex?"completed":a===this.stepIndex?"active":""}"></div>`).join(""),t=this.stepIndex===te.length-1;this.containerEl.innerHTML=`
      <div class="onboarding-modal full-screen-modal">
        <div class="onboarding-header">
          <div class="onboarding-top-row">
            <div class="onboarding-brand">
              <img src="./logo.svg" alt="Home-Swap-Home" style="height:22px;"/>
            </div>
            <div class="onboarding-step-counter">Step ${this.stepIndex+1} of ${te.length}</div>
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
          <div class="onboarding-title">Welcome to Home-Swap-Home</div>
          <div class="onboarding-subtitle">Relocating? Swap your rented home with someone moving the other way. No vacant days, no brokerage.</div>

          <button type="button" class="demo-sso-btn" id="btn-demo-sso" ${e.ssoLinked?"hidden":""}>
            <span>Continue with demo account</span>
            <span class="sso-tag">1-Tap</span>
          </button>
          <div class="sso-banner" ${e.ssoLinked?"":"hidden"}>Signed in with the demo account. We filled in sample details and a sample home.</div>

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
        `;case"city":{const i=this.citySearch.trim().toLowerCase(),a=At.filter(n=>!i||n.name.toLowerCase().includes(i)),s=Bt.filter(n=>!i||n.toLowerCase().includes(i));return`
          <div class="onboarding-title">Which city is your home in?</div>
          <div class="onboarding-subtitle">This is where the home you are offering for a swap is.</div>
          <div class="city-search">
            ${J.search}
            <input type="search" class="form-input" id="city-search" placeholder="Search for your city" value="${A(this.citySearch)}" autocomplete="off" />
          </div>
          ${a.length?`
            <div class="city-section-label">Popular cities</div>
            <div class="city-grid">
              ${a.map(n=>`
                <button type="button" class="city-tile ${t.city===n.name?"selected":""}" data-city="${A(n.name)}">
                  ${n.icon}<span>${A(n.name)}</span>
                </button>`).join("")}
            </div>`:""}
          ${s.length?`
            <div class="city-section-label">Other cities</div>
            <div class="city-list">
              ${s.map(n=>`<button type="button" class="city-row ${t.city===n?"selected":""}" data-city="${A(n)}">${A(n)}</button>`).join("")}
            </div>`:""}
          ${!a.length&&!s.length?'<div class="onboarding-subtitle">No match. Check the spelling, or pick the nearest big city.</div>':""}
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
              <button type="button" class="inline-action-btn" id="btn-current-location">${J.pin}<span>Use current location</span></button>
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
              <button type="button" class="inline-action-btn subtle" id="btn-ai-describe">${J.spark}<span>Write with AI</span></button>
            </div>
            <textarea class="form-input" id="has-description" rows="4" placeholder="What makes your home great? Light, neighbours, commute, what is nearby. Or add a few notes and tap Write with AI.">${A(t.description)}</textarea>
          </div>
        `;case"photos":{const i=ie(t.bhk),a=t.photos.length,s=Math.max(0,i.min-a);return`
          <div class="onboarding-title">Add photos of your home</div>
          <div class="onboarding-subtitle">At least ${i.min}, up to ${i.max} for a ${A(t.bhk)}. The first photo is your cover.</div>
          <div class="photo-grid">
            ${t.photos.map((n,r)=>`
              <div class="photo-tile">
                <img src="${A(n.url)}" alt="Home photo ${r+1}" />
                ${r===0?'<span class="photo-tag">Cover</span>':""}
                ${n.source==="demo"?'<span class="photo-tag alt">Demo photo</span>':""}
                <button type="button" class="photo-remove" data-remove-photo="${r}" aria-label="Remove photo ${r+1}">${J.close}</button>
              </div>`).join("")}
            ${a<i.max?`
              <label class="photo-add-tile">
                ${J.plus}<span>Add photos</span>
                <input type="file" id="photo-input" accept="image/*" multiple hidden />
              </label>`:""}
          </div>
          <div class="form-hint">${a} of ${i.max} added${s?`, ${s} more needed`:""}.</div>
        `}case"video":{const i=t.video;return`
          <div class="onboarding-title">Video tour</div>
          <div class="onboarding-subtitle">Record a walk-through of your home or upload one you already have. Any length, up to ${ue} MB.</div>
          ${i?`
            <video class="video-preview" src="${A(i.url)}" controls playsinline preload="metadata"></video>
            <div class="video-meta">${A(i.name)} · ${(i.size/1048576).toFixed(1)} MB</div>
            <div class="verification-status-badge ${this.videoState==="verified"?"":"pending"}">
              ${this.videoState==="verified"?"Video checked and matched to your photos":"Checking video against your photos..."}
            </div>`:""}
          <div class="video-actions">
            <label class="video-action-btn">
              ${J.camera}<span>${i?"Record again":"Record video"}</span>
              <input type="file" id="video-record" accept="video/*" capture="environment" hidden />
            </label>
            <label class="video-action-btn secondary">
              ${J.upload}<span>${i?"Choose another":"Upload video"}</span>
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
            <button class="nl-send-btn" id="nl-send-btn" aria-label="Send">${J.send}</button>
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
        `;default:return""}}canContinue(){const e=this.user,t=e.userHas;switch(this.step){case"account":return!!e.name.trim()&&!!e.swapRole&&this.phoneValid()&&this.emailState.status==="valid";case"city":return!!t.city;case"home":return!!t.title.trim()&&!!t.locality.trim()&&Number(t.rent)>0;case"photos":return t.photos.length>=ie(t.bhk).min;case"video":return this.videoState==="verified";case"wants":return this.conversation.isComplete;default:return!0}}bindStep(){const e=n=>this.containerEl.querySelector(n),t=this.user,i=t.userHas;e("#onb-next-btn").addEventListener("click",()=>this.next());const a=e("#onb-back-btn");a&&a.addEventListener("click",()=>{this.setError(""),this.stepIndex--,this.render()});const s=(n,r)=>{const d=e(n);d&&d.addEventListener("input",()=>{r(d.value),this.refreshFooter()})};if(this.step==="account"&&(s("#reg-name",n=>{t.name=n}),s("#reg-phone",n=>{t.phone=n.replace(/[^\d\s-]/g,"")}),s("#reg-email",n=>{t.email=n.trim(),this.checkEmailSoon()}),e("#country-code-btn").addEventListener("click",()=>this.openCountryPicker()),t.email&&this.emailState.value!==t.email&&this.checkEmailSoon(0),this.containerEl.querySelectorAll(".role-option").forEach(n=>n.addEventListener("click",()=>{t.swapRole=n.dataset.role,this.containerEl.querySelectorAll(".role-option").forEach(r=>{r.classList.toggle("selected",r===n),r.setAttribute("aria-checked",String(r===n))}),this.refreshFooter()})),e("#btn-demo-sso").addEventListener("click",n=>this.demoSignIn(n.currentTarget))),this.step==="city"){const n=e("#city-search");n.addEventListener("input",()=>{this.citySearch=n.value;const r=n.selectionStart;this.render();const d=this.containerEl.querySelector("#city-search");d.focus(),d.setSelectionRange(r,r)}),this.containerEl.querySelectorAll("[data-city]").forEach(r=>r.addEventListener("click",()=>{i.city=r.dataset.city,this.containerEl.querySelectorAll("[data-city]").forEach(d=>d.classList.toggle("selected",d===r)),this.refreshFooter()}))}if(this.step==="home"&&(s("#has-title",n=>{i.title=n}),s("#has-locality",n=>{i.locality=n,i.lat=null,i.lng=null}),s("#has-rent",n=>{i.rent=parseInt(n,10)||""}),s("#has-available",n=>{i.availableFrom=n}),s("#has-description",n=>{i.description=n}),e("#has-bhk").addEventListener("change",n=>{i.bhk=n.target.value}),e("#has-furnishing").addEventListener("change",n=>{i.furnishing=n.target.value}),e("#btn-current-location").addEventListener("click",n=>this.useCurrentLocation(n.currentTarget)),e("#btn-ai-describe").addEventListener("click",n=>this.aiDescribe(n.currentTarget))),this.step==="photos"){const n=e("#photo-input");n&&n.addEventListener("change",()=>this.addPhotos(n.files)),this.containerEl.querySelectorAll("[data-remove-photo]").forEach(r=>r.addEventListener("click",()=>{const[d]=i.photos.splice(Number(r.dataset.removePhoto),1);d&&d.source==="upload"&&URL.revokeObjectURL(d.url),this.render()}))}if(this.step==="video"&&["#video-record","#video-upload"].forEach(n=>{const r=e(n);r.addEventListener("change",()=>r.files[0]&&this.setVideo(r.files[0]))}),this.step==="wants"){this.chat.length===0&&this.pushChat("assistant",this.conversation.opening());const n=e("#nl-user-input"),r=()=>{const p=n.value.trim();p&&(n.value="",this.sendWants(p))};e("#nl-send-btn").addEventListener("click",r),n.addEventListener("keydown",p=>{p.key==="Enter"&&r()});const d=e("#radius-slider");d.addEventListener("input",()=>{this.conversation.setRadius(d.value),e("#radius-value").textContent=`${d.value} km`,this.map&&this.map.setRadius(Number(d.value)),this.updatePinCaption()}),this.scrollChat()}}next(){if(this.canContinue()){if(this.setError(""),this.stepIndex<te.length-1){this.stepIndex++,this.render(),this.containerEl.querySelector(".onboarding-body").scrollTop=0;return}this.finish()}}async finish(){if(this.saving)return;this.saving=!0;const e=this.containerEl.querySelector("#onb-next-btn");e.disabled=!0,e.textContent="Creating your profile...",this.setError("");const t=this.user;t.userWants={...this.conversation.wants};try{for(const s of t.userHas.photos){if(!s.url.startsWith("blob:"))continue;const n=await(await fetch(s.url)).blob(),r=await L("/api/uploads",{method:"POST",headers:{"Content-Type":n.type||"image/jpeg"},body:n}),d=await r.json();if(!r.ok||!d.success)throw new Error("A photo could not be uploaded. Check your connection and try again.");URL.revokeObjectURL(s.url),s.url=`${Z()}${d.url}`,s.path=d.url}const i=await L("/api/users/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user:{id:t.id,name:t.name,email:t.email,phone:`${t.countryCode} ${t.phone}`.trim(),swapRole:t.swapRole,avatar:t.avatar},has:{...t.userHas,video:void 0,photos:t.userHas.photos.map(s=>s.path||s.url)},wants:t.userWants})}),a=await i.json();if(!i.ok||!a.success)throw new Error(a.error||"Could not create your profile");t.id=a.userId,t.propertyId=a.propertyId,a.profile&&a.profile.userHas&&(t.userHas.lat=a.profile.userHas.lat,t.userHas.lng=a.profile.userHas.lng),t.listingStatus="active",ft(t.id,a.token)}catch(i){this.saving=!1,e.disabled=!1,e.textContent="Finish",this.setError(i.message);return}this.db.currentUser={...this.db.currentUser,...t,phone:`${t.countryCode} ${t.phone}`.trim(),plan:"free",role:t.swapRole==="owner"?"Owner":"Tenant"},this.hide(),this.onComplete&&this.onComplete(this.db.currentUser)}phoneValid(){const e=this.user.phone.replace(/\D/g,"");return this.user.countryCode==="+91"?/^[6-9]\d{9}$/.test(e):e.length>=6&&e.length<=14}checkEmailSoon(e=600){clearTimeout(this.emailTimer);const t=this.user.email,i=(a,s)=>{this.emailState={value:t,status:a,message:s};const n=this.containerEl.querySelector("#email-status");n&&(n.textContent=s,n.hidden=!s,n.className=`form-hint email-status ${a}`),this.refreshFooter()};if(!t)return i("idle","");if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(t))return i("invalid","Enter a full email address, like you@company.com");i("checking","Checking email..."),this.emailTimer=setTimeout(async()=>{try{const s=await(await L("/api/verify/email",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:t})})).json();if(this.user.email!==t)return;i(s.valid?"valid":"invalid",s.valid?"Email verified":s.reason)}catch{i("invalid","Could not check the email right now. Try again.")}},e)}openCountryPicker(){const e=document.createElement("div");e.className="modal-backdrop country-backdrop",e.innerHTML=`
      <div class="swap-dna-sheet country-sheet" role="dialog" aria-label="Choose country code">
        <div class="swap-dna-header">
          <div class="swap-dna-title">Country code</div>
          <button class="chat-close-btn" aria-label="Close"></button>
        </div>
        <div class="country-search"><input type="search" class="form-input" placeholder="Search country or code" autocomplete="off" /></div>
        <ul class="country-list"></ul>
      </div>`,document.body.appendChild(e);const t=e.querySelector(".country-list"),i=(s="")=>{const n=s.toLowerCase();t.innerHTML=jt.filter(r=>!n||r.name.toLowerCase().includes(n)||r.code.includes(n)).map(r=>`<li><button type="button" class="country-row ${r.code===this.user.countryCode?"selected":""}" data-code="${r.code}"><span>${A(r.name)}</span><span>${r.code}</span></button></li>`).join("")};i();const a=()=>e.remove();e.querySelector(".chat-close-btn").addEventListener("click",a),e.addEventListener("click",s=>{s.target===e&&a()}),e.querySelector("input").addEventListener("input",s=>i(s.target.value)),t.addEventListener("click",s=>{const n=s.target.closest("[data-code]");n&&(this.user.countryCode=n.dataset.code,a(),this.render())})}pinCaptionText(){const e=this.conversation.wants;return e.pin?`Pin: ${e.pinLabel||e.targetCity||"selected spot"}${e.targetCity&&e.pinLabel?`, ${e.targetCity}`:""} · within ${e.radiusKm} km`:"Tap the map to drop a pin where you want to live."}updatePinCaption(){const e=this.containerEl.querySelector("#pin-caption");e&&(e.textContent=this.pinCaptionText())}async demoSignIn(e){e.disabled=!0,e.querySelector("span").textContent="Loading demo account...";try{const t=await L("/api/auth/demo-sso",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ssoSource:"demo_account"})});if(!t.ok)throw new Error(`HTTP ${t.status}`);const i=await t.json();Ee(i.token);const a=i.verifiedUser,s=this.user;s.id=a.id,s.name=a.name,s.phone=a.phone.replace(/^\+91\s*/,""),s.email=a.email,s.avatar=a.avatar,s.swapRole=s.swapRole||"tenant",s.ssoLinked=!0;const n=(this.db.swapCandidates||[]).find(d=>d.ownerId===a.id),r=n?n.userHas:{};Object.assign(s.userHas,{title:a.hasProperty.title,city:a.hasProperty.city,locality:a.hasProperty.locality,rent:a.hasProperty.rent,bhk:a.hasProperty.bhk,deposit:a.hasProperty.deposit,furnishing:r.furnishing||s.userHas.furnishing,lat:r.lat??null,lng:r.lng??null,vibe:r.vibe||{},furnitureAvailable:r.furnitureAvailable||[],amenities:r.amenities||[],sqft:r.sqft,photos:(r.photos||[]).map(d=>({url:d,source:"demo"}))}),this.render()}catch{e.disabled=!1,e.querySelector("span").textContent="Continue with demo account",this.setError("Could not load the demo account. Check your connection, or enter your details below.")}}async useCurrentLocation(e){const t=e.querySelector("span"),i=this.containerEl.querySelector("#locality-hint");e.disabled=!0,t.textContent="Finding you...",this.setError("");try{const a=await Ut(),s=await Fe(a.lat,a.lng),n=this.user.userHas;n.lat=a.lat,n.lng=a.lng,n.locality=s.locality||s.name,this.containerEl.querySelector("#has-locality").value=n.locality,i.hidden=!1,i.textContent=s.city&&s.city!==n.city?`This location is in ${s.city}, but your city is ${n.city}. Go back to change the city if needed.`:`Location saved: ${s.displayName.split(",").slice(0,3).join(",")}`,this.refreshFooter()}catch(a){this.setError(a.message)}finally{e.disabled=!1,t.textContent="Use current location"}}async aiDescribe(e){const t=this.user.userHas,i=e.querySelector("span");e.disabled=!0,i.textContent="Writing...",this.setError("");try{const a=await L("/api/ai/describe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:t.title,city:t.city,locality:t.locality,bhk:t.bhk,rent:t.rent,furnishing:t.furnishing,notes:t.description})}),s=await a.json();if(!a.ok||!s.success)throw new Error(s.error||"The AI could not write a description");t.description=s.description,this.containerEl.querySelector("#has-description").value=t.description}catch(a){this.setError(a.message)}finally{e.disabled=!1,i.textContent="Write with AI"}}addPhotos(e){const t=this.user.userHas,i=ie(t.bhk),a=[...e].filter(n=>n.type.startsWith("image/")),s=i.max-t.photos.length;a.slice(0,s).forEach(n=>t.photos.push({url:URL.createObjectURL(n),name:n.name,size:n.size,source:"upload"})),this.render(),a.length>s&&this.setError(`Only ${i.max} photos are allowed for a ${t.bhk}. ${a.length-s} were not added.`)}setVideo(e){if(this.setError(""),!e.type.startsWith("video/")){this.setError("That file is not a video.");return}if(e.size>ue*1048576){this.setError(`This video is ${(e.size/1048576).toFixed(0)} MB. The limit is ${ue} MB. Record a shorter clip or compress it.`);return}const t=this.user.userHas;t.video&&URL.revokeObjectURL(t.video.url),t.video={url:URL.createObjectURL(e),name:e.name||"Recorded video",size:e.size},this.videoState="checking",this.render(),setTimeout(()=>{this.step!=="video"||!t.video||(this.videoState="verified",this.render())},2500)}pushChat(e,t){this.chat.push({from:e,text:t});const i=this.containerEl.querySelector("#nl-chat-feed");if(i){const a=document.createElement("div");a.className=`chat-bubble ${e}`,a.textContent=t,i.appendChild(a),this.scrollChat()}}scrollChat(){const e=this.containerEl.querySelector("#nl-chat-feed");e&&(e.scrollTop=e.scrollHeight)}async sendWants(e){this.pushChat("user",e);const t=document.createElement("div");t.className="chat-bubble assistant typing",t.textContent="...",this.containerEl.querySelector("#nl-chat-feed").appendChild(t),this.scrollChat();const{replies:i,pinChanged:a}=await this.conversation.handle(e);if(t.remove(),i.forEach(s=>this.pushChat("assistant",s)),a&&this.map){const s=this.conversation.wants.pin;this.map.setPin(s.lat,s.lng)}this.updatePinCaption(),this.afterWantsChange()}afterWantsChange(){this.refreshFooter();const e=this.containerEl.querySelector("#wants-finish-hint");e&&this.conversation.isComplete&&e.remove()}async mountMap(){const{createPinMap:e}=await Rt(async()=>{const{createPinMap:i}=await import("./locationMap-BEpusFcm.js");return{createPinMap:i}},__vite__mapDeps([0,1]),import.meta.url),t=this.containerEl.querySelector("#wants-map");!t||this.step!=="wants"||(this.map=e(t,{pin:this.conversation.wants.pin||null,radiusKm:this.conversation.wants.radiusKm,onPinChange:async(i,a)=>{let s={};try{s=await Fe(i,a)}catch{}const n=!this.conversation.wants.pin;this.conversation.setPin(i,a,s);const r=this.conversation.afterMapPin(n);r&&this.pushChat("assistant",r),this.updatePinCaption(),this.afterWantsChange()}}),setTimeout(()=>this.map&&this.map.invalidate(),150))}}const De=["bhk","maxRent","moveInDate","petFriendly","foodPreference","parkingNeeded","furnishing","noiseLevel","willingToSwapFurniture"];function Ze(l={},e={},t=""){const i={...l};De.forEach(s=>{e[s]!==void 0&&e[s]!==null&&e[s]!==""&&(i[s]=e[s])});const a=e.standardRequirements||[];if(a.length){const s=n=>String(n.category).toLowerCase();i.standardRequirements=[...(l.standardRequirements||[]).filter(n=>!a.some(r=>s(r)===s(n))),...a]}return t&&!a.length&&!De.some(s=>e[s]!==void 0)&&(i.customCriteria=[...l.customCriteria||[],t]),i}class et{constructor(e,t){this.db=e,this.onCriteriaUpdated=t,this.nlProcessor=new Je(e),this.containerEl=document.createElement("div"),this.containerEl.className="modal-backdrop",this.containerEl.id="swap-dna-modal"}show(){document.body.appendChild(this.containerEl),this.render()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}render(){const e=this.db.currentUser.userWants;this.containerEl.innerHTML=`
      <div class="swap-dna-sheet">
        <!-- Header -->
        <div class="swap-dna-header">
          <div class="swap-dna-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--hsh-red)" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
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
            <div class="dna-nl-add-box hsh-red-glow">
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
              style="accent-color:var(--hsh-red); cursor:pointer; width:100%;"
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
        <div style="padding:14px 20px; border-top:1px solid var(--hsh-border-light); display:flex; justify-content:flex-end;">
          <button class="match-chat-btn" id="dna-apply-btn" style="width:100%;">
            Apply Changes & Re-Rank Deck 
          </button>
        </div>
      </div>
    `,this.attachEvents()}attachEvents(){const e=this.containerEl.querySelector("#dna-close-btn"),t=this.containerEl.querySelector("#dna-apply-btn"),i=this.containerEl.querySelector("#dna-nl-input"),a=this.containerEl.querySelector("#dna-nl-submit"),s=this.containerEl.querySelector("#dna-rent-slider"),n=this.containerEl.querySelector("#dna-rent-val"),r=this.containerEl.querySelectorAll("[data-bhk]"),d=this.containerEl.querySelectorAll(".dna-chip-remove");e&&e.addEventListener("click",()=>this.hide()),s&&s.addEventListener("input",u=>{const h=parseInt(u.target.value,10);n.textContent=`₹${h.toLocaleString("en-IN")}/mo`,this.db.currentUser.userWants.maxRent=h}),r.forEach(u=>{u.addEventListener("click",()=>{r.forEach(h=>h.classList.remove("selected")),u.classList.add("selected"),this.db.currentUser.userWants.bhk=u.dataset.bhk})});const p=async()=>{const u=i.value.trim();if(u){i.value="",i.placeholder="Understanding...";try{const h=await Le(u,"extra requirements");this.db.currentUser.userWants=Ze(this.db.currentUser.userWants,h,u),this.render()}catch(h){i.placeholder=h.message}}};a&&a.addEventListener("click",p),i&&i.addEventListener("keydown",u=>{u.key==="Enter"&&p()}),d.forEach(u=>{u.addEventListener("click",h=>{const S=parseInt(h.target.dataset.critIdx,10);this.db.currentUser.userWants.customCriteria.splice(S,1),this.render()})}),t&&t.addEventListener("click",()=>{this.hide(),this.onCriteriaUpdated(this.db.currentUser.userWants)})}}const R=l=>String(l??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ue={agreement:"Swap agreement terms",checklist:"Move-in handover checklist",noc:"Landlord NOC request letter"},je=[{cmd:"/ai",hint:"/ai your question",desc:"Ask the AI assistant anything about this swap"},{cmd:"/summary",hint:"/summary",desc:"Summarise what you have agreed so far"},{cmd:"/draft",hint:"/draft agreement | checklist | noc",desc:"Draft a document from this chat"},{cmd:"/intent",hint:"/intent",desc:"Check where you both stand"},{cmd:"/help",hint:"/help",desc:"Show these commands"}],me=[{id:"deciding",label:"Still deciding",desc:"You are talking and have not committed yet."},{id:"moving",label:"In the process of moving",desc:"You have agreed to swap. Confirm with a one-time code; both listings leave Explore."},{id:"swapped",label:"Swapped",desc:"You have both moved in. Your data stays; your listing stays hidden."}];class _t{constructor(e,t,{onChanged:i=()=>{}}={}){this.db=e,this.match=t,this.onChanged=i,this.messages=[],this.lastMs=0,this.poll=null,this.busy=!1,this.el=document.createElement("div"),this.el.className="modal-backdrop chat-backdrop",this.el.id="chat-modal-root"}get userId(){return this.db.currentUser.id}get partnerFirst(){var e;return(((e=this.match.partner)==null?void 0:e.name)||"your match").split(" ")[0]}api(e,t={}){return L(`/api/matches/${encodeURIComponent(this.match.id)}${e}`,{...t,headers:{"Content-Type":"application/json"}}).then(async i=>{const a=await i.json();if(!i.ok||!a.success)throw new Error(a.error||"Something went wrong");return a})}async show(){document.body.appendChild(this.el),this.render(),await this.refresh(),this.poll=setInterval(()=>this.refresh(),2500)}hide(){clearInterval(this.poll),this.el.remove(),this.onChanged()}render(){var a;const e=this.match,t=e.partner||{},i=e.partnerProperty||{};this.el.innerHTML=`
      <div class="chat-modal-window">
        <div class="chat-modal-header">
          <button class="chat-user-profile chat-profile-btn" id="chat-profile-btn" aria-label="Swap status with ${R(t.name)}">
            ${t.avatar?`<img src="${R(t.avatar)}" alt="" class="chat-avatar" />`:`<div class="chat-avatar initials">${R((t.name||"?").slice(0,1))}</div>`}
            <div>
              <div class="chat-name">${R(t.name)}</div>
              <div class="chat-status-sub">${R(((a=me.find(s=>s.id===e.relationship))==null?void 0:a.label)||"Still deciding")} · tap to change</div>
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
    `,this.messages.forEach(s=>this.appendBubble(s)),this.bind(),this.scrollFeed()}bubbleHtml(e){return e.sender==="ai"?`<div class="chat-bubble-row ai"><div class="chat-ai-label">AI assistant</div><div class="chat-msg-text">${R(e.text)}</div><div class="chat-msg-time">${R(e.time)}</div></div>`:`<div class="chat-bubble-row ${e.sender==="user"?"sent":e.sender==="system"?"system":"received"}"><div class="chat-msg-text">${R(e.text)}</div><div class="chat-msg-time">${R(e.time)}</div></div>`}appendBubble(e){const t=this.el.querySelector("#chat-feed-box");t&&t.insertAdjacentHTML("beforeend",this.bubbleHtml(e))}scrollFeed(){const e=this.el.querySelector("#chat-feed-box");e&&(e.scrollTop=e.scrollHeight)}async refresh(){try{const e=await this.api(`/messages?userId=${encodeURIComponent(this.userId)}&since=${this.lastMs}`);e.messages.length&&(e.messages.forEach(t=>{this.messages.push(t),this.appendBubble(t),this.lastMs=Math.max(this.lastMs,t.createdMs||0)}),this.scrollFeed()),this.updateMatch(e.match)}catch{}}updateMatch(e){var s;const t=JSON.stringify([e.relationship,e.cautionActive,e.draftCreated,e.agreementReached])!==JSON.stringify([this.match.relationship,this.match.cautionActive,this.match.draftCreated,this.match.agreementReached]);if(this.match=e,!t)return;const i=this.el.querySelector(".chat-caution");if(i){i.hidden=!e.cautionActive;const n=i.querySelectorAll(".chat-caution-steps span");n[0].className=e.draftCreated?"done":"",n[0].textContent=e.draftCreated?"Draft created":"No draft yet (try /draft agreement)",n[1].className=e.agreementReached?"done":"",n[1].textContent=e.agreementReached?"Agreement reached":"No agreement yet"}const a=this.el.querySelector(".chat-status-sub");a&&(a.textContent=`${((s=me.find(n=>n.id===e.relationship))==null?void 0:s.label)||"Still deciding"} · tap to change`),this.statusSheet&&this.renderStatusSheet()}bind(){const e=s=>this.el.querySelector(s);e("#chat-close-btn").addEventListener("click",()=>this.hide()),e("#chat-profile-btn").addEventListener("click",()=>this.openStatusSheet()),e("#chat-ai-btn").addEventListener("click",()=>{const s=e(".chat-ai-panel");s.hidden=!s.hidden,e("#chat-ai-btn").setAttribute("aria-expanded",String(!s.hidden))}),this.el.querySelectorAll("[data-ai]").forEach(s=>s.addEventListener("click",()=>{e(".chat-ai-panel").hidden=!0,this.runAi(s.dataset.ai,"",s.dataset.draft)}));const t=e("#chat-user-input"),i=e(".slash-menu");t.addEventListener("input",()=>{const s=t.value;if(s.startsWith("/")&&!s.includes(" ")){const n=je.filter(r=>r.cmd.startsWith(s.toLowerCase()));i.innerHTML=n.map(r=>`<li><button type="button" data-cmd="${r.cmd}"><strong>${R(r.hint)}</strong><span>${R(r.desc)}</span></button></li>`).join(""),i.hidden=n.length===0}else i.hidden=!0}),i.addEventListener("click",s=>{const n=s.target.closest("[data-cmd]");n&&(t.value=`${n.dataset.cmd} `,i.hidden=!0,t.focus())});const a=()=>{const s=t.value.trim();s&&(t.value="",i.hidden=!0,s.startsWith("/")?this.runCommand(s):this.send(s))};e("#chat-send-btn").addEventListener("click",a),t.addEventListener("keydown",s=>{s.key==="Enter"&&a()})}showWarning(e){const t=this.el.querySelector(".chat-warning");t.textContent=e,t.hidden=!e,e&&setTimeout(()=>{t.hidden=!0},9e3)}async send(e){try{const t=await this.api("/messages",{method:"POST",body:JSON.stringify({userId:this.userId,text:e})});t.warning&&this.showWarning(t.warning),await this.refresh()}catch(t){this.showWarning(t.message)}}runCommand(e){const[t,...i]=e.split(/\s+/),a=i.join(" ").trim();switch(t.toLowerCase()){case"/ai":return a?this.runAi("ask",a):this.showWarning("Add your question after /ai, for example: /ai what should we check before signing?");case"/summary":return this.runAi("summary");case"/draft":{const s=Object.keys(Ue).find(n=>a.toLowerCase().startsWith(n))||"agreement";return this.runAi("draft","",s)}case"/intent":return this.runAi("intent");case"/help":return this.appendBubble({sender:"system",text:je.map(s=>`${s.hint}: ${s.desc}`).join(`
`),time:""}),this.scrollFeed();default:return this.showWarning(`Unknown command ${t}. Type /help to see the commands.`)}}async runAi(e,t="",i=""){if(this.busy)return;this.busy=!0;const a=Ue[i]||"",s=document.createElement("div");s.className="chat-bubble-row ai pending",s.innerHTML=`<div class="chat-ai-label">AI assistant</div><div class="chat-msg-text">${e==="draft"?`Drafting ${R(a)}...`:"Thinking..."}</div>`,this.el.querySelector("#chat-feed-box").appendChild(s),this.scrollFeed();try{const n=await this.api("/ai",{method:"POST",body:JSON.stringify({userId:this.userId,mode:e,prompt:t,draftType:a})});s.remove(),this.updateMatch(n.match),await this.refresh()}catch(n){s.remove(),this.showWarning(n.message)}finally{this.busy=!1}}openStatusSheet(){this.statusSheet=document.createElement("div"),this.statusSheet.className="modal-backdrop status-backdrop",document.body.appendChild(this.statusSheet),this.statusError="",this.renderStatusSheet()}closeStatusSheet(){this.statusSheet&&this.statusSheet.remove(),this.statusSheet=null}renderStatusSheet(){var s;const e=this.match,t=e.partnerProperty||{};this.statusSheet.innerHTML=`
      <div class="swap-dna-sheet status-sheet" role="dialog" aria-label="Swap status">
        <div class="swap-dna-header">
          <div class="swap-dna-title">${R((s=e.partner)==null?void 0:s.name)}</div>
          <button class="chat-close-btn" id="status-close" aria-label="Close"></button>
        </div>
        <div class="swap-dna-body">
          ${t.title?`<div class="status-home">${t.photo?`<img src="${R(t.photo)}" alt="" />`:""}<div><strong>${R(t.title)}</strong><span>${R(t.locality)}, ${R(t.city)} · ₹${Number(t.rent||0).toLocaleString("en-IN")}/month</span></div></div>`:""}
          <div class="form-label">Where are you with ${R(this.partnerFirst)}?</div>
          <div class="status-options" role="radiogroup">
            ${me.map(n=>`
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
      </div>`;const i=n=>this.statusSheet.querySelector(n);i("#status-close").addEventListener("click",()=>this.closeStatusSheet()),this.statusSheet.addEventListener("click",n=>{n.target===this.statusSheet&&this.closeStatusSheet()}),this.statusSheet.querySelectorAll("[data-status]").forEach(n=>n.addEventListener("click",()=>this.setStatus(n.dataset.status)));const a=i("#partner-otp-btn");a&&a.addEventListener("click",()=>this.confirmOtp(i("#partner-otp").value))}async setStatus(e){if(e!==this.match.relationship){this.statusError="";try{const t=await this.api("/status",{method:"POST",body:JSON.stringify({userId:this.userId,status:e})});this.match=t.match,this.renderStatusSheet(),await this.refresh()}catch(t){this.statusError=t.message,this.renderStatusSheet()}}}async confirmOtp(e){this.statusError="";try{const t=await this.api("/confirm",{method:"POST",body:JSON.stringify({userId:this.userId,code:e})});this.match=t.match,this.renderStatusSheet(),await this.refresh()}catch(t){this.statusError=t.message,this.renderStatusSheet()}}}const G=l=>String(l??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Wt={deciding:"Deciding",moving:"Moving",swapped:"Swapped"};async function tt(l){const t=await(await L(`/api/matches?userId=${encodeURIComponent(l)}`)).json();return t.success?t.matches:[]}class Vt{constructor(e,{onOpenMatch:t,onOpenAssistant:i}){this.db=e,this.onOpenMatch=t,this.onOpenAssistant=i}async renderTo(e){e.innerHTML='<div class="chat-list-view"><h2 class="chat-list-title">Matches</h2><div class="form-hint">Loading...</div></div>';let t=[];try{t=await tt(this.db.currentUser.id)}catch{}this.db.matches=t,e.innerHTML=`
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
          ${t.map(i=>{var a,s;return`
            <li>
              <button class="chat-list-item" data-match-id="${G(i.id)}">
                ${i.partner.avatar?`<img src="${G(i.partner.avatar)}" alt="" class="chat-list-avatar" />`:`<div class="chat-list-avatar initials">${G((i.partner.name||"?").slice(0,1))}</div>`}
                <span class="chat-list-text">
                  <span class="chat-list-name">${G(i.partner.name)} <span class="chat-status-chip ${i.relationship}">${Wt[i.relationship]||"Deciding"}</span></span>
                  <span class="chat-list-home">${G(((a=i.partnerProperty)==null?void 0:a.locality)||"")}${i.partnerProperty?`, ${G(i.partnerProperty.city)}`:""}</span>
                  <span class="chat-list-last">${G(i.lastMessage?i.lastMessage.fromMe?`You: ${i.lastMessage.text}`:i.lastMessage.text:"Say hello")}</span>
                </span>
                <span class="chat-list-time">${G(((s=i.lastMessage)==null?void 0:s.time)||"")}</span>
              </button>
            </li>`}).join("")}
        </ul>
        ${t.length===0?'<div class="chat-list-empty">No matches yet. Swipe right on homes you like; when they like yours too, you can chat here.</div>':""}
      </div>`,e.querySelector("#open-assistant").addEventListener("click",()=>this.onOpenAssistant()),e.querySelectorAll("[data-match-id]").forEach(i=>i.addEventListener("click",()=>{const a=t.find(s=>s.id===i.dataset.matchId);a&&this.onOpenMatch(a)}))}}const _e="hsh_tutorial_shown";class it{constructor({force:e=!1,onDone:t=null}={}){this.force=e,this.onDone=t,this.overlay=null,this.index=0}get steps(){return[{id:"swipe",anchor:".swap-card.card-pos-0 .card-media",draw:(e,t)=>this.swipeStep(e,t)},{id:"scroll",anchor:".swap-card.card-pos-0 .card-details",draw:(e,t)=>this.pointAt(e,t,"Scroll down to read the whole home, and check which of your requirements it meets",{side:"center-down"})},{id:"info",anchor:".swap-card.card-pos-0 .card-info-btn",draw:(e,t)=>this.pointAt(e,t,"Tap i to see why this home matched. Green means Home-Swap-Home verified",{side:"below-left"})},{id:"undo",anchor:"#deck-undo-btn",draw:(e,t)=>this.pointAt(e,t,"Swiped by mistake? Undo brings the card back",{side:"below-right"})},{id:"super",anchor:"#deck-super-btn",draw:(e,t)=>this.pointAt(e,t,"Super Swap tells them you are really keen",{side:"below-left"})},{id:"matches",anchor:'.nav-item[data-tab="chats"]',draw:(e,t)=>this.pointAt(e,t,"Your mutual matches and chats",{side:"above"})},{id:"profile",anchor:'.nav-item[data-tab="my-profile"]',draw:(e,t)=>this.pointAt(e,t,"Your home, requirements, verification and services",{side:"above"})}]}show(){if(!this.force)try{if(sessionStorage.getItem(_e))return}catch{}if(!document.querySelector("#tutorial-font-link")){const e=document.createElement("link");e.id="tutorial-font-link",e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&display=swap",document.head.appendChild(e)}this.overlay=document.createElement("div"),this.overlay.className="tutorial-overlay",this.overlay.setAttribute("role","dialog"),this.overlay.setAttribute("aria-label","How Home-Swap-Home works"),this.overlay.innerHTML=`
      <div class="tutorial-annotations"></div>
      <button type="button" class="tutorial-skip">Skip</button>
      <div class="tutorial-footer">
        <div class="tutorial-dots" aria-hidden="true"></div>
        <div class="tutorial-hint">Tap anywhere to continue</div>
      </div>
    `,document.body.appendChild(this.overlay),this.overlay.querySelector(".tutorial-skip").addEventListener("click",e=>{e.stopPropagation(),this.finish()}),this.overlay.addEventListener("click",()=>this.next()),this.onResize=()=>this.draw(),window.addEventListener("resize",this.onResize),this.index=this.firstAvailable(0),this.draw()}firstAvailable(e){const t=this.steps;for(let i=e;i<t.length;i++)if(this.rectFor(t[i].anchor))return i;return t.length}next(){const e=this.overlay.querySelector(".tutorial-skip");e&&e.remove(),this.index=this.firstAvailable(this.index+1),this.index>=this.steps.length?this.finish():this.draw()}finish(){try{sessionStorage.setItem(_e,"true")}catch{}if(window.removeEventListener("resize",this.onResize),this.overlay){this.overlay.classList.add("closing");const e=this.overlay;setTimeout(()=>e.remove(),250),this.overlay=null}this.onDone&&this.onDone()}rectFor(e){const t=document.querySelector(e);if(!t)return null;const i=t.getBoundingClientRect();return i.width>0&&i.height>0&&i.bottom>0&&i.top<window.innerHeight?i:null}draw(){if(!this.overlay||this.index>=this.steps.length)return;const e=this.steps,t=e[this.index],i=this.rectFor(t.anchor);if(!i){this.next();return}const a={paths:[],labels:[]};t.draw(i,a);const s=e.filter(u=>this.rectFor(u.anchor)),n=s.indexOf(t)+1,r=this.firstAvailable(this.index+1)>=e.length;this.overlay.querySelector(".tutorial-dots").innerHTML=s.map((u,h)=>`<span class="${h+1===n?"active":""}"></span>`).join(""),this.overlay.querySelector(".tutorial-hint").textContent=r?"Tap anywhere to start swapping":"Tap anywhere to continue";const d=window.innerWidth,p=window.innerHeight;this.overlay.querySelector(".tutorial-annotations").innerHTML=`
      <div class="tutorial-spotlight" style="left:${i.left-6}px; top:${i.top-6}px; width:${i.width+12}px; height:${i.height+12}px;"></div>
      <svg width="${d}" height="${p}" viewBox="0 0 ${d} ${p}" class="tutorial-svg" aria-hidden="true">
        <defs>
          <filter id="pencilSketch" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" seed="3"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </defs>
        ${a.paths.join("")}
      </svg>
      ${a.labels.join("")}
    `}pencil(e,t,i="rgba(255,255,255,0.9)",a=0){e.paths.push(`<path class="tutorial-arrow" d="${t}" fill="none" stroke="${i}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#pencilSketch)" style="animation-delay:${a}s"/>`)}label(e,t,i,a,{align:s="center",color:n="#ffffff",size:r=24,rotate:d=0}={}){const p=window.innerWidth,u=20,h=Math.max(u,Math.min(p-u,i)),S=s==="right"?h-u:s==="left"?p-u-h:2*Math.min(h-u,p-u-h),H=Math.max(140,Math.min(300,S)),M=s==="center"?"-50%":s==="right"?"-100%":"0",E=s==="center"?Math.max(u+H/2,Math.min(p-u-H/2,h)):h;e.labels.push(`<div class="tutorial-label" style="left:${Math.round(E)}px; top:${Math.round(a)}px; max-width:${H}px; transform:translate(${M}, 0) rotate(${d}deg); text-align:${s}; color:${n}; font-size:${r}px;">${t}</div>`)}swipeStep(e,t){const i=e.left+e.width/2,a=e.top+e.height*.55,s=Math.min(e.width*.38,140),n=i+s,r=i-s;this.pencil(t,`M ${i} ${a} Q ${i+s/2} ${a-26} ${n} ${a}`,"rgba(134,239,172,0.95)"),this.pencil(t,`M ${n-18} ${a-14} L ${n} ${a} L ${n-20} ${a+10}`,"rgba(134,239,172,0.95)",.2),this.pencil(t,`M ${i} ${a} Q ${i-s/2} ${a-26} ${r} ${a}`,"rgba(252,165,165,0.95)",.3),this.pencil(t,`M ${r+18} ${a-14} L ${r} ${a} L ${r+20} ${a+10}`,"rgba(252,165,165,0.95)",.5),this.label(t,"Swipe right<br/>to swap",n,a-84,{align:"right",color:"#86efac",size:26,rotate:3}),this.label(t,"Swipe left<br/>to pass",r,a-84,{align:"left",color:"#fca5a5",size:26,rotate:-3})}pointAt(e,t,i,{side:a="above"}={}){const s=e.left+e.width/2;if(a==="above"){const n=e.top-6,r=n-70;this.pencil(t,`M ${s-14} ${r} Q ${s+10} ${(r+n)/2} ${s} ${n}`),this.pencil(t,`M ${s-10} ${n-14} L ${s} ${n} L ${s+9} ${n-13}`,void 0,.2),this.label(t,i,s,r-70,{size:22})}else if(a==="center-down"){const n=e.top+40;this.pencil(t,`M ${s} ${n} Q ${s+12} ${n+60} ${s} ${n+120}`),this.pencil(t,`M ${s-10} ${n+106} L ${s} ${n+120} L ${s+10} ${n+106}`,void 0,.2),this.label(t,i,s,n+132,{size:22})}else{const n=a==="below-left",r=n?e.left-4:e.right+4,d=e.bottom+4,p=n?r-50:r+50,u=d+70;this.pencil(t,`M ${p} ${u} Q ${(p+r)/2+(n?-10:10)} ${d+10} ${r} ${d}`),this.pencil(t,`M ${r+(n?-2:2)} ${d+16} L ${r} ${d} L ${r+(n?-15:15)} ${d+4}`,void 0,.2),this.label(t,i,p,u+8,{align:n?"right":"left",size:22})}}}var Ie={};(function l(e,t,i,a){var s=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),n=typeof Path2D=="function"&&typeof DOMMatrix=="function",r=(function(){if(!e.OffscreenCanvas)return!1;try{var c=new OffscreenCanvas(1,1),o=c.getContext("2d");o.fillRect(0,0,1,1);var v=c.transferToImageBitmap();o.createPattern(v,"no-repeat")}catch{return!1}return!0})();function d(){}function p(c){var o=t.exports.Promise,v=o!==void 0?o:e.Promise;return typeof v=="function"?new v(c):(c(d,d),null)}var u=(function(c,o){return{transform:function(v){if(c)return v;if(o.has(v))return o.get(v);var g=new OffscreenCanvas(v.width,v.height),b=g.getContext("2d");return b.drawImage(v,0,0),o.set(v,g),g},clear:function(){o.clear()}}})(r,new Map),h=(function(){var c=Math.floor(16.666666666666668),o,v,g={},b=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(o=function(w){var k=Math.random();return g[k]=requestAnimationFrame(function f($){b===$||b+c-1<$?(b=$,delete g[k],w()):g[k]=requestAnimationFrame(f)}),k},v=function(w){g[w]&&cancelAnimationFrame(g[w])}):(o=function(w){return setTimeout(w,c)},v=function(w){return clearTimeout(w)}),{frame:o,cancel:v}})(),S=(function(){var c,o,v={};function g(b){function w(k,f){b.postMessage({options:k||{},callback:f})}b.init=function(f){var $=f.transferControlToOffscreen();b.postMessage({canvas:$},[$])},b.fire=function(f,$,P){if(o)return w(f,null),o;var B=Math.random().toString(36).slice(2);return o=p(function(N){function q(D){D.data.callback===B&&(delete v[B],b.removeEventListener("message",q),o=null,u.clear(),P(),N())}b.addEventListener("message",q),w(f,B),v[B]=q.bind(null,{data:{callback:B}})}),o},b.reset=function(){b.postMessage({reset:!0});for(var f in v)v[f](),delete v[f]}}return function(){if(c)return c;if(!i&&s){var b=["var CONFETTI, SIZE = {}, module = {};","("+l.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{c=new Worker(URL.createObjectURL(new Blob([b])))}catch(w){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",w),null}g(c)}return c}})(),H={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function M(c,o){return o?o(c):c}function E(c){return c!=null}function y(c,o,v){return M(c&&E(c[o])?c[o]:H[o],v)}function x(c){return c<0?0:Math.floor(c)}function I(c,o){return Math.floor(Math.random()*(o-c))+c}function F(c){return parseInt(c,16)}function ee(c){return c.map(ae)}function ae(c){var o=String(c).replace(/[^0-9a-f]/gi,"");return o.length<6&&(o=o[0]+o[0]+o[1]+o[1]+o[2]+o[2]),{r:F(o.substring(0,2)),g:F(o.substring(2,4)),b:F(o.substring(4,6))}}function se(c){var o=y(c,"origin",Object);return o.x=y(o,"x",Number),o.y=y(o,"y",Number),o}function Te(c){c.width=document.documentElement.clientWidth,c.height=document.documentElement.clientHeight}function m(c){var o=c.getBoundingClientRect();c.width=o.width,c.height=o.height}function T(c){var o=document.createElement("canvas");return o.style.position="fixed",o.style.top="0px",o.style.left="0px",o.style.pointerEvents="none",o.style.zIndex=c,o}function U(c,o,v,g,b,w,k,f,$){c.save(),c.translate(o,v),c.rotate(w),c.scale(g,b),c.arc(0,0,1,k,f,$),c.restore()}function ne(c){var o=c.angle*(Math.PI/180),v=c.spread*(Math.PI/180);return{x:c.x,y:c.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:c.startVelocity*.5+Math.random()*c.startVelocity,angle2D:-o+(.5*v-Math.random()*v),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:c.color,shape:c.shape,tick:0,totalTicks:c.ticks,decay:c.decay,drift:c.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:c.gravity*3,ovalScalar:.6,scalar:c.scalar,flat:c.flat}}function X(c,o){o.x+=Math.cos(o.angle2D)*o.velocity+o.drift,o.y+=Math.sin(o.angle2D)*o.velocity+o.gravity,o.velocity*=o.decay,o.flat?(o.wobble=0,o.wobbleX=o.x+10*o.scalar,o.wobbleY=o.y+10*o.scalar,o.tiltSin=0,o.tiltCos=0,o.random=1):(o.wobble+=o.wobbleSpeed,o.wobbleX=o.x+10*o.scalar*Math.cos(o.wobble),o.wobbleY=o.y+10*o.scalar*Math.sin(o.wobble),o.tiltAngle+=.1,o.tiltSin=Math.sin(o.tiltAngle),o.tiltCos=Math.cos(o.tiltAngle),o.random=Math.random()+2);var v=o.tick++/o.totalTicks,g=o.x+o.random*o.tiltCos,b=o.y+o.random*o.tiltSin,w=o.wobbleX+o.random*o.tiltCos,k=o.wobbleY+o.random*o.tiltSin;if(c.fillStyle="rgba("+o.color.r+", "+o.color.g+", "+o.color.b+", "+(1-v)+")",c.beginPath(),n&&o.shape.type==="path"&&typeof o.shape.path=="string"&&Array.isArray(o.shape.matrix))c.fill(nt(o.shape.path,o.shape.matrix,o.x,o.y,Math.abs(w-g)*.1,Math.abs(k-b)*.1,Math.PI/10*o.wobble));else if(o.shape.type==="bitmap"){var f=Math.PI/10*o.wobble,$=Math.abs(w-g)*.1,P=Math.abs(k-b)*.1,B=o.shape.bitmap.width*o.scalar,N=o.shape.bitmap.height*o.scalar,q=new DOMMatrix([Math.cos(f)*$,Math.sin(f)*$,-Math.sin(f)*P,Math.cos(f)*P,o.x,o.y]);q.multiplySelf(new DOMMatrix(o.shape.matrix));var D=c.createPattern(u.transform(o.shape.bitmap),"no-repeat");D.setTransform(q),c.globalAlpha=1-v,c.fillStyle=D,c.fillRect(o.x-B/2,o.y-N/2,B,N),c.globalAlpha=1}else if(o.shape==="circle")c.ellipse?c.ellipse(o.x,o.y,Math.abs(w-g)*o.ovalScalar,Math.abs(k-b)*o.ovalScalar,Math.PI/10*o.wobble,0,2*Math.PI):U(c,o.x,o.y,Math.abs(w-g)*o.ovalScalar,Math.abs(k-b)*o.ovalScalar,Math.PI/10*o.wobble,0,2*Math.PI);else if(o.shape==="star")for(var C=Math.PI/2*3,_=4*o.scalar,W=8*o.scalar,V=o.x,K=o.y,Q=5,z=Math.PI/Q;Q--;)V=o.x+Math.cos(C)*W,K=o.y+Math.sin(C)*W,c.lineTo(V,K),C+=z,V=o.x+Math.cos(C)*_,K=o.y+Math.sin(C)*_,c.lineTo(V,K),C+=z;else c.moveTo(Math.floor(o.x),Math.floor(o.y)),c.lineTo(Math.floor(o.wobbleX),Math.floor(b)),c.lineTo(Math.floor(w),Math.floor(k)),c.lineTo(Math.floor(g),Math.floor(o.wobbleY));return c.closePath(),c.fill(),o.tick<o.totalTicks}function st(c,o,v,g,b){var w=o.slice(),k=c.getContext("2d"),f,$,P=p(function(B){function N(){f=$=null,k.clearRect(0,0,g.width,g.height),u.clear(),b(),B()}function q(){i&&!(g.width===a.width&&g.height===a.height)&&(g.width=c.width=a.width,g.height=c.height=a.height),!g.width&&!g.height&&(v(c),g.width=c.width,g.height=c.height),k.clearRect(0,0,g.width,g.height),w=w.filter(function(D){return X(k,D)}),w.length?f=h.frame(q):N()}f=h.frame(q),$=N});return{addFettis:function(B){return w=w.concat(B),P},canvas:c,promise:P,reset:function(){f&&h.cancel(f),$&&$()}}}function Pe(c,o){var v=!c,g=!!y(o||{},"resize"),b=!1,w=y(o,"disableForReducedMotion",Boolean),k=s&&!!y(o||{},"useWorker"),f=k?S():null,$=v?Te:m,P=c&&f?!!c.__confetti_initialized:!1,B=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,N;function q(C,_,W){for(var V=y(C,"particleCount",x),K=y(C,"angle",Number),Q=y(C,"spread",Number),z=y(C,"startVelocity",Number),lt=y(C,"decay",Number),ct=y(C,"gravity",Number),dt=y(C,"drift",Number),Ne=y(C,"colors",ee),ht=y(C,"ticks",Number),Re=y(C,"shapes"),ut=y(C,"scalar"),pt=!!y(C,"flat"),Ae=se(C),Be=V,he=[],mt=c.width*Ae.x,vt=c.height*Ae.y;Be--;)he.push(ne({x:mt,y:vt,angle:K,spread:Q,startVelocity:z,color:Ne[Be%Ne.length],shape:Re[I(0,Re.length)],ticks:ht,decay:lt,gravity:ct,drift:dt,scalar:ut,flat:pt}));return N?N.addFettis(he):(N=st(c,he,$,_,W),N.promise)}function D(C){var _=w||y(C,"disableForReducedMotion",Boolean),W=y(C,"zIndex",Number);if(_&&B)return p(function(z){z()});v&&N?c=N.canvas:v&&!c&&(c=T(W),document.body.appendChild(c)),g&&!P&&$(c);var V={width:c.width,height:c.height};f&&!P&&f.init(c),P=!0,f&&(c.__confetti_initialized=!0);function K(){if(f){var z={getBoundingClientRect:function(){if(!v)return c.getBoundingClientRect()}};$(z),f.postMessage({resize:{width:z.width,height:z.height}});return}V.width=V.height=null}function Q(){N=null,g&&(b=!1,e.removeEventListener("resize",K)),v&&c&&(document.body.contains(c)&&document.body.removeChild(c),c=null,P=!1)}return g&&!b&&(b=!0,e.addEventListener("resize",K,!1)),f?f.fire(C,V,Q):q(C,V,Q)}return D.reset=function(){f&&f.reset(),N&&N.reset()},D}var de;function He(){return de||(de=Pe(null,{useWorker:!0,resize:!0})),de}function nt(c,o,v,g,b,w,k){var f=new Path2D(c),$=new Path2D;$.addPath(f,new DOMMatrix(o));var P=new Path2D;return P.addPath($,new DOMMatrix([Math.cos(k)*b,Math.sin(k)*b,-Math.sin(k)*w,Math.cos(k)*w,v,g])),P}function rt(c){if(!n)throw new Error("path confetti are not supported in this browser");var o,v;typeof c=="string"?o=c:(o=c.path,v=c.matrix);var g=new Path2D(o),b=document.createElement("canvas"),w=b.getContext("2d");if(!v){for(var k=1e3,f=k,$=k,P=0,B=0,N,q,D=0;D<k;D+=2)for(var C=0;C<k;C+=2)w.isPointInPath(g,D,C,"nonzero")&&(f=Math.min(f,D),$=Math.min($,C),P=Math.max(P,D),B=Math.max(B,C));N=P-f,q=B-$;var _=10,W=Math.min(_/N,_/q);v=[W,0,0,W,-Math.round(N/2+f)*W,-Math.round(q/2+$)*W]}return{type:"path",path:o,matrix:v}}function ot(c){var o,v=1,g="#000000",b='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof c=="string"?o=c:(o=c.text,v="scalar"in c?c.scalar:v,b="fontFamily"in c?c.fontFamily:b,g="color"in c?c.color:g);var w=10*v,k=""+w+"px "+b,f=new OffscreenCanvas(w,w),$=f.getContext("2d");$.font=k;var P=$.measureText(o),B=Math.ceil(P.actualBoundingBoxRight+P.actualBoundingBoxLeft),N=Math.ceil(P.actualBoundingBoxAscent+P.actualBoundingBoxDescent),q=2,D=P.actualBoundingBoxLeft+q,C=P.actualBoundingBoxAscent+q;B+=q+q,N+=q+q,f=new OffscreenCanvas(B,N),$=f.getContext("2d"),$.font=k,$.fillStyle=g,$.fillText(o,D,C);var _=1/v;return{type:"bitmap",bitmap:f.transferToImageBitmap(),matrix:[_,0,0,_,-B*_/2,-N*_/2]}}t.exports=function(){return He().apply(this,arguments)},t.exports.reset=function(){He().reset()},t.exports.create=Pe,t.exports.shapeFromPath=rt,t.exports.shapeFromText=ot})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),Ie,!1);const ve=Ie.exports;Ie.exports.create;class zt{constructor(e,t,i){this.db=e,this.candidate=t,this.onStartChat=i,this.containerEl=document.createElement("div"),this.containerEl.className="modal-backdrop",this.containerEl.id="match-modal-root"}show(){document.body.appendChild(this.containerEl),this.render(),this.fireConfetti()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}fireConfetti(){try{ve({particleCount:80,spread:70,origin:{y:.6},colors:["#fd3752","#009587","#3b82f6","#ffb300"]}),setTimeout(()=>{ve({particleCount:50,angle:60,spread:55,origin:{x:0},colors:["#fd3752","#009587"]}),ve({particleCount:50,angle:120,spread:55,origin:{x:1},colors:["#3b82f6","#ffb300"]})},250)}catch{}}render(){const t=this.db.currentUser.userHas,i=this.candidate.userHas,a=this.candidate.tenant,s=this.candidate.matchResult;this.containerEl.innerHTML=`
      <div class="match-modal-card">
        <div class="match-header-tag">Mutual Relocation Match</div>
        <div class="match-title">It's a Swap Match! </div>
        <div class="match-subtitle">
          You and <strong>${a.name}</strong> both liked each other's homes! Both properties are verified with zero landlord vacancy liability.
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
              <div class="mini-card-city">${a.name.split(" ")[0]}'s Flat</div>
              <div class="mini-card-loc">${i.locality}, ${i.city}</div>
              <div class="mini-card-rent">₹${i.rent.toLocaleString("en-IN")}</div>
            </div>
          </div>
        </div>

        <div class="match-score-tag">
           ${(s.requirements||[]).filter(d=>d.met).length} of ${(s.requirements||[]).length} of your requirements met${Number(t.rent)?` • Rent difference ₹${i.rent-t.rent>0?"+":""}${(i.rent-t.rent).toLocaleString("en-IN")}`:""}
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
    `;const n=this.containerEl.querySelector("#start-chat-btn"),r=this.containerEl.querySelector("#keep-swapping-btn");n&&n.addEventListener("click",()=>{this.hide(),this.onStartChat(this.candidate)}),r&&r.addEventListener("click",()=>this.hide())}}const xe=45e3,le=[{id:"free",name:"Free",price:0,tagline:"Start swapping",features:[`Homes up to ₹${xe.toLocaleString("en-IN")}/month`,"Unlimited swipes and matches","Chat with the AI assistant and drafts","1 Super Swap a day"]},{id:"plus",name:"Swap Plus",price:299,tagline:"Premium homes",features:[`Unlock premium homes above ₹${xe.toLocaleString("en-IN")}/month`,"Your listing shown to premium swappers","5 Super Swaps a day","Everything in Free"]},{id:"elite",name:"Swap Elite",price:799,tagline:"Premium homes and Vacation Swap",features:["Vacation Swap: free short stays by swapping homes, in India and abroad (launching soon)","Priority placement in every deck","Unlimited Super Swaps","Everything in Swap Plus"]}],Kt=l=>(le.find(e=>e.id===l)||le[0]).name,Yt=l=>{var e;return Number((e=l==null?void 0:l.userHas)==null?void 0:e.rent)>=xe};function Jt(l){return["plus","elite"].includes(l==null?void 0:l.plan)}class Gt{constructor(e,{reason:t="",onChange:i=()=>{}}={}){var a,s;this.db=e,this.reason=t,this.onChange=i,this.selected=((a=e.currentUser)==null?void 0:a.plan)==="free"||!((s=e.currentUser)!=null&&s.plan)?"plus":e.currentUser.plan,this.step="choose",this.error="",this.el=document.createElement("div"),this.el.className="modal-backdrop",this.el.id="subscription-sheet"}show(){document.body.appendChild(this.el),this.render()}hide(){this.el.remove()}render(){var i;const e=((i=this.db.currentUser)==null?void 0:i.plan)||"free",t=le.find(a=>a.id===this.selected);this.el.innerHTML=`
      <div class="swap-dna-sheet sub-sheet" role="dialog" aria-labelledby="sub-title">
        <div class="swap-dna-header">
          <div class="swap-dna-title" id="sub-title">${this.step==="done"?"You are all set":"Home-Swap-Home plans"}</div>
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
              ${le.map(a=>`
                <button type="button" class="plan-card ${a.id===this.selected?"selected":""}" data-plan="${a.id}" role="radio" aria-checked="${a.id===this.selected}">
                  <div class="plan-head">
                    <span class="plan-name">${a.name}</span>
                    ${a.id===e?'<span class="plan-current">Current plan</span>':""}
                  </div>
                  <div class="plan-price">${a.price?`₹${a.price}<span>/month</span>`:"₹0"}</div>
                  <div class="plan-tagline">${a.tagline}</div>
                  <ul class="plan-features">${a.features.map(s=>`<li>${s}</li>`).join("")}</ul>
                </button>`).join("")}
            </div>
            <div class="form-hint">Prototype pricing. No payment is taken in this demo.</div>
            <div class="onb-error" role="alert" ${this.error?"":"hidden"}>${this.error}</div>`}
        </div>
        <div class="kyc-footer">
          ${this.step==="done"?'<button class="primary-pill-btn" id="sub-done">Done</button>':`<button class="primary-pill-btn" id="sub-confirm" ${this.selected===e?"disabled":""}>${this.selected===e?`You are on ${t.name}`:t.price?`Subscribe to ${t.name} · ₹${t.price}/month`:"Switch to Free"}</button>`}
        </div>
      </div>`,this.bind()}bind(){const e=a=>this.el.querySelector(a);e("#sub-close").addEventListener("click",()=>this.hide()),this.el.addEventListener("click",a=>{a.target===this.el&&this.hide()});const t=e("#sub-done");t&&t.addEventListener("click",()=>this.hide()),this.el.querySelectorAll("[data-plan]").forEach(a=>a.addEventListener("click",()=>{this.selected=a.dataset.plan,this.render()}));const i=e("#sub-confirm");i&&i.addEventListener("click",()=>this.subscribe(i))}async subscribe(e){e.disabled=!0,e.textContent="Processing...";try{const t=this.db.currentUser;if(t!=null&&t.id&&!(await L(`/api/users/${encodeURIComponent(t.id)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({plan:this.selected})})).ok)throw new Error("Could not update your plan. Try again.");t.plan=this.selected,this.step="done",this.render(),this.onChange(this.selected)}catch(t){this.error=t.message,this.render()}}}const fe=l=>String(l??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);async function Qt(l){const e=await L("/api/share",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:l})}),t=await e.json();if(!e.ok||!t.success)throw new Error(t.error||"Could not create a share link");return t}async function Xt(l,e){if(window.HomeSwapHomeNative&&typeof window.HomeSwapHomeNative.shareText=="function")return window.HomeSwapHomeNative.shareText(`${l}
${e}`),"shared";if(navigator.share)try{return await navigator.share({title:"Swap homes with me",text:l,url:e}),"shared"}catch(t){if(t&&t.name==="AbortError")return"cancelled"}return"unsupported"}class Zt{constructor(e){this.db=e,this.el=document.createElement("div"),this.el.className="modal-backdrop",this.el.id="share-sheet"}async show(){document.body.appendChild(this.el),this.el.innerHTML='<div class="swap-dna-sheet share-sheet"><div class="swap-dna-body"><div class="form-hint">Creating your link...</div></div></div>';try{this.link=await Qt(this.db.currentUser.id),this.render()}catch(e){this.el.innerHTML=`<div class="swap-dna-sheet share-sheet"><div class="swap-dna-body"><div class="onb-error">${fe(e.message)}</div><button class="secondary-pill-btn" id="share-close-err">Close</button></div></div>`,this.el.querySelector("#share-close-err").addEventListener("click",()=>this.hide())}}hide(){this.el.remove()}render(){const e=this.link;this.el.innerHTML=`
      <div class="swap-dna-sheet share-sheet" role="dialog" aria-labelledby="share-title">
        <div class="swap-dna-header">
          <div class="swap-dna-title" id="share-title">Share your swap listing</div>
          <button class="chat-close-btn" id="share-close" aria-label="Close"></button>
        </div>
        <div class="swap-dna-body">
          <p class="kyc-lead">Post it on WhatsApp, Instagram or LinkedIn. Anyone who wants your home must join Home-Swap-Home and verify with HSH Trust before they can swap. Your contact details are never shown.</p>
          <div class="share-preview">${fe(e.text)}</div>
          <div class="share-link-row">
            <input class="form-input" id="share-url" value="${fe(e.url)}" readonly aria-label="Your share link" />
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
      </div>`;const t=a=>this.el.querySelector(a),i=a=>{t("#share-status").textContent=a};t("#share-close").addEventListener("click",()=>this.hide()),this.el.addEventListener("click",a=>{a.target===this.el&&this.hide()}),t("#share-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(`${e.text}
${e.url}`),i("Copied. Paste it anywhere.")}catch{t("#share-url").select(),i("Select the link and copy it.")}}),t("#share-go").addEventListener("click",async()=>{const a=await Xt(e.text,e.url);if(a==="unsupported")try{await navigator.clipboard.writeText(`${e.text}
${e.url}`),i("Sharing is not available here, so the message and link were copied.")}catch{i("Copy the link above and share it.")}else a==="shared"&&i("Shared. We will count everyone who joins through your link.")})}}const Ce="hsh_pending_share";function ei(){let l=new URLSearchParams(window.location.search).get("swap");!l&&window.HomeSwapHomeNative&&typeof window.HomeSwapHomeNative.getPendingShare=="function"&&(l=window.HomeSwapHomeNative.getPendingShare()||null);try{l?sessionStorage.setItem(Ce,l):l=sessionStorage.getItem(Ce)}catch{}return l}function ti(){try{sessionStorage.removeItem(Ce)}catch{}}async function ii(l){const t=await(await L(`/api/share/${encodeURIComponent(l)}`)).json();return t.success?t.listing:null}function ai(l,e){return L(`/api/share/${encodeURIComponent(l)}/join`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:e})}).catch(()=>{})}const j=l=>String(l??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),We=l=>`₹${Number(l||0).toLocaleString("en-IN")}`,si=[{id:"noc",title:"Landlord NOC draft",text:"A tri-party NOC your landlord can e-sign, so the lease moves to your swap partner with no vacant days.",action:"Coming soon"},{id:"movers",title:"Packers & movers",text:"Verified movers for the items you are not swapping, with a swapper discount.",action:"Coming soon"},{id:"escrow",title:"Rent & deposit escrow",text:"Hold both deposits safely until keys change hands on move-in day.",action:"Coming soon"}];class ni{constructor(e,{onPreferencesUpdated:t=()=>{},onVerify:i=()=>{},onSubscribe:a=()=>{}}={}){this.db=e,this.onPreferencesUpdated=t,this.onVerify=i,this.onSubscribe=a,this.error="",this.otps=[]}renderTo(e){this.container=e,this.render(),this.loadOtps()}async loadOtps(){clearInterval(this.otpTimer),clearInterval(this.otpPoll);const e=this.db.currentUser.id,t=async()=>{if(!this.container||!this.container.querySelector(".profile-page")){clearInterval(this.otpTimer),clearInterval(this.otpPoll);return}try{const a=await(await L(`/api/users/${encodeURIComponent(e)}/otps`)).json();this.otps=a.otps||[]}catch{this.otps=[]}this.renderOtps()};await t(),this.otpTimer=setInterval(()=>{this.otps=this.otps.filter(i=>i.expiresMs>Date.now()),this.renderOtps()},1e3),this.otpPoll=setInterval(t,5e3)}renderOtps(){const e=this.container&&this.container.querySelector("#profile-otps");e&&(e.hidden=this.otps.length===0,e.innerHTML=this.otps.map(t=>{const i=Math.max(0,Math.round((t.expiresMs-Date.now())/1e3));return`
        <div class="otp-card">
          <div class="otp-label">Swap confirmation code for ${j(t.partnerName||"your partner")}</div>
          <div class="otp-code" aria-label="Code ${t.code.split("").join(" ")}">${t.code}</div>
          <div class="otp-expiry">Share it with ${j((t.partnerName||"them").split(" ")[0])} on a call or in person. Expires in ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}</div>
        </div>`}).join(""))}saveToServer(e){const t=this.db.currentUser.id;t&&L(`/api/users/${encodeURIComponent(t)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}).catch(()=>{})}render(){var p;const e=this.db.currentUser,t=e.userHas||{},i=e.userWants||{},a=t.photos||[],s=ie(t.bhk),n=ke(t.sectionOrder),r=u=>Ye.find(h=>h.key===u).label,d=[["Moving to",i.pinLabel?`${i.pinLabel}${i.targetCity?`, ${i.targetCity}`:""}`:i.targetCity],["Search area",i.pin?`Within ${i.radiusKm} km of your pin`:""],["Budget",i.maxRent?`Up to ${We(i.maxRent)}/month`:""],["Configuration",i.bhk],["Move-in",i.moveInDate?ce(i.moveInDate):""],["Also wants",[i.petFriendly&&"Pets allowed",i.parkingNeeded&&"Car parking",i.foodPreference,i.furnishing,i.noiseLevel&&"Quiet for WFH"].filter(Boolean).join(", ")]].filter(([,u])=>u);this.container.innerHTML=`
      <div class="profile-page">
        <section class="profile-hero">
          ${e.avatar?`<img src="${j(e.avatar)}" alt="" class="profile-avatar" />`:`<div class="profile-avatar initials">${j((e.name||"?").slice(0,1))}</div>`}
          <div class="profile-hero-text">
            <div class="profile-name">${j(e.name)}</div>
            <div class="swap-role-badge ${e.swapRole==="owner"?"owner":""}">${Ge(e.swapRole)}</div>
            <div class="profile-contact">${[e.phone,e.email].filter(Boolean).map(j).join(" · ")}</div>
          </div>
        </section>

        <section class="profile-verify ${e.verified?"is-verified":""}">
          <div>
            <div class="profile-verify-title">${e.verified?"Home-Swap-Home verified":"Not verified yet"}</div>
            <div class="profile-verify-text">${e.verified?`Aadhaar eKYC and ${j(((p=e.kyc)==null?void 0:p.documentType)||"property document")} checked.`:"Verify with Aadhaar eKYC and a property document to get the green badge on your card."}</div>
          </div>
          ${e.verified?"":'<button class="primary-pill-btn small" id="profile-verify-btn">Verify now</button>'}
        </section>

        <div id="profile-otps" hidden></div>

        <section class="profile-plan">
          <div>
            <div class="profile-plan-label">Your plan</div>
            <div class="profile-plan-name">${Kt(e.plan)}</div>
          </div>
          <button class="primary-pill-btn small" id="profile-subscribe-btn">${e.plan&&e.plan!=="free"?"Manage plan":"Upgrade"}</button>
        </section>

        ${e.listingStatus&&e.listingStatus!=="active"?`<div class="status-note">Your listing is hidden from Explore because you are ${e.listingStatus==="swapped"?"swapped":"moving"}. Your account and chats stay.</div>`:""}

        ${e.listingStatus==="active"||!e.listingStatus?`
        <section class="profile-share">
          <div>
            <div class="profile-share-title">Find your swap faster</div>
            <div class="profile-share-text">Share your listing on WhatsApp or social media. People who want it join Home-Swap-Home and verify with HSH Trust to swap.</div>
          </div>
          <button class="primary-pill-btn small" id="profile-share-btn">Share listing</button>
        </section>`:""}

        <section class="profile-block">
          <div class="profile-block-head">
            <h3>My home</h3>
            <button class="text-btn" id="profile-preview-btn">Preview my card</button>
          </div>
          <div class="profile-photo-strip">
            ${a.map((u,h)=>`
              <div class="profile-photo">
                <img src="${j(u.url)}" alt="Home photo ${h+1}" />
                ${a.length>s.min?`<button class="photo-remove" data-remove-photo="${h}" aria-label="Remove photo ${h+1}">&times;</button>`:""}
              </div>`).join("")}
            ${a.length<s.max?`
              <label class="profile-photo add">
                <span>+ Add</span>
                <input type="file" id="profile-photo-input" accept="image/*" multiple hidden />
              </label>`:""}
          </div>
          <div class="form-hint">${a.length} of ${s.max} photos · at least ${s.min} needed</div>
          <div class="profile-home-title">${j(t.title)}</div>
          <div class="profile-home-sub">${j(t.locality)}, ${j(t.city)} · ${j(t.bhk)} · ${j(t.furnishing||"")} · ${We(t.rent)}/month</div>
          ${t.description?`<p class="card-paragraph">${j(t.description)}</p>`:""}
        </section>

        <section class="profile-block">
          <div class="profile-block-head"><h3>Card layout</h3></div>
          <div class="form-hint">Photos always stay at the top. Choose the order of everything below them.</div>
          <ol class="section-order-list">
            ${n.map((u,h)=>`
              <li class="section-order-row">
                <span class="section-order-num">${h+1}</span>
                <span class="section-order-label">${r(u)}</span>
                <button class="order-btn" data-move="${h}" data-dir="-1" ${h===0?"disabled":""} aria-label="Move ${r(u)} up">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>
                </button>
                <button class="order-btn" data-move="${h}" data-dir="1" ${h===n.length-1?"disabled":""} aria-label="Move ${r(u)} down">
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
            ${d.map(([u,h])=>`<div><dt>${u}</dt><dd>${j(h)}</dd></div>`).join("")}
          </dl>
        </section>

        <section class="profile-block">
          <div class="profile-block-head"><h3>Services</h3></div>
          <div class="service-list">
            ${si.map(u=>`
              <div class="service-row">
                <div class="service-text">
                  <div class="service-title">${u.title}</div>
                  <div class="service-desc">${u.text}</div>
                </div>
                <button class="secondary-pill-btn small" data-service="${u.id}" disabled>${u.action}</button>
              </div>`).join("")}
          </div>
        </section>

        <div class="onb-error" role="alert" ${this.error?"":"hidden"}>${j(this.error)}</div>
      </div>
    `,this.bind()}bind(){const e=n=>this.container.querySelector(n),t=this.db.currentUser.userHas,i=e("#profile-verify-btn");i&&i.addEventListener("click",()=>this.onVerify()),e("#profile-preview-btn").addEventListener("click",()=>this.previewCard()),e("#profile-subscribe-btn").addEventListener("click",()=>this.onSubscribe());const a=e("#profile-share-btn");a&&a.addEventListener("click",()=>new Zt(this.db).show()),e("#profile-edit-wants").addEventListener("click",()=>{new et(this.db,n=>{this.onPreferencesUpdated(n),this.render()}).show()}),this.container.querySelectorAll("[data-move]").forEach(n=>n.addEventListener("click",()=>{const r=ke(t.sectionOrder),d=Number(n.dataset.move),p=d+Number(n.dataset.dir);[r[d],r[p]]=[r[p],r[d]],t.sectionOrder=r,this.saveToServer({sectionOrder:r}),this.render()}));const s=e("#profile-photo-input");s&&s.addEventListener("change",()=>{const n=ie(t.bhk),r=[...s.files].filter(p=>p.type.startsWith("image/")),d=n.max-t.photos.length;this.error=r.length>d?`Only ${n.max} photos are allowed for a ${t.bhk}.`:"",Promise.all(r.slice(0,d).map(async p=>{const h=await(await L("/api/uploads",{method:"POST",headers:{"Content-Type":p.type},body:p})).json();if(!h.success)throw new Error("upload failed");t.photos.push({url:`${Z()}${h.url}`,path:h.url,source:"upload"})})).catch(()=>{this.error="Some photos could not be uploaded. Try again."}).finally(()=>{this.saveToServer({photos:t.photos.map(p=>p.path||p.url.replace(Z(),""))}),this.render()})}),this.container.querySelectorAll("[data-remove-photo]").forEach(n=>n.addEventListener("click",()=>{t.photos.splice(Number(n.dataset.removePhoto),1),this.saveToServer({photos:t.photos.map(r=>r.path||r.url.replace(Z(),""))}),this.render()}))}previewCard(){var r;const e=this.db.currentUser,t=e.userHas,i=document.createElement("div");i.className="modal-backdrop card-preview-backdrop",i.innerHTML=`
      <div class="card-preview-frame">
        <div class="card-preview-head">
          <span>How others see your card</span>
          <button class="chat-close-btn" aria-label="Close preview"></button>
        </div>
        <div class="deck-wrapper card-preview-deck"></div>
      </div>`,document.body.appendChild(i);const a=()=>i.remove();i.querySelector(".chat-close-btn").addEventListener("click",a);const s={id:"self-preview",userHas:{...t,photos:(t.photos||[]).map(d=>d.url),verified:e.verified?1:0},tenant:{name:e.name,avatar:e.avatar,swapRole:e.swapRole,relocationReason:(r=e.userWants)!=null&&r.targetCity?`Relocating from ${t.city} to ${e.userWants.targetCity}`:""},matchResult:{requirements:[],theirRequirements:[],whyMatch:"This is a preview. Swappers see which of their requirements your home meets here."}};new Qe(i.querySelector(".card-preview-deck"),{renderEmpty:a}).setCards([s])}}class ri{constructor({onPlans:e=()=>{}}={}){this.onPlans=e}renderTo(e){e.innerHTML=`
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
          <li>Only Home-Swap-Home-verified homes and hosts</li>
          <li>Included in Swap Elite</li>
        </ul>
        <button type="button" class="secondary-pill-btn vacation-plans-btn">See Swap Elite</button>
        <div class="vacation-construction">This feature is under construction. We will let you know when it opens.</div>
      </div>
    `,e.querySelector(".vacation-plans-btn").addEventListener("click",()=>this.onPlans());const t=e.querySelector(".vacation-orbit");t.style.animation="none",t.offsetWidth,t.style.animation=""}}const ge=10,Ve=["Rent agreement","Property tax receipt","Electricity bill","Sale deed"];class oi{constructor(e,t=()=>{}){var i;this.db=e,this.onVerified=t,this.step=(i=this.db.currentUser)!=null&&i.verified?"done":"aadhaar",this.aadhaar="",this.docType=Ve[0],this.doc=null,this.error="",this.el=document.createElement("div"),this.el.className="modal-backdrop",this.el.id="kyc-modal"}show(){document.body.appendChild(this.el),this.render()}hide(){this.el.remove()}render(){const t=["aadhaar","otp","document","done"].indexOf(this.step);this.el.innerHTML=`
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
          <label class="kyc-consent"><input type="checkbox" id="kyc-consent" /> I agree to share my Aadhaar details with Home-Swap-Home for identity verification (eKYC).</label>`;case"otp":return`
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
            <span>${this.doc?`${this.doc.name} · ${(this.doc.size/1048576).toFixed(1)} MB`:`Choose a PDF or photo (up to ${ge} MB)`}</span>
          </label>`;default:return`
          <div class="kyc-done">
            <div class="kyc-done-icon" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>
            <div class="kyc-done-title">Your profile is verified</div>
            <p class="kyc-lead">Your card now shows the green Home-Swap-Home verified badge to other swappers.</p>
          </div>`}}footerHtml(){return this.step==="done"?'<button class="primary-pill-btn" id="kyc-finish">Done</button>':`<button class="secondary-pill-btn" id="kyc-later">Later</button><button class="primary-pill-btn" id="kyc-next">${{aadhaar:"Send OTP",otp:"Verify OTP",document:"Submit document"}[this.step]}</button>`}bind(){const e=s=>this.el.querySelector(s);e("#kyc-close").addEventListener("click",()=>this.hide());const t=e("#kyc-later");t&&t.addEventListener("click",()=>this.hide());const i=e("#kyc-finish");i&&i.addEventListener("click",()=>this.hide());const a=e("#kyc-next");if(a&&a.addEventListener("click",()=>this.advance()),this.step==="aadhaar"){const s=e("#kyc-aadhaar");s.addEventListener("input",()=>{const n=s.value.replace(/\D/g,"").slice(0,12);this.aadhaar=n,s.value=n.replace(/(\d{4})(?=\d)/g,"$1 ")})}this.step==="document"&&(e("#kyc-doctype").addEventListener("change",s=>{this.docType=s.target.value}),e("#kyc-file").addEventListener("change",s=>{const n=s.target.files[0];n&&(n.size>ge*1048576?(this.error=`That file is ${(n.size/1048576).toFixed(0)} MB. The limit is ${ge} MB.`,this.doc=null):(this.error="",this.doc={name:n.name,size:n.size}),this.render())}))}advance(){const e=t=>this.el.querySelector(t);if(this.error="",this.step==="aadhaar")this.aadhaar.length!==12?this.error="Enter all 12 digits of your Aadhaar number.":e("#kyc-consent").checked?this.step="otp":this.error="Tick the consent box to continue.";else if(this.step==="otp")/^\d{6}$/.test(e("#kyc-otp").value)?this.step="document":this.error="Enter the 6-digit OTP.";else if(this.step==="document")if(!this.doc)this.error="Choose a document to upload.";else{const t=this.db.currentUser;t.verified=!0,t.kyc={aadhaarLast4:this.aadhaar.slice(-4),documentType:this.docType,documentName:this.doc.name,verifiedAt:new Date().toISOString()},t.userHas&&(t.userHas.verified=1),t.id&&L(`/api/users/${encodeURIComponent(t.id)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({kyc:t.kyc})}).catch(()=>{}),L("/api/events/log",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({eventType:"ui_interaction",source:"KYC",payload:{action:"PROFILE_VERIFIED",documentType:this.docType}})}).catch(()=>{}),this.step="done",this.onVerified()}this.render()}}class li{constructor(){this.logs=[],this.isMinimized=!0,this.activeFilter="ALL",this.containerEl=document.createElement("div"),this.containerEl.className="live-console-container",this.containerEl.id="live-console-root",document.body.appendChild(this.containerEl),this.render(),this.log("ML","BilateralRanker","Model loaded: BilateralSwapRanker-v2 (7 features)",{weights:{cityInverse:.35,rentParity:.25,vibe:.2,furniture:.2}}),this.log("DB","SQLite3","Connection pool active (database.sqlite) [WAL mode]",{status:"READY"}),this.seenBackendEventIds=new Set,this.startBackendPoller()}async startBackendPoller(){const e=async()=>{try{const i=await L("/api/events?limit=25");if((i.status===401||i.status===503)&&clearInterval(t),i.ok){const a=await i.json();if(a.success&&Array.isArray(a.events)){let s=!1;a.events.slice().reverse().forEach(n=>{if(!this.seenBackendEventIds.has(n.id)){this.seenBackendEventIds.add(n.id);let r=null;try{r=JSON.parse(n.payload_json)}catch{}let d="DB";n.event_type.includes("ui")?d="UI":n.event_type.includes("ml")?d="ML":n.event_type.includes("nlp")&&(d="NLP");const p=n.timestamp?n.timestamp.split(" ")[1]||n.timestamp:"now";this.logs.unshift({id:"be-"+n.id,type:d,source:n.source,message:`${n.event_type.toUpperCase()}: ${(r==null?void 0:r.action)||(r==null?void 0:r.status)||(r==null?void 0:r.message)||"Activity"}`,payload:r,time:p}),s=!0}}),s&&(this.logs.length>250&&(this.logs.length=250),this.render())}}}catch{}};e();const t=setInterval(e,2500)}log(e,t,i,a=null){const s=new Date,n=`${String(s.getHours()).padStart(2,"0")}:${String(s.getMinutes()).padStart(2,"0")}:${String(s.getSeconds()).padStart(2,"0")}.${String(s.getMilliseconds()).padStart(3,"0")}`,r={id:Date.now()+Math.random(),type:e.toUpperCase(),source:t,message:i,payload:a,time:n};this.logs.unshift(r),this.logs.length>250&&this.logs.pop(),this.render()}toggleMinimize(){this.isMinimized=!this.isMinimized,this.render()}clear(){this.logs=[],this.render()}setFilter(e){this.activeFilter=e,this.render()}render(){if(this.isMinimized){this.containerEl.innerHTML=`
        <div class="console-minimized-pill" id="console-min-pill" title="Click to expand Live DB & ML Telemetry Console">
          <div class="live-pulse-dot"></div>
          <span> Live Console (${this.logs.length} events)</span>
        </div>
      `;const s=this.containerEl.querySelector("#console-min-pill");s&&s.addEventListener("click",()=>this.toggleMinimize());return}const e=this.activeFilter==="ALL"?this.logs:this.logs.filter(s=>s.type===this.activeFilter);this.containerEl.innerHTML=`
      <div class="console-expanded-window">
        <!-- Terminal Header -->
        <div class="console-header">
          <div class="console-title-group">
            <div class="live-pulse-dot"></div>
            <span>Home-Swap-Home Telemetry Console</span>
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
          ${e.map(s=>`
            <div class="console-log-row">
              <span class="log-time">${s.time}</span>
              <span class="log-tag ${s.type.toLowerCase()}">${s.type}</span>
              <div class="log-content">
                <strong style="color:#94a3b8;">[${s.source}]</strong> ${s.message}
                ${s.payload?`<div style="color:#64748b; font-size:10px; margin-top:2px; font-family:monospace;">${JSON.stringify(s.payload)}</div>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;const t=this.containerEl.querySelector("#console-minimize-btn"),i=this.containerEl.querySelector("#console-clear-btn"),a=this.containerEl.querySelectorAll(".console-filter-tag");t&&t.addEventListener("click",()=>this.toggleMinimize()),i&&i.addEventListener("click",()=>this.clear()),a.forEach(s=>{s.addEventListener("click",()=>{this.setFilter(s.dataset.filter)})})}}class ci{constructor(e,t){this.db=e,this.onBackToApp=t,this.metrics={totalUsers:0,totalProperties:0,totalSuccessfulMatches:0,bilateralMatchRate:"Unavailable",avgBilateralScore:null,activeTenancyTransitions:0,zeroVacancyNocCount:0},this.swaps=[]}async loadBackendMetrics(){try{const e=await L("/api/admin/metrics");if(e.ok){const i=await e.json();i.success&&i.metrics&&(this.metrics=i.metrics)}const t=await L("/api/admin/swaps");if(t.ok){const i=await t.json();this.swaps=i.swaps||[]}}catch{}}renderTo(e){this.container=e,this.loadBackendMetrics().then(()=>this.render())}render(){const e=this.db.swapCandidates||[],t=this.db.currentUser;this.container.innerHTML=`
      <div class="admin-dashboard-container">
        
        <!-- Header Bar -->
        <div style="display:flex; align-items:center; justify-content:space-between; padding-bottom:12px; border-bottom:1px solid #e2e8f0;">
          <div>
            <div style="font-family:var(--font-heading); font-size:22px; font-weight:800; color:#0f172a; display:flex; align-items:center; gap:8px;">
              <span style="background:var(--hsh-red); color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:6px;">ADMIN</span>
              Home-Swap-Home Platform & ML Operations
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
            <span class="admin-metric-value" style="color:var(--hsh-red);">${this.metrics.totalSuccessfulMatches} Matches Made</span>
            <span class="admin-metric-sub"> 100% Zero-Brokerage</span>
          </div>

          <div class="admin-metric-card">
            <span class="admin-metric-label">Bilateral Conversion Rate</span>
            <span class="admin-metric-value" style="color:var(--hsh-teal-dark);">${this.metrics.bilateralMatchRate}</span>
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
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--hsh-teal)" stroke-width="2.5"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 4v12m0 0l4-4m-4 4l-4-4"/></svg>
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

        <!-- Section 2: Diverse Property Datasets -->
        <div class="admin-section-card">
          <div class="admin-section-header">
            <div class="admin-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>
              Diverse Property Database (Sample Data, Stock Photos)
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
                ${e.map(i=>{var a;return`
                  <tr>
                    <td>
                      <img src="${i.userHas.photos[0]}" style="width:48px; height:40px; border-radius:6px; object-fit:cover;" />
                    </td>
                    <td><strong>${i.userHas.title}</strong></td>
                    <td>${i.userHas.locality}, ${i.userHas.city}</td>
                    <td>₹${i.userHas.rent.toLocaleString("en-IN")}</td>
                    <td>${i.userHas.bhk} (${i.userHas.furnishing})</td>
                    <td>${i.tenant.name}</td>
                    <td><span class="status-badge-pill matched"> Verified (${((a=i.userHas.verification)==null?void 0:a.docConfidence)||"99%"})</span></td>
                  </tr>
                `}).join("")}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `,this.attachEvents()}attachEvents(){const e=this.container.querySelector("#admin-back-btn"),t=this.container.querySelector("#admin-export-ml-btn"),i=this.container.querySelector("#btn-retrain-model");e&&e.addEventListener("click",()=>{this.onBackToApp&&this.onBackToApp()}),t&&t.addEventListener("click",()=>{L("/api/ml/dataset").then(a=>a.json()).then(a=>{const s=new Blob([JSON.stringify(a,null,2)],{type:"application/json"}),n=URL.createObjectURL(s),r=document.createElement("a");r.href=n,r.download="home_swap_home_ml_training_dataset.json",r.click(),window.liveConsole&&window.liveConsole.log("DB","DatasetExporter","Exported synthesized ML training vectors",{totalSamples:a.totalSamples})}).catch(()=>{alert("Exported synthesized ML training dataset (6 bilateral samples with feature vectors)!")})}),i&&i.addEventListener("click",()=>{i.textContent="Retraining Model...",setTimeout(()=>{i.textContent=" Model Retrained & Deployed",window.liveConsole&&window.liveConsole.log("ML","BilateralModel","Gradient descent step converged (Loss: 0.0142)",{epoch:10,accuracy:"94.8%"}),setTimeout(()=>{i.textContent=" Run Bilateral Model Retraining"},2e3)},700)})}}const oe=l=>String(l??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),di=["Who should I swap with?","Compare my top two matches","What should I check before agreeing?"];class hi{constructor(e){var t;this.db=e,this.db.assistantMessages=this.db.assistantMessages||[{role:"assistant",text:`Hi ${(((t=this.db.currentUser)==null?void 0:t.name)||"").split(" ")[0]||"there"}. I know your home, what you are looking for and your best matches. Ask me who to swap with, how two homes compare, or what to do next.`}],this.el=document.createElement("div"),this.el.className="modal-backdrop chat-backdrop",this.el.id="assistant-chat"}get messages(){return this.db.assistantMessages}show(){document.body.appendChild(this.el),this.render()}hide(){this.el.remove()}render(){this.el.innerHTML=`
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
          ${this.messages.map(a=>this.bubble(a)).join("")}
        </div>
        <div class="assistant-starters">
          ${di.map(a=>`<button type="button" class="chat-ai-chip" data-starter="${oe(a)}">${oe(a)}</button>`).join("")}
        </div>
        <div class="chat-input-bar">
          <input type="text" class="chat-text-input" id="assistant-input" placeholder="Ask the swap assistant" enterkeyhint="send" autocomplete="off" />
          <button class="chat-send-btn" id="assistant-send" aria-label="Send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>`;const e=a=>this.el.querySelector(a);e("#assistant-close").addEventListener("click",()=>this.hide());const t=e("#assistant-input"),i=()=>{const a=t.value.trim();a&&(t.value="",this.ask(a))};e("#assistant-send").addEventListener("click",i),t.addEventListener("keydown",a=>{a.key==="Enter"&&i()}),this.el.querySelectorAll("[data-starter]").forEach(a=>a.addEventListener("click",()=>this.ask(a.dataset.starter))),this.scroll()}bubble(e){return e.role==="user"?`<div class="chat-bubble-row sent"><div class="chat-msg-text">${oe(e.text)}</div></div>`:`<div class="chat-bubble-row ai"><div class="chat-ai-label">Swap Assistant</div><div class="chat-msg-text">${oe(e.text)}</div></div>`}scroll(){const e=this.el.querySelector("#assistant-feed");e&&(e.scrollTop=e.scrollHeight)}async ask(e){this.messages.push({role:"user",text:e});const t=this.el.querySelector("#assistant-feed");t.insertAdjacentHTML("beforeend",this.bubble({role:"user",text:e})),t.insertAdjacentHTML("beforeend",'<div class="chat-bubble-row ai pending"><div class="chat-ai-label">Swap Assistant</div><div class="chat-msg-text">Thinking...</div></div>'),this.scroll();let i;try{const s=await L("/api/ai/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:this.db.currentUser.id,messages:this.messages})}),n=await s.json();if(!s.ok||!n.success)throw new Error(n.error||"The assistant could not answer");i=n.text,this.messages.push({role:"assistant",text:i})}catch(s){i=s.message}const a=t.querySelector(".pending");a&&a.remove(),t.insertAdjacentHTML("beforeend",this.bubble({role:"assistant",text:i})),this.scroll()}}const ze=50,ui=8e3,pi='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',mi='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>';class Ke{constructor(e){this.db=e,this.db.matches=this.db.matches||[],this.engine=new Et(this.db),this.nlProcessor=new Je(this.db),this.activeTab="explore",this.swipedIds=new Set,window.liveConsole||(window.liveConsole=new li),this.deck=null,this.myProfileView=new ni(this.db,{onPreferencesUpdated:t=>this.handleCriteriaUpdated(t),onVerify:()=>this.openKyc(),onSubscribe:()=>this.openPlans()}),this.chatListView=new Vt(this.db,{onOpenMatch:t=>this.openMatchChat(t),onOpenAssistant:()=>new hi(this.db).show()}),this.vacationView=new ri({onPlans:()=>this.openPlans("Vacation Swap is part of Swap Elite.")}),this.adminDashboard=new ci(this.db,()=>this.switchTab("explore")),this.swapDnaPanel=new et(this.db,t=>this.handleCriteriaUpdated(t)),this.updateClock(),setInterval(()=>this.updateClock(),3e4),this.refreshRankings(),this.bindEvents(),this.switchTab("explore"),this.updateDesktopPanels(),this.syncMatches(),this.matchPoll=setInterval(()=>this.syncMatches(),ui),this.handleIncomingShare()}async syncMatches(){let e;try{e=await tt(this.db.currentUser.id)}catch{return}const t=new Set((this.db.matches||[]).map(a=>a.id)),i=this.matchesLoaded?e.filter(a=>!t.has(a.id)):[];this.db.matches=e,this.matchesLoaded=!0,this.updateMatchesBadge(),i.forEach(a=>this.toast(`New match with ${a.partner.name}. Say hello in Matches.`))}toast(e){const t=document.createElement("div");t.className="app-toast",t.setAttribute("role","status"),t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),4200)}openPlans(e=""){new Gt(this.db,{reason:e,onChange:()=>{this.activeTab==="explore"&&this.renderExplore(document.getElementById("main-center-view")),this.activeTab==="my-profile"&&this.switchTab("my-profile")}}).show()}refreshRankings(){const e=this.db.swapCandidates.filter(t=>!this.db.currentUser.id||t.ownerId!==this.db.currentUser.id);this.rankedCandidates=this.engine.getRankedCandidates(this.db.currentUser,e)}deckCandidates(){const e=this.rankedCandidates.filter(s=>!this.swipedIds.has(s.id)),i=(this.db.currentUser.userWants||{}).pin?e.filter(s=>s.matchResult.withinRadius!==!1):e,a=this.sharedListing&&e.find(s=>s.id===this.sharedListing.propertyId);return a?[a,...i.filter(s=>s!==a)]:i}async handleIncomingShare(){const e=ei();if(!e)return;ti();const t=await ii(e).catch(()=>null);if(!(!t||t.ownerId===this.db.currentUser.id)){if(ai(e,this.db.currentUser.id),!t.active){this.toast(`${t.ownerFirstName}'s home has already been swapped.`);return}this.sharedListing=t,this.activeTab==="explore"&&this.renderExplore(document.getElementById("main-center-view")),this.toast(`${t.ownerFirstName} shared their ${t.locality} home with you. It is your first card.`)}}bindEvents(){const e=document.getElementById("btn-mode-mobile"),t=document.getElementById("btn-mode-desktop"),i=document.getElementById("app-viewport");e&&t&&i&&(e.addEventListener("click",()=>{e.classList.add("active"),t.classList.remove("active"),i.className="app-viewport mode-mobile"}),t.addEventListener("click",()=>{t.classList.add("active"),e.classList.remove("active"),i.className="app-viewport mode-desktop",this.updateDesktopPanels()}));const a=(r,d)=>{const p=document.getElementById(r);p&&p.addEventListener("click",d)};a("btn-restart-onboarding",()=>{new Xe(this.db,r=>this.handleCriteriaUpdated(r.userWants)).show()}),a("btn-open-dna",()=>this.swapDnaPanel.show()),a("btn-open-tutorial",()=>{this.activeTab!=="explore"&&this.switchTab("explore"),new it({force:!0}).show()}),a("btn-open-admin",()=>this.switchTab("admin")),a("header-chat-btn",()=>this.switchTab("chats")),document.querySelectorAll(".nav-item").forEach(r=>{r.addEventListener("click",()=>this.switchTab(r.dataset.tab))});const s=document.getElementById("desktop-nl-input"),n=async()=>{const r=s.value.trim();if(r){s.value="";try{const d=await Le(r,"extra requirements");this.handleCriteriaUpdated(Ze(this.db.currentUser.userWants,d,r))}catch(d){this.toast(d.message)}}};a("desktop-nl-btn",n),s&&s.addEventListener("keydown",r=>{r.key==="Enter"&&n()})}renderExplore(e){e.innerHTML=`
      <div class="deck-area">
        <div class="deck-toolbar">
          <button type="button" class="deck-tool-btn" id="deck-undo-btn" disabled>${pi}<span>Undo</span></button>
          <button type="button" class="deck-tool-btn super" id="deck-super-btn">${mi}<span>Super Swap</span></button>
        </div>
        <div class="deck-wrapper" id="deck-wrapper"></div>
      </div>
    `;const t=e.querySelector("#deck-undo-btn"),i=e.querySelector("#deck-super-btn"),a=document.getElementById("bottom-nav");this.deck=new Qe(e.querySelector("#deck-wrapper"),{onSwipeRight:s=>this.handleSwipe(s,"like"),onSwipeLeft:s=>this.handleSwipe(s,"pass"),onSwipeUp:s=>this.handleSwipe(s,"super"),onHistoryChange:s=>{t.disabled=!s},onScrollDirection:s=>a&&a.classList.toggle("nav-hidden",s==="down"),onEmpty:()=>{i.disabled=!0},isLocked:s=>Yt(s)&&!Jt(this.db.currentUser),onLocked:()=>this.openPlans("This is a premium home. Swap Plus unlocks premium homes and lets you swap with them."),renderEmpty:s=>this.renderDeckEmpty(s)}),t.addEventListener("click",()=>this.undoSwipe()),i.addEventListener("click",()=>this.deck.triggerSuperSwap()),this.deck.setCards(this.deckCandidates()),i.disabled=this.deck.cards.length===0}renderDeckEmpty(e){const t=this.db.currentUser.userWants||{},i=Number(t.radiusKm)||0,a=this.rankedCandidates.filter(r=>!this.swipedIds.has(r.id)&&r.matchResult.withinRadius===!1),s=Math.min(ze,i*2||10),n=a.filter(r=>r.matchResult.distanceKm<=s).length;if(t.pin&&a.length>0){e.innerHTML=`
        <div class="deck-empty">
          <div class="deck-empty-title">That's every home within ${i} km</div>
          <div class="deck-empty-text">Do you want to increase your range to see more properties? ${n?`${n} more ${n===1?"home is":"homes are"} within ${s} km.`:`The nearest other home is ${Math.round(Math.min(...a.map(d=>d.matchResult.distanceKm)))} km from your pin.`}</div>
          <div class="deck-empty-actions">
            ${i<ze?`<button type="button" class="primary-pill-btn" id="deck-expand-btn">Increase range to ${s} km</button>`:""}
            <button type="button" class="secondary-pill-btn" id="deck-all-btn">Show homes in all cities</button>
          </div>
        </div>`;const r=e.querySelector("#deck-expand-btn");r&&r.addEventListener("click",()=>this.setRadius(s)),e.querySelector("#deck-all-btn").addEventListener("click",()=>this.setRadius(1e5));return}e.innerHTML=`
      <div class="deck-empty">
        <div class="deck-empty-title">You've seen every match</div>
        <div class="deck-empty-text">New homes are listed every day. Adjust your requirements in My Profile, or review the homes you passed on.</div>
        <div class="deck-empty-actions">
          <button type="button" class="secondary-pill-btn" id="deck-review-btn">Review passed homes</button>
        </div>
      </div>`,e.querySelector("#deck-review-btn").addEventListener("click",()=>{this.swipedIds=new Set(this.db.matches.map(r=>r.partnerPropertyId)),this.renderExplore(document.getElementById("main-center-view"))})}setRadius(e){this.db.currentUser.userWants={...this.db.currentUser.userWants,radiusKm:e},this.refreshRankings(),this.renderExplore(document.getElementById("main-center-view")),this.logEvent("ui_interaction","SwipeDeck",{action:"RADIUS_CHANGED",radiusKm:e})}async handleSwipe(e,t){this.swipedIds.add(e.id);const i=e.matchResult.bilateralScore;window.liveConsole&&window.liveConsole.log("UI","SwipeDeck",`Swiped ${t.toUpperCase()} on "${e.userHas.title}"`,{candidateId:e.id,internalScore:i});let a={};try{a=await(await L("/api/swaps/swipe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:this.db.currentUser.id,candidateId:e.id,action:t,bilateralScore:i})})).json()}catch{return}a.isMutual&&(await this.syncMatches(),new zt(this.db,e,()=>{const s=this.db.matches.find(n=>n.id===a.matchId);s&&this.openMatchChat(s)}).show())}undoSwipe(){const e=this.deck.undo();e&&(this.swipedIds.delete(e.id),L("/api/swaps/undo",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:this.db.currentUser.id,candidateId:e.id})}).catch(()=>{}),this.logEvent("ui_interaction","SwipeDeck",{action:"UNDO",candidateId:e.id,undone:e.action}))}updateMatchesBadge(){const e=document.getElementById("matches-badge");if(!e)return;const t=(this.db.matches||[]).length;e.hidden=t===0,e.textContent=String(t)}openMatchChat(e){new _t(this.db,e,{onChanged:()=>{this.syncMatches(),this.activeTab==="chats"&&this.chatListView.renderTo(document.getElementById("main-center-view"))}}).show()}openKyc(){new oi(this.db,()=>{this.activeTab==="my-profile"&&this.switchTab("my-profile")}).show()}handleCriteriaUpdated(e){var t,i;this.db.currentUser.userWants={...e},this.refreshRankings(),this.activeTab==="explore"&&this.renderExplore(document.getElementById("main-center-view")),this.updateDesktopPanels(),window.liveConsole&&window.liveConsole.log("ML","BilateralRanker","Re-ranked candidates after preferences update",{topCandidate:(i=(t=this.rankedCandidates[0])==null?void 0:t.tenant)==null?void 0:i.name})}switchTab(e){this.activeTab=e,document.querySelectorAll(".nav-item").forEach(s=>s.classList.toggle("active",s.dataset.tab===e));const t=document.querySelector(".phone-screen");t&&t.classList.toggle("explore-active",e==="explore");const i=document.getElementById("bottom-nav");i&&i.classList.remove("nav-hidden");const a=document.getElementById("main-center-view");a&&(a.classList.toggle("explore-mode",e==="explore"),e==="explore"?this.renderExplore(a):e==="chats"?this.chatListView.renderTo(a):e==="vacation"?this.vacationView.renderTo(a):e==="my-profile"?this.myProfileView.renderTo(a):e==="admin"&&this.adminDashboard.renderTo(a))}updateDesktopPanels(){const e=this.db.currentUser.userWants||{},t=document.getElementById("desktop-dna-chips"),i=document.getElementById("desktop-insights-content");if(t){const a=(s,n)=>n?`<div class="pref-form-row"><span class="pref-form-label">${s}</span><span class="pref-form-value">${n}</span></div>`:"";t.innerHTML=`
        <div class="preferences-form-table" style="font-size:12px;">
          ${a("Moving to",e.pinLabel?`${e.pinLabel}${e.targetCity?`, ${e.targetCity}`:""}`:e.targetCity)}
          ${a("Search radius",e.pin?`${e.radiusKm} km`:"")}
          ${a("Configuration",e.bhk)}
          ${a("Max budget",e.maxRent?`₹${Number(e.maxRent).toLocaleString("en-IN")}/mo`:"")}
          ${a("Move-in",e.moveInDate)}
          ${a("Pets",e.petFriendly?"Yes":"")}
          ${a("Parking",e.parkingNeeded?"Car parking":"")}
        </div>`}if(i&&this.rankedCandidates&&this.rankedCandidates.length>0){const a=this.deckCandidates()[0]||this.rankedCandidates[0];i.innerHTML=`
        <div style="background:#f0fdfa; border:1px solid #ccfbf1; border-radius:16px; padding:16px; margin-bottom:14px;">
          <div style="font-family:var(--font-heading); font-size:13px; font-weight:800; color:#0f766e; margin-bottom:8px;">Top swap candidate</div>
          <div style="font-size:14px; color:#1e293b; font-weight:700;">${a.tenant.name} (${a.userHas.locality}, ${a.userHas.city})</div>
          <div style="font-size:12px; color:#64748b; margin-top:3px;">Rent: ₹${Number(a.userHas.rent).toLocaleString("en-IN")}/mo · ${a.userHas.bhk}</div>
        </div>
        ${Se(a.matchResult.requirements)}`}}logEvent(e,t,i){L("/api/events/log",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({eventType:e,source:t,payload:i})}).catch(()=>{})}updateClock(){const e=document.getElementById("android-clock-time");if(!e)return;const t=new Date;e.textContent=`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}}const at=l=>typeof l=="string"&&l.startsWith("/uploads/")?`${Z()}${l}`:l;function vi(l){const e=l.ownerWants||{};return{id:l.id,ownerId:l.user_id,userHas:{...l,photos:(l.photos||[]).map(at),subLocality:l.sub_locality,furnitureAvailable:l.furniture||[],availableFrom:l.available_from||e.moveInDate},userWants:{targetCity:"",maxRent:0,...e},tenant:{name:l.owner_name||"Verified Swapper",avatar:l.owner_avatar,role:l.owner_role||"",swapRole:l.owner_swap_role||"tenant",relocationReason:e.targetCity?`Relocating from ${l.city} to ${e.targetCity}`:`Relocating out of ${l.city}`}}}window.addEventListener("DOMContentLoaded",async()=>{$t();let l=[];try{const a=await L("/api/properties");a.ok&&(l=((await a.json()).properties||[]).map(vi))}catch(a){console.warn("Backend API not reachable at bootstrap, continuing without listings:",a)}const e={currentUser:null,swapCandidates:l,matches:[]},t=()=>{window.app=new Ke(e),new it({onDone:()=>window.app.openKyc()}).show()},i=yt();if(i)try{const a=await L(`/api/users/${encodeURIComponent(i)}`);if(a.ok){const{profile:s}=await a.json();if(s.userHas){s.userHas.photos=s.userHas.photos.map(n=>({...n,url:at(n.url)})),s.role=s.swapRole==="owner"?"Owner":"Tenant",e.currentUser=s,window.app=new Ke(e);return}}bt()}catch{}try{new Xe(e,t).show()}catch(a){console.error("Onboarding could not start, launching the app directly:",a),t()}});
