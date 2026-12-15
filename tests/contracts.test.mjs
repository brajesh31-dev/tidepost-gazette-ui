import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
globalThis.HTMLElement=class {};
const tags=new Map();
globalThis.customElements={get:n=>tags.get(n),define:(n,c)=>tags.set(n,c)};
const {proofLead,planColumns,estimateReading,orderDeadlines,tallyAttribution,assessCoverage,headlineProof,editionWindow,summarizeFactChecks,photoCrop}=await import('../tidepost-gazette-ui.js');
const slugs=['lead-story','column-capacity','reading-time','deadline-order','attribution-tally','coverage-checklist','headline-proof','edition-window','fact-check-ledger','photo-crop-loss'];
test('gallery, independents and package contracts',async()=>{
 assert.deepEqual([...tags.keys()],slugs.map(s=>'tidepost-'+s));
 const gallery=await readFile('index.html','utf8');
 for(const s of slugs){
  const page=await readFile(s+'/index.html','utf8'),pkg=JSON.parse(await readFile(s+'/package.json','utf8'));
  assert.ok(gallery.includes('<tidepost-'+s+'>'));assert.ok(page.includes('src="./'+s+'.js"'));
  assert.equal(pkg.name,'@brajesh31-dev/tidepost-gazette-ui-'+s);assert.equal(pkg.dependencies,undefined);
 }
});
test('lead gates verified status and exact word allowance',()=>{
 const s={id:'a',headline:'Story',desk:'Harbor',status:'verified',words:70};
 assert.equal(proofLead([s],'a',70).eligible,true);
 assert.equal(proofLead([s],'a',69).eligible,false);
 assert.equal(proofLead([{...s,status:'draft'}],'a',70).eligible,false);
 assert.throws(()=>proofLead([s,s],'a',4),RangeError);
});
test('column capacity reserves art, rounds needed lines upward and validates whole measurements',()=>{
 assert.deepEqual(planColumns({columns:2,lines:8,wordsPerLine:5,artLines:4,copyWords:61}),{columns:2,lines:8,gross:16,artLines:4,net:12,capacity:60,neededLines:13,remaining:-1,fits:false});
 assert.throws(()=>planColumns({columns:2,lines:8,wordsPerLine:5,artLines:17,copyWords:61}),RangeError);
});
test('reading time has ordered precise media-adjusted bounds',()=>{
 assert.deepEqual(estimateReading({words:1,slow:40,fast:90,mediaSeconds:17}),{words:1,mediaSeconds:17,shortSeconds:18,longSeconds:19,slow:40,fast:90});
 assert.throws(()=>estimateReading({words:1,slow:90,fast:40,mediaSeconds:17}),RangeError);
});
test('deadlines validate dates, prioritize only when selected and preserve stable ties',()=>{
 const d={queue:'a | 2024-02-29T09:30 | 1\nb | 2024-02-29T08:00 | 2\nc | 2024-02-29T09:30 | 1',now:'2024-02-29T08:30',order:'priority'};
 assert.deepEqual(orderDeadlines(d).rows.map(r=>r.label),['a','c','b']);assert.equal(orderDeadlines(d).past,1);
 assert.equal(orderDeadlines({...d,order:'time'}).first,'b');
 assert.throws(()=>orderDeadlines({...d,now:'2024-02-30T08:30'}),RangeError);
});
test('attribution records credits without assuming permission',()=>{
 const result=tallyAttribution({records:'a | original | A. Name\nb | unknown | -\nc | agency | -'});
 assert.equal(result.gaps,2);assert.equal(result.counts.agency,1);
 assert.throws(()=>tallyAttribution({records:'a | bogus | Jane'}),RangeError);
});
test('coverage flags only missing required topics and keeps IDs unique',()=>{
 const topics=[{id:'a',label:'A',required:true,covered:false},{id:'b',label:'A',required:false,covered:false}];
 assert.deepEqual(assessCoverage(topics).missing,['a']);
 assert.throws(()=>assessCoverage([topics[0],topics[0]]),RangeError);
});
test('headline preserves words, overflow and grapheme counts',()=>{
 const r=headlineProof({headline:'áb abcdefghijk\nOne two three',measure:8,lineLimit:2});
 assert.equal(r.lines[0].used,2);assert.equal(r.lines[1].text,'abcdefghijk');assert.equal(r.overWords,1);assert.ok(r.overLines>0);
});
test('edition window converts fixed offsets across midnight',()=>{
 const e=editionWindow({opens:'2026-05-18T22:30',closes:'2026-05-19T02:00',zoneOffset:'+05:30',readerOffset:'-04:00'});
 assert.equal(e.minutes,210);assert.deepEqual(e.utc,['2026-05-18 17:00','2026-05-18 20:30']);
 assert.deepEqual(e.reader,['2026-05-18 13:00','2026-05-18 16:30']);
 assert.throws(()=>editionWindow({opens:'2026-05-18T22:30',closes:'2026-05-18T02:00',zoneOffset:'+05:30',readerOffset:'-04:00'}),RangeError);
});
test('claim ledger distinguishes missing critical evidence from ordinary pending rows',()=>{
 const r=summarizeFactChecks({claims:'a | critical | disputed | Doc 6\nb | normal | pending | -\nc | critical | cited | Doc 8'});
 assert.equal(r.blocks,1);assert.equal(r.counts.pending,1);
 assert.throws(()=>summarizeFactChecks({claims:'a | critical | cited | -'}),RangeError);
});
test('photo satisfies integer bounds, aligns the crop and reports area without reading media',()=>{
 const r=photoCrop({width:3400,height:2250,ratioW:4,ratioH:5,anchor:'center'});
 assert.equal(r.cropWidth,1800);assert.equal(r.x,800);assert.ok(Math.abs(r.loss-1600/3400*100)<1e-10);
 assert.equal(photoCrop({width:101,height:100,ratioW:1,ratioH:1,anchor:'end'}).x,1);
 assert.throws(()=>photoCrop({width:1,height:1,ratioW:1,ratioH:100,anchor:'center'}),RangeError);
});
