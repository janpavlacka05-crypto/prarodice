'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const klid=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nah=n=>Math.random()*n;
const michej=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(nah(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ============ POPISKY FOTEK: tady je můžete měnit ============ */
const FOTKY={
 r01:'Nejlepší místa v autobuse',r02:'Ve dveřích obrostlých zelení',r03:'Pauza ve stínu',r04:'Jeskyně u pobřeží',
 r05:'Na lodi s babičkou',r06:'Jako na Titaniku',r07:'Pod obrovskou olivou',r08:'Chvilka oddechu',r09:'Vítr ve vlasech',
 r10:'S dědou u zábradlí',r11:'Všichni u červené lodi',r12:'V přístavu',r13:'Na nábřeží',r14:'Kloboukový tým',
 r15:'Cestou mezi olivami',r16:'Na skále u moře',r17:'Trénink na motorku s dědou',r18:'Čtyři stopy v písku',r20:'Na letišti',
 b01:'Letíme!',b02:'Selfie s dědou',b03:'Co je to ve vodě?',b04:'Na skalách u moře',b05:'Procházka mezi stánky',
 b06:'Tohle auto by se dědovi líbilo',b07:'Piráti v hotelu',b08:'Hlavně vážně!',b09:'Večer ve městě',b10:'Noční lavička',
 b11:'Na zídce u moře',b12:'Objetí s babičkou',b13:'Měsíc na dlani',b14:'Tři hlavy nad sebou',b15:'Čtyři na zídce',
 v01:'Kutná Hora, chrám svaté Barbory',v02:'Kutná Hora, tajná porada',v03:'U potoka',v04:'Na lavičce v lese',v05:'V trávě'};
const MISTA={r:'Zakynthos jsme projezdili křížem krážem, od jednoho konce ostrova na druhý.',
 b:'Primorsko. Moře, písek a prázdniny, které jako by neměly konec.',
 v:'Hrady, lesy a potoky. Na výlet se nemuselo vždycky daleko.'};
/* ============================================================= */
const PORADI={r:['r12','r01','r05','r06','r03','r02','r07','r08','r04','r09','r10','r11','r13','r14','r16','r15','r17','r18','r20'],
 b:['b01','b02','b03','b04','b05','b06','b07','b08','b09','b10','b13','b11','b12','b14','b15'],v:['v01','v02','v03','v04','v05']};

/* nezlomitelné mezery za jednopísmennými předložkami */
const nbsp=t=>t.replace(/(^|[\s\u00a0(])([kvszouiaKVSZOUIA]) /g,'$1$2\u00a0');
{const w=document.createTreeWalker($('main'),NodeFilter.SHOW_TEXT);while(w.nextNode())w.currentNode.data=nbsp(w.currentNode.data)}

/* ---------- zvuk ---------- */
let ac,zvukOn=true;
const A=()=>{if(!zvukOn)return null;const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=ac||new C();if(ac.state==='suspended')ac.resume();return ac};
function ton(f,t,d,typ='sine',v=.2,f2){const c=A();if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type=typ;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.008);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.05)}
function sum(t,d,fr,v=.3,q=1){const c=A();if(!c)return;const n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fr;f.Q.value=q;g.gain.value=v;s.connect(f).connect(g).connect(c.destination);s.start(c.currentTime+t)}
const Z={
 kostel(){for(let i=0;i<4;i++)[[1,.22],[2,.1],[2.4,.09],[3,.05],[4.2,.03]].forEach(([m,v])=>ton(294*m,i*.8,2.6/m**.5,'sine',v))},
 auta(){for(let i=0;i<34;i++)sum(i*.08+nah(.02),.07,130+nah(90),.9,2)},
 silvestr(){for(let i=0;i<6;i++){ton(400,i*.45,.35,'sine',.05,1500);sum(i*.45+.35,.6,500,.7,.5)}},
 motorka(){for(let i=0;i<30;i++)ton(50+i*2.2,i*.07,.09,'sawtooth',.13)},
 deskovky(){[0,.12,.3,.42,.5].forEach(t=>sum(t,.04,2400,.8,3))},
 toasty(){sum(0,.05,1800,.8,3);ton(1200,.05,.5,'triangle',.18)},
 rajska(){for(let i=0;i<9;i++)ton(180+nah(160),i*.16,.12,'sine',.18,420+nah(200))},
 obchod(){for(let i=0;i<7;i++)sum(i*.09,.09,3500+nah(1500),.35,1)},
 disc(){sum(0,.9,900,.4,3);sum(.9,.7,600,.3,3)},
 ok(){ton(660,0,.18,'triangle',.18);ton(990,.12,.3,'triangle',.18)},
 ne(){ton(200,0,.2,'triangle',.18,150)},
 klik(){sum(0,.03,1800,.5,2)},
 vyhra(){[523,659,784,1047,784,1047].forEach((f,i)=>ton(f,i*.13,.4,'triangle',.18))},
 oci(){ton(500,0,.12,'sine',.14,900)}
};
const hraj=k=>{try{Z[k]()}catch(e){}};

/* ---------- srdíčka přes celou stránku ---------- */
const fx=$('#fx'),fc=fx.getContext('2d');let castice=[],bezi=false;
function srdicka(n=60,x=innerWidth/2,y=innerHeight*.7){
 if(klid)n=12;const top=$('dialog[open]');(top||document.body).appendChild(fx);
 const d=Math.min(devicePixelRatio||1,2);fx.width=innerWidth*d;fx.height=innerHeight*d;fc.setTransform(d,0,0,d,0,0);
 for(let i=0;i<n;i++){const u=-Math.PI/2+(nah(2)-1)*1.1,s=6+nah(13);castice.push({x,y,vx:Math.cos(u)*s,vy:Math.sin(u)*s,r:9+nah(17),a:nah(6),va:nah(.2)-.1,z:1,b:['#f4cf3a','#c8321f','#f6efe0','#4d9be6','#f28aa5'][i%5]})}
 if(!bezi){bezi=true;requestAnimationFrame(krok)}}
function krok(){fc.clearRect(0,0,innerWidth,innerHeight);castice=castice.filter(p=>p.z>0&&p.y<innerHeight+40);
 for(const p of castice){p.x+=p.vx;p.y+=p.vy;p.vy+=.22;p.vx*=.985;p.vy*=.985;p.a+=p.va;p.z-=.0055;fc.save();fc.globalAlpha=Math.min(1,p.z*2.5);fc.translate(p.x,p.y);fc.rotate(Math.sin(p.a)*.6);fc.scale(p.r/16,p.r/16);fc.fillStyle=p.b;fc.beginPath();fc.moveTo(0,14);fc.bezierCurveTo(-22,-2,-12,-18,0,-7);fc.bezierCurveTo(12,-18,22,-2,0,14);fc.fill();fc.restore()}
 if(castice.length)requestAnimationFrame(krok);else{bezi=false;fc.clearRect(0,0,innerWidth,innerHeight)}}

/* ---------- obálka ---------- */
{const h=$('.vystrizky'),pap=['#f28aa5','#c8321f','#f6efe0','#f4cf3a','#e85d75','#1f4f90','#fbd3dc'],ink=['#1b1a19','#fff3e0','#c8321f','#1b1a19','#fff','#f6efe0','#9c1f35'],pis=['Slab','Georgia,serif','Andika','"Courier New",monospace','Ruka'];let n=0;
 ['GENERACE','V','OBRAZECH'].forEach(s=>{const r=document.createElement('span');r.setAttribute('aria-hidden','true');[...s].forEach(c=>{const i=document.createElement('i'),k=(n*3+s.length)%7,a=((n*37)%15)-7;i.textContent=n%4===2&&c!=='V'?c.toLowerCase():c;i.style.cssText=`background:${pap[k]};color:${ink[k]};font-family:${pis[n%5]};font-weight:${n%5?700:400};rotate:${a}deg;translate:0 ${(n*29)%11-5}px;animation-delay:${n*55}ms;clip-path:polygon(${n%4}% 3%,${97-n%3}% ${n%5}%,100% ${96-n%4}%,${3+n%4}% 100%)`;r.append(i);n++});h.append(r)})}
function otevri(){if(!document.body.classList.contains('zavreno'))return;hraj('ok');document.body.classList.add('otevreno');document.body.classList.remove('zavreno');srdicka(40);setTimeout(()=>{$('#obalka').remove();pocitej()},klid?50:1350)}
$('#otevrit').onclick=otevri;

/* ---------- počítadla ---------- */
const fmt=n=>Math.round(n).toLocaleString('cs-CZ');
let spocitano=false;
function pocitej(){if(spocitano||klid)return;spocitano=true;$$('#pocitadla b').forEach((b,i)=>{const cil=+b.dataset.n,s=performance.now()+i*180,d=1700;(function f(t){const k=Math.max(0,Math.min(1,(t-s)/d));b.textContent=fmt(cil*(1-(1-k)**4));if(k<1)requestAnimationFrame(f)})(performance.now())})}

/* ---------- vy + my ---------- */
$('#plus').onclick=e=>{$('#soucet').classList.add('ano');hraj('vyhra');setTimeout(()=>{const r=$('#soucet').getBoundingClientRect();srdicka(50,r.left+r.width/2,r.top+r.height/2)},700);$('#soucetRada').textContent='Vy + my = všichni.'};

/* ---------- scéna ---------- */
const VZP={kostel:'Kostel, co bimbal.',auta:'Auta, co drkotala po kostkách pod oknem.',silvestr:'Silvestr na Štramberku, kdy se z náměstí stala válečná zóna.',motorka:'Jízda na motorce s dědou.',deskovky:'Deskovky.',toasty:'Toasty.',rajska:'A k obědu rajská a kuře.',obchod:'Procházky do obchodu.',disc:'Disc golf s babičkou.'};
const nalezeno=new Set();
function raketa(){const g=$('#rakety'),NS='http://www.w3.org/2000/svg',cx=60+nah(280),cy=45+nah(90),b=['#f4cf3a','#ff7a5c','#8fd0ff','#fff','#f28aa5'][nah(5)|0];for(let i=0;i<22;i++){const c=document.createElementNS(NS,'circle'),u=i/22*6.283,r=26+nah(24);c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',2.6);c.setAttribute('fill',b);c.setAttribute('class','jiskra');c.style.setProperty('--x',Math.cos(u)*r+'px');c.style.setProperty('--y',Math.sin(u)*r+'px');g.append(c);setTimeout(()=>c.remove(),1100)}}
$$('.hs').forEach(g=>{const jdi=()=>{const k=g.dataset.k;hraj(k);g.classList.remove('go');void g.getBoundingClientRect();g.classList.add('go');clearTimeout(g._t);g._t=setTimeout(()=>g.classList.remove('go'),3300);
  if(k==='silvestr')for(let i=0;i<7;i++)setTimeout(raketa,350+i*400);
  $('#listek p').textContent=nbsp(VZP[k]);g.classList.add('nalezeno');const pred=nalezeno.size;nalezeno.add(k);
  $('#nalez').textContent=nalezeno.size<9?`Nalezeno ${nalezeno.size} z 9`:'Našli jste všech devět!';
  if(pred===8&&nalezeno.size===9)setTimeout(()=>{hraj('vyhra');srdicka(90)},1500)};
 g.onclick=jdi;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();jdi()}}});

/* ---------- šňůra ---------- */
const snura=$('#snura');let misto='r';
function povesit(m){misto=m;snura.innerHTML='';snura.scrollLeft=0;$('#misto').textContent=nbsp(MISTA[m]);
 PORADI[m].forEach((id,i)=>{const li=document.createElement('li');li.innerHTML=`<svg viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0Q50 26 100 0" fill="none" stroke="#f6efe0" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><button class="pol" style="--t:${[-2,1.5,-1,2.5,-2.5,1][i%6]}deg"><img src="nahled/${id}.webp" alt="" ${i>3?'loading="lazy"':''}><span></span></button>`;
  li.querySelector('span').textContent=nbsp(FOTKY[id]);li.querySelector('img').alt=FOTKY[id];
  const [w,h]=ROZM[id];li.querySelector('img').style.cssText=`aspect-ratio:${w}/${h};--p:${w/h}`;
  li.querySelector('button').onclick=()=>ukaz(PORADI[m],i);snura.append(li)});
 $$('.zalozky button').forEach(b=>b.setAttribute('aria-selected',b.dataset.m===m))}
const ROZM={"r01":[1500,1125],"r02":[1125,1500],"r03":[1500,1125],"r04":[1500,1125],"r05":[800,600],"r06":[675,900],"r07":[1125,1500],"r08":[1500,1125],"r09":[800,600],"r10":[1125,1500],"r11":[1200,900],"r12":[1500,1125],"r13":[800,600],"r14":[1125,1500],"r15":[1125,1500],"r16":[800,600],"r17":[1500,1125],"r18":[1500,1125],"r19":[1500,1125],"r20":[1500,1125],"b01":[1095,730],"b02":[1500,1000],"b03":[1500,1000],"b04":[1500,1000],"b05":[1500,1000],"b06":[1500,1000],"b07":[1500,1000],"b08":[1500,1000],"b09":[1500,1000],"b10":[1500,1000],"b11":[1500,1000],"b12":[1500,1000],"b13":[1500,1000],"b14":[1095,730],"b15":[1500,1000],"v01":[615,410],"v02":[615,410],"v03":[615,410],"v04":[410,273],"v05":[922,692],"m01":[681,908],"m02":[1188,879]};
$$('.zalozky button').forEach(b=>b.onclick=()=>{hraj('klik');povesit(b.dataset.m)});
const posun=k=>snura.scrollBy({left:k*innerWidth*.8,behavior:klid?'auto':'smooth'});
$('#zpet').onclick=()=>posun(-1);$('#dalsi').onclick=()=>posun(1);
{let x=0,v=0,a=0,beh=false;const kyv=()=>{const n=snura.scrollLeft,d=n-x;x=n;v+=(-a*.06)+Math.max(-1.4,Math.min(1.4,d*.035));v*=.93;a+=v;a=Math.max(-14,Math.min(14,a));snura.style.setProperty('--a',a.toFixed(2)+'deg');if(Math.abs(a)>.03||Math.abs(v)>.03||d)requestAnimationFrame(kyv);else beh=false};
 snura.addEventListener('scroll',()=>{if(!beh&&!klid){beh=true;requestAnimationFrame(kyv)}},{passive:true})}

/* ---------- velká fotka ---------- */
let sada=[],kde=0;const dF=$('#foto');
function ukaz(s,i){sada=s;kde=(i+s.length)%s.length;const id=s[kde];$('#fotoI').src=`foto/${id}.webp`;$('#fotoI').alt=FOTKY[id];$('#fotoT').textContent=nbsp(FOTKY[id]);if(!dF.open)dF.showModal();new Image().src=`foto/${s[(kde+1)%s.length]}.webp`}
$('#fZpet').onclick=()=>ukaz(sada,kde-1);$('#fDal').onclick=()=>ukaz(sada,kde+1);
dF.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')ukaz(sada,kde-1);if(e.key==='ArrowRight')ukaz(sada,kde+1)});
{let sx=null;dF.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});dF.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60)ukaz(sada,kde+(d<0?1:-1));sx=null})}
$$('[data-zavri]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('close',()=>{if(d.contains(fx))document.body.appendChild(fx)}));

/* ---------- písek ---------- */
{const c=$('#pisekC'),x=c.getContext('2d',{willReadFrequently:true});let W=0,H=0,hotovo=false,posl=null,tah=0,sirka=0;
 function nasyp(){if(hotovo)return;const r=c.getBoundingClientRect();if(!r.width||Math.abs(r.width-sirka)<2)return;sirka=r.width;W=c.width=700;H=c.height=525;const im=x.createImageData(W,H);for(let i=0;i<W*H;i++){const px=i%W,py=i/W|0,v=Math.sin(py*.17+Math.sin(px*.012)*3)*7+nah(34)-17;im.data[i*4]=211+v;im.data[i*4+1]=180+v;im.data[i*4+2]=122+v;im.data[i*4+3]=255}x.putImageData(im,0,0)}
 const bod=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
 function konec(){if(hotovo)return;hotovo=true;c.style.opacity=0;c.style.pointerEvents='none';$('#setrit').style.display='none';hraj('vyhra');$('#pisekRada').textContent=nbsp('N, H, B, D. Zakynthos 2015. Vlna to smyla, ale my si to pamatujeme.')}
 function tri(e){if(!posl||hotovo)return;const b=bod(e);x.globalCompositeOperation='destination-out';x.lineWidth=78;x.lineCap='round';x.beginPath();x.moveTo(...posl);x.lineTo(b[0]+.1,b[1]);x.stroke();posl=b;if(++tah%9===0)sum(0,.09,3200,.16,.8);if(tah%14===0){const d=x.getImageData(0,0,W,H).data;let n=0,q=0;for(let i=3;i<d.length;i+=160){q++;if(d[i]<60)n++}if(n/q>.55)konec()}}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);posl=bod(e);tri(e)};c.onpointermove=tri;c.onpointerup=c.onpointercancel=()=>posl=null;
 $('#setrit').onclick=konec;nasyp();addEventListener('resize',nasyp)}

/* ---------- kino ---------- */
{const f=$('#film'),j=$('#jeviste');let casovac;
 $$('.vstupenka').forEach(b=>b.onclick=()=>{$$('.vstupenka').forEach(q=>q.classList.toggle('hraje',q===b));clearTimeout(casovac);const uz=j.classList.contains('hraje-se');f.pause();j.classList.remove('hraje-se');$('#tabule').textContent='Ticho v sále…';
  casovac=setTimeout(()=>{f.src=`video/${b.dataset.v}.mp4`;f.dataset.k=b.dataset.v;f.load();j.classList.add('hraje-se');const p=f.play();if(p)p.catch(()=>{})},uz&&!klid?1500:0);
  j.scrollIntoView({behavior:klid?'auto':'smooth',block:'center'})});
 f.onended=()=>{j.classList.remove('hraje-se');srdicka(60);const druhy=f.dataset.k==='babicka'?'dědu':'babičku';$('#tabule').textContent=nbsp(`Konec. Máme tu ještě vzkaz pro ${druhy}.`)}}

/* ---------- oči ---------- */
{const p=$('#ociP');const uvnitr=(x,y)=>{const a=(x-.5)*2.5,b=(.47-y)*2.55;return (a*a+b*b-1)**3-a*a*b**3<0};const oka=[];let sem=7;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
 for(let k=0;k<2600&&oka.length<46;k++){const r=k<250?.075:k<900?.056:.038,x=rnd(),y=rnd();if(!uvnitr(x,y)||oka.some(o=>Math.hypot(o.x-x,(o.y-y)*.95)<(o.r+r)*.97))continue;const e=document.createElement('div');e.className='oko';e.style.cssText=`left:${x*100}%;top:${y*100}%;width:${r*200}%;aspect-ratio:1`;e.innerHTML='<i></i>';p.append(e);oka.push({x,y,r,e,i:e.firstChild});e.onclick=()=>{hraj('oci');e.classList.remove('mrk');void e.offsetWidth;e.classList.add('mrk')}}
 let vidno=false,cas=0;const koukni=(cx,cy)=>{const R=p.getBoundingClientRect();oka.forEach(o=>{const dx=cx-(R.left+o.x*R.width),dy=cy-(R.top+o.y*R.height),d=Math.hypot(dx,dy)||1,m=Math.min(1,d/60)*32;o.i.style.transform=`translate(${dx/d*m}%,${dy/d*m}%)`})};
 new IntersectionObserver(z=>vidno=z[0].isIntersecting).observe(p);
 const s=e=>{if(!vidno)return;const t=e.touches?e.touches[0]:e;cas=Date.now();koukni(t.clientX,t.clientY)};
 addEventListener('pointermove',s,{passive:true});addEventListener('touchmove',s,{passive:true});addEventListener('pointerdown',s,{passive:true});
 setInterval(()=>{if(vidno&&Date.now()-cas>2500)koukni(nah(innerWidth),nah(innerHeight))},1600)}

/* ---------- dopis ---------- */
$('#obalkaD').onclick=e=>{const b=e.currentTarget,o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);$('#papir').classList.toggle('ven',o);$('#dopisRada').textContent=o?'':'Klepněte na obálku.';hraj(o?'obchod':'klik')};

/* ---------- srdce z fotek ---------- */
{const s=['v01','r09','b02','b13','r10','v03','r05','b12','r12','r03','b08','r16','r06','r14','r11','b15','b03','r15','b14','r07','m02','r13','b09','r08','b04','b10','m01','r02','r17','b06','b07','b11','r18','r12','b01','b05'],el=$('#srdceF');FOTKY.m01='Babička a děda';FOTKY.m02='My dva, úplně na začátku';
 s.forEach((id,i)=>{const b=document.createElement('button');b.style.setProperty('--i',i);b.setAttribute('aria-label',FOTKY[id]);b.innerHTML=`<img src="nahled/${id}.webp" alt="" loading="lazy">`;b.onclick=()=>ukaz(s,i);el.append(b)});
 new IntersectionObserver((z,o)=>{if(z[0].isIntersecting){el.classList.add('ven');o.disconnect()}},{threshold:.25}).observe(el)}
$('#srdicka').onclick=()=>{hraj('vyhra');srdicka(110);if(!klid){setTimeout(()=>srdicka(60,innerWidth*.2),350);setTimeout(()=>srdicka(60,innerWidth*.8),650)}};

/* ---------- nabídka ---------- */
$('#menuB').onclick=()=>$('#menu').showModal();
$$('#menu a').forEach(a=>a.onclick=e=>{e.preventDefault();$('#menu').close();$(a.getAttribute('href')).scrollIntoView({behavior:klid?'auto':'smooth'})});
$('#zvuk').onclick=e=>{zvukOn=!zvukOn;e.target.setAttribute('aria-pressed',zvukOn);e.target.textContent='Zvuky: '+(zvukOn?'zapnuté':'vypnuté')};

/* ============ HRY ============ */
const dH=$('#hra'),P=$('#hraP'),R=t=>$('#hraR').textContent=nbsp(t);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const znovu=(f,t='Hrát znovu')=>{const b=el('button','tl',t);b.onclick=()=>f();return b};
const vyhra=t=>{R(t);hraj('vyhra');srdicka(100)};
const HRY={
 puzzle:['Puzzle',function(n=3){P.innerHTML='';const b=el('div','pz');b.style.gridTemplateColumns=`repeat(${n},1fr)`;let st=[...Array(n*n).keys()],vyb=null,konec=false;do michej(st);while(st.some((v,i)=>v===i));
  const ds=st.map((_,i)=>{const d=el('button');d.style.backgroundSize=n*100+'%';d.onclick=()=>{if(konec)return;hraj('klik');if(vyb===null){vyb=i;d.classList.add('vyb');return}ds[vyb].classList.remove('vyb');[st[i],st[vyb]]=[st[vyb],st[i]];vyb=null;kresli();if(st.every((v,k)=>v===k)){konec=true;b.classList.add('hotovo');vyhra('Bez vás by to nebyl celý obrázek.')}};b.append(d);return d});
  const kresli=()=>ds.forEach((d,i)=>{const v=st[i];d.style.backgroundPosition=`${v%n/(n-1)*100}% ${(v/n|0)/(n-1)*100}%`;d.setAttribute('aria-label',`Dílek ${v+1} na místě ${i+1}`)});kresli();
  const r=el('div','radek');[[3,'9 dílků'],[4,'16 dílků'],[5,'25 dílků']].forEach(([k,t])=>{const q=el('button','tl'+(k===n?'':' druhe'),t);q.onclick=()=>HRY.puzzle[1](k);r.append(q)});P.append(b,r);R('Klepněte na dva dílky a prohodí se.')}],
 pexeso:['Pexeso',function(){P.innerHTML='';R('Otočte vždycky dvě kartičky.');const b=el('div','px'),k=michej(['b02','b13','r09','b12','r14','b08'].flatMap(x=>[x,x]));let ot=[],zam=false,naslo=0,tahu=0;
  k.forEach((id,i)=>{const c=el('button');c.setAttribute('aria-label','Kartička '+(i+1));c.innerHTML=`<span><em>♥</em><img src="nahled/${id}.webp" alt=""></span>`;c.onclick=()=>{if(zam||c.classList.contains('ot'))return;hraj('klik');c.classList.add('ot');ot.push([c,id]);if(ot.length<2)return;tahu++;const [q,w]=ot;ot=[];if(q[1]===w[1]){naslo++;setTimeout(()=>{q[0].classList.add('mam');w[0].classList.add('mam');if(naslo===6)vyhra(`Hotovo na ${tahu} pokusů.`);else hraj('ok')},500)}else{zam=true;setTimeout(()=>{q[0].classList.remove('ot');w[0].classList.remove('ot');zam=false},1300)}};b.append(c)});P.append(b,znovu(HRY.pexeso[1],'Zamíchat znovu'))}],
 osmi:['Osmisměrka',function(){P.innerHTML='';R('Přejeďte prstem po slově, nebo klepněte na jeho první a poslední písmeno.');const N=10,SL=['OSTRAVA','TOASTY','KUCHYŇ','BUCHTY','PATINCE','RAJSKÁ','GARÁŽ','MODRÁ','DĚDA','MOŘE'].map(s=>s.match(/CH|./g));let g;
  const SM=[[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1],[-1,-1],[-1,1]];
  for(let p=0;p<500;p++){g=Array(N*N).fill('');const ok=SL.every(w=>{for(let t=0;t<200;t++){const [dx,dy]=SM[nah(8)|0],x=nah(N)|0,y=nah(N)|0,ex=x+dx*(w.length-1),ey=y+dy*(w.length-1);if(ex<0||ey<0||ex>=N||ey>=N)continue;if(w.every((c,i)=>{const q=g[(y+dy*i)*N+x+dx*i];return!q||q===c})){w.forEach((c,i)=>g[(y+dy*i)*N+x+dx*i]=c);return true}}return false});if(ok)break}
  const AB='AEIOUKLMNPRSTVZJBHDČŠŘ';g=g.map(c=>c||AB[nah(AB.length)|0]);
  const b=el('div','os'),bs=g.map(c=>{const d=el('b','',c);b.append(d);return d}),sl=el('div','slova'),ss=SL.map(w=>{const s=el('span','',w.join(''));sl.append(s);return s});let od=null,posl=null,klep=null,zbyva=SL.length;
  const cara=(a,c)=>{const ax=a%N,ay=a/N|0,cx=c%N,cy=c/N|0,dx=cx-ax,dy=cy-ay,m=Math.max(Math.abs(dx),Math.abs(dy));if(dx&&dy&&Math.abs(dx)!==Math.abs(dy))return[a];return Array.from({length:m+1},(_,i)=>(ay+Math.sign(dy)*i)*N+ax+Math.sign(dx)*i)};
  const barvi=a=>bs.forEach((d,i)=>d.classList.toggle('t',a.includes(i)));
  const zkus=a=>{const s=a.map(i=>g[i]).join('|'),z=[...a].reverse().map(i=>g[i]).join('|');const k=SL.findIndex((w,i)=>!ss[i].classList.contains('n')&&(w.join('|')===s||w.join('|')===z));if(k<0)return false;ss[k].classList.add('n');a.forEach(i=>bs[i].classList.add('n'));if(--zbyva)hraj('ok');else vyhra('Všech deset slov. Klobouk dolů!');return true};
  const kd=e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*N|0,y=(e.clientY-r.top)/r.height*N|0;return x<0||y<0||x>=N||y>=N||e.clientX<r.left||e.clientY<r.top?null:y*N+x};
  b.onpointerdown=e=>{const i=kd(e);if(i===null)return;b.setPointerCapture(e.pointerId);od=posl=i;barvi(klep===null?[i]:cara(klep,i))};
  b.onpointermove=e=>{if(od===null)return;const i=kd(e);if(i===null||i===posl)return;posl=i;klep=null;barvi(cara(od,i))};
  b.onpointerup=()=>{if(od===null)return;if(od!==posl){zkus(cara(od,posl));klep=null;barvi([])}else if(klep===null){klep=od;barvi([od])}else{const a=cara(klep,od);if(a.length>1&&zkus(a)){klep=null;barvi([])}else{klep=od;barvi([od])}}od=null};b.onpointercancel=()=>{od=null;barvi([])};
  P.append(b,sl,znovu(HRY.osmi[1],'Nová osmisměrka'))}],
 kviz:['Kvíz',function(){const Q=[['Jakou barvu máte oba nejradši?','Modrou','Zelenou','Růžovou'],['Kde děda tráví nejvíc času?','V garáži','V posilovně','Na zumbě'],['A kde babička?','V kuchyni','V kasinu','V kosmu'],['Co děda nejradši čte?','Detektivky','Jízdní řády','Návody k pračce'],['Oblíbené jídlo dědy?','Buchty','Suši','Celer'],['A oblíbené jídlo babičky?','Segeťák','Hranolky','Kaviár'],['Ve kterém městě jste se při práci poznali?','V Ostravě','V Praze','V Las Vegas'],['Kolik máte vnoučat?','Čtyři','Dvě','Už to nepočítáme']];let i=0,b=0;
  const dal=()=>{P.innerHTML='';if(i===Q.length){vyhra(b===8?'Osm z osmi! Znáte se dokonale.':`Správně ${b} z 8. To chce ještě jednou probrat u kafe.`);P.append(znovu(HRY.kviz[1]));return}const [o,s,...n]=Q[i];R(`${i+1}. ${o}`);const k=el('div','kv');let uz=false;michej([s,...n]).forEach(t=>{const q=el('button','',nbsp(t));q.onclick=()=>{if(uz)return;uz=true;const ok=t===s;if(ok)b++;hraj(ok?'ok':'ne');q.classList.add(ok?'ok':'ne');if(!ok)[...k.children].find(z=>z.textContent===nbsp(s)).classList.add('ok');i++;setTimeout(dal,ok?1000:2000)};k.append(q)});P.append(k)};dal()}],
 diktat:['Diktát pro dědu',function(){P.innerHTML='';const T='Bab{y>i}čka uvařila rajskou a my jsme se těš{y>i}li, až nás děda povoz{ý>í} na motorce. Pak jsme hráli deskovky a zaposlouchal{y>i} se do kostela, co b{y>i}mbal.';let zb=5;const p=el('p','dk');R('Našich pět chyb čeká na opravu. Klepněte na špatné i nebo y.');
  T.split(' ').forEach(slovo=>{const sl=el('span');sl.style.whiteSpace='nowrap';p.append(sl,/^[aoi]$/.test(slovo)?'\u00a0':' ');slovo.split(/(\{.>.\}|[iíyý])/).forEach(c=>{if(!c)return;const m=c.match(/^\{(.)>(.)\}$/);if(m||/^[iíyý]$/.test(c)){const b=el('button','',m?m[1]:c);b.onclick=()=>{if(b.classList.contains('op'))return;if(m){b.textContent=m[2];b.classList.add('op');zb--;if(zb){hraj('ok');R(zb===1?'Výborně, chybí poslední.':`Výborně, zbývají ${zb}.`)}else vyhra('Bez chyby! Pane učiteli, jednička s hvězdičkou.')}else{hraj('ne');b.classList.remove('ne');void b.offsetWidth;b.classList.add('ne');R('Tohle je správně.')}};sl.append(b)}else sl.append(c)})});P.append(p,znovu(HRY.diktat[1],'Znovu'))}]
};
$$('.hry button').forEach(b=>b.onclick=()=>{hraj('klik');const [n,f]=HRY[b.dataset.h];$('#hraN').textContent=n;dH.showModal();dH.scrollTop=0;f()});

povesit('r');
