// The wink: two homepage animations by the Commishly design team, fitted to the site.
// Edit names, rows, agreements and speeds in MOTION. Money is in cents; rates are in basis points, so 425 means 4.25%.
// Leave a source's logo empty unless its owner has given permission.
const MOTION={
sources:{
  seconds: 19.6,
  sources: [
    {name:"UNFI",logo:""}, {name:"KeHE",logo:""}, {name:"Vistar",logo:""},
    {name:"McLane",logo:""}, {name:"Walmart",logo:""}, {name:"Target",logo:""},
    {name:"SPINS",logo:""}, {name:"Nielsen",logo:""}, {name:"Crisp",logo:""},
    {name:"Power BI",logo:""}, {name:"Your ERP",logo:""}
  ],
  rows: [
    {raw:"MESA MKT #0114 / 5OZ SEA SLT 12CT / 12 cases", store:"Mesa Market", item:"Sea Salt 5 oz", cents:45792},
    {raw:"000000101064 / 8 CS / OR", store:"Cove Grocers", item:"Chili Lime 5 oz", cents:30528},
    {raw:"TALLPINE BY COVE 63 / $152.64", store:"Tall Pine Markets", item:"Sea Salt 5 oz", cents:15264},
    {raw:"LT-VAR12-6 / 60 units", store:"Basketful", item:"Variety 12 pack", cents:45900}
  ]
},
brokers:{
  seconds: 19.8,
  sale: 5000000,
  agreements: [
    {name:"Harbor Sales",trade:1000,commission:400},
    {name:"Fieldnote Sales",trade:2100,commission:425},
    {name:"Palmera",trade:600,commission:450,minimum:250000},
    {name:"Northline",retainer:420000},
    {name:"Kestrel & Co",trade:1600,commission:350},
    {name:"Kestrel & Co",trade:1600,commission:325,changed:true}
  ]
}
};
{
"use strict";
function sources(root,CONTENT){
root.innerHTML=`<style>
*{box-sizing:border-box}
[hidden]{display:none!important}
:host{display:block;--ink:#17151C;--violet:#5029CC;--lime:#DBFC54;--lav:#B7A3FF;--mist:#F4F2FF;--line:#D9D6E4;--sub:#514F59;--mono:"IBM Plex Mono",monospace;color:var(--ink);background:var(--mist);font:500 16px/1.35 "Space Grotesk",Arial,sans-serif}
h3,h2,h3,figure,p{margin:0}
[hidden]{display:none!important}
figure{container-type:inline-size}
header,footer,.controls,button{display:flex;align-items:center}
header{justify-content:space-between;gap:16px;padding:0 0 20px}
.sub{margin-top:6px;font-size:16px;line-height:24px;color:var(--sub)}
h3{font-size:clamp(24px,2.6cqw,32px);font-weight:700;line-height:1.1;letter-spacing:-.05em}
footer{padding:14px 0 0;font-size:14px;color:var(--sub)}
.controls{gap:8px}
button,input{cursor:pointer}
button{border-radius:7px;justify-content:center;background:white;border:1px solid var(--line);height:44px;width:44px;color:var(--ink);font:650 15px "Space Grotesk",Arial,sans-serif;gap:7px}
button:hover{border-color:var(--violet);color:var(--violet)}
button:focus-visible,input:focus-visible{outline:3px solid var(--violet);outline-offset:3px}
#toggle{width:100px}
input{width:130px;height:34px;appearance:none;background:none;accent-color:var(--violet);margin:0 12px 0 0}
input::-webkit-slider-runnable-track{height:5px;border-radius:4px;background:var(--line)}
input::-webkit-slider-thumb{appearance:none;height:15px;width:15px;margin-top:-5px;border-radius:50%;background:var(--violet)}
input::-moz-range-track{height:5px;border-radius:4px;background:var(--line)}
input::-moz-range-thumb{height:15px;width:15px;border:0;border-radius:50%;background:var(--violet)}
button svg{width:17px;height:17px}
svg,img{display:block}
.amt,.cash,.mono,.money,.counter,.scrap{font:500 16px/1.3 var(--mono);letter-spacing:-.025em;font-variant-numeric:tabular-nums}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.scene{isolation:isolate;position:relative;overflow:hidden;background:var(--violet);color:white;border-radius:16px}
.hub svg{width:100%;height:100%;overflow:visible}.piece{transform-box:fill-box;transform-origin:center}
@container (max-width:810px){input{width:85px}}
@container (max-width:720px){
 header{align-items:flex-start;gap:14px;flex-direction:column;padding:0 0 14px}
 h3{font-size:26px}
 .controls{width:100%}input{min-width:45px;width:0;flex:auto}
 footer{padding:12px 0 0}
 .scene{border-radius:12px}
}
@container (max-width:339px){h3{font-size:23px}}
.scene{--rows:4;height:calc(387px + var(--rows)*44px);background:var(--mist);color:var(--ink)}
.field{background:var(--violet);height:305px;position:relative;z-index:auto}
.tile{position:absolute;left:0;top:0;white-space:nowrap;background:var(--mist);line-height:1;font-weight:600;display:flex;align-items:center;justify-content:center;height:39px;padding:0 14px;border-radius:6px;letter-spacing:-.02em;will-change:transform;z-index:3}
.tile img{max-width:74px;max-height:23px}
.tile.up{background:var(--lime);box-shadow:0 3px 0 var(--ink)}
.hub{position:absolute;z-index:5}
.scrap{top:0;left:0;position:absolute;z-index:4;display:flex;flex-direction:column;white-space:nowrap;font-size:15px;font-weight:600;line-height:1.37;background:var(--lime);padding:12px 18px;border-radius:6px;box-shadow:4px 4px 0 var(--ink);will-change:transform}
.scrap i{font-style:normal}
.parcel{position:absolute;height:24px;width:35px;z-index:2;top:0;left:0;opacity:0;border-radius:4px;background:var(--lime)}
.parcel:before,.parcel:after{content:"";position:absolute;background:var(--ink);left:6px;right:6px;height:2px;top:6px}.parcel:after{top:14px;right:12px}
.paper{position:relative;display:grid;grid-template-columns:32% 1fr;gap:4%;align-items:center;padding:22px 5%;background:var(--mist);z-index:6}
.summary{align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:18px 0}
h2{font-size:clamp(26px,3.28cqw,40px);line-height:1.12;letter-spacing:-.05em}
.counter{display:block;color:var(--violet);margin-top:6px}
.footTotal{position:relative;display:flex;flex-direction:column;gap:3px;font-size:17px;letter-spacing:-.03em}
.cash,.ghost{font-weight:600;letter-spacing:-.05em;color:var(--violet);font-size:clamp(28px,4.2cqw,48px);line-height:1.22}
.ghost{position:absolute;bottom:0;left:0;color:var(--ink)}
.ledgerRow{display:grid;align-items:center;grid-template-columns:1.1fr 1fr .72fr;column-gap:7px;height:44px;position:relative;border-bottom:1px solid var(--line);font-size:clamp(15px,1.48cqw,18px);letter-spacing:-.02em}
.ledgerRow>*{min-width:0}.ledgerRow>:last-child{text-align:right;white-space:nowrap}
.ledgerRow.head{font-size:15px;height:38px;font-weight:650;color:var(--sub);border-color:var(--ink);letter-spacing:0}
.ledgerRow .under{position:absolute;inset:0 -5px;background:var(--lime);z-index:-1;border-radius:3px}
@container (max-width:992px){.tile{padding:0 10px;height:34px;font-size:14px}.ledgerRow{line-height:1.17}.ledgerRow .amt{font-size:14px}}
@container (max-width:720px){
 .scene{height:calc(448px + var(--rows)*42px)}
 .field{height:304px}
 .tile{padding:0 9px;height:31px;font-size:14px;letter-spacing:-.025em}
 .tile img{max-width:58px;max-height:19px}
 .scrap{font-size:14px;letter-spacing:-.04em;padding:8px 10px;line-height:1.2}
 .paper{display:flex;align-items:stretch;gap:0;flex-direction:column;padding:16px 15px 14px}
 .summary{display:contents}.sourceHead,.footTotal{display:flex;justify-content:space-between;align-items:center;flex-direction:row}
 h2{font-size:22px}.counter{margin:0;font-size:14px}
 .ledgerRow{font-size:14px;height:42px;line-height:1.18;grid-template-columns:1.1fr 1fr 76px;letter-spacing:-.025em;column-gap:6px}
 .ledgerRow .amt{letter-spacing:-.045em}
 .ledgerRow.head{font-size:14px;height:36px}
 .footTotal{height:55px;order:3;border-top:1px solid var(--ink)}
 .cash,.ghost{font-size:25px}.ghost{bottom:auto;left:auto;right:0}
}
@container (max-width:333px){.tile{padding:0 4px}.scrap{padding:7px 6px}.paper{padding-inline:10px}.ledgerRow{grid-template-columns:1.1fr 1fr 65px}}
.still .tile,.still .scrap{will-change:auto}
</style>
 <figure aria-labelledby="heading">
  <header>
   <div><h3 id="heading">Data lives in many places</h3><p class="sub">Different names, units, sales prices and levels of detail.</p></div>
   <div class="controls">
    <input type="range" min="0" step="1" value="0" id="scrub" aria-label="Animation position">
    <button type="button" id="restart" aria-label="Replay from the start" title="Replay"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" aria-hidden="true"><path d="M3 8a7.3 7.3 0 1 1 .8 6M3 2v6h6"/></svg></button>
    <button type="button" id="toggle" aria-controls="art">Pause</button>
   </div>
  </header>
  <div id="art" role="img" aria-labelledby="heading" aria-describedby="description"><div class="scene" aria-hidden="true"></div></div>
  <p class="sr" id="description"></p>
  <figcaption><footer>Systems named are examples of where sales data comes from, not partners.</footer></figcaption>
 </figure>
`;
const spec=CONTENT, $=s=>root.querySelector(s), $$=s=>Array.from(root.querySelectorAll(s));
const money=(cents,n=2)=>(cents/100).toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:n,maximumFractionDigits:n});
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x),seg=(x,a,b)=>ease(clamp((x-a)/(b-a))),mix=(a,b,k)=>a+(b-a)*k;
const fmt=i=>String(i).padStart(2,'0');
const symbol="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" role=\"img\" aria-label=\"Commishly\"><title>Commishly</title><path class=\"piece\" data-part=\"left\" fill=\"#FFFFFF\" d=\"M48 0V48H0A48 48 0 0 1 48 0Z\"/><path class=\"piece\" data-part=\"right\" fill=\"#FFFFFF\" d=\"M52 0A48 48 0 0 1 99 38H52Z\"/><path class=\"piece\" data-part=\"base\" fill=\"#FFFFFF\" d=\"M0 53H30C33 72 60 75 68 61H99C92 85 75 100 50 100C22 100 2 81 0 53Z\"/></svg>";
const pauseIcon='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="2.5" width="3.1" height="11" rx=".5"/><rect x="9.4" y="2.5" width="3.1" height="11" rx=".5"/></svg>';
const playIcon='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.2v11.6L14 8z"/></svg>';

const art=$('.scene'),toggle=$('#toggle'),scrub=$('#scrub');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const len=spec.seconds; scrub.max=Math.round(len*10);
const stage={reduced:reduced.matches,moment:0,cycle:0,playing:true,inView:false,frame:0,previous:0,tick:-1};
const set=(el,k,v)=>{if(el.style[k]!==v)el.style[k]=v};
const piecePose=(pieces,open,wink)=>{
 pieces[0].style.transform='translate('+(-28*open)+'%,'+(-23*open)+'%) rotate('+(-19*open)+'deg)';
 pieces[1].style.transform='translate('+(30*open)+'%,'+(-12*open+17*wink)+'%) rotate('+(23*open-16*wink)+'deg) scaleY('+(1-.79*wink)+')';
 pieces[2].style.transform='translate('+(-4*open)+'%,'+(31*open)+'%) rotate('+(-8*open)+'deg)';
};
function paint(){
 const t=stage.reduced?len:stage.moment;
 render(t,stage.reduced||t===len);
 const tick=Math.round(t*10);
 if(tick!==stage.tick){
   stage.tick=tick;scrub.value=tick;
   scrub.setAttribute('aria-valuetext',(tick/10).toFixed(1)+' seconds')
 }
}
function animate(now){
 if(stage.previous){
   stage.moment+=Math.min(.1,(now-stage.previous)/1000);
   if(stage.moment>=len){stage.moment-=len;stage.cycle++}
 }
 stage.previous=now;paint();stage.frame=requestAnimationFrame(animate)
}
function playback(){
 stage.reduced=reduced.matches;
 $('.controls').hidden=stage.reduced;
 art.classList.toggle('still',stage.reduced);
 const run=!stage.reduced&&stage.playing&&stage.inView&&!document.hidden;
 if(run&&!stage.frame){stage.previous=0;stage.frame=requestAnimationFrame(animate)}
 if(!run){cancelAnimationFrame(stage.frame);stage.frame=0;stage.previous=0}
 toggle.innerHTML=stage.playing?pauseIcon+'Pause':playIcon+'Play';
 paint()
}
function replay(){stage.moment=stage.cycle=0;stage.playing=true;playback()}
toggle.onclick=()=>{if(stage.moment>=len&&!stage.playing)return replay();stage.playing=!stage.playing;playback()};
$('#restart').onclick=replay;
scrub.oninput=()=>{stage.playing=false;stage.moment=Number(scrub.value)/10;playback()};
function start(){
 measure();playback();
 new ResizeObserver(measure).observe(art);
 document.fonts.ready.then(measure);
 new IntersectionObserver(([entry])=>{stage.inView=entry.isIntersecting;playback()}).observe(art);
 document.addEventListener('visibilitychange',playback);
 reduced.addEventListener('change',playback)
}

const beat=len*.835/spec.rows.length,intro=beat*.82;
const total=money(spec.rows.reduce((sum,r)=>sum+r.cents,0));
function tile(source){
  const box=document.createElement('span');box.className='tile';box.textContent=source.name;
  if(source.logo && !/^(?:[a-z]+:|\/\/|\\\\)/i.test(source.logo)){
    const img=new Image();img.alt=source.name;
    img.addEventListener('error',()=>{box.textContent=source.name;measure()});
    img.addEventListener('load',measure);box.replaceChildren(img);img.src=source.logo
  }
  return box
}
art.style.setProperty('--rows',spec.rows.length);
art.innerHTML='<div class="field"><div class="hub">'+symbol+'</div><div class="scrap"></div><div class="parcel"></div></div>'+
 '<div class="paper"><div class="summary"><div class="sourceHead"><h2>One sales table</h2><span class="counter"></span></div>'+
 '<div class="footTotal"><strong>Total sales</strong><span class="cash">'+total+'</span><span class="ghost mono">—</span></div></div>'+
 '<div class="ledger"><div class="ledgerRow head"><span>Retailer</span><span>Product</span><span>Sales</span></div>'+
 spec.rows.map(r=>'<div class="ledgerRow entry"><i class="under"></i><span>'+esc(r.store)+'</span><span>'+esc(r.item)+'</span><span class="amt">'+money(r.cents)+'</span></div>').join('')+'</div></div>';
for(const s of spec.sources)$('.field').appendChild(tile(s));
const rows=$$('.entry'),bits={tiles:$$('.tile'),rows,lines:rows.map(el=>Array.from(el.children).slice(1)),fills:rows.map(el=>el.firstChild),
 hub:$('.hub'),pieces:$$('.hub .piece'),scrap:$('.scrap'),parcel:$('.parcel'),cash:$('.footTotal .cash'),ghost:$('.ghost'),counter:$('.counter'),index:-1};
$('#description').textContent='Sales systems circle the Commishly symbol. Four sample exports turn into one table. '+spec.rows.map(r=>r.store+', '+r.item+', '+money(r.cents)+'.').join(' ')+' Total sales '+total+'.';
let geom={};
// Sample each closed path in units of tile width and height. A label at a
// corner needs extra room because the text stays horizontal through the turn.
function pathTable(cx,cy,rx,ry,r,maxWidth,maxHeight){
 const pts=[],dist=[0],N=900;
 for(let j=0;j<=N;j++){
  const u=j/N;let x,y;
  if(r===0){x=cx+rx*Math.sin(u*Math.PI*2);y=cy-ry*Math.cos(u*Math.PI*2)}
  else{
    const a=2*(rx-r),b=2*(ry-r),quarter=Math.PI*r/2;
    let s=u*(2*a+2*b+4*quarter),xx=0,yy=0;
    const arc=(m,n,t)=>{xx=m+r*Math.cos(t);yy=n+r*Math.sin(t)};
    if(s<a){xx=-rx+r+s;yy=-ry}
    else if((s-=a)<quarter)arc(rx-r,-ry+r,s/r-Math.PI/2);
    else if((s-=quarter)<b){xx=rx;yy=-ry+r+s}
    else if((s-=b)<quarter)arc(rx-r,ry-r,s/r);
    else if((s-=quarter)<a){xx=rx-r-s;yy=ry}
    else if((s-=a)<quarter)arc(-rx+r,ry-r,Math.PI/2+s/r);
    else if((s-=quarter)<b){xx=-rx;yy=ry-r-s}
    else {s-=b;arc(-rx+r,-ry+r,Math.PI+s/r)}
    x=cx+xx;y=cy+yy;
  }
  if(j){
   const dx=Math.abs(x-pts[j-1].x)/maxWidth,dy=Math.abs(y-pts[j-1].y)/maxHeight;
   dist[j]=dist[j-1]+Math.max(dx,dy)+.09*Math.min(dx,dy);
  }
  pts.push({x,y})
 }
 const track=[];let k=1;
 for(let j=0;j<=1200;j++){
  const f=j*dist[N]/1200;while(k<N&&dist[k]<f)k++;
  const u=(f-dist[k-1])/(dist[k]-dist[k-1]);track.push({x:mix(pts[k-1].x,pts[k].x,u),y:mix(pts[k-1].y,pts[k].y,u)})
 }
 return phase=>{
  const v=(phase-Math.floor(phase))*1200, i=Math.min(1199,Math.floor(v)),a=track[i],b=track[i+1],p=v-i;
  return [mix(a.x,b.x,p),mix(a.y,b.y,p)]
 }
}
function measure(){
 const box=art.getBoundingClientRect(),w=box.width,m=w<=720;
 if(!w)return;
 const sizes=bits.tiles.map(n=>[n.offsetWidth,n.offsetHeight]),maxW=Math.max(...sizes.map(q=>q[0])),maxH=Math.max(...sizes.map(q=>q[1]));
 let cx=w/2,cy=152,rx=w*.42-maxW*.20,ry=118,rad=0;
 let mx=cx+Math.min(w*.125,116),my=151,dim=Math.min(101,w*.11),ix=cx-Math.min(w*.117,112),iy=152;
 if(m){
   cy=149;rx=Math.min(258,w/2-maxW/2-6);ry=121;rad=Math.min(rx,121,Math.max(59,(w-310)*.72+68));
   mx=ix=cx;my=90;dim=55;iy=179;
 }
 const targets=rows.map(el=>{const r=el.getBoundingClientRect();return {x:r.left-box.left,y:r.top-box.top,w:r.width,h:r.height}});
 geom={w,m,cx,cy,mx,my,ix,iy,dim,sizes,pos:pathTable(cx,cy,rx,ry,rad,maxW,maxH),targets};
 Object.assign(bits.hub.style,{left:mx-dim/2+'px',top:my-dim/2+'px',width:dim+'px',height:dim+'px'});
 bits.index=-1;paint()
}
function place(el,x,y,size,angle=0){
  el.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) translate(-50%,-50%) rotate('+angle.toFixed(2)+'deg) scale('+size.toFixed(4)+')'
}
function render(t,end){
 if(!geom.pos)return;
 const {w,m,cx,cy,mx,my,ix,iy,pos,sizes,targets}=geom;
 const prog=t/len,steps=t<intro?t/intro:1+(t-intro)/beat,pass=steps/spec.rows.length;
 const j=Math.min(spec.rows.length-1,Math.floor(steps)),u=steps-j;
 const n=bits.tiles.length,advance=-2,shut=seg(prog,.98,1);
const selected=(5+4*j+Math.floor(stage.cycle*3))%n;
 const lift=(1-seg(u,.11,.22))*seg(u,.01,.06);
 bits.tiles.forEach((el,i)=>{
   const [x,y]=pos((i+.15+advance*(stage.cycle+prog))/n);
   const amount=i===selected?lift:0,scale=1+amount*(m?.046:.09);
   const y2=y-amount*(m?2:5);
   el.style.transform='translate3d('+(x-sizes[i][0]/2).toFixed(2)+'px,'+(y2-sizes[i][1]/2).toFixed(2)+'px,0) scale('+scale.toFixed(3)+')';
   el.classList.toggle('up',amount>.38);
 });
 if(bits.index!==j){
   bits.index=j;
   const text=spec.rows[j].raw;
   const raw=text.split(' / ');
   if(m||w<1120){
     const max=m?(w<334?13:14):(w<910?14:16);
     let lines=[''];
     for(const word of text.replace(/(\d+) (units|cases|CS)/g,'$1~$2').split(' ')){
      const p=lines.length-1;
      if(lines[p].length+word.length+1>max)lines.push(word);
      else lines[p]+=(lines[p]?' ':'')+word;
     }
     bits.scrap.innerHTML=lines.map(v=>'<i>'+esc(v.replaceAll('~',' '))+'</i>').join('')
   }else bits.scrap.innerHTML=raw.map((s,k)=>'<i>'+esc(s)+(k<raw.length-1?' /':'')+'</i>').join('');
   bits.scrap.setAttribute('aria-label',text)
 }
 const approach=seg(u,.45,.625),appear=seg(u,.095,.193);
 const rotate=[-4,3,-3,4][j%4];
 let sx=mix(ix,mx,approach),sy=mix(iy,my,approach);
 if(!m){sx-=24*(1-appear);sy-=21*Math.sin(approach*Math.PI)}
 else sy+=17*(1-appear);
 const scale=(.83+.17*appear)*(1-.86*approach);
 bits.scrap.style.opacity=(appear*(1-seg(u,.555,.626))).toFixed(3);
 place(bits.scrap,sx,sy,scale,rotate*(1-approach));
 const join=1-Math.pow(1-clamp((u-.477)*(j?beat:intro)/.6),2),relax=seg(u,.878,1);
 let open=1-join+(j<spec.rows.length-1?relax:0);
 if(!end&&j===0&&stage.cycle>0)open*=seg(u,0,.135);
 const recenter=seg(pass,1,1.06)*(end?1:1-seg(prog,.968,1));
 piecePose(bits.pieces,open,(seg(u,.18,.28)-seg(u,.307,.42))*open);
 const dx=m?0:(cx-mx)*recenter,dy=m?(cy-my)*recenter:0;
 bits.hub.style.transform='translate('+dx+'px,'+dy+'px)';
 const to=targets[j],endX=to.x+to.w*.5,endY=to.y+to.h/2;
const fly=seg(u,.606,.785);
 const fx=mix(mx,endX,fly),fy=mix(my,endY,fly)-(m?0:22)*Math.sin(Math.PI*fly);
 bits.parcel.style.opacity=(seg(u,.612,.66)-seg(u,.743,.793)).toFixed(3);
 place(bits.parcel,fx,fy,.44+.56*Math.sin(Math.PI*fly),0);
 const exit=end?1:1-shut;
 bits.rows.forEach((row,k)=>{
   const q=steps-k;
   const pop=seg(q,.735,.846),spread=seg(q,.76,.868);
   
   bits.lines[k].forEach((el,idx)=>{
    const p=idx?spread:pop;
    set(el,'opacity',(p*exit).toFixed(3));
    set(el,'transform','translate3d(0,'+(-12*(1-p))+'px,0)');
   });
   const highlight=(seg(q,.727,.78)-seg(q,.852,1.056))*exit;
   set(bits.fills[k],'opacity',highlight.toFixed(3));
   set(bits.fills[k],'transform','scaleX('+(.07+.93*pop)+')');
 });
 const finished=seg(pass,1.006,1.064)*exit,count=Math.min(spec.rows.length,Math.floor(steps+.205));
 const msg=fmt(count)+' / '+fmt(spec.rows.length);
 if(bits.counter.textContent!==msg)bits.counter.textContent=msg;
 bits.cash.style.opacity=finished.toFixed(3);bits.cash.style.transform='translateY('+((1-finished)*6)+'px)';
 bits.ghost.style.opacity=(1-finished).toFixed(3);
}
start();
}
function brokers(root,CONTENT){
root.innerHTML=`<style>
*{box-sizing:border-box}
[hidden]{display:none!important}
:host{display:block;--ink:#17151C;--violet:#5029CC;--lime:#DBFC54;--lav:#B7A3FF;--mist:#F4F2FF;--line:#D9D6E4;--sub:#514F59;--mono:"IBM Plex Mono",monospace;color:var(--ink);background:var(--mist);font:500 16px/1.35 "Space Grotesk",Arial,sans-serif}
h3,h2,h3,figure,p{margin:0}
[hidden]{display:none!important}
figure{container-type:inline-size}
header,footer,.controls,button{display:flex;align-items:center}
header{justify-content:space-between;gap:16px;padding:0 0 20px}
.sub{margin-top:6px;font-size:16px;line-height:24px;color:var(--sub)}
h3{font-size:clamp(24px,2.6cqw,32px);font-weight:700;line-height:1.1;letter-spacing:-.05em}
footer{padding:14px 0 0;font-size:14px;color:var(--sub)}
.controls{gap:8px}
button,input{cursor:pointer}
button{border-radius:7px;justify-content:center;background:white;border:1px solid var(--line);height:44px;width:44px;color:var(--ink);font:650 15px "Space Grotesk",Arial,sans-serif;gap:7px}
button:hover{border-color:var(--violet);color:var(--violet)}
button:focus-visible,input:focus-visible{outline:3px solid var(--violet);outline-offset:3px}
#toggle{width:100px}
input{width:130px;height:34px;appearance:none;background:none;accent-color:var(--violet);margin:0 12px 0 0}
input::-webkit-slider-runnable-track{height:5px;border-radius:4px;background:var(--line)}
input::-webkit-slider-thumb{appearance:none;height:15px;width:15px;margin-top:-5px;border-radius:50%;background:var(--violet)}
input::-moz-range-track{height:5px;border-radius:4px;background:var(--line)}
input::-moz-range-thumb{height:15px;width:15px;border:0;border-radius:50%;background:var(--violet)}
button svg{width:17px;height:17px}
svg,img{display:block}
.amt,.cash,.mono,.money,.counter,.scrap{font:500 16px/1.3 var(--mono);letter-spacing:-.025em;font-variant-numeric:tabular-nums}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.scene{isolation:isolate;position:relative;overflow:hidden;background:var(--violet);color:white;border-radius:16px}
.hub svg{width:100%;height:100%;overflow:visible}.piece{transform-box:fill-box;transform-origin:center}
@container (max-width:810px){input{width:85px}}
@container (max-width:720px){
 header{align-items:flex-start;gap:14px;flex-direction:column;padding:0 0 14px}
 h3{font-size:26px}
 .controls{width:100%}input{min-width:45px;width:0;flex:auto}
 footer{padding:12px 0 0}
 .scene{border-radius:12px}
}
@container (max-width:339px){h3{font-size:23px}}
.scene{display:grid;grid-template-columns:43% 57%;height:558px;align-items:center;position:relative}
.stand{display:flex;flex-direction:column;align-items:center;gap:11px;text-align:center}
.hub{width:119px;height:119px;margin:0 0 34px}
.fixed{display:grid;gap:8px}
.kicker{font-size:15px;text-transform:uppercase;letter-spacing:.07em;font-weight:700}
.money{font-size:clamp(46px,6cqw,76px);font-weight:600;letter-spacing:-.055em;line-height:1.08;color:var(--lime)}
.deck{position:relative;margin:0 12% 0 0;height:448px;isolation:isolate}
.back,.card{position:absolute;inset:0;border-radius:12px}
.back{background:var(--lav);transform:rotate(4deg) translateY(-5px);inset:5px}
.back.dark{background:var(--ink);transform:rotate(-4deg) translateY(-5px)}
.card{background:var(--mist);color:var(--ink);box-shadow:6px 6px 0 var(--ink);transform-origin:62% 84%;overflow:hidden}
.cardhead,.line,.result,.comparison{display:flex;justify-content:space-between;align-items:center;gap:8px}
.cardhead{height:76px;background:var(--lime);padding:0 6%}
h2{font-size:clamp(24px,2.82cqw,35px);letter-spacing:-.046em;line-height:1.15}
.tag{font-size:15px;font-weight:650}
.lines,.result,.note{margin-inline:6%}
.lines{padding-top:6px}
.line{height:47px;font-size:17px;border-bottom:1px solid var(--line)}
.line:last-child{border:0}
.amt{white-space:nowrap}
.formula .amt{font-weight:600}
.result{height:75px;border-top:2px solid var(--violet)}
.result strong{font-size:20px;letter-spacing:-.03em}
.cash{font-size:clamp(28px,3.3cqw,41px);font-weight:600;letter-spacing:-.055em;line-height:1.2;color:var(--violet)}
.note{font-size:16px;color:var(--sub);line-height:1.32}
.note .mono{font-size:inherit}
.retainer .line:first-child{height:141px;justify-content:center;font-size:clamp(21px,2.45cqw,30px);letter-spacing:-.04em;font-weight:700;color:var(--violet)}
.change{display:inline-flex;align-items:center;gap:9px}.prior{color:var(--sub)}
.newrate{display:inline-block;font-weight:600;background:var(--lime);border-radius:4px;padding:3px 6px}
.compare{display:none}
.still{grid-template-rows:200px 1fr}
.still .deck{grid-row:1 / 3;grid-column:2}
.still .stand{align-self:end;gap:16px}
.still .hub{height:64px;width:64px;margin:0}
.still .money{font-size:clamp(34px,4.5cqw,54px)}
.still .compare{display:block;align-self:start;margin:26px 13% 0}
.comparison{height:42px;border-top:1px solid var(--lav);font-size:17px}
.comparison.top{font-size:14px;font-weight:650;border:0;color:var(--mist)}
.comparison:last-child{color:var(--lime);font-weight:700}
@container(max-width:970px){
 .scene{grid-template-columns:40% 60%}.deck{margin-right:9%}
 .cardhead{padding:0 5%}.tag{font-size:14px}
 .line,.line .amt{font-size:15px}.note{font-size:15px}.result strong{font-size:18px}
 .lines,.result,.note{margin-inline:5%}
 .still .compare{margin-inline:9%}.comparison,.comparison .amt{font-size:15px}
}
@container(max-width:720px){
 .scene,.scene.still{height:auto;grid-template-rows:158px 392px auto;grid-template-columns:1fr}
 .stand,.still .stand{align-self:center;flex-direction:row;justify-content:center;gap:32px}
 .hub,.still .hub{width:60px;height:60px;margin:0}
 .money,.still .money{font-size:clamp(34px,9cqw,42px)}.kicker{font-size:14px}
 .deck,.still .deck{grid-row:2;grid-column:1;width:min(90%,490px);margin:0 auto;align-self:start;height:365px}
 .back{inset:4px 5px;transform:rotate(4deg) translateY(-3px)}
 .back.dark{transform:rotate(-4deg) translateY(-3px)}
 .card,.back{border-radius:9px}
 .cardhead{height:57px;padding:0 14px}
 h2{font-size:clamp(22px,6.4cqw,26px)}.tag{font-size:14px;text-align:right}
 .lines,.result,.note{margin-inline:14px}
 .lines{padding-top:4px}.line{height:39px}.retainer .line:first-child{height:117px;font-size:22px}
 .line,.line .amt,.note{font-size:14px}
 .result{height:56px}.result strong{font-size:17px}
 .cash{font-size:clamp(24px,6.85cqw,29px)}
 .change{gap:5px}.newrate{padding:3px 4px}
 .still .compare{margin:0 auto 22px;width:min(88%,460px)}
}
@container(max-width:350px){
 .lines,.result,.note{margin-inline:11px}
 .cardhead{padding:0 11px}
 .change{gap:4px}.line{gap:4px;letter-spacing:-.02em}
 .line .amt{letter-spacing:-.045em}.tag{max-width:83px;line-height:1.15}
 .result strong{font-size:16px}
}
</style>
 <figure aria-labelledby="heading">
  <header>
   <div><h3 id="heading">Broker relationships differ</h3><p class="sub">Different terms, rates, accounts, geographies and structure.</p></div>
   <div class="controls">
    <input type="range" min="0" step="1" value="0" id="scrub" aria-label="Animation position">
    <button type="button" id="restart" aria-label="Replay from the start" title="Replay"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" aria-hidden="true"><path d="M3 8a7.3 7.3 0 1 1 .8 6M3 2v6h6"/></svg></button>
    <button type="button" id="toggle" aria-controls="art">Pause</button>
   </div>
  </header>
  <div id="art" role="img" aria-labelledby="heading" aria-describedby="description"><div class="scene" aria-hidden="true"></div></div>
  <p class="sr" id="description"></p>
  <figcaption><footer>Brokers, terms and amounts are made up.</footer></figcaption>
 </figure>
`;
const spec=CONTENT, $=s=>root.querySelector(s), $$=s=>Array.from(root.querySelectorAll(s));
const money=(cents,n=2)=>(cents/100).toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:n,maximumFractionDigits:n});
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x),seg=(x,a,b)=>ease(clamp((x-a)/(b-a))),mix=(a,b,k)=>a+(b-a)*k;
const fmt=i=>String(i).padStart(2,'0');
const symbol="<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" role=\"img\" aria-label=\"Commishly\"><title>Commishly</title><path class=\"piece\" data-part=\"left\" fill=\"#FFFFFF\" d=\"M48 0V48H0A48 48 0 0 1 48 0Z\"/><path class=\"piece\" data-part=\"right\" fill=\"#FFFFFF\" d=\"M52 0A48 48 0 0 1 99 38H52Z\"/><path class=\"piece\" data-part=\"base\" fill=\"#FFFFFF\" d=\"M0 53H30C33 72 60 75 68 61H99C92 85 75 100 50 100C22 100 2 81 0 53Z\"/></svg>";
const pauseIcon='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="2.5" width="3.1" height="11" rx=".5"/><rect x="9.4" y="2.5" width="3.1" height="11" rx=".5"/></svg>';
const playIcon='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.2v11.6L14 8z"/></svg>';
const pct=bp=>(bp/100)+'%';
function terms(a){
  if(a.retainer!=null)return {net:null,due:a.retainer,earned:null};
  const net=Math.round(spec.sale*(10000-a.trade)/10000);
  const earned=Math.round(net*a.commission/10000);
  return {net,earned,due:Math.max(earned,a.minimum||0)}
}
const figures=spec.agreements.map(terms);

const art=$('.scene'),toggle=$('#toggle'),scrub=$('#scrub');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const len=spec.seconds; scrub.max=Math.round(len*10);
const stage={reduced:reduced.matches,moment:0,cycle:0,playing:true,inView:false,frame:0,previous:0,tick:-1};
const set=(el,k,v)=>{if(el.style[k]!==v)el.style[k]=v};
const piecePose=(pieces,open,wink)=>{
 pieces[0].style.transform='translate('+(-28*open)+'%,'+(-23*open)+'%) rotate('+(-19*open)+'deg)';
 pieces[1].style.transform='translate('+(30*open)+'%,'+(-12*open+17*wink)+'%) rotate('+(23*open-16*wink)+'deg) scaleY('+(1-.79*wink)+')';
 pieces[2].style.transform='translate('+(-4*open)+'%,'+(31*open)+'%) rotate('+(-8*open)+'deg)';
};
function paint(){
 const t=stage.reduced?len:stage.moment;
 render(t,stage.reduced||t===len);
 const tick=Math.round(t*10);
 if(tick!==stage.tick){
   stage.tick=tick;scrub.value=tick;
   scrub.setAttribute('aria-valuetext',(tick/10).toFixed(1)+' seconds')
 }
}
function animate(now){
 if(stage.previous){
   stage.moment+=Math.min(.1,(now-stage.previous)/1000);
   if(stage.moment>=len){stage.moment-=len;stage.cycle++}
 }
 stage.previous=now;paint();stage.frame=requestAnimationFrame(animate)
}
function playback(){
 stage.reduced=reduced.matches;
 $('.controls').hidden=stage.reduced;
 art.classList.toggle('still',stage.reduced);
 const run=!stage.reduced&&stage.playing&&stage.inView&&!document.hidden;
 if(run&&!stage.frame){stage.previous=0;stage.frame=requestAnimationFrame(animate)}
 if(!run){cancelAnimationFrame(stage.frame);stage.frame=0;stage.previous=0}
 toggle.innerHTML=stage.playing?pauseIcon+'Pause':playIcon+'Play';
 paint()
}
function replay(){stage.moment=stage.cycle=0;stage.playing=true;playback()}
toggle.onclick=()=>{if(stage.moment>=len&&!stage.playing)return replay();stage.playing=!stage.playing;playback()};
$('#restart').onclick=replay;
scrub.oninput=()=>{stage.playing=false;stage.moment=Number(scrub.value)/10;playback()};
function start(){
 measure();playback();
 new ResizeObserver(measure).observe(art);
 document.fonts.ready.then(measure);
 new IntersectionObserver(([entry])=>{stage.inView=entry.isIntersecting;playback()}).observe(art);
 document.addEventListener('visibilitychange',playback);
 reduced.addEventListener('change',playback)
}

const agreements=spec.agreements,last=agreements.length-1;
const amount=n=>money(n,n%100?2:0),mono=s=>'<span class="mono">'+s+'</span>';
function card(a,i){
 const {net,earned,due}=figures[i],ret=a.retainer!=null;
 const line=(s,v,cls='')=>'<div class="line '+cls+'"><span>'+s+'</span><span class="amt">'+v+'</span></div>';
 const label=a.changed?'New rate':'Agreement';
 let lines='',note='';
 if(ret){
   lines='<div class="line">Flat monthly retainer</div>'+line('Commission','None')+line('Monthly retainer',amount(a.retainer));
   note='The sale doesn’t change the retainer.';
 }else{
   const rate=a.changed?'<span class="change"><span class="prior">'+pct(agreements[i-1].commission)+'</span><span>→</span><span class="newrate">'+pct(a.commission)+'</span></span>':pct(a.commission);
   lines=line('Trade rate',pct(a.trade));
   if(!a.minimum)lines+=line('Trade deduction','−'+amount(spec.sale-net));
   lines+=line('Net sales',amount(net))+line('Commission rate',rate,'rate')+
    line('<span class="amt">'+amount(net)+' × '+pct(a.commission)+'</span>','= '+amount(earned),'formula');
   if(a.minimum)lines+=line('Monthly minimum',amount(a.minimum));
   note='Commission applies to net sales.';
   if(a.minimum)note=due>earned?'The minimum adds '+mono(amount(due-earned))+' to the payout.':'The commission meets the minimum.';
   if(a.changed){
    const diff=figures[i-1].due-due;
    note='Previously '+mono(money(figures[i-1].due))+'. '+(diff>0?'Down ':diff<0?'Up ':'Change of ')+mono(amount(Math.abs(diff)))+'.';
   }
 }
 return '<section class="card'+(ret?' retainer':'')+'" hidden><div class="cardhead"><h2>'+esc(a.name)+'</h2><span class="tag">'+label+'</span></div>'+
  '<div class="lines">'+lines+'</div><div class="result"><strong>Amount owed</strong><span class="cash">'+money(due)+'</span></div><div class="note">'+note+'</div></section>'
}
art.innerHTML='<div class="stand"><div class="hub">'+symbol+'</div><div class="fixed"><div class="kicker">Fixed sale</div><div class="money">'+amount(spec.sale)+'</div></div></div>'+
 '<div class="deck"><div class="back"></div><div class="back dark"></div>'+agreements.map(card).join('')+'</div>'+
 '<div class="compare"><div class="comparison top"><span>Broker</span><span>Amount owed</span></div>'+
 agreements.map((a,i)=>agreements[i+1]?.changed?'':'<div class="comparison"><span>'+esc(a.name)+'</span><span class="amt">'+money(figures[i].due)+'</span></div>').join('')+'</div>';
const cards=$$('.card').map(el=>({el,lines:[...el.querySelectorAll('.line')],cash:el.querySelector('.cash'),note:el.querySelector('.note'),rate:el.querySelector('.rate .amt'),formula:el.querySelector('.formula')}));
const pieces=$$('.hub .piece'),backs=$$('.back');

$('#description').textContent='A fixed '+amount(spec.sale)+' sale pays different amounts by agreement. '+
 agreements.map((a,i)=>(a.changed?'After the rate changes to '+pct(a.commission)+', ':'')+a.name+' receives '+money(figures[i].due)+(a.minimum?' with the monthly minimum':a.retainer?' on retainer':'')+'.').join(' ');
// More reading time for the minimum and the final rate change.
const weights=agreements.map(a=>a.changed?3.9:a.minimum?3.85:a.retainer?2.6:3.15);
const duration=weights.reduce((s,x)=>s+x,0);
let cursor=0;
const starts=weights.map(x=>{const p=cursor;cursor+=x;return p});
const fade=(el,q,y=6)=>{
 set(el,'opacity',q.toFixed(3));
 set(el,'transform',q===1?'none':'translateY('+((1-q)*y).toFixed(2)+'px)')
};
function settled(c){
 c.el.style.cssText='z-index:1';
 for(const r of c.lines)fade(r,1);
 if(c.rate)fade(c.rate,1);
 fade(c.cash,1);fade(c.note,1)
}
function measure(){paint()}
let active=-1;
function render(t,end){
 const clock=t/len*duration;
 let index=last;
 while(index>0&&clock<starts[index])index--;
 const time=clock-starts[index],item=agreements[index],c=cards[index];
 const p=index?index-1:last,older=cards[p],change=!!item.changed;
 const enter=index===0&&stage.cycle===0?time+.32:time;
 const motion=seg(enter,0,.53);
 const before=!change&&!end&&motion<1&&(index>0||stage.cycle>0);
 if(index!==active){
   for(const q of cards){q.el.hidden=q!==c;settled(q)}
   active=index
 }
 older.el.hidden=!before;
 if(before){
   const phase=seg(enter,0,.42);
   older.el.style.cssText='z-index:3;opacity:'+(1-phase)+';transform:translate('+(-8*phase)+'%,'+(4*phase)+'%) rotate('+(-11*phase)+'deg) scale('+(1-.06*phase)+')';
 }
 const rest=change?0:1-motion;
 const angle=index%2?1:-1;
 set(c.el,'zIndex','2');
 set(c.el,'transform',rest?'translate('+(5*rest)+'%,'+(3*rest)+'%) rotate('+(angle*7*rest)+'deg) scale('+(1-.055*rest)+')':'none');
 set(c.el,'opacity',String(1-.32*rest));
 const pulse=change?0:Math.sin(motion*Math.PI);
 backs[0].style.transform='rotate('+(4+2*pulse)+'deg) translateY(-4px)';
 backs[1].style.transform='rotate('+(-4-2*pulse)+'deg) translateY(-4px)';
 if(change){
   // Only the rate, calculation and payout change. Leave the sale and the card fixed.
   
   c.rate.style.opacity='1';c.rate.style.transform='none';
   const next=c.rate.querySelector('.newrate'),arrow=c.rate.querySelector('.change>span:nth-child(2)');
   fade(next,seg(time,.015,.27),-6);fade(arrow,seg(time,0,.18),0);
   const oldRate=c.rate.querySelector('.prior');
   oldRate.style.transform=time>=.23?'none':'translateX('+(1-seg(time,0,.23))*(c.rate.offsetWidth-oldRate.offsetWidth)+'px)';
   if(time<.36){if(c.formula.dataset.current!=='no')c.formula.innerHTML=older.formula.innerHTML;fade(c.formula,1-seg(time,.19,.36),-5)}
   else{
    if(c.formula.dataset.current!=='yes')c.formula.innerHTML=c.formula.dataset.final;
    fade(c.formula,seg(time,.36,.56))
   }
   c.formula.dataset.current=time<.36?'no':'yes';
   const value=time<.60?older.cash.textContent:c.cash.dataset.final;
   if(c.cash.textContent!==value)c.cash.textContent=value;
   fade(c.cash,time<.60?1-seg(time,.45,.60):seg(time,.60,.83),9);
   fade(c.note,seg(time,.76,1.01));
 }else{
   c.lines.forEach((el,k)=>fade(el,seg(enter,.21+.073*k,.44+.073*k)));
   fade(c.cash,seg(enter,.61,.92),10);
   fade(c.note,seg(enter,.76,1.02))
 }
 const closing=agreements[index+1]?.changed?1:Math.pow(clamp((weights[index]-time)/.60),2);
 const open=end?0:change?1-seg(time,.34,.94):seg(enter,.015,.42)*closing;
 const wink=end?0:change? .8+.2*seg(time,0,.13):seg(enter,.28,.53)*(.8+.2*(1-seg(enter,.61,.79)));
 piecePose(pieces,open,Math.min(open,wink));
}
for(const c of cards){if(c.formula)c.formula.dataset.final=c.formula.innerHTML;c.cash.dataset.final=c.cash.textContent}
start();
}
for(const [name,run] of Object.entries({sources,brokers})){const host=document.querySelector(`[data-motion=${name}]`);if(host)run(host.attachShadow({mode:'open'}),MOTION[name])}
}
