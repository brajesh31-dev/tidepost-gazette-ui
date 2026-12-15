const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const localDate=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v)&&v.slice(0,4)!=='0000'&&Number.isFinite(Date.parse(v+'Z'))&&new Date(v+'Z').toISOString().slice(0,16)===v;
const offset=v=>{
 const m=/^([+-])(\d\d):(\d\d)$/.exec(v);if(!m||+m[2]>14||+m[3]>59||+m[2]===14&&+m[3]>0)return null;
 return (m[1]==='-'?-1:1)*(+m[2]*60 + +m[3]);
};
export function editionWindow({opens,closes,zoneOffset,readerOffset}){
 const zone=offset(zoneOffset),reader=offset(readerOffset);
 if(!localDate(opens)||!localDate(closes)||zone===null||reader===null)throw new RangeError('Use valid local date/times and explicit UTC offsets such as +05:30.');
 const start=Date.parse(opens+'Z')-zone*60000,end=Date.parse(closes+'Z')-zone*60000;
 if(end<=start||end-start>14*86400000)throw new RangeError('Closing must follow opening by 1 minute to 14 days.');
 const asOffset=(n,o)=>new Date(n+o*60000).toISOString().slice(0,16).replace('T',' ');
 return {minutes:(end-start)/60000,edition:[asOffset(start,zone),asOffset(end,zone)],utc:[asOffset(start,0),asOffset(end,0)],reader:[asOffset(start,reader),asOffset(end,reader)],zoneOffset,readerOffset};
}
const spec={
 model:editionWindow,event:'tidepost-window',heading:'Edition clock',plate:'PLATE 08 · TWIN WATERFRONT CLOCKS',tableName:'Window in three datelines',columns:['Dateline','Opens','Closes'],
 defaults:{opens:'2026-05-18T22:30',closes:'2026-05-19T02:00',zoneOffset:'+05:30',readerOffset:'-04:00'},
 fields:[['opens','Opens locally','datetime-local'],['closes','Closes locally','datetime-local'],['zoneOffset','Edition UTC offset','text',{help:'Fixed offset, e.g. +05:30.'}],['readerOffset','Reader UTC offset','text',{help:'Enter the actual offset for the date; daylight-saving rules are not inferred.'}]],
 engraving:`<path d="M65 61h550v149H65Z" fill="#162f54" stroke="#b6c8d9"/><path d="M174 84h333m-333 105h333" fill="none" stroke="#b6c8d9" stroke-dasharray="5 6"/><path class="etch" d="M79 133h522"/><text x="338" y="224" text-anchor="middle" class="caption">UTC OPEN / CLOSE</text>`,
 read:r=>`${r.minutes} minutes · reader window ${r.reader[0]} to ${r.reader[1]} (${r.readerOffset}).`,
 rows:r=>[['Edition '+r.zoneOffset,...r.edition],['UTC',...r.utc],['Reader '+r.readerOffset,...r.reader]],
 paint:r=>r.utc.map((value,i)=>{
  const x=212+i*256,h=Number(value.slice(11,13)),m=Number(value.slice(14,16));
  return `<g class="pulse" style="animation-delay:${i*85}ms"><circle cx="${x}" cy="130" r="56" fill="url(#rust)" stroke="#edcdab" stroke-width="1.7"/><circle cx="${x}" cy="130" r="48.5" fill="#faedc8" stroke="#375d83" stroke-width="2.8"/><circle cx="${x}" cy="130" r="43" fill="none" stroke="#456797" stroke-dasharray="2 7"/><path d="M${x} 132v-30" stroke="#1e517f" stroke-width="4" transform="rotate(${h*30+m*.5} ${x} 130)"/><path d="M${x} 134V95" stroke="#d96a3d" stroke-width="2" transform="rotate(${m*6} ${x} 130)"/><path d="M${x-34} 105q27-23 56-12" fill="none" stroke="#fff7dd" stroke-width="2.8" opacity=".84"/><circle cx="${x}" cy="130" r="5" fill="url(#rust)" stroke="#2e4b6d" stroke-width="1.4"/><text x="${x}" y="210" text-anchor="middle" class="caption">${value.slice(11)}</text></g>`;
 }).join('')
};
const css=`<style>
:host{display:block;color:#192e47;--line:#a0adbc}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#b4cae1;stroke-width:1.2;opacity:.45}.caption{fill:#fff1d5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#fff7d9;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#183b66;background:#fffaf0;border:1px solid #829ab2;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #0758b5;outline-offset:3px}.help{color:#385b7a;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#9b3824}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #98adc0}caption{text-align:left;color:#385b7a}
.pulse{animation-name:advance}@keyframes advance{from{transform:rotate(-11deg) scale(.93);opacity:.41}to{transform:none;opacity:1}}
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
<path d="M46 45Q334 15 634 47l25 20 2 147-24 31H43l-24-22V69Z" fill="#bf9b72" stroke="#536b81" stroke-width="1.1"/>
<path d="M46 45Q334 15 634 47l25 20 2 147-24 31H43l-24-22V69Z" fill="url(#veneer)" opacity=".70"/>
<path d="M46 45Q334 15 634 47l25 20 2 147-24 31H43l-24-22V69Z" transform="translate(14 9) scale(.958 .93)" fill="#142c47" stroke="#20394f" stroke-width="1.3"/>
<path d="M44 70q296-32 594-4m-587 158h582" fill="none" stroke="#ecd0a3" opacity=".63" stroke-width=".91"/>
${spec.engraving}<g class="impression"></g><text x="76" y="244" class="caption" style="font-size:8.5px">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class EditionWindow extends HTMLElement{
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
if(!customElements.get('tidepost-edition-window'))customElements.define('tidepost-edition-window',EditionWindow);
