const integer=(v,min=0,max=999999)=>Number.isInteger(v)&&v>=min&&v<=max;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function planColumns({columns,lines,wordsPerLine,artLines,copyWords}){
 if(!integer(columns,1,12)||!integer(lines,1,180)||!integer(wordsPerLine,1,30)||!integer(artLines,0,columns*lines)||!integer(copyWords,0,50000))throw new RangeError('Use up to 12 columns, 180 lines per column and 30 words per line. Art cannot reserve more lines than available.');
 const gross=columns*lines,net=gross-artLines,capacity=net*wordsPerLine,neededLines=Math.ceil(copyWords/wordsPerLine);
 return {columns,lines,gross,artLines,net,capacity,neededLines,remaining:capacity-copyWords,fits:copyWords<=capacity};
}
const spec={
 model:planColumns,event:'tidepost-columns',heading:'Usable column lines',plate:'PLATE 02 · MOVABLE COLUMN RULE',tableName:'Line allocation',columns:['Measure','Quantity'],
 defaults:{columns:4,lines:38,wordsPerLine:7,artLines:30,copyWords:780},
 fields:[['columns','Columns','number',{min:1,max:12}],['lines','Lines per column','number',{min:1,max:180}],['wordsPerLine','Estimated words per line','number',{min:1,max:30}],['artLines','Lines reserved for images','number'],['copyWords','Words to place','number',{max:50000}]],
 engraving:`<path d="M99 43h482l13 15v155l-13 16H99l-13-14V58Z" fill="#fff4d0" stroke="#071d3b" stroke-width="2"/><path d="M101 58h478v25H101Z" fill="#23528a"/><path d="M104 89h470m-470 119h470" fill="none" stroke="#587a9b"/><path class="etch" d="M59 61v150m-4-135h12m-12 25h12m-12 25h12m-12 25h12m-12 25h12m-12 25h12M621 61v150m-6-135h12m-12 25h12m-12 25h12m-12 25h12m-12 25h12m-12 25h12"/>`,
 read:r=>`${r.capacity} estimated words · ${r.neededLines} lines of copy · ${Math.abs(r.remaining)} words ${r.remaining<0?'over':'available'}.`,
 rows:r=>[['Gross lines',r.gross],['Art reserve',r.artLines],['Available lines',r.net],['Estimated word capacity',r.capacity]],
 paint:r=>{
  const slot=464/r.columns;
  return Array.from({length:r.columns},(_,col)=>{
   const x=108+col*slot,art=Math.min(r.lines,Math.max(0,r.artLines-(r.columns-1-col)*r.lines));
   const priorCapacity=Math.min(col*r.lines,r.net),used=Math.min(r.lines-art,Math.max(0,r.neededLines-priorCapacity)),limit=Math.min(r.lines,15);
   const lead=Array.from({length:limit},(_,row)=>`<path d="M${x+2} ${98+row*101/limit}h${Math.max(0,slot-8)}" stroke="#183a62" stroke-width=".55" opacity=".5"/>`).join('');
   return `<g class="veil" style="animation-delay:${col*29}ms"><path d="M${x} 95h${slot-4}v106h-${slot-4}Z" fill="#d7e2df" stroke="#426c96"/><path d="M${x} 96h${slot-4}v${used/r.lines*103}h-${slot-4}Z" fill="url(#leaf)"/><path d="M${x} 199h${slot-4}v-${art/r.lines*103}h-${slot-4}Z" fill="url(#rust)" opacity=".76"/>${lead}</g>`;
  }).join('');
 }
};
const css=`<style>
:host{display:block;color:#192e47;--line:#a0adbc}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#b4cae1;stroke-width:1.2;opacity:.45}.caption{fill:#fff1d5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#fff7d9;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#183b66;background:#fffaf0;border:1px solid #829ab2;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #0758b5;outline-offset:3px}.help{color:#385b7a;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#9b3824}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #98adc0}caption{text-align:left;color:#385b7a}
.veil{transform-origin:50% 0;transform-box:fill-box;animation-name:feed}@keyframes feed{from{transform:scaleY(.12);opacity:.35}to{transform:none;opacity:1}}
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
<path d="M30 27Q310 14 656 28l12 204-28 26-599 6-25-19Z" fill="#c7b197" stroke="#536b81" stroke-width="1.1"/>
<path d="M30 27Q310 14 656 28l12 204-28 26-599 6-25-19Z" fill="url(#veneer)" opacity=".70"/>
<path d="M30 27Q310 14 656 28l12 204-28 26-599 6-25-19Z" transform="translate(14 9) scale(.958 .93)" fill="#1e3751" stroke="#20394f" stroke-width="1.3"/>
<path d="M35 50h612m-612 170 612 0" fill="none" stroke="#ecd0a3" opacity=".63" stroke-width=".91"/>
${spec.engraving}<g class="impression"></g><text x="76" y="244" class="caption" style="font-size:8.5px">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class ColumnCapacity extends HTMLElement{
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
if(!customElements.get('tidepost-column-capacity'))customElements.define('tidepost-column-capacity',ColumnCapacity);
