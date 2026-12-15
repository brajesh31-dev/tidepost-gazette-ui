const integer=(v,min=0,max=999999)=>Number.isInteger(v)&&v>=min&&v<=max;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const segment=new Intl.Segmenter(undefined,{granularity:'grapheme'});
const cells=s=>Array.from(segment.segment(s),v=>v.segment).length;
export function headlineProof({headline,measure,lineLimit}){
 if(typeof headline!=='string'||!headline.trim()||headline.length>420||!integer(measure,8,60)||!integer(lineLimit,1,12))throw new RangeError('Enter nonempty copy (up to 420 characters), a line measure 8–60 and a line allowance 1–12.');
 const rows=[];
 for(const paragraph of headline.split(/\r?\n/)){
  if(!paragraph.trim()){rows.push('');continue;}
  let line='';
  for(const word of paragraph.trim().split(/\s+/)){
   if(line&&cells(line+' '+word)>measure){rows.push(line);line='';}
   line+=(line?' ':'')+word;
  }
  rows.push(line);
 }
 const lines=rows.map((text,index)=>({text,used:cells(text),over:cells(text)>measure,index:index+1}));
 return {lines,measure,lineLimit,overLines:Math.max(0,lines.length-lineLimit),overWords:lines.filter(x=>x.over).length};
}
const spec={
 model:headlineProof,event:'tidepost-headline',heading:'Fixed-measure text proof',plate:'PLATE 07 · TYPE GALLEY',tableName:'Exact input arranged by line',columns:['Line','Text','Cells'],
 defaults:{headline:'The new ferry crosses the east channel at first light',measure:24,lineLimit:3},
 fields:[['headline','Headline as written','textarea',{help:'No new text is generated. A whitespace-based proof; not proportional-font measurement.'}],['measure','Approximate cells per line','number',{min:8,max:60}],['lineLimit','Available lines','number',{min:1,max:12}]],
 engraving:`<path d="M74 49h532v167H74Z" fill="#f2e6c6" stroke="#8eb0cb"/><defs><clipPath id="paperGate"><rect x="96" y="68" width="489" height="139"/></clipPath></defs><path d="M95 62v133m490-133v133" stroke="#33669d" stroke-dasharray="4 3"/><path class="etch" d="M97 74h484m-484 29h484m-484 29h484m-484 29h484m-484 29h484"/>`,
 read:r=>`${r.lines.length} lines · ${r.overLines} over line allowance · ${r.overWords} contain an indivisible run wider than measure.`,
 rows:r=>r.lines.map(x=>[x.index,x.text||'(blank line)',x.used+(x.over?' · overflow':'')]),
 paint:r=>`<g clip-path="url(#paperGate)">`+r.lines.slice(0,5).map((x,i)=>`<g class="pulse" style="animation-delay:${i*36}ms"><path d="M96 ${77+i*26}h${Math.min(486,482*x.used/r.measure)}v13H96Z" fill="url(#${x.over||i>=r.lineLimit?'rust':'leaf'})" opacity=".42"/><text x="100" y="${89+i*26}" fill="#162f55" font-family="monospace" font-size="11">${escape(x.used<=60?x.text:x.text.slice(0,55)+'…')}</text></g>`).join('')+'</g>'
};
const css=`<style>
:host{display:block;color:#192e47;--line:#a0adbc}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#b4cae1;stroke-width:1.2;opacity:.45}.caption{fill:#fff1d5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#fff7d9;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#183b66;background:#fffaf0;border:1px solid #829ab2;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #0758b5;outline-offset:3px}.help{color:#385b7a;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#9b3824}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #98adc0}caption{text-align:left;color:#385b7a}
.pulse{animation-name:slide}@keyframes slide{from{transform:translateX(-19px);opacity:.22}to{transform:none;opacity:1}}
@media(prefers-reduced-motion:reduce){.pulse,.veil,.accent{animation:none}}
</style>`;
const defs=`<defs>
<linearGradient id="metal" x2=".3" y2="1"><stop stop-color="#547fad"/><stop offset=".23" stop-color="#335d93"/><stop offset=".52" stop-color="#1e3c62"/><stop offset=".83" stop-color="#779bbe"/><stop offset="1" stop-color="#193552"/></linearGradient>
<radialGradient id="paper"><stop stop-color="#3c68a2"/><stop offset="1" stop-color="#102747"/></radialGradient>
<linearGradient id="leaf" x2=".6" y2="1"><stop stop-color="#8cc3e4"/><stop offset=".33" stop-color="#3d75ad"/><stop offset="1" stop-color="#223f75"/></linearGradient>
<linearGradient id="rust" x2=".25" y2="1"><stop stop-color="#ffd39b"/><stop offset=".52" stop-color="#e77943"/><stop offset="1" stop-color="#a74933"/></linearGradient>
<pattern id="stipple" width="13" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".7" fill="#f4e1b6" opacity=".25"/><path d="M4 8h4m2-6h2" stroke="#f4e1b6" stroke-width=".6" opacity=".24"/></pattern></defs>`;
const art=`<svg aria-hidden="true" viewBox="0 0 680 300">${defs}
<defs><filter id="footShadow" x="-20%" y="-90%" width="140%" height="280%"><feGaussianBlur stdDeviation="9"/></filter>
<pattern id="veneer" width="18" height="8" patternUnits="userSpaceOnUse"><path d="M1 1h4m3 4h8m-10 2h3" stroke="#e8d2a7" opacity=".45" stroke-width=".45"/></pattern></defs>
<ellipse cx="338" cy="236" rx="292" ry="24" fill="#173e58" opacity=".30" filter="url(#footShadow)"/>
<path d="M48 34L629 16l21 19 14 195-27 19-581 15-30-17-3-193Z" fill="#ede1c5" stroke="#536b81" stroke-width="1.1"/>
<path d="M48 34L629 16l21 19 14 195-27 19-581 15-30-17-3-193Z" fill="url(#veneer)" opacity=".70"/>
<path d="M48 34L629 16l21 19 14 195-27 19-581 15-30-17-3-193Z" transform="translate(14 9) scale(.958 .93)" fill="#af9272" stroke="#20394f" stroke-width="1.3"/>
<path d="M47 61l584-16m-580 202 590-16" fill="none" stroke="#ecd0a3" opacity=".63" stroke-width=".91"/>
${spec.engraving}<g class="impression"></g><text x="76" y="244" class="caption" style="font-size:8.5px">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class HeadlineProof extends HTMLElement{
 #data={...spec.defaults};#root;#result;
 constructor(){
  super();this.#result=spec.model(this.#data);this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`${css}${art}<fieldset><legend>${spec.heading}</legend>${spec.fields.map(field).join('')}</fieldset><p class="error" role="status"></p><p class="read" aria-live="polite"></p>
  <table><caption>${spec.tableName}</caption><thead><tr>${spec.columns.map(v=>`<th scope="col">${escape(v)}</th>`).join('')}</tr></thead><tbody></tbody></table>`;
  this.#root.addEventListener('input',()=>{
   const next=Object.fromEntries([...this.#root.querySelectorAll('[data-name]')].map(el=>[el.dataset.name,el.type==='number'?el.valueAsNumber:el.value]));
   try{this.#result=spec.model(next);this.#data=next;this.#draw();
   this.dispatchEvent(new CustomEvent(spec.event,{bubbles:true,composed:true,detail:this.result}));}
   catch(error){this.#root.querySelector('.error').textContent=error.message+' Showing last valid result.';this.#root.querySelector('table').classList.add('stale');}
  });
 }
 connectedCallback(){this.#write();this.#draw();}
 get inputs(){return {...this.#data};}
 set inputs(value){const next={...this.#data,...value};const result=spec.model(next);this.#data=next;this.#result=result;this.#write();this.#draw();}
 get result(){return structuredClone(this.#result);}
 #write(){for(const el of this.#root.querySelectorAll('[data-name]'))el.value=this.#data[el.dataset.name];}
 #draw(){
  const q=k=>this.#root.querySelector(k),r=this.#result;
  q('.error').textContent='';q('table').classList.remove('stale');q('.read').textContent=spec.read(r);
  q('tbody').innerHTML=spec.rows(r).map(row=>`<tr><th scope="row">${escape(row[0])}</th>${row.slice(1).map(n=>`<td>${escape(n)}</td>`).join('')}</tr>`).join('');
  q('.impression').innerHTML=spec.paint(r);
 }
}
if(!customElements.get('tidepost-headline-proof'))customElements.define('tidepost-headline-proof',HeadlineProof);
