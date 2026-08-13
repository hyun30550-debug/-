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

// form handling — submits to Google Sheets via Apps Script, no page reload
const form = document.getElementById('inquiry-form');
if(form){
  const success = document.getElementById('form-success');
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz4dXcV2gjQlcdXikTd5mM9M9Zw_TA6dzVw27gCqsV_iuBkSgXBSgkk_wu-js4bk9id/exec';
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(form);
    fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      body: data
    })
    .then(() => {
      success.classList.add('show');
      success.scrollIntoView({behavior:'smooth', block:'nearest'});
      form.reset();
    })
    .catch(() => {
      alert('전송 중 문제가 발생했습니다. 전화로 문의해주세요: 010-1234-5678');
    });
  });
}
