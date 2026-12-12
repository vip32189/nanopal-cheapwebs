const whatsappNumber = '5731895163777';
const screenshot = './public/images/sancor-preview.webp';

const projects = [
  { title: 'Sancor | Reserva tu servicio', type: 'Reservas · Servicios', description: 'Sitio para consultar servicios o productos de Sancor y solicitar una cita directamente por WhatsApp.', url: 'https://vip32189.github.io/Sancor', image: screenshot },
  { title: 'Sancor · Administración', type: 'Interfaz administrativa', description: 'Interfaz web administrativa asociada al proyecto Sancor para gestionar la información del servicio.', url: 'https://vip32189.github.io/Sacor-admin/' },
  { title: 'Zona de desarrolladores · NanoPal', type: 'Proyectos · Repositorios', description: 'Espacio para explorar proyectos de NanoPal, repositorios de GitHub y demostraciones publicadas.', url: 'https://vip32189.github.io/DevNanoPal' },
  { title: 'NanoPal — Tu compañero inteligente', type: 'Presentación de producto', description: 'Página de presentación de NanoPal, con opciones claras para comenzar a utilizar el proyecto.', url: 'https://vip32189.github.io/Conoce-a-NanoPal' },
  { title: 'Bolsillo claro · Organiza tu dinero', type: 'Aplicación personal', description: 'Aplicación web personal para organizar y gestionar información financiera de forma entendible.', url: 'https://vip32189.github.io/' },
  { title: 'Tesis Digital — Biología: Evolución', type: 'Proyecto educativo', description: 'Proyecto escolar interactivo dedicado al estudio de la evolución biológica.', url: 'https://vip32189.github.io/Tesis-biologia-2026/' },
  { title: 'Atlas Evolutivo · Cuaderno de campo', type: 'Guía visual · Educación', description: 'Guía visual sobre microevolución y macroevolución, con preguntas, pistas y escalas.', url: 'https://vip32189.github.io/atlas-evolutivo/' },
  { title: 'Mi Diario Personal', type: 'Diario · Aplicación web', description: 'Página o aplicación web para llevar un diario personal de manera privada y sencilla.', url: 'https://vip32189.github.io/Diario' }
];

const projectList = document.querySelector('#project-list');
const placeholder = '<div class="project-image placeholder"><span>Imagen<br />Próximamente</span></div>';

function waLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function projectMarkup(project, index) {
  const imageMarkup = [project.image ? `<div class="project-image"><img src="${project.image}" alt="Captura de muestra de ${project.title}" loading="lazy" /></div>` : placeholder, placeholder, placeholder].join('');
  return `<article class="project-item reveal" data-project="${index}">
    <button class="project-toggle" type="button" aria-expanded="false" aria-controls="project-panel-${index}">
      <span class="project-index">0${index + 1}</span>
      <span><span class="project-name">${project.title}</span><span class="project-type">${project.type}</span></span>
      <span class="chevron" aria-hidden="true">+</span>
    </button>
    <div class="project-panel" id="project-panel-${index}">
      <div class="project-panel-inner">
        <div class="project-description"><strong>Qué resuelve</strong>${project.description}<div class="project-actions"><a class="button button-primary" href="${project.url}" target="_blank" rel="noopener noreferrer">Ver ejemplo <span aria-hidden="true">↗</span></a><a class="button button-secondary" href="${waLink(`Hola, vi el ejemplo “${project.title}” de NanoPal y quiero preguntar por una página web parecida.`)}" target="_blank" rel="noopener noreferrer">Preguntar por este ejemplo <span aria-hidden="true">↗</span></a></div></div>
        <div class="project-images" aria-label="Imágenes de muestra de ${project.title}">${imageMarkup}</div>
      </div>
    </div>
  </article>`;
}

projectList.innerHTML = projects.map(projectMarkup).join('');

document.querySelectorAll('.project-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const item = toggle.closest('.project-item');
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
  if (message) link.href = waLink(message);
});

document.querySelector('#share-whatsapp').addEventListener('click', () => {
  const message = `Mira este servicio de páginas web de NanoPal: ${window.location.href}`;
  window.open(waLink(message), '_blank', 'noopener,noreferrer');
});
