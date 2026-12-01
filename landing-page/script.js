// Toggle mobile navigation
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 12) {
    navbar.classList.add('navbar--scrolled');
  } else {
    navbar.classList.remove('navbar--scrolled');
  }
});

// Subtle live counter simulation on the hero phone mockup
const mockAvailable = document.getElementById('mockAvailable');
const mockOccupancy = document.getElementById('mockOccupancy');

if (mockAvailable && mockOccupancy) {
  setInterval(() => {
    const delta = Math.random() > 0.5 ? 1 : -1;
    const currentAvail = parseInt(mockAvailable.textContent, 10) || 58;
    const nextAvail = Math.min(85, Math.max(32, currentAvail + delta));
    const total = 140;
    const occRate = Math.round(((total - nextAvail) / total) * 100);

    mockAvailable.textContent = nextAvail;
    mockOccupancy.textContent = `${occRate}%`;
  }, 4500);
}

