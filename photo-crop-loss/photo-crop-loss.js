const integer=(v,min=0,max=999999)=>Number.isInteger(v)&&v>=min&&v<=max;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function photoCrop({width,height,ratioW,ratioH,anchor}){
 if(![width,height].every(n=>integer(n,1,30000))||![ratioW,ratioH].every(n=>integer(n,1,100))||!['start','center','end'].includes(anchor))throw new RangeError('Use 1–30000 image pixels, positive ratio terms 1–100 and a valid alignment.');
 const fitWidth=width*ratioH>=height*ratioW?Math.floor(height*ratioW/ratioH):width;
 const fitHeight=width*ratioH>=height*ratioW?height:Math.floor(width*ratioH/ratioW);
 if(fitWidth===0||fitHeight===0)throw new RangeError('This aspect is narrower than a one-pixel crop.');
 const removed=width*height-fitWidth*fitHeight,align=(delta)=>anchor==='end'?delta:anchor==='center'?Math.floor(delta/2):0;
 return {width,height,cropWidth:fitWidth,cropHeight:fitHeight,x:align(width-fitWidth),y:align(height-fitHeight),removed,loss:100*removed/(width*height),anchor};
}
const spec={
 model:photoCrop,event:'tidepost-photo-crop',heading:'Image slot and crop alignment',plate:'PLATE 10 · NEGATIVE VIEWER',tableName:'Integer pixel crop proof',columns:['Measure','Pixels'],
 defaults:{width:3400,height:2250,ratioW:4,ratioH:5,anchor:'center'},
 fields:[['width','Image width (px)','number',{min:1,max:30000}],['height','Image height (px)','number',{min:1,max:30000}],['ratioW','Ratio width','number',{min:1,max:100}],['ratioH','Ratio height','number',{min:1,max:100}],['anchor','Keep on trimmed axis','select',{options:[['start','Left or top'],['center','Centre'],['end','Right or bottom']]}]],
 engraving:`<path d="M62 50h556l12 14v140l-12 15H62l-12-15V64Z" fill="#112845" stroke="#bdcbd7"/><path d="M66 68h548M66 202h548" fill="none" stroke="#829bb8" stroke-dasharray="6 6"/><path d="M93 85h492v100H93Z" fill="none" stroke="#1d497a"/>`,
 read:r=>`${r.cropWidth} × ${r.cropHeight} px crop at (${r.x}, ${r.y}) · ${r.loss.toFixed(1)}% area removed. No photo is loaded or saved.`,
 rows:r=>[['Crop width',r.cropWidth],['Crop height',r.cropHeight],['Left offset',r.x],['Top offset',r.y],['Discarded area (px²)',r.removed]],
 paint:r=>{
  const scale=Math.min(500/r.width,152/r.height),w=r.width*scale,h=r.height*scale,x=340-w/2,y=132-h/2,a=x+r.x*scale,b=y+r.y*scale,c=r.cropWidth*scale,d=r.cropHeight*scale;
  return `<g class="veil"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#leaf)" opacity=".55" stroke="#92bad3"/><path d="M${x} ${y+h*.65}Q${x+w*.25} ${y+h*.25} ${x+w*.53} ${y+h*.58}T${x+w} ${y+h*.56}" fill="none" stroke="#eef6d6" stroke-width="2"/></g><path class="accent" d="M${x} ${y}h${w}v${h}h-${w}Z M${a} ${b}h${c}v${d}h-${c}Z" fill="#0d223c" opacity=".61" fill-rule="evenodd"/><g class="pulse"><rect x="${a}" y="${b}" width="${c}" height="${d}" fill="none" stroke="#ffac70" stroke-width="3"/><path d="M${a+c/3} ${b}v${d}m${c/3} -${d}v${d}M${a} ${b+d/3}h${c}m-${c} ${d/3}h${c}" stroke="#ffd0a0" stroke-dasharray="3 5" opacity=".7"/></g>`;
 }
};
const css=`<style>
:host{display:block;color:#192e47;--line:#a0adbc}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#b4cae1;stroke-width:1.2;opacity:.45}.caption{fill:#fff1d5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#fff7d9;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#183b66;background:#fffaf0;border:1px solid #829ab2;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #0758b5;outline-offset:3px}.help{color:#385b7a;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#9b3824}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #98adc0}caption{text-align:left;color:#385b7a}
.pulse{animation-name:frame}@keyframes frame{from{transform:scale(1.15);opacity:.28}to{transform:none;opacity:1}}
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
<path d="M50 34h580l31 25v168l-24 25H47l-25-26V62Z" fill="#9daab1" stroke="#536b81" stroke-width="1.1"/>
<path d="M50 34h580l31 25v168l-24 25H47l-25-26V62Z" fill="url(#veneer)" opacity=".70"/>
<path d="M50 34h580l31 25v168l-24 25H47l-25-26V62Z" transform="translate(14 9) scale(.958 .93)" fill="#172d46" stroke="#20394f" stroke-width="1.3"/>
<path d="M51 57h576m-576 173 576 0" fill="none" stroke="#ecd0a3" opacity=".63" stroke-width=".91"/>
${spec.engraving}<g class="impression"></g><text x="76" y="244" class="caption" style="font-size:8.5px">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class PhotoCropLoss extends HTMLElement{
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
if(!customElements.get('tidepost-photo-crop-loss'))customElements.define('tidepost-photo-crop-loss',PhotoCropLoss);
