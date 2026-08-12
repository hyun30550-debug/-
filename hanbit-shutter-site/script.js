// header solid-on-scroll (only matters on home page, harmless elsewhere)
const header = document.getElementById('site-header');
if(header){
  const onScroll = () => {
    if(window.scrollY > 60){ header.classList.add('scrolled'); }
    else{ header.classList.remove('scrolled'); }
  };
  window.addEventListener('scroll', onScroll);
  onScroll();
}

// mobile hamburger menu toggle
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu-panel');
if(hamburgerBtn && mobileMenu){
  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  // close menu when a link inside it is tapped
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburgerBtn.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// shutter-open reveal on scroll
const reveals = document.querySelectorAll('.reveal');
if(reveals.length){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('open');
        io.unobserve(entry.target);
      }
    });
  }, {threshold: 0.25});
  reveals.forEach(el => io.observe(el));
}

// demo form handling
const form = document.getElementById('inquiry-form');
if(form){
  const success = document.getElementById('form-success');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    success.classList.add('show');
    form.reset();
    success.scrollIntoView({behavior:'smooth', block:'nearest'});
  });
}
