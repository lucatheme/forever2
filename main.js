// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      history.replaceState(null, '', href);
    }
  })
})

// IntersectionObserver reveal
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  })
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

// Gallery lightbox
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbClose = document.getElementById('lb-close');
document.querySelectorAll('.gallery-grid a').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault();
    const src = a.dataset.src || a.querySelector('img').src;
    lbImg.src = src;
    lightbox.style.display = 'flex';
  })
})
if(lbClose) lbClose.addEventListener('click', ()=> lightbox.style.display='none');
if(lightbox) lightbox.addEventListener('click', e=>{ if(e.target===lightbox) lightbox.style.display='none' });

// Simple RSVP & Contact handlers (demo):
document.getElementById('rsvp-form').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value;
  const attending = document.getElementById('attending').value;
  const status = document.getElementById('rsvp-status');
  status.style.display='block';
  status.textContent = `Thanks ${name}! Your RSVP (${attending}) has been recorded (demo).`;
  status.style.color='var(--muted)';
  this.reset();
});

document.getElementById('contact-form').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('cname').value;
  const status = document.getElementById('contact-status');
  status.style.display='block';
  status.textContent = `Thanks ${name}! Your message was sent (demo).`;
  status.style.color='var(--muted)';
  this.reset();
});
