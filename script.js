// Simple interactivity: menu toggle, theme toggle, smooth reveal, contact form handler, smooth scroll
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const themeToggle = document.getElementById('themeToggle');
  const yearEl = document.getElementById('year');

  // Year in footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle
  menuBtn && menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
    // Basic mobile nav behavior: show/hide by toggling style
    if (nav.style.display === 'flex' || nav.style.display === '') {
      nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '8px';
      nav.style.marginTop = '8px';
      nav.style.background = 'var(--glass)';
      nav.style.padding = '12px';
      nav.style.borderRadius = '8px';
    } else {
      nav.style.display = 'flex';
    }
  });

  // Theme toggle (dark / light)
  const currentTheme = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(currentTheme);
  themeToggle && themeToggle.addEventListener('click', () => {
    const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  function setTheme(t){
    document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : '');
    localStorage.setItem('theme', t);
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('show');
    });
  }, {threshold: 0.15});
  reveals.forEach(r => io.observe(r));
});

// Contact form handler (demo: prevents actual network call)
function handleContact(e){
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim()
  };
  if(!data.name || !data.email || !data.message){
    alert('Mohon lengkapi semua field.');
    return;
  }
  // Here Anda bisa mengganti menjadi fetch() ke backend atau layanan form (Formspree, Netlify Forms, dsb.)
  alert('Terima kasih, ' + data.name + '! Pesan Anda telah diterima (demo).');
  form.reset();
}