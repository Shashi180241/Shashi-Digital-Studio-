/* Shashi Digital Studio — published visual editor settings */
(async function(){
 try{
  if(!window.supabase||!window.SUPABASE_URL||!window.SUPABASE_PUBLISHABLE_KEY)return;
  const db=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_PUBLISHABLE_KEY);
  const {data,error}=await db.from('site_content').select('content').eq('id',1).maybeSingle();
  if(error||!data||!data.content)return;
  const c=data.content, path=location.pathname.toLowerCase();
  const setText=(selector,value)=>{if(!value)return;const el=document.querySelector(selector);if(el)el.textContent=value};
  const setImage=(selector,value)=>{if(!value)return;document.querySelectorAll(selector).forEach(el=>el.src=value)};
  if(c.logo_url)setImage('header .brand img, .brand img',c.logo_url);
  if(path.endsWith('/portfolio.html')||path.endsWith('portfolio.html')){
   setText('main h1',c.portfolio_heading);
   setText('main .reveal > p.muted, main .lead, main .intro, main .page-intro',c.portfolio_intro);
  }else if(path.endsWith('/services-booking.html')||path.endsWith('services-booking.html')){
   setText('main h1',c.services_heading);
   setText('main .reveal > p.muted',c.services_intro);\n   setText('main .reveal > p.muted',c.services_intro);\n   setText('main .reveal > p.muted',c.services_intro);
  }else if(path.endsWith('/contact.html')||path.endsWith('contact.html')){
   setText('main h1',c.contact_heading);
   setText('main .lead',c.contact_intro);\n   setText('main .lead',c.contact_intro);
  }else if(path.endsWith('/about-founder.html')||path.endsWith('about-founder.html')){
   setText('main h1',c.owner_name);
   setText('main .hero .lead',c.owner_role);
   setText('main .profile-copy p:first-of-type',c.profile_bio);
   setImage('main .profile img',c.founder_image||c.profile_image);
  }else{
   setText('main .hero h1, main .hero-title',c.hero_heading);
   setText('main .hero p, main .hero-intro',c.hero_intro);
   setImage('main .about img, main .profile img',c.profile_image);
  }
  if(c.accent_color)document.documentElement.style.setProperty('--pink',c.accent_color);
  if(c.intro_video&&c.intro_mode&&c.intro_mode!=='off'&&(path==='/'||path.endsWith('/index.html'))){
   const onceKey='sdsIntroPlayed:'+location.host;
   if(c.intro_mode!=='once'||!sessionStorage.getItem(onceKey)){
    const wrap=document.createElement('div');wrap.id='sds-published-intro-video';
    Object.assign(wrap.style,{position:'fixed',inset:'0',zIndex:'99999',background:'#050505',display:'grid',placeItems:'center'});
    const video=document.createElement('video');video.src=c.intro_video;video.autoplay=true;video.playsInline=true;video.muted=true;video.controls=true;video.style.cssText='width:100%;height:100%;object-fit:contain';
    if(c.intro_poster)video.poster=c.intro_poster;
    const skip=document.createElement('button');skip.type='button';skip.textContent='SKIP INTRO';skip.style.cssText='position:absolute;right:18px;top:18px;padding:12px 18px;border:1px solid #e8a0b8;border-radius:25px;background:#171317;color:#fff;cursor:pointer;font-weight:bold';
    const close=()=>{if(c.intro_mode==='once')sessionStorage.setItem(onceKey,'1');wrap.remove()};
    skip.onclick=close;video.addEventListener('ended',close);wrap.append(video,skip);document.body.append(wrap);
    const p=video.play();if(p&&p.catch)p.catch(()=>{skip.textContent='PLAY / SKIP INTRO'});
   }
  }
 }catch(e){console.warn('Published studio settings could not be applied',e)}
})();