(() => {
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(!menu||!nav)return;
 const isOpen=()=>menu.getAttribute('aria-expanded')==='true';
 const close=(focus=false)=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');if(focus)menu.focus();};
 menu.addEventListener('click',()=>{const opening=!isOpen();nav.classList.toggle('open',opening);menu.setAttribute('aria-expanded',String(opening));if(opening)nav.querySelector('a')?.focus();});
 nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>close()));
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&isOpen())close(true);});
 document.addEventListener('click',event=>{if(isOpen()&&!nav.contains(event.target)&&!menu.contains(event.target))close();});
 window.addEventListener('resize',()=>{if(window.matchMedia('(min-width: 681px)').matches)close();});
})();