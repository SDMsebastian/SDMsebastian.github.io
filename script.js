/* ===========================================================
   SDM WEB STUDIO — script.js
   =========================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- NAVBAR: transparente -> sólida al hacer scroll ---------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- MENU MOVIL ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  /* ---------- SCROLL REVEAL ---------- */
  const revealItems = document.querySelectorAll('.reveal, .reveal-scale');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealItems.forEach(el => revealObserver.observe(el));

  /* ---------- PROCESO: activa el número al hacer scroll ---------- */
  document.querySelectorAll('.p-step').forEach(el => revealObserver.observe(el));
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); });
  }, { threshold: 0.4 });
  document.querySelectorAll('.p-step').forEach(el => stepObserver.observe(el));

  /* ---------- CONTADORES ANIMADOS ---------- */
  const counters = document.querySelectorAll('.count');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCount(entry.target); counterObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- FAQ ACORDEON ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------- WHATSAPP: mensaje automático ---------- */
  const WA_NUMBER = '18299895998';
  const waLink = (projectName) => {
    const msg = `Hola, vi la demo de "${projectName}" y me gustaría una página similar para mi negocio.`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  /* ---------- DATA: PORTAFOLIO ---------- */
  const projects = [
    // Salen al tocar una categoría o "Ver todos los proyectos".
    { name: 'A&C Aura Cleaning', cat: 'servicios', group: 'empresas', catLabel: 'Servicios de limpieza', tag: 'SERV', featured: 'En línea', demo: 'https://acauracleaning.com', img: 'demos/previews/aura.jpg', desc: 'Plataforma de reservas de limpieza: el cliente reserva online, recibe confirmación por correo y la empresa gestiona todo desde su panel de administración.', tech: ['Reservas online', 'Panel admin', 'Correos automáticos', 'Dominio propio'], grad: 'linear-gradient(135deg,#b45309,#111)' },
    { name: 'Ramo de Letras', cat: 'floristerias', group: 'tiendas', catLabel: 'Floristerías y regalos', tag: 'RAMO', demo: 'rosa/', img: 'demos/previews/ramo.jpg', desc: 'Un ramo de rosas en 3D hecho de miles de letras que florece en vivo. Pones el nombre en la tarjeta, eliges el color y envías el enlace como regalo.', tech: ['3D en vivo', 'Texto personalizado', 'Enlace para regalar'], grad: 'linear-gradient(135deg,#ff4f9c,#0a0509)' },
    { name: 'Casabe', cat: 'restaurantes', group: 'comida', catLabel: 'Restaurantes', tag: 'REST', demo: 'demos/casabe/', img: 'demos/previews/casabe.jpg', desc: 'Cocina dominicana con plato del día, menú por categorías, pedido para llevar o delivery por WhatsApp y reserva de mesa.', tech: ['Pedidos', 'Menú', 'Reservas'], grad: 'linear-gradient(135deg,#e3a72f,#1d3a2c)' },
    { name: 'Casa Batey', cat: 'hoteles', group: 'viajes', catLabel: 'Hoteles', tag: 'HOTEL', demo: 'demos/batey/', img: 'demos/previews/batey.jpg', desc: 'Hotel boutique frente al mar: buscador de fechas, habitaciones con el total de la estadía y ventajas de reservar directo.', tech: ['Reservas', 'Calculadora', 'Reserva directa'], grad: 'linear-gradient(135deg,#16697a,#0f2e36)' },
    { name: 'Centro Médico Vitalia', cat: 'clinicas', group: 'belleza', catLabel: 'Clínicas', tag: 'CLINICA', demo: 'demos/vitalia/', img: 'demos/previews/vitalia.jpg', desc: 'Centro médico con citas en tres pasos, seguros aceptados con su cobertura, médicos, horario y emergencias.', tech: ['Citas en línea', 'Seguros', 'Especialidades'], grad: 'linear-gradient(135deg,#13696f,#0c3b3f)' },
    { name: 'Calle 8', cat: 'tiendas', group: 'tiendas', catLabel: 'Tiendas', tag: 'TIENDA', demo: 'demos/calle8/', img: 'demos/previews/calle8.jpg', desc: 'Tienda de tenis y ropa con filtros, tallas, favoritos, inicio de sesión con Google y carrito con envío gratis.', tech: ['Carrito', 'Inicio de sesión', 'Filtros'], grad: 'linear-gradient(135deg,#ff4d1f,#111111)' },
    { name: 'Umbral Inmobiliaria', cat: 'inmobiliarias', group: 'empresas', catLabel: 'Inmobiliarias', tag: 'INMO', demo: 'demos/umbral/', img: 'demos/previews/umbral.jpg', desc: 'Inmobiliaria con mapa por sector, filtros de precio y habitaciones, cuota del préstamo y visita por WhatsApp.', tech: ['Mapa por sector', 'Filtros', 'Calculadora'], grad: 'linear-gradient(135deg,#b8432f,#14233a)' },
    { name: 'Dos Carriles Autos', cat: 'dealers', group: 'tiendas', catLabel: 'Dealers', tag: 'DEALER', demo: 'demos/carriles/', img: 'demos/previews/carriles.jpg', desc: 'Dealer donde el cliente dice cuánto puede pagar al mes y ve los vehículos que le alcanzan, con comparador.', tech: ['Cuota mensual', 'Inventario', 'Comparador'], grad: 'linear-gradient(135deg,#f7c600,#25282b)' },
    { name: 'FacturaPlus', cat: 'sistemas', group: 'empresas', catLabel: 'Sistema de facturación', tag: 'SIST', demo: 'demos/facturacion/', img: 'demos/previews/facturacion.jpg', desc: 'Sistema de facturación con NCF, cálculo automático de ITBIS, clientes, inventario y facturas listas para imprimir o enviar.', tech: ['Facturación', 'NCF / ITBIS', 'Inventario', 'Panel'], grad: 'linear-gradient(135deg,#1d4ed8,#0b1222)' },
    { name: 'Colegio Mamey', cat: 'colegios', group: 'empresas', catLabel: 'Colegios', tag: 'COLEGIO', demo: 'demos/mamey/', img: 'demos/previews/mamey.jpg', desc: 'Colegio donde los padres eligen la edad y ven nivel, horario, mensualidad y requisitos, y agendan su visita.', tech: ['Buscador por edad', 'Requisitos', 'Agenda de visitas'], grad: 'linear-gradient(135deg,#8fd9ae,#1b2a4a)' },
    { name: 'Salitre Viajes', cat: 'agencias', group: 'viajes', catLabel: 'Agencias de viajes', tag: 'VIAJES', demo: 'demos/salitre/', img: 'demos/previews/salitre.jpg', desc: 'Excursiones a Bahía de las Águilas, Samaná y Punta Cana, con buscador por destino y fecha, total por persona y reserva por WhatsApp.', tech: ['Portada animada', 'Calendario', 'Reservas por WhatsApp'], grad: 'linear-gradient(135deg,#0a7fa8,#f7b98f)' },
    { name: 'Navaja Club', cat: 'barberias', group: 'belleza', catLabel: 'Barberías', tag: 'BARBER', demo: 'demos/navaja/', img: 'demos/previews/navaja.jpg', desc: 'Barbería con servicios y precios que se suman a la cita, reserva por barbero, día y hora, galería de trabajos y membresía.', tech: ['Reservas', 'Precios', 'Membresía'], grad: 'linear-gradient(135deg,#c8a15a,#0f0f0e)' },
    { name: 'Nácar Salón & Spa', cat: 'belleza', group: 'belleza', catLabel: 'Salones de belleza', tag: 'BELLEZA', demo: 'demos/nacar/', img: 'demos/previews/nacar.jpg', desc: 'Salón y spa con servicios y precios que se suman a la cita, reserva por estilista, día y hora, y antes y después.', tech: ['Reservas', 'Precios', 'Antes y después'], grad: 'linear-gradient(135deg,#f2b8c6,#2a1620)' },
    { name: 'Piso 27', cat: 'bares', group: 'comida', catLabel: 'Bares', tag: 'BAR', demo: 'demos/piso27/', img: 'demos/previews/piso27.jpg', desc: 'Rooftop con cuenta regresiva del evento, carta de cócteles, plan de la semana y plano para elegir tu mesa.', tech: ['Plano de mesas', 'Reservas', 'Eventos'], grad: 'linear-gradient(135deg,#ff4f9a,#120c24)' },
    { name: 'Molienda Café', cat: 'cafeterias', group: 'comida', catLabel: 'Cafeterías', tag: 'CAFE', demo: 'demos/molienda/', img: 'demos/previews/molienda.jpg', desc: 'Café y brunch en la Zona Colonial: menú por categorías, pedido para recoger, horario en vivo y reserva de mesa.', tech: ['Menú con pedido', 'Reservas', 'Horario en vivo'], grad: 'linear-gradient(135deg,#5b1d24,#22150f)' },
    { name: 'Forja Training Club', cat: 'gimnasios', group: 'belleza', catLabel: 'Gimnasios', tag: 'GYM', demo: 'https://sdmwebstudio.com/pagina-de-prueba-clientes/demo-gimnasio-3d/', img: 'demos/previews/gimnasio-3d.jpg?v=2', desc: 'Gimnasio con animación 3D: pesas y una barra que giran mientras bajas, clases, programa de 12 semanas y membresías.', tech: ['Animación 3D', 'Scroll animado', 'Membresías', 'WhatsApp'], grad: 'linear-gradient(135deg,#7f1d1d,#0b0c0e)' },
    { name: 'Contraluz Estudio', cat: 'fotografia', group: 'empresas', catLabel: 'Fotografía', tag: 'FOTO', demo: 'demos/contraluz/', img: 'demos/previews/contraluz.jpg', desc: 'Estudio de fotografía con galería 3D al hacer scroll, trabajos por categoría, paquetes con precio y reserva de sesión.', tech: ['Galería 3D', 'Filtros', 'Paquetes', 'Reservas'], grad: 'linear-gradient(135deg,#b45309,#121110)' },
    { name: 'Filo Estudio', cat: 'creativos', group: 'empresas', catLabel: 'Estudios creativos', tag: 'CREATIVO', demo: 'demos/filo/', img: 'demos/previews/filo.jpg?v=2', desc: 'Estudio de diseño de marca con portada degradada, casos en carrusel, servicios con precio y formulario para empezar un proyecto.', tech: ['Estrella que se abre al bajar', 'Cursor animado', 'Carrusel de casos'], grad: 'linear-gradient(135deg,#4b37ff,#ff5cc8)' },
    // Fuera de la vista (sus enlaces siguen activos): Cima Café (demos/cima/), Sonrisa Plena (demos/landing/), Krung Travel (demos/krung/) y La Guagua Tours (demos/guagua/, enlazada en los correos de febrero).
  ];

  const portfolioGrid = document.getElementById('portfolioGrid');
  const moreBtn = document.getElementById('pMore');
  const renderProjects = (filter) => {
    portfolioGrid.innerHTML = '';
    const all = filter === 'all';
    const list = all ? projects : projects.filter(p => p.group === filter);
    if (moreBtn) moreBtn.hidden = all;
    portfolioGrid.hidden = !list.length;
    list.forEach((p, i) => {
      const card = document.createElement('article');
      card.className = 'glass-card p-card';
      card.style.setProperty('--i', i);
      card.innerHTML = `
        <div class="p-preview" style="background:${p.grad}">
          <div class="p-browser-bar"><span></span><span></span><span></span></div>
          ${p.featured ? `<span class="p-live"><i></i>${p.featured}</span>` : ''}
          ${p.img
            ? `<a class="p-shot" href="${p.demo}" target="_blank" rel="noopener"><img src="${p.img}" alt="Vista previa de ${p.name}" loading="lazy"></a>`
            : `<div class="p-mock">
            <div class="p-mock-title">${p.name}</div>
            <div class="p-mock-sub">${p.catLabel} · sitio web</div>
            <span class="p-mock-btn">Reservar / Contactar</span>
          </div>`}
        </div>
        <div class="p-body">
          <div class="p-cat">${p.catLabel}</div>
          <h3 class="p-title">${p.name}</h3>
          <p class="p-desc">${p.desc}</p>
          <div class="p-tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
          <div class="p-actions">
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">${p.featured ? 'Ver sitio' : 'Ver Demo'}</a>` : ''}
            <a href="${waLink(p.name)}" target="_blank" class="btn btn-whatsapp btn-sm">Quiero una así</a>
          </div>
        </div>`;
      portfolioGrid.appendChild(card);
    });
  };
  /* ---------- BANDA: selección que se desliza sola (el movimiento está en hero-footer.js) ---------- */
  const beltTrack = document.querySelector('#belt .belt-track');
  if (beltTrack) {
    const BELT = ['Casabe', 'Ramo de Letras', 'Salitre Viajes', 'Piso 27', 'A&C Aura Cleaning', 'Casa Batey', 'Contraluz Estudio', 'Calle 8', 'Navaja Club', 'Colegio Mamey', 'Umbral Inmobiliaria', 'Nácar Salón & Spa'];
    const cards = BELT.map(n => projects.find(p => p.name === n)).filter(Boolean).map(p => {
      const file = p.img.split('/').pop().split('.')[0];
      return `<a class="belt-card" href="${p.demo}" target="_blank" rel="noopener" draggable="false">
        <span class="belt-shot"><img src="demos/previews/md/${file}.webp" alt="" width="840" height="564" decoding="async" loading="lazy" draggable="false"><span class="belt-go">${p.featured ? 'Ver sitio' : 'Ver Demo'}</span></span>
        <span class="belt-name">${p.name}</span><span class="belt-cat">${p.catLabel}</span></a>`;
    }).join('');
    beltTrack.innerHTML = `<div class="belt-set">${cards}</div><div class="belt-set" aria-hidden="true">${cards}</div>`;
    beltTrack.querySelectorAll('[aria-hidden] a').forEach(a => { a.tabIndex = -1; });
  }
  const filterBtns = document.querySelectorAll('.filter-btn');
  const setFilter = (filter) => {
    filterBtns.forEach(b => {
      const on = b.dataset.filter === filter;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
    renderProjects(filter);
  };
  // Tocar otra vez la categoría elegida guarda los proyectos
  filterBtns.forEach(btn => btn.addEventListener('click', () => setFilter(btn.classList.contains('active') ? '' : btn.dataset.filter)));
  if (moreBtn) moreBtn.addEventListener('click', () => {
    setFilter('all');
    const link = portfolioGrid.querySelector('a');
    if (link) link.focus({ preventScroll: true });
  });

  /* ---------- DATA: PROYECTOS DE EJEMPLO (demos, no clientes) ---------- */
  const cases = [
    { biz: 'Piso 27', cat: 'Bar', letter: 'P27',
      goal: 'Atraer más clientes los fines de semana y facilitar reservas de mesas.',
      problem: 'Muchos bares solo tienen Instagram: sin forma de reservar ni de aparecer en Google.',
      solution: 'Página web con reservas online, menú de cócteles y ubicación destacada.',
      result: 'Más reservas de mesas para eventos, sin ir y venir de mensajes.' },
    { biz: 'Sabor Criollo', cat: 'Restaurante', letter: 'SC',
      goal: 'Aumentar pedidos para llevar y reducir llamadas telefónicas.',
      problem: 'Los clientes no encuentran el menú actualizado ni una forma rápida de pedir.',
      solution: 'Menú digital interactivo con pedidos directos por WhatsApp.',
      result: 'Los pedidos llegan organizados al WhatsApp, listos para preparar.' },
    { biz: 'Navaja Club', cat: 'Barbería', letter: 'NC',
      goal: 'Reducir citas perdidas y proyectar una imagen más profesional.',
      problem: 'Las citas se agendan solo por mensajes y los horarios se cruzan.',
      solution: 'Sistema de reservas online con catálogo de servicios y precios claros.',
      result: 'Agenda organizada y menos cancelaciones de última hora.' },
    { biz: 'Casa Batey', cat: 'Hotel', letter: 'CB',
      goal: 'Aumentar reservas directas y reducir dependencia de plataformas externas.',
      problem: 'Las plataformas de reservas cobran comisiones altas por cada huésped.',
      solution: 'Landing premium con galería de habitaciones y formulario de reserva directa.',
      result: 'Reservas directas, sin comisiones adicionales.' },
  ];

  const caseGrid = document.getElementById('caseGrid');
  if (caseGrid) cases.forEach((c, i) => {
    const card = document.createElement('article');
    card.className = 'glass-card case-card reveal';
    card.style.setProperty('--i', i);
    card.innerHTML = `
      <div class="case-top">
        <div class="case-badge">${c.letter}</div>
        <div><div class="case-biz">${c.biz}</div><div class="case-cat">${c.cat}</div></div>
      </div>
      <div class="case-row"><span class="case-label">Objetivo</span><span class="case-text">${c.goal}</span></div>
      <div class="case-row"><span class="case-label">El reto</span><span class="case-text">${c.problem}</span></div>
      <div class="case-row"><span class="case-label">Solución</span><span class="case-text">${c.solution}</span></div>
      <div class="case-result"><b>Para qué sirve:</b> ${c.result}</div>`;
    caseGrid.appendChild(card);
    revealObserver.observe(card);
  });

  /* ---------- FORMULARIO DE CONTACTO ---------- */
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const [nombre, negocio, tipo] = contactForm.querySelectorAll('input, select');
    const mensaje = contactForm.querySelector('textarea').value;
    const texto = window.SDM_LANG === 'en'
      ? `Hi, I'm ${nombre.value} from "${negocio.value}" (${tipo.selectedOptions[0] ? tipo.selectedOptions[0].textContent : tipo.value}). ${mensaje}`
      : `Hola, soy ${nombre.value} de "${negocio.value}" (${tipo.value}). ${mensaje}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`, '_blank');
  });

});

/* Planes mensuales: en el celular salen cerrados y se abren al tocarlos */
document.querySelectorAll('.plans-fold').forEach(function (g) {
  g.classList.add('can-fold');
  g.addEventListener('click', function (e) {
    if (!e.target.closest('.plan-toggle') && (e.target.closest('a') || e.target.closest('.plan-list'))) return;
    if (!window.matchMedia('(max-width:960px)').matches) return;
    var c = e.target.closest('.plan-card'); if (!c) return;
    c.querySelector('.plan-toggle').setAttribute('aria-expanded', c.classList.toggle('open'));
  });
});
