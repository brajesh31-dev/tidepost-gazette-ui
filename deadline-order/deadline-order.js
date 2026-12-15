const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const utc=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v)&&v.slice(0,4)!=='0000'&&Number.isFinite(Date.parse(v+'Z'))&&new Date(v+'Z').toISOString().slice(0,16)===v;
export function orderDeadlines({queue,now,order}){
 if(typeof queue!=='string'||!utc(now)||!['time','priority'].includes(order))throw new RangeError('Enter a valid UTC reference timestamp and ordering.');
 const names=new Set(),lines=queue.trim().split(/\r?\n/);
 if(lines.length<1||lines.length>32)throw new RangeError('Use 1–32 queue entries.');
 const rows=lines.map((line,i)=>{
  const [label,stamp,rank,extra]=line.split('|').map(x=>x.trim());
  if(!label||label.length>44||names.has(label)||!utc(stamp)||!['1','2','3'].includes(rank)||extra!==undefined)throw new RangeError('Use unique labels | YYYY-MM-DDTHH:mm (UTC) | priority 1, 2 or 3.');
  names.add(label);return {label,stamp,rank:Number(rank),minutes:(Date.parse(stamp+'Z')-Date.parse(now+'Z'))/60000,index:i};
 }).sort((a,b)=>(order==='priority'?a.rank-b.rank:0)||a.minutes-b.minutes||a.index-b.index);
 return {rows,past:rows.filter(x=>x.minutes<0).length,first:rows[0].label};
}
const spec={
 model:orderDeadlines,event:'tidepost-deadlines',heading:'Deadline order',plate:'PLATE 04 · DISPATCH SIGNAL FLAGS',tableName:'Editorial delivery queue (UTC)',columns:['Desk task','Priority','Minutes left'],
 defaults:{queue:'Waterfront update | 2026-05-18T17:35 | 2\nFront image | 2026-05-18T17:20 | 1\nBriefs | 2026-05-18T16:50 | 3',now:'2026-05-18T17:00',order:'time'},
 fields:[['queue','Queue','textarea',{help:'Task | YYYY-MM-DDTHH:mm (UTC) | priority 1–3. One task per line.'}],['now','Reference timestamp (UTC)','datetime-local'],['order','Sort by','select',{options:[['time','Time until deadline'],['priority','Priority, then deadline']]}]],
 engraving:`<path d="M67 62h546v150H67Z" fill="#1a395d" stroke="#aac0d1"/><path d="M87 177h506m-490 13h474" stroke="#aac0d1" fill="none"/><path class="etch" d="M88 108q85 15 166 1t168 3 170-2m-500 12q85 16 166 1t168 3 170-2"/><path d="M89 68v109m500-109v109" stroke="#e0a77a" stroke-width="2"/>`,
 read:r=>`First in selected order: ${r.first} · ${r.past} past deadline.`,
 rows:r=>r.rows.map(x=>[x.label,x.rank,x.minutes]),
 paint:r=>{
  const rows=r.rows.slice(0,10),low=Math.min(0,...rows.map(x=>x.minutes)),high=Math.max(1,...rows.map(x=>x.minutes)),at=n=>104+472*(n-low)/(high-low);const zero=at(0);
  return `<path d="M${zero} 68v125" stroke="#ffcc90" stroke-dasharray="4 3"/><text x="${zero}" y="203" text-anchor="middle" class="caption" style="font-size:9px">NOW</text>`+rows.map((x,i)=>{
   const stem=at(x.minutes),offset=Math.max(92,Math.min(570,stem+(i%3-1)*12)),y=81+i%4*24;
   return `<g class="pulse" style="animation-delay:${i*24}ms"><path d="M${stem} 175Q${offset} 140 ${offset} ${y}" stroke="#e8ad7f" fill="none"/><path d="M${offset} ${y}h28l-6 11 6 11h-28Z" fill="url(#${x.minutes<0?'rust':'leaf'})" stroke="#e5c5a6"/><path d="M${offset+3} ${y+3}h20v15h-20Z" fill="url(#stipple)" opacity=".67"/><text x="${offset+10}" y="${y+11}" class="readout" style="font-size:12px">${i+1}</text></g>`;
  }).join('');
 }
};
const css=`<style>
:host{display:block;color:#192e47;--line:#a0adbc}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#b4cae1;stroke-width:1.2;opacity:.45}.caption{fill:#fff1d5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#fff7d9;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#183b66;background:#fffaf0;border:1px solid #829ab2;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #0758b5;outline-offset:3px}.help{color:#385b7a;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#9b3824}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #98adc0}caption{text-align:left;color:#385b7a}
.pulse{transform-origin:left top;animation-name:flag}@keyframes flag{from{transform:rotate(-8deg) skewY(-9deg);opacity:.4}to{transform:none;opacity:1}}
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
<path d="M53 37l574-3 24 13 12 185-19 20-585 4-34-25 1-171Z" fill="#d0bda3" stroke="#536b81" stroke-width="1.1"/>
<path d="M53 37l574-3 24 13 12 185-19 20-585 4-34-25 1-171Z" fill="url(#veneer)" opacity=".70"/>
<path d="M53 37l574-3 24 13 12 185-19 20-585 4-34-25 1-171Z" transform="translate(14 9) scale(.958 .93)" fill="#2c4964" stroke="#20394f" stroke-width="1.3"/>
<path d="M54 58l568-4m-559 179 575-7" fill="none" stroke="#ecd0a3" opacity=".63" stroke-width=".91"/>
${spec.engraving}<g class="impression"></g><text x="76" y="244" class="caption" style="font-size:8.5px">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class DeadlineOrder extends HTMLElement{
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
if(!customElements.get('tidepost-deadline-order'))customElements.define('tidepost-deadline-order',DeadlineOrder);
