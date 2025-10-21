// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-menu a').forEach(n =>
  n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  })
);

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Typing effect
function typeWriter(element, text, speed = 100, callback = null) {
  let i = 0;
  element.textContent = '';
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else if (callback) callback();
  }
  type();
}

// Page load animations
window.addEventListener('load', () => {
  const heroH1 = document.querySelector('.hero-text h1');
  const heroH2 = document.querySelector('.hero-text h2');
  const heroH3 = document.querySelector('.hero-text h3');

  if (heroH1 && heroH2 && heroH3) {
    typeWriter(heroH1, 'Hello .', 150, () => {
      typeWriter(heroH2, "I'm Arife", 120, () => {
        heroH3.textContent = "Computer Engineering Student & Software Developer";
      });
    });
  }

  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => { document.body.style.opacity = '1'; }, 100);
});

// CV Modal
document.addEventListener('DOMContentLoaded', () => {
  const secondaryBtn = document.querySelector('.hero-buttons .btn-secondary');
  const cvModal = document.getElementById('cvModal');
  const cvTrBtn = document.getElementById('cvTrBtn');
  const cvEnBtn = document.getElementById('cvEnBtn');

  if (secondaryBtn && cvModal) {
    secondaryBtn.addEventListener('click', () => {
      cvModal.style.display = 'block';
    });

    cvTrBtn?.addEventListener('click', () => {
      downloadFile('assets/cv/arife-cinar-cv-tr.pdf');
      cvModal.style.display = 'none';
    });
    cvEnBtn?.addEventListener('click', () => {
      downloadFile('assets/cv/arife-cinar-cv-en.pdf');
      cvModal.style.display = 'none';
    });

    window.addEventListener('click', e => {
      if (e.target === cvModal) cvModal.style.display = 'none';
    });
  }

  function downloadFile(url) {
    const link = document.createElement('a');
    link.href = url;
    link.download = url.split('/').pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
});

// Contact form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    if (!name || !email || !message) {
      alert('Please fill in all fields');
      return;
    }
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    setTimeout(() => {
      alert('Message sent successfully!');
      this.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);
  });
}

// Navbar background scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(26, 26, 26, 0.98)';
  } else {
    navbar.style.background = 'rgba(26, 26, 26, 0.95)';
  }
});
