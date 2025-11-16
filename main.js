// Main JS (moved to frontend root): smooth scroll, reveal-on-scroll, mobile nav toggle, form validation
(function(){
  'use strict';

  // Smooth scroll for anchor links
  document.addEventListener('click', function(e){
    const a = e.target.closest('a[href^="#"]');
    if(!a) return;
    const href = a.getAttribute('href');
    if(href === '#') return;
    const el = document.querySelector(href);
    if(el){
      e.preventDefault();
      el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  if('IntersectionObserver' in window && reveals.length){
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('reveal');
          obs.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    reveals.forEach(r=>obs.observe(r));
  } else {
    reveals.forEach(r=>r.classList.add('reveal'));
  }

  // Mobile nav toggle
  const nav = document.querySelector('.top-nav');
  const btn = document.querySelector('.nav-toggle');
  if(btn && nav){
    btn.addEventListener('click', ()=>{
      nav.classList.toggle('open');
      btn.classList.toggle('open');
    });
  }

  // Simple contact form validation (if form exists)
  const contactForm = document.querySelector('.contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      const name = contactForm.querySelector('input[type="text"]');
      const email = contactForm.querySelector('input[type="email"]');
      const message = contactForm.querySelector('textarea');
      let ok = true;
      [name,email,message].forEach(field=>{
        if(field && field.hasAttribute('required') && !field.value.trim()){
          field.classList.add('field-error');
          ok = false;
        } else if(field) field.classList.remove('field-error');
      });
      if(!ok){
        e.preventDefault();
        const first = contactForm.querySelector('.field-error');
        if(first) first.focus();
      }
    });
  }

  // Back to top button
  const back = document.createElement('button');
  back.className = 'back-to-top';
  back.title = 'Back to top';
  back.innerHTML = '↑';
  document.body.appendChild(back);
  back.addEventListener('click', ()=>window.scrollTo({top:0, behavior:'smooth'}));
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 400) back.classList.add('visible'); else back.classList.remove('visible');
  });

})();
