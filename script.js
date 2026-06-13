const WHATSAPP_NUMBER = '03345240841';

const hamburger = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) {
      alert('Please fill out both Name and Email fields!');
      return;
    }

    const whatsappText = 
      `*New Portfolio Contact!*\n\n` +
      `👤 *Name:* ${name}\n` +
      `✉️ *Email:* ${email}\n\n` +
      `Hello! I visited your portfolio website and would love to connect. Please get back to me.`;

    const encodedText = encodeURIComponent(whatsappText);

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedText}`;

    window.open(whatsappUrl, '_blank');

    contactForm.reset();
  });
}
