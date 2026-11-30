/**
 * DISPONIBILIDAD DOCENTE - LÓGICA INTERACTIVA
 * Universidad Norbert Wiener - Portal Docente
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. DEFINICIÓN DE FRANJAS HORARIAS (7:00 AM A 11:00 PM)
  // ==========================================================================
  const TIME_SLOTS = [
    // Turno Mañana (07:00 am - 14:00 pm)
    { shift: 'mañana', label: '07:00 - 07:45' },
    { shift: 'mañana', label: '07:45 - 08:30' },
    { shift: 'mañana', label: '08:30 - 09:15' },
    { shift: 'mañana', label: '09:15 - 10:00' },
    { shift: 'mañana', label: '10:00 - 10:45' },
    { shift: 'mañana', label: '10:45 - 11:30' },
    { shift: 'mañana', label: '11:30 - 12:15' },
    { shift: 'mañana', label: '12:15 - 13:00' },
    { shift: 'mañana', label: '13:00 - 14:00' },

    // Turno Tarde / Noche (14:00 pm - 23:00 pm / 11:00 PM)
    { shift: 'tarde-noche', label: '14:00 - 14:45' },
    { shift: 'tarde-noche', label: '14:45 - 15:30' },
    { shift: 'tarde-noche', label: '15:30 - 16:15' },
    { shift: 'tarde-noche', label: '16:15 - 17:00' },
    { shift: 'tarde-noche', label: '17:00 - 17:45' },
    { shift: 'tarde-noche', label: '17:45 - 18:30' },
    { shift: 'tarde-noche', label: '18:30 - 19:15' },
    { shift: 'tarde-noche', label: '19:15 - 20:00' },
    { shift: 'tarde-noche', label: '20:00 - 20:45' },
    { shift: 'tarde-noche', label: '20:45 - 21:30' },
    { shift: 'tarde-noche', label: '21:30 - 22:15' },
    { shift: 'tarde-noche', label: '22:15 - 23:00' } // Cierra a las 11:00 PM
  ];

  const DAYS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
  const DAY_LABELS = {
    lunes: 'Lunes',
    martes: 'Martes',
    miercoles: 'Miércoles',
    jueves: 'Jueves',
    viernes: 'Viernes',
    sabado: 'Sábado',
    domingo: 'Domingo'
  };

  const DAY_SHORT = {
    lunes: 'Lun',
    martes: 'Mar',
    miercoles: 'Mié',
    jueves: 'Jue',
    viernes: 'Vie',
    sabado: 'Sáb',
    domingo: 'Dom'
  };

  // ==========================================================================
  // 2. CATÁLOGO DE CURSOS POR PROGRAMA ACADÉMICO (PREGRADO, POSGRADO, 2DA ESP.)
  // ==========================================================================
  const PROGRAMS_DATA = [
    // --- PREGRADO ---
    {
      id: 1,
      name: 'Administración de Empresas',
      modality: 'CPE',
      level: 'pregrado',
      courses: [
        { id: 'c1', name: 'Banca y Seguros', code: '812725', area: 'Finanzas' },
        { id: 'c2', name: 'Bolsa de Valores', code: '003538', area: 'Finanzas' },
        { id: 'c3', name: 'Dirección Financiera', code: '810354', area: 'Finanzas' },
        { id: 'c4', name: 'Finanzas Corporativas', code: '810380', area: 'Finanzas' },
        { id: 'c5', name: 'Mercado de Capitales', code: '810392', area: 'Finanzas' },
        { id: 'c6', name: 'Contabilidad General', code: '666775', area: 'Contabilidad' },
        { id: 'c7', name: 'Contabilidad de Costos', code: '810450', area: 'Contabilidad' },
        { id: 'c8', name: 'Auditoría Financiera', code: '810462', area: 'Contabilidad' },
        { id: 'c9', name: 'Branding para Neg. Internac.', code: '810306', area: 'Marketing' },
        { id: 'c10', name: 'Comportamiento del Consumidor', code: '667240', area: 'Marketing' },
        { id: 'c11', name: 'Derecho Empresarial', code: '810996', area: 'Derecho empresarial' },
        { id: 'c12', name: 'Derecho Laboral General', code: '810341', area: 'Derecho empresarial' },
        { id: 'c13', name: 'Economía', code: '667212', area: 'Economía' }
      ]
    },
    {
      id: 2,
      name: 'Marketing y Administración',
      modality: 'PREG',
      level: 'pregrado',
      courses: [
        { id: 'c14', name: 'Branding para Neg. Internac.', code: '810306', area: 'Marketing' },
        { id: 'c15', name: 'Comportamiento del Consumidor', code: '667240', area: 'Marketing' },
        { id: 'c16', name: 'Direc. Comerc. de Marketing', code: '810346', area: 'Marketing' },
        { id: 'c17', name: 'Comunicación Corporativa', code: '811036', area: 'Marketing' },
        { id: 'c18', name: 'Marketing Digital', code: '810401', area: 'Marketing' },
        { id: 'c19', name: 'Economía', code: '667212', area: 'Economía' },
        { id: 'c20', name: 'Direc. Comerc. Internacional', code: '811029', area: 'Marketing' },
        { id: 'c21', name: 'Derecho Empresarial', code: '810996', area: 'Derecho empresarial' }
      ]
    },
    {
      id: 3,
      name: 'Adm. de Negocios Internacionales',
      modality: 'PREG',
      level: 'pregrado',
      courses: [
        { id: 'c22', name: 'Banca y Seguros', code: '812725', area: 'Finanzas' },
        { id: 'c23', name: 'Dirección Financiera', code: '810354', area: 'Finanzas' },
        { id: 'c24', name: 'Finanzas Corporativas', code: '810380', area: 'Finanzas' },
        { id: 'c25', name: 'Mercado de Capitales', code: '810392', area: 'Finanzas' },
        { id: 'c26', name: 'Macroeconomía Aplicada', code: '810430', area: 'Economía' },
        { id: 'c27', name: 'Direc. Comerc. Internacional', code: '811029', area: 'Economía' },
        { id: 'c28', name: 'Contratación Internacional', code: '810412', area: 'Derecho empresarial' },
        { id: 'c29', name: 'Branding para Neg. Internac.', code: '810306', area: 'Marketing' }
      ]
    },

    // --- POSGRADO ---
    {
      id: 4,
      name: 'Maestría en Administración de Negocios (MBA)',
      modality: 'POSG',
      level: 'posgrado',
      courses: [
        { id: 'c30', name: 'Dirección Estratégica y Liderazgo', code: '910101', area: 'Finanzas' },
        { id: 'c31', name: 'Finanzas Corporativas Avanzadas', code: '910102', area: 'Finanzas' },
        { id: 'c32', name: 'Marketing Estratégico y Analítica', code: '910103', area: 'Marketing' },
        { id: 'c33', name: 'Gestión del Cambio Organizacional', code: '910104', area: 'Derecho empresarial' },
        { id: 'c34', name: 'Economía Empresarial y Toma de Decisiones', code: '910105', area: 'Economía' }
      ]
    },
    {
      id: 5,
      name: 'Maestría en Dirección de Finanzas y Control',
      modality: 'POSG',
      level: 'posgrado',
      courses: [
        { id: 'c35', name: 'Finanzas Internacionales y Riesgo', code: '920201', area: 'Finanzas' },
        { id: 'c36', name: 'Auditoría Forense y Control Interno', code: '920202', area: 'Contabilidad' },
        { id: 'c37', name: 'Modelos Econométricos Financieros', code: '920203', area: 'Economía' }
      ]
    },

    // --- SEGUNDAS ESPECIALIDADES ---
    {
      id: 6,
      name: 'Segunda Especialidad en Gestión Tributaria y Financiera',
      modality: '2ESP',
      level: 'segundas-especialidades',
      courses: [
        { id: 'c38', name: 'Tributación Corporativa Avanzada', code: '710101', area: 'Derecho empresarial' },
        { id: 'c39', name: 'Auditoría Tributaria Preventiva', code: '710102', area: 'Contabilidad' },
        { id: 'c40', name: 'Finanzas Aplicadas a la Tributación', code: '710103', area: 'Finanzas' },
        { id: 'c41', name: 'Planeamiento Financiero y Fiscal', code: '710104', area: 'Finanzas' }
      ]
    }
  ];

  // ==========================================================================
  // 3. ESTADO GLOBAL DE LA APLICACIÓN
  // ==========================================================================
  const state = {
    currentStep: 1, // 1: Horas, 2: Cursos, 3: Éxito
    selectedSlots: new Set(), // Formato "dia_slotIndex", ej: "martes_3"
    selectedCourses: new Set(), // Set de course IDs, ej: "c1", "c2"
    hasUnsavedChanges: false,
    activeLevelFilter: 'pregrado', // 'pregrado' | 'posgrado' | 'segundas-especialidades'
    selectedCampus: 'lima-centro',
    selectedPeriod: '2026-2',
    searchTerm: '',
    knowledgeAreas: ['Finanzas', 'Contabilidad', 'Marketing', 'Derecho empresarial', 'Economía']
  };

  // ==========================================================================
  // 4. ELEMENTOS DEL DOM
  // ==========================================================================
  // Steppers & Containers
  const stepCardHoras = document.getElementById('stepCardHoras');
  const stepCardCursos = document.getElementById('stepCardCursos');
  const stepBadgeHoras = document.getElementById('stepBadgeHoras');
  const stepBadgeCursos = document.getElementById('stepBadgeCursos');
  const counterCardHoras = document.getElementById('counterCardHoras');
  const counterCardCursos = document.getElementById('counterCardCursos');

  const step1Container = document.getElementById('step1Container');
  const step2Container = document.getElementById('step2Container');
  const step3Container = document.getElementById('step3Container');
  const dispStepperSection = document.getElementById('dispStepperSection');
  const dispControlsBar = document.getElementById('dispControlsBar');
  const dispFloatingBar = document.getElementById('dispFloatingBar');

  // Tabla y Controles de Periodo y Sede
  const scheduleTableBody = document.getElementById('scheduleTableBody');
  const unsavedBadge = document.getElementById('unsavedBadge');
  const periodSelect = document.getElementById('periodSelect');
  const customPeriodContainer = document.getElementById('customPeriodContainer');
  const customPeriodTrigger = document.getElementById('customPeriodTrigger');
  const customPeriodLabel = document.getElementById('customPeriodLabel');
  const customPeriodItems = customPeriodContainer ? customPeriodContainer.querySelectorAll('.disp-custom-select-item') : [];

  const campusSelect = document.getElementById('campusSelect');
  const customCampusContainer = document.getElementById('customCampusContainer');
  const customCampusTrigger = document.getElementById('customCampusTrigger');
  const customCampusLabel = document.getElementById('customCampusLabel');
  const customCampusItems = customCampusContainer ? customCampusContainer.querySelectorAll('.disp-custom-select-item') : [];

  // Floating Bar
  const floatingBarHours = document.getElementById('floatingBarHours');
  const floatingBarSub = document.getElementById('floatingBarSub');
  const barStep1Actions = document.getElementById('barStep1Actions');
  const barStep2Actions = document.getElementById('barStep2Actions');
  const btnRestablecerHoras = document.getElementById('btnRestablecerHoras');
  const btnContinuarStep2 = document.getElementById('btnContinuarStep2');
  const btnAtrasStep1 = document.getElementById('btnAtrasStep1');
  const btnGuardarDisponibilidad = document.getElementById('btnGuardarDisponibilidad');

  // Modales
  const modalConfirmarRestablecer = document.getElementById('modalConfirmarRestablecer');
  const btnCloseModalRestablecer = document.getElementById('btnCloseModalRestablecer');
  const btnCancelRestablecer = document.getElementById('btnCancelRestablecer');
  const btnConfirmRestablecer = document.getElementById('btnConfirmRestablecer');

  const modalClonarHoras = document.getElementById('modalClonarHoras');
  const btnClonarHoras = document.getElementById('btnClonarHoras');
  const btnCloseModalClonar = document.getElementById('btnCloseModalClonar');
  const btnCancelClonar = document.getElementById('btnCancelClonar');
  const btnConfirmClonar = document.getElementById('btnConfirmClonar');

  const modalConocimientos = document.getElementById('modalConocimientos');
  const btnFaltaConocimiento = document.getElementById('btnFaltaConocimiento');
  const btnCloseModalConocimientos = document.getElementById('btnCloseModalConocimientos');
  const btnCancelConocimientos = document.getElementById('btnCancelConocimientos');
  const btnConfirmConocimientos = document.getElementById('btnConfirmConocimientos');
  const inputNuevoConocimiento = document.getElementById('inputNuevoConocimiento');
  const knowledgeChipsContainer = document.getElementById('knowledgeChipsContainer');

  const modalConfirmarGuardar = document.getElementById('modalConfirmarGuardar');
  const btnCloseModalConfirmar = document.getElementById('btnCloseModalConfirmar');
  const btnSeguirEditando = document.getElementById('btnSeguirEditando');
  const btnConfirmarYGuardar = document.getElementById('btnConfirmarYGuardar');
  const modalSumPeriodo = document.getElementById('modalSumPeriodo');
  const modalSumHoras = document.getElementById('modalSumHoras');
  const modalSumDias = document.getElementById('modalSumDias');
  const modalSumCursos = document.getElementById('modalSumCursos');

  // Toast
  const dispToast = document.getElementById('dispToast');
  const dispToastText = document.getElementById('dispToastText');

  // Paso 2 Filtros & Cursos
  const courseSearchInput = document.getElementById('courseSearchInput');
  const dispLevelFilters = document.getElementById('dispLevelFilters');
  const levelFilterPills = document.querySelectorAll('.disp-filter-pill');

  // Paso 3 Éxito
  const btnEditarDisponibilidad = document.getElementById('btnEditarDisponibilidad');
  const successMetricHours = document.getElementById('successMetricHours');
  const successMetricDays = document.getElementById('successMetricDays');
  const successMetricCourses = document.getElementById('successMetricCourses');
  const successRegisteredCoursesChips = document.getElementById('successRegisteredCoursesChips');
  const successMetaPeriod = document.getElementById('successMetaPeriod');

  // ==========================================================================
  // 5. RENDERIZADO DE LA MATRIZ DE HORARIO (DESDE 7:00 AM HASTA 11:00 PM)
  // ==========================================================================
  let isMouseDown = false;
  let dragMode = true; // true para marcar, false para desmarcar durante el arrastre

  function renderScheduleTable() {
    scheduleTableBody.innerHTML = '';
    let currentShift = null;

    TIME_SLOTS.forEach((slot, index) => {
      // Cabecera separadora de Turno
      if (slot.shift !== currentShift) {
        currentShift = slot.shift;
        const shiftRow = document.createElement('tr');
        shiftRow.className = 'shift-divider-row';
        const shiftTitle = currentShift === 'mañana' ? 'Turno Mañana' : 'Turno tarde / noche';
        shiftRow.innerHTML = `<td colspan="8">${shiftTitle}</td>`;
        scheduleTableBody.appendChild(shiftRow);
      }

      // Fila de celda horaria
      const tr = document.createElement('tr');

      // Columna Hora
      const tdLabel = document.createElement('td');
      tdLabel.className = 'time-slot-label';
      tdLabel.textContent = slot.label;
      tr.appendChild(tdLabel);

      // Columnas por Día
      DAYS.forEach(day => {
        const td = document.createElement('td');
        td.className = 'schedule-cell';
        td.dataset.day = day;
        td.dataset.slotIndex = index;
        td.innerHTML = `
          <div class="schedule-cell-check" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
        `;

        // Eventos Drag-to-select y Click
        td.addEventListener('mousedown', (e) => {
          e.preventDefault();
          isMouseDown = true;
          const slotKey = `${day}_${index}`;
          dragMode = !state.selectedSlots.has(slotKey);
          toggleSlot(day, index, dragMode);
        });

        td.addEventListener('mouseenter', () => {
          if (isMouseDown) {
            toggleSlot(day, index, dragMode);
          }
        });

        tr.appendChild(td);
      });

      scheduleTableBody.appendChild(tr);
    });
  }

  document.addEventListener('mouseup', () => {
    isMouseDown = false;
  });

  // Alternar una celda específica
  function toggleSlot(day, slotIndex, forceState = null) {
    const slotKey = `${day}_${slotIndex}`;
    const shouldSelect = forceState !== null ? forceState : !state.selectedSlots.has(slotKey);

    if (shouldSelect) {
      state.selectedSlots.add(slotKey);
    } else {
      state.selectedSlots.delete(slotKey);
    }

    const cell = document.querySelector(`.schedule-cell[data-day="${day}"][data-slot-index="${slotIndex}"]`);
    if (cell) {
      cell.classList.toggle('selected', shouldSelect);
    }

    setUnsavedChanges(true);
    updateCalculations();
  }

  // Clic en la cabecera de un día para marcarlo/desmarcarlo por completo
  document.querySelectorAll('.col-day').forEach(th => {
    th.addEventListener('click', () => {
      const day = th.dataset.day;
      if (!day) return;

      // Verificar cuántos slots están marcados actualmente en ese día
      let count = 0;
      TIME_SLOTS.forEach((_, idx) => {
        if (state.selectedSlots.has(`${day}_${idx}`)) count++;
      });

      // Si todos están marcados, desmarcar todos; si no, marcar todos
      const selectAll = count < TIME_SLOTS.length;

      TIME_SLOTS.forEach((_, idx) => {
        const key = `${day}_${idx}`;
        if (selectAll) {
          state.selectedSlots.add(key);
        } else {
          state.selectedSlots.delete(key);
        }
        const cell = document.querySelector(`.schedule-cell[data-day="${day}"][data-slot-index="${idx}"]`);
        if (cell) cell.classList.toggle('selected', selectAll);
      });

      setUnsavedChanges(true);
      updateCalculations();
    });
  });

  // ==========================================================================
  // 6. RENDERIZADO DE PROGRAMAS, CURSOS Y ACORDEONES (PASO 2)
  // ==========================================================================
  function renderAllPrograms() {
    const programsContainer = document.getElementById('programsContainer');
    if (!programsContainer) return;

    programsContainer.innerHTML = '';

    PROGRAMS_DATA.forEach(prog => {
      const accordion = document.createElement('div');
      accordion.className = 'disp-accordion active';
      accordion.dataset.programId = prog.id;
      accordion.dataset.level = prog.level;

      accordion.innerHTML = `
        <div class="disp-accordion-header" tabindex="0">
          <div class="disp-accordion-info">
            <div class="disp-accordion-title-row">
              <h3 class="disp-program-name">${prog.name} <span class="disp-program-tag">· ${prog.modality}</span></h3>
              <span class="disp-program-selected-tag" id="prog${prog.id}Badge" style="display: none;">0 elegidos</span>
            </div>
            <p class="disp-program-desc">${prog.courses.length} cursos disponibles para ti</p>
          </div>
          <svg class="disp-accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
        <div class="disp-accordion-body">
          <div class="disp-program-action-bar">
            <span class="disp-program-counter" id="prog${prog.id}Counter">0 de ${prog.courses.length}</span>
            <button type="button" class="btn-select-all" data-target-prog="${prog.id}">Seleccionar todos</button>
          </div>
          <div class="disp-courses-grid" id="coursesGridProg${prog.id}"></div>
        </div>
      `;

      // Event listener: Toggle Accordion
      const header = accordion.querySelector('.disp-accordion-header');
      header.addEventListener('click', () => {
        accordion.classList.toggle('active');
      });

      // Event listener: Seleccionar todos por programa
      const btnSelAll = accordion.querySelector('.btn-select-all');
      btnSelAll.addEventListener('click', (e) => {
        e.stopPropagation();
        const progCourses = prog.courses;
        const allSelected = progCourses.every(c => state.selectedCourses.has(c.id));

        progCourses.forEach(c => {
          if (allSelected) {
            state.selectedCourses.delete(c.id);
          } else {
            state.selectedCourses.add(c.id);
          }
        });

        setUnsavedChanges(true);
        updateCoursesUI();
        updateCalculations();
      });

      // Render cursos dentro del grid
      const grid = accordion.querySelector(`#coursesGridProg${prog.id}`);
      prog.courses.forEach(course => {
        const isChecked = state.selectedCourses.has(course.id);
        const card = document.createElement('div');
        card.className = `course-item-card ${isChecked ? 'checked' : ''}`;
        card.dataset.courseId = course.id;
        card.dataset.progId = prog.id;
        card.dataset.name = course.name.toLowerCase();
        card.dataset.code = course.code.toLowerCase();

        card.innerHTML = `
          <div class="disp-course-checkbox" role="checkbox" aria-checked="${isChecked}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <div class="disp-course-details">
            <span class="disp-course-title">${course.name}</span>
            <span class="disp-course-meta">${course.code} · ${course.area}</span>
          </div>
        `;

        card.addEventListener('click', () => {
          toggleCourse(course.id);
        });

        grid.appendChild(card);
      });

      programsContainer.appendChild(accordion);
    });

    updateCoursesUI();
  }

  function toggleCourse(courseId) {
    if (state.selectedCourses.has(courseId)) {
      state.selectedCourses.delete(courseId);
    } else {
      state.selectedCourses.add(courseId);
    }

    setUnsavedChanges(true);
    updateCoursesUI();
    updateCalculations();
  }

  function updateCoursesUI() {
    // Actualizar estados visuales de las tarjetas
    document.querySelectorAll('.course-item-card').forEach(card => {
      const cId = card.dataset.courseId;
      const checked = state.selectedCourses.has(cId);
      card.classList.toggle('checked', checked);
      const chkBox = card.querySelector('.disp-course-checkbox');
      if (chkBox) chkBox.setAttribute('aria-checked', checked);
    });

    // Actualizar contadores y badges por programa
    PROGRAMS_DATA.forEach(prog => {
      const progCourses = prog.courses;
      let selectedInProg = 0;
      progCourses.forEach(c => {
        if (state.selectedCourses.has(c.id)) selectedInProg++;
      });

      const badge = document.getElementById(`prog${prog.id}Badge`);
      const counter = document.getElementById(`prog${prog.id}Counter`);

      if (counter) counter.textContent = `${selectedInProg} de ${progCourses.length}`;

      if (badge) {
        if (selectedInProg > 0) {
          badge.style.display = 'inline-block';
          badge.textContent = `${selectedInProg} elegidos`;
        } else {
          badge.style.display = 'none';
        }
      }

      // Actualizar texto del botón "Seleccionar todos"
      const btnSelAll = document.querySelector(`.btn-select-all[data-target-prog="${prog.id}"]`);
      if (btnSelAll) {
        btnSelAll.textContent = selectedInProg === progCourses.length ? 'Deseleccionar todos' : 'Seleccionar todos';
      }
    });

    // Aplicar filtros activos (buscador y nivel académico)
    filterCoursesDOM();
  }

  // Filtrado de cursos por nivel académico (Pregrado, Posgrado, Segundas Especialidades) y texto
  function filterCoursesDOM() {
    const query = state.searchTerm.trim().toLowerCase();
    const activeLevel = state.activeLevelFilter;

    document.querySelectorAll('.disp-accordion').forEach(accordion => {
      const progLevel = accordion.dataset.level;
      const progId = parseInt(accordion.dataset.programId, 10);
      const prog = PROGRAMS_DATA.find(p => p.id === progId);
      if (!prog) return;

      const matchesLevel = (activeLevel === 'all' || progLevel === activeLevel);

      if (!matchesLevel) {
        accordion.style.display = 'none';
        return;
      }

      let hasVisibleCourse = false;
      accordion.querySelectorAll('.course-item-card').forEach(card => {
        const cName = card.dataset.name;
        const cCode = card.dataset.code;
        const matchesQuery = !query || cName.includes(query) || cCode.includes(query);

        if (matchesQuery) {
          card.style.display = 'flex';
          hasVisibleCourse = true;
        } else {
          card.style.display = 'none';
        }
      });

      accordion.style.display = (!query || hasVisibleCourse) ? 'block' : 'none';
    });
  }

  // Event Listeners: Filtros de Nivel (Pregrado, Posgrado, Segundas Especialidades)
  if (levelFilterPills && levelFilterPills.length > 0) {
    levelFilterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const targetLevel = pill.dataset.level;
        state.activeLevelFilter = targetLevel;
        levelFilterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        filterCoursesDOM();
      });
    });
  }

  // Buscador de cursos
  if (courseSearchInput) {
    courseSearchInput.addEventListener('input', (e) => {
      state.searchTerm = e.target.value;
      filterCoursesDOM();
    });
  }

  // ==========================================================================
  // 7. CÁLCULOS DINÁMICOS Y ACTUALIZACIÓN GLOBAL DE MÉTRICAS
  // ==========================================================================
  function updateCalculations() {
    // Conteo por días y total de slots
    const dayCounts = {
      lunes: 0,
      martes: 0,
      miercoles: 0,
      jueves: 0,
      viernes: 0,
      sabado: 0,
      domingo: 0
    };

    let totalSlots = 0;
    state.selectedSlots.forEach(key => {
      const [day] = key.split('_');
      if (dayCounts[day] !== undefined) {
        dayCounts[day]++;
        totalSlots++;
      }
    });

    // Actualizar badges por columna de día
    let activeDaysCount = 0;
    DAYS.forEach(day => {
      const badge = document.getElementById(`badge-${day}`);
      const count = dayCounts[day];
      if (badge) {
        badge.textContent = count;
        badge.classList.toggle('visible', count > 0);
      }
      if (count > 0) activeDaysCount++;
    });

    // Cada slot de 45 minutos equivale a 0.75 horas reloj (72 slots = 54h exactas como en la imagen)
    // O si es cálculo por horas pedagógicas enteras: 1 slot = 0.75h
    const calculatedHours = Math.round(totalSlots * 0.75);
    const totalCourses = state.selectedCourses.size;

    // Actualizar Stepper Cards
    if (counterCardHoras) counterCardHoras.textContent = `${calculatedHours}h`;
    if (counterCardCursos) counterCardCursos.textContent = `${totalCourses} elegidos`;

    // Actualizar Barra Flotante
    if (floatingBarHours) floatingBarHours.textContent = `${calculatedHours}h`;
    if (floatingBarSub) {
      floatingBarSub.textContent = `en ${activeDaysCount} días · ${totalCourses} cursos`;
    }
  }

  function setUnsavedChanges(val) {
    state.hasUnsavedChanges = val;
    if (unsavedBadge) {
      unsavedBadge.style.display = val ? 'inline-flex' : 'none';
    }
  }

  // ==========================================================================
  // 8. NAVEGACIÓN ENTRE PASOS (STEP 1, STEP 2, STEP 3 ÉXITO)
  // ==========================================================================
  function goToStep(stepNum) {
    state.currentStep = stepNum;

    // Control de contenedores principales
    if (stepNum === 1) {
      step1Container.style.display = 'block';
      step2Container.style.display = 'none';
      step3Container.style.display = 'none';

      dispStepperSection.style.display = 'block';
      dispControlsBar.style.display = 'flex';
      dispFloatingBar.style.display = 'block';

      stepCardHoras.classList.add('active');
      stepCardHoras.classList.remove('completed');
      stepBadgeHoras.innerHTML = `<span class="disp-step-num">1</span>`;

      stepCardCursos.classList.remove('active', 'completed');
      stepBadgeCursos.innerHTML = `<span class="disp-step-num">2</span>`;

      barStep1Actions.style.display = 'flex';
      barStep2Actions.style.display = 'none';

    } else if (stepNum === 2) {
      step1Container.style.display = 'none';
      step2Container.style.display = 'block';
      step3Container.style.display = 'none';

      dispStepperSection.style.display = 'block';
      dispControlsBar.style.display = 'flex';
      dispFloatingBar.style.display = 'block';

      // Card 1 completada con check verde
      stepCardHoras.classList.remove('active');
      stepCardHoras.classList.add('completed');
      stepBadgeHoras.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      `;

      // Card 2 activa
      stepCardCursos.classList.add('active');
      stepCardCursos.classList.remove('completed');
      stepBadgeCursos.innerHTML = `<span class="disp-step-num">2</span>`;

      barStep1Actions.style.display = 'none';
      barStep2Actions.style.display = 'flex';

    } else if (stepNum === 3) {
      // Pantalla de éxito completa (Imagen 5)
      step1Container.style.display = 'none';
      step2Container.style.display = 'none';
      step3Container.style.display = 'block';

      dispStepperSection.style.display = 'none';
      dispControlsBar.style.display = 'none';
      dispFloatingBar.style.display = 'none';

      populateSuccessScreen();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Clic en los stepper cards
  stepCardHoras.addEventListener('click', () => {
    goToStep(1);
  });

  stepCardCursos.addEventListener('click', () => {
    goToStep(2);
  });

  // Botones de la barra flotante
  btnContinuarStep2.addEventListener('click', () => {
    goToStep(2);
  });

  btnAtrasStep1.addEventListener('click', () => {
    goToStep(1);
  });

  // Custom Period Dropdown
  if (customPeriodTrigger && customPeriodContainer) {
    customPeriodTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (customCampusContainer) customCampusContainer.classList.remove('open');
      const isOpen = customPeriodContainer.classList.contains('open');
      customPeriodContainer.classList.toggle('open');
      customPeriodTrigger.setAttribute('aria-expanded', !isOpen);
    });

    customPeriodItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = item.getAttribute('data-value');
        const textSpan = item.querySelector('span');
        const text = textSpan ? textSpan.textContent.trim() : item.textContent.trim();

        customPeriodItems.forEach(i => {
          i.classList.remove('selected');
          i.setAttribute('aria-selected', 'false');
        });
        item.classList.add('selected');
        item.setAttribute('aria-selected', 'true');

        if (customPeriodLabel) customPeriodLabel.textContent = text;
        if (periodSelect) periodSelect.value = val;
        state.selectedPeriod = val;

        customPeriodContainer.classList.remove('open');
        customPeriodTrigger.setAttribute('aria-expanded', 'false');

        showToast(`Periodo cambiado a ${text}`);
      });
    });

    // Cerrar al hacer clic fuera
    document.addEventListener('click', (e) => {
      if (customPeriodContainer && !customPeriodContainer.contains(e.target)) {
        customPeriodContainer.classList.remove('open');
        customPeriodTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && customPeriodContainer.classList.contains('open')) {
        customPeriodContainer.classList.remove('open');
        customPeriodTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Custom Sede / Campus Dropdown
  if (customCampusTrigger && customCampusContainer) {
    customCampusTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (customPeriodContainer) customPeriodContainer.classList.remove('open');
      const isOpen = customCampusContainer.classList.contains('open');
      customCampusContainer.classList.toggle('open');
      customCampusTrigger.setAttribute('aria-expanded', !isOpen);
    });

    customCampusItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = item.getAttribute('data-value');
        const textSpan = item.querySelector('span');
        const text = textSpan ? textSpan.textContent.trim() : item.textContent.trim();

        customCampusItems.forEach(i => {
          i.classList.remove('selected');
          i.setAttribute('aria-selected', 'false');
        });
        item.classList.add('selected');
        item.setAttribute('aria-selected', 'true');

        if (customCampusLabel) customCampusLabel.textContent = text;
        if (campusSelect) campusSelect.value = val;
        state.selectedCampus = val;

        customCampusContainer.classList.remove('open');
        customCampusTrigger.setAttribute('aria-expanded', 'false');

        showToast(`Sede cambiada a ${text}`);
      });
    });

    // Cerrar al hacer clic fuera
    document.addEventListener('click', (e) => {
      if (customCampusContainer && !customCampusContainer.contains(e.target)) {
        customCampusContainer.classList.remove('open');
        customCampusTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && customCampusContainer.classList.contains('open')) {
        customCampusContainer.classList.remove('open');
        customCampusTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Botón Restablecer Horas -> Abre Modal Personalizado
  btnRestablecerHoras.addEventListener('click', () => {
    if (state.selectedSlots.size === 0) {
      showToast('No hay horas marcadas para restablecer');
      return;
    }
    openModal(modalConfirmarRestablecer);
  });

  if (btnCloseModalRestablecer) {
    btnCloseModalRestablecer.addEventListener('click', () => closeModal(modalConfirmarRestablecer));
  }
  if (btnCancelRestablecer) {
    btnCancelRestablecer.addEventListener('click', () => closeModal(modalConfirmarRestablecer));
  }
  if (btnConfirmRestablecer) {
    btnConfirmRestablecer.addEventListener('click', () => {
      state.selectedSlots.clear();
      document.querySelectorAll('.schedule-cell').forEach(cell => {
        cell.classList.remove('selected');
      });
      setUnsavedChanges(true);
      updateCalculations();
      closeModal(modalConfirmarRestablecer);
      showToast('Horario restablecido correctamente');
    });
  }

  // Botón Guardar disponibilidad -> Abre Modal Confirmar
  btnGuardarDisponibilidad.addEventListener('click', () => {
    openConfirmarModal();
  });

  // ==========================================================================
  // 9. MODALES: CONTROL Y ACCIONES
  // ==========================================================================
  function openModal(modalEl) {
    if (modalEl) {
      modalEl.classList.add('active');
      modalEl.setAttribute('aria-hidden', 'false');
    }
  }

  function closeModal(modalEl) {
    if (modalEl) {
      modalEl.classList.remove('active');
      modalEl.setAttribute('aria-hidden', 'true');
    }
  }

  // Cerrar cualquier modal al hacer clic en el backdrop overlay
  document.querySelectorAll('.disp-modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // --- Modal Clonar Horas ---
  btnClonarHoras.addEventListener('click', () => openModal(modalClonarHoras));
  btnCloseModalClonar.addEventListener('click', () => closeModal(modalClonarHoras));
  btnCancelClonar.addEventListener('click', () => closeModal(modalClonarHoras));

  btnConfirmClonar.addEventListener('click', () => {
    // Clonar preset representativo que coincide exactamente con los 54h de la maqueta referencial
    // (Lunes 6 slots mañana, Martes a Viernes 15 slots mañana+tarde, Sábado 6 slots mañana)
    state.selectedSlots.clear();

    // Lunes (6 slots)
    [3, 4, 5, 6, 7, 8].forEach(slotIdx => state.selectedSlots.add(`lunes_${slotIdx}`));

    // Martes a Viernes (15 slots cada día)
    ['martes', 'miercoles', 'jueves', 'viernes'].forEach(day => {
      [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].forEach(slotIdx => {
        state.selectedSlots.add(`${day}_${slotIdx}`);
      });
    });

    // Sábado (6 slots)
    [3, 4, 5, 6, 7, 8].forEach(slotIdx => state.selectedSlots.add(`sabado_${slotIdx}`));

    // Actualizar celdas en el DOM
    document.querySelectorAll('.schedule-cell').forEach(cell => {
      const d = cell.dataset.day;
      const s = cell.dataset.slotIndex;
      cell.classList.toggle('selected', state.selectedSlots.has(`${d}_${s}`));
    });

    closeModal(modalClonarHoras);
    setUnsavedChanges(true);
    updateCalculations();
    showToast('Horas clonadas y aplicadas con éxito (54 horas)');
  });

  // --- Modal Conocimientos ---
  btnFaltaConocimiento.addEventListener('click', () => {
    if (inputNuevoConocimiento) inputNuevoConocimiento.value = '';
    openModal(modalConocimientos);
  });
  btnCloseModalConocimientos.addEventListener('click', () => closeModal(modalConocimientos));
  btnCancelConocimientos.addEventListener('click', () => closeModal(modalConocimientos));

  // Chips sugeridos en el modal
  document.querySelectorAll('.btn-sug-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      if (inputNuevoConocimiento) {
        inputNuevoConocimiento.value = btn.dataset.know;
      }
    });
  });

  btnConfirmConocimientos.addEventListener('click', () => {
    const val = inputNuevoConocimiento ? inputNuevoConocimiento.value.trim() : '';
    if (!val) {
      showToast('Por favor, ingresa o selecciona un conocimiento.');
      return;
    }

    if (!state.knowledgeAreas.includes(val)) {
      state.knowledgeAreas.push(val);
      renderKnowledgeChips();
      showToast(`Conocimiento "${val}" registrado correctamente`);
    }

    closeModal(modalConocimientos);
  });

  function renderKnowledgeChips() {
    if (!knowledgeChipsContainer) return;
    knowledgeChipsContainer.innerHTML = '';
    state.knowledgeAreas.forEach(area => {
      const chip = document.createElement('span');
      chip.className = 'knowledge-chip';
      chip.textContent = area;
      knowledgeChipsContainer.appendChild(chip);
    });

    const sub = document.getElementById('knowledgeSubtitle');
    if (sub) {
      sub.textContent = 'Cursos validados y disponibles según tus áreas de conocimiento registradas.';
    }
  }

  // --- Modal Confirmar Disponibilidad (Resumen Súper Simple) ---
  function openConfirmarModal() {
    const curPeriod = periodSelect ? periodSelect.value : '2026-2';
    const totalSlots = state.selectedSlots.size;
    const hours = Math.round(totalSlots * 0.75);

    let activeDays = 0;
    DAYS.forEach(day => {
      let hasSlot = false;
      TIME_SLOTS.forEach((_, idx) => {
        if (state.selectedSlots.has(`${day}_${idx}`)) hasSlot = true;
      });
      if (hasSlot) activeDays++;
    });

    if (modalSumPeriodo) modalSumPeriodo.textContent = curPeriod;
    if (modalSumHoras) modalSumHoras.textContent = `${hours}h`;
    if (modalSumDias) modalSumDias.textContent = `en ${activeDays} días`;
    if (modalSumCursos) modalSumCursos.textContent = state.selectedCourses.size;

    openModal(modalConfirmarGuardar);
  }

  btnCloseModalConfirmar.addEventListener('click', () => closeModal(modalConfirmarGuardar));
  btnSeguirEditando.addEventListener('click', () => closeModal(modalConfirmarGuardar));

  btnConfirmarYGuardar.addEventListener('click', () => {
    closeModal(modalConfirmarGuardar);
    setUnsavedChanges(false);
    showToast('¡Disponibilidad guardada correctamente!');
    goToStep(3); // Avanza a la pantalla de éxito
  });

  // --- Paso 3: Rellenar Pantalla de Éxito ---
  function populateSuccessScreen() {
    const curPeriod = periodSelect ? periodSelect.value : '2026-2';
    const totalSlots = state.selectedSlots.size;
    const hours = Math.round(totalSlots * 0.75);

    if (successMetaPeriod) {
      successMetaPeriod.textContent = `PERIODO ${curPeriod} · REGISTRO COMPLETO`;
    }

    if (successMetricHours) {
      successMetricHours.textContent = `${hours}h`;
    }

    if (successMetricCourses) {
      successMetricCourses.textContent = state.selectedCourses.size;
    }

    // Resumen de días con cantidad de horas: "Lun (6), Mar (15)..."
    const dayParts = [];
    DAYS.forEach(day => {
      let count = 0;
      TIME_SLOTS.forEach((_, idx) => {
        if (state.selectedSlots.has(`${day}_${idx}`)) count++;
      });
      if (count > 0) {
        dayParts.push(`${DAY_SHORT[day]} (${count})`);
      }
    });

    if (successMetricDays) {
      successMetricDays.textContent = dayParts.length > 0 ? dayParts.join(', ') : 'Ningún día marcado';
    }

    // Listado de chips de cursos registrados
    if (successRegisteredCoursesChips) {
      successRegisteredCoursesChips.innerHTML = '';
      const chosenCourses = [];

      PROGRAMS_DATA.forEach(p => {
        p.courses.forEach(c => {
          if (state.selectedCourses.has(c.id)) {
            // Evitar duplicados por nombre si aparece en varios programas
            if (!chosenCourses.some(item => item.name === c.name)) {
              chosenCourses.push(c);
            }
          }
        });
      });

      if (chosenCourses.length === 0) {
        successRegisteredCoursesChips.innerHTML = '<span style="color:#5B6E80;font-size:13px;">No seleccionaste cursos aún.</span>';
      } else {
        const visibleLimit = 8;
        const visibleCourses = chosenCourses.slice(0, visibleLimit);
        const remainder = chosenCourses.length - visibleLimit;

        visibleCourses.forEach(c => {
          const pill = document.createElement('span');
          pill.className = 'registered-course-pill';
          pill.textContent = c.name;
          successRegisteredCoursesChips.appendChild(pill);
        });

        if (remainder > 0) {
          const morePill = document.createElement('button');
          morePill.type = 'button';
          morePill.className = 'registered-more-pill';
          morePill.textContent = `+${remainder} más`;

          morePill.addEventListener('click', () => {
            morePill.remove();
            chosenCourses.slice(visibleLimit).forEach(c => {
              const pill = document.createElement('span');
              pill.className = 'registered-course-pill';
              pill.textContent = c.name;
              successRegisteredCoursesChips.appendChild(pill);
            });
          });

          successRegisteredCoursesChips.appendChild(morePill);
        }
      }
    }
  }

  // Botón "Editar disponibilidad" desde la pantalla de éxito
  if (btnEditarDisponibilidad) {
    btnEditarDisponibilidad.addEventListener('click', () => {
      goToStep(1);
    });
  }

  // ==========================================================================
  // 10. TOAST FLOTANTE DE NOTIFICACIÓN
  // ==========================================================================
  let toastTimer = null;
  function showToast(msg) {
    if (!dispToast || !dispToastText) return;
    dispToastText.textContent = msg;
    dispToast.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dispToast.classList.remove('show');
    }, 3500);
  }

  // ==========================================================================
  // 11. INICIALIZACIÓN POR DEFECTO CON DATOS DE LA MAQUETA
  // ==========================================================================
  renderScheduleTable();
  renderAllPrograms();

  // Precargar las horas y cursos de las imágenes de muestra para experiencia completa lista
  // Horas (54h en 6 días)
  [3, 4, 5, 6, 7, 8].forEach(slotIdx => state.selectedSlots.add(`lunes_${slotIdx}`));
  ['martes', 'miercoles', 'jueves', 'viernes'].forEach(day => {
    [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].forEach(slotIdx => {
      state.selectedSlots.add(`${day}_${slotIdx}`);
    });
  });
  [3, 4, 5, 6, 7, 8].forEach(slotIdx => state.selectedSlots.add(`sabado_${slotIdx}`));

  // Aplicar clases a celdas
  state.selectedSlots.forEach(key => {
    const [day, slotIdx] = key.split('_');
    const cell = document.querySelector(`.schedule-cell[data-day="${day}"][data-slot-index="${slotIdx}"]`);
    if (cell) cell.classList.add('selected');
  });

  // Cursos (14 cursos seleccionados como en imagen 4)
  ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c16', 'c17', 'c18', 'c26'].forEach(id => {
    state.selectedCourses.add(id);
  });

  updateCoursesUI();
  updateCalculations();
  setUnsavedChanges(false); // Inicialmente limpio sin avisos de cambios pendientes

});
