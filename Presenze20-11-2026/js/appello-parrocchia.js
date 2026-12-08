/**
 * ==========================================================================
 * REGISTRO PRESENZE ORATORIO - js/appello-parrocchia.js
 * Logica per l'Appello Oratorio in Stile Elettronico (1ª Elem - 3ª Media + Staff)
 * ==========================================================================
 */

let selectedOratorioClass = localStorage.getItem('oratorio_classe_selezionata') || 'tutti';
let oratorioSearchQuery = '';
let oratorioStatusFilter = 'all'; // 'all' | 'presenti' | 'assenti' | 'usciti'
let resocontoPeriodMode = 'annuale'; // 'annuale' | 'mensile'
let resocontoSelectedMonth = '';
let resocontoSearchQuery = '';

function setOratorioStatusFilter(filter) {
  if (filter === 'all') {
    oratorioStatusFilter = 'all';
  } else {
    oratorioStatusFilter = oratorioStatusFilter === filter ? 'all' : filter;
  }
  renderAppelloOratorio();
}

function updateOratorioStatusFilterButtons() {
  const map = {
    all: 'btnFilterOraAll',
    presenti: 'btnFilterOraPresenti',
    assenti: 'btnFilterOraAssenti',
    usciti: 'btnFilterOraUsciti',
  };
  Object.entries(map).forEach(([key, id]) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.classList.toggle('active', oratorioStatusFilter === key);
    }
  });
}

function renderOratorioDatePermissionBanner(currentDate) {
  let banner = document.getElementById('oratorioDatePermissionBanner');
  const tableEl = document.getElementById('registerOratorioTable');
  const container = tableEl ? tableEl.parentElement : document.querySelector('.main-container');
  if (!container) return;

  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'oratorioDatePermissionBanner';
    container.insertBefore(banner, tableEl || container.firstChild);
  }

  const isAnim = typeof isAnimatore === 'function' && isAnimatore();
  if (!isAnim || typeof canAnimatoreMarkAttendance !== 'function') {
    banner.style.display = 'none';
    return;
  }

  const perm = canAnimatoreMarkAttendance(currentDate, null);
  if (perm.allowed && perm.mode === 'all') {
    banner.style.display = 'none';
    return;
  }

  banner.style.display = 'flex';
  banner.style.alignItems = 'center';
  banner.style.gap = '10px';
  banner.style.padding = '12px 16px';
  banner.style.borderRadius = '12px';
  banner.style.marginBottom = '14px';
  banner.style.fontSize = '0.88rem';
  banner.style.fontWeight = '700';

  if (perm.mode === 'animatori_only') {
    banner.style.background = '#fef3c7';
    banner.style.border = '1px solid #fcd34d';
    banner.style.color = '#92400e';
    banner.innerHTML = '<i class="fa-solid fa-user-shield"></i> <span>Giornata riservata agli Animatori: oggi puoi segnare le presenze SOLO agli Animatori / Staff.</span>';
  } else {
    banner.style.background = '#fee2e2';
    banner.style.border = '1px solid #fecaca';
    banner.style.color = '#991b1b';
    banner.innerHTML = `<i class="fa-solid fa-lock"></i> <span>${escapeHtml(perm.reason || 'Giornata non abilitata per le presenze. Solo l\'Amministratore può abilitare questa data.')}</span>`;
  }
}

function isMobileAnimatoreLockedToAllClasses() {
  const isMob = typeof window.isMobileView === 'function' ? window.isMobileView() : window.innerWidth <= 768;
  const isAnim = typeof isAnimatore === 'function' && isAnimatore();
  return isMob && isAnim && selectedOratorioClass !== 'tutti';
}

// 1. RENDERING COMPLETO DELL'APPELLO ORATORIO
function renderAppelloOratorio() {
  const currentDate = getCurrentDate();
  const people = getPeople();
  const dayAttendance = getDayAttendance(currentDate);

  // Render Pillole Classi Oratorio
  renderOratorioClassPills(people);

  // Filtra per classe selezionata
  const classKids = people.filter((p) => {
    if (selectedOratorioClass === 'tutti') return true;
    return p.anno === selectedOratorioClass;
  }).sort((a, b) => (a.cognome || '').localeCompare(b.cognome || ''));

  // Aggiorna Titolo Scheda Browser
  const classLabel = selectedOratorioClass === 'tutti' ? 'Tutte le Classi' : (ANNO_LABELS[selectedOratorioClass] || selectedOratorioClass);
  updateBrowserTitle(`Appello ${classLabel} • Oratorio`);

  // Intestazioni Banner
  const titleEl = document.getElementById('oratorioAppelloTitle');
  const subtitleEl = document.getElementById('oratorioAppelloSubtitle');
  if (titleEl) titleEl.textContent = `Appello Oratorio • ${classLabel}`;
  if (subtitleEl) subtitleEl.textContent = `Anno Pastorale 2026/2027 • Appello del ${formatItalianDate(currentDate)}`;

  renderOratorioDatePermissionBanner(currentDate);

  // Statistiche
  const total = classKids.length;
  let countPresenti = 0;
  let countUsciti = 0;

  classKids.forEach((k) => {
    const att = dayAttendance[k.id];
    if (att && att.oratorio) {
      countPresenti++;
      if (att.uscito) countUsciti++;
    }
  });

  const countAssenti = Math.max(0, total - countPresenti);

  document.getElementById('countOraIscritti').textContent = total;
  document.getElementById('countOraPresenti').textContent = countPresenti;
  document.getElementById('countOraAssenti').textContent = countAssenti;
  document.getElementById('countOraUsciti').textContent = countUsciti;
  updateOratorioStatusFilterButtons();

  // Filtra per stato (Iscritti / In Cortile / Assenti / Usciti) e ricerca testuale
  const filtered = classKids.filter((k) => {
    const att = dayAttendance[k.id] || {};
    const isPresent = Boolean(att.oratorio);
    if (oratorioStatusFilter === 'presenti' && !isPresent) return false;
    if (oratorioStatusFilter === 'assenti' && isPresent) return false;
    if (oratorioStatusFilter === 'usciti' && !(isPresent && att.uscito)) return false;

    if (!oratorioSearchQuery.trim()) return true;
    const daily = parseDailyNoteAndExit(att.noteGiorno || '');
    const q = oratorioSearchQuery.toLowerCase().trim();
    return `${k.cognome} ${k.nome} ${k.allergie || ''} ${k.deleghe || ''} ${k.note || ''} ${daily.uscita} ${daily.note}`.toLowerCase().includes(q);
  });

  const tableBody = document.getElementById('registerOratorioTableBody');
  const emptyState = document.getElementById('oratorioEmptyState');
  const emptyStateText = document.getElementById('oratorioEmptyStateText');
  const tableEl = document.getElementById('registerOratorioTable');
  if (!tableBody) return;

  tableBody.innerHTML = '';

  if (filtered.length === 0) {
    if (emptyStateText) {
      if (oratorioStatusFilter === 'presenti') {
        emptyStateText.textContent = 'Nessun presente in cortile per questo gruppo';
      } else if (oratorioStatusFilter === 'assenti') {
        emptyStateText.textContent = 'Nessun assente per questo gruppo';
      } else if (oratorioStatusFilter === 'usciti') {
        emptyStateText.textContent = 'Nessun ragazzo uscito in famiglia per questo gruppo';
      } else {
        emptyStateText.textContent = 'Nessun iscritto trovato per questo gruppo';
      }
    }
    if (emptyState) emptyState.style.display = 'block';
    if (tableEl) tableEl.style.display = 'none';
    return;
  } else {
    if (emptyState) emptyState.style.display = 'none';
    if (tableEl) tableEl.style.display = 'table';
  }

  filtered.forEach((k, idx) => {
    const att = dayAttendance[k.id] || {
      catechismo: false,
      oratorio: false,
      messa: false,
      uscito: false,
      oraUscita: '',
      noteGiorno: '',
    };

    const daily = parseDailyNoteAndExit(att.noteGiorno || '');
    const isPresentInCortile = Boolean(att.oratorio);
    const initials = `${(k.nome || 'A').charAt(0)}${(k.cognome || 'B').charAt(0)}`.toUpperCase();
    const phones = getPersonPhones(k);
    const annoName = ANNO_LABELS[k.anno] || k.anno;

    const tr = document.createElement('tr');
    tr.className = isPresentInCortile ? 'row-presente' : 'row-assente';

    // Badge Telefoni Multipli
    let phonesHtml = '';
    if (phones.length > 0) {
      phonesHtml = phones
        .map(
          (p) => `
          <a
            href="tel:${escapeHtml(p.numero)}"
            class="btn-phone-pill"
            title="Chiama ${escapeHtml(p.etichetta)}"
          >
            <i class="fa-solid fa-phone"></i>
            <span>${escapeHtml(p.etichetta)}</span>
          </a>
        `
        )
        .join('');
    } else {
      phonesHtml = `<span style="color: #94a3b8; font-size: 0.75rem;">—</span>`;
    }

    // Badge Allergie sotto al nome
    const allergyHtml = k.allergie ? `
      <div style="margin-top: 4px;">
        <span style="background: #fee2e2; border: 1px solid #fecaca; color: #991b1b; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem; font-weight: 700; display: inline-flex; align-items: center; gap: 4px;">
          <i class="fa-solid fa-triangle-exclamation"></i> ${escapeHtml(k.allergie)}
        </span>
      </div>
    ` : '';

    // Contenuto colonna Note (Uscite/Deleghe annuali e giornaliere + Note annuali e giornaliere)
    const noteBadges = [];
    if (daily.uscita) {
      noteBadges.push(`
        <span class="note-badge-multiline" style="background: #ffedd5; border: 1px solid #fdba74; color: #9a3412; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem; font-weight: 700; display: inline-flex; align-items: center; gap: 4px;">
          <i class="fa-solid fa-clock"></i> Oggi: ${escapeHtml(daily.uscita)}
        </span>
      `);
    }
    if (k.deleghe) {
      noteBadges.push(`
        <span class="note-badge-multiline" style="background: #fef3c7; border: 1px solid #fcd34d; color: #92400e; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem; font-weight: 700; display: inline-flex; align-items: center; gap: 4px;">
          <i class="fa-solid fa-door-open"></i> ${escapeHtml(k.deleghe)}
        </span>
      `);
    }
    if (daily.note) {
      noteBadges.push(`
        <span class="note-badge-multiline" style="background: #e0e7ff; border: 1px solid #c7d2fe; color: #3730a3; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem; font-weight: 600;">
          Oggi: ${escapeHtml(daily.note)}
        </span>
      `);
    }
    if (k.note) {
      noteBadges.push(`
        <span class="note-badge-multiline" style="background: #f1f5f9; border: 1px solid #cbd5e1; color: #475569; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem;">
          ${escapeHtml(k.note)}
        </span>
      `);
    }

    const canMessa = typeof canToggleMessa === 'function' ? canToggleMessa() : true;
    const canUscita = typeof canToggleUscitaFamiglia === 'function' ? canToggleUscitaFamiglia() : true;
    const canFullEdit = typeof canEditPeopleInfo === 'function' ? canEditPeopleInfo() : true;
    const canNotes = typeof canEditNotes === 'function' ? canEditNotes() : true;
    const lockPaMobile = isMobileAnimatoreLockedToAllClasses();
    const datePerm = typeof canAnimatoreMarkAttendance === 'function'
      ? canAnimatoreMarkAttendance(currentDate, k)
      : { allowed: true };
    const lockPa = lockPaMobile || !datePerm.allowed;
    const lockPaReason = lockPaMobile
      ? 'Su telefono segna i presenti da Tutte le Classi'
      : (datePerm.reason || 'Giornata non abilitata');

    let uscitaCellHtml = '';
    if (isPresentInCortile) {
      if (att.uscito) {
        uscitaCellHtml = `
          <div style="display: flex; flex-direction: column; align-items: center; gap: 4px;">
            <strong style="color: #b91c1c; font-size: 0.8rem; display: flex; align-items: center; gap: 4px;">
              <i class="fa-solid fa-person-walking-arrow-right"></i>
              Uscito ore ${escapeHtml(att.oraUscita || '--:--')}
            </strong>
            ${canUscita ? `<button
              type="button"
              class="btn-toggle-uscita uscito"
              onclick="toggleUscitaGenitore('${k.id}')"
              style="font-size: 0.72rem; padding: 3px 8px;"
            >
              Annulla uscita
            </button>` : ''}
          </div>
        `;
      } else {
        uscitaCellHtml = `
          <div style="display: flex; flex-direction: column; align-items: center; gap: 4px;">
            <span style="color: #15803d; font-size: 0.8rem; font-weight: 700; display: flex; align-items: center; gap: 4px;">
              <i class="fa-solid fa-circle-check"></i>
              In Cortile
            </span>
            ${canUscita ? `<button
              type="button"
              class="btn-toggle-uscita"
              onclick="toggleUscitaGenitore('${k.id}')"
              style="font-size: 0.72rem; padding: 3px 8px;"
            >
              Segna uscita
            </button>` : ''}
          </div>
        `;
      }
    } else {
      uscitaCellHtml = `<span style="color: #94a3b8; font-size: 0.8rem; font-style: italic;">Non presente</span>`;
    }

    tr.innerHTML = `
      <!-- N° Progressivo -->
      <td class="col-num" style="font-weight: 800; color: #64748b;">
        ${idx + 1}
      </td>

      <!-- Ragazzo (Nome e Classe su due righe differenti) -->
      <td class="col-ragazzo">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div style="width: 34px; height: 34px; border-radius: 8px; background: ${isPresentInCortile ? '#dcfce7' : '#e0f2fe'}; color: ${isPresentInCortile ? '#15803d' : '#4338ca'}; font-weight: 800; font-size: 0.85rem; display: flex; align-items: center; justify-content: center; border: 1px solid ${isPresentInCortile ? '#86efac' : '#c7d2fe'}; flex-shrink: 0;">
            ${initials}
          </div>
          <div>
            <div style="font-size: 0.95rem; font-weight: 800; color: #0f172a; line-height: 1.2;">
              ${escapeHtml(k.cognome).toUpperCase()} ${escapeHtml(k.nome)}
            </div>
            <div style="font-size: 0.75rem; font-weight: 600; color: #64748b; margin-top: 2px;">
              ${escapeHtml(annoName)}
            </div>
            ${allergyHtml}
          </div>
        </div>
      </td>

      <!-- Appello Oratorio P / A -->
      <td class="col-appello">
        <div class="pa-group" ${lockPa ? `style="opacity: 0.5;" title="${escapeHtml(lockPaReason)}"` : ''}>
          <button
            type="button"
            class="btn-pa btn-p ${isPresentInCortile ? 'active' : ''}"
            title="${lockPa ? escapeHtml(lockPaReason) : 'Presente in Oratorio (P)'}"
            onclick="setStudentOratorioPresence('${k.id}', true)"
          >
            P
          </button>
          <button
            type="button"
            class="btn-pa btn-a ${!isPresentInCortile ? 'active' : ''}"
            title="${lockPa ? escapeHtml(lockPaReason) : 'Assente dall\'Oratorio (A)'}"
            onclick="setStudentOratorioPresence('${k.id}', false)"
          >
            A
          </button>
        </div>
      </td>

      <!-- Messa -->
      <td class="col-messa">
        <button
          type="button"
          class="btn-reg-toggle ${att.messa ? 'active-messa' : ''}"
          ${!canMessa ? 'disabled style="cursor: not-allowed; opacity: 0.75;" title="Non autorizzato"' : `onclick="toggleOratorioPresenceAttribute('${k.id}', 'messa')" title="Partecipazione alla S. Messa"`}
        >
          <i class="fa-solid fa-cross"></i>
          <span>${att.messa ? 'Sì' : 'No'}</span>
        </button>
      </td>

      <!-- Stato Uscita -->
      <td class="col-uscita">
        ${uscitaCellHtml}
      </td>

      <!-- Telefoni -->
      <td class="col-telefoni">
        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
          ${phonesHtml}
        </div>
      </td>

      <!-- Note & Uscite/Deleghe -->
      <td class="col-note">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px;">
          <div style="display: flex; flex-wrap: wrap; gap: 4px;">
            ${noteBadges.length > 0 ? noteBadges.join('') : '<span style="color: #94a3b8; font-size: 0.75rem;">—</span>'}
          </div>
          ${(canFullEdit || canNotes) ? `
          <button
            type="button"
            class="btn-icon-edit"
            title="${canFullEdit ? 'Modifica scheda iscritto' : 'Inserisci Uscite / Deleghe o Note'}"
            onclick="editPerson('${k.id}')"
          >
            <i class="fa-solid ${canFullEdit ? 'fa-pen-to-square' : 'fa-note-sticky'}"></i>
          </button>` : ''}
        </div>
      </td>
    `;

    tableBody.appendChild(tr);
  });
}

// 2. PILLOLE CLASSI ORATORIO (1ª Elem - 3ª Media + Staff)
function renderOratorioClassPills(people) {
  const container = document.getElementById('oratorioClassPillsContainer');
  if (!container) return;

  container.innerHTML = '';

  // Pillola "Tutte le Classi"
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = `ora-pill-btn ${selectedOratorioClass === 'tutti' ? 'active' : ''}`;
  allBtn.innerHTML = `
    <span>Tutte le Classi</span>
    <span class="ora-pill-count">${people.length}</span>
  `;
  allBtn.onclick = () => {
    selectedOratorioClass = 'tutti';
    localStorage.setItem('oratorio_classe_selezionata', 'tutti');
    renderAppelloOratorio();
  };
  container.appendChild(allBtn);

  // Pillole per ciascuna classe dell'oratorio
  ORATORIO_CLASSES.forEach((c) => {
    const count = people.filter((p) => p.anno === c.id).length;
    const isActive = selectedOratorioClass === c.id;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ora-pill-btn ${isActive ? 'active' : ''}`;
    btn.innerHTML = `
      <span>${c.label}</span>
      <span class="ora-pill-count">${count}</span>
    `;
    btn.onclick = () => {
      selectedOratorioClass = c.id;
      localStorage.setItem('oratorio_classe_selezionata', c.id);
      renderAppelloOratorio();
    };
    container.appendChild(btn);
  });

  // Popola anche il selettore classi nella barra laterale mobile
  const sidebarClasses = document.getElementById('mobileSidebarClasses');
  if (sidebarClasses) {
    sidebarClasses.innerHTML = `
      <div class="mobile-sidebar-classes-title">
        <i class="fa-solid fa-graduation-cap" style="color: #4f46e5;"></i>
        <span>Seleziona Classe</span>
      </div>
      <div class="mobile-sidebar-class-list" id="mobileSidebarClassList"></div>
    `;
    const listEl = sidebarClasses.querySelector('#mobileSidebarClassList');

    const makeSidebarBtn = (id, label, count) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mobile-sidebar-class-btn ${selectedOratorioClass === id ? 'active' : ''}`;
      btn.innerHTML = `
        <span>${label}</span>
        <span class="mobile-sidebar-class-count">${count}</span>
      `;
      btn.onclick = () => {
        selectedOratorioClass = id;
        localStorage.setItem('oratorio_classe_selezionata', id);
        if (typeof window.closeMobileSidebar === 'function') {
          window.closeMobileSidebar();
        }
        renderAppelloOratorio();
      };
      listEl.appendChild(btn);
    };

    makeSidebarBtn('tutti', 'Tutte le Classi', people.length);
    ORATORIO_CLASSES.forEach((c) => {
      const count = people.filter((p) => p.anno === c.id).length;
      makeSidebarBtn(c.id, c.label, count);
    });
  }

  // Aggiorna stato pulsante "Segna Tutti Presenti" su mobile per animatori
  const btnTuttiPresenti = document.getElementById('btnOraTuttiPresenti');
  if (btnTuttiPresenti) {
    const locked = isMobileAnimatoreLockedToAllClasses();
    btnTuttiPresenti.style.opacity = locked ? '0.55' : '1';
    btnTuttiPresenti.title = locked ? 'Su telefono segna i presenti solo da Tutte le Classi' : '';
  }
}

// 3. TOGGLE PRESENZA IN ORATORIO P / A
window.setStudentOratorioPresence = function (personId, isPresent) {
  if (isMobileAnimatoreLockedToAllClasses()) {
    showToast('Su telefono gli animatori possono inserire i presenti solo da "Tutte le Classi".');
    return;
  }
  const currentDate = getCurrentDate();
  const person = getPeople().find((p) => p.id === personId);
  if (typeof canAnimatoreMarkAttendance === 'function') {
    const perm = canAnimatoreMarkAttendance(currentDate, person);
    if (!perm.allowed) {
      showToast(perm.reason);
      return;
    }
  }
  const dayAtt = getDayAttendance(currentDate);
  const currentRecord = dayAtt[personId] || {
    catechismo: false,
    oratorio: false,
    messa: false,
    uscito: false,
    oraUscita: '',
  };

  const updatedRecord = {
    ...currentRecord,
    oratorio: isPresent,
  };

  if (!isPresent) {
    updatedRecord.uscito = false;
    updatedRecord.oraUscita = '';
  }

  savePersonAttendance(currentDate, personId, updatedRecord);
  renderAppelloOratorio();
};

// 4. TOGGLE MESSA
window.toggleOratorioPresenceAttribute = function (personId, attr) {
  const canToggleAttr = attr === 'messa'
    ? (typeof canToggleMessa !== 'function' || canToggleMessa())
    : (typeof canToggleExtraAttributes !== 'function' || canToggleExtraAttributes());
  if (!canToggleAttr) {
    showToast('Solo l\'amministratore può modificare questo campo.');
    return;
  }
  const currentDate = getCurrentDate();
  const person = getPeople().find((p) => p.id === personId);
  if (typeof canAnimatoreMarkAttendance === 'function') {
    const perm = canAnimatoreMarkAttendance(currentDate, person);
    if (!perm.allowed) {
      showToast(perm.reason);
      return;
    }
  }
  const dayAtt = getDayAttendance(currentDate);
  const currentRecord = dayAtt[personId] || {
    catechismo: false,
    oratorio: false,
    messa: false,
    uscito: false,
    oraUscita: '',
  };

  const updatedRecord = {
    ...currentRecord,
    [attr]: !currentRecord[attr],
  };

  savePersonAttendance(currentDate, personId, updatedRecord);
  renderAppelloOratorio();
};

// 5. TOGGLE USCITA GENITORE
window.toggleUscitaGenitore = function (personId) {
  if (typeof canToggleUscitaFamiglia === 'function' && !canToggleUscitaFamiglia()) {
    showToast('Non hai i permessi per segnare l\'uscita.');
    return;
  }
  const currentDate = getCurrentDate();
  const person = getPeople().find((p) => p.id === personId);
  if (typeof canAnimatoreMarkAttendance === 'function') {
    const perm = canAnimatoreMarkAttendance(currentDate, person);
    if (!perm.allowed) {
      showToast(perm.reason);
      return;
    }
  }
  const dayAtt = getDayAttendance(currentDate);
  const currentRecord = dayAtt[personId] || {
    catechismo: false,
    oratorio: false,
    messa: false,
    uscito: false,
    oraUscita: '',
  };

  const isOut = Boolean(currentRecord.uscito);
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');

  const updatedRecord = {
    ...currentRecord,
    uscito: !isOut,
    oraUscita: !isOut ? `${hh}:${mm}` : '',
  };

  savePersonAttendance(currentDate, personId, updatedRecord);
  renderAppelloOratorio();
};

// 6. AZIONI RAPIDE BATCH
function markAllVisiblePresentOratorio() {
  if (isMobileAnimatoreLockedToAllClasses()) {
    showToast('Su telefono gli animatori possono inserire i presenti solo da "Tutte le Classi".');
    return;
  }
  const currentDate = getCurrentDate();
  const people = getPeople();
  const dayAtt = getDayAttendance(currentDate);

  const visible = people.filter((p) => {
    if (selectedOratorioClass === 'tutti') return true;
    return p.anno === selectedOratorioClass;
  });

  const updates = [];
  let count = 0;

  if (typeof canAnimatoreMarkAttendance === 'function') {
    const dayPerm = canAnimatoreMarkAttendance(currentDate, null);
    if (!dayPerm.allowed) {
      showToast(dayPerm.reason);
      return;
    }
  }

  visible.forEach((p) => {
    if (typeof canAnimatoreMarkAttendance === 'function') {
      const pPerm = canAnimatoreMarkAttendance(currentDate, p);
      if (!pPerm.allowed) return;
    }
    const att = dayAtt[p.id] || { catechismo: false, oratorio: false, messa: false, uscito: false, oraUscita: '' };
    if (!att.oratorio) {
      updates.push({
        personId: p.id,
        record: { ...att, oratorio: true },
      });
      count++;
    }
  });

  if (count > 0) {
    batchSaveAttendance(currentDate, updates);
    renderAppelloOratorio();
    showToast(`${count} ragazzi segnati presenti in Oratorio!`);
  } else {
    showToast('Tutti i ragazzi selezionati sono già segnati presenti.');
  }
}

// 7. ESPORTA CSV
function exportOratorioCSV() {
  const currentDate = getCurrentDate();
  const people = getPeople();
  const dayAtt = getDayAttendance(currentDate);

  let csv = '\uFEFFData,Cognome,Nome,Ruolo,Classe,Presente in Cortile,Messa,Uscito,Ora Uscita,Telefoni,Allergie,Deleghe,Note\n';

  people.forEach((p) => {
    const att = dayAtt[p.id] || { catechismo: false, oratorio: false, messa: false, uscito: false, oraUscita: '', noteGiorno: '' };
    const daily = parseDailyNoteAndExit(att.noteGiorno || '');
    const phonesStr = getPersonPhones(p).map((t) => `${t.etichetta}: ${t.numero}`).join(' / ');
    const combinedDeleghe = [p.deleghe, daily.uscita ? `Oggi: ${daily.uscita}` : ''].filter(Boolean).join(' | ');
    const combinedNotes = [p.note, daily.note ? `Oggi: ${daily.note}` : ''].filter(Boolean).join(' | ');

    const row = [
      `"${currentDate}"`,
      `"${(p.cognome || '').replace(/"/g, '""')}"`,
      `"${(p.nome || '').replace(/"/g, '""')}"`,
      `"${p.ruolo}"`,
      `"${ANNO_LABELS[p.anno] || p.anno}"`,
      `"${att.oratorio ? 'Presente' : 'Assente'}"`,
      `"${att.messa ? 'Si' : 'No'}"`,
      `"${att.uscito ? 'Si' : 'No'}"`,
      `"${att.oraUscita || ''}"`,
      `"${phonesStr.replace(/"/g, '""')}"`,
      `"${(p.allergie || '').replace(/"/g, '""')}"`,
      `"${combinedDeleghe.replace(/"/g, '""')}"`,
      `"${combinedNotes.replace(/"/g, '""')}"`,
    ];
    csv += row.join(',') + '\n';
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `appello_oratorio_${currentDate}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('File CSV scaricato con successo!');
}

// 8. UTILITY DATA IN ITALIANO
function formatItalianDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  try {
    return d.toLocaleDateString('it-IT', options);
  } catch (e) {
    return dateStr;
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 9. RESOCONTO PRESENZE (Annuale / Mensile nelle date abilitate fino ad oggi)
function getOratorioAllowedDatesUpToToday(includeAnimatoriOnly = false) {
  const todayStr = typeof getTodayString === 'function' ? getTodayString() : new Date().toISOString().slice(0, 10);
  const extra = typeof getExtraAllowedDates === 'function'
    ? getExtraAllowedDates()
    : { oratorio: [], animatoriOnly: [], catechismo: [] };

  const dateSet = new Set();
  if (typeof ORATORIO_ALLOWED_DATES !== 'undefined' && ORATORIO_ALLOWED_DATES instanceof Set) {
    ORATORIO_ALLOWED_DATES.forEach((d) => dateSet.add(d));
  }
  (extra.oratorio || []).forEach((d) => dateSet.add(d));

  if (includeAnimatoriOnly) {
    if (typeof ANIMATORI_ONLY_ALLOWED_DATES !== 'undefined' && ANIMATORI_ONLY_ALLOWED_DATES instanceof Set) {
      ANIMATORI_ONLY_ALLOWED_DATES.forEach((d) => dateSet.add(d));
    }
    (extra.animatoriOnly || []).forEach((d) => dateSet.add(d));
  }

  return Array.from(dateSet)
    .filter((d) => d && d <= todayStr)
    .sort();
}

function getAvailableResocontoMonths(dates) {
  const months = new Set();
  dates.forEach((d) => {
    if (d && d.length >= 7) months.add(d.slice(0, 7));
  });
  return Array.from(months).sort();
}

function formatMonthLabel(ym) {
  if (!ym || ym.length < 7) return ym;
  const [y, m] = ym.split('-');
  const d = new Date(parseInt(y, 10), parseInt(m, 10) - 1, 1);
  try {
    const label = d.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
    return label.charAt(0).toUpperCase() + label.slice(1);
  } catch (e) {
    return ym;
  }
}

function formatShortDateDDMM(dateStr) {
  if (!dateStr || dateStr.length < 10) return dateStr;
  return `${dateStr.slice(8, 10)}/${dateStr.slice(5, 7)}`;
}

function computeResocontoData() {
  const todayStr = typeof getTodayString === 'function' ? getTodayString() : new Date().toISOString().slice(0, 10);
  const people = getPeople();
  const allAttendance = getAllAttendance();

  const classPeople = people
    .filter((p) => (selectedOratorioClass === 'tutti' ? true : p.anno === selectedOratorioClass))
    .sort((a, b) => (a.cognome || '').localeCompare(b.cognome || ''));

  let standardDates = getOratorioAllowedDatesUpToToday(false);
  let animatoriDates = getOratorioAllowedDatesUpToToday(true);

  if (resocontoPeriodMode === 'mensile' && resocontoSelectedMonth) {
    standardDates = standardDates.filter((d) => d.startsWith(resocontoSelectedMonth));
    animatoriDates = animatoriDates.filter((d) => d.startsWith(resocontoSelectedMonth));
  }

  const rows = classPeople.map((p) => {
    const isAnim = typeof isPersonAnimatore === 'function' && isPersonAnimatore(p);
    const applicableDates = isAnim ? animatoriDates : standardDates;
    let presenti = 0;
    const details = applicableDates.map((d) => {
      const isPres = Boolean(allAttendance[d] && allAttendance[d][p.id] && allAttendance[d][p.id].oratorio);
      if (isPres) presenti++;
      return { date: d, present: isPres };
    });
    const totalDates = applicableDates.length;
    const assenti = Math.max(0, totalDates - presenti);
    const perc = totalDates > 0 ? Math.round((presenti / totalDates) * 100) : 0;
    return {
      person: p,
      isAnim,
      presenti,
      assenti,
      totalDates,
      perc,
      details,
    };
  });

  return {
    todayStr,
    classPeople,
    standardDates,
    animatoriDates,
    rows,
  };
}

function populateResocontoMonthSelect() {
  const select = document.getElementById('resocontoMonthSelect');
  if (!select) return;
  const includeAnim = selectedOratorioClass === 'tutti' || selectedOratorioClass === 'animatore';
  const allDates = getOratorioAllowedDatesUpToToday(includeAnim);
  const months = getAvailableResocontoMonths(allDates);

  select.innerHTML = '';
  if (months.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'Nessun mese disponibile';
    select.appendChild(opt);
    resocontoSelectedMonth = '';
    return;
  }

  months.forEach((ym) => {
    const opt = document.createElement('option');
    opt.value = ym;
    opt.textContent = formatMonthLabel(ym);
    select.appendChild(opt);
  });

  if (!months.includes(resocontoSelectedMonth)) {
    resocontoSelectedMonth = months[months.length - 1];
  }
  select.value = resocontoSelectedMonth;
}

function renderResocontoModal() {
  const data = computeResocontoData();
  const classLabel = selectedOratorioClass === 'tutti'
    ? 'Tutte le Classi'
    : (ANNO_LABELS[selectedOratorioClass] || selectedOratorioClass);

  const titleEl = document.getElementById('resocontoModalTitle');
  const subtitleEl = document.getElementById('resocontoModalSubtitle');
  if (titleEl) {
    titleEl.innerHTML = `<i class="fa-solid fa-chart-column" style="color: #4f46e5;"></i> <span>Resoconto Presenze • ${escapeHtml(classLabel)}</span>`;
  }
  if (subtitleEl) {
    const periodDesc = resocontoPeriodMode === 'mensile' && resocontoSelectedMonth
      ? `Mese di ${formatMonthLabel(resocontoSelectedMonth)}`
      : 'Resoconto Annuale';
    subtitleEl.textContent = `${periodDesc} • Date abilitate fino al ${formatItalianDate(data.todayStr)}`;
  }

  const btnAnnuale = document.getElementById('btnResocontoAnnuale');
  const btnMensile = document.getElementById('btnResocontoMensile');
  const monthWrapper = document.getElementById('resocontoMonthWrapper');
  if (btnAnnuale) btnAnnuale.classList.toggle('active', resocontoPeriodMode === 'annuale');
  if (btnMensile) btnMensile.classList.toggle('active', resocontoPeriodMode === 'mensile');
  if (monthWrapper) monthWrapper.style.display = resocontoPeriodMode === 'mensile' ? 'flex' : 'none';

  // Filtro ricerca dentro il resoconto
  const q = resocontoSearchQuery.toLowerCase().trim();
  const filteredRows = data.rows.filter((r) => {
    if (!q) return true;
    const annoName = ANNO_LABELS[r.person.anno] || r.person.anno || '';
    return `${r.person.cognome} ${r.person.nome} ${annoName}`.toLowerCase().includes(q);
  });

  // Statistiche aggregate
  const totalPresenze = filteredRows.reduce((sum, r) => sum + r.presenti, 0);
  const totalAssenze = filteredRows.reduce((sum, r) => sum + r.assenti, 0);

  const elIscritti = document.getElementById('resocontoStatIscritti');
  const elGiornate = document.getElementById('resocontoStatGiornate');
  const elPresTot = document.getElementById('resocontoStatPresenzeTot');
  const elAssTot = document.getElementById('resocontoStatAssenzeTot');

  if (elIscritti) elIscritti.textContent = filteredRows.length;
  if (elGiornate) {
    if (selectedOratorioClass === 'animatore') {
      elGiornate.textContent = data.animatoriDates.length;
    } else if (selectedOratorioClass === 'tutti' && data.animatoriDates.length !== data.standardDates.length) {
      elGiornate.textContent = `${data.standardDates.length} (${data.animatoriDates.length} anim.)`;
    } else {
      elGiornate.textContent = data.standardDates.length;
    }
  }
  if (elPresTot) elPresTot.textContent = totalPresenze;
  if (elAssTot) elAssTot.textContent = totalAssenze;

  const tbody = document.getElementById('resocontoTableBody');
  const tableEl = document.getElementById('resocontoTable');
  const emptyEl = document.getElementById('resocontoEmptyState');
  const emptyTextEl = document.getElementById('resocontoEmptyText');
  if (!tbody) return;

  tbody.innerHTML = '';

  if (filteredRows.length === 0) {
    if (tableEl) tableEl.style.display = 'none';
    if (emptyEl) emptyEl.style.display = 'block';
    if (emptyTextEl) emptyTextEl.textContent = 'Nessun iscritto trovato per questa sezione.';
    return;
  }

  if (tableEl) tableEl.style.display = 'table';
  if (emptyEl) emptyEl.style.display = 'none';

  filteredRows.forEach((r, idx) => {
    const tr = document.createElement('tr');
    const annoName = ANNO_LABELS[r.person.anno] || r.person.anno;

    let percBg = '#fee2e2';
    let percColor = '#b91c1c';
    if (r.totalDates === 0) {
      percBg = '#f1f5f9';
      percColor = '#64748b';
    } else if (r.perc >= 75) {
      percBg = '#dcfce7';
      percColor = '#15803d';
    } else if (r.perc >= 50) {
      percBg = '#fef3c7';
      percColor = '#92400e';
    }

    const detailsHtml = r.details.length > 0
      ? `<div class="resoconto-date-badges">
          ${r.details.map((d) => `
            <span class="resoconto-date-pill ${d.present ? 'present' : 'absent'}" title="${formatItalianDate(d.date)}: ${d.present ? 'Presente' : 'Assente'}">
              ${formatShortDateDDMM(d.date)} ${d.present ? 'P' : 'A'}
            </span>
          `).join('')}
        </div>`
      : '<span style="font-size: 0.78rem; color: #94a3b8;">Nessuna giornata abilitata nel periodo</span>';

    tr.innerHTML = `
      <td style="font-weight: 700; color: #64748b; width: 40px;">${idx + 1}</td>
      <td>
        <div style="font-weight: 800; color: #0f172a;">${escapeHtml(r.person.cognome)} ${escapeHtml(r.person.nome)}</div>
        ${selectedOratorioClass === 'tutti' ? `<div style="font-size: 0.74rem; color: #64748b; font-weight: 600;">${escapeHtml(annoName)}</div>` : ''}
      </td>
      <td style="text-align: center; font-weight: 800; color: #15803d;">${r.presenti}</td>
      <td style="text-align: center; font-weight: 800; color: #b91c1c;">${r.assenti}</td>
      <td style="text-align: center;">
        <span class="resoconto-perc-badge" style="background: ${percBg}; color: ${percColor};">
          ${r.totalDates > 0 ? `${r.perc}%` : '-'}
        </span>
      </td>
      <td>${detailsHtml}</td>
    `;
    tbody.appendChild(tr);
  });
}

function openResocontoModal() {
  const modal = document.getElementById('resocontoModal');
  if (!modal) return;
  populateResocontoMonthSelect();
  renderResocontoModal();
  modal.classList.add('open');
  if (typeof triggerAutoSyncNow === 'function') {
    triggerAutoSyncNow(null, { fullSync: true });
  }
}

function closeResocontoModal() {
  const modal = document.getElementById('resocontoModal');
  if (modal) modal.classList.remove('open');
}

function exportResocontoCSV() {
  const data = computeResocontoData();
  const classSlug = selectedOratorioClass === 'tutti' ? 'tutte_le_classi' : selectedOratorioClass;
  const periodSlug = resocontoPeriodMode === 'mensile' && resocontoSelectedMonth
    ? `mensile_${resocontoSelectedMonth}`
    : 'annuale';

  let csv = '\uFEFFCognome,Nome,Classe,Periodo,Presenze,Assenze,Giornate Abilitate,Percentuale,Dettaglio Date\n';

  data.rows.forEach((r) => {
    const annoName = ANNO_LABELS[r.person.anno] || r.person.anno;
    const periodLabel = resocontoPeriodMode === 'mensile' && resocontoSelectedMonth
      ? formatMonthLabel(resocontoSelectedMonth)
      : `Annuale fino al ${data.todayStr}`;
    const detailStr = r.details.map((d) => `${formatShortDateDDMM(d.date)}:${d.present ? 'P' : 'A'}`).join(' | ');

    const row = [
      `"${(r.person.cognome || '').replace(/"/g, '""')}"`,
      `"${(r.person.nome || '').replace(/"/g, '""')}"`,
      `"${annoName}"`,
      `"${periodLabel}"`,
      r.presenti,
      r.assenti,
      r.totalDates,
      `"${r.totalDates > 0 ? `${r.perc}%` : '-'}"`,
      `"${detailStr}"`,
    ];
    csv += row.join(',') + '\n';
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `resoconto_oratorio_${classSlug}_${periodSlug}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Resoconto CSV scaricato con successo!');
}

// 10. INIZIALIZZAZIONE ALL'AVVIO
document.addEventListener('DOMContentLoaded', async () => {
  if (typeof window.whenAuthReady === 'function') {
    const session = await window.whenAuthReady();
    if (!session) return;
  }
  const btnTuttiPresenti = document.getElementById('btnOraTuttiPresenti');
  const btnNuovoIscritto = document.getElementById('btnOraNuovoIscritto');
  const btnExport = document.getElementById('btnOraExportCSV');
  const btnPrint = document.getElementById('btnOraPrint');
  const btnVediResoconto = document.getElementById('btnOraVediResoconto');
  const searchInput = document.getElementById('searchOratorioInput');

  const btnFilterAll = document.getElementById('btnFilterOraAll');
  const btnFilterPresenti = document.getElementById('btnFilterOraPresenti');
  const btnFilterAssenti = document.getElementById('btnFilterOraAssenti');
  const btnFilterUsciti = document.getElementById('btnFilterOraUsciti');

  if (btnFilterAll) btnFilterAll.addEventListener('click', () => setOratorioStatusFilter('all'));
  if (btnFilterPresenti) btnFilterPresenti.addEventListener('click', () => setOratorioStatusFilter('presenti'));
  if (btnFilterAssenti) btnFilterAssenti.addEventListener('click', () => setOratorioStatusFilter('assenti'));
  if (btnFilterUsciti) btnFilterUsciti.addEventListener('click', () => setOratorioStatusFilter('usciti'));

  if (btnTuttiPresenti) btnTuttiPresenti.addEventListener('click', markAllVisiblePresentOratorio);
  if (btnNuovoIscritto) {
    if (typeof canAddOrDeletePeople === 'function' && !canAddOrDeletePeople()) {
      btnNuovoIscritto.style.display = 'none';
    } else {
      btnNuovoIscritto.addEventListener('click', () => {
        const prefill = selectedOratorioClass !== 'tutti' ? selectedOratorioClass : 'prima';
        openPersonModal(null, prefill);
      });
    }
  }
  if (btnExport) btnExport.addEventListener('click', exportOratorioCSV);
  if (btnPrint) btnPrint.addEventListener('click', () => window.print());
  if (btnVediResoconto) btnVediResoconto.addEventListener('click', openResocontoModal);

  const resocontoModal = document.getElementById('resocontoModal');
  const closeResocontoBtn = document.getElementById('closeResocontoModal');
  const btnResocontoAnnuale = document.getElementById('btnResocontoAnnuale');
  const btnResocontoMensile = document.getElementById('btnResocontoMensile');
  const resocontoMonthSelect = document.getElementById('resocontoMonthSelect');
  const resocontoSearchInput = document.getElementById('resocontoSearchInput');
  const btnResocontoExport = document.getElementById('btnResocontoExportCSV');

  if (closeResocontoBtn) closeResocontoBtn.addEventListener('click', closeResocontoModal);
  if (resocontoModal) {
    resocontoModal.addEventListener('click', (e) => {
      if (e.target === resocontoModal) closeResocontoModal();
    });
  }
  if (btnResocontoAnnuale) {
    btnResocontoAnnuale.addEventListener('click', () => {
      resocontoPeriodMode = 'annuale';
      renderResocontoModal();
    });
  }
  if (btnResocontoMensile) {
    btnResocontoMensile.addEventListener('click', () => {
      resocontoPeriodMode = 'mensile';
      populateResocontoMonthSelect();
      renderResocontoModal();
    });
  }
  if (resocontoMonthSelect) {
    resocontoMonthSelect.addEventListener('change', (e) => {
      resocontoSelectedMonth = e.target.value;
      renderResocontoModal();
    });
  }
  if (resocontoSearchInput) {
    resocontoSearchInput.addEventListener('input', (e) => {
      resocontoSearchQuery = e.target.value;
      renderResocontoModal();
    });
  }
  if (btnResocontoExport) btnResocontoExport.addEventListener('click', exportResocontoCSV);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      oratorioSearchQuery = e.target.value;
      renderAppelloOratorio();
    });
  }

  renderAppelloOratorio();
});

// Callback aggiornamento data o dati
window.onDateUpdated = function () {
  renderAppelloOratorio();
  const modal = document.getElementById('resocontoModal');
  if (modal && modal.classList.contains('open')) renderResocontoModal();
};

window.onDataUpdated = function () {
  renderAppelloOratorio();
  const modal = document.getElementById('resocontoModal');
  if (modal && modal.classList.contains('open')) renderResocontoModal();
};

let resizeOratorioTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeOratorioTimer);
  resizeOratorioTimer = setTimeout(renderAppelloOratorio, 150);
});
