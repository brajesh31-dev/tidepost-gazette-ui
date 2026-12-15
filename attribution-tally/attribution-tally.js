const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function tallyAttribution({records}){
 if(typeof records!=='string')throw new RangeError('Enter attribution rows.');
 const rows=records.trim().split(/\r?\n/),ids=new Set(),counts={original:0,agency:0,community:0,unknown:0};
 if(rows.length<1||rows.length>48)throw new RangeError('Use 1–48 attribution rows.');
 const entries=rows.map(line=>{
  const [id,source,credit,extra]=line.split('|').map(v=>v.trim());
  if(!id||id.length>28||ids.has(id)||!Object.hasOwn(counts,source)||credit===undefined||credit.length>54||extra!==undefined)throw new RangeError('Use unique item | original, agency, community, or unknown | credited name (or -).');
  ids.add(id);counts[source]++;
  return {id,source,credit:credit==='-'?'':credit,gap:!credit||credit==='-'||source==='unknown'};
 });
 return {entries,counts,gaps:entries.filter(r=>r.gap).length};
}
const spec={
 model:tallyAttribution,event:'tidepost-attribution',heading:'Attribution inventory',plate:'PLATE 05 · COMPOSITOR CREDIT TRAY',tableName:'Byline and credit audit',columns:['Item','Source','Credit','Action'],
 defaults:{records:'Main photo | original | A. Das\nWeather card | agency | Coast Wire\nHarbor tip | community | Bay reader group\nMap inset | unknown | -'},
 fields:[['records','Credits by item','textarea',{help:'Item | original, agency, community or unknown | name or -. Counts never verify permission.'}]],
 engraving:`<path d="M63 69h554v124H63Z" fill="#152c4d" stroke="#9ab7ce"/><path class="etch" d="M74 82h532v97H74Z"/><path d="M205 71v121m135-121v121m135-121v121" stroke="#e3b28e" opacity=".64"/><path class="etch" d="M79 218h521m-480 9h441"/>`,
 read:r=>`${r.entries.length} items · ${r.gaps} need attribution review. A recorded credit does not establish rights.`,
 rows:r=>r.entries.map(x=>[x.id,x.source,x.credit||'Missing',x.gap?'Review':'Recorded']),
 paint:r=>Object.entries(r.counts).map(([key,n],i)=>{
  const x=135+i*136,t=r.entries.length,review=r.entries.filter(e=>e.source===key&&e.gap).length,tile=Math.max(0,48*n/Math.max(1,t));
  return `<g class="pulse" style="animation-delay:${i*38}ms"><path d="M${x-49} 85h98v77h-98Z" fill="#243d51" stroke="#af987a"/><path d="M${x-42} 93h84v61h-84Z" fill="url(#stipple)" stroke="#ab987c"/><path d="M${x-39} ${152-tile}h78v${tile}h-78Z" fill="url(#${review?'rust':'leaf'})"/><path d="M${x-35} ${152-tile}h70" stroke="#e7c48d"/><text x="${x}" y="121" class="readout">${n}</text><text x="${x}" y="175" text-anchor="middle" class="caption" style="font-size:9px">${key.toUpperCase()}</text>${review?`<text x="${x}" y="192" text-anchor="middle" class="caption" style="font-size:8px;fill:#f2bc8e">${review} REVIEW</text>`:''}</g>`;
 }).join('')
};
const css=`<style>
:host{display:block;color:#192e47;--line:#a0adbc}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#b4cae1;stroke-width:1.2;opacity:.45}.caption{fill:#fff1d5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#fff7d9;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#183b66;background:#fffaf0;border:1px solid #829ab2;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #0758b5;outline-offset:3px}.help{color:#385b7a;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#9b3824}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #98adc0}caption{text-align:left;color:#385b7a}
.pulse{animation-name:drop}@keyframes drop{0%{transform:translateY(-15px) rotate(-5deg);opacity:.4}72%{transform:translateY(2px) rotate(1deg)}100%{transform:none;opacity:1}}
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
<path d="M43 43h596l24 23v156l-25 26H40l-24-26V66Z" fill="#b69972" stroke="#536b81" stroke-width="1.1"/>
<path d="M43 43h596l24 23v156l-25 26H40l-24-26V66Z" fill="url(#veneer)" opacity=".70"/>
<path d="M43 43h596l24 23v156l-25 26H40l-24-26V66Z" transform="translate(14 9) scale(.958 .93)" fill="#2a3741" stroke="#20394f" stroke-width="1.3"/>
<path d="M52 61h574m-574 171h574" fill="none" stroke="#ecd0a3" opacity=".63" stroke-width=".91"/>
${spec.engraving}<g class="impression"></g><text x="76" y="244" class="caption" style="font-size:8.5px">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class AttributionTally extends HTMLElement{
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
if(!customElements.get('tidepost-attribution-tally'))customElements.define('tidepost-attribution-tally',AttributionTally);
