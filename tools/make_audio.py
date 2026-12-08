import asyncio,json,pathlib,subprocess,math,wave,struct
import edge_tts,imageio_ffmpeg
root=pathlib.Path(__file__).resolve().parents[1]; temp=root/'work/audio'
temp.mkdir(parents=True,exist_ok=True)
lines=[
 (0.8,6.8,'narrator','ఆ ఊరి చివరన... ఎన్నో ఏళ్లుగా మూసివేసిన ఒక బంగారు గని ఉంది.'),
 (8.0,13.5,'narrator','కానీ ఆ రాత్రి... ఒక పిడుగు దాని చరిత్రనే మార్చేసింది.'),
 (15.2,20.5,'shiva','ఏంటది? గనిలోంచి వెలుతురు వస్తోందే!'),
 (24,28.5,'shiva','ఈ రాయి వెనక బంగారం ఉందేమో!'),
 (31.3,34,'shiva','అబ్బా! కాలు తెగింది!'),
 (36,41.8,'narrator','అతని రక్తం... రాతి పగుళ్లలోంచి, నిషేధించిన చక్రాన్ని చేరింది.'),
 (44,48.8,'narrator','శతాబ్దాలుగా బంధించిన శక్తి... మేల్కొంది.'),
 (53,57.4,'entity','నీ రక్తంతో నన్ను లేపావు. ఇక నీ దేహం నాది!')]
async def main():
 for i,(start,end,role,text) in enumerate(lines):
  target=temp/f'voice{i}.mp3'
  if not target.exists():
   voice='te-IN-ShrutiNeural' if role=='narrator' else 'te-IN-MohanNeural'
   await edge_tts.Communicate(text,voice,rate='+8%' if role=='narrator' else '-5%',pitch='-18Hz' if role=='entity' else '-3Hz').save(str(target))
  print(i,role,target.stat().st_size,flush=True)
asyncio.run(main())
ff=imageio_ffmpeg.get_ffmpeg_exe(); rate=24000
noise=0x12345678
def rnd():
 global noise
 noise=(1664525*noise+1013904223)&0xffffffff
 return noise/2147483648-1
with wave.open(str(temp/'score.wav'),'wb') as f:
 f.setparams((1,2,rate,0,'NONE','not compressed'))
 out=bytearray();low=0
 for i in range(rate*60):
  t=i/rate;n=rnd();low=low*.94+n*.06
  duck=.33 if any(a<=t<b for a,b,_,_ in lines) else .65
  quiet=.06 if 49.8<t<51 else 1
  v=(.065*math.sin(2*math.pi*48*t)+.028*math.sin(2*math.pi*50.3*t)+.018*math.sin(2*math.pi*72*t))*duck
  v+=n*.017+low*.07
  for hit,amp in [(7.2,.62),(28.9,.5),(30.2,.35),(42.2,.4),(51.1,.75)]:
   d=t-hit
   if 0<d<3:v+=amp*math.exp(-d*2.5)*(low*2+math.sin(2*math.pi*(42*d+17*(1-math.exp(-d*4)))))
  if 42<t<53:v+=low*.14*min(1,(t-42)/4)
  v*=quiet*min(1,t/1.5,(60-t)/2)
  out+=struct.pack('<h',int(max(-.95,min(.95,v))*32767))
 f.writeframes(out)
cmd=[ff,'-y','-i',str(temp/'score.wav')]
for i in range(len(lines)):cmd+=['-i',str(temp/f'voice{i}.mp3')]
filters=[]
for i,(a,b,role,text) in enumerate(lines):
 probe=subprocess.run([ff,'-i',str(temp/f'voice{i}.mp3')],capture_output=True,text=True).stderr
 import re
 m=re.search(r'Duration: (\d+):(\d+):(\d+\.\d+)',probe)
 duration=int(m[1])*3600+int(m[2])*60+float(m[3]);speed=max(1,duration/(b-a-.12))
 filters.append(f'[{i+1}:a]atempo={speed:.5f},volume=1.25,adelay={int(a*1000)}:all=1[v{i}]')
 print('timing',i,round(duration,2),'slot',round(b-a,2),'speed',round(speed,3),flush=True)
filters+=['[0:a]'+''.join(f'[v{i}]' for i in range(len(lines)))+f'amix=inputs={len(lines)+1}:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11,atrim=0:60[mix]']
cmd+=['-filter_complex',';'.join(filters),'-map','[mix]','-ar','48000','-b:a','192k',str(root/'soundtrack.mp3')]
subprocess.run(cmd,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
(temp/'lines.json').write_text(json.dumps([dict(start=a,end=b,role=r,text=t) for a,b,r,t in lines],ensure_ascii=False),encoding='utf8')
print('Soundtrack complete',flush=True)
