function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  if (!mobileMenuBtn || !mobileDrawer || !iconOpen || !iconClose) return;

  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileDrawer.classList.contains('hidden');
    mobileDrawer.classList.toggle('hidden');
    iconOpen.classList.toggle('hidden', isHidden);
    iconClose.classList.toggle('hidden', !isHidden);
  });
}

function highlightActiveNav() {
  const currentPage = document.body.getAttribute('data-page') || 'home';

  document.querySelectorAll('.nav-link').forEach((link) => {
    const isCurrent = link.getAttribute('data-nav') === currentPage;
    if (isCurrent) {
      link.classList.add('bg-brand-crimson', 'text-white', 'shadow-sm');
      link.classList.remove('text-slate-700', 'hover:bg-brand-warm');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('bg-brand-crimson', 'text-white', 'shadow-sm');
      link.classList.add('text-slate-700', 'hover:bg-brand-warm');
      link.removeAttribute('aria-current');
    }
  });
}

function initAdmissionsPage() {
  const select = document.getElementById('admProgram');
  if (select) {
    const params = new URLSearchParams(window.location.search);
    const requestedProgram = params.get('program');
    if (requestedProgram) {
      for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value === requestedProgram) {
          select.selectedIndex = i;
          break;
        }
      }
    }
  }

  const admissionsForm = document.getElementById('admissions-form');
  if (!admissionsForm) return;

  admissionsForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const child = escapeHTML(document.getElementById('admChildName').value.trim());
    const age = escapeHTML(document.getElementById('admChildAge').value.trim());
    const prog = escapeHTML(document.getElementById('admProgram').value);
    const parent = escapeHTML(document.getElementById('admParent').value.trim());

    const successBox = document.getElementById('adm-success');
    if (successBox) {
      successBox.innerHTML = `Thank you, ${parent}! Your enrollment inquiry for <strong>${child}</strong> (${age}) in <strong>${prog}</strong> has been received for Center Administrator <strong>Rachel S. Dy</strong>. We will contact you shortly!`;
      successBox.classList.remove('hidden');
    }
    this.reset();
  });
}

function initContactPage() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = escapeHTML(document.getElementById('cntName').value.trim());
    const info = escapeHTML(document.getElementById('cntInfo').value.trim());

    const successBox = document.getElementById('cnt-success');
    if (successBox) {
      successBox.innerHTML = `Thank you, ${name}! Your message to Center Administrator <strong>Rachel S. Dy</strong> has been sent. We will reply via <strong>${info}</strong> soon.`;
      successBox.classList.remove('hidden');
    }
    this.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  highlightActiveNav();
  initAdmissionsPage();
  initContactPage();
});
