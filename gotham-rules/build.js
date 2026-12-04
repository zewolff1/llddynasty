// Regenerates index.html from dashboard-3.js (abilities) + leagues/62528.json (characters). Run: node gotham-rules/build.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const js=fs.readFileSync(path.join(root,'dashboard-3.js'),'utf8');
const a=js.indexOf('const LLD_GTH_ABD = {'),b=js.indexOf('\n};',a)+3;
const ABD=new Function(js.slice(a,b).replace('const LLD_GTH_ABD =','return')+'')();
const cap=js.match(/const LLD_GTH_CAP = \{([^}]*)\}/)[1];
const num=k=>+cap.match(new RegExp(k+':\\s*([\\d.]+)'))[1];
const M=num('mult'),MX=num('max'),BS=num('base'),DP=num('dep'),N=(cap.match(/slots:\s*\[([^\]]*)\]/)[1].match(/'/g).length)/2;
const slug=n=>String(n).toLowerCase().replace(/[^a-z0-9]+/g,'');
const lk={};Object.keys(ABD).forEach(k=>lk[slug(k)]=ABD[k]);lk.gordon=lk.commissionergordon;
const cfg=JSON.parse(fs.readFileSync(path.join(root,'leagues/62528.json'),'utf8')).characters;
const ch=Object.keys(cfg).map(id=>{const c=cfg[id],s=slug(c.name),ab=lk[s]||lk[s.replace(/^commissioner/,'')]||[];return {id,name:c.name,role:c.role,img:'../content/characters/'+id+'.jpg',ab}}).sort((x,y)=>x.name.localeCompare(y.name));
const data={M,MX,BS,DP,N,cap:(M-1)*50,ch};
const cs=js.indexOf('const GTUT_CSS = '),ce=js.indexOf('\n',cs),CSS=new Function(js.slice(cs,ce).replace('const GTUT_CSS =','return'))();
const ms=js.indexOf('function lldGthTutMount('),me=js.indexOf('function lldGthTutInit()'),MOUNT=js.slice(ms,me).replace('<div class="av">${x.ic}</div>','<div class="av">${ICIMG(x.ic)}</div>').replace('class="fx ${x[1]&&w!==\'bn\'&&!isOut?\'\':\'off\'}">${x[0]}</span>','class="fx ${x[1]&&w!==\'bn\'&&!isOut?\'\':\'off\'}">${ICIMG(x[0])}</span>');

// ---- ability engine for the "Try it" popup (extracted from the dashboard) ----
const L=js.split('\n');const find=(s,from)=>{for(let i=from||0;i<L.length;i++)if(L[i].startsWith(s))return i;return -1};
const chA=find('const LLD_CH_ICON'),chB=find('function lldChClean');
const chBlock=L.slice(chA,chB).join('\n');
const gA=find('const LLD_GTH_CAP'),gB=find('const LLD_GTH_FA_SKIP');
const gBlock=L.slice(gA,gB).join('\n');
const tryOpen=L.slice(find('function lldGthTryOpen'),find('function lldGthTryExit')).join('\n');
const css=fs.readFileSync(path.join(root,'dashboard.css'),'utf8').split('\n').filter(l=>/gth-(ab|fx|pj|ci|pk|tr|try|crd)|#gth-pk|\\.gth-/.test(l)&&!/^\\s*(body\\.|#gth-(opp|chars|abil|lay))/.test(l)).join('\n');
fs.writeFileSync(path.join(__dirname,'engine.js'),chBlock+'\n'+gBlock+'\n'+tryOpen);
fs.writeFileSync(path.join(__dirname,'engine.css'),css);
let html=fs.readFileSync(path.join(__dirname,'template.html'),'utf8').replace('/*DATA*/null',()=>JSON.stringify(data).replace(/</g,'\\u003c')).replace('/*GTUT_CSS*/',()=>CSS.replace(/#1e293b/g,'#15171b').replace(/#334155/g,'#2c3036').replace(/#94a3b8/g,'#8e949c').replace(/#64748b/g,'#6b7076').replace(/rgba\(148,163,184,/g,'rgba(255,255,255,')).replace('/*GTUT_JS*/',()=>MOUNT).replace('/*ENGINE_JS*/',()=>fs.readFileSync(path.join(__dirname,'engine.js'),'utf8')).replace('/*ENGINE_CSS*/',()=>fs.readFileSync(path.join(__dirname,'engine.css'),'utf8'));
fs.writeFileSync(path.join(__dirname,'index.html'),html);console.log('built',ch.length,'characters',JSON.stringify({M,MX,BS,DP,N}));
