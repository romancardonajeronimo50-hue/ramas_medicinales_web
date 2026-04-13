const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

menuToggle.addEventListener('click', () => {
  menu.classList.toggle('active');
});

document.querySelectorAll('.menu a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('active');
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const correo = document.getElementById('correo').value.trim();
  const tema = document.getElementById('tema').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();

  if (!nombre || !correo || !tema || !mensaje) {
    formMessage.textContent = 'Por favor, completa todos los campos antes de enviar.';
    formMessage.style.color = '#a34b38';
    return;
  }

  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!correoValido.test(correo)) {
    formMessage.textContent = 'Por favor, ingresa un correo electrónico válido.';
    formMessage.style.color = '#a34b38';
    return;
  }

  formMessage.textContent = `Solicitud enviada correctamente. Gracias, ${nombre}.`;
  formMessage.style.color = '#335843';
  contactForm.reset();
});
