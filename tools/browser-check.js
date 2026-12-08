async page => {
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8765');await page.evaluate(()=>READY);
 const deterministic=await page.evaluate(()=>{
  const c=document.querySelector('canvas'),times=[0,7.4,12,22,28.9,30.4,32,38,41.9,46,51,55,59,60];
  const forward=times.map(t=>{seek(t);return c.toDataURL()});
  return times.slice().reverse().every((t,i)=>{seek(t);return c.toDataURL()===forward[times.length-1-i]});
 });if(!deterministic)throw Error('Non-deterministic seek');
 await page.waitForFunction(()=>document.querySelector('audio').readyState>=3);
 const duration=await page.locator('audio').evaluate(a=>a.duration);if(Math.abs(duration-60)>.1)throw Error('Wrong audio duration');
 await page.getByRole('button',{name:'Restart drama'}).click();
 await page.getByRole('button',{name:'Play drama'}).click();
 await page.waitForFunction(()=>document.querySelector('audio').currentTime>.5);
 await page.getByRole('button',{name:'Pause drama'}).click();
 const before=await page.locator('audio').evaluate(a=>a.currentTime);
 await page.waitForTimeout(220);
 const after=await page.locator('audio').evaluate(a=>a.currentTime);if(after!==before)throw Error('Pause drift');
 await page.getByRole('checkbox',{name:'Sound',exact:true}).uncheck();
 if(!await page.locator('audio').evaluate(a=>a.muted))throw Error('Mute failed');
 await page.evaluate(()=>seek(16));const withText=await page.locator('canvas').evaluate(c=>c.toDataURL());
 await page.getByRole('checkbox',{name:'తెలుగు subtitles'}).uncheck();const noText=await page.locator('canvas').evaluate(c=>c.toDataURL());
 if(withText===noText)throw Error('Captions did not change frame');
 await page.getByRole('checkbox',{name:'తెలుగు subtitles'}).check();
 await page.locator('#scrub').evaluate(el=>{el.value='38';el.dispatchEvent(new Event('input',{bubbles:true}))});
 if(Math.abs(await page.locator('audio').evaluate(a=>a.currentTime)-38)>.01)throw Error('Scrub did not update audio');
 await page.getByRole('button',{name:'Restart drama'}).click();
 if(await page.locator('#scrub').inputValue()!=='0')throw Error('Restart failed');
 const benchmark=await page.evaluate(()=>{const samples=[];for(const t of [4,12,20,28,32,38,46,52]){const a=performance.now();for(let i=0;i<15;i++)seek(t+i/30);samples.push({t,msPerFrame:(performance.now()-a)/15})}return samples});
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:'work/mobile.png'});
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(overflow)throw Error('Mobile horizontal overflow');
 if(errors.length)throw Error(errors.join('\n'));
 await page.evaluate(result=>window.__qa=result,{deterministic,duration,playPause:true,mute:true,captions:true,scrub:true,restart:true,mobileNoOverflow:!overflow,benchmark,pageErrors:errors});
}
