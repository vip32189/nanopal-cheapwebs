const whatsappNumber = '573189516377';

const projects = [
  { title: 'Sancor | Reserva tu servicio', type: 'Reservas · Servicios', description: 'Sitio para consultar servicios o productos de Sancor y solicitar una cita directamente por WhatsApp.', url: 'https://vip32189.github.io/Sancor', images: ['sancor-01.webp', 'sancor-02.webp', 'sancor-03.webp'] },
  { title: 'Sancor · Administración', type: 'Interfaz administrativa', description: 'Interfaz web administrativa asociada al proyecto Sancor para gestionar la información del servicio.', url: 'https://vip32189.github.io/Sacor-admin/', images: ['sancor-admin-01.webp', 'sancor-admin-02.webp', 'sancor-admin-03.webp'] },
  { title: 'Zona de desarrolladores · NanoPal', type: 'Proyectos · Repositorios', description: 'Espacio para explorar proyectos de NanoPal, repositorios de GitHub y demostraciones publicadas.', url: 'https://vip32189.github.io/DevNanoPal', images: ['dev-nanopal-01.webp', 'dev-nanopal-02.webp', 'dev-nanopal-03.webp'] },
  { title: 'NanoPal — Tu compañero inteligente', type: 'Presentación de producto', description: 'Página de presentación de NanoPal, con opciones claras para comenzar a utilizar el proyecto.', url: 'https://vip32189.github.io/Conoce-a-NanoPal', images: ['nanopal-companion-01.webp', 'nanopal-companion-02.webp', 'nanopal-companion-03.webp'] },
  { title: 'Bolsillo claro · Organiza tu dinero', type: 'Aplicación personal', description: 'Aplicación web personal para organizar y gestionar información financiera de forma entendible.', url: 'https://vip32189.github.io/', images: ['billetera-01.webp', 'billetera-02.webp', 'billetera-03.webp'] },
  { title: 'Tesis Digital — Biología: Evolución', type: 'Proyecto educativo', description: 'Proyecto escolar interactivo dedicado al estudio de la evolución biológica.', url: 'https://vip32189.github.io/Tesis-biologia-2026/', images: ['tesis-01.webp', 'tesis-02.webp', 'tesis-03.webp'] },
  { title: 'Atlas Evolutivo · Cuaderno de campo', type: 'Guía visual · Educación', description: 'Guía visual sobre microevolución y macroevolución, con preguntas, pistas y escalas.', url: 'https://vip32189.github.io/atlas-evolutivo/', images: ['atlas-01.webp', 'atlas-02.webp', 'atlas-03.webp'] },
  { title: 'Mi Diario Personal', type: 'Diario · Aplicación web', description: 'Página o aplicación web para llevar un diario personal de manera privada y sencilla.', url: 'https://vip32189.github.io/Diario', images: ['diario-01.webp', 'diario-02.webp', 'diario-03.webp'] }
];

const whatsappMessage = (message) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const projectList = document.querySelector('#project-list');

function previewMarkup(project) {
  return `<div class="preview-strip" aria-label="Previsualización de ${project.title}">${project.images.map((image, imageIndex) => `<span class="preview-frame"><img src="./public/images/examples/${image}" alt="Captura ${imageIndex + 1} de ${project.title}" loading="lazy"><span class="preview-label">Ver proyecto</span></span>`).join('')}</div>`;
}

function galleryMarkup(project) {
  return `<div class="expanded-gallery" aria-label="Capturas ampliadas de ${project.title}">${project.images.map((image, imageIndex) => `<figure><img src="./public/images/examples/${image}" alt="Captura ampliada ${imageIndex + 1} de ${project.title}" loading="lazy"><figcaption>Vista ${String(imageIndex + 1).padStart(2, '0')}</figcaption></figure>`).join('')}</div>`;
}

function projectMarkup(project, index) {
  return `<article class="project-card reveal" data-project="${index}">
    <button class="project-toggle" type="button" aria-expanded="false" aria-controls="project-panel-${index}">
      <span class="project-index">0${index + 1}</span>
      <span class="project-heading"><span class="project-name">${project.title}</span><span class="project-type">${project.type}</span>${previewMarkup(project)}</span>
      <span class="chevron" aria-hidden="true">+</span>
    </button>
    <div class="project-panel" id="project-panel-${index}">
      <div class="project-panel-inner">
        <div class="project-description"><strong>Qué resuelve</strong>${project.description}</div>
        ${galleryMarkup(project)}
        <div class="project-actions"><a class="button button-primary" href="${project.url}" target="_blank" rel="noopener noreferrer">Ver ejemplo <span aria-hidden="true">↗</span></a><a class="button button-secondary" href="${whatsappMessage(`Hola, vi el ejemplo “${project.title}” de NanoPal y quiero preguntar por una página web parecida.`)}" target="_blank" rel="noopener noreferrer">Preguntar por este ejemplo <span aria-hidden="true">↗</span></a></div>
      </div>
    </div>
  </article>`;
}

projectList.innerHTML = projects.map(projectMarkup).join('');

document.querySelectorAll('.project-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const item = toggle.closest('.project-card');
    const isOpen = item.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
});

document.querySelectorAll('[data-wa]').forEach((link) => {
  const messages = {
    header: 'Hola, vi la página de NanoPal y quiero hablar sobre una página web.',
    quote: 'Hola, vi la página de NanoPal y quiero solicitar una cotización para una página web.',
    appointment: 'Hola, vi la página de NanoPal y quiero solicitar una cita para hablar de mi proyecto.',
    service: 'Hola, quiero preguntar por el servicio de páginas web estables, modernas y económicas de NanoPal.',
    contact: 'Hola, vi la página de NanoPal y quiero conversar sobre una idea para una página web.'
  };
  const message = messages[link.dataset.wa];
  if (message) link.href = whatsappMessage(message);
});

document.querySelector('#share-whatsapp').addEventListener('click', () => {
  window.open(whatsappMessage(`Mira este servicio de páginas web de NanoPal: ${window.location.href}`), '_blank', 'noopener,noreferrer');
});
