(()=>{const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu'}))}document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());const form=document.querySelector('[data-demo-form]');if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const subject=encodeURIComponent(form.dataset.subject||'Website demonstration enquiry');const body=encodeURIComponent([...d.entries()].map(([k,v])=>k+': '+v).join('\n'));const status=form.querySelector('.status');if(status)status.textContent='Your email app should open with the enquiry prepared. The demonstration does not store submissions.';window.location.href='mailto:okpoclever6@gmail.com?subject='+subject+'&body='+body})}const search=document.querySelector('[data-property-search]');if(search){const cards=[...document.querySelectorAll('[data-property]')];const filter=()=>{const q=search.value.toLowerCase();const type=document.querySelector('[data-property-type]')?.value||'all';let count=0;cards.forEach(c=>{const match=(c.dataset.name+' '+c.dataset.kind).toLowerCase().includes(q)&&(type==='all'||c.dataset.kind===type);c.hidden=!match;if(match)count++});const status=document.querySelector('[data-property-status]');if(status)status.textContent=count+' sample '+(count===1?'property':'properties')+' shown. All listings are illustrative.'};search.addEventListener('input',filter);document.querySelector('[data-property-type]')?.addEventListener('change',filter)}
/* School demonstration: accessible scroll reveals and subtle pointer-responsive card movement. */
const schoolRoot = document.querySelector('.school');
if (schoolRoot) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = schoolRoot.querySelectorAll(
    '.school-intro-copy > *, .school-section-heading > *, .school-experience-card, ' +
    '.school-pathway-grid > *, .school-step-list > a, .school-faq-grid > *, ' +
    '.school-faq-list details, .school-final-cta-inner > *, .school .page-head > *, ' +
    '.school .feature, .school .card'
  );
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(el => el.classList.add('school-visible'));
  } else {
    const directions = ['up', 'left', 'right'];
    revealItems.forEach((el, index) => {
      el.setAttribute('data-school-reveal', '');
      el.setAttribute('data-school-direction', directions[index % directions.length]);
      el.style.setProperty('--school-delay', (Math.min(index % 3, 2) * 75) + 'ms');
    });
    const schoolObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('school-visible');
          schoolObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(el => schoolObserver.observe(el));
  }

  if (!reduceMotion && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    schoolRoot.querySelectorAll('.school-experience-card, .school .card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--school-tilt-x', (y * -3).toFixed(2) + 'deg');
        card.style.setProperty('--school-tilt-y', (x * 3).toFixed(2) + 'deg');
        card.style.transform = 'perspective(900px) rotateX(var(--school-tilt-x)) rotateY(var(--school-tilt-y)) translateY(-4px)';
      });
      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('transform');
        card.style.removeProperty('--school-tilt-x');
        card.style.removeProperty('--school-tilt-y');
      });
    });
  }
}


/* Goody Wonder: accessible reveals and restrained pointer gesture dynamics */
const gwRoot=document.querySelector('.organisation');
if(gwRoot){
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const reveal=gwRoot.querySelectorAll('.gw-hero-art,.gw-visual-section,.gw-art-link,.page-head > *, .property-card,.contact-panel,.feature');
 if(reduce||!('IntersectionObserver' in window)){reveal.forEach(el=>el.classList.add('gw-visible'));}
 else{
  reveal.forEach((el,i)=>{el.setAttribute('data-gw-reveal','');el.style.setProperty('--gw-delay',(i%4)*80+'ms');});
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('gw-visible');observer.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -30px 0px'});
  reveal.forEach(el=>observer.observe(el));
 }
 if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
  gwRoot.querySelectorAll('.property-card,.gw-art-link').forEach(card=>{
   card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(1100px) rotateX('+(-y*1.8).toFixed(2)+'deg) rotateY('+(x*1.8).toFixed(2)+'deg) translateY(-3px)';});
   card.addEventListener('pointerleave',()=>{card.style.removeProperty('transform');});
  });
 }
}


/* Pre-fill the fictional enquiry with the concept the visitor selected. */
const enquiryForm=document.querySelector('#contact-enquiry');
if(enquiryForm){
 const params=new URLSearchParams(window.location.search);
 const interest=params.get('interest');
 const interestField=enquiryForm.querySelector('[name="Space of interest"]');
 if(interest&&interestField){const option=[...interestField.options].find(o=>o.value===interest||o.text===interest);if(option)interestField.value=option.value||option.text;}
 const locationField=enquiryForm.querySelector('[name="Preferred area"]');
 if(params.get('concept')&&locationField)locationField.value='Enquiry about '+params.get('concept');
}

/* Personal portfolio: lazy-load image-backed project panels and reveal content as it enters view. */
const personalRoot=document.querySelector('.personal-page');
if(personalRoot){
 const reducePersonal=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const revealPersonal=personalRoot.querySelectorAll('.personal-about-copy > *, .personal-portrait-wrap, .personal-section-heading > *, .personal-device-showcase, .personal-project-card, .personal-skill, .personal-education-grid > *, .personal-timeline article, .personal-experience-grid article, .achievement-feature > *, .personal-insight-banner, .personal-insight-grid article, .personal-contact-grid > *, .personal-footer .personal-section-inner > *');
 if(reducePersonal||!('IntersectionObserver' in window)){revealPersonal.forEach(el=>el.classList.add('personal-visible'));}
 else{
  revealPersonal.forEach((el,i)=>{el.setAttribute('data-personal-reveal','');el.style.setProperty('--personal-delay',(i%4)*65+'ms');});
  const personalRevealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('personal-visible');personalRevealObserver.unobserve(entry.target);}});},{threshold:.12,rootMargin:'0px 0px -32px 0px'});
  revealPersonal.forEach(el=>personalRevealObserver.observe(el));
 }
 const personalBackgrounds=personalRoot.querySelectorAll('[data-personal-bg]');
 const loadPersonalBackground=el=>{const src=el.getAttribute('data-personal-bg');if(src&&!el.dataset.personalBgLoaded){el.style.backgroundImage='url("'+src+'")';el.dataset.personalBgLoaded='true';}};
 if('IntersectionObserver' in window){const personalImageObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){loadPersonalBackground(entry.target);personalImageObserver.unobserve(entry.target);}});},{rootMargin:'220px 0px'});personalBackgrounds.forEach(el=>personalImageObserver.observe(el));}
 else{personalBackgrounds.forEach(loadPersonalBackground);}
 if(!reducePersonal&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
  personalRoot.querySelectorAll('.personal-project-card,.personal-skill,.personal-experience-grid article,.personal-insight-grid article').forEach(card=>{
   card.addEventListener('pointermove',event=>{const rect=card.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;card.style.transform='perspective(1000px) rotateX('+(-y*2.1).toFixed(2)+'deg) rotateY('+(x*2.1).toFixed(2)+'deg) translateY(-3px)';});
   card.addEventListener('pointerleave',()=>card.style.removeProperty('transform'));
  });
 }
}


/* Shared light/dark appearance control for every CleverBright live-website demonstration. */
const subThemeKey='cleverbright-live-sites-theme';
const subThemeRoot=document.documentElement;
let subTheme='light';
try{subTheme=localStorage.getItem(subThemeKey)|| (window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');}catch(e){}
if(subTheme!=='dark'&&subTheme!=='light')subTheme='light';
subThemeRoot.setAttribute('data-subtheme',subTheme);
const themeHost=document.querySelector('.personal-nav-wrap')||document.querySelector('.nav');
if(themeHost&&!themeHost.querySelector('.sub-theme-toggle')){
 const themeButton=document.createElement('button');
 themeButton.type='button';themeButton.className='sub-theme-toggle';
 themeButton.setAttribute('aria-label','Switch colour theme');
 const paintTheme=()=>{themeButton.textContent=subTheme==='dark'?'☀ Light':'☾ Dark';themeButton.setAttribute('aria-pressed',String(subTheme==='dark'));};
 paintTheme();
 themeButton.addEventListener('click',()=>{
  subTheme=subTheme==='dark'?'light':'dark';
  subThemeRoot.setAttribute('data-subtheme',subTheme);
  try{localStorage.setItem(subThemeKey,subTheme);}catch(e){}
  paintTheme();
 });
 themeHost.appendChild(themeButton);
}

})();