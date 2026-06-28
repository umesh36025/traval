/* ================================================================
   SWARAJYA TRAVELS — Main JS v5.0
   Full Feature Build: 3-lang, Calendar, Bookings, Tracking, etc.
   ================================================================ */
(function(){
'use strict';

/* ── STORAGE KEYS ── */
const K={
  CARS:'st_cars', PKGS:'st_packages', ENQ:'st_enquiries',
  BOOKINGS:'st_bookings', REVIEWS:'st_reviews', MAINT:'st_maint',
  POPUP_SEEN:'st_popup_seen', ABANDONED:'st_abandoned'
};

/* ── DEFAULT DATA ── */
const DEFAULT_CARS=[
  {id:'c1',name:'Maruti Swift Dzire',sub:'Sedan • AC • 4+1 Seater',emoji:'🚗',photos:[],gradient:'linear-gradient(135deg,#1a2a6c,#2e4482)',tags:['AC','4 Seater','Sedan','Fuel Efficient','GPS'],desc:'Ideal for families and couples. Comfortable sedan with AC, GPS and spacious boot.',pricing:[['Local (4 hrs/40 km)','₹700'],['Full Day (8 hrs/80 km)','₹1,200'],['Nashik → Mumbai','₹2,800'],['Nashik → Shirdi','₹1,500'],['Nashik → Pune','₹3,000'],['Per KM (extra)','₹12/km']]},
  {id:'c2',name:'Toyota Innova Crysta',sub:'MUV • AC • 6+1 Seater',emoji:'🚙',photos:[],gradient:'linear-gradient(135deg,#4a1942,#7b2d6e)',tags:['AC','6 Seater','MUV','Premium','Extra Luggage'],desc:'Best for groups. Premium MUV with extra legroom, luggage space and comfort.',pricing:[['Local (4 hrs/40 km)','₹1,200'],['Full Day (8 hrs/80 km)','₹2,000'],['Nashik → Mumbai','₹4,500'],['Nashik → Shirdi','₹2,500'],['Nashik → Pune','₹4,200'],['Per KM (extra)','₹18/km']]}
];
const DEFAULT_PKGS=[
  {id:'p1',cat:'kumbh',name:'Kumbh Mela Pilgrim Welcome Package',emoji:'🔱',badge:'Kumbh Special',duration:'Full Day (10–12 hrs)',capacity:'Up to 6 people',price:'₹2,500',gradient:'linear-gradient(135deg,#7b0d1e,#d62828)',desc:'Airport/railway pickup, ghat darshan, Trimbakeshwar temple, return drop.',includes:'AC car,Experienced driver,All major ghats,Trimbakeshwar darshan',photos:[]},
  {id:'p2',cat:'kumbh',name:'Multi-Day Kumbh Mela Package',emoji:'🛕',badge:'Kumbh Special',duration:'2–3 Days',capacity:'Up to 6 people',price:'₹5,500',gradient:'linear-gradient(135deg,#922b21,#e74c3c)',desc:'Daily ghat visits, Trimbakeshwar puja, Nashik darshan, accommodation assistance.',includes:'Daily pickup/drop,All ghats,Accommodation help,Flexible timing',photos:[]},
  {id:'p3',cat:'outdoor',name:'Nashik to Shirdi One-Day Tour',emoji:'🕌',badge:'Pilgrimage',duration:'10–12 hrs',capacity:'Up to 6 people',price:'₹3,000',gradient:'linear-gradient(135deg,#1a5276,#2e86c1)',desc:'Full day Shirdi darshan — Sai Baba temple, Dwarkamai, Chavadi, Shani Shingnapur optional.',includes:'AC car,Driver,Return trip,Shani Shingnapur add-on',photos:[]},
  {id:'p4',cat:'outdoor',name:'Saputara Hill Station Day Trip',emoji:'⛰️',badge:'Nature',duration:'10–12 hrs',capacity:'Up to 6 people',price:'₹3,500',gradient:'linear-gradient(135deg,#1e8449,#27ae60)',desc:'Saputara lake, sunrise point, garden, tribal museum.',includes:'AC car,Scenic mountain route,Flexible stops,Return',photos:[]},
  {id:'p5',cat:'outdoor',name:'Nashik Wine Country Tour',emoji:'🍷',badge:'Experience',duration:'Half or Full Day',capacity:'Up to 6 people',price:'₹1,800',gradient:'linear-gradient(135deg,#6c3483,#9b59b6)',desc:"Visit Sula Vineyards, York Winery, Fratelli Wines.",includes:'AC car,Multiple winery visits,Custom timing',photos:[]},
  {id:'p6',cat:'outdoor',name:'Waterfalls & Trekking Day Trip',emoji:'💧',badge:'Trekking',duration:'8–10 hrs',capacity:'Up to 6 people',price:'₹2,200',gradient:'linear-gradient(135deg,#0d7377,#14a085)',desc:'Dugarwadi waterfall, Anjaneri trek, Brahmagiri or Kalsubai.',includes:'AC car,Multiple spots,Local guide knowledge,Return',photos:[]},
  {id:'p7',cat:'indoor',name:'Nashik Heritage & Temple Tour',emoji:'🏛️',badge:'Local Tour',duration:'6–8 hrs',capacity:'Up to 6 people',price:'₹1,500',gradient:'linear-gradient(135deg,#7d6608,#d4ac0d)',desc:'Ramkund, Kalaram Temple, Coin Museum, Pandav Leni caves, Muktidham.',includes:'AC car,All key temples,Heritage sites,Flexible itinerary',photos:[]},
  {id:'p8',cat:'indoor',name:'Trimbakeshwar Darshan',emoji:'🛕',badge:'Pilgrimage',duration:'4–5 hrs',capacity:'Up to 6 people',price:'₹1,200',gradient:'linear-gradient(135deg,#784212,#ca6f1e)',desc:'Trimbakeshwar Jyotirlinga, Brahmagiri hill, Godavari source.',includes:'AC car,28 km from Nashik,Return included,Early morning available',photos:[]},
  {id:'p9',cat:'oneside',name:'Nashik → Mumbai Drop',emoji:'🚌',badge:'One-Way',duration:'~3 hrs',capacity:'',price:'₹2,800',gradient:'linear-gradient(135deg,#1a1a2e,#16213e)',desc:'AC cab Nashik to Mumbai (170 km). Door-to-door service.',includes:'AC car,Toll included,Luggage space,Any time pickup',photos:[]},
  {id:'p10',cat:'oneside',name:'Nashik → Pune Drop',emoji:'🚗',badge:'One-Way',duration:'~3.5 hrs',capacity:'',price:'₹3,000',gradient:'linear-gradient(135deg,#154360,#1a5276)',desc:'Direct cab Nashik to Pune (210 km).',includes:'AC car,Express highway,Luggage,Flexible pickup',photos:[]},
  {id:'p11',cat:'oneside',name:'Nashik → Shirdi Drop',emoji:'🕌',badge:'One-Way',duration:'~2 hrs',capacity:'',price:'₹1,500',gradient:'linear-gradient(135deg,#4a235a,#7d3c98)',desc:'Reliable cab Nashik to Shirdi (90 km).',includes:'AC car,On-time pickup,Any hour',photos:[]},
  {id:'p12',cat:'oneside',name:'Nashik → Aurangabad Drop',emoji:'🏯',badge:'One-Way',duration:'~4 hrs',capacity:'',price:'₹3,500',gradient:'linear-gradient(135deg,#0e3b29,#117a65)',desc:'Cab to Aurangabad — Ajanta/Ellora gateway. 240 km.',includes:'AC car,Toll included,Door-to-door',photos:[]}
];
const DEFAULT_MAINT=[
  {carId:'c1',name:'Maruti Swift Dzire',lastService:'2024-11-01',nextService:'2025-05-01',lastKm:45000,nextKm:50000,notes:'Engine oil, filter change'},
  {carId:'c2',name:'Toyota Innova Crysta',lastService:'2024-12-15',nextService:'2025-06-15',lastKm:62000,nextKm:67000,notes:'Tyre rotation, brake check'}
];

/* ── STORAGE HELPERS ── */
const get=k=>JSON.parse(localStorage.getItem(k)||'[]');
const set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const getCars=()=>get(K.CARS);
const getPkgs=()=>get(K.PKGS);
const getEnqs=()=>get(K.ENQ);
const getBookings=()=>get(K.BOOKINGS);
const setEnqs=v=>set(K.ENQ,v);
const setBookings=v=>set(K.BOOKINGS,v);

function initStorage(){
  if(!localStorage.getItem(K.CARS)) set(K.CARS,DEFAULT_CARS);
  if(!localStorage.getItem(K.PKGS)) set(K.PKGS,DEFAULT_PKGS);
  if(!localStorage.getItem(K.ENQ))  set(K.ENQ,[]);
  if(!localStorage.getItem(K.BOOKINGS)) set(K.BOOKINGS,[]);
  if(!localStorage.getItem(K.MAINT)) set(K.MAINT,DEFAULT_MAINT);
}
initStorage();

/* ── MOBILE NAV ── */
const hamburger=document.getElementById('hamburger'),mainNav=document.getElementById('mainNav');
if(hamburger&&mainNav){
  hamburger.addEventListener('click',()=>{const o=mainNav.classList.toggle('open');hamburger.classList.toggle('open',o);hamburger.setAttribute('aria-expanded',String(o));});
  mainNav.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mainNav.classList.remove('open');hamburger.classList.remove('open');hamburger.setAttribute('aria-expanded','false');}));
}

/* ── STICKY HEADER ── */
const siteHeader=document.getElementById('siteHeader');
if(siteHeader) window.addEventListener('scroll',()=>siteHeader.classList.toggle('scrolled',window.scrollY>10),{passive:true});

/* ── 3-LANGUAGE TOGGLE (EN / मराठी / हिं) ── */
const langBtn=document.getElementById('langToggle');
const LANGS=['en','mr','hi'];
const LANG_LABELS=['EN / मराठी / हिं','मराठी / हिं / EN','हिं / EN / मराठी'];
let langIdx=0;
function applyLang(idx){
  const l=LANGS[idx];
  ['en','mr','hi'].forEach(lg=>{
    document.querySelectorAll('.t-'+lg).forEach(el=>{
      el.classList.toggle('hidden',lg!==l);
    });
    // backward compat with old lang-en / lang-hi classes
    if(lg==='en')  document.querySelectorAll('.lang-en').forEach(el=>el.classList.toggle('hidden',l!=='en'));
    if(lg==='hi')  document.querySelectorAll('.lang-hi').forEach(el=>el.classList.toggle('hidden',l!=='hi'));
  });
  if(langBtn) langBtn.textContent=LANG_LABELS[idx];
}
if(langBtn){
  langBtn.addEventListener('click',()=>{ langIdx=(langIdx+1)%3; applyLang(langIdx); });
}
applyLang(0); // start English

/* ── HERO SLIDER ── */
const heroSlides=document.querySelectorAll('.hero-slide');
const heroDotsEl=document.getElementById('heroDots');
const heroCurrentNum=document.getElementById('heroCurrentNum');
const heroTotalNum=document.getElementById('heroTotalNum');
let hIdx=0,hTimer;
window.heroGo=function(n){
  heroSlides[hIdx].classList.remove('active');
  hIdx=(n+heroSlides.length)%heroSlides.length;
  heroSlides[hIdx].classList.add('active');
  if(heroDotsEl) heroDotsEl.querySelectorAll('.hero-dot').forEach((d,i)=>d.classList.toggle('active',i===hIdx));
  if(heroCurrentNum) heroCurrentNum.textContent=hIdx+1;
};
if(heroSlides.length){
  if(heroTotalNum) heroTotalNum.textContent=heroSlides.length;
  if(heroDotsEl) heroDotsEl.innerHTML=[...heroSlides].map((_,i)=>`<button class="hero-dot${i===0?' active':''}" onclick="heroGo(${i})" aria-label="Slide ${i+1}"></button>`).join('');
  hTimer=setInterval(()=>window.heroGo(hIdx+1),5500);
  const prev=document.getElementById('heroPrev'),next=document.getElementById('heroNext');
  if(prev) prev.addEventListener('click',()=>{clearInterval(hTimer);window.heroGo(hIdx-1);hTimer=setInterval(()=>window.heroGo(hIdx+1),5500);});
  if(next) next.addEventListener('click',()=>{clearInterval(hTimer);window.heroGo(hIdx+1);hTimer=setInterval(()=>window.heroGo(hIdx+1),5500);});
  let tx=0;
  const heroEl=document.querySelector('.hero');
  if(heroEl){
    heroEl.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});
    heroEl.addEventListener('touchend',e=>{const d=tx-e.changedTouches[0].clientX;if(Math.abs(d)>40){clearInterval(hTimer);window.heroGo(d>0?hIdx+1:hIdx-1);hTimer=setInterval(()=>window.heroGo(hIdx+1),5500);}},{passive:true});
  }
}

/* ── LIGHTBOX ── */
let lbPhotos=[],lbIdx=0;
window.openLightbox=function(photos,idx){lbPhotos=photos;lbIdx=idx||0;const lb=document.getElementById('lightbox');if(!lb)return;renderLb();lb.classList.remove('hidden');document.body.style.overflow='hidden';};
window.closeLightbox=function(){const lb=document.getElementById('lightbox');if(lb)lb.classList.add('hidden');document.body.style.overflow='';};
window.lightboxPrev=function(){lbIdx=(lbIdx-1+lbPhotos.length)%lbPhotos.length;renderLb();};
window.lightboxNext=function(){lbIdx=(lbIdx+1)%lbPhotos.length;renderLb();};
function renderLb(){
  const img=document.getElementById('lbImg'),dots=document.getElementById('lbDots'),cnt=document.getElementById('lbCount');
  if(img)img.src=lbPhotos[lbIdx];if(cnt)cnt.textContent=(lbIdx+1)+' / '+lbPhotos.length;
  if(dots)dots.innerHTML=lbPhotos.map((_,i)=>`<button class="lb-dot${i===lbIdx?' active':''}" onclick="lbIdx=${i};renderLb()" aria-label="Photo ${i+1}"></button>`).join('');
}
window.renderLb=renderLb;
document.addEventListener('keydown',e=>{if(!document.getElementById('lightbox')||document.getElementById('lightbox').classList.contains('hidden'))return;if(e.key==='ArrowLeft')window.lightboxPrev();if(e.key==='ArrowRight')window.lightboxNext();if(e.key==='Escape')window.closeLightbox();});

/* ── QUICK SEARCH ── */
window.quickSearch=function(){
  const svc=document.getElementById('qsService'),dest=document.getElementById('qsDest');
  const s=svc?svc.value:'',d=dest?dest.value:'';
  let filter='all';
  if(s.toLowerCase().includes('kumbh'))filter='kumbh';
  else if(s.toLowerCase().includes('outdoor')||s.toLowerCase().includes('tour'))filter='outdoor';
  else if(s.toLowerCase().includes('local')||s.toLowerCase().includes('sightseeing'))filter='indoor';
  else if(s.toLowerCase().includes('one-way')||s.toLowerCase().includes('drop'))filter='oneside';
  if(d) window.location.href='packages.html?search='+encodeURIComponent(d)+'#'+filter;
  else window.location.href='packages.html#'+filter;
};

/* ── RENDER CARS ── */
const carFleet=document.getElementById('carFleet');
if(carFleet){
  const cars=getCars();
  if(!cars.length){carFleet.innerHTML='<p style="text-align:center;color:#aaa;padding:60px;grid-column:1/-1;">No cars listed. Please call us.</p>';}
  else{
    carFleet.innerHTML=cars.map(car=>{
      const pj=JSON.stringify(car.photos||[]);
      const hasP=car.photos&&car.photos.length>0;
      const thumb=hasP
        ?`<div class="car-thumb"><img src="${car.photos[0]}" alt="${car.name}" onclick='window.openLightbox(${pj},0)' loading="lazy"/>${car.photos.length>1?`<div class="car-thumb-strip">${car.photos.slice(1,4).map((p,i)=>`<img src="${p}" onclick='window.openLightbox(${pj},${i+1})' alt=""/>`).join('')}${car.photos.length>4?`<div class="car-more" onclick='window.openLightbox(${pj},4)'>+${car.photos.length-4}</div>`:''}</div>`:''}</div>`
        :`<div class="car-thumb"><div class="car-thumb-fallback" style="background:${car.gradient||'linear-gradient(135deg,#1a2a6c,#2e4482)'};">${car.emoji||'🚗'}</div></div>`;
      const tags=(car.tags||[]).map(t=>`<span class="car-tag">${t}</span>`).join('');
      const rows=(car.pricing||[]).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');
      const wa=`Hi%2C+I+want+to+book+${encodeURIComponent(car.name)}+in+Nashik`;
      return `<div class="car-card reveal" data-carid="${car.id}">
        ${thumb}
        <div class="car-info">
          <h3>${car.name}</h3>
          <p class="car-sub">${car.sub||''}</p>
          ${car.desc?`<p class="car-desc">${car.desc}</p>`:''}
          <div class="car-tags">${tags}</div>
          <table class="pricing-table"><thead><tr><th>Trip Type</th><th>Rate</th></tr></thead><tbody>${rows}</tbody></table>
          <div class="car-btns">
            <a href="https://wa.me/919270599596?text=${wa}" class="btn btn-wa btn-sm" target="_blank">💬 Book on WhatsApp</a>
            <a href="tel:+919270599596" class="btn btn-orange btn-sm">📞 Call Now</a>
            <a href="car-rental.html#availability" class="btn btn-outline btn-sm">📅 Check Availability</a>
          </div>
        </div>
      </div>`;
    }).join('');
    revealAll(carFleet.querySelectorAll('.car-card'));
  }
}

/* ── RENDER PACKAGES ── */
const packagesGrid=document.getElementById('packagesGrid');
if(packagesGrid){
  let currentFilter='all',srchVal='';
  // Read URL search param
  const urlSrch=new URLSearchParams(window.location.search).get('search');
  if(urlSrch) srchVal=urlSrch.toLowerCase();

  function renderPkgs(){
    let pkgs=getPkgs();
    if(currentFilter!=='all') pkgs=pkgs.filter(p=>p.cat===currentFilter);
    if(srchVal) pkgs=pkgs.filter(p=>p.name.toLowerCase().includes(srchVal)||(p.desc||'').toLowerCase().includes(srchVal));
    if(!pkgs.length){packagesGrid.innerHTML='<p style="text-align:center;color:#aaa;padding:60px;grid-column:1/-1;">No packages found.</p>';return;}
    packagesGrid.innerHTML=pkgs.map(p=>{
      const pj=JSON.stringify(p.photos||[]);
      const hasPhoto=p.photos&&p.photos.length>0;
      const thumb=hasPhoto
        ?`<div class="pkg-thumb" onclick='window.openLightbox(${pj},0)'><img src="${p.photos[0]}" alt="${p.name}" loading="lazy"/>${p.badge?`<span class="pkg-badge">${p.badge}</span>`:''} ${p.photos.length>1?`<span class="pkg-photo-count">📷 ${p.photos.length}</span>`:''}</div>`
        :`<div class="pkg-thumb"><div class="pkg-thumb-fallback" style="background:${p.gradient||'#d62828'}">${p.emoji||'📦'}</div>${p.badge?`<span class="pkg-badge">${p.badge}</span>`:''}</div>`;
      const inc=(p.includes||'').split(',').filter(Boolean).map(s=>`<span class="pkg-inc-chip">✅ ${s.trim()}</span>`).join('');
      const wa=`Hi%2C+I+want+to+book+${encodeURIComponent(p.name)}`;
      const catLabel=p.cat==='kumbh'?'🔱 Kumbh Mela':p.cat==='outdoor'?'🏞️ Outdoor':p.cat==='indoor'?'🏛️ Local Sightseeing':'🛣️ One-Way Drop';
      return `<div class="pkg-card reveal" data-pkgid="${p.id}">
        ${thumb}
        <div class="pkg-body">
          <div class="pkg-cat">${catLabel}</div>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="pkg-meta">${p.duration?`<span>⏱ ${p.duration}</span>`:''}${p.capacity?`<span>👥 ${p.capacity}</span>`:''}</div>
          <div class="pkg-price-row"><span class="pkg-price">Starting ${p.price}</span></div>
          ${inc?`<div class="pkg-includes">${inc}</div>`:''}
          <div class="pkg-card-btns">
            <a href="https://wa.me/919270599596?text=${wa}" class="btn btn-red btn-sm" target="_blank">💬 Enquire</a>
            <a href="tel:+919270599596" class="btn btn-orange btn-sm">📞 Call</a>
          </div>
        </div>
      </div>`;
    }).join('');
    revealAll(packagesGrid.querySelectorAll('.pkg-card'));
  }

  document.querySelectorAll('.pkg-tab,.filter-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.pkg-tab,.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active'); currentFilter=btn.dataset.filter||'all'; renderPkgs();
    });
  });
  const srchEl=document.getElementById('pkgSearch');
  if(srchEl){srchEl.value=urlSrch||'';srchEl.addEventListener('input',e=>{srchVal=e.target.value.toLowerCase().trim();renderPkgs();});}

  const hash=window.location.hash.replace('#','');
  if(hash){const m=document.querySelector(`[data-filter="${hash}"]`);if(m)m.click();else renderPkgs();}
  else renderPkgs();
}

/* ── LIVE AVAILABILITY CALENDAR ── */
const availCalEl=document.getElementById('availCalendar');
const availMonthEl=document.getElementById('calMonthYear');
if(availCalEl){
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let calDate=new Date(); calDate.setDate(1);
  let selectedDate=null;

  function getBookedDates(){
    const bookings=getBookings();
    const booked={};// date-string -> [{carId,name}]
    bookings.forEach(b=>{
      if(!b.date) return;
      if(!booked[b.date]) booked[b.date]=[];
      booked[b.date].push({carId:b.carId,name:b.customerName});
    });
    return booked;
  }

  function renderCalendar(){
    const booked=getBookedDates();
    const year=calDate.getFullYear(), month=calDate.getMonth();
    if(availMonthEl) availMonthEl.textContent=MONTHS[month]+' '+year;
    const firstDay=new Date(year,month,1).getDay();
    const daysInMonth=new Date(year,month+1,0).getDate();
    const today=new Date(); today.setHours(0,0,0,0);
    let html=DAYS.map(d=>`<div class="cal-day-name">${d}</div>`).join('');
    for(let i=0;i<firstDay;i++) html+=`<div class="cal-day empty"></div>`;
    for(let d=1;d<=daysInMonth;d++){
      const dateStr=`${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const dayDate=new Date(year,month,d); dayDate.setHours(0,0,0,0);
      const isPast=dayDate<today;
      const isToday=dayDate.getTime()===today.getTime();
      const isSelected=dateStr===selectedDate;
      const bookedList=booked[dateStr]||[];
      const totalCars=getCars().length||2;
      let cls='cal-day';
      if(isPast) cls+=' past';
      else if(isToday) cls+=' today';
      if(isSelected) cls+=' selected';
      if(!isPast){
        if(bookedList.length===0) cls+=' available';
        else if(bookedList.length>=totalCars) cls+=' booked';
        else cls+=' partial';
      }
      const clickFn=(!isPast)?`onclick="selectDate('${dateStr}')"`: '';
      html+=`<div class="${cls}" ${clickFn} title="${dateStr}">${d}</div>`;
    }
    availCalEl.innerHTML=html;
  }

  window.selectDate=function(dateStr){
    selectedDate=dateStr;
    renderCalendar();
    showAvailResult(dateStr);
  };

  function showAvailResult(dateStr){
    const resultEl=document.getElementById('availResult');
    const bookFormEl=document.getElementById('quickBookForm');
    if(!resultEl) return;
    const booked=getBookedDates();
    const bookedList=booked[dateStr]||[];
    const cars=getCars();
    const d=new Date(dateStr);
    const dateLabel=d.toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
    let html=`<h4 style="font-size:.92rem;font-weight:700;margin-bottom:14px;">📅 ${dateLabel}</h4>`;
    cars.forEach(car=>{
      const isBooked=bookedList.some(b=>b.carId===car.id);
      html+=`<div class="avail-car-row ${isBooked?'busy':'free'}">
        <div class="avail-car-emoji">${car.emoji||'🚗'}</div>
        <div class="avail-car-info">
          <strong>${car.name}</strong>
          <small>${car.sub||''}</small>
        </div>
        <span class="avail-status-badge ${isBooked?'busy':'free'}">${isBooked?'❌ Booked':'✅ Available'}</span>
      </div>`;
    });
    const anyFree=cars.some(car=>!bookedList.some(b=>b.carId===car.id));
    if(anyFree){
      html+=`<button class="btn btn-red btn-full" style="margin-top:12px;" onclick="document.getElementById('quickBookForm').style.display='block';document.getElementById('qbDate').value='${dateStr}'">📋 Book This Date →</button>`;
    } else {
      html+=`<div style="background:rgba(231,76,60,.08);border:1px solid rgba(231,76,60,.2);border-radius:8px;padding:12px;margin-top:12px;font-size:.84rem;color:#c0392b;text-align:center;">😔 All cars booked on this date. <a href="tel:+919270599596" style="font-weight:700;color:#c0392b;">Call us</a> for alternatives.</div>`;
    }
    resultEl.innerHTML=html;
    if(bookFormEl&&anyFree) bookFormEl.style.display='block';
    else if(bookFormEl) bookFormEl.style.display='none';
  }

  document.getElementById('calPrev')&&document.getElementById('calPrev').addEventListener('click',()=>{calDate.setMonth(calDate.getMonth()-1);renderCalendar();});
  document.getElementById('calNext')&&document.getElementById('calNext').addEventListener('click',()=>{calDate.setMonth(calDate.getMonth()+1);renderCalendar();});
  renderCalendar();
}

/* ── QUICK BOOKING (from calendar) ── */
const qbDateInput=document.getElementById('qbDate');
window.confirmQuickBooking=function(){
  const name=(document.getElementById('qbName')||{value:''}).value.trim();
  const phone=(document.getElementById('qbPhone')||{value:''}).value.trim();
  const trip=(document.getElementById('qbTrip')||{value:''}).value.trim();
  const pax=(document.getElementById('qbPax')||{value:''}).value;
  const date=selectedDate||(qbDateInput?qbDateInput.value:'');
  if(!name||!phone||!date){alert('Please fill name, phone and select a date.');return;}
  if(!/^[6-9]\d{9}$/.test(phone.replace(/\D/g,''))){alert('Please enter a valid 10-digit mobile number.');return;}

  // Auto-assign free car
  const booked=getBookedDates?getBookedDates():{};
  const bookedOnDate=(booked[date]||[]).map(b=>b.carId);
  const cars=getCars();
  const freeCar=cars.find(c=>!bookedOnDate.includes(c.id));
  if(!freeCar){alert('No cars available on this date. Please choose another date.');return;}

  const bookingId='BK'+Date.now();
  const booking={
    id:bookingId, customerName:name, phone, date, trip, pax,
    carId:freeCar.id, carName:freeCar.name,
    status:'confirmed', ts:new Date().toLocaleString('en-IN'),
    statusHistory:[{status:'confirmed',ts:new Date().toLocaleString('en-IN')}]
  };
  const bookings=getBookings();
  bookings.push(booking);
  setBookings(bookings);

  // Save as enquiry too
  const enqs=getEnqs();
  enqs.push({name,phone,service:'Car Rental',date,people:pax,message:trip+' | Car: '+freeCar.name,ts:new Date().toLocaleString('en-IN')});
  setEnqs(enqs);

  // WhatsApp confirmation
  const waText=`*Booking Confirmed!*%0AID: ${bookingId}%0AName: ${encodeURIComponent(name)}%0ADate: ${date}%0ACar Assigned: ${encodeURIComponent(freeCar.name)}%0ATrip: ${encodeURIComponent(trip||'To be confirmed')}%0A%0ATrack your trip at: ${encodeURIComponent(window.location.origin+'/car-rental.html#trackTrip')}`;
  showSiteToast('✅ Booked! '+freeCar.emoji+' '+freeCar.name+' assigned. Opening WhatsApp…','green');
  setTimeout(()=>window.open(`https://wa.me/919270599596?text=${waText}`,'_blank'),1200);
  document.getElementById('quickBookForm').style.display='none';
  renderCalendar();
  showAvailResult(date);
};
// expose for car-rental page
window.selectDate=window.selectDate||function(){};
window.getBookedDates=window.getBookedDates||function(){return {};};

/* ── TRIP STATUS TRACKER ── */
const TRIP_STATUSES=['confirmed','assigned','onway','started','completed'];
const TRIP_LABELS={confirmed:'✅ Booking Confirmed',assigned:'🚗 Driver Assigned',onway:'🏎️ Driver On the Way',started:'🟢 Trip Started',completed:'🏁 Trip Completed'};

window.trackTrip=function(){
  const phone=(document.getElementById('trackPhone')||{value:''}).value.trim();
  const resultEl=document.getElementById('trackResult');
  if(!resultEl) return;
  if(!phone){resultEl.innerHTML='<p style="color:#c0392b;font-size:.85rem;">Enter your phone number.</p>';return;}
  const digits=phone.replace(/\D/g,'');
  const bookings=getBookings();
  const myTrips=bookings.filter(b=>b.phone&&b.phone.replace(/\D/g,'').includes(digits.slice(-8)));
  if(!myTrips.length){
    resultEl.innerHTML=`<div class="trip-status-card"><p style="color:#aaa;text-align:center;font-size:.88rem;">No trips found for this number.<br><a href="tel:+919270599596" style="color:#d62828;font-weight:700;">Call us: +91-9270599596</a></p></div>`;
    return;
  }
  resultEl.innerHTML=myTrips.slice().reverse().map(t=>{
    const statusIdx=TRIP_STATUSES.indexOf(t.status)||0;
    const steps=TRIP_STATUSES.map((s,i)=>`
      <div class="trip-step ${i<statusIdx?'done-step':i===statusIdx?'current-step':''}">
        <span class="step-ico">${i<=statusIdx?'✅':'⬜'}</span>
        <span>${TRIP_LABELS[s]}</span>
        ${i===statusIdx?'<span style="margin-left:auto;font-size:.72rem;background:#d62828;color:#fff;padding:2px 8px;border-radius:99px;">Current</span>':''}
      </div>`).join('');
    return `<div class="trip-status-card">
      <h4>Trip on ${t.date} — ${t.carName}</h4>
      <div style="font-size:.8rem;color:#888;margin-bottom:12px;">Booking ID: ${t.id} · ${t.trip||'Trip Details'}</div>
      ${steps}
      ${t.status==='completed'?`<div style="margin-top:12px;padding:12px;background:rgba(39,174,96,.07);border-radius:8px;font-size:.84rem;text-align:center;">🌟 <strong>Enjoyed your trip?</strong> <a href="https://g.page/r/swarajyatravels/review" target="_blank" style="color:#d62828;font-weight:700;">Leave a Google Review →</a></div>`:''}
    </div>`;
  }).join('');
};

/* ── FARE CALCULATOR ── */
const calcSection=document.getElementById('fareCalc');
if(calcSection){
  const routes={'Nashik → Mumbai':{base:2800,km:170},'Nashik → Pune':{base:3000,km:210},'Nashik → Shirdi':{base:1500,km:90},'Nashik → Aurangabad':{base:3500,km:240},'Nashik → Trimbakeshwar':{base:1200,km:28},'Nashik → Saputara':{base:3500,km:160},'Custom':{base:0,km:0}};
  const fcRoute=document.getElementById('fcRoute'),fcCar=document.getElementById('fcCar'),fcCustom=document.getElementById('fcCustomKm'),fcKm=document.getElementById('fcKm'),fcResult=document.getElementById('fcResult');
  function fillFareCars(){const cars=getCars();if(fcCar)fcCar.innerHTML='<option value="">-- Choose Car --</option>'+cars.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');}
  fillFareCars();
  function calcFare(){
    const rk=fcRoute?fcRoute.value:'',cid=fcCar?fcCar.value:'';
    if(!rk||!cid){if(fcResult)fcResult.innerHTML='<div class="calc-placeholder"><span>🧮</span><p>Select route &amp; car to see estimate</p></div>';return;}
    const car=getCars().find(c=>c.id===cid);if(!car)return;
    const route=routes[rk];let km=route?route.km:0;
    if(rk==='Custom')km=parseInt((fcKm?fcKm.value:0)||0);
    const pRow=(car.pricing||[]).find(r=>{const l=r[0].toLowerCase();return(l.includes('mumbai')&&rk.includes('Mumbai'))||(l.includes('pune')&&rk.includes('Pune'))||(l.includes('shirdi')&&rk.includes('Shirdi'))||(l.includes('aurangabad')&&rk.includes('Aurangabad'));});
    let est=pRow?parseInt(pRow[1].replace(/[^0-9]/g,'')):(route?route.base:0);
    if(rk==='Custom'&&km>0){const pkRow=(car.pricing||[]).find(r=>r[0].toLowerCase().includes('per km')||r[0].toLowerCase().includes('extra'));const pk=pkRow?parseFloat(pkRow[1].replace(/[^0-9.]/g,'')):14;est=Math.round(km*pk);}
    if(!est)est='Contact Us';
    const fmt=typeof est==='number'?'₹'+est.toLocaleString('en-IN'):est;
    if(fcResult)fcResult.innerHTML=`<div class="calc-output"><p class="calc-lbl">Estimated Fare</p><div class="calc-amount">${fmt}</div><div class="calc-chips"><span class="calc-chip">🚗 ${car.name}</span><span class="calc-chip">📍 ${rk}</span>${km?`<span class="calc-chip">📏 ~${km} km</span>`:''}</div><p class="calc-note">* Toll &amp; parking extra. Final fare confirmed on booking.</p><a href="https://wa.me/919270599596?text=Hi+I+want+to+book+${encodeURIComponent(car.name)}+for+${encodeURIComponent(rk)}+estimate+${fmt}" class="btn btn-wa btn-sm" target="_blank">💬 Book This Trip</a></div>`;
  }
  if(fcRoute)fcRoute.addEventListener('change',()=>{if(fcCustom)fcCustom.classList.toggle('hidden',fcRoute.value!=='Custom');calcFare();});
  [fcCar,fcKm,document.getElementById('fcPax')].forEach(el=>el&&el.addEventListener('input',calcFare));
}

/* ── ENQUIRY FORM ── */
const enquiryForm=document.getElementById('enquiryForm');
if(enquiryForm){
  enquiryForm.addEventListener('submit',function(e){
    e.preventDefault();
    const name=(document.getElementById('eName')||{value:''}).value.trim();
    const phone=(document.getElementById('ePhone')||{value:''}).value.trim();
    const service=(document.getElementById('eService')||{value:''}).value;
    const date=(document.getElementById('eDate')||{value:''}).value;
    const people=(document.getElementById('ePeople')||{value:''}).value;
    const msg=(document.getElementById('eMsg')||{value:''}).value.trim();
    const pickup=(document.getElementById('ePickup')||{value:''}).value.trim();
    const dest=(document.getElementById('eDest')||{value:''}).value.trim();
    if(!name||!phone||!service||!date){showMsg('❌ Please fill all required fields.','err');return;}
    if(!/^[6-9]\d{9}$/.test(phone.replace(/\D/g,''))){showMsg('❌ Please enter a valid 10-digit mobile number.','err');return;}
    const enqs=getEnqs();
    enqs.push({name,phone,service,date,people,pickup,destination:dest,message:msg,ts:new Date().toLocaleString('en-IN'),followedUp:false});
    setEnqs(enqs);
    localStorage.setItem(K.ABANDONED,JSON.stringify({name,phone,service,date,ts:Date.now()}));
    const text=`*Swarajya Travels Enquiry*%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0ADate: ${encodeURIComponent(date)}%0APassengers: ${encodeURIComponent(people||'N/A')}%0APickup: ${encodeURIComponent(pickup||'N/A')}%0ADestination: ${encodeURIComponent(dest||'N/A')}%0AMessage: ${encodeURIComponent(msg||'N/A')}`;
    showMsg('✅ Redirecting to WhatsApp…','ok');
    setTimeout(()=>window.open(`https://wa.me/919270599596?text=${text}`,'_blank'),900);
    enquiryForm.reset();
    localStorage.removeItem(K.ABANDONED);
  });
}
function showMsg(msg,type){
  let el=document.getElementById('formFeedback');
  if(!el){el=document.createElement('p');el.id='formFeedback';enquiryForm&&enquiryForm.appendChild(el);}
  el.className='form-msg '+type;el.textContent=msg;
  if(type==='err')setTimeout(()=>{el.textContent='';},4000);
}

/* ── ABANDONED ENQUIRY FOLLOW-UP ── */
(function checkAbandoned(){
  const data=localStorage.getItem(K.ABANDONED);
  if(!data)return;
  try{
    const ab=JSON.parse(data);
    const age=(Date.now()-ab.ts)/1000/60; // minutes
    if(age>30&&age<120){// between 30min and 2hrs
      const banner=document.createElement('div');
      banner.style.cssText='position:fixed;bottom:72px;left:16px;right:16px;max-width:420px;background:linear-gradient(135deg,#0d1b2a,#1b2d4a);color:#fff;border-radius:14px;padding:16px 20px;z-index:980;box-shadow:0 8px 32px rgba(0,0,0,.35);display:flex;align-items:center;gap:14px;animation:slideUp .4s ease;';
      banner.innerHTML=`<span style="font-size:1.8rem;flex-shrink:0;">🎯</span><div style="flex:1;"><p style="font-size:.85rem;font-weight:700;margin-bottom:4px;">Still planning your trip, ${ab.name}?</p><p style="font-size:.76rem;opacity:.7;">Complete your booking — limited slots available!</p></div><a href="https://wa.me/919270599596?text=Hi+${encodeURIComponent(ab.name)}+I+want+to+complete+my+${encodeURIComponent(ab.service)}+booking+for+${encodeURIComponent(ab.date)}" target="_blank" style="flex-shrink:0;background:#d62828;color:#fff;padding:7px 14px;border-radius:8px;font-size:.8rem;font-weight:700;">Book Now</a><button onclick="this.parentElement.remove()" style="background:none;border:none;color:rgba(255,255,255,.4);font-size:1.2rem;cursor:pointer;flex-shrink:0;padding:2px;">✕</button>`;
      document.body.appendChild(banner);
      setTimeout(()=>banner.remove(),15000);
    }
  }catch(e){}
})();

/* ── TESTIMONIAL CAROUSEL ── */
const testiTrack=document.getElementById('testiTrack'),testiDotsEl=document.getElementById('testiDots');
if(testiTrack){
  const slides=testiTrack.querySelectorAll('.testi-slide');
  let tIdx=0,tTimer;
  window.goTesti=function(n){tIdx=(n+slides.length)%slides.length;testiTrack.style.transform=`translateX(-${tIdx*100}%)`;if(testiDotsEl)testiDotsEl.querySelectorAll('.testi-dot').forEach((d,i)=>d.classList.toggle('on',i===tIdx));};
  if(testiDotsEl)testiDotsEl.innerHTML=[...slides].map((_,i)=>`<button class="testi-dot${i===0?' on':''}" onclick="goTesti(${i})" aria-label="Review ${i+1}"></button>`).join('');
  tTimer=setInterval(()=>window.goTesti(tIdx+1),5500);
  const tp=document.getElementById('testiPrev'),tn=document.getElementById('testiNext');
  if(tp)tp.addEventListener('click',()=>{clearInterval(tTimer);window.goTesti(tIdx-1);tTimer=setInterval(()=>window.goTesti(tIdx+1),5500);});
  if(tn)tn.addEventListener('click',()=>{clearInterval(tTimer);window.goTesti(tIdx+1);tTimer=setInterval(()=>window.goTesti(tIdx+1),5500);});
  let sx=0;
  testiTrack.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;},{passive:true});
  testiTrack.addEventListener('touchend',e=>{const d=sx-e.changedTouches[0].clientX;if(Math.abs(d)>40){clearInterval(tTimer);window.goTesti(d>0?tIdx+1:tIdx-1);tTimer=setInterval(()=>window.goTesti(tIdx+1),5500);}},{passive:true});
}

/* ── KUMBH MELA SEASONAL POPUP ── */
(function kumbhPopup(){
  const now=new Date();
  const kumbhStart=new Date('2027-07-01');
  const kumbhEnd=new Date('2027-09-30');
  const isKumbhSeason=now>=kumbhStart&&now<=kumbhEnd;
  // Also show promo if within 60 days before
  const preKumbh=new Date('2027-05-01');
  const showPopup=(now>=preKumbh&&now<=kumbhEnd)||isKumbhSeason;
  if(!showPopup) return;
  if(sessionStorage.getItem('kumbh_popup_seen')) return;
  setTimeout(()=>{
    const popup=document.createElement('div');
    popup.className='seasonal-popup';
    popup.id='kumbhPopup';
    popup.innerHTML=`<div class="seasonal-popup-box">
      <button class="popup-close" onclick="document.getElementById('kumbhPopup').remove();sessionStorage.setItem('kumbh_popup_seen','1')">✕</button>
      <div style="font-size:3rem;margin-bottom:12px;">🔱</div>
      <h2>Nashik Kumbh Mela 2027</h2>
      <p>India's largest pilgrimage is coming! Book your Nashik pilgrim package now — limited seats available. Special group discounts for early booking.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a href="packages.html#kumbh" class="btn btn-white btn-lg" onclick="document.getElementById('kumbhPopup').remove()">🔱 See Kumbh Packages</a>
        <a href="https://wa.me/919270599596?text=Hi+I+want+to+book+Kumbh+Mela+2027+package" target="_blank" class="btn btn-ghost btn-lg">💬 WhatsApp</a>
      </div>
    </div>`;
    document.body.appendChild(popup);
    sessionStorage.setItem('kumbh_popup_seen','1');
  },3000);
})();

/* ── SCROLL REVEAL ── */
function revealAll(els){
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('up'));return;}
  const obs=new IntersectionObserver(entries=>{entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('up');obs.unobserve(en.target);}});},{threshold:.07,rootMargin:'0px 0px -30px 0px'});
  els.forEach(el=>obs.observe(el));
}
revealAll(document.querySelectorAll('.reveal,.reveal-left,.reveal-right'));

/* ── ANIMATED COUNTERS ── */
function animateCounters(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    const target=parseInt(el.dataset.count,10),suffix=el.dataset.suffix||'';
    if(!target)return;
    let cur=0;const step=Math.ceil(target/50);
    const t=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=cur+suffix;if(cur>=target)clearInterval(t);},28);
  });
}
const statsEl=document.querySelector('.stats-strip');
if(statsEl){let done=false;new IntersectionObserver(e=>{if(e[0].isIntersecting&&!done){done=true;animateCounters();}}).observe(statsEl);}

/* ── BACK TO TOP ── */
const btt=document.getElementById('backToTop');
if(btt){window.addEventListener('scroll',()=>btt.classList.toggle('show',window.scrollY>400),{passive:true});btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}

/* ── SMOOTH ANCHORS ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const id=a.getAttribute('href').slice(1);const t=document.getElementById(id);if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}});});

/* ── KUMBH COUNTDOWN ── */
const kumbhDate=new Date('2027-08-01T00:00:00');
function updateCountdown(){
  const diff=kumbhDate-new Date();if(diff<=0)return;
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=String(v).padStart(2,'0');};
  set('cdDays',Math.floor(diff/86400000));
  set('cdHours',Math.floor((diff%86400000)/3600000));
  set('cdMins',Math.floor((diff%3600000)/60000));
  set('cdSecs',Math.floor((diff%60000)/1000));
}
if(document.getElementById('cdDays')){updateCountdown();setInterval(updateCountdown,1000);}

/* ── SITE TOAST ── */
function showSiteToast(msg,type){
  let t=document.getElementById('siteToast');
  if(!t){t=document.createElement('div');t.id='siteToast';t.style.cssText='position:fixed;bottom:100px;right:22px;z-index:9999;color:#fff;padding:12px 22px;border-radius:10px;font-size:.87rem;font-weight:600;box-shadow:0 6px 24px rgba(0,0,0,.3);transition:opacity .3s;max-width:320px;';document.body.appendChild(t);}
  t.style.background=type==='green'?'#1a7a32':'#1a1a2e';
  t.textContent=msg;t.style.opacity='1';
  clearTimeout(t._t);t._t=setTimeout(()=>{t.style.opacity='0';},3000);
}

/* ── ADMIN INLINE (site-side) ── */
const ADMIN_PASS='swarajya2025';
window.toggleAdminPanel=function(){
  const panel=document.getElementById('adminSlidePanel'),overlay=document.getElementById('adminOverlay');
  if(!panel)return;
  const open=panel.classList.toggle('open');
  if(overlay)overlay.classList.toggle('open',open);
};
window.siteAdminLogin=function(){
  const pass=document.getElementById('siteAdminPass'),err=document.getElementById('siteLoginErr');
  if(!pass)return;
  if(pass.value===ADMIN_PASS){
    sessionStorage.setItem('st_site_admin','1');
    document.body.classList.add('admin-mode');
    const fab=document.getElementById('adminFab');if(fab){fab.textContent='🛡️';fab.classList.add('logged-in');}
    const ls=document.getElementById('panelLoginSection'),as=document.getElementById('panelAdminSection');
    if(ls)ls.style.display='none';if(as)as.style.display='block';
    document.getElementById('panelTitle').textContent='🛡️ Admin Panel';
  } else {
    if(err)err.classList.add('show');
    if(pass){pass.classList.add('shake');setTimeout(()=>pass.classList.remove('shake'),600);}
  }
};
window.siteAdminLogout=function(){
  sessionStorage.removeItem('st_site_admin');
  document.body.classList.remove('admin-mode');
  const fab=document.getElementById('adminFab');if(fab){fab.textContent='⚙️';fab.classList.remove('logged-in');}
  const ls=document.getElementById('panelLoginSection'),as=document.getElementById('panelAdminSection');
  if(ls)ls.style.display='block';if(as)as.style.display='none';
  const pt=document.getElementById('panelTitle');if(pt)pt.textContent='🔐 Admin Login';
  window.toggleAdminPanel();
};
if(sessionStorage.getItem('st_site_admin')==='1')window.siteAdminLogin&&(()=>{document.getElementById('siteAdminPass')&&(document.getElementById('siteAdminPass').value=ADMIN_PASS);window.siteAdminLogin();})();
const fab=document.getElementById('adminFab');if(fab)fab.addEventListener('click',window.toggleAdminPanel);

})();
