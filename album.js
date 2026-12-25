'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const klid=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nah=n=>Math.random()*n;
const michej=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(nah(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ============ POPISKY FOTEK: tady je můžete měnit ============ */
const FOTKY={
 r4703:'Pauza ve stínu',r4604:'Nejlepší místa v autobuse',r4864:'Pod obrovskou olivou',r4765:'Jeskyně u pobřeží',r4798:'Tahle modrá je skutečná',
 r4943:'Už ani krok',r4928:'Babička to vyšlape',r5551:'Kapitánský pohled',r5415:'Zasloužené posezení',r5902:'Co tam máš?',r5722:'Kloboukový tým',
 r5806:'Pochodem vchod',r5956:'Babička zjišťuje, kde jsme',r5971:'Cestou autobusem',r5973:'Tajná domluva mezi olivami',r6151:'Trénink na motorku s dědou',
 r6381:'Čtyři stopy v písku',r6420:'Na letišti',
 b5839:'Čekání na letadlo',b5844:'Selfie s dědou',b5900:'Babička na pláži',b5892:'Co je to ve vodě?',b5904:'Na skalách u moře',b5898:'Aspoň po kotníky',
 b5982:'Rada, co k jídlu',b5988:'Procházka mezi stánky',b5994:'Tohle auto by se dědovi líbilo',b6004:'Piráti v hotelu',b6007:'Káva jako pro dospělé',
 b6022:'Hlavně vážně!',b6080:'Objetí s babičkou',b6138:'Měsíc na dlani',b6066:'Na zídce u moře',b6090:'Děda drží partu pohromadě',b6295:'Děda uprostřed'};
/* ============================================================= */
const PORADI={r:Object.keys(FOTKY).filter(k=>k[0]==='r'),b:Object.keys(FOTKY).filter(k=>k[0]==='b')};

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
 ['CO SE','DO KNIHY','NEVEŠLO'].forEach(s=>{const r=document.createElement('span');r.setAttribute('aria-hidden','true');[...s].forEach(c=>{if(c===' '){r.append(document.createElement('b'));return}const i=document.createElement('i'),k=(n*3+s.length)%7,a=((n*37)%15)-7;i.textContent=n%4===2&&!'OŠ'.includes(c)?c.toLowerCase():c;i.style.cssText=`background:${pap[k]};color:${ink[k]};font-family:${pis[n%5]};font-weight:${n%5?700:400};rotate:${a}deg;translate:0 ${(n*29)%11-5}px;animation-delay:${n*55}ms;clip-path:polygon(${n%4}% 3%,${97-n%3}% ${n%5}%,100% ${96-n%4}%,${3+n%4}% 100%)`;r.append(i);n++});h.append(r)})}
function otevri(){if(!document.body.classList.contains('zavreno'))return;hraj('ok');document.body.classList.add('otevreno');document.body.classList.remove('zavreno');srdicka(40);setTimeout(()=>{$('#obalka').remove()},klid?50:1350)}
$('#otevrit').onclick=otevri;

/* ---------- scéna ---------- */
const VZP={kostel:'Bim, bam, bim, bam!',auta:'Drc, drc, drc po kostkách.',silvestr:'Prásk! Bum! A znova!',motorka:'Brrrm! Děda startuje.',deskovky:'Hoď ještě jednou, tohle neplatí!',toasty:'Cink! Kdo si vezme první?',rajska:'Blub, blub. Rajská je skoro hotová.',obchod:'Šust. Rohlíky, mléko a něco sladkého.',disc:'Fííí… a babička trefila koš.'};
const nalezeno=new Set();
function raketa(){const g=$('#rakety'),NS='http://www.w3.org/2000/svg',cx=60+nah(280),cy=45+nah(90),b=['#f4cf3a','#ff7a5c','#8fd0ff','#fff','#f28aa5'][nah(5)|0];for(let i=0;i<22;i++){const c=document.createElementNS(NS,'circle'),u=i/22*6.283,r=26+nah(24);c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',2.6);c.setAttribute('fill',b);c.setAttribute('class','jiskra');c.style.setProperty('--x',Math.cos(u)*r+'px');c.style.setProperty('--y',Math.sin(u)*r+'px');g.append(c);setTimeout(()=>c.remove(),1100)}}
$$('.hs').forEach(g=>{const jdi=()=>{const k=g.dataset.k;hraj(k);g.classList.remove('go');void g.getBoundingClientRect();g.classList.add('go');clearTimeout(g._t);g._t=setTimeout(()=>g.classList.remove('go'),3300);
  if(k==='silvestr')for(let i=0;i<7;i++)setTimeout(raketa,350+i*400);
  $('#listek p').textContent=nbsp(VZP[k]);g.classList.add('nalezeno');const pred=nalezeno.size;nalezeno.add(k);
  $('#nalez').textContent=nalezeno.size<9?`Rozezněli jste ${nalezeno.size} z 9`:'Celý pokoj hraje!';
  if(pred===8&&nalezeno.size===9)setTimeout(()=>{hraj('vyhra');srdicka(90)},1500)};
 g.onclick=jdi;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();jdi()}}});

/* ---------- velká fotka ---------- */
let sada=[],kde=0;const dF=$('#foto');
function ukaz(s,i){sada=s;kde=(i+s.length)%s.length;const id=s[kde];$('#fotoI').src=`foto/${id}.webp`;$('#fotoI').alt=FOTKY[id];$('#fotoT').textContent=nbsp(FOTKY[id]);if(!dF.open)dF.showModal();new Image().src=`foto/${s[(kde+1)%s.length]}.webp`}
$('#fZpet').onclick=()=>ukaz(sada,kde-1);$('#fDal').onclick=()=>ukaz(sada,kde+1);
dF.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')ukaz(sada,kde-1);if(e.key==='ArrowRight')ukaz(sada,kde+1)});
{let sx=null;dF.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});dF.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60)ukaz(sada,kde+(d<0?1:-1));sx=null})}
$$('[data-zavri]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('close',()=>{if(d.contains(fx))document.body.appendChild(fx)}));

/* ---------- promítačka ---------- */
{let m='r',i=0,sam=null,uhel=0;const pl=$('#platno'),im=$('#diaI'),z=$('#zasobnik'),NS='http://www.w3.org/2000/svg';
 const zas=()=>{z.innerHTML='';for(let k=0;k<40;k++){const u=k/40*6.2832+uhel,x=Math.cos(u),y=Math.sin(u),l=document.createElementNS(NS,'path');l.setAttribute('d',`M${160+x*66} ${56+y*23}L${160+x*104} ${56+y*36}`);l.setAttribute('stroke',k%40===0?'#f4cf3a':'#8d8694');l.setAttribute('stroke-width',4);z.append(l)}};
 const otoc=k=>{const cil=uhel+k*6.2832/40;const kr=()=>{uhel+=(cil-uhel)*.25;if(Math.abs(cil-uhel)>.002)requestAnimationFrame(kr);else uhel=cil;zas()};kr()};
 let poradi=0;
 function dej(k,zvuk=true){const s=PORADI[m];i=(k+s.length)%s.length;const id=s[i],n=new Image(),moje=++poradi;if(zvuk){sum(0,.05,900,.8,2);sum(.16,.07,420,.9,2)}pl.classList.remove('meni');pl.classList.add('svetlo');im.style.visibility='hidden';
  $('#diaC').textContent=`${i+1} z ${s.length}`;const hotovo=()=>{if(moje!==poradi)return;im.src=n.src;im.alt=FOTKY[id];im.style.visibility='';pl.classList.remove('svetlo');void pl.offsetWidth;pl.classList.add('meni');$('#diaT').textContent=nbsp(FOTKY[id]);new Image().src=`foto/${s[(i+1)%s.length]}.webp`};n.onload=hotovo;n.onerror=hotovo;n.src=`foto/${id}.webp`}
 const stop=()=>{clearInterval(sam);sam=null;$('#diaS').textContent='Pustit samo';$('#diaS').setAttribute('aria-pressed','false')};
 $('#diaD').onclick=()=>{stop();otoc(1);dej(i+1)};$('#diaZ').onclick=()=>{stop();otoc(-1);dej(i-1)};
 $('#diaS').onclick=()=>{if(sam)return stop();$('#diaS').textContent='Zastavit';$('#diaS').setAttribute('aria-pressed','true');otoc(1);dej(i+1);sam=setInterval(()=>{otoc(1);dej(i+1)},4800)};
 $$('.zalozky button').forEach(b=>b.onclick=()=>{stop();m=b.dataset.m;$$('.zalozky button').forEach(q=>q.setAttribute('aria-pressed',q===b));otoc(8);dej(0)});
 pl.onclick=()=>{stop();ukaz(PORADI[m],i)};
 new IntersectionObserver(e=>{if(!e[0].isIntersecting&&sam)stop()}).observe(pl);
 zas();dej(0,false)}

/* ---------- posuvník času ---------- */
$('#casR').oninput=e=>$('#casP').style.setProperty('--x',e.target.value+'%');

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

/* ---------- ohňostroj ---------- */
{const c=$('#ohen'),x=c.getContext('2d');let W=0,H=0,ra=[],ji=[],be=false,vid=false,n=0,auto=0;const hv=[];
 const vel=()=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(Math.abs(r.width-W)<1&&Math.abs(r.height-H)<1)return;W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);hv.length=0;for(let i=0;i<90;i++)hv.push([nah(W),nah(H*.75),.5+nah(1.3)]);kresli()};
 const BA=['#f4cf3a','#ff7a5c','#8fd0ff','#ffffff','#f28aa5','#9be28a'];
 function odpal(px,py){ra.push({x:W/2+(px-W/2)*.6,y:H*.86,cx:px,cy:Math.min(py,H*.62),t:0,s:++n%3===0});ton(380,0,.4,'sine',.05,1500);if(!be){be=true;requestAnimationFrame(kr)}}
 function vybuch(r){sum(0,.6,480,.7,.5);const b=BA[nah(6)|0],k=70;for(let i=0;i<k;i++){const u=i/k*6.2832;let vx,vy;if(r.s){vx=16*Math.sin(u)**3*.2;vy=-(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))*.2}else{const v=1.3+nah(2.6);vx=Math.cos(u)*v;vy=Math.sin(u)*v}ji.push({x:r.cx,y:r.cy,vx,vy,z:1,b:r.s?'#f28aa5':b,s:r.s})}}
 function kresli(){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1433');g.addColorStop(.75,'#2b2c5e');g.addColorStop(1,'#6b4a6e');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#ffffffb0';hv.forEach(h=>{x.beginPath();x.arc(h[0],h[1],h[2],0,7);x.fill()});
  ra.forEach(r=>{x.fillStyle='#ffe9a8';x.beginPath();x.arc(r.x+(r.cx-r.x)*r.t,r.y+(r.cy-r.y)*(1-(1-r.t)**2),3,0,7);x.fill()});
  ji.forEach(p=>{x.globalAlpha=Math.max(0,p.z);x.fillStyle=p.b;x.beginPath();x.arc(p.x,p.y,2.7,0,7);x.fill()});x.globalAlpha=1;
  x.fillStyle='#101527';x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.9);x.quadraticCurveTo(W*.3,H*.88,W*.52,H*.8);x.quadraticCurveTo(W*.68,H*.74,W*.82,H*.82);x.lineTo(W,H*.88);x.lineTo(W,H);x.fill();
  const tx=W*.68,ty=H*.785;x.fillRect(tx-13,ty-74,26,80);x.fillRect(tx-19,ty-80,38,9);x.beginPath();x.moveTo(tx-22,ty-80);x.lineTo(tx,ty-114);x.lineTo(tx+22,ty-80);x.fill();x.fillStyle='#f4cf3a';x.fillRect(tx-3,ty-48,6,10);
  for(let i=0;i<16;i++){const w=W/14,hx=i*w-w*.3,hh=26+(i*37%5)*7;x.fillStyle='#0a0e1c';x.fillRect(hx,H-hh,w*.92,hh);x.beginPath();x.moveTo(hx-3,H-hh);x.lineTo(hx+w*.46,H-hh-16);x.lineTo(hx+w*.92+3,H-hh);x.fill();if(i%3!==1){x.fillStyle='#ffd873';x.fillRect(hx+w*.3,H-hh+9,6,8)}}}
 let pos=0;function kr(t){const d=Math.min(2.5,(t-(pos||t))/16.7)||1;pos=t;ra=ra.filter(r=>{r.t+=.022*d;if(r.t>=1){vybuch(r);return false}return true});ji=ji.filter(p=>{p.x+=p.vx*d;p.y+=p.vy*d;p.vx*=.985**d;p.vy=p.vy*.985**d+(p.s?.008:.025)*d;p.z-=(p.s?.009:.012)*d;return p.z>0});kresli();if((ra.length||ji.length)&&vid)requestAnimationFrame(kr);else{be=false;pos=0;ra=[];ji=[];kresli()}}
 c.onclick=e=>{const r=c.getBoundingClientRect();odpal(e.clientX-r.left,e.clientY-r.top)};
 new IntersectionObserver(e=>{vid=e[0].isIntersecting;vel();if(vid&&!auto&&!klid){auto=1;[.3,.72,.5].forEach((q,i)=>setTimeout(()=>odpal(W*q,H*(.42+i*.05)),700+i*650))}},{threshold:.35}).observe(c);addEventListener('resize',vel);vel()}

/* ---------- nabídka ---------- */
$('#menuB').onclick=()=>$('#menu').showModal();
$$('#menu a').forEach(a=>a.onclick=e=>{e.preventDefault();$('#menu').close();$(a.getAttribute('href')).scrollIntoView({behavior:klid?'auto':'smooth'})});
$('#zvuk').onclick=e=>{zvukOn=!zvukOn;e.target.setAttribute('aria-pressed',zvukOn);e.target.textContent='Zvuky: '+(zvukOn?'zapnuté':'vypnuté')};

/* ============ HRY ============ */
const dH=$('#hra'),P=$('#hraP'),R=t=>$('#hraR').textContent=nbsp(t);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const znovu=(f,t='Hrát znovu')=>{const b=el('button','tl',t);b.onclick=()=>f();return b};
const vyhra=t=>{R(t);hraj('vyhra');srdicka(100)};
let bezHra=0;const konecHry=()=>bezHra++;dH.addEventListener('close',konecHry);
function platnoHry(h){const c=el('canvas','platnoH'),x=c.getContext('2d'),d=Math.min(devicePixelRatio||1,2),W=Math.min(innerWidth*.94,720),H=Math.min(h,innerHeight-250);c.style.height=H+'px';c.width=W*d;c.height=H*d;x.scale(d,d);return[c,x,W,H]}
function smycka(f){const id=++bezHra;let p=0,zb=0;const k=t=>{if(id!==bezHra)return;if(p)zb=Math.min(100,zb+t-p);p=t;let n=0;while(zb>=16.6){zb-=16.6;n++}if(f(n)!==false)requestAnimationFrame(k)};requestAnimationFrame(k)}
const HRY={
 motorka:['Děda na motorce',function(){P.innerHTML='';const [c,x,W,H]=platnoHry(380);P.append(c);const zem=H*.78,MX=Math.min(110,W*.24);let y=0,vy=0,v=3.4,s=0,buchty=0,zivoty=3,bl=0,veci=[],dal=260,konec=false,start=false,kolo=0,pop=null;let rek=0;try{rek=+localStorage.getItem('motorka')||0}catch(e){}
  const stav=()=>R(`Buchty: ${buchty}   Životy: ${'♥'.repeat(zivoty)||'0'}   Rekord: ${rek}`);R('Klepnutím děda vyskočí. Začněte klepnutím.');
  const skok=()=>{if(konec)return;if(!start){start=true;stav();sum(0,.4,120,.8,1);return}if(y===0){vy=9.6;ton(170,0,.28,'sawtooth',.07,420)}};
  c.onpointerdown=e=>{e.preventDefault();skok()};c.tabIndex=0;c.setAttribute('aria-label','Hra, skok mezerníkem');c.onkeydown=e=>{if(e.key===' '||e.key==='ArrowUp'){e.preventDefault();skok()}};
  const buchta=(bx,by)=>{x.fillStyle='#c98a3f';x.beginPath();x.ellipse(bx,by,15,11,0,0,7);x.fill();x.fillStyle='#e9b469';x.beginPath();x.ellipse(bx,by-2,12,7,0,0,7);x.fill();x.fillStyle='#fff';[-5,1,6].forEach((q,i)=>x.fillRect(bx+q,by-6+i%2*3,2.4,2.4))};
  const kr=()=>{const g=x.createLinearGradient(0,0,0,zem);g.addColorStop(0,'#8fc9ee');g.addColorStop(1,'#fbe6b4');x.fillStyle=g;x.fillRect(0,0,W,H);
   x.fillStyle='#8fb795';x.beginPath();x.moveTo(0,zem);for(let i=0;i<=W+20;i+=20)x.lineTo(i,zem-54-Math.sin((i+s*.2)*.011)*26-Math.sin((i+s*.2)*.027)*9);x.lineTo(W,zem);x.fill();
   for(let i=0;i<9;i++){const w=96,hx=((i*w-s*.5)%(9*w)+9*w)%(9*w)-w,hh=44+i*29%4*11;x.fillStyle=['#c78a52','#e0bd78','#b3685a','#8fa9a0'][i%4];x.fillRect(hx,zem-hh,70,hh);x.fillStyle='#7a2f25';x.beginPath();x.moveTo(hx-5,zem-hh);x.lineTo(hx+35,zem-hh-24);x.lineTo(hx+75,zem-hh);x.fill();x.fillStyle='#fff3c0';x.fillRect(hx+14,zem-hh+13,12,14);x.fillRect(hx+42,zem-hh+13,12,14)}
   x.fillStyle='#5c5763';x.fillRect(0,zem,W,H-zem);x.fillStyle='#7a7482';for(let r=0;r<5;r++)for(let i=-1;i<W/34+1;i++)x.fillRect(i*34-(s%34)+(r%2)*17,zem+6+r*17,28,12);
   veci.forEach(o=>{if(o.k==='b')buchta(o.x,zem-o.y);else{x.fillStyle='#1b1a19';x.beginPath();x.ellipse(o.x,zem+5,24,7,0,0,7);x.fill();x.fillStyle='#e8641b';x.beginPath();x.moveTo(o.x-11,zem+3);x.lineTo(o.x-3,zem-27);x.lineTo(o.x+3,zem-27);x.lineTo(o.x+11,zem+3);x.fill();x.fillStyle='#fff';x.fillRect(o.x-7,zem-15,14,5)}});
   if(bl%10<5){x.save();x.translate(MX,zem-y-2);x.rotate(y?-.12:Math.sin(s*.12)*.02);const kl=a=>{x.save();x.translate(a,-14);x.rotate(kolo);x.lineWidth=6;x.strokeStyle='#17151a';x.beginPath();x.arc(0,0,13,0,7);x.stroke();x.lineWidth=1.6;x.strokeStyle='#cfd3d8';x.beginPath();x.moveTo(-10,0);x.lineTo(10,0);x.moveTo(0,-10);x.lineTo(0,10);x.stroke();x.restore()};kl(-26);kl(28);
    x.strokeStyle='#cfd3d8';x.lineWidth=4;x.beginPath();x.moveTo(-26,-14);x.lineTo(-6,-20);x.lineTo(16,-20);x.moveTo(28,-14);x.lineTo(17,-44);x.lineTo(9,-48);x.stroke();x.fillStyle='#c8321f';x.beginPath();x.moveTo(-30,-32);x.quadraticCurveTo(0,-42,19,-34);x.lineTo(12,-20);x.lineTo(-14,-20);x.fill();
    x.lineCap='round';x.strokeStyle='#2a3a5c';x.lineWidth=9;x.beginPath();x.moveTo(-10,-40);x.lineTo(5,-34);x.lineTo(2,-18);x.stroke();x.strokeStyle='#4d7bb5';x.lineWidth=14;x.beginPath();x.moveTo(-10,-44);x.lineTo(-5,-62);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(-4,-62);x.lineTo(10,-49);x.stroke();
    x.fillStyle='#f0c3a0';x.beginPath();x.arc(0,-79,10,0,7);x.fill();x.fillStyle='#d8d8d8';x.beginPath();x.arc(4,-73,6,0,3.2);x.fill();x.fillStyle='#f4cf3a';x.beginPath();x.arc(-1,-82,12,2.9,6.4);x.fill();x.restore()}
   if(pop){x.fillStyle='#1b1a19';x.font='28px Ruka';x.textAlign='center';x.fillText(pop.t,MX+20,zem-pop.y);}
   if(!start){x.fillStyle='#1b1a19cc';x.fillRect(0,H*.2,W,64);x.fillStyle='#f4cf3a';x.font='26px Slab';x.textAlign='center';x.fillText('Klepněte a jede se',W/2,H*.2+41)}};
  smycka(n=>{while(n--&&start&&!konec){s+=v;kolo+=v/13;v=Math.min(7,v+.0009);if(y>0||vy>0){y+=vy;vy-=.42;if(y<=0){y=0;vy=0}}if(bl)bl--;if(pop&&(pop.y+=1.2)>190)pop=null;dal-=v;
    if(dal<0){if(Math.random()<.5)veci.push({k:'d',x:W+30});else{const u=Math.random()<.5?24:98;for(let i=0;i<1+(nah(3)|0);i++)veci.push({k:'b',x:W+30+i*42,y:u})}dal=190+nah(150)+v*18}
    veci=veci.filter(o=>{o.x-=v;const dx=Math.abs(o.x-MX);if(o.k==='b'&&dx<34&&o.y>y-8&&o.y<y+96){buchty++;pop={t:'Mňam!',y:120};ton(720,0,.1,'triangle',.18);ton(1040,.08,.16,'triangle',.18);stav();return false}if(o.k==='d'&&dx<27&&y<24&&!bl){zivoty--;bl=80;sum(0,.25,200,1,1);stav();if(!zivoty){konec=true}}return o.x>-60})}
   kr();if(konec){const nov=buchty>rek;if(nov){rek=buchty;try{localStorage.setItem('motorka',rek)}catch(e){}}const t=`Snědeno buchet: ${buchty}. ${nov?'Nový rekord!':'Rekord je '+rek+'.'}`;if(buchty)vyhra(t);else R(t);P.append(znovu(HRY.motorka[1],'Jet znovu'));return false}})}],
 disc:['Disc golf',function(){P.innerHTML='';const [c,x,W,H]=platnoHry(420);P.append(c);const zem=H*.86,S={x:52,y:zem-62};let kos=0,hody=0,d=null,tah=null,K,ST,stopa=[],ceka=0,vitr=0,hotovo=false;
  const nove=()=>{const t=[.6,.78,.7,.86,.88][kos];K={x:W*t,y:zem-[96,96,150,96,130][kos]};ST=kos===0?[]:kos===1?[[W*.5,80]]:kos===2?[[W*.42,110]]:kos===3?[[W*.38,100],[W*.62,150]]:[[W*.35,150],[W*.6,120]];d=null;stopa=[]};
  const stav=()=>R(`Koš ${kos+1} z 5   Hody: ${hody}`);nove();R('Chyťte disk, táhněte dozadu jako prak a pusťte.');
  const bod=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
  const sila=()=>{let dx=tah.a[0]-tah.b[0],dy=tah.a[1]-tah.b[1];const l=Math.hypot(dx,dy)||1,m=Math.min(l,130)/130*(5.4+W/85);return[dx/l*m,dy/l*m,l]};
  c.onpointerdown=e=>{if(d||hotovo||ceka)return;c.setPointerCapture(e.pointerId);const b=bod(e);tah={a:b,b}};c.onpointermove=e=>{if(tah)tah.b=bod(e)};c.onpointercancel=()=>tah=null;
  c.onpointerup=()=>{if(!tah)return;const [vx,vy,l]=sila();tah=null;if(l<16||vx<=0)return;hody++;stav();stopa=[];d={x:S.x,y:S.y,vx,vy,a:0};hraj('disc')};
  const krok=o=>{o.x+=o.vx;o.y+=o.vy;o.vy+=.105;o.vx*=.996};
  const disk=(px,py,r=0)=>{x.save();x.translate(px,py);x.rotate(r);x.fillStyle='#d9641f';x.beginPath();x.ellipse(0,2,17,6,0,0,7);x.fill();x.fillStyle='#ff9640';x.beginPath();x.ellipse(0,0,17,5.4,0,0,7);x.fill();x.restore()};
  const kr=()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fd0f0');g.addColorStop(1,'#eaf6d8');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#fff9';[[.2,.14],[.55,.09],[.85,.2]].forEach(([a,b])=>{x.beginPath();x.ellipse(W*a,H*b,38,11,0,0,7);x.ellipse(W*a+14,H*b-8,20,12,0,0,7);x.fill()});
   x.fillStyle='#a7cf8f';x.beginPath();x.moveTo(0,zem);x.quadraticCurveTo(W*.3,zem-90,W*.6,zem-30);x.quadraticCurveTo(W*.8,zem-70,W,zem-30);x.lineTo(W,zem);x.fill();x.fillStyle='#5e9e4c';x.fillRect(0,zem,W,H-zem);x.fillStyle='#4f8a40';for(let i=0;i<W;i+=26)x.fillRect(i,zem+8+(i*7%30),14,3);
   ST.forEach(([sx,sh])=>{x.fillStyle='#7a5230';x.fillRect(sx-6,zem-sh*.6,12,sh*.6);x.fillStyle='#3d7d45';x.beginPath();x.arc(sx,zem-sh+16,29,0,7);x.fill();x.fillStyle='#4e9455';x.beginPath();x.arc(sx-6,zem-sh+9,18,0,7);x.fill()});
   x.fillStyle='#8a9096';x.fillRect(K.x-3,K.y-26,6,zem-K.y+26);x.fillStyle='#f4cf3a';x.fillRect(K.x-30,K.y-34,60,9);x.strokeStyle='#c8ced4';x.lineWidth=2;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(K.x+i*9,K.y-25);x.quadraticCurveTo(K.x+i*6,K.y+4,K.x+i*3,K.y+16);x.stroke()}x.strokeStyle='#5d666e';x.lineWidth=4;x.beginPath();x.moveTo(K.x-32,K.y+12);x.lineTo(K.x-26,K.y+28);x.lineTo(K.x+26,K.y+28);x.lineTo(K.x+32,K.y+12);x.stroke();if(ceka&&!d)disk(K.x,K.y+20);
   x.lineCap='round';x.strokeStyle='#f6efe0';x.lineWidth=8;x.beginPath();x.moveTo(24,zem-26);x.lineTo(18,zem);x.moveTo(26,zem-26);x.lineTo(33,zem);x.stroke();x.fillStyle='#1fa3a8';x.beginPath();x.moveTo(17,zem-62);x.lineTo(33,zem-62);x.lineTo(40,zem-20);x.lineTo(10,zem-20);x.fill();x.strokeStyle='#f0c3a0';x.lineWidth=6;x.beginPath();x.moveTo(30,zem-58);x.lineTo(S.x-6,S.y+2);x.stroke();x.fillStyle='#a56a3a';x.beginPath();x.arc(24,zem-77,14,0,7);x.fill();x.fillStyle='#f0c3a0';x.beginPath();x.arc(27,zem-75,10,0,7);x.fill();x.strokeStyle='#444';x.lineWidth=1.6;x.beginPath();x.arc(31,zem-76,3.6,0,7);x.stroke();
   x.fillStyle='#fff';stopa.forEach(q=>{x.beginPath();x.arc(q[0],q[1],1.8,0,7);x.fill()});
   if(tah){const [vx,vy,l]=sila();if(l>=16&&vx>0){const o={x:S.x,y:S.y,vx,vy};x.fillStyle='#1b1a19';for(let i=0;i<64;i++){krok(o);if(i%4===0){x.beginPath();x.arc(o.x,o.y,2.8,0,7);x.fill()}}}}
   if(d)disk(d.x,d.y,Math.sin(d.a)*.15);else if(!ceka&&!hotovo)disk(S.x+(tah?Math.max(-34,Math.min(20,(tah.b[0]-tah.a[0])*.25)):0),S.y+(tah?Math.max(-20,Math.min(30,(tah.b[1]-tah.a[1])*.25)):0))};
  smycka(n=>{while(n--){if(ceka&&!--ceka){if(++kos===5){hotovo=true;kos=4;vyhra(hody<=6?`Pět košů na ${hody} hodů. Šampionka!`:`Pět košů na ${hody} hodů. Příště to půjde líp!`);P.append(znovu(HRY.disc[1]));kr();return false}nove();stav()}
    if(d){krok(d);d.a+=.5;if(stopa.length<200)stopa.push([d.x,d.y]);if(Math.abs(d.x-K.x)<38&&d.y>K.y-26&&d.y<K.y+26){d=null;ceka=75;hraj('ok');[0,.05,.1,.16].forEach(t=>ton(2200+nah(900),t,.2,'triangle',.07));R('Trefa!')}
     else if(ST.some(([sx,sh])=>Math.hypot(d.x-sx,d.y-(zem-sh+16))<33)){sum(0,.2,1500,.5,1);d=null;R('Strom! Zkuste to obloukem.')}else if(d.y>zem||d.x>W+30||d.x<-30){sum(0,.1,300,.5,1);d=null;R('Vedle. Disk jste si přinesli zpátky.')}}}kr()})}],
 zvuky:['Co to bylo?',function(){const N={kostel:'Kostelní zvon',motorka:'Motorka',toasty:'Topinkovač',silvestr:'Ohňostroj',rajska:'Hrnec na plotně',auta:'Auto na kostkách',deskovky:'Hrací kostka'},Q=michej(Object.keys(N)).slice(0,6);let i=0,b=0;
  const dal=()=>{if(!dH.open)return;P.innerHTML='';if(i===6){vyhra(b===6?'Šest z šesti! Sluch jako rys.':`Správně ${b} z 6.`);P.append(znovu(HRY.zvuky[1]));return}const k=Q[i];R(zvukOn?`Zvuk ${i+1} z 6. Pusťte si ho a hádejte.`:'Zvuky máte vypnuté. Zapnete je v Obsahu.');const z=el('button','hrajZvuk','Pustit zvuk');z.onclick=()=>hraj(k);const v=el('div','kv');let uz=false;michej([k,...michej(Object.keys(N).filter(q=>q!==k)).slice(0,2)]).forEach(q=>{const t=el('button','',N[q]);t.onclick=()=>{if(uz)return;uz=true;const ok=q===k;if(ok)b++;hraj(ok?'ok':'ne');t.classList.add(ok?'ok':'ne');if(!ok)[...v.children].find(w=>w.textContent===N[k]).classList.add('ok');i++;const id=bezHra;setTimeout(()=>{if(id===bezHra)dal()},ok?1000:1900)};v.append(t)});P.append(z,v)};dal()}],
 puzzle:['Puzzle',function(n=3){P.innerHTML='';const b=el('div','pz');b.style.gridTemplateColumns=`repeat(${n},1fr)`;let st=[...Array(n*n).keys()],vyb=null,konec=false;do michej(st);while(st.some((v,i)=>v===i));
  const ds=st.map((_,i)=>{const d=el('button');d.style.backgroundSize=n*100+'%';d.onclick=()=>{if(konec)return;hraj('klik');if(vyb===null){vyb=i;d.classList.add('vyb');return}ds[vyb].classList.remove('vyb');[st[i],st[vyb]]=[st[vyb],st[i]];vyb=null;kresli();if(st.every((v,k)=>v===k)){konec=true;b.classList.add('hotovo');vyhra('Hotovo! Všichni jsou zase pohromadě.')}};b.append(d);return d});
  const kresli=()=>ds.forEach((d,i)=>{const v=st[i];d.style.backgroundPosition=`${v%n/(n-1)*100}% ${(v/n|0)/(n-1)*100}%`;d.setAttribute('aria-label',`Dílek ${v+1} na místě ${i+1}`)});kresli();
  const r=el('div','radek');[[3,'9 dílků'],[4,'16 dílků'],[5,'25 dílků']].forEach(([k,t])=>{const q=el('button','tl'+(k===n?'':' druhe'),t);q.onclick=()=>HRY.puzzle[1](k);r.append(q)});P.append(b,r);R('Klepněte na dva dílky a prohodí se.')}],
 pexeso:['Pexeso',function(){P.innerHTML='';R('Otočte vždycky dvě kartičky.');const b=el('div','px'),k=michej(['b5844','b6138','b6007','b6080','r5722','r4943'].flatMap(x=>[x,x]));let ot=[],zam=false,naslo=0,tahu=0;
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
 diktat:['Diktát',function(){P.innerHTML='';const T='Bab{y>i}čka uvařila rajskou a my jsme se těš{y>i}li, až nás děda povoz{ý>í} na motorce. Pak jsme hráli deskovky a zaposlouchal{y>i} se do kostela, co b{y>i}mbal.';let zb=5;const p=el('p','dk');R('Našich pět chyb čeká na opravu. Klepněte na špatné i nebo y.');
  T.split(' ').forEach(slovo=>{const sl=el('span');sl.style.whiteSpace='nowrap';p.append(sl,/^[aoi]$/.test(slovo)?'\u00a0':' ');slovo.split(/(\{.>.\}|[iíyý])/).forEach(c=>{if(!c)return;const m=c.match(/^\{(.)>(.)\}$/);if(m||/^[iíyý]$/.test(c)){const b=el('button','',m?m[1]:c);b.onclick=()=>{if(b.classList.contains('op'))return;if(m){b.textContent=m[2];b.classList.add('op');zb--;if(zb){hraj('ok');R(zb===1?'Výborně, chybí poslední.':`Výborně, zbývají ${zb}.`)}else vyhra('Bez chyby! Pane učiteli, jednička s hvězdičkou.')}else{hraj('ne');b.classList.remove('ne');void b.offsetWidth;b.classList.add('ne');R('Tohle je správně.')}};sl.append(b)}else sl.append(c)})});P.append(p,znovu(HRY.diktat[1],'Znovu'))}]
};
$$('.hry button').forEach(b=>b.onclick=()=>{hraj('klik');const [n,f]=HRY[b.dataset.h];bezHra++;$('#hraN').textContent=n;dH.showModal();dH.scrollTop=0;f()});
$$('.cesty a').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.getAttribute('href')).scrollIntoView({behavior:klid?'auto':'smooth'})});
