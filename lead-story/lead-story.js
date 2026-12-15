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
const art=`<svg viewBox="0 0 760 404" aria-hidden="true"><defs>
<linearGradient id="bench" x2=".64" y2="1"><stop stop-color="#92acbf"/><stop offset=".32" stop-color="#516f91"/><stop offset="1" stop-color="#243e60"/></linearGradient>
<linearGradient id="news" x2=".2" y2="1"><stop stop-color="#fff6de"/><stop offset=".74" stop-color="#e9dec1"/><stop offset="1" stop-color="#bfb49c"/></linearGradient>
<linearGradient id="ink" x2=".55" y2="1"><stop stop-color="#2764a9"/><stop offset=".48" stop-color="#254e83"/><stop offset="1" stop-color="#102942"/></linearGradient>
<linearGradient id="roll" x2="0" y2="1"><stop stop-color="#1c2b41"/><stop offset=".2" stop-color="#eb9970"/><stop offset=".43" stop-color="#d76e43"/><stop offset=".73" stop-color="#65373e"/><stop offset="1" stop-color="#19293f"/></linearGradient>
<pattern id="paper" width="12" height="10" patternUnits="userSpaceOnUse"><path d="M1 2h5m3 3h2m-9 2h3" stroke="#473e41" opacity=".17" stroke-width=".65"/></pattern>
<pattern id="halftone" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#092846" opacity=".37"/></pattern>
<filter id="shadow" x="-30%" width="160%" y="-30%" height="160%"><feGaussianBlur stdDeviation="11"/></filter></defs>
<path d="M34 12H726L748 38V369L724 390H38L12 369V37Z" fill="url(#bench)" stroke="#1b3958" stroke-width="2"/>
<path d="M45 28h669l18 17v313l-20 17H52l-24-17V50Z" fill="url(#halftone)" stroke="#9db7c6"/>
<path d="M55 106V49h64m-64 246v53h64m526-299h59v57m-59 242h59v-53" fill="none" stroke="#d3d9cd" stroke-width="2"/>
<path d="M117 318q117-61 475-61l52 86-484 14Z" fill="#102b46" opacity=".47" filter="url(#shadow)"/>
<path d="M159 49h437l22 22v264l-22 23H159l-22-21V72Z" fill="#172d46" stroke="#afbac2"/>
<path d="M165 58h425l15 15v252l-15 18H165l-15-17V74Z" fill="#cc9d75" stroke="#f0c995"/>
<path d="M180 64h396l17 15v249l-17 11H179l-17-16V80Z" fill="url(#news)" stroke="#8c7d65"/>
<path d="M180 64h396l17 15v249l-17 11H179l-17-16V80Z" fill="url(#paper)"/>
<g class="mast"><path d="M180 83h394v57H180Z" fill="url(#ink)"/><path d="M187 90h380v42H187Z" fill="none" stroke="#8297b6"/><text x="377" y="120" text-anchor="middle" fill="#fff5d9" font-size="32" font-family="Georgia,serif" letter-spacing="1.7">TIDEPOST GAZETTE</text><path d="M185 148h383" stroke="#384459" stroke-width="1.3"/></g>
<g class="imprint"><path d="M185 159h380v85H185Z" fill="#e27e46" opacity=".54"/><path d="M190 164h370v76H190Z" fill="url(#halftone)" opacity=".51"/><path d="M194 163v-6h17m329 0h17v7m-363 63v12h17m330 0h15v-12" fill="none" stroke="#7e4c36"/></g>
<text x="202" y="181" class="sheet-label">HARBOR DESK · LEAD PROOF</text>
<g class="headline"></g>
<path d="M187 256h380m-383 9h383m-380 61h380M305 267v59m131-59v59" stroke="#63737c" fill="none"/>
<path d="M191 273h98m-98 7h94m-94 8h99m-99 8h90m-90 7h95m-95 8h86m29-38h103m-103 7h98m-98 8h91m-91 8h101m-101 7h92m-92 8h93m39-38h103m-103 7h91m-91 8h106m-106 8h101m-101 7h95m-95 8h103" stroke="#728497" opacity=".7" fill="none"/>
<g class="rollers"><path d="M111 323h537v29H111Z" fill="url(#roll)" stroke="#35485a"/><path d="M123 329H636m-510 5h504" stroke="#f6cd9a" opacity=".48"/><circle cx="111" cy="337" r="18" fill="#1b3453" stroke="#a8b5b8"/><circle cx="648" cy="337" r="18" fill="#1b3453" stroke="#a8b5b8"/><path d="M104 337h14m522 0h14" stroke="#e2a97c" stroke-width="2"/></g>
<path d="M69 208v57m-4-47h13m-9 12h9m-13 12h13m-9 12h9m601-47v57m-10-47h13m-13 12h9m-9 12h13m-13 12h9" stroke="#b6c4c6"/>
</svg>`;
const markup=`<style>
:host{display:block;color:#153953}*{box-sizing:border-box}svg{width:100%;height:auto;display:block;overflow:visible}.mast{transition:transform .43s cubic-bezier(.2,.67,.28,1.17)}.rollers{transition:transform .36s .05s cubic-bezier(.24,.66,.3,1.13)}.imprint{opacity:.23;transition:opacity .42s .12s}.draft .mast{transform:translateY(-8px)}.draft .rollers{transform:translateY(11px)}.draft .imprint{opacity:.96}.pressed .imprint{opacity:.65}.invalid .imprint{opacity:.52}.sheet-label{fill:#713e35;font:10px ui-monospace,monospace;letter-spacing:1.3px}.headline text{font:700 21px Georgia,serif;fill:#1a3150}.headline .long{font-size:17px}
fieldset{display:flex;gap:.65rem;flex-wrap:wrap;align-items:end;border:1px solid #93a9b8;margin:.7rem 0;padding:.65rem;border-radius:.55rem}legend{font-weight:650;padding:0 .4rem}label{display:grid;gap:.2rem;flex:1 1 10rem;min-width:0}select,input,button{max-width:100%;min-height:44px;color:#193653;background:#fff8e7;border:1px solid #7f9ab2;border-radius:.4rem;padding:.5rem;font:inherit}button{cursor:pointer}button:disabled{opacity:.55;cursor:default}.actions{display:flex;flex-wrap:wrap;gap:.55rem}.status{font-weight:680;min-height:2em}.error{color:#973522}:focus-visible{outline:3px solid #0860bd;outline-offset:3px}@media(prefers-reduced-motion:reduce){.mast,.rollers,.imprint{transition:none}}
</style>${art}<fieldset><legend>Lead proof</legend><label>Story candidate<select></select></label><label>Available words<input type="number" min="1" max="15000" step="1" required></label></fieldset>
<div class="actions"><button type="button" class="commit">Set edition lead</button><button type="button" class="cancel">Discard proof</button></div><p class="status" aria-live="polite"></p><p class="error" role="status"></p>`;
export class LeadStory extends HTMLElement{
 #stories=checkLeadStories(seed);#retained='ferry';#draft='ferry';#limit=440;#root;#timer;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=markup;
  const q=s=>this.#root.querySelector(s);
  q('select').addEventListener('change',()=>{this.#draft=q('select').value;this.#paint();this.#emit('tidepost-lead-preview');});
  q('input').addEventListener('input',()=>{
   if(!q('input').validity.valid){q('.error').textContent='Enter an allowance between 1 and 15000 words.';this.#paint();return;}
   this.#limit=q('input').valueAsNumber;q('.error').textContent='';this.#paint();
  });
  q('.cancel').addEventListener('click',()=>{this.#cancel();q('select').focus();});
  q('.commit').addEventListener('click',()=>this.#commit());
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#draft!==this.#retained){e.preventDefault();this.#cancel();}});
 }
 connectedCallback(){this.#fill();this.#paint();}
 disconnectedCallback(){clearTimeout(this.#timer);this.#root.querySelector('svg').classList.remove('pressed');}
 get stories(){return this.#stories.map(s=>({...s}));}
 set stories(v){
  this.#stories=checkLeadStories(v);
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
 #cancel(){this.#draft=this.#retained;this.#paint();this.#emit('tidepost-lead-cancel');}
 #commit(){
  const q=s=>this.#root.querySelector(s);
  if(this.#draft===this.#retained||!this.preview.eligible||q('.error').textContent)return;
  this.#retained=this.#draft;this.#paint();
  const svg=q('svg');svg.classList.add('pressed');clearTimeout(this.#timer);this.#timer=setTimeout(()=>svg.classList.remove('pressed'),570);
  q('select').focus();this.#emit('tidepost-lead-commit');
 }
 #paint(){
  const q=s=>this.#root.querySelector(s),s=this.preview,dirty=this.#draft!==this.#retained,svg=q('svg');
  q('select').value=s.id;q('.cancel').disabled=!dirty;q('.commit').disabled=!dirty||!s.eligible||!!q('.error').textContent;
  svg.classList.toggle('draft',dirty);svg.classList.toggle('invalid',!s.eligible);
  q('.sheet-label').textContent=s.desk.toUpperCase()+' DESK · '+(dirty?'PROOF':'EDITION LEAD');
  const words=s.headline.split(/\s+/),lines=[''];
  for(const w of words){
   const last=lines.length-1;
   if(lines[last].length+w.length>33&&lines[last])lines.push(w);else lines[last]+=(lines[last]?' ':'')+w;
  }
  const svgNS='http://www.w3.org/2000/svg';
  q('.headline').replaceChildren(...lines.slice(0,2).map((text,i)=>{
   const el=this.ownerDocument.createElementNS(svgNS,'text');el.setAttribute('x','202');el.setAttribute('y',String(204+i*23));
   if(text.length>27)el.setAttribute('class','long');el.textContent=text.length>37?text.slice(0,34)+'…':i===1&&lines.length>2?text+'…':text;return el;
  }));
  const gate=s.status==='draft'?'Unverified; cannot set as lead':s.remaining<0?`${-s.remaining} words over allowance`:`${s.remaining} words of allowance remain`;
  q('.status').textContent=(dirty?'Proof':'Selected')+': '+s.headline+' · '+gate+'.';
 }
}
if(!customElements.get('tidepost-lead-story'))customElements.define('tidepost-lead-story',LeadStory);
