const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
test('60 second story preserves causal order and seek determinism',()=>{
 const path=require('node:path').resolve(__dirname,'../index.html');
 assert.ok(fs.existsSync(path),'complete HTML must exist');
 const html=fs.readFileSync(path,'utf8');
 const code=html.match(/<script id="story">([\s\S]*?)<\/script>/)[1];
 const box={};vm.createContext(box);vm.runInContext(code,box);
 const s=box.STORY;
 assert.equal(s.duration,60);
 assert.equal(s.state(6).fracture,0);
 assert.ok(s.state(12).fracture>0);
 assert.equal(s.state(29).blood,0);
 assert.ok(s.state(35).blood>0);
 assert.equal(s.state(40).smoke,0);
 assert.ok(s.state(48).smoke>0);
 assert.ok(s.state(55).possession>0.9);
 assert.equal(JSON.stringify(s.state(35)),JSON.stringify(s.state(35)));
 assert.equal(s.state(-4).t,0);assert.equal(s.state(100).t,60);
 for(const cue of s.lines){assert.ok(cue.start>=0&&cue.end<=60&&cue.end>cue.start);assert.ok(cue.text.length>0)}
});
