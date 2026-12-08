/**
 * ==========================================================================
 * REGISTRO PRESENZE ORATORIO - js/data.js
 * Modello Dati, Classi, LocalStorage, Telefoni Multipli e Attività
 * ==========================================================================
 */

// 1. ELENCO CLASSI PER CATECHISMO (Dalla 3ª Elementare alla 2ª Media)
const CATECHISMO_CLASSES = [
  { id: 'terza', label: '3ª Elementare' },
  { id: 'quarta', label: '4ª Elementare' },
  { id: 'quinta', label: '5ª Elementare' },
  { id: 'primaMedia', label: '1ª Media' },
  { id: 'secondaMedia', label: '2ª Media' },
];

// 2. ELENCO CLASSI PER ORATORIO (Dalla 1ª Elementare alla 3ª Media + Staff)
const ORATORIO_CLASSES = [
  { id: 'prima', label: '1ª Elementare' },
  { id: 'seconda', label: '2ª Elementare' },
  { id: 'terza', label: '3ª Elementare' },
  { id: 'quarta', label: '4ª Elementare' },
  { id: 'quinta', label: '5ª Elementare' },
  { id: 'primaMedia', label: '1ª Media' },
  { id: 'secondaMedia', label: '2ª Media' },
  { id: 'terzaMedia', label: '3ª Media' },
  { id: 'animatore', label: 'Animatore / Staff' },
];

// Mapping globale Anni
const ANNO_LABELS = {
  prima: '1ª Elementare',
  seconda: '2ª Elementare',
  terza: '3ª Elementare',
  quarta: '4ª Elementare',
  quinta: '5ª Elementare',
  primaMedia: '1ª Media',
  secondaMedia: '2ª Media',
  terzaMedia: '3ª Media',
  animatore: 'Animatore / Staff',
};

const ANNO_WEIGHTS = {
  prima: 1,
  seconda: 2,
  terza: 3,
  quarta: 4,
  quinta: 5,
  primaMedia: 6,
  secondaMedia: 7,
  terzaMedia: 8,
  animatore: 9,
};

// 3. DATI INIZIALI ISCRITTI (Con telefoni multipli)
const INITIAL_PEOPLE = [
  {
    id: 'p_1',
    nome: 'Luca',
    cognome: 'Rossi',
    ruolo: 'Bambino',
    anno: 'terza',
    iscrittoCatechismo: true,
    allergie: 'Intolleranza al Lattosio',
    deleghe: 'Esce alle 16:30 con la nonna Maria',
    note: 'Molto vivace nei giochi a squadre',
    telefoni: [
      { etichetta: 'Mamma', numero: '3331112233' },
      { etichetta: 'Papà', numero: '3485556677' }
    ]
  },
  {
    id: 'p_2',
    nome: 'Giulia',
    cognome: 'Bianchi',
    ruolo: 'Bambino',
    anno: 'terza',
    iscrittoCatechismo: true,
    allergie: '',
    deleghe: 'Ritiro papà Marco',
    note: 'Partecipa sia a catechismo che doposcuola',
    telefoni: [
      { etichetta: 'Papà', numero: '3409988776' },
      { etichetta: 'Mamma', numero: '3391234567' }
    ]
  },
  {
    id: 'p_3',
    nome: 'Matteo',
    cognome: 'Verdi',
    ruolo: 'Bambino',
    anno: 'quarta',
    iscrittoCatechismo: true,
    allergie: 'Frutta a guscio (Arachidi) - Grave!',
    deleghe: '',
    note: 'Chierichetto alla Messa domenicale',
    telefoni: [
      { etichetta: 'Mamma', numero: '3281234567' },
      { etichetta: 'Casa', numero: '029876543' }
    ]
  },
  {
    id: 'p_4',
    nome: 'Sara',
    cognome: 'Neri',
    ruolo: 'Bambino',
    anno: 'prima',
    iscrittoCatechismo: false, // 1ª elem: solo oratorio
    allergie: '',
    deleghe: 'Delega a zia Elena',
    note: 'Doposcuola e cortile oratorio',
    telefoni: [
      { etichetta: 'Mamma', numero: '3310001122' }
    ]
  },
  {
    id: 'p_5',
    nome: 'Lorenzo',
    cognome: 'Ferrari',
    ruolo: 'Bambino',
    anno: 'quinta',
    iscrittoCatechismo: true,
    allergie: '',
    deleghe: 'Torna a casa da solo (autorizzazione firmata)',
    note: 'Preparazione per la Prima Comunione',
    telefoni: [
      { etichetta: 'Papà', numero: '3385554433' },
      { etichetta: 'Mamma', numero: '3338889900' }
    ]
  },
  {
    id: 'p_6',
    nome: 'Elena',
    cognome: 'Romano',
    ruolo: 'Bambino',
    anno: 'secondaMedia',
    iscrittoCatechismo: true,
    allergie: 'Glutine (Celiachia) - Merenda dedicata',
    deleghe: 'Va via con la sorella maggiore',
    note: 'Gruppo cresimandi medie',
    telefoni: [
      { etichetta: 'Mamma', numero: '3471122334' },
      { etichetta: 'Sorella', numero: '3459988112' }
    ]
  },
  {
    id: 'p_7',
    nome: 'Federico',
    cognome: 'Gallo',
    ruolo: 'Bambino',
    anno: 'primaMedia',
    iscrittoCatechismo: true,
    allergie: '',
    deleghe: '',
    note: 'Appassionato di calcetto in oratorio',
    telefoni: [
      { etichetta: 'Mamma', numero: '3395566778' }
    ]
  },
  {
    id: 'p_8',
    nome: 'Sofia',
    cognome: 'Costa',
    ruolo: 'Bambino',
    anno: 'seconda',
    iscrittoCatechismo: false, // 2ª elem: solo oratorio
    allergie: 'Uovo',
    deleghe: 'Ritiro mamma',
    note: 'Gioca nel cortile oratorio',
    telefoni: [
      { etichetta: 'Mamma', numero: '3487788990' },
      { etichetta: 'Nonna', numero: '3496655443' }
    ]
  },
  {
    id: 'p_9',
    nome: 'Tommaso',
    cognome: 'Ricci',
    ruolo: 'Bambino',
    anno: 'terzaMedia',
    iscrittoCatechismo: false, // 3ª media: oratorio
    allergie: '',
    deleghe: 'Rientro autonomo',
    note: 'Gruppo dopo-cresima & tornei cortile',
    telefoni: [
      { etichetta: 'Papà', numero: '3357788991' }
    ]
  },
  {
    id: 'p_10',
    nome: 'Chiara',
    cognome: 'Moretti',
    ruolo: 'Animatore',
    anno: 'animatore',
    iscrittoCatechismo: false,
    allergie: '',
    deleghe: '',
    note: 'Coordinatrice giochi cortile e merenda',
    telefoni: [
      { etichetta: 'Cellulare', numero: '3398877665' }
    ]
  },
  {
    id: 'p_11',
    nome: 'Davide',
    cognome: 'Galli',
    ruolo: 'Animatore',
    anno: 'animatore',
    iscrittoCatechismo: false,
    allergie: '',
    deleghe: '',
    note: 'Educatore gruppo medie e tornei oratorio',
    telefoni: [
      { etichetta: 'Cellulare', numero: '3354433221' }
    ]
  }
];

// 4. COLORI E DEFINIZIONI SQUADRE
const TEAM_DEFINITIONS = [
  {
    id: 'rossa',
    name: 'Squadra Rossa',
    colorName: 'Rosso',
    headerBg: '#ef4444',
    headerText: '#ffffff',
    badgeBg: 'rgba(255, 255, 255, 0.25)',
  },
  {
    id: 'blu',
    name: 'Squadra Blu',
    colorName: 'Blu',
    headerBg: '#3b82f6',
    headerText: '#ffffff',
    badgeBg: 'rgba(255, 255, 255, 0.25)',
  },
  {
    id: 'gialla',
    name: 'Squadra Gialla',
    colorName: 'Giallo',
    headerBg: '#eab308',
    headerText: '#713f12',
    badgeBg: 'rgba(0, 0, 0, 0.12)',
  },
  {
    id: 'verde',
    name: 'Squadra Verde',
    colorName: 'Verde',
    headerBg: '#10b981',
    headerText: '#ffffff',
    badgeBg: 'rgba(255, 255, 255, 0.25)',
  },
  {
    id: 'viola',
    name: 'Squadra Viola',
    colorName: 'Viola',
    headerBg: '#8b5cf6',
    headerText: '#ffffff',
    badgeBg: 'rgba(255, 255, 255, 0.25)',
  },
  {
    id: 'arancio',
    name: 'Squadra Arancione',
    colorName: 'Arancione',
    headerBg: '#f97316',
    headerText: '#ffffff',
    badgeBg: 'rgba(255, 255, 255, 0.25)',
  },
];

// 5. HELPER TELEFONI MULTIPLI
function getPersonPhones(person) {
  if (person.telefoni && Array.isArray(person.telefoni) && person.telefoni.length > 0) {
    return person.telefoni.filter((t) => t && t.numero && t.numero.trim());
  }
  // Retrocompatibilità con stringa singola 'telefono'
  if (person.telefono && person.telefono.trim()) {
    return [{ etichetta: 'Famiglia', numero: person.telefono.trim() }];
  }
  return [];
}

// 6. GESTIONE DATA CONDIVISA (Sincronizzata sulla giornata odierna ad ogni accesso)
function getTodayString() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getCurrentDate() {
  const today = getTodayString();
  try {
    localStorage.removeItem('registro_data_corrente');
    const savedDay = sessionStorage.getItem('registro_data_corrente_day');
    if (savedDay !== today) {
      sessionStorage.removeItem('registro_data_corrente');
      sessionStorage.setItem('registro_data_corrente_day', today);
      return today;
    }
    return sessionStorage.getItem('registro_data_corrente') || today;
  } catch (e) {
    return today;
  }
}

function setCurrentDate(dateStr) {
  try {
    localStorage.removeItem('registro_data_corrente');
    sessionStorage.setItem('registro_data_corrente', dateStr);
    sessionStorage.setItem('registro_data_corrente_day', getTodayString());
  } catch (e) {}
}

// 6b. CALENDARIO GIORNATE ABILITATE PER PRESENZE (ANIMATORI & CATECHISTE)
const ORATORIO_ALLOWED_DATES = new Set([
  '2026-09-19', // Sabato 19 Settembre 2026
  '2026-10-03', // Sabato 3 Ottobre 2026
  '2026-10-17', // Sabato 17 Ottobre 2026
  '2026-10-24', // Sabato 24 Ottobre 2026
  '2026-10-25', // Domenica 25 Ottobre 2026
  '2026-11-14', // Sabato 14 Novembre 2026
  '2026-11-28', // Sabato 28 Novembre 2026
  '2026-12-12', // Sabato 12 Dicembre 2026
  '2026-12-19', // Sabato 19 Dicembre 2026
  '2026-12-20', // Domenica 20 Dicembre 2026
  '2027-01-16', // Sabato 16 Gennaio 2027
  '2027-01-30', // Sabato 30 Gennaio 2027
  '2027-02-13', // Sabato 13 Febbraio 2027
  '2027-02-27', // Sabato 27 Febbraio 2027
  '2027-03-13', // Sabato 13 Marzo 2027
  '2027-03-14', // Domenica 14 Marzo 2027
  '2027-03-15', // Lunedì 15 Marzo 2027
  '2027-03-20', // Sabato 20 Marzo 2027
  '2027-04-17', // Sabato 17 Aprile 2027
  '2027-05-08', // Sabato 8 Maggio 2027
  '2027-05-22', // Sabato 22 Maggio 2027
  '2027-06-05', // Sabato 5 Giugno 2027
]);

const ANIMATORI_ONLY_ALLOWED_DATES = new Set([
  '2026-10-15', // Giovedì 15 Ottobre 2026
  '2026-10-20', // Martedì 20 Ottobre 2026
  '2026-11-12', // Giovedì 12 Novembre 2026
  '2026-11-20', // Venerdì 20 Novembre 2026
  '2026-11-21', // Sabato 21 Novembre 2026
  '2026-12-04', // Venerdì 4 Dicembre 2026
  '2026-12-11', // Venerdì 11 Dicembre 2026
  '2027-01-23', // Sabato 23 Gennaio 2027
  '2027-02-04', // Giovedì 4 Febbraio 2027
  '2027-02-10', // Mercoledì 10 Febbraio 2027
  '2027-02-19', // Venerdì 19 Febbraio 2027
  '2027-03-05', // Venerdì 5 Marzo 2027
  '2027-03-11', // Giovedì 11 Marzo 2027
  '2027-04-01', // Giovedì 1 Aprile 2027
  '2027-04-10', // Sabato 10 Aprile 2027
  '2027-04-22', // Giovedì 22 Aprile 2027
]);

const CATECHISMO_ALLOWED_DATES = new Set([
  '2026-10-17', // Sabato 17 Ottobre 2026
  '2026-10-24', // Sabato 24 Ottobre 2026
  '2026-11-14', // Sabato 14 Novembre 2026
  '2026-11-28', // Sabato 28 Novembre 2026
  '2026-12-12', // Sabato 12 Dicembre 2026
  '2026-12-19', // Sabato 19 Dicembre 2026
  '2026-12-22', // Martedì 22 Dicembre 2026
  '2027-01-16', // Sabato 16 Gennaio 2027
  '2027-01-30', // Sabato 30 Gennaio 2027
  '2027-02-13', // Sabato 13 Febbraio 2027
  '2027-02-27', // Sabato 27 Febbraio 2027
  '2027-03-13', // Sabato 13 Marzo 2027
  '2027-03-20', // Sabato 20 Marzo 2027
  '2027-03-25', // Giovedì 25 Marzo 2027
  '2027-03-26', // Venerdì 26 Marzo 2027
  '2027-03-27', // Sabato 27 Marzo 2027
  '2027-03-28', // Domenica 28 Marzo 2027
  '2027-04-03', // Sabato 3 Aprile 2027
  '2027-04-17', // Sabato 17 Aprile 2027
]);

const EXTRA_GIORNATE_KEY = 'registro_extra_giornate_v1';
const CONFIG_EXTRA_GIORNATE_ITEM_ID = '__EXTRA_GIORNATE__';

function getExtraAllowedDates() {
  const empty = { oratorio: [], animatoriOnly: [], catechismo: [] };
  try {
    const saved = localStorage.getItem(EXTRA_GIORNATE_KEY);
    if (!saved) return empty;
    const parsed = JSON.parse(saved);
    return {
      oratorio: Array.isArray(parsed.oratorio) ? parsed.oratorio : [],
      animatoriOnly: Array.isArray(parsed.animatoriOnly) ? parsed.animatoriOnly : [],
      catechismo: Array.isArray(parsed.catechismo) ? parsed.catechismo : [],
    };
  } catch (e) {
    return empty;
  }
}

let _pendingWriteCount = 0;

function trackSupabaseWrite(promise, label) {
  if (!promise || typeof promise.then !== 'function') return;
  _pendingWriteCount++;
  Promise.resolve(promise)
    .then((res) => {
      if (res && res.error) {
        console.warn(`Supabase ${label || 'write'} error:`, res.error.message);
      }
    })
    .catch((err) => {
      console.warn(`Supabase ${label || 'write'} exception:`, err);
    })
    .finally(() => {
      _pendingWriteCount = Math.max(0, _pendingWriteCount - 1);
      if (_pendingWriteCount === 0 && typeof _flushPendingAutoSync === 'function') {
        _flushPendingAutoSync();
      }
    });
}

function saveExtraAllowedDates(extraObj) {
  const normalized = {
    oratorio: Array.from(new Set(extraObj.oratorio || [])).sort(),
    animatoriOnly: Array.from(new Set(extraObj.animatoriOnly || [])).sort(),
    catechismo: Array.from(new Set(extraObj.catechismo || [])).sort(),
  };
  const jsonStr = JSON.stringify(normalized);
  localStorage.setItem(EXTRA_GIORNATE_KEY, jsonStr);

  const client = getSupabaseClient();
  if (client) {
    trackSupabaseWrite(
      client.from('presenze').upsert(
        {
          data: CONFIG_ACTIVITIES_DATA_KEY,
          iscritto_id: CONFIG_EXTRA_GIORNATE_ITEM_ID,
          catechismo: false,
          oratorio: false,
          messa: false,
          uscito: false,
          ora_uscita: '',
          note_giorno: jsonStr,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'data,iscritto_id' }
      ),
      'upsert extra giornate'
    );
  }
}

function setExtraAllowedDate(dateStr, type, enabled) {
  if (!dateStr || !['oratorio', 'animatoriOnly', 'catechismo'].includes(type)) return;
  const extra = getExtraAllowedDates();
  const list = extra[type] || [];
  if (enabled) {
    if (!list.includes(dateStr)) list.push(dateStr);
  } else {
    extra[type] = list.filter((d) => d !== dateStr);
  }
  saveExtraAllowedDates(extra);
}

function setExtraAllowedDatesForDate(dateStr, updates) {
  if (!dateStr || !updates || typeof updates !== 'object') return;
  const extra = getExtraAllowedDates();
  ['oratorio', 'animatoriOnly', 'catechismo'].forEach((type) => {
    if (typeof updates[type] !== 'boolean') return;
    const list = extra[type] || [];
    if (updates[type]) {
      if (!list.includes(dateStr)) list.push(dateStr);
    } else {
      extra[type] = list.filter((d) => d !== dateStr);
    }
  });
  saveExtraAllowedDates(extra);
}

function isPersonAnimatore(person) {
  if (!person) return false;
  if (person.anno === 'animatore') return true;
  const ruolo = (person.ruolo || '').toLowerCase();
  return ruolo.includes('animatore');
}

function getOratorioDateMode(dateStr) {
  const extra = getExtraAllowedDates();
  if (ORATORIO_ALLOWED_DATES.has(dateStr) || extra.oratorio.includes(dateStr)) {
    return 'all';
  }
  if (ANIMATORI_ONLY_ALLOWED_DATES.has(dateStr) || extra.animatoriOnly.includes(dateStr)) {
    return 'animatori_only';
  }
  return 'none';
}

function canAnimatoreMarkAttendance(dateStr, person) {
  if (typeof isAdmin === 'function' && isAdmin()) {
    return { allowed: true, mode: 'admin' };
  }
  const todayStr = getTodayString();
  if (dateStr && dateStr < todayStr) {
    return {
      allowed: false,
      mode: 'past_locked',
      reason: 'Solo l\'Amministratore può modificare le presenze nei giorni passati.',
    };
  }
  const mode = getOratorioDateMode(dateStr);
  if (mode === 'all') {
    return { allowed: true, mode: 'all' };
  }
  if (mode === 'animatori_only') {
    if (!person || isPersonAnimatore(person)) {
      return { allowed: true, mode: 'animatori_only' };
    }
    return {
      allowed: false,
      mode: 'animatori_only',
      reason: 'In questa giornata gli animatori possono segnare le presenze SOLO agli Animatori.',
    };
  }
  return {
    allowed: false,
    mode: 'none',
    reason: 'Giornata non abilitata per le presenze. Solo l\'Amministratore può abilitare questa data.',
  };
}

function canCatechistaMarkAttendance(dateStr) {
  if (typeof isAdmin === 'function' && isAdmin()) {
    return { allowed: true, mode: 'admin' };
  }
  const todayStr = getTodayString();
  if (dateStr && dateStr < todayStr) {
    return {
      allowed: false,
      mode: 'past_locked',
      reason: 'Solo l\'Amministratore può modificare le presenze nei giorni passati.',
    };
  }
  const extra = getExtraAllowedDates();
  if (CATECHISMO_ALLOWED_DATES.has(dateStr) || extra.catechismo.includes(dateStr)) {
    return { allowed: true, mode: 'catechismo' };
  }
  return {
    allowed: false,
    mode: 'none',
    reason: 'Giornata non abilitata per le presenze di Catechismo. Solo l\'Amministratore può abilitare questa data.',
  };
}

// 7. GESTIONE ISCRITTI
function getPeople() {
  const saved = localStorage.getItem('registro_iscritti_v2');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (e) {
      console.error('Errore lettura iscritti:', e);
    }
  }

  // Se esiste la vecchia chiave v1, migra i dati
  const legacySaved = localStorage.getItem('registro_iscritti_v1');
  if (legacySaved) {
    try {
      const legacyParsed = JSON.parse(legacySaved);
      if (Array.isArray(legacyParsed) && legacyParsed.length > 0) {
        const migrated = legacyParsed.map((p) => {
          if (!p.telefoni && p.telefono) {
            p.telefoni = [{ etichetta: 'Famiglia', numero: p.telefono }];
          }
          return p;
        });
        localStorage.setItem('registro_iscritti_v2', JSON.stringify(migrated));
        return migrated;
      }
    } catch (e) {}
  }

  localStorage.setItem('registro_iscritti_v2', JSON.stringify(INITIAL_PEOPLE));
  return [...INITIAL_PEOPLE];
}

function savePeople(peopleList) {
  localStorage.setItem('registro_iscritti_v2', JSON.stringify(peopleList));
}

function saveSinglePerson(person) {
  const people = getPeople();
  const index = people.findIndex((p) => p.id === person.id);
  if (index >= 0) {
    people[index] = person;
  } else {
    people.push(person);
  }
  savePeople(people);

  // Sync Supabase se connesso
  const client = getSupabaseClient();
  if (client) {
    trackSupabaseWrite(
      client.from('iscritti').upsert({
        id: person.id,
        nome: person.nome,
        cognome: person.cognome,
        ruolo: person.ruolo,
        anno: person.anno,
        iscritto_catechismo: Boolean(person.iscrittoCatechismo),
        allergie: person.allergie || '',
        deleghe: person.deleghe || '',
        note: person.note || '',
        telefono: JSON.stringify(getPersonPhones(person)),
      }),
      'upsert person'
    );
  }
}

function deleteSinglePerson(personId) {
  const people = getPeople().filter((p) => p.id !== personId);
  savePeople(people);

  const client = getSupabaseClient();
  if (client) {
    trackSupabaseWrite(
      client.from('iscritti').delete().eq('id', personId),
      'delete person'
    );
  }
}

// 8. GESTIONE PRESENZE
function getAllAttendance() {
  const saved = localStorage.getItem('registro_presenze_v1');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Errore lettura presenze:', e);
    }
  }
  return {};
}

function saveAllAttendance(attendanceMap) {
  localStorage.setItem('registro_presenze_v1', JSON.stringify(attendanceMap));
}

function getDayAttendance(dateStr) {
  const all = getAllAttendance();
  return all[dateStr] || {};
}

/**
 * Logica Catechismo: TUTTI PRESENTI DI DEFAULT!
 * Ritorna false solo se è stato esplicitamente segnato assente (A)
 */
function isStudentCatechismoPresent(dateStr, personId) {
  const dayAtt = getDayAttendance(dateStr);
  const rec = dayAtt[personId];
  if (!rec) return true; // Default: PRESENTE
  if (rec.assente === true || rec.catechismo === false) return false;
  return true;
}

function parseDailyNoteAndExit(noteGiornoStr) {
  const raw = (noteGiornoStr || '').trim();
  if (!raw) return { uscita: '', note: '' };
  if (raw.startsWith('{')) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && (typeof parsed.uscita === 'string' || typeof parsed.note === 'string')) {
        return {
          uscita: (parsed.uscita || '').trim(),
          note: (parsed.note || '').trim(),
        };
      }
    } catch (e) {}
  }
  return { uscita: '', note: raw };
}

function serializeDailyNoteAndExit(uscitaStr, noteStr) {
  const uscita = (uscitaStr || '').trim();
  const note = (noteStr || '').trim();
  if (!uscita && !note) return '';
  if (!uscita) return note;
  return JSON.stringify({ uscita, note });
}

function savePersonAttendance(dateStr, personId, record) {
  const all = getAllAttendance();
  if (!all[dateStr]) {
    all[dateStr] = {};
  }
  all[dateStr][personId] = record;
  saveAllAttendance(all);

  const client = getSupabaseClient();
  if (client) {
    trackSupabaseWrite(
      client.from('presenze').upsert(
        {
          data: dateStr,
          iscritto_id: personId,
          catechismo: Boolean(record.catechismo),
          oratorio: Boolean(record.oratorio),
          messa: Boolean(record.messa),
          uscito: Boolean(record.uscito),
          ora_uscita: record.oraUscita || '',
          note_giorno: record.noteGiorno || '',
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'data,iscritto_id' }
      ),
      'upsert attendance'
    );
  }
}

function batchSaveAttendance(dateStr, updates) {
  const all = getAllAttendance();
  if (!all[dateStr]) {
    all[dateStr] = {};
  }
  const payload = [];

  updates.forEach(({ personId, record }) => {
    all[dateStr][personId] = record;
    payload.push({
      data: dateStr,
      iscritto_id: personId,
      catechismo: Boolean(record.catechismo),
      oratorio: Boolean(record.oratorio),
      messa: Boolean(record.messa),
      uscito: Boolean(record.uscito),
      ora_uscita: record.oraUscita || '',
      note_giorno: record.noteGiorno || '',
      updated_at: new Date().toISOString(),
    });
  });

  saveAllAttendance(all);

  const client = getSupabaseClient();
  if (client && payload.length > 0) {
    trackSupabaseWrite(
      client.from('presenze').upsert(payload, { onConflict: 'data,iscritto_id' }),
      'batch upsert attendance'
    );
  }
}

// 9. ATTIVITÀ DELLA GIORNATA (Home Parrocchia)
const DEFAULT_ACTIVITIES = [
  {
    id: 'act_1',
    ora: '14:30',
    titolo: 'Apertura Cortile & Accoglienza',
    icona: 'fa-door-open',
    categoria: 'Accoglienza',
    desc: 'Apertura cancelli dell\'oratorio, ritrovo animatori e accoglienza ragazzi per il gioco libero.',
  },
  {
    id: 'act_2',
    ora: '15:15',
    titolo: 'Doposcuola & Spazio Compiti',
    icona: 'fa-book-open',
    categoria: 'Studio',
    desc: 'Spazio studio assistito e compiti insieme nelle aule interne con gli educatori.',
  },
  {
    id: 'act_3',
    ora: '16:00',
    titolo: 'Inizio Incontri di Catechismo',
    icona: 'fa-chalkboard-user',
    categoria: 'Catechismo',
    desc: 'Lezioni per i gruppi dalla 3ª Elementare alla 2ª Media con i catechisti nelle rispettive aule.',
  },
  {
    id: 'act_4',
    ora: '17:00',
    titolo: 'Merenda Comunitaria in Cortile',
    icona: 'fa-apple-whole',
    categoria: 'Merenda',
    desc: 'Merenda per tutti in cortile (prestare attenzione alle allergie alimentari segnalate!).',
  },
  {
    id: 'act_5',
    ora: '17:30',
    titolo: 'Torneo & Giochi a Squadre',
    icona: 'fa-trophy',
    categoria: 'Giochi',
    desc: 'Attività a squadre per ragazzi elementari e medie gestite dagli animatori.',
  },
  {
    id: 'act_6',
    ora: '18:30',
    titolo: 'Chiusura Cortile & Uscite Famiglia',
    icona: 'fa-clock',
    categoria: 'Chiusura',
    desc: 'Ritiro dei ragazzi da parte dei genitori e autorizzati; chiusura oratorio.',
  },
];

const GLOBAL_ACTIVITIES_KEY = 'registro_attivita_struttura_v1';
const CONFIG_ACTIVITIES_DATA_KEY = '__CONFIG__';
const CONFIG_ACTIVITIES_ITEM_ID = '__ATTIVITA_ORATORIO__';

function getDailyActivities(dateStr) {
  const saved = localStorage.getItem(GLOBAL_ACTIVITIES_KEY);
  if (saved !== null) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    } catch (e) {}
  }
  return DEFAULT_ACTIVITIES.map((a) => ({ ...a }));
}

function saveDailyActivities(dateStr, activities) {
  const jsonStr = JSON.stringify(activities);
  localStorage.setItem(GLOBAL_ACTIVITIES_KEY, jsonStr);

  const client = getSupabaseClient();
  if (client) {
    trackSupabaseWrite(
      client.from('presenze').upsert(
        {
          data: CONFIG_ACTIVITIES_DATA_KEY,
          iscritto_id: CONFIG_ACTIVITIES_ITEM_ID,
          catechismo: false,
          oratorio: false,
          messa: false,
          uscito: false,
          ora_uscita: '',
          note_giorno: jsonStr,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'data,iscritto_id' }
      ),
      'upsert activities'
    );
  }
}

// 10. SUPABASE CLOUD (Collegamento Diretto e Autenticato al Database)
const _FALLBACK_SUPABASE_URL = 'https://smwqsfupiveykagibxac.supabase.co';
const _FALLBACK_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNtd3FzZnVwaXZleWthZ2lieGFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUyMDczMTEsImV4cCI6MjExMDc4MzMxMX0.36Ybgg0MWzKvNk8Leo1VNtb8q7ZJ8ovoIoaqrae6cvE';

let _fallbackSupabaseClientInstance = null;

const getSupabaseClient =
  typeof window.getSupabaseClient === 'function'
    ? window.getSupabaseClient
    : function () {
        if (typeof window.supabase === 'undefined' || !window.supabase.createClient) {
          _fallbackSupabaseClientInstance = null;
          return null;
        }
        if (!_fallbackSupabaseClientInstance) {
          try {
            _fallbackSupabaseClientInstance = window.supabase.createClient(
              _FALLBACK_SUPABASE_URL,
              _FALLBACK_SUPABASE_ANON_KEY
            );
          } catch (e) {
            console.warn('Inizializzazione Supabase fallita:', e);
            _fallbackSupabaseClientInstance = null;
          }
        }
        return _fallbackSupabaseClientInstance;
      };

// Funzione di retrocompatibilità
function getStoredAnonKey() {
  return window.SUPABASE_ANON_KEY || _FALLBACK_SUPABASE_ANON_KEY;
}

const resetSupabaseClient =
  typeof window.resetSupabaseClient === 'function'
    ? window.resetSupabaseClient
    : function () {
        _fallbackSupabaseClientInstance = null;
      };

let _isSyncingRemote = false;
let _queuedSyncRequest = null;
let _autoSyncConfig = null;
let _autoSyncIntervalId = null;
let _realtimeChannel = null;
let _realtimeDebounceTimer = null;
let _autoSyncInitialized = false;
let _lastPresenzeSyncAt = null;

function _flushPendingAutoSync() {
  if (_queuedSyncRequest && !_isSyncingRemote && _pendingWriteCount === 0) {
    const req = _queuedSyncRequest;
    _queuedSyncRequest = null;
    syncRemoteSupabase(req.dateStr, req.onSyncedCallback, req.options);
  }
}

async function _fetchAllPresenzeRows(client) {
  const pageSize = 1000;
  let from = 0;
  const allRows = [];
  while (true) {
    const { data, error } = await client
      .from('presenze')
      .select('*')
      .order('id', { ascending: true })
      .range(from, from + pageSize - 1);
    if (error) {
      return { data: null, error };
    }
    if (Array.isArray(data) && data.length > 0) {
      allRows.push(...data);
    }
    if (!data || data.length < pageSize) {
      break;
    }
    from += pageSize;
  }
  return { data: allRows, error: null };
}

function _applyPresenzeRowsToLocal(rows, replaceAll) {
  const all = replaceAll ? {} : getAllAttendance();
  let maxUpdatedMs = _lastPresenzeSyncAt ? new Date(_lastPresenzeSyncAt).getTime() : 0;

  rows.forEach((r) => {
    if (r.updated_at) {
      const ts = new Date(r.updated_at).getTime();
      if (!Number.isNaN(ts) && ts > maxUpdatedMs) {
        maxUpdatedMs = ts;
      }
    }

    if (r.data === CONFIG_ACTIVITIES_DATA_KEY) {
      if (r.iscritto_id === CONFIG_ACTIVITIES_ITEM_ID && r.note_giorno) {
        try {
          const parsedAct = JSON.parse(r.note_giorno);
          if (Array.isArray(parsedAct)) {
            localStorage.setItem(GLOBAL_ACTIVITIES_KEY, JSON.stringify(parsedAct));
          }
        } catch (e) {}
      } else if (r.iscritto_id === CONFIG_EXTRA_GIORNATE_ITEM_ID && r.note_giorno) {
        try {
          const parsedExtra = JSON.parse(r.note_giorno);
          if (parsedExtra && typeof parsedExtra === 'object') {
            localStorage.setItem(
              EXTRA_GIORNATE_KEY,
              JSON.stringify({
                oratorio: Array.isArray(parsedExtra.oratorio) ? parsedExtra.oratorio : [],
                animatoriOnly: Array.isArray(parsedExtra.animatoriOnly) ? parsedExtra.animatoriOnly : [],
                catechismo: Array.isArray(parsedExtra.catechismo) ? parsedExtra.catechismo : [],
              })
            );
          }
        } catch (e) {}
      }
      return;
    }

    if (!r.data || !r.iscritto_id) return;
    if (!all[r.data]) {
      all[r.data] = {};
    }
    all[r.data][r.iscritto_id] = {
      catechismo: Boolean(r.catechismo),
      oratorio: Boolean(r.oratorio),
      messa: Boolean(r.messa),
      uscito: Boolean(r.uscito),
      oraUscita: r.ora_uscita || '',
      noteGiorno: r.note_giorno || '',
    };
  });

  saveAllAttendance(all);
  _lastPresenzeSyncAt = maxUpdatedMs > 0 ? new Date(maxUpdatedMs).toISOString() : new Date().toISOString();
}

async function syncRemoteSupabase(dateStr, onSyncedCallback, options = {}) {
  const client = getSupabaseClient();
  if (!client) {
    if (onSyncedCallback) onSyncedCallback(false, false);
    return;
  }

  // Se ci sono scritture locali in volo o una sync già in corso, accoda la richiesta
  if (_isSyncingRemote || _pendingWriteCount > 0) {
    _queuedSyncRequest = { dateStr, onSyncedCallback, options };
    return;
  }

  _isSyncingRemote = true;

  try {
    const { data: sessionData, error: sessionErr } = await client.auth.getSession();
    if (sessionErr || !sessionData || !sessionData.session) {
      if (onSyncedCallback) onSyncedCallback(false, false);
      return;
    }

    const prevPeopleRaw = localStorage.getItem('registro_iscritti_v2') || '';
    const prevAllAttRaw = localStorage.getItem('registro_presenze_v1') || '';
    const prevActivitiesRaw = localStorage.getItem(GLOBAL_ACTIVITIES_KEY) || '';
    const prevExtraRaw = localStorage.getItem(EXTRA_GIORNATE_KEY) || '';

    const { data: remotePeople, error: peopleErr } = await client
      .from('iscritti')
      .select('*')
      .order('cognome', { ascending: true });

    if (!peopleErr && remotePeople) {
      if (remotePeople.length > 0) {
        const normalizedPeople = remotePeople.map((r) => {
          let phones = [];
          try {
            if (r.telefono && r.telefono.startsWith('[')) {
              phones = JSON.parse(r.telefono);
            } else if (r.telefono) {
              phones = [{ etichetta: 'Famiglia', numero: r.telefono }];
            }
          } catch (e) {
            phones = r.telefono ? [{ etichetta: 'Famiglia', numero: r.telefono }] : [];
          }
          return {
            id: r.id,
            nome: r.nome,
            cognome: r.cognome,
            ruolo: r.ruolo,
            anno: r.anno,
            iscrittoCatechismo: Boolean(r.iscritto_catechismo),
            allergie: r.allergie || '',
            deleghe: r.deleghe || '',
            note: r.note || '',
            telefoni: phones,
          };
        });
        savePeople(normalizedPeople);
      } else {
        // Tabella remota vuota: carichiamo automaticamente gli iscritti locali per inizializzare il cloud
        const localPeople = getPeople();
        if (localPeople && localPeople.length > 0) {
          const payload = localPeople.map((p) => ({
            id: p.id,
            nome: p.nome,
            cognome: p.cognome,
            ruolo: p.ruolo,
            anno: p.anno,
            iscritto_catechismo: Boolean(p.iscrittoCatechismo),
            allergie: p.allergie || '',
            deleghe: p.deleghe || '',
            note: p.note || '',
            telefono: JSON.stringify(getPersonPhones(p)),
          }));
          await client.from('iscritti').upsert(payload);
        }
      }
    } else if (peopleErr) {
      console.warn('Avviso lettura tabella iscritti da Supabase:', peopleErr.message);
    }

    const forceFullSync = Boolean(options && options.fullSync);
    let attErr = null;

    if (!_lastPresenzeSyncAt || forceFullSync) {
      // Prima sincronizzazione (o sync completa): scarica TUTTE le date per alimentare anche il Resoconto Annuale/Mensile
      const { data: allRemoteAtt, error: fullAttErr } = await _fetchAllPresenzeRows(client);
      attErr = fullAttErr;
      if (!fullAttErr && allRemoteAtt) {
        _applyPresenzeRowsToLocal(allRemoteAtt, true);
      } else if (fullAttErr) {
        console.warn('Avviso lettura completa presenze da Supabase:', fullAttErr.message);
      }
    } else {
      // Sincronizzazione incrementale: scarica tutte le modifiche recenti su qualsiasi data
      const sinceMs = Math.max(0, new Date(_lastPresenzeSyncAt).getTime() - 10000);
      const sinceIso = new Date(sinceMs).toISOString();
      const { data: deltaAtt, error: deltaErr } = await client
        .from('presenze')
        .select('*')
        .gte('updated_at', sinceIso);
      attErr = deltaErr;
      if (!deltaErr && deltaAtt) {
        if (deltaAtt.length > 0) {
          _applyPresenzeRowsToLocal(deltaAtt, false);
        }
      } else if (deltaErr) {
        console.warn('Avviso lettura incrementale presenze da Supabase:', deltaErr.message);
      }
    }

    const newPeopleRaw = localStorage.getItem('registro_iscritti_v2') || '';
    const newAllAttRaw = localStorage.getItem('registro_presenze_v1') || '';
    const newActivitiesRaw = localStorage.getItem(GLOBAL_ACTIVITIES_KEY) || '';
    const newExtraRaw = localStorage.getItem(EXTRA_GIORNATE_KEY) || '';

    const hasChanges =
      prevPeopleRaw !== newPeopleRaw ||
      prevAllAttRaw !== newAllAttRaw ||
      prevActivitiesRaw !== newActivitiesRaw ||
      prevExtraRaw !== newExtraRaw;

    const isConnected = !peopleErr && !attErr;
    if (onSyncedCallback) onSyncedCallback(isConnected, hasChanges);
  } catch (e) {
    console.error('Errore sincronizzazione Supabase:', e);
    if (onSyncedCallback) onSyncedCallback(false, false);
  } finally {
    _isSyncingRemote = false;
    if (_queuedSyncRequest && _pendingWriteCount === 0) {
      const next = _queuedSyncRequest;
      _queuedSyncRequest = null;
      setTimeout(() => syncRemoteSupabase(next.dateStr, next.onSyncedCallback, next.options), 50);
    }
  }
}

function triggerAutoSyncNow(dateOverride, options) {
  if (!_autoSyncConfig) return;
  const targetDate = dateOverride || (typeof _autoSyncConfig.getDate === 'function' ? _autoSyncConfig.getDate() : getCurrentDate());
  syncRemoteSupabase(targetDate, (connected, hasChanges) => {
    if (typeof _autoSyncConfig.onStatusChange === 'function') {
      _autoSyncConfig.onStatusChange(connected);
    }
    if (connected && hasChanges && typeof _autoSyncConfig.onDataChanged === 'function') {
      _autoSyncConfig.onDataChanged();
    }
  }, options);
}

function _scheduleRealtimeSync() {
  clearTimeout(_realtimeDebounceTimer);
  _realtimeDebounceTimer = setTimeout(() => {
    triggerAutoSyncNow();
  }, 250);
}

function _setupRealtimeSubscription() {
  const client = getSupabaseClient();
  if (!client || typeof client.channel !== 'function') return;

  if (_realtimeChannel) {
    try {
      client.removeChannel(_realtimeChannel);
    } catch (e) {}
    _realtimeChannel = null;
  }

  try {
    _realtimeChannel = client
      .channel('oratorio-live-sync')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'iscritti' },
        () => {
          _scheduleRealtimeSync();
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'presenze' },
        () => {
          _scheduleRealtimeSync();
        }
      )
      .subscribe();
  } catch (e) {
    console.warn('Avviso sottoscrizione Realtime:', e);
  }
}

function initAutoSync(config) {
  _autoSyncConfig = config || {};
  _setupRealtimeSubscription();

  if (_autoSyncInitialized) return;
  _autoSyncInitialized = true;

  // Polling automatico leggero ogni 5 secondi quando la scheda è visibile (fallback se Realtime non è attivo sul server)
  _autoSyncIntervalId = setInterval(() => {
    if (document.hidden || navigator.onLine === false) return;
    triggerAutoSyncNow();
  }, 5000);

  // Sincronizzazione immediata quando si torna sulla scheda/app o torna la rete
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      _setupRealtimeSubscription();
      triggerAutoSyncNow();
    }
  });

  window.addEventListener('focus', () => {
    triggerAutoSyncNow();
  });

  window.addEventListener('online', () => {
    _setupRealtimeSubscription();
    triggerAutoSyncNow();
  });

  // Sincronizzazione istantanea tra schede/profili nello stesso browser
  window.addEventListener('storage', (e) => {
    if (
      e.key === 'registro_iscritti_v2' ||
      e.key === 'registro_presenze_v1' ||
      e.key === GLOBAL_ACTIVITIES_KEY ||
      e.key === EXTRA_GIORNATE_KEY
    ) {
      if (_autoSyncConfig && typeof _autoSyncConfig.onDataChanged === 'function') {
        _autoSyncConfig.onDataChanged();
      }
    }
  });
}
