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
    { name: 'A&C Aura Cleaning', cat: 'servicios', catLabel: 'Servicios de limpieza', tag: 'SERV', featured: 'En línea', demo: 'https://acauracleaning.com', img: 'demos/previews/aura.jpg', desc: 'Plataforma de reservas de limpieza: el cliente reserva online, recibe confirmación por correo y la empresa gestiona todo desde su panel de administración.', tech: ['Reservas online', 'Panel admin', 'Correos automáticos', 'Dominio propio'], grad: 'linear-gradient(135deg,#b45309,#111)' },
    { name: 'FacturaPlus', cat: 'sistemas', catLabel: 'Sistema de facturación', tag: 'SIST', demo: 'demos/facturacion/', img: 'demos/previews/facturacion.jpg', desc: 'Sistema de facturación con NCF, cálculo automático de ITBIS, clientes, inventario y facturas listas para imprimir o enviar.', tech: ['Facturación', 'NCF / ITBIS', 'Inventario', 'Panel'], grad: 'linear-gradient(135deg,#1d4ed8,#0b1222)' },
    { name: 'Sonrisa Plena', cat: 'landing', catLabel: 'Landing page · Clínica', tag: 'LANDING', demo: 'demos/landing/', img: 'demos/previews/landing.jpg', desc: 'Landing page clásica para captar clientes: servicios, pasos, opiniones y formulario para agendar.', tech: ['Landing page', 'Formulario', 'SEO'], grad: 'linear-gradient(135deg,#0ea5a4,#0b2540)' },
    { name: 'Rústica Barbershop', cat: 'barberias', catLabel: 'Barberías', tag: 'BARBER', demo: 'demos/barberia/', img: 'demos/previews/barberia.jpg', desc: 'Reserva de citas online: el cliente elige servicio, barbero, día y hora disponible en segundos.', tech: ['Reservas', 'Horarios', 'WhatsApp'], grad: 'linear-gradient(135deg,#1f2937,#020409)' },
    { name: 'Sabor Criollo', cat: 'restaurantes', catLabel: 'Restaurantes', tag: 'REST', demo: 'demos/restaurante/', img: 'demos/previews/restaurante.jpg', desc: 'Menú digital con carrito: el cliente arma su pedido y lo envía directo al WhatsApp del restaurante.', tech: ['Menú digital', 'Pedidos', 'WhatsApp'], grad: 'linear-gradient(135deg,#b45309,#1c1006)' },
    { name: 'Hotel Marea Azul', cat: 'hoteles', catLabel: 'Hoteles', tag: 'HOTEL', demo: 'demos/hotel/', img: 'demos/previews/hotel.jpg', desc: 'Reserva directa sin comisiones: fechas, habitaciones y total calculado al instante.', tech: ['Reservas', 'Calculadora', 'SEO'], grad: 'linear-gradient(135deg,#0e7490,#04141a)' },
    { name: 'Nueva Era', cat: 'tiendas', catLabel: 'Tiendas', tag: 'TIENDA', demo: 'demos/tienda/', img: 'demos/previews/tienda.jpg', desc: 'Tienda online con catálogo, filtros, carrito y pedido por WhatsApp con pago contra entrega.', tech: ['Tienda online', 'Carrito', 'WhatsApp'], grad: 'linear-gradient(135deg,#9333ea,#160a28)' },
    { name: 'La Terraza Bar', cat: 'bares', catLabel: 'Bares', tag: 'BAR', demo: 'demos/terraza-bar/', img: 'demos/previews/terraza-bar.jpg', desc: 'Rooftop con carta de cócteles, eventos de la semana y plano interactivo para elegir y reservar tu mesa.', tech: ['Plano de mesas', 'Reservas', 'Eventos'], grad: 'linear-gradient(135deg,#7c1d3f,#1a0a12)' },
    { name: 'Cantina Roja', cat: 'bares', catLabel: 'Bares', tag: 'BAR', demo: 'demos/cantina-roja/', img: 'demos/previews/cantina-roja.jpg', desc: 'Promos para cada día de la semana, cuenta regresiva del Happy Hour y mapa para llegar.', tech: ['Promos semanales', 'Google Maps', 'Horario en vivo'], grad: 'linear-gradient(135deg,#5b1a8b,#160a26)' },
    { name: 'Fuoco Trattoria', cat: 'restaurantes', catLabel: 'Restaurantes', tag: 'REST', demo: 'demos/fuoco/', img: 'demos/previews/fuoco.jpg', desc: 'Restaurante elegante con historia del chef, carta por secciones y reservas con horarios disponibles.', tech: ['Reservas', 'Menú', 'Diseño premium'], grad: 'linear-gradient(135deg,#166534,#06170d)' },
    { name: 'Café Origen', cat: 'cafeterias', catLabel: 'Cafeterías', tag: 'CAFE', demo: 'demos/cafe-origen/', img: 'demos/previews/cafe-origen.jpg', desc: 'Cafetería con historia de la marca, menú de temporada, horario en vivo y tarjeta de lealtad digital.', tech: ['Tarjeta de lealtad', 'Menú', 'Horario en vivo'], grad: 'linear-gradient(135deg,#92400e,#1a0f04)' },
    { name: 'Bruma Coffee House', cat: 'cafeterias', catLabel: 'Cafeterías', tag: 'CAFE', demo: 'demos/bruma/', img: 'demos/previews/bruma.jpg', desc: 'Café para trabajar: puestos libres en vivo y reserva de mesa o sala de reuniones por horas.', tech: ['Reserva por horas', 'Disponibilidad', 'Ticket'], grad: 'linear-gradient(135deg,#334155,#0a0f18)' },
    { name: 'Clásico Barber Club', cat: 'barberias', catLabel: 'Barberías', tag: 'BARBER', demo: 'demos/clasico-barber/', img: 'demos/previews/clasico-barber.jpg', desc: 'Barbería con comparador antes/después, galería por estilos y planes de membresía mensual o anual.', tech: ['Membresías', 'Antes/después', 'Galería'], grad: 'linear-gradient(135deg,#374151,#050608)' },
    { name: 'Hotel Palma Real', cat: 'hoteles', catLabel: 'Hoteles', tag: 'HOTEL', demo: 'demos/palma-real/', img: 'demos/previews/palma-real.jpg', desc: 'Resort todo incluido en 3 idiomas (español, inglés y francés) con cotizador de estadía.', tech: ['Multilenguaje', 'Cotizador', 'SEO'], grad: 'linear-gradient(135deg,#0369a1,#031420)' },
    { name: 'Tienda Central', cat: 'tiendas', catLabel: 'Tiendas', tag: 'TIENDA', demo: 'demos/tienda-central/', img: 'demos/previews/tienda-central.jpg', desc: 'Supermercado con buscador de productos, ofertas, carrito y pedido para recoger o delivery.', tech: ['Buscador', 'Carrito', 'Delivery'], grad: 'linear-gradient(135deg,#4338ca,#0c0a1e)' },
  ];

  const filterLabelMap = { bares:'BAR', restaurantes:'REST', cafeterias:'CAFE', barberias:'BARBER', hoteles:'HOTEL', tiendas:'TIENDA' };

  const portfolioGrid = document.getElementById('portfolioGrid');
  const renderProjects = (filter = 'all') => {
    portfolioGrid.innerHTML = '';
    const list = filter === 'all' ? projects : projects.filter(p => p.cat === filter);
    list.forEach((p, i) => {
      const card = document.createElement('article');
      card.className = 'glass-card p-card reveal';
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
      revealObserver.observe(card);
    });
  };
  renderProjects();

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  /* ---------- DATA: PROYECTOS DE EJEMPLO (demos, no clientes) ---------- */
  const cases = [
    { biz: 'La Terraza Bar', cat: 'Bar', letter: 'LT',
      goal: 'Atraer más clientes los fines de semana y facilitar reservas de mesas.',
      problem: 'Muchos bares solo tienen Instagram: sin forma de reservar ni de aparecer en Google.',
      solution: 'Página web con reservas online, menú de cócteles y ubicación destacada.',
      result: 'Más reservas de mesas para eventos, sin ir y venir de mensajes.' },
    { biz: 'Sabor Criollo', cat: 'Restaurante', letter: 'SC',
      goal: 'Aumentar pedidos para llevar y reducir llamadas telefónicas.',
      problem: 'Los clientes no encuentran el menú actualizado ni una forma rápida de pedir.',
      solution: 'Menú digital interactivo con pedidos directos por WhatsApp.',
      result: 'Los pedidos llegan organizados al WhatsApp, listos para preparar.' },
    { biz: 'Rústica Barbershop', cat: 'Barbería', letter: 'RB',
      goal: 'Reducir citas perdidas y proyectar una imagen más profesional.',
      problem: 'Las citas se agendan solo por mensajes y los horarios se cruzan.',
      solution: 'Sistema de reservas online con catálogo de servicios y precios claros.',
      result: 'Agenda organizada y menos cancelaciones de última hora.' },
    { biz: 'Hotel Marea Azul', cat: 'Hotel', letter: 'HM',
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
