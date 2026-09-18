(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={currentUser:{id:`user-current-001`,name:`Aditya Sharma`,phone:`+91 98765 43210`,email:`aditya.sharma@techcorp.in`,avatar:`https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,role:`Staff Software Engineer`,verifiedStatus:{isVerified:!0,badge:`NoBroker Swap Verified`,tenancyDocVerified:!0,irisScanStatus:`Matched 99.4%`,landlordConsentReceived:!0,verifiedDate:`18 Sep 2026`},userHas:{propertyId:`blr-kora-402`,title:`Sunlit 2BHK with Lush Balcony & Work Pod`,city:`Bangalore`,locality:`Koramangala 4th Block`,address:`Tranquil Heights, 4th Cross, Koramangala 4th Block, Bengaluru`,rent:36500,deposit:1e5,bhk:`2 BHK`,sqft:1200,floor:`3rd of 4 Floors (Lift available)`,furnishing:`Fully Furnished`,availableFrom:`2026-11-01`,societyName:`Tranquil Residency Koramangala`,photos:[`https://images.nobroker.in/images/ff808181681cb78101681ce5bb8925be/ff808181681cb78101681ce5bb8925be_75956_503526_medium.jpg`,`https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg`,`https://images.nobroker.in/images/ff80818166c599b50166c8733ae94c4e/ff80818166c599b50166c8733ae94c4e_762880_874396_medium.jpg`],vibe:{petFriendly:!0,foodPreference:`All Welcome (Non-Veg OK)`,alcoholPolicy:`Permitted responsibly`,noiseLevel:`Very Peaceful / WFH Haven`,landlordVibe:`Super Chill NRI Owner (Singapore, zero intrusion, UPI payments)`,parking:`1 Covered Car + 1 Bike`},furnitureToSwap:[`L-Shaped 5 Seater Linen Sofa`,`Sheesham Wood 4-Seater Dining Table`,`LG 260L Inverter Refrigerator`,`King Size Teak Bed with Ortho Mattress`,`Dual Monitor Standing Desk with Chair`],amenities:[`100% DG Power Backup`,`Gated 24/7 Security & CCTV`,`High-Speed ACT Fiber 300 Mbps`,`Piped Gas Connection`,`Balcony Planters`]},userWants:{targetCity:`Pune`,preferredLocalities:[`Koregaon Park`,`Kalyani Nagar`,`Viman Nagar`],bhk:`2 BHK`,minRent:3e4,maxRent:4e4,rentParityTolerance:3500,furnishing:`Fully Furnished`,moveInDate:`2026-11-01`,petFriendly:!0,foodPreference:`Non-Veg Friendly`,alcoholPolicy:`Allowed`,noiseLevel:`Peaceful / WFH Friendly`,parkingNeeded:`Covered Car Parking`,willingToSwapFurniture:!0,customCriteria:[`Good balcony with natural sunlight`,`Quiet neighborhood for remote calls`,`Reliable society power backup`],llmSummaryPrompt:`Moving to Pune near Koregaon Park in Nov. Need furnished 2BHK under ₹40k, pet-friendly, non-veg ok, with parking and reliable power backup.`}},swapCandidates:[{id:`candidate-pune-01`,tenant:{name:`Priya Deshmukh`,role:`Principal Product Manager`,company:`PayEdge India`,avatar:`https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80`,rating:4.95,swapsCompleted:1,relocationReason:`Promoted to lead Bangalore Fintech Core org at Koramangala. Relocating permanently!`},userHas:{propertyId:`pne-kp-101`,title:`Designer Sunlit 2BHK in Koregaon Park Lane 5`,city:`Pune`,locality:`Koregaon Park`,subLocality:`Lane 5 (Near German Bakery)`,address:`Gulmohar Enclave, Lane 5, Koregaon Park, Pune`,rent:38e3,deposit:9e4,bhk:`2 BHK`,sqft:1260,floor:`2nd Floor with Garden View`,furnishing:`Fully Furnished`,availableFrom:`2026-11-01`,societyName:`Gulmohar Woods Gated Society`,photos:[`https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg`,`https://images.nobroker.in/images/8aa999cc9f5f8bc1019f5f993c700751/8aa999cc9f5f8bc1019f5f993c700751_83296_188027_medium.jpg`,`https://images.nobroker.in/images/8a9f80ed702fec3b0170329ec5dc4e4e/8a9f80ed702fec3b0170329ec5dc4e4e_9722_150221_medium.jpg`,`https://images.nobroker.in/images/8a9f9d82773292a40177333489713b57/8a9f9d82773292a40177333489713b57_35360_684197_medium.jpg`],vibe:{petFriendly:!0,foodPreference:`All Welcome (Non-Veg OK)`,alcoholPolicy:`Allowed`,noiseLevel:`Peaceful / WFH Friendly`,landlordVibe:`Chill Senior Advocate (Visits only for annual agreement renewal, zero hassle)`,parking:`Covered Car Parking`},furnitureAvailable:[`Teakwood 5-Seater Sofa`,`Custom Solid Wood 4-Seater Dining Set`,`Bosch 7kg Front-Load Washing Machine`,`Queen Size Bed with Orthopedic Mattress`,`Solid Oak Work Desk + Ergonomic Chair`],amenities:[`Clubhouse & Gym`,`24/7 Full Power Backup`,`Covered Basement Car Park`,`Jio Fiber 300 Mbps Ready`,`Spacious Balcony with Tree Canopy View`,`EV Two-Wheeler Charging Point`],verification:{verified:!0,badge:`NoBroker Swap Verified`,docConfidence:`99.2%`,irisStatus:`VERIFIED`,tenancyClean:!0}},userWants:{targetCity:`Bangalore`,preferredLocalities:[`Koramangala`,`HSR Layout`,`Indiranagar`],bhk:`2 BHK`,minRent:34e3,maxRent:39e3,furnishing:`Fully Furnished`,moveInDate:`2026-11-01`,petFriendly:!0,foodPreference:`Non-Veg Friendly`,willingToSwapFurniture:!0}},{id:`candidate-pune-02`,tenant:{name:`Rohan & Ananya Kulkarni`,role:`Engineering Manager & UX Researcher`,company:`Atlassian / Razorpay`,avatar:`https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80`,rating:4.88,swapsCompleted:0,relocationReason:`Relocating to Bangalore Koramangala HQ for executive tenure.`},userHas:{propertyId:`pne-vm-102`,title:`Lakeside 2BHK with Terrace Lounge in Viman Nagar`,city:`Pune`,locality:`Viman Nagar`,subLocality:`Near Symbiosis Campus & Datta Mandir Chowk`,address:`Silver Crest Residences, Viman Nagar, Pune`,rent:34500,deposit:85e3,bhk:`2 BHK`,sqft:1180,floor:`5th of 8 Floors (Double Lifts)`,furnishing:`Fully Furnished`,availableFrom:`2026-11-05`,societyName:`Silver Crest Grand Heights`,photos:[`https://images.nobroker.in/images/8aa99c3ca09fb14501a0a03b325c5493/8aa99c3ca09fb14501a0a03b325c5493_42638_250190_medium.jpg`,`https://images.nobroker.in/images/8aa9bfa5a0a0561c01a0a0dd70c1303c/8aa9bfa5a0a0561c01a0a0dd70c1303c_167293_269702_medium.jpg`,`https://images.nobroker.in/images/8a9f82e2a02d89e401a02d8f0b260067/8a9f82e2a02d89e401a02d8f0b260067_33722_606338_medium.jpg`],vibe:{petFriendly:!0,foodPreference:`All Welcome (Non-Veg OK)`,alcoholPolicy:`Allowed`,noiseLevel:`Peaceful Society`,landlordVibe:`Very cooperative tech mentor (living in London)`,parking:`Covered Car Parking`},furnitureAvailable:[`Sony 55-inch 4K Smart TV`,`Sectional Velvet Sofa`,`Queen Size Storage Bed`,`Microwave & Convection Oven`,`Study Corner & Bookcase`],amenities:[`Swimming Pool & Badminton Court`,`24/7 Security with MyGate App`,`100% Generator Backup`,`Open Sky Balcony`,`Children Playground`],verification:{verified:!0,badge:`NoBroker Swap Verified`,docConfidence:`98.9%`,irisStatus:`VERIFIED`,tenancyClean:!0}},userWants:{targetCity:`Bangalore`,preferredLocalities:[`Koramangala`,`BTM Layout`,`HSR Layout`],bhk:`2 BHK`,minRent:33e3,maxRent:38e3,furnishing:`Fully Furnished`,moveInDate:`2026-11-05`,petFriendly:!0,foodPreference:`All Welcome`,willingToSwapFurniture:!0}},{id:`candidate-pune-03`,tenant:{name:`Tanvi Mehta`,role:`Design Lead`,company:`Studio Indigo`,avatar:`https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80`,rating:4.92,swapsCompleted:2,relocationReason:`Setting up design practice in Bangalore (Indiranagar / Koramangala).`},userHas:{propertyId:`pne-kn-103`,title:`Artisan 2BHK with Wraparound Balcony in Kalyani Nagar`,city:`Pune`,locality:`Kalyani Nagar`,subLocality:`Near Joggers Park & Fortaleza`,address:`Fortaleza Court, Central Avenue, Kalyani Nagar, Pune`,rent:39e3,deposit:95e3,bhk:`2 BHK`,sqft:1320,floor:`3rd Floor`,furnishing:`Fully Furnished`,availableFrom:`2026-11-01`,societyName:`Fortaleza Premium Co-op Society`,photos:[`https://images.nobroker.in/images/8a9f97838bb7024e018bb7d93e017d56/8a9f97838bb7024e018bb7d93e017d56_6320_47811_medium.jpg`,`https://images.nobroker.in/images/8a9f923673805ace017380e5da693dd3/8a9f923673805ace017380e5da693dd3_59580_280028_medium.jpg`,`https://images.nobroker.in/images/ff8081814e92b691014e9a77706d29c6/ff8081814e92b691014e9a77706d29c6_13820_538161_medium.jpg`],vibe:{petFriendly:!0,foodPreference:`All Welcome`,alcoholPolicy:`Allowed`,noiseLevel:`Artistic & Quiet`,landlordVibe:`Remote Owner, zero interference`,parking:`Covered Car Parking`},furnitureAvailable:[`Custom Cane & Oak Wood Living Suite`,`Solid Sheesham Dining Bench Set`,`Double Door Frost-Free Refrigerator`,`Queen Size Canopy Bed`,`Ergonomic Drafting Table`],amenities:[`Joggers Park View Balcony`,`24/7 Water & Power Backup`,`Clubhouse & Squash Court`,`Covered Stilt Parking`],verification:{verified:!0,badge:`NoBroker Swap Verified`,docConfidence:`99.0%`,irisStatus:`VERIFIED`,tenancyClean:!0}},userWants:{targetCity:`Bangalore`,preferredLocalities:[`Koramangala`,`Indiranagar`,`Domlur`],bhk:`2 BHK`,minRent:35e3,maxRent:4e4,furnishing:`Fully Furnished`,moveInDate:`2026-11-01`,petFriendly:!0,foodPreference:`Non-Veg Friendly`,willingToSwapFurniture:!0}},{id:`candidate-pune-04`,tenant:{name:`Vikram & Sanya Malhotra`,role:`Solutions Architect`,company:`AWS India`,avatar:`https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80`,rating:4.75,swapsCompleted:0,relocationReason:`Moving to Bangalore East for tech park assignment.`},userHas:{propertyId:`pne-baner-104`,title:`Spacious 2.5 BHK High-Rise with Sunset Deck in Baner`,city:`Pune`,locality:`Baner`,subLocality:`Pan Card Club Road`,address:`Aura Grande, Baner, Pune`,rent:36e3,deposit:8e4,bhk:`2.5 BHK`,sqft:1380,floor:`9th of 14 Floors`,furnishing:`Semi Furnished`,availableFrom:`2026-11-10`,societyName:`Aura Grande Society`,photos:[`https://images.nobroker.in/images/8a9f8e8395c31a500195c32bc12105d1/8a9f8e8395c31a500195c32bc12105d1_75534_914984_medium.jpg`,`https://images.nobroker.in/images/ff80818160792cc001608818bbed6777/ff80818160792cc001608818bbed6777_2596_76475_medium.jpg`],vibe:{petFriendly:!1,foodPreference:`Pure Veg Preferred`,alcoholPolicy:`Moderate`,noiseLevel:`Quiet`,landlordVibe:`Traditional family owner living nearby`,parking:`Covered Car Parking`},furnitureAvailable:[`Modular Kitchen & Chimney`,`Wardrobes in all bedrooms`,`Geysers & Light fixtures`],amenities:[`Sky Gymnasium`,`Power Backup`,`CCTV Security`],verification:{verified:!0,badge:`NoBroker Swap Verified`,docConfidence:`97.5%`,irisStatus:`VERIFIED`,tenancyClean:!0}},userWants:{targetCity:`Bangalore`,preferredLocalities:[`Whitefield`,`Sarjapur`,`Koramangala`],bhk:`2 BHK`,minRent:33e3,maxRent:39e3,furnishing:`Semi Furnished`,moveInDate:`2026-11-10`,petFriendly:!1,foodPreference:`Pure Veg`}},{id:`candidate-mum-05`,tenant:{name:`Kabir Mathur`,role:`Creative Producer`,company:`Netflix India`,avatar:`https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80`,rating:4.85,swapsCompleted:1,relocationReason:`Relocating to Bangalore Indiranagar / Koramangala for media tech startup.`},userHas:{propertyId:`mum-bd-105`,title:`Chic Sea-Breeze 2BHK in Bandra West (Perry Cross)`,city:`Mumbai`,locality:`Bandra West`,subLocality:`Perry Cross Road`,address:`Ocean Breeze Apartments, Bandra West, Mumbai`,rent:58e3,deposit:15e4,bhk:`2 BHK`,sqft:980,floor:`4th Floor`,furnishing:`Fully Furnished`,availableFrom:`2026-11-01`,societyName:`Ocean Breeze CHS`,photos:[`https://images.nobroker.in/images/ff8081815ed194d2015ee049312734b1/ff8081815ed194d2015ee049312734b1_87549_462776_medium.jpg`,`https://images.nobroker.in/images/8a9fba82878d629e01878d9b405a1bc9/8a9fba82878d629e01878d9b405a1bc9_856972_575141_medium.jpg`],vibe:{petFriendly:!0,foodPreference:`All Welcome`,alcoholPolicy:`Allowed`,noiseLevel:`Lively yet sound-insulated`,landlordVibe:`Celebrity architect owner, totally hands-off`,parking:`Open Society Parking`},furnitureAvailable:[`Scandinavian Style Sofa`,`Bose Surround System`,`Italian Marble Dining Table`,`Plush King Bed`],amenities:[`Sea Breeze Balcony`,`Lift`,`Security`,`Piped Gas`],verification:{verified:!0,badge:`NoBroker Swap Verified`,docConfidence:`99.5%`,irisStatus:`VERIFIED`,tenancyClean:!0}},userWants:{targetCity:`Bangalore`,preferredLocalities:[`Koramangala`,`Indiranagar`],bhk:`2 BHK`,minRent:35e3,maxRent:45e3,furnishing:`Fully Furnished`,moveInDate:`2026-11-01`,petFriendly:!0}}],activeMatches:[{candidateId:`candidate-pune-01`,matchDate:`Today at 2:15 PM`,bilateralScore:97,status:`Active Discussion`,step:2,messages:[{id:`m-1`,sender:`system`,text:`🎉 It's a Mutual Swap Match! Aditya's Koramangala Flat ⇄ Priya's Koregaon Park Flat. Both have verified tenancy agreements & landlord approval.`,time:`2:15 PM`},{id:`m-2`,sender:`priya`,text:`Hi Aditya! Super excited to match with your Koramangala 4th Block flat. I love that it has a DG power backup and space for WFH calls.`,time:`2:18 PM`},{id:`m-3`,sender:`user`,text:`Hey Priya! Your Koregaon Park flat looks spectacular, especially the lane 5 location and that canopy balcony view. Are you moving early November?`,time:`2:20 PM`},{id:`m-4`,sender:`priya`,text:`Yes, exactly on November 1st! Also, would you be interested in swapping living room furniture? My Bosch front-load washer and teak sofa fit your apartment plan perfectly.`,time:`2:22 PM`}]}]},t=class{constructor(e){this.db=e}evaluateBilateralMatch(e,t){let n=e.userWants,r=e.userHas,i=t.userHas,a=t.userWants,o=this._calculateUnilateralScore(n,i),s=this._calculateUnilateralScore(a,r),c=Math.round(Math.sqrt(o.totalScore*s.totalScore));return c>99&&(c=99),c<20&&(c=20),{bilateralScore:c,forwardScore:o.totalScore,reverseScore:s.totalScore,fulfilledTicks:o.ticks,unfulfilledCriteria:o.unfulfilled,breakdown:{locationFit:Math.round((o.breakdown.location+s.breakdown.location)/2),rentParity:Math.round((o.breakdown.rent+s.breakdown.rent)/2),vibeRules:Math.round((o.breakdown.vibe+s.breakdown.vibe)/2),furnitureTiming:Math.round((o.breakdown.timing+s.breakdown.timing)/2)},whyMatch:this._generateExplainabilitySummary(e,t,o,s,c)}}getRankedCandidates(e,t){return t.map(t=>{let n=this.evaluateBilateralMatch(e,t);return{...t,matchResult:n}}).sort((e,t)=>t.matchResult.bilateralScore-e.matchResult.bilateralScore)}_calculateUnilateralScore(e,t){let n=[],r=[],i={location:0,rent:0,vibe:0,timing:0};e.targetCity.toLowerCase()===t.city.toLowerCase()?(i.location+=22,e.preferredLocalities&&e.preferredLocalities.some(e=>t.locality.toLowerCase().includes(e.toLowerCase())||t.subLocality&&t.subLocality.toLowerCase().includes(e.toLowerCase()))?(i.location+=13,n.push({key:`locality`,label:`${t.locality} (Preferred Locality)`,category:`location`})):(i.location+=5,n.push({key:`city`,label:`${t.city} City Hub`,category:`location`}))):r.push({key:`city`,label:`Different City (${t.city} vs ${e.targetCity})`});let a=t.rent;a<=e.maxRent&&(!e.minRent||a>=e.minRent)?(i.rent=25,n.push({key:`rent`,label:`₹${a.toLocaleString(`en-IN`)}/mo (Within Budget)`,category:`financial`})):a>e.maxRent&&a<=e.maxRent+(e.rentParityTolerance||3e3)?(i.rent=18,n.push({key:`rent_close`,label:`₹${a.toLocaleString(`en-IN`)}/mo (Near Parity +₹${(a-e.maxRent).toLocaleString(`en-IN`)})`,category:`financial`})):(i.rent=8,r.push({key:`rent`,label:`Exceeds Budget (₹${a.toLocaleString(`en-IN`)}/mo)`}));let o=0;!e.bhk||e.bhk===t.bhk?(o+=6,n.push({key:`bhk`,label:`${t.bhk} ${t.furnishing||``}`,category:`vibe`})):r.push({key:`bhk`,label:`${t.bhk} (Looking for ${e.bhk})`}),e.petFriendly?t.vibe&&t.vibe.petFriendly?(o+=6,n.push({key:`pets`,label:`Pet-Friendly (Dogs & Cats OK)`,category:`vibe`})):r.push({key:`pets`,label:`Pets Not Allowed by Society`}):o+=6,e.foodPreference?e.foodPreference===`Pure Veg`&&t.vibe&&t.vibe.foodPreference===`Pure Veg Preferred`?(o+=5,n.push({key:`food`,label:`Pure Veg Friendly`,category:`vibe`})):e.foodPreference.includes(`Non-Veg`)&&t.vibe&&t.vibe.foodPreference.includes(`Non-Veg`)?(o+=5,n.push({key:`food`,label:`Non-Veg Friendly (No Restrictions)`,category:`vibe`})):o+=3:o+=5,e.parkingNeeded?t.vibe&&t.vibe.parking&&t.vibe.parking.toLowerCase().includes(`car`)?(o+=4,n.push({key:`parking`,label:t.vibe.parking,category:`vibe`})):r.push({key:`parking`,label:`No Dedicated Car Park`}):o+=4,e.noiseLevel&&t.vibe&&t.vibe.noiseLevel&&(o+=4,n.push({key:`wfh`,label:`${t.vibe.noiseLevel}`,category:`vibe`})),i.vibe=Math.min(25,o);let s=0;return(t.furnishing===e.furnishing||t.furnishing===`Fully Furnished`)&&(s+=8,n.push({key:`furnishing`,label:`${t.furnishing} Setup Ready`,category:`timing`})),e.willingToSwapFurniture&&t.furnitureAvailable&&t.furnitureAvailable.length>0&&(s+=4,n.push({key:`furniture_swap`,label:`Furniture Exchange Ready`,category:`timing`})),t.availableFrom&&e.moveInDate&&(s+=3,n.push({key:`move_in`,label:`Move-in: ${t.availableFrom}`,category:`timing`})),i.timing=Math.min(15,s),{totalScore:i.location+i.rent+i.vibe+i.timing,breakdown:i,ticks:n,unfulfilled:r}}_generateExplainabilitySummary(e,t,n,r,i){let a=t.tenant.name.split(` `)[0];e.userHas.city;let o=t.userHas.city;return`High bilateral swap probability (${i}%). ${a} wants your ${e.userHas.locality} flat for her Bangalore relocation, while her ${t.userHas.locality} flat matches your ${o} budget, pet-friendliness, and move-in timeline.`}},n=class{constructor(e){this.db=e,this.conversationHistory=[],this.extractedPayload={...e.currentUser.userWants}}processOnboardingMessage(e){let t=e.trim();this.conversationHistory.push({sender:`user`,text:t});let n=t.toLowerCase();n.includes(`pune`)?this.extractedPayload.targetCity=`Pune`:n.includes(`mumbai`)||n.includes(`bombay`)?this.extractedPayload.targetCity=`Mumbai`:n.includes(`hyderabad`)?this.extractedPayload.targetCity=`Hyderabad`:n.includes(`delhi`)||n.includes(`gurgaon`)||n.includes(`ncr`)?this.extractedPayload.targetCity=`Delhi NCR`:(n.includes(`bangalore`)||n.includes(`bengaluru`))&&(this.extractedPayload.targetCity=`Bangalore`);let r=[];(n.includes(`koregaon`)||n.includes(`kp`))&&r.push(`Koregaon Park`),n.includes(`kalyani`)&&r.push(`Kalyani Nagar`),n.includes(`viman`)&&r.push(`Viman Nagar`),n.includes(`baner`)&&r.push(`Baner`),(n.includes(`wakad`)||n.includes(`hinjewadi`))&&r.push(`Wakad / Hinjewadi`),r.length>0&&(this.extractedPayload.preferredLocalities=r);let i=n.match(/([1-4])\s*(bhk|bed|bedroom)/i);i&&(this.extractedPayload.bhk=`${i[1]} BHK`);let a=n.match(/(under|below|around|upto|within)?\s*([1-9][0-9])\s*k/i),o=n.match(/₹?\s*([2-9][0-9],?[0-9]{3})/);if(a){let e=parseInt(a[2],10)*1e3;this.extractedPayload.maxRent=e,this.extractedPayload.minRent=e-8e3}else if(o){let e=parseInt(o[1].replace(/,/g,``),10);this.extractedPayload.maxRent=e,this.extractedPayload.minRent=e-7e3}(n.includes(`pet`)||n.includes(`dog`)||n.includes(`cat`))&&(this.extractedPayload.petFriendly=!n.includes(`no pet`)&&!n.includes(`not pet`)),n.includes(`pure veg`)||n.includes(`only veg`)||n.includes(`jain`)?this.extractedPayload.foodPreference=`Pure Veg`:(n.includes(`non veg`)||n.includes(`non-veg`)||n.includes(`any food`))&&(this.extractedPayload.foodPreference=`Non-Veg Friendly`),(n.includes(`car park`)||n.includes(`car`)||n.includes(`parking`))&&(this.extractedPayload.parkingNeeded=`Covered Car Parking`),(n.includes(`furniture`)||n.includes(`sofa`)||n.includes(`bed`)||n.includes(`swap furniture`))&&(this.extractedPayload.willingToSwapFurniture=!0),n.includes(`balcony`)&&!this.extractedPayload.customCriteria.includes(`Spacious balcony with sunlight`)&&this.extractedPayload.customCriteria.push(`Spacious balcony with sunlight`),(n.includes(`wfh`)||n.includes(`power backup`)||n.includes(`quiet`))&&!this.extractedPayload.customCriteria.includes(`100% DG power backup & quiet WFH environment`)&&this.extractedPayload.customCriteria.push(`100% DG power backup & quiet WFH environment`);let s=``,c=!1;return this.extractedPayload.maxRent?this.extractedPayload.willingToSwapFurniture===void 0?s=`Perfect, rent capped at ₹${this.extractedPayload.maxRent.toLocaleString(`en-IN`)}. Would you also be open to swapping large furniture (like sofas, dining set, or washing machine) with your swap candidate to save moving costs?`:(c=!0,s=`All set! I have synthesized your swap profile for ${this.extractedPayload.targetCity} (${(this.extractedPayload.preferredLocalities||[]).join(`, `)}), ${this.extractedPayload.bhk}, max rent ₹${this.extractedPayload.maxRent.toLocaleString(`en-IN`)}, pet-friendly: ${this.extractedPayload.petFriendly?`Yes`:`No`}, and furniture exchange: ${this.extractedPayload.willingToSwapFurniture?`Yes`:`No`}. Transformed into your database payload!`):s=`Awesome! I've noted that you're seeking a ${this.extractedPayload.bhk||`2 BHK`} in ${this.extractedPayload.targetCity} (${(this.extractedPayload.preferredLocalities||[`Koregaon Park`]).join(`, `)}). What monthly rent budget (or tolerance) are you comfortable with?`,this.conversationHistory.push({sender:`assistant`,text:s}),{reply:s,isComplete:c,structuredPayload:this.extractedPayload}}processExtraCriteria(e){let t=e.trim();if(!t)return null;let n=t;n=n.charAt(0).toUpperCase()+n.slice(1),this.extractedPayload.customCriteria||(this.extractedPayload.customCriteria=[]),this.extractedPayload.customCriteria.push(n);let r=t.toLowerCase();return(r.includes(`dog`)||r.includes(`cat`)||r.includes(`pet`))&&(this.extractedPayload.petFriendly=!0),r.includes(`car`)&&(this.extractedPayload.parkingNeeded=`Covered Car Parking`),r.includes(`pure veg`)&&(this.extractedPayload.foodPreference=`Pure Veg`),{addedCriteria:n,updatedPayload:this.extractedPayload}}},r=class{constructor(e,t={}){this.container=e,this.cards=[],this.currentIndex=0,this.history=[],this.activePhotoIndices={},this.onSwipeRight=t.onSwipeRight||(()=>{}),this.onSwipeLeft=t.onSwipeLeft||(()=>{}),this.onSwipeUp=t.onSwipeUp||(()=>{}),this.onWhyMatch=t.onWhyMatch||(()=>{}),this.onEmpty=t.onEmpty||(()=>{}),this.isDragging=!1,this.startX=0,this.startY=0,this.currentX=0,this.currentY=0,this.activeCardEl=null,this.init()}init(){this.container.innerHTML=`
      <div class="card-stack" id="card-stack-inner"></div>
    `,this.stackEl=this.container.querySelector(`#card-stack-inner`)}setCards(e){this.cards=[...e],this.currentIndex=0,this.history=[],this.activePhotoIndices={},this.render()}render(){if(this.stackEl.innerHTML=``,this.currentIndex>=this.cards.length){this.renderEmptyState(),this.onEmpty();return}let e=Math.min(3,this.cards.length-this.currentIndex);for(let t=e-1;t>=0;t--){let e=this.currentIndex+t,n=this.cards[e],r=this.createCardElement(n,t);this.stackEl.appendChild(r),t===0&&(this.activeCardEl=r,this.attachGestures(r))}}createCardElement(e,t){let n=e.userHas,r=e.matchResult,i=e.tenant,a=e.id;this.activePhotoIndices[a]||(this.activePhotoIndices[a]=0);let o=this.activePhotoIndices[a],s=n.photos||[],c=s[o]||s[0],l=document.createElement(`div`);l.className=`swap-card card-pos-${t}`,l.dataset.candidateId=a;let u=(r.fulfilledTicks||[]).map(e=>`
      <div class="req-table-row">
        <span>${e.label}</span>
        <span class="req-table-check">✓ Match</span>
      </div>
    `).join(``),d=s.map((e,t)=>`
      <div class="carousel-indicator-bar ${t===o?`active`:``}"></div>
    `).join(``),f=(n.furnitureAvailable||[]).map(e=>`
      <span class="furniture-pill">🛋️ ${e}</span>
    `).join(``);return l.innerHTML=`
      <!-- Stamps -->
      <div class="stamp stamp-like">SWAP LIKE</div>
      <div class="stamp stamp-nope">PASS</div>
      <div class="stamp stamp-super">SUPER SWAP</div>

      <!-- Hero Photo & Carousel -->
      <div class="card-media">
        <div class="carousel-indicators">${d}</div>
        
        <div class="verified-stamp-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          NoBroker Swap Verified
        </div>

        <img src="${c}" alt="${n.title}" class="card-img" id="img-${a}" loading="lazy"/>
        <div class="card-gradient-overlay"></div>

        <!-- Touch left/right to browse photos without card drag -->
        <div class="carousel-touch-left" data-action="prev-photo"></div>
        <div class="carousel-touch-right" data-action="next-photo"></div>

        <div class="card-media-bottom-info">
          <div class="ml-bilateral-pill" data-action="why-match" title="Click for ML compatibility breakdown">
            <div class="ml-pulse-dot"></div>
            <span>${r.bilateralScore}% Bilateral Match</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </div>
          <div class="photo-counter-pill">${o+1}/${s.length}</div>
        </div>
      </div>

      <!-- Overlaid Floating Like & Pass Buttons (Hinge Style) -->
      ${t===0?`
        <div class="floating-card-actions">
          <button class="floating-pass-btn" data-action="card-pass" title="Pass (Swipe Left)">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <button class="floating-like-btn" data-action="card-like" title="Swap Like (Swipe Right)">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
      `:``}

      <!-- Scrollable Hinge-Style Detailed Body -->
      <div class="card-details">
        
        <!-- Price & Locality Header -->
        <div class="card-price-header">
          <div>
            <span class="card-rent">₹${n.rent.toLocaleString(`en-IN`)}</span>
            <span class="card-rent-period"> /month</span>
          </div>
          <span class="rent-delta-badge favorable">Rent Parity Match</span>
        </div>

        <div class="card-title-row">
          <div class="card-property-title">${n.title}</div>
          <div class="card-location-sub">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${n.locality}, ${n.city} ⇄ Bangalore (Koramangala)
          </div>
        </div>

        <!-- Hinge Section 1: The House Vibe & Rules -->
        <div class="hinge-section">
          <div class="hinge-section-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
            The House Vibe & Rules
          </div>
          <div style="font-size:13px; color:#334155; line-height:1.5;">
            <strong>Landlord Stance:</strong> ${n.vibe.landlordVibe}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <span class="furniture-pill" style="border-color:#e2e8f0; background:#f8fafc; color:#334155;">🐕 ${n.vibe.petFriendly?`Pet Friendly (Dogs OK)`:`No Pets`}</span>
            <span class="furniture-pill" style="border-color:#e2e8f0; background:#f8fafc; color:#334155;">🥗 ${n.vibe.foodPreference}</span>
            <span class="furniture-pill" style="border-color:#e2e8f0; background:#f8fafc; color:#334155;">🚗 ${n.vibe.parking}</span>
            <span class="furniture-pill" style="border-color:#e2e8f0; background:#f8fafc; color:#334155;">⚡ 100% DG Power Backup</span>
          </div>
        </div>

        <!-- Hinge Section 2: Requirements Matched (Form List) -->
        <div class="hinge-section">
          <div class="hinge-section-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--nb-teal)" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Your Requirements Matched (${r.fulfilledTicks.length})
          </div>
          <div class="req-table-list">
            ${u}
          </div>
        </div>

        <!-- Hinge Section 3: Furniture Swap Opportunity -->
        <div class="hinge-section">
          <div class="hinge-section-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>
            Furniture Included for Swap
          </div>
          <div style="font-size:12px; color:#64748b;">
            Swapping these heavy items eliminates ₹18,000+ in cross-city moving logistics:
          </div>
          <div class="furniture-pill-list">
            ${f}
          </div>
        </div>

        <!-- Hinge Section 4: The Current Tenant -->
        <div class="tenant-bio-card">
          <img src="${i.avatar}" alt="${i.name}" class="tenant-avatar" />
          <div class="tenant-info">
            <div class="tenant-name-row">
              <span class="tenant-name">${i.name}</span>
              <span class="tenant-relocation-badge">• Moving Nov 1st</span>
            </div>
            <div class="tenant-role">${i.role} (${i.company})</div>
            <div style="font-size:12px; color:#475569; margin-top:4px; font-style:italic;">
              "${i.relocationReason}"
            </div>
          </div>
        </div>

        <!-- Hinge Section 5: Society Amenities -->
        <div class="hinge-section">
          <div class="hinge-section-title">Society Perks & Security</div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            ${(n.amenities||[]).map(e=>`<span class="furniture-pill" style="background:#f8fafc; border-color:#e2e8f0; color:#475569;">🏢 ${e}</span>`).join(``)}
          </div>
        </div>

      </div>
    `,l.addEventListener(`click`,t=>{let n=t.target.closest(`[data-action="prev-photo"]`),r=t.target.closest(`[data-action="next-photo"]`),i=t.target.closest(`[data-action="why-match"]`),o=t.target.closest(`[data-action="card-like"]`),c=t.target.closest(`[data-action="card-pass"]`);if(o){t.stopPropagation(),this.triggerLike();return}if(c){t.stopPropagation(),this.triggerPass();return}if(i){t.stopPropagation(),this.onWhyMatch(e);return}if(n||r){t.stopPropagation();let e=r?1:-1;this.changePhoto(a,e,s.length)}}),l}changePhoto(e,t,n){let r=this.activePhotoIndices[e]||0;r=(r+t+n)%n,this.activePhotoIndices[e]=r;let i=this.cards.find(t=>t.id===e);if(!i)return;let a=this.stackEl.querySelector(`#img-${e}`);a&&i.userHas.photos[r]&&(a.src=i.userHas.photos[r]);let o=this.stackEl.querySelector(`[data-candidate-id="${e}"]`);if(o){o.querySelectorAll(`.carousel-indicator-bar`).forEach((e,t)=>{e.classList.toggle(`active`,t===r)});let e=o.querySelector(`.photo-counter-pill`);e&&(e.textContent=`${r+1}/${n}`)}}attachGestures(e){let t=e.querySelector(`.stamp-like`),n=e.querySelector(`.stamp-nope`),r=e.querySelector(`.stamp-super`),i=t=>{t.target.closest(`[data-action="prev-photo"]`)||t.target.closest(`[data-action="next-photo"]`)||t.target.closest(`[data-action="why-match"]`)||t.target.closest(`[data-action="card-like"]`)||t.target.closest(`[data-action="card-pass"]`)||(this.isDragging=!0,this.startX=t.clientX||t.touches?.[0]?.clientX,this.startY=t.clientY||t.touches?.[0]?.clientY,e.style.transition=`none`,window.addEventListener(`pointermove`,a,{passive:!1}),window.addEventListener(`pointerup`,o),window.addEventListener(`pointercancel`,o))},a=i=>{if(!this.isDragging)return;let a=i.clientX,o=i.clientY;this.currentX=a-this.startX,this.currentY=o-this.startY;let s=this.currentX*.07;if(e.style.transform=`translate3d(${this.currentX}px, ${this.currentY*.4}px, 0) rotate(${s}deg)`,this.currentX>0){let e=Math.min(1,Math.max(0,this.currentX/110));t.style.opacity=e,n.style.opacity=0,r.style.opacity=0}else{let e=Math.min(1,Math.max(0,-this.currentX/110));n.style.opacity=e,t.style.opacity=0,r.style.opacity=0}},o=()=>{this.isDragging&&(this.isDragging=!1,window.removeEventListener(`pointermove`,a),window.removeEventListener(`pointerup`,o),window.removeEventListener(`pointercancel`,o),e.style.transition=`transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease`,this.currentX>110?this.triggerLike():this.currentX<-110?this.triggerPass():(e.style.transform=`translate3d(0, 0, 0) rotate(0deg)`,t.style.opacity=0,n.style.opacity=0,r.style.opacity=0),this.currentX=0,this.currentY=0)};e.addEventListener(`pointerdown`,i)}triggerLike(){if(!this.activeCardEl||this.currentIndex>=this.cards.length)return;let e=this.cards[this.currentIndex];this.history.push({index:this.currentIndex,action:`like`}),this.activeCardEl.classList.add(`fly-right`),setTimeout(()=>{this.currentIndex++,this.render(),this.onSwipeRight(e)},280)}triggerPass(){if(!this.activeCardEl||this.currentIndex>=this.cards.length)return;let e=this.cards[this.currentIndex];this.history.push({index:this.currentIndex,action:`pass`}),this.activeCardEl.classList.add(`fly-left`),setTimeout(()=>{this.currentIndex++,this.render(),this.onSwipeLeft(e)},280)}triggerSuperSwap(){if(!this.activeCardEl||this.currentIndex>=this.cards.length)return;let e=this.cards[this.currentIndex];this.history.push({index:this.currentIndex,action:`super`}),this.activeCardEl.classList.add(`fly-up`),setTimeout(()=>{this.currentIndex++,this.render(),this.onSwipeUp(e)},280)}undo(){this.history.length===0||this.currentIndex<=0||(this.history.pop(),this.currentIndex--,this.render())}renderEmptyState(){this.stackEl.innerHTML=`
      <div class="empty-deck-state">
        <div class="empty-deck-icon">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
        </div>
        <div class="empty-deck-title">You've Seen All Pune Matches</div>
        <div class="empty-deck-desc">
          You've reviewed all available bilateral swap properties in Pune matching your preferences. You can adjust your criteria or reload the deck.
        </div>
        <button class="empty-refresh-btn" id="deck-reload-btn">
          Reload Pune Candidates 🔄
        </button>
      </div>
    `;let e=this.stackEl.querySelector(`#deck-reload-btn`);e&&e.addEventListener(`click`,()=>{this.currentIndex=0,this.render()})}},i=class{constructor(e,t){this.db=e,this.onComplete=t,this.currentStep=1,this.totalSteps=4,this.nlProcessor=new n(e),this.verifiedState=!1,this.containerEl=document.createElement(`div`),this.containerEl.className=`onboarding-overlay`,this.containerEl.id=`onboarding-modal-root`}show(){document.body.appendChild(this.containerEl),this.render()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}render(){this.containerEl.innerHTML=`
      <div class="onboarding-modal">
        <!-- Header -->
        <div class="onboarding-header">
          <div class="onboarding-top-row">
            <div class="onboarding-brand">
              <img src="https://assets.nobroker.in/static/img/logos/nb_logo_new_trans.svg" alt="NoBroker" style="height:22px;"/>
              <span class="swap-badge-pill">SWAP</span>
            </div>
            <div class="onboarding-step-counter">Step ${this.currentStep} of ${this.totalSteps}</div>
          </div>

          <!-- Progress Track -->
          <div class="onboarding-progress-bar">
            <div class="progress-track-step ${this.currentStep>=1?this.currentStep>1?`completed`:`active`:``}"></div>
            <div class="progress-track-step ${this.currentStep>=2?this.currentStep>2?`completed`:`active`:``}"></div>
            <div class="progress-track-step ${this.currentStep>=3?this.currentStep>3?`completed`:`active`:``}"></div>
            <div class="progress-track-step ${this.currentStep>=4?`active`:``}"></div>
          </div>
        </div>

        <!-- Dynamic Body Content -->
        <div class="onboarding-body" id="onboarding-body-content">
          ${this.getStepContentHtml()}
        </div>

        <!-- Footer Navigation -->
        <div class="onboarding-footer">
          ${this.currentStep>1?`
            <button class="onboarding-back-btn" id="onb-back-btn">Back</button>
          `:`<div></div>`}
          
          <button class="onboarding-next-btn" id="onb-next-btn">
            ${this.currentStep===4?`Finish & Explore Swaps 🎉`:`Continue →`}
          </button>
        </div>
      </div>
    `,this.attachEvents()}getStepContentHtml(){let e=this.db.currentUser,t=e.userHas;switch(this.currentStep){case 1:return`
          <div class="onboarding-title">Welcome to NoBroker Swap</div>
          <div class="onboarding-subtitle">
            Relocating to another city in India? Swap your existing rental house directly with someone moving in reverse—0 vacant days for landlords, 0 brokerage, and seamless tenancy transfer.
          </div>

          <div class="welcome-hero-card">
            <div class="welcome-feature-item">
              <div class="welcome-feature-icon">⇄</div>
              <div><strong>Bilateral House Matching:</strong> An ML engine matches both what you have and what you want.</div>
            </div>
            <div class="welcome-feature-item">
              <div class="welcome-feature-icon">🛡️</div>
              <div><strong>Verified Tenancy:</strong> Tenancy agreement & Iris biometric scan ensure 100% genuine tenants.</div>
            </div>
            <div class="welcome-feature-item">
              <div class="welcome-feature-icon">🛋️</div>
              <div><strong>Furniture Exchange:</strong> Swap heavy furniture across cities to eliminate packers & movers stress.</div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Your Full Name</label>
            <input type="text" class="form-input" id="reg-name" value="${e.name}" />
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input type="text" class="form-input" id="reg-phone" value="${e.phone}" />
            </div>
            <div class="form-group">
              <label class="form-label">Work Email</label>
              <input type="text" class="form-input" id="reg-email" value="${e.email}" />
            </div>
          </div>
        `;case 2:return`
          <div class="onboarding-title">List Your Existing House (What You Have)</div>
          <div class="onboarding-subtitle">
            Candidates in other cities will review this home. Enter your current property details in Bangalore.
          </div>

          <div class="form-group">
            <label class="form-label">Property Title / Description</label>
            <input type="text" class="form-input" id="has-title" value="${t.title}" />
          </div>

          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">City</label>
              <input type="text" class="form-input" id="has-city" value="${t.city}" />
            </div>
            <div class="form-group">
              <label class="form-label">Locality</label>
              <input type="text" class="form-input" id="has-locality" value="${t.locality}" />
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-group">
              <label class="form-label">Current Monthly Rent (₹)</label>
              <input type="number" class="form-input" id="has-rent" value="${t.rent}" />
            </div>
            <div class="form-group">
              <label class="form-label">Configuration</label>
              <select class="form-input" id="has-bhk">
                <option value="1 BHK" ${t.bhk===`1 BHK`?`selected`:``}>1 BHK</option>
                <option value="2 BHK" ${t.bhk===`2 BHK`?`selected`:``}>2 BHK</option>
                <option value="3 BHK" ${t.bhk===`3 BHK`?`selected`:``}>3 BHK</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Society Vibe & House Rules</label>
            <div class="chips-selector">
              <div class="chip-option selected">🐕 Pet Friendly</div>
              <div class="chip-option selected">🥗 Non-Veg OK</div>
              <div class="chip-option selected">🚗 Covered Car Parking</div>
              <div class="chip-option selected">⚡ 100% DG Power Backup</div>
              <div class="chip-option selected">🤙 Chill NRI Landlord</div>
            </div>
          </div>
        `;case 3:return`
          <div class="onboarding-title">NoBroker AI Tenancy & Iris Verification</div>
          <div class="onboarding-subtitle">
            AI analysis of your active rental agreement and facial/Iris biometric vectors against government registry to issue the official Swap Guarantee.
          </div>

          <div class="verification-scan-card">
            <div class="laser-scanner-box">
              <div class="laser-beam"></div>
              <div class="iris-scan-circle">
                <div class="iris-pulse-ring"></div>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/></svg>
              </div>
            </div>

            <div style="font-family:var(--font-heading); font-size:14px; font-weight:700; margin-bottom:4px;">
              Document & Iris Match Score: 99.4% Verified
            </div>
            <div style="font-size:12px; color:#94a3b8; max-width:320px;">
              Rental Agreement at Tranquil Heights Koramangala registered. Landlord NOC guarantee generated with 0 vacant days liability.
            </div>

            <div class="verification-status-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
              NoBroker Swap Verified Seal Granted
            </div>
          </div>
        `;case 4:return`
          <div class="onboarding-title">Tell Us What You Want (Natural Language Query)</div>
          <div class="onboarding-subtitle">
            Describe what kind of house you're looking for in your destination city. Our conversational LLM will extract your criteria into a structured JSON payload for bilateral ML ranking.
          </div>

          <!-- Conversational Chat Assistant Feed -->
          <div class="nl-chat-container" id="nl-chat-feed">
            <div class="chat-bubble assistant">
              👋 Hi Aditya! Tell me in plain English: Where are you relocating to, your preferred localities in that city, your rent budget, and any lifestyle preferences (pets, WFH, furniture swap)?
            </div>
          </div>

          <!-- Minimal NoBroker Dialog Box with Signature Subtle Red Glow Outline -->
          <div class="nl-input-wrapper">
            <div class="nl-input-box nb-red-glow">
              <input 
                type="text" 
                class="nl-input-field" 
                id="nl-user-input" 
                placeholder="e.g. 2BHK in Koregaon Park Pune under 40k, pet friendly, non-veg OK..." 
              />
              <button class="nl-send-btn" id="nl-send-btn" title="Send to Assistant">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              </button>
            </div>

            <!-- Quick Suggestion Prompts -->
            <div class="quick-prompts-row">
              <span class="quick-prompt-chip" data-prompt="Looking for a 2BHK in Koregaon Park Pune under 40k, pet friendly with car parking">
                ✨ Koregaon Park 2BHK under ₹40k, Pet-Friendly
              </span>
              <span class="quick-prompt-chip" data-prompt="Need a quiet 2BHK in Viman Nagar Pune with balcony and furniture swap">
                ✨ Viman Nagar 2BHK with Furniture Swap
              </span>
            </div>

            <!-- Real-Time Extracted JSON Payload Preview -->
            <div style="margin-top:6px;">
              <div style="font-size:11px; font-weight:700; color:#475569; margin-bottom:4px; font-family:var(--font-heading); display:flex; align-items:center; gap:4px;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                Transformed JSON Payload (Stored to User Database):
              </div>
              <pre class="json-payload-preview" id="json-preview">${JSON.stringify(this.nlProcessor.extractedPayload,null,2)}</pre>
            </div>
          </div>
        `;default:return``}}attachEvents(){let e=this.containerEl.querySelector(`#onb-next-btn`),t=this.containerEl.querySelector(`#onb-back-btn`);if(e&&e.addEventListener(`click`,()=>{this.currentStep<this.totalSteps?(this.saveCurrentStepData(),this.currentStep++,this.render()):(this.saveCurrentStepData(),this.hide(),this.onComplete(this.db.currentUser))}),t&&t.addEventListener(`click`,()=>{this.currentStep>1&&(this.currentStep--,this.render())}),this.currentStep===4){let e=this.containerEl.querySelector(`#nl-user-input`),t=this.containerEl.querySelector(`#nl-send-btn`),n=this.containerEl.querySelector(`#nl-chat-feed`),r=this.containerEl.querySelector(`#json-preview`),i=this.containerEl.querySelectorAll(`.quick-prompt-chip`),a=()=>{let t=e.value.trim();if(!t)return;let i=document.createElement(`div`);i.className=`chat-bubble user`,i.textContent=t,n.appendChild(i),e.value=``,n.scrollTop=n.scrollHeight,setTimeout(()=>{let e=this.nlProcessor.processOnboardingMessage(t),i=document.createElement(`div`);i.className=`chat-bubble assistant`,i.textContent=e.reply,n.appendChild(i),n.scrollTop=n.scrollHeight,this.db.currentUser.userWants={...e.structuredPayload},r&&(r.textContent=JSON.stringify(e.structuredPayload,null,2))},350)};t&&t.addEventListener(`click`,a),e&&e.addEventListener(`keydown`,e=>{e.key===`Enter`&&a()}),i.forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.prompt;e&&(e.value=n,a())})})}}saveCurrentStepData(){if(this.currentStep===1){let e=this.containerEl.querySelector(`#reg-name`)?.value,t=this.containerEl.querySelector(`#reg-phone`)?.value,n=this.containerEl.querySelector(`#reg-email`)?.value;e&&(this.db.currentUser.name=e),t&&(this.db.currentUser.phone=t),n&&(this.db.currentUser.email=n)}else if(this.currentStep===2){let e=this.containerEl.querySelector(`#has-title`)?.value,t=this.containerEl.querySelector(`#has-city`)?.value,n=this.containerEl.querySelector(`#has-locality`)?.value,r=parseInt(this.containerEl.querySelector(`#has-rent`)?.value||`36500`,10),i=this.containerEl.querySelector(`#has-bhk`)?.value;e&&(this.db.currentUser.userHas.title=e),t&&(this.db.currentUser.userHas.city=t),n&&(this.db.currentUser.userHas.locality=n),r&&(this.db.currentUser.userHas.rent=r),i&&(this.db.currentUser.userHas.bhk=i)}}},a=class{constructor(e,t){this.db=e,this.onCriteriaUpdated=t,this.nlProcessor=new n(e),this.containerEl=document.createElement(`div`),this.containerEl.className=`modal-backdrop`,this.containerEl.id=`swap-dna-modal`}show(){document.body.appendChild(this.containerEl),this.render()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}render(){let e=this.db.currentUser.userWants;this.containerEl.innerHTML=`
      <div class="swap-dna-sheet">
        <!-- Header -->
        <div class="swap-dna-header">
          <div class="swap-dna-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--nb-red)" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            My Swap DNA & Criteria
          </div>
          <button class="chat-close-btn" id="dna-close-btn">✕</button>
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
              <span class="dna-chip active">📍 Target City: ${e.targetCity}</span>
              ${(e.preferredLocalities||[]).map(e=>`
                <span class="dna-chip active">🏢 ${e}</span>
              `).join(``)}
              <span class="dna-chip active">🏠 ${e.bhk}</span>
              <span class="dna-chip active">💰 Max Rent: ₹${e.maxRent.toLocaleString(`en-IN`)}</span>
              <span class="dna-chip active">🐕 Pet Friendly: ${e.petFriendly?`Required`:`Flexible`}</span>
              <span class="dna-chip active">🥗 Food: ${e.foodPreference}</span>
              <span class="dna-chip active">🚗 Parking: ${e.parkingNeeded}</span>
              <span class="dna-chip active">🛋️ Swap Furniture: ${e.willingToSwapFurniture?`Yes`:`No`}</span>
              ${(e.customCriteria||[]).map((e,t)=>`
                <span class="dna-chip active">
                  ✨ ${e}
                  <span class="dna-chip-remove" data-crit-idx="${t}">×</span>
                </span>
              `).join(``)}
            </div>
          </div>

          <!-- Quick Sliders / Inputs for Manual Edits -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Budget Tolerance Range</div>
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; color:#1e293b;">
              <span>Max Rent Cap</span>
              <span id="dna-rent-val">₹${e.maxRent.toLocaleString(`en-IN`)}/mo</span>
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
              <div class="chip-option ${e.bhk===`1 BHK`?`selected`:``}" data-bhk="1 BHK">1 BHK</div>
              <div class="chip-option ${e.bhk===`2 BHK`?`selected`:``}" data-bhk="2 BHK">2 BHK</div>
              <div class="chip-option ${e.bhk===`3 BHK`?`selected`:``}" data-bhk="3 BHK">3 BHK</div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div style="padding:14px 20px; border-top:1px solid var(--nb-border-light); display:flex; justify-content:flex-end;">
          <button class="match-chat-btn" id="dna-apply-btn" style="width:100%;">
            Apply Changes & Re-Rank Deck 🔄
          </button>
        </div>
      </div>
    `,this.attachEvents()}attachEvents(){let e=this.containerEl.querySelector(`#dna-close-btn`),t=this.containerEl.querySelector(`#dna-apply-btn`),n=this.containerEl.querySelector(`#dna-nl-input`),r=this.containerEl.querySelector(`#dna-nl-submit`),i=this.containerEl.querySelector(`#dna-rent-slider`),a=this.containerEl.querySelector(`#dna-rent-val`),o=this.containerEl.querySelectorAll(`[data-bhk]`),s=this.containerEl.querySelectorAll(`.dna-chip-remove`);e&&e.addEventListener(`click`,()=>this.hide()),i&&i.addEventListener(`input`,e=>{let t=parseInt(e.target.value,10);a.textContent=`₹${t.toLocaleString(`en-IN`)}/mo`,this.db.currentUser.userWants.maxRent=t}),o.forEach(e=>{e.addEventListener(`click`,()=>{o.forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),this.db.currentUser.userWants.bhk=e.dataset.bhk})});let c=()=>{let e=n.value.trim();if(!e)return;let t=this.nlProcessor.processExtraCriteria(e);t&&(this.db.currentUser.userWants={...t.updatedPayload},this.render())};r&&r.addEventListener(`click`,c),n&&n.addEventListener(`keydown`,e=>{e.key===`Enter`&&c()}),s.forEach(e=>{e.addEventListener(`click`,e=>{let t=parseInt(e.target.dataset.critIdx,10);this.db.currentUser.userWants.customCriteria.splice(t,1),this.render()})}),t&&t.addEventListener(`click`,()=>{this.hide(),this.onCriteriaUpdated(this.db.currentUser.userWants)})}},o=class{constructor(e,t){this.db=e,this.candidate=t,this.activeStep=2,this.containerEl=document.createElement(`div`),this.containerEl.className=`modal-backdrop`,this.containerEl.id=`chat-modal-root`}show(){document.body.appendChild(this.containerEl),this.render()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}render(){let e=this.candidate.tenant,t=this.candidate.userHas,n=this.db.activeMatches.find(e=>e.candidateId===this.candidate.id)||{messages:[{sender:`system`,text:`🎉 It's a Mutual Swap Match! Aditya's Koramangala Flat ⇄ ${e.name}'s ${t.locality} Flat. Both verified by NoBroker Swap.`,time:`Just now`},{sender:`candidate`,text:`Hi Aditya! Thrilled to match with your Koramangala flat. I'm moving to Bangalore for my new office campus in Nov.`,time:`Just now`}]};this.containerEl.innerHTML=`
      <div class="chat-modal-window">
        <!-- Header -->
        <div class="chat-modal-header">
          <div class="chat-user-profile">
            <img src="${e.avatar}" alt="${e.name}" class="chat-avatar" />
            <div>
              <div class="chat-name">${e.name}</div>
              <div class="chat-status-sub">
                <span style="width:6px; height:6px; border-radius:50%; background:#10b981;"></span>
                Online • ${t.locality}, ${t.city}
              </div>
            </div>
          </div>
          <button class="chat-close-btn" id="chat-close-btn">✕</button>
        </div>

        <!-- 5-Stage Tenancy Transition Stepper -->
        <div class="transition-stepper-bar">
          <div class="stepper-label-row">
            <span>Tenancy Transition Pipeline</span>
            <span class="stepper-current-desc">Stage ${this.activeStep} of 5: Virtual Walkthrough</span>
          </div>
          <div class="stepper-steps-track">
            <div class="stepper-pill completed" title="1. Mutual Match"></div>
            <div class="stepper-pill ${this.activeStep>=2?this.activeStep>2?`completed`:`active`:``}" title="2. Video Tour"></div>
            <div class="stepper-pill ${this.activeStep>=3?this.activeStep>3?`completed`:`active`:``}" title="3. Landlord NOC & Agreement"></div>
            <div class="stepper-pill ${this.activeStep>=4?this.activeStep>4?`completed`:`active`:``}" title="4. Furniture Handover"></div>
            <div class="stepper-pill ${this.activeStep>=5?`active`:``}" title="5. Keys Handover"></div>
          </div>
        </div>

        <!-- Chat Feed -->
        <div class="chat-messages-feed" id="chat-feed-box">
          ${n.messages.map(e=>`
            <div class="chat-bubble-row ${e.sender===`user`?`sent`:`received`}">
              <div class="chat-msg-text" style="${e.sender===`system`?`background:#ecfdf5; color:#065f46; border:1px solid #a7f3d0; font-size:12px;`:``}">
                ${e.text}
              </div>
              <div class="chat-msg-time">${e.time}</div>
            </div>
          `).join(``)}
        </div>

        <!-- Shortcut Action Pills -->
        <div class="chat-shortcuts-bar">
          <button class="chat-action-btn" data-action="video-tour">
            📹 Request Virtual Tour
          </button>
          <button class="chat-action-btn" data-action="landlord-noc">
            📝 Landlord 0% Vacancy NOC
          </button>
          <button class="chat-action-btn" data-action="furniture-list">
            🛋️ Furniture Swap List
          </button>
          <button class="chat-action-btn" data-action="movers-discount">
            🚚 NoBroker Move 25% Off
          </button>
        </div>

        <!-- Input Bar -->
        <div class="chat-input-bar">
          <input 
            type="text" 
            class="chat-text-input" 
            id="chat-user-input" 
            placeholder="Type your swap terms or query..." 
          />
          <button class="chat-send-btn" id="chat-send-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    `,this.attachEvents(n)}attachEvents(e){let t=this.containerEl.querySelector(`#chat-close-btn`),n=this.containerEl.querySelector(`#chat-user-input`),r=this.containerEl.querySelector(`#chat-send-btn`),i=this.containerEl.querySelector(`#chat-feed-box`),a=this.containerEl.querySelectorAll(`.chat-action-btn`);t&&t.addEventListener(`click`,()=>this.hide());let o=(e,t=!0)=>{let n=document.createElement(`div`);n.className=`chat-bubble-row ${t?`sent`:`received`}`,n.innerHTML=`
        <div class="chat-msg-text">${e}</div>
        <div class="chat-msg-time">Just now</div>
      `,i.appendChild(n),i.scrollTop=i.scrollHeight,t&&setTimeout(()=>{let t=`Sounds great! My landlord has already given the written NOC via NoBroker, so there's zero vacant period. When would you like to do the video walkthrough?`;if(e.includes(`furniture`)||e.includes(`sofa`))t=`I'd love to swap my solid teak sofa and Bosch front-loader for your living room setup! That saves both of us over ₹18,000 in inter-city shipping.`;else if(e.includes(`video`)||e.includes(`tour`)){t=`Done! I've sent a calendar invite for a 15-minute video walkthrough tomorrow at 6:30 PM.`,this.activeStep=3;let e=this.containerEl.querySelector(`.stepper-current-desc`);e&&(e.textContent=`Stage 3 of 5: Landlord NOC & Tenancy Transfer`);let n=this.containerEl.querySelectorAll(`.stepper-pill`);n[1]&&n[1].classList.add(`completed`),n[2]&&n[2].classList.add(`active`)}o(t,!1)},800)},s=()=>{let e=n.value.trim();e&&(n.value=``,o(e,!0))};r&&r.addEventListener(`click`,s),n&&n.addEventListener(`keydown`,e=>{e.key===`Enter`&&s()}),a.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.action;t===`video-tour`?o(`Can we schedule a 15-min virtual walkthrough of the flats this week?`,!0):t===`landlord-noc`?o(`I have verified my landlord's NOC on NoBroker Swap. Rent handover will be seamless on Nov 1st.`,!0):t===`furniture-list`?o(`Let's confirm the list of furniture items we are swapping: living room sofa, dining table, and washing machine.`,!0):t===`movers-discount`&&o(`NoBroker Move coupon applied: 25% discount for verified house swappers!`,!0)})}),i.scrollTop=i.scrollHeight}},s={};(function e(t,n,r,i){var a=!!(t.Worker&&t.Blob&&t.Promise&&t.OffscreenCanvas&&t.OffscreenCanvasRenderingContext2D&&t.HTMLCanvasElement&&t.HTMLCanvasElement.prototype.transferControlToOffscreen&&t.URL&&t.URL.createObjectURL),o=typeof Path2D==`function`&&typeof DOMMatrix==`function`,s=(function(){if(!t.OffscreenCanvas)return!1;try{var e=new OffscreenCanvas(1,1),n=e.getContext(`2d`);n.fillRect(0,0,1,1);var r=e.transferToImageBitmap();n.createPattern(r,`no-repeat`)}catch{return!1}return!0})();function c(){}function l(e){var r=n.exports.Promise,i=r===void 0?t.Promise:r;return typeof i==`function`?new i(e):(e(c,c),null)}var u=(function(e,t){return{transform:function(n){if(e)return n;if(t.has(n))return t.get(n);var r=new OffscreenCanvas(n.width,n.height);return r.getContext(`2d`).drawImage(n,0,0),t.set(n,r),r},clear:function(){t.clear()}}})(s,new Map),d=function(){var e,t,n={},r=0;return typeof requestAnimationFrame==`function`&&typeof cancelAnimationFrame==`function`?(e=function(e){var t=Math.random();return n[t]=requestAnimationFrame(function i(a){r===a||r+16-1<a?(r=a,delete n[t],e()):n[t]=requestAnimationFrame(i)}),t},t=function(e){n[e]&&cancelAnimationFrame(n[e])}):(e=function(e){return setTimeout(e,16)},t=function(e){return clearTimeout(e)}),{frame:e,cancel:t}}(),f=(function(){var t,n,i={};function o(e){function t(t,n){e.postMessage({options:t||{},callback:n})}e.init=function(t){var n=t.transferControlToOffscreen();e.postMessage({canvas:n},[n])},e.fire=function(r,a,o){if(n)return t(r,null),n;var s=Math.random().toString(36).slice(2);return n=l(function(a){function c(t){t.data.callback===s&&(delete i[s],e.removeEventListener(`message`,c),n=null,u.clear(),o(),a())}e.addEventListener(`message`,c),t(r,s),i[s]=c.bind(null,{data:{callback:s}})}),n},e.reset=function(){for(var t in e.postMessage({reset:!0}),i)i[t](),delete i[t]}}return function(){if(t)return t;if(!r&&a){var n=[`var CONFETTI, SIZE = {}, module = {};`,`(`+e.toString()+`)(this, module, true, SIZE);`,`onmessage = function(msg) {`,`  if (msg.data.options) {`,`    CONFETTI(msg.data.options).then(function () {`,`      if (msg.data.callback) {`,`        postMessage({ callback: msg.data.callback });`,`      }`,`    });`,`  } else if (msg.data.reset) {`,`    CONFETTI && CONFETTI.reset();`,`  } else if (msg.data.resize) {`,`    SIZE.width = msg.data.resize.width;`,`    SIZE.height = msg.data.resize.height;`,`  } else if (msg.data.canvas) {`,`    SIZE.width = msg.data.canvas.width;`,`    SIZE.height = msg.data.canvas.height;`,`    CONFETTI = module.exports.create(msg.data.canvas);`,`  }`,`}`].join(`
`);try{t=new Worker(URL.createObjectURL(new Blob([n])))}catch(e){return typeof console<`u`&&typeof console.warn==`function`&&console.warn(`🎊 Could not load worker`,e),null}o(t)}return t}})(),p={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:[`square`,`circle`],zIndex:100,colors:[`#26ccff`,`#a25afd`,`#ff5e7e`,`#88ff5a`,`#fcff42`,`#ffa62d`,`#ff36ff`],disableForReducedMotion:!1,scalar:1};function m(e,t){return t?t(e):e}function h(e){return e!=null}function g(e,t,n){return m(e&&h(e[t])?e[t]:p[t],n)}function _(e){return e<0?0:Math.floor(e)}function v(e,t){return Math.floor(Math.random()*(t-e))+e}function y(e){return parseInt(e,16)}function b(e){return e.map(x)}function x(e){var t=String(e).replace(/[^0-9a-f]/gi,``);return t.length<6&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]),{r:y(t.substring(0,2)),g:y(t.substring(2,4)),b:y(t.substring(4,6))}}function S(e){var t=g(e,`origin`,Object);return t.x=g(t,`x`,Number),t.y=g(t,`y`,Number),t}function C(e){e.width=document.documentElement.clientWidth,e.height=document.documentElement.clientHeight}function w(e){var t=e.getBoundingClientRect();e.width=t.width,e.height=t.height}function T(e){var t=document.createElement(`canvas`);return t.style.position=`fixed`,t.style.top=`0px`,t.style.left=`0px`,t.style.pointerEvents=`none`,t.style.zIndex=e,t}function E(e,t,n,r,i,a,o,s,c){e.save(),e.translate(t,n),e.rotate(a),e.scale(r,i),e.arc(0,0,1,o,s,c),e.restore()}function D(e){var t=e.angle*(Math.PI/180),n=e.spread*(Math.PI/180);return{x:e.x,y:e.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:e.startVelocity*.5+Math.random()*e.startVelocity,angle2D:-t+(.5*n-Math.random()*n),tiltAngle:(Math.random()*.5+.25)*Math.PI,color:e.color,shape:e.shape,tick:0,totalTicks:e.ticks,decay:e.decay,drift:e.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:e.gravity*3,ovalScalar:.6,scalar:e.scalar,flat:e.flat}}function O(e,t){t.x+=Math.cos(t.angle2D)*t.velocity+t.drift,t.y+=Math.sin(t.angle2D)*t.velocity+t.gravity,t.velocity*=t.decay,t.flat?(t.wobble=0,t.wobbleX=t.x+10*t.scalar,t.wobbleY=t.y+10*t.scalar,t.tiltSin=0,t.tiltCos=0,t.random=1):(t.wobble+=t.wobbleSpeed,t.wobbleX=t.x+10*t.scalar*Math.cos(t.wobble),t.wobbleY=t.y+10*t.scalar*Math.sin(t.wobble),t.tiltAngle+=.1,t.tiltSin=Math.sin(t.tiltAngle),t.tiltCos=Math.cos(t.tiltAngle),t.random=Math.random()+2);var n=t.tick++/t.totalTicks,r=t.x+t.random*t.tiltCos,i=t.y+t.random*t.tiltSin,a=t.wobbleX+t.random*t.tiltCos,s=t.wobbleY+t.random*t.tiltSin;if(e.fillStyle=`rgba(`+t.color.r+`, `+t.color.g+`, `+t.color.b+`, `+(1-n)+`)`,e.beginPath(),o&&t.shape.type===`path`&&typeof t.shape.path==`string`&&Array.isArray(t.shape.matrix))e.fill(N(t.shape.path,t.shape.matrix,t.x,t.y,Math.abs(a-r)*.1,Math.abs(s-i)*.1,Math.PI/10*t.wobble));else if(t.shape.type===`bitmap`){var c=Math.PI/10*t.wobble,l=Math.abs(a-r)*.1,d=Math.abs(s-i)*.1,f=t.shape.bitmap.width*t.scalar,p=t.shape.bitmap.height*t.scalar,m=new DOMMatrix([Math.cos(c)*l,Math.sin(c)*l,-Math.sin(c)*d,Math.cos(c)*d,t.x,t.y]);m.multiplySelf(new DOMMatrix(t.shape.matrix));var h=e.createPattern(u.transform(t.shape.bitmap),`no-repeat`);h.setTransform(m),e.globalAlpha=1-n,e.fillStyle=h,e.fillRect(t.x-f/2,t.y-p/2,f,p),e.globalAlpha=1}else if(t.shape===`circle`)e.ellipse?e.ellipse(t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI):E(e,t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI);else if(t.shape===`star`)for(var g=Math.PI/2*3,_=4*t.scalar,v=8*t.scalar,y=t.x,b=t.y,x=5,S=Math.PI/x;x--;)y=t.x+Math.cos(g)*v,b=t.y+Math.sin(g)*v,e.lineTo(y,b),g+=S,y=t.x+Math.cos(g)*_,b=t.y+Math.sin(g)*_,e.lineTo(y,b),g+=S;else e.moveTo(Math.floor(t.x),Math.floor(t.y)),e.lineTo(Math.floor(t.wobbleX),Math.floor(i)),e.lineTo(Math.floor(a),Math.floor(s)),e.lineTo(Math.floor(r),Math.floor(t.wobbleY));return e.closePath(),e.fill(),t.tick<t.totalTicks}function k(e,t,n,a,o){var s=t.slice(),c=e.getContext(`2d`),f,p,m=l(function(t){function l(){f=p=null,c.clearRect(0,0,a.width,a.height),u.clear(),o(),t()}function m(){r&&(a.width!==i.width||a.height!==i.height)&&(a.width=e.width=i.width,a.height=e.height=i.height),!a.width&&!a.height&&(n(e),a.width=e.width,a.height=e.height),c.clearRect(0,0,a.width,a.height),s=s.filter(function(e){return O(c,e)}),s.length?f=d.frame(m):l()}f=d.frame(m),p=l});return{addFettis:function(e){return s=s.concat(e),m},canvas:e,promise:m,reset:function(){f&&d.cancel(f),p&&p()}}}function A(e,n){var r=!e,i=!!g(n||{},`resize`),o=!1,s=g(n,`disableForReducedMotion`,Boolean),c=a&&g(n||{},`useWorker`)?f():null,u=r?C:w,d=e&&c?!!e.__confetti_initialized:!1,p=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion)`).matches,m;function h(t,n,r){for(var i=g(t,`particleCount`,_),a=g(t,`angle`,Number),o=g(t,`spread`,Number),s=g(t,`startVelocity`,Number),c=g(t,`decay`,Number),l=g(t,`gravity`,Number),d=g(t,`drift`,Number),f=g(t,`colors`,b),p=g(t,`ticks`,Number),h=g(t,`shapes`),y=g(t,`scalar`),x=!!g(t,`flat`),C=S(t),w=i,T=[],E=e.width*C.x,O=e.height*C.y;w--;)T.push(D({x:E,y:O,angle:a,spread:o,startVelocity:s,color:f[w%f.length],shape:h[v(0,h.length)],ticks:p,decay:c,gravity:l,drift:d,scalar:y,flat:x}));return m?m.addFettis(T):(m=k(e,T,u,n,r),m.promise)}function y(n){var a=s||g(n,`disableForReducedMotion`,Boolean),f=g(n,`zIndex`,Number);if(a&&p)return l(function(e){e()});r&&m?e=m.canvas:r&&!e&&(e=T(f),document.body.appendChild(e)),i&&!d&&u(e);var _={width:e.width,height:e.height};c&&!d&&c.init(e),d=!0,c&&(e.__confetti_initialized=!0);function v(){if(c){var t={getBoundingClientRect:function(){if(!r)return e.getBoundingClientRect()}};u(t),c.postMessage({resize:{width:t.width,height:t.height}});return}_.width=_.height=null}function y(){m=null,i&&(o=!1,t.removeEventListener(`resize`,v)),r&&e&&(document.body.contains(e)&&document.body.removeChild(e),e=null,d=!1)}return i&&!o&&(o=!0,t.addEventListener(`resize`,v,!1)),c?c.fire(n,_,y):h(n,_,y)}return y.reset=function(){c&&c.reset(),m&&m.reset()},y}var j;function M(){return j||=A(null,{useWorker:!0,resize:!0}),j}function N(e,t,n,r,i,a,o){var s=new Path2D(e),c=new Path2D;c.addPath(s,new DOMMatrix(t));var l=new Path2D;return l.addPath(c,new DOMMatrix([Math.cos(o)*i,Math.sin(o)*i,-Math.sin(o)*a,Math.cos(o)*a,n,r])),l}function P(e){if(!o)throw Error(`path confetti are not supported in this browser`);var t,n;typeof e==`string`?t=e:(t=e.path,n=e.matrix);var r=new Path2D(t),i=document.createElement(`canvas`).getContext(`2d`);if(!n){for(var a=1e3,s=a,c=a,l=0,u=0,d,f,p=0;p<a;p+=2)for(var m=0;m<a;m+=2)i.isPointInPath(r,p,m,`nonzero`)&&(s=Math.min(s,p),c=Math.min(c,m),l=Math.max(l,p),u=Math.max(u,m));d=l-s,f=u-c;var h=10,g=Math.min(h/d,h/f);n=[g,0,0,g,-Math.round(d/2+s)*g,-Math.round(f/2+c)*g]}return{type:`path`,path:t,matrix:n}}function F(e){var t,n=1,r=`#000000`,i=`"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif`;typeof e==`string`?t=e:(t=e.text,n=`scalar`in e?e.scalar:n,i=`fontFamily`in e?e.fontFamily:i,r=`color`in e?e.color:r);var a=10*n,o=``+a+`px `+i,s=new OffscreenCanvas(a,a),c=s.getContext(`2d`);c.font=o;var l=c.measureText(t),u=Math.ceil(l.actualBoundingBoxRight+l.actualBoundingBoxLeft),d=Math.ceil(l.actualBoundingBoxAscent+l.actualBoundingBoxDescent),f=2,p=l.actualBoundingBoxLeft+f,m=l.actualBoundingBoxAscent+f;u+=f+f,d+=f+f,s=new OffscreenCanvas(u,d),c=s.getContext(`2d`),c.font=o,c.fillStyle=r,c.fillText(t,p,m);var h=1/n;return{type:`bitmap`,bitmap:s.transferToImageBitmap(),matrix:[h,0,0,h,-u*h/2,-d*h/2]}}n.exports=function(){return M().apply(this,arguments)},n.exports.reset=function(){M().reset()},n.exports.create=A,n.exports.shapeFromPath=P,n.exports.shapeFromText=F})((function(){return typeof window<`u`?window:typeof self<`u`?self:this||{}})(),s,!1);var c=s.exports;s.exports.create;var l=class{constructor(e,t,n){this.db=e,this.candidate=t,this.onStartChat=n,this.containerEl=document.createElement(`div`),this.containerEl.className=`modal-backdrop`,this.containerEl.id=`match-modal-root`}show(){document.body.appendChild(this.containerEl),this.render(),this.fireConfetti()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}fireConfetti(){try{c({particleCount:80,spread:70,origin:{y:.6},colors:[`#fd3752`,`#009587`,`#3b82f6`,`#ffb300`]}),setTimeout(()=>{c({particleCount:50,angle:60,spread:55,origin:{x:0},colors:[`#fd3752`,`#009587`]}),c({particleCount:50,angle:120,spread:55,origin:{x:1},colors:[`#3b82f6`,`#ffb300`]})},250)}catch{}}render(){let e=this.db.currentUser.userHas,t=this.candidate.userHas,n=this.candidate.tenant,r=this.candidate.matchResult;this.containerEl.innerHTML=`
      <div class="match-modal-card">
        <div class="match-header-tag">Mutual Relocation Match</div>
        <div class="match-title">It's a Swap Match! 🎉</div>
        <div class="match-subtitle">
          You and <strong>${n.name}</strong> both liked each other's homes! Both properties are verified with zero landlord vacancy liability.
        </div>

        <!-- Dual Colliding House Cards -->
        <div class="match-cards-collision">
          <!-- Left: User's Flat -->
          <div class="mini-property-card left-card">
            <img src="${e.photos[0]}" alt="Your Flat" class="mini-card-img" />
            <div class="mini-card-info">
              <div class="mini-card-city">Your Flat</div>
              <div class="mini-card-loc">Koramangala, BLR</div>
              <div class="mini-card-rent">₹${e.rent.toLocaleString(`en-IN`)}</div>
            </div>
          </div>

          <!-- Center: Swap Exchange Circle -->
          <div class="swap-arrows-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 4v12m0 0l4-4m-4 4l-4-4"/></svg>
          </div>

          <!-- Right: Candidate's Flat -->
          <div class="mini-property-card right-card">
            <img src="${t.photos[0]}" alt="${t.title}" class="mini-card-img" />
            <div class="mini-card-info">
              <div class="mini-card-city">${n.name.split(` `)[0]}'s Flat</div>
              <div class="mini-card-loc">${t.locality}, PNQ</div>
              <div class="mini-card-rent">₹${t.rent.toLocaleString(`en-IN`)}</div>
            </div>
          </div>
        </div>

        <div class="match-score-tag">
          ⚡ ${r.bilateralScore}% Bilateral Compatibility • Rent Parity ₹${t.rent-e.rent>0?`+`:``}${(t.rent-e.rent).toLocaleString(`en-IN`)}
        </div>

        <div class="match-actions-col">
          <button class="match-chat-btn" id="start-chat-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Start Swap Discussion 💬
          </button>
          <button class="match-dismiss-btn" id="keep-swapping-btn">
            Keep Swapping Houses
          </button>
        </div>
      </div>
    `;let i=this.containerEl.querySelector(`#start-chat-btn`),a=this.containerEl.querySelector(`#keep-swapping-btn`);i&&i.addEventListener(`click`,()=>{this.hide(),this.onStartChat(this.candidate)}),a&&a.addEventListener(`click`,()=>this.hide())}},u=class{constructor(e,t){this.db=e,this.candidate=t,this.containerEl=document.createElement(`div`),this.containerEl.className=`modal-backdrop`,this.containerEl.id=`ml-insights-modal`}show(){document.body.appendChild(this.containerEl),this.render()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}render(){let e=this.candidate.matchResult,t=this.candidate.userHas;this.candidate.tenant;let n=e.breakdown;this.containerEl.innerHTML=`
      <div class="swap-dna-sheet">
        <div class="swap-dna-header">
          <div class="swap-dna-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--nb-teal)" stroke-width="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            ML Bilateral Match Diagnostics
          </div>
          <button class="chat-close-btn" id="ml-close-btn">✕</button>
        </div>

        <div class="swap-dna-body">
          <div style="background:linear-gradient(135deg, #0f172a, #1e293b); color:#ffffff; padding:18px; border-radius:18px; display:flex; align-items:center; justify-content:space-between;">
            <div>
              <div style="font-size:12px; color:#94a3b8; font-family:var(--font-heading);">Bilateral Swap Probability</div>
              <div style="font-size:32px; font-weight:800; color:#5eead4; font-family:var(--font-heading);">${e.bilateralScore}% Match</div>
              <div style="font-size:11px; color:#cbd5e1; margin-top:2px;">Reciprocal fit between BLR and PNQ</div>
            </div>
            <div style="width:54px; height:54px; border-radius:50%; border:4px solid #14b8a6; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:14px;">
              97/100
            </div>
          </div>

          <div style="font-size:13px; color:#334155; line-height:1.5; background:#f0fdfa; padding:12px 14px; border-radius:12px; border:1px solid #ccfbf1;">
            💡 <strong>Why this was suggested:</strong> ${e.whyMatch}
          </div>

          <!-- Compatibility Breakdown Bars -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Compatibility Breakdown</div>

            <!-- 1. Location Fit -->
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                <span>📍 City & Relocation Fit (35% Weight)</span>
                <span style="font-weight:700; color:var(--nb-teal-dark);">${n.locationFit}/35</span>
              </div>
              <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
                <div style="width:${n.locationFit/35*100}%; height:100%; background:var(--nb-teal);"></div>
              </div>
            </div>

            <!-- 2. Rent Parity -->
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                <span>💰 Rent Parity & Zero Deposit Lock (25% Weight)</span>
                <span style="font-weight:700; color:var(--nb-teal-dark);">${n.rentParity}/25</span>
              </div>
              <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
                <div style="width:${n.rentParity/25*100}%; height:100%; background:var(--nb-red);"></div>
              </div>
            </div>

            <!-- 3. Vibe, Pets, Society -->
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                <span>🐕 Vibe, Pet & Society Rules (20% Weight)</span>
                <span style="font-weight:700; color:var(--nb-teal-dark);">${n.vibeRules}/20</span>
              </div>
              <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
                <div style="width:${n.vibeRules/20*100}%; height:100%; background:#3b82f6;"></div>
              </div>
            </div>

            <!-- 4. Furniture & Timing -->
            <div>
              <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                <span>🛋️ Furniture Exchange & Move-in Timing (20% Weight)</span>
                <span style="font-weight:700; color:var(--nb-teal-dark);">${n.furnitureTiming}/20</span>
              </div>
              <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
                <div style="width:${n.furnitureTiming/20*100}%; height:100%; background:#ff9800;"></div>
              </div>
            </div>
          </div>

          <!-- Landlord & Society Vibe Report -->
          <div class="dna-criteria-group">
            <div class="dna-group-title">Verified Society & Landlord Vibe</div>
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:12px; font-size:12px; color:#475569; display:flex; flex-direction:column; gap:6px;">
              <div><strong>👤 Landlord Profile:</strong> ${t.vibe.landlordVibe}</div>
              <div><strong>🐾 Pet Policy:</strong> ${t.vibe.petFriendly?`Permitted by Society Bylaws (Dogs & Cats)`:`No Pets`}</div>
              <div><strong>🚗 Parking:</strong> ${t.vibe.parking}</div>
              <div><strong>⚡ Society Power:</strong> 100% DG Backup for WFH laptops and WiFi</div>
            </div>
          </div>
        </div>

        <div style="padding:14px 20px; border-top:1px solid var(--nb-border-light);">
          <button class="match-chat-btn" id="ml-okay-btn" style="width:100%;">
            Close Diagnostics
          </button>
        </div>
      </div>
    `;let r=this.containerEl.querySelector(`#ml-close-btn`),i=this.containerEl.querySelector(`#ml-okay-btn`);r&&r.addEventListener(`click`,()=>this.hide()),i&&i.addEventListener(`click`,()=>this.hide())}},d=class{constructor(e,t){this.db=e,this.onCriteriaAdded=t,this.nlProcessor=new n(e),this.containerEl=document.createElement(`div`),this.containerEl.className=`glass-frost-backdrop`,this.containerEl.id=`nlp-dialog-backdrop`}show(){document.body.appendChild(this.containerEl),this.render()}hide(){this.containerEl.parentNode&&this.containerEl.parentNode.removeChild(this.containerEl)}render(){this.containerEl.innerHTML=`
      <div class="nlp-glass-dialog dialog-red-glow">
        <div class="nlp-dialog-header">
          <div style="display:flex; align-items:center; gap:8px;">
            <div class="nlp-sparkle-badge">✨</div>
            <div style="font-family:var(--font-heading); font-size:16px; font-weight:700; color:#1e293b;">
              Add Requirement in Plain English
            </div>
          </div>
          <button class="chat-close-btn" id="nlp-dialog-close">✕</button>
        </div>

        <div style="font-size:13px; color:#64748b; line-height:1.45; margin-bottom:14px;">
          Describe what you're looking for. The NLP engine will parse your natural language, convert it into a structured key-value pair, and add it to your preferences form.
        </div>

        <!-- Natural Language Input Box with Subtle Red Glow -->
        <div class="nl-input-box nb-red-glow" style="margin-bottom:12px;">
          <input 
            type="text" 
            class="nl-input-field" 
            id="nlp-modal-input" 
            placeholder="e.g. Must have high floor with sunset balcony view & EV charger..."
            autofocus
          />
          <button class="nl-send-btn" id="nlp-modal-send" title="Add Requirement">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        <!-- Quick Suggestions -->
        <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:16px;">
          <span style="font-size:11px; font-weight:700; color:#475569; text-transform:uppercase;">Quick Inspirations</span>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <span class="quick-prompt-chip" data-text="Balcony with natural morning sunlight & plants">
              🌱 Sunny Balcony for Plants
            </span>
            <span class="quick-prompt-chip" data-text="EV two-wheeler charging station in parking">
              ⚡ EV Charging Station
            </span>
            <span class="quick-prompt-chip" data-text="High floor with tree-top or hill view">
              🏙️ High Floor Tree View
            </span>
          </div>
        </div>

        <div style="display:flex; gap:10px; justify-content:flex-end;">
          <button class="match-dismiss-btn" id="nlp-dialog-cancel" style="padding:9px 16px; font-size:13px;">Cancel</button>
          <button class="match-chat-btn" id="nlp-dialog-submit" style="padding:9px 20px; font-size:13px;">
            Add to Form & Update ML ✨
          </button>
        </div>
      </div>
    `,this.attachEvents()}attachEvents(){let e=this.containerEl.querySelector(`#nlp-dialog-close`),t=this.containerEl.querySelector(`#nlp-dialog-cancel`),n=this.containerEl.querySelector(`#nlp-dialog-submit`),r=this.containerEl.querySelector(`#nlp-modal-send`),i=this.containerEl.querySelector(`#nlp-modal-input`),a=this.containerEl.querySelectorAll(`.quick-prompt-chip`),o=()=>this.hide();e&&e.addEventListener(`click`,o),t&&t.addEventListener(`click`,o);let s=()=>{let e=i.value.trim();if(!e)return;let t=this.nlProcessor.processExtraCriteria(e);t&&(this.db.currentUser.userWants={...t.updatedPayload},this.hide(),this.onCriteriaAdded&&this.onCriteriaAdded(t.addedCriteria,t.updatedPayload))};n&&n.addEventListener(`click`,s),r&&r.addEventListener(`click`,s),i&&i.addEventListener(`keydown`,e=>{e.key===`Enter`&&s()}),a.forEach(e=>{e.addEventListener(`click`,()=>{i.value=e.dataset.text,s()})})}},f=class{constructor(e,t){this.db=e,this.onPreferencesUpdated=t,this.isHouseExpanded=!1}renderTo(e){this.container=e,this.render()}render(){let e=this.db.currentUser,t=e.userHas,n=e.userWants;this.container.innerHTML=`
      <div class="my-profile-container">
        
        <!-- User Top Banner -->
        <div class="profile-user-header">
          <img src="${e.avatar}" alt="${e.name}" class="profile-user-avatar" />
          <div style="flex:1;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span class="profile-user-name">${e.name}</span>
              <span class="profile-verified-badge">✓ Verified</span>
            </div>
            <div class="profile-user-role">${e.role}</div>
            <div style="font-size:12px; color:#64748b; margin-top:2px;">📍 ${t.locality}, ${t.city}</div>
          </div>
        </div>

        <!-- SECTION 1: MY LISTED HOUSE -->
        <div class="profile-card-section">
          <div class="profile-section-header">
            <div class="profile-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--nb-teal)" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              My Listed House (What I Have)
            </div>
            <span class="profile-status-pill">Active on Swap</span>
          </div>

          <!-- House Quick Summary Card -->
          <div class="my-house-preview-card">
            <div class="house-preview-img-box">
              <img src="${t.photos[0]}" alt="${t.title}" class="house-preview-img" />
              <div class="house-preview-rent-badge">₹${t.rent.toLocaleString(`en-IN`)}/mo</div>
            </div>

            <div class="house-preview-info">
              <div class="house-preview-title">${t.title}</div>
              <div class="house-preview-sub">
                ${t.locality}, ${t.city} • ${t.bhk} • ${t.sqft} sq.ft
              </div>

              <!-- BOOST MY VISIBILITY BUTTON (Now placed in My House as requested) -->
              <button class="boost-visibility-btn" id="btn-boost-visibility" title="Promote your listing across Pune and Mumbai swappers">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                Boost My Listing Visibility ⚡
              </button>
            </div>
          </div>

          <!-- Expandable House Details Section -->
          ${this.isHouseExpanded?`
            <div class="house-expanded-details">
              <div class="expanded-form-grid">
                <div class="form-kv-item">
                  <span class="form-kv-key">Society Name</span>
                  <span class="form-kv-val">${t.societyName}</span>
                </div>
                <div class="form-kv-item">
                  <span class="form-kv-key">Floor & Elevators</span>
                  <span class="form-kv-val">${t.floor}</span>
                </div>
                <div class="form-kv-item">
                  <span class="form-kv-key">Security Deposit</span>
                  <span class="form-kv-val">₹${t.deposit.toLocaleString(`en-IN`)} (Transferable)</span>
                </div>
                <div class="form-kv-item">
                  <span class="form-kv-key">Landlord Agreement</span>
                  <span class="form-kv-val" style="color:var(--nb-teal-dark); font-weight:700;">✓ Tri-Party NOC Pre-Approved</span>
                </div>
              </div>

              <div style="font-size:12px; color:#475569; margin-top:8px;">
                <strong>🛋️ Furniture Offered to Swap Counterpart:</strong>
                <div style="display:flex; flex-wrap:wrap; gap:5px; margin-top:4px;">
                  ${t.furnitureToSwap.map(e=>`<span class="furniture-pill" style="font-size:11px;">${e}</span>`).join(``)}
                </div>
              </div>
            </div>
          `:``}

          <!-- Show More / Show Less Button -->
          <button class="show-more-toggle-btn" id="btn-toggle-house-details">
            ${this.isHouseExpanded?`Show Less Details ▴`:`Show Complete House Details ▾`}
          </button>
        </div>

        <!-- SECTION 2: MY SWAP PREFERENCES (FORM FORMAT + PLUS NLP BUTTON) -->
        <div class="profile-card-section">
          <div class="profile-section-header">
            <div class="profile-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--nb-red)" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              My Swap Preferences
            </div>

            <!-- Small Plus Button to open NLP Dialog with Frosted Glass -->
            <button class="add-pref-plus-btn" id="btn-add-pref-plus" title="Add extra requirement in plain English">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              <span>Add in English</span>
            </button>
          </div>

          <div style="font-size:12px; color:#64748b; margin-bottom:12px;">
            These structured key-value parameters guide the bilateral ML engine. Tap <strong>+</strong> to add any preference in natural language.
          </div>

          <!-- CLEAN KEY-VALUE FORM FORMAT (Replacing cramped green tiles) -->
          <div class="preferences-form-table">
            <div class="pref-form-row">
              <span class="pref-form-label">Target Relocation City</span>
              <span class="pref-form-value highlight-teal">📍 ${n.targetCity}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Preferred Localities</span>
              <span class="pref-form-value">${(n.preferredLocalities||[]).join(`, `)}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Configuration</span>
              <span class="pref-form-value">🏠 ${n.bhk} (${n.furnishing})</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Monthly Rent Budget</span>
              <span class="pref-form-value highlight-red">💰 Up to ₹${n.maxRent.toLocaleString(`en-IN`)} / month</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Target Move-in Date</span>
              <span class="pref-form-value">📅 ${n.moveInDate||`November 1, 2026`}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Pet Friendliness</span>
              <span class="pref-form-value">${n.petFriendly?`🐕 Must Allow Pets (Dogs OK)`:`Flexible`}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Food Habit Preference</span>
              <span class="pref-form-value">🥗 ${n.foodPreference}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Parking Requirement</span>
              <span class="pref-form-value">🚗 ${n.parkingNeeded}</span>
            </div>

            <div class="pref-form-row">
              <span class="pref-form-label">Furniture Swap Willingness</span>
              <span class="pref-form-value">${n.willingToSwapFurniture?`🛋️ Yes (Willing to exchange)`:`No`}</span>
            </div>

            <!-- Custom Criteria added via NLP -->
            ${(n.customCriteria||[]).map((e,t)=>`
              <div class="pref-form-row custom-nlp-row">
                <span class="pref-form-label">✨ Custom Requirement #${t+1}</span>
                <span class="pref-form-value nlp-value-text">
                  ${e}
                  <span class="remove-crit-x" data-crit-idx="${t}" title="Remove">×</span>
                </span>
              </div>
            `).join(``)}
          </div>

        </div>

      </div>
    `,this.attachEvents()}attachEvents(){let e=this.container.querySelector(`#btn-toggle-house-details`),t=this.container.querySelector(`#btn-boost-visibility`),n=this.container.querySelector(`#btn-add-pref-plus`),r=this.container.querySelectorAll(`.remove-crit-x`);e&&e.addEventListener(`click`,()=>{this.isHouseExpanded=!this.isHouseExpanded,this.render()}),t&&t.addEventListener(`click`,()=>{t.style.transform=`scale(1.05)`,setTimeout(()=>{t.style.transform=`none`},250),alert(`⚡ Visibility Boosted!
Your Koramangala flat has been prioritized at the top of the swap queue for 16 verified candidates in Pune looking for Bangalore.`)}),n&&n.addEventListener(`click`,()=>{new d(this.db,(e,t)=>{this.render(),this.onPreferencesUpdated&&this.onPreferencesUpdated(t)}).show()}),r.forEach(e=>{e.addEventListener(`click`,e=>{let t=parseInt(e.target.dataset.critIdx,10);this.db.currentUser.userWants.customCriteria.splice(t,1),this.render(),this.onPreferencesUpdated&&this.onPreferencesUpdated(this.db.currentUser.userWants)})})}},p=class{constructor(e){this.db=e}renderTo(e){e.innerHTML=`
      <div style="flex:1; overflow-y:auto; padding:16px; display:flex; flex-direction:column; gap:16px; background:#f8fafc;">
        <!-- Hero Header -->
        <div style="background:linear-gradient(135deg, #1e293b, #0f172a); color:#ffffff; border-radius:20px; padding:20px; box-shadow:0 8px 24px rgba(0,0,0,0.2);">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
            <span style="background:var(--nb-red); color:#fff; font-size:10px; font-weight:800; padding:2px 8px; border-radius:6px;">OFFICIAL</span>
            <span style="font-family:var(--font-heading); font-size:13px; font-weight:700; color:#5eead4;">NoBroker Swap Ecosystem</span>
          </div>
          <div style="font-family:var(--font-heading); font-size:20px; font-weight:800; line-height:1.3; margin-bottom:6px;">
            Zero Brokerage. Zero Vacant Days.
          </div>
          <div style="font-size:12px; color:#cbd5e1; line-height:1.45;">
            The safest way for tenants in India to swap permanent rental homes across cities without losing security deposits or breaking tenancy chains.
          </div>
        </div>

        <!-- 1. Landlord 0% Vacancy Guarantee -->
        <div style="background:#ffffff; border-radius:18px; border:1px solid #e2e8f0; padding:16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:38px; height:38px; border-radius:10px; background:#ecfdf5; color:var(--nb-teal); display:flex; align-items:center; justify-content:center; font-size:18px;">
              🛡️
            </div>
            <div>
              <div style="font-family:var(--font-heading); font-size:14px; font-weight:700; color:#1e293b;">
                0 Vacancy Period Guarantee for Owners
              </div>
              <div style="font-size:11px; color:#64748b;">
                100% rental continuity for your landlord
              </div>
            </div>
          </div>
          <div style="font-size:12px; color:#475569; line-height:1.45;">
            When you swap, your incoming tenant begins their lease on the exact day you depart. NoBroker provides a pre-drafted legal Tri-Party NOC that owners can sign via Aadhaar e-Sign in 2 minutes.
          </div>
          <button class="match-chat-btn" id="generate-noc-btn" style="background:#0f766e; padding:8px 14px; font-size:12px; align-self:flex-start;">
            Download Landlord NOC Draft (PDF) 📄
          </button>
        </div>

        <!-- 2. Legal Tenancy Transition & E-Sign -->
        <div style="background:#ffffff; border-radius:18px; border:1px solid #e2e8f0; padding:16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:38px; height:38px; border-radius:10px; background:#eff6ff; color:#2563eb; display:flex; align-items:center; justify-content:center; font-size:18px;">
              ⚖️
            </div>
            <div>
              <div style="font-family:var(--font-heading); font-size:14px; font-weight:700; color:#1e293b;">
                Inter-City Legal Lease Transfer
              </div>
              <div style="font-size:11px; color:#64748b;">
                State stamp duty & registered rental agreements
              </div>
            </div>
          </div>
          <div style="font-size:12px; color:#475569; line-height:1.45;">
            NoBroker Legal automates digital stamping for Karnataka and Maharashtra state laws, transferring security deposit balances directly between outgoing and incoming tenants.
          </div>
        </div>

        <!-- 3. Furniture Exchange & Packers & Movers -->
        <div style="background:#ffffff; border-radius:18px; border:1px solid #e2e8f0; padding:16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="width:38px; height:38px; border-radius:10px; background:#fef2f2; color:var(--nb-red); display:flex; align-items:center; justify-content:center; font-size:18px;">
              🚚
            </div>
            <div>
              <div style="font-family:var(--font-heading); font-size:14px; font-weight:700; color:#1e293b;">
                NoBroker Move: 25% Swap Discount
              </div>
              <div style="font-size:11px; color:#64748b;">
                Only move your personal boxes, not heavy beds and sofas
              </div>
            </div>
          </div>
          <div style="font-size:12px; color:#475569; line-height:1.45;">
            By swapping heavy items (sofas, fridge, dining sets) with your counterpart, swappers save up to ₹24,000 on moving costs!
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-family:monospace; background:#f1f5f9; padding:4px 8px; border-radius:6px; font-size:11px; font-weight:700; color:var(--nb-red);">
              COUPON: NBSWAP25
            </span>
            <span style="font-size:11px; color:var(--nb-teal-dark); font-weight:600;">Active for your account ✓</span>
          </div>
        </div>

        <!-- 4. Swap Prime Pass (Revenue Model) -->
        <div style="background:linear-gradient(135deg, #fffbeb, #fef3c7); border:1.5px solid #fcd34d; border-radius:18px; padding:16px; display:flex; flex-direction:column; gap:8px;">
          <div style="font-family:var(--font-heading); font-size:14px; font-weight:800; color:#92400e; display:flex; align-items:center; gap:6px;">
            ⭐ NoBroker Swap Prime Pass
          </div>
          <div style="font-size:12px; color:#78350f; line-height:1.4;">
            Unlock unlimited house swipes, 10x bilateral AI matchmaking, dedicated legal executive for landlord NOC, and free agreement e-stamping.
          </div>
          <button class="match-chat-btn" style="background:#d97706; padding:8px 14px; font-size:12px; margin-top:4px;">
            Upgrade to Swap Prime (₹999 / year)
          </button>
        </div>
      </div>
    `;let t=e.querySelector(`#generate-noc-btn`);t&&t.addEventListener(`click`,()=>{alert(`Generated Tri-Party Landlord NOC for Tranquil Residency Koramangala! Download ready.`)})}},m=class{constructor(){this.db=JSON.parse(JSON.stringify(e)),this.engine=new t(this.db),this.nlProcessor=new n(this.db),this.activeTab=`explore`,this.deck=null,this.swapDnaPanel=null,this.myProfileView=new f(this.db,e=>{this.handleCriteriaUpdated(e)}),this.swapServicesView=new p(this.db),this.init()}init(){this.updateClock(),setInterval(()=>this.updateClock(),3e4),this.refreshRankings();let e=document.getElementById(`deck-wrapper`);this.deck=new r(e,{onSwipeRight:e=>this.handleSwipeLike(e),onSwipeLeft:e=>this.handleSwipePass(e),onSwipeUp:e=>this.handleSuperSwap(e),onWhyMatch:e=>this.openMlDiagnostics(e),onEmpty:()=>{}}),this.deck.setCards(this.rankedCandidates),this.swapDnaPanel=new a(this.db,e=>{this.handleCriteriaUpdated(e)}),this.bindEvents(),this.updateDesktopPanels()}refreshRankings(){this.rankedCandidates=this.engine.getRankedCandidates(this.db.currentUser,this.db.swapCandidates)}bindEvents(){let e=document.getElementById(`btn-mode-mobile`),t=document.getElementById(`btn-mode-desktop`),n=document.getElementById(`app-viewport`);e&&t&&n&&(e.addEventListener(`click`,()=>{e.classList.add(`active`),t.classList.remove(`active`),n.className=`app-viewport mode-mobile`}),t.addEventListener(`click`,()=>{t.classList.add(`active`),e.classList.remove(`active`),n.className=`app-viewport mode-desktop`,this.updateDesktopPanels()}));let r=document.getElementById(`btn-restart-onboarding`);r&&r.addEventListener(`click`,()=>{new i(this.db,e=>{this.handleCriteriaUpdated(e.userWants)}).show()});let a=document.getElementById(`btn-open-dna`);a&&a.addEventListener(`click`,()=>{this.openSwapDna()});let o=document.getElementById(`header-chat-btn`);o&&o.addEventListener(`click`,()=>{this.switchTab(`chats`)}),document.querySelectorAll(`.nav-item`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.tab;this.switchTab(t)})});let s=document.getElementById(`desktop-nl-input`),c=document.getElementById(`desktop-nl-btn`),l=()=>{let e=s.value.trim();if(!e)return;s.value=``;let t=this.nlProcessor.processExtraCriteria(e);t&&this.handleCriteriaUpdated(t.updatedPayload)};c&&c.addEventListener(`click`,l),s&&s.addEventListener(`keydown`,e=>{e.key===`Enter`&&l()})}handleSwipeLike(e){e.matchResult.bilateralScore>=80&&new l(this.db,e,e=>{this.openChat(e)}).show()}handleSwipePass(e){console.log(`Passed on ${e.userHas.title}`)}handleSuperSwap(e){new l(this.db,e,e=>{this.openChat(e)}).show()}openChat(e){new o(this.db,e).show()}openMlDiagnostics(e){new u(this.db,e).show()}openSwapDna(){this.swapDnaPanel.show()}handleCriteriaUpdated(e){this.db.currentUser.userWants={...e},this.refreshRankings(),this.deck&&this.deck.setCards(this.rankedCandidates),this.updateDesktopPanels()}switchTab(e){this.activeTab=e,document.querySelectorAll(`.nav-item`).forEach(t=>{t.classList.toggle(`active`,t.dataset.tab===e)});let t=document.getElementById(`main-center-view`);if(t){if(e===`explore`){t.innerHTML=`
        <div class="deck-wrapper" id="deck-wrapper"></div>
      `;let e=document.getElementById(`deck-wrapper`);this.deck=new r(e,{onSwipeRight:e=>this.handleSwipeLike(e),onSwipeLeft:e=>this.handleSwipePass(e),onSwipeUp:e=>this.handleSuperSwap(e),onWhyMatch:e=>this.openMlDiagnostics(e)}),this.deck.setCards(this.rankedCandidates)}else if(e===`chats`){let e=this.rankedCandidates[0];this.openChat(e),this.switchTab(`explore`)}else e===`my-profile`?this.myProfileView.renderTo(t):e===`services`&&this.swapServicesView.renderTo(t)}}updateDesktopPanels(){let e=this.db.currentUser.userWants,t=document.getElementById(`desktop-dna-chips`),n=document.getElementById(`desktop-insights-content`);if(t&&(t.innerHTML=`
        <div class="preferences-form-table" style="font-size:12px;">
          <div class="pref-form-row">
            <span class="pref-form-label">Relocation Route</span>
            <span class="pref-form-value highlight-teal">📍 ${this.db.currentUser.userHas.city} ⇄ ${e.targetCity}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Localities</span>
            <span class="pref-form-value">${(e.preferredLocalities||[`Koregaon Park`]).join(`, `)}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Configuration</span>
            <span class="pref-form-value">🏠 ${e.bhk}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Max Budget</span>
            <span class="pref-form-value highlight-red">💰 ₹${e.maxRent.toLocaleString(`en-IN`)}/mo</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Pet Friendly</span>
            <span class="pref-form-value">${e.petFriendly?`🐕 Yes (Dogs OK)`:`Flexible`}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Food Habits</span>
            <span class="pref-form-value">🥗 ${e.foodPreference}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Parking</span>
            <span class="pref-form-value">🚗 ${e.parkingNeeded}</span>
          </div>
          <div class="pref-form-row">
            <span class="pref-form-label">Swap Furniture</span>
            <span class="pref-form-value">${e.willingToSwapFurniture?`🛋️ Yes`:`No`}</span>
          </div>
          ${(e.customCriteria||[]).map(e=>`
            <div class="pref-form-row custom-nlp-row">
              <span class="pref-form-label">✨ Custom Note</span>
              <span class="pref-form-value nlp-value-text">${e}</span>
            </div>
          `).join(``)}
        </div>
      `),n&&this.rankedCandidates.length>0){let e=this.rankedCandidates[0],t=e.matchResult,r=t.breakdown;n.innerHTML=`
        <div style="background:#f0fdfa; border:1px solid #ccfbf1; border-radius:16px; padding:16px; margin-bottom:14px;">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
            <span style="font-family:var(--font-heading); font-size:13px; font-weight:800; color:#0f766e;">Top Bilateral Candidate</span>
            <span style="background:var(--nb-teal); color:#fff; font-size:12px; font-weight:800; padding:3px 9px; border-radius:9999px;">
              ${t.bilateralScore}%
            </span>
          </div>
          <div style="font-size:14px; color:#1e293b; font-weight:700;">
            ${e.tenant.name} (${e.userHas.locality}, ${e.userHas.city})
          </div>
          <div style="font-size:12px; color:#64748b; margin-top:3px;">
            Rent: ₹${e.userHas.rent.toLocaleString(`en-IN`)}/mo • ${e.userHas.bhk}
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:12px; font-size:12px;">
          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <span>Location Fit (35%)</span>
              <span style="font-weight:700; color:var(--nb-teal-dark);">${r.locationFit}/35</span>
            </div>
            <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
              <div style="width:${r.locationFit/35*100}%; height:100%; background:var(--nb-teal);"></div>
            </div>
          </div>

          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <span>Rent Parity (25%)</span>
              <span style="font-weight:700; color:var(--nb-red);">${r.rentParity}/25</span>
            </div>
            <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
              <div style="width:${r.rentParity/25*100}%; height:100%; background:var(--nb-red);"></div>
            </div>
          </div>

          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
              <span>Vibe & Rules (20%)</span>
              <span style="font-weight:700; color:#3b82f6;">${r.vibeRules}/20</span>
            </div>
            <div style="height:6px; background:#e2e8f0; border-radius:9999px; overflow:hidden;">
              <div style="width:${r.vibeRules/20*100}%; height:100%; background:#3b82f6;"></div>
            </div>
          </div>
        </div>

        <div style="margin-top:16px; padding:12px; background:#f8fafc; border-radius:12px; border:1px solid #e2e8f0; font-size:12px; color:#475569; line-height:1.45;">
          <strong>0 Vacant Days:</strong> Both tenants have verified lease agreements ready to transfer simultaneously on Nov 1st.
        </div>
      `}}updateClock(){let e=document.getElementById(`android-clock-time`);if(!e)return;let t=new Date;e.textContent=`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`}};window.addEventListener(`DOMContentLoaded`,()=>{window.app=new m});