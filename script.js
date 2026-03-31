window.addEventListener('load', () => {
  // Loader timing responsive
  const loaderTime = window.innerWidth < 480 ? 2000 : 3000;
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
  }, loaderTime);

  // Auto activate slide1
  setTimeout(() => {
    document.getElementById('slide1').classList.add('active');
  }, loaderTime + 200);
});

let currentSlide = 1;

// Main nav function
function showSection(id) {
  const sections = document.querySelectorAll('.slide');
  sections.forEach((section) => {
    section.classList.remove('active');
  });
  const targetSection = document.getElementById(id);
  currentSlide = parseInt(id.replace('slide', ''));
  morphTransition(targetSection);
  // Close mobile menu if open
  closeMobileMenu();
}

// Morph transition
function morphTransition(targetSection) {
  document.querySelectorAll('.slide').forEach(s => s.classList.add('morphing'));
  setTimeout(() => {
    document.querySelectorAll('.slide').forEach(s => s.classList.remove('morphing'));
    targetSection.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }, 350);

  // Animate charts
  const bars = targetSection.querySelectorAll('.bar div');
  bars.forEach(bar => {
    const width = bar.style.width.match(/(\\d+)%/)?.[1] || '0';
    bar.style.width = '0';
    setTimeout(() => bar.style.width = width + '%', 500);
  });
}

// Mobile hamburger toggle
function toggleMobileMenu() {
  const navMenu = document.querySelector('.nav-menu');
  navMenu.classList.toggle('active');
  const hamburger = document.querySelector('.hamburger');
  hamburger.classList.toggle('open');
}

// Close mobile menu
function closeMobileMenu() {
  const navMenu = document.querySelector('.nav-menu');
  const hamburger = document.querySelector('.hamburger');
  navMenu.classList.remove('active');
  hamburger.classList.remove('open');
}

// Next/prev helpers
function nextSlide() {
  currentSlide = (currentSlide % 7) + 1;
  showSection(`slide${currentSlide}`);
}

function prevSlide() {
  currentSlide = currentSlide === 1 ? 7 : currentSlide - 1;
  showSection(`slide${currentSlide}`);
}

// Touch swipe support for mobile
let startX = 0;
let endX = 0;

document.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  if (!startX) return;
  endX = e.changedTouches[0].clientX;
  handleSwipe();
}, { passive: true });

function handleSwipe() {
  const diff = startX - endX;
  const minSwipe = 50;
  if (Math.abs(diff) > minSwipe) {
    if (diff > 0) {
      nextSlide();
    } else {
      prevSlide();
    }
  }
  startX = 0;
  endX = 0;
}

// Keyboard nav for desktop
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') nextSlide();
  if (e.key === 'ArrowLeft') prevSlide();
});

// Close menu on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 480) {
    closeMobileMenu();
  }
});

