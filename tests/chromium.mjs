import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';

const root=resolve(process.env.SITE_ROOT||'.');
const browser=process.env.CHROME_PATH||process.env.CHROMIUM_BIN||'chromium';
const profile=await mkdtemp(join(tmpdir(),'tidepost-browser-'));
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const server=createServer(async(req,res)=>{
  try{
    const pathname=new URL(req.url,'http://localhost').pathname;
    const file=resolve(root,'.'+pathname+(pathname.endsWith('/')?'index.html':''));
    if(!file.startsWith(root+sep))return res.writeHead(403).end();
    const types={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml'};
    const bytes=await readFile(file);
    res.writeHead(200,{'Content-Type':types[file.split('.').at(-1)]||'text/plain'}).end(bytes);
  }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const chrome=spawn(browser,['--no-sandbox','--headless','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
let stderr='',launchError,ws;
chrome.stderr.on('data',data=>{stderr=(stderr+data).slice(-4000);});
chrome.on('error',error=>{launchError=error;});
try{
  let port;
  for(let i=0;i<300 && !port;i++){
    if(launchError)throw launchError;
    if(chrome.exitCode!==null)throw Error('Chromium exited: '+stderr);
    await delay(100);
    port=(await readFile(join(profile,'DevToolsActivePort'),'utf8').catch(()=>'' )).split('\n')[0];
  }
  assert(port,'Chromium did not start: '+stderr);
  const [tab]=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  ws=new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ok,fail)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',fail,{once:true});});
  let id=0;const queue=new Map(),exceptions=[];
  ws.addEventListener('message',event=>{
    const data=JSON.parse(event.data),slot=queue.get(data.id);
    if(data.method==='Runtime.exceptionThrown')exceptions.push(data.params.exceptionDetails.text);
    if(!slot)return;
    queue.delete(data.id);
    if(data.error)slot.reject(new Error(data.error.message));else slot.resolve(data.result);
  });
  const cdp=(method,params={})=>new Promise((resolve,reject)=>{
    queue.set(++id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));
  });
  const run=async expression=>{
    const r=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  let visit=0;
  const open=async path=>{
    const query="?qa="+(++visit);
    await cdp('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+path+query});
    for(let i=0;i<100;i++){
      await delay(40);
      if(await run('location.pathname==='+JSON.stringify(path)+'&&location.search==='+JSON.stringify(query)+'&&document.readyState==="complete"'))return;
    }
    throw Error('Page never loaded: '+path);
  };
  await cdp('Runtime.enable');await cdp('Page.bringToFront');await cdp('Emulation.setFocusEmulationEnabled',{enabled:true});
  const all=['lead-story','column-capacity','reading-time','deadline-order','attribution-tally','coverage-checklist','headline-proof','edition-window','fact-check-ledger','photo-crop-loss'];
  await open('/');
  assert.equal(await run(JSON.stringify(all)+".every(s=>document.querySelector('tidepost-'+s)?.shadowRoot)"),true);
  let mobile=false;
  const isolate=async slug=>{
   assert.ok(all.includes(slug));
   await open('/'+slug+'/');assert.deepEqual(await run(JSON.stringify(all)+".filter(s=>customElements.get('tidepost-'+s))"),[slug]);
   await run(`window.widget=document.querySelector('tidepost-${slug}');window.panel=widget.shadowRoot;window.el=s=>panel.querySelector(s);`);
   assert.equal(await run('document.documentElement.scrollWidth<=innerWidth'),true,slug);
   if(mobile)assert.deepEqual(await run('[innerWidth,visualViewport.scale]'),[390,1],slug);
  };
  const key=async(key,code,n,modifiers=0)=>{
   for(const type of ['rawKeyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key,code,windowsVirtualKeyCode:n,modifiers});
  };
  const replace=async text=>{await key('a','KeyA',65,2);await cdp('Input.insertText',{text});};
  const capture=async name=>{
   if(!process.env.SCREENSHOT_DIR)return;
   const {writeFile}=await import('node:fs/promises');
   await run('el("svg").scrollIntoView({block:"center"})');await delay(450);
   const shot=await cdp('Page.captureScreenshot',{format:'png'});
   await writeFile(join(process.env.SCREENSHOT_DIR,'tidepost-'+name+'.png'),Buffer.from(shot.data,'base64'));
  };
  const chooseLead=async n=>{
   await run("el('select').focus()");await key('Home','Home',36);
   for(let i=0;i<n;i++)await key('ArrowDown','ArrowDown',40);
   await key('Enter','Enter',13);
  };
  await isolate('lead-story');
  await run("window.changes=[];for(const type of ['tidepost-lead-preview','tidepost-lead-cancel','tidepost-lead-commit'])widget.addEventListener(type,e=>changes.push([type,e.detail.id,e.composed]));");
  await chooseLead(2);
  assert.equal(await run('widget.preview.id'),'lights');assert.equal(await run('widget.selected.id'),'ferry');assert.equal(await run("el('.commit').disabled"),true);
  await key('Escape','Escape',27);assert.equal(await run('widget.preview.id'),'ferry');
  await chooseLead(1);assert.equal(await run('widget.preview.id'),'boardwalk');assert.equal(await run("getComputedStyle(el('.imprint')).transitionDelay"),'0.12s');
  assert.match(await run("el('.headline').textContent"),/reading room/);
  await capture('lead-story');
  await run("el('.commit').focus()");await key(' ','Space',32);
  assert.equal(await run('widget.selected.id'),'boardwalk');assert.deepEqual(await run('changes.at(-1)'),['tidepost-lead-commit','boardwalk',true]);
  const cases=[
   ['column-capacity','[data-name=artLines]',null,'widget.result.capacity',847,'[data-name=artLines]'],
   ['reading-time','[data-name=mediaSeconds]',null,'widget.result.shortSeconds',300,'[data-name=mediaSeconds]'],
   ['deadline-order','textarea','New lead | 2026-05-18T16:20 | 1\nFollow-up | 2026-05-18T21:30 | 3','widget.result.first','New lead','textarea'],
   ['attribution-tally','textarea','A | original | R. D.\nB | unknown | -\nC | agency | -','widget.result.gaps',2,'textarea'],
   ['headline-proof','textarea','Breaking waves\nOn the waterfront','widget.result.lines.length',2,'textarea'],
   ['edition-window','[data-name=readerOffset]','+02:00','widget.result.reader[0]','2026-05-18 19:00','[data-name=readerOffset]'],
   ['fact-check-ledger','textarea','New claim | critical | pending | -\nAnother | critical | disputed | Notebook','widget.result.blocks',2,'textarea'],
   ['photo-crop-loss','[data-name=ratioW]',null,'widget.result.cropWidth',2250,'[data-name=ratioW]']
  ];
  const selectors=new Set(['[data-name=artLines]','[data-name=mediaSeconds]','textarea','[data-name=readerOffset]','[data-name=ratioW]','input[type=checkbox]','.cancel','.commit']);
  const focus=async s=>{assert.ok(selectors.has(s));return run(`el(${JSON.stringify(s)}).focus()`);};
  for(const [slug,selector,text,read,expect] of cases){
   await isolate(slug);await focus(selector);
   if(text===null)await key('ArrowUp','ArrowUp',38);else await replace(text);
   assert.equal(await run(read),expect,slug);
   assert.ok(await run("el('tbody').rows.length"),slug);
   assert.notEqual(await run("getComputedStyle(el('.pulse,.veil')).animationName"),'none',slug);
   await capture(slug);
  }
  await isolate('coverage-checklist');
  await run("window.coverageEvent=null;widget.addEventListener('tidepost-coverage',e=>coverageEvent=e.detail);el('input[type=checkbox]').focus()");
  await key(' ','Space',32);
  assert.equal(await run('widget.result.done'),1);assert.equal(await run('coverageEvent.missing.length'),3);
  assert.equal(await run("panel.activeElement===el('input[type=checkbox]')"),true);
  await capture('coverage-checklist');
  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await cdp('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  mobile=true;await open('/');
  assert.deepEqual(await run('[innerWidth,visualViewport.scale]'),[390,1],'responsive gallery');
  const tap=async s=>{
   assert.ok(selectors.has(s));
   await run(`el(${JSON.stringify(s)}).scrollIntoView({block:"center"});`);await delay(110);
   const pos=await run(`(()=>{const r=el(${JSON.stringify(s)}).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()`);
   await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...pos,id:0}]});
   await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await delay(90);
  };
  await isolate('lead-story');await chooseLead(1);await tap('.cancel');
  assert.equal(await run('widget.preview.id'),'ferry');
  await chooseLead(1);await tap('.commit');assert.equal(await run('widget.selected.id'),'boardwalk');
  assert.equal(await run("getComputedStyle(el('.mast')).transitionDuration"),'0s');
  for(const [slug,selector,text,read,expect] of cases){
   await isolate(slug);await tap(selector);
   assert.equal(await run(`panel.activeElement===el(${JSON.stringify(selector)})`),true,slug);
   if(text===null)await key('ArrowUp','ArrowUp',38);else await replace(text);
   assert.equal(await run(read),expect,slug);
   assert.equal(await run("getComputedStyle(el('.pulse,.veil')).animationName"),'none',slug);
  }
  await isolate('coverage-checklist');await tap('input[type=checkbox]');
  assert.equal(await run('widget.result.done'),1);
  assert.equal(await run("getComputedStyle(el('.sample')).animationName"),'none');
  assert.deepEqual(exceptions,[]);
  console.log('Tidepost gallery and 10 standalone routes: real keyboard editing, direct state changes, 390px touch, staged proof and reduced motion passed.');
}finally{
  ws?.close();chrome.kill();await new Promise(r=>server.close(r));
  for(let i=0;i<4;i++){try{await rm(profile,{recursive:true,force:true});break;}catch{await delay(80);}}
}
