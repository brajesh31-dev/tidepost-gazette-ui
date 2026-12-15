const integer=(v,min=0,max=999999)=>Number.isInteger(v)&&v>=min&&v<=max;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function estimateReading({words,slow,fast,mediaSeconds}){
 if(!integer(words,0,50000)||!integer(slow,40,1000)||!integer(fast,40,1000)||fast<slow||!integer(mediaSeconds,0,36000))throw new RangeError('Use 0–50000 words, ordered reading paces 40–1000 WPM and media time 0–36000 seconds.');
 return {words,mediaSeconds,shortSeconds:Math.ceil(words*60/fast)+mediaSeconds,longSeconds:Math.ceil(words*60/slow)+mediaSeconds,slow,fast};
}
const spec={
 model:estimateReading,event:'tidepost-reading',heading:'Reading pace assumptions',plate:'PLATE 03 · PACE DIAL',tableName:'Time range',columns:['Scenario','Seconds'],
 defaults:{words:1100,slow:160,fast:260,mediaSeconds:45},
 fields:[['words','Word count','number',{max:50000}],['slow','Slower reading pace (WPM)','number',{min:40,max:1000}],['fast','Faster reading pace (WPM)','number',{min:40,max:1000}],['mediaSeconds','Added media time (seconds)','number',{max:36000}]],
 engraving:`<path d="M60 81h560v131H60Z" rx="8" fill="#173759" stroke="#adc3ce"/><path d="M91 184q249-206 498 0" fill="none" stroke="#91aeca" stroke-width="2" stroke-dasharray="2 5"/><path d="M91 190h498m-492 9h486" fill="none" stroke="#e1b99b"/><path class="etch" d="M99 130h42m-37-9h31m403 9h43m-37-9h31"/>`,
 read:r=>`${Math.floor(r.shortSeconds/60)}m ${r.shortSeconds%60}s to ${Math.floor(r.longSeconds/60)}m ${r.longSeconds%60}s, including ${r.mediaSeconds}s of media.`,
 rows:r=>[['Faster pace',r.shortSeconds],['Slower pace',r.longSeconds],['Included media',r.mediaSeconds]],
 paint:r=>{
  const cap=Math.max(60,r.longSeconds),scale=n=>108+464*n/cap,warped=n=>Math.min(464,464*n/cap),media=warped(r.mediaSeconds);
  return `<g class="veil"><path d="M108 115h464v17H108Z" fill="#ead9af" opacity=".32"/><path d="M108 145h464v17H108Z" fill="#ead9af" opacity=".32"/><path d="M108 115h${warped(r.shortSeconds)}v17H108Z" fill="url(#leaf)" stroke="#859eb3"/><path d="M108 145h${warped(r.longSeconds)}v17H108Z" fill="url(#rust)" stroke="#d7a978"/></g>
  <path class="accent" d="M${scale(r.shortSeconds)-media} 115h${media}v17h-${media}Z M${scale(r.longSeconds)-media} 145h${media}v17h-${media}Z" fill="url(#stipple)" stroke="#f7ddb0" stroke-width=".82"/>
  <g class="pulse" fill="none" stroke="#fff3cf"><path d="M${scale(r.shortSeconds)} 109v28M${scale(r.longSeconds)} 138v30"/></g><text x="110" y="192" class="caption">0 SECONDS</text><text x="572" y="192" text-anchor="end" class="caption">${cap} SECONDS</text>`;
 }
};
const css=`<style>
:host{display:block;color:#192e47;--line:#a0adbc}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#b4cae1;stroke-width:1.2;opacity:.45}.caption{fill:#fff1d5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#fff7d9;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#183b66;background:#fffaf0;border:1px solid #829ab2;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #0758b5;outline-offset:3px}.help{color:#385b7a;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#9b3824}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #98adc0}caption{text-align:left;color:#385b7a}
.veil,.accent{transform-origin:left;transform-box:fill-box;animation-name:register}@keyframes register{from{transform:scaleX(.06);opacity:.27}to{transform:none;opacity:1}}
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
<path d="M25 97q10-26 44-29h550q31 3 42 25v92q-20 31-49 36H70q-34-6-45-40Z" fill="#bd9770" stroke="#536b81" stroke-width="1.1"/>
<path d="M25 97q10-26 44-29h550q31 3 42 25v92q-20 31-49 36H70q-34-6-45-40Z" fill="url(#veneer)" opacity=".70"/>
<path d="M25 97q10-26 44-29h550q31 3 42 25v92q-20 31-49 36H70q-34-6-45-40Z" transform="translate(14 9) scale(.958 .93)" fill="#1a334f" stroke="#20394f" stroke-width="1.3"/>
<path d="M43 103q15-17 39-22h513q23 3 45 22" fill="none" stroke="#ecd0a3" opacity=".63" stroke-width=".91"/>
${spec.engraving}<g class="impression"></g><text x="76" y="244" class="caption" style="font-size:8.5px">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class ReadingTime extends HTMLElement{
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
if(!customElements.get('tidepost-reading-time'))customElements.define('tidepost-reading-time',ReadingTime);
