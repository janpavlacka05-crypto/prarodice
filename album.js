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

/* ---------- zvuk: nahrávky ve složce zvuk ---------- */
let ac,hlavni,zvukOn=true;const BUF={},CEKA={};
function A(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!ac){ac=new C();hlavni=ac.createGain();hlavni.gain.value=zvukOn?1:0;hlavni.connect(ac.destination)}if(ac.state!=='running')ac.resume();return ac}
function nacti(n){if(CEKA[n])return CEKA[n];if(!A())return CEKA[n]=Promise.resolve(null);return CEKA[n]=fetch(`zvuk/${n}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((o,x)=>ac.decodeAudioData(b,o,x))).then(b=>BUF[n]=b).catch(()=>{delete CEKA[n];return null})}
/* hraj(jméno, hlasitost, rychlost, prodleva) */
function hraj(n,v=1,r=1,za=0){if(!A())return;const z=ac.currentTime,pust=b=>{if(!b)return;const zp=ac.currentTime-z;if(zp>.9)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g).connect(hlavni);s.start(Math.max(ac.currentTime,z+za))};BUF[n]?pust(BUF[n]):nacti(n).then(pust)}
/* smyčka s plynulým náběhem; vrací ovládání */
function smyc(n,v=1,nab=.4){if(!A())return{hlas(){},rych(){},stop(){}};const g=ac.createGain();g.gain.value=0;g.connect(hlavni);let s=null,mrtva=false,cil=v,ry=1;nacti(n).then(b=>{if(!b||mrtva)return;s=ac.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=ry;s.connect(g);s.start();g.gain.setTargetAtTime(cil,ac.currentTime,nab/3)});
 return{hlas(x){cil=x;if(s)g.gain.setTargetAtTime(x,ac.currentTime,.05)},rych(x){ry=x;if(s)s.playbackRate.setTargetAtTime(x,ac.currentTime,.06)},stop(t=.5){if(mrtva)return;mrtva=true;g.gain.cancelScheduledValues(ac.currentTime);g.gain.setTargetAtTime(0,ac.currentTime,t/4);setTimeout(()=>{try{s&&s.stop()}catch(e){}g.disconnect()},t*1000+200)}}}
let hud=null,hudJ='';function hudba(n,v=.5){if(n===hudJ)return;if(hud)hud.stop(1);hud=null;hudJ=n||'';if(n)hud=smyc('hudba_'+n,v,1.2)}
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume()});

/* ---------- srdíčka přes celou stránku ---------- */
const fx=$('#fx'),fc=fx.getContext('2d');let castice=[],bezi=false;
const SRDCE=['#e8b11f','#c4281a','#f7efdd','#3f8fe0','#ee7f9c'].map(b=>{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.translate(48,46);x.scale(2.35,2.35);const t=()=>{x.beginPath();x.moveTo(0,15);x.bezierCurveTo(-24,-2,-13,-20,0,-8);x.bezierCurveTo(13,-20,24,-2,0,15)};t();x.fillStyle=b;x.fill();x.save();t();x.clip();const g=x.createRadialGradient(-6,-9,1,0,0,22);g.addColorStop(0,'#fffc');g.addColorStop(.25,'#fff3');g.addColorStop(.6,'#0000');g.addColorStop(1,'#0007');x.fillStyle=g;x.fillRect(-24,-24,48,48);x.restore();return c});
function srdicka(n=60,x=innerWidth/2,y=innerHeight*.7){
 if(klid)n=12;const top=$('dialog[open]');(top||document.body).appendChild(fx);
 const d=Math.min(devicePixelRatio||1,2);fx.width=innerWidth*d;fx.height=innerHeight*d;fc.setTransform(d,0,0,d,0,0);
 for(let i=0;i<n;i++){const u=-Math.PI/2+(nah(2)-1)*1.1,s=6+nah(13);castice.push({x,y,vx:Math.cos(u)*s,vy:Math.sin(u)*s,r:20+nah(34),a:nah(6),va:nah(.2)-.1,z:1,b:SRDCE[i%5]})}
 if(!bezi){bezi=true;requestAnimationFrame(krok)}}
function krok(){fc.clearRect(0,0,innerWidth,innerHeight);castice=castice.filter(p=>p.z>0&&p.y<innerHeight+40);
 for(const p of castice){p.x+=p.vx;p.y+=p.vy;p.vy+=.22;p.vx*=.985;p.vy*=.985;p.a+=p.va;p.z-=.006;fc.save();fc.globalAlpha=Math.min(1,p.z*2.5);fc.translate(p.x,p.y);fc.rotate(Math.sin(p.a)*.6);fc.scale(.35+.65*Math.abs(Math.cos(p.a*1.4)),1);fc.drawImage(p.b,-p.r/2,-p.r/2,p.r,p.r);fc.restore()}
 if(castice.length)requestAnimationFrame(krok);else{bezi=false;fc.clearRect(0,0,innerWidth,innerHeight)}}

/* ---------- ohňostroj (okno i závěr) ---------- */
const ZAR={};function zare(b){if(ZAR[b])return ZAR[b];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.14,'#fff');g.addColorStop(.3,b);g.addColorStop(.5,b+'55');g.addColorStop(1,b+'00');x.fillStyle=g;x.fillRect(0,0,64,64);return ZAR[b]=c}
const OBA=['#ffd24a','#ff6a45','#6fc3ff','#ff7fb0','#8dea8a','#c79bff'];
class Ohne{constructor(c,o={}){this.c=c;this.x=c.getContext('2d');this.o=Object.assign({m:1,zvuk:true,zar:null,g:.03},o);this.ra=[];this.ji=[];this.n=0;this.b=false;this.W=0}
 vel(){const r=this.c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);const w=this.c.clientWidth,h=this.c.clientHeight;if(w===this.W&&h===this.H)return;this.W=w;this.H=h;this.c.width=w*d;this.c.height=h*d;this.x.setTransform(d,0,0,d,0,0)}
 odpal(x,y,x0,y0){this.vel();const m=this.o.m;this.ra.push({x:x0??this.W/2+(x-this.W/2)*.7,y:y0??this.H*.9,cx:x,cy:y,t:0,typ:this.n++%4});if(this.o.zvuk)hraj('raketa',.5,.9+nah(.25));if(!this.b){this.b=true;this.p=0;requestAnimationFrame(t=>this.kr(t))}}
 vybuch(r){const m=this.o.m,b=OBA[nah(6)|0],b2=OBA[nah(6)|0],P=(vx,vy,z,s,q)=>this.ji.push({x:r.cx,y:r.cy,px:r.cx,py:r.cy,vx:vx*m,vy:vy*m,z:1,u:z,s:s*m,b:q,j:nah(1)<.3});if(this.o.zvuk)hraj('bum'+(nah(3)|0),.75,.9+nah(.25));if(this.o.zar)this.o.zar(b,1);
  if(r.typ===2){for(let i=0;i<110;i++){const u=i/110*6.283;P(16*Math.sin(u)**3*.27,-(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))*.27,.0085,13,'#ff7fb0')}for(let i=0;i<30;i++)P(nah(2)-1,nah(2)-1,.02,9,'#ffd24a')}
  else if(r.typ===1){for(let i=0;i<70;i++){const u=nah(6.283),v=2.2+nah(3.2);P(Math.cos(u)*v,Math.sin(u)*v-1,.0075,12,'#ffd24a')}}
  else{for(let k=0;k<3;k++)for(let i=0;i<34;i++){const u=i/34*6.283+k*.1,v=(1.9+k*1.5)*(.94+nah(.12));P(Math.cos(u)*v,Math.sin(u)*v,.0105,11+k,k%2?b2:b)}}}
 kr(t){const d=Math.min(2.4,(t-(this.p||t))/16.7)||1;this.p=t;const x=this.x,{W,H}=this;x.globalCompositeOperation='destination-out';x.globalAlpha=1;x.fillStyle=`rgba(0,0,0,${1-.8**d})`;x.fillRect(0,0,W,H);x.globalCompositeOperation='lighter';
  this.ra=this.ra.filter(r=>{r.t+=.021*d;const k=1-(1-r.t)**2,X=r.x+(r.cx-r.x)*r.t+Math.sin(r.t*22)*1.5,Y=r.y+(r.cy-r.y)*k,s=15*this.o.m;x.globalAlpha=.95;x.drawImage(zare('#ffd24a'),X-s/2,Y-s/2,s,s);if(nah(1)<.7)this.ji.push({x:X,y:Y,px:X,py:Y,vx:nah(.5)-.25,vy:nah(.6),z:.5,u:.025,s:6*this.o.m,b:'#ff6a45'});if(r.t>=1){this.vybuch(r);return false}return true});
  this.ji=this.ji.filter(p=>{p.x+=p.vx*d;p.y+=p.vy*d;p.vx*=.972**d;p.vy=p.vy*.972**d+this.o.g*this.o.m*d;p.z-=p.u*d;if(p.z<=0)return false;const s=p.s*(.45+.55*p.z);x.globalAlpha=Math.min(1,p.z*1.7)*(p.j&&p.z<.5?(nah(1)<.5?.15:1):1);x.drawImage(zare(p.b),p.x-s/2,p.y-s/2,s,s);return true});x.globalAlpha=1;
  if(this.ra.length||this.ji.length)requestAnimationFrame(q=>this.kr(q));else{this.b=false;let n=0;const z=()=>{x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,W,H);if(this.b)return;if(++n<30)requestAnimationFrame(z);else x.clearRect(0,0,W,H)};z()}}}

/* ---------- obálka ---------- */
{const h=$('.vystrizky');let n=0;['CO SE','DO KNIHY','NEVEŠLO'].forEach(s=>{const r=document.createElement('span');r.setAttribute('aria-hidden','true');[...s].forEach(c=>{if(c===' '){r.append(document.createElement('b'));return}const i=document.createElement('i');i.style.cssText=`background-position:${n%6*20}% ${(n/6|0)*50}%;--dx:${((n*53)%90)-45}vw;--dr:${((n*97)%240)-120}deg;animation-delay:${150+n*75}ms`;r.append(i);n++});h.append(r)})}
function otevri(){if(!document.body.classList.contains('zavreno'))return;hraj('papir',.8);hraj('otevrit',.8,1,.15);document.body.classList.add('otevreno');document.body.classList.remove('zavreno');srdicka(40);setTimeout(()=>$('#obalka').remove(),klid?50:1450);
 setTimeout(()=>['klik','opona','lampy','fanfara','kostel','auta','silvestr','motorka','deskovky','toasty','rajska','obchod','disc','dia','spravne','spatne','vyhra','cvak','karta','pisek','oko','raketa','bum0','bum1','bum2'].reduce((p,n)=>p.then(()=>nacti(n)),Promise.resolve()),900)}
$('#otevrit').onclick=otevri;

/* ---------- kino ---------- */
{const f=$('#film'),j=$('#jeviste'),L=$('.opona.l'),P=$('.opona.p');let casovac,st=0,cil=0,an=0;
 const kresli=()=>{const q=Math.round(st*19)/19*100+'% 0';L.style.backgroundPosition=P.style.backgroundPosition=q};
 const hyb=k=>{cil=k;cancelAnimationFrame(an);if(klid){st=k;return kresli()}hraj('opona',.7);const o=st,t0=performance.now(),d=2100*Math.abs(k-o)||1;(function g(t){const u=Math.min(1,Math.max(0,(t-t0)/d));st=o+(k-o)*u;kresli();if(u<1)an=requestAnimationFrame(g)})(t0)};
 $$('.vstupenka').forEach(b=>b.onclick=()=>{hudba(null);$$('.vstupenka').forEach(q=>q.classList.toggle('hraje',q===b));clearTimeout(casovac);const uz=j.classList.contains('hraje-se');f.pause();j.classList.remove('hraje-se');$('#tabule').textContent='Ticho v sále…';if(uz)hyb(0);
  /* video se musí „odemknout“ hned v klepnutí, jinak ho iPhone nepustí se zvukem */
  f.src=`video/${b.dataset.v}.mp4`;f.dataset.k=b.dataset.v;f.muted=true;const o=f.play();if(o)o.then(()=>{f.pause();f.currentTime=0}).catch(()=>{});
  setTimeout(()=>hraj('fanfara',.6),uz?1500:250);
  casovac=setTimeout(()=>{j.classList.add('hraje-se');hyb(1);f.muted=false;try{f.currentTime=0}catch(e){}setTimeout(()=>{const p=f.play();if(p)p.catch(()=>{})},klid?0:900)},klid?100:(uz?3300:2100));
  j.scrollIntoView({behavior:klid?'auto':'smooth',block:'center'})});
 f.onplay=()=>hudba(null);
 f.onended=()=>{j.classList.remove('hraje-se');hyb(0);srdicka(60);const druhy=f.dataset.k==='babicka'?'dědu':'babičku';$('#tabule').textContent=nbsp(`Konec. Máme tu ještě vzkaz pro ${druhy}.`)}}

/* ---------- pokoj ---------- */
const MIST={"zvon":[23.818,26.0,4.364,3.818],"auto":[48.0,43.636,22.364,9.818],"moto":[27.636,47.03,14.273,6.424],"toustovac":[10.545,59.273,27.545,11.03],"toasty":[15.909,53.576,15.0,8.727],"hrnec":[63.273,59.758,35.273,13.152],"taska":[0.0,62.303,27.909,24.788],"disk":[72.727,78.667,23.727,8.606],"kostka":[41.545,63.03,39.182,27.939],"stul":[66.364,73.455,33.636,20.424]};
const VZP={kostel:'Bim, bam, bim, bam!',auta:'Drc, drc, drc po kostkách.',silvestr:'Prásk! Bum! A znova!',motorka:'Brrrm! Děda startuje.',deskovky:'Hoď ještě jednou, tohle neplatí!',toasty:'Cink! Kdo si vezme první?',rajska:'Blub, blub. Rajská je skoro hotová.',obchod:'Šust. Rohlíky, mléko a něco sladkého.',disc:'Fííí… a babička trefila koš.'};
{const P=$('#pokoj'),O={},kl=(n,t='img')=>{const e=document.createElement(t),m=MIST[n];if(t==='img'){e.src=`g/${n}.webp`;e.alt='';e.loading='lazy'}else e.className=n;e.style.cssText=`left:${m[0]}%;top:${m[1]}%;width:${m[2]}%;height:${m[3]}%`;P.append(e);return O[n]=e};
 kl('zvon').style.transformOrigin='50% 4%';kl('moto').style.transformOrigin='25% 88%';kl('auto');const u=document.createElement('img');u.src='g/uvnitr.webp';u.alt='';u.className='plna';u.loading='lazy';P.append(u);
 kl('stul').style.opacity=0;kl('toasty');kl('toustovac');kl('hrnec');const pa=document.createElement('div');pa.className='para';pa.innerHTML='<i></i><i></i><i></i><i></i>';P.append(pa);kl('kostka','div');kl('taska').style.transformOrigin='50% 96%';kl('disk');
 const ohn=new Ohne($('#okno'),{m:.42,zvuk:false,zar:null});const W=()=>P.clientWidth,E='cubic-bezier(.3,.1,.3,1)';
 const an=(n,k,d,o={})=>{if(klid)return;O[n].getAnimations().forEach(a=>a.cancel());return O[n].animate(k,Object.assign({duration:d,easing:'linear'},o))};
 const HYB={
  kostel(){const k=[];for(let i=0;i<=44;i++){const t=i/44;k.push({transform:`rotate(${Math.sin(t*Math.PI*8)*34*(1-t)**.6*Math.min(1,t*9)}deg)`})}an('zvon',k,5200)},
  auta(){const w=W(),k=[];for(let i=0;i<=60;i++){const t=i/60,x=t<.5?w*.62*(t/.5)**1.7:-w*.78*(1-(t-.5)/.5)**1.7;k.push({transform:`translate(${x}px,${i%60?(nah(3.2)-1.6):0}px) rotate(${i%60?nah(1.4)-.7:0}deg)`,offset:t});if(i===30)k.push({transform:`translate(${-w*.78}px,0)`,offset:.5001})}an('auto',k,3500)},
  motorka(){const w=W();an('moto',[{transform:'none'},...[1,2,3,4,5,6].map(i=>({transform:`translateY(${i%2?-1.5:.5}px)`,offset:i*.03})),{transform:'rotate(-24deg)',offset:.27},{transform:`translateX(${w*.3}px) rotate(-16deg)`,offset:.42},{transform:`translateX(${w*.75}px) rotate(0)`,offset:.56},{transform:`translateX(${-w*.5}px)`,offset:.561},{transform:'none',offset:.95},{transform:'none'}],3900)},
  silvestr(){const b=P.getBoundingClientRect(),w=P.clientWidth,h=P.clientHeight;if(!klid)for(let i=0;i<8;i++)setTimeout(()=>ohn.odpal(w*(.27+nah(.5)),h*(.11+nah(.13)),w*(.35+nah(.3)),h*.38),i*430)},
  deskovky(){const e=O.kostka;if(klid)return;clearInterval(e._t);let i=0;e.style.backgroundPosition='0 0';e._t=setInterval(()=>{i++;e.style.backgroundPosition=i/17*100+'% 0';if(i>=17)clearInterval(e._t)},50)},
  toasty(){an('toasty',[{transform:'translateY(34%)',easing:'cubic-bezier(0,.6,.3,1)'},{transform:'translateY(-120%) rotate(7deg)',offset:.32,easing:'cubic-bezier(.6,0,.9,.5)'},{transform:'translateY(8%)',offset:.62,easing:'ease-out'},{transform:'translateY(-14%)',offset:.76,easing:'ease-in'},{transform:'none'}],1150)},
  rajska(){pa.classList.add('vic');setTimeout(()=>pa.classList.remove('vic'),3000);an('hrnec',[0,1,-1,1,-1,1,-1,1,-1,0].map(q=>({transform:`rotate(${q*.7}deg) translateY(${Math.abs(q)*-.6}%)`})),900,{iterations:2})},
  obchod(){an('taska',[{transform:'none'},{transform:'scale(1.05,.93)',offset:.15},{transform:'translateY(-7%) scale(.97,1.05) rotate(-3deg)',offset:.35},{transform:'scale(1.04,.95) rotate(2deg)',offset:.6},{transform:'rotate(-1deg)',offset:.8},{transform:'none'}],900)},
  disc(){const w=W();an('stul',[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.9},{opacity:0}],2900);an('disk',[{transform:'none',easing:'cubic-bezier(.3,0,.6,1)'},{transform:`translate(${-w*.2}px,${-w*.45}px) scale(.72) rotate(-16deg)`,offset:.22},{transform:`translate(${-w*.5}px,${-w*.86}px) scale(.3) rotate(9deg)`,offset:.46},{transform:`translate(${-w*.28}px,${-w*.74}px) scale(.36) rotate(14deg)`,offset:.6},{transform:`translate(${w*.08}px,${-w*.2}px) scale(.8) rotate(-8deg)`,offset:.84,easing:'ease-out'},{transform:'translateY(-3%)',offset:.95},{transform:'none'}],2900)}};
 const BODY=[['silvestr',[64,8.4,12.6,20.6],'Věž na kopci','50%','34%'],['kostel',[19.5,12,13.4,37],'Kostel','48%','42%'],['auta',MIST.auto,'Auto na dlažbě','50%','55%'],['motorka',MIST.moto,'Motorka','50%','45%'],['toasty',[12,53.6,24,12],'Topinkovač','46%','66%'],['rajska',MIST.hrnec,'Hrnec s rajskou','50%','56%'],['deskovky',[26,73.5,46,17],'Desková hra','36%','62%'],['obchod',[0,63.5,27.8,23.4],'Taška s nákupem','50%','64%'],['disc',MIST.disk,'Létající disk','50%','42%']];
 const nal=new Set();BODY.forEach(([k,m,t,px,py])=>{const b=document.createElement('button');b.className='bod';b.setAttribute('aria-label',t);b.style.cssText=`left:${m[0]}%;top:${m[1]}%;width:${m[2]}%;height:${m[3]}%;--px:${px};--py:${py}`;P.append(b);
  b.onclick=()=>{hraj(k,.95);HYB[k]();const p=$('#listek p');p.textContent=nbsp(VZP[k]);p.classList.remove('nove');void p.offsetWidth;p.classList.add('nove');b.classList.add('nalezeno');const pred=nal.size;nal.add(k);$('#nalez').textContent=nal.size<9?`Rozezněli jste ${nal.size} z 9`:'Celý pokoj hraje!';if(pred===8&&nal.size===9)setTimeout(()=>{hraj('vyhra',.8);srdicka(90)},2200)}})}

/* ---------- velká fotka ---------- */
let sada=[],kde=0;const dF=$('#foto');
function ukaz(s,i){sada=s;kde=(i+s.length)%s.length;const id=s[kde];$('#fotoI').src=`foto/${id}.webp`;$('#fotoI').alt=FOTKY[id];$('#fotoT').textContent=nbsp(FOTKY[id]);if(!dF.open)dF.showModal();new Image().src=`foto/${s[(kde+1)%s.length]}.webp`}
$('#fZpet').onclick=()=>ukaz(sada,kde-1);$('#fDal').onclick=()=>ukaz(sada,kde+1);
dF.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')ukaz(sada,kde-1);if(e.key==='ArrowRight')ukaz(sada,kde+1)});
{let sx=null;dF.addEventListener('touchstart',e=>{sx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});dF.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60)ukaz(sada,kde+(d<0?1:-1));sx=null})}
$$('[data-zavri]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('close',()=>{if(d.contains(fx))document.body.appendChild(fx)}));

/* ---------- promítačka ---------- */
{const Z=[22.111, 20.161, 55.667, 48.065];let m='r',i=0,sam=null,krokZ=0,cilZ=0,be=false,vet=null;const pl=$('#platno'),im=$('#diaI'),z=$('#zas'),pr=$('.promitacka');z.style.cssText=`left:${Z[0]}%;top:${Z[1]}%;width:${Z[2]}%;height:${Z[3]}%`;
 const toc=()=>{if(krokZ===cilZ){be=false;return}krokZ+=Math.sign(cilZ-krokZ);z.style.backgroundPosition=(((krokZ%8)+8)%8)/7*100+'% 0';setTimeout(toc,Math.abs(cilZ-krokZ)>10?18:34)};
 const otoc=k=>{cilZ+=k*8;if(!be){be=true;toc()}};
 let poradi=0;
 function dej(k,zvuk=true){const s=PORADI[m];i=(k+s.length)%s.length;const id=s[i],n=new Image(),moje=++poradi,t0=performance.now();if(zvuk){hraj('dia',.9);pr.classList.remove('cuk');void pr.offsetWidth;pr.classList.add('cuk')}pl.classList.remove('meni');pl.classList.add('svetlo');im.style.visibility='hidden';
  $('#diaC').textContent=`${i+1} z ${s.length}`;const hotovo=()=>setTimeout(()=>{if(moje!==poradi)return;im.src=n.src;im.alt=FOTKY[id];im.style.visibility='';pl.classList.remove('svetlo');void pl.offsetWidth;pl.classList.add('meni');$('#diaT').textContent=nbsp(FOTKY[id]);new Image().src=`foto/${s[(i+1)%s.length]}.webp`},zvuk?Math.max(0,190-(performance.now()-t0)):0);n.onload=hotovo;n.onerror=hotovo;n.src=`foto/${id}.webp`}
 const zapni=()=>{if(!vet)vet=smyc('vetrak',.3,.8)},stop=()=>{clearInterval(sam);sam=null;hudba(null);$('#diaS').textContent='Pustit samo';$('#diaS').setAttribute('aria-pressed','false')};
 $('#diaD').onclick=()=>{zapni();if(sam)stop();otoc(1);dej(i+1)};$('#diaZ').onclick=()=>{zapni();if(sam)stop();otoc(-1);dej(i-1)};
 $('#diaS').onclick=()=>{if(sam)return stop();zapni();hudba('promitani',.55);$('#diaS').textContent='Zastavit';$('#diaS').setAttribute('aria-pressed','true');otoc(1);dej(i+1);sam=setInterval(()=>{otoc(1);dej(i+1)},5200)};
 $$('.zalozky button').forEach(b=>b.onclick=()=>{zapni();m=b.dataset.m;$$('.zalozky button').forEach(q=>q.setAttribute('aria-pressed',q===b));otoc(6);dej(0)});
 pl.onclick=()=>{if(sam)stop();ukaz(PORADI[m],i)};
 new IntersectionObserver(e=>{if(!e[0].isIntersecting){if(sam)stop();if(vet){vet.stop();vet=null}}}).observe($('.promitani'));dej(0,false)}

/* ---------- posuvník času ---------- */
{let p=50;$('#casR').oninput=e=>{const v=+e.target.value;$('#casP').style.setProperty('--x',v+'%');if(Math.abs(v-p)>=9){p=v;hraj('klik',.35,.9+v/300)}}}

/* ---------- písek ---------- */
{const c=$('#pisekC'),x=c.getContext('2d',{willReadFrequently:true});const W=c.width=900,H=c.height=675;let hotovo=false,posl=null,tah=0,sm=null;const im=new Image();im.onload=()=>{if(!tah&&!hotovo)x.drawImage(im,0,0,W,H)};x.fillStyle='#cfae72';x.fillRect(0,0,W,H);im.src='g/pisek.webp';
 const bod=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
 const ticho=()=>{if(sm){sm.stop(.25);sm=null}};
 function konec(){if(hotovo)return;hotovo=true;ticho();c.style.opacity=0;c.style.pointerEvents='none';$('#setrit').style.display='none';hraj('vlna',.9);setTimeout(()=>hraj('spravne',.5),1500);$('#pisekRada').textContent=nbsp('N, H, B, D. Zakynthos 2015. Vlna to smyla, ale my si to pamatujeme.')}
 const cara=(a,b,w,s,o,dx=0,dy=0)=>{x.globalCompositeOperation=o;x.strokeStyle=s;x.lineWidth=w;x.beginPath();x.moveTo(a[0]+dx,a[1]+dy);x.lineTo(b[0]+dx+.1,b[1]+dy);x.stroke()};
 function tri(e){if(!posl||hotovo)return;const b=bod(e);x.lineCap='round';cara(posl,b,122,'rgba(90,58,16,.10)','source-atop',4,6);cara(posl,b,112,'rgba(255,240,200,.20)','source-atop',-4,-5);cara(posl,b,98,'rgba(0,0,0,.45)','destination-out');cara(posl,b,84,'#000','destination-out');
  if(sm)sm.hlas(Math.min(.8,Math.hypot(b[0]-posl[0],b[1]-posl[1])/30));posl=b;if(++tah%14===0){const d=x.getImageData(0,0,W,H).data;let n=0,q=0;for(let i=3;i<d.length;i+=640){q++;if(d[i]<60)n++}if(n/q>.55)konec()}}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);posl=bod(e);if(!sm)sm=smyc('pisek',.3,.05);tri(e)};c.onpointermove=tri;c.onpointerup=c.onpointercancel=()=>{posl=null;ticho()};$('#setrit').onclick=konec}

/* ---------- oči ---------- */
{const p=$('#ociP');const uvnitr=(x,y)=>{const a=(x-.5)*2.5,b=(.47-y)*2.55;return (a*a+b*b-1)**3-a*a*b**3<0};const oka=[];let sem=7;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
 for(let k=0;k<6000&&oka.length<58;k++){const r=k<300?.08:k<1500?.058:.036,x=rnd(),y=rnd();if(!uvnitr(x,y)||oka.some(o=>Math.hypot(o.x-x,(o.y-y)*.95)<(o.r+r)*.95))continue;const e=document.createElement('div');e.className='oko';e.style.cssText=`left:${x*100}%;top:${y*100}%;width:${r*200}%;aspect-ratio:1`;e.innerHTML='<i></i>';p.append(e);const o={x,y,r,e,i:e.firstChild,a:0,b:.6,va:0,vb:0,t:.05+rnd()*.05};oka.push(o);e.onclick=()=>{hraj('oko',.8,1.5-r*8);e.classList.remove('mrk');void e.offsetWidth;e.classList.add('mrk');o.va=rnd()*1.4-.7;o.vb=-.5}}
 /* zorničky mají setrvačnost a tíhu jako opravdové plastové oči */
 let vidno=false,cas=-1e9,kx=0,ky=0,sy=scrollY,be=false;const krok=()=>{if(!vidno){be=false;return}const R=p.getBoundingClientRect(),sl=performance.now()-cas<1800,ds=Math.max(-60,Math.min(60,scrollY-sy));sy=scrollY;for(const o of oka){if(sl){const dx=kx-(R.left+o.x*R.width),dy=ky-(R.top+o.y*R.height),d=Math.hypot(dx,dy)||1,m=Math.min(1,d/(o.r*R.width*1.2));o.va+=(dx/d*m-o.a)*o.t;o.vb+=(dy/d*m-o.b)*o.t;o.va*=.82;o.vb*=.82}else{o.vb+=.02;o.va*=.985;o.vb*=.985}o.vb+=ds*.006;o.a+=o.va;o.b+=o.vb;const q=Math.hypot(o.a,o.b);if(q>1){const nx=o.a/q,ny=o.b/q,v=o.va*nx+o.vb*ny;o.a=nx;o.b=ny;if(v>0){o.va-=1.5*v*nx;o.vb-=1.5*v*ny}}o.i.style.transform=`translate(${o.a*35}%,${o.b*35}%)`}requestAnimationFrame(krok)};
 new IntersectionObserver(z=>{vidno=z[0].isIntersecting;if(vidno&&!be){be=true;sy=scrollY;krok()}}).observe(p);
 const s=e=>{if(!vidno)return;const t=e.touches?e.touches[0]:e;cas=performance.now();kx=t.clientX;ky=t.clientY};
 addEventListener('pointermove',s,{passive:true});addEventListener('touchmove',s,{passive:true});addEventListener('pointerdown',s,{passive:true})}

/* ---------- závěrečný ohňostroj ---------- */
{const c=$('#ohen'),zc=$('#zar'),zx=zc.getContext('2d'),zi=new Image();let vid=false,auto=0,sv=0,ba='#ffffff',be=false;const TON={};
 const ton=b=>{if(TON[b])return TON[b];const k=document.createElement('canvas');k.width=1200;k.height=525;const x=k.getContext('2d');x.drawImage(zi,0,0,1200,525);x.globalCompositeOperation='multiply';x.fillStyle=b;x.fillRect(0,0,1200,525);return TON[b]=k};
 const kr=()=>{zx.clearRect(0,0,1200,525);if(sv<.02||!vid){be=false;sv=0;return}zx.globalAlpha=Math.min(1,sv)*(.85+nah(.15));zx.drawImage(ton(ba),0,0);sv*=.945;requestAnimationFrame(kr)};
 const O=new Ohne(c,{m:Math.min(1.5,Math.max(1,innerWidth/800)),zar(b){if(!zi.complete||!zi.naturalWidth)return;ba=b;sv=1;if(!be){be=true;kr()}}});
 c.onclick=e=>{const r=c.getBoundingClientRect();O.odpal(e.clientX-r.left,Math.min(e.clientY-r.top,r.height*.55));if(vid)hudba('konec',.42)};
 new IntersectionObserver(e=>{vid=e[0].isIntersecting;O.vel();if(vid){if(!zi.src)zi.src='g/zar.webp';if(!document.body.classList.contains('zavreno')&&!$('dialog[open]'))hudba('konec',.42);if(!auto&&!klid){auto=1;[.28,.74,.5].forEach((q,i)=>setTimeout(()=>vid&&O.odpal(O.W*q,O.H*(.33+i*.04)),900+i*750))}}else if(hudJ==='konec')hudba(null)},{threshold:.35}).observe(c)}

/* ---------- nabídka ---------- */
$('#menuB').onclick=()=>{hraj('papir',.5);$('#menu').showModal()};
$$('#menu a').forEach(a=>a.onclick=e=>{e.preventDefault();$('#menu').close();$(a.getAttribute('href')).scrollIntoView({behavior:klid?'auto':'smooth'})});
$('#zvuk').onclick=e=>{zvukOn=!zvukOn;if(A())hlavni.gain.setTargetAtTime(zvukOn?1:0,ac.currentTime,.05);e.target.setAttribute('aria-pressed',zvukOn);e.target.textContent='Zvuky: '+(zvukOn?'zapnuté':'vypnuté')};
$$('.cesty a').forEach(a=>a.onclick=e=>{e.preventDefault();hraj('klik',.6);$(a.getAttribute('href')).scrollIntoView({behavior:klid?'auto':'smooth'})});

/* ============ HRY ============ */
const dH=$('#hra'),P=$('#hraP'),R=t=>$('#hraR').textContent=nbsp(t);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const znovu=(f,t='Hrát znovu')=>{const b=el('button','tl',t);b.onclick=()=>f();return b};
const vyhra=t=>{R(t);hraj('vyhra',.8);srdicka(100)};
let bezHra=0;dH.addEventListener('close',()=>{bezHra++;P.innerHTML='';hudba(null);zavriHru.forEach(f=>f());zavriHru.length=0});const zavriHru=[];
const HJ={"h_moto":[760,803,61,67,716,752],"h_kolo":[300,300,12,10,287,289],"h_buchta":[300,247,28,33,271,217],"h_kuzel":[420,271,17,21,402,246],"h_bab_klid":[520,624,150,27,409,599],"h_bab_napr":[520,624,16,31,383,599],"h_bab_hod":[520,624,127,33,519,599],"h_kos":[420,678,26,19,393,667],"h_disk":[300,128,17,29,282,96],"h_strom":[560,786,38,27,508,751],"h_mrak0":[500,198,38,33,456,172],"h_mrak1":[500,198,37,33,463,172],"h_mrak2":[500,198,41,31,454,177],"h_ulice":[3200,720,136,651],"h_zeme":[3200,280,0,194],"h_kopce":[2000,425,127,424],"h_louka":[2000,1000],"kola":[[0.21923076923076926,0.8718268033336527,0.33026315789473687],[0.8192307692307693,0.8718268033336527,0.33026315789473687]]};const OBR={};const obr=n=>OBR[n]||(OBR[n]=new Promise(o=>{const i=new Image();i.onload=()=>{OBR[n].i=i;(i.decode?i.decode():Promise.resolve()).then(()=>o(i),()=>o(i))};i.onerror=()=>o(i);i.src=`g/${n}.webp`}));const nactiO=L=>Promise.all(L.map(obr)),G=n=>OBR[n].i;
function platnoHry(h){const c=el('canvas','platnoH'),x=c.getContext('2d'),d=Math.min(devicePixelRatio||1,2),W=Math.min(innerWidth*.94,760),H=Math.max(260,Math.min(h,innerHeight-230));c.style.height=H+'px';c.style.width=W+'px';c.width=W*d;c.height=H*d;x.scale(d,d);x.imageSmoothingQuality='high';return[c,x,W,H]}
function smycka(f){const id=++bezHra;let p=0,zb=0;const k=t=>{if(id!==bezHra)return;if(p)zb=Math.min(100,zb+t-p);p=t;let n=0;while(zb>=16.6){zb-=16.6;n++}if(f(n)!==false)requestAnimationFrame(k)};requestAnimationFrame(k)}
const stinE=(x,X,Y,r,a=.28)=>{x.save();x.translate(X,Y);x.scale(1,.2);const g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(20,10,20,${a})`);g.addColorStop(1,'rgba(20,10,20,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.restore()};
const obloha=(x,W,H,a,b,c)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(.6,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,W,H)};
const slunce=(x,X,Y,r)=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'#fffbe6');g.addColorStop(.13,'#fff3b8');g.addColorStop(.17,'#ffe89a88');g.addColorStop(1,'#ffe89a00');x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)};
const HRY={
 motorka:['Děda na motorce',async function(){P.innerHTML='';R('Chystám silnici…');const id0=++bezHra;await nactiO(['h_moto','h_kolo','h_buchta','h_kuzel','h_ulice','h_zeme','h_kopce','h_mrak0','h_mrak1','h_mrak2']);if(id0!==bezHra||!dH.open)return;
  const [c,x,W,H]=platnoHry(420);P.append(c);const zem=H*.8,MX=Math.min(120,W*.27),U=H*.185,mw=H*.36,ms=mw/HJ.h_moto[0],K=HJ.kola,mh=mw*HJ.h_moto[1]/HJ.h_moto[0];let y=0,vy=0,v=3.4,s=0,buchty=0,zivoty=3,bl=0,veci=[],dal=260,konec=false,start=false,kolo=0,pop=[],kour=[],jis=[],cas=0;let rek=0;try{rek=+localStorage.getItem('motorka')||0}catch(e){}
  let mot=null;const uklid=()=>{if(mot)mot.stop(.3);mot=null};zavriHru.push(uklid);
  const stav=()=>R(`Buchty: ${buchty}   Životy: ${'♥'.repeat(zivoty)||'0'}   Rekord: ${rek}`);R('Klepnutím děda vyskočí. Začněte klepnutím.');
  const skok=()=>{if(konec)return;if(!start){start=true;stav();hraj('skok',.5);if(!mot)mot=smyc('motor_smycka',.16,.3);hudba('motorka',.5);return}if(y===0){vy=9.6;hraj('skok',.45,1.1)}};
  c.onpointerdown=e=>{e.preventDefault();skok()};c.tabIndex=0;c.setAttribute('aria-label','Hra, skok mezerníkem');c.onkeydown=e=>{if(e.key===' '||e.key==='ArrowUp'){e.preventDefault();skok()}};
  const pas=(n,rych,dno,vys)=>{const i=G(n),w=i.width*vys/i.height,o=((s*rych)%w+w)%w;for(let q=-o;q<W;q+=w)x.drawImage(i,q,dno-vys,w+.6,vys)};
  const kr=()=>{obloha(x,W,zem,'#6fb9e8','#bfe3f2','#ffeac0');slunce(x,W*.8,H*.17,H*.42);
   [[0,.16,.1,.30],[1,.32,.17,.23],[2,.62,.07,.26],[0,.9,.22,.2]].forEach(([k,p,yy,sz],i)=>{const m=G('h_mrak'+k),w=H*sz*1.9,h=w*m.height/m.width,T=W+w*1.4,X=((p*T-s*(.05+i*.012)-cas*.06)%T+T)%T-w*1.2;x.globalAlpha=.95;x.drawImage(m,X,H*yy,w,h)});x.globalAlpha=1;
   {const vys=H*.56,z=HJ.h_kopce;pas('h_kopce',.16,zem+vys*(1-z[3]/z[1])*.0+H*.07,vys)}
   const vz=x.createLinearGradient(0,zem*.45,0,zem);vz.addColorStop(0,'#ffeec800');vz.addColorStop(1,'#ffeec890');x.fillStyle=vz;x.fillRect(0,zem*.45,W,zem*.55);
   {const z=HJ.h_ulice,vys=H*.70;pas('h_ulice',.62,zem-H*.035+vys*(1-z[3]/z[1]),vys)}
   {const z=HJ.h_zeme,sk=(H-zem+H*.05)/(z[3]-z[2]),vys=z[1]*sk;x.fillStyle='#5a5560';x.fillRect(0,zem-H*.03,W,H);pas('h_zeme',1,zem-H*.05-z[2]*sk+vys,vys)}
   const st=x.createLinearGradient(0,zem,0,H);st.addColorStop(0,'#0000');st.addColorStop(1,'#1a0f2088');x.fillStyle=st;x.fillRect(0,zem,W,H-zem);
   const Z=zem+H*.045;
   veci.forEach(o=>{if(o.k==='d'){const i=G('h_kuzel'),w=74,h=w*i.height/i.width;x.drawImage(i,o.x-w/2,Z-h*.86,w,h)}});
   kour=kour.filter(k=>(k.z-=.03)>0);kour.forEach(k=>{k.x-=v*.7;k.y-=.4;x.globalAlpha=k.z*.45;x.fillStyle='#fff';x.beginPath();x.arc(k.x,k.y,k.r*(1.6-k.z),0,7);x.fill()});x.globalAlpha=1;
   if(bl%12<7){stinE(x,MX,Z+2,46*(1-Math.min(.6,y/220)),.45*(1-Math.min(.7,y/200)));x.save();x.translate(MX,Z-y+Math.sin(s*.21)*(start&&!y?.8:0));x.rotate(y?Math.max(-.22,Math.min(.16,-vy*.022)):0);const X0=-mw/2,Y0=-mh+mh*(1-HJ.h_moto[5]/HJ.h_moto[1])*0+mh*.012;
    K.forEach(k=>{const d=k[2]*mw;x.save();x.translate(X0+k[0]*mw,Y0+k[1]*mh);x.rotate(kolo);x.drawImage(G('h_kolo'),-d/2,-d/2,d,d);x.restore()});x.drawImage(G('h_moto'),X0,Y0,mw,mh);x.restore()}
   veci.forEach(o=>{if(o.k==='b'){const i=G('h_buchta'),w=42,h=w*i.height/i.width,yy=Z-o.y-6+Math.sin(cas*.08+o.x*.02)*3;stinE(x,o.x,Z,16,.22);const g=x.createRadialGradient(o.x,yy,4,o.x,yy,30);g.addColorStop(0,'#fff3b0aa');g.addColorStop(1,'#fff3b000');x.fillStyle=g;x.fillRect(o.x-30,yy-30,60,60);x.save();x.translate(o.x,yy);x.rotate(Math.sin(cas*.05+o.x*.01)*.16);x.drawImage(i,-w/2,-h/2,w,h);x.restore()}});
   jis=jis.filter(j=>(j.z-=.035)>0);x.globalCompositeOperation='lighter';jis.forEach(j=>{j.x+=j.vx;j.y+=j.vy;j.vy+=.1;const q=16*j.z;x.globalAlpha=j.z;x.drawImage(zare('#ffd24a'),j.x-q/2,j.y-q/2,q,q)});x.globalCompositeOperation='source-over';x.globalAlpha=1;
   pop=pop.filter(p=>(p.z-=.02)>0);pop.forEach(p=>{p.y-=1;x.globalAlpha=Math.min(1,p.z*2);x.font='32px Ruka';x.textAlign='center';x.lineWidth=6;x.strokeStyle='#fff';x.lineJoin='round';x.strokeText(p.t,p.x,p.y);x.fillStyle='#c4281a';x.fillText(p.t,p.x,p.y)});x.globalAlpha=1;
   if(!start){x.fillStyle='#1b0f12b8';x.fillRect(0,H*.14,W,66);x.fillStyle='#f4c634';x.font=`${Math.min(28,W*.075)}px Slab`;x.textAlign='center';x.fillText('Klepněte a jede se',W/2,H*.14+43)}};
  stav;smycka(n=>{while(n--){cas++;if(!start||konec)continue;s+=v;kolo+=v/(K[0][2]*mw/2);v=Math.min(7,v+.0009);if(mot)mot.rych(.9+v*.09+(y?.22:0));if(y>0||vy>0){y+=vy;vy-=.42;if(y<=0){y=0;vy=0;for(let i=0;i<7;i++)kour.push({x:MX-20+nah(50),y:zem+H*.04,r:5+nah(8),z:.8})}}else if(cas%7===0)kour.push({x:MX-mw*.45,y:zem-H*.01,r:3+nah(4),z:.8});if(bl)bl--;dal-=v;
    if(dal<0){if(Math.random()<.5)veci.push({k:'d',x:W+40});else{const u=Math.random()<.5?30:108;for(let i=0;i<1+(nah(3)|0);i++)veci.push({k:'b',x:W+40+i*48,y:u})}dal=200+nah(150)+v*18}
    veci=veci.filter(o=>{o.x-=v;const dx=Math.abs(o.x-MX);if(o.k==='b'&&dx<40&&o.y>y-12&&o.y<y+mh*.95){buchty++;pop.push({t:'Mňam!',x:MX+34,y:zem-y-mh*.95,z:1});for(let i=0;i<12;i++)jis.push({x:o.x,y:zem-o.y,vx:nah(5)-2.5,vy:nah(4)-3,z:1});hraj('mnam',.7,1+Math.min(.5,buchty*.012));stav();return false}if(o.k==='d'&&dx<27&&y<24&&!bl){zivoty--;bl=84;hraj('naraz',.8);for(let i=0;i<14;i++)kour.push({x:MX+20,y:zem,r:6+nah(12),z:1});stav();if(!zivoty)konec=true}return o.x>-70})}
   kr();if(konec){uklid();hudba(null);const nov=buchty>rek;if(nov){rek=buchty;try{localStorage.setItem('motorka',rek)}catch(e){}}const t=`Snědeno buchet: ${buchty}. ${nov?'Nový rekord!':'Rekord je '+rek+'.'}`;if(buchty)vyhra(t);else R(t);P.append(znovu(HRY.motorka[1],'Jet znovu'));return false}})}],
 disc:['Disc golf',async function(){P.innerHTML='';R('Chystám hřiště…');const id0=++bezHra;await nactiO(['h_louka','h_bab_klid','h_bab_napr','h_bab_hod','h_kos','h_disk','h_strom','h_mrak0','h_mrak1','h_mrak2']);if(id0!==bezHra||!dH.open)return;hudba('disc',.42);
  const [c,x,W,H]=platnoHry(460);P.append(c);const zem=H*.88,BU=56,BX=46,S={x:BX+46,y:zem-90};let kos=0,hody=0,d=null,tah=null,K,ST,stopa=[],ceka=0,hotovo=false,cas=0,poza='klid',pozaT=0,ret=0,lis=[];
  const nove=()=>{const t=[.62,.8,.72,.86,.88][kos];K={x:W*t,y:zem-[92,92,146,92,126][kos]};ST=kos===0?[]:kos===1?[[W*.53,84]]:kos===2?[[W*.46,100]]:kos===3?[[W*.42,92],[W*.64,118]]:[[W*.5,128]];d=null;stopa=[]};
  const stav=()=>R(`Koš ${kos+1} z 5   Hody: ${hody}`);nove();R('Chyťte disk, táhněte dozadu jako prak a pusťte.');
  const bod=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
  const sila=()=>{let dx=tah.a[0]-tah.b[0],dy=tah.a[1]-tah.b[1];const l=Math.hypot(dx,dy)||1,m=Math.min(l,130)/130*(5.4+W/85);return[dx/l*m,dy/l*m,l]};
  c.onpointerdown=e=>{if(d||hotovo||ceka)return;c.setPointerCapture(e.pointerId);const b=bod(e);tah={a:b,b};hraj('klik',.3)};c.onpointermove=e=>{if(tah)tah.b=bod(e)};c.onpointercancel=()=>tah=null;
  c.onpointerup=()=>{if(!tah)return;const [vx,vy,l]=sila();tah=null;if(l<16||vx<=0)return;hody++;stav();stopa=[];d={x:S.x,y:S.y,vx,vy,a:0};poza='hod';pozaT=34;hraj('hod',.8)};
  const krok=o=>{o.x+=o.vx;o.y+=o.vy;o.vy+=.105;o.vx*=.996};
  const disk=(px,py,r=0,k=1)=>{const i=G('h_disk'),w=42*k,h=w*i.height/i.width;x.save();x.translate(px,py);x.rotate(r);x.drawImage(i,-w/2,-h/2,w,h);x.restore()};
  const pahrb=(X,v)=>{if(v<=2)return;const g=x.createLinearGradient(0,zem-v,0,zem+10);g.addColorStop(0,'#86bf67');g.addColorStop(.75,'#6faa55');g.addColorStop(1,'#6faa5500');x.fillStyle=g;x.beginPath();x.moveTo(X-v*1.5-70,zem+9);x.bezierCurveTo(X-v-40,zem+4,X-72,zem-v,X,zem-v);x.bezierCurveTo(X+72,zem-v,X+v+40,zem+4,X+v*1.5+70,zem+9);x.fill();x.strokeStyle='#4f8f4066';x.lineWidth=1.4;for(let i=0;i<26;i++){const q=(i/25-.5)*110,yy=zem-v*Math.max(0,1-(q/78)**2)+4+(i*7%5)*v*.12;x.beginPath();x.moveTo(X+q,yy);x.lineTo(X+q+(i%3-1)*2,yy-5);x.stroke()}};
  const KU=92/1.42;
  const kr=()=>{obloha(x,W,H*.8,'#6cb8ea','#c4e6f4','#fff1c9');slunce(x,W*.2,H*.16,H*.4);[[0,.1,.05,.26],[1,.45,.13,.2],[2,.8,.03,.24]].forEach(([k,p,yy,sz])=>{const m=G('h_mrak'+k),w=H*sz*1.9,T=W+w*1.4,X=((p*T+cas*.12)%T+T)%T-w*1.2;x.drawImage(m,X,H*yy,w,w*m.height/m.width)});
   {const i=G('h_louka'),sw=Math.max(W,(H*1.15)*i.width/i.height*.62),sh=sw*i.height/i.width;x.drawImage(i,(W-sw)*.42,zem-sh*0.8,sw,sh);x.fillStyle='#5f9f4c';const dno=zem-sh*0.8+sh;if(dno<H)x.fillRect(0,dno-1,W,H-dno+2)}
   ST.forEach(([sx,sh])=>{const u=(sh-16)/1.75,i=G('h_strom'),w=2.1*u,h=2.95*u;stinE(x,sx+u*.3,zem+4,u*.95,.35);x.save();x.translate(sx,zem);x.transform(1,0,Math.sin(cas*.02+sx)*.018,1,0,0);x.drawImage(i,-w/2,-h+h*.068,w,h);x.restore()});
   lis=lis.filter(l=>(l.z-=.012)>0);lis.forEach(l=>{l.x+=l.vx+Math.sin(l.z*20)*.5;l.y+=l.vy;l.vy=Math.min(1.4,l.vy+.05);x.save();x.translate(l.x,l.y);x.rotate(l.z*12);x.globalAlpha=Math.min(1,l.z*2);x.fillStyle=l.b;x.beginPath();x.ellipse(0,0,5,2.6,0,0,7);x.fill();x.restore()});
   const zv=zem-K.y-92;pahrb(K.x,zv);const kz=zem-zv,i=G('h_kos'),kw=1.3*KU,kh=2.1*KU;stinE(x,K.x+8,kz+2,34,.35);x.save();x.translate(K.x,kz);if(ret>0){ret--;x.transform(1,0,Math.sin(ret*.9)*ret*.0016,1,0,0)}x.drawImage(i,-kw/2,-kh+kh*.03,kw,kh);if(ceka)disk(0,-KU*.92,0,.9);x.restore();
   const n=pozaT>0?(pozaT--,'hod'):tah?'napr':'klid',bi=G('h_bab_'+n),bw=2*BU,bh=2.4*BU;stinE(x,BX,zem+3,34,.4);x.drawImage(bi,BX-bw/2,zem-bh+bh*.055+(n==='klid'?Math.sin(cas*.06)*.8:0),bw,bh);
   x.fillStyle='#fff';stopa.forEach((q,j)=>{x.globalAlpha=.75*j/stopa.length;x.beginPath();x.arc(q[0],q[1],2.2,0,7);x.fill()});x.globalAlpha=1;
   if(tah){const [vx,vy,l]=sila();if(l>=16&&vx>0){const o={x:S.x,y:S.y,vx,vy};for(let i=0;i<64;i++){krok(o);if(i%4===2){x.globalAlpha=1-i/76;x.fillStyle='#c4281a';x.beginPath();x.arc(o.x,o.y,4.4,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(o.x,o.y,2.4,0,7);x.fill()}}x.globalAlpha=1}}
   if(d)disk(d.x,d.y,Math.sin(d.a)*.16);else if(!ceka&&!hotovo&&!pozaT){if(tah)disk(BX-38,zem-79,-.25);else disk(BX+34,zem-76,0)}};
  smycka(n=>{while(n--){cas++;if(ceka&&!--ceka){if(++kos===5){hotovo=true;kos=4;hudba(null);vyhra(hody<=6?`Pět košů na ${hody} hodů. Šampionka!`:`Pět košů na ${hody} hodů. Příště to půjde líp!`);P.append(znovu(HRY.disc[1]));kr();return false}nove();stav()}
    if(d){krok(d);d.a+=.5;if(stopa.length<200)stopa.push([d.x,d.y]);if(Math.abs(d.x-K.x)<38&&d.y>K.y-28&&d.y<K.y+28){d=null;ceka=82;ret=60;hraj('retezy',.9);hraj('spravne',.45,1,.25);R('Trefa!')}
     else{const st=ST.find(([sx,sh])=>Math.hypot(d.x-sx,d.y-(zem-sh+16))<(sh-16)/1.75*.74);if(st){hraj('strom',.9);for(let i=0;i<16;i++)lis.push({x:d.x+nah(24)-12,y:d.y+nah(20)-10,vx:nah(3)-1.5,vy:-nah(2),z:1,b:['#4f9150','#75b25c','#a8d06a'][i%3]});d=null;R('Strom! Zkuste to obloukem.')}else if(d.y>zem||d.x>W+30||d.x<-30){hraj('trava',.8);d=null;R('Vedle. Disk jste si přinesli zpátky.')}}}}kr()})}],
 zvuky:['Co to bylo?',function(){const N={kostel:'Kostelní zvon',motorka:'Motorka',toasty:'Topinkovač',silvestr:'Ohňostroj',rajska:'Hrnec na plotně',auta:'Auto na kostkách',deskovky:'Hrací kostka'},IK={kostel:'i_zvon',motorka:'moto',toasty:'toustovac',rajska:'hrnec',auta:'auto',deskovky:'i_kostky'},Q=michej(Object.keys(N)).slice(0,6);let i=0,b=0;
  const dal=()=>{if(!dH.open)return;P.innerHTML='';if(i===6){vyhra(b===6?'Šest z šesti! Sluch jako rys.':`Správně ${b} z 6.`);P.append(znovu(HRY.zvuky[1]));return}const k=Q[i];nacti(k);R(zvukOn?`Zvuk ${i+1} z 6. Pusťte si ho a hádejte.`:'Zvuky máte vypnuté. Zapnete je v Obsahu.');const z=el('button','hrajZvuk');z.setAttribute('aria-label','Pustit zvuk');const o=el('img');o.src='g/i_kviz.webp';o.alt='';z.append(o);z.onclick=()=>{hraj(k,.95);z.classList.remove('zni');void z.offsetWidth;z.classList.add('zni')};const v=el('div','kv');let uz=false;michej([k,...michej(Object.keys(N).filter(q=>q!==k)).slice(0,2)]).forEach(q=>{const t=el('button','',N[q]);t.onclick=()=>{if(uz)return;uz=true;const ok=q===k;if(ok)b++;hraj(ok?'spravne':'spatne',.6);if(IK[k])o.src=`g/${IK[k]}.webp`;z.classList.add('odhal');t.classList.add(ok?'ok':'ne');if(!ok)[...v.children].find(w=>w.textContent===N[k]).classList.add('ok');i++;const id=bezHra;setTimeout(()=>{if(id===bezHra)dal()},ok?1500:2300)};v.append(t)});P.append(z,v)};dal()}],
 puzzle:['Puzzle',async function(n=3){P.innerHTML='';R('Přetáhněte dílky prstem na své místo.');const id0=++bezHra,im=await(HRY._foto||(HRY._foto=new Promise(o=>{const i=new Image();i.onload=()=>o(i);i.src='foto/r4703.webp'})));if(id0!==bezHra||!dH.open)return;P.innerHTML='';
  const siroke=innerWidth>=820,W=Math.min(innerWidth*.93,siroke?880:560),bw=siroke?W*.62:Math.min(W,(innerHeight-310)*.78),bh=bw*.75,cw=bw/n,ch=bh/n,TH=siroke?bh+30:bh+Math.max(170,ch*1.7+(n>3?70:20)),x0=siroke?0:(W-bw)/2,j=el('div','jig');j.style.cssText=`width:${W}px;height:${TH}px`;const ds=el('div','deska');ds.style.cssText=`left:${x0}px;top:0;width:${bw}px;height:${bh}px`;ds.append(Object.assign(new Image(),{src:'foto/r4703.webp',alt:''}));j.append(ds);
  const D=Math.min(devicePixelRatio||1,2),mg=Math.min(cw,ch)*.3,hr=(a,b)=>((Math.sin(a*127.1+b*311.7)*43758.5)%1+1)%1>.5?1:-1;let zbyva=n*n,zz=5;
  const hrana=(x,ax,ay,bx,by,sm)=>{if(!sm){x.lineTo(bx,by);return}const dx=bx-ax,dy=by-ay,nx=dy*sm,ny=-dx*sm,b=(t,o)=>[ax+dx*t+nx*o,ay+dy*t+ny*o],c=(...q)=>x.bezierCurveTo(...b(q[0],q[1]),...b(q[2],q[3]),...b(q[4],q[5]));c(.2,.0,.45,-.04,.40,.05);c(.36,.10,.30,.12,.32,.18);c(.34,.27,.66,.27,.68,.18);c(.70,.12,.64,.10,.60,.05);c(.55,-.04,.8,.0,1,0)};
  const poradi=michej([...Array(n*n).keys()]);poradi.forEach((v,ix)=>{const q=v%n,r=v/n|0,c=el('canvas');c.width=(cw+2*mg)*D;c.height=(ch+2*mg)*D;c.style.width=cw+2*mg+'px';c.style.height=ch+2*mg+'px';const x=c.getContext('2d');x.scale(D,D);x.translate(mg,mg);
   const cesta=()=>{x.beginPath();x.moveTo(0,0);hrana(x,0,0,cw,0,r?-hr(q,r+50):0);hrana(x,cw,0,cw,ch,q<n-1?hr(q+90,r):0);hrana(x,cw,ch,0,ch,r<n-1?hr(q,r+51):0);hrana(x,0,ch,0,0,q?-hr(q+89,r):0);x.closePath()};
   cesta();x.save();x.clip();const sk=im.width/bw,ih=im.width*.75,oy=(im.height-ih)/2;x.drawImage(im,(q*cw-mg)*sk,oy+(r*ch-mg)*sk,(cw+2*mg)*sk,(ch+2*mg)*sk,-mg,-mg,cw+2*mg,ch+2*mg);x.lineWidth=5;x.strokeStyle='#ffffff70';x.save();x.translate(1.4,1.6);cesta();x.stroke();x.restore();x.strokeStyle='#00000066';x.save();x.translate(-1.4,-1.6);cesta();x.stroke();x.restore();x.restore();cesta();x.lineWidth=1;x.strokeStyle='#0006';x.stroke();
   const cx=x0+q*cw-mg,cy=r*ch-mg;let px,py;if(siroke){const sl=n>3?3:2,rd=Math.ceil(n*n/sl);px=bw+22+(ix%sl)*(W-bw-22-cw)/(sl-1)-mg;py=(ix/sl|0)*(TH-ch)/(rd-1||1)-mg}else{const na=n===3?5:n===4?6:7,rd=Math.ceil(n*n/na);px=(ix%na)*(W-cw)/(na-1)-mg;py=bh+16+(ix/na|0)*(TH-bh-16-ch)/(rd-1||1)-mg}
   px+=nah(cw*.22)-cw*.11;py+=nah(ch*.2)-ch*.1;px=Math.max(-mg,Math.min(W-cw-mg,px));const dej=()=>c.style.transform=`translate(${px}px,${py}px)`;dej();c.style.zIndex=2;let g=null;
   c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);g=[e.clientX-px,e.clientY-py];c.style.zIndex=++zz;c.classList.add('drzi');hraj('karta',.4,1.2)};
   c.onpointermove=e=>{if(!g)return;px=Math.max(-mg-8,Math.min(W-cw-mg+8,e.clientX-g[0]));py=Math.max(-mg-8,Math.min(TH-ch-mg+8,e.clientY-g[1]));dej()};
   c.onpointerup=c.onpointercancel=()=>{if(!g)return;g=null;c.classList.remove('drzi');if(Math.hypot(px-cx,py-cy)<Math.min(cw,ch)*.36){px=cx;py=cy;dej();c.classList.add('sedi');c.style.zIndex=1;hraj('cvak',.9,.95+nah(.15));if(!--zbyva){setTimeout(()=>vyhra('Hotovo! Všichni jsou zase pohromadě.'),250)}}};
   c._cil=[cx+mg+cw/2,cy+mg+ch/2];c._kde=()=>[px+mg+cw/2,py+mg+ch/2];j.append(c)});
  const rr=el('div','radek');[[3,'9 dílků'],[4,'16 dílků'],[5,'25 dílků']].forEach(([k,t])=>{const q=el('button','tl'+(k===n?'':' druhe'),t);q.onclick=()=>HRY.puzzle[1](k);rr.append(q)});P.append(j,rr)}],
 pexeso:['Pexeso',function(){P.innerHTML='';R('Otočte vždycky dvě kartičky.');const b=el('div','px'),k=michej(['b5844','b6138','b6007','b6080','r5722','r4943'].flatMap(x=>[x,x]));let ot=[],zam=false,naslo=0,tahu=0;
  k.forEach((id,i)=>{const c=el('button');c.setAttribute('aria-label','Kartička '+(i+1));c.innerHTML=`<span><img class="rub" src="g/i_rub.webp" alt=""><img class="lic" src="nahled/${id}.webp" alt=""></span>`;c.onclick=()=>{if(zam||c.classList.contains('ot'))return;hraj('karta',.8,.95+nah(.12));c.classList.add('ot');ot.push([c,id]);if(ot.length<2)return;tahu++;const [q,w]=ot;ot=[];if(q[1]===w[1]){naslo++;setTimeout(()=>{q[0].classList.add('mam');w[0].classList.add('mam');if(naslo===6)vyhra(`Hotovo na ${tahu} pokusů.`);else hraj('spravne',.6)},520)}else{zam=true;setTimeout(()=>{hraj('karta',.5,.85);q[0].classList.remove('ot');w[0].classList.remove('ot');zam=false},1400)}};b.append(c)});P.append(b,znovu(HRY.pexeso[1],'Zamíchat znovu'))}],
 osmi:['Osmisměrka',function(){P.innerHTML='';R('Přejeďte prstem po slově, nebo klepněte na jeho první a poslední písmeno.');const N=10,SL=['OSTRAVA','TOASTY','KUCHYŇ','BUCHTY','PATINCE','RAJSKÁ','GARÁŽ','MODRÁ','DĚDA','MOŘE'].map(s=>s.match(/CH|./g));let g;
  const SM=[[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1],[-1,-1],[-1,1]];
  for(let p=0;p<500;p++){g=Array(N*N).fill('');const ok=SL.every(w=>{for(let t=0;t<200;t++){const [dx,dy]=SM[nah(8)|0],x=nah(N)|0,y=nah(N)|0,ex=x+dx*(w.length-1),ey=y+dy*(w.length-1);if(ex<0||ey<0||ex>=N||ey>=N)continue;if(w.every((c,i)=>{const q=g[(y+dy*i)*N+x+dx*i];return!q||q===c})){w.forEach((c,i)=>g[(y+dy*i)*N+x+dx*i]=c);return true}}return false});if(ok)break}
  const AB='AEIOUKLMNPRSTVZJBHDČŠŘ';g=g.map(c=>c||AB[nah(AB.length)|0]);
  const ob=el('div','osO'),b=el('div','os'),bs=g.map(c=>{const d=el('b','',c);b.append(d);return d}),sl=el('div','slova'),ss=SL.map(w=>{const s=el('span','',w.join(''));sl.append(s);return s});let od=null,posl=null,klep=null,zbyva=SL.length;
  const cara=(a,c)=>{const ax=a%N,ay=a/N|0,cx=c%N,cy=c/N|0,dx=cx-ax,dy=cy-ay,m=Math.max(Math.abs(dx),Math.abs(dy));if(dx&&dy&&Math.abs(dx)!==Math.abs(dy))return[a];return Array.from({length:m+1},(_,i)=>(ay+Math.sign(dy)*i)*N+ax+Math.sign(dx)*i)};
  const BF=['#ffd21f','#7be08a','#79c6ff','#ff9dc0','#ffb05e','#c9a2ff'],tahne=(a,c,o)=>{const l=document.createElementNS(NS,'line'),p=i=>[i%10+.5,(i/10|0)+.5],[x1,y1]=p(a[0]),[x2,y2]=p(a[a.length-1]);l.setAttribute('x1',x1);l.setAttribute('y1',y1);l.setAttribute('x2',x2+.001);l.setAttribute('y2',y2);l.setAttribute('stroke',c);l.setAttribute('stroke-width',.74);l.setAttribute('stroke-linecap','round');l.setAttribute('opacity',o);sv.append(l);return l};let akt=null;const barvi=a=>{if(akt)akt.remove();akt=a.length?tahne(a,'#ffd21f',.75):null};
  const zkus=a=>{const s=a.map(i=>g[i]).join('|'),z=[...a].reverse().map(i=>g[i]).join('|');const k=SL.findIndex((w,i)=>!ss[i].classList.contains('n')&&(w.join('|')===s||w.join('|')===z));if(k<0)return false;ss[k].classList.add('n');tahne(a,BF[zbyva%6],.85);if(--zbyva)hraj('spravne',.6);else vyhra('Všech deset slov. Klobouk dolů!');return true};
  const kd=e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*N|0,y=(e.clientY-r.top)/r.height*N|0;return x<0||y<0||x>=N||y>=N||e.clientX<r.left||e.clientY<r.top?null:y*N+x};
  b.onpointerdown=e=>{const i=kd(e);if(i===null)return;b.setPointerCapture(e.pointerId);od=posl=i;barvi(klep===null?[i]:cara(klep,i))};
  b.onpointermove=e=>{if(od===null)return;const i=kd(e);if(i===null||i===posl)return;posl=i;klep=null;barvi(cara(od,i))};
  b.onpointerup=()=>{if(od===null)return;if(od!==posl){zkus(cara(od,posl));klep=null;barvi([])}else if(klep===null){klep=od;barvi([od])}else{const a=cara(klep,od);if(a.length>1&&zkus(a)){klep=null;barvi([])}else{klep=od;barvi([od])}}od=null};b.onpointercancel=()=>{od=null;barvi([])};
  ob.append(b);const NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 10 10');ob.append(sv);P.append(ob,sl,znovu(HRY.osmi[1],'Nová osmisměrka'))}],
 kviz:['Kvíz',function(){const Q=[['Jakou barvu máte oba nejradši?','Modrou','Zelenou','Růžovou'],['Kde děda tráví nejvíc času?','V garáži','V posilovně','Na zumbě'],['A kde babička?','V kuchyni','V kasinu','V kosmu'],['Co děda nejradši čte?','Detektivky','Jízdní řády','Návody k pračce'],['Oblíbené jídlo dědy?','Buchty','Suši','Celer'],['A oblíbené jídlo babičky?','Segeťák','Hranolky','Kaviár'],['Ve kterém městě jste se při práci poznali?','V Ostravě','V Praze','V Las Vegas'],['Kolik máte vnoučat?','Čtyři','Dvě','Už to nepočítáme']];let i=0,b=0;
  const dal=()=>{P.innerHTML='';if(i===Q.length){vyhra(b===8?'Osm z osmi! Znáte se dokonale.':`Správně ${b} z 8. To chce ještě jednou probrat u kafe.`);P.append(znovu(HRY.kviz[1]));return}const [o,s,...n]=Q[i];R(`${i+1}. ${o}`);const k=el('div','kv');let uz=false;michej([s,...n]).forEach(t=>{const q=el('button','',nbsp(t));q.onclick=()=>{if(uz)return;uz=true;const ok=t===s;if(ok)b++;hraj(ok?'spravne':'spatne',.6);q.classList.add(ok?'ok':'ne');if(!ok)[...k.children].find(z=>z.textContent===nbsp(s)).classList.add('ok');i++;setTimeout(dal,ok?1000:2000)};k.append(q)});P.append(k)};dal()}]
};
$$('.hry button').forEach(b=>b.onclick=()=>{hraj('klik',.7);hudba(null);const [n,f]=HRY[b.dataset.h];bezHra++;$('#hraN').textContent=n;R('');dH.showModal();dH.scrollTop=0;['mnam','naraz','skok','motor_smycka','hod','retezy','strom','trava'].forEach(nacti);f()});
