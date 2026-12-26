// Realistic 3D sundae cup (three.js)
const Cup = (() => {
const T = THREE; T.ColorManagement.legacyMode = false;
const cv = document.getElementById('cup');
const R = new T.WebGLRenderer({canvas:cv, antialias:true, alpha:true, preserveDrawingBuffer:true});
R.setPixelRatio(Math.min(devicePixelRatio,2)); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(30,1,.1,50), root = new T.Group(), food = new T.Group();
cam.position.set(0,2,9.2); cam.lookAt(0,-.15,0); scene.add(root); root.add(food);
const room = new T.Scene(); room.background = new T.Color('#5a3a35');
[[-5,3,3,3,7,'#fff1dc'],[5,2,1,2,6,'#ffd9b0'],[0,6,0,7,3,'#ffffff'],[2,1,-6,8,2,'#ffc890']].forEach(([x,y,z,w,h,c])=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m)});
scene.environment = new T.PMREMGenerator(R).fromScene(room,.04).texture;
const sun = new T.DirectionalLight('#fff0dd',1.1); sun.position.set(-3,5,4); scene.add(sun, new T.HemisphereLight('#fff6ee','#4a2030',.35));
const hash=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
function noise(x,y,z){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j),w=f(z-k),L=(a,b,t)=>a+(b-a)*t,h=(a,b,c)=>hash(i+a,j+b,k+c);
return L(L(L(h(0,0,0),h(1,0,0),u),L(h(0,1,0),h(1,1,0),u),v),L(L(h(0,0,1),h(1,0,1),u),L(h(0,1,1),h(1,1,1),u),v),w)*2-1}
const tex=(draw,s=256)=>{const c=document.createElement('canvas');c.width=c.height=s;draw(c.getContext('2d'),s);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
const grain=tex((g,s)=>{for(let i=0;i<9000;i++){const v=hash(i,1,2)*255|0;g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.arc(hash(i,3,4)*s,hash(i,5,6)*s,hash(i,7,8)*2,0,7);g.fill()}});
function scoopGeo(f,seed){const g=new T.SphereGeometry(.8,150,110),p=g.attributes.position,col=[],base=new T.Color(f[0]),mix=new T.Color(f[1]),v=new T.Vector3();
for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).divideScalar(.8);const {x,y,z}=v,a=x+seed,n=noise(a*2.4,y*3.2,z*2.4),m=noise(a*7,y*9,z*7);
let r=1+.09*n+.035*m-.05*Math.abs(noise(a*4,y*11,z*4)),yy=y;
if(y<-.3){const k=Math.min(1,(-.3-y)*3);r+=k*(.1+.16*noise(a*6,y*3,z*6))*(y>-.75?1:.4);yy=-.3+(y+.3)*.55}
p.setXYZ(i,x*r*.8,yy*r*.8,z*r*.8);
let t=0;if(f[2]==='chip')t=noise(a*9,y*9,z*9)>.42?1:0;if(f[2]==='swirl')t=Math.max(0,Math.min(1,(Math.sin(y*5+noise(a*2,y*2,z*2)*6)-.55)*4));
const c=base.clone().lerp(mix,t).multiplyScalar(1+m*.05);col.push(c.r,c.g,c.b)}
g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return g}
const scoopMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.58,bumpMap:grain,bumpScale:.018,envMapIntensity:.55});
// glass: faint tint plus an additive layer that carries only the reflections
const pts=[[0,-2.25],[.95,-2.24],[.9,-2.16],[.2,-2.05],[.13,-1.7],[.2,-1.38],[.14,-1.25],[.6,-1.05],[1.2,-.65],[1.48,-.05],[1.66,.35]].map(a=>new T.Vector2(...a));
const glassGeo=new T.LatheGeometry(pts,96);
root.add(new T.Mesh(glassGeo,new T.MeshStandardMaterial({color:'#ffeef2',transparent:true,opacity:.1,roughness:.05,side:2,depthWrite:false})));
root.add(new T.Mesh(glassGeo,new T.MeshStandardMaterial({color:'#000',roughness:.03,transparent:true,blending:T.AdditiveBlending,envMapIntensity:.75,depthWrite:false})));
const rim=new T.Mesh(new T.TorusGeometry(1.66,.028,12,128),new T.MeshStandardMaterial({color:'#fff',metalness:1,roughness:.08,transparent:true,opacity:.75}));rim.rotation.x=Math.PI/2;rim.position.y=.35;root.add(rim);
const POS=[[-.66,-.02,.05],[.66,-.02,-.05],[0,.9,0]];
const std=(c,r=.5,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,side:2,...o});
const fruit=(rimC,mid,core)=>std('#fff',.35,{map:tex((g,s)=>{const h=s/2;[[h,rimC],[h*.82,mid],[h*.3,core]].forEach(([r,c])=>{g.fillStyle=c;g.beginPath();g.arc(h,h,r,0,7);g.fill()});g.strokeStyle=core;g.lineWidth=4;for(let i=0;i<9;i++){g.beginPath();g.moveTo(h,h);g.lineTo(h+Math.cos(i*.7)*h*.7,h+Math.sin(i*.7)*h*.7);g.stroke()}})});
const cyl=(r,h)=>new T.CylinderGeometry(r,r,h,24);
const TOP={
'Sprinkles':[60,cyl(.016,.12),['#ff4d8d','#4cc9f0','#ffd23f','#7bd66f','#fff'].map(c=>std(c,.3))],
'Baobab dust':[500,new T.IcosahedronGeometry(.012,0),[std('#f3e3bd',.9)]],
'Honeycomb shards':[18,new T.IcosahedronGeometry(.085,0),[std('#e8a21c',.2,{flatShading:true})]],
'Roasted peanuts':[28,new T.SphereGeometry(.06,12,8).scale(1.4,.85,1),[std('#b97a3d',.55),std('#d29a5b',.55)]],
'Rose petals':[14,new T.SphereGeometry(.13,16,8,0,2,.9,1.1).translate(0,-.12,0),[std('#c2245f',.7),std('#e75a8c',.7)]],
'Biscoff crumb':[55,new T.DodecahedronGeometry(.038,0),[std('#a85f24',.8),std('#c77f3a',.8)]],
'Strawberries':[9,cyl(.15,.045),[std('#c4122f',.35),fruit('#b50f28','#f0566a','#ffe3df')]],
'Banana':[9,cyl(.14,.06),[std('#f4dc8a'),fruit('#f1d98a','#fff0bd','#d9b25c')]]};
const SAUCE={'Chocolate':'#2b1006','Strawberry':'#9e0620','Marula caramel':'#c36a07','Dovi drizzle':'#8a4f1c'};
let anims=[],top,topGeo;
const animate=(dur,fn)=>anims.push({t:performance.now(),dur,fn});
function drop(o,delay=0,h=3){const y=o.position.y;o.visible=false;animate(700+delay,k=>{const q=Math.max(0,(k*(700+delay)-delay)/700);o.visible=q>0;o.position.y=y+h*(q<.75?1-(q/.75)**2:-Math.sin((q-.75)*4*Math.PI)*.025)})}
function surface(i){const d=new T.Vector3(hash(i,2,9)*2-1,0,hash(i,4,7)*2-1).multiplyScalar(.85);d.y=Math.sqrt(Math.max(.15,1-d.x*d.x-d.z*d.z));return d.normalize()}
function set(S,fresh){food.clear();anims=[];const n=S.scoops.length;if(!n)return;
S.scoops.forEach((f,i)=>{const m=new T.Mesh(scoopGeo(f,i*7.3+1),scoopMat);m.position.set(...(n===1?[0,0,0]:POS[i]));food.add(m);top=m;topGeo=m.geometry;if(fresh==='scoop'&&i===n-1)drop(m)});
const base=top.position,cream=S.cream;
if(S.sauce){const g=topGeo.clone().scale(1.03,1.03,1.03),p=g.attributes.position,all=Array.from(topGeo.index.array);
const pour=k=>{const keep=[];for(let i=0;i<all.length;i+=3){const j=all[i],x=p.getX(j),y=p.getY(j),a=Math.atan2(p.getZ(j),x),drip=Math.max(0,Math.sin(a*7+Math.sin(a*3)*2))**6*.55+.07*Math.sin(a*13);if(y>.62-k*(.34+drip))keep.push(all[i],all[i+1],all[i+2])}g.setIndex(keep)};
pour(1);if(fresh==='sauce')animate(1400,pour);
const m=new T.Mesh(g,new T.MeshPhysicalMaterial({color:SAUCE[S.sauce],roughness:.1,clearcoat:1,side:2}));m.position.copy(base);food.add(m)}
if(cream){const g=new T.CylinderGeometry(1,1,1,96,60,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const h=p.getY(i)+.5,a=Math.atan2(p.getZ(i),p.getX(i))+h*5,r=.5*(1-h)**.7*(1+.2*Math.sin(a*8))*(1+.12*Math.sin(h*19));p.setXYZ(i,Math.cos(a)*r+Math.sin(h*4)*.08*h,h*.75,Math.sin(a)*r)}g.computeVertexNormals();
const m=new T.Mesh(g,std('#fffaf0',.45,{bumpMap:grain,bumpScale:.006}));m.position.set(base.x,base.y+.62,base.z);food.add(m);if(fresh==='cream')drop(m,0,1.5)}
S.tops.forEach((name,k)=>{const [count,geo,mats]=TOP[name];for(let i=0;i<count;i++){const d=surface(i+k*97+1),h=Math.max(0,d.y),m=new T.Mesh(geo,geo.type==='CylinderGeometry'&&mats.length===2&&mats[1].map?[mats[0],mats[1],mats[1]]:mats[i%mats.length]);
const rad=cream?.56*Math.hypot(d.x,d.z):0;
if(cream&&i%2){const q=hash(i,k,3),a=i*2.4,r=.5*(1-q)**.7+.03;m.position.set(base.x+Math.cos(a)*r,base.y+.62+q*.75,base.z+Math.sin(a)*r)}else m.position.copy(base).addScaledVector(d,.86);
m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);m.rotateY(hash(i,k,1)*6);if(name==='Sprinkles')m.rotateZ(1.57);food.add(m);if(fresh===name)drop(m,i*(600/count),2)}})}
let spin=0,drag=null;
cv.onpointerdown=e=>drag=e.clientX;addEventListener('pointerup',()=>drag=null);addEventListener('pointermove',e=>{if(drag!==null){spin+=(e.clientX-drag)*.01;drag=e.clientX}});
(function loop(now){const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.floor(w*R.getPixelRatio())){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
anims=anims.filter(a=>{const k=Math.min(1,Math.max(0,(now-a.t)/a.dur));a.fn(k);return k<1});root.rotation.y=spin+Math.sin(now/4000)*.25;R.render(scene,cam);requestAnimationFrame(loop)})(performance.now());
function shot(){R.render(scene,cam);const c=document.createElement('canvas');c.width=c.height=240;const g=c.getContext('2d'),s=Math.min(cv.width,cv.height);g.fillStyle='#4a1a2a';g.fillRect(0,0,240,240);g.drawImage(cv,(cv.width-s)/2,(cv.height-s)/2,s,s,0,0,240,240);return c.toDataURL('image/jpeg',.8)}
return {set,shot,done:()=>anims.forEach(a=>a.fn(1))};
})();
