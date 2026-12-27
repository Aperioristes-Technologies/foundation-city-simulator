/*
Foundation City Timeline Simulator. Copyright (C) 2026 Aleksejs Gruntmanis and Romuald Gruntmanis.
This program is free software: you can redistribute it and/or modify it under the terms of the
GNU Affero General Public License, version 3, as published by the Free Software Foundation.
It comes without any warranty. See the file LICENSE or https://www.gnu.org/licenses/agpl-3.0.html
*/
/* ---------- model ---------- */
const SEC=['food','water','energy','goods','homes','fix','teach','care','trade','chips','rescue','arts'],SN={arts:'Art, music and studios',food:'Farms and greenhouses',water:'Water and sewage works',energy:'Power and storage',goods:'Making and recycling',homes:'Building homes',fix:'Repairs and upkeep',teach:'Schools and training',care:'Health and elderly care',trade:'Trading hub and exports',chips:'Chip plant',rescue:'Fire, ambulance and rescue'};
/* share of the work robots can do: today, and at full development */
const B0={food:.5,water:.45,energy:.4,goods:.6,homes:.15,fix:.08,teach:.1,care:.08,trade:.25,chips:.45,rescue:.15,arts:.04},B1={food:.96,water:.97,energy:.95,goods:.96,homes:.92,fix:.93,teach:.4,care:.55,trade:.75,chips:.92,rescue:.55,arts:.12},BQ={food:.9,water:.9,energy:.9,goods:.9,homes:1,fix:.9,teach:1.3,care:1.6,trade:1,chips:1,rescue:1.3,arts:1.3};
const can0=(S,s,a)=>{const c=B0[s]+(B1[s]+(.985-B1[s])*(HUM[s]?.2:.6)*S.rb-B0[s])*Math.pow(a,BQ[s]);return S.hum&&s!=='arts'?c+Math.max(0,(HUM[s]?.75:.995)-c)*S.hum:c};
/* the future, if switched on: the year fusion works and the year robots become as able as people, drawn at random for each city. fus and hum run from 0 to 1 as they are put to use */
const dice=seed=>{const r=rng(seed^0x3c6ef372);r();return{f:8-Math.log(1-r())*20,h:5-Math.log(1-r())*20,k:2+r()*8}};
const future=S=>{const y=S.w/52,X=S.fx;if(!S.rules.fx||!X){S.fus=S.hum=S.kai=0;return}const a=cl((y-X.f)/14),b=cl((y-X.h)/12);if(y>=X.f&&!X.f1){X.f1=1;S.news.push({world2:'Fusion works. A first small plant is being built for the city.'})}if(a>=.4&&!X.f2){X.f2=1;S.news.push({world2:'The first large fusion plant is running.'})}if(y>=X.h&&!X.h1){X.h1=1;S.news.push({world2:'Robots can now do physical work as well as people. The old ones are replaced step by step.'})}S.fus=y<X.f?0:.1+.9*a*a;S.hum=b;S.kai=y<X.k?0:1;if(S.kai&&!X.k1){X.k1=1;S.news.push({world2:'One AI now joins what all other AIs know. Robots and inventions come faster.'})}};
/* a bigger fleet lets robots do more of what they are already able to do, up to a limit. S.xq says how far that is used */
const can=(S,s)=>{const c=can0(S,s,S.ai);return S.xq?c+(can0(S,s,Math.min(1,S.ai+.2))-c)*S.xq:c};
/* what the city must buy: euros per person per year, then the share it can make itself today, at full development, and at full development with its own chip plant */
const IMP={chips:['Chips and electronics',450,.02,.45,.98],meds:['Medicines and scanners',550,.1,.75,.93],metal:['Metals and minerals',400,.3,.93,.96],parts:['Solar, battery and robot parts',650,.15,.92,.98],oil:['Last uses of oil: medical plastics, seals, oils',60,.05,.75,.85]};
const EXP=[['Tools and machines built to last',.36],['Engineering and software work',.27],['Vegetables and fruit',.17],['Courses and visitors',.2]];
/* joined cities plan together: no double stock, no double works, things made to last and shared. The saving grows with the number of people, up to a quarter (guess). Recycling starts at 7%, as in the world today, and climbs towards 80% as things are built to be taken apart (guess) */
const coord=p=>.25*(1-Math.exp(-Math.max(0,p-20000)/3e6)),recyR=t=>.07+.73*(1-Math.exp(-Math.max(0,t)/45));
const selfMake=(S,k)=>{const [,,a,b,c]=IMP[k],own=a+(b-a)*Math.pow(S.ai,1.15);if(k!=='chips')return own+(c-b)*S.fab*Math.pow(S.ai,1.15);return Math.max(own,S.fab<.15?a+(.4-a)*S.fab/.15:.4+(c-.4)*Math.pow((S.fab-.15)/.85,1.4))};
const JW=[['food',.14],['water',.03],['energy',.07],['goods',.1],['homes',.13],['fix',.17],['teach',.05],['care',.187],['trade',.08],['chips',.01],['rescue',.02],['arts',.013]],pick=r=>{let x=r();for(const [s,w] of JW)if((x-=w)<0)return s;return'care'};
const CATCH=11,EVER=12;
const base0={bonus:.3,years:11,auto:.95,credits:true,local:true,bias:false,skill:0,kids:1.34,wish:true,aisp:1,last:2.5,trade:true,chips:true,join:true,ban:true,last2:true,alarm:true,pass:.5,guide:true,inv:1,world:1,store:26,build:.2,spread:3,loan:0,guard:true,diet:true,vert:.5,place:'eu',tun:true,cellar:true,yard:1.6,canal:true,fruit:true,rehab:true,tall:true,cap:40,ai0:0,craft:true,wave:true,safe:700,host:1000,mk:4,imp:1,hard:4,save:true,fade:true,tune:true,rooms:150,garden:.6,prior:2,age:50,phase:true,lim:25,keep:.35,fleet:5000,geo:.2,topL:2,big:50,fx:false,wild:true,lend:true,grow:true,games:true,info:false,size:20,ahead:0,help:true,half:true,noW:true,lvF:true,visit:true,a_unf:0.15,a_join:10000,a_ask:9,a_idle:1.5,a_help:2,a_half:1.25,rcy:true,facs:true,roads:true,xh:true,a_xh:.2,a_talk:0.4,a_copy:1,a_kid:0.35,a_pow:1,a_eye:1,a_host:0.03,a_aix:6,a_exp:12,a_y0:0.4,a_y1:0.9,vTurn:.5,vDay:.5,vBig:.6,vCore:.75,core:true,pg:false,gn:false,hg:false,af:false,bd:false,pEx:true,nxt:3,pPan:true,pRec:true,pAI:true,pY18:true,pYou:true,kA:2400,kH:3200,kK:1800,kE:2100,sqm:40,fair:.35,line:true,open:false,risk:true,hol:true,back:true,air:true,leave:true,hP:true,hT:true,hS:true,hC:true,hB:true,hR:true,hE:true,hN:true,hD:true,v_p:1,v_t:0.25,v_s:1,v_c:1,v_b:1,v_r:1,v_e:1,v_n:1,v_d:1,v_g:150};
const PRE={
 all:{n:'Integral and Living Standard Tiers',t:'Integral\'s quanta, Fresco\'s city and robots, things built to last, and the Living Standard Tiers: a breakthrough or a life\'s work lifts one person a tier early, until the whole city is there.',r:{...base0}},
 tiers:{n:'Living Standard Tiers',t:'No quanta. Everyone has the same living standard, and a breakthrough or a life\'s work lifts one person a tier early, until the whole city is there.',r:{...base0,credits:false}},
 integral:{n:'Integral',t:'Quanta for work, 15% more for skilled and hard jobs, no breakthrough bonus. Things are built to last.',r:{...base0,bonus:0,skill:.15,line:false}},
 venus:{n:'Venus Project',t:'No quanta at all. Robots do whatever they can, things are built to last and everything is simply available.',r:{...base0,bonus:0,credits:false}},
 buy:{n:'No chip plant',t:'Integral and the tiers, but the city keeps buying all its advanced chips from outside.',r:{...base0,chips:false}},
 waste:{n:'Throwaway goods',t:'Integral and the tiers, but with products and buildings that wear out as fast as cheap ones. Shows what building to last is worth.',r:{...base0,last:1}}};
/* jobs robots take over as AI improves, heavy work first */
const JOBS=[[.06,'goods','Carrying and loading goods'],[.12,'fix','Cleaning streets and buildings'],[.19,'food','Picking crops'],[.26,'water','Clearing blocked sewers'],[.33,'goods','Welding and metalwork'],[.4,'fix','Repairing roofs and walls'],[.47,'energy','Climbing wind turbines'],[.54,'fix','Digging up and laying pipes'],[.61,'care','Lifting and turning patients'],[.68,'homes','Heavy building work'],[.75,'fix','Repairing the other robots'],[.83,'homes','Putting up whole homes']];
const SUR='Adler Berg Costa Dietz Evans Fuchs Garcia Horvat Ivanov Jansen Keller Lind Moreau Novak Olsen Petrov Quint Rossi Silva Tamm Ulrich Vogel Weiss Ziegler Bauer Castro Dahl Engel Ferrari Haas Kowal Larsen Marin Nagy Ozols Popa Ruiz Sato Toth Werner'.split(' ');
const IDEAS={arts:['A stage that packs into one cart','Dyes made from plants','A chair that never needs replacing'],food:['Watering that uses half the water','A crop that survives dry summers','Soil that recovers in one winter','A greenhouse heated by compost'],water:['A filter that cleans itself','Sewage turned into safe fertiliser','Showers that reuse their own water'],homes:['Walls that store heat','A home built in two days','Quiet rooms from recycled fibre'],goods:['Tools that last three times longer','A repair kit for every machine','Furniture made from straw','A loom anyone can run'],energy:['A cheap battery made of salt','Quieter, stronger wind blades','Homes that store summer heat','A pump that needs no power'],rescue:['A drone that puts out fires','An alarm that never gives a false signal'],chips:['A chip that heals its own faults','A sensor printed on paper','A chip plant that recycles its water'],trade:['A machine other towns want to buy','A course people travel for'],fix:['Paint that heals its own cracks','Pipes that report a leak','A bearing that never needs oil'],teach:['A way of teaching that sticks','Lessons that fit each child'],care:['An early test for illness','A better plan for old age care','A method that halves injuries']};
const TYPES={
 stopped:{h:'Stopped contributing',w:'Did almost no work for ten weeks, although able to.'},
 deal:{h:'Private deal for quanta',w:'Quanta kept being spent right after the same person finished a job.'},
 fake:{h:'Hours that don\'t add up',w:'Recorded more hours than the finished work can explain.'},
 hoard:{h:'Taking more than needed',w:'Took far more from the store than one home uses.'},
 mono:{h:'One person holds a key job',w:'For years, the only person nearby who really knows this job.'},
 judge:{h:'Judge may be favouring winners',w:'Won again while already holding a bonus.'}};
const NF='Ada Cleo Elif Greta Ines Kira Mila Olga Rosa Tara Uma Wanda Yara Bea Dina Freya Hana Juna Lena Nora Pia Sofia Vera Willa Zoe Lotte'.split(' '),NM='Ben Dario Finn Hugo Jonas Leo Nico Pavel Quinn Sami Viktor Zeno Anton Carl Emil Goran Ivo Karl Marek Otto Rafi Timo Yusuf Aris'.split(' ');
function rng(a){return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const FADE=Math.pow(.7,1/52);
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
function person(S,age,kin){const r=S.r,b=()=>(r()+r()+r())/3;
 const sex=r()<.5?1:0,nl=sex?NF:NM;
 return{id:S.nid++,name:nl[Math.floor(r()*nl.length)],sur:kin?kin.sur:SUR[Math.floor(r()*SUR.length)],sex,par:0,mum:0,dad:0,kids:[],last:-99,age,drive:cl(.38+b()*.6),lazy:age>=18&&r()<.16,amb:b(),tal:Math.exp((b()-.5)*3.2),sk:.9+b()*.2,study:0,learn:0,hon:r(),mot:.65,burn:0,sick:0,job:pick(r),since:S.w,cred:30,wins:0,bon:[],top:0,worth:0,proj:null,low:0,flag:null,home:kin?kin.home:Math.floor(r()*216),fr:r()*14,cool:0,soc:r(),mind:.6,mt:r(),mean:.8,comf:.7,why:'',gone:false,times:0,felon:0,epid:0,exiled:0,art:r(),form:Math.floor(r()*9),artY:Math.max(0,(age-18)*.45*r()),gift:0,seat:0,terms:0,occ:-1,like:-1,goal:-1,until:22,own:true,ex:.75,acc:1,bg:undefined,bw:undefined,hy:undefined,pre:undefined,owed:undefined,hh:undefined,hm:undefined,hq:undefined,ha:undefined,hs:undefined,lot:undefined,lh:undefined,hb:undefined,pr:undefined,fd:undefined,jw:undefined,pu:undefined,be:undefined,cc:undefined,c18:undefined,uL:undefined,uW:undefined,uM:undefined,uD:undefined,uZ:undefined,lvE:undefined,xy:undefined,rt:undefined,rob:undefined,tj:undefined,wasR:undefined,ur:undefined,ad:undefined,up:undefined,gn:undefined,uc:undefined,uw:undefined}}
function make(rules,seed,N=2000){const Z=v=>Object.fromEntries(SEC.map(s=>[s,v]));const S={N,de:Array(8).fill(.62),op:Array(8).fill(0),by:{},handled:0,medY:0,dAge:81,ind:.8,cw:.07,tw:.015,rules:{...rules},w:0,nid:1,seed,people:[],flags:[],fid:1,tech:Z(1),stock:{...Z(6),food:10,care:3,teach:3},level:1,lift:0,lv:[[0,1]],batt:.5,gust:1,wins:0,short:0,shock:0,news:[],hours:.85,eff:.62,suf:1,caught:0,ai:0,jobs:0,took:[],broken:[],brk:0,rep:0,repY:0,school:1,cash:N*600,store:26,sup:1,price:1,block:0,sold:0,bought:0,indep:.15,il:[[0,.15]],base:N,fab:0,fabY:[],queue:0,j:0,jt:0,refused:0,cr:{n:0,y:0,ly:0,ban:0,clear:0,wrong:0,aiWrong:0,missed:0,log:[]},em:{n:0,y:0,ly:0,min:8,fire:0,med:0,saved:0,avg:0,flood:0,epi:0,sick:0,base:0,log:[]},epi:0,imm:0,xy:0,iy:0,comf:.65,why:{},need:{},low:.16,reg:{birth:[],death:[],pair:[],join:[]},b:0,d:0,yl:[],pop:[]};
 S.ai=rules.ai0||0;const r=S.r=rng(seed);S.r2=rng(seed^0x5bd1e995);S.fx=dice(seed);S.mod=0;S.gm={n:0,w:0,log:[]};S.ql=[];S.ec=[];S.ms=[];S.lf=rules.place==='map'&&rules.loc?locF(rules.loc.lat,rules.loc.lon,seed):null;S.fus=S.hum=0;S.cds=newCds();S.net=newNet();S.hz=newHz();S.wv=[];S.wvN=0;newFund(S);S.cash=S.base*600;S.gifts=0;S.giftLog=[];S.cul=.15;S.newT=1;S.makers=0;S.forms=Array(9).fill(0);S.wf=1;S.fit1=0;Object.assign(S,{free:1,rb:0,lq:0,first:.6,miss:0,spark:0,invN:0,invNo:0,invU:0,invBig:0,invLog:[],invC:{},pipe:[],tl:[[0,1]],have:[],tr:[],nd:[],ft:[],gap:[],fit:Object.fromEntries(SEC.map(s=>[s,1])),jn:null});
 for(let i=0;i<N;i++){const x=r(),a=x<.14?r()*15:x<.42?15+r()*25:x<.78?40+r()*25:x<.935?65+r()*15:80+r()*15;S.people.push(person(S,a))}
 /* couples and children for the starting city */
 const men=S.people.filter(p=>p.sex===0&&p.age>=24).sort((a,b)=>a.age-b.age);let mi=0;
 for(const w of S.people.filter(p=>p.sex===1&&p.age>=23).sort((a,b)=>a.age-b.age)){if(r()>(w.age<30?.45:w.age<75?.7:.4))continue;while(mi<men.length&&(men[mi].par||men[mi].age<w.age-1))mi++;const m=men[mi];if(!m)break;if(m.age>w.age+9)continue;m.par=w.id;w.par=m.id;m.home=w.home}
 S.map=new Map(S.people.map(p=>[p.id,p]));
 const mums=S.people.filter(p=>p.sex===1&&p.age>=20&&p.age<75);
 for(const c of S.people)if(c.age<45){for(let t=0;t<14;t++){const w=mums[Math.floor(r()*mums.length)],g=w.age-c.age;if(g<20||g>42||w.kids.length>2||(!w.par&&r()<.6))continue;const f=S.map.get(w.par);w.kids.push(c.id);c.mum=w.id;c.sur=w.sur;if(f){f.kids.push(c.id);c.dad=f.id;c.sur=f.sur}if(c.age<23&&!c.par)c.home=w.home;break}}
 for(const p of S.people)if(p.age>=18&&p.age<22&&r()<.45)p.study=1;
 S.pop=[[0,N]];return S}
const dist=p=>Math.floor(p.home/27);
const able=p=>p.age>=18&&p.age<RA(p)&&p.sick<=0&&!p.study&&p.learn<=0;
const full=p=>p.name+' '+p.sur;
/* the highest shared level. Once everyone is there, nobody goes higher until all of humanity has caught up */
const atTop=S=>S.rules.topL>0&&S.rules.topL<10&&S.level>=S.rules.topL+(S.lifted||0),topOf=S=>atTop(S)?S.level:S.level+1,BLD=S=>atTop(S)?Math.min(.6,S.rules.build*2):S.rules.build;
const bonusN=(p,S)=>S.rules.years===EVER?p.wins*.8:S.rules.years===CATCH?(p.top>S.level?p.worth:0):(p.bon.some(x=>x>S.w)?p.worth:0);
function flag(S,p,type,why,cause){if(p.flag||p.cool>S.w)return;p.times=(p.times||0)+1;const f={id:S.fid++,type,p:p.id,name:full(p),age:Math.floor(p.age),job:p.job,d:dist(p),w:S.w,why,cause,checked:false,done:'',esc:type==='judge'||p.times>(S.N>8000?4:2)||S.r()<(S.N>500?.1*Math.min(1,2000/S.N):1)};p.flag=f.id;S.flags.unshift(f);S.caught++;S.news.push(f)}
const soft=c=>['tired','ill','worry','alone','mistake'].includes(c);
function settle(S,f,how){const p=S.map.get(f.p);if(!p){f.done='No longer in the city.';return}
 const sf=soft(f.cause);
 if(how==='help'){p.burn=0;p.mot=cl(p.mot+(sf?.35:.1));p.low=0;if(!sf)p.hon=cl(p.hon+.1);
  if(f.type==='mono'){p.since=S.w}
  f.done=sf?'Helped. '+p.name+' is back on the path.':'Had a talk. It helped a little.';p.cool=S.w+(sf?200:70)}
 if(how==='council'){p.low=0;p.hon=cl(p.hon+(sf?0:.45));p.mot=cl(p.mot+(sf?-.05:.2));p.burn*=.6;
  if(f.type==='mono'){p.since=S.w}
  if(f.type==='judge')p.wins=Math.max(1,p.wins-1);
  f.done=sf?'The council cleared it, but '+p.name+' felt judged.':'The council agreed a fair fix with '+p.name+'.';p.cool=S.w+(sf?120:260)}
 if(how==='close'){f.done='Closed with no action.';p.cool=S.w+40;p.low=0}
 p.flag=null}
const CAUSE=(p,r)=>{const x=r();if(p.age<1)return'complications after birth';if(p.age<45)return x<.45?'an accident':x<.68?'cancer':x<.8?'a heart condition':'illness';return x<.328?'heart disease or a stroke':x<.567?'cancer':x<.645?'lung disease':x<.695?'an accident or a fall':p.age>84?'old age':'another illness'};
const note=(S,k,t)=>{S.reg[k].unshift({w:S.w,t});if(S.reg[k].length>7)S.reg[k].pop()};
/* ---------- professions: [name, sector, full-time jobs per 1,000 people today, share robots can do in the end, years of training] ---------- */
const OCC=[['Doctors','care',4.5,.25,6],['Nurses','care',12,.35,3],['Carers for elders','care',19,.6,1],['Nursery teachers','care',8,.15,3],['Counsellors and psychologists','care',2,.15,5],['Pharmacists and lab staff','care',3,.75,4],['Physiotherapists','care',2.5,.25,3],['Dentists','care',.8,.35,5],['Hospital and care helpers','care',9,.85,0],
 ['School teachers','teach',8,.25,5],['Workshop teachers','teach',1.5,.3,3],['Trainers for adults','teach',1.3,.45,3],
 ['Greenhouse growers','food',12,.95,1],['Farmers','food',6,.95,2],['Bakers and food makers','food',10,.92,2],['Cooks','food',12,.8,2],['Plant and soil scientists','food',2,.4,5],
 ['Water technicians','water',7,.95,3],['Water engineers','water',2,.5,5],['Water lab staff','water',1.7,.9,3],
 ['Electricians','energy',10,.85,3],['Solar and wind technicians','energy',6,.95,3],['Energy engineers','energy',5,.5,5],
 ['Machine operators','goods',8,.97,1],['Robot technicians','goods',5,.7,3],['Mechanical engineers','goods',4,.5,5],['Product designers','goods',2.5,.45,4],['Clothes and textile makers','goods',3,.9,2],['Recycling workers','goods',4,.96,0],['Store and delivery staff','goods',3,.96,0],
 ['Builders','homes',16,.92,2],['House printing crews','homes',8,.8,2],['Carpenters','homes',6,.8,3],['Architects and building engineers','homes',5,.5,5],['Painters and finishers','homes',5,.92,2],
 ['Repair workers','fix',20,.88,3],['Cleaners','fix',14,.97,0],['Gardeners','fix',7,.85,1],['Electric transport staff','fix',6,.95,1],['Software and network engineers','fix',8,.6,4],
 ['Traders and logistics staff','trade',7,.8,2],['Export engineers','trade',4,.5,5],['Hosts and guides','trade',3,.3,1],
 ['Chip engineers','chips',2,.6,6],['Chip plant technicians','chips',3,.93,3],
 ['Firefighters','rescue',2.5,.5,2],['Paramedics','rescue',2.5,.35,3],['Rescue drone pilots','rescue',1,.7,2],['Alarm centre staff','rescue',1,.8,1],['Musicians','arts',2,.05,4],['Painters and sculptors','arts',1.2,.05,4],['Actors, dancers and film makers','arts',1.6,.1,4],['Fashion and furniture artists','arts',2,.1,3],['Writers and journalists','arts',1.2,.2,4],['Festival and studio hosts','arts',1,.2,1]].map(([n,s,b,r,t],i)=>({n,s,b,r,t,i}));
const BYS=Object.fromEntries(SEC.map(s=>[s,OCC.filter(o=>o.s===s)]));
/* ---------- how many robots: the work they do, divided by what one robot manages. Fixed machines, such as mills and pumps, are not counted ---------- */
/* one robot: hands-on speed against a person, and hours a week it really has something to do */
const RSPD=S=>.35+1.15*Math.pow(S.ai,.9)+.25*S.rb,RHRS=S=>40+60*S.ai,ONE=S=>RSPD(S)*RHRS(S)/35;
function robots(S){let w=0;const on=.35+.65*S.sup,a=S.rules.auto;for(const s of SEC){const q=a*can(S,s)*on,m=a*B0[s]*.8*on,h=(S.by[s]||0)*(S.rules.hol?.875:1);w+=h*(q-m)/Math.max(.02,1-q)}S.rw=w;return Math.round(w/ONE(S)*1.1)}
/* ---------- time off and retirement. The official age is the same for everyone. Hard years bring it closer, never below the city's goal. Who wants to can go on ---------- */
let RETA=67,RETG=50;const u01=(p,k)=>(Math.imul(p.id*17+k*7919+3,2654435761)>>>0)/4294967296;
const OFF=p=>Math.max(RETG,RETA-(p.hb||0));
/* some go on because they like it: four to twenty years longer */
const RA=p=>u01(p,5)<KEEP?Math.min(75,Math.max(OFF(p),Math.min(67,OFF(p))+4+16*u01(p,6))):OFF(p);let KEEP=.35;
/* six weeks of holiday in blocks of two weeks, eight weeks in hard jobs, and half a year at home for each parent when a child is born */
const away=(S,p)=>(p.lvE||0)>S.w?2:S.rules.hol&&(S.w+(p.id*7)%221)%(HARD.has(p.occ)?13:17)<2?1:0;
/* once a year: the official age falls as soon as the city can carry it */
function retire(S){const R=S.rules,H=HY(S)*35;if(S.reta===undefined)S.reta=R.phase?67:R.age;if(!R.phase)S.reta=R.age;else if(S.reta>R.age&&S.selfY&&S.suf>.97)S.reta=Math.max(R.age,S.reta-(H<20?2:H<R.lim?1:H<R.lim+3?.5:0));else if(S.reta<R.age)S.reta=R.age;(S.rl=S.rl||[]).push([S.w,S.reta,H])}
/* hours a week averaged over the whole year, holidays included */
const HY=S=>S.hours*(S.rules.hol&&!S.free?.875:1);
/* ---------- hard physical work: each year of it brings retirement closer. Years count less as robots take the heavy part ---------- */
const HARD=new Set(['Nurses','Carers for elders','Hospital and care helpers','Greenhouse growers','Farmers','Water technicians','Solar and wind technicians','Machine operators','Recycling workers','Store and delivery staff','Builders','House printing crews','Carpenters','Painters and finishers','Repair workers','Cleaners','Gardeners','Firefighters','Paramedics'].map(n=>OCC.findIndex(o=>o.n===n)));
const hardW=(S,i)=>HARD.has(i)?(1-S.rules.auto*OCC[i].r*S.ai)*(1-(S.hum||0)):0;
/* voluntary extra hours: same quanta for each hour, up to five a week and never more than a fifth of a normal week. Who wants to is drawn once for each person. Tired people pause */
const xhMax=S=>Math.min(5,HY(S)*7),xhOf=(S,p)=>{if(!S.rules.xh||S.free||p.lazy||p.burn>.3||!able(p))return 0;const u=(Math.imul(p.id*17+91,2654435761)>>>0)/4294967296,a=S.rules.a_xh;return u<a?xhMax(S)*(.2+.8*u/a):0};
function toil(S,p){const h=hardW(S,p.occ);if(!h)return 0;p.hy=(p.hy||0)+h/52;const m=S.hm||0;if(m!==1)p.hb=(p.hb||0)+h*S.rules.hard/520*(m===2?.5:1);return h*(m===1?.25:m===2?.12:0)}
/* years in a hard job count towards the step up too, and sooner than in other work: about 10 years, not 15. Residents decide */
function hardLife(S){const r=S.r2;for(const p of S.people){const X=!(p.hy>10)&&p.xy>10;if(!(p.hy>10)&&!X||p.gift||!able(p)||r()>.01)continue;if(r()<.65){p.gift=2;S.gifts++;S.hgift=(S.hgift||0)+1;p.wins++;p.worth=.5+r()*.5;p.top=topOf(S);p.bon=[S.w+520];const n=OCC[p.occ].n.toLowerCase();S.giftLog.unshift({w:S.w,t:full(p)+', '+Math.floor(p.age),j:n,y:Math.round(X?p.xy:p.hy),x:X?1:0});if(S.giftLog.length>8)S.giftLog.pop();if(r()<.15)S.news.push({cds:full(p)+(atTop(S)?' is thanked by the city, for ':' moves one step up, for ')+Math.round(X?p.xy:p.hy)+(X?' years of extra hours':' years of hard work')})}else if(X)p.xy-=2;else p.hy-=2}}
/* hard years worked before joining count as well, for retirement and for the step up */
function before(S,p){if(!S.rules.prior||!HARD.has(p.occ)||p.age<22||p.age>=67)return;const y=(p.age-20)*(.4+.6*S.r2());p.hy=(p.hy||0)+y;p.pre=y;if(S.rules.prior===2&&!S.selfY||S.rules.prior===2&&S.w<S.selfY+260)p.owed=y;else p.hb=(p.hb||0)+y*S.rules.hard/10}
/* years from before joining open up over five years, once the city pays its own way */
function owed(S){if(!S.selfY)return;const l=Math.max(1,5-Math.floor((S.w-S.selfY)/52));for(const p of S.people)if(p.owed>0&&able(p)){const q=p.owed/l;p.owed-=q;p.hb=(p.hb||0)+q*S.rules.hard/10}}
function hardYear(S){let n=0,k=0,e=0;for(const p of S.people){if(p.occ<0)continue;if(able(p)){n++;k+=hardW(S,p.occ)}else if(p.age<67&&p.age>=RA(p))e++}
 (S.hdl=S.hdl||[]).push([S.w,n?k/n:0,S.hretN?S.hretA/S.hretN:67,e])}
/* how work inside a sector splits between professions, as robots take the routine part */
const share=(S,ai)=>{const w=OCC.map(o=>o.b*(1-S.rules.auto*(o.r+(HARD.has(o.i)?(.99-o.r)*(S.hum||0):0))*Math.pow(ai,1.1)));for(const s of SEC){const t=BYS[s].reduce((a,o)=>a+w[o.i],0);for(const o of BYS[s])w[o.i]/=t}return w};
const wdraw=(r,L,w)=>{let t=0;for(const o of L)t+=w(o);let x=r()*t;for(const o of L)if((x-=w(o))<0)return o;return L[L.length-1]};
function setOcc(S,p,o){p.occ=o.i;p.job=o.s;p.since=S.w}
/* the starting city: everyone gets a profession inside the sector they already work in */
function assign(S){const w=share(S,S.ai);for(const p of S.people){p.occ=wdraw(S.r2,BYS[p.job],o=>w[o.i]).i;p.like=wdraw(S.r2,OCC,o=>Math.sqrt(o.b)).i;if(p.study)p.goal=wdraw(S.r2,OCC.filter(o=>o.t>=3),o=>o.b).i,p.until=18+OCC[p.goal].t}S.free=0;S.jn=null;plan(S);S.nd0=S.nd.slice();S.ft0=S.ft.slice()}
/* count who does what, and look five years ahead */
function plan(S){const n=OCC.length,have=Array(n).fill(0),old=Array(n).fill(0),tr=Array(n).fill(0);for(const p of S.people){if(p.occ>=0&&p.age>=18&&p.age<RA(p)&&!p.study&&p.learn<=0){have[p.occ]++;if(p.age>RA(p)-5)old[p.occ]++}else if((p.study||p.learn>0)&&p.goal>=0)tr[p.goal]++}
 const w=share(S,S.ai),w5=share(S,Math.min(1,S.ai+.6*(1-S.ai)*.22)),h=Math.max(.12,S.hours),ft=OCC.map(o=>(S.by[o.s]||0)*S.eff*w[o.i]),nd=OCC.map(o=>(S.by[o.s]||0)/h*w[o.i]),n5=OCC.map(o=>(S.by[o.s]||0)/h*w5[o.i]);
 S.have=have;S.tr=tr;S.ft=ft;S.nd=S.jn?S.nd.map((x,i)=>x+(nd[i]-x)*.3):nd;S.jn=1;S.gap=OCC.map((o,i)=>o.t<2?nd[i]-have[i]-tr[i]:n5[i]-(have[i]-old[i])-tr[i]);
 for(const s of SEC){let a=0,b=0;for(const o of BYS[s])if(o.t>=3){a+=w[o.i]*Math.min(1,have[o.i]/Math.max(1,S.nd[o.i]*.95));b+=w[o.i]}S.fit[s]=b?a/b:1}
 let a=0,b=0;for(const o of OCC)if(o.t>=3){a+=Math.max(0,S.nd[o.i]-have[o.i]);b+=S.nd[o.i]}S.miss=b?a/b:0}
const short1=(S,L)=>wdraw(S.r2,L,o=>Math.max(0,S.gap[o.i])+.02*o.b);
/* leaving school at 18: people follow what interests them, as long as there is a place */
function choose(S,p){const r=S.r2,L=OCC[p.like>=0?p.like:0],calm1=S.gap.every((g,i)=>g<S.nd[i]*.1+2),room=o=>calm1||S.have[o.i]+S.tr[o.i]<S.nd[o.i]*1.35+2;let o=L,first=1;if(!room(L)){first=0;const near=BYS[L.s].filter(room);o=near.length?wdraw(r,near,x=>Math.max(.1,S.gap[x.i])):short1(S,OCC)}
 S.first+=(first-S.first)*.004;S.tr[o.i]++;setOcc(S,p,o);p.goal=o.i;if(o.t>=2){p.study=1;p.until=18+o.t}else{p.study=0;p.learn=o.t?40:10}}
/* taster days: schools show children the professions the city will be short of. Some catch the interest, nobody is told what to become */
function taste(S){const r=S.r2,g=S.rules.guide;for(const p of S.people){if(p.age<10||p.age>=18||r()>.045)continue;const o=g?wdraw(r,OCC,x=>Math.max(0,S.gap[x.i])+.1*x.b):wdraw(r,OCC,x=>Math.sqrt(x.b));if(r()<.3+.15*S.lq){p.like=o.i;if(g)S.spark++}}}
/* inventions: small ones are tested and used, big ones go to the whole city */
const IMPR=['care','food','energy','water','goods','homes','fix','teach','chips','trade','rescue'];
function invent(S,p,idea,s){const r=S.r2,big=r()<.07;S.invN++;if(big&&S.cds.open.length<7&&!S.cds.open.some(x=>x.key==='inv')){const it=raise(S,'inv');it.t='Use this invention: '+idea.toLowerCase()+'?';it.by='Invented by '+full(p);it.inv={i:idea,s,who:full(p),big:1};it.o[0].q+=.15;return}
 if(r()<.88)S.pipe.push({i:idea,s,who:full(p),big:big?1:0,at:S.w+13+Math.floor(r()*39)});else S.invNo++}
function apply(S,x){const m=S.rules.inv,s=x.s,t=S.tech[s],g=(x.big?.008+.012*S.r2():.00015+.0005*S.r2())*m*Math.min(1.5,Math.pow(20000/S.N,.2))/Math.pow(t,.8);S.tech[s]*=1+g;S.invU++;S.net.lic.push({v:(x.big?120000+S.r2()*260000:S.r2()<.1?8000:0),s:S.w+104+Math.floor(S.r2()*156),e:S.w+1040});S.invC[x.i]=(S.invC[x.i]||0)+1;if(x.big&&S.invC[x.i]>1)x.i+=', improved again';
 if(s==='goods'||s==='fix'||s==='chips'){S.ai+=(1-S.ai)*(x.big?.004:.00008)*m;S.rb+=(1-S.rb)*(x.big?.006:.0001)*m}if(x.big)S.invBig++;
 if(x.big||S.invLog.length<6){S.invLog.unshift({w:S.w,i:x.i,s,who:x.who,g,big:x.big});if(S.invLog.length>8)S.invLog.pop()}if(x.big)S.news.push({cds:'New invention in use: '+x.i.toLowerCase()})}
const meanT=S=>Math.exp(SEC.reduce((a,s)=>a+Math.log(S.tech[s]),0)/SEC.length);
/* care, teaching and rescue: better technology mostly means better help, not fewer people */
const HUM={arts:.1,care:.3,teach:.3,rescue:.4,trade:.6},eff1=(S,s)=>Math.pow(S.tech[s],HUM[s]||.8);
const ENG=OCC.filter(o=>/engineers|designers/.test(o.n));
/* engineers can retrain as another kind of engineer within a year */
function shift(S){for(const o of ENG){if(S.have[o.i]+S.tr[o.i]>S.nd[o.i]*.85)continue;let q=Math.ceil((S.nd[o.i]-S.have[o.i]-S.tr[o.i])*.08);for(let t=0;t<400&&q>0;t++){const p=S.people[Math.floor(S.r2()*S.people.length)];if(p.occ<0||!ENG.includes(OCC[p.occ])||p.occ===o.i||p.learn>0||p.proj||!able(p)||S.have[p.occ]<S.nd[p.occ]*.98)continue;S.have[p.occ]--;setOcc(S,p,o);p.goal=o.i;p.learn=52;S.tr[o.i]++;q--}}}
/* ---------- the first years: a crew first, then people in waves, a safety fund, and income that takes time ---------- */
/* families stay together. The crew comes first, then one district after another */
function opening(S){for(const p of S.people)before(S,p);S.wv=[];S.wvN=0;if(!S.rules.wave)return;const g=new Map(),seen=new Set(),L=[];
 for(const p of S.people){if(seen.has(p.id))continue;const f=[],q=[p];seen.add(p.id);while(q.length){const x=q.pop();f.push(x);const nx=[x.par,...(x.kids||[]).filter(k=>{const c=S.map.get(k);return c&&c.age<18})];if(x.age<18)nx.push(x.mum,x.dad);for(const id of nx){const y=S.map.get(id);if(y&&!seen.has(y.id)){seen.add(y.id);q.push(y)}}}L.push(f)}
 for(let i=L.length;i>1;){const j=Math.floor(S.r2()*i--);[L[i],L[j]]=[L[j],L[i]]}
 const fit=f=>f.every(p=>p.age>=20&&p.age<Math.min(62,RA(p))&&!p.lazy&&!p.sick),tot=S.people.length,crew=[],rest=[];for(const f of L)(crew.length<tot*.1&&fit(f)?crew:rest).push(...f);
 for(const p of S.people){p.seat=0;p.terms=0}const k=8,sz=Math.ceil(rest.length/k);let cur=[],n=0;const at=new Map(rest.map((p,i)=>[p.id,Math.floor(i/sz)]));
 for(let i=0;i<k;i++)S.wv.push([]);for(const p of rest){const m=p.age<18?at.get(p.mum)??at.get(p.dad)??at.get(p.id):p.par&&at.has(p.par)?Math.min(at.get(p.par),at.get(p.id)):at.get(p.id);S.wv[m].push(p)}
 S.people=crew;S.map=new Map(crew.map(p=>[p.id,p]));S.wvN=rest.length;S.wvAt=26;S.N=crew.length;S.stock={...S.stock,food:10};elect(S);plan(S)}
function wave(S){if(!S.wv||!S.wv.length||S.w<S.wvAt)return;if(S.suf<.97){S.wvAt=S.w+4;return}
 const g=S.wv.shift();S.wvAt=S.w+18;for(const p of g){p.since=S.w;p.last=S.w;S.people.push(p);S.map.set(p.id,p)}S.wvN-=g.length;S.news.push({world2:g.length.toLocaleString('en')+' more people have moved in.'+(S.wv.length?'':' Everyone is here now.')})}
/* pay from income first, then from the safety fund */
const payOut=(S,x)=>{const a=Math.min(x,Math.max(0,S.cash));S.cash-=a;const b=Math.min(x-a,S.safe);S.safe-=b;S.fy.d+=b;S.fy.o+=a+b;return a+b};
const earn=(S,x)=>{S.cash+=x;S.fy.i+=x};
/* other bills: the host country, and outside experts for the first eight years */
const others=S=>S.free?0:(S.rules.fleet?Math.max(0,S.rules.fleet*S.base/20000-1500)*600/52:0)+(S.x?S.x.e:0)+(S.rules.host*S.N+Math.max(0,1-S.w/416)*3e7*S.base/20000)/52;
/* customers have to be found first */
const market=S=>S.free?1:.1+.9*(1-Math.exp(-S.w/52/S.rules.mk));
const newFund=S=>{S.safe=S.rules.safe*1e6*S.base/20000;S.safe0=S.safe;S.owe=0;S.oweX=0;S.fy={i:0,o:0,d:0};S.fl=[];S.selfY=0;S.drawn=0;S.cash=0;S.wv=S.wv||[];S.wvN=S.wvN||0};
function books(S){const f=S.fy;S.fl.push([S.w,f.i,f.o,f.d,S.safe,S.net.blk,homeN(S)/Math.max(1,S.people.length)]);S.drawn+=f.d;S.fy={i:0,o:0,d:0};const L=S.fl.slice(-3);if(!S.selfY&&L.length===3&&!S.wv.length&&L.every(x=>x[1]>=x[2]*.98)&&S.owe<1){S.selfY=S.w-104;S.news.push({cds:'The city has paid its own bills for three years in a row'})}}
/* ---------- quanta for extras. One quantum is one hour of somebody's work. The basics cost nothing. Spent quanta vanish, no shop or cafe earns anything ---------- */
/* [name, sector that does the work, hours each today, share robots can take, materials in quanta, euros of things from outside, wished for per person a year, already in the city's normal work, how it works] */
const EXT=[['Cafés and pastries','food',.35,.5,.1,.4,60,0],['Restaurant dinners','food',1.4,.35,.4,1.5,16,0],['Clothes from boutiques','goods',5,.5,1,6,3,1],['Hair, beauty and spa','care',1,.1,.1,1,8,0],['Books, flowers and gifts','arts',1,.3,.3,2,6,1],['Cinema, concerts and clubs','arts',.6,.3,.1,1,12,1],['Courses and coaching','teach',1.5,.2,.1,0,5,0],['Pets and vets','care',1,.2,.3,4,3,0],
 ['Hobby and sports gear','goods',14,.7,6,60,.5,0],['Furniture made to order','goods',28,.5,8,20,.25,0],['Extra electronics','goods',5,.7,10,150,.3,0],['Trips outside the city','trade',1,.3,0,650,.9,0]],BIG=8;
const EURH=43;/* what an hour of export work brings in */
const xhour=(S,c)=>EXT[c][2]*(1-S.rules.auto*EXT[c][3]*S.ai),price=(S,c)=>Math.max(1,Math.round(100*(xhour(S,c)+EXT[c][4]*(1-.5*S.ai)+EXT[c][5]/EURH)))/100;
/* an amount in words: 40 bits, 1 quantum 40 bits, 12 quanta */
const qn=v=>{const b=Math.round(v*100);if(b<100)return b+(b===1?' bit':' bits');if(b>=1000)return Math.round(b/100)+' quanta';const q=Math.floor(b/100),x=b%100;return q+(q===1?' quantum':' quanta')+(x?' '+x+(x===1?' bit':' bits'):'')};
const taste1=(p,c)=>{const x=Math.imul(p.id*31+c*977+7,2654435761)>>>0;return .35+1.3*(x/4294967296)};
const newX=()=>({A:40,cap:EXT.map(()=>0),D:EXT.map(()=>0),sv:EXT.map(()=>.6),tr:EXT.map(()=>1),u:EXT.map(()=>0),y:null,iss:0,lost:0,spent:0,h:{},e:0,vis:0,visY:0,rows:[],wt:0,good:0,wish:150,bask:0,tg:0});
/* once every four weeks everyone gets the same quanta and spends them on what they like */
function spend(S){const X=S.x,R=S.rules,r=S.r2,n=EXT.length,pr=EXT.map((_,c)=>price(S,c)),D=Array(n).fill(0),U=Array(n).fill(0),fd=Math.pow(R.fade?.7:1,1/13);let N=0,good=0,wt=0,ws=0;
 for(let c=0;c<n;c++)X.tr[c]=cl(X.tr[c]+(1-X.tr[c])*.1+(r()-.5)*.16,.6,1.6);
 const wsum=EXT.slice(BIG).reduce((a,e)=>a+e[6],0);
 for(const p of S.people){if(p.age<14)continue;N++;const inc=X.A/13*(p.age<18?.5:able(p)&&p.lazy&&R.half&&!(R.help&&p.mind<.5)?.5:1)*(1+xhOf(S,p)/Math.max(1,HY(S)*35))*(1+R.bonus*bonusN(p,S))*(R.skill&&able(p)&&p.occ>=0&&(OCC[p.occ].t>=4||HARD.has(p.occ))?1+R.skill:1);X.iss+=inc;
  const g=p.bg??-1,keep=g>=0&&R.save?Math.min(p.cred,pr[g]):0,l=(p.cred-keep)*(1-fd);X.lost+=l;p.cred+=inc-l;
  let C=0;for(let c=0;c<BIG;c++)C+=EXT[c][6]*taste1(p,c)*X.tr[c]/13*pr[c];
  if(!R.credits){for(let c=0;c<n;c++){const d=EXT[c][6]*taste1(p,c)*X.tr[c]/13*1.2;D[c]+=d;U[c]+=d*X.sv[c]}p.ex=.85;good++;continue}
  const b=g>=0?Math.min(p.cred,Math.max(inc*.6,p.cred-pr[g])):Math.min(p.cred,Math.max(inc*.8,p.cred-X.A/6)),f=Math.min(1,b/C);let got=0;
  for(let c=0;c<BIG;c++){const d=EXT[c][6]*taste1(p,c)*X.tr[c]/13*f,q=d*X.sv[c];D[c]+=d;U[c]+=q;got+=q*pr[c]}
  p.cred-=got;X.spent+=got;
  if(g<0){if(r()<wsum/13){let x=r()*wsum*1.0,c=BIG;for(;c<n-1;c++)if((x-=EXT[c][6]*1)<0)break;p.bg=c;p.bw=0}}
  else{p.bw=(p.bw||0)+1;if(p.cred>=pr[g]){D[g]++;if(r()<X.sv[g]){U[g]++;p.cred-=pr[g];X.spent+=pr[g];p.bg=-1;p.bw=0}}}
  const e=.75*got/C+.25*(1-cl((p.bw||0)/13));p.ex+=(e-p.ex)*.2;if(p.ex>=.7)good++;if((p.bg??-1)>=0&&p.bw>12)wt++}
 X.out=U[n-1]*10/28;X.good=N?good/N:0;X.wt=N?wt/N:0;X.n=N;X.D=D;
 /* shops, kitchens and studios follow what people really take. Trips are limited by the euros the city can spare */
 const pot=S.N*(S.selfY?200+Math.max(0,(S.fl&&S.fl.length?S.fl[S.fl.length-1][1]-S.fl[S.fl.length-1][2]:0)/S.N*.4):200)/13;
 for(let c=0;c<n;c++){X.cap[c]=c===n-1?pot/EXT[c][5]:X.cap[c]+(D[c]*1.04-X.cap[c])*.3;X.sv[c]=cl(X.cap[c]/Math.max(.01,D[c]),.05,1);X.u[c]+=U[c]}
 const h={};let e=0;for(let c=0;c<n;c++){if(!EXT[c][7])h[EXT[c][1]]=(h[EXT[c][1]]||0)+U[c]*xhour(S,c)/4;e+=U[c]*EXT[c][5]/4}
 const nights=S.block?0:R.rooms*S.N/20000*7*.65*market(S);X.vis=R.visit?nights/7:0;X.visE=R.visit?nights*110:0;h.trade=(h.trade||0)+nights*1.1;X.h=h;X.e=e}
/* once a year the city sets the amount: more when there is room, less when work gets heavy or queues grow */
function credYear(S){const X=S.x,pr=EXT.map((_,c)=>price(S,c)),k=X.n||1;X.wish=EXT.reduce((a,e,c)=>a+e[6]*pr[c],0);X.y=X.u.map((u,c)=>[u/k,u/k*pr[c]]);X.lostY=X.lost/Math.max(1,X.iss);X.rows.push([S.w,X.A,X.wish,X.good,X.spent/k,X.lostY]);X.u=X.u.map(()=>0);X.iss=X.lost=X.spent=0;
 const q=EXT.slice(0,-1).reduce((a,_,c)=>a+X.sv[c],0)/(EXT.length-1),H=HY(S)*35;if(S.rules.tune)X.A=cl(X.A*(H>30||S.wvN||S.suf<.97?.9:H>27.5?1.03:q<.85?1.03:1.15),28,X.wish*1.04)}
/* the work behind it, as an extra need in each field */
const xneed=(S,s)=>S.x&&S.x.h[s]?S.x.h[s]*.62/35/S.N/(1-S.rules.auto*can(S,s)*(.35+.65*S.sup)):0;
/* ---------- homes: everyone chooses between a flat and a house with a garden, and can swap when life changes ---------- */
const HOUSES=10440,LOTS=[4320,6264],PER=[20,29],AREA=(h,n)=>h?Math.min(150,n<2?75:90+14*(n-2)):n<2?48:66+14*(n-2);
/* a higher level brings more room: modules for every member of the household. Houses get an upper floor or a garden room, flats a bigger balcony room. mod runs from 0 to the level gained, as crews can only fit so many a year */
const MODA=[6,10],homeUp=S=>{S.mod=S.mod||0;const goal=S.rules.grow?S.level-1:0;S.mod=Math.min(goal,S.mod+13/52/6*(1+2*(S.hum||0)))};
/* share that would choose a house with a garden, by stage of life */
const WANT=(n,kids,a)=>kids?.85:n>1?(a<35?.55:.68):a<35?.3:a<67?.42:.36;
function households(S){const M=new Map();for(const p of S.people){let h=p;if(p.age<24){const m=S.map.get(p.mum)||S.map.get(p.dad);if(m)h=m}let k=h.id;if(h.par&&S.map.has(h.par))k=Math.min(k,h.par);let q=M.get(k);if(!q)M.set(k,q={k,m:[],kids:0,a:0,h:null});q.m.push(p);if(p.age<18)q.kids++;else q.a=Math.max(q.a,p.age)}return M}
function housing(S,first){const f=S.N/Math.max(S.N,S.base),tot=Math.round(HOUSES*S.base/20000),R=S.rules,cap=[0,Math.round(tot*R.garden)];cap[0]=tot-cap[1];const M=households(S),L=[],use=[0,0];let want=0,m2=0,ok=0,mv=0,hp=0;
 for(const q of M.values()){const v=q.m.find(p=>p.hh!==undefined&&p.age>=18)||q.m[0];q.t=(Math.imul(q.k,2246822519)>>>0)/4294967296;q.w=q.t<WANT(q.m.length,q.kids,q.a)?1:0;q.h=first?-1:v.hm??-1;L.push(q)}
 for(const q of L)if(q.h>=0)use[q.h]++;L.sort((a,b)=>(b.kids>0)-(a.kids>0)||(b.wt||0)-(a.wt||0));
 /* those with children first, then whoever has waited longest */
 for(const q of L)if(q.h!==q.w&&use[q.w]<cap[q.w]){if(q.h>=0){use[q.h]--;mv++}q.h=q.w;use[q.w]++;q.nw=1}
 for(const q of L)if(q.h!==q.w&&use[q.w]<cap[q.w]){if(q.h>=0){use[q.h]--;mv++}q.h=q.w;use[q.w]++;q.nw=1}
 for(const q of L)if(q.h<0){q.h=use[1-q.w]<cap[1-q.w]?1-q.w:0;use[q.h]++;q.nw=1}
 /* the average comes out at the square metres you chose, before any extra rooms of a higher level */
 const HK=(R.sqm||40)*S.N/L.reduce((a,q)=>a+AREA(q.h,q.m.length),0);S.hk=HK;
 for(const q of L){const met=q.h===q.w?1:0,a=Math.round(AREA(q.h,q.m.length)*HK)+Math.round((S.rules.grow?MODA[q.h]*q.m.length*(S.mod||0):0));m2+=a;want+=q.w?q.m.length:0;hp+=q.h?q.m.length:0;if(met)ok+=q.m.length;for(const p of q.m){p.hh=q.k;p.hm=q.h;p.hq=met;p.ha=a;p.hs=q.m.length}}
 lots(S,L);
 const o=S.hs||{mv:0};S.hs={n:L.length,use,cap,want:want/S.N,inH:hp/S.N,ok:ok/S.N,m2:m2/S.N,tot:m2,mv:o.mv+(first?0:mv),mvY:o.mvY||0,sz:S.N/L.length}}
/* every household gets its own address: house number or flat number */
function lots(S,L){const tk=[new Uint8Array(LOTS[0]),new Uint8Array(LOTS[1])],nw=[];for(const q of L){const v=q.m.find(p=>p.lot!==undefined&&p.lh===q.h);if(v&&!tk[q.h][v.lot]){tk[q.h][v.lot]=1;q.l=v.lot}else nw.push(q)}
 for(const q of nw){const n=LOTS[q.h];let i=Math.imul(q.k,2654435761)>>>0;i%=n;if(S.base<20000)i=q.h?Math.floor(i/261)*261+i%261%78:Math.floor(i/80)*80+i%20;let t=0;while(tk[q.h][i]&&t++<n)i=(i+1)%n;tk[q.h][i]=1;q.l=i}
 for(const q of L)for(const p of q.m){p.lot=q.l;p.lh=q.h;p.home=Math.floor(q.l/PER[q.h])}}
/* ---------- a life's work: art, craft and long service count too ---------- */
const FORM=[['Music','music'],['Painting and sculpture','painting and sculpture'],['Theatre, film and dance','theatre, film and dance'],['Clothes','clothes of their own design'],['Furniture and things for the home','furniture and things for the home'],['Writing','writing'],['Coaching children','coaching children'],['Looking after neighbours','looking after neighbours'],['Gardens and nature','gardens and nature']];
const maker=p=>p.age>=16&&p.art>.6;
/* free time turns into years of practice. After about 15 years people can be put forward, and residents decide */
function life(S){const r=S.r2,free=cl(1.15-S.hours,.1,1);let n=0;const f=Array(FORM.length).fill(0);
 for(const p of S.people){if(!maker(p))continue;n++;f[p.form]++;p.artY+=(p.job==='arts'&&p.age<RA(p)?1:p.age>=RA(p)?.9:free)*13/52;
  if(p.artY>15&&!p.gift&&r()<.018*p.art){if(r()<.65){p.gift=1;S.gifts++;p.wins++;p.worth=.5+r()*.5;p.top=topOf(S);p.bon=[S.w+520];S.giftLog.unshift({w:S.w,t:full(p)+', '+Math.floor(p.age),f:p.form,y:Math.round(p.artY)});if(S.giftLog.length>8)S.giftLog.pop();if(S.giftLog.length&&r()<.3)S.news.push({cds:full(p)+(atTop(S)?' is thanked by the city, for ':' moves one step up, for ')+Math.round(p.artY)+' years of '+FORM[p.form][1]})}else p.artY-=4}}
 S.makers=n;S.forms=f;const goal=S.rules.craft?cl(.35+2.2*n/S.N*free+.25*cl(S.stock.arts/2)):.15;S.cul+=(goal-S.cul)*.04;S.newT+=((S.rules.craft?1-.62*S.cul:1.02)-S.newT)*.03}
/* ---------- the outside world, people who leave, and more cities ---------- */
const CITY=7.17e9,NAMES='Solane Verda Kernow Lumen Aldera Tavira Noria Elmar Isola Corva Maris Bruna Halden Ostra Vela Rovan Selma Tiber Undine Yarrow'.split(' ');
const newNet=()=>({c:[],t:[],prog:0,on:0,fund:0,start:0,log:[],pl:[[0,20000]],hos:.1,tax:0,left:0,leftY:0,leftL:0,skilled:0,why:{},pat:0,patY:0,patL:0,lic:[],blk:0,debt:0,paid:0,miss:0,tn:0,sold:{}});
const nlog=(S,t)=>{S.net.log.unshift({w:S.w,t});if(S.net.log.length>8)S.net.log.pop();S.news.push({world2:t})};
/* square metres a person compared with the 40 of the first plan */
const sfOf=S=>(S&&S.rules.sqm||40)/40;
/* calories: what the city plans to offer, and what people need. Hard work needs more, and there is less of it every year. f: food compared with 2,400 for every adult */
const kcal=S=>{const R=S.rules,H=S.hl&&S.hl.length?cl(S.hl[S.hl.length-1][1]/35):.3;let a=0,b=0,c=0,n=0;for(const p of S.people){const k=p.age<18?0:p.age>=67?2:1;n++;a+=k===0?R.kK:k===2?R.kE:R.kA+(R.kH-R.kA)*(able(p)?H:0);b+=k===0?1800:k===2?2100:2400+(able(p)?800*H:0);c+=k===0?1800:k===2?2100:2400}S.kc={avg:a/n,need:b/n,f:a/c}},kcF=R=>R?(.18*R.kK+.2*R.kE+.62*(R.kA+(R.kH-R.kA)*.1))/(.18*1800+.2*2100+.62*2400):1;
const homeN=S=>S.people.length+(S.net.hx||0);
const netPop=S=>homeN(S)+S.net.c.reduce((a,c)=>a+c.p,0)+S.net.t.reduce((a,t)=>a+(t.on?t.p:0),0)+(S.net.ap||0);
const prV=P=>Math.min(1,Math.log10(Math.max(1,P/20000))/4);
/* people on Earth, UN medium path, then level */
const earth=t=>t<58?8.2e9+2.1e9*Math.sin(t/58*Math.PI/2):10.2e9+1e8*Math.max(0,1-(t-58)/16),roomE=S=>cl(1-netPop(S)/earth(S.w/52));
/* share of its supplies the whole network still buys outside: cities and towns specialise and swap */
const netN=S=>S.base<5000?1:Math.max(1,netPop(S)/20000);
const swap=S=>Math.pow(netN(S),-.35)*(S.net.c.some(c=>c.ln)?.95:1);
const yearly=S=>{const q=S.rules.loan*CITY*S.base/20000*(1+S.rules.a_unf)/1.15;return q*.03/(1-Math.pow(1.03,-50))};
/* places for the next cities are kept free ahead of time: six about 22 km away, twelve about 40 km away, eighteen about 58 km away and so on. Chance moves each one a little, towards the resources it will use */
const site=S=>{const u=S.r2(),v=S.r2(),i=S.net.c.filter(c=>!c.tw).length;if(!S.rules.roads)return{km:Math.round(18+u*27),a:S.net.c.length*2.399+v*.5};let k=i,m=1;while(k>=6*m){k-=6*m;m++}return{km:Math.round(18*m+1+u*6),a:(m===1?[0,1,3,4,2,5][k]:k+.5)*Math.PI/3/m+(v-.5)*.35/m}};
const cXY=(n,i)=>i<0?[0,0]:[Math.cos(n.c[i].a)*n.c[i].km,Math.sin(n.c[i].a)*n.c[i].km],cD=(n,i,j)=>{const a=cXY(n,i),b=cXY(n,j);return Math.max(5,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])))};
/* every link there is: [from, to, km, week]. -1 is Foundation */
const linksOf=n=>[...n.c.map((c,i)=>c.ln?[c.lt??-1,i,c.lk??c.km,c.ln]:0).filter(Boolean),...(n.rg||[])];
const wayKm=(n,L,a,b)=>{const d=new Map([[a,0]]),done=new Set();for(;;){let u=null,m=1e9;for(const [k,v] of d)if(!done.has(k)&&v<m){m=v;u=k}if(u===null)return 1e9;if(u===b)return m;done.add(u);for(const [p,q,k] of L){const o=p===u?q:q===u?p:null;if(o!==null&&m+k<(d.get(o)??1e9))d.set(o,m+k)}}};
/* a loop is built where the way round is at least one and a half times as long as the direct one. It also keeps every city within reach when one line fails */
const ringOf=n=>{const L=linksOf(n);if(L.length<3)return null;const key=L.length+'|'+n.c.length;if(n.rk&&n.rk.key===key)return n.rk.g;let g=null,best=1.5;const I=n.c.map((c,i)=>c.ln&&!c.tw?i:-1).filter(i=>i>=0).slice(0,18);for(const i of I)for(const j of I){if(j<=i)continue;const k=cD(n,i,j);if(k>34||L.some(l=>l[0]===i&&l[1]===j||l[0]===j&&l[1]===i))continue;const q=wayKm(n,L,i,j)/k;if(q>best){best=q;g={k:'ring',i,j,km:k,q:0,c:n.c[j]}}}n.rk={key,g};return g};
/* each quarter: licences, building the next city, towns that switch over, how the world reacts */
const sizeUp=S=>{const n=S.net,h=S.base===20000?Math.max(0,(S.rules.size||20)*1000-20000):0;n.h0=h;n.hcap=h;n.hx=h*S.people.length/S.base;const tw=S.base>=5000&&S.rules.tw||[];const p0=Math.round(S.people.length+n.hx);tw.forEach((t,i)=>n.c.push({n:'Foundation '+t.n,w:0,p:p0,f:4000,cap:S.base+h,y:0,rs:t.rl[i%Math.max(1,t.rl.length)],rl:t.rl,km:t.km,cp:t.p,a:i*2.399+.3,tw:1}));n.pl=[[0,p0*(1+tw.length)]]};
/* the same picks as on the world map: the network first fills the countries it started in, an eighth of the growth goes abroad, and half of what finds no room at home, countries can close and open, a crisis slows everything. tq: people in towns that are still switching */
const homeP=S=>(S.rules.hp||(S.rules.place==='lv'?1.9e6:4.5e8))+(S.net.c.filter(c=>c.tw).reduce((a,c)=>a+(c.cp||5e7),0));
function reach(S,P1){const n=S.net,R=S.rules,r=S.r2,w=R.open?0:R.world,yr=S.w/52,E=earth(yr),s=cl(P1/E),nh=1+n.c.filter(c=>c.tw).length;if(!n.hb){n.hb=Array(nh).fill(0);n.o=0;n.cl=.35*w;n.cz=0}if(!w){n.cl=0;n.hb.fill(0)}
 const PH=Math.min(E*.95,homeP(S)*E/8.2e9),h=Math.max(0,P1-n.o),k=(.006+.15*s)/Math.max(.3,w)/4;
 n.cl=cl(n.cl-n.cl*k+(1-n.cl)*.001*w*(1-s)*(1-s));if(w&&yr>5)for(let i=0;i<nh;i++){if(n.hb[i]){if(r()<k){n.hb[i]=0;nlog(S,'A country that was closed opens up to new cities again.')}}else if(r()<.001*w*(1-s)*(1-s)*(1-Math.min(1,h/PH))){n.hb[i]=1;nlog(S,nh>1?'One of the first countries blocks new cities for now.':'The country blocks new cities and towns for now.')}}
 if(n.cz>0)n.cz--;else if(R.world&&r()<.0075*R.world){n.cz=8+Math.floor(r()*20);nlog(S,'A world crisis slows everything for '+Math.round(n.cz/4)+' years.')}
 if(blocked(S))n.hb[0]=1;const rh=Math.max(0,1-h/PH)*(1-n.hb.reduce((a,b)=>a+b,0)/nh),ro=Math.max(0,1-n.o/Math.max(1,(E-PH)*(1-n.cl))),op=1-n.hb.reduce((a,b)=>a+b,0)/nh,a=h*rh,b=n.o*(ro+.5*(1-ro)*(1-n.cl)*(1-s))+.5*h*Math.min(1,h/PH)*op*ro*(1-s);n.fh=a+b>0?a/(a+b)*(1-.12*(1-s)):0;return (a+b)/Math.max(1,P1)*(n.cz>0?.4:1)}
/* news of unfairness travels slowly. When others clearly live better, far fewer towns vote yes and fewer people ask to join. How strongly is a guess */
const passV=(S,P)=>(S.rules.a_y0+(S.rules.a_y1+.02-S.rules.a_y0)*prV(P))*(1-(S.rules.fair??.35)*(S.net.rep||0))*(S.hu?S.hu.jo:1);
const pipeP=S=>(S.net.tq||[]).reduce((a,t)=>a+t[1],0);
const JOIN=10000;
function hostile(S){const n=S.net,R=S.rules;if(!R.hg){if(n.hg&&n.hg.on)n.hb[0]=0;n.hg=null;return}const H=n.hg||(n.hg={r:rng(S.seed^0x6d2b11c3),on:0,s:0,e:0,n:0,t:0}),r=H.r;
 if(H.on){H.t++;n.tax=Math.max(n.tax,.35);if(S.w>=H.e){H.on=0;if(n.hb)n.hb[0]=0;nlog(S,'The home country is friendly again. Building can go on.')}}
 else if(S.w>260&&r()<R.a_host/4*1.107){H.on=1;H.n++;H.s=S.w;H.e=S.w+260+Math.floor(r()*780);S.block=Math.max(S.block||0,13+Math.floor(r()*26));nlog(S,'The government of the home country turns against the city. High taxes on trade, and no new cities or towns there.')}}
const blocked=S=>!!(S.net.hg&&S.net.hg.on),others1=S=>S.net.c.some(c=>c.tw)||S.net.o>5000;
function network(S){const Q1=S.queue,n=S.net,R=S.rules,r=S.r2,yr=S.w/52,P=netPop(S),P1=P+pipeP(S);n.rep=(n.rep||0)+(cl((S.ah?S.ah.env:0)+(S.gp?S.gp.env:0))-(n.rep||0))*.06;n.tq=n.tq||[];for(const t of n.tq)if(t[0]<=S.w)n.ap+=t[1];n.tq=n.tq.filter(t=>t[0]>S.w);
 n.lic=n.lic.filter(l=>l.e>S.w);const pay=n.lic.reduce((a,l)=>a+(l.s<=S.w?l.v:0),0)/4*(1-.5*n.hos*Math.min(1,R.world));earn(S,pay);n.pat+=pay;n.patY+=pay;
 const H=R.open?0:cl(R.world*(.1+.08*Math.log2(Math.max(1,P/20000))));n.hos+=(H-n.hos)*.1;
 if(R.open)n.tax=0;else if(R.world>0&&r()<.02*R.world*(.5+2*n.hos)){n.tax=Math.min(.35,.05+n.hos*.5*r()+.05*R.world);nlog(S,'Governments outside put a '+Math.round(n.tax*100)+'% tax on trade with the city.')}else n.tax*=.97;hostile(S);
 const free=Math.max(0,35-S.hours*35),T=meanT(S),HM=S.hum||0,FU=S.fus||0,work=pop=>pop*.55*free*46*BLD(S)*45*Math.sqrt(T)+pop*R.auto*(.15+.85*S.ai)*(1+3*HM)*4000*12*BLD(S);
 n.ap=n.ap||0;n.ac=n.ac||0;n.at=n.at||0;const RE=reach(S,P1);if(roomE(S)<.02&&S.level>=R.topL+(S.lifted||0)){if(R.nxt===0){if(!S.goalG){S.goalG=S.w;nlog(S,'All of humanity lives at level 2. Everyone voted: the next goal is to explore space together.')}}else{if(!S.lifted)nlog(S,'All of humanity lives at level 2. Everyone voted to move on to level 3 together.');S.lifted=S.level+1-R.topL}}n.hx=n.hx||0;n.hcap=n.hcap||0;n.bt=n.bt||0;n.sp=n.sp||0;future(S);
 /* building: a city first grows, district by district, on the land kept free for it. Only then does the next city start. Every city helps, and each doubling of what has been built makes it about 10% cheaper */
 if(R.build>0&&S.w>104&&S.base>=5000){const mx=Math.max(S.base+(n.h0||0),R.big*1000),SZ=Math.min(20000,mx),inn=Math.max(0,20000-S.base),ring=h=>h-inn<30000?3750:3125,small=Math.pow(20000/SZ,.15);
  const goal=()=>{const l=n.c.find(c=>!c.ln&&!c.tw&&c.p>=mx*.9&&homeN(S)>=mx*.9);if(l){if(!R.roads)return{k:'link',c:l,q:0,to:-1,km:l.km};const i=n.c.indexOf(l);let to=-1,km=l.km;n.c.forEach((c,j)=>{if(c.ln&&!c.tw&&j!==i){const d=cD(n,i,j);if(d<km){km=d;to=j}}});return{k:'link',c:l,q:0,to,km}}if(R.roads){const g=ringOf(n);if(g)return g}const tw=n.c.filter(c=>c.tw&&c.cap<mx).sort((a,b)=>a.cap-b.cap)[0];if(S.base+n.hcap<mx&&!(tw&&tw.cap<S.base+n.hcap))return{k:'home',q:ring(n.hcap)};if(tw)return{k:'city',c:tw,q:tw.cap-SZ<30000?3750:3125};const c=n.c.find(c=>c.cap<mx);return c?{k:'city',c,q:c.cap-SZ<30000?3750:3125}:{k:'new',q:SZ}};
  const price1=g=>(g.k==='link'||g.k==='ring'?g.km*65e6:g.q*CITY/20000*(g.k==='new'?small*(1+.38*(sfOf(S)-1)):.65*(1+.58*(sfOf(S)-1))))*(1+(R.layF||0))*(1+R.a_unf)/1.15*Math.pow(T,-.6)*(1-.25*S.ai)*Math.pow(1+n.bt/20000,-.15)*(1-.5*HM)*(1-.15*FU);
  let g=goal(),need=price1(g);const on=(g.k==='link'||g.k==='ring'||S.queue>(g.k==='new'?SZ*.2:1500))&&S.suf>.97&&!(blocked(S)&&!others1(S));if(on&&!n.on){n.on=1;n.start=S.w;nlog(S,g.k==='new'?'Building the next city has started.':'Building the first new district has started.')}else if(!on)n.on=0;
  if(n.on){const out=.35*(1-S.indep)+.05;
   const own=(work(homeN(S))+n.c.filter(c=>c.p>c.cap*.5).reduce((a,c)=>a+work(c.p),0)+work(n.ap))/4,sp=S.selfY?Math.max(0,S.cash-S.N*700)*.25:0;S.cash-=sp;
   /* the first city gives what it earns above its needs. Every other city gives half as much a person, because they sell to the same customers. People who move in bring JOIN euros each */
   const pp=sp/Math.max(1,S.N)*(1-.6*(S.gp?S.gp.g:0)),tw=n.c.filter(c=>c.tw).reduce((a,c)=>a+c.p,0),g1=pp*homeN(S),g2=pp*tw+.5*pp*Math.max(0,P-homeN(S)-tw),g3=(n.jn||0)*R.a_join;n.jn=0;n.fund+=g1+g2+g3;const B=n.bk||(n.bk={need:0,own:0,oth:0,join:0,paid:0,wait:0,hrs:0,y:[]});B.own+=g1;B.oth+=g2;B.join+=g3;
   n.rate=own/(1-out);n.wk=price1({k:'home',q:3750})/n.rate*13;if(!n.wk0)n.wk0=n.wk;const fill=2500*Math.sqrt(T)*(1+2*S.ai+3*HM);n.fill=fill;
   const want=own/(1-out)*out,can1=Math.min(want,n.fund),f1=want?can1/want:1;n.fund-=can1;n.sp+=own*f1/(1-out);B.need+=want;B.paid+=can1;B.hrs+=own*f1/45;B.f=f1;if(f1<.98)B.wait++;if(n.y1!==Math.floor(yr)){n.y1=Math.floor(yr);B.y.push([S.w,B.need,B.paid,B.own,B.oth,B.join,n.fund])}
   if(n.c.length>=120&&goal().k==='new'){const u=Math.floor(Math.min(n.sp/need,S.queue/g.q));if(u>0){n.sp-=u*need;n.bt+=u*g.q;n.ac+=u;const pp=Math.min(S.queue,u*g.q);n.ap+=pp;S.queue-=pp}n.sp=Math.min(n.sp,need)}
   let left=S.queue;for(let z=0;z<60&&n.sp>=need&&!(g.k==='new'&&n.c.length>=120);z++){if(g.k!=='link'&&g.k!=='ring'&&left<g.q*.2){n.sp=Math.min(n.sp,need);break}n.sp-=need;n.bt+=g.q;left-=g.q;
    if(g.k==='home'){n.hcap=Math.min(mx-S.base,n.hcap+g.q);n.dn=(n.dn||0)+1;S.news.push({world2:'New district '+n.dn+' is ready, homes for '+g.q.toLocaleString('en')+' people.'});nlog(S,'New district '+n.dn+' of Foundation is ready.')}
    else if(g.k==='link'){g.c.ln=S.w;g.c.lt=g.to;g.c.lk=g.km;nlog(S,'Fast train and goods tunnel from '+(g.to<0?'Foundation':n.c[g.to].n)+' to '+g.c.n+' opened, '+g.km+' km, about €'+(g.km*65e6/1e9).toFixed(1)+' billion.')}else if(g.k==='ring'){(n.rg=n.rg||[]).push([g.i,g.j,g.km,S.w]);nlog(S,'The line from '+n.c[g.i].n+' to '+n.c[g.j].n+' closes a loop, '+g.km+' km.')}
    else if(g.k==='city'){g.c.cap=Math.min(mx,g.c.cap+g.q);if(g.c.cap>=mx)nlog(S,g.c.n+' has room for '+mx.toLocaleString('en')+' people.')}
    else{const c={n:NAMES[n.c.length%20]+(n.c.length>19?' '+(Math.floor(n.c.length/20)+1):''),w:S.w,p:0,f:4000,cap:SZ,y:S.w,rs:resNew(S),...site(S)};n.c.push(c);nlog(S,'City '+(n.c.length+1)+', '+c.n+', has opened.')}
    g=goal();need=price1(g)}}
  n.prog=Math.min(1,n.sp/need);n.kind=g.k;n.what=g.c?g.c.n:'';n.gg=g.k==='link'?[g.to,n.c.indexOf(g.c),g.km]:g.k==='ring'?[g.i,g.j,g.km]:null}
 const nat=((S.tfr||1.4)-2.05)*.0025;if(R.rcy){const P9=netPop(S),j=Math.max(0,P9-(n.p9||P1));n.p9=P9;n.carN=(n.carN||0)+j*.62;n.scr=(n.scr||0)+j*3.1}
 {const add=Math.min(Math.max(0,n.hcap-n.hx),n.fill||2500,S.queue);n.hx+=add;S.queue-=add;n.hx=Math.max(0,n.hx*(1+nat))}
 for(const c of n.c){const add=Math.min(Math.max(0,c.cap-c.p),n.fill||2500,S.queue);c.p+=add;S.queue-=add;c.p*=1+nat}
 n.jn=(n.jn||0)+Math.max(0,Q1-S.queue);
 /* people elsewhere ask to join at the same rate as at the first city */
 n.ap*=1+nat*roomE(S);S.queue+=(n.hx+n.ap+n.c.reduce((a,c)=>a+c.p,0))*RE*.02*(.8+.4*resNet(S).size/RK.length)*(1-.6*(R.fair??.35)*(n.rep||0))*cl((S.comf-.5)/.4);
 /* existing towns that switch to the same way of living, using the free plans */
 if(yr>8&&S.comf>.8){const m=netN(S)*RE*R.spread*.01*(1-.3*Math.min(1.5,R.world)*n.hos*(1-cl(P/earth(yr)))*2)*cl((S.comf-.8)/.12);if(r()<m||m>1){if(n.t.length>=250){const k=Math.floor(m)+(r()<m%1?1:0),ys=(R.risk?passV(S,P)*.93:1-(R.fair??.35)*(n.rep||0));n.vt=(n.vt||0)+k;n.vf=(n.vf||0)+Math.round(k*(1-ys));n.at+=Math.round(k*ys);n.tq.push([S.w+520/Math.sqrt(T),Math.max(0,Math.min(k*ys*17000,earth(yr)-P1))])}else for(let k=m>1?Math.floor(m)+(r()<m%1?1:0):1;k--;){let v=1,d=0;if(R.risk){
   /* six in ten have to say yes. The more towns already live this way, the easier it gets */
   v=r()<passV(S,P)?.6+.3*r()*r():.6-.02-.2*r()*r();n.vt=(n.vt||0)+1;if(v<.6){n.vf=(n.vf||0)+1;if(n.vt<40)nlog(S,'A town voted no. '+Math.round(v*100)+'% were for the switch, 60% are needed.');continue}}
  const t={w:S.w,p:Math.round((5000+r()*25000)*(1-(1-v)*.2)),on:0,rs:resNew(S),v,d:0};
  if(R.risk&&r()<(1-v)*.9){t.d=52+Math.floor(r()*156);n.vp=(n.vp||0)+1;if(r()<.12){n.vb=(n.vb||0)+1;nlog(S,'After protests a town took its decision back.');continue}nlog(S,'Protests in a town that voted yes. The switch takes about '+Math.round(t.d/52)+(t.d<78?' year':' years')+' longer.')}
  n.t.push(t);n.tn++;if(n.t.length<12)nlog(S,'A town outside voted to switch'+(R.risk?', with '+Math.round(v*100)+'% in favour':'')+'.')}}}
 for(const t of n.t)if(!t.on&&S.w-t.w>520/Math.sqrt(T)+(t.d||0)){t.on=1;t.o=S.w;if(n.t.filter(x=>x.on).length<12)nlog(S,'A town of '+t.p.toLocaleString('en')+' people has finished switching over.')}
 {const d=Math.max(0,netPop(S)+pipeP(S)-P1);n.o+=d*(1-n.fh)}
 {const P2=S.np=netPop(S);if(!S.g1&&S.level>=2){S.g1=S.w;S.news.push({cds:'First goal reached: everyone in the city lives at level 2'})}if(!S.g2&&P2>=.98*earth(yr)){S.g2=S.w;S.news.push({cds:'Second goal reached: everyone on Earth lives equally, '+(earth(yr)/1e9).toFixed(1)+' billion people'})}}
 n.pl.push([S.w,netPop(S)])}
/* people who decide to go: unhappy, young and single, or skilled people drawn by higher pay outside */
function leave(S){if(!S.rules.lvF||S.people.length<60)return;if(S.bd){if(!S.rules.bd)S.bd=null;else S.bd.l*=S.rules.pEx?.97:.985}const r=S.r2,n=S.net,k=.00045*S.rules.world*(1-.35*n.hos)+.00015;let any=0;
 for(const p of S.people){if(p.age<18||p.age>62||p.gone||p.seat||p.proj)continue;const sk=p.occ>=0&&OCC[p.occ].t>=4,un=p.comf<.55,q=k*(1+(un?4:0)+(p.mind<.42?1.5:0)+(sk?S.rules.bd?S.rules.pEx?S.rules.a_exp*.42:S.rules.a_exp:1:0)+(p.gn?8:0)+3*(S.gp?S.gp.env:0)+(!p.par&&p.age<35?1:0)-(p.kids.length?.4:0)+(p.uL||0));if(r()>q)continue;
  if(p.gn&&S.yg)S.yg.out++;if(sk&&S.rules.bd){const e=S.bd||(S.bd={n:0,l:0});e.n++;e.l=Math.min(1,e.l+2.5/S.N*(S.rules.pEx?.5:1))}if(S.hu&&sk&&S.rules.hE){S.hu.ex++;S.hu.br=Math.min(.4,S.hu.br+1.6/S.N*(S.rules.pEx?.6:1))}const w=p.gn?'grew up here and does not agree with the rules':p.uW&&S.hu?HWY[p.uW]:un?'not comfortable here':p.mind<.42?'felt low or lonely':sk?'higher pay outside':'wanted a different life';n.why[w]=(n.why[w]||0)+1;const go=x=>{if(x&&!x.gone){x.gone=true;S.map.delete(x.id);n.left++;n.leftY++;any=1;if(x.occ>=0&&x.age>=18&&OCC[x.occ].t>=4)n.skilled++;if(x.flag){const f=S.flags.find(z=>z.id===x.flag);if(f)f.done=x.name+' has left the city.'}}};
  const m=S.map.get(p.par);go(p);go(m);for(const id of p.kids){const c=S.map.get(id);if(c&&c.age<18)go(c)}}
 if(any)S.people=S.people.filter(p=>!p.gone)}
/* ---------- what threatens people today: [name, chance a year, grows with warming, effect(S, prepared)] ---------- */
const HAZ={
 heat:['Heat wave',.3,1,(S,g)=>{const k=toll(S,p=>p.age>74,g?.0012:.006,'the heat wave');S.batt=Math.max(0,S.batt-.08);return k?k+(k>1?' older people died':' older person died'):'nobody died'}],
 crop:['Plant disease or failed harvest',.05,.6,(S,g)=>{const k=S.rules.cellar?Math.min(6,(S.net&&S.net.c||[]).filter(c=>c.ln).length):0,q=+((g?1.5:5)*(1-.3*S.rules.vert)/(1+.15*k)).toFixed(1);S.stock.food=Math.max(0,S.stock.food-q);return q+' weeks of food lost'+(k?', linked cities sent some from their storerooms':'')}],
 grid:['Long blackout, storm or solar storm',.035,.4,(S,g)=>{S.batt=g?S.batt*.5:0;S.sup*=g?.9:.6;if(!S.rules.cellar)S.stock.food=Math.max(0,S.stock.food-(g?.3:1.5));return g?'homes and hospital kept power':'the whole city went dark'}],
 cyber:['Cyberattack',.09,0,(S,g)=>{if(S.rules.air){S.sup*=.985;return 'it reached the outside AI only. The main AI is not on the internet'}S.sup*=g?.93:.55;return g?'robots switched to local control':'robots stood still for weeks'}],
 ai:['An AI gives seriously bad advice',.04,0,(S,g)=>{const q=S.hz.af||(S.hz.af={o:0,m:0,s:0,b:0});q.m++;if(S.rules.back&&S.r2()<.9){q.s++;S.aiD={w:S.w,k:3};S.sup*=.985;return 'the other AI disagreed, and people looked at both and decided'}S.sup*=g?.93:.65;return g?'people noticed and took over':'it ran on for days before anyone noticed'}],
 germ:['Infections that resist medicines',.05,.2,(S,g)=>{const k=toll(S,p=>p.age>60||p.age<2,g?.0008:.003,'an infection that resists medicines');S.stock.care=Math.max(0,S.stock.care-(g?.5:1.5));return k?k+(k>1?' people died':' person died'):'nobody died'}],
 aiout:['One of the AIs breaks down',.03,0,(S,g)=>{const q=S.hz.af||(S.hz.af={o:0,m:0,s:0,b:0});q.o++;S.aiD={w:S.w,k:q.o%2?0:1};if(S.rules.back&&S.r2()>=.03){q.s++;S.sup*=.985;return 'the other one ran the city alone until it was repaired'}S.aiD.k=2;if(S.rules.back){q.b++;S.sup*=.7;S.batt*=.7;return 'the second one failed too, and trained people ran the city by hand for days'}S.sup*=.4;S.batt*=.4;return 'nothing could replace it, and the city stood still for weeks'}],
 quake:['Earthquake',.012,0,(S,g)=>{const k=toll(S,p=>true,g?.00006:.0007,'the earthquake');S.stock.homes=Math.max(0,S.stock.homes-(g?1.5:4));S.sup*=g?.95:.75;for(let i=0;i<S.N*(g?.004:.015);i++)S.broken.push({at:Math.floor(S.r2()*216),d:S.w+3+Math.floor(S.r2()*12)});return (k?k+(k>1?' people died':' person died'):'nobody died')+(g?', homes built to sway stood firm':', many homes were damaged')}],
 storm:['Tropical storm',.05,.6,(S,g)=>{const k=toll(S,p=>true,g?.00002:.0003,'the storm');S.batt*=g?.7:.2;S.stock.food=Math.max(0,S.stock.food-(g?.7:2)*(S.rules.cellar?.45:1));for(let i=0;i<S.N*(g?.0015:.006);i++)S.broken.push({at:Math.floor(S.r2()*216),d:S.w+2+Math.floor(S.r2()*6)});return (k?k+(k>1?' people died':' person died'):'nobody died')+', crops and roofs were damaged'}],
 cold:['Extreme cold',.06,-.4,(S,g)=>{const k=toll(S,p=>p.age>74,g?.0004:.004,'the cold');S.batt=Math.max(0,S.batt-(g?.1:.3));return k?k+(k>1?' older people died':' older person died'):'nobody died, the warm halls were open'}],
 fire:['Wildfire',.03,1,(S,g)=>{S.stock.food=Math.max(0,S.stock.food-(g?.3:1)*(S.rules.cellar?.4:1));for(let i=0;i<S.N*(g?.0003:.003);i++)S.broken.push({at:Math.floor(S.r2()*216),d:S.w+3+Math.floor(S.r2()*6)});return g?'the fields and wide paths stopped it before the homes':'it reached the edge of the city'}],
 war:['War in the region',.012,0,(S,g)=>{const q=30+Math.floor(S.r2()*70);S.block=Math.max(S.block,q);S.queue+=1500;return 'border shut for '+q+' weeks, about 1,500 people ask for shelter'}],
 water:['Water source runs low',.03,1,(S,g)=>{const q=(g?.8:3)*(S.rules.canal?.6:1);S.stock.water=Math.max(0,S.stock.water-q);return g?'recycled water covered most of it':'water was short for weeks'}],
 lies:['A wave of false stories online',.12,0,(S,g)=>{for(const p of S.people)if(S.r2()<(g?.05:.2)*(S.rules.info?.5:1))p.mind=cl(p.mind-.06);S.net.hos=Math.min(1,S.net.hos+(g?.01:.04));return g?'the open record showed what was true':'trust fell for months'}]};
/* the rehabilitation centre. Shortest stay: robbery 1 year, sexual violence 4, killing 8. Then experts and a citizen panel look twice a year. Some never stop being a danger, some leave for the outside world, and wrong verdicts come to light. About one in five who come back falls back, as in Norway. All other numbers are guesses */
const RMIN={robbery:1,'sexual violence':4,'a killing':8},rehab1=S=>{const L=S.reh||(S.reh=[]);if(S.fall&&S.fall.length&&S.fall.some(f=>f.w<=S.w)){for(const f of S.fall)if(f.w<=S.w&&!f.p.gone&&S.map.get(f.p.id)===f.p){const p=f.p;S.cr.n++;S.cr.y++;S.cr.again=(S.cr.again||0)+1;p.gone=true;p.exiled=1;p.flag=0;S.map.delete(p.id);if(S.g2||S.r2()<.55){S.cr.reh=(S.cr.reh||0)+1;L.push({p,w:S.w,t:f.t,x:0,hard:S.r2()<.3})}else{S.cr.ban++;if(!S.free)(S.banL=S.banL||[]).push({w:S.w,n:full(p),a:Math.floor(p.age),t:f.t,x:0});}}S.fall=S.fall.filter(f=>f.w>S.w);S.people=S.people.filter(p=>!p.gone)}if(S.w%26===0&&L.length){/* small groups of eight: trouble stays inside one group and costs it half a year */let hit=-1;const G=Math.ceil(L.length/8);if(S.r2()<.012*G){hit=Math.floor(S.r2()*G);S.cr.unrest=(S.cr.unrest||0)+1}let ix=0;const keep=[];for(const e of L){if(Math.floor(ix++/8)===hit){e.p.age+=.5;e.w+=26;keep.push(e);continue}const y=(S.w-e.w)/52,p=e.p,r=S.r2;p.age+=.5;const home=()=>{p.gone=false;p.exiled=0;p.flag=0;p.low=0;p.mind=Math.max(p.mind,.6);p.wasR=1;p.rob=0;if(!(p.occ>=0)&&!p.study&&p.age>=18&&p.age<60){const o=short1(S,OCC);if(o){p.learn=8;setOcc(S,p,o);p.goal=o.i}}S.people.push(p);S.map.set(p.id,p)};if(p.age>74&&r()<.05){S.cr.rd=(S.cr.rd||0)+1;continue}if(e.x&&r()<.12){home();p.felon=0;S.cr.freed=(S.cr.freed||0)+1;continue}if(!S.g2&&r()<.03){S.cr.ban++;S.cr.left=(S.cr.left||0)+1;if(!S.free)(S.banL=S.banL||[]).push({w:S.w,n:full(p),a:Math.floor(p.age),t:e.t,x:e.x});continue}if(!e.hard&&y>=RMIN[e.t]&&r()<.35){home();if(r()<.2){p.felon=1;p.hon=Math.min(p.hon,.2);(S.fall=S.fall||[]).push({p,t:e.t,w:S.w+13+Math.floor(r()*91)})}else{p.felon=0;p.hon=Math.max(p.hon,.5)}S.cr.back=(S.cr.back||0)+1;continue}keep.push(e)}S.reh=keep}if(S.w%52===0)(S.rhY=S.rhY||[]).push([S.w,S.cr.ban,S.reh.length,(S.cr.back||0)+(S.cr.freed||0),S.cr.again||0])};
const toll=(S,f,k,why)=>{let n=0;for(const p of S.people)if(!p.gone&&f(p)&&S.r2()<k){p.epid=why;n++}return n};
/* ---------- what a place is like: sun, wind and dangers from its position on Earth. Rough, and shuffled a little for every run ---------- */
const PLT=[[-74,-45,-71,-30,-70,-18,-80,-5,-78,3,-86,12,-98,16,-105,19],[-115,31,-122,38,-125,48,-136,58,-150,61,-170,53],[160,54,150,45,142,38,139,35,130,31,122,24,121,15,126,7,122,0],[95,5,101,-4,110,-8,120,-9,130,-6,142,-4,152,-5,160,-10,168,-17,178,-18,178,-38,170,-43],[14,42,21,39,28,39,37,38,45,38,52,33,58,29,66,30,70,36,78,32,85,28,93,27,96,22],[-22,64,-19,65],[-72,19,-66,18],[36,-2,40,9]];
const box=(L,x,y)=>{let m=0;for(const [a,b,c,d,v] of L){const e=Math.max(a-x,x-b,c-y,y-d,0);m=Math.max(m,v*Math.max(0,1-e/4))}return m};
const dryB=(x,y)=>box([[-14,52,16,31,1],[52,72,25,36,1],[55,104,37,46,.8],[116,143,-31,-19,1],[-117,-101,24,36,1],[13,25,-29,-19,1],[-72,-67,-48,-19,1],[-8,38,31,41,.5],[-104,-97,28,42,.4],[36,50,2,12,.7]],x,y),
stormB=(x,y)=>box([[-97,-62,14,34,1],[112,145,10,36,1],[80,94,10,23,.9],[116,152,-24,-12,.7],[38,58,-24,-12,.7],[165,180,-24,-10,.7]],x,y),floodB=(x,y)=>box([[72,120,9,31,1],[95,125,-8,9,.7],[-75,-50,-10,5,.5],[5,32,-6,12,.5],[2,20,45,53,.3],[-95,-85,30,42,.4]],x,y);
const quakeB=(x,y)=>{let m=99;for(const L of PLT)for(let i=0;i+3<L.length;i+=2){const c=Math.cos(y*.01745),ax=(L[i]-x)*c,ay=L[i+1]-y,bx=(L[i+2]-x)*c,by=L[i+3]-y,dx=bx-ax,dy=by-ay,t=cl(-(ax*dx+ay*dy)/(dx*dx+dy*dy||1));m=Math.min(m,Math.hypot(ax+dx*t,ay+dy*t))}return m<2.5?1:Math.max(0,1-(m-2.5)/6)};
function locF(lat,lon,seed){const r=rng(((seed??1)^0x51ed27)>>>0),j=()=>seed===undefined?1:.6+.8*r(),a=Math.abs(lat),ip=(P,x)=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const f=(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return P[i-1][1]+(P[i][1]-P[i-1][1])*f}return P[P.length-1][1]};
 const dry=dryB(lon,lat),st=stormB(lon,lat),fl=floodB(lon,lat),qk=quakeB(lon,lat),hot=ip([[0,1.6],[30,1.7],[45,1],[57,.5],[70,.1]],a)*(1+.4*dry);
 return{sun:[ip([[0,1.1],[25,1.15],[45,.8],[57,.45],[70,.3]],a)*(1+.12*dry),ip([[0,.05],[25,.25],[45,.55],[57,.82],[70,1]],a),ip([[0,.5],[25,.6],[45,.75],[55,1.15],[70,1.25]],a)],chill:ip([[0,0],[45,0],[57,.1],[70,.25]],a),heat:hot*j(),crop:(.8+.8*dry+.4*fl)*j(),water:(.4+3.5*dry)*j(),germ:(a<23?2.2:1)*j(),dry:(.6+2*dry)*j(),flood:(.6+2.6*fl)*j(),quake:qk*2.2*j(),storm:st*4*j(),cold:ip([[0,0],[42,0],[52,1],[60,2.4],[70,4]],a)*j(),fire:(dry>.3&&dry<.9?2:a>50?.8:.5)*j(),raw:{dry,st,fl,qk,hot,a}}}
const locTxt=f=>{const w=f.raw,L=[];L.push(f.sun[0]>1?'Strong sun all year':f.sun[0]>.65?'Good sun, weaker in winter':'Little sun in winter, strong wind');if(w.qk>.6)L.push('earthquakes are a real danger');else if(w.qk>.2)L.push('some earthquakes');if(w.st>.4)L.push('tropical storms');if(w.fl>.4)L.push('heavy floods');if(w.dry>.7)L.push('very dry, water has to be reused or taken from the sea');else if(w.dry>.3)L.push('dry summers and wildfires');if(w.hot>1.4)L.push('strong heat');if(w.a>50)L.push('hard winters');if(w.a<23)L.push('more infections');if(L.length===1)L.push('few natural dangers');return L.join(', ')+'.'};
/* ---------- what each region can give to the shared pool. Minerals, chips, medicines, wood and fertiliser by country, sun, wind and farmland by position. From general knowledge of today's main producers, not a survey ---------- */
const RES={metal:['Metals','#8d99ae'],batt:['Battery minerals','#7b5cff'],wood:['Wood','#8a5a2b'],chips:['Chips and electronics','#00a6c7'],meds:['Medicines','#e0457b'],farm:['Good farmland','#5fa65a'],fert:['Minerals for soil','#c9a227'],sun:['Strong sun','#ffb000'],wind:['Strong wind','#4f8fe6']},RK=Object.keys(RES);
/* mines and works by country, 2025. Mines: US Geological Survey, Mineral Commodity Summaries 2026. Steel: World Steel in Figures 2026. Numbers are thousand tonnes, the first one is the world total */
const MD=(()=>{const P=q=>{const [t,...l]=q.split(';');return{t:+t,c:Object.fromEntries(l.map(x=>{const i=x.lastIndexOf(' ');return[x.slice(0,i),+x.slice(i+1)]}))}};return{
iron:P('2600000;United States of America 38000;Australia 980000;Brazil 420000;Canada 69000;Chile 19000;China 290000;India 310000;Iran 93000;Kazakhstan 35000;Mauritania 15000;Mexico 7700;Peru 21000;Russia 86000;South Africa 66000;Sweden 26000;Turkey 18000;Ukraine 52000'),
copper:P('23000;United States of America 1000;Australia 730;Canada 500;Chile 5300;China 1800;Dem. Rep. Congo 3200;India 23;Indonesia 710;Kazakhstan 710;Mexico 690;Peru 2700;Poland 410;Russia 1300;Zambia 940'),
baux:P('440000;Australia 97000;Brazil 33000;China 87000;Greece 960;Guinea 150000;India 25000;Indonesia 10000;Jamaica 6200;Kazakhstan 4800;Russia 5700;Saudi Arabia 5700;Turkey 3800;Vietnam 3800'),
lith:P('290;Argentina 23;Australia 92;Brazil 12;Canada 5.6;Chile 56;China 62;Mali 9.4;Portugal .38;Zimbabwe 28'),
coba:P('310;Dem. Rep. Congo 230;Indonesia 44;Russia 7.7;Madagascar 3.9;Australia 3.7;Philippines 3.7;Canada 3.5;Papua New Guinea 2.8;China 2;Cuba 2;Turkey 1.9;United States of America .3'),
nick:P('3900;Indonesia 2600;Philippines 270;Russia 200;China 120;Canada 140;New Caledonia 140;Brazil 70;Australia 45;United States of America 10'),
grap:P('1800;China 1400;Tanzania 75;Madagascar 80;Mozambique 60;Russia 25;Brazil 65;India 17;Norway 6.6;Canada 8;North Korea 8;Sri Lanka 3.2;Turkey 2.2;Mexico .74;Ukraine .8'),
rare:P('390;United States of America 51;Australia 29;Brazil 2;Myanmar 22;China 270;India 2.9;Madagascar 2.7;Nigeria 1.5;Russia 2.6;Thailand 4.8'),
phos:P('250000;China 110000;Morocco 36000;Russia 14000;Jordan 12000;Saudi Arabia 10000;United States of America 20000;Egypt 5500;Brazil 5000;Peru 4800;Israel 2400;Senegal 2800;Tunisia 3300;Vietnam 3000;Australia 2500;Algeria 2000;South Africa 2200;Togo 1600;India 1500;Kazakhstan 1900;Turkey 1200;Uzbekistan 950;Finland 980;Mexico 450;Syria 800'),
pota:P('49000;Russia 10000;Canada 15000;Belarus 6000;China 6300;Laos 2400;Germany 3000;Israel 2000;Jordan 1800;Chile 600;United States of America 500;Spain 450;Brazil 300'),
steel:P('1848900;China 960800;India 164900;United States of America 81900;Japan 80700;Russia 67900;South Korea 62200;Turkey 38100;Germany 34100;Brazil 33400;Iran 32000;Vietnam 24700;Italy 20700;Indonesia 19000;Taiwan 17200;Mexico 13500;Spain 11800;Canada 11500;Saudi Arabia 10800;Egypt 10600;France 9900;Malaysia 7700;Austria 7600;Ukraine 7400;Belgium 7200;Poland 7200;Netherlands 6500;Algeria 5500;Australia 5200;Thailand 5100;Bangladesh 4500;South Africa 4500;Kazakhstan 4300;Argentina 4000;Sweden 4000;United Arab Emirates 3800;Finland 3700;Slovakia 3600;Pakistan 3600;Iraq 3000;Oman 3000;United Kingdom 2600;Czechia 2500;Portugal 2100;Luxembourg 1800;Belarus 1800;Kenya 1800;Philippines 1800;Qatar 1700;Peru 1600;Morocco 1500'),
alu:P('74000;United States of America 660;Australia 1500;Brazil 1200;Canada 3300;China 45000;Iceland 750;India 4200;Malaysia 1100;Norway 1300;Russia 3900;United Arab Emirates 2700'),
cem:P('3800000;United States of America 84000;Brazil 67000;China 1700000;Egypt 64000;India 470000;Indonesia 64000;Iran 68000;Japan 44000;South Korea 37000;Mexico 42000;Russia 59000;Saudi Arabia 54000;Turkey 89000;Vietnam 100000')}})();
const MG={metal:['iron','copper','baux'],batt:['lith','coba','nick','grap','rare'],fert:['phos','pota']},mShare=(k,n)=>MG[k].reduce((a,m)=>a+(MD[m].c[n]||0)/MD[m].t,0)/MG[k].length;
const RBY={
 wood:'Russia,Canada,Brazil,Sweden,Finland,Latvia,Estonia,Lithuania,United States of America,Germany,Austria,Poland,Gabon,Congo,Dem. Rep. Congo,Indonesia,Malaysia,Norway,Romania,Slovenia,Belarus,New Zealand,Chile,Papua New Guinea,Czechia,Cameroon,Guyana,Suriname,Myanmar,Laos',
 chips:'Taiwan,South Korea,Japan,United States of America,China,Netherlands,Germany,Ireland,Israel,Malaysia,France,Italy,Austria',
 meds:'Switzerland,Germany,India,United States of America,China,Ireland,Belgium,France,Denmark,United Kingdom,Italy,Japan,Latvia,Hungary,Slovenia,Spain,Israel,Sweden'};
for(const k in MG){const L=new Set();for(const m of MG[k])for(const n in MD[m].c)if(MD[m].c[n]/MD[m].t>=.01)L.add(n);RBY[k]=[...L].join(',')}
const RSET=Object.fromEntries(Object.entries(RBY).map(([k,v])=>[k,new Set(v.split(','))]));
const resOf=(lat,lon,n)=>{if(n==='United States')n='United States of America';const f=locF(lat,lon),o=RK.filter(k=>RSET[k]&&RSET[k].has(n));if(f.sun[0]>.95)o.push('sun');if(f.sun[2]>1)o.push('wind');if(f.raw.dry<.35&&f.raw.a<56)o.push('farm');return o};
const EURES=['metal','wood','chips','meds','farm','fert','wind'];
const resHere=S=>{const L=S.rules.place==='lv'?{lat:57,lon:25,n:'Latvia'}:S.rules.place==='map'?S.rules.loc:null;return L?resOf(L.lat,L.lon,L.n):['farm']};
/* which resources the whole network has: the first city, the new cities and the towns that switched */
const resNet=S=>{const s=new Set(S.r0||(S.r0=resHere(S)));for(const c of S.net.c)if(c.p>c.cap*.3){if(c.rs)s.add(c.rs);if(c.rl)for(const k of c.rl)s.add(k)}for(const t of S.net.t)if(t.on&&t.rs)s.add(t.rs);return s};
/* the AI plans the next city where it adds what is still missing, if a place nearby has it */
const resNew=S=>{const h=resNet(S),near=(S.rules.place==='eu'||S.rules.place===undefined)?EURES:[...new Set([...S.r0,...EURES.slice(0,4)])],m=near.filter(k=>!h.has(k)&&!S.net.c.some(c=>c.rs===k));const L=m.length?m:near;return L[Math.floor(S.r2()*L.length)]};
const IMPR1={chips:'chips',meds:'meds',metal:'metal',parts:'batt'};
/* ---------- games and festivals, inside the city and between cities ---------- */
const GAMES=['rowing','football','cycling','chess','robot building','music','cooking','swimming','running','climbing','theatre','inventing'];
const games=S=>{if(!S.rules.games)return;const r=S.r2,g=S.gm,o=S.net.c.filter(c=>c.p>3000).map(c=>c.n).concat(S.net.t.filter(t=>t.on).slice(0,6).map((t,i)=>'the '+['river','hill','coast','forest','lake','valley'][i]+' town')),who=o.length?o[Math.floor(r()*o.length)]:'a town nearby',k=GAMES[Math.floor(r()*12)],win=r()<.5;g.n++;if(win)g.w++;const t=(win?'Won':'Came second')+' in '+k+' against '+who+'.';g.log.unshift({w:S.w,t});if(g.log.length>7)g.log.pop();for(const p of S.people)if(r()<.12)p.mind=cl(p.mind+.02);S.news.push({cds:'Games day: '+t})};
/* ---------- milestones, life quality and money, once a year ---------- */
const EURW=35,KAP=365000;
const mile=(S,k,t)=>{if(!S.ms.some(m=>m[1]===k))S.ms.push([S.w,k,t])};
const review=S=>{const C=homeN(S)/S.people.length,B=homeN(S),f=S.fl[S.fl.length-1]||[0,0,0],hr=S.people.filter(able).length*S.hours*35*(S.rules.hol?46:48),free1=Math.max(0,35-S.hours*35);
 let fr=0,n=0;for(const p of S.people)if(p.age>=18){n++;fr+=able(p)?p.comf:p.comf}
 S.ql.push([S.w,S.comf,S.hours*35,S.hs?S.hs.m2:33,S.need?S.need.fun:.5,S.need?S.need.health:.7,S.need?S.need.home:.6]);
 /* euros a year for the first city: [week, people, bought outside, upkeep of buildings networks and robots, work at market wages, earned outside, what free hours could earn, links] */
 const lk=linksOf(S.net).reduce((a,l)=>a+l[2]*.65e6,0);
 S.ec.push([S.w,B,f[2]*C,(B*KAP*(1+.35*(sfOf(S)-1))+(S.rules.layE||0)+(S.rules.wild?135e6:0))*.018*(1-.35*S.ai-.2*(S.hum||0)),hr*C*EURW,f[1]*C,S.people.filter(able).length*C*free1*46*.5*EURH*market(S),lk]);
 if(S.w>=156)mile(S,'geo','Heat and power from deep underground');if(S.selfY)mile(S,'self','The city pays its own bills');if(S.level>1)mile(S,'l2','Everyone at level 2');if((S.mod||0)>=.99)mile(S,'mod','Every home has its extra rooms');if(S.jobs>=4)mile(S,'j4','Robots pick crops, clean and carry');if(S.jobs>=8)mile(S,'j8','Robots do repairs and heavy digging');if(S.jobs>=11)mile(S,'j11','Robots repair other robots');if(S.net.hcap>0)mile(S,'grow','The first new district');if(S.net.c.some(c=>!c.tw))mile(S,'c2',S.net.c[0].tw?'The first city after the '+(1+S.net.c.filter(c=>c.tw).length)+' first ones':'The second city');if(S.net.c.some(c=>c.ln))mile(S,'ln','Fast train and goods tunnel to the next city');if(S.fus>0)mile(S,'fus','First small fusion plant');if(S.fus>.9)mile(S,'fus2','Fusion powers everything');if(S.kai>0)mile(S,'kai','One AI joins what all AIs know');if(S.hum>0)mile(S,'hum','Robots as able as people');if(S.hum>=1)mile(S,'hum2','No hard work left for people')};
const newHz=()=>({warm:1.4,n:{},log:[],heatD:0,ow:.507,ob:.17,waste:.9});
/* today's food and health habits change slowly, through what is on offer and not through limits */
/* Latvia: people start with shorter lives than the EU average, and good care closes most of the gap in 30 years */
const lat=(S,p)=>S.rules.place==='lv'&&p.age>30?(p.sex?3:7.6)*(1-.7*cl(S.w/1560)):0;
function threats(S){const h=S.hz,g=S.rules.guard,r=S.r2;h.warm+=.27/520*(S.rules.world===0?.6:1);const w=(h.warm-1.4)/.27;S.wf=1+.12*w;
 for(const k in HAZ){const [n,p,c,f]=HAZ[k];if(r()<p*Math.max(.2,1+c*.18*w)*(S.lf?S.lf[k]??1:k==='quake'||k==='storm'||k==='cold'||k==='fire'?0:1)*(S.rules.af&&(k==='ai'||k==='aiout')?S.rules.a_aix:1)*(k==='war'||k==='cyber'?S.rules.world*(S.rules.place==='lv'?2:1):1)/52){const o=f(S,g);h.n[k]=(h.n[k]||0)+1;h.log.unshift({w:S.w,t:n+': '+o});if(h.log.length>8)h.log.pop();S.news.push({world:n+'. '+o[0].toUpperCase()+o.slice(1)+'.'})}}
 const D=S.rules.diet;h.ow+=((D?.27:.53)+(S.kc?cl((S.kc.avg/S.kc.need-1)*1.5,-.15,.4):0)-h.ow)*.0014;h.ob+=((D?.06:.19)-h.ob)*.0014;h.waste+=((D?.35:1)-h.waste)*.004;S.fit1=cl((.507-h.ow)/.237,-.1,1)}
/* a healthy, mostly plant-based way of eating: [food, grams a day, how, where it grows] */
const DIET=[['Vegetables',300,'Vertical farms, greenhouses and fields'],['Dairy or plant milk',250,'Small herds and oat fields'],['Whole grains',210,'Fields'],['Fruit',200,'Orchards, gardens, trees along the paths, berries from vertical farms'],['Beans, peas and lentils',75,'Fields'],['Nuts',50,'Orchards, some bought'],['Potatoes and roots',50,'Fields'],['Plant oils',40,'Rapeseed and sunflower fields'],['Fish',30,'Fish tanks beside the greenhouses'],['Poultry',30,'Small farms'],['Sugar',30,'Beet fields'],['Beef, pork or lamb',15,'Pasture and food leftovers'],['Eggs',15,'Small farms']];
/* ---------- how the city decides, after the CDS chapter of the Integral paper ---------- */
const ZONE=['North','East','South','West'],zoneOf=d=>Math.floor((d+1)/2)%4,FIELDS=[['Health and elderly care',['care']],['Energy and engineering',['energy','goods','chips','trade']],['Food and water',['food','water']],['Education and culture',['teach','arts']],['Homes and safety',['homes','fix','rescue']],['Residents',null]];
/* 24 seats: each zone of the city sends one person for each of the six fields */
const SEATS=ZONE.flatMap((z,i)=>FIELDS.map(([n,js])=>[n,js,i,z]));
const STEPS=['Just raised','Facts gathered','Limits checked','Being discussed','Votes counted','A group is working it out','With the council'];
/* what residents object to */
const OBJ={noise:['It would be too loud for the homes beside it.','moved away from the homes, with sound walls'],priv:['People should not be watched where they live.','no pictures kept, and nothing inside homes'],touch:['People need people, not only machines.','a person is always there as well'],wild:['That is one of the last wild corners.','half of it stays wild'],change:['It takes away something people here are fond of.','the old part is kept and repaired'],fair:['Our district would carry all the trouble.','the trouble is shared between districts'],risk:['Nobody has tried this at this size.','a small trial first']};
/* key, title, signal strength, sector helped, one district or whole city, options [text, limit it may break, objection, how divisive] */
const ISS={
 food:['Food stores are lower than they should be',S=>S.stock.food<4||S.shock?3:.25,'food',0,[['Build a second vertical farm','p','risk',.2],['Add more greenhouses','h','wild',.3],['Grow two crops a year in the fields','','change',.15]]],
 pipes:['Old pipes are losing water in',S=>S.stock.water<3?2:.4,'water',1,[['Dig up and replace the pipes','h','noise',.3],['Robots line the pipes from inside with plastic resin','e','risk',.15]]],
 power:['Too little power is stored for the winter',S=>S.batt<.3?1.6:.3,'energy',0,[['More iron-air batteries','m','risk',.15],['More wind turbines','','noise',.55],['Turn heating down in the darkest weeks','a','fair',.5]]],
 walls:['Homes are too noisy in',S=>.5,'homes',1,[['Thicker walls between homes','h','noise',.2],['Spray foam into the old walls','e','risk',.2],['Plant a belt of trees','','wild',.1]]],
 repair:['Too many repairs are waiting',S=>S.broken.length>S.N*.0035?1.8:.3,'fix',0,[['Start another repair team','h','fair',.2],['Let robots inspect every home','m','priv',.75]]],
 school:['Classes are getting too full',S=>S.stock.teach<2?1.6:.4,'teach',0,[['Train more teachers','h','fair',.15],['Smaller groups, with an AI tutor for each child','m','touch',.6],['Open the workshops to schools','','risk',.15]]],
 elder:['Elders wait too long for help at home',S=>S.stock.care<2?1.8:.5,'care',0,[['More care robots','m','touch',.6],['Train more carers','h','fair',.15],['Shared homes beside the elder centre','a','change',.4]]],
 low:['Too many people feel low',S=>S.low>.14?1.4:.3,'mind',0,[['More counsellors','h','fair',.1],['A shared dinner in every street each week','','change',.15],['A quiet garden in every district','','noise',.1]]],
 corner:['What should happen to the empty corner by the lake?',S=>.35,'mind',0,[['Build a climbing hall','h','wild',.7],['Leave it wild','','change',.45],['Put up a small stage for music','','noise',.6]]],
 tools:['The tool library is damp and crowded in',S=>.5,'goods',1,[['Better airflow and more shelves','','change',.15],['Move it to a bigger building','h','change',.45],['A powered air system','p','noise',.25]]],
 path:['The path floods in heavy rain in',S=>.45,'fix',1,[['Raise the path','h','wild',.3],['Build a wooden walkway','a','risk',.15],['Plant reeds and add drains','','change',.1]]],
 cams:['Should there be cameras in the parks?',S=>S.cr.y>S.N*.0008?.9:.2,'rescue',0,[['Cameras in every park','m','priv',.95],['Better lights and evening patrols','h','fair',.2],['Emergency buttons instead of cameras','','risk',.1]]],
 robot:['May robots teach small children?',S=>S.ai>.2?.4:.1,'teach',0,[['Yes, for part of the day','m','touch',.85],['Only to help the teacher','','touch',.35],['No robots before the age of eight','h','change',.4]]],
 hard:['How should the city be fair to people in hard jobs?',S=>S.rules.hvote===0||S.w<260||!S.nd0?0:S.hv?.02:5,'mind',0,[['Keep earlier retirement','','change',.12],['Shorter weeks in hard jobs instead','','fair',.18],['Half of each','','risk',.15]]],
 studio:['A furniture studio wants more oak than its share',S=>S.x?.35:0,'goods',0,[['Give it the extra wood this once','','fair',.3],['Use timber from old buildings instead','','change',.12],['Raise the wood share of all studios','m','wild',.4]]],
 slow:['Emergency help takes too long in',S=>S.em.min>3?.7:.15,'rescue',1,[['One more ambulance drone','m','noise',.3],['Train two neighbours in every street','','fair',.1]]],
 parts:['Imports in store are running down',S=>S.rules.trade&&S.store<14?2.2:.05,'trade',0,[['Sell more machines and buy parts','h','fair',.2],['Repair and reuse more parts here','','risk',.1]]],
 chip:['What should the chip plant learn next?',S=>S.rules.chips&&S.fab<1?.4:0,'chips',0,[['Chips for medical scanners','p','risk',.15],['Chips for robots','p','touch',.3],['Chips for the power network','','risk',.1]]],
 pay:['Engineers ask for higher pay than others',S=>.12,'homes',0,[['Pay engineers more','F','fair',.5]],'Equal pay is fixed. The request became: shorter shifts and more helpers for engineers.','Shorter shifts and more helpers for engineers'],
 keep:['Should people who made a breakthrough keep their extra for ever?',S=>.1,'mind',0,[['Keep the extra for ever','F','fair',.5]],'The two steps are fixed: the extra ends when the whole city catches up. The request became: a yearly day to thank them.','A yearly day to thank everyone who made a breakthrough'],
 inv:['Use this invention?',S=>0,'goods',0,[['Use it in the whole city','','risk',.35],['Try it in one district first','','risk',.12]]],
 city2:['Should we plan a second city for the people waiting?',S=>S.queue>S.N*.1&&!S.cds.city2?2:0,'homes',0,[['Start planning it now, nearby','h','wild',.45],['Wait until this city makes everything itself','','fair',.4]]]};
const LIM={p:['It needs more power than there is to spare','its own solar roof is added'],h:['It needs more hands than are free','it is done in stages, with help from robots'],m:['It needs parts the city has to buy','it uses parts made here where possible'],a:['Some elders and disabled people could not use it','changed so that everyone can use it'],e:['It uses a material that can harm people or nature','a safe, natural material is used instead']};
const newCds=()=>({id:1,open:[],run:[],log:[],n:0,ok:0,rev:0,grp:0,cou:0,no:0,fix:0,bad:0,last:'00000000',council:[],next:0,vote:0,city2:0});
const print8=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16).padStart(8,'0')};
function elect(S,only){const C=S.cds,r=S.r2,ad=S.people.filter(p=>p.age>=18&&!p.gone);if(only===undefined){for(const p of S.people)if(p.seat){p.seat=0}C.next=S.w+104}
 const old=C.council;C.council=SEATS.map(([n,js,z,zn],i)=>{if(only!==undefined&&only!==i)return old[i];const AZ=ad.filter(p=>zoneOf(dist(p))===z);let pool=js?AZ.filter(p=>js.includes(p.job)&&able(p)):AZ;if(pool.length<4)pool=AZ.length>3?AZ:ad;const c=[];
  for(let t=0;t<60&&c.length<(js?25:3);t++){const p=pool[Math.floor(r()*pool.length)];if(p.age>=25&&p.age<80&&!p.lazy&&!p.seat&&p.terms<2&&!c.includes(p))c.push(p)}if(!c.length)c.push(pool[0]||ad[0]);
  /* people see each candidate's skill and character, and vote for one */
  const s=c.map(p=>[p,(js?p.sk*Math.sqrt(p.tal):1)*(.4+p.soc)*(.3+p.hon)]).sort((a,b)=>b[1]-a[1]).slice(0,3),w=s.map(x=>Math.pow(x[1],1.5)*(.7+.6*r())),t=w.reduce((a,b)=>a+b,0);let k=0;w.forEach((x,j)=>{if(x>w[k])k=j});const p=s[k][0];p.seat=i+1;p.terms++;
  return{id:p.id,name:full(p),seat:n,z:zn,share:w[k]/t,of:s.length,w:S.w,term:p.terms}});
 if(only===undefined)S.news.push({cds:'A new council was elected for two years.'})}
function raise(S,key,by){const C=S.cds,d=ISS[key],r=S.r2,where=d[3]?Math.floor(r()*8):-1,p=S.people[Math.floor(r()*S.people.length)];
 const it={id:C.id++,key,t:d[0]+(where>=0?' district '+(where+1):''),d:where,w:S.w,at:S.w,st:0,rd:0,by:by||(d[1](S)>=1?'Raised by the city\'s own sensors and records':'Raised by '+(where>=0?'residents of district '+(where+1):full(p.age>=16?p:S.people[0])+' and others')),mine:!!by,facts:[],ch:[],o:d[4].map(([t,lim,ob,v])=>({t,lim,ob,v:v*(.55+.9*r()),q:.36+r()*.3,vs:null})),win:-1,obj:null,out:'',end:'',hash:''};
 C.n++;if(by)C.open.unshift(it);else C.open.push(it);return it}
function tally(S,it){const r=S.r2;for(const o of it.o)o.vs=[0,0,0,0,0];let n=0;
 for(const p of S.people){if(p.age<16||(it.d>=0&&dist(p)!==it.d)||r()>.2+.35*p.soc+.2*p.mot)continue;n++;
  for(const o of it.o){const x=o.q+(r()-.5)*.9-(p.age>=67&&o.lim==='a'&&!o.fx?.25:0);o.vs[x>.75?0:x>.35?1:x>.2?2:x>.05?3:4]++}}
 it.n=n;for(const o of it.o)o.c=n?(o.vs[0]+.6*o.vs[1]-.4*o.vs[3]-o.vs[4])/n:0}
function close(S,it,out,yes){const C=S.cds;it.out=out;it.dw=S.w;it.hash=print8(C.last+it.t+out+S.w);it.prev=C.last;C.last=it.hash;C.open=C.open.filter(x=>x!==it);if(yes){C.ok++;it.st=7;it.at=S.w+8+Math.floor(S.r2()*14)+(it.slow?10:0);C.run.push(it);if(it.key==='city2'&&it.win===0)C.city2=S.w}else{C.no++;it.st=9;it.end='The plan was dropped.'}
 C.log.unshift(it);if(C.log.length>30)C.log=C.log.filter((x,i)=>i<30||x.st<9);if(it.mine||yes)S.news.push({cds:(yes?'The city decided: '+it.o[it.win].t.toLowerCase():'Plan dropped: '+it.t.toLowerCase())+'.',mine:it.mine})}
function decide(S){const C=S.cds,r=S.r2;
 if(!C.council.length||S.w>=C.next)elect(S);else C.council.forEach((c,i)=>{if(!S.map.has(c.id))elect(S,i)});
 /* new issues come from residents and from the city's own signals */
 if(S.w%3===0&&C.open.length<4){const k=Object.keys(ISS).filter(k=>!C.open.some(x=>x.key===k)&&!C.log.slice(0,5).some(x=>x.key===k)),w=k.map(k=>ISS[k][1](S)),t=w.reduce((a,b)=>a+b,0);let x=r()*t;for(let i=0;i<k.length;i++)if((x-=w[i])<0){raise(S,k[i]);break}}
 for(const it of C.open.slice()){if(S.w-it.at<3)continue;it.at=S.w;const D=ISS[it.key];
  if(it.st===0){it.st=1;it.facts=[[Math.round(S.hours*35)+' hours of work per person each week',S.hours<.7],[(S.batt*7).toFixed(1)+' days of power stored',S.batt>.3],[Math.max(0,S.store).toFixed(0)+' weeks of imports in store',S.store>12]].map(x=>x[0]);const s=D[2];if(S.stock[s]!==undefined)it.facts.unshift(SN[s]+': '+(S.stock[s]>4?'doing well':S.stock[s]>1.5?'enough for now':'short'))}
  else if(it.st===1){it.st=2;for(const o of it.o){if(o.lim==='F'){it.ch.push(D[5]);o.was=o.t;o.t=D[6];o.lim='';o.v=.1;o.q=.55;C.fix++;continue}
    const bad=o.lim==='p'?S.batt<.45:o.lim==='h'?S.hours>.5:o.lim==='m'?S.store<22||S.indep<.6:o.lim==='a'||o.lim==='e';if(bad){o.fx=1;o.q+=.05;if(o.lim==='h')it.slow=1;it.ch.push(o.t+': '+LIM[o.lim][0].toLowerCase()+', so '+LIM[o.lim][1]+'.')}}}
  else if(it.st===2||it.st===3&&it.back){it.st=3;it.back=0;const o=it.o.reduce((a,b)=>b.v>a.v?b:a),pp=S.people.filter(p=>p.age>=18&&(it.d<0||dist(p)===it.d)),p=pp[Math.floor(r()*pp.length)];if(p&&!it.obj)it.obj={who:full(p),t:OBJ[o.ob][0],o:o.t};it.wait=S.w}
  else if(it.st===3){it.st=4;tally(S,it);C.vote=it.n;const P=S.rules.pass,ok=it.o.map((o,i)=>[o,i]).filter(([o])=>o.c>=P&&o.v<.3).sort((a,b)=>b[0].c-a[0].c),best=it.o.map((o,i)=>[o,i]).sort((a,b)=>b[0].c-a[0].c)[0];it.win=(ok[0]||best)[1];const o=it.o[it.win];
   it.res=ok.length?(o.v>=.2?'group':'yes'):'back';it.why=ok.length?'':o.c<P?'support was too weak':'one serious objection stood in the way'}
  else if(it.st===4){const o=it.o[it.win];if(it.res==='yes')close(S,it,'Agreed by residents.',true);
   else if(it.res==='back'&&it.rd<2){it.rd++;C.rev++;it.st=3;it.back=0;for(const q of it.o){if(q.v>=.2){q.v*=.62;q.q+=.06}else q.q+=.1}it.ch.push('Round '+it.rd+': '+it.why+'. '+(o.v>=.15?(it.ch.some(x=>x.includes(OBJ[o.ob][1]))?'The same change was taken further.':'Changed: '+OBJ[o.ob][1]+'.'):'The plan was made simpler and explained better.'))}
   else{it.st=5;C.grp++;it.grp=Math.min(12+Math.floor(r()*31),Math.max(6,Math.floor(S.N/8)))}}
  else if(it.st===5){const o=it.o[it.win];if(r()<.72-.5*Math.max(0,o.v-.2)-(o.c<S.rules.pass?.2:0)){it.ch.push(it.ch.some(x=>x.includes(OBJ[o.ob][1]))?'The group agreed to the plan with these changes.':'The group agreed on this: '+OBJ[o.ob][1]+'.');close(S,it,'Worked out by a group of '+it.grp+' residents.',true)}else{it.st=6;C.cou++;it.ch.push('The group of '+it.grp+' residents could not agree.')}}
  else if(it.st===6){const o=it.o[it.win];it.cv=seats(S).map(c=>[c.name,r()<cl(.35+.5*o.c+.3*(o.q-.4)-.3*o.v,.1,.92)]);const nC=C.council.length,wY=youthW(S),y=it.cv.slice(0,nC).filter(x=>x[1]).length,yy=it.cv.slice(nC).filter(x=>x[1]).length,yn=it.cv.length-nC,F=y+yy*wY,G=nC-y+(yn-yy)*wY,yes=F>G+1e-9,stop=checkIt(S,it,yes);close(S,it,'Decided by the council, '+y+' to '+(nC-y)+(yn?', young members '+yy+' to '+(yn-yy)+(yes?'. Together in favour.':Math.abs(F-G)<1e-9?'. A tie means no.':'. Together against.'):yes?' in favour.':F===G?'. A tie means no.':' against.')+(stop?' The citizen panel checked it and said no.':yes&&S.rules.pPan?' The citizen panel agreed.':''),yes&&!stop)}}
 /* carrying it out, then checking what really happened */
 const stop=S.suf<=.97;for(const it of C.run){if(stop&&it.st===7){it.at++;it.halt=1;continue}it.halt=0;if(S.w<it.at)continue;const s=(ISS[it.key]||[])[2];
  if(it.st===7){it.st=8;it.at=S.w+26;if(it.key==='hard'){S.hm=it.win;S.hv=S.w}else if(it.inv)apply(S,it.inv);else if(s==='mind'){for(const p of S.people)if(it.d<0||dist(p)===it.d)p.mind=cl(p.mind+.03)}else{const f=it.d<0?1:.25;S.tech[s]*=1+.0004*f;S.stock[s]=Math.min(12,S.stock[s]+f)}}
  else{it.st=9;const x=r();if(x<.8)it.end='Checked after half a year: it works, so it stays.';else if(x<.95){C.bad++;it.end='Checked after half a year: it did less than hoped, so it was adjusted.'}else{C.bad++;it.end='Checked after half a year: it did not work. It was stopped and goes back to residents.'}}}
 C.run=C.run.filter(x=>x.st<9)}
/* emergencies: teams act at once, the city looks at it afterwards */
function after(S,t){const C=S.cds,it={id:C.id++,key:'em',t,d:-1,w:S.w,dw:S.w,st:8,at:S.w+26,o:[],ch:[],facts:[],by:'Emergency teams acted at once, without waiting for a vote',out:'Acted at once.',end:'',prev:C.last};it.hash=print8(C.last+t+S.w);C.last=it.hash;C.log.unshift(it);C.run.push(it)}
/* every week the spare robots get more work, or less if there are too few */
function useFleet(S){const F=S.rules.fleet*S.base/20000;if(S.free||!F){S.xq=0;S.spareR=0;return}const n=robots(S);S.xq=cl((S.xq||0)+cl((F-n)/F*.25,-.06,.06));S.spareR=Math.max(0,F-robots(S))}
/* power and water. Kilowatt-hours a person a year, all electric, together about 10,000 as in the cost sheet. Germany uses about 6,300 today, but there most heating and cars are not electric. The split is an estimate */
const useOf=(S,c=0)=>{const n=homeN(S),q=1+.06*(S.level-1),h=n/8760,busy=robots(S)*n/Math.max(1,S.people.length),U=[['Workshops and factories',2900*h],['Homes: light, cooking, devices',1500*q*h],['Heating and hot water, with heat pumps',1400*(1+.55*c)*h],['Food: greenhouses, vertical farms, cold stores',(700+1500*S.rules.vert)*h],['Shops, schools, hospital and street lights',900*h],['Shuttles, trains and goods carts',650*h],['The two AIs and their data centres',1500*Math.sqrt(n/20000)*(S.rules.back?1:.6)],['Robots, '+Math.round(busy).toLocaleString('en')+' at work',busy*.5*RHRS(S)/168],['Water works, sewage and channels',150*h]];return{n,U,kW:U.reduce((a,x)=>a+x[1],0),cold:n*76*(1+.03*(S.level-1))*(1-.06*c),hot:n*45*(1+.03*(S.level-1))*(1+.08*c)}};
/* people who try to live better than others: they keep more, make private deals or ask for favours. Own random numbers, so nothing else changes when it is off.
   line true: a written limit, and the council takes the extra back. line false: Integral, module 7: it is noticed and discussed, but nothing is taken back and nobody is punished.
   ahead 1: the wish fades when life is good. ahead 2: it stays. A quarter put themselves first, about half follow what they see others do (Fischbacher and Gaechter) */
const newAh=S=>({r:rng(S.seed^0x3c6ef372),n:0,seen:0,back:0,again:0,tl:[],env:0,tkn:0,inf:0,sh:0});
function getAhead(S){const A=S.ah||(S.ah=newAh(S)),R=S.rules,r=A.r;if(!R.ahead){if(A.n){for(const p of S.people)p.up=p.ad=0;A.n=A.env=A.tkn=A.inf=A.sh=0}return}
 const dn=Array(8).fill(0),du=Array(8).fill(0);let N=0,U=0;for(const p of S.people){if(p.age<18)continue;const d=dist(p);dn[d]++;N++;if(p.up&&p.ad>.15){du[d]+=Math.min(1,.4+p.ad);U+=Math.min(1,.4+p.ad)}}
 const all=U/Math.max(1,N);let n=0,ad=0,tk=0;
 for(const p of S.people){if(p.age<18)continue;if(p.ur===undefined){p.ur=r();p.ad=0;p.up=p.ur<.23&&r()<.13?1:0}
  const x=r();if(p.up){const calm=R.ahead===1?.05*cl((p.comf-.6)/.3)*(p.ur<.23?.5:1):0;p.ad=Math.min(1,p.ad+.03);
   if(x<.004+calm){p.up=0;p.ad=0;continue}
   if(x<.004+calm+(.02+.05*p.ad)*(1-.7*A.inf)){A.seen++;if(R.line&&!S.coreLost||r()<R.a_talk){p.up=0;p.ad=0;p.uc=(p.uc||0)+1;if(p.uc>1)A.again++;p.uw=S.w+(R.line&&!S.coreLost?260:104);A.back++;continue}}
   n++;ad+=p.ad;tk+=p.ad*.5}
  else if(p.ur<.75&&!(p.uw>S.w)){const v=.5*du[dist(p)]/Math.max(1,dn[dist(p)])+.5*all;if(x<(p.ur<.23?.0015:0)+.12*R.a_copy*v)p.up=1}}
 A.n=n;A.sh=n/Math.max(1,N);const g=ad/Math.max(1,N);A.tkn=tk/Math.max(1,N);A.env=cl(2.5*g);A.inf=cl(3*g);if(S.w%52===1)A.tl.push([S.w,A.sh*100])}
/* a group that slowly takes power. g is its hold on the council, the AI and the records, from 0 to 1. All numbers are guesses.
   Every election removes part of it, less when it is strong. It is noticed by chance, far more often when people drawn by lot check the council. Own random numbers */
const newPw=S=>({r:rng(S.seed^0x51ed270b),g:0,n:0,s:0,el:104,see:0,out:0,wait:0,ctl:0,mo:0,env:0,mx:0,tl:[],log:[]});
function grab(S){const P=S.gp||(S.gp=newPw(S)),R=S.rules,r=P.r;if(!R.pg){P.g=P.env=P.wait=0;return}const say=t=>{P.log.unshift([S.w,t]);if(P.log.length>12)P.log.pop();S.news.push({cds:t})};P.mo++;
 const vote=S.w>=P.el;if(vote)P.el=S.w+104;const gone=t=>{P.g=0;P.wait=0;P.out++;say(t)};
 if(!P.g){if(r()<.02){P.g=.04;P.s=S.w;P.n++;P.wait=0}}
 else{const was=P.g;P.g=Math.min(1,P.g+(.04*P.g*(1-P.g)+.002)*R.a_pow);if(vote)P.g*=.6+.4*P.g;
  const x=((R.pAI?.026:.006)*(1-.8*P.g)+(R.pPan?.04*(1-.3*P.g):0))*R.a_eye;
  if(!P.wait&&r()<x){P.wait=1;P.see++;if(!R.pRec)say((R.pPan?'The citizen panel':'Residents')+' noticed a group that takes too much power. Without a recall, the next election has to stop it.')}
  if(P.wait&&(R.pRec?r()<.8*(1-.5*P.g):vote&&r()<.7*(1-.8*P.g)))gone((R.pPan?'The citizen panel':'Residents')+' noticed a group that took too much power. '+(R.pRec?'A recall vote removed it':'The election removed it')+' after '+Math.max(1,Math.round((S.w-P.s)/52))+(S.w-P.s<78?' year.':' years.'));
  else if(P.g>.5&&r()<.004)gone('After years of protest a group that ran the city gave up its power.');
  else if(was<=.5&&P.g>.5)say('A small group now runs the council.')}
 if(P.g>.5)P.ctl++;P.mx=Math.max(P.mx,P.g);P.env=cl(1.25*(P.g-.2));if(P.mo%13===1)P.tl.push([S.w,P.g*100])}
/* people who grew up here never chose the rules. Some disagree at 18, most come round, some leave */
const newYg=S=>({r:rng(S.seed^0x2f6b1a4d),n:0,sh:0,s18:0,d18:0,out:0,tl:[]});
function young(S){const G=S.yg||(S.yg=newYg(S)),R=S.rules,r=G.r;if(!R.gn){if(G.n){for(const p of S.people)p.gn=0;G.n=G.sh=0}return}let n=0,N=0;
 for(const p of S.people){if(p.age<18){p.gn=undefined;continue}N++;if(p.gn===undefined){p.gn=0;if(p.age<18.2){G.s18++;if(r()<R.a_kid*(1.2-.5*(S.rv?S.rv.ad:.4))*(R.pY18?.5:1)*(R.pYou?.75:1)*(R.pPan?.85:1)){p.gn=1;G.d18++}}}
  if(p.gn){if(r()<.003+(R.pPan?.0015:0)+(R.pYou?.003:0)+(p.comf>.8?.003:0))p.gn=0;else n++}else if(p.age<35&&r()<.008*G.sh)p.gn=1}
 G.n=n;G.sh=n/Math.max(1,N);if(S.w%52===2)G.tl.push([S.w,G.sh*100])}
/* 50 people drawn by lot for four months, the same number from every zone, never anyone from the council */
/* twice a year residents propose to add or change a rule. How many come to vote and how many agree is a guess.
   Core changes need two votes a year apart. When the core falls, the written limit on taking more is gone */
const newRv=S=>({r:rng(S.seed^0x44d1c7a3),n:[0,0,0],ok:[0,0,0],few:0,lock:0,pend:null,ad:.4,last:[],log:[]});
const RVT=[['quiet hours','pets in shared gardens','opening times of the clubs','guest stays','noise in workshops','parking for bikes'],['shorter working weeks','more holiday','how quanta fade','the size of new homes','the age for the council'],['ending the written limit on taking more']];
function ruleVote(S){const V=S.rv||(S.rv=newRv(S)),R=S.rules,r=V.r,g=()=>(r()+r()+r()+r()-2)*1.73,say=t=>{V.log.unshift([S.w,t]);if(V.log.length>10)V.log.pop()},pc=x=>Math.round(x*100)+'%';
 const x=r(),k=V.pend&&S.w>=V.pend.at?3:x<.6?0:x<.9?1:2,K=Math.min(2,k),n1=RVT[K][Math.floor(r()*RVT[K].length)],turn=cl(.62+.1*g()-(S.hu?S.hu.tn:0)),h=S.yg?S.yg.sh:0,a=S.ah?S.ah.sh:0,p=S.gp?S.gp.g:0;
 let sup=cl(K===0?.55+.13*g():K===1?.5+.13*g():.12+.9*h+.8*a+.35*p+.07*g()+(S.hu?(S.hu.norm<0?.25:0)+.15*S.rules.v_n*S.hu.sp:0));if(k===3)sup=cl(.5*sup+.5*V.pend.s);const lim=[R.vDay,R.vBig,R.vCore][K];
 if(K===2&&S.coreLost)return;V.n[K]++;if(K===2&&!R.core){V.lock++;say('Some residents asked for '+n1+'. The core is locked, so there was no vote.');return}
 const res=pc(sup)+' for it, '+pc(turn)+' voted';if(turn<R.vTurn){V.few++;if(k===3)V.pend=null;say('Vote on '+n1+': '+res+'. Too few people voted.');if(K<2)V.last.push(0)}
 else{const ok=K===0?sup>lim:sup>=lim;if(K<2){V.last.push(ok?1:0);if(ok)V.ok[K]++;say('Vote on '+n1+': '+res+'. '+(ok?'Accepted.':'Not enough.'))}
  else if(!ok){V.pend=null;say((k===3?'Second vote':'Vote')+' on '+n1+': '+res+'. The core stays.')}
  else if(k!==3){V.pend={at:S.w+52,s:sup};say('First vote on '+n1+': '+res+'. A second vote follows in a year.')}
  else{V.pend=null;V.ok[2]++;S.coreLost=S.w;say('Second vote on '+n1+': '+res+'. The core has changed: there is no written limit any more.');S.news.push({cds:'The core rules have changed. There is no written limit on taking more any more.'})}}
 if(V.last.length>8)V.last.shift();V.ad=V.last.length?V.last.reduce((q,w)=>q+w,0)/V.last.length:.4}
const newPn=S=>({r:rng(S.seed^0x7a3c91e5),m:[],nx:0,dr:0,chk:0,no:0});
function panel(S){const P=S.pn||(S.pn=newPn(S)),r=P.r;if(!S.rules.pPan){P.m=[];P.nx=0;return}if(S.w<P.nx&&P.m.length)return;P.nx=S.w+17;P.dr++;P.m=[];
 for(let z=0;z<4;z++){const a=S.people.filter(p=>p.age>=18&&p.age<85&&!p.seat&&!p.gone&&zoneOf(dist(p))===z);for(let i=0;i<(z<2?13:12)&&a.length;i++)P.m.push(a.splice(Math.floor(r()*a.length),1)[0].id)}}
/* as many young people as council members: aged 16 to 25, six from every zone, one for each field, elected by the young for two years. They vote together with the council */
function youth(S){const C=S.cds,Y=S.yc||(S.yc={r:rng(S.seed^0x13c6b7e9),m:[],t:-1}),r=Y.r;if(!S.rules.pYou){if(Y.m.length){for(const c of Y.m){const p=c&&S.map.get(c.id);if(p&&p.seat>24)p.seat=0}Y.m=[];Y.t=-1}return}
 const all=Y.t!==C.next;if(!all&&S.w%4)return;if(all){for(const c of Y.m){const p=c&&S.map.get(c.id);if(p&&p.seat>24)p.seat=0}Y.t=C.next}
 SEATS.forEach(([n,,z,zn],i)=>{if(!all&&Y.m[i]&&S.map.has(Y.m[i].id))return;const ok=p=>p.age>=16&&p.age<26&&!p.seat&&!p.gone;let a=S.people.filter(p=>ok(p)&&zoneOf(dist(p))===z);if(!a.length)a=S.people.filter(ok);if(!a.length){Y.m[i]=null;return}
  let best=null,v=-1;for(let k=0;k<8;k++){const p=a[Math.floor(r()*a.length)],s=(.4+p.soc)*(.3+p.hon)*(.6+.8*r());if(s>v){v=s;best=p}}best.seat=25+i;Y.m[i]={id:best.id,name:full(best),seat:n,z:zn,w:S.w}})}
const youthW=S=>{let y=0,n=0;for(const p of S.people)if(p.age>=16){n++;if(p.age<26)y++}const q=n?y/n:0,m=S.yc?S.yc.m.filter(Boolean).length:0;S.yShare=q;return m?S.cds.council.length*q/Math.max(.05,1-q)/m:0};
const seats=S=>S.cds.council.concat(S.yc?S.yc.m.filter(Boolean):[]);
const checkIt=(S,it,yes)=>{const P=S.pn;if(!yes||!S.rules.pPan||!P)return false;P.chk++;const o=it.o[it.win];if(P.r()<.05+.5*Math.max(0,o.v-.1)+.4*(S.gp?S.gp.g:0)){P.no++;return true}return false};
/* ---------- human behaviour: nine settings, each with a switch (h..) and a strength (v_..). Every strength is a guess.
   Runs every four weeks with its own random numbers, so with all nine off nothing changes.
   Sources: Sosis 2003 (communes without religion ended sooner), Centola 2018 (a quarter can turn the rest), Veblen 1899 (people compare upwards, aims drift into status),
   Gilligan and Sapolsky (shame, feeling poor), CDC 2019 (childhood and depression), Holt-Lunstad 2015 (loneliness and early death), Dunbar and Sosis 2018 (groups of 50, 150, 500),
   Twin Oaks (able members left first), Kropotkin 1902 (old families against newcomers), Fresco (words that mean different things) */
const HBK=['hP','hT','hS','hC','hB','hR','hE','hN','hD'];
const RUM=['the AI listens to every home','the food will not last the winter','the council keeps the best homes for itself','the quanta are counted wrongly','the water is not safe','the founders want to sell the city'];
const HWY={p:'no longer believed in the idea',s:'felt others were better off',b:'did not find friends here',r:'believed a false story',e:'wanted more recognition',n:'was never fully accepted'};
/* people live together best in groups of about 50, 150 or 500. Between those sizes it is a little worse, in a crowd without groups much worse */
const bondOf=g=>g>=5000?.5:g>1000?.68:Math.max(.72,1-.9*Math.min(...[50,150,500].map(x=>Math.abs(Math.log10(g/x)))));
const newHu=S=>({r:rng(S.seed^0x6b43a9b5),w:S.w,pu:.8,be:.6,lo:0,tr:.8,ru:0,rt:'',rn:0,rs:0,env:0,hab:0,lv:S.level,cc:.75,hard:0,g18:0,h18:0,sp:0,nw:0,dr:0,br:0,ex:0,norm:0,nf:0,nb:0,c:0,g:0,out:1,cr:1,jo:1,sl:0,tn:0,lz:1,why:{},tl:[],log:[]});
function human(S){const R=S.rules;if(!HBK.some(k=>R[k])){if(S.hu){S.hu=null;for(const p of S.people)p.uM=p.uD=p.uL=0,p.uZ=1}return}
 const first=!S.hu,H=S.hu||(S.hu=newHu(S)),r=H.r,v=(k,q)=>R[k]?R[q]:0,P=v('hP','v_p'),T=S.rules.hT?R.v_t:0,Q=v('hS','v_s'),C=v('hC','v_c'),B=v('hB','v_b'),Z=v('hR','v_r'),E=v('hE','v_e'),W=v('hN','v_n'),D=v('hD','v_d');
 const say=t=>{H.log.unshift([S.w,t]);if(H.log.length>12)H.log.pop();S.news.push({cds:t})},bond=bondOf(R.v_g),N=S.people.length,top=atTop(S),V=S.rv?S.rv.ad:.4,ev=cl((S.ah?S.ah.env:0)+(S.gp?S.gp.env:0));
 let n=0,pu=0,be=0,lo=0,cc=0,nc=0,bad=0,good=0,nw=0,fd=0,fs=0,st=0,bonN=0;
 for(const p of S.people){if(p.pu===undefined){p.pr=(r()-.5)*.5;p.fd=first&&S.w<260?1:0;p.jw=p.fd||p.age<1?-1:S.w;p.pu=cl((p.fd?.8:p.age<18?.6:.62)+p.pr*.6);p.be=p.fd?.7:p.age<18?.7:.25;p.cc=cl(.76+(r()-.5)*.4)}
  if(p.age>=18){bonN+=p.bon.length?1:0;n++}}
 const x=bonN/Math.max(1,n);H.env+=(cl(R.bonus*2.4*x*(1-x)*2+R.skill*.8+ev*.6+.3*Math.max(0,1-S.suf))*(Q>0?1:0)-H.env)*.08;
 if(S.level>H.lv)H.hab=1;H.lv=S.level;H.hab=Math.max(0,H.hab-1/52); /* joy about a new level lasts about four years */
 const newS=H.nw,spw=W*H.sp;H.nf+=((H.norm<0?1:0)-H.nf)*.1;
 for(const p of S.people){const a=p.age;
  if(a<18){if(C){const q=.05+1.1*p.pr+.16*((S.map.has(p.mum)?1:0)+(S.map.has(p.dad)?1:0)||.9)+.22*Math.min(1,((S.map.get(p.mum)||p).mind+(S.map.get(p.dad)||p).mind)/1.3)+.2*S.school+.12*(B?p.be:.65)-.5*(1-S.suf)+(S.stock.care>.5?0:-.12);p.cc=cl(p.cc+(cl(q)-p.cc)*.011);cc+=p.cc;nc++}
   if(B)p.be=cl(p.be+(.45+.5*bond-p.be)*.04);p.uM=p.uL=0;p.uD=B?.12*B*(p.be-.72):0;p.uZ=1;continue}
  if(p.c18===undefined){p.c18=1;if(a<18.4&&p.jw!==S.w){if(C){const d=C*(p.cc-.72);p.mt=cl(p.mt+.55*d);p.hon=cl(p.hon+.4*d);p.sk*=1+.2*d;H.g18++;if(p.cc<.5)H.h18++}
    if(P){const m=S.map.get(p.mum),f=S.map.get(p.dad),fam=m||f?((m?m.pu:f.pu)+(f?f.pu:m.pu))/2:H.pu;p.pu=cl(.6*fam+.4*H.pu-.05*P+.08*(S.school-.6)+(r()-.5)*.5)}}}
  const kin=p.par||p.kids.some(i=>S.map.has(i))?1:0,nyr=p.jw>=0?(S.w-p.jw)/52:99,isN=nyr<12;
  /* belonging: slowly grows with the size of the groups people live in, family and an open mind */
  if(B){const t=cl(bond*(.38+.34*p.soc+.18*kin+.1*S.cul)+.02-(isN?.12*spw:0));p.be=cl(p.be+(t-p.be)*.035);be+=p.be}
  const lone=B&&p.be<.4;if(lone)lo++;
  if(P){const t=.36+.16*S.cul+.12*S.school+.1*V+.14*((B?p.be:.65)-.65)+(p.proj||p.seat?.1:0)+(R.pPan?.03:0)-.07*P-(top?.03*P:0)-P*(.2*D*H.dr+.12*H.env*Q+.14*ev+.1*(1-H.tr)*(Z?1:0))*.6+(H.norm<0?-.08:H.norm>0?.04:0)+p.pr*.7;p.pu=cl(p.pu+(cl(t)-p.pu)*.0065*(H.norm<0?1.8:1));pu+=p.pu}
  const off=p.gn||p.up||p.lazy||(P&&p.pu<.3);if(off)bad++;else if(p.mot>.6&&(!P||p.pu>.6))good++;
  if(p.fd||p.jw<0){fd++;if(p.seat)fs++}else if(isN)nw++;if(p.seat)st++;
  const poor=Q&&!p.bon.length?H.env*Q*(.5+p.amb):0,sk=p.occ>=0&&OCC[p.occ].t>=4||p.tal>2.2,rec=(p.bon.length||p.seat||p.gift?.75:0)+(R.bonus>0?.2:R.skill>0?.15:0),w={p:P?Math.max(0,.45-p.pu)*7*P:0,s:poor*1.2,b:lone?1.5*B:0,r:Z?H.ru*3*Z:0,e:E&&sk?Math.max(0,1-rec)*1.4*E:0,n:isN?spw*3:0};
  let m='p',s=0;for(const k in w){s+=w[k];if(w[k]>w[m])m=k}p.uL=s;p.uW=s>.8?m:'';
  p.uM=(P?.22*P*(p.pu-.6):0)-poor*.09-(H.norm<0?.05:H.norm>0?-.015:0)+(Z?.08*Z*(H.tr-.75):0)-(isN?.05*spw:0);
  p.uD=(B?.3*B*(p.be-.62):0)-poor*.1+(Q?.03*Q*(H.hab-.25):0)-(Z?.08*Z*H.ru:0);
  p.uZ=B?(p.be<.4?1+.24*B:1/(1+.05*B)):1}
 if(!P)pu=.62*n;if(!B)be=.62*n;const A=Math.max(1,n);H.pu=pu/A;H.be=be/A;H.lo=lo/A;H.cc=nc?cc/nc:H.cc;H.nw=nw/A;H.c=bad/A;H.g=good/A;
 /* tipping point: three checks in a row, then the habit of the larger side becomes normal */
 if(T){const up=H.c>=T&&H.c>H.g*.8?-1:H.g>=T&&H.c<T?1:0;if(up!==H.nx){H.nx=up;H.nk=0}else H.nk++;if(H.nk>=3&&up!==H.norm){const o=H.norm;H.norm=up;if(up<0){H.nb++;say('More than '+Math.round(T*100)+'% stopped living by the rules. Others now follow them.')}else if(o<0)say('The committed people turned the mood. Most live by the rules again.')}}else H.norm=0;
 /* newcomers: tension grows when many arrive or the council belongs to old families, and mixing lowers it */
 if(W){const q=st?fs/st:0,own=fd/A,t=cl(3.2*H.nw*(1-H.nw)*(.45+.55*Math.max(0,q-own+.35))*(B?1.45-.7*H.be:1)*(R.pPan?.8:1)*(R.visit?.9:1));H.sp+=(t-H.sp)*.05}else H.sp=0;
 /* the aim drifts, elections and people drawn by lot pull it back */
 if(D){H.dr=cl(H.dr+(1-H.dr)*.0045*D*(1+H.env)-H.dr*(.004+(R.pPan?.007:0)+(R.pRec?.004:0)+(R.pYou?.003:0)+(R.pAI?.003:0)));if(H.dr>.6&&!H.dd){H.dd=1;say('The council looks more after itself than after the aim of the city.')}else if(H.dr<.4)H.dd=0}else H.dr=0;
 /* rumours: they spread from person to person. Open records and information centres stop them sooner */
 if(Z){const open=(R.pRec?.05:0)+(R.pAI?.08:0)+(R.pPan?.05:0)+(R.info?.08:0)+(R.air?.02:0);if(H.ru<=0){H.tr+=((.86-.25*D*H.dr-.2*ev)-H.tr)*.04;if(S.w>(H.ry||0)&&r()<.012*Z*(1.6-H.tr)*(1+S.net.hos)){H.ru=.02;H.rn++;H.rx=0;H.rt=RUM[Math.floor(r()*RUM.length)]}}
  else{const k=(.95+.25*Z)*(1.35-.5*H.tr),was=H.ru;H.ru=cl(H.ru+H.ru*(1-H.ru)*k-H.ru*(.35+open*2+H.rx*.07));H.rx++;H.tr=cl(H.tr-.06*Math.sqrt(Z)*H.ru*H.tr);H.rs+=H.ru;if(was<.2&&H.ru>=.2)say('A false story goes round: '+H.rt+'.');if(H.ru<.01){H.ru=0;H.ry=S.w+78;if(H.big)say('The false story has died out.');H.big=0}else if(H.ru>=.2)H.big=1}}else{H.ru=0;H.tr=.8}
 H.br=E?H.br*.985:0;
 H.out=(1-.1*Math.min(1,D*H.dr))*(1-.45*H.br);H.cr=1+.35*Q*H.env+(H.norm<0?.4:0)+(C?.8*C*Math.max(0,.62-H.cc):0)+(P?.6*P*Math.max(0,.5-H.pu):0);
 H.jo=cl(1-(Z?.5*Z*H.ru+.4*Math.max(0,.6-H.tr):0)-.5*W*H.sp*.6-(P?.6*Math.max(0,.55-H.pu):0)-(H.norm<0?.25:0),.1,1);
 H.sl=cl((Z?.6*Z*H.ru+.4*Math.max(0,.6-H.tr):0)+(D?.2*D*H.dr:0),0,.7);H.tn=(Z?.25*(.8-H.tr):0)+(P?.3*(.6-H.pu):0)+(D?.06*D*H.dr:0);H.lz=(H.norm<0?1.7:1)*(P?cl(1+1.5*P*(.6-H.pu),.7,2):1);
 if(S.w%52===51||first||S.w-(H.tl.length?H.tl[H.tl.length-1][0]:-99)>=52)H.tl.push([S.w,H.pu*100,H.tr*100,H.be*100,H.c*100])}
function step(S){if(S.people.length<12){S.w++;S.N=S.people.length;return}useFleet(S);if(!S.free&&S.w%4===3)human(S);if(!S.free&&S.w%4===1)getAhead(S);if(!S.free&&S.w%4===2){grab(S);young(S);panel(S)}if(!S.free&&S.cds.council.length)youth(S);if(!S.free&&S.w>0&&S.w%26===3)ruleVote(S);if(S.w%13===1||!S.kc)kcal(S);const KR=S.kc.avg/S.kc.need,SF=sfOf(S);const EV=cl((S.ah?S.ah.env:0)+(S.gp?S.gp.env:0));RETA=S.reta??(S.rules.phase?67:S.rules.age);RETG=Math.min(S.rules.age,RETA);KEEP=S.rules.keep;const R=S.rules,r=S.r,P=S.people;S.w++;S.N=P.length;
 const pull=.12*Math.min(R.bonus*3,1.6)*(atTop(S)?.5:1),G=R.local?250:S.N,anon=1+.35*Math.log10(Math.max(G,140)/140),free=(R.credits?.09:.3*(1-R.auto*(.3+.6*S.ai)*.75))*anon,idea=Math.pow(140/S.N,.8);
 const ds=Array(8).fill(0),dn=Array(8).fill(0),ill=1-Math.min(.45,.07*(S.level-1)),cs=S.stock.care>1?1:1.5;let el=0,ok1=0,sk=0,pup=0,stu=0,ret=0,tiny=0;
 S.medY=1.2*S.fit1+cl((S.level-1)*.4+Math.log(S.tech.care)*6,0,7)-(S.stock.care<.5?2:0);
 const Z=()=>Object.fromEntries(SEC.map(s=>[s,0]));const TE={};for(const s of SEC)TE[s]=eff1(S,s);let hol=0,lv=0,hoff=Z(),cap=Z(),cnt=Z(),sum=0,n=0;
 if(S.shock>0)S.shock--;else if(r()<.004*(S.wf||1)*(S.lf?S.lf.dry:1)){S.shock=10+Math.floor(r()*14);S.news.push({shock:true})}
 let xhn=0;const ppA=p=>{const old=p.age;p.age+=1/52;
  if(p.sick>0)p.sick--;else if(r()<(.0012+(p.age>60?.002:0))*ill*(1-.12*S.fit1))p.sick=Math.round((3+r()*14)*cs);
  if(p.age<3)tiny++;else if(p.age<18)pup++;
  if(old<18&&p.age>=18){const m=S.map.get(p.mum),d=S.map.get(p.dad);p.sk*=.85+.15*S.school;p.study=r()<.45?1:0;p.lazy=r()<.13+((m&&m.lazy)||(d&&d.lazy)?.12:0)-.05*(S.school-.6);p.job=pick(r);p.since=S.w;p.sk*=1+.18*S.lq;if(!S.free)choose(S,p)}
  if(p.study){if(p.age>=p.until){p.study=0;p.sk*=1.12;p.since=S.w}else stu++}
  if(p.learn>0){p.learn--;ret++;if(!p.learn)p.sk*=1.03}
  if(old<24&&p.age>=24&&!p.par)p.home=Math.floor(r()*216);
  if(p.age>=67){el++;p.own=p.age<76+p.fr+S.medY+S.ai*5;if(p.own)ok1++}else if(p.sick>0)sk++;
  if(!p.rt&&p.age>=RA(p)){p.rt=1;if(!S.free&&p.age<74&&S.w>30&&HARD.has(p.occ)){S.hretN=(S.hretN||0)*.9+1;S.hretA=(S.hretA||0)*.9+p.age}}
  if(!able(p))return;const aw=S.free?0:away(S,p);if(aw===1)hol++;else if(aw)lv++;const ho=S.free||p.lazy?0:toil(S,p);hoff[p.job]+=ho;const xq=aw?0:xhOf(S,p);if(xq){xhn++;p.xy=(p.xy||0)+xq/xhMax(S)/52;p.burn=cl(p.burn+.003*xq/5)}
  if(p.lazy){if(r()<.0016*(R.help?R.a_help:1)*S.de[dist(p)]/.62)p.lazy=false}else if(r()<R.a_idle/1.5*.00028*(R.credits?1:1.5)*(R.half?1:R.a_half)*(1+p.burn)*(S.hu?S.hu.lz:1))p.lazy=true;
  const over=cl((HY(S)-.85)*4);p.burn=cl(p.burn+(over*.014+(r()<.002?.7:0))-.012);
  const dr=p.lazy?p.drive*.35:p.drive,t=dr+pull*p.amb*(p.lazy?.3:p.wins&&R.years===EVER?.6:1)-free*(1-p.drive)-p.burn*.35-(1-S.suf)*.12-(p.up?0:.2*EV)-(p.gn?.12:0)+(p.uM||0)-(R.lvF?0:.05);
  p.mot=cl(p.mot+(.85*t+.15*S.de[dist(p)]-S.op[dist(p)]-p.mot)*.06+(r()-.5)*.03);
  if(p.flag&&p.mot>.35)p.mot-=.004;
  sum+=p.mot;n++;{const d=dist(p);ds[d]+=p.mot;dn[d]++}cnt[p.job]++;
  if(!aw)cap[p.job]+=(1-ho)*(R.pEx&&S.w-p.since>520?.9:1)*(1-.5*(S.bd?S.bd.l:0))*(1+xq/Math.max(1,HY(S)*35))*p.mot*(p.proj?.6:1)*(S.hu?S.hu.out:1)*TE[p.job]*p.sk*(.8+.2*S.fit[p.job]);
  p.low=p.mot<.3&&!p.lazy?p.low+1:0};for(const p of P)ppA(p);
 S.xhn=xhn;S.holN=hol;S.lvN=lv;S.eff=n?sum/n:0;S.de=ds.map((x,d)=>dn[d]?x/dn[d]:S.eff);S.ind=el?ok1/el:1;S.old=el/P.length;S.pup=pup;S.stu=stu;S.ret=ret;S.tiny=tiny;
 S.cw=.02+(.12*ok1+.42*(el-ok1)+.35*sk+.1*tiny)/P.length;S.tw=.002+(.06*pup+.04*stu+.06*ret)/P.length;
 /* trade: buy only what the city cannot make, sell only after home needs are met */
 let bill=0,tot=0;const RN=S.free?new Set():resNet(S);for(const k in IMP){const q=IMP[k][1]*R.imp*(k==='parts'?(.6+.6*S.ai*R.auto)*2.5/(R.last+.5):k==='metal'?2/(R.last*.4+1):1)*(R.lend&&(k==='chips'||k==='metal')?.88:1)*(1+.03*(S.level-1))*(1-.35*(S.fus||0));tot+=q;S['i_'+k]=q*(1-selfMake(S,k))*(1-coord(S.np||S.N))*S.N/52;if(RN.has(IMPR1[k]))S['i_'+k]*=.6;if(k==='metal'&&R.rcy&&S.net.scr>0){const w=S.N*.3/52,u=Math.min(w,S.net.scr*.02);S.net.scr-=u;S['i_'+k]*=1-.9*u/w}if((k==='metal'||k==='parts')&&R.facs&&S.net.t.filter(t=>t.on).length>=3)S['i_'+k]*=.85;bill+=S['i_'+k]}
 S.indep=1-bill*52/S.N/tot*swap(S);
 if(S.block>0){S.block--;S.net.blk++}else if(r()<(R.open?0:.0008+.0014*R.world*(1+2*S.net.hos))){S.block=6+Math.floor(r()*20);if(r()<.35*R.world*(.4+S.net.hos))S.block+=26+Math.floor(r()*60*R.world);S.news.push({world:'The border is closed for '+S.block+' weeks. The city lives on its stores.'})}
 if(r()<.0015+.002*R.world){S.price=1.2+r()*(.35+.25*R.world);S.news.push({world:'Prices outside jumped. Imports cost '+Math.round(S.price*100-100)+'% more.'})}S.price+=(1-S.price)*.02;
 const openT=R.trade&&!S.block,oth=others(S),mk=market(S);
 if(openT){bill*=swap(S);const debt=yearly(S)/52;if(debt&&S.w<2600){const q=payOut(S,debt);S.net.paid+=q;S.net.debt+=debt;if(q<debt*.99)S.net.miss++}const want=bill*(S.store<R.store?1.5:1),cost=want*S.price*(1+S.net.tax*.5),pay=payOut(S,cost);S.iy+=pay;S.store=Math.min(R.store+4,S.store+(cost?pay/S.price/(1+S.net.tax*.5)/bill:1)-1)}else S.store-=1;
 if(S.x&&!S.free&&openT&&S.x.visE){earn(S,S.x.visE);S.x.visY+=S.x.visE}
 if(oth||S.owe){const q=payOut(S,oth+S.owe);S.owe=oth+S.owe-q;S.oweX=Math.max(S.oweX,S.owe)}
 if(S.store<0){S.sup+=(S.indep-S.sup)*.04;S.store=0}else S.sup+=(1-S.sup)*.08;
 /* production, all local */
 const L=R.last,ND={food:.0895*S.kc.f*(.8+.2*S.hz.waste)*(R.fruit?1-.01*cl((S.w-156)/416):1),water:.02+(R.chips?.002*S.fab:0),energy:.035*(.8+.2*SF)*(1-.6*(S.fus||0))+.002+.004*(R.geo||0)*5*.5+.003*R.vert+(R.chips?.003*S.fab:0),goods:(.05+.05/L)*(.55+.45*S.newT)*(R.lend?.88:1)*(R.cellar&&R.tun?.985:1)*(1+(S.ah?S.ah.tkn:0)),homes:.042*(.45+.55*SF)*(1+.08*(L-1))+(S.rules.grow&&(S.mod||0)<S.level-1?.004:0)+(S.suf>.97?.0008:0)*Math.min(10,S.cds.run.filter(x=>x.st===7).length),fix:(R.wild?.0015:0)+(.038+.06/L)*(.7+.3*SF)*(R.tun?.96:1)*(R.cellar?1.008:1)+(R.fleet&&!S.free?(S.spareR||0)/80/S.N*.62:0),teach:S.tw,care:S.cw*(1+.4*(1-S.sup)),rescue:(R.alarm?.0085:.004)+(R.back?.0006:0),arts:.0055,chips:R.chips?.004+.01*S.fab:.00005,trade:openT||!R.trade?(R.trade?(bill*S.price*(S.store<R.store?1.3:1)*(S.cash<S.N*500?1.25:S.cash>S.N*1500?.6:1)+(S.w<2600?yearly(S)/52:0)+oth)/(1-S.net.tax)/1500/S.N:.0001):.004};
 let hrs=0,k=0,suf=1;
 for(const s of SEC){const soft1=s==='care'||s==='teach'||s==='trade'||s==='arts',need=P.length*(ND[s]+xneed(S,s))*(s==='goods'?1+.4*S.ai*R.auto:s==='energy'?1+.4*S.ai*R.auto:1)*(1+(soft1?.02:.08)*(S.level-1)),c=cap[s]/(1-R.auto*can(S,s)*(.35+.65*S.sup))*(s==='food'&&S.shock?(R.guard?.84:.72)+.1*R.vert+(R.canal?.04:0)+(R.fruit?.02*cl((S.w-156)/416):0):1),want=need*(S.stock[s]<6?1.12:1),h=cl(want/Math.max(c,.01),.02,Math.min(1.15,S.free?1.15:R.cap/35));
  hrs+=h*(cnt[s]-hoff[s]);k+=cnt[s];const out=c*Math.min(h,1.15);if(s==='trade'&&openT){const v=Math.min(out,need*1.3)*1500*(S.stock.food>1.5&&S.stock.care>.4?1:.3)*(1-S.net.tax)*mk;earn(S,v);S.xy+=v}
  S.stock[s]=Math.min(S.stock[s]+(out-need)/need,12);
  if(S.stock[s]<0){const gap=-S.stock[s];S.stock[s]=0;if(s!=='teach'&&s!=='homes'&&s!=='fix'&&s!=='trade'&&s!=='chips'&&s!=='rescue'&&s!=='arts')suf=Math.min(suf,1-gap)}
  S['h_'+s]=h}
 S.school+=((S.stock.teach>.5?1:.6)-S.school)*.02;S.lq+=(cl(.25+S.ai*1.1)*(S.stock.teach>.5?1:.4)-S.lq)*.004;
 /* weather: solar by season, wind by the week, about four days of storage */
/* geothermal: the same power day and night from year 3 on, and warm water that takes load off the grid in winter */
 {const c=Math.cos(S.w/52*Math.PI*2),gt=R.geo&&!S.free&&S.w>104?R.geo*(S.gq>0?.5:1):0,up=Math.min(1,S.stock.energy/1.5),x=1+.06*(S.level-1);S.gust+=(.5+r()-S.gust)*.6;const lv=R.place==='lv',LF=S.lf,gen=(LF?LF.sun[0]*(1-LF.sun[1]*c)+LF.sun[2]*(1+.3*c)*S.gust+.12:lv?.4*(1-.85*c)+1.25*(1+.3*c)*S.gust+.12:.8*(1-.55*c)+.75*(1+.35*c)*S.gust+.12)*x*Math.sqrt(S.tech.energy)*(.7+.3*up);if(S.gq>0)S.gq--;else if(gt&&S.r2()<.0008){S.gq=8;S.gqN=(S.gqN||0)+1;S.news.push({world2:'A small tremor near the geothermal wells. They run at half power while it is checked.'})}S.gt=gt;{const g0=.12*Math.sqrt(S.tech.energy)*(.7+.3*up),A=LF?LF.sun[0]*(1-LF.sun[1]*c):lv?.4*(1-.85*c):.8*(1-.55*c),W=(LF?LF.sun[2]*(1+.3*c):lv?1.25*(1+.3*c):.75*(1+.35*c))*S.gust,k=g0/.12,d=1+(LF?LF.chill*c:lv?.1*c:0)+(gt?.3*gt*Math.max(0,c):0);S.pq=[W*k/d,A*k/d,gt/d,.12*k/d,(S.fus||0)/d];S.pm=S.pq.reduce((a,b)=>a+b,0);const E=S.ea||(S.ea=[0,0]);E[0]+=S.pm;if(++E[1]>=52){const u=useOf(S);(S.eh=S.eh||[]).push([S.w,u.kW,u.kW*E[0]/E[1],u.cold,u.hot]);S.ea=[0,0]}}S.batt+=gen/x+gt+(S.fus||0)-1-(LF?LF.chill*c:lv?.1*c:0)+(gt?.3*gt*Math.max(0,c):0);if(S.batt<0){suf=Math.min(suf,1+S.batt*.5);S.batt=0;S.dark=(S.dark||0)+1}if(S.batt>.57){if(openT){const v=(S.batt-.57)*S.N*4;earn(S,v);S.xy+=v;S.pw=(S.pw||0)+v}S.batt=.57}}
 S.hours+=((k?hrs/k:1)-S.hours)*.1;for(const q of SEC)S.by[q]=cnt[q]*S['h_'+q];if(KR<.97)suf=Math.min(suf,cl(KR+.03));S.suf+=(suf-S.suf)*.2;if(suf<.97)S.short++;
 const spare=cl(1-S.hours);
 /* wear: things break, and last longer when built to last */
 {const wear=S.N*.0045/L;let q=Math.floor(wear)+(r()<wear%1?1:0);while(q--)S.broken.push({at:r()<.8?Math.floor(r()*216):216+Math.floor(r()*12),d:S.w+1+Math.round((S.stock.fix<1?5:0)+r()*4*(1-can(S,'fix')))}),S.brk++;
  const l0=S.broken.length;S.broken=S.broken.filter(b=>b.d>S.w);S.repY+=l0-S.broken.length}
 /* the chip plant: simple chips first, then the most advanced ones */
 if(R.chips&&S.fab<1){const o=S.fab;S.fab=Math.min(1,S.fab+Math.sqrt(S.tech.chips)*(.5+.5*S.school)*(.6+.8*S.ai)*cl(Math.sqrt(S.N/20000),.3,1)*(S.stock.chips>.3?1:.4)*(.4+.6*S.sup)/520);if(o<.15&&S.fab>=.15){S.fabY[0]=S.w;S.news.push({world2:'The chip plant now makes simple chips for robots, sensors and machines.'})}if(o<1&&S.fab>=1){S.fabY[1]=S.w;S.news.push({world2:'The chip plant now makes the most advanced chips. The city no longer needs to buy them.'})}}
 /* AI and robots improve; heavy jobs go first and people retrain */
 S.ai+=(1-S.ai)*.0009*R.aisp*(1+.6*(S.kai||0))*(.7+.6*spare)*(.9+.3*S.ai);
 while(S.jobs<JOBS.length&&S.ai>=JOBS[S.jobs][0]&&R.auto>.3){const [,s,t]=JOBS[S.jobs++],c=P.filter(p=>p.job===s&&able(p)&&!p.proj),q=Math.round(c.length*.12);for(let i=0;i<q;i++){const p=c[Math.floor(r()*c.length)];if(S.free){p.learn=26;p.job='care';continue}const o=short1(S,OCC.filter(o=>o.t<4&&o.r<.86));p.learn=o.t>1?52:26;setOcc(S,p,o);p.goal=o.i;S.tr[o.i]++;S.gap[o.i]--}if(!S.free&&S.x){const T0=c.filter(p=>HARD.has(p.occ)&&!p.gift).sort((a,b)=>(b.hy||0)*b.sk-(a.hy||0)*a.sk).slice(0,20);for(const p of T0)if(S.r2()<.65){p.gift=3;S.gifts++;S.x.tg++;p.wins++;p.worth=.5+S.r2()*.5;p.top=topOf(S);p.bon=[S.w+520];p.tj=t}if(T0[0]){S.giftLog.unshift({w:S.w,t:full(T0[0])+', '+Math.floor(T0[0].age),rj:t});if(S.giftLog.length>8)S.giftLog.pop()}}S.took.push({w:S.w,t,n:q});S.news.push({job:t,n:q})}
 /* spare effort lifts the shared living standard */
 if(atTop(S))S.lift=0;else if(suf>.97)S.lift+=Math.sqrt(meanT(S))*spare*(S.net.on?1-R.build:1)*S.eff*.0046/Math.pow(1.12,S.level-1);
 if(S.lift>=1&&S.level<30){S.level++;S.lift=0;S.lv.push([S.w,S.level]);S.news.push({level:S.level,caught:P.filter(p=>p.top===S.level).length})}
 /* move people to where they are needed */
 if(S.w%3===0){let a=SEC[0],b=SEC[0];for(const s of SEC){if(S['h_'+s]>S['h_'+a])a=s;if(S['h_'+s]<S['h_'+b])b=s}
  if(S['h_'+a]>S['h_'+b]*(S.free?1.15:1.22)){const c=P.filter(p=>p.job===b&&able(p)&&!p.proj&&(S.free||p.occ>=0));if(c.length>3){for(let m=S.free?Math.ceil(S.N/140):Math.ceil(Math.min(S.N/200,cnt[a]*.05+1));m--;){let p=c[Math.floor(r()*c.length)];if(S.free){p.job=a;p.since=S.w;continue}for(let t=0;t<6&&(OCC[p.occ].t>2&&S.have[p.occ]<S.nd[p.occ]*1.1||p.learn>0);t++)p=c[Math.floor(r()*c.length)];const o=short1(S,BYS[a].filter(o=>o.t<4));if(o.i===p.occ||p.learn>0)continue;p.learn=o.t<2?4:26;setOcc(S,p,o);p.goal=o.i;S.gap[o.i]--}}}}
 const tfr=R.kids+(R.wish?.5*cl((S.comf-.55)/.3):0)+(R.info?.1*cl((S.comf-.55)/.3):0),born=[];S.tfr=tfr;let cf=0,dead=0,nk=0,nm=0,low1=0,ncount=0;const why={};
 const single=S.w%2===0?P.filter(p=>p.sex===0&&!p.par&&p.age>=20&&p.age<70):null;
 const ppB=p=>{
  /* deaths: rates set to match EU life expectancy, improving with medicine */
  const a=p.age,hz=(p.age<1?.0033:.0002)+(p.sex?1.25e-5:2.1e-5)*Math.exp(.1*(a-(a>40?S.medY:0)+lat(S,p)));
  if(p.epid||r()<hz*(p.uZ||1)/52){p.gone=true;dead++;S.d++;S.dAge+=(a-S.dAge)*.02;const q=S.map.get(p.par);if(q)q.par=0;S.map.delete(p.id);note(S,'death',full(p)+', '+Math.floor(a)+', '+(p.epid?p.epid===1?'the epidemic':p.epid:CAUSE(p,r)));if(p.flag){const f=S.flags.find(x=>x.id===p.flag);if(f)f.done=p.name+' has died.'}return}
  /* couples and births */
  if(p.sex===1&&single&&!p.par&&a>=20&&a<65&&r()<(a<45?.0085:.002)){let best=null;for(let t=0;t<10&&single.length;t++){const m=single[Math.floor(r()*single.length)];if(!m.par&&!m.gone&&Math.abs(m.age-a-2)<7&&m.mum!==p.mum&&m.id!==p.dad){best=m;break}}
   if(best){best.par=p.id;p.par=best.id;best.home=p.home=r()<.5?p.home:best.home;note(S,'pair',full(p)+' and '+full(best))}}
  if(p.sex===1&&p.par&&a<60&&r()<.0003){const m=S.map.get(p.par);if(m){m.par=0;m.home=Math.floor(r()*216)}p.par=0}
  if(p.sex===1&&a>=17&&a<47&&S.w-p.last>50){const rate=1.09*tfr*Math.exp(-.5*((a-31.5)/5.3)**2)/(5.3*2.5066)*(p.par?1.25:.42);if(r()<rate/52){const f=S.map.get(p.par),c=person(S,0,{sur:f?f.sur:p.sur,home:p.home});c.mum=p.id;p.kids.push(c.id);p.last=S.w;if(f){c.dad=f.id;f.kids.push(c.id)}born.push(c);S.b++;if(S.rules.leave&&!S.free){p.lvE=S.w+26;if(f)f.lvE=S.w+26}note(S,'birth',full(c)+', child of '+p.name+(f?' and '+f.name:''))}}
  const ok=able(p),bn=bonusN(p,S);
  /* credits: equal pay, fading at most 30% a year */
  if(S.free)p.ex=.75;
  p.acc=S.suf*(1+.35*Math.min(p.ex,1.2))*(1+R.bonus*bn);
  /* mental health: company, purpose, leisure, rest and nature, plus support from counsellors */
  if(S.w%4===0){const kin=p.par||a<24&&(S.map.has(p.mum)||S.map.has(p.dad))?1:p.kids.some(i=>S.map.has(i))?.75:.3+.55*p.soc,fun=cl(.42+.05*(S.level-1)+.2*S.cul+(S.rules.wild?.12:0)+(S.rules.games?S.net.c.length?.05:.025:0)+.15*(p.ex-.75)),free1=ok?cl(1.2-HY(S)):1,hob=.25+.45*fun*free1+.3*p.soc;
   p.mean=cl(a<18||p.study||p.learn>0?.9:Math.max(hob,maker(p)?.55+.35*S.cul:0,p.proj?1:0,ok&&!p.lazy?.4+.6*Math.min(1,S.hours/.35)*p.mot/.62:0,p.kids.length&&a<60&&S.map.has(p.kids[p.kids.length-1])?.75:0));
   const goal=.25*kin+.2*p.mean+.15*fun+.15*(1-p.burn)+.6*p.mt-(1-S.suf)*.3-(p.sick>0?.12:0)-.385+(p.uD||0);p.mind+=(goal-p.mind)*.12+(r()-.5)*.1;if(p.mind<.42&&S.stock.care>1)p.mind+=.012;p.mind=cl(p.mind);if(ok&&p.mind<.42)p.mot-=.012;
   nk+=kin;nm+=p.mean;if(p.mind<.42)low1++;ncount++}
  /* comfort: needs, health, time, company, home */
  if(S.w%4===0){const h=p.sick>0?.2:a>=67&&!p.own?.5+.2*S.ai:1,t=ok?cl(1.25-HY(S)*.9-p.burn*.5):1,kin=p.par||a<24&&(S.map.has(p.mum)||S.map.has(p.dad))?1:p.kids.some(i=>S.map.has(i))?.75:.3+.55*p.soc,mi=cl(p.mind*1.6),ho=cl(.5+.07*(S.level-1)+.1*bn+(p.hq===undefined?0:p.hq?.04:-.1)+.1*cl(SF-1,-.6,1))*(S.stock.fix<1||S.stock.homes<1?.8:1);
   p.comf=.65*(.2*S.suf+.2*h+.15*t+.15*kin+.15*ho+.15*mi)+.35*Math.min(S.suf,h,t,kin,ho,mi)-(p.up?0:.08*EV);p.why=EV>.4&&!p.up&&p.comf<.66?'Others live better':S.suf<.93?'Not enough of the basics':h<.75?'Illness or frailty':p.mind<.42?'Low mood or stress':kin<.5?'Living alone':t<.6?'Too much work':'Home needs improving'}
  if(p.comf>=.66)cf++;else why[p.why]=(why[p.why]||0)+1;
  if(!ok){if(p.sick>0&&p.proj)return;if(p.age<18||p.age>=RA(p)||p.learn>0)p.proj=null;return}
  /* breakthroughs */
  if(!p.proj){const c=.00042*(1+.3*S.lq+.5*S.ai*R.inv)*p.tal*p.sk*p.mot*(1+spare*1.1)*(1+(R.bonus>0?p.amb*(atTop(S)?.25:.5):0))*(1+R.bonus*bn*.5);
   if(r()<c){const L=IDEAS[p.job];p.proj={i:L[Math.floor(r()*L.length)],s:p.job,g:0,len:30+r()*50}}}
  else{p.proj.g+=p.mot*(.8+spare)*1.2/p.proj.len;
   if(p.proj.g>=1){const again=bn>0,q=.5+(R.bias&&again?.35:0);
    if(r()<q){const real=!(R.bias&&again&&r()<.4);p.wins++;p.worth=.5+r()*.5;p.top=topOf(S);p.bon=[S.w+Math.min(R.years,10)*52];S.wins++;if(real)invent(S,p,p.proj.i,p.proj.s);S.news.push({win:p.id,name:full(p),idea:p.proj.i});
     if(R.bias&&again)flag(S,p,'judge','The judge knew this person had won before.','bias')}
    p.proj=null}}
  /* off the path */
  if(!p.flag&&p.cool<=S.w){
   if(p.low>=10){const c=p.burn>.35?'tired':r()<.2?'ill':'enough';flag(S,p,'stopped',c==='tired'?'Worn out after a hard stretch, and didn\'t say so.':c==='ill'?'Has been unwell and hadn\'t told the clinic.':'Decided the free basics are enough and saw no reason to work.',c)}
   else if(p.hon<.3){const x=r(),low=S.suf<.95||S.stock.food<2;
    if(R.credits&&x<.0011)r()<.25?flag(S,p,'deal','False alarm. Two friends happened to use the store on the same days.','mistake'):flag(S,p,'deal','Paid a neighbour in favours and quanta to skip a turn at work.','cheat');
    else if(R.credits&&x<.002)r()<.3?flag(S,p,'fake','A recording mistake. The hours were entered twice.','mistake'):flag(S,p,'fake','Claimed hours that were never worked, to keep the balance from fading.','cheat');
    else if(x>1-(R.credits?.0008:.0024)-(low?.004:0))low?flag(S,p,'hoard','Afraid of a shortage, so stored food at home.','worry'):flag(S,p,'hoard','Kept extra goods at home because nobody was counting.','cheat')}
   if(S.w-p.since>416&&r()<.0006*Math.min(1,420/S.N)){const u=r()<.6;flag(S,p,'mono',u?'Nobody else has been trained to do it.':'Likes being the one everyone depends on, and won\'t teach others.',u?'alone':'cheat')}}
 };for(const p of P)ppB(p);
 if(S.w%4===0){S.comf=cf/Math.max(1,P.length-dead);S.why=why;const q=Math.max(1,ncount),st=s=>cl(S.stock[s]/1.2);S.low=low1/q;S.need={food:cl(S.suf*Math.min(1,.7+S.stock.food/8)),water:st('water'),home:cl(.6+.05*(S.level-1)+.06*(S.mod||0))*(S.stock.homes<1?.8:1)+.0,power:cl(S.batt/.25*.4+.6),clean:st('water'),health:cl(st('care')*(.7+.3*S.sup)),mind:1-S.low,safe:cl((1-.04*Math.max(0,S.em.min-3))*(1-S.broken.length/S.N*4)*(1-Math.min(.3,S.cr.ly/S.N*60))),school:S.school,kin:nk/q,mean:nm/q,fun:cl(.42+.05*(S.level-1)+.2*S.cul+(S.rules.wild?.12:0)+(S.rules.games?S.net.c.length?.05:.025:0)),move:cl(st('fix')*.95+.05*S.ai),fair:cl(1-(S.wait||0)/S.N*20)}}
 if(dead)S.people=P.filter(p=>!p.gone);for(const c of born){S.people.push(c);S.map.set(c.id,c)}
 /* serious crime: rates start from EU recorded crime and move with hardship, inequality and mental health */
 {const hard=1+4*(1-S.suf)+1.5*Math.max(0,S.low-.12)+1.2*Math.max(0,.9-S.comf)-(S.level>1?.04*Math.min(8,S.level-1):0)-.12*(S.school-.6),rate=S.N*.00114/52*Math.max(.35,hard*.72)*(S.hu?S.hu.cr:1);let c=Math.floor(rate)+(r()<rate%1?1:0);
  while(c-->0){let who=null;for(let t=0;t<60;t++){const p=S.people[Math.floor(r()*S.people.length)];if(p.age<18||p.age>70||p.gone)continue;if(r()<(p.hon<.15?1:p.hon<.3?.12:.01)*(p.sex?.18:1)*(p.felon?p.rob?3:6:1)*(p.mind<.42?1:.6)){who=p;break}}if(!who)continue;
   S.cr.n++;S.cr.y++;const x=r(),t=x<.5?'robbery':x<(R.noW?.99:.94)?'sexual violence':'a killing',innocent=r()<.1;let ac=who;if(innocent)for(let q=0;q<40;q++){const p=S.people[Math.floor(r()*S.people.length)];if(p.age>=18&&p.age<70&&p!==who&&!p.gone){ac=p;break}}
   const sd=.2-.08*S.ai,g=()=>(r()+r()+r()+r()-2)*1.73,ai=(innocent?.35:.78)+g()*sd,co=(innocent?.3:.8)+g()*.18,aiY=ai>.6,coY=co>.5;if(!innocent)who.felon=1;if(aiY&&innocent)S.cr.aiWrong++;
   const yes=R.last2?aiY&&coY:aiY;let out;
   if(!R.ban){out='stays in the city, with treatment';ac.hon=Math.min(1,ac.hon+.1)}
   else if(yes&&(t==='robbery'||R.first==='all'||R.first==='nokill'&&t!=='a killing')&&!ac.rob&&R.first!==false){out=t==='robbery'?'first robbery: pays it back and gets help':'first time: gets treatment and stays';if(t!=='robbery')S.cr.fs=(S.cr.fs||0)+1;ac.rob=1;ac.cred=0;ac.hon=Math.min(1,ac.hon+.08);S.cr.first=(S.cr.first||0)+1;if(innocent)S.cr.wrong1=(S.cr.wrong1||0)+1}
   else if(yes&&R.rehab&&(S.g2||S.r2()<.55)){out='chose the rehabilitation centre';S.cr.reh=(S.cr.reh||0)+1;if(ac.wasR)S.cr.again=(S.cr.again||0)+1;ac.gone=true;ac.exiled=1;const q=S.map.get(ac.par);if(q)q.par=0;ac.par=0;S.map.delete(ac.id);if(ac.flag){const f=S.flags.find(z=>z.id===ac.flag);if(f)f.done=ac.name+' went to the rehabilitation centre.';ac.flag=0}(S.reh=S.reh||[]).push({p:ac,w:S.w,t,x:innocent?1:0,hard:S.r2()<(t==='a killing'?.25:.08)})}
   else if(yes){out='banished';if(ac.wasR)S.cr.again=(S.cr.again||0)+1;S.cr.ban++;if(!S.free)(S.banL=S.banL||[]).push({w:S.w,n:full(ac),a:Math.floor(ac.age),t,x:innocent?1:0});if(innocent)S.cr.wrong++;ac.gone=true;ac.exiled=1;const q=S.map.get(ac.par);if(q)q.par=0;S.map.delete(ac.id);if(ac.flag){const f=S.flags.find(z=>z.id===ac.flag);if(f)f.done=ac.name+' was banished.'}}
   else{out=aiY?'AI said guilty, the council disagreed: stays':'not proven: stays';S.cr.clear++;if(!innocent)S.cr.missed++}
   S.cr.log.unshift({w:S.w,t:full(ac)+', '+Math.floor(ac.age)+', accused of '+t,o:out,x:innocent&&yes&&R.ban});if(S.cr.log.length>7)S.cr.log.pop()}
  if(S.people.some(p=>p.exiled))S.people=S.people.filter(p=>!p.exiled);rehab1(S)}
 /* emergencies: how fast help arrives decides how many live */
 {const ok=S.stock.rescue>.4,best=R.alarm?3.2-.9*S.ai:8,min=ok?best:best+5;S.em.min+=(min-S.em.min)*.05;const add=(t,at)=>{S.em.n++;S.em.y++;S.em.log.unshift({w:S.w,t});if(S.em.log.length>7)S.em.log.pop();S.news.push({em:t,at})},at=()=>r()<.85?Math.floor(r()*216):216+Math.floor(r()*12);
  let q=S.N*.0006/52;for(let c=Math.floor(q)+(r()<q%1?1:0);c--;){S.em.med++;const live=Math.max(.03,.62-.07*S.em.min);S.em.base+=.075;const l=r()<live;if(l)S.em.saved++;add('Cardiac arrest, help in '+S.em.min.toFixed(0)+' minutes: '+(l?'survived':'died'),at())}
  q=S.N*.0011/52*(R.alarm?.6:1);for(let c=Math.floor(q)+(r()<q%1?1:0);c--;){S.em.fire++;add('Fire at home, '+(r()<(R.alarm?.94:.6)?'out before it spread':'one home badly damaged'),at())}
  if(r()<.0012*(S.wf||1)*(S.lf?S.lf.flood:1)){S.em.flood++;if(R.cellar)S.stock.food=Math.max(0,S.stock.food-(R.alarm?.1:1.2));S.stock.homes=Math.max(0,S.stock.homes-(R.alarm?1:3));S.stock.fix=Math.max(0,S.stock.fix-(R.alarm?1.5:4));for(let i=0;i<S.N*(R.alarm?.003:.012);i++)S.broken.push({at:Math.floor(r()*216),d:S.w+2+Math.floor(r()*8)});after(S,'Storm and flood');S.news.push({world:'Storm and flood. '+(R.alarm?'Everyone was warned in time, and the backup network stayed up.':'Phones went down and help was slow.')})}
  /* epidemics */
  if(S.epi<=0&&r()<.0011){S.epi=.002;S.imm=0;S.em.epi++;after(S,'Epidemic');S.news.push({world:'An epidemic has reached the city. '+(R.alarm?'Tests, masks and vaccines go out at once.':'It took weeks to notice.')})}
  if(S.epi>0){const s=Math.max(0,1-S.imm-S.epi),R0=R.alarm?1.55:2.3,nw=S.epi*.6*R0*s;S.epi=S.epi*.4+nw-S.epi*0;S.imm+=nw*.9+(R.alarm?.03:.008);const k=Math.round(nw*S.N);S.em.sick+=k;for(let i=0;i<k*.35;i++){const p=S.people[Math.floor(r()*S.people.length)];if(p.sick<=0)p.sick=2;if(p.age>70&&r()<(R.alarm?.012:.03))p.age=Math.max(p.age,p.age);if(p.age>70&&r()<(R.alarm?.012:.03)*(S.stock.care>1?1:1.6))p.epid=1}if(S.epi<.0004||S.imm>.98){S.epi=0}}}
 /* newcomers: families join while there is room, the rest wait for the next city */
 wave(S);if(R.join&&S.w%4===0){const ask=S.N*.0018*R.a_ask/9*(S.hu?S.hu.jo:1)*(R.lvF?1:.5)*cl((S.comf-.5)/.4)*(1+.1*(S.level-1)),room=S.base-S.people.length-S.wvN;const no=ask*.08;S.refused+=no;let n=Math.max(0,Math.min(ask-no,room));n=Math.floor(n)+(r()<n%1?1:0);S.queue+=Math.max(0,ask-no-n);const add=(a,sx,k)=>{const p=person(S,a,k);p.sex=sx;p.name=(sx?NF:NM)[Math.floor(r()*(sx?NF:NM).length)];S.people.push(p);S.map.set(p.id,p);S.j++;S.jt++;return p};
  while(n>0){const a=add(22+r()*22,r()<.5?1:0);n--;if(a.age<67)a.learn=8;if(!S.free){const o=short1(S,OCC);setOcc(S,a,o);a.goal=o.i;S.gap[o.i]--;before(S,a)}if(n>0&&r()<.6){const b=add(cl(a.age-3+r()*6,20,50),1-a.sex,a);b.sur=SUR[Math.floor(r()*SUR.length)];b.learn=8;if(!S.free){const o=short1(S,OCC);setOcc(S,b,o);b.goal=o.i;S.gap[o.i]--;before(S,b)}a.par=b.id;b.par=a.id;n--;const w=a.sex?a:b,f=a.sex?b:a;for(let k=0;k<3&&n>0&&w.age>24&&r()<.42;k++){const c=add(r()*Math.min(16,w.age-22),r()<.5?1:0,f);c.mum=w.id;c.dad=f.id;w.kids.push(c.id);f.kids.push(c.id);n--}}note(S,'join',full(a)+(a.par?' and '+full(S.map.get(a.par)):'')+(a.kids.length?', with '+a.kids.length+(a.kids.length>1?' children':' child'):''))}}
 if(!S.free&&S.x&&S.w%4===2)spend(S);if(!S.free&&S.x&&S.w%13===7)housing(S);if(!S.free){threats(S);if(S.w%4===0)leave(S);if(S.w%13===0){life(S);hardLife(S);network(S)}}
 if(S.w%13===0)S.pop.push([S.w,S.people.length]);
 if(S.w%13===0&&!S.free)homeUp(S);if(S.w%26===0&&S.w>156&&!S.free)games(S);if(S.net.h0&&S.w<230)S.net.hx=Math.min(S.net.hcap,S.net.h0*S.people.length/S.base);if(S.w%52===0){if(!S.free)review(S);if(!S.free)retire(S);if(!S.free){(S.rbl=S.rbl||[]).push([S.w,robots(S),ONE(S)]);books(S);hardYear(S);owed(S);if(S.x){credYear(S);S.x.visL=S.x.visY;S.x.visY=0;S.hs.mvY=S.hs.mv;S.hs.mv=0}}{let a=0,n=0;for(const p of S.people)if(able(p)){n++;if(p.occ>=0)a+=hardW(S,p.occ)*(S['h_'+p.job]||0)*35}(S.hl=S.hl||[]).push([S.w,n?a/n:0])}S.yl.push({j:S.j,b:S.b,d:S.d,f:S.repY,x:S.xy,i:S.iy,pw:S.pw||0});S.xy=S.iy=S.pw=0;S.il.push([S.w,S.indep]);S.b=S.d=S.repY=S.j=0;S.net.leftL=S.net.leftY;S.net.leftY=0;S.net.patL=S.net.patY;S.net.patY=0;S.cr.ly=S.cr.y;S.cr.y=0;S.em.ly=S.em.y;S.em.y=0}
 if(S.pipe.length){for(const x of S.pipe)if(x.at<=S.w)apply(S,x);S.pipe=S.pipe.filter(x=>x.at>S.w)}
 if(!S.free&&S.w%4===0){plan(S);taste(S);shift(S)}if(S.w%52===0&&!S.free)(S.xl=S.xl||[]).push([S.w/52,Math.round(homeN(S)),Math.round(netPop(S)),1+S.net.c.length+(S.net.ac||0),S.net.t.filter(t=>t.on).length+(S.net.at||0),S.level,S.comf,S.hours*35,S.indep,Math.round(S.cash),S.yl[S.yl.length-1].b,S.yl[S.yl.length-1].d,S.net.left,S.ah?S.ah.sh:0,S.gp?S.gp.g:0,S.yg?S.yg.sh:0,S.hu?S.hu.pu:'',S.hu?S.hu.tr:'',S.hu?S.hu.be:'',S.hu?S.hu.lo:'']);if(S.w%26===0)S.tl.push([S.w,meanT(S)]);
 if(S.people.length>=60&&!(S.hu&&S.hu.sl>.02&&S.hu.r()<S.hu.sl))decide(S);
 /* councils: each can settle one ordinary case every three weeks */
 if(S.w%3===0&&S.N>500){let q=R.local?Math.ceil(S.N/250):1;for(let i=S.flags.length-1;i>=0&&q;i--){const f=S.flags[i];if(f.done||f.esc||S.w-f.w<3)continue;settle(S,f,soft(f.cause)?'help':'council');S.handled++;q--}}
 if(S.w%4===0){S.op=Array(8).fill(0);let k=0;for(const f of S.flags)if(!f.done){S.op[f.d]+=2.4/S.N;k++}S.op=S.op.map(x=>Math.min(x,.12));S.wait=k;if(S.flags.length>300)S.flags=S.flags.filter((f,i)=>!f.done||(f.esc&&i<200))}}
function top10(S){const a=S.people.filter(p=>p.age>=18).map(p=>p.acc||1).sort((x,y)=>y-x),t=a.reduce((x,y)=>x+y,0);return a.slice(0,Math.ceil(a.length/10)).reduce((x,y)=>x+y,0)/t}
function maxAcc(S){const a=S.people.filter(p=>p.age>=18).map(p=>p.acc||1).sort((x,y)=>x-y);return a[a.length-1]/a[a.length>>1]}
function auto(S,wait){for(const f of S.flags)if(!f.done&&(f.esc||S.N<500)&&S.w-f.w>=wait)settle(S,f,soft(f.cause)?'help':'council')}




module.exports={linksOf,site,network,grab,young,panel,PRE,make,step,auto,top10,maxAcc,base0,raise,ISS,assign,OCC,SEC,meanT,BYS,netPop,netN,yearly,opening,newFund,able,HARD,hardW,newX,sizeUp,housing,EXT,price,RA,OFF,robots,ONE,atTop,homeN,dice,swap,locF,locTxt,resNet,resOf};