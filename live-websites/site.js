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

})();