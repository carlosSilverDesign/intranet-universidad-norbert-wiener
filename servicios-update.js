document.addEventListener('DOMContentLoaded', () => {
  console.log('Sección Servicios Lima Centro (actualizada) cargada correctamente.');

  // Íconos SVG reutilizables (sin emojis)
  const SVG = {
    external: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    chevron: `<svg class="acc-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`,
    mail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    phone: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
    mapPin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    info: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    medical: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>`,
    culture: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,
    sport: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>`,
    psycho: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    whatsapp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`
  };

  // Base de datos de servicios para Lima Centro (APP-LC + Accesos directos de Intranet)
  const serviciosData = {
    "tramites": {
      "title": "Trámites",
      "subtitle": "Gestión de solicitudes académicas y administrativas en línea",
      "icon": "img/tramites.svg",
      "type": "list",
      "items": [
        {
          "title": "Trámites Académicos",
          "desc": "Solicitud de certificados de estudios, constancias de matrícula, récord de notas y rectificación de notas.",
          "link": "https://intranet.uwiener.edu.pe/",
          "linkText": "Iniciar solicitud"
        },
        {
          "title": "Carné Universitario",
          "desc": "Conoce el estado del trámite y las fechas de entrega oficial del carné universitario expedido por SUNEDU.",
          "link": "https://www.uwiener.edu.pe/",
          "linkText": "Consultar estado"
        },
        {
          "title": "Reserva y Retiro de Matrícula",
          "desc": "Gestiona la reserva temporal de tu matrícula o el retiro de asignaturas dentro de los plazos reglamentarios.",
          "link": "https://intranet.uwiener.edu.pe/",
          "linkText": "Ver requisitos"
        }
      ]
    },
    "pae": {
      "title": "Plataforma de Atención al Estudiante (PAE)",
      "subtitle": "Canal centralizado de orientación, consultas y soporte al estudiante",
      "icon": "img/contacto.svg",
      "type": "list",
      "items": [
        {
          "title": "Atención al Estudiante en Línea",
          "desc": "Ingresa tus consultas y requerimientos mediante nuestro sistema de tickets para un seguimiento personalizado.",
          "link": "https://uwiener.pe/pae",
          "linkText": "Ingresar a PAE"
        },
        {
          "title": "Canales Digitales y WhatsApp",
          "desc": "Comunícate directamente con nuestros asesores de atención en línea para resolver tus dudas de manera ágil.",
          "link": "https://wa.me/51994612443",
          "linkText": "Chatear por WhatsApp"
        }
      ]
    },
    "biblioteca": {
      "title": "Biblioteca",
      "subtitle": "Colecciones físicas, recursos digitales y capacitaciones",
      "icon": "img/biblioteca.svg",
      "type": "list",
      "items": [
        {
          "title": "Libros y préstamos",
          "desc": "Busca libros físicos en el Catálogo en Línea. Inicia sesión y realiza tus préstamos en línea.",
          "link": "https://biblioteca.uwiener.edu.pe/",
          "linkText": "Ir al Catálogo en Línea"
        },
        {
          "title": "Biblioteca Virtual",
          "desc": "Accede a libros electrónicos, bases de datos y recursos académicos desde cualquier lugar.",
          "link": "https://uwiener.basedatos.metaproxy.org/subjects/databases.php",
          "linkText": "Acceder a Biblioteca Virtual"
        },
        {
          "title": "Libros nuevos",
          "desc": "Descubre los nuevos libros y recursos incorporados a la colección de Biblioteca.",
          "link": "https://biblioteca.uwiener.edu.pe/cgi-bin/koha/opac-page.pl?page_id=21",
          "linkText": "Ver nuevas adquisiciones"
        },
        {
          "title": "Capacitaciones y Tutoriales",
          "desc": "Accede a talleres y tutoriales para aprovechar al máximo los recursos y servicios de Biblioteca.",
          "link": "https://biblioteca.uwiener.edu.pe/cgi-bin/koha/opac-page.pl?page_id=15",
          "linkText": "Ver talleres y tutoriales"
        },
        {
          "title": "Biblioteca y Contacto",
          "desc": "Conoce la ubicación y los horarios de atención de las Bibliotecas Wiener.",
          "link": "https://biblioteca.uwiener.edu.pe/cgi-bin/koha/opac-page.pl?page_id=17",
          "linkText": "Ver ubicaciones y horarios"
        }
      ]
    },
    "noticias": {
      "title": "Noticias y Eventos",
      "subtitle": "Actividades institucionales, conferencias y vida universitaria",
      "icon": "img/noticias y eventos.svg",
      "type": "list",
      "items": [
        {
          "title": "Agenda y Eventos Académicos",
          "desc": "Revisa el calendario de congresos, conferencias magistrales, talleres y webinars disponibles este mes.",
          "link": "https://www.uwiener.edu.pe/eventos/",
          "linkText": "Ver agenda"
        },
        {
          "title": "Noticias Wiener",
          "desc": "Descubre los logros de nuestra comunidad docente y estudiantil, convenios y comunicados institucionales.",
          "link": "https://www.uwiener.edu.pe/noticias/",
          "linkText": "Leer noticias"
        }
      ]
    },
    "wiener-campus": {
      "title": "Wiener Campus",
      "subtitle": "Plataforma educativa y aula virtual de aprendizaje",
      "icon": "img/Wiener campus.svg",
      "type": "list",
      "items": [
        {
          "title": "Aula Virtual Blackboard Learn",
          "desc": "Accede a tus asignaturas matriculadas, materiales de clase, foros y entrega de tareas académicas.",
          "link": "https://uwiener.blackboard.com/",
          "linkText": "Ingresar a Blackboard"
        },
        {
          "title": "Manuales y Soporte de Campus",
          "desc": "Encuentra tutoriales de uso del entorno virtual y canales de asistencia técnica para estudiantes.",
          "link": "https://www.uwiener.edu.pe/",
          "linkText": "Ver guías de soporte"
        }
      ]
    },
    "bvu": {
      "title": "Bienestar y Vida Universitaria",
      "subtitle": "Salud, cultura, deporte y bienestar psicopedagógico — Sede Lima Centro",
      "icon": "img/servicio social.svg",
      "type": "tabs",
      "wide": true,
      "tabs": [
        {
          "id": "bvu-medicos",
          "title": "Médicos",
          "iconSvg": SVG.medical,
          "content": `
            <div class="bvu-section-content">
              <p class="drawer-intro-banner">
                Contamos con un staff de profesionales de la salud capacitados en urgencias y emergencias, distribuidos en todos nuestros locales.
              </p>

              <div class="bvu-info-block">
                <h4>Equipo de atención</h4>
                <ul class="drawer-checklist">
                  <li>${SVG.check}<span>Médicos emergencistas.</span></li>
                  <li>${SVG.check}<span>Licenciadas de enfermería habilitadas con certificado vigente en Soporte Vital Básico.</span></li>
                  <li>${SVG.check}<span>Personal técnico de enfermería capacitado en urgencias médicas.</span></li>
                </ul>
              </div>

              <div class="bvu-info-block">
                <h4>Gestiones del área</h4>
                <ul class="drawer-checklist">
                  <li>${SVG.check}<span>Atención, orientación y seguimiento en temas de salud para promover tu bienestar y prevención.</span></li>
                  <li>${SVG.check}<span>Orientación y gestión del seguro contra accidentes personales para estudiantes de pregrado.</span></li>
                </ul>
              </div>

              <div class="bvu-contact-box">
                <h4>Canales y tópicos de atención</h4>
                <div class="drawer-meta-list">
                  <div class="drawer-meta-row">
                    ${SVG.mail}
                    <span><strong>Correo:</strong> <a href="mailto:servicios.medicos@uwiener.edu.pe">servicios.medicos@uwiener.edu.pe</a></span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.mapPin}
                    <span>
                      <strong>Tópicos presenciales (Lima Centro):</strong><br>
                      • Local 1 – Piso 5 (frente al aula 501)<br>
                      • Local 2 – Piso 1 (semisótano, al lado del depósito de residuos biocontaminados)<br>
                      • Local 4 – Piso 2 (al lado de la Sala de docentes)<br>
                      • Local 5 – Piso 2
                    </span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.clock}
                    <span>
                      <strong>Horarios:</strong><br>
                      • Lunes a sábado: 7:00 a. m. a 11:00 p. m.<br>
                      • Locales 1 y 2: Domingos de 7:00 a. m. a 7:00 p. m.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          "id": "bvu-cultura",
          "title": "Cultura",
          "iconSvg": SVG.culture,
          "content": `
            <div class="bvu-section-content">
              <p class="drawer-intro-banner">
                Promovemos tu desarrollo cultural y artístico a través de talleres, actividades recreativas y elencos universitarios.
              </p>

              <div class="drawer-notice-callout">
                ${SVG.info}
                <span><strong>Importante:</strong> La participación en los talleres y programas de Vida Universitaria es opcional y la inscripción es gratuita.</span>
              </div>

              <div class="drawer-accordion-group">
                <details class="drawer-accordion" open>
                  <summary>${SVG.chevron}<span>1. Talleres Artísticos (Locales 1, 2, 4 y 5)</span></summary>
                  <div class="accordion-body">
                    <div class="drawer-sub-label">Expresión corporal</div>
                    <div class="drawer-tag-list">
                      <span class="drawer-tag">Baile moderno</span>
                      <span class="drawer-tag">Clown</span>
                      <span class="drawer-tag">Caporales</span>
                      <span class="drawer-tag">Danzas afroperuanas</span>
                      <span class="drawer-tag">Danzas folclóricas</span>
                      <span class="drawer-tag">Marinera norteña</span>
                      <span class="drawer-tag">Magia e ilusionismo</span>
                      <span class="drawer-tag">Teatro</span>
                    </div>
                    <div class="drawer-sub-label">Expresión musical</div>
                    <div class="drawer-tag-list">
                      <span class="drawer-tag">Guitarra</span>
                      <span class="drawer-tag">Música</span>
                      <span class="drawer-tag">Voces y cuerdas</span>
                    </div>
                  </div>
                </details>

                <details class="drawer-accordion">
                  <summary>${SVG.chevron}<span>2. Programa Break Time</span></summary>
                  <div class="accordion-body">
                    <p>Espacios recreativos de integración en el campus:</p>
                    <div class="drawer-tag-list">
                      <span class="drawer-tag">Baila conmigo</span>
                      <span class="drawer-tag">Cine Wiener</span>
                      <span class="drawer-tag">Emprende Wiener</span>
                      <span class="drawer-tag">Juega conmigo</span>
                      <span class="drawer-tag">Karaoke</span>
                    </div>
                  </div>
                </details>

                <details class="drawer-accordion">
                  <summary>${SVG.chevron}<span>3. Programa Semana Universitaria</span></summary>
                  <div class="accordion-body">
                    <ul class="drawer-checklist">
                      <li>${SVG.check}<span>Campeonatos deportivos y presentación de barras deportivas.</span></li>
                      <li>${SVG.check}<span>Concursos de canto, baile, danzas y baile de muñecos.</span></li>
                      <li>${SVG.check}<span>Gincana, bailetón y actividades de integración.</span></li>
                    </ul>
                  </div>
                </details>

                <details class="drawer-accordion">
                  <summary>${SVG.chevron}<span>4. Red de Elencos Artísticos Wiener (REAW)</span></summary>
                  <div class="accordion-body">
                    <p>Convocatorias, matrícula y actividades internas y externas en nuestros elencos oficiales:</p>
                    <div class="drawer-tag-list">
                      <span class="drawer-tag">Afroperuano</span>
                      <span class="drawer-tag">Danzas</span>
                      <span class="drawer-tag">Marinera</span>
                      <span class="drawer-tag">Música</span>
                      <span class="drawer-tag">Teatro</span>
                      <span class="drawer-tag">Tuna Universitaria</span>
                    </div>
                  </div>
                </details>
              </div>

              <div class="bvu-contact-box">
                <h4>Canales de atención</h4>
                <div class="drawer-meta-list">
                  <div class="drawer-meta-row">
                    ${SVG.mail}
                    <span><strong>Correo:</strong> <a href="mailto:vida.wiener@uwiener.edu.pe">vida.wiener@uwiener.edu.pe</a></span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.whatsapp}
                    <span><strong>WhatsApp:</strong> <a href="https://wa.me/51994612443" target="_blank" rel="noopener">994 612 443</a></span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.mapPin}
                    <span><strong>Presencial (Lima Centro):</strong> Sótano, Local 1 (ref. escaleras subterráneas por el boulevard)</span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.clock}
                    <span><strong>Horario:</strong> Lunes a viernes de 8:30 a. m. a 5:30 p. m.</span>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          "id": "bvu-deporte",
          "title": "Deporte",
          "iconSvg": SVG.sport,
          "content": `
            <div class="bvu-section-content">
              <p class="drawer-intro-banner">
                Impulsamos la práctica deportiva, la disciplina, el trabajo en equipo y los hábitos de vida saludable a través de talleres y selecciones oficiales.
              </p>

              <div class="drawer-accordion-group">
                <details class="drawer-accordion" open>
                  <summary>${SVG.chevron}<span>1. Talleres Deportivos (Locales 1, 2, 4 y 5)</span></summary>
                  <div class="accordion-body">
                    <div class="drawer-tag-list">
                      <span class="drawer-tag">Básquetbol mixto</span>
                      <span class="drawer-tag">Futsal damas</span>
                      <span class="drawer-tag">Futsal varones</span>
                      <span class="drawer-tag">Karate</span>
                      <span class="drawer-tag">Taekwondo</span>
                      <span class="drawer-tag">Tenis de mesa</span>
                      <span class="drawer-tag">Voleibol mixto</span>
                      <span class="drawer-tag">Judo</span>
                      <span class="drawer-tag">Ajedrez</span>
                    </div>
                  </div>
                </details>

                <details class="drawer-accordion">
                  <summary>${SVG.chevron}<span>2. Convocatorias a Selecciones Deportivas</span></summary>
                  <div class="accordion-body">
                    <div class="drawer-tag-list">
                      <span class="drawer-tag">Básquetbol (damas y varones)</span>
                      <span class="drawer-tag">Futsal (damas y varones)</span>
                      <span class="drawer-tag">Voleibol (damas y varones)</span>
                      <span class="drawer-tag">Karate</span>
                      <span class="drawer-tag">Taekwondo</span>
                      <span class="drawer-tag">Tenis de mesa</span>
                      <span class="drawer-tag">Judo</span>
                      <span class="drawer-tag">Ajedrez</span>
                    </div>
                  </div>
                </details>

                <details class="drawer-accordion">
                  <summary>${SVG.chevron}<span>3. Actividades Internas</span></summary>
                  <div class="accordion-body">
                    <ul class="drawer-checklist">
                      <li>${SVG.check}<span>Campeonato Intercachimbos</span></li>
                      <li>${SVG.check}<span>Campeonato Interfacultades</span></li>
                    </ul>
                  </div>
                </details>

                <details class="drawer-accordion">
                  <summary>${SVG.chevron}<span>4. Competencias Externas 2026</span></summary>
                  <div class="accordion-body">
                    <ul class="drawer-checklist">
                      <li>${SVG.check}<span>FEDUP Ligas Universitarias Región Lima – División Ascenso (Apertura y Clausura): Futsal, Básquetbol y Voleibol varones.</span></li>
                      <li>${SVG.check}<span>FEDUP Ligas Universitarias Región Lima – Primera División (Apertura): Voleibol damas.</span></li>
                      <li>${SVG.check}<span>Campeonatos Nacionales Universitarios de Karate, Taekwondo y Tenis de mesa.</span></li>
                      <li>${SVG.check}<span>IV FISU America Games – Lima 2026.</span></li>
                      <li>${SVG.check}<span>FEDUP Juegos Universitarios Nacionales – Universiada Lima 2026 (Futsal varones, Ajedrez, Judo, Karate, Taekwondo y Atletismo).</span></li>
                    </ul>
                  </div>
                </details>
              </div>

              <div class="bvu-contact-box">
                <h4>Canales de atención</h4>
                <div class="drawer-meta-list">
                  <div class="drawer-meta-row">
                    ${SVG.mail}
                    <span><strong>Correo:</strong> <a href="mailto:deportes@uwiener.edu.pe">deportes@uwiener.edu.pe</a></span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.whatsapp}
                    <span><strong>WhatsApp:</strong> <a href="https://wa.me/51920335396" target="_blank" rel="noopener">920 335 396</a></span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.mapPin}
                    <span><strong>Presencial (Lima Centro):</strong> Local 1 – Sótano 1 (UDAR)</span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.clock}
                    <span><strong>Horario:</strong> Lunes a viernes de 8:30 a. m. a 5:30 p. m.</span>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          "id": "bvu-psico",
          "title": "Psicopedagogía",
          "iconSvg": SVG.psycho,
          "content": `
            <div class="bvu-section-content">
              <p class="drawer-intro-banner">
                Brindamos atención psicológica y psicopedagógica (individual y grupal), además de orientación, consejería, charlas y campañas de salud mental.
              </p>

              <div class="bvu-info-block">
                <h4>Gestiones del área</h4>
                <p>Promovemos tu bienestar integral mediante acciones preventivas, formativas y de acompañamiento psicológico orientadas a fortalecer tu salud mental, desarrollo personal y desempeño académico.</p>
              </div>

              <div class="bvu-contact-box">
                <h4>Canales y horarios de atención</h4>
                <div class="drawer-meta-list">
                  <div class="drawer-meta-row">
                    ${SVG.mail}
                    <span><strong>Correo:</strong> <a href="mailto:servicios.psicopedagogicos@uwiener.edu.pe">servicios.psicopedagogicos@uwiener.edu.pe</a></span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.phone}
                    <span><strong>Teléfonos:</strong> 937 648 479 / 937 648 075</span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.clock}
                    <span>
                      <strong>Local 1:</strong><br>
                      • Lunes, miércoles y viernes: 7:00 a. m. a 7:00 p. m.<br>
                      • Martes y jueves: 7:00 a. m. a 5:00 p. m.<br>
                      • Sábados: 8:00 a. m. a 1:00 p. m.
                    </span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.clock}
                    <span>
                      <strong>Local 5:</strong><br>
                      • Lunes a viernes: 11:00 a. m. a 7:00 p. m.<br>
                      • Sábados: 8:00 a. m. a 1:00 p. m.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    "exito-estudiantil": {
      "title": "Éxito y Acompañamiento Estudiantil",
      "subtitle": "Elige tu ciclo para ver los servicios diseñados para ti",
      "icon": "img/tutoria.svg",
      "type": "segmented",
      "wide": true,
      "segments": [
        {
          "id": "seg-acompanamiento",
          "title": "Acompañamiento Estudiantil",
          "meta": "1.º y 2.º ciclo (PADE)",
          "content": `
            <div class="bvu-section-content">
              <p class="drawer-intro-banner">
                Te acompañamos en tu adaptación a la vida universitaria, promoviendo tu bienestar, desarrollo y permanencia académica.
              </p>

              <div class="drawer-sub-card">
                <div class="sub-card-header">
                  <h4 class="sub-card-title">Conócenos — Programa PADE</h4>
                </div>
                <p class="sub-card-desc">El Programa de Acompañamiento y Desarrollo Académico (PADE) está diseñado para fortalecer tu desempeño desde el inicio de tu carrera. Con PADE podrás:</p>
                <ul class="drawer-checklist">
                  <li>${SVG.check}<span>Recibir acompañamiento personalizado de tu tutor.</span></li>
                  <li>${SVG.check}<span>Fortalecer tus estrategias de aprendizaje, organización y hábitos de estudio.</span></li>
                  <li>${SVG.check}<span>Identificar oportunidades de mejora para alcanzar tus metas académicas.</span></li>
                  <li>${SVG.check}<span>Acceder a orientación sobre los recursos y servicios de apoyo de la universidad.</span></li>
                  <li>${SVG.check}<span>Contar con seguimiento oportuno ante situaciones que puedan afectar tu continuidad.</span></li>
                </ul>
              </div>

              <div class="drawer-sub-card">
                <div class="sub-card-header">
                  <h4 class="sub-card-title">Talleres PADE</h4>
                </div>
                <p class="sub-card-desc">Participa en nuestra agenda de webinars y espacios virtuales diseñados para fortalecer tus habilidades, potenciar tu desarrollo personal y alcanzar tus metas académicas.</p>
                <a href="https://forms.cloud.microsoft/r/BVuYPJKtAh" target="_blank" rel="noopener" class="drawer-action-btn">
                  <span>Inscribirme a los talleres</span>
                  ${SVG.external}
                </a>
              </div>

              <div class="bvu-contact-box">
                <h4>Canales de atención</h4>
                <div class="drawer-meta-list">
                  <div class="drawer-meta-row">
                    ${SVG.mail}
                    <span><strong>Correo:</strong> <a href="mailto:acompanamientoestudiantil@uwiener.edu.pe">acompanamientoestudiantil@uwiener.edu.pe</a></span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.mapPin}
                    <span><strong>Presencial:</strong> Oficina de Acompañamiento Estudiantil — Sede Lima Centro, 3.er piso (al costado de Soluciones Financieras).</span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.clock}
                    <span><strong>Horario:</strong> Lunes a viernes de 9:00 a. m. a 6:00 p. m.</span>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        {
          "id": "seg-exito",
          "title": "Éxito Estudiantil",
          "meta": "3.º ciclo en adelante",
          "content": `
            <div class="bvu-section-content">
              <p class="drawer-intro-banner">
                Te acompañamos en cada etapa de tu carrera para asegurar tu continuidad académica y evaluar alternativas de apoyo económico o financiamiento.
              </p>

              <div class="drawer-sub-card">
                <div class="sub-card-header">
                  <h4 class="sub-card-title">Conócenos</h4>
                </div>
                <ul class="drawer-checklist">
                  <li>${SVG.check}<span>Orientación sobre tu matrícula y proceso de reincorporación.</span></li>
                  <li>${SVG.check}<span>Acompañamiento durante tu ciclo académico.</span></li>
                  <li>${SVG.check}<span>Alternativas de financiamiento o apoyo económico.</span></li>
                  <li>${SVG.check}<span>Programa de Mentores (1 crédito extracurricular por ciclo).</span></li>
                  <li>${SVG.check}<span>Reforzamientos académicos.</span></li>
                </ul>
              </div>

              <div class="drawer-sub-card">
                <div class="sub-card-header">
                  <h4 class="sub-card-title">Solicita tu reincorporación a la UNW</h4>
                </div>
                <p class="sub-card-desc">Retoma tus estudios en la Universidad Norbert Wiener. Registra tu solicitud y un asesor de Éxito Estudiantil se comunicará contigo para orientarte.</p>
                <a href="https://forms.cloud.microsoft/r/KBRkcTni90" target="_blank" rel="noopener" class="drawer-action-btn">
                  <span>Iniciar reincorporación</span>
                  ${SVG.external}
                </a>
              </div>

              <div class="drawer-sub-card">
                <div class="sub-card-header">
                  <h4 class="sub-card-title">Reforzamientos Académicos</h4>
                </div>
                <p class="sub-card-desc">Participa en nuestras mentorías académicas para reforzar conocimientos, resolver dudas y avanzar con confianza. En los grupos de WhatsApp encontrarás horarios de sesiones, material complementario y grabaciones.</p>
                <a href="https://sites.google.com/view/mentorias2026-2?usp=sharing" target="_blank" rel="noopener" class="drawer-action-btn">
                  <span>Ver cursos y grupos de WhatsApp</span>
                  ${SVG.external}
                </a>
              </div>

              <details class="drawer-accordion">
                <summary>${SVG.chevron}<span>Postula al Programa de Mentores (1 crédito extracurricular)</span></summary>
                <div class="accordion-body">
                  <p>Comparte tus conocimientos, acompaña a otros estudiantes y desarrolla tus habilidades de comunicación y liderazgo.</p>
                  <div class="drawer-sub-label">Requisitos</div>
                  <ul class="drawer-checklist">
                    <li>${SVG.check}<span>Estar matriculado en el ciclo al que postulas.</span></li>
                    <li>${SVG.check}<span>Estar entre el 4.º y 10.º ciclo.</span></li>
                    <li>${SVG.check}<span>Tener promedio ponderado mayor o igual a 15 en el último ciclo.</span></li>
                    <li>${SVG.check}<span>No contar con sanciones académicas ni administrativas.</span></li>
                  </ul>
                  <div class="drawer-sub-label">¿Cómo funciona?</div>
                  <ul class="drawer-checklist">
                    <li>${SVG.check}<span>La convocatoria se habilita la primera semana de clases y se comunica por correo institucional.</span></li>
                    <li>${SVG.check}<span>Al cierre, coordinaremos una entrevista para conocer tus expectativas y disponibilidad.</span></li>
                    <li>${SVG.check}<span>Al cumplir tus horas al término del programa, obtienes <strong>1 crédito extracurricular</strong> (1 por ciclo).</span></li>
                  </ul>
                </div>
              </details>

              <div class="bvu-contact-box">
                <h4>Canales de atención</h4>
                <div class="drawer-meta-list">
                  <div class="drawer-meta-row">
                    ${SVG.mapPin}
                    <span><strong>Presencial:</strong> Oficina PAE — Local 1, piso 1 (Lunes a sábado de 9:00 a. m. a 6:00 p. m.)</span>
                  </div>
                  <div class="drawer-meta-row">
                    ${SVG.clock}
                    <span><strong>Atención virtual (asesores):</strong> Lunes a sábado de 9:00 a. m. a 6:00 p. m.</span>
                  </div>
                </div>
              </div>
            </div>
          `
        }
      ]
    },
    "empleabilidad": {
      "title": "Empleabilidad y Alumni",
      "subtitle": "Dirección de Desarrollo Profesional y Alumni (DDPA)",
      "icon": "img/empleabilidad.svg",
      "type": "list",
      "intro": "Accede a servicios y oportunidades para impulsar tu desarrollo profesional: bolsa de empleo, asesorías laborales, trámites de prácticas, eventos y formación gratuita.",
      "items": [
        {
          "title": "Bolsa Laboral Wiener",
          "desc": "Explora y postula a ofertas de prácticas y empleo alineadas a tu perfil profesional.",
          "link": "https://bolsalaboral.uwiener.edu.pe/",
          "linkText": "Ingresar a la Bolsa Laboral"
        },
        {
          "title": "CV y Asesoría Laboral",
          "desc": "Solicita orientación personalizada para mejorar tu currículum vitae y prepararte para entrevistas.",
          "link": "https://forms.gle/Xo7JzBnJCT7c42QKA",
          "linkText": "Agendar asesoría"
        },
        {
          "title": "Trámite para prácticas",
          "desc": "Gestiona convenios, cartas de presentación y acreditaciones de prácticas preprofesionales y profesionales.",
          "link": "https://forms.gle/czrpWjEtbtNeTEHC7",
          "linkText": "Iniciar trámite"
        },
        {
          "title": "Agenda de Actividades",
          "desc": "Participa en ferias laborales, talleres prácticos y webinars de empleabilidad.",
          "link": "https://empleabilidad.uwiener.edu.pe/eventos",
          "linkText": "Ver eventos"
        },
        {
          "title": "Curso Gratuito: Gestión de la Empleabilidad",
          "desc": "Fortalece tus competencias laborales y marca personal con nuestro curso autoinstructivo gratuito.",
          "link": "https://campus.uwiener.edu.pe/enroll/47T84G",
          "linkText": "Inscribirme al curso"
        },
        {
          "title": "Contáctanos por WhatsApp",
          "desc": "Recibe orientación rápida sobre bolsa laboral, prácticas o actividades de empleabilidad.",
          "link": "https://wa.link/1wcues",
          "linkText": "Escribir por WhatsApp"
        }
      ]
    },
    "becas": {
      "title": "Becas y Financiamiento",
      "subtitle": "Herramientas de apoyo económico para tu continuidad académica",
      "icon": "img/becas.svg",
      "type": "custom",
      "content": `
        <div class="bvu-section-content">
          <p class="drawer-intro-banner">
            A través de la Jefatura de Becas, tienes a tu disposición el <strong>Programa de Becas Internas</strong> y el <strong>Programa de Financiamiento Externo</strong> para que tu situación económica no sea un impedimento para cumplir tus objetivos académicos.
          </p>

          <div class="drawer-sub-card">
            <div class="sub-card-header">
              <h4 class="sub-card-title">Programa de Becas Internas</h4>
            </div>
            <p class="sub-card-desc">Realizamos dos convocatorias al año (una por cada periodo académico). Las fechas se publican en el Cronograma Académico de la UNW y en Wienernet; podrás postular únicamente dentro de las fechas vigentes.</p>
            <a href="https://www.uwiener.edu.pe/transparencia/" target="_blank" rel="noopener" class="drawer-action-btn">
              <span>Ver Reglamento de Becas</span>
              ${SVG.external}
            </a>
          </div>

          <div class="drawer-sub-card">
            <div class="sub-card-header">
              <h4 class="sub-card-title">Programa de Financiamiento Externo</h4>
            </div>
            <p class="sub-card-desc">En nuestro compromiso con el acceso inclusivo a la educación superior, mantenemos alianzas estratégicas con instituciones públicas y privadas que ofrecen becas y créditos educativos.</p>
          </div>

          <div class="drawer-sub-card">
            <div class="sub-card-header">
              <h4 class="sub-card-title">Conoce más sobre Becas</h4>
            </div>
            <p class="sub-card-desc">Revisa modalidades, requisitos y el paso a paso de postulación en el Portal del Estudiante.</p>
            <a href="https://portaldelestudiante.uwiener.edu.pe/servicio/becas/" target="_blank" rel="noopener" class="drawer-action-btn">
              <span>Ir al Portal de Becas</span>
              ${SVG.external}
            </a>
          </div>
        </div>
      `
    },
    "responsabilidad-social": {
      "title": "Responsabilidad Social",
      "subtitle": "Impacto académico, social y ambiental sostenible",
      "icon": "img/responsabilidad-social.svg",
      "type": "custom",
      "content": `
        <div class="bvu-section-content">
          <p class="drawer-intro-banner">
            Desde el área de Responsabilidad Social impulsamos el impacto académico, social y ambiental sostenible, contribuyendo a tu formación como líder socialmente responsable.
          </p>

          <div class="bvu-info-block">
            <h4>Principales acciones</h4>
            <div class="drawer-accordion-group">
              <details class="drawer-accordion" open>
                <summary>${SVG.chevron}<span>Proyectos sociales</span></summary>
                <div class="accordion-body">
                  <p>Iniciativas emblemáticas interdisciplinarias y proyectos universitarios por programa académico.</p>
                </div>
              </details>
              <details class="drawer-accordion">
                <summary>${SVG.chevron}<span>Voluntariado Wiener</span></summary>
                <div class="accordion-body">
                  <p>Programas de voluntariado en salud, educación, ambiente, intercambio cultural y la Brigada Ambiental.</p>
                </div>
              </details>
              <details class="drawer-accordion">
                <summary>${SVG.chevron}<span>Campus Sostenible</span></summary>
                <div class="accordion-body">
                  <p>Campañas de ecoeficiencia, segregación de residuos, movilidad sostenible y no discriminación.</p>
                </div>
              </details>
              <details class="drawer-accordion">
                <summary>${SVG.chevron}<span>Semana de la Sostenibilidad</span></summary>
                <div class="accordion-body">
                  <p>Paneles de expertos, ferias de proyectos y conferencias internacionales.</p>
                </div>
              </details>
            </div>
          </div>

          <div class="bvu-contact-box">
            <h4>Contacto</h4>
            <div class="drawer-meta-list">
              <div class="drawer-meta-row">
                ${SVG.mail}
                <span><strong>Correo:</strong> <a href="mailto:responsabilidad.social@uwiener.edu.pe">responsabilidad.social@uwiener.edu.pe</a></span>
              </div>
              <div class="drawer-meta-row">
                ${SVG.phone}
                <span><strong>Teléfono:</strong> <a href="tel:+51919497182">919 497 182</a></span>
              </div>
            </div>
          </div>
        </div>
      `
    },
    "seguro-universitario": {
      "title": "Seguro Universitario",
      "subtitle": "Póliza contra accidentes, red de clínicas y trámite de exoneración",
      "icon": "img/servicios medicos.svg",
      "type": "custom",
      "content": `
        <div class="seguro-container">
          <div class="seguro-date">Lunes 14 de Septiembre del 2026, 02:38:32 pm</div>
          <p class="seguro-greeting">Estimado estudiante,</p>
          <p class="seguro-text">
            Le informamos que en conformidad a los artículos 126 y 128 de la Ley Universitaria N° 30220, <strong>TODOS LOS ESTUDIANTES DEBEN CONTAR CON UN SEGURO DE SALUD.</strong> La Universidad Norbert Wiener brinda la afiliación a un seguro universitario con un costo semestral de S/40 soles; pago que se divide en 4 cuotas y se realizará a partir de su segunda pensión.
          </p>

          <div class="seguro-docs-section">
            <h4 class="seguro-docs-title">DOCUMENTOS IMPORTANTES:</h4>
            <ul class="seguro-docs-list">
              <li>
                <a href="https://test-intranet.uwiener.edu.pe/Alumno/DSU/Seguro_Universitario_Condicionados_Clausulas_v3.pdf" target="_blank" rel="noopener" class="seguro-pdf-link">
                  <span>Condicionados y Cláusulas</span>
                  <svg class="seguro-pdf-icon" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://test-intranet.uwiener.edu.pe/Alumno/DSU/Lista_de_asegurados_2025-1.pdf" target="_blank" rel="noopener" class="seguro-pdf-link">
                  <span>Lista de Asegurados 2025 - I</span>
                  <svg class="seguro-pdf-icon" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://test-intranet.uwiener.edu.pe/Alumno/DSU/Procedimiento_Red_de_clinicas_202604.pdf" target="_blank" rel="noopener" class="seguro-pdf-link">
                  <span>Procedimiento y Red de Clínicas</span>
                  <svg class="seguro-pdf-icon" viewBox="0 0 24 24" fill="none" stroke="#DC2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                </a>
              </li>
            </ul>
          </div>

          <p class="seguro-text">
            Si cuentas con un seguro de salud (SIS, ESSALUD, EPS, FFAA), y no deseas el seguro complementario contra accidentes (seguro universitario) puedes realizar tu <strong>TRÁMITE DE EXONERACIÓN</strong> en las fechas según <strong>EL CALENDARIO ACADÉMICO</strong>, cumpliendo con la declaración del seguro de salud con su respectivo sustento.
          </p>

          <div class="seguro-actions">
            <button type="button" class="btn-exonerar-aqui" id="btnExonerarme">EXONERARME AQUÍ</button>
            <button type="button" class="btn-omitir-seguro" id="btnOmitirSeguro">OMITIR</button>
          </div>

          <div class="seguro-informes">
            <h4>INFORMES</h4>
            <p>
              ${SVG.mail}
              <span><strong>Correo:</strong> <a href="mailto:servicios.medicos@uwiener.edu.pe">servicios.medicos@uwiener.edu.pe</a></span>
            </p>
          </div>
        </div>
      `
    }
  };

  // Referencias a elementos del DOM
  const cards = document.querySelectorAll('.servicios-card');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerContainer = document.getElementById('drawerContainer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerSubtitle = document.getElementById('drawerSubtitle');
  const drawerHeaderIcon = document.getElementById('drawerHeaderIcon');
  const drawerBody = document.getElementById('drawerBody');

  // Referencias del Modal
  const modalExoneracion = document.getElementById('modalExoneracion');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const formDeclaracionSeguro = document.getElementById('formDeclaracionSeguro');

  // Helper para activar pestañas/segmentos con accesibilidad (ARIA + teclado)
  function bindTabSwitching(tablist, buttons, panels) {
    function selectIndex(idx, shouldFocus = false) {
      buttons.forEach((btn, i) => {
        const isSelected = i === idx;
        btn.setAttribute('aria-selected', String(isSelected));
        btn.tabIndex = isSelected ? 0 : -1;
        panels[i].hidden = !isSelected;
      });
      buttons[idx].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (shouldFocus) buttons[idx].focus();
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectIndex(idx));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          selectIndex((idx + 1) % buttons.length, true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          selectIndex((idx - 1 + buttons.length) % buttons.length, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          selectIndex(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          selectIndex(buttons.length - 1, true);
        }
      });
    });
  }

  // Función para abrir el panel drawer
  function openDrawer(serviceKey) {
    const data = serviciosData[serviceKey];
    if (!data) return;

    // Ancho adaptativo según densidad del servicio
    if (drawerContainer) {
      drawerContainer.classList.toggle('drawer-wide', Boolean(data.wide));
    }

    // Configurar cabecera
    if (drawerTitle) drawerTitle.textContent = data.title;
    if (drawerSubtitle) {
      drawerSubtitle.textContent = data.subtitle || '';
      drawerSubtitle.style.display = data.subtitle ? 'block' : 'none';
    }
    if (drawerHeaderIcon) {
      drawerHeaderIcon.src = data.icon;
      drawerHeaderIcon.alt = data.title;
      drawerHeaderIcon.style.display = data.icon ? 'block' : 'none';
    }

    // Generar cuerpo dinámico
    if (drawerBody) {
      drawerBody.innerHTML = '';
      drawerBody.scrollTop = 0;

      if (data.type === 'list') {
        const listWrapper = document.createElement('div');
        listWrapper.className = 'drawer-list-wrapper';

        if (data.intro) {
          const introEl = document.createElement('p');
          introEl.className = 'drawer-intro-banner';
          introEl.textContent = data.intro;
          listWrapper.appendChild(introEl);
        }

        data.items.forEach(item => {
          const itemCard = document.createElement('div');
          itemCard.className = 'drawer-sub-card';

          const linkHTML = item.link
            ? `<a href="${item.link}" target="_blank" rel="noopener" class="drawer-action-btn">
                <span>${item.linkText || 'Ir al sitio'}</span>
                ${SVG.external}
              </a>`
            : '';

          itemCard.innerHTML = `
            <div class="sub-card-header">
              <h4 class="sub-card-title">${item.title}</h4>
            </div>
            <p class="sub-card-desc">${item.desc}</p>
            ${linkHTML}
          `;
          listWrapper.appendChild(itemCard);
        });
        drawerBody.appendChild(listWrapper);
      } else if (data.type === 'tabs') {
        const tabsWrapper = document.createElement('div');
        tabsWrapper.className = 'drawer-tabs-wrapper';

        const tabsHeader = document.createElement('div');
        tabsHeader.className = 'drawer-tabs-header--modern';
        tabsHeader.setAttribute('role', 'tablist');
        tabsHeader.setAttribute('aria-label', data.title);

        const tabsContentWrapper = document.createElement('div');
        tabsContentWrapper.className = 'drawer-tabs-content-wrapper';

        const tabButtons = [];
        const tabPanels = [];

        data.tabs.forEach((tab, index) => {
          const tabBtn = document.createElement('button');
          tabBtn.type = 'button';
          tabBtn.className = 'tab-nav-btn--modern';
          tabBtn.id = `tab-${tab.id}`;
          tabBtn.setAttribute('role', 'tab');
          tabBtn.setAttribute('aria-selected', String(index === 0));
          tabBtn.tabIndex = index === 0 ? 0 : -1;
          tabBtn.innerHTML = `${tab.iconSvg || ''}<span>${tab.title}</span>`;

          const tabPane = document.createElement('div');
          tabPane.className = 'drawer-tabpanel';
          tabPane.id = `panel-${tab.id}`;
          tabPane.setAttribute('role', 'tabpanel');
          tabPane.setAttribute('aria-labelledby', tabBtn.id);
          if (index !== 0) tabPane.hidden = true;
          tabPane.innerHTML = tab.content;

          tabButtons.push(tabBtn);
          tabPanels.push(tabPane);
          tabsHeader.appendChild(tabBtn);
          tabsContentWrapper.appendChild(tabPane);
        });

        bindTabSwitching(tabsHeader, tabButtons, tabPanels);
        tabsWrapper.appendChild(tabsHeader);
        tabsWrapper.appendChild(tabsContentWrapper);
        drawerBody.appendChild(tabsWrapper);
      } else if (data.type === 'segmented') {
        const segWrapper = document.createElement('div');
        segWrapper.className = 'drawer-tabs-wrapper';

        const segHeader = document.createElement('div');
        segHeader.className = 'drawer-segmented';
        segHeader.setAttribute('role', 'tablist');
        segHeader.setAttribute('aria-label', data.title);

        const segContent = document.createElement('div');
        segContent.className = 'drawer-tabs-content-wrapper';

        const segButtons = [];
        const segPanels = [];

        data.segments.forEach((seg, index) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'segmented-btn';
          btn.id = `tab-${seg.id}`;
          btn.setAttribute('role', 'tab');
          btn.setAttribute('aria-selected', String(index === 0));
          btn.tabIndex = index === 0 ? 0 : -1;
          btn.innerHTML = `
            <span class="segmented-title">${seg.title}</span>
            <span class="segmented-meta">${seg.meta}</span>
          `;

          const pane = document.createElement('div');
          pane.className = 'drawer-tabpanel';
          pane.id = `panel-${seg.id}`;
          pane.setAttribute('role', 'tabpanel');
          pane.setAttribute('aria-labelledby', btn.id);
          if (index !== 0) pane.hidden = true;
          pane.innerHTML = seg.content;

          segButtons.push(btn);
          segPanels.push(pane);
          segHeader.appendChild(btn);
          segContent.appendChild(pane);
        });

        bindTabSwitching(segHeader, segButtons, segPanels);
        segWrapper.appendChild(segHeader);
        segWrapper.appendChild(segContent);
        drawerBody.appendChild(segWrapper);
      } else if (data.type === 'custom') {
        drawerBody.innerHTML = data.content;

        const btnExonerarme = document.getElementById('btnExonerarme');
        const btnOmitirSeguro = document.getElementById('btnOmitirSeguro');

        if (btnExonerarme) {
          btnExonerarme.addEventListener('click', () => openModalExoneracion());
        }
        if (btnOmitirSeguro) {
          btnOmitirSeguro.addEventListener('click', () => closeDrawer());
        }
      }
    }

    if (drawerOverlay && drawerContainer) {
      drawerOverlay.classList.add('active');
      drawerContainer.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDrawer() {
    if (drawerOverlay && drawerContainer) {
      drawerOverlay.classList.remove('active');
      drawerContainer.classList.remove('active');
    }
    if (!modalExoneracion || !modalExoneracion.classList.contains('active')) {
      document.body.style.overflow = '';
    }
  }

  function openModalExoneracion() {
    if (!modalExoneracion) return;
    modalExoneracion.classList.add('active');
    modalExoneracion.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModalExoneracion() {
    if (!modalExoneracion) return;
    modalExoneracion.classList.remove('active');
    modalExoneracion.setAttribute('aria-hidden', 'true');
    if (!drawerOverlay || !drawerOverlay.classList.contains('active')) {
      document.body.style.overflow = '';
    }
  }

  // Event Listeners para las tarjetas de servicios
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceKey = card.getAttribute('data-service-key');
      card.style.transform = 'scale(0.97)';
      setTimeout(() => {
        card.style.transform = '';
        if (serviceKey) openDrawer(serviceKey);
      }, 120);
    });
  });

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', (e) => {
      if (e.target === drawerOverlay) closeDrawer();
    });
  }

  const btnCancelExoneracion = document.getElementById('btnCancelExoneracion');
  if (btnCancelExoneracion) btnCancelExoneracion.addEventListener('click', closeModalExoneracion);

  // Inputs de archivos del Modal de Exoneración
  const fileDniDoc = document.getElementById('fileDniDoc');
  const dniFileStatus = document.getElementById('dniFileStatus');
  const cardUploadDni = document.getElementById('cardUploadDni');

  if (fileDniDoc && dniFileStatus) {
    fileDniDoc.addEventListener('change', () => {
      if (fileDniDoc.files && fileDniDoc.files.length > 0) {
        const file = fileDniDoc.files[0];
        const sizeKb = (file.size / 1024).toFixed(1);
        if (file.size > 250 * 1024) {
          alert(`El archivo seleccionado supera el límite permitido de 250 KB (tamaño actual: ${sizeKb} KB).`);
          fileDniDoc.value = '';
          dniFileStatus.textContent = 'Ningún archivo seleccionado';
          dniFileStatus.classList.remove('selected');
          if (cardUploadDni) cardUploadDni.classList.remove('has-file');
          return;
        }
        dniFileStatus.textContent = `✓ ${file.name} (${sizeKb} KB)`;
        dniFileStatus.classList.add('selected');
        if (cardUploadDni) cardUploadDni.classList.add('has-file');
      } else {
        dniFileStatus.textContent = 'Ningún archivo seleccionado';
        dniFileStatus.classList.remove('selected');
        if (cardUploadDni) cardUploadDni.classList.remove('has-file');
      }
    });
  }

  const fileSeguroDoc = document.getElementById('fileSeguroDoc');
  const seguroFileStatus = document.getElementById('seguroFileStatus');
  const cardUploadSeguro = document.getElementById('cardUploadSeguro');

  if (fileSeguroDoc && seguroFileStatus) {
    fileSeguroDoc.addEventListener('change', () => {
      if (fileSeguroDoc.files && fileSeguroDoc.files.length > 0) {
        const file = fileSeguroDoc.files[0];
        const sizeKb = (file.size / 1024).toFixed(1);
        if (file.size > 250 * 1024) {
          alert(`El archivo seleccionado supera el límite permitido de 250 KB (tamaño actual: ${sizeKb} KB).`);
          fileSeguroDoc.value = '';
          seguroFileStatus.textContent = 'Ningún archivo seleccionado';
          seguroFileStatus.classList.remove('selected');
          if (cardUploadSeguro) cardUploadSeguro.classList.remove('has-file');
          return;
        }
        seguroFileStatus.textContent = `✓ ${file.name} (${sizeKb} KB)`;
        seguroFileStatus.classList.add('selected');
        if (cardUploadSeguro) cardUploadSeguro.classList.add('has-file');
      } else {
        seguroFileStatus.textContent = 'Ningún archivo seleccionado';
        seguroFileStatus.classList.remove('selected');
        if (cardUploadSeguro) cardUploadSeguro.classList.remove('has-file');
      }
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModalExoneracion);
  if (modalExoneracion) {
    modalExoneracion.addEventListener('click', (e) => {
      if (e.target === modalExoneracion) closeModalExoneracion();
    });
  }

  if (formDeclaracionSeguro) {
    formDeclaracionSeguro.addEventListener('submit', (e) => {
      e.preventDefault();
      const fileDni = document.getElementById('fileDniDoc');
      const fileSeguro = document.getElementById('fileSeguroDoc');
      const tipoSeguro = document.getElementById('selectTipoSeguro');
      const tel = document.getElementById('inputEmergenciaNumero');
      const parentesco = document.getElementById('inputEmergenciaParentesco');
      const nombres = document.getElementById('inputEmergenciaNombres');

      if (!fileDni.files.length) {
        alert('Por favor adjunte la copia de su DNI (dni.pdf).');
        fileDni.focus();
        return;
      }
      if (!fileSeguro.files.length) {
        alert('Por favor adjunte el documento que acredite contar con Seguro de Salud (seguro.pdf).');
        fileSeguro.focus();
        return;
      }
      if (!tipoSeguro.value) {
        alert('Por favor seleccione el Tipo de Seguro de Salud.');
        tipoSeguro.focus();
        return;
      }
      if (!tel.value.trim() || !parentesco.value.trim() || !nombres.value.trim()) {
        alert('Por favor complete todos los datos de contacto de emergencia.');
        return;
      }

      alert('¡SOLICITUD REGISTRADA EXITOSAMENTE!\n\nEstimado(a) estudiante, su Declaración Jurada de Exoneración de Seguro de Salud ha sido ingresada con éxito bajo el registro EX-2026-0941.\n\nSe ha enviado un correo con el comprobante de trámite a yajairacampos88@gmail.com.');

      formDeclaracionSeguro.reset();
      if (dniFileStatus) {
        dniFileStatus.textContent = 'Ningún archivo seleccionado';
        dniFileStatus.classList.remove('selected');
      }
      if (seguroFileStatus) {
        seguroFileStatus.textContent = 'Ningún archivo seleccionado';
        seguroFileStatus.classList.remove('selected');
      }
      if (cardUploadDni) cardUploadDni.classList.remove('has-file');
      if (cardUploadSeguro) cardUploadSeguro.classList.remove('has-file');

      closeModalExoneracion();
      closeDrawer();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalExoneracion && modalExoneracion.classList.contains('active')) {
        closeModalExoneracion();
      } else if (drawerOverlay && drawerOverlay.classList.contains('active')) {
        closeDrawer();
      }
    }
  });
});
