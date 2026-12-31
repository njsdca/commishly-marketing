// Commishly sample month. Everything here is invented and generated in the browser from a fixed seed.
// No customer, broker, price, rate or amount comes from a real company.
// Money is held in whole cents. Raw rows are built in each report's own format, then cleaned by the same rules for every row.
{
const $=s=>document.querySelector(s);
let seed=20260531;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pad=(n,w)=>String(n).padStart(w,'0');
const usd=(c,d)=>{const t='$'+(Math.abs(c)/100).toLocaleString('en-US',{minimumFractionDigits:d?2:0,maximumFractionDigits:d?2:0});return c<0?`(${t})`:t},num=n=>n.toLocaleString('en-US'),pct=n=>+(n*100).toFixed(2)+'%',esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

// name, units per case, price per case, then the code or name each report uses
const P=[
 ['Sea Salt 5 oz',12,3816,'LT-SS5-12','CRISPS SEA SLT 5OZ 12CT','000000101057','440101 - LOWTIDE SEASLT 5Z','LTS0101'],
 ['Chili Lime 5 oz',12,3816,'LT-CL5-12','CRISPS CHILI LIME 5OZ 12CT','000000101064','440102 - LOWTIDE CHLILIM 5Z','LTS0102'],
 ['Smoked Onion 5 oz',12,3816,'LT-SO5-12','CRISPS SMKD ONION 5OZ 12CT','000000101071','440103 - LOWTIDE SMKONIN 5Z','LTS0103'],
 ['Sea Salt 1 oz',36,3420,'LT-SS1-36','CRISPS SEA SLT 1OZ 36CT','000000101088','440111 - LOWTIDE SEASLT 1Z','LTS0111'],
 ['Chili Lime 1 oz',36,3420,'LT-CL1-36','CRISPS CHILI LIME 1OZ 36CT','000000101095','440112 - LOWTIDE CHLILIM 1Z','LTS0112'],
 ['Sea Salt 10 oz',8,4176,'LT-SS10-8','CRISPS SEA SLT FAMILY 10OZ 8CT','000000101101','440121 - LOWTIDE SEASLT 10Z','LTS0121'],
 ['Variety 12 pack',6,4590,'LT-VAR12-6','CRISPS VARIETY 12PK 6CT','000000101118','440131 - LOWTIDE VARIETY 12P','LTS0131'],
 ['Pickle 5 oz (new)',12,3936,'LT-PK5-12','NEW ITEM CRISPS DILL PCKL 5OZ','000000101125','440104 - LOWTIDE PICKLE 5Z','LTS0104']];
const productOf=new Map();P.forEach((p,i)=>p.slice(3).forEach(c=>productOf.set(c,i)));

// retailer, name in the report, locations, broker, trade rate, commission rate (null = covered by a retainer), low and high cases per row, share of items stocked
const A={erp:[['Orchard Market','Orchard Market Inc.',14,'Harbor Sales',.11,.0325,30,240,1],['Sundial Stores','Sundial Stores LLC',9,'Kestrel & Co',.16,.0225,40,300,.9],['Big Dipper Club','BIG DIPPER WHSL CLUB',6,'Redwing Partners',.08,.0175,150,620,.45],['Lantern Drug','Lantern Drug Co',8,'Copperline Sales',.18,.0275,20,130,.7],['Pantry Row','PANTRY ROW MKTS',7,'Saltgrass Sales',.12,.0325,20,170,.8],['Roundabout Outlets','Roundabout Outlets',4,'No broker',0,0,30,160,.4]],
 anchor:[['Mesa Market','MESA MKT',118,'Harbor Sales',.1,.04,1,9,.8],['Mesa Market Downtown','MESA MKT DT',9,'Palmera',.06,.045,2,9,.9],['Goldfinch Foods','GOLDFNCH FDS',96,'Northline',.09,.0375,1,8,.75],['Fernwood Co-op','FERNWOOD COOP',41,'Fieldnote Sales',.21,.0425,1,6,.7],['Copper Kettle Markets','CPR KETTLE',63,'Fieldnote Sales',.21,.0425,1,7,.6],['Millstone Foods','MILLSTONE',74,'Kestrel & Co',.16,.035,1,8,.65],['Saltbox Provisions','SALTBOX PROV',22,'Palmera',.06,.045,1,6,.7],['Independent stores','INDEP',210,'Fieldnote Sales',.21,.0425,1,3,.35]],
 tide:[['Cove Grocers','COVE GROC',132,'Northline',0,null,1,8,.75],['Greenhouse Grocer','GRNHSE GROCER',57,'Fieldnote Sales',.21,.0425,1,7,.7],['Tall Pine Markets','TALL PINE MKTS',88,'Saltgrass Sales',.12,.0325,1,8,.7],['Larder & Vine','LARDER+VINE',29,'Saltgrass Sales',.1,.0325,1,6,.6],['Paper Crane Market','PAPER CRANE',35,'Tandem Coast',.17,.0375,1,9,.75],['Bluff Street Foods','BLUFF ST FDS',46,'Tandem Coast',.17,.0375,1,7,.65]],
 ridge:[['Fastlane','FASTLANE - CORP',240,'Copperline Sales',.05,.0425,1,3,.3],['Pit Stop Provisions','PITSTOP PROV',160,'Copperline Sales',.05,.0425,1,3,.3],['Trailhead Fuel','TRAILHD FUEL',90,'Copperline Sales',.05,.0425,1,3,.35],['Gate & Go','GATE N GO',75,'Bright Pine Sales',.07,.0475,1,4,.35]],
 commons:[['Campus Kitchen','CAMPUS KTCHN',65,'Bright Pine Sales',.07,.0475,1,5,.4],['Corner Post Vending','CRNR POST VEND',80,'Bright Pine Sales',.07,.0475,1,6,.35],['Daybreak Cafes','DAYBREAK CAFE',40,'Bright Pine Sales',.07,.0475,1,4,.4]],
 basket:[['Basketful','Basketful',5,'Redwing Partners',.14,.0275,60,260,1]]};
const cities=['MARLOW','EASTVALE','PINE HOLLOW','ASH CREEK','NORTH QUAY','SAGE FLATS','WESTBROOK','HOLLIS','CORAL POINT','DUNMORE'];
const loose=s=>new Set(s==='ridge'||s==='commons'?[0,3,4,6]:s==='anchor'||s==='tide'?[0,1,2,3,4,5,7]:[0,1,2,3,4,5,6,7]);
// The six reports. raw() writes a row the way the report sends it; read() turns that row into customer name, store, item and sales.
const S={
 erp:{name:'Your ERP',kind:'Direct invoices',through:'Direct',cols:['Document','Customer','Ship to','Item','Qty','Amount'],total:'Amount',money:1,
  raw:(a,n,p,q,i)=>['INV'+(702110+i),a[1],`${a[1].split(' ')[0].toUpperCase()} DC ${pad(n,2)}`,P[p][3],q,q*P[p][2]],read:r=>[r[1],'DC '+r[2].slice(-2),r[3],r[5]]},
 anchor:{name:'Blue Anchor',kind:'Store sales in dollars',through:'Blue Anchor',cols:['Store','Description','Fill %','Shipped $'],total:'Shipped $',money:1,
  raw:(a,n,p,q)=>[`${a[1]} #${pad(n,4)} ${cities[n%10]}`,P[p][4],ri(88,100)+'%',Math.round(q*P[p][2]*1.04)],read:r=>{const m=r[0].match(/^(.+?) #(\d+)/);return[m[1],'Store '+ +m[2],r[1],r[3]]}},
 tide:{name:'Tidewell Foods',kind:'Cases only, no dollars',through:'Tidewell Foods',cols:['Chain / Store','State','UPC','Cases'],total:'Cases',money:0,
  raw:(a,n,p,q)=>[`${a[0]==='Tall Pine Markets'&&n>62?'TALLPINE BY COVE':a[1]} ${n} ${cities[n%10]}`,['OR','WA','ID','MT'][n%4],P[p][5],q],read:r=>{const m=r[0].match(/^(.+?) (\d+) /);return[m[1],'Store '+m[2],r[2],r[3]*P[productOf.get(r[2])][2],r[3]]}},
 ridge:{name:'Ridgeline Wholesale',kind:'Convenience stores',through:'Ridgeline Wholesale',cols:['Customer Group','Location','Item','Ext Cost'],total:'Ext Cost',money:1,
  raw:(a,n,p,q)=>[a[1],`${a[1].split(' ')[0]} ${pad(n,5)} - 0300${pad(n,4)}`,P[p][6],Math.round(q*P[p][2]*.97)],read:r=>[r[0],'Store '+ +r[1].match(/ (\d+) -/)[1],r[2],r[3]]},
 commons:{name:'Commons Supply',kind:'Campuses and vending',through:'Commons Supply',cols:['Cust ID','Customer Desc','Item ID','Qty Shp','Cost'],total:'Cost',money:1,
  raw:(a,n,p,q)=>[88100+n,`${a[1]} ${cities[n%10]} ${n}`,P[p][7],q,Math.round(q*P[p][2]*.98)],read:r=>{const m=r[1].match(/^(CAMPUS KTCHN|CRNR POST VEND|DAYBREAK CAFE) .* (\d+)$/);return[m[1],'Site '+m[2],r[2],r[4]]}},
 basket:{name:'Basketful',kind:'Online orders in units',through:'Direct',cols:['Week','SKU','Units','Order total'],total:'Order total',money:1,
  raw:(a,n,p,q)=>['2026-W'+(17+n),P[p][3],q*P[p][1],q*P[p][2]],read:r=>['Basketful','Week '+(+r[0].slice(-2)-17),r[1],r[3]]}};
const customerOf=new Map([['TALLPINE BY COVE',A.tide[2]]]);Object.values(A).flat().forEach(a=>customerOf.set(a[1],a));

const L=[],rep=[];let inv=0;
for(const k in S){const s=S[k],rows=[],items=loose(k);
 for(const a of A[k])for(let n=1;n<=a[2];n++)for(let p=0;p<8;p++){if(!items.has(p)||rnd()>a[8])continue;let q=ri(a[6],a[7]);if(k!=='erp'&&k!=='basket'&&rnd()<.012)q=-1;rows.push(s.raw(a,n,p,q,inv++))}
 const ti=s.cols.indexOf(s.total),before=rows.reduce((t,r)=>t+r[ti],0);let after=0;const first=L.length;
 for(const r of rows){const[c,store,item,gross,cases]=s.read(r),a=customerOf.get(c);if(!a||!productOf.has(item))throw Error('Unmapped row '+r);after+=s.money?gross:cases;
  L.push({s:k,t:s.through,r:a[0],b:a[3],tr:a[4],cr:a[5],st:store,p:productOf.get(item),g:gross,raw:c,net:0,c:0})}
 rep.push({k,rows,before,after,first,sales:L.slice(first).reduce((t,l)=>t+l.g,0)})}
// Round once per retailer and share the cents down to product, then to each sale, so every level adds up exactly.
const share=(total,parts)=>{const o=parts.map(Math.floor),left=total-o.reduce((a,b)=>a+b,0);parts.map((x,i)=>[x-o[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,left).forEach(x=>o[x[1]]++);return o},sum=(x,f)=>x.reduce((t,y)=>t+f(y),0),by=(x,f)=>{const m=new Map();x.forEach(y=>{const k=f(y);m.has(k)?m.get(k).push(y):m.set(k,[y])});return m};
const C=[...by(L,l=>l.s+l.r).values()].map((ls,i)=>{const{s,t,r,b,tr,cr}=ls[0],g=sum(ls,l=>l.g),net=Math.round(g*(1-tr)),c=cr?Math.round(net*cr):0,ps=[...by(ls,l=>l.p).values()];
 const n1=share(net,ps.map(x=>sum(x,l=>l.g)*(1-tr))),c1=share(c,ps.map(x=>sum(x,l=>l.g)*(1-tr)*(cr||0)));
 ps.forEach((x,j)=>{const n=share(n1[j],x.map(l=>l.g*(1-tr))),d=share(c1[j],x.map(l=>l.g*(1-tr)*(cr||0)));x.forEach((l,h)=>{l.net=n[h];l.c=d[h]})});
 const f=.86+((i*37)%29)/100,old=r==='Goldfinch Foods'?.0425:cr;return{s,t,r,b,tr,cr,g,net,c,ls,ap:cr?Math.round(net*f*old):0}});
const earned=b=>sum(C.filter(c=>c.b===b),c=>c.c),aprEarned=b=>sum(C.filter(c=>c.b===b),c=>c.ap),MIN=250000;
const O=[{b:'Northline',n:'Monthly retainer, covers Cove Grocers',r:'Cove Grocers',t:'Tidewell Foods',c:420000,ap:420000},{b:'Harbor Sales',n:'April demo billed twice, taken back',r:'Orchard Market',t:'Direct',c:-86500,ap:0},{b:'Fieldnote Sales',n:'Shelf resets at Fernwood Co-op',r:'Fernwood Co-op',t:'Blue Anchor',c:64000,ap:0}];
if(earned('Palmera')<MIN)O.push({b:'Palmera',n:'Added to reach the $2,500 minimum',c:MIN-earned('Palmera'),ap:Math.max(0,MIN-aprEarned('Palmera'))});
const B=[...new Set(C.map(c=>c.b))].filter(b=>b!=='No broker'),owed=b=>earned(b)+sum(O.filter(o=>o.b===b),o=>o.c),total=sum(L,l=>l.c)+sum(O,o=>o.c);
const cell=r=>C.find(c=>c.r===r),gf=cell('Goldfinch Foods'),dt=cell('Mesa Market Downtown');
const F=[
 {t:'A new rate started',d:'Goldfinch Foods moved from 4.25% to 3.75% on May 1. The agreement has a new line, so May uses the new rate and April stays as it was.',e:Math.round(gf.net*.0425)-gf.c,u:'less commission owed',f:l=>l.r==='Goldfinch Foods'},
 {t:'A chain changed its name',d:'Some Tall Pine stores now arrive as “TALLPINE BY COVE”. The new name now points to the same retailer and broker.',f:l=>l.raw==='TALLPINE BY COVE',u:'commission that would have been missed'},
 {t:'One group of stores has a different broker',d:'Mesa Market’s downtown stores belong to Palmera. Harbor Sales has the rest of the chain.',e:dt.c,u:'kept off the wrong statement',f:l=>l.r==='Mesa Market Downtown'},
 {t:'A new item had no price',d:'Tidewell Foods reports cases, not dollars. The new Pickle bags needed a case price of $39.36 before they could count as sales.',f:l=>l.s==='tide'&&l.p===7,v:'g',u:'in sales that would have been zero'}];
F.forEach(f=>{f.n=L.filter(f.f).length;f.e??=sum(L.filter(f.f),l=>l[f.v||'c'])});

// ---- Translation tables: what the calculation looks things up in. Used by the same rows above.
const START={'Big Dipper Club':'Mar 1, 2026','Tall Pine Markets':'Feb 1, 2026','Mesa Market Downtown':'Oct 1, 2025','Fastlane':'Sep 1, 2025','Basketful':'Jul 1, 2025'},JAN='Jan 1, 2026';
const NAMES=[...by(L,l=>l.s+'|'+l.raw).values()].map(x=>({s:x[0].s,raw:x[0].raw,r:x[0].r,b:x[0].b,n:x.length,isNew:x[0].raw==='TALLPINE BY COVE'}));
const PRICES=P.flatMap((p,i)=>i===5?[{p:5,c:4080,a:'Jan 1, 2025',z:'Dec 31, 2025'},{p:5,c:p[2],a:JAN}]:[{p:i,c:p[2],a:i===7?'May 1, 2026':JAN,isNew:i===7}]);
const TERMS=[...by(C.filter(c=>c.b!=='No broker'),c=>c.b+c.tr+c.cr).values()].flatMap(x=>{const c=x[0],o=O.find(o=>o.b===c.b&&o.n.includes('minimum')),t={b:c.b,rs:x.map(y=>y.r),tr:c.tr,cr:c.cr,a:START[c.r]||JAN,extra:c.cr===null?'$4,200 retainer':o?'$2,500 minimum':''};return c.r==='Goldfinch Foods'?[{...t,cr:.0425,z:'Apr 30, 2026'},{...t,a:'May 1, 2026',isNew:true}]:[t]}).sort((a,b)=>a.b.localeCompare(b.b));
// Rows a visitor can follow through the tables
const FOLLOW=[['tide',r=>r[0].startsWith('TALLPINE')&&r[2]===P[7][5]&&r[3]>2],['anchor',r=>r[0].startsWith('MESA MKT DT')],['anchor',r=>r[0].startsWith('GOLDFNCH')&&r[3]>9000],['ridge',r=>r[0].startsWith('PITSTOP')&&r[3]>5000],['erp',r=>r[1].startsWith('Lantern')]].map(([k,f])=>{const R=rep.find(r=>r.k===k),i=R.rows.findIndex(f);return{raw:R.rows[i],l:L[R.first+i]}});

// ---- Screens
const levels={Broker:'b',Retailer:'r','Direct customer':'t',Product:'p'};
let tbl=0,fol=0,allNames=false,tab=0,src='tide',level='Broker',who='Harbor Sales',all=false,q={b:'',s:'',x:'',f:-1},page=0,amount={};
const small=matchMedia('(max-width:720px)'),opts=(list,cur,first)=>(first?`<option value="">${first}</option>`:'')+list.map(x=>`<option${x===cur?' selected':''}>${esc(x)}</option>`).join('');
const brokerSelect=()=>`<label class="pick">Broker<select data-set="who">${opts(B,who)}</select></label>`;
const cellText=(v,c,s)=>typeof v==='number'?(c===s.total&&s.money||c==='Amount'?usd(v,1):num(v)):esc(v);
const levelRows=()=>{const k=levels[level],m=new Map(),add=(n,g,a,c)=>{const x=m.get(n)||[n,0,0,0];x[1]+=g;x[2]+=a;x[3]+=c;m.set(n,x)};
 if(k==='p'){C.forEach(c=>{const ps=[...by(c.ls,l=>l.p).entries()],a=share(c.ap,ps.map(([,x])=>c.c?c.ap*sum(x,l=>l.g)/c.g:0));ps.forEach(([p,x],i)=>add(P[p][0],sum(x,l=>l.g),a[i],sum(x,l=>l.c)))});O.forEach(o=>add('Not tied to one product',0,o.ap,o.c))}
 else{C.forEach(c=>add(k==='t'&&c.t==='Direct'?c.r:c[k],c.g,c.ap,c.c));O.forEach(o=>add(k==='b'?o.b:k==='r'?o.r||'Not tied to one retailer':o.t==='Direct'?o.r:o.t||'Not tied to one customer',0,o.ap,o.c))}
 return[...m.values()].sort((a,b)=>b[3]-a[3])};
const V=[
()=>{const s=S[src],R=rep.find(r=>r.k===src),pick=[0,.31,.57,.83].map(f=>Math.floor(f*R.rows.length));if(src==='tide'){pick[0]=R.rows.findIndex(r=>r[0].startsWith('GRNHSE'));pick[1]=R.rows.findIndex(r=>r[0].startsWith('TALLPINE'));pick[2]=R.rows.findIndex(r=>r[2]===P[7][5])}
 if(small.matches)pick.length=2;return`<div class="top"><h3>Six reports, ${num(L.length)} rows</h3></div><table class="stack"><thead><tr><th>Report</th><th class="wide">What it sends</th><th class="r">Rows</th><th class="r wide">Report total</th><th class="r wide">After cleaning</th><th class="r">Difference</th></tr></thead><tbody>${rep.map(r=>{const m=S[r.k].money,f=n=>m?usd(n):num(n)+' cases';return`<tr${r.k===src?' class="on"':''}><td><button type="button" class="link" data-src="${r.k}" aria-pressed="${r.k===src}">${S[r.k].name}</button></td><td class="wide">${S[r.k].kind}</td><td class="r">${num(r.rows.length)}</td><td class="r wide">${f(r.before)}</td><td class="r wide">${f(r.after)}</td><td class="r">${m?usd(r.after-r.before):num(r.after-r.before)}</td></tr>`}).join('')}</tbody></table>
 <h4>${s.name}, as it arrives</h4><div class="wrap raw"><table><thead><tr>${s.cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${pick.map(i=>`<tr>${R.rows[i].map((v,j)=>`<td>${cellText(v,s.cols[j],s)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <h4>The same rows, cleaned</h4>${lineTable(pick.map(i=>L[R.first+i]))}`},
()=>{const{raw,l}=FOLLOW[fol],s=S[l.s],p=P[l.p],code=s.read(raw)[2],cases=l.s==='tide',flag=x=>x?'<span class="new">New</span>':'',on=x=>x?' class="on"':'',cut=(x,few,many)=>allNames?x:x.slice(0,small.matches?few:many),more=(x,few,many,w)=>x.length>(small.matches?few:many)?`<button type="button" class="link more" data-names="1">${allNames?'Show fewer':`Show all ${x.length} ${w}`}</button>`:'';
 const steps=[['Names',l.raw,l.r],['Products',code,p[0]],['Prices',cases?`${raw[3]} cases`:'Sent in dollars',cases?`${usd(l.g,1)} at ${usd(p[2],1)}`:usd(l.g,1)],['Broker terms',l.b,`${pct(l.tr)} trade, ${pct(l.cr)} rate`]];
 const names=[...NAMES].sort((a,b)=>(b.raw===l.raw&&b.s===l.s)-(a.raw===l.raw&&a.s===l.s)),rank=x=>x.rs.includes(l.r)?x.z?1:0:x.z||x.isNew?2:x.extra?3:4,terms=[...TERMS].sort((a,b)=>rank(a)-rank(b)),used=PRICES.filter(x=>cases&&x.p===l.p&&!x.z),prices=[...PRICES].sort((a,b)=>used.includes(b)-used.includes(a));
 const T=[()=>`<p>Every spelling points to one retailer. A name nobody has seen waits until someone matches it.</p><table class="stack"><thead><tr><th>Report</th><th>Name in the report</th><th>Becomes</th><th>Broker</th><th class="r">May sales</th></tr></thead><tbody>${cut(names,4,8).map((x,i)=>`<tr${on(!i)}><td>${S[x.s].name}</td><td><span class="code">${esc(x.raw)}</span></td><td><span>${esc(x.r)}${flag(x.isNew)}</span></td><td>${esc(x.b)}</td><td class="r">${num(x.n)}</td></tr>`).join('')}</tbody></table>${more(names,4,8,'names')}`,
 ()=>`<p>Each system has its own code for the same bag. They all lead to one product.</p><table class="stack codes"><thead><tr><th>Product</th><th>Your ERP</th><th>Blue Anchor</th><th>Tidewell Foods</th><th>Ridgeline Wholesale</th><th>Commons Supply</th></tr></thead><tbody>${cut(P.map((x,i)=>[x,i]).sort((a,b)=>(b[1]===l.p)-(a[1]===l.p)),3,8).map(([x,i])=>`<tr${on(i===l.p)}><td><b>${x[0]}</b></td>${x.slice(3).map(c=>`<td><span class="code${c===code?' hit':''}">${esc(c)}</span></td>`).join('')}</tr>`).join('')}</tbody></table>${more(P,3,8,'products')}`,
 ()=>`<p>${cases?'Tidewell Foods sends cases, so the price list turns them into dollars.':`${s.name} already sends dollars, so this row skips the price list. It’s here for reports that only send cases.`} Old prices stay on file.</p><table class="stack"><thead><tr><th>Product</th><th class="r">Units per case</th><th class="r">Case price</th><th>Starts</th><th>Ends</th></tr></thead><tbody>${cut(prices,4,9).map(x=>`<tr${on(used.includes(x))}><td><span>${P[x.p][0].replace(' (new)','')}${flag(x.isNew)}</span></td><td class="r">${P[x.p][1]}</td><td class="r">${usd(x.c,1)}</td><td class="date">${x.a}</td><td class="date">${x.z||''}</td></tr>`).join('')}</tbody></table>${more(prices,4,9,'prices')}`,
 ()=>`<p>Every agreement has a start date. A new rate gets its own line, so past months keep the old one.</p><table class="stack"><thead><tr><th>Broker</th><th>Covers</th><th class="r">Trade rate</th><th class="r">Commission rate</th><th>Also</th><th>Starts</th><th>Ends</th></tr></thead><tbody>${cut(terms,4,8).map(x=>`<tr${on(x.rs.includes(l.r)&&!x.z)}><td>${esc(x.b)}</td><td><span>${esc(x.rs.join(', '))}${flag(x.isNew)}</span></td><td class="r">${x.cr===null?'':pct(x.tr)}</td><td class="r">${x.cr===null?'None':pct(x.cr)}</td><td>${x.extra}</td><td class="date">${x.a}</td><td class="date">${x.z||''}</td></tr>`).join('')}</tbody></table>${more(terms,4,8,'agreement lines')}`];
 return`<div class="top"><h3>Follow one row through the tables</h3><div class="seg"><button type="button" data-follow="1">Try another row</button></div></div>
 <div class="wrap raw"><p class="rawrow"><b>${s.name}</b>${raw.map((v,j)=>`<span>${cellText(v,s.cols[j],s)}</span>`).join('')}</p></div>
 <div class="steps4" role="group" aria-label="Translation tables">${steps.map((x,i)=>`<button type="button" data-tbl="${i}" aria-pressed="${i===tbl}"><b>${i+1}. ${x[0]}</b><span class="code">${esc(x[1])}</span><strong>${esc(x[2])}</strong></button>`).join('')}</div>
 <p class="owed">${esc(l.b)} is owed <b class="num">${usd(l.c,1)}</b> on this sale: ${usd(l.net,1)} net × ${pct(l.cr)}.</p><div class="tblv">${T[tbl]()}</div>`},
()=>`<div class="top"><h3>What changed in May</h3></div><ul class="chg">${F.map((f,i)=>`<li><div><b>${f.t}</b><p>${f.d}</p><button type="button" class="link" data-flag="${i}">See the ${num(f.n)} sales</button></div><div><span class="num">${usd(f.e)}</span>${f.u}</div></li>`).join('')}</ul>`,
()=>`<div class="top"><h3>Sales lines</h3></div><div class="filt"><label class="pick">Broker<select data-q="b">${opts([...B,'No broker'],q.b,'All brokers')}</select></label><label class="pick">Report<select data-q="s"><option value="">All reports</option>${Object.keys(S).map(k=>`<option value="${k}"${k===q.s?' selected':''}>${S[k].name}</option>`).join('')}</select></label><label class="pick">Search<input id="find" value="${esc(q.x)}" placeholder="Retailer, store or product" autocomplete="off"></label></div><div id="lines" aria-live="polite"></div>`,
()=>{const r=levelRows(),show=all||r.length<13?r:r.slice(0,10),T=i=>sum(r,x=>x[i]);return`<div class="top"><h3>Accrual by ${level.toLowerCase()}</h3><div class="seg" role="group" aria-label="Book it by">${Object.keys(levels).map(x=>`<button type="button" data-level="${x}" aria-pressed="${x===level}">${x}</button>`).join('')}</div></div><table><thead><tr><th>${level}</th><th class="r wide">Gross sales</th><th class="r wide">April</th><th class="r">May accrual</th><th class="r wide">Change</th></tr></thead><tbody>${show.map(x=>`<tr><td>${level==='Broker'&&x[0]!=='No broker'?`<button type="button" class="link" data-open="${esc(x[0])}">${esc(x[0])}</button>`:esc(x[0])}</td><td class="r wide">${x[1]?usd(x[1]):''}</td><td class="r wide">${usd(x[2],1)}</td><td class="r">${usd(x[3],1)}</td><td class="r wide">${usd(x[3]-x[2],1)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td class="r wide">${usd(T(1))}</td><td class="r wide">${usd(T(2),1)}</td><td class="r">${usd(T(3),1)}</td><td class="r wide">${usd(T(3)-T(2),1)}</td></tr></tfoot></table>${r.length>12?`<button type="button" class="link more" data-all="1">${all?'Show the top 10':`Show all ${r.length}`}</button>`:''}`},
()=>{const cs=C.filter(c=>c.b===who),os=O.filter(o=>o.b===who);return`<div class="top"><h3>${esc(who)}, May statement</h3>${brokerSelect()}</div><table class="stack"><thead><tr><th>Sold through</th><th>Retailer</th><th class="r">Gross sales</th><th class="r">Trade rate</th><th class="r">Net sales</th><th class="r">Commission rate</th><th class="r">Commission owed</th></tr></thead><tbody>${cs.map(c=>`<tr><td>${c.t}</td><td>${esc(c.r)}</td><td class="r">${usd(c.g,1)}</td>${c.cr===null?'<td class="r"></td><td class="r"></td><td class="r"></td><td class="r">Retainer</td>':`<td class="r">${pct(c.tr)}</td><td class="r">${usd(c.net,1)}</td><td class="r">${pct(c.cr)}</td><td class="r">${usd(c.c,1)}</td>`}</tr>`).join('')}${os.map(o=>`<tr><td colspan="6" class="oth"><span>${esc(o.n)}</span></td><td class="r" data-l="Amount">${usd(o.c,1)}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="6">May total</td><td class="r">${usd(owed(who),1)}</td></tr></tfoot></table><button type="button" class="link more" data-behind="1">See the ${num(sum(cs,c=>c.ls.length))} sales behind this</button>`},
()=>`<div class="top"><h3>Check an invoice from ${esc(who)}</h3>${brokerSelect()}</div><p>The May statement for ${esc(who)} says <span class="num">${usd(owed(who),1)}</span>. Type the amount on the invoice.</p><form id="check" novalidate><label for="amount">Invoice amount in USD<input id="amount" inputmode="decimal" autocomplete="off"></label><button class="btn v">Check amount</button></form><output id="out" for="amount" aria-live="polite"></output>`];
function lineTable(x){return`<table class="stack lines"><thead><tr><th>Sold through</th><th>Retailer</th><th>Broker</th><th class="r">Gross sales</th><th class="r">Trade rate</th><th class="r">Net sales</th><th class="r">Comm. rate</th><th class="r">Comm. owed</th></tr></thead><tbody>${x.map(l=>`<tr><td>${l.t}</td><td><span>${esc(l.r)}<small>${l.st}, ${P[l.p][0]}</small></span></td><td>${esc(l.b)}</td><td class="r">${usd(l.g,1)}</td><td class="r">${l.cr?pct(l.tr):''}</td><td class="r">${l.cr?usd(l.net,1):''}</td><td class="r">${l.cr?pct(l.cr):l.cr===null?'Retainer':'None'}</td><td class="r">${l.cr?usd(l.c,1):'$0.00'}</td></tr>`).join('')}</tbody></table>`}
function hits(){const x=q.x.trim().toLowerCase();return L.filter(l=>(!q.b||l.b===q.b)&&(!q.s||l.s===q.s)&&(q.f<0||F[q.f].f(l))&&(!x||`${l.r} ${l.st} ${P[l.p][0]} ${l.t}`.toLowerCase().includes(x)))}
function drawLines(){const h=hits(),n=small.matches?3:8,last=Math.max(0,Math.ceil(h.length/n)-1);page=Math.min(page,last);
 $('#lines').innerHTML=`<p class="sum">${q.f>=0?`<button type="button" class="link" data-clear="1">Clear “${F[q.f].t}”</button>`:''}<span><b class="num">${num(h.length)}</b> sales</span><span><b class="num">${usd(sum(h,l=>l.g),1)}</b> gross</span><span><b class="num">${usd(sum(h,l=>l.c),1)}</b> commission</span></p>${h.length===L.length?`<p class="soft" style="margin:-6px 0 14px">Retainers, a minimum and other agreed items add ${usd(total-sum(L,l=>l.c),1)}, for a May accrual of ${usd(total,1)}.</p>`:''}${h.length?lineTable(h.slice(page*n,page*n+n)):'<p>No sales match. Try a shorter search.</p>'}<div class="pg"><button type="button" data-page="-1"${page?'':' disabled'}>Previous</button><span>Page ${num(page+1)} of ${num(last+1)}</span><button type="button" data-page="1"${page<last?'':' disabled'}>Next</button></div>`;label()}
const label=()=>document.querySelectorAll('.stack').forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);t.querySelectorAll('tbody td').forEach(c=>{if(!c.dataset.l&&c.colSpan===1)c.dataset.l=h[c.cellIndex]})});
function check(){const raw=$('#amount').value.replace(/[$,\s]/g,''),n=Number(raw),d=Math.round(n*100)-owed(who),o=$('#out');let icon='review',a,b;
 if(!raw||!Number.isFinite(n)){a='Enter an amount';b='Use numbers only, such as 3800.00.'}else if(!d){icon='matched';a='Matches';b='The invoice equals the statement. Your team still approves the payment.'}
 else{a='Review amount';const min=O.some(o=>o.b===who&&o.n.includes('minimum')),cs=min?[]:C.filter(c=>c.b===who&&c.cr),g=cs.find(c=>c.tr&&Math.round(c.g*c.cr)-c.c===d),m=cs.find(c=>-c.c===d);b=`The invoice is ${usd(Math.abs(d),1)} ${d>0?'above':'below'} the statement. `+(min&&d===earned(who)?'That is the commission billed on top of the minimum, which already includes it.':g?`That is exactly what you get if ${esc(g.r)} is billed on gross sales, without the ${pct(g.tr)} trade rate.`:m?`That equals the commission on ${esc(m.r)}, so it may be missing from the invoice.`:`Check the sales with ${esc(who)} before you pay.`)}
 o.innerHTML=`<img src="img/${icon}.svg" alt=""><span><b>${a}</b>${b}</span>`}
const tabs=[...document.querySelectorAll('[role=tab]')];
function draw(){tabs.forEach((t,i)=>{t.setAttribute('aria-selected',i===tab);t.tabIndex=i===tab?0:-1});const t=tabs[tab],p=t.parentNode;p.scrollLeft=t.offsetLeft-p.offsetLeft-20;$('#view').setAttribute('aria-labelledby',t.id);$('#view').innerHTML=V[tab]();label();
 if(tab===3)drawLines();
 if(tab===6){const f=$('#amount'),g=C.find(c=>c.b===who&&c.cr&&c.tr);f.value=amount[who]??((owed(who)+(O.some(o=>o.b===who&&o.n.includes('minimum'))?earned(who):Math.round(g.g*g.cr)-g.c))/100).toFixed(2);f.oninput=()=>{amount[who]=f.value;$('#out').textContent=''};$('#check').onsubmit=e=>{e.preventDefault();check()};check()}}
const go=i=>{tab=i;draw();tabs[i].focus({preventScroll:true});$('.demo').scrollIntoView({block:'start'})};
tabs.forEach((t,i)=>{t.onclick=()=>{tab=i;draw()};t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();tab=(tab+d+tabs.length)%tabs.length;draw();tabs[tab].focus()}}});
$('#view').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tbl){tbl=+d.tbl;allNames=false;draw();$(`[data-tbl="${tbl}"]`).focus({preventScroll:true})}
 else if(d.follow){fol=(fol+1)%FOLLOW.length;draw();$('[data-follow]').focus({preventScroll:true})}
 else if(d.names){allNames=!allNames;draw();$('[data-names]').focus({preventScroll:true})}
 else if(d.src){src=d.src;draw();$(`[data-src="${src}"]`).focus({preventScroll:true})}
 else if(d.level){level=d.level;all=false;draw();$(`[data-level="${level}"]`).focus({preventScroll:true})}
 else if(d.all){all=!all;draw();$('[data-all]').focus({preventScroll:true})}
 else if(d.open){who=d.open;go(5)}
 else if(d.behind){q={b:who,s:'',x:'',f:-1};page=0;go(3)}
 else if(d.flag){q={b:'',s:'',x:'',f:+d.flag};page=0;go(3)}
 else if(d.clear){q.f=-1;page=0;drawLines();$('#find').focus({preventScroll:true})}
 else if(d.page){page+=+d.page;drawLines();($(`[data-page="${d.page}"]:not(:disabled)`)||$('[data-page]:not(:disabled)')).focus({preventScroll:true})}});
$('#view').addEventListener('change',e=>{const d=e.target.dataset;if(d.set){who=e.target.value;draw();$('[data-set]').focus({preventScroll:true})}else if(d.q){q[d.q]=e.target.value;page=0;drawLines()}});
$('#view').addEventListener('input',e=>{if(e.target.id==='find'){q.x=e.target.value;page=0;drawLines()}});
small.addEventListener('change',()=>{if(tab<2)draw();if(tab===3)drawLines()});
document.querySelectorAll('[data-count]').forEach(x=>x.textContent=num(L.length));
window.sample={FOLLOW,TERMS,NAMES,PRICES,L,C,O,B,P,rep,F,owed,total,levelRows:l=>{const k=level;level=l;const r=levelRows();level=k;return r}};
draw();
}
