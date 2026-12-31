/* Shashi Digital Studio — public renderer for owner-published visual settings */
(async function(){
 try{
  if(!window.supabase||!window.SUPABASE_URL||!window.SUPABASE_PUBLISHABLE_KEY)return;
  const db=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_PUBLISHABLE_KEY);
  const {data,error}=await db.from('site_content').select('content').eq('id',1).maybeSingle();
  if(error||!data||!data.content)return;
  const c=data.content,path=location.pathname.toLowerCase(),root=document.documentElement;
  const is=(name)=>path.endsWith('/'+name+'.html')||path===name+'.html'||(name==='home'&&(path==='/'||path.endsWith('/index.html')));
  const set=(sel,val)=>{if(typeof val==='string'&&val.trim()){const el=document.querySelector(sel);if(el)el.textContent=val}};
  const imgs=(sel,val)=>{if(typeof val==='string'&&val.trim())document.querySelectorAll(sel).forEach(el=>{el.src=val})};
  if(c.accent_color)root.style.setProperty('--pink',c.accent_color);
  if(c.logo_url)imgs('header img, .brand img, .hero-logo',c.logo_url);
  if(is('home')){
   set('.hero-content h1',c.hero_heading);set('.hero-content .lead',c.hero_intro);
   const about=document.querySelector('main .wrap.two');if(about){
    if(c.about_heading)set(about.querySelector('h2')?'main .wrap.two h2':'',c.about_heading);
    if(c.owner_name){const h=about.querySelector('h3');if(h)h.textContent='Hi, I’m '+c.owner_name+'.'}
    if(c.owner_role)set('main .wrap.two .muted',c.owner_role);
    if(c.about_text){const p=about.querySelectorAll('p');if(p[1])p[1].textContent=c.about_text}
   }
   imgs('main .portrait',c.profile_image);
   if(c.name_extra){const h=document.querySelector('main .wrap.two h3');if(h){let x=document.getElementById('sds-name-extra');if(!x){x=document.createElement('p');x.id='sds-name-extra';x.className='muted';h.insertAdjacentElement('afterend',x)}x.textContent=c.name_extra}}
  }else if(is('portfolio')){
   set('main .page-title',c.portfolio_heading);set('main .reveal > p.muted',c.portfolio_intro);
  }else if(is('services-booking')){
   set('main .page-title',c.services_heading);set('main .reveal > p.muted',c.services_intro);
  }else if(is('contact')){
   set('main .page-title',c.contact_heading);set('main .lead',c.contact_intro);
  }else if(is('about-founder')){
   set('main .founder-name',c.owner_name);set('main .hero .lead',c.owner_role);set('main .profile-copy p:first-of-type',c.profile_bio);
   imgs('main .profile > img',c.founder_image||c.profile_image);
   if(c.name_extra){const h=document.querySelector('.founder-name');if(h){let x=document.getElementById('sds-name-extra');if(!x){x=document.createElement('p');x.id='sds-name-extra';x.className='lead';h.insertAdjacentElement('afterend',x)}x.textContent=c.name_extra}}
  }
  const pageKey=is('home')?'home':is('portfolio')?'portfolio':is('services-booking')?'services':is('contact')?'contact':is('about-founder')?'founder':'';
  if(pageKey&&c.element_edits){
   const candidates=document.querySelectorAll('main h1,main h2,main h3,main p,main .lead,header img,.brand img,.hero-logo,main img,main video');
   candidates.forEach((el,index)=>{
    const edit=c.element_edits[pageKey+'-'+el.tagName.toLowerCase()+'-'+index];if(!edit)return;
    if(typeof edit.text==='string'&&el.tagName!=='IMG'&&el.tagName!=='VIDEO')el.textContent=edit.text;
    if(typeof edit.src==='string'&&edit.src.trim()&&(el.tagName==='IMG'||el.tagName==='VIDEO')){el.src=edit.src;if(el.tagName==='VIDEO')el.load()}
    if(edit.style&&typeof edit.style==='object')Object.entries(edit.style).forEach(([key,value])=>{if(typeof value==='string'&&!(pageKey==='founder'&&(key==='animation'||key==='animationName'||key==='transition')))el.style[key]=value});
   });
  }
  const heading=document.querySelector('main h1');
  if(heading&&c.heading_size&&c.heading_size!=='inherit')heading.style.fontSize='clamp(30px,'+c.heading_size+',72px)';
  if(c.font_family&&c.font_family!=='inherit')document.body.style.fontFamily=c.font_family;
  if(is('home')&&heading&&c.text_effect==='glow')heading.style.textShadow='0 0 18px '+(c.accent_color||'#e8a0b8');
  if(is('home')&&heading&&c.text_effect==='shadow')heading.style.textShadow='0 5px 18px rgba(0,0,0,.55)';
  const page=is('home')?'home':is('portfolio')?'portfolio':is('services-booking')?'services':is('contact')?'contact':is('about-founder')?'founder':'';
  const sections=[...document.querySelectorAll('main > section')];
  if(page&&c.section_visibility&&c.section_visibility[page])Object.entries(c.section_visibility[page]).forEach(([i,visible])=>{if(sections[Number(i)])sections[Number(i)].hidden=!visible});
  if(page&&Array.isArray(c.section_order?.[page])){const main=document.querySelector('main'),ordered=c.section_order[page].map(n=>sections[n-1]).filter(Boolean);sections.forEach(s=>{if(!ordered.includes(s))ordered.push(s)});ordered.forEach(s=>main.appendChild(s))}
  const anims={fade:'sdsFade', 'fade-up':'sdsFadeUp','slide-left':'sdsSlideLeft','slide-right':'sdsSlideRight',zoom:'sdsZoom',bounce:'sdsBounce',typewriter:'sdsTypewriter','letter-by-letter':'sdsLetterReveal','rotate-in':'sdsRotateIn','blur-in':'sdsBlurIn',elastic:'sdsElastic','zoom-in':'sdsZoomIn','zoom-out':'sdsZoomOut',flip:'sdsFlip','slide-up':'sdsSectionUp'};
  const duration=Math.max(.2,Math.min(5,Number(c.animation_speed||1))),delay=Math.max(0,Math.min(5000,Number(c.animation_delay||0)));
  const applyAnim=(el,name)=>{if(el&&anims[name]){el.style.animation=anims[name]+' '+duration+'s ease '+delay+'ms both'}};
  if(is('home')){
   // Home page only: animate the Meet the Photographer name and its adjacent portrait.
   const about=document.querySelector('main .wrap.two');
   const name=about&&about.querySelector('h3');
   const portrait=about&&about.querySelector('img.portrait');
   if(name&&portrait&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const style=document.createElement('style');
    style.textContent='@keyframes sdsHomeFromLeft{from{opacity:0;transform:translateX(-72px)}to{opacity:1;transform:translateX(0)}}@keyframes sdsHomeFromRight{from{opacity:0;transform:translateX(72px)}to{opacity:1;transform:translateX(0)}}';
    document.head.appendChild(style);
    let direction='down',lastY=window.scrollY;
    window.addEventListener('scroll',()=>{const y=window.scrollY;direction=y<lastY?'up':'down';lastY=y},{passive:true});
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
     const el=entry.target;
     if(entry.isIntersecting){
      el.style.animation='none';void el.offsetWidth;
      const fromLeft=(el===portrait)?direction==='down':direction==='up';
      el.style.animation=(fromLeft?'sdsHomeFromLeft':'sdsHomeFromRight')+' '+duration+'s cubic-bezier(.2,.7,.25,1) '+delay+'ms both';
     }else{
      el.style.animation='none';el.style.opacity='0';el.style.transform=direction==='down'?'translateX('+(el===portrait?'-72px':'72px')+')':'translateX('+(el===portrait?'72px':'-72px')+')';
     }
    }),{threshold:.22});
    [name,portrait].forEach(el=>{el.style.opacity='0';observer.observe(el)});
   }
  }
  if(c.section_transition&&page!=='founder')document.querySelectorAll('main > section').forEach(el=>applyAnim(el,c.section_transition));
  if(page==='founder'){const portrait=document.querySelector('main .profile > img');if(portrait){const glow=c.founder_photo_glow_color||'#e8a0b8',effect=c.founder_photo_effect||'glow';portrait.style.border='0';portrait.style.background='transparent';portrait.style.boxShadow=effect==='shadow'?'0 18px 42px rgba(0,0,0,.72)':effect==='glow'?'0 0 34px '+glow+',0 0 70px '+glow+'55':effect==='both'?'0 18px 42px rgba(0,0,0,.72),0 0 34px '+glow+',0 0 70px '+glow+'55':'none';portrait.style.filter='drop-shadow(0 8px 18px rgba(0,0,0,.48))'}}
  if(c.intro_video&&c.intro_mode&&c.intro_mode!=='off'&&is('home')){
   const key='sdsIntroPlayed:'+location.host;
   if(c.intro_mode!=='once'||!sessionStorage.getItem(key)){
    const wrap=document.createElement('div');wrap.id='sds-published-intro-video';wrap.style.cssText='position:fixed;inset:0;z-index:99999;background:#050505;display:grid;place-items:center';
    const video=document.createElement('video');video.src=c.intro_video;video.autoplay=true;video.playsInline=true;video.muted=true;video.controls=true;video.style.cssText='width:100%;height:100%;object-fit:contain';if(c.intro_poster)video.poster=c.intro_poster;
    const skip=document.createElement('button');skip.type='button';skip.textContent='SKIP INTRO';skip.style.cssText='position:absolute;right:18px;top:18px;padding:12px 18px;border:1px solid #e8a0b8;border-radius:25px;background:#171317;color:#fff;cursor:pointer;font-weight:bold';
    const close=()=>{if(c.intro_mode==='once')sessionStorage.setItem(key,'1');wrap.remove()};skip.onclick=close;video.addEventListener('ended',close);wrap.append(video,skip);document.body.append(wrap);const play=video.play();if(play&&play.catch)play.catch(()=>{skip.textContent='PLAY / SKIP INTRO'});
   }
  }
 }catch(e){console.warn('Shashi Digital Studio published settings:',e)}
})();