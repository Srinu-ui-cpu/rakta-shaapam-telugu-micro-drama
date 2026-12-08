// Optional deterministic MP4 renderer: npm install playwright; npx playwright install chromium.
// Requires ffmpeg on PATH, or set FFMPEG to its executable path.
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const path=require('node:path');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
(async()=>{
 const root=path.resolve(__dirname,'..'),target=path.join(root,'rakta-shaapam.mp4');
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 let encoder;
 try{
  await page.goto(pathToFileURL(path.join(root,'index.html')).href);await page.evaluate(()=>READY);
  encoder=spawn(process.env.FFMPEG||'ffmpeg',['-y','-hide_banner','-f','image2pipe','-vcodec','mjpeg','-framerate','30','-i','pipe:0','-i',path.join(root,'soundtrack.mp3'),'-map','0:v:0','-map','1:a:0','-t','60','-vf','scale=in_range=full:out_range=tv,format=yuv420p,setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-af','aformat=channel_layouts=stereo,loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',target],{stdio:['pipe','ignore','pipe']});
  let log='';encoder.stderr.on('data',d=>{log=(log+d).slice(-10000)});
  encoder.stdin.on('error',()=>{});
  const closed=once(encoder,'close');
  for(let i=0;i<1800;i++){
   if(errors.length)throw Error(errors.join('\n'));
   const data=await page.evaluate(t=>{seek(t);return document.querySelector('canvas').toDataURL('image/jpeg',.96).split(',')[1]},i/30);
   if(encoder.exitCode!==null)throw Error('Encoder stopped: '+log);
   if(!encoder.stdin.write(Buffer.from(data,'base64')))await once(encoder.stdin,'drain');
   if(i%150===0)console.log(`Rendered ${i}/1800 frames`);
  }
  encoder.stdin.end();const [code]=await closed;fs.mkdirSync(path.join(root,'work'),{recursive:true});fs.writeFileSync(path.join(root,'work/render.log'),log);
  if(code!==0)throw Error(log);
  console.log('Rendered exactly 1800 frames / 60 seconds: '+target);
 }finally{if(encoder&&encoder.exitCode===null)encoder.kill();await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
