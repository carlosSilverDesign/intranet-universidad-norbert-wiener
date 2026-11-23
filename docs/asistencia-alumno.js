
document.addEventListener('DOMContentLoaded', () => {
  const table = document.querySelector('.attendance-table');
  const btnSaveAttendance = document.getElementById('btnRegistrarAsistencia');
  const btnSearchFilters = document.getElementById('btnBuscarFiltros');
  const btnExportExcel = document.getElementById('btnDescargarExcel');
  const toastNotification = document.getElementById('attendanceToast');
  const toastText = document.getElementById('attendanceToastText');

  // Total de sesiones programadas por defecto para el curso
  const TOTAL_PROGRAMADAS = 17;

  /**
   * RECALCULAR ESTADÍSTICAS POR FILA DE ALUMNO
   * Cuenta cuántas casillas tienen 'status-attended' (✓) y calcula el porcentaje.
   */
  function updateRowStats(row) {
    if (!row) return;

    const attendedCells = row.querySelectorAll('.cell-trigger.status-attended');
    const count = attendedCells.length;

    const progCell = row.querySelector('.td-prog');
    let programmed = TOTAL_PROGRAMADAS;
    if (progCell && !isNaN(parseInt(progCell.textContent.trim(), 10))) {
      programmed = parseInt(progCell.textContent.trim(), 10);
    }

    const percentage = programmed > 0 ? Math.round((count / programmed) * 100) : 0;

    const countElem = row.querySelector('.td-asist-count');
    const pctElem = row.querySelector('.td-asist-pct');

    if (countElem) {
      countElem.textContent = count;
    }
    if (pctElem) {
      pctElem.textContent = `${percentage}%`;
    }
  }

  /**
   * DESKTOP DRAG-TO-SCROLL (DESPLAZAMIENTO HORIZONTAL CON CLIC SOSTENIDO)
   * Permite arrastrar libremente la tabla en Desktop manteniendo clic sostenido,
   * sin interferir en mobile ni en los clics estándar de marcación.
   */
  const scrollContainer = document.querySelector('.attendance-table-scroll-container');
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let hasDragged = false;

  if (scrollContainer) {
    scrollContainer.addEventListener('mousedown', (e) => {
      // Solo actuar con botón principal del mouse (izquierdo)
      if (e.button !== 0) return;

      isDown = true;
      hasDragged = false;
      startX = e.pageX - scrollContainer.offsetLeft;
      scrollLeft = scrollContainer.scrollLeft;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDown) return;

      const x = e.pageX - scrollContainer.offsetLeft;
      const walk = (x - startX) * 1.35; // Desplazamiento fluido y ergonómico

      if (Math.abs(x - startX) > 4) {
        hasDragged = true;
        scrollContainer.classList.add('is-dragging');
        e.preventDefault();
        scrollContainer.scrollLeft = scrollLeft - walk;
      }
    });

    window.addEventListener('mouseup', () => {
      if (isDown) {
        isDown = false;
        scrollContainer.classList.remove('is-dragging');
        // Breve retardo para evitar que el evento 'click' active la casilla si se estaba arrastrando
        setTimeout(() => {
          hasDragged = false;
        }, 60);
      }
    });
  }

  /**
   * INTERACTIVIDAD DE MARCACIÓN EN CASILLAS
   * Clic:
   * - Vacío (status-empty) -> Asistió (✓)
   * - Asistió (status-attended) -> Faltó (F)
   * - Faltó (status-absent) -> Asistió (✓)
   * Clic derecho o Alt/Shift + Clic:
   * - Limpiar casilla y devolver a Vacío (status-empty)
   */
  if (table) {
    table.addEventListener('click', (e) => {
      // Si se estaba arrastrando la tabla con clic sostenido, omitir la acción de marcación
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      const cellBtn = e.target.closest('.cell-trigger');
      if (!cellBtn) return;

      // Si es una casilla bloqueada (futura o sin clase programada), no hacer nada
      if (cellBtn.classList.contains('status-future')) return;

      const currentRow = cellBtn.closest('tr');

      // Si presionó shift o alt, limpiar la casilla
      if (e.shiftKey || e.altKey) {
        cellBtn.className = 'cell-trigger status-empty';
        cellBtn.textContent = '';
        cellBtn.setAttribute('title', 'Sin marcar (Clic para marcar Asistió)');
        cellBtn.setAttribute('aria-label', 'Sin marcar');
        updateRowStats(currentRow);
        return;
      }

      // Ciclo de marcación principal
      if (cellBtn.classList.contains('status-empty')) {
        // De vacío a Asistió
        cellBtn.className = 'cell-trigger status-attended';
        cellBtn.textContent = '✓';
        cellBtn.setAttribute('title', 'Asistió (Clic para marcar Falta)');
        cellBtn.setAttribute('aria-label', 'Asistió');
      } else if (cellBtn.classList.contains('status-attended')) {
        // De Asistió a Falta
        cellBtn.className = 'cell-trigger status-absent';
        cellBtn.textContent = 'F';
        cellBtn.setAttribute('title', 'Faltó (Clic para marcar Asistió)');
        cellBtn.setAttribute('aria-label', 'Faltó');
      } else if (cellBtn.classList.contains('status-absent')) {
        // De Falta a Asistió
        cellBtn.className = 'cell-trigger status-attended';
        cellBtn.textContent = '✓';
        cellBtn.setAttribute('title', 'Asistió (Clic para marcar Falta)');
        cellBtn.setAttribute('aria-label', 'Asistió');
      }

      // Recalcular estadísticas del alumno en tiempo real
      updateRowStats(currentRow);
    });

    // Permitir clic derecho para limpiar casilla a vacío
    table.addEventListener('contextmenu', (e) => {
      const cellBtn = e.target.closest('.cell-trigger');
      if (!cellBtn || cellBtn.classList.contains('status-future')) return;

      e.preventDefault();
      cellBtn.className = 'cell-trigger status-empty';
      cellBtn.textContent = '';
      cellBtn.setAttribute('title', 'Sin marcar');
      cellBtn.setAttribute('aria-label', 'Sin marcar');

      const currentRow = cellBtn.closest('tr');
      updateRowStats(currentRow);
    });
  }

  /**
   * NOTIFICACIÓN TOAST FLOTANTE
   */
  let toastTimer = null;
  function showToast(message, isError = false) {
    if (!toastNotification) return;

    if (toastText) {
      toastText.textContent = message;
    }

    if (isError) {
      toastNotification.style.backgroundColor = '#B91C1C';
    } else {
      toastNotification.style.backgroundColor = '#0F172A';
    }

    toastNotification.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 3800);
  }

  /**
   * BOTÓN "REGISTRAR ASISTENCIA ALUMNO"
   */
  if (btnSaveAttendance) {
    btnSaveAttendance.addEventListener('click', () => {
      const originalText = btnSaveAttendance.innerHTML;
      btnSaveAttendance.disabled = true;
      btnSaveAttendance.innerHTML = `
        <svg class="spinner-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 0.8s linear infinite;">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
          <path d="M12 2a10 10 0 0 1 10 10"></path>
        </svg>
        Guardando...
      `;

      setTimeout(() => {
        btnSaveAttendance.disabled = false;
        btnSaveAttendance.innerHTML = originalText;
        showToast('¡Asistencia registrada con éxito! Los datos fueron guardados correctamente en el sistema.');
      }, 700);
    });
  }

  /**
   * BOTÓN DE FILTRADO "BUSCAR"
   */
  if (btnSearchFilters) {
    btnSearchFilters.addEventListener('click', (e) => {
      e.preventDefault();
      const curso = document.getElementById('filtroCurso')?.value || '';
      const seccion = document.getElementById('filtroSeccion')?.value || '';
      const mes = document.getElementById('filtroMes')?.value || '';

      showToast(`Cargando lista de alumnos para: ${seccion} - ${mes}...`);
    });
  }

  /**
   * BOTÓN "DESCARGAR EXCEL"
   */
  if (btnExportExcel) {
    btnExportExcel.addEventListener('click', () => {
      showToast('Generando y descargando reporte de asistencia en formato Excel (.xlsx)...');
    });
  }

  /**
   * LÓGICA DINÁMICA DE FILTRADO PERIODO -> PERIODO MES
   * Mapea cada periodo académico a sus meses correspondientes (Semestre I: 03-07, Semestre II: 08-12)
   */
  function getMesesPorPeriodo(periodoVal) {
    const periodosMap = {
      '2027-1': ['202703', '202704', '202705', '202706', '202707'],
      '2027-2': ['202708', '202709', '202710', '202711', '202712'],
      '2026-2': ['202608', '202609', '202610', '202611', '202612'],
      '2026-1': ['202603', '202604', '202605', '202606', '202607'],
      '2025-2': ['202508', '202509', '202510', '202511', '202512'],
      '2025-1': ['202503', '202504', '202505', '202506', '202507']
    };

    if (periodosMap[periodoVal]) {
      return periodosMap[periodoVal];
    }

    // Regla de derivación dinámica para cualquier periodo YYYY-1, YYYY-2, YYYY-I, YYYY-II
    const match = String(periodoVal).match(/(\d{4})[-_]?([0-9IV]+)/i);
    if (match) {
      const year = match[1];
      const sem = match[2];
      if (sem === '1' || sem.toUpperCase() === 'I') {
        return [`${year}03`, `${year}04`, `${year}05`, `${year}06`, `${year}07`];
      } else if (sem === '2' || sem.toUpperCase() === 'II') {
        return [`${year}08`, `${year}09`, `${year}10`, `${year}11`, `${year}12`];
      } else if (sem === '0' || sem.toUpperCase() === 'O') {
        return [`${year}01`, `${year}02`];
      }
    }

    return ['202603', '202604', '202605', '202606', '202607'];
  }

  function actualizarPeriodoMes(periodoVal) {
    const selectPeriodoMes = document.getElementById('filtroPeriodoMes');
    if (!selectPeriodoMes) return;

    const meses = getMesesPorPeriodo(periodoVal);
    const prevVal = selectPeriodoMes.value;

    selectPeriodoMes.innerHTML = '';
    meses.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = m;
      selectPeriodoMes.appendChild(opt);
    });

    if (meses.includes(prevVal)) {
      selectPeriodoMes.value = prevVal;
    } else {
      selectPeriodoMes.selectedIndex = meses.length - 1; // Priorizar el mes más reciente del periodo
    }

    // Sincronizar el componente de select personalizado con las nuevas opciones
    syncCustomSelect(selectPeriodoMes);
  }

  /**
   * SISTEMA DE SELECTS PERSONALIZADOS Y MENÚS DESPLEGABLES (CUSTOM SELECTS)
   * Proporciona disparadores interactivos, menús estilizados, rotación de icono 180° y soporte accesible.
   */
  function initCustomSelects() {
    const wrappers = document.querySelectorAll('.filter-select-wrapper');

    wrappers.forEach(wrapper => {
      const select = wrapper.querySelector('select');
      if (!select) return;

      select.classList.add('custom-select-hidden');

      let trigger = wrapper.querySelector('.custom-select-trigger');
      let menu = wrapper.querySelector('.custom-select-menu');
      let icon = wrapper.querySelector('.filter-select-icon');

      if (!trigger) {
        trigger = document.createElement('div');
        trigger.className = 'custom-select-trigger';
        trigger.tabIndex = 0;
        trigger.setAttribute('role', 'combobox');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.setAttribute('aria-haspopup', 'listbox');

        const valSpan = document.createElement('span');
        valSpan.className = 'custom-select-value';
        trigger.appendChild(valSpan);

        if (icon) {
          wrapper.insertBefore(trigger, icon);
        } else {
          wrapper.appendChild(trigger);
        }

        // Alternar menú desplegable al hacer clic en el disparador
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          const isOpen = wrapper.classList.contains('is-open');
          closeAllCustomSelects();
          if (!isOpen) {
            checkDropupPosition(wrapper);
            wrapper.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });

        // Soporte de navegación accesible por teclado (Enter, Espacio, Flechas, Escape)
        trigger.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
            e.preventDefault();
            const isOpen = wrapper.classList.contains('is-open');
            if (!isOpen) {
              closeAllCustomSelects();
              checkDropupPosition(wrapper);
              wrapper.classList.add('is-open');
              trigger.setAttribute('aria-expanded', 'true');
            } else if (e.key === 'Enter' || e.key === ' ') {
              closeAllCustomSelects();
            }
          } else if (e.key === 'Escape') {
            closeAllCustomSelects();
          }
        });
      }

      if (!menu) {
        menu = document.createElement('div');
        menu.className = 'custom-select-menu';
        menu.setAttribute('role', 'listbox');
        wrapper.appendChild(menu);
      }

      syncCustomSelect(select);
    });
  }

  function checkDropupPosition(wrapper) {
    const rect = wrapper.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    if (spaceBelow < 230 && rect.top > 230) {
      wrapper.classList.add('dropup');
    } else {
      wrapper.classList.remove('dropup');
    }
  }

  function closeAllCustomSelects() {
    document.querySelectorAll('.filter-select-wrapper.is-open').forEach(w => {
      w.classList.remove('is-open');
      const trig = w.querySelector('.custom-select-trigger');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    });
  }

  function syncCustomSelect(selectEl) {
    if (!selectEl) return;
    const wrapper = selectEl.closest('.filter-select-wrapper');
    if (!wrapper) return;
    const trigger = wrapper.querySelector('.custom-select-trigger');
    const menu = wrapper.querySelector('.custom-select-menu');
    if (!trigger || !menu) return;

    const valSpan = trigger.querySelector('.custom-select-value');
    const selectedOption = selectEl.options[selectEl.selectedIndex] || selectEl.options[0];
    if (valSpan && selectedOption) {
      valSpan.textContent = selectedOption.textContent;
    }

    menu.innerHTML = '';
    Array.from(selectEl.options).forEach(opt => {
      const item = document.createElement('div');
      item.className = 'custom-select-option' + (opt.selected ? ' is-selected' : '');
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', opt.selected ? 'true' : 'false');
      item.setAttribute('data-value', opt.value);

      const textSpan = document.createElement('span');
      textSpan.textContent = opt.textContent;
      item.appendChild(textSpan);

      const checkSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      checkSvg.setAttribute('class', 'option-check-icon');
      checkSvg.setAttribute('viewBox', '0 0 24 24');
      checkSvg.setAttribute('fill', 'none');
      checkSvg.setAttribute('stroke', 'currentColor');
      checkSvg.setAttribute('stroke-width', '2.5');
      checkSvg.setAttribute('stroke-linecap', 'round');
      checkSvg.setAttribute('stroke-linejoin', 'round');
      checkSvg.innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>';
      item.appendChild(checkSvg);

      item.addEventListener('click', (e) => {
        e.stopPropagation();
        selectEl.value = opt.value;
        if (valSpan) {
          valSpan.textContent = opt.textContent;
        }

        menu.querySelectorAll('.custom-select-option').forEach(el => {
          el.classList.remove('is-selected');
          el.setAttribute('aria-selected', 'false');
        });
        item.classList.add('is-selected');
        item.setAttribute('aria-selected', 'true');

        closeAllCustomSelects();
        trigger.focus();

        selectEl.dispatchEvent(new Event('change', { bubbles: true }));
      });

      menu.appendChild(item);
    });
  }

  // Cerrar menús al hacer clic fuera o al redimensionar ventana
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.filter-select-wrapper')) {
      closeAllCustomSelects();
    }
  });

  window.addEventListener('resize', () => {
    closeAllCustomSelects();
  });

  // Inicializar selects personalizados
  initCustomSelects();

  // Escuchar cambios en Periodo para actualizar dinámicamente Periodo Mes
  const selectPeriodo = document.getElementById('filtroPeriodo');
  if (selectPeriodo) {
    selectPeriodo.addEventListener('change', (e) => {
      actualizarPeriodoMes(e.target.value);
    });
    // Inicialización del periodo activo
    actualizarPeriodoMes(selectPeriodo.value);
  }

  /**
   * ESTILO DINÁMICO PARA ANIMACIÓN DE CARGA DEL BOTÓN
   */
  const styleSpin = document.createElement('style');
  styleSpin.innerHTML = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
  document.head.appendChild(styleSpin);
});
