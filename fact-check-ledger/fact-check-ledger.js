const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function summarizeFactChecks({claims}){
 if(typeof claims!=='string')throw new RangeError('Enter a claim ledger.');
 const lines=claims.trim().split(/\r?\n/),ids=new Set(),counts={pending:0,cited:0,disputed:0};
 if(lines.length<1||lines.length>40)throw new RangeError('Provide 1–40 claim entries.');
 const rows=lines.map(line=>{
  const [id,importance,state,evidence,extra]=line.split('|').map(v=>v.trim());
  if(!id||id.length>40||ids.has(id)||!['critical','normal'].includes(importance)||!Object.hasOwn(counts,state)||evidence===undefined||evidence.length>94||extra!==undefined||state==='cited'&&(!evidence||evidence==='-'))throw new RangeError('Use unique claim | critical/normal | pending/cited/disputed | evidence reference or -. Cited needs a reference.');
  ids.add(id);counts[state]++;
  return {id,importance,state,evidence:evidence==='-'?'':evidence,blocker:importance==='critical'&&state!=='cited'};
 });
 return {rows,counts,blocks:rows.filter(x=>x.blocker).length};
}
const spec={
 model:summarizeFactChecks,event:'tidepost-fact-checks',heading:'Claim review ledger',plate:'PLATE 09 · EVIDENCE IMPRESSION',tableName:'Recorded evidence state (not external verification)',columns:['Claim','Priority','State','Evidence'],
 defaults:{claims:'Capacity figure | critical | cited | Council docket 42\nOpening date | critical | pending | -\nHistoric ferry route | normal | disputed | Archive box 51'},
 fields:[['claims','Claims and status','textarea',{help:'Claim | critical/normal | pending/cited/disputed | evidence reference or -.'}]],
 engraving:`<path d="M83 63h514v131H83Z" fill="#1b365a" stroke="#a9c0d4"/><path d="M89 200h502m-512 9h522" stroke="#a5b6c9"/><path d="M253 64v129m174-129v129" stroke="#ceac99" opacity=".6"/>`,
 read:r=>`${r.blocks} critical claims without a cited reference · ${r.counts.cited} marked cited · ${r.counts.disputed} disputed. This is a record, not fact verification.`,
 rows:r=>r.rows.map(x=>[x.id,x.importance,x.state,x.evidence||'Not recorded']),
 paint:r=>Object.entries(r.counts).map(([key,n],i)=>{
  const x=170+i*170;
  return `<g class="pulse" style="animation-delay:${i*39}ms"><path d="M${x-59} 89h118l7 8v60l-7 8h-118l-7-8V97Z" fill="url(#${key==='cited'?'leaf':'rust'})" stroke="#edc6a0"/><path d="M${x-50} 98h100v58h-100Z" fill="none" stroke="#343e58" stroke-dasharray="2 4"/><text x="${x}" y="117" class="readout" style="font-size:12px">${key.toUpperCase()}</text><text x="${x}" y="142" class="readout">${n}</text><path d="M${x-45} 167h90" stroke="#708299" stroke-width="2"/><path d="M${x-45} 167h${90*n/Math.max(1,r.rows.length)}" stroke="#e7b482" stroke-width="2.4"/></g>`;
 }).join('')
};
const css=`<style>
:host{display:block;color:#192e47;--line:#a0adbc}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#b4cae1;stroke-width:1.2;opacity:.45}.caption{fill:#fff1d5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#fff7d9;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#183b66;background:#fffaf0;border:1px solid #829ab2;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #0758b5;outline-offset:3px}.help{color:#385b7a;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#9b3824}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #98adc0}caption{text-align:left;color:#385b7a}
.pulse{animation-name:impression}@keyframes impression{0%{transform:scale(1.19) translateY(-5px);opacity:.28}65%{transform:scale(.94) translateY(1px)}100%{transform:none;opacity:1}}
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
<path d="M33 38h608l22 21 3 167-23 25H39l-24-25V59Z" fill="#b99b77" stroke="#536b81" stroke-width="1.1"/>
<path d="M33 38h608l22 21 3 167-23 25H39l-24-25V59Z" fill="url(#veneer)" opacity=".70"/>
<path d="M33 38h608l22 21 3 167-23 25H39l-24-25V59Z" transform="translate(14 9) scale(.958 .93)" fill="#24394f" stroke="#20394f" stroke-width="1.3"/>
<path d="M38 65h608m-607 167h608" fill="none" stroke="#ecd0a3" opacity=".63" stroke-width=".91"/>
${spec.engraving}<g class="impression"></g><text x="76" y="244" class="caption" style="font-size:8.5px">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class FactCheckLedger extends HTMLElement{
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
if(!customElements.get('tidepost-fact-check-ledger'))customElements.define('tidepost-fact-check-ledger',FactCheckLedger);
