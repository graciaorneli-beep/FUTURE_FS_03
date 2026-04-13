
// ── Navbar scroll effect
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── Scroll reveal
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

// ── Mobile menu
const hmb = document.getElementById('hamburger');
const mob = document.getElementById('mobileMenu');
hmb.addEventListener('click', () => mob.classList.toggle('open'));

function closeMobile() {
  mob.classList.remove('open');
}

// ── Contact formulaire 
function submitForm(btn) {
  const prenom      = document.getElementById('f-prenom').value.trim();
  const nom         = document.getElementById('f-nom').value.trim();
  const email       = document.getElementById('f-email').value.trim();
  const destination = document.getElementById('f-destination').value;
  const message     = document.getElementById('f-message').value.trim();

  if (!prenom || !destination) {
    alert('Merci de renseigner au moins votre prenom et la destination.');
    return;
  }

  const texte =
    `Bonjour Afriroad ! Je souhaite un devis pour mon voyage.\n\n` +
    `Nom : ${prenom} ${nom}\n` +
    `Email : ${email || 'Non renseigne'}\n` +
    `Destination : ${destination}\n` +
    `Message : ${message || 'Aucun message supplementaire'}`;

  const url = `https://wa.me/22891136780?text=${encodeURIComponent(texte)}`;
  window.open(url, '_blank');

  // Feedback visuel
  const orig = btn.textContent;
  btn.textContent = 'Redirection WhatsApp...';
  btn.style.background = '#1a8a3e';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = '';
    btn.disabled = false;
  }, 3000);
}