/* SDM Web Studio — Selector de idioma ES / EN
   La página está escrita en español; este archivo la traduce al inglés al tocar el botón.
   Recuerda el idioma elegido y, la primera vez, usa el idioma del navegador del visitante.
   También acepta ?lang=en o ?lang=es en la dirección (útil para anuncios). */
(function () {
  const EN = {
    // Menú
    'Negocios': 'Industries', 'Servicios': 'Services', 'Portafolio': 'Portfolio', 'Proceso': 'Process',
    'Preguntas': 'FAQ', 'Contacto': 'Contact', 'Solicitar Cotización': 'Get a Free Quote',
    // Portada
    'Hacemos que tu negocio': 'We make your business',
    'destaque en Internet.': 'stand out online.',
    'Creamos páginas web modernas que ayudan a bares, restaurantes y pequeños negocios a atraer más clientes, transmitir profesionalismo y facilitar reservas, pedidos y contacto desde cualquier dispositivo.':
      'We build modern websites that help bars, restaurants and small businesses attract more customers, look professional and take bookings, orders and inquiries from any device.',
    'Ver Proyectos': 'View Projects', 'Proyectos': 'Projects', 'Responsive': 'Mobile-ready',
    'Carga rápida': 'Fast loading', 'Optimizado': 'Optimized', 'Soporte': 'Support',
    // Negocios
    'A quién ayudamos': 'Who we help', 'a los que ayudamos': 'we work with',
    'Diseñamos pensando en tu tipo de negocio, no en plantillas genéricas.': 'We design for your type of business, not generic templates.',
    'Bares': 'Bars', 'Restaurantes': 'Restaurants', 'Cafeterías': 'Coffee shops', 'Barberías': 'Barbershops',
    'Salones de belleza': 'Beauty salons', 'Gimnasios': 'Gyms', 'Clínicas': 'Clinics', 'Tiendas': 'Stores', 'Hoteles': 'Hotels',
    // Servicios
    'Todo lo que tu negocio': 'Everything your business', 'necesita online': 'needs online',
    'Cada servicio está pensado para convertir visitantes en clientes reales.': 'Every service is built to turn visitors into real customers.',
    'Diseño Web': 'Web Design', 'Landing Pages': 'Landing Pages', 'Menús Digitales': 'Digital Menus',
    'Reservas Online': 'Online Booking', 'Catálogos': 'Catalogs', 'Dominio': 'Domain', 'Hosting': 'Hosting',
    'Mantenimiento': 'Maintenance', 'Optimización': 'Optimization',
    'Solución completa': 'Complete solution', 'Todo lo que necesitas para tu negocio': 'Everything your business needs', 'en un solo lugar': 'in one place',
    'Nos encargamos absolutamente de todo para que tú solo tengas que preocuparte por atender a tus clientes.':
      'We handle absolutely everything, so all you have to worry about is serving your customers.',
    'Diseño Web Profesional': 'Professional Web Design', 'Dominio Personalizado': 'Custom Domain', 'Hosting Premium': 'Premium Hosting',
    'Soporte Técnico': 'Tech Support',
    'Sin sorpresas': 'No surprises', 'Todo Incluido': 'All Included', 'Un solo servicio, cero complicaciones.': 'One service, zero hassle.',
    'Diseño personalizado': 'Custom design', 'Certificado SSL': 'SSL certificate', 'Correos corporativos': 'Business email',
    'Menú Digital': 'Digital Menu', 'Formulario de Reservas': 'Booking Form', 'Optimización SEO': 'SEO optimization',
    'Optimización de velocidad': 'Speed optimization', 'Soporte continuo': 'Ongoing support',
    // Portafolio
    'Proyectos que': 'Projects that', 'generan resultados': 'drive results',
    'Cada diseño está construido para convertir visitas en clientes, reservas y pedidos.': 'Every design is built to turn visits into customers, bookings and orders.',
    'Todos': 'All', 'Sistemas': 'Systems', 'Landing pages': 'Landing pages', 'En línea': 'Live',
    'Servicios de limpieza': 'Cleaning services',
    'Plataforma de reservas de limpieza: el cliente reserva online, recibe confirmación por correo y la empresa gestiona todo desde su panel de administración.':
      'Cleaning booking platform: customers book online, get an email confirmation, and the company manages everything from its admin dashboard.',
    'Reservas online': 'Online booking', 'Panel admin': 'Admin dashboard', 'Correos automáticos': 'Automated emails', 'Dominio propio': 'Own domain',
    'Ver sitio': 'Visit site', 'Quiero una así': 'I want one like this', 'Ver Demo': 'View Demo',
    'Sistema de facturación': 'Invoicing system',
    'Sistema de facturación con NCF, cálculo automático de ITBIS, clientes, inventario y facturas listas para imprimir o enviar.':
      'Invoicing system with tax receipts (NCF), automatic sales-tax (ITBIS) calculation, customers, inventory and invoices ready to print or send.',
    'Facturación': 'Invoicing', 'NCF / ITBIS': 'Tax receipts', 'Inventario': 'Inventory', 'Panel': 'Dashboard',
    'Landing page · Clínica': 'Landing page · Clinic',
    'Landing page clásica para captar clientes: servicios, pasos, opiniones y formulario para agendar.':
      'Classic lead-generation landing page: services, steps, reviews and a booking form.',
    'Landing page': 'Landing page', 'Formulario': 'Form',
    'Reserva de citas online: el cliente elige servicio, barbero, día y hora disponible en segundos.':
      'Online appointments: customers pick the service, barber, day and available time in seconds.',
    'Reservas': 'Bookings', 'Horarios': 'Schedules',
    'Menú digital con carrito: el cliente arma su pedido y lo envía directo al WhatsApp del restaurante.':
      'Digital menu with a cart: customers build their order and send it straight to the restaurant’s WhatsApp.',
    'Menú digital': 'Digital menu', 'Pedidos': 'Orders',
    'Reserva directa sin comisiones: fechas, habitaciones y total calculado al instante.':
      'Commission-free direct booking: dates, rooms and the total calculated instantly.',
    'Calculadora': 'Price calculator',
    'Tienda online con catálogo, filtros, carrito y pedido por WhatsApp con pago contra entrega.':
      'Online store with catalog, filters, cart and WhatsApp ordering with cash on delivery.',
    'Tienda online': 'Online store', 'Carrito': 'Cart',
    'Gimnasio con animación 3D: pesas y una barra que giran mientras bajas, clases, programa de 12 semanas y membresías.':
      'Gym site with 3D animation: weights and a barbell that spin as you scroll, classes, a 12-week program and memberships.',
    'Animación 3D': '3D animation', 'Scroll animado': 'Scroll animation', 'Membresías': 'Memberships',
    'Rooftop con carta de cócteles, eventos de la semana y plano interactivo para elegir y reservar tu mesa.':
      'Rooftop bar with a cocktail menu, weekly events and an interactive floor plan to pick and book your table.',
    'Plano de mesas': 'Table map', 'Eventos': 'Events',
    'Promos para cada día de la semana, cuenta regresiva del Happy Hour y mapa para llegar.':
      'A deal for every day of the week, a Happy Hour countdown and a map to get there.',
    'Promos semanales': 'Weekly deals', 'Horario en vivo': 'Live hours',
    'Restaurante elegante con historia del chef, carta por secciones y reservas con horarios disponibles.':
      'Upscale restaurant with the chef’s story, a sectioned menu and reservations with available times.',
    'Menú': 'Menu', 'Diseño premium': 'Premium design',
    'Cafetería con historia de la marca, menú de temporada, horario en vivo y tarjeta de lealtad digital.':
      'Coffee shop with the brand story, a seasonal menu, live hours and a digital loyalty card.',
    'Tarjeta de lealtad': 'Loyalty card',
    'Café para trabajar: puestos libres en vivo y reserva de mesa o sala de reuniones por horas.':
      'Work-friendly café: live seat availability and hourly desk or meeting-room booking.',
    'Café y brunch en la Zona Colonial: menú por categorías, pedido para recoger, horario en vivo y reserva de mesa.':
      'Coffee and brunch in the Colonial Zone: menu by category, order for pickup, live hours and table booking.',
    'Menú con pedido': 'Menu with ordering',
    'Estudio de fotografía con galería 3D al hacer scroll, trabajos por categoría, paquetes con precio y reserva de sesión.':
      'Photography studio with a 3D scroll gallery, work by category, priced packages and session booking.',
    'Fotografía': 'Photography', 'Galería 3D': '3D gallery', 'Filtros': 'Filters', 'Paquetes': 'Packages',
    'Estudio de diseño de marca con portada degradada, casos en carrusel, servicios con precio y formulario para empezar un proyecto.':
      'Brand design studio with a gradient hero, a case carousel, priced services and a form to start a project.',
    'Estrella que se abre al bajar': 'Star reveal on scroll', 'Cursor animado': 'Animated cursor',
    'Estudios creativos': 'Creative studios', 'Carrusel de casos': 'Case carousel', 'Servicios': 'Services', 'Formulario': 'Form',
    'Café con cuatro sucursales: fichas que cambian la bebida y el color de la portada, menú con filtros y pedido para recoger sin fila.': 'Coffee bar with four locations: tiles that swap the drink and hero color, a filterable menu and skip-the-line pickup orders.',
    'Portada interactiva': 'Interactive hero', 'Pedir antes': 'Order ahead', 'Sucursales': 'Locations',
    'Salón y spa con servicios y precios que se suman a la cita, reserva por estilista, día y hora, y antes y después.': 'Salon and spa with priced services that add up into the booking, booking by stylist, day and time, and a before-and-after slider.',
    'Centro médico con citas en tres pasos, seguros aceptados con su cobertura, médicos, horario y emergencias.': 'Medical center with three-step appointments, accepted insurers and their coverage, doctors, hours and emergencies.',
    'Antes y después': 'Before and after', 'Precios': 'Prices', 'Citas en línea': 'Online appointments', 'Seguros': 'Insurance', 'Especialidades': 'Specialties',
    'Barbería con servicios y precios que se suman a la cita, reserva por barbero, día y hora, galería de trabajos y membresía.': 'Barbershop with priced services that add up into the booking, booking by barber, day and time, a work gallery and a membership.',
    'Hotel boutique frente al mar: buscador de fechas, habitaciones con el total de la estadía y ventajas de reservar directo.': 'Beachfront boutique hotel: date search, rooms with the full stay total and the perks of booking direct.',
    'Rooftop con cuenta regresiva del evento, carta de cócteles, plan de la semana y plano para elegir tu mesa.': 'Rooftop bar with an event countdown, cocktail menu, weekly lineup and a floor plan to pick your table.',
    'Cocina dominicana con plato del día, menú por categorías, pedido para llevar o delivery por WhatsApp y reserva de mesa.': 'Dominican kitchen with a dish of the day, menu by category, pickup or delivery orders via WhatsApp and table booking.',
    'Tienda de tenis y ropa con filtros, tallas, favoritos, inicio de sesión con Google y carrito con envío gratis.': 'Sneaker and apparel store with filters, sizes, favorites, Google sign-in and a cart with free shipping.',
    'Membresía': 'Membership', 'Reserva directa': 'Direct booking', 'Pedidos': 'Orders', 'Inicio de sesión': 'Sign-in', 'Filtros': 'Filters',
    'Reserva por horas': 'Hourly booking', 'Disponibilidad': 'Availability', 'Ticket': 'Ticket',
    'Barbería con comparador antes/después, galería por estilos y planes de membresía mensual o anual.':
      'Barbershop with a before/after slider, a gallery by style and monthly or yearly memberships.',
    'Membresías': 'Memberships', 'Antes/después': 'Before/after', 'Galería': 'Gallery',
    'Resort todo incluido en 3 idiomas (español, inglés y francés) con cotizador de estadía.':
      'All-inclusive resort in 3 languages (Spanish, English and French) with a stay-price calculator.',
    'Multilenguaje': 'Multilingual', 'Cotizador': 'Quote tool',
    'Supermercado con buscador de productos, ofertas, carrito y pedido para recoger o delivery.':
      'Grocery store with product search, deals, cart and pickup or delivery ordering.',
    'Buscador': 'Search', 'Delivery': 'Delivery',
    // Planes
    'Planes': 'Pricing', 'Precios claros,': 'Clear pricing,', 'sin sorpresas': 'no surprises',
    'Elige el plan que va con tu negocio. Los dos incluyen dominio y hosting gratis.': 'Choose the plan that fits your business. Both include a free domain and hosting.',
    "Diseñamos, programamos y publicamos tu página. Elige tu punto de partida y, si quieres, súmale un plan mensual.": "We design, build and launch your site. Pick your starting point and add a monthly plan if you like.",
    "Elige tu punto de partida": "Pick your starting point",
    "Paga tu página completa o en cuotas, sin intereses.": "Pay for your website in full or in installments, interest-free.",
    "o en cuotas:": "or in installments:",
    "RD$3,500 + 3 de RD$2,500": "RD$3,500 + 3 of RD$2,500",
    "RD$7,000 + 3 de RD$6,000": "RD$7,000 + 3 of RD$6,000",
    "Se cotiza según tu negocio": "Quoted for your business",
    "Para tener presencia profesional en Internet.": "For a professional online presence.",
    "Para recibir clientes, pedidos y reservas.": "To get customers, orders and bookings.",
    "Para manejar todo en un solo lugar.": "To manage everything in one place.",
    "Reservas, menú, catálogo o cotizador": "Bookings, menu, catalog or quote tool",
    "Pedidos listos en tu WhatsApp": "Orders ready to go in your WhatsApp",
    "Correo profesional y Google Maps": "Business email and Google Maps",
    "Panel para tu equipo": "Admin panel for your team",
    "Registro de clientes y reservas": "Customer and booking records",
    "Esencial y Profesional incluyen dominio, hosting y certificado SSL gratis.": "Essential and Professional include a free domain, hosting and SSL certificate.",
    "WhatsApp Business, perfil de Google, catálogo digital y código QR.": "WhatsApp Business, Google profile, digital catalog and QR code.",
    "Planes mensuales": "Monthly plans",
    "Tu página al día y en línea.": "Your site online and up to date.",
    "Que te encuentren en Google.": "Get found on Google.",
    "8 publicaciones listas cada mes.": "8 posts ready every month.",
    "Ahorras RD$1,500 cada mes.": "You save RD$1,500 every month.",
    "Todo lo de Negocio Activo": "Everything in Active Business",
    "Todo lo de Redes Sociales": "Everything in Social Media",
    "Ver condiciones": "See terms",
    "En cuotas: pagas la inicial para comenzar y luego 3 cuotas mensuales. Los montos son para el precio base de cada plan.": "Installments: you pay the first amount to start, then 3 monthly installments. Amounts are for each plan’s base price.",
    "Esencial y Profesional incluyen una ronda de cambios.": "Essential and Professional include one round of revisions.",
    "Presencia Digital no incluye página web. Te descontamos RD$2,500 si contratas tu página en los 3 meses siguientes.": "Digital Presence does not include a website. Get RD$2,500 off if you order your website within the next 3 months.",
    "Mantén tu negocio activo": "Keep your business active",
    "Negocio Digitalizado": "Digital Business",
    "Para organizar solicitudes, clientes y reservas en un solo lugar.": "To manage requests, customers and bookings in one place.",
    "Todo lo del Plan Profesional, más:": "Everything in Professional, plus:",
    "Panel administrativo para tu equipo": "Admin panel for your team",
    "Ver qué incluye": "See what’s included", "Ocultar": "Hide",
    "Ver demo del panel": "See the panel demo",
    "Registro de clientes": "Customer records",
    "Gestión de reservas y solicitudes": "Booking and request management",
    "Notificaciones automáticas": "Automatic notifications",
    "Capacitación para usar el sistema": "Training on how to use the system",
    "Requiere el plan mensual Negocio Activo": "Requires the Active Business monthly plan",
    "Pedir cotización": "Request a quote",
    "Incluido en Esencial y Profesional": "Included in Essential and Professional",
    "¿Todavía no necesitas página? Presencia Digital": "Don’t need a website yet? Digital Presence",
    "WhatsApp Business, perfil de Google, catálogo digital, código QR y enlaces a tus redes. No incluye página web.": "WhatsApp Business, Google profile, digital catalog, QR code and links to your social media. Website not included.",
    "Te descontamos RD$2,500 si contratas tu página en los 3 meses siguientes.": "Get RD$2,500 off if you order your website within the next 3 months.",
    "Me interesa": "I’m interested",
    "Para que tu página siga al día y en línea.": "To keep your site online and up to date.",
    "Dominio, hosting y certificado SSL incluidos": "Domain, hosting and SSL certificate included",
    "2 cambios pequeños al mes": "2 small changes per month",
    "Revisión de enlaces y formularios": "Link and form checks",
    "Copias de seguridad": "Backups",
    "Soporte por WhatsApp": "WhatsApp support",
    "Negocio Activo": "Active Business",
    "Para que te encuentren en Google y tu información esté siempre correcta.": "To be found on Google with information that is always right.",
    "Todo lo de Mantenimiento, más:": "Everything in Maintenance, plus:",
    "4 cambios pequeños al mes en total": "4 small changes per month in total",
    "Perfil de Google actualizado": "Google profile kept up to date",
    "Revisión de WhatsApp y enlaces": "WhatsApp and link checks",
    "Reporte mensual básico": "Basic monthly report",
    "Redes Sociales": "Social Media",
    "Para publicar con constancia sin quitarte tiempo.": "To post consistently without taking up your time.",
    "8 diseños de publicaciones al mes": "8 post designs per month",
    "Textos listos para publicar": "Captions ready to post",
    "Calendario de contenido": "Content calendar",
    "Adaptación a historias": "Story versions",
    "1 ronda de cambios": "1 round of revisions",
    "Combo Negocio Activo + Redes Sociales": "Active Business + Social Media bundle",
    "Los dos planes juntos. Ahorras RD$1,500 cada mes.": "Both plans together. You save RD$1,500 every month.",
    "Quiero el combo": "I want the bundle",
    "Los planes mensuales se pagan por adelantado y se cancelan avisando 15 días antes.": "Monthly plans are paid in advance and can be cancelled with 15 days’ notice.",
    "Un cambio pequeño es un texto, un precio o una foto. Las secciones nuevas se cotizan aparte.": "A small change is a text, a price or a photo. New sections are quoted separately.",
    "Redes Sociales no incluye grabación, publicidad pagada ni responder mensajes.": "Social Media does not include filming, paid ads or replying to messages.",
    'Plan Esencial': 'Essential Plan', 'Plan Profesional': 'Professional Plan', 'Recomendado': 'Recommended',
    'Para tener presencia profesional en Internet, rápido.': 'A professional online presence, fast.',
    'Para que tu página te traiga clientes, pedidos y reservas.': 'A website that brings you customers, orders and bookings.',
    'Desde': 'From', 'pago único': 'one-time payment', 'al mes': 'per month',
    'Página con tu marca, logo y colores': 'A site with your brand, logo and colors',
    'Inicio, servicios, nosotros, ubicación y contacto': 'Home, services, about, location and contact',
    'Botón de WhatsApp directo a tu número': 'WhatsApp button straight to your number',
    'Adaptada a celulares y tabletas': 'Works on phones and tablets',
    'Configuración para aparecer en Google': 'Set up to show up on Google',
    'Entrega en 5 a 7 días': 'Delivered in 5 to 7 days', 'Entrega en 7 a 10 días': 'Delivered in 7 to 10 days',
    'Todo lo del Plan Esencial, más:': 'Everything in Essential, plus:',
    'Reservas, cotizador, menú digital o catálogo a la medida': 'Custom bookings, quote tool, digital menu or catalog',
    'Pedidos y reservas que llegan armados a tu WhatsApp': 'Orders and bookings sent to your WhatsApp, ready to go',
    'Diseño personalizado con animaciones': 'Custom design with animations',
    'Galería y sección de promociones': 'Gallery and promotions section',
    'Correo profesional y registro en Google Maps': 'Business email and Google Maps listing',
    'Quiero este plan': 'I want this plan', 'Manejo y mantenimiento': 'Management and maintenance',
    'Cambios de precios y promociones, fotos nuevas, copias de seguridad, tu página siempre en línea y soporte por WhatsApp. Dominio, hosting y certificado SSL incluidos.': 'Price and promo updates, new photos, backups, your site always online and WhatsApp support. Domain, hosting and SSL certificate included.',
    'Precios en pesos dominicanos. Si estás fuera de República Dominicana, te cotizamos en dólares.': 'Prices in Dominican pesos. Outside the Dominican Republic? We quote in US dollars.',
    'Planes y precios': 'Plans and pricing',
    'Incluido en los dos planes': 'Included in both plans', 'Dominio gratis': 'Free domain', 'Hosting gratis': 'Free hosting', 'Certificado SSL': 'SSL certificate', 'Adaptada a celular': 'Mobile-ready', 'Una ronda de cambios': 'One round of revisions',
    // Proyectos de ejemplo (demos, no clientes reales)
    'Proyectos de ejemplo': 'Example projects', 'Pensados para': 'Built for', 'metas reales de negocio': 'real business goals',
    'Así resolvemos los problemas más comunes de cada tipo de negocio. Puedes probar cada demo en el portafolio.':
      'This is how we solve the most common problems for each type of business. You can try every demo in the portfolio.',
    'Bar': 'Bar', 'Restaurante': 'Restaurant', 'Barbería': 'Barbershop', 'Hotel': 'Hotel',
    'Objetivo': 'Goal', 'El reto': 'The challenge', 'Solución': 'Solution', 'Para qué sirve:': 'What it’s built for:',
    'Atraer más clientes los fines de semana y facilitar reservas de mesas.': 'Bring in more weekend customers and make table booking easy.',
    'Muchos bares solo tienen Instagram: sin forma de reservar ni de aparecer en Google.': 'Many bars only have Instagram: no way to book and no presence on Google.',
    'Página web con reservas online, menú de cócteles y ubicación destacada.': 'Website with online booking, a cocktail menu and a prominent location map.',
    'Más reservas de mesas para eventos, sin ir y venir de mensajes.': 'More table bookings for events, without the back-and-forth messages.',
    'Aumentar pedidos para llevar y reducir llamadas telefónicas.': 'Grow takeout orders and cut down on phone calls.',
    'Los clientes no encuentran el menú actualizado ni una forma rápida de pedir.': 'Customers can’t find an up-to-date menu or a quick way to order.',
    'Menú digital interactivo con pedidos directos por WhatsApp.': 'Interactive digital menu with direct WhatsApp ordering.',
    'Los pedidos llegan organizados al WhatsApp, listos para preparar.': 'Orders arrive organized on WhatsApp, ready to prepare.',
    'Reducir citas perdidas y proyectar una imagen más profesional.': 'Reduce no-shows and look more professional.',
    'Las citas se agendan solo por mensajes y los horarios se cruzan.': 'Appointments are booked only by text and schedules get mixed up.',
    'Sistema de reservas online con catálogo de servicios y precios claros.': 'Online booking system with a service catalog and clear prices.',
    'Agenda organizada y menos cancelaciones de última hora.': 'An organized calendar and fewer last-minute cancellations.',
    'Aumentar reservas directas y reducir dependencia de plataformas externas.': 'Increase direct bookings and rely less on third-party platforms.',
    'Las plataformas de reservas cobran comisiones altas por cada huésped.': 'Booking platforms charge high commissions on every guest.',
    'Landing premium con galería de habitaciones y formulario de reserva directa.': 'Premium landing page with a room gallery and a direct booking form.',
    'Reservas directas, sin comisiones adicionales.': 'Direct bookings with no extra commissions.',
    // Proceso
    'Así de simple': 'This is how simple', 'es trabajar con nosotros': 'it is to work with us',
    'Diseñamos, programamos y publicamos la página web de tu negocio. Tú nos cuentas tu idea y te la entregamos funcionando en Internet, con tu propio dominio y lista para recibir clientes, reservas y pedidos.':
      'We design, build and launch your business website. Tell us your idea and we deliver it live on the internet, on your own domain and ready for customers, bookings and orders.',
    'De tu idea': 'From your idea', 'a tu página en línea': 'to a live website',
    'Nos encargamos de todo: diseño, programación, publicación y soporte. Tú no tienes que saber nada de tecnología.': 'We handle everything: design, development, launch and support. No tech skills needed on your side.',
    'Diseñamos tu página': 'We design your site', 'La programamos y la probamos': 'We build and test it',
    'La publicamos con tu dominio': 'We launch it on your domain', 'La mantenemos al día': 'We keep it up to date',
    'Diseñamos, programamos y publicamos tu página. Los dos planes incluyen dominio y hosting gratis.': 'We design, build and launch your site. Both plans include a free domain and hosting.',
    'Diseño, programación y publicación de tu página': 'Design, development and launch of your site',
    'Diseñamos, programamos y publicamos páginas web para negocios locales que quieren destacar, vender más y transmitir profesionalismo online.': 'We design, build and launch websites for local businesses that want to stand out, sell more and look professional online.',
    'Cuéntanos tu idea': 'Tell us your idea', 'Diseñamos una propuesta personalizada': 'We design a custom proposal',
    'Realizamos ajustes': 'We fine-tune it with you', 'Publicamos la página': 'We launch your site', 'Brindamos soporte': 'We keep supporting you',
    // Por qué
    'Por qué SDM Web Studio': 'Why SDM Web Studio', 'La diferencia se': 'You’ll notice the difference', 'nota desde el primer clic': 'from the very first click',
    'Diseño Premium': 'Premium Design', 'Código limpio': 'Clean code', 'Escalabilidad': 'Scalability', 'Tecnología moderna': 'Modern technology',
    'La pregunta clave': 'The key question', '¿Por qué una página web': 'Why a website', 'y no solo redes sociales?': 'and not just social media?',
    'Tus redes te ayudan a mostrarte. Tu página web te ayuda a vender.': 'Social media gets you seen. Your website gets you sales.',
    'Solo redes sociales': 'Social media only', 'Dependes del algoritmo para que te vean': 'You depend on the algorithm to be seen',
    'No apareces en Google': 'You don’t show up on Google', 'Información dispersa entre varios perfiles': 'Your info is scattered across profiles',
    'Transmite menos confianza profesional': 'It looks less professional', 'Sin reservas ni contacto directo estructurado': 'No bookings or structured direct contact',
    'Con tu página web': 'With your website', 'Disponible 24/7, sin depender de nadie': 'Open 24/7, on your own terms',
    'Apareces en las búsquedas de Google': 'You show up in Google searches', 'Centraliza toda la información de tu negocio': 'All your business info in one place',
    'Genera mayor confianza y credibilidad': 'Builds more trust and credibility', 'Permite reservas y contacto directo': 'Takes bookings and direct inquiries',
    // Fundador
    'Fundador': 'Founder', 'Fundador de SDM Web Studio': 'Founder of SDM Web Studio',
    'Soy desarrollador web especializado en crear experiencias digitales modernas para negocios locales. Mi objetivo es ayudar a empresas y emprendedores a destacar en Internet mediante sitios rápidos, elegantes y optimizados para convertir visitantes en clientes.':
      'I’m a web developer specialized in modern digital experiences for local businesses. My goal is to help companies and entrepreneurs stand out online with fast, elegant websites built to turn visitors into customers. I work in English and Spanish with clients in the U.S. and Latin America.',
    // Preguntas
    'Preguntas frecuentes': 'FAQ', 'Resolvemos tus': 'Your questions,', 'dudas': 'answered',
    '¿Cuánto tarda el desarrollo de mi página web?': 'How long does it take to build my website?',
    'El tiempo depende de la complejidad del proyecto, pero en la mayoría de los casos tu página está lista y publicada en pocos días desde que aprobamos el diseño juntos.':
      'It depends on the project, but in most cases your site is ready and live within a few days after we approve the design together.',
    '¿Incluye dominio?': 'Is a domain included?',
    'Sí, te ayudamos a registrar y configurar tu dominio personalizado para que tu negocio tenga una dirección web profesional.':
      'Yes. We help you register and set up your custom domain so your business has a professional web address.',
    '¿Incluye hosting?': 'Is hosting included?',
    'Sí, tu página se aloja en hosting premium optimizado para velocidad y disponibilidad constante.': 'Yes. Your site runs on premium hosting optimized for speed and uptime.',
    '¿Puedo solicitar cambios después de la entrega?': 'Can I request changes after delivery?',
    'Por supuesto. Durante el proceso realizamos los ajustes necesarios hasta que la página refleje exactamente lo que tu negocio necesita.':
      'Of course. We make the adjustments needed until the site reflects exactly what your business needs.',
    '¿Incluye soporte?': 'Is support included?',
    'Sí, brindamos soporte continuo para que tu página siempre funcione correctamente y puedas resolver cualquier duda.':
      'Yes. We provide ongoing support so your site always works and you can get answers to any question.',
    '¿Cómo es el proceso de trabajo?': 'What does the process look like?',
    'Nos cuentas tu idea, diseñamos una propuesta personalizada, realizamos ajustes contigo, publicamos la página y te acompañamos con soporte continuo.':
      'You tell us your idea, we design a custom proposal, refine it with you, launch the site and keep supporting you.',
    // Contacto
    'Hablemos de': 'Let’s talk about', 'tu negocio': 'your business',
    'Cuéntanos qué necesitas y te enviamos una propuesta personalizada.': 'Tell us what you need and we’ll send you a custom proposal.',
    'Nombre': 'Name', 'Negocio': 'Business', 'Tipo de negocio': 'Type of business', 'Selecciona una opción': 'Select an option',
    'Cafetería': 'Coffee shop', 'Salón de belleza': 'Beauty salon', 'Gimnasio': 'Gym', 'Clínica': 'Clinic', 'Tienda': 'Store', 'Otro': 'Other',
    'Mensaje': 'Message', 'Correo': 'Email', 'Ubicación': 'Location',
    'Santo Domingo, República Dominicana': 'Santo Domingo, Dominican Republic · Serving clients in the U.S. and Latin America',
    'Síguenos en redes': 'Follow us', 'Mira nuestros trabajos, demos y consejos para tu negocio.': 'See our work, demos and tips for your business.',
    '¿Listo para llevar tu negocio al siguiente nivel?': 'Ready to take your business to the next level?',
    'Nos encargamos de todo para que tu negocio tenga una presencia profesional en Internet mientras tú te concentras en hacerlo crecer.':
      'We take care of everything so your business has a professional online presence while you focus on growing it.',
    'Hablar por WhatsApp': 'Chat on WhatsApp',
    // Pie de página
    'Diseñamos páginas web premium para negocios locales que quieren destacar, vender más y transmitir profesionalismo online.':
      'We design premium websites for local businesses that want to stand out, sell more and look professional online.',
    'Enlaces': 'Links', 'Empresa': 'Company', 'Sobre nosotros': 'About us', 'Santo Domingo, RD': 'Santo Domingo, DR',
    '© 2026 SDM Web Studio. Todos los derechos reservados.': '© 2026 SDM Web Studio. All rights reserved.',
    'Diseñado y desarrollado por SDM Web Studio': 'Designed and built by SDM Web Studio',
    // Portada y pie (nuevo diseño)
    'Hacemos que tu negocio destaque en Internet.': 'We make your business stand out online.',
    'Diseño de páginas web en Santo Domingo': 'Website design in Santo Domingo',
    'Hablemos de tu negocio': 'Let’s talk about your business',
    'Cambiar a tema oscuro': 'Switch to dark theme', 'Cambiar a tema claro': 'Switch to light theme',
    'Ver todos los proyectos': 'View all projects', 'Comida y bares': 'Food & bars', 'Belleza y salud': 'Beauty & health',
    'Tiendas y vehículos': 'Shops & vehicles', 'Hoteles y viajes': 'Hotels & travel', 'Servicios y empresas': 'Services & business',
    'Inmobiliarias': 'Real estate', 'Dealers': 'Car dealers', 'Colegios': 'Schools', 'Agencias de viajes': 'Travel agencies',
    'Inmobiliaria con mapa por sector, filtros de precio y habitaciones, cuota del préstamo y visita por WhatsApp.': 'Real estate site with a neighborhood map, price and bedroom filters, loan payments and viewings booked on WhatsApp.',
    'Dealer donde el cliente dice cuánto puede pagar al mes y ve los vehículos que le alcanzan, con comparador.': 'Car dealer where buyers set a monthly budget and see the vehicles that fit it, with a side-by-side comparison.',
    'Colegio donde los padres eligen la edad y ven nivel, horario, mensualidad y requisitos, y agendan su visita.': 'School site where parents pick an age to see grade, schedule, tuition and requirements, then book a visit.',
    'Agencia de excursiones con próximas salidas, precio por destino y plano para elegir el asiento en la guagua.': 'Tour agency with upcoming departures, prices by destination and a seat map to choose your spot on the bus.',
    'Excursiones a Bahía de las Águilas, Samaná y Punta Cana, con buscador por destino y fecha, total por persona y reserva por WhatsApp.': 'Trips to Bahía de las Águilas, Samaná and Punta Cana, with destination and date search, live totals and WhatsApp booking.',
    'Reservas por WhatsApp': 'WhatsApp booking',
    'Página de viajes con portada de cine, buscador por fechas y huéspedes, hospedajes con favoritos y ficha con reserva.': 'Travel site with a cinematic hero, date and guest search, stays you can save, and a detail page with booking.',
    'Ramo de Letras': 'Bouquet of Letters', 'Floristerías y regalos': 'Florists and gifts', '3D en vivo': 'Live 3D', 'Texto personalizado': 'Custom text', 'Enlace para regalar': 'Shareable gift link',
    'Un ramo de rosas en 3D hecho de miles de letras que florece en vivo. Pones el nombre en la tarjeta, eliges el color y envías el enlace como regalo.':
      'A 3D rose bouquet made of thousands of letters that blooms live. Put a name on the card, pick a color and send the link as a gift.',
    'Portada animada': 'Animated hero', 'Calendario': 'Calendar',
    'Mapa por sector': 'Neighborhood map', 'Calculadora': 'Calculator', 'Cuota mensual': 'Monthly payment', 'Inventario': 'Inventory', 'Comparador': 'Comparison',
    'Buscador por edad': 'Search by age', 'Requisitos': 'Requirements', 'Agenda de visitas': 'Visit booking', 'Salidas': 'Departures', 'Elegir asiento': 'Seat selection',
    'Páginas para restaurantes, barberías, clínicas, tiendas, hoteles y más.': 'Websites for restaurants, barbershops, clinics, shops, hotels and more.',
    'Selección de proyectos en movimiento': 'Moving selection of projects',
    // Atributos
    'Abrir menú': 'Open menu', 'Tu nombre': 'Your name', 'Nombre de tu negocio': 'Your business name',
    'Cuéntanos qué necesitas para tu página web': 'Tell us what you need for your website',
    'Instagram de SDM Web Studio': 'SDM Web Studio on Instagram', 'Facebook de SDM Web Studio': 'SDM Web Studio on Facebook',
    'WhatsApp de SDM Web Studio': 'SDM Web Studio on WhatsApp', 'Escribir por WhatsApp': 'Message us on WhatsApp'
  };
  const META_EN = {
    title: 'Bilingual Web Design for Small Businesses | SDM Web Studio',
    description: 'We build modern websites for restaurants, barbershops, hotels, stores and local businesses: online booking, digital menus, ordering and invoicing. Design, domain, hosting and support, all in one place.'
  };

  const KEY = 'sdm-lang';
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  const original = new WeakMap();          // texto original en español de cada nodo
  const originalAttr = new WeakMap();
  let lang = 'es';

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function translateText(node) {
    if (!original.has(node)) original.set(node, node.nodeValue);
    const es = original.get(node);
    if (lang === 'es') { if (node.nodeValue !== es) node.nodeValue = es; return; }
    const key = es.trim().replace(/\s+/g, ' ');
    const en = EN[key];
    if (en) {
      const out = es.replace(es.trim(), en);
      if (node.nodeValue !== out) node.nodeValue = out;
    }
  }
  function translateAttrs(el) {
    let saved = originalAttr.get(el);
    if (!saved) { saved = {}; originalAttr.set(el, saved); }
    ATTRS.forEach(a => {
      if (!el.hasAttribute(a)) return;
      if (!(a in saved)) saved[a] = el.getAttribute(a);
      const v = lang === 'es' ? saved[a] : (EN[saved[a]] || saved[a]);
      if (el.getAttribute(a) !== v) el.setAttribute(a, v);
    });
    if (el.tagName === 'IMG' && el.alt) {
      if (!('alt' in saved)) saved.alt = el.alt;
      const v = lang === 'es' ? saved.alt : saved.alt.replace(/^Vista previa de /, 'Preview of ');
      if (el.alt !== v) el.alt = v;
    }
    if (el.tagName === 'A' && /wa\.me/.test(el.href)) {
      if (!('href' in saved)) saved.href = el.getAttribute('href');
      let v = saved.href;
      if (lang === 'en') {
        try {
          const u = new URL(saved.href);
          const t = u.searchParams.get('text');
          if (t) {
            const m = t.match(/^Hola, vi la demo de "(.*)" y me gustaría una página similar para mi negocio\.$/);
            const pm = t.match(/^Hola, me interesa el Plan (Esencial|Profesional) para mi negocio\.$/);
            const PK = { 'paquete Presencia Digital': 'Digital Presence package', 'paquete Negocio Digitalizado': 'Digital Business package', 'plan mensual Mantenimiento': 'Maintenance monthly plan', 'plan mensual Negocio Activo': 'Active Business monthly plan', 'plan mensual Redes Sociales': 'Social Media monthly plan', 'combo Negocio Activo + Redes Sociales': 'Active Business + Social Media bundle' };
            const pk = t.match(/^Hola, me interesa el (.*) para mi negocio\.$/);
            if (pk && PK[pk[1]]) { u.searchParams.set('text', `Hi! I’m interested in the ${PK[pk[1]]} for my business.`); v = u.toString(); }
            else if (pm) { u.searchParams.set('text', `Hi! I’m interested in the ${pm[1] === 'Esencial' ? 'Essential' : 'Professional'} Plan for my business.`); v = u.toString(); }
            else u.searchParams.set('text', m ? `Hi! I saw the "${m[1]}" demo and I’d like a similar website for my business.` : 'Hi! I’d like a quote for a website for my business.');
            v = u.toString();
          } else {
            u.searchParams.set('text', 'Hi! I’d like a quote for a website for my business.');
            v = u.toString();
          }
        } catch (e) {}
      }
      if (el.getAttribute('href') !== v) el.setAttribute('href', v);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { translateText(root); return; }
    if (root.nodeType !== 1 || root.tagName === 'SCRIPT' || root.tagName === 'STYLE') return;
    translateAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: n => (n.nodeType === 1 && (n.tagName === 'SCRIPT' || n.tagName === 'STYLE')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { if (n.nodeValue.trim()) translateText(n); }
      else translateAttrs(n);
    }
  }

  const metaDesc = document.querySelector('meta[name="description"]');
  const META_ES = { title: document.title, description: metaDesc ? metaDesc.content : '' };

  function apply(newLang) {
    lang = newLang;
    document.documentElement.lang = lang;
    document.title = lang === 'en' ? META_EN.title : META_ES.title;
    if (metaDesc) metaDesc.content = lang === 'en' ? META_EN.description : META_ES.description;
    observer.disconnect();
    walk(document.body);
    observer.observe(document.body, { childList: true, subtree: true, characterData: false });
    document.querySelectorAll('.lang-switch button').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on);
    });
    window.SDM_LANG = lang;
  }

  // Los proyectos y casos se pintan con JavaScript: se traducen también al aparecer.
  const observer = new MutationObserver(muts => {
    if (lang === 'es') return;
    observer.disconnect();
    muts.forEach(m => m.addedNodes.forEach(walk));
    observer.observe(document.body, { childList: true, subtree: true });
  });

  function addSwitch() {
    const wrap = document.createElement('div');
    wrap.className = 'lang-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Idioma / Language');
    wrap.innerHTML = '<button type="button" data-lang="es" title="Español">ES</button><button type="button" data-lang="en" title="English">EN</button>';
    wrap.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || b.dataset.lang === lang) return;
      store(KEY, b.dataset.lang);
      apply(b.dataset.lang);
    });
    const actions = document.querySelector('.nav-actions');
    if (actions) actions.insertBefore(wrap, actions.firstChild); else document.body.appendChild(wrap);
  }

  function initial() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'es') { store(KEY, q); return q; }
    const saved = read(KEY);
    if (saved === 'en' || saved === 'es') return saved;
    return 'es'; // Español siempre de entrada; el visitante cambia a inglés con el botón EN
  }

  function start() {
    addSwitch();
    apply(initial());
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
