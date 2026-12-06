const menuButton=document.querySelector('.menu');const nav=document.querySelector('.nav');if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}))}const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();const roles=['Flutter Developer','Mobile App Developer','Problem Solver'];const typed=document.querySelector('.typed');let roleIndex=0,charIndex=roles[0].length,deleting=true;function typeRole(){if(!typed)return;const word=roles[roleIndex];typed.textContent=word.slice(0,charIndex);if(deleting){charIndex--;if(charIndex<0){deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(typeRole,350);return}}else{charIndex++;if(charIndex>word.length){deleting=true;setTimeout(typeRole,1500);return}}setTimeout(typeRole,deleting?48:85)}if(typed&& !window.matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(typeRole,1800);const revealItems=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12});revealItems.forEach(item=>observer.observe(item))}else{revealItems.forEach(item=>item.classList.add('visible'))}const skillObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('animated');skillObserver.unobserve(entry.target)}})},{threshold:.35});document.querySelectorAll('.skill').forEach(skill=>skillObserver.observe(skill));const sections=[...document.querySelectorAll('main section[id]')];const navLinks=[...document.querySelectorAll('.nav a')];if('IntersectionObserver'in window){const sectionObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id))}})},{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>sectionObserver.observe(section))}
/* ChuoStore screenshot carousel: preload every screen, then rotate reliably. */
document.querySelectorAll('.chuo-gallery').forEach(gallery=>{
 const slides=[...gallery.querySelectorAll('.chuo-slide')];
 const dots=[...gallery.querySelectorAll('.chuo-gallery-dots button')];
 const count=gallery.querySelector('.chuo-gallery-count');
 if(!slides.length)return;
 let current=0,timer=null;
 const show=index=>{
   current=(index+slides.length)%slides.length;
   slides.forEach((slide,i)=>{
     const active=i===current;
     slide.classList.toggle('is-active',active);
     slide.setAttribute('aria-hidden',String(!active));
   });
   dots.forEach((dot,i)=>{
     dot.classList.toggle('active',i===current);
     dot.setAttribute('aria-pressed',String(i===current));
   });
   if(count)count.textContent=(current+1)+' / '+slides.length;
 };
 const stop=()=>{if(timer){clearInterval(timer);timer=null}};
 const start=()=>{
   stop();
   if(slides.length<2||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   timer=setInterval(()=>show(current+1),3600);
 };
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);start()}));
 gallery.addEventListener('mouseenter',stop);
 gallery.addEventListener('mouseleave',start);
 gallery.addEventListener('focusin',stop);
 gallery.addEventListener('focusout',start);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()});
 show(0);
 Promise.all(slides.map(slide=>{
   if(typeof slide.decode==='function')return slide.decode().catch(()=>null);
   return new Promise(resolve=>{
     if(slide.complete)return resolve(null);
     slide.addEventListener('load',resolve,{once:true});
     slide.addEventListener('error',resolve,{once:true});
   });
 })).then(start);
});
