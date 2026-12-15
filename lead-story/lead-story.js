const seed=[
 {id:'ferry',headline:'Ferry service returns to the east pier',desk:'Harbor',status:'verified',words:420},
 {id:'boardwalk',headline:'A new reading room on the boardwalk',desk:'Culture',status:'verified',words:250},
 {id:'lights',headline:'Council studies later market hours',desk:'City',status:'draft',words:190},
 {id:'regatta',headline:'Regatta traffic rerouted on Saturday',desk:'Briefs',status:'verified',words:175}
];
const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
export function checkLeadStories(stories){
 if(!Array.isArray(stories)||stories.length<1||stories.length>32)throw new RangeError('Use 1–32 lead candidates.');
 const ids=new Set();
 return stories.map(row=>{
  const {id,headline,desk,status,words}=row??{};
  if(typeof id!=='string'||!id.trim()||id.length>40||ids.has(id)||typeof headline!=='string'||!headline.trim()||headline.length>150||typeof desk!=='string'||!desk.trim()||desk.length>36||!['draft','verified'].includes(status)||!integer(words,1,15000))throw new RangeError('Each story needs a unique ID, headline, desk, draft/verified state and whole word count.');
  ids.add(id);return {id,headline,desk,status,words};
 });
}
export function proofLead(stories,id,limit){
 if(!integer(limit,1,15000))throw new RangeError('Lead allowance must be 1–15000 words.');
 const story=checkLeadStories(stories).find(s=>s.id===id);
 if(!story)throw new RangeError('Unknown story ID.');
 return {...story,remaining:limit-story.words,eligible:story.status==='verified'&&story.words<=limit};
}
const stipple=Array.from({length:160},(_,i)=>{
 const n=Math.imul(i+91,208762037)||0;
 const x=184+(n>>>0)%341,y=98+((Math.imul(n,46567)>>>0)%216);
 return i%4===0?`<path d="M${x} ${y}l${1+i%5} ${i%2-1}" fill="none" stroke="#605244" stroke-width=".48" opacity=".29"/>`:`<circle cx="${x}" cy="${y}" r="${[.23,.36,.64][i%3]}" fill="${['#a36538','#383a45','#6f7b83'][i%3]}" opacity="${.14+i%4*.06}"/>`;
}).join('');
const art=`<div class="bed">
<svg class="press" viewBox="0 0 740 418" aria-hidden="true">
<defs>
<linearGradient id="iron" x2=".35" y2="1"><stop stop-color="#9bb5c4"/><stop offset=".16" stop-color="#496d8b"/><stop offset=".44" stop-color="#2a4c69"/><stop offset=".74" stop-color="#1e3956"/><stop offset="1" stop-color="#102637"/></linearGradient>
<linearGradient id="brass" x2=".13" y2="1"><stop stop-color="#fff0b7"/><stop offset=".16" stop-color="#cda170"/><stop offset=".39" stop-color="#775346"/><stop offset=".64" stop-color="#af8154"/><stop offset=".83" stop-color="#e9bc84"/><stop offset="1" stop-color="#654b3c"/></linearGradient>
<linearGradient id="copper" x2=".12" y2="1"><stop stop-color="#ffe4af"/><stop offset=".12" stop-color="#e4b07f"/><stop offset=".35" stop-color="#945e48"/><stop offset=".53" stop-color="#6f4b41"/><stop offset=".77" stop-color="#d99d6a"/><stop offset="1" stop-color="#643b33"/></linearGradient>
<linearGradient id="vellum" x2=".22" y2="1"><stop stop-color="#fffaf0"/><stop offset=".34" stop-color="#faf4dd"/><stop offset=".62" stop-color="#eadcc0"/><stop offset=".86" stop-color="#f4e9cf"/><stop offset="1" stop-color="#c4af8c"/></linearGradient>
<linearGradient id="bookInk" x2=".21" y2="1"><stop stop-color="#2e5f8d"/><stop offset=".44" stop-color="#285175"/><stop offset="1" stop-color="#142c49"/></linearGradient>
<linearGradient id="inkfade" x2="1" y2="0"><stop stop-color="#112e49" stop-opacity="0"/><stop offset=".29" stop-color="#28587c" stop-opacity=".09"/><stop offset=".64" stop-color="#1f4770" stop-opacity=".31"/><stop offset="1" stop-color="#2a4662" stop-opacity=".03"/></linearGradient>
<pattern id="pressGrain" width="24" height="9" patternUnits="userSpaceOnUse"><path d="M2 2h8m2 4h6m2-3h4" stroke="#fff1c1" stroke-width=".58" opacity=".31"/><path d="M0 7h4m11-5h3" stroke="#1b2d43" stroke-width=".8" opacity=".29"/></pattern>
<pattern id="paperFibres" width="16" height="10" patternUnits="userSpaceOnUse"><path d="M3 2q4 2 7 1m-9 5h4m7-1 3 1" fill="none" stroke="#86725a" stroke-width=".43" opacity=".39"/></pattern>
<pattern id="inkCells" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1.9" cy="1.7" r=".72" fill="#1e466f" opacity=".53"/></pattern>
<clipPath id="paperClip"><path d="M172 58 525 63 550 82V338Q521 347 503 339L177 335 166 321V74Z"/></clipPath>
<filter id="bedShadow" x="-30%" width="160%" y="-70%" height="240%"><feGaussianBlur stdDeviation="9"/></filter>
</defs>
<ellipse cx="366" cy="364" rx="321" ry="30" fill="#1f3c57" opacity=".32" filter="url(#bedShadow)"/>
<path d="M62 40H672l34 22 13 281-28 29H53l-32-22L34 65Z" fill="url(#iron)" stroke="#344758" stroke-width="2"/>
<path d="M64 46h604l31 22 11 271-23 25H58l-29-21L40 70Z" fill="url(#pressGrain)"/>
<path d="M69 52h593l28 20 11 260-21 25H61l-24-21L47 72Z" fill="#385574" stroke="#a5b6bd" stroke-width="1.7"/>
<path d="M89 72h565l24 16v230l-23 23H89l-20-15V92Z" fill="#1a344b" stroke="#152d41" stroke-width="2"/>
<path d="M90 76h561l21 15v218l-18 25H93l-18-12V95Z" fill="url(#pressGrain)" opacity=".75"/>
<path d="M95 86h548M82 114v196m574-199v205M94 328h551" fill="none" stroke="#87a5b8" opacity=".56" stroke-width="1.2"/>
<g fill="url(#brass)" stroke="#513f38" stroke-width="1">${[[57,76],[688,75],[48,319],[692,320]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9"/><path d="M${x-4} ${y}h8" stroke="#3d4645"/>`).join('')}</g>
<g class="sheet">
<path d="m176 65 355 4 23 22v250l-43 13-341-3-14-17V83Z" fill="#112b43" opacity=".7" filter="url(#bedShadow)"/>
<path d="M172 58 525 63 550 82V338Q521 347 503 339L177 335 166 321V74Z" fill="url(#vellum)" stroke="#96866b" stroke-width="1.15"/>
<g clip-path="url(#paperClip)">
<path d="M163 57h390v287H163Z" fill="url(#paperFibres)"/>
<g class="grainRoll" opacity=".44"><path d="M173 69h361v270H173Z" fill="url(#paperFibres)"/><path d="M301 72q27 46 20 99t37 157h48q-30-45-31-89t-8-91-13-76Z" fill="#fffdf2" opacity=".46"/><path d="M380 61q37 64 34 111t37 164h22q-20-45-15-102T439 61Z" fill="#614638" opacity=".09"/></g>
<g opacity=".72">${stipple}</g>
<g class="masthead"><path d="M186 87h347v50H186Z" fill="url(#bookInk)"/><path d="M191 91h337v43H191Z" fill="none" stroke="#7692a8" stroke-width=".8"/><text x="360" y="120" text-anchor="middle" fill="#f6e8c0" font-size="29" font-family="Georgia,serif" font-weight="700" letter-spacing=".9">TIDEPOST GAZETTE</text><path d="M188 144h343M188 148h343" stroke="#385472" fill="none" stroke-width=".78"/></g>
<path d="M187 172h345v73H187Z" fill="#fff8e2" opacity=".62"/>
<g class="imprint"><path class="inkFill" d="M187 171h346v72l-346 3Z" fill="url(#inkfade)"/><path d="M188 171h344v72H188Z" fill="url(#inkCells)" opacity=".62"/></g>
<path d="M188 167v-6h15m310 0h16v6m-341 68v10h15m311 0h15v-10" fill="none" stroke="#a26443" stroke-width="1.15"/>
<text x="196" y="163" class="sheet-label">HARBOR DESK · EDITION LEAD</text>
<g class="headline"></g>
<path d="M191 250h336m-336 8h336m-336 65h336M302 262v59m111-59v59" stroke="#627784" fill="none" opacity=".78"/>
<path d="M195 270h98m-98 7h94m-94 8h99m-99 8h90m-90 7h95m-95 8h86m29-38h99m-99 7h93m-93 8h95m-95 8h100m-100 7h92m-92 8h94m18-38h101m-101 7h89m-89 8h104m-104 8h99m-99 7h93m-93 8h101" stroke="#4b6b83" opacity=".48" fill="none"/>
<text x="196" y="331" font-family="monospace" font-size="8" fill="#416481">NORTH PIER PRESS · FORM A</text>
</g>
<path d="M523 63q6 14 26 19l-24-2Z" fill="#f0e1bf" stroke="#c0ad8c" stroke-width=".7"/>
<path d="M504 339q24 7 45-1l-13 8-17 2Z" fill="#fff9e4" stroke="#ad9a7c" stroke-width=".55"/>
</g>
<g class="register" fill="url(#brass)" stroke="#3b393a" stroke-width="1.15">
<path d="M107 87h65v23h-22l-12 12h-31Zm0 201h31l12 12h22v23h-65ZM544 90h60v33h-29l-11-12h-20Zm0 212h20l11-12h29v33h-60Z"/>
<path d="M116 93h42m-42 225h42m402-222h34m-34 222h34" stroke="#f6d799" fill="none"/><path d="M117 111h11m-11 188h11m465-188h-11m11 188h-11" stroke="#674b3b"/>
<circle cx="131" cy="105" r="4.6"/><circle cx="131" cy="306" r="4.6"/><circle cx="584" cy="106" r="4.6"/><circle cx="584" cy="309" r="4.6"/>
</g>
<g class="roller">
<path d="M104 276q252 11 493 1v14q-255 10-493 0Z" fill="#172836" opacity=".35" filter="url(#bedShadow)"/>
<path d="M99 255h512v21H99Z" fill="#283d4c" stroke="#7d7d71"/>
<path d="M112 249h485v32H112Z" fill="url(#copper)" stroke="#594842" stroke-width="1"/>
<path d="M114 251h481v27H114Z" fill="url(#pressGrain)" opacity=".83"/>
<path d="M120 254h468m-466 4h466m-471 18h472" stroke="#f6d5a4" opacity=".55" fill="none"/>
<g fill="url(#brass)" stroke="#443e39" stroke-width="1.1"><circle cx="110" cy="265" r="17"/><circle cx="598" cy="265" r="17"/><circle cx="110" cy="265" r="10"/><circle cx="598" cy="265" r="10"/><path d="M104 265h12m476 0h12" stroke="#614635"/></g>
</g>
<g class="lever" fill="url(#brass)" stroke="#433a38" stroke-width="1.35">
<path d="M624 241Q619 207 627 178L647 117 660 121 643 182 643 221 656 251l-14 16Z"/>
<path d="M648 123 632 180l1 44m15 27-10-24" stroke="#fee1a7" opacity=".57" fill="none"/>
<path d="M639 104q9-9 18-8l19 3 12 13-4 16-12 6-32-7-5-12Z" fill="url(#copper)"/>
<path d="M644 105q18-3 32 5m-28-1 28 7m-26-2 24 7" stroke="#f3ca96" opacity=".73"/>
</g>
<circle cx="641" cy="253" r="18" fill="url(#brass)" stroke="#3d3c3f" stroke-width="1.5"/><circle cx="641" cy="253" r="10" fill="#3c5570" stroke="#e4ac79"/><path d="M636 253h10" stroke="#f4c38c"/>
<path d="M618 278h49v29h-49Z" fill="#20364d" stroke="#8ba0aa"/><path d="M625 292h34m-27-8v16m8-16v16m8-16v16" stroke="#ddb780" opacity=".74" fill="none"/>
<text x="61" y="393" fill="#4c5d68" font-size="11" font-family="monospace" letter-spacing="1.3">BED 01 · BRASS REGISTER / HAND PRESS</text>
<text x="676" y="393" text-anchor="end" fill="#7d503d" font-size="10" font-family="monospace" letter-spacing="1">PULL TO INK</text>
</svg><div class="press-zone" aria-hidden="true"></div></div>`;
const markup=`<style>
:host{display:block;color:#153953}*{box-sizing:border-box}.bed{position:relative}svg{width:100%;height:auto;display:block;overflow:visible}.press-zone{position:absolute;left:81%;top:16%;width:18%;height:37%;cursor:ns-resize;touch-action:none}.press-zone::after{content:"";position:absolute;inset:4%;border-radius:22px;outline:1px dashed #b67b4c;opacity:0}.press-zone:hover::after{opacity:.53}
.masthead{transition:transform .43s cubic-bezier(.2,.67,.28,1.17)}.sheet{transform:translateY(var(--sheetPull,0px));transition:transform .24s cubic-bezier(.22,.69,.29,1.13)}.grainRoll{transform:translateY(var(--grainPull,0px));transition:transform .21s}.roller{transform:translateY(var(--rollerPull,0px));transition:transform .24s cubic-bezier(.21,.62,.29,1.08)}.lever{transform-origin:641px 253px;transform:rotate(var(--leverPull,0deg));transition:transform .26s cubic-bezier(.2,.72,.29,1.17)}.register{transition:transform .25s;transform:translateY(var(--registerPull,0px))}.imprint{opacity:.17;transition:opacity .30s .07s}.draft .masthead{transform:translateY(-3px)}.draft .imprint{opacity:.31}.loading .imprint{opacity:var(--inkPull,.32)}.loading .lever,.loading .roller,.loading .sheet,.loading .grainRoll,.loading .register{transition-duration:.10s}.registered .imprint{opacity:.53}.registered .headline{opacity:1}.invalid .imprint{opacity:.13}.draft .headline{opacity:.71}.sheet-label{fill:#7e533c;font:9px ui-monospace,monospace;letter-spacing:1.17px}.headline text{font:700 21px Georgia,serif;fill:#203b62}.headline .long{font-size:17px}.headline .pressedLabel{stroke:#294569;stroke-width:.12px;paint-order:stroke}
.pressed .roller{animation:strikeRoll .57s cubic-bezier(.21,.75,.27,1.03) both}.pressed .imprint{animation:inkImpression .57s .065s ease-out both}.pressed .grainRoll{animation:feedGrain .51s ease-out both}.pressed .lever{animation:clampReturn .55s both}
@keyframes strikeRoll{0%{transform:translateY(0)}21%{transform:translateY(-4px)}41%{transform:translateY(-47px)}61%{transform:translateY(-54px)}100%{transform:none}}
@keyframes inkImpression{0%{opacity:.21;transform:translateX(-14px) scaleX(.91)}41%{opacity:.80;transform:translateX(2px)}100%{opacity:.53;transform:none}}
@keyframes feedGrain{0%{transform:translateY(0)}44%{transform:translateY(24px)}84%{transform:translateY(3px)}100%{transform:none}}
@keyframes clampReturn{0%{transform:rotate(0)}25%{transform:rotate(6deg)}47%{transform:rotate(21deg)}100%{transform:none}}
fieldset{min-inline-size:0;border:0;border-top:1px solid #a8b7bd;display:flex;gap:.65rem;flex-wrap:wrap;align-items:end;margin:.55rem 0 .7rem;padding:.65rem 0 0}legend{font-weight:650;padding:0 .45rem 0 0;color:#506787;letter-spacing:.09em;text-transform:uppercase;font-size:.76rem}label{display:grid;grid-template-columns:minmax(0,1fr);gap:.2rem;flex:1 1 10rem;min-width:0}select,input,button{max-width:100%;min-width:0;min-height:44px;color:#193653;background:#fff8e7;border:1px solid #7f9ab2;border-radius:.4rem;padding:.5rem;font:inherit}select,input{width:100%}button{cursor:pointer}button:disabled{opacity:.55;cursor:default}button.commit:not(:disabled){background:#25527d;border-color:#25527d;color:#fff2d2}.actions{display:flex;flex-wrap:wrap;gap:.55rem}.guide{color:#496781;margin:.24rem 0;font-size:.9rem}.status{font-weight:680;min-height:2em}.error{color:#973522}:focus-visible{outline:3px solid #0860bd;outline-offset:3px}@media(prefers-reduced-motion:reduce){.masthead,.roller,.sheet,.lever,.grainRoll,.register,.imprint{transition:none}.pressed .roller,.pressed .imprint,.pressed .grainRoll,.pressed .lever{animation:none}}
</style>${art}<p class="guide">Pull the brass handle down to print an eligible story, or use Set edition lead. Stop short of the detent to keep a proof without printing.</p><fieldset><legend>Lead proof</legend><label>Story candidate<select></select></label><label>Available words<input type="number" min="1" max="15000" step="1" required></label></fieldset>
<div class="actions"><button type="button" class="commit">Set edition lead</button><button type="button" class="cancel">Discard proof</button></div><p class="status" aria-live="polite"></p><p class="error" role="status"></p>`;
export class LeadStory extends HTMLElement{
 #stories=checkLeadStories(seed);#retained='ferry';#draft='ferry';#limit=440;#root;#timer;#grip=null;#registered=false;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=markup;
  const q=s=>this.#root.querySelector(s);
  q('select').addEventListener('change',()=>{this.#relax();this.#draft=q('select').value;this.#paint();this.#emit('tidepost-lead-preview');});
  q('input').addEventListener('input',()=>{
   this.#relax();
   if(!q('input').validity.valid){q('.error').textContent='Enter an allowance between 1 and 15000 words.';this.#paint();return;}
   this.#limit=q('input').valueAsNumber;q('.error').textContent='';this.#paint();
  });
  q('.cancel').addEventListener('click',()=>{this.#cancel();q('select').focus();});
  q('.commit').addEventListener('click',()=>this.#commit());
  const zone=q('.press-zone');
  zone.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary||this.#grip)return;
   const matrix=q('svg').getScreenCTM(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
   this.#grip={id:e.pointerId,origin:p.y,pressure:0};zone.setPointerCapture(e.pointerId);this.#pressure(0);
  });
  zone.addEventListener('pointermove',e=>{if(this.#grip?.id===e.pointerId)this.#drag(e);});
  zone.addEventListener('pointerup',e=>{
   if(this.#grip?.id!==e.pointerId)return;
   this.#drag(e);const atDetent=this.#grip.pressure>=.83;this.#relax();
   if(atDetent)this.#commit();
  });
  for(const type of ['pointercancel','lostpointercapture'])zone.addEventListener(type,e=>{if(this.#grip?.id===e.pointerId)this.#relax();});
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#draft!==this.#retained){e.preventDefault();this.#cancel();}});
 
 }
 connectedCallback(){this.#fill();this.#paint();this.ownerDocument.addEventListener('keydown',this.#escape);}
 disconnectedCallback(){this.ownerDocument.removeEventListener('keydown',this.#escape);this.#relax();clearTimeout(this.#timer);this.#root.querySelector('svg').classList.remove('pressed');}
 get stories(){return this.#stories.map(s=>({...s}));}
 set stories(v){
  const next=checkLeadStories(v);this.#relax();this.#stories=next;this.#registered=false;
  if(!this.#stories.some(s=>s.id===this.#retained))this.#retained=this.#stories[0].id;
  this.#draft=this.#retained;this.#fill();this.#paint();
 }
 get allowance(){return this.#limit;}
 set allowance(v){proofLead(this.#stories,this.#retained,v);this.#limit=v;this.#fill();this.#paint();}
 get selected(){return proofLead(this.#stories,this.#retained,this.#limit);}
 get preview(){return proofLead(this.#stories,this.#draft,this.#limit);}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:this.preview}));}
 #fill(){
  const q=s=>this.#root.querySelector(s);
  q('select').replaceChildren(...this.#stories.map(s=>new Option(s.headline,s.id)));
  q('input').value=this.#limit;q('.error').textContent='';
 }
 #cancel(){this.#relax();this.#draft=this.#retained;this.#paint();this.#emit('tidepost-lead-cancel');}
 #commit(){
  const q=s=>this.#root.querySelector(s);
  if(this.#draft===this.#retained||!this.preview.eligible||q('.error').textContent)return;
  this.#relax();this.#retained=this.#draft;this.#registered=true;this.#paint();
  const svg=q('svg');svg.classList.remove('pressed');void svg.getBoundingClientRect();svg.classList.add('pressed');clearTimeout(this.#timer);this.#timer=setTimeout(()=>svg.classList.remove('pressed'),700);
  q('select').focus();this.#emit('tidepost-lead-commit');
 }
 #escape=e=>{if(e.key==='Escape'&&this.#grip){e.preventDefault();this.#cancel();}};
 #drag(e){
  const svg=this.#root.querySelector('svg'),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  this.#pressure(Math.max(0,Math.min(1,(p.y-this.#grip.origin)/118)));
 }
 #pressure(amount){
  const svg=this.#root.querySelector('svg');this.#grip.pressure=amount;
  svg.classList.add('loading');svg.dataset.pressure=String(amount);
  const eased=amount<.72?.49*amount/.72:.49+(amount-.72)*.51/.28;
  svg.style.setProperty('--leverPull',amount*20+'deg');svg.style.setProperty('--rollerPull',eased*-47+'px');
  svg.style.setProperty('--grainPull',eased*19+'px');svg.style.setProperty('--sheetPull',eased*3.5+'px');
  svg.style.setProperty('--registerPull',eased*2+'px');svg.style.setProperty('--inkPull',String(this.preview.eligible?.20+eased*.54:.11+eased*.13));
 }
 #relax(){
  if(!this.#grip)return;
  const q=s=>this.#root.querySelector(s),id=this.#grip.id,svg=q('svg'),zone=q('.press-zone');
  this.#grip=null;if(zone.hasPointerCapture(id))zone.releasePointerCapture(id);
  svg.classList.remove('loading');delete svg.dataset.pressure;
  for(const property of ['--leverPull','--rollerPull','--grainPull','--sheetPull','--registerPull','--inkPull'])svg.style.removeProperty(property);
 }
 #paint(){
  const q=s=>this.#root.querySelector(s),s=this.preview,dirty=this.#draft!==this.#retained,svg=q('svg');
  q('select').value=s.id;q('.cancel').disabled=!dirty;q('.commit').disabled=!dirty||!s.eligible||!!q('.error').textContent;
  svg.classList.toggle('draft',dirty);svg.classList.toggle('invalid',!s.eligible);svg.classList.toggle('registered',!dirty&&this.#registered);
  q('.sheet-label').textContent=s.desk.toUpperCase()+' DESK · '+(dirty?'PROOF':this.#registered?'IMPRESSION LOCKED':'EDITION LEAD');
  const words=s.headline.split(/\s+/),lines=[''];
  for(const w of words){
   const last=lines.length-1;
   if(lines[last].length+w.length>33&&lines[last])lines.push(w);else lines[last]+=(lines[last]?' ':'')+w;
  }
  const svgNS='http://www.w3.org/2000/svg';
  q('.headline').replaceChildren(...lines.slice(0,2).map((text,i)=>{
   const el=this.ownerDocument.createElementNS(svgNS,'text');el.setAttribute('x','196');el.setAttribute('y',String(199+i*24));
   el.setAttribute('class',(text.length>27?'long ':'')+(!dirty&&this.#registered?'pressedLabel':''));el.textContent=text.length>37?text.slice(0,34)+'…':i===1&&lines.length>2?text+'…':text;return el;
  }));
  const gate=s.status==='draft'?'Unverified; cannot set as lead':s.remaining<0?`${-s.remaining} words over allowance`:`${s.remaining} words of allowance remain`;
  q('.status').textContent=(dirty?'Proof':'Selected')+': '+s.headline+' · '+gate+'.';
 }
}
if(!customElements.get('tidepost-lead-story'))customElements.define('tidepost-lead-story',LeadStory);
