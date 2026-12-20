'use strict';
// ===== DATA: name,class,dmg,rpm,mag,reload,range,recoil,spread,speed,zoom,auto,pellets =====
const W=[
['VX-1 Carbine','AR',26,600,30,2.2,70,.9,.8,.95,1.3,1,1],['VX-2 Raptor','AR',22,720,30,2.3,60,1.1,1,.97,1.3,1,1],['Hammer M4','AR',30,520,30,2.4,75,1.2,.7,.93,1.4,1,1],['Stormline','AR',20,800,35,2.5,55,1.3,1.2,.96,1.3,1,1],['Aegis-7','AR',34,450,25,2.4,80,1.4,.6,.9,1.5,1,1],
['Ironclad','AR',28,560,30,2.3,72,1.1,.8,.94,1.4,1,1],['Vanguard X','AR',24,680,32,2.2,64,1,.9,.96,1.3,1,1],['Ravager','AR',32,480,28,2.5,78,1.3,.65,.92,1.5,1,1],['Cobalt-5','AR',21,760,36,2.4,58,1.2,1.1,.97,1.3,1,1],['Sentinel AR','AR',36,420,24,2.6,85,1.5,.55,.9,1.6,1,1],
['Wasp','SMG',17,900,30,1.8,35,.6,1.4,1.05,1.2,1,1],['Needle','SMG',15,1000,32,1.9,30,.7,1.6,1.06,1.2,1,1],['Hornet','SMG',19,780,25,1.7,38,.65,1.3,1.04,1.2,1,1],['Mako','SMG',21,700,40,2.1,40,.8,1.2,1.02,1.2,1,1],
['Fang','SMG',16,950,28,1.8,32,.65,1.5,1.06,1.2,1,1],['Tempest','SMG',18,850,34,1.9,36,.7,1.3,1.05,1.2,1,1],['Gnat','SMG',14,1100,30,1.7,28,.8,1.7,1.08,1.2,1,1],['Rook-45','SMG',24,600,25,2,42,.85,1.1,1.02,1.2,1,1],
['Breaker 12','SG',11,70,6,3,18,2.2,4,.98,1.1,0,8],['Scatter-X','SG',9,240,8,3.2,15,1.8,4.5,1,1.1,1,8],['Boomstick','SG',20,50,2,2.4,20,3,3.5,.97,1.1,0,6],['Crowd Control','SG',10,300,10,3.5,16,1.6,4.2,.96,1.1,1,8],['Doomsday','SG',14,90,5,3.4,22,2.6,3.2,.95,1.2,0,8],['Sawn-Off','SG',16,60,2,2.2,12,3.2,5,1,1.1,0,10],
['Longeye','SR',110,45,5,3,200,4,.1,.85,4,0,1],['Specter-50','SR',130,35,4,3.4,220,5,.1,.82,5,0,1],['Whisper','SR',95,60,6,2.8,180,3.5,.1,.88,3.5,0,1],['Hawkeye','SR',105,50,5,3,210,4,.1,.85,4.5,0,1],['Obsidian','SR',140,30,3,3.6,230,5.5,.08,.8,6,0,1],['Lynx-M','SR',85,75,7,2.7,170,3,.12,.9,3,0,1],
['Marksman-9','DMR',48,240,15,2.4,110,1.8,.4,.92,2.2,0,1],['Judge DMR','DMR',55,200,12,2.6,120,2.1,.35,.9,2.5,0,1],['Falcon','DMR',42,300,20,2.3,100,1.6,.5,.93,2,0,1],['Warden DMR','DMR',52,220,14,2.5,115,1.9,.38,.91,2.3,0,1],['Vector-6','DMR',40,320,20,2.3,95,1.5,.5,.94,2,0,1],
['Titan LMG','LMG',28,650,80,5,70,1.5,1.3,.8,1.4,1,1],['Reaper-100','LMG',24,750,100,5.5,65,1.4,1.5,.78,1.4,1,1],['Behemoth','LMG',30,600,90,5.6,75,1.7,1.2,.76,1.5,1,1],['Gale-200','LMG',22,850,120,6,60,1.3,1.6,.8,1.3,1,1],
['Pulse-9','PST',28,400,12,1.4,40,.9,1,1.08,1.2,0,1],['Magnum R','PST',60,120,6,2,60,2.4,.8,1.05,1.3,0,1],['Viper','PST',20,520,15,1.5,30,.7,1.2,1.08,1.2,0,1],['Nightfall','PST',26,450,14,1.4,38,.85,1,1.08,1.2,0,1],['Peacemaker','PST',70,100,6,2.2,65,2.6,.7,1.04,1.4,0,1],['Spark-9','PST',18,600,18,1.5,28,.65,1.3,1.09,1.2,1,1],
['Arc Thrower','SPC',14,1000,100,3.5,25,.4,1.4,.95,1.1,1,1],['Rail Pistol','SPC',90,60,6,2.6,150,2.8,.2,.97,2,0,1],['Plasma Lance','SPC',32,420,30,3,60,1.1,.9,.95,1.5,1,1],['Shock Caster','SPC',9,1200,120,4,18,.35,1.6,.97,1.1,1,1],['Gravity Rifle','SPC',150,25,3,3.8,190,5,.1,.78,3.5,0,1]];
const CL=['AR','SMG','SG','SR','DMR','LMG','PST','SPC'];
const CN={AR:'돌격소총',SMG:'기관단총',SG:'샷건',SR:'저격소총',DMR:'지정사수',LMG:'경기관총',PST:'권총',SPC:'특수'};
const CC={AR:0x2a3038,SMG:0x30343a,SG:0x4a3a2a,SR:0x1e2a22,DMR:0x2a2a3a,LMG:0x3a3030,PST:0x2a2a2a,SPC:0x3a2a4a};
const CLEN={AR:1,SMG:.7,SG:1.1,SR:1.5,DMR:1.2,LMG:1.2,PST:.5,SPC:.9};
const BC={};W.forEach((w,i)=>(BC[w[1]]=BC[w[1]]||[]).push(i));
const MODES={tdm:'팀 데스매치',ffa:'개인전',koth:'언덕 점령',snd:'폭파/해체'};
const MAPS={industrial:'INDUSTRIAL',district:'DISTRICT',underground:'UNDERGROUND'};
const BN=['Nova','Ghost','Rex','Blaze','Echo','Viper','Hawk','Onyx','Zed','Kilo','Sable','Drift','Pixel','Mono','Atlas','Bolt'];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rr=(a,b)=>a+Math.random()*(b-a);
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
let SV={name:'',kills:0,deaths:0,wins:0,games:0,time:0,sens:1,fov:75,vol:.6};
try{Object.assign(SV,JSON.parse(localStorage.getItem('vs_save')||'{}'))}catch(e){}
function save(){try{localStorage.setItem('vs_save',JSON.stringify(SV))}catch(e){}}

// ===== THREE setup =====
const V3=THREE.Vector3;
const R=new THREE.WebGLRenderer({antialias:true});R.setSize(innerWidth,innerHeight);R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;document.body.prepend(R.domElement);
const S=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.05,300);S.add(cam);
S.add(new THREE.HemisphereLight(0xffffff,0x445566,.9));
const sun=new THREE.DirectionalLight(0xfff2dd,.9);sun.position.set(30,50,20);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-50,right:50,top:50,bottom:-50});sun.shadow.mapSize.set(1024,1024);S.add(sun);
const A=45;let world,solid=[],boxes=[],hillM,siteM,bombM,curMap='';
const Z=[[0,0,8],[0,-28,6.5],[0,38,11],[0,-38,11]];
const SITE=new V3(0,0,-28);
function freeBox(x,z,w,d){return Z.every(a=>Math.hypot(Math.max(0,Math.abs(x-a[0])-w/2),Math.max(0,Math.abs(z-a[1])-d/2))>a[2]*.7)}
function box(x,z,w,d,h,c){if(!freeBox(x,z,w,d)&&h<8)return;const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;world.add(m);solid.push(m);boxes.push({x,z,w,d,h});}
function ring(x,z,r,c){const m=new THREE.Mesh(new THREE.RingGeometry(r-.3,r,48),new THREE.MeshBasicMaterial({color:c,side:2,transparent:true,opacity:.8}));m.rotation.x=-Math.PI/2;m.position.set(x,.05,z);world.add(m);return m;}
let seed=1;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function build(key){
 if(world)S.remove(world);world=new THREE.Group();S.add(world);solid=[];boxes=[];curMap=key;seed=key.length*7919;
 const cfg={industrial:[0x9fb4c8,0x56606b],district:[0xc9b8a0,0x4a4f55],underground:[0x14171c,0x2f343b]}[key];
 S.background=new THREE.Color(cfg[0]);S.fog=new THREE.Fog(cfg[0],key==='underground'?12:30,key==='underground'?55:120);
 const f=new THREE.Mesh(new THREE.PlaneGeometry(A*2,A*2),new THREE.MeshLambertMaterial({color:cfg[1]}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;world.add(f);solid.push(f);
 const g=new THREE.GridHelper(A*2,45,0x2c333b,0x3a424b);world.add(g);
 [[-A,0,1,90],[A,0,1,90],[0,-A,90,1],[0,A,90,1]].forEach(a=>box(a[0],a[1],a[2],a[3],9,0x2b3038));
 if(key==='industrial'){for(let i=0;i<26;i++)box((rnd()-.5)*76,(rnd()-.5)*76,1.5+rnd()*4,1.5+rnd()*4,1+rnd()*2.5,[0x7a6a55,0x5a6e7a,0x6b5a5a][i%3]);
  for(let i=0;i<6;i++){const h=i%2;box((rnd()-.5)*70,(rnd()-.5)*60,h?10:2.6,h?2.6:10,2.6,[0x3b6a8a,0x8a4b3b,0x4f7a4f][i%3]);}}
 if(key==='district'){[-30,30].forEach(x=>[-24,0,24].forEach(z=>box(x,z,14,14,5+Math.floor(rnd()*5),0x8a8f96)));
  [-14,14].forEach(x=>[-14,14].forEach(z=>box(x,z,8,8,4,0x9a8a7a)));for(let i=0;i<10;i++)box((rnd()-.5)*70,(rnd()-.5)*70,1.5,3,1.2,0x6a6f55);}
 if(key==='underground'){[-30,-15,15,30].forEach(x=>[[-36,-17],[-5,14],[22,36]].forEach(s=>box(x,(s[0]+s[1])/2,1.2,s[1]-s[0],4,0x444b55)));
  for(let i=0;i<14;i++)box((rnd()-.5)*70,(rnd()-.5)*70,1.6,1.6,4,0x555d66);}
 hillM=ring(0,0,7,0xaaaaaa);siteM=ring(SITE.x,SITE.z,4,0xffd24a);
 bombM=new THREE.Mesh(new THREE.BoxGeometry(.7,.35,.5),new THREE.MeshBasicMaterial({color:0xff2200}));bombM.position.set(SITE.x,.2,SITE.z);bombM.visible=false;world.add(bombM);
 hillM.visible=siteM.visible=false;
}
build('industrial');

// ===== viewmodel =====
const gun=new THREE.Group();const gb=new THREE.Mesh(new THREE.BoxGeometry(.08,.1,.5),new THREE.MeshLambertMaterial({color:0x20252d})),gs=new THREE.Mesh(new THREE.BoxGeometry(.05,.06,.3),new THREE.MeshLambertMaterial({color:0x111}));gs.position.set(0,.02,-.3);gun.add(gb,gs);
const fl=new THREE.PointLight(0xffaa44,0,8);fl.position.set(0,0,-.6);gun.add(fl);cam.add(gun);
function skin(i){const c=W[i][1];gb.material.color.setHex(CC[c]);gb.scale.z=CLEN[c];gs.scale.z=CLEN[c];gs.position.z=-.15-.15*CLEN[c];}

// ===== state =====
const P={p:new V3(0,0,15),vy:0,yaw:0,pitch:0,rk:0,eye:1.7,ground:1,prog:0};
const K={};let lock=0,aim=0,fire=0,cur=0,nextShot=0,rel=0,shots=0,hits=0,kick=0,aimT=0,G=null,E=[],me=null,tr=[],feedL=[],bt=0;
const ammo=W.map(w=>w[4]),resv=W.map(w=>w[4]*5);
const mkBody=col=>{const g=new THREE.Group();const m=c=>new THREE.MeshLambertMaterial({color:c});const b=new THREE.Mesh(new THREE.BoxGeometry(.8,1.2,.45),m(col)),h=new THREE.Mesh(new THREE.SphereGeometry(.22,12,12),m(0xf0c8a0)),l=new THREE.Mesh(new THREE.BoxGeometry(.6,.4,.4),m(0x333a44));b.position.y=.95;h.position.y=1.8;l.position.y=.2;h.userData.head=1;[b,h,l].forEach(x=>{x.castShadow=true;g.add(x)});g.userData.parts=[b,h,l];return g;};
function mkEnt(name,team,isP,idx){const e={name,team,isP,hp:100,alive:1,kills:0,deaths:0,score:0,pos:isP?P.p:new V3(),yaw:0,wi:isP?0:Math.floor(Math.random()*W.length),am:0,relAt:0,nf:0,tt:0,tg:null,los:0,str:1,stay:0,lastHit:0,respawnAt:0,off:new V3(rr(-1,1),0,rr(-1,1)),wp:null,wt:0,sx:null,sxt:0,lp:new V3(),ls:0,idx};
 if(!isP){const col=G.mode==='ffa'?new THREE.Color().setHSL(idx/10,.7,.5).getHex():(team===0?0x2f7bff:0xe0402a);e.mesh=mkBody(col);e.parts=e.mesh.userData.parts;e.parts.forEach(p=>p.userData.ent=e);world.add(e.mesh);}return e;}

// ===== HUD =====
function hudW(){const w=W[cur],l=BC[w[1]];$('wep').innerHTML=`<b>${w[0]}</b> [${CN[w[1]]} ${l.indexOf(cur)+1}/${l.length}] · 전체 #${cur+1}/50<br><small>피해 ${w[2]}${w[12]>1?'×'+w[12]:''} · ${w[3]}RPM · 사거리 ${w[6]}m · 반동 ${w[7]} · ${w[11]?'자동':'단발'}</small>`;hudA();}
function hudA(){$('ammo').innerHTML=`<b>${ammo[cur]}</b> <small>/ ${resv[cur]}</small>${rel?'<br><small>재장전...</small>':''}`;}
function msg(t,ms){$('msg').textContent=t;clearTimeout(msg.t);msg.t=setTimeout(()=>$('msg').textContent='',ms||900);}
function sw(i){const l=BC[W[cur][1]];cur=i;rel=0;nextShot=performance.now()+250;skin(cur);hudW();}
function cyc(d){const l=BC[W[cur][1]];sw(l[(l.indexOf(cur)+d+l.length)%l.length]);}
function feed(a,v,head){feedL.push({t:performance.now(),h:`${a&&a!==v?esc(a.name):'—'} ▸ ${esc(v.name)}${head?' ★':''}`});}
function renderFeed(now){feedL=feedL.filter(f=>now-f.t<4500);$('feed').innerHTML=feedL.map(f=>`<div>${f.h}</div>`).join('');}

// ===== audio =====
let ac;function snd(w,reload,v){if(!SV.vol)return;if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,c=w[1];
 const big={SR:.5,SG:.35,LMG:.25,DMR:.3,AR:.18,PST:.15,SMG:.1,SPC:.2}[c];const d=reload?.12:big;const n=ac.createBuffer(1,Math.max(1,ac.sampleRate*d|0),ac.sampleRate),a=n.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,reload?3:2);
 const s=ac.createBufferSource();s.buffer=n;const f=ac.createBiquadFilter();f.type=reload?'highpass':'lowpass';
 f.frequency.value=reload?2500:{SR:900,SG:1200,LMG:1800,DMR:1500,AR:2200,PST:2600,SMG:3000,SPC:4500}[c]*(.85+(W.indexOf(w)%5)*.08);
 const g=ac.createGain();g.gain.value=(reload?.25:.5)*SV.vol*(v==null?1:v);s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t);}
function tracer(a,b){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color:0xffdd88,transparent:true}));S.add(l);tr.push({l,t:performance.now()});}
const rc=new THREE.Raycaster();

// ===== combat =====
function dmg(v,a,att,head){if(!v.alive||!G||G.over||G.phase==='between')return;v.hp-=a;
 if(v.isP){v.lastHit=performance.now();$('dmgfx').style.opacity=.7;setTimeout(()=>$('dmgfx').style.opacity=0,200);}
 if(v.hp<=0)kill(v,att,head);}
function kill(v,att,head){v.alive=0;v.deaths++;if(att&&att!==v){att.kills++;att.score++;if(G.mode==='tdm')G.score[att.team]++;}
 feed(att,v,head);if(!v.isP)v.mesh.visible=false;v.respawnAt=G.mode==='snd'?0:performance.now()+(G.mode==='koth'?4000:3000);
 if(v.isP){fire=0;aim=0;rel=0;msg('사망 — 부활 대기');}else if(att&&att.isP)msg(head?'헤드샷 킬!':'킬');
 $('k').textContent=me.kills;$('d').textContent=me.deaths;}
function shoot(){const w=W[cur];const now=performance.now();if(!me.alive||rel||now<nextShot||!G||G.over||G.phase==='between')return;if(ammo[cur]<=0){reloadW();return;}
 nextShot=now+60000/w[3];ammo[cur]--;shots++;
 const moving=(K.KeyW||K.KeyA||K.KeyS||K.KeyD)?1.5:1,crouch=P.eye<1.4?.7:1;
 const sp=w[8]*.012*(aim?(w[1]==='SR'?.02:.35):1)*moving*crouch*(P.ground?1:2.5);
 let hit=0;const o=new V3();cam.getWorldPosition(o);const muz=new V3(.1,-.08,-.7).applyMatrix4(cam.matrixWorld);
 const tg=[];E.forEach(e=>{if(!e.isP&&e.alive)e.parts.forEach(p=>tg.push(p))});const all=tg.concat(solid);
 for(let i=0;i<w[12];i++){const d=new V3((Math.random()-.5)*2*sp,(Math.random()-.5)*2*sp,-1).normalize().applyQuaternion(cam.quaternion);
  rc.set(o,d);rc.far=w[6]*2;const h=rc.intersectObjects(all,false)[0];
  const end=h?h.point:o.clone().add(d.clone().multiplyScalar(60));if(i<3||w[12]===1)tracer(muz,end);
  if(h&&h.object.userData.ent){const v=h.object.userData.ent,head=h.object.userData.head;
   if(v.alive&&(G.mode==='ffa'||v.team!==me.team)){const dist=h.distance;const dm=w[2]*(dist>w[6]?Math.max(.4,1-(dist-w[6])/w[6]):1)*(head?2:1);dmg(v,dm,me,head);hit=1;}}}
 if(hit){hits++;$('hit').style.opacity=1;setTimeout(()=>$('hit').style.opacity=0,120);}
 $('acc').textContent=Math.round(hits/shots*100)+'%';
 const drift=Math.sin(shots*(1+cur*.13))*.6;const k=w[7]*.012*(aim?.7:1)*(P.eye<1.4?.8:1);
 P.pitch+=k*.5;P.rk+=k*.5;P.yaw+=(Math.random()-.5+drift)*k*.6;kick=Math.min(.12,kick+.02+w[7]*.012);fl.intensity=3;setTimeout(()=>fl.intensity=0,45);snd(w);hudA();
 if(ammo[cur]<=0&&resv[cur]>0)setTimeout(reloadW,200);}
function reloadW(){const w=W[cur];if(rel||ammo[cur]>=w[4]||resv[cur]<=0||!me.alive)return;rel=performance.now()+w[5]*1000;snd(w,1);hudA();}
function finRel(){const w=W[cur],n=Math.min(w[4]-ammo[cur],resv[cur]);ammo[cur]+=n;resv[cur]-=n;rel=0;hudA();}

// ===== world helpers =====
function push(p,r,y){for(const b of boxes){if(y>=b.h-.1)continue;const dx=p.x-b.x,dz=p.z-b.z,ox=b.w/2+r-Math.abs(dx),oz=b.d/2+r-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)p.x+=Math.sign(dx||1)*ox;else p.z+=Math.sign(dz||1)*oz;}}p.x=Math.max(-A+1,Math.min(A-1,p.x));p.z=Math.max(-A+1,Math.min(A-1,p.z));}
function spawnPos(e){for(let k=0;k<40;k++){let x,z;if(G.mode==='ffa'){x=rr(-38,38);z=rr(-38,38);}else{x=rr(-12,12);z=(e.team===0?1:-1)*rr(34,40);}
 if(boxes.some(b=>Math.abs(x-b.x)<b.w/2+1.2&&Math.abs(z-b.z)<b.d/2+1.2))continue;
 if(G.mode==='ffa'&&E.some(o=>o!==e&&o.alive&&o.pos.distanceTo(new V3(x,0,z))<15))continue;return[x,z];}return[0,e.team?-40:40];}
function spawn(e){const s=spawnPos(e);e.pos.set(s[0],0,s[1]);e.hp=100;e.alive=1;e.tg=null;e.stay=0;e.wp=null;
 if(e.isP){P.vy=0;P.yaw=Math.atan2(s[0],s[1]);P.pitch=0;P.rk=0;rel=0;P.eye=1.7;hudA();}else{e.yaw=Math.atan2(s[0],s[1]);e.mesh.visible=true;e.am=W[e.wi][4];e.relAt=0;}}
function los(a,b){const o=new V3(a.pos.x,1.5,a.pos.z),t=new V3(b.pos.x,1.3,b.pos.z),d=t.clone().sub(o),L=d.length();rc.set(o,d.normalize());rc.far=L;return rc.intersectObjects(solid,false).length===0;}

// ===== bots =====
function botGoal(e){const m=G.mode;
 if(m==='koth')return new V3(e.off.x*5,0,e.off.z*5);
 if(m==='snd'){const s=SITE;if(e.team===0)return G.bomb==='planted'?s.clone().add(e.off.clone().multiplyScalar(9)):s.clone().add(e.off.clone().multiplyScalar(2.2));
  return G.bomb==='planted'?s.clone().add(e.off.clone().multiplyScalar(.8)):s.clone().add(e.off.clone().multiplyScalar(10));}
 if(!e.wp||e.wt<=0||e.pos.distanceTo(e.wp)<2.5){const en=E.filter(o=>o.alive&&o!==e&&(m==='ffa'||o.team!==e.team));const t=en[Math.floor(Math.random()*en.length)];e.wp=t?t.pos.clone().add(new V3(rr(-6,6),0,rr(-6,6))):new V3(rr(-30,30),0,rr(-30,30));e.wt=8;}
 return e.wp;}
function botStep(e,dt,now){const w=W[e.wi];e.wt-=dt;e.tt-=dt;
 if(e.tt<=0){e.tt=.3;let best=null,bd=1e9;for(const o of E){if(o===e||!o.alive||(G.mode!=='ffa'&&o.team===e.team))continue;const d=e.pos.distanceTo(o.pos);if(d<bd&&d<55&&los(e,o)){bd=d;best=o;}}e.tg=best;}
 let vx=0,vz=0;const sp=3.6;
 if(e.tg&&e.tg.alive){const t=e.tg.pos,dx=t.x-e.pos.x,dz=t.z-e.pos.z,d=Math.hypot(dx,dz)||1;const want=Math.atan2(-dx,-dz);let da=want-e.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));e.yaw+=da*Math.min(1,dt*8);
  e.str=Math.random()<dt*.7?-e.str:e.str;if(d>w[6]*.5){vx=dx/d*sp;vz=dz/d*sp;}else{vx=-dz/d*e.str*sp*.6;vz=dx/d*e.str*sp*.6;}
  if(e.relAt&&now<e.relAt){}else{if(e.relAt){e.am=w[4];e.relAt=0;}
   if(now>=e.nf&&d<w[6]*1.3&&Math.abs(da)<.35){botShoot(e,w,d,now);}}}
 else{const g=botGoal(e),dx=g.x-e.pos.x,dz=g.z-e.pos.z,d=Math.hypot(dx,dz);if(d>1){vx=dx/d*sp;vz=dz/d*sp;e.yaw=Math.atan2(-vx,-vz);}}
 if(e.sxt>0){e.sxt-=dt;vx=e.sx.x*sp;vz=e.sx.z*sp;}
 e.ls+=dt;if(e.ls>1){if(e.pos.distanceTo(e.lp)<.35&&(vx||vz)){const a=rr(0,6.28);e.sx=new V3(Math.cos(a),0,Math.sin(a));e.sxt=.8;e.wp=null;e.off.set(rr(-1,1),0,rr(-1,1));}e.lp.copy(e.pos);e.ls=0;}
 e.pos.x+=vx*dt;e.pos.z+=vz*dt;push(e.pos,.4,0);}
function botShoot(e,w,d,now){e.am--;e.nf=now+60000/w[3]*(w[11]?1:1.4)+30;if(e.am<=0){e.relAt=now+w[5]*1000;}
 const t=e.tg,mv=t.isP&&(K.KeyW||K.KeyA||K.KeyS||K.KeyD)?.8:1;const ch=Math.max(.08,.5-d*.006)*mv;const eyeP=new V3(e.pos.x,1.4,e.pos.z);
 const tp=new V3(t.pos.x,t.isP?P.eye*.7:1,t.pos.z);const ok=Math.random()<ch;
 if(!ok){tp.x+=rr(-1.5,1.5);tp.y+=rr(-.5,.8);tp.z+=rr(-1.5,1.5);}tracer(eyeP,tp);
 const dv=e.pos.distanceTo(P.p);snd(w,0,Math.max(0,.5-dv/80));
 if(ok){const a=Math.min(60,w[2]*(w[12]>1?w[12]*.45:1)*.4);dmg(t,a,e,false);}}

// ===== game flow =====
function startGame(c){build(c.map);G={mode:c.mode,map:c.map,t0:performance.now(),score:[0,0],hill:-1,rounds:[0,0],round:0,over:0,phase:'live',bomb:'none',bt:35,rt:0,pt:0,name:c.name};
 E=[];feedL=[];shots=hits=0;ammo.forEach((_,i)=>{ammo[i]=W[i][4];resv[i]=W[i][4]*5});
 const n=Math.max(2,Math.min(10,c.n));me=mkEnt(SV.name||'PLAYER',0,1,0);E.push(me);
 for(let i=1;i<n;i++)E.push(mkEnt(BN[(i+3)%BN.length],G.mode==='ffa'?i:i%2,0,i));
 hillM.visible=G.mode==='koth';siteM.visible=G.mode==='snd';
 G.tEnd=performance.now()+(G.mode==='koth'?300:240)*1000;
 $('hud').style.display='block';$('scr').style.display='none';$('k').textContent=0;$('d').textContent=0;$('acc').textContent='0%';
 cur=BC.AR[0];skin(cur);hudW();
 if(G.mode==='snd')startRound();else E.forEach(spawn);
 R.domElement.requestPointerLock();}
function startRound(){G.round++;G.phase='live';G.bomb='none';G.bt=35;G.rt=performance.now()+90000;P.prog=0;bombM.visible=false;
 ammo.forEach((_,i)=>{ammo[i]=W[i][4];resv[i]=W[i][4]*5});E.forEach(spawn);hudW();msg('라운드 '+G.round+' 시작',1500);}
function endRound(w,t){if(G.phase!=='live')return;G.rounds[w]++;G.phase='between';G.pt=performance.now()+4000;msg(t+(w===0?' · 공격팀 승리':' · 수비팀 승리'),3500);if(G.rounds[w]>=3)setTimeout(()=>endGame(w),3500);}
function endGame(win){if(!G||G.over)return;G.over=1;const dur=(performance.now()-G.t0)/1000;
 const res=win==='draw'?'draw':(G.mode==='ffa'?(win===me?'win':'lose'):(win===me.team?'win':'lose'));
 SV.kills+=me.kills;SV.deaths+=me.deaths;SV.games++;SV.time+=dur;if(res==='win')SV.wins++;save();
 const k=me.kills,d=me.deaths;document.exitPointerLock();$('hud').style.display='none';$('ov').style.display='none';show('result',{res,k,d,dur});}
function tickMode(dt,now){
 if(G.mode==='snd'){
  if(G.phase==='between'){if(now>G.pt&&!G.over&&G.rounds[0]<3&&G.rounds[1]<3)startRound();return;}
  const att=E.filter(e=>e.team===0&&e.alive),def=E.filter(e=>e.team===1&&e.alive);
  let plant=0;att.forEach(e=>{if(e.pos.distanceTo(SITE)<4)e.stay+=dt;else e.stay=0;if(!e.isP&&e.stay>3)plant=1;});
  const near=me.alive&&me.pos.distanceTo(SITE)<(G.bomb==='planted'?3:4);
  if(G.bomb==='none'){if(near&&me.team===0&&K.KeyE){P.prog+=dt;if(P.prog>=3)plant=1;}else P.prog=0;
   if(plant){G.bomb='planted';G.bt=35;bombM.visible=true;P.prog=0;msg('폭탄 설치 완료!',1500);}}
  else if(G.bomb==='planted'){G.bt-=dt;let df=0;def.forEach(e=>{if(e.pos.distanceTo(SITE)<2.5)e.stay+=dt;else e.stay=0;if(!e.isP&&e.stay>4)df=1;});
   if(near&&me.team===1&&K.KeyE){P.prog+=dt;if(P.prog>=4)df=1;}else P.prog=0;
   bombM.scale.setScalar(1+.2*Math.sin(now*.02));
   if(df){G.bomb='defused';bombM.visible=false;endRound(1,'폭탄 해체');return;}
   if(G.bt<=0){G.bomb='exploded';bombM.visible=false;endRound(0,'폭탄 폭발');return;}}
  if(G.bomb!=='planted'&&att.length===0)endRound(1,'공격팀 전멸');
  else if(!def.length)endRound(0,'수비팀 전멸');
  else if(G.bomb==='none'&&now>G.rt)endRound(1,'시간 종료');
  $('obj').textContent=G.bomb==='planted'?`폭탄 폭발까지 ${Math.ceil(G.bt)}초 ${me.team===1?'— 노란 원에서 E 길게(해체)':''}`:(me.team===0?'노란 원 안에서 E를 길게 눌러 폭탄 설치':'설치를 막아라')+(P.prog>0?` ${Math.round(P.prog/(G.bomb==='planted'?4:3)*100)}%`:'');
  return;}
 for(const e of E){if(!e.alive&&e.respawnAt&&now>e.respawnAt&&!G.over){e.respawnAt=0;spawn(e);}}
 if(G.mode==='koth'){const c=[0,0];E.forEach(e=>{if(e.alive&&Math.hypot(e.pos.x,e.pos.z)<7)c[e.team]++;});
  if(c[0]&&!c[1]){G.hill=0;G.score[0]+=dt;}else if(c[1]&&!c[0]){G.hill=1;G.score[1]+=dt;}
  hillM.material.color.setHex(c[0]&&c[1]?0xffd24a:G.hill===0?0x2f7bff:G.hill===1?0xe0402a:0xaaaaaa);
  $('obj').textContent=c[0]&&c[1]?'점령 경쟁 중!':(G.hill>=0?'':'중앙 언덕을 점령하라');
  if(G.score[0]>=100||G.score[1]>=100)endGame(G.score[0]>G.score[1]?0:1);}
 if(G.mode==='tdm'&&(G.score[0]>=30||G.score[1]>=30))endGame(G.score[0]>G.score[1]?0:1);
 if(G.mode==='ffa'){const t=[...E].sort((a,b)=>b.score-a.score||a.deaths-b.deaths)[0];if(t.score>=20)endGame(t);}
 if(now>G.tEnd){if(G.mode==='ffa'){endGame([...E].sort((a,b)=>b.score-a.score||a.deaths-b.deaths)[0]);}else endGame(G.score[0]===G.score[1]?'draw':G.score[0]>G.score[1]?0:1);}}
function hudScore(now){const t=G.mode==='snd'?fmt((G.rt-now)/1000):fmt((G.tEnd-now)/1000);let s;
 if(G.mode==='tdm')s=`팀 데스매치 · <span class=bl>파랑 ${G.score[0]}</span> : <span class=rd>${G.score[1]} 빨강</span> · ${t}`;
 else if(G.mode==='koth')s=`언덕 점령 · <span class=bl>파랑 ${G.score[0]|0}</span> : <span class=rd>${G.score[1]|0} 빨강</span> · ${t}`;
 else if(G.mode==='snd')s=`폭파/해체 · R${G.round} · <span class=bl>공격 ${G.rounds[0]}</span> : <span class=rd>${G.rounds[1]} 수비</span> · ${t}`;
 else{const top=[...E].sort((a,b)=>b.score-a.score)[0];s=`개인전 · 내 점수 ${me.score} · 1위 ${esc(top.name)} ${top.score} · ${t}`;}
 $('score').innerHTML=s;}
function board(){const l=[...E].sort((a,b)=>b.kills-a.kills||a.deaths-b.deaths);
 $('board').innerHTML='<table><tr><th>이름</th><th>팀</th><th>킬</th><th>데스</th></tr>'+l.map(e=>`<tr><td class="${G.mode==='ffa'?'':e.team?'rd':'bl'}">${esc(e.name)}${e.alive?'':' ✝'}</td><td>${G.mode==='ffa'?'-':e.team?'빨강':'파랑'}</td><td>${e.kills}</td><td>${e.deaths}</td></tr>`).join('')+'</table>';}

// ===== input =====
addEventListener('keydown',e=>{K[e.code]=1;if(['Tab','Space'].includes(e.code))e.preventDefault();if(!G||!lock)return;
 if(e.code==='KeyR')reloadW();if(e.code==='KeyQ')cyc(1);
 if(/^Digit[1-8]$/.test(e.code)){const c=CL[+e.code[5]-1];if(W[cur][1]===c)cyc(1);else sw(BC[c][0]);}});
addEventListener('keyup',e=>K[e.code]=0);
addEventListener('mousedown',e=>{if(!lock)return;if(e.button===0){fire=1;if(!W[cur][11])shoot();}if(e.button===2)aim=1;});
addEventListener('mouseup',e=>{if(e.button===0)fire=0;if(e.button===2)aim=0;});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('wheel',e=>{if(lock&&G)cyc(e.deltaY>0?1:-1);});
addEventListener('mousemove',e=>{if(!lock||!me||!me.alive)return;const s=.0022*SV.sens/(aim?W[cur][10]*.8:1);P.yaw-=e.movementX*s;P.pitch=Math.max(-1.5,Math.min(1.5,P.pitch-e.movementY*s));});
document.addEventListener('pointerlockchange',()=>{lock=document.pointerLockElement===R.domElement;fire=0;aim=0;if(G&&!G.over)$('ov').style.display=lock?'none':'flex';});
function resume(){R.domElement.requestPointerLock();}
function leave(){G=null;E=[];me=null;$('ov').style.display='none';$('hud').style.display='none';document.exitPointerLock();hillM.visible=siteM.visible=false;show('menu');}
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();});

// ===== screens =====
let RC=null,rooms=[];
function show(n,d){const s=$('scr');s.style.display='flex';let h='';
 if(n==='login'){h=`<h1>VANTOR STRIKE</h1><p>닉네임을 입력하세요 (이 브라우저에만 저장됩니다)</p><input id="nm" maxlength="12" value="${esc(SV.name)}" placeholder="닉네임"><br><button onclick="setName()">시작</button>`;}
 if(n==='menu'){if(G&&G.over){G=null;E=[];me=null;hillM.visible=siteM.visible=false;}h=`<h1>VANTOR STRIKE</h1><p>안녕하세요, <b>${esc(SV.name)}</b></p><button onclick="show('rooms')">게임 찾기</button><button class="g" onclick="show('profile')">프로필</button><button class="g" onclick="show('catalog')">무기 도감</button><button class="g" onclick="show('settings')">설정</button><button class="g" onclick="show('login')">닉네임 변경</button>`;}
 if(n==='rooms'){if(!rooms.length)rooms=['26반 연습방','점심시간 대전','야자 끝나고','우리반 최강자전','신규 환영방','밤샘 서바이벌'].map(t=>({name:t,mode:Object.keys(MODES)[Math.floor(Math.random()*4)],map:Object.keys(MAPS)[Math.floor(Math.random()*3)],n:2+Math.floor(Math.random()*8)}));
  h=`<h2>방 목록</h2><p class="tag">이 화면의 방은 연습용 시뮬레이션입니다 (봇과 대전)</p>`+rooms.map((r,i)=>`<div class="row"><span><b>${esc(r.name)}</b><br><span class="tag">${MODES[r.mode]} · ${MAPS[r.map]} · ${r.n}/10</span></span><button onclick="join(${i})">입장</button></div>`).join('')+
  `<h3>방 만들기</h3><input id="rn" maxlength="16" placeholder="방 이름" value="${esc(SV.name)}의 방"><br><select id="rm">${Object.entries(MODES).map(a=>`<option value="${a[0]}">${a[1]}</option>`).join('')}</select><select id="rp">${Object.entries(MAPS).map(a=>`<option value="${a[0]}">${a[1]}</option>`).join('')}</select><select id="rc">${[4,6,8,10].map(n=>`<option value="${n}" ${n===8?'selected':''}>${n}명</option>`).join('')}</select><br><button onclick="create()">만들기</button><button class="g" onclick="show('menu')">뒤로</button>`;}
 if(n==='wait'){const nm=[SV.name||'PLAYER'];for(let i=1;i<RC.n;i++)nm.push(BN[(i+3)%BN.length]);
  h=`<h2>${esc(RC.name)}</h2><p>${MODES[RC.mode]} · ${MAPS[RC.map]} · ${RC.n}/10명</p>`+nm.map((a,i)=>`<div class="row"><span class="${RC.mode==='ffa'?'':i%2?'rd':'bl'}">${esc(a)}${i?' (봇)':' (방장)'}</span><span class="tag">${RC.mode==='ffa'?'개인':i%2?'빨강':'파랑'}</span></div>`).join('')+`<br><button onclick="startGame(RC)">게임 시작</button><button class="g" onclick="show('rooms')">나가기</button>`;}
 if(n==='profile'){const kd=SV.deaths?(SV.kills/SV.deaths).toFixed(2):SV.kills,wr=SV.games?Math.round(SV.wins/SV.games*100):0;h=`<h2>${esc(SV.name)}</h2><table><tr><td>킬</td><td>${SV.kills}</td></tr><tr><td>데스</td><td>${SV.deaths}</td></tr><tr><td>K/D</td><td>${kd}</td></tr><tr><td>경기</td><td>${SV.games}</td></tr><tr><td>승률</td><td>${wr}%</td></tr><tr><td>플레이 시간</td><td>${Math.floor(SV.time/60)}분</td></tr></table><button class="g" onclick="show('menu')">뒤로</button>`;}
 if(n==='settings'){h=`<h2>설정</h2><div class="lb">감도<input type="range" min=".3" max="2.5" step=".1" value="${SV.sens}" oninput="SV.sens=+this.value"></div><div class="lb">시야각(FOV)<input type="range" min="60" max="110" step="1" value="${SV.fov}" oninput="SV.fov=+this.value"></div><div class="lb">볼륨<input type="range" min="0" max="1" step=".05" value="${SV.vol}" oninput="SV.vol=+this.value"></div><button onclick="save();show('menu')">저장</button>`;}
 if(n==='catalog'){h=`<h2>무기 도감 (50종)</h2><table><tr><th>이름</th><th>종류</th><th>피해</th><th>RPM</th><th>탄창</th><th>사거리</th></tr>${W.map(w=>`<tr><td>${w[0]}</td><td>${w[1]}</td><td>${w[2]}${w[12]>1?'×'+w[12]:''}</td><td>${w[3]}</td><td>${w[4]}</td><td>${w[6]}</td></tr>`).join('')}</table><button class="g" onclick="show('menu')">뒤로</button>`;}
 if(n==='result'){h=`<h2>${MODES[G?G.mode:'']||'결과'}</h2><div class="big ${d.res}">${d.res==='win'?'승리':d.res==='lose'?'패배':'무승부'}</div><p>킬 ${d.k} · 데스 ${d.d} · ${Math.floor(d.dur/60)}분 ${Math.floor(d.dur%60)}초</p><button onclick="show('menu')">메뉴로</button>`;}
 s.innerHTML=`<div class="card">${h}</div>`;}
function setName(){const v=$('nm').value.trim().slice(0,12);if(!v)return;SV.name=v;save();show('menu');}
function join(i){RC={...rooms[i]};show('wait');}
function create(){RC={name:$('rn').value.trim().slice(0,16)||'내 방',mode:$('rm').value,map:$('rp').value,n:Math.min(10,+$('rc').value)};show('wait');}

// ===== main loop =====
let last=performance.now();
function loop(){requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if(G&&me){
  if(lock&&!G.over){
   const w=W[cur];
   if(me.alive){const cr=K.KeyC||K.ControlLeft;P.eye+=((cr?1.1:1.7)-P.eye)*Math.min(1,dt*12);
    if(G.phase==='live'){const sprint=K.ShiftLeft&&K.KeyW&&!aim&&!cr;const sp=5.2*(sprint?1.6:1)*(cr?.5:1)*(aim?.6:1)*w[9];
     const f=(K.KeyW?1:0)-(K.KeyS?1:0),s=(K.KeyD?1:0)-(K.KeyA?1:0),l=Math.hypot(f,s)||1,sy=Math.sin(P.yaw),cy=Math.cos(P.yaw);
     P.p.x+=(-sy*f+cy*s)/l*sp*dt;P.p.z+=(-cy*f-sy*s)/l*sp*dt;
     if(K.Space&&P.ground){P.vy=6.5;P.ground=0;}P.vy-=18*dt;P.p.y+=P.vy*dt;if(P.p.y<=0){P.p.y=0;P.vy=0;P.ground=1;}
     push(P.p,.4,P.p.y);if(fire&&w[11])shoot();}
    if(rel&&now>=rel)finRel();
    if(now-me.lastHit>5000&&me.hp<100)me.hp=Math.min(100,me.hp+15*dt);}
   else P.eye+=(.4-P.eye)*Math.min(1,dt*6);
   P.rk*=Math.exp(-6*dt);kick*=Math.exp(-14*dt);
   if(G.phase==='live')for(const e of E)if(!e.isP&&e.alive)botStep(e,dt,now);
   tickMode(dt,now);}
  if(G&&!G.over){hudScore(now);$('hpb').style.width=Math.max(0,me.hp)+'%';$('hpb').style.background=me.hp>35?'#3ddc84':'#e0402a';
   $('board').style.display=K.Tab?'block':'none';if(K.Tab&&now-bt>250){bt=now;board();}renderFeed(now);
   if(G.mode!=='snd'&&G.mode!=='koth')$('obj').textContent='';
   if(!me.alive&&G.mode==='snd')$('obj').textContent='다음 라운드까지 대기';
   if(!me.alive&&me.respawnAt)$('obj').textContent=`부활까지 ${Math.max(0,Math.ceil((me.respawnAt-now)/1000))}초`;}
  for(const e of E)if(!e.isP){e.mesh.position.copy(e.pos);e.mesh.rotation.y=e.yaw;}
  aimT+=((aim?1:0)-aimT)*Math.min(1,dt*12);const z=1+(W[cur][10]-1)*aimT,fv=SV.fov/z;if(Math.abs(cam.fov-fv)>.05){cam.fov=fv;cam.updateProjectionMatrix();}
  cam.position.set(P.p.x,P.p.y+P.eye,P.p.z);cam.rotation.set(P.pitch+P.rk,P.yaw,me.alive?0:.6,'YXZ');
  const bob=lock&&P.ground&&(K.KeyW||K.KeyA||K.KeyS||K.KeyD)?Math.sin(now*.01)*.008:0;
  gun.position.set(.22*(1-aimT),-.2+aimT*.04+bob,-.45+kick);gun.visible=me.alive&&!(aimT>.9&&W[cur][1]==='SR');gun.rotation.x=kick*.8;
  const sc=document.querySelectorAll('.c'),gap=(aim?.3:1)*(K.KeyW||K.KeyA||K.KeyD||K.KeyS?1.6:1)*W[cur][8]*6;sc[0].style.top=-8-gap+'px';sc[1].style.top=gap+'px';sc[2].style.left=-8-gap+'px';sc[3].style.left=gap+'px';}
 else{const t=now*.0002;cam.position.set(Math.cos(t)*38,16,Math.sin(t)*38);cam.lookAt(0,0,0);gun.visible=false;if(Math.abs(cam.fov-70)>.1){cam.fov=70;cam.updateProjectionMatrix();}}
 for(let i=tr.length-1;i>=0;i--){const a=(now-tr[i].t)/90;if(a>=1){S.remove(tr[i].l);tr.splice(i,1);}else tr[i].l.material.opacity=1-a;}
 R.render(S,cam);}
skin(cur);hudW();show(SV.name?'menu':'login');loop();
