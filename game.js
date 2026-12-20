// name,class,dmg,rpm,mag,reload,range,recoil,spread,speed,zoom,auto,pellets
const W=[
['VX-1 Carbine','AR',26,600,30,2.2,70,.9,.8,.95,1.3,1,1],['VX-2 Raptor','AR',22,720,30,2.3,60,1.1,1,.97,1.3,1,1],
['Hammer M4','AR',30,520,30,2.4,75,1.2,.7,.93,1.4,1,1],['Stormline','AR',20,800,35,2.5,55,1.3,1.2,.96,1.3,1,1],['Aegis-7','AR',34,450,25,2.4,80,1.4,.6,.9,1.5,1,1],
['Wasp','SMG',17,900,30,1.8,35,.6,1.4,1.05,1.2,1,1],['Needle','SMG',15,1000,32,1.9,30,.7,1.6,1.06,1.2,1,1],['Hornet','SMG',19,780,25,1.7,38,.65,1.3,1.04,1.2,1,1],['Mako','SMG',21,700,40,2.1,40,.8,1.2,1.02,1.2,1,1],
['Breaker 12','SG',11,70,6,3,18,2.2,4,.98,1.1,0,8],['Scatter-X','SG',9,240,8,3.2,15,1.8,4.5,1,1.1,1,8],['Boomstick','SG',20,50,2,2.4,20,3,3.5,.97,1.1,0,6],
['Longeye','SR',110,45,5,3,200,4,.1,.85,4,0,1],['Specter-50','SR',130,35,4,3.4,220,5,.1,.82,5,0,1],['Whisper','SR',95,60,6,2.8,180,3.5,.1,.88,3.5,0,1],
['Marksman-9','DMR',48,240,15,2.4,110,1.8,.4,.92,2.2,0,1],['Judge DMR','DMR',55,200,12,2.6,120,2.1,.35,.9,2.5,0,1],['Falcon','DMR',42,300,20,2.3,100,1.6,.5,.93,2,0,1],
['Titan LMG','LMG',28,650,80,5,70,1.5,1.3,.8,1.4,1,1],['Reaper-100','LMG',24,750,100,5.5,65,1.4,1.5,.78,1.4,1,1],
['Pulse-9','PST',28,400,12,1.4,40,.9,1,1.08,1.2,0,1],['Magnum R','PST',60,120,6,2,60,2.4,.8,1.05,1.3,0,1],['Viper','PST',20,520,15,1.5,30,.7,1.2,1.08,1.2,0,1],
['Arc Thrower','SPC',14,1000,100,3.5,25,.4,1.4,.95,1.1,1,1],['Rail Pistol','SPC',90,60,6,2.6,150,2.8,.2,.97,2,0,1]];
const CL=['AR','SMG','SG','SR','DMR','LMG','PST','SPC'];
const $=id=>document.getElementById(id);
const R=new THREE.WebGLRenderer({antialias:true});R.setSize(innerWidth,innerHeight);R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;document.body.prepend(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0x9fb4c8);S.fog=new THREE.Fog(0x9fb4c8,30,120);
const cam=new THREE.PerspectiveCamera(75,innerWidth/innerHeight,.05,300);S.add(cam);
S.add(new THREE.HemisphereLight(0xffffff,0x445566,.9));
const sun=new THREE.DirectionalLight(0xfff2dd,.9);sun.position.set(30,50,20);sun.castShadow=true;sun.shadow.camera.left=-50;sun.shadow.camera.right=50;sun.shadow.camera.top=50;sun.shadow.camera.bottom=-50;sun.shadow.mapSize.set(1024,1024);S.add(sun);
const A=45;const floor=new THREE.Mesh(new THREE.PlaneGeometry(A*2,A*2),new THREE.MeshLambertMaterial({color:0x56606b}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
S.add(new THREE.GridHelper(A*2,45,0x2c333b,0x3a424b));
const solid=[floor],boxes=[];
function box(x,z,w,d,h,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;S.add(m);solid.push(m);boxes.push({x,z,w,d,h});}
[[-45,0,1,90],[45,0,1,90],[0,-45,90,1],[0,45,90,1]].forEach(a=>box(a[0],a[1],a[2],a[3],6,0x2b3038));
for(let i=0;i<22;i++){const x=(Math.random()-.5)*74,z=(Math.random()-.5)*74;if(Math.hypot(x,z)<7)continue;box(x,z,1.5+Math.random()*4,1.5+Math.random()*4,1+Math.random()*2.5,[0x7a6a55,0x5a6e7a,0x6b5a5a][i%3]);}
// bots
const bots=[],botMeshes=[];
function mkBot(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.8,1.2,.45),new THREE.MeshLambertMaterial({color:0xd24a2a}));b.position.y=.95;const h=new THREE.Mesh(new THREE.SphereGeometry(.22,12,12),new THREE.MeshLambertMaterial({color:0xf0c8a0}));h.position.y=1.8;
const l=new THREE.Mesh(new THREE.BoxGeometry(.6,.4,.4),new THREE.MeshLambertMaterial({color:0x333a44}));l.position.y=.2;[b,h,l].forEach(m=>{m.castShadow=true;g.add(m)});
const bot={g,hp:100,dead:0,a:Math.random()*6.28,t:0};b.userData={bot};h.userData={bot,head:1};l.userData={bot};botMeshes.push(b,h,l);S.add(g);bots.push(bot);spawn(bot);}
function spawn(b){let x,z,ok;do{x=(Math.random()-.5)*80;z=(Math.random()-.5)*80;ok=Math.hypot(x,z)>10&&!boxes.some(o=>Math.abs(x-o.x)<o.w/2+1&&Math.abs(z-o.z)<o.d/2+1)}while(!ok);b.g.position.set(x,0,z);b.hp=100;b.dead=0;b.g.visible=true;}
for(let i=0;i<10;i++)mkBot();
// viewmodel
const gun=new THREE.Group();const gm=new THREE.MeshLambertMaterial({color:0x20252d});
const gb=new THREE.Mesh(new THREE.BoxGeometry(.08,.1,.5),gm),gs=new THREE.Mesh(new THREE.BoxGeometry(.05,.06,.3),new THREE.MeshLambertMaterial({color:0x111}));gs.position.set(0,.02,-.3);gun.add(gb,gs);
const fl=new THREE.PointLight(0xffaa44,0,8);fl.position.set(0,0,-.6);gun.add(fl);cam.add(gun);
const P={p:new THREE.Vector3(0,0,15),vy:0,yaw:0,pitch:0,rk:0,hp:100,eye:1.7,ground:1};
const K={};let lock=0,aim=0,fire=0,cur=0,nextShot=0,rel=0,shots=0,hits=0,kills=0,kick=0,aimT=0,fov=75;
const ammo=W.map(w=>w[4]),resv=W.map(w=>w[4]*5);
function hudW(){const w=W[cur];$('wep').innerHTML=`<b>${w[0]}</b> [${w[1]}] #${cur+1}/25<br><small>피해 ${w[2]}${w[12]>1?'×'+w[12]:''} · ${w[3]}RPM · 사거리 ${w[6]}m · 반동 ${w[7]} · ${w[11]?'자동':'단발'}</small>`;hudA();}
function hudA(){$('ammo').innerHTML=`<b>${ammo[cur]}</b> <small>/ ${resv[cur]}</small>${rel?'<br><small>재장전...</small>':''}`;}
function msg(t){$('msg').textContent=t;clearTimeout(msg.t);msg.t=setTimeout(()=>$('msg').textContent='',900);}
function sw(i){cur=(i+25)%25;rel=0;nextShot=performance.now()+250;hudW();}
// audio
let ac;function snd(w,reload){if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,c=w[1];
const big={SR:.5,SG:.35,LMG:.25,DMR:.3,AR:.18,PST:.15,SMG:.1,SPC:.2}[c];const d=reload?.12:big;const n=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=n.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,reload?3:2);
const s=ac.createBufferSource();s.buffer=n;const f=ac.createBiquadFilter();f.type=reload?'highpass':'lowpass';f.frequency.value=reload?2500:{SR:900,SG:1200,LMG:1800,DMR:1500,AR:2200,PST:2600,SMG:3000,SPC:4500}[c];const g=ac.createGain();g.gain.value=reload?.25:.5;s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t);}
// tracers
const tr=[];function tracer(a,b){const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),new THREE.LineBasicMaterial({color:0xffdd88,transparent:true}));S.add(l);tr.push({l,t:performance.now()});}
const rc=new THREE.Raycaster();
function shoot(){const w=W[cur];const now=performance.now();if(rel||now<nextShot)return;if(ammo[cur]<=0){reloadW();return;}
nextShot=now+60000/w[3];ammo[cur]--;shots++;
const moving=(K.KeyW||K.KeyA||K.KeyS||K.KeyD)?1.5:1;const crouch=P.eye<1.4?.7:1;const sp=w[8]*.012*(aim?(w[1]=='SR'?.02:.35):1)*moving*crouch*(P.ground?1:2.5);
let hit=0;const o=new THREE.Vector3();cam.getWorldPosition(o);const muz=new THREE.Vector3(.1,-.08,-.7).applyMatrix4(cam.matrixWorld);
for(let i=0;i<w[12];i++){const d=new THREE.Vector3((Math.random()-.5)*2*sp,(Math.random()-.5)*2*sp,-1).normalize().applyQuaternion(cam.quaternion);
rc.set(o,d);rc.far=w[6]*2;const hs=rc.intersectObjects(botMeshes.concat(solid.slice(1)),false).filter(x=>!x.object.userData.bot||!x.object.userData.bot.dead);const h=hs[0];
const end=h?h.point:o.clone().add(d.multiplyScalar(60));if(i<3||w[12]==1)tracer(muz,end);
if(h&&h.object.userData.bot){const u=h.object.userData,dist=h.distance;let dm=w[2]*(dist>w[6]?Math.max(.4,1-(dist-w[6])/w[6]):1)*(u.head?2:1);u.bot.hp-=dm;hit=1;
if(u.bot.hp<=0&&!u.bot.dead){u.bot.dead=performance.now();u.bot.g.visible=false;kills++;$('k').textContent=kills;msg(u.head?'헤드샷 킬!':'킬');}}}
if(hit){hits++;$('hit').style.opacity=1;setTimeout(()=>$('hit').style.opacity=0,120);}
$('acc').textContent=Math.round(hits/shots*100)+'%';
const k=w[7]*.012*(aim?.7:1)*(P.eye<1.4?.8:1);P.pitch+=k*.5;P.rk+=k*.5;P.yaw+=(Math.random()-.5)*k*.6;kick=Math.min(.12,kick+.02+w[7]*.012);fl.intensity=3;setTimeout(()=>fl.intensity=0,45);snd(w);hudA();
if(ammo[cur]<=0&&resv[cur]>0)setTimeout(reloadW,200);}
function reloadW(){const w=W[cur];if(rel||ammo[cur]>=w[4]||resv[cur]<=0)return;rel=performance.now()+w[5]*1000;snd(w,1);hudA();}
function finRel(){const w=W[cur],n=Math.min(w[4]-ammo[cur],resv[cur]);ammo[cur]+=n;resv[cur]-=n;rel=0;hudA();}
// input
addEventListener('keydown',e=>{K[e.code]=1;if(e.code=='KeyR')reloadW();if(e.code=='KeyE')sw(cur+1);if(e.code=='KeyQ')sw(cur-1);if(/Digit[1-8]/.test(e.code)){const c=CL[+e.code[5]-1];sw(W.findIndex(w=>w[1]==c));}if(e.code=='Space')e.preventDefault();});
addEventListener('keyup',e=>K[e.code]=0);
addEventListener('mousedown',e=>{if(!lock)return;if(e.button==0){fire=1;if(!W[cur][11])shoot();}if(e.button==2)aim=1;});
addEventListener('mouseup',e=>{if(e.button==0)fire=0;if(e.button==2)aim=0;});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('wheel',e=>{if(lock)sw(cur+(e.deltaY>0?1:-1));});
addEventListener('mousemove',e=>{if(!lock)return;const s=.0022/(aim?W[cur][10]*.8:1);P.yaw-=e.movementX*s;P.pitch=Math.max(-1.5,Math.min(1.5,P.pitch-e.movementY*s));});
$('ov').onclick=()=>R.domElement.requestPointerLock();
document.addEventListener('pointerlockchange',()=>{lock=document.pointerLockElement===R.domElement;$('ov').style.display=lock?'none':'flex';fire=0;aim=0;});
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();});
// loop
let last=performance.now();const hitBoxR=.4;
function loop(){requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
if(lock){const w=W[cur];const cr=K.KeyC||K.ControlLeft;P.eye+=((cr?1.1:1.7)-P.eye)*Math.min(1,dt*12);
const sprint=K.ShiftLeft&&K.KeyW&&!aim&&!cr;const sp=5.2*(sprint?1.6:1)*(cr?.5:1)*(aim?.6:1)*w[9];
const f=(K.KeyW?1:0)-(K.KeyS?1:0),s=(K.KeyD?1:0)-(K.KeyA?1:0);const l=Math.hypot(f,s)||1;
const sy=Math.sin(P.yaw),cy=Math.cos(P.yaw);P.p.x+=(-sy*f+cy*s)/l*sp*dt;P.p.z+=(-cy*f-sy*s)/l*sp*dt;
if(K.Space&&P.ground){P.vy=6.5;P.ground=0;}P.vy-=18*dt;P.p.y+=P.vy*dt;if(P.p.y<=0){P.p.y=0;P.vy=0;P.ground=1;}
for(const b of boxes){if(P.p.y>=b.h-.1)continue;const dx=P.p.x-b.x,dz=P.p.z-b.z,ox=b.w/2+.4-Math.abs(dx),oz=b.d/2+.4-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)P.p.x+=Math.sign(dx)*ox;else P.p.z+=Math.sign(dz)*oz;}}
P.p.x=Math.max(-A+1,Math.min(A-1,P.p.x));P.p.z=Math.max(-A+1,Math.min(A-1,P.p.z));
if(fire&&w[11])shoot();if(rel&&now>=rel)finRel();
P.rk*=Math.exp(-6*dt);kick*=Math.exp(-14*dt);}
aimT+=((aim?1:0)-aimT)*Math.min(1,dt*12);const z=1+(W[cur][10]-1)*aimT;fov=75/z;if(Math.abs(cam.fov-fov)>.05){cam.fov=fov;cam.updateProjectionMatrix();}
cam.position.set(P.p.x,P.p.y+P.eye,P.p.z);cam.rotation.set(P.pitch+P.rk,P.yaw,0,'YXZ');
const bob=lock&&P.ground&&(K.KeyW||K.KeyA||K.KeyS||K.KeyD)?Math.sin(now*.01)*.008:0;
gun.position.set(.22*(1-aimT)+.0*aimT,-.2+(aimT*.04)+bob,-.45+kick);gun.visible=!(aimT>.9&&W[cur][1]=='SR');gun.rotation.x=kick*.8;
const sc=document.querySelectorAll('.c');const gap=(aim?.3:1)*(K.KeyW||K.KeyA||K.KeyD||K.KeyS?1.6:1)*W[cur][8]*6;sc[0].style.top=-8-gap+'px';sc[1].style.top=gap+'px';sc[2].style.left=-8-gap+'px';sc[3].style.left=gap+'px';
for(const b of bots){if(b.dead){if(now-b.dead>3000)spawn(b);continue;}b.t-=dt;if(b.t<0){b.a+=(Math.random()-.5)*2;b.t=1+Math.random()*2;}
const nx=b.g.position.x+Math.sin(b.a)*1.5*dt,nz=b.g.position.z+Math.cos(b.a)*1.5*dt;if(Math.abs(nx)<A-2&&Math.abs(nz)<A-2&&!boxes.some(o=>Math.abs(nx-o.x)<o.w/2+.5&&Math.abs(nz-o.z)<o.d/2+.5)){b.g.position.x=nx;b.g.position.z=nz;b.g.rotation.y=b.a;}else b.a+=Math.PI*.7;}
for(let i=tr.length-1;i>=0;i--){const a=(now-tr[i].t)/90;if(a>=1){S.remove(tr[i].l);tr.splice(i,1);}else tr[i].l.material.opacity=1-a;}
R.render(S,cam);}
hudW();loop();
