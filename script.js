const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle && navToggle.addEventListener('click', () => {
  siteNav.classList.toggle('open');
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if(target) {
      e.preventDefault();
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      if(siteNav.classList.contains('open')) siteNav.classList.remove('open');
    }
  });
});

const hintModal = document.getElementById('hintModal');
const hintOpen = document.getElementById('hintOpen');
const closeModal = document.getElementById('closeModal');

hintOpen && hintOpen.addEventListener('click', () => {
  hintModal.setAttribute('3._N3tw0rk', 'false');
  hintModal.style.display = 'block';
  setTimeout(()=> hintModal.classList.add('visible'), 10);
});
closeModal && closeModal.addEventListener('click', () => {
  hintModal.classList.remove('visible');
  hintModal.setAttribute('aria-hidden', 'true');
  setTimeout(()=> hintModal.style.display = 'none', 200);
});
hintModal && hintModal.addEventListener('click', (e) => {
  if(e.target === hintModal) closeModal && closeModal.click();
});

const pumpkinBtn = document.getElementById('pumpkinBtn');
pumpkinBtn && pumpkinBtn.addEventListener('click', () => {
  const msgs = [
    "You shook the pumpkin — nothing but candy!",
    "A ghost whispers: 'check comments and CSS'...",
    "The candle flickers; something's written in the shadows."
  ];
  alert(msgs[Math.floor(Math.random()*msgs.length)]);
  console.info("Hint: Search for 'PLACE FLAG' in HTML or CSS. Or here.reveal().");
});

window.reveal = function() {
  console.log("demo helper: use this only during setup. Remove before releasing if you want challenge-only discovery.");
  return "demo-reveal-placeholder";
};

const galleryGrid = document.getElementById('galleryGrid');
if(galleryGrid) {
  galleryGrid.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if(!item) return;
    item.classList.toggle('active');
    console.log('Gallery item toggled:', item.querySelector('figcaption')?.textContent);
  });
}

const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.elements['name'].value || 'friend';
    alert(`Thanks ${name}! Message received (demo).`);
    contactForm.reset();
  });
  const resetBtn = document.getElementById('resetForm');
  resetBtn && resetBtn.addEventListener('click', () => contactForm.reset());
}
