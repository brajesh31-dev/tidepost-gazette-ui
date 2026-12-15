const seed=[{id:'impact',label:'Impact on residents',required:true,covered:true},{id:'statement',label:'Responsible agency response',required:true,covered:false},{id:'documents',label:'Primary documents',required:true,covered:false},{id:'context',label:'Historical context',required:false,covered:true},{id:'accessible',label:'Accessible venue details',required:false,covered:false}];
export function assessCoverage(topics){
 if(!Array.isArray(topics)||topics.length<1||topics.length>32)throw new RangeError('Provide 1–32 coverage topics.');
 const ids=new Set(),rows=topics.map(row=>{
  const {id,label,required,covered}=row??{};
  if(typeof id!=='string'||!id.trim()||id.length>40||ids.has(id)||typeof label!=='string'||!label.trim()||label.length>90||typeof required!=='boolean'||typeof covered!=='boolean')throw new RangeError('Topics need unique IDs, labels, and required/covered flags.');
  ids.add(id);return {id,label,required,covered};
 });
 return {rows,missing:rows.filter(t=>t.required&&!t.covered).map(t=>t.id),done:rows.reduce((sum,t)=>sum+Number(t.covered),0),total:rows.length};
}
const art=`<svg viewBox="0 0 680 300" aria-hidden="true">
<defs><linearGradient id="board" x2="0" y2="1"><stop stop-color="#5c85a4"/><stop offset="1" stop-color="#183654"/></linearGradient><pattern id="dot" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#b6cdde" opacity=".52"/></pattern><linearGradient id="note"><stop stop-color="#fff0c6"/><stop offset="1" stop-color="#cdba92"/></linearGradient></defs>
<ellipse cx="341" cy="253" rx="295" ry="21" fill="#19344e" opacity=".22"/><path d="M30 25Q295 15 650 24l17 18v212l-17 19Q310 281 30 274L13 256V43Z" fill="url(#board)" stroke="#7d9eb8"/>
<path d="M44 36h592l18 15v193l-18 19H44l-18-19V53Z" fill="url(#dot)" stroke="#9eb9c7"/>
<path d="M59 83h562m-562 115h562m-540 16h519" stroke="#e1c89f" stroke-width="2"/>
<g class="pins"></g><text x="46" y="252" fill="#feeac1" font-size="11" font-family="monospace" letter-spacing="2">PLATE 06 · COVERAGE PINBOARD</text></svg>`;
export class CoverageChecklist extends HTMLElement{
 #rows=assessCoverage(seed).rows;#result=assessCoverage(seed);#root;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=`<style>
:host{display:block;color:#1b3652}*{box-sizing:border-box}svg{width:100%;height:auto;display:block}fieldset{min-inline-size:0;margin:.7rem 0;padding:.6rem;border:1px solid #8da8bf;border-radius:.5rem;display:grid;gap:.35rem}legend{font-weight:650;padding:0 .35rem}label{min-height:44px;display:flex;align-items:center;gap:.55rem;background:#fff8e9;border:1px solid #a8b8c2;border-radius:.35rem;padding:.32rem .55rem;cursor:pointer}input{accent-color:#265c97;width:1.2rem;height:1.2rem;flex:none}.required{margin-left:auto;color:#864125;font-weight:650;font-size:.83rem}.read{font-weight:650}input:focus-visible{outline:3px solid #0861b7;outline-offset:3px}.sample{transform-box:fill-box;transform-origin:50% 0;animation:latch .38s cubic-bezier(.22,.7,.27,1.2) both}@keyframes latch{from{transform:rotate(-6deg) translateY(-6px);opacity:.42}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){.sample{animation:none}}
</style>${art}<fieldset><legend>Coverage topics</legend><div class="topics"></div></fieldset><p class="read" aria-live="polite"></p>`;
  this.#root.addEventListener('change',e=>{
   if(!e.target.matches('input[type=checkbox]'))return;
   this.#rows=this.#rows.map(row=>row.id===e.target.dataset.id?{...row,covered:e.target.checked}:row);
   this.#result=assessCoverage(this.#rows);this.#paint(e.target.dataset.id);
   this.dispatchEvent(new CustomEvent('tidepost-coverage',{bubbles:true,composed:true,detail:this.result}));
  });
 }
 connectedCallback(){this.#fields();this.#paint();}
 get topics(){return this.#rows.map(t=>({...t}));}
 set topics(v){const next=assessCoverage(v);this.#rows=next.rows;this.#result=next;this.#fields();this.#paint();}
 get result(){return structuredClone(this.#result);}
 #fields(){
  const d=this.ownerDocument,group=this.#root.querySelector('.topics');
  group.replaceChildren(...this.#rows.map(r=>{
   const label=d.createElement('label'),input=d.createElement('input'),text=d.createTextNode(r.label),badge=d.createElement('span');input.type='checkbox';input.checked=r.covered;input.dataset.id=r.id;label.append(input,text);
   if(r.required){badge.className='required';badge.textContent='Required';label.append(badge);}return label;
  }));
 }
 #paint(changed){
  const q=s=>this.#root.querySelector(s),{done,total,missing}=this.#result;
  q('.read').textContent=`${done} of ${total} covered. `+(missing.length?'Required gaps: '+this.#rows.filter(x=>missing.includes(x.id)).map(x=>x.label).join(', ')+'.':'No required gaps in this checklist.');
  const shown=this.#rows.slice(0,9),origin=(680-(shown.length-1)*60-45)/2;
  q('.pins').innerHTML=shown.map((r,i)=>{
   const x=origin+i*60,y=103+i%3*8;return `<g transform="translate(${x} ${y})"><g class="${r.id===changed?'sample':''}"><path d="M7 10h43v65l-9 6H7Z" fill="#192d4b" opacity=".44"/><path d="M1 6h44v61l-9 8H1Z" fill="url(#note)" stroke="#b79c78"/><path d="M35 75l2-10 8 2Z" fill="#b5936d" stroke="#f5d6aa" stroke-width=".6"/><path d="M4 10h37v51H4Z" fill="url(#dot)" opacity=".18"/><circle cx="24.5" cy="9.8" r="5" fill="#293342" opacity=".51"/><circle cx="23" cy="8" r="4.5" fill="${r.covered?'#2d67a4':'#cf6a3c'}" stroke="#462f31"/><path d="M20 7q2-3 5-1" fill="none" stroke="#f1dfbf" stroke-width="1"/><path d="M9 25h28m-28 6h28m-28 6h23" stroke="#64728b"/>${r.covered?'<path d="m14 52 6 7 12-15" fill="none" stroke="#245c91" stroke-width="3"/>':'<path d="M14 54h18" stroke="#ad5839" stroke-width="3"/>'}</g></g>`;
  }).join('');
 }
}
if(!customElements.get('tidepost-coverage-checklist'))customElements.define('tidepost-coverage-checklist',CoverageChecklist);
