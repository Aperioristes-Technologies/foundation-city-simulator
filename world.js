/*
Foundation city simulator. Copyright (C) 2026 Aleksejs Gruntmanis and Romuald Gruntmanis.
This program is free software: you can redistribute it and/or modify it under the terms of the
GNU Affero General Public License, version 3, as published by the Free Software Foundation.
It comes without any warranty. See the file LICENSE or https://www.gnu.org/licenses/agpl-3.0.html
*/
/* ---------- the world: how the way of living may spread over 500 years. One light model for all countries, growth taken from the city runs above ---------- */
const W0=__GEO__;
const WC=W0.map(([n,p,g])=>{const R=g.split('|').map(s=>{let a=0,b=0;return s.split(' ').map(q=>{const [x,y]=q.split(',').map(Number);a+=x;b+=y;return[a/10,b/10]})});let x0=999,x1=-999,y0=999,y1=-999,m=0,big=R[0];for(const r of R)if(r.length>m){m=r.length;big=r}for(const [x,y] of big){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return{n,p:p*1e6,R,B:R.map(r=>[Math.min(...r.map(q=>q[0])),Math.max(...r.map(q=>q[0])),Math.min(...r.map(q=>q[1])),Math.max(...r.map(q=>q[1]))]),bb:[x0,x1,y0,y1]}});
const WSUM=WC.reduce((a,c)=>a+c.p,0),inR=(r,x,y)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)k=!k}return k},inC=(c,x,y)=>{for(let i=0;i<c.R.length;i++){const b=c.B[i];if(x>=b[0]&&x<=b[1]&&y>=b[2]&&y<=b[3]&&inR(c.R[i],x,y))return true}return false},whereIs=(x,y,g)=>{if(g>=0&&inC(WC[g],x,y))return g;for(let i=0;i<WC.length;i++){if(inC(WC[i],x,y))return i}return-1};
/* people on Earth: UN medium path, 8.2 billion now, a peak near 10.3 billion around 2084, then held at 10.2 */
const wpop=t=>t<58?8.2e9+2.1e9*Math.sin(t/58*Math.PI/2):10.2e9+1e8*Math.max(0,1-(t-58)/16);
/* a town needs about ten years to switch at first, and fewer as tools get better, the same as in the city runs */
/* how the city runs grow: nothing in the first nine years, then as fast as people can build, later only as fast as people ask to join */
const buildR=(t,tot,bl,hum,fus)=>t<10?0:Math.min(.6,.025*Math.exp(.045*(Math.min(t,60)-20))*Math.pow(Math.max(1,tot/20000),.15)*bl/40*(1+1.5*hum)*(1+.15*fus)),ASK=.08;
/* converting a town costs about a third of building new, because homes, streets and pipes are already there. Two brakes: hands, and money for what has to be bought outside. Surplus and outside share follow the city runs */
const CONV=.3,CONVE=103000,moneyR=t=>{const ind=Math.min(.96,.15+.032*t);return 2600*Math.min(1,t/25)/(CONVE*(.05+.35*(1-ind)))};
const START={new:['Build a new city for 20,000',20000,0],town:['Convert a town of 5,000',5000,12],district:['Convert one district of 2,000 first',2000,16]};
function wsim(o,seed,full){const S0=START[o.start||'new'],ZP=(o.big||50)*1000,P1=(o.start||'new')==='new'?(o.size||20)*1000:S0[1];const r=rng(seed),n=WC.length,C=new Float64Array(n),old=[],cl1=new Uint8Array(n),stop=new Int32Array(n),dots=[],cnt=new Int32Array(n),H={tot:[0],lvl:[1],dots,snap:full?[]:null,half:0,all:0,ev:[]},fx=dice(seed),wl=o.wld;
 const spot1=i=>{const [a,b,c,d]=WC[i].bb;for(let k=0;k<50;k++){const x=a+r()*(b-a),y=c+r()*(d-c);if(Math.abs(y)>66||k<30&&dryB(x,y)>.9&&r()<.85)continue;if(inC(WC[i],x,y))return[x,y]}return[(a+b)/2,(c+d)/2]};
 const pickC=w=>{let s=0;for(let i=0;i<n;i++)s+=w(i);let x=r()*s;for(let i=0;i<n;i++){x-=w(i);if(x<0)return i}return 0};
 const found=(i,p,t,q=20000)=>{C[i]+=q;cnt[i]++;dots.push([p[0],p[1],t,i])};
 for(let i=0;i<n;i++)cl1[i]=r()<.35*wl&&!o.open?1:0;
 const c0=Math.max(0,whereIs(o.lon,o.lat));cl1[c0]=0;found(c0,[o.lon,o.lat],0,P1);for(let k=1;k<o.first;k++){/* the chosen countries first, chance decides the rest, always another country */const w0=o.at&&o.at[k-1],i=w0>=0&&!C[w0]?w0:pickC(i=>C[i]?0:WC[i].p);cl1[i]=0;found(i,spot1(i),0,P1)}
 const own=WC.map(c=>{const m=c.bb;return resOf((m[2]+m[3])/2,(m[0]+m[1])/2,c.n)}),cov=new Float64Array(RK.length);const cover=()=>{let t=0;cov.fill(0);for(let i=0;i<n;i++){const c=C[i];if(!c)continue;t+=c;for(const k of own[i])cov[RK.indexOf(k)]+=c}let q=0;for(let k=0;k<cov.length;k++){cov[k]=Math.min(1,cov[k]/t/.12);q+=cov[k]}return q/cov.length};H.cov=[];let rich=1;
 const hR=rng(seed^0x6d2b11c3);let hO=0;let tot=P1*o.first,acc=0,cris=0,lvl=1,lift=0;H.tot[0]=tot;if(full)H.snap.push([Float32Array.from(C),Uint8Array.from(cl1)]);
 const say=(t,x)=>{if(full)H.ev.push([t,x])};
 for(let t=1;t<=500;t++){const W=wpop(t),k=W/WSUM,s=tot/W,fus=o.fx&&t>fx.f?Math.min(1,(t-fx.f)/14):0,hum=o.fx?cl((t-fx.h)/12):0;
  if(o.fx&&t===Math.ceil(fx.f))say(t,'Fusion works.');if(o.fx&&t===Math.ceil(fx.h))say(t,'Robots can do physical work as well as people.');
  /* votes: with little proof about 4 in 10 say yes, later about 9 in 10. Protests can stop the switching in a country for some years */
  const pr=Math.min(1,Math.log10(Math.max(1,tot/20000))/4),yes=(o.risk===false?1:((o.y0??.4)+((o.y1??.9)+.02-(o.y0??.4))*pr)*.93)*(1-(o.fair??.35)*(o.env||0));
  /* what if the home country turns hostile: it blocks new cities for 5 to 20 years, other countries go on */
  if(o.hg){if(hO>0){hO--;cl1[c0]=1;if(!hO){cl1[c0]=0;say(t,WC[c0].n+' is friendly again.')}}else if(t>5&&hR()<(o.host??.03)){hO=5+Math.floor(hR()*15);cl1[c0]=1;say(t,WC[c0].n+' turns against the city and blocks new cities.')}}
  let q=1;if(cris>0){cris--;q=.4}else if(r()<.03*wl){cris=2+Math.floor(r()*5);say(t,'A world crisis slows everything for '+cris+' years.')}
  /* the wider the choice of resources in the network, the less has to be bought and the faster new cities rise */
  rich=cover();H.cov.push(full?Array.from(cov):rich);const g=Math.min(buildR(t,tot,o.bl,hum,fus)*(.7+.6*rich),ASK*o.ask*(o.askN??9)/9*(.8+.4*rich))*q,hands=buildR(t,tot,o.bl,hum,fus)/CONV,sw=t>(S0[2]||16)?Math.min(.035*o.sw*(1-.6*Math.min(1.5,wl)*(o.open?0:cl(wl*(.1+.08*Math.log2(Math.max(1,tot/20000)))))*(1-s)),Math.max(hands,S0[2]?.06:0),moneyR(t))*q:0,L=old[t-Math.min(S0[2]?6:9,Math.round(10/Math.sqrt(.92+.019*t)))];if(o.start==='district'&&t===8){for(let i=0;i<n;i++)if(C[i])C[i]+=8000;say(t,'The rest of the first town joins, 10,000 people in all.')}let nw=0;
  for(let i=0;i<n;i++){const P=WC[i].p*k,c=C[i];
   if(cl1[i]){if(!(i===c0&&hO>0)&&r()<(.006+.15*s)/Math.max(.3,wl)){cl1[i]=0;if(c>1e5||WC[i].p>5e7)say(t,WC[i].n+' opens up to the new cities.')}}else if(!o.open&&(i!==c0||t>5)){if(r()<.004*wl*(1-s)*(1-s)*(1-Math.min(1,c/P))){cl1[i]=1;if(c>0||WC[i].p>5e7)say(t,WC[i].n+' blocks new cities.')}}
   if(!c)continue;if(o.risk!==false&&o.sw>0&&t>16&&!(stop[i]>t)&&r()<.012*(1-.7*pr)*(1-Math.min(1,c/P))){const y=2+Math.floor(r()*4);stop[i]=t+y;say(t,'Protests in '+WC[i].n+'. No town there switches for '+y+' years.')}
   if(cl1[i]){C[i]=c*.99;continue}
   const room=Math.max(0,1-c/P),d=(c*g+(L&&!(stop[i]>t)?Math.min(L[i],c)*sw*yes:0))*room+((o.kids??1.84)-2.1)*.012*c*room;/* an eighth of the growth goes abroad. When the country fills up, half of those who find no room there build abroad too */
   const near=.12*Math.max(0,d)*(1-s);C[i]=Math.min(P,c+d-near);nw+=near+.5*(1-room)*(1-s)*Math.max(0,c*g+(L&&!(stop[i]>t)?Math.min(L[i],c)*sw*yes:0))}
  acc+=nw;let m=0;while(acc>=20000&&m<25){acc-=20000;m++;let done=0;if(r()<.6){const a=dots[Math.floor(r()*dots.length)];for(let z=0;z<6&&!done;z++){const d=-Math.log(1-r())*2.6+.4,b=r()*6.283,x=a[0]+Math.cos(b)*d/Math.max(.3,Math.cos(a[1]*.01745)),y=a[1]+Math.sin(b)*d,i=whereIs(x,y,a[3]);if(i>=0&&!cl1[i]&&C[i]<WC[i].p*k*.9&&Math.abs(y)<68){if(!C[i])say(t,'First city in '+WC[i].n+'.');found(i,[x,y],t);done=1}}}
   if(!done){const i=pickC(i=>{if(cl1[i])return 0;let a=1;if(o.plan!==false)for(const z of own[i])if(cov[RK.indexOf(z)]<.5)a+=3;return a*WC[i].p*Math.max(0,1-C[i]/(WC[i].p*k))});if(!cl1[i]){if(!C[i])say(t,'First city in '+WC[i].n+'.');found(i,spot1(i),t)}}}
  if(acc>0&&m===25){let z=0;for(let i=0;i<n;i++)if(!cl1[i])z+=Math.max(0,WC[i].p*k-C[i]);if(z>0)for(let i=0;i<n;i++)if(!cl1[i])C[i]+=acc*Math.max(0,WC[i].p*k-C[i])/z;acc=0}
  tot=0;for(let i=0;i<n;i++)tot+=C[i];old.push(Float64Array.from(C));if(old.length>10)old[old.length-11]=null;
  /* more dots as it grows: one for each city at first, later one dot stands for many */
  if(full){const T1=tot<600*ZP?tot/ZP:600+500*Math.log10(tot/600/ZP);for(let i=0;i<n;i++){const want=Math.min(cnt[i]+30,T1*C[i]/tot);while(cnt[i]<want){let p=null;if(r()<.7){const own=dots.filter(d=>d[3]===i),a=own[Math.floor(r()*own.length)];if(a)for(let z=0;z<5&&!p;z++){const d=-Math.log(1-r())*1.8+.2,b=r()*6.283,x=a[0]+Math.cos(b)*d,y=a[1]+Math.sin(b)*d;if(inC(WC[i],x,y))p=[x,y]}}p=p||spot1(i);dots.push([p[0],p[1],t,i]);cnt[i]++}}}
  const sh=tot/W;if(!H.half&&sh>=.5){H.half=t;say(t,'Half of humanity lives this way.')}if(!H.all&&sh>=.99){H.all=t;lvl=2;say(t,'All of humanity has reached level 2.')}
  if(!H.all&&lvl<2&&t>=22)lvl=2;if(H.all){lift+=1/(22*Math.pow(1.12,lvl-1)/(1+hum+.3*fus));if(lift>=1){lift=0;lvl++;say(t,'All of humanity moves up to level '+lvl+' together.')}}
  H.tot.push(tot);H.lvl.push(lvl);if(full)H.snap.push([Float32Array.from(C),Uint8Array.from(cl1)])}
 return H}
const qt=(a,p)=>{const b=a.slice().sort((x,y)=>x-y);return b[Math.min(b.length-1,Math.floor(p*b.length))]};
function many(o,k,s0=1){const h=[],a=[];for(let i=0;i<k;i++){const H=wsim(o,s0*1000+i*7+1);h.push(H.half||999);a.push(H.all||999)}return{h:qt(h,.5),a:qt(a,.5),lo:qt(a,.1),hi:qt(a,.9),ok:a.filter(x=>x<999).length/k}}
const WPL={base:['One new city, towns get no extra help',{}],sw:['Founders first, then towns, 3 times the help',{sw:3}],sw5:['Founders first, then towns, 5 times the help',{sw:5}],kids:['The same, with 2.1 children per woman',{sw:5,kids:2.1}],kid3:['The same, with 2.6 children per woman',{sw:5,kids:2.6}],t3:['The same, in three countries',{sw:5,first:3}],dist:['One district in a town instead, 5 times the help',{start:'district',sw:5}],calm:['Founders first, 5 times the help, open world',{sw:5,open:true}],all:['Three countries, 5 times the help, open world, better technology',{sw:5,first:3,bl:80,ask:2,fx:true,open:true}]};
/* ---------- end of the world model ---------- */
