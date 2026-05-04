
// =====================================================
// SMILECRAFT DENTAL — SHARED SCRIPTS
// =====================================================

// ── Cookie Consent ──────────────────────────────────
function initCookieBanner() {
  if (localStorage.getItem('sc_cookies')) return;
  const banner = document.getElementById('cookieBanner');
  if (banner) {
    setTimeout(() => banner.classList.add('show'), 800);
  }
}

function acceptCookies() {
  localStorage.setItem('sc_cookies', 'accepted');
  hideCookieBanner();
}

function declineCookies() {
  localStorage.setItem('sc_cookies', 'declined');
  hideCookieBanner();
}

function hideCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (banner) {
    banner.classList.remove('show');
    setTimeout(() => banner.remove(), 400);
  }
}

// ── Back To Top ──────────────────────────────────────
function initBackToTop() {
  window.addEventListener('scroll', () => {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    if (window.scrollY > 500) {
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'all';
    } else {
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
    }
  });
}

// ── Toast ────────────────────────────────────────────
function showToast(title, message) {
  const t = document.getElementById('toast');
  if (!t) return;
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastMessage').textContent = message;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 5000);
}

// ── Mobile Menu ──────────────────────────────────────
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const icon = document.getElementById('menuIcon');
  if (!menu) return;
  menu.classList.toggle('open');
  icon && icon.setAttribute('icon', menu.classList.contains('open') ? 'lucide:x' : 'lucide:menu');
}
function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const icon = document.getElementById('menuIcon');
  menu && menu.classList.remove('open');
  icon && icon.setAttribute('icon', 'lucide:menu');
}

// ── Appointment Modal ────────────────────────────────
function openModal() {
  const m = document.getElementById('appointmentModal');
  if (m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; }
}
function closeModal() {
  const m = document.getElementById('appointmentModal');
  if (m) { m.classList.remove('active'); document.body.style.overflow = ''; }
}

// ── Init ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initCookieBanner();
  initBackToTop();

  // Min date on all date inputs
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(el => el.setAttribute('min', today));

  // Escape closes modal
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
      }
    });
  });
});
