// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

// Reveal sections as they enter the viewport; respect reduced-motion preferences.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Show a designed initials fallback if assets/avata.png cannot load.
const avatar = document.getElementById('avatarImage');
const fallback = document.getElementById('avatarFallback');
const showAvatar = () => {
  avatar.style.display = 'block';
  if (fallback) fallback.style.display = 'none';
};
const showAvatarFallback = () => {
  avatar.style.display = 'none';
  if (fallback) fallback.style.display = 'flex';
};
avatar?.addEventListener('load', showAvatar);
avatar?.addEventListener('error', showAvatarFallback);
if (avatar?.complete) {
  if (avatar.naturalWidth > 0) showAvatar();
  else showAvatarFallback();
}

// Keep the footer year current.
const year = document.querySelector('.footer-year');
if (year) year.textContent = `© ${new Date().getFullYear()}`;
