(() => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const progressBar = document.getElementById('progressBar');
  const backToTop = document.getElementById('backToTop');
  const contactToggle = document.getElementById('contactToggle');
  const contactPanel = document.getElementById('contactPanel');

  // The existing سەرەتا link always returns to the absolute top of the document.
  backToTop?.addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  });

  // The site uses a permanent dark theme; no theme switch or print control.
  document.documentElement.dataset.theme = 'dark';

  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  contactToggle?.addEventListener('click', () => {
    const isOpen = contactToggle.getAttribute('aria-expanded') !== 'true';
    contactToggle.setAttribute('aria-expanded', String(isOpen));
    if (contactPanel) contactPanel.hidden = !isOpen;
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('#contactMenu')) {
      if (contactPanel) contactPanel.hidden = true;
      contactToggle?.setAttribute('aria-expanded', 'false');
    }
  });

  // Copy the email address or phone number when its contact row is selected.
  const copyFeedback = document.getElementById('copyFeedback');
  contactPanel?.querySelectorAll('[data-copy]').forEach(link => {
    link.addEventListener('click', async event => {
      event.preventDefault();
      const value = link.getAttribute('data-copy') || '';
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
          copied = true;
        } else {
          const field = document.createElement('textarea');
          field.value = value;
          field.setAttribute('readonly', '');
          field.style.position = 'fixed';
          field.style.opacity = '0';
          document.body.appendChild(field);
          field.select();
          copied = document.execCommand('copy');
          field.remove();
        }
      } catch (_) {
        copied = false;
      }
      if (copyFeedback) {
        copyFeedback.textContent = copied ? 'Copied to clipboard ✓' : 'Copy unavailable — please select the text';
      }
    });
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
})();
