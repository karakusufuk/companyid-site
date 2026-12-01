/* companyID shared script */
(function(){

/* ---------- utilities ---------- */
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const sm=t=>t*t*(3-2*t);                       /* smoothstep */
const seg=(p,a,b)=>sm(clamp((p-a)/(b-a)));     /* smoothed 0..1 between a and b */
const lerp=(a,b,t)=>a+(b-a)*t;
const $=(s,r=document)=>r.querySelector(s);
const CID={clamp,sm,seg,lerp,$};
window.CID=CID;

/* ---------- grain ---------- */
/* one fixed full-screen grain over the page, refreshed slowly (every 260 ms); photos carry no grain */
CID.grain=function(){
  const c=document.createElement('canvas');
  c.id='grain';
  document.body.appendChild(c);
  const x=c.getContext('2d');
  c.width=480;c.height=270;
  const img=x.createImageData(480,270);
  let last=0;
  (function f(t){
    if(t-last>260){
      last=t;
      const d=img.data;
      for(let i=0;i<d.length;i+=4){
        const v=Math.random()*255|0;
        d[i]=d[i+1]=d[i+2]=v;d[i+3]=255;
      }
      x.putImageData(img,0,0);
    }
    requestAnimationFrame(f);
  })(0);
};

/* ---------- data ---------- */
CID.PRODUCTS={
  kus:{
    id:'kus',logo:'assets/logo-kus-icon.webp',name:'KUS',href:'kus.html',col:'#d8cdb8',ring:'kus',mirror:false,photo:'photos/kus-hero.jpg',
    menu:'Shifts, leave and alerts, running on their own.',
    lines:['Shifts, leave,','overtime and alerts.','<em>One app that runs itself.</em>'],
    sub:'Everything the team needs to know reaches them before they have to ask.',
    cap:'ROSTER FILLED',
    art:'radial-gradient(circle at 74% 22%,rgba(216,205,184,.16),transparent 24%),linear-gradient(180deg,#171614 0%,#0f0f0e 60%,#161512 100%)',
    benefits:[
      'Shifts reach the team before they have to ask.',
      'Leave requests are booked and approved in one place.',
      'Overtime is recorded as it happens.',
      'Alerts go out on their own, to the right people.'
    ],
    desk:['#d8cdb8','Roster · week 48','Mon – Sun',[
      ['Early shift','6 / 6',1],
      ['Late shift','5 / 6',0],
      ['Leave requests','2 new',0],
      ['Overtime approved','4',1]
    ]],
    ph:['#d8cdb8','Today','06:00 – 14:00','Your shift',[
      ['Break','10:30',1],
      ['Swap request','Pending',0]
    ],72]
  },
  sort:{
    id:'sort',logo:'assets/logo-sortid-green.webp',name:'sortID',href:'sort.html',col:'#8f9aea',ring:'sort',mirror:true,photo:'photos/sort-hero.jpg',icon:'assets/forklift.webp',
    menu:'Every recurring job, reminded on time.',
    lines:['Every recurring job','reminds itself','<em>when it is due.</em>'],
    sub:'No one has to keep track of the calendar. The record keeps itself.',
    cap:'DONE ON TIME',
    art:'radial-gradient(circle at 24% 20%,rgba(143,154,234,.12),transparent 26%),linear-gradient(180deg,#14161a 0%,#0e1013 62%,#14161a 100%)',
    benefits:[
      'Each job knows its own schedule.',
      'A reminder arrives before the job is due.',
      'Every completed check is kept on the record.',
      'Ready-made cycles for your type of business.'
    ],
    desk:['#8f9aea','Recurring jobs','This week',[
      ['Fire extinguisher check','Due today',0],
      ['Fridge temperature log','Done',1],
      ['Gas safety certificate','In 12 days',0],
      ['Pest control visit','Done',1]
    ]],
    ph:['#8f9aea','Due soon','3 jobs','Done on time',[
      ['Hood cleaning','Fri',0],
      ['Alarm test','Mon',1]
    ],86]
  },
  relay:{
    id:'relay',logo:'assets/logo-relay.webp',name:'relayID',href:'relay.html',col:'#4db3a8',ring:'relay',mirror:false,photo:'photos/relay-hero.jpg',
    menu:'A shift handover in one note.',
    lines:['A handover is','one note.','<em>The next shift carries on.</em>'],
    sub:'The person coming in sees exactly where you stopped.',
    cap:'HANDED OVER',
    art:'radial-gradient(circle at 76% 24%,rgba(77,179,168,.14),transparent 26%),linear-gradient(180deg,#131716 0%,#0d1110 60%,#131716 100%)',
    benefits:[
      'The person going off shift writes one note.',
      'The person coming on sees exactly where they stopped.',
      'Open items travel with the handover.',
      'Every handover is kept on the record.'
    ],
    desk:['#4db3a8','Handover · Floor 3','Closing shift',[
      ['Rooms 301 – 310','Done',1],
      ['Linen store restocked','Done',1],
      ['Room 308','Needs maintenance',0],
      ['Keys returned','Done',1]
    ]],
    ph:['#4db3a8','Handover','Evening → Night','Taken over',[
      ['Open items','1',0],
      ['Notes','3',1]
    ],100]
  },
  tip:{
    id:'tip',logo:'assets/logo-tipid.webp',name:'tipID',href:'tip.html',col:'#b3374f',ring:'tip',mirror:true,photo:'photos/tip-hero.jpg',
    menu:'Tips shared fairly, on the record.',
    lines:['Tips shared fairly,','openly and','<em>on the record.</em>'],
    sub:'The period notice is prepared for you, automatically.',
    cap:'YOUR SHARE',
    art:'radial-gradient(circle at 24% 26%,rgba(214,160,100,.16),transparent 24%),linear-gradient(180deg,#1a1715 0%,#110f0e 60%,#1a1715 100%)',
    benefits:[
      'Every share is calculated and visible to the team.',
      'Each period closes with a clear record.',
      'The period notice is prepared automatically.',
      'Built with Ireland’s Tips and Gratuities Act in mind.'
    ],
    desk:['#b3374f','Tips · this period','Distribution',[
      ['Front of house','48%',1],
      ['Kitchen','32%',0],
      ['Bar','20%',0],
      ['Notice ready','Sent',1]
    ]],
    ph:['#b3374f','My tips','This period','Your share',[
      ['Week 1','€ 62',1],
      ['Week 2','€ 71',1]
    ],64]
  }
};
CID.ORDER=['kus','sort','relay','tip'];

CID.SORT_ICONS=[
  ['house','Structure'],
  ['fire','Fire safety'],
  ['bulb','Electrical'],
  ['clean','Cleaning'],
  ['forklift','Warehouse equipment'],
  ['pipe','Climate & plumbing'],
  ['parcel','Suppliers & services']
];

/* hand-placed scatter for the seven sortID icons: x%, y%, size px, rotation */
CID.SCATTER=[[40,16,118,-10],[58,60,96,12],[80,14,132,8],[31,70,104,-6],[70,38,88,14],[88,64,112,-12],[48,84,98,6]];

/* silhouettes laid over each product's art layer */
const SVG_OPEN='<svg viewBox="0 0 100 60" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%">';
CID.SIL={
  kus:SVG_OPEN+'<path d="M0 60V44h14V40h10v6h12V36h16v10h14V42h12v18z" fill="rgba(0,0,0,.35)"/></svg>',
  sort:SVG_OPEN+'<path d="M0 60V18h6v42zM22 60V22h5v38zM73 60V22h5v38zM94 60V18h6v42z" fill="rgba(0,0,0,.3)"/><path d="M0 52h100v8H0z" fill="rgba(0,0,0,.3)"/></svg>',
  relay:SVG_OPEN+'<path d="M0 0l34 20v22L0 60zM100 0L66 20v22l34 18z" fill="rgba(0,0,0,.32)"/></svg>',
  tip:SVG_OPEN+'<path d="M0 60V40h8l2-4h10l2 4h14V30h12l2-3h10l2 3h14v12h8l2-4h14v22z" fill="rgba(0,0,0,.38)"/></svg>'
};

/* ---------- screens ---------- */
const screenRows=rows=>rows.map(r=>
  `<div class="rw"><span class="av"></span><span class="l">${r[0]}</span><span class="s ${r[2]?'ok':''}">${r[1]}</span></div>`
).join('');

CID.deskScreen=(c,title,meta,rows)=>
  `<div class="in" style="--c:${c}">`+
    `<div class="hd"><b>${title}</b><span>${meta}</span></div>`+
    screenRows(rows)+
  '</div>';

CID.phoneScreen=(c,title,big,sub,rows,pc)=>
  `<div class="in" style="--c:${c}">`+
    `<div class="hd"><b>${title}</b></div>`+
    `<div class="big">${big}</div>`+
    `<div style="font-size:12px;color:rgba(236,232,225,.6);margin-top:-4px">${sub}</div>`+
    `<div class="bar"><i style="width:${pc}%"></i></div>`+
    screenRows(rows)+
  '</div>';

/* ---------- rings ---------- */
const NS='http://www.w3.org/2000/svg';
function el(tag,a,parent){
  const e=document.createElementNS(NS,tag);
  for(const k in a)e.setAttribute(k,a[k]);
  if(parent)parent.appendChild(e);
  return e;
}
/* point on a circle of radius r around (100,100); 0deg is twelve o'clock */
function pt(r,deg){
  const a=(deg-90)*Math.PI/180;
  return[100+r*Math.cos(a),100+r*Math.sin(a)];
}
function arc(r,a0,a1){
  if(a1-a0<0.05)return '';
  if(a1-a0>=359.9){
    const p=pt(r,a0),q=pt(r,a0+180);
    return `M${p[0]} ${p[1]} A${r} ${r} 0 1 1 ${q[0]} ${q[1]} A${r} ${r} 0 1 1 ${p[0]} ${p[1]}`;
  }
  const s=pt(r,a0),e=pt(r,a1);
  return `M${s[0]} ${s[1]} A${r} ${r} 0 ${(a1-a0)>180?1:0} 1 ${e[0]} ${e[1]}`;
}
const W=a=>'rgba(236,232,225,'+a+')';
const PASS=W(.16),ACT=W(.96);
const PW=12,AW=1.8,BALL=8.5;
function path(svg,o){return el('path',Object.assign({fill:'none'},o),svg)}
function ball(svg,r){return el('circle',{r:r||BALL,fill:W(1)},svg)}
function setBall(b,r,d){
  const p=pt(r,d);
  b.setAttribute('cx',p[0]);
  b.setAttribute('cy',p[1]);
}

/* one ring per product; each returns update(p) which draws the ring and returns the pill text */
const KINDS={
  /* KUS: seven roster segments fill one after another */
  kus(svg){
    const n=7,gap=5,span=360/n,seg=[];
    for(let i=0;i<n;i++)seg.push({
      pa:path(svg,{stroke:PASS,'stroke-width':PW,'stroke-linecap':'butt'}),
      ac:path(svg,{stroke:ACT,'stroke-width':AW,'stroke-linecap':'round'})
    });
    const b0=ball(svg),b1=ball(svg);
    return p=>{
      let lastA=gap/2;
      for(let i=0;i<n;i++){
        const a0=i*span+gap/2,a1=(i+1)*span-gap/2,f=clamp(p*n*.96-i);
        const mid=a0+(a1-a0)*f;
        seg[i].ac.setAttribute('d',arc(78,a0,mid));
        seg[i].pa.setAttribute('d',arc(78,mid,a1));
        if(f>0)lastA=mid;
      }
      setBall(b0,78,gap/2);
      setBall(b1,78,lastA);
      return Math.round(p*96)+'%';
    };
  },
  /* sortID: outer cycle plus a dotted inner cycle */
  sort(svg){
    const pa=path(svg,{stroke:PASS,'stroke-width':PW}),
          ac=path(svg,{stroke:ACT,'stroke-width':AW,'stroke-linecap':'round'});
    const ipa=path(svg,{stroke:W(.2),'stroke-width':4,'stroke-dasharray':'2.6 6.4'}),
          iac=path(svg,{stroke:ACT,'stroke-width':4,'stroke-dasharray':'2.6 6.4'});
    el('circle',{cx:100,cy:100,r:46,fill:'none',stroke:W(.07),'stroke-width':1},svg);
    const b0=ball(svg),b1=ball(svg),b2=ball(svg,6);
    return p=>{
      const e1=p*310,e2=lerp(60,250,p);
      ac.setAttribute('d',arc(80,0,Math.max(.2,e1)));
      pa.setAttribute('d',arc(80,e1,360));
      iac.setAttribute('d',arc(52,0,e2));
      ipa.setAttribute('d',arc(52,e2,360));
      setBall(b0,80,0);
      setBall(b1,80,Math.max(.2,e1));
      setBall(b2,52,e2);
      return Math.round(p*86)+'%';
    };
  },
  /* relayID: a dotted ring travelled from one shift node to the other */
  relay(svg){
    const dots=path(svg,{stroke:W(.34),'stroke-width':5,'stroke-linecap':'round','stroke-dasharray':'0.1 10.4'}),
          ac=path(svg,{stroke:ACT,'stroke-width':AW,'stroke-linecap':'round'});
    const n1=el('circle',{r:13,fill:'none',stroke:W(.7),'stroke-width':1.6},svg),
          n2=el('circle',{r:13,fill:'none',stroke:W(.7),'stroke-width':1.6},svg);
    const pA=pt(80,0),pB=pt(80,180);
    n1.setAttribute('cx',pA[0]);n1.setAttribute('cy',pA[1]);
    n2.setAttribute('cx',pB[0]);n2.setAttribute('cy',pB[1]);
    const b0=ball(svg),b1=ball(svg);
    return p=>{
      const e=p*360;
      ac.setAttribute('d',arc(80,0,Math.max(.2,e)));
      dots.setAttribute('d',arc(80,e,360));
      setBall(b0,80,0);
      setBall(b1,80,Math.max(.2,e));
      return p>.985?'Taken over':Math.round(p*100)+'%';
    };
  },
  /* tipID: a breathing wedge (your share) with three dashed spokes */
  tip(svg){
    const pa=path(svg,{stroke:PASS,'stroke-width':PW}),
          ac=path(svg,{stroke:ACT,'stroke-width':AW,'stroke-linecap':'round'});
    const wd=path(svg,{stroke:ACT,'stroke-width':AW,'stroke-linejoin':'round','stroke-linecap':'round'});
    el('circle',{cx:100,cy:100,r:95,fill:'none',stroke:W(.22),'stroke-width':1,'stroke-dasharray':'1.5 6'},svg);
    const sp=[0,1,2].map(()=>el('line',{x1:100,y1:100,stroke:W(.2),'stroke-width':1.2,'stroke-dasharray':'3 5'},svg));
    const b0=ball(svg),b1=ball(svg);
    return p=>{
      const w=44+Math.sin(p*Math.PI*2)*20+p*52,a0=-26,a1=a0+w;
      ac.setAttribute('d',arc(80,a0,a1));
      pa.setAttribute('d',arc(80,a1,a0+360));
      const P0=pt(80,a0),P1=pt(80,a1);
      wd.setAttribute('d',`M${P0[0]} ${P0[1]} L100 100 L${P1[0]} ${P1[1]}`);
      setBall(b0,80,a0);
      setBall(b1,80,a1);
      [a1+70,a1+150,a1+235].forEach((d,i)=>{
        const q=pt(80,d+p*10*(i%2?-1:1));
        sp[i].setAttribute('x2',q[0]);
        sp[i].setAttribute('y2',q[1]);
      });
      return Math.round(w/360*100)+'%';
    };
  }
};

/* a ring with its percentage pill; no small caption under it */
CID.mountRing=function(box,kind){
  box.innerHTML='<svg viewBox="0 0 200 200"></svg><div class="pill"></div>';
  const svg=$('svg',box),pill=$('.pill',box);
  const upd=KINDS[kind](svg);
  const f=p=>{pill.textContent=upd(Number.isFinite(p)?p:0)};
  f(0);
  return f;
};

/* ---------- button letter roll ---------- */
CID.roll=function(root){
  (root||document).querySelectorAll('.btn,#cta,#closeBtn').forEach(b=>{
    if(b.dataset.roll)return;
    b.dataset.roll=1;
    const t=b.textContent;
    b.textContent='';
    const wrap=document.createElement('span');
    wrap.className='rw';
    [...t].forEach((ch,i)=>{
      const c=document.createElement('span');
      c.className='rc';
      const s=ch===' '?'\u00a0':ch;
      c.innerHTML=`<span class="rci" style="--d:${i*22}ms"><span>${s}</span><span>${s}</span></span>`;
      wrap.appendChild(c);
    });
    b.appendChild(wrap);
    /* restart the roll on every hover */
    b.addEventListener('mouseenter',()=>{
      wrap.classList.remove('go');
      void wrap.offsetWidth;
      wrap.classList.add('go');
    });
  });
};

/* ---------- intro ----------
   the three arcs of the companyID logo, cut apart, sit inside each other in the middle of the screen.
   Each turns a little on the logo's own centre into place, at its own speed: the inner one to the right,
   the middle one to the left, the outer one to the right. Together they then shrink to nothing where they are,
   the logo grows to its size at the top, and the name is typed beside it, letter by letter */
CID.intro=function(done){
  /* [start angle in degrees (negative turns to the right into place), start, duration] for inner, middle, outer */
  const ARCS=[['arc-inner',-34,.15,1.45],['arc-middle',42,.25,1.9],['arc-outer',-24,.2,1.65]];
  const ORIGIN='49.9% 46.65%';                 /* the arcs' common centre inside the logo square */
  const T_SHR0=2.3,T_SHR1=2.66,T_POP0=2.56,T_POP1=2.9,T_TYPE=2.86,T_STEP=.075,T_END=3.75;
  document.body.classList.add('intro','lock');
  const ov=document.createElement('div');
  ov.id='intro';
  const box=document.createElement('div');
  box.style.cssText='position:absolute;left:50%;top:50%;width:min(62vh,62vw);height:min(62vh,62vw);transform:translate(-50%,-50%);transform-origin:'+ORIGIN;
  const layers=ARCS.map(([f])=>{
    const im=document.createElement('img');
    im.src=`assets/${f}.webp`;im.alt='';
    im.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;transform-origin:'+ORIGIN+';will-change:transform,opacity';
    box.appendChild(im);
    return im;
  });
  ov.appendChild(box);
  document.body.appendChild(ov);
  const img=$('#logo img'),letters=[...document.querySelectorAll('#logo .wm span')];
  const out=t=>1-Math.pow(1-t,3);
  const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const back=t=>1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2);   /* grows with a small overshoot */
  /* start once the three layers are ready, so the first frames are never empty */
  Promise.race([Promise.all(layers.map(l=>l.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,350))]).then(()=>{
    const t0=performance.now();
    (function f(now){
      const t=(now-t0)/1000;
      layers.forEach((l,i)=>{
        const [,a0,st,du]=ARCS[i],k=clamp((t-st)/du);
        l.style.opacity=clamp((t-st)/.45);
        l.style.transform=`rotate(${(a0*(1-out(k))).toFixed(3)}deg)`;
      });
      const shr=io(clamp((t-T_SHR0)/(T_SHR1-T_SHR0)));
      box.style.transform=`translate(-50%,-50%) scale(${1-shr})`;
      const pop=clamp((t-T_POP0)/(T_POP1-T_POP0));
      img.style.transform=`scale(${pop>0?back(pop):0})`;
      letters.forEach((l,i)=>{l.style.opacity=t>T_TYPE+i*T_STEP?1:0});
      if(t<T_END){
        requestAnimationFrame(f);
      }else{
        img.style.transform='';
        document.body.classList.remove('intro');
        ov.style.transition='opacity .5s';
        ov.style.opacity=0;
        setTimeout(()=>{
          ov.remove();
          document.body.classList.remove('lock');
          done&&done();
        },520);
      }
    })(t0);
  });
};

/* ---------- fixed UI: logo, menu, dots, contact ---------- */
CID.ui=function(cfg){
  cfg=cfg||{};
  const cur=cfg.current||'';
  document.body.insertAdjacentHTML('beforeend',`
  <a class="ui" id="logo" href="index.html" aria-label="companyID"><img src="assets/logo-companyid.webp" width="44" height="44" alt=""><span class="wm">${[...'companyID'].map(ch=>`<span>${ch}</span>`).join('')}</span></a>
  <div class="ui" id="plogo">${CID.ORDER.map(k=>CID.PRODUCTS[k]).map(p=>`<a class="pl" data-k="${p.id}" href="${p.href}" aria-label="${p.name}"><img src="${p.logo}" alt=""><span>${p.name}</span></a>`).join('')}</div>
  <button class="ui" id="menuBtn" aria-label="Menu"><img class="mbi" src="assets/logo-companyid.webp" alt=""><span class="mbl"><i></i><i></i><i></i></span></button>
  ${cfg.dots?'<div class="ui" id="dots"></div>':''}
  <div class="ui" id="bar"><span id="chap"></span><a id="cta" href="contact.html">Contact</a></div>
  <div id="veil"></div><aside id="panel"><div class="mtop"><button id="closeBtn">CLOSE</button></div><div class="rows"><div class="follow"></div></div></aside>`);

  /* menu rows: Home, the four products, Contact */
  const rowsEl=$('.rows');
  /* the four products show their logos instead of their names */
  const items=[{k:'home',name:'Home',sub:'Back to the start.',href:'index.html'}]
    .concat(CID.ORDER.map(k=>CID.PRODUCTS[k]).map(p=>({k:p.id,name:p.name,sub:p.menu,href:p.href,logo:p.logo,wide:p.wide})));
  items.push({k:'contact',name:'Contact',sub:'Tell me about your business.',href:'contact.html'});
  items.forEach(m=>rowsEl.insertAdjacentHTML('beforeend',
    `<a class="mrow ${m.k===cur?'cur':''}" href="${m.href}" aria-label="${m.name}"><span class="nm">${m.logo?`<img class="mlogo${m.wide?' wide':''}" src="${m.logo}" alt="${m.name}">`:m.name}</span><span class="sub">${m.sub}</span></a>`));

  /* open / close */
  const panel=$('#panel'),veil=$('#veil');
  function menu(o){
    panel.classList.toggle('on',o);
    veil.classList.toggle('on',o);
    document.body.classList.toggle('lock',o);
  }
  $('#menuBtn').onclick=()=>menu(true);
  $('#closeBtn').onclick=()=>menu(false);
  veil.onclick=()=>menu(false);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

  /* mouse-following highlight: jumps to the first row entered, then glides */
  const fb=$('.follow'),rows=[...rowsEl.querySelectorAll('.mrow')];
  let ty=0,th=0,cy=0,ch=0,inside=false;
  rowsEl.addEventListener('mousemove',e=>{
    const rb=rowsEl.getBoundingClientRect(),y=e.clientY-rb.top;
    const row=rows.find(r=>y>=r.offsetTop&&y<r.offsetTop+r.offsetHeight);
    if(!row)return;
    ty=row.offsetTop;th=row.offsetHeight;
    if(!inside){inside=true;fb.style.opacity=1;cy=ty;ch=th}
  });
  rowsEl.addEventListener('mouseleave',()=>{inside=false;fb.style.opacity=0});
  (function loop(){
    cy+=(ty-cy)*.2;ch+=(th-ch)*.2;
    fb.style.top=cy+'px';
    fb.style.height=Math.max(0,ch)+'px';
    requestAnimationFrame(loop);
  })();

  CID.roll();
  /* inner pages belong to their product from the first frame */
  if(CID.PRODUCTS[cur])CID.setChapter(cur);
};

/* the product whose chapter is on screen takes the top centre and the bottom counter; null gives them back to companyID */
let chapterNow;
CID.setChapter=function(k){
  if(k===chapterNow)return;
  chapterNow=k;
  document.body.classList.toggle('ch',!!k);
  document.querySelectorAll('#plogo .pl').forEach(a=>a.classList.toggle('on',a.dataset.k===k));
  const c=$('#chap');
  if(c&&k){
    const i=CID.ORDER.indexOf(k);
    c.textContent=`0${i+1} / 0${CID.ORDER.length} · ${CID.PRODUCTS[k].name}`;
  }
};

/* ---------- the seven sortID area icons, flying up like loose stars ----------
   each icon has its own depth: near ones are bigger, faster and slightly blurred,
   far ones are smaller, slower and a little dimmer.  x vw, depth, start delay, tilt */
CID.FLY=[[9,1.55,.02,-10],[27,.72,.12,12],[44,1.12,.05,8],[61,.82,.18,-6],[77,1.6,.09,14],[89,.92,0,-12],[35,1.3,.24,6]];
CID.flyIcons=function(host,base){
  base=base||84;
  const ics=CID.SORT_ICONS.map(([f,n])=>{
    const im=document.createElement('img');
    im.className='sico fly';im.src=`assets/${f}.webp`;im.alt=n;
    host.appendChild(im);
    return im;
  });
  ics.forEach((im,i)=>{
    const [x,z]=CID.FLY[i],s=Math.round(base*z);
    im.style.left=x+'vw';im.style.top='0';
    im.style.width=s+'px';im.style.height=s+'px';
    im.style.marginLeft=(-s/2)+'px';
    im.style.zIndex=Math.round(z*10);
    im.style.filter=z>1.3?`blur(${((z-1.3)*9).toFixed(1)}px)`:'none';
  });
  /* k runs from 0 (all below the screen) upward; it is not clamped, so the icons keep flying */
  return k=>ics.forEach((im,i)=>{
    const [x,z,dl,rot]=CID.FLY[i],kk=k-dl;
    const y=112-kk*(118*z+22);
    const sway=Math.sin(kk*3.2+i*1.7)*1.6;
    im.style.opacity=z<.85?.72:1;
    im.style.transform=`translate(${sway}vw,${y}vh) rotate(${rot+kk*26*(i%2?-1:1)}deg)`;
  });
};

/* ---------- inner page text blocks: two turns per block, photo and text swap in place ---------- */
/* the last turn of every page */
const TAIL=['Tailored to your business.','This is not a one-size-fits-all package. Alongside the ready-made product, the software can be tailored to you and flexed to fit your business.'];
CID.COPY={
  kus:[
    ['Everything in your pocket.','Employee number, today’s shift, break times, upcoming holidays and any payslip are one tap away. No more searching old emails or asking around.'],
    ['Know who is in today.','Managers see at a glance who is working and who is on leave. The roster lives in one place, under the company’s control.'],
    ['Get it right the first time.','Employees log extra hours, choose their machine each morning and make requests such as uniform or an employee letter. Payroll starts from correct records, not from paper.'],
    ['Holiday booking, without paper.','Employees pick days against the roster and send the request. The approver sees it instantly, and rules such as how many people can be off on one day are applied automatically.'],
    ['Roll call on the phone.','The manager’s message reaches every phone, with the day’s case count and shift targets. Nobody misses it.'],
    ['Notifications that do the shouting.','Break over, roster changed, new announcement or contract update: each one arrives as a recorded notification, so no one has to gather the team by voice.'],
    ['Learn it hands-on.','New starters learn the rules by dragging and dropping the answers themselves. The system explains a wrong answer on the spot, and tests are taken online, so assessment is more objective.'],
    ['One place for company life.','Announcements, events, condolences and celebrations, step challenges, games and open positions sit together in one app. Everyone sees the same opportunities, and belonging is easier to feel.'],
    ['Your data stays yours.','Messaging, logs and working hours stay inside the company’s own system. Nothing is shared through third-party apps, and every message is recorded.'],
    TAIL
  ],
  sort:[
    ['Every job has its period on record.','sortID keeps recurring provider jobs in one place: the painter, fire extinguisher checks, the electrician, cleaning. Enter each job once, and the system reminds you when it is due.'],
    ['Nothing slips.','Overdue jobs sit at the top of the home screen in red, with the number of days late. Upcoming jobs are listed by date, and critical ones stand out in colour.'],
    ['Every provider’s record in your hands.','Each provider’s page holds contact details, past and pending jobs, and estimate against actual time and cost. A trust level of weak, fair or reliable is shown, along with how often a job was postponed, and certificates and insurance are stored on the same page.'],
    ['All your records, in one window.','Every log and every record lives in one place, with no third-party apps needed. Your company’s data stays with you and is not scattered across other tools.'],
    ['Every job, with its proof.','Finished jobs close with documents and photos: certificates, reports, insurance. Cost and time are recorded for every job, so you can compare prices between providers and know what the next one should cost.'],
    TAIL
  ],
  relay:[
    ['Handover and task tracking, in one place.','Whoever finishes a shift records where the work stands. The next person opens it and carries on from there. Every assigned task is ticked off, and the manager sees who finished what, live.'],
    ['No job left half done.','Where work stopped and where it was handed over is confirmed with photos and documents, not memory. Whatever is unfinished lands clearly in front of the next person.'],
    ['Security.','One shift form fits a bar, a warehouse, an office or a site. Rounds are proven with time-stamped photos, incidents are logged as they happen, and the next shift starts with the risks already on the page.'],
    ['Cleaning.','Areas and checklists are set up once and stay saved. Each area is ticked off and photographed when done, and the manager sees progress across the whole site at a glance.'],
    ['Opening and closing.','Shops, cafés and bars get a fixed checklist to open, a handover list mid-day and a closing list at night. Windows, equipment, fridge settings and the till are checked and confirmed, so whoever takes over finds things exactly as left.'],
    TAIL
  ],
  tip:[
    ['Tips, shared your way.','tipID distributes electronic tips the way the business decides, in line with the law. Everyone can see how the pool was shared, and where their own share comes from.'],
    ['Policy and records, ready.','The tip policy, the written distribution notice and the records the law asks for are produced by the system. If an inspector asks, everything is already on file.'],
    ['Your split, your rules.','Set a percentage for each group, then adjust individuals within it. The system does the sums and every change is logged with who made it and when.'],
    ['Every team member sees their share.','Each person sees the total collected, the payout date and their own share, as a percentage and an amount. Past weeks sit alongside the roster, so earnings are easy to plan around.'],
    ['Cash, box and card, all in.','Tips from the till, the tip box and card payments are entered with their supporting documents. Extra contributions from the business appear as their own line.'],
    TAIL
  ]
};

/* one block per pair of turns: photo box on one side, text box on the other, alternating sides.
   photos are photos/in-<key>-<n>.jpg in the order of the text turns */
/* one block per pair of turns: photo box on one side, text box on the other, alternating sides.
   photos are photos/in-<key>-<n>.jpg in the order of the text turns */
CID.blocksHTML=function(key){
  const c=CID.COPY[key],P=CID.PRODUCTS[key];
  let h=`<style>
   .blk{position:relative;height:330vh;background:var(--bg)}
   .stg{position:absolute;left:0;right:0;top:0;height:100vh;overflow:hidden;background:var(--bg);will-change:transform}
   .stg .glow{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
   .bph{position:absolute;top:13vh;height:74vh;width:32vw;overflow:hidden;background:#15161a}
   .bph .pl{position:absolute;inset:0;overflow:hidden;will-change:clip-path}
   .bph .pl img{position:absolute;left:0;top:-7%;width:100%;height:114%;object-fit:cover;will-change:transform}
   .btx{position:absolute;top:0;bottom:0;width:36vw;display:flex;align-items:center}
   .btx .tp{position:absolute;left:0;right:0;will-change:opacity,transform}
   .btx h2{font-family:var(--serif);font-weight:400;font-size:clamp(32px,3.3vw,56px);line-height:1.06;letter-spacing:-.025em}
   .btx p{margin-top:26px;font-size:17px;line-height:1.65;max-width:30vw}
  </style>`;
  for(let i=0;i<c.length;i+=2){
    const b=i/2,left=b%2===0,pa=c[i],pb=c[i+1];
    h+=`<section class="blk" data-b="${b}"><div class="stg">
     <div class="glow" style="background:radial-gradient(ellipse 60% 70% at ${left?'0%':'100%'} 0%,${P.col}22,transparent 70%)"></div>
     <div class="bph" style="${left?'left':'right'}:8vw">
       <div class="pl"><img alt="" src="photos/in-${key}-${i+1}.jpg"></div>
       <div class="pl"><img alt="" src="photos/in-${key}-${i+2}.jpg"></div></div>
     <div class="btx" style="${left?'left':'right'}:${8+32+6}vw">
       <div class="tp"><h2>${pa[0]}</h2><p>${pa[1]}</p></div>
       <div class="tp"><h2>${pb[0]}</h2><p>${pb[1]}</p></div></div>
    </div></section>`;
  }
  return h;
};

/* ---------- calm inner page ----------
   the page scrolls smoothly: the content is a fixed layer moved by an eased copy of the scroll position.
   Blocks pin their stage while they play, then slide away at half speed under the next block */
CID.PC={kus:'#e6d3a6',sort:'#b4bbf5',relay:'#8fd8cf',tip:'#e4c49c'};
/* phones get flowing pages instead of pinned, scrubbed stages; crossing the line reloads into the other layout */
CID.MQ=matchMedia('(max-width: 760px)');
CID.MOBILE=CID.MQ.matches;
CID.MQ.addEventListener('change',()=>location.reload());
CID.innerPage=function(key){
  if(CID.MOBILE)return CID.innerPageMobile(key);
  const P=CID.PRODUCTS[key];
  document.documentElement.style.setProperty('--pc',CID.PC[key]);
  document.documentElement.style.setProperty('--pe',CID.PC[key]);
  CID.grain();
  CID.ui({current:key});
  const main=document.createElement('main');
  main.className='smooth';
  document.body.appendChild(main);
  const others=CID.ORDER.filter(k=>k!==key).map(k=>CID.PRODUCTS[k]);
  const sort=key==='sort';
  main.innerHTML=`
  <style>
   main.smooth{position:fixed;left:0;right:0;top:0;will-change:transform}
   main section{position:relative}
   .hero{height:100vh;overflow:hidden}
   .hero .hin{position:absolute;inset:0;will-change:transform}
   .hero .copy{position:absolute;left:7vw;bottom:15vh;max-width:46vw}
   .hero h1{font-family:var(--serif);font-weight:400;font-size:clamp(46px,5.6vw,98px);line-height:1.02;letter-spacing:-.03em}
   .hero h1 .ln{display:block}
   .hero p{margin-top:28px;font-size:18px;line-height:1.6;max-width:30vw}
   .hero .dim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.42) 0%,rgba(0,0,0,.22) 55%,rgba(0,0,0,.12) 100%);pointer-events:none}
   .areas{position:relative;height:130vh;overflow:hidden;background:var(--bg)}
   .areas .sky{position:absolute;left:0;right:0;top:0;height:100vh;display:flex;align-items:center;justify-content:center;will-change:transform}
   .areas h3{font-family:var(--serif);font-weight:400;font-size:clamp(34px,4.4vw,74px);line-height:1.1;letter-spacing:-.02em;text-align:center}
   .areas h3 .ln{display:block}
   #flyLayer{position:fixed;inset:0;z-index:30;pointer-events:none;overflow:hidden}
   .endsec{padding:14vh 7vw 18vh;background:var(--bg)}
   .endsec h2{font-family:var(--serif);font-weight:400;font-size:clamp(46px,6vw,104px);line-height:1;letter-spacing:-.03em}
   .endsec .row{margin-top:5vh;display:flex;gap:18px;align-items:center;flex-wrap:wrap}
   .endsec .more{margin-top:9vh;display:flex;gap:44px;font-size:22px;font-weight:700}
   .endsec .more a{color:rgba(236,232,225,.62);transition:color .35s}.endsec .more a:hover{color:var(--accent)}
   .rv{opacity:0;transform:translateY(26px);transition:opacity 1s ease,transform 1s ease}
   .rv.in{opacity:1;transform:none}
   .rv.d1{transition-delay:.12s}.rv.d2{transition-delay:.24s}.rv.d3{transition-delay:.36s}
  </style>
  <section class="hero"><div class="hin">
    <div class="photo"><div class="art" style="background:${P.art}">${CID.SIL[key]}</div><img alt="" src="${P.photo}"><div class="vig"></div></div>
    <div class="light" style="background:radial-gradient(ellipse 70% 60% at ${P.mirror?'100%':'0%'} 0%,${P.col}38,transparent 70%)"></div>
    <div class="dim"></div>
    <div class="copy">${P.logo?`<img class="plogo rv${P.wide?' wide':''}" src="${P.logo}" alt="${P.name}">`:''}
      <h1>${P.lines.map((l,i)=>`<span class="ln rv d${i}">${l}</span>`).join('')}</h1>
      <p class="rv d3">${P.sub}</p></div>
  </div></section>
  ${sort?`<section class="areas"><div class="sky"><h3 class="rv"><span class="ln">Seven areas,</span><span class="ln"><em>one record.</em></span></h3></div></section>`:''}
  ${CID.blocksHTML(key)}
  <section class="endsec">
    <h2 class="rv">Want it in <em>your</em> business?</h2>
    <div class="row rv d1"><a class="btn" href="contact.html">Contact</a><a class="btn" href="index.html">Back to home</a></div>
    <div class="more rv d2">${others.map(o=>`<a href="${o.href}">${o.name}</a>`).join('')}</div>
  </section>`;
  /* later sections lie on top of earlier ones */
  [...main.children].filter(n=>n.tagName==='SECTION').forEach((s,i)=>{s.style.zIndex=i+1});

  /* hero photo shows once loaded */
  const img=$('.hero img',main);
  img.onload=()=>img.classList.add('ok');
  if(img.complete)img.classList.add('ok');

  /* gentle reveal: hero on load, everything else when it comes into view */
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.2});
  main.querySelectorAll('.rv').forEach(n=>io.observe(n));
  setTimeout(()=>main.querySelectorAll('.hero .rv').forEach(n=>n.classList.add('in')),150);

  /* the page height follows the content */
  function size(){document.body.style.height=main.offsetHeight+'px'}
  size();
  addEventListener('resize',size);
  document.fonts&&document.fonts.ready.then(size);
  addEventListener('load',size);

  const hin=$('.hero .hin',main),hcopy=$('.hero .copy',main);
  const ar=$('.areas',main),sky=ar&&$('.sky',ar);
  /* sortID: the seven icons fly on a layer above everything, over the hero photo as it leaves */
  let fly=null,flyLayer=null;
  if(ar){
    flyLayer=document.createElement('div');flyLayer.id='flyLayer';
    document.body.appendChild(flyLayer);
    fly=CID.flyIcons(flyLayer,96);
  }
  const bl=[...main.querySelectorAll('.blk')].map(sec=>{
    const [pa,pb]=sec.querySelectorAll('.pl'),[ta,tb]=sec.querySelectorAll('.tp');
    return {sec,stg:$('.stg',sec),pa,pb,ta,tb,ph:$('.bph',sec),tx:$('.btx',sec)};
  });
  let cur=scrollY;
  (function loop(){
    const vh=innerHeight;
    cur+=(scrollY-cur)*.085;
    if(Math.abs(scrollY-cur)<.2)cur=scrollY;
    main.style.transform=`translate3d(0,${-cur}px,0)`;
    /* the hero photo drifts up at half speed, its words a little faster, while the next section covers it */
    const hc=Math.min(cur,vh);
    hin.style.transform=`translate3d(0,${hc*.5}px,0)`;
    hcopy.style.transform=`translate3d(0,${-hc*.22}px,0)`;
    if(ar){
      /* the icons start with the first scroll, over the hero, and are gone soon after the title is centred */
      const k=cur/vh*.95;
      flyLayer.style.display=k<2.4?'block':'none';
      if(k<2.4)fly(k);
      const top=ar.offsetTop,H=ar.offsetHeight,rel=cur-top;
      if(rel>-vh&&rel<H)sky.style.transform=`translate3d(0,${clamp(rel,0,H-vh)}px,0)`;
    }
    bl.forEach(b=>{
      const top=b.sec.offsetTop,H=b.sec.offsetHeight,rel=cur-top;
      if(rel<-vh||rel>H)return;
      /* pinned while it plays, then it slides away at half speed under the next block */
      const pin=clamp(rel,0,H-vh),out=Math.max(0,rel-(H-vh));
      b.stg.style.transform=`translate3d(0,${pin+out*.5}px,0)`;
      /* inside the leaving stage the photo and the words move at their own speeds */
      b.ph.style.transform=`translate3d(0,${-out*.12}px,0)`;
      b.tx.style.transform=`translate3d(0,${-out*.3}px,0)`;
      const p=clamp(rel/(H-vh)),t=seg(p,.34,.64);
      b.pb.style.clipPath=`inset(${(1-t)*100}% 0 0 0)`;
      b.pb.firstElementChild.style.transform=`translateY(${(1-t)*-9}%)`;
      b.pa.firstElementChild.style.transform=`translateY(${lerp(0,7,t)}%)`;
      b.ta.style.opacity=1-seg(t,0,.5);
      b.ta.style.transform=`translateY(${-t*5}vh)`;
      b.tb.style.opacity=seg(t,.5,1);
      b.tb.style.transform=`translateY(${(1-t)*5}vh)`;
    });
    requestAnimationFrame(loop);
  })();
  CID.roll(main);
};
})();

/* ---------- inner page on a phone: the same words and photos in one column ----------
   lines open behind a mask, pieces rise in as they arrive and photos drift a little inside their frames */
CID.innerPageMobile=function(key){
  const P=CID.PRODUCTS[key],c=CID.COPY[key];
  const root=document.documentElement;
  root.style.setProperty('--pc',CID.PC[key]);root.style.setProperty('--pe',CID.PC[key]);
  document.body.classList.add('m');
  CID.grain();
  CID.ui({current:key});
  const others=CID.ORDER.filter(k=>k!==key).map(k=>CID.PRODUCTS[k]);
  const mk=l=>`<span class="mk"><span>${l}</span></span>`;
  const main=document.createElement('main');
  main.className='mpage';
  main.innerHTML=`
  <section class="mi-hero"><div class="mph rv" style="aspect-ratio:4/5"><img alt="" src="photos/${key}-hero.jpg"></div>
    <div class="mi-copy"><img class="rv" src="${P.logo}" alt="${P.name}"><h1>${P.lines.map(mk).join('')}</h1><p class="mp rv">${P.sub}</p></div></section>
  ${key==='sort'?`<section class="mi-areas"><h2>${mk('Seven areas,')}${mk('<em>one record.</em>')}</h2></section>`:''}
  ${c.map((t,i)=>`<section class="mi-turn">${i<c.length-1?`<div class="mph rv" style="aspect-ratio:${i%2?'4/5':'4/3'}"><img alt="" loading="lazy" src="photos/in-${key}-${i+1}.jpg"></div>`:''}<h2>${mk(t[0])}</h2><p class="mp rv">${t[1]}</p></section>`).join('')}
  <section class="mi-end"><h2>${mk('Want it in <em>your</em>')}${mk('business?')}</h2>
    <div class="row rv"><a class="btn" href="contact.html">Contact</a><a class="btn" href="index.html">Back to home</a></div>
    <div class="more rv">${others.map(o=>`<a href="${o.href}"><img src="${o.logo}" alt="">${o.name}</a>`).join('')}</div></section>`;
  document.body.appendChild(main);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.18,rootMargin:'0px 0px -6% 0px'});
  main.querySelectorAll('.rv,.mk').forEach(n=>io.observe(n));
  main.querySelectorAll('h1,h2').forEach(hd=>hd.querySelectorAll('.mk>span').forEach((s,i)=>{s.style.transitionDelay=(i*.09)+'s'}));
  const imgs=[...main.querySelectorAll('.mph img')];
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)(function drift(){
    const vh=innerHeight;
    imgs.forEach(im=>{
      const r=im.parentNode.getBoundingClientRect();
      if(r.bottom<0||r.top>vh)return;
      im.style.transform=`translate3d(0,${(-((r.top+r.height/2)/vh-.5)*7).toFixed(2)}%,0)`;
    });
    requestAnimationFrame(drift);
  })();
  CID.roll(main);
};
