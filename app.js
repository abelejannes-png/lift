/* Lift – App-Logik */
'use strict';

/* ---------- Helfer ---------- */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
const num = (v) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : null; };
const fmtKg = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
const pad2 = (n) => String(n).padStart(2, '0');
const fmtClock = (sec) => { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return h ? `${h}:${pad2(m)}:${pad2(s)}` : `${m}:${pad2(s)}`; };
const fmtMin = (sec) => { const m = Math.round(sec / 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${Math.max(1, m)} min`; };
const dayKey = (d) => { d = new Date(d); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
const startOfDay = (d) => { d = new Date(d); d.setHours(0, 0, 0, 0); return d; };
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const WD = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
function ago(date) {
  const days = Math.round((startOfDay(new Date()) - startOfDay(date)) / 86400000);
  if (days <= 0) return 'heute';
  if (days === 1) return 'gestern';
  if (days < 14) return `vor ${days} Tagen`;
  const d = new Date(date);
  return `${d.getDate()}.${d.getMonth() + 1}.${String(d.getFullYear()).slice(2)}`;
}
function fmtDate(date) {
  const d = new Date(date);
  return `${WD[(d.getDay() + 6) % 7]}, ${d.getDate()}. ${MONTHS[d.getMonth()]}`;
}

const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  bell: '<path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  set: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  back: '<path d="m15 6-6 6 6 6"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
  flask: '<path d="M9 3h6M10 3v6L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9V3M7.5 15h9"/>',
  share: '<path d="M12 15V3M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  note: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  chart: '<path d="M4 19h16M6 15l4-5 3 3 5-7"/>',
  scale: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9a4 4 0 0 1 6 0l-2 3"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6.2 9 4.5 4.5 0 0 0 7 18z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>',
  more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5v1A3.5 3.5 0 0 0 8 10.5M16 6h3.5v1a3.5 3.5 0 0 1-3.5 3.5M12 13v4M8.5 20.5h7"/>'
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

/* ---------- Daten ---------- */
const KEY = 'satz.v1';
function fresh() {
  const plans = START_PLANS.map(([name, ids]) => ({ id: uid(), name, items: ids.map((ex) => ({ ex, sets: 3 })) }));
  const mine = [...new Set(START_PLANS.flatMap((p) => p[1]).concat(START_MINE))];
  return { v: 1, seed: SEED, plans, mine, custom: [], sessions: [], active: null, settings: { rest: 90, goal: 3 }, exs: {}, body: [], tomb: [], sync: {}, lastBackup: null };
}
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const old = JSON.parse(raw);
      // Solange noch nichts trainiert wurde, kommen neue Startpläne automatisch an.
      if ((old.seed || 1) < SEED && !(old.sessions || []).length && !old.active) return Object.assign(fresh(), { settings: old.settings || { rest: 90 }, custom: old.custom || [] });
      return Object.assign(fresh(), old, { seed: SEED });
    }
  } catch (e) { /* leer */ }
  return fresh();
}
let DB = load();
/* Teile, die als „Einstellungen“ gemeinsam abgeglichen werden (Trainings werden einzeln abgeglichen) */
const META = ['plans', 'mine', 'custom', 'settings', 'exs', 'body'];
const metaData = () => Object.fromEntries(META.map((k) => [k, DB[k]]));
let lastMeta = JSON.stringify(metaData());
function store() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { /* Speicher nicht verfügbar */ } }
function save() {
  const m = JSON.stringify(metaData());
  if (m !== lastMeta) { lastMeta = m; DB.sync.metaAt = Date.now(); }
  store(); scheduleSync();
}

function allEx() { return EXERCISES.concat(DB.custom.map((c) => ({ ...c, img: false, kind: c.kind || 'kg', study: null, custom: true, old: [] }))); }
function EX(id) { return allEx().find((e) => e.id === id) || { id, name: 'Unbekannte Übung', muscle: '', img: false, kind: 'kg', study: null }; }
const isMine = (id) => DB.mine.includes(id);
/* Einstellungen je Übung: Notiz, Wiederholungsbereich, Gewichtssprung, Pause */
const exSet = (id) => DB.exs[id] || {};
function setExSet(id, patch) { DB.exs[id] = Object.assign({}, DB.exs[id], patch); save(); }
const working = (sets) => sets.filter((x) => !x.w);
const restFor = (id, it) => (exSet(id).rest ?? (it && it.pull && pullProg() ? pullTarget(it.pull).rest : DB.settings.rest));
const repRange = (id) => exSet(id).range || [8, 12];
/* Übungen mit Stange oder Scheiben – dort gibt es den Scheiben-Rechner */
const PLATED = ['bench', 'incline', 'declinebench', 'closebench', 'ohp', 'squat', 'deadlift', 'rdl', 'row', 'curl', 'hipthrust', 'splitsquat', 'shrug', 'skull', 'legpress', 'hacksquat', 'tbar'];
/* Negative Klimmzüge nutzen die Klimmzug-Bilder, nur andersherum (Start oben) */
const imgA = (e) => (e.id === 'pullupneg' ? 'img/pullup_b.webp' : `img/${e.id}_a.webp`);
const imgB = (e) => (e.id === 'pullupneg' ? 'img/pullup_a.webp' : `img/${e.id}_b.webp`);

function lastEntry(exId) {
  for (let i = DB.sessions.length - 1; i >= 0; i--) {
    const en = DB.sessions[i].entries.find((x) => x.ex === exId);
    if (en && working(en.sets).length) return { entry: en, date: DB.sessions[i].date };
  }
  return null;
}
function setScore(kind, s) { return kind === 'kg' ? (s.kg || 0) * 1000 + (s.reps || 0) : kind === 'bw' ? (s.kg || 0) * 1000 + (s.reps || 0) : (s.reps || 0); }
function bestSet(exId, sessions = DB.sessions) {
  const kind = EX(exId).kind; let best = null;
  for (const se of sessions) for (const en of se.entries) if (en.ex === exId) for (const s of working(en.sets)) if (!best || setScore(kind, s) > setScore(kind, best)) best = s;
  return best;
}
function setText(kind, s) {
  if (kind === 'time') return fmtClock(s.reps);
  if (kind === 'bw') return (s.kg ? `+${fmtKg(s.kg)} kg × ` : '') + `${s.reps} Wdh.`;
  return `${fmtKg(s.kg || 0)} kg × ${s.reps}`;
}
function entryText(exId, entry) {
  const kind = EX(exId).kind, ws = working(entry.sets), nw = entry.sets.length - ws.length;
  const pre = nw ? `${nw}× Aufwärmen · ` : '';
  if (!ws.length) return pre.replace(' · ', '');
  if (kind === 'kg') {
    const same = ws.every((s) => s.kg === ws[0].kg);
    if (same) return pre + `${fmtKg(ws[0].kg || 0)} kg · ${ws.map((s) => s.reps).join(', ')} Wdh.`;
  }
  return pre + ws.map((s) => setText(kind, s)).join(' · ');
}
/* Gewichtsvorschlag: doppelte Progression. Alle Sätze am oberen Ende des Bereichs → Gewicht hoch, sonst mehr Wiederholungen. */
/* Stillstand: Leistung je Training (geschätztes Maximalgewicht nach Epley, bei Körpergewicht/Zeit das Beste),
   Stillstand = die letzten 3+ Trainings lagen nicht über dem bisherigen Bestwert. */
function exScore(e, en) {
  const ws = working(en.sets); if (!ws.length) return null;
  if (e.kind === 'time') return Math.max(...ws.map((x) => num(x.reps) || 0));
  const top = Math.max(...ws.map((x) => num(x.kg) || 0));
  if (e.kind === 'bw' && !top) return Math.max(...ws.map((x) => num(x.reps) || 0));
  return Math.max(...ws.map((x) => (num(x.kg) || 0) * (1 + (num(x.reps) || 0) / 30)));
}
function plateau(exId) {
  const e = EX(exId), sc = [];
  for (const se of DB.sessions) { const en = se.entries.find((x) => x.ex === exId); if (!en) continue; const v = exScore(e, en); if (v != null) sc.push(v); }
  if (sc.length < 4) return null;
  let k = 0;
  for (let i = sc.length - 1; i >= 1; i--) {
    const best = Math.max(...sc.slice(0, i));
    if (sc[i] <= best * 1.005) k++; else break;
  }
  if (k < 3) return null;
  const last = lastEntry(exId), top = last ? Math.max(...working(last.entry.sets).map((x) => num(x.kg) || 0)) : 0;
  return { k, top };
}
function deloadKg(exId, top) {
  const step = exSet(exId).step || (top < 15 ? 1.25 : 2.5);
  return Math.max(step, Math.round((top * 0.9) / step) * step);
}
function suggestion(exId) {
  const e = EX(exId); if (e.kind === 'time') return null;
  const last = lastEntry(exId); if (!last) return null;
  const ws = working(last.entry.sets), [lo, hi] = repRange(exId);
  const top = Math.max(...ws.map((x) => x.kg || 0)), atTop = ws.filter((x) => (x.kg || 0) === top);
  const rirs = atTop.filter((x) => x.rir != null).map((x) => x.rir);
  const easy = rirs.length && rirs.length === atTop.length && Math.min(...rirs) >= 3 && atTop.every((x) => x.reps >= lo);
  const reached = atTop.every((x) => x.reps >= hi) || easy;
  if (e.kind === 'bw' && !top) {
    return reached ? { kg: null, up: true, head: 'Zusatzgewicht nehmen', why: `Letztes Mal alle Sätze ${hi}+ Wdh. Nimm z. B. 2,5 kg dazu oder bleib bei mehr Wiederholungen.` }
      : { kg: null, up: false, head: `Ziel: ${lo}–${hi} Wdh.`, why: `Letztes Mal ${ws.map((x) => x.reps).join(', ')}. Versuch bei einem Satz eine mehr.` };
  }
  const step = exSet(exId).step || (top < 15 ? 1.25 : 2.5);
  if (reached) return { kg: top + step, up: true, head: `${fmtKg(top + step)} kg · ${lo}–${hi} Wdh.`, why: easy && !atTop.every((x) => x.reps >= hi) ? `Letztes Mal war bei ${fmtKg(top)} kg noch viel drin (3+ Wdh. übrig) – Zeit für mehr Gewicht.` : `Letztes Mal alle Sätze mit ${fmtKg(top)} kg ${hi}+ Wdh. – Zeit für mehr Gewicht.` };
  return { kg: top, up: false, head: `${fmtKg(top)} kg · ${lo}–${hi} Wdh.`, why: `Letztes Mal ${atTop.map((x) => x.reps).join(', ')} Wdh. Bleib beim Gewicht, bis alle Sätze ${hi} schaffen.` };
}
/* ---------- Klimmzug-Programm ----------
   Gespeichert in den Übungs-Einstellungen (wird mit abgeglichen): DB.exs.pullup.prog = { max, goal, at, log: [{ d, max }] }.
   Tag A = Haupttag, Tag B = kurzer Zusatztag, Tag W = lockere Klimmzüge im Warm-up.
   Beim Speichern merkt sich der Eintrag pg = { t: 'A'|'B'|'W', ok }.
   Jeder geschaffte Tag hebt das nächste Ziel desselben Tages um eine Stufe. */
const PULL = ['pullup', 'pullupneg'];
const pullProg = () => exSet('pullup').prog || null;
const PULL_DAY = { A: 'Haupttag', B: 'Kurzer Zusatztag', W: 'Warm-up' };
const pullEntries = (since) => DB.sessions.filter((x) => !since || new Date(x.date) > new Date(since)).flatMap((x) => x.entries.filter((en) => PULL.includes(en.ex)).map((en) => ({ en, date: x.date })));
const freeReps = (en) => (en.ex === 'pullup' ? Math.max(0, ...working(en.sets).filter((x) => !x.kg).map((x) => x.reps || 0)) : 0);
/* Heutiges Ziel: { ex, reps: [je Satz], kg, rest } */
function pullTarget(t) {
  const p = pullProg(); if (!p) return null;
  const M = p.max, lvl = pullEntries(p.at).filter(({ en }) => en.pg && en.pg.t === t && en.pg.ok).length;
  let ex = 'pullup', n, base, cap, maxSets = 8, kg = 0;
  if (t === 'W') {   // Warm-up: etwa die Hälfte vom Maximum, damit danach noch Kraft fürs Training da ist
    if (!M) { ex = 'pullupneg'; n = base = 2; cap = maxSets = 3; }
    else { n = M < 2 ? 2 : 3; base = Math.min(12, Math.max(1, Math.floor(M * 0.5))); cap = Math.max(base, Math.min(12, Math.floor(M * 0.6))); maxSets = n + 1; }
  } else if (!M) { ex = 'pullupneg'; n = t === 'A' ? 4 : 3; base = t === 'A' ? 3 : 2; cap = 5; maxSets = 5; }
  else if (M < 5) { n = t === 'A' ? 6 : 5; base = Math.max(1, Math.floor(M * (t === 'A' ? 0.6 : 0.5))); cap = Math.max(1, M - 1); }
  else if (M < 10) { n = t === 'A' ? 5 : 4; base = Math.round(M * (t === 'A' ? 0.65 : 0.5)); cap = M - 1; }
  else if (t === 'A') {
    const w = DB.body.length ? num(DB.body[DB.body.length - 1].kg) : null, bw = w || 75;
    n = 4; base = cap = 5; maxSets = 4;
    kg = Math.max(2.5, Math.floor(bw * ((1 + M / 30) / (1 + 7 / 30) - 1) / 2.5) * 2.5) + 2.5 * lvl;   // 5 Wdh. mit etwa 2 in Reserve (Epley)
  } else { n = 4; base = Math.round(M * 0.55); cap = M - 2; }
  const reps = Array(n).fill(base);
  if (!kg) for (let k = 0; k < lvl; k++) { const j = reps.findIndex((x) => x === Math.min(...reps)); if (reps[j] < cap) reps[j]++; else if (reps.length < maxSets) reps.push(base); }
  return { ex, reps, kg, rest: { A: 150, B: 75, W: 60 }[t] };
}
const pullText = (g) => `${g.reps.every((x) => x === g.reps[0]) ? `${g.reps.length} × ${g.reps[0]}` : g.reps.join(', ')}${g.kg ? ` mit +${fmtKg(g.kg)} kg` : ''}`;
/* Neuer Test: nach 8 Einheiten (12, wenn es nur Warm-ups waren), nach 5 Wochen oder wenn ein Satz schon deutlich besser war */
function pullTestDue() {
  const p = pullProg(); if (!p) return false;
  const es = pullEntries(p.at);
  return es.reduce((a, { en }) => a + (en.pg && en.pg.t === 'W' ? 2 / 3 : 1), 0) >= 7.99 || (es.length >= 3 && Date.now() - new Date(p.at) > 35 * 864e5) || Math.max(0, ...es.map(({ en }) => freeReps(en))) >= p.max + 2;
}
const pullDay = (it) => (it.pull || (it.extra ? 'B' : 'A'));
function pullApply(it, t) {
  const g = pullTarget(t); if (!g) return;
  it.ex = g.ex; it.pull = t; it.skip = false; delete it.all;
  it.sets = it.sets.filter((x) => x.done || x.w).concat(g.reps.map((n) => ({ kg: g.kg ? fmtKg(g.kg) : '', reps: '', pr: String(n), done: false })));
}
function pullMet(it) {
  if (!it.pull) return null;
  if (it.pg) return it.pg;
  const g = pullTarget(it.pull); if (!g || g.ex !== it.ex) return null;
  const d = working(doneSets(it)).filter((x) => (num(x.kg) || 0) >= g.kg).map((x) => num(x.reps) || 0).sort((a, b) => b - a), want = g.reps.slice().sort((a, b) => b - a);
  return { t: it.pull, ok: want.every((x, i) => (d[i] || 0) >= x) };
}
function pullBar(p) {
  const first = p.log[0].max, pct = p.goal > first ? Math.max(0, Math.min(100, Math.round((p.max - first) / (p.goal - first) * 100))) : 100;
  return `<div class="between small num"><span>Start ${first}</span><span>Jetzt <b>${p.max}</b></span><span>Ziel ${p.goal}</span></div><div class="fbar"><i style="width:${pct}%"></i></div>`;
}
/* Karte in der Übung. it = Eintrag im laufenden Training, sonst null (Übungsblatt) */
function pullCard(it) {
  const p = pullProg();
  if (!p) return `<div class="pcard"><span class="label red">Klimmzug-Programm</span><b class="phead">Wie viele schaffst du?</b><span class="small">Mach einen Test, dann sagt dir Lift jedes Mal, wie viele Sätze und Wiederholungen dran sind.</span><button class="btn sec" data-a="pulltest">Test eintragen</button></div>`;
  const due = pullTestDue(), t = it ? pullDay(it) : 'A', g = pullTarget(t), fresh = it && !it.sets.some((x) => x.done && !x.w), set = it && it.pull && it.ex === g.ex;
  const line = (d) => `<div class="between"><span class="small">${PULL_DAY[d]}</span><b class="num">${pullText(pullTarget(d))}</b></div>`;
  return `<div class="pcard"><div class="between"><span class="label red">Klimmzug-Programm</span><button class="plink" data-a="pulltest">${due ? '' : 'Test ändern'}</button></div>
    ${pullBar(p)}
    ${due ? `<b class="phead">Zeit für einen neuen Test</b><span class="small">Aufwärmen, dann einmal so viele saubere Klimmzüge wie möglich. Danach passt Lift dein Programm an.</span><button class="btn sec" data-a="pulltest">Test eintragen</button>` : ''}
    ${it ? (fresh && !it.skip ? `<div class="row"><span class="col grow"><span class="small">${PULL_DAY[t]}${g.ex === 'pullupneg' ? ' · langsam ablassen' : ''}</span><b class="phead num">${pullText(g)}</b></span>${set ? `<span class="inplan">${ic('check', 's')}Übernommen</span>` : '<button class="mini" data-a="pulluse">Übernehmen</button>'}</div><span class="small">${g.ex === 'pullupneg' ? 'Oben starten, fünf Sekunden runter.' : t === 'W' ? 'Locker bleiben, du brauchst die Kraft noch.' : 'Ein bis zwei Wiederholungen Reserve lassen.'} Pause etwa ${t === 'A' ? '2 bis 3 Minuten' : '1 Minute'}.</span>` : '')
    : `${line('A')}${line(warmOn() ? 'W' : 'B')}<span class="small">${g.ex === 'pullupneg' ? 'Negative Klimmzüge: oben starten, fünf Sekunden runter. ' : ''}Schaffst du alles, wird es beim nächsten Mal etwas mehr.</span>`}</div>`;
}
/* Vor dem Start: kurzer Zusatztag, wenn heute keine Klimmzüge drin sind und die letzten mindestens 2 Tage her sind */
function pullExtra(A) {
  const p = pullProg(); if (!A.pre || !p || A.warm || A.items.concat(A.cut || []).some((x) => PULL.includes(x.ex))) return '';
  const es = pullEntries(), l = es[es.length - 1];
  if (l && (startOfDay(new Date()) - startOfDay(l.date)) / 864e5 < 1.5) return '';
  const g = pullTarget('B');
  return `<div class="pcard"><div class="row"><span class="col grow"><span class="label red">Klimmzüge dazu?</span><b class="phead num">${pullText(g)}</b><span class="small">${g.ex === 'pullupneg' ? 'Langsam ablassen, d' : 'D'}auert etwa 5 bis 10 Minuten und kommt als Erstes.</span></span><button class="mini" data-a="pulladd">Dazu</button></div></div>`;
}
function sheetPullTest(sh) {
  const goals = [...new Set([1, 5, 8, 10, 12, 15, 20, 25, 30, sh.goal])].filter((x) => x > sh.max).sort((a, b) => a - b).slice(0, 5);
  if (!goals.includes(sh.goal)) sh.goal = goals.find((x) => x >= sh.max + 3) || goals[goals.length - 1] || sh.max + 5;
  return `<div class="between" style="align-items:flex-start"><div class="col" style="gap:4px"><span class="label">Klimmzug-Test</span><h1 class="h2">Wie viele am Stück?</h1></div><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <p class="body">Nur saubere zählen: unten Arme lang, oben Kinn über der Stange, kein Schwung. Null ist auch völlig in Ordnung.</p>
    <div class="optrow"><b>Saubere Klimmzüge</b><div class="stepper"><button data-a="pullmax" data-d="-1" aria-label="Weniger">${ic('minus', 's')}</button><b class="num">${sh.max}</b><button data-a="pullmax" data-d="1" aria-label="Mehr">${ic('plus', 's')}</button></div></div>
    <span class="label">Dein Ziel</span><div class="chips wrap">${goals.map((x) => `<button class="chip ${x === sh.goal ? 'on' : ''}" data-a="pullgoal" data-v="${x}">${x}</button>`).join('')}</div>
    <button class="btn" data-a="pullsave">${pullProg() ? 'Speichern' : 'Programm starten'}</button>
    ${pullProg() ? '<button class="btn danger" data-a="pulloff">Programm beenden</button>' : ''}`;
}
/* ---------- Tipps unter jeder Übung ---------- */
function tipsBlock(e) {
  if (PULL.includes(e.id)) {
    const p = pullProg(), M = p ? p.max : null, fits = (x) => M != null && (x.from != null || x.to != null) && M >= (x.from || 0) && M <= (x.to ?? 999);
    const ok = PULL_TIPS.filter((x) => M == null || (M >= (x.from || 0) && M <= (x.to ?? 999)));
    const list = ok.filter(fits).concat(ok.filter((x) => !fits(x))), show = UI.tipsAll ? list : list.slice(0, 5);
    return `<section class="tips"><h2 class="tiph">So schaffst du viel mehr Klimmzüge</h2>
      <ol class="ptips">${show.map((x) => `<li><b>${esc(x.t)}</b>${fits(x) ? '<span class="ftag">Passt zu deinem Stand</span>' : ''}<p>${esc(x.x)}${x.url ? ` <a href="${x.url}" target="_blank" rel="noopener">Zur Studie</a>` : ''}</p></li>`).join('')}</ol>
      ${list.length > 5 ? `<button class="btn sec" data-a="tipsall">${UI.tipsAll ? 'Weniger zeigen' : `Alle ${list.length} Tipps zeigen`}</button>` : ''}</section>`;
  }
  const t = TIPS[e.id] || TIPS_ANY;
  return `<section class="tips"><h2 class="tiph">Tipps</h2><dl>${[['So geht’s', t[0]], ['Häufiger Fehler', t[1]], ['So wirst du stärker', t[2]]].map(([h, x]) => `<div><dt>${h}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl></section>`;
}
/* ---------- Konto & Abgleich ----------
   Lift speichert immer zuerst auf dem Gerät. Ist man angemeldet, gleicht es im Hintergrund mit der Cloud ab:
   Trainings einzeln (das neuere gewinnt, Löschungen werden mitgenommen), Pläne/Einstellungen als Ganzes (das neuere gewinnt). */
const SYNC = { busy: false, again: false, timer: null, err: null, state: '' };
const cloud = () => window.LiftCloud || null;
function scheduleSync(ms = 2500) { const C = cloud(); if (!C || !C.user) return; clearTimeout(SYNC.timer); SYNC.timer = setTimeout(syncNow, ms); }
async function syncNow() {
  const C = cloud(); if (!C || !C.user) return;
  if (SYNC.busy) { SYNC.again = true; return; }
  SYNC.busy = true; SYNC.state = 'läuft';
  try {
    const first = DB.sync.uid !== C.user.uid;
    if (first) DB.sync = { uid: C.user.uid, metaAt: DB.sync.metaAt || 0, lastPull: 0, pushedAt: 0 };
    const r = await C.pull(DB.sync.lastPull || 0);
    let changed = false;
    // Einstellungen: Beim ersten Verbinden gewinnt die Cloud, falls dort schon etwas liegt. Danach das Neuere.
    if (r.meta && (first || r.meta.at > (DB.sync.metaAt || 0))) {
      META.forEach((k) => { if (r.meta.data[k] !== undefined) DB[k] = r.meta.data[k]; });
      DB.settings = Object.assign({ rest: 90, goal: 3 }, DB.settings);
      DB.sync.metaAt = r.meta.at; lastMeta = JSON.stringify(metaData()); changed = true;
    }
    const tomb = new Map(DB.tomb.map((t) => [t.id, t.u]));
    for (const rs of r.sessions) {
      rs.u = rs.u || 0;
      const i = DB.sessions.findIndex((x) => x.id === rs.id), lu = i >= 0 ? (DB.sessions[i].u || 0) : (tomb.get(rs.id) ?? -1);
      if (rs.deleted) {
        if (i >= 0 && lu <= rs.u) { DB.sessions.splice(i, 1); changed = true; }
        if (!tomb.has(rs.id)) { DB.tomb.push({ id: rs.id, u: rs.u }); tomb.set(rs.id, rs.u); }
      } else if (rs.u > lu) {
        if (i >= 0) DB.sessions[i] = rs; else DB.sessions.push(rs);
        changed = true;
      }
    }
    if (changed) DB.sessions.sort((a, b) => new Date(a.date) - new Date(b.date));
    const since = first ? -1 : (DB.sync.pushedAt || 0), t0 = Date.now();
    const out = DB.sessions.filter((x) => (x.u || 0) > since).concat(DB.tomb.filter((x) => x.u > since).map((x) => ({ id: x.id, u: x.u, deleted: true })));
    const meta = (!r.meta || (DB.sync.metaAt || 0) > r.meta.at) ? { data: metaData(), at: DB.sync.metaAt || t0 } : null;
    if (meta && !DB.sync.metaAt) DB.sync.metaAt = meta.at;
    if (out.length || meta) await C.push(meta, out);
    DB.tomb = DB.tomb.filter((x) => t0 - x.u < 90 * 864e5);
    Object.assign(DB.sync, { pushedAt: t0, lastPull: r.now, lastOk: Date.now() });
    SYNC.err = null; SYNC.state = 'ok'; store();
    if (changed && (!UI.page || UI.page.type !== 'train')) render();
    else if (UI.sheet && UI.sheet.type === 'settings') render();
  } catch (e) {
    SYNC.err = (e && e.code) || (e && e.message) || 'Fehler'; SYNC.state = 'fehler';
    if (UI.sheet && UI.sheet.type === 'settings') render();
  } finally {
    SYNC.busy = false;
    if (SYNC.again) { SYNC.again = false; scheduleSync(500); }
  }
}
function authError(e) {
  const c = (e && e.code) || '';
  return ({ 'auth/invalid-credential': 'E-Mail oder Passwort stimmt nicht.', 'auth/wrong-password': 'E-Mail oder Passwort stimmt nicht.', 'auth/user-not-found': 'Zu dieser E-Mail gibt es kein Konto.',
    'auth/email-already-in-use': 'Mit dieser E-Mail gibt es schon ein Konto. Melde dich an.', 'auth/weak-password': 'Das Passwort braucht mindestens 6 Zeichen.',
    'auth/invalid-email': 'Die E-Mail-Adresse sieht nicht richtig aus.', 'auth/network-request-failed': 'Keine Verbindung. Versuch es gleich noch mal.',
    'auth/too-many-requests': 'Zu viele Versuche. Warte kurz und versuch es dann noch mal.', 'auth/missing-password': 'Gib ein Passwort ein.' })[c] || 'Das hat nicht geklappt. Versuch es noch mal.';
}
window.liftCloudReady = () => {
  const C = cloud();
  if (C) C.onChange = () => { if (C.user) syncNow(); render(); };
  render();
};
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') scheduleSync(300); });

/* ---------- Statistik ---------- */
function weekStart(d) { d = startOfDay(d); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; }
function sessionsInWeek(ref) { const a = weekStart(ref), b = new Date(a); b.setDate(a.getDate() + 7); return DB.sessions.filter((x) => { const d = new Date(x.date); return d >= a && d < b; }); }
function weekSets(ref = new Date()) {
  const m = {};
  for (const se of sessionsInWeek(ref)) for (const en of se.entries) { const mu = EX(en.ex).muscle; if (mu) m[mu] = (m[mu] || 0) + working(en.sets).length; }
  return m;
}
/* Serie: Wochen am Stück mit mindestens so vielen Trainingstagen wie das Wochenziel. Die laufende Woche bricht die Serie nicht. */
function streak() {
  const goal = DB.settings.goal || 3, days = (ref) => new Set(sessionsInWeek(ref).map((x) => dayKey(x.date))).size;
  const now = new Date(), thisWeek = days(now);
  let weeks = thisWeek >= goal ? 1 : 0; const d = weekStart(now);
  for (let k = 0; k < 520; k++) { d.setDate(d.getDate() - 7); if (days(d) >= goal) weeks++; else break; }
  return { goal, thisWeek, weeks };
}
/* Bestwert je Training für die Fortschrittskurve */
function e1rm(entry) { return Math.max(0, ...working(entry.sets).map((x) => (num(x.kg) || 0) * (1 + (num(x.reps) || 0) / 30))); }
function bestE1rm(exId) { let b = 0; for (const se of DB.sessions) { const en = se.entries.find((x) => x.ex === exId); if (en) b = Math.max(b, e1rm(en)); } return b; }
function exHistory(exId) {
  const kind = EX(exId).kind, out = [];
  for (const se of DB.sessions) {
    const en = se.entries.find((x) => x.ex === exId); if (!en) continue;
    const ws = working(en.sets); if (!ws.length) continue;
    const top = Math.max(...ws.map((x) => x.kg || 0));
    const y = kind === 'time' ? Math.max(...ws.map((x) => x.reps)) : kind === 'bw' && !top ? Math.max(...ws.map((x) => x.reps)) : top;
    out.push({ d: new Date(se.date), y, entry: en });
  }
  return out;
}
/* Linien-Diagramm als SVG (ohne Bibliothek) */
function lineChart(pts, unit) {
  if (pts.length < 2) return '';
  const W = 320, H = 130, L = 8, R = 8, T = 18, B = 22;
  const ys = pts.map((p) => p.y), lo = Math.min(...ys), hi = Math.max(...ys), span = hi - lo || 1;
  const t0 = +pts[0].d, t1 = +pts[pts.length - 1].d, ts = t1 - t0 || 1;
  const X = (p) => L + (+p.d - t0) / ts * (W - L - R), Y = (p) => T + (1 - (p.y - lo) / span) * (H - T - B);
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p).toFixed(1)},${Y(p).toFixed(1)}`).join('');
  const area = `${path}L${X(pts[pts.length - 1]).toFixed(1)},${H - B}L${X(pts[0]).toFixed(1)},${H - B}Z`;
  const lab = (v) => (unit === 's' ? fmtClock(v) : fmtKg(v) + (unit ? ' ' + unit : ''));
  const last = pts[pts.length - 1], f = (d) => `${d.getDate()}.${d.getMonth() + 1}.`;
  return `<svg class="lchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Verlauf von ${lab(pts[0].y)} bis ${lab(last.y)}">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF3B3B" stop-opacity=".28"/><stop offset="1" stop-color="#FF3B3B" stop-opacity="0"/></linearGradient></defs>
    <line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="#2A2A30"/>
    <path d="${area}" fill="url(#lg)"/><path d="${path}" fill="none" stroke="#FF3B3B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
    ${pts.length <= 24 ? pts.map((p) => `<circle cx="${X(p).toFixed(1)}" cy="${Y(p).toFixed(1)}" r="2.6" fill="#0B0B0D" stroke="#FF3B3B" stroke-width="1.6"/>`).join('') : ''}
    <text x="${W - R}" y="${Math.max(12, Y(last) - 8).toFixed(1)}" text-anchor="end" class="tl">${esc(lab(last.y))}</text>
    <text x="${L}" y="${H - 6}" class="td">${f(pts[0].d)}</text><text x="${W - R}" y="${H - 6}" text-anchor="end" class="td">${f(last.d)}</text>
    ${hi !== lo ? `<text x="${L}" y="12" class="td">${esc(lab(hi))} max</text>` : ''}</svg>`;
}
/* Scheiben pro Seite */
function plates(total, bar) {
  let side = (total - bar) / 2; const out = [];
  if (side < 0) return { out, rest: side * 2 };
  for (const p of [25, 20, 15, 10, 5, 2.5, 1.25]) while (side >= p - 1e-9) { out.push(p); side -= p; }
  return { out, rest: Math.round(side * 2 * 100) / 100 };
}
function planMuscles(plan) { return [...new Set(plan.items.map((i) => EX(i.ex).muscle).filter(Boolean))]; }
function nextPlan() {
  if (!DB.plans.length) return null;
  const last = [...DB.sessions].reverse().find((s) => DB.plans.some((p) => p.id === s.planId));
  if (!last) return DB.plans[0];
  const i = DB.plans.findIndex((p) => p.id === last.planId);
  return DB.plans[(i + 1) % DB.plans.length];
}
function planLast(plan) { const s = [...DB.sessions].reverse().find((x) => x.planId === plan.id); return s ? ago(s.date) : 'noch nie'; }

/* ---------- Oberfläche: Zustand ---------- */
const UI = { tab: 'heute', page: null, sheet: null, sel: null, pool: { q: '', muscle: 'Alle', mine: true }, month: null, toast: null };
let toastTimer = null;
function toast(msg) { UI.toast = msg; clearTimeout(toastTimer); toastTimer = setTimeout(() => { UI.toast = null; const t = $('.toast'); if (t) t.remove(); }, 2200); }

/* ---------- Bausteine ---------- */
function thumb(e) { return `<span class="thumb">${e.img ? `<img src="${imgA(e)}" alt="" loading="lazy">` : ic('bell')}</span>`; }
function studyBadge(e, act = true) { return e.study ? `<${act ? 'button' : 'span'} class="badge" ${act ? `data-a="study" data-ex="${e.id}"` : ''}>${ic('flask', 'xs')}Studie</${act ? 'button' : 'span'}>` : ''; }
function stage(e, h) {
  return `<div class="stage" style="height:${h}px">${e.img ? `<img src="${imgA(e)}" alt="${esc(e.name)}"><img class="b" src="${imgB(e)}" alt="">` : `<div class="noimg">${ic('bell')}Bild folgt</div>`}
    ${e.focus || e.muscle ? `<span class="tag"><i class="dot"></i>${esc(e.focus || e.muscle)}</span>` : ''}</div>`;
}
function focusRow(e) {
  if (!e.focus) return '';
  return `<div class="focusrow"><span class="label">Trainiert</span><div class="fchips"><span class="fchip">${esc(e.focus)}</span>${(e.also || []).map((m) => `<span class="fchip s">${esc(m)}</span>`).join('')}</div></div>`;
}
function thumbs(ids) {
  const withImg = ids.map(EX).filter((e) => e.img).slice(0, 2);
  const more = ids.length - withImg.length;
  return `<span class="thumbs">${withImg.map((e) => `<span><img src="${imgA(e)}" alt=""></span>`).join('')}${more > 0 ? `<span>+${more}</span>` : ''}</span>`;
}

/* ---------- Heute ---------- */
const WDLONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
function lastShort(e, last) {
  const ws = working(last.entry.sets); if (!ws.length) return '';
  if (e.kind === 'time') return fmtClock(Math.max(...ws.map((x) => x.reps)));
  const top = Math.max(...ws.map((x) => x.kg || 0));
  return e.kind === 'bw' && !top ? `${Math.max(...ws.map((x) => x.reps))} Wdh.` : `${fmtKg(top)} kg`;
}
function viewHeute() {
  const next = nextPlan();
  if (!UI.sel || !DB.plans.some((p) => p.id === UI.sel)) UI.sel = next ? next.id : null;
  const sel = DB.plans.find((p) => p.id === UI.sel);
  const now = new Date();
  const k = streak();
  const bars = Array.from({ length: k.goal }, (_, i) => `<i class="${i < k.thisWeek ? 'on' : ''}"></i>`).join('');
  const run = running(), dr = sel && preparedFor(sel) ? DB.active : null;
  const resume = run ? `<button class="card banner" data-a="resume">${ic('play')}<span class="col grow"><b>${DB.active.editId ? 'Bearbeiten offen' : DB.active.backdate ? 'Nachtrag offen' : 'Training läuft'}: ${esc(DB.active.planName)}</b><span class="small">Tippen zum Fortsetzen</span></span>${ic('next')}</button>` : '';
  const hint = cloud() && !cloud().user && DB.sessions.length && !DB.sync.hintOff ? `<div class="card banner cloudhint">${ic('cloud')}<button class="col grow" style="text-align:left" data-a="auth"><b>Trainings sichern</b><span class="small">Mit einem Konto gehen deine Daten nicht verloren.</span></button><button class="iconbtn plain" data-a="hintoff" aria-label="Hinweis ausblenden">${ic('x', 's')}</button></div>` : '';
  let list = '', title;
  if (sel) {
    title = `${esc(sel.name)}<br><span>${next && sel.id === next.id ? 'ist dran.' : 'heute.'}</span>`;
    const its = dr ? dr.items.filter((x) => !x.warm).map((x) => ({ ex: x.ex, sets: x.sets.length })) : sel.items;
    list = its.slice(0, 4).map((it) => {
      const e = EX(it.ex), last = lastEntry(e.id), sg = suggestion(e.id), [lo, hi] = repRange(e.id);
      const top = last ? Math.max(...working(last.entry.sets).map((x) => x.kg || 0)) : 0;
      const sub = `${it.sets} × ${e.kind === 'time' ? 'Zeit' : lo + '–' + hi}${last ? ' · zuletzt ' + lastShort(e, last) : ''}`;
      const up = sg && sg.up && sg.kg != null && top ? `<b class="up num">+${fmtKg(sg.kg - top)}</b>` : plateau(e.id) && !(PULL.includes(e.id) && pullProg()) ? '<span class="flatbadge">Stillstand</span>' : '';
      return `<button class="hrow" data-a="ex" data-ex="${e.id}">${thumb(e)}<span class="col grow"><span class="name ell">${esc(e.name)}</span><span class="small ell">${sub}</span></span>${up}</button>`;
    }).join('');
    const wm = dr ? warmMin(dr) : warmMinPlan(sel), mins = estMin(its.reduce((a, x) => a + x.sets, 0), wm);
    const more = its.length > 4 ? `+ ${its.length - 4} weitere · ` : '';
    list = its.length ? `<div class="hlist">${list}</div><p class="small">${more}ca. ${mins} min${wm ? ' mit Warm-up' : ''}</p>`
      : `<p class="sub">Dieser Plan hat noch keine Übungen.</p><button class="btn sec" data-a="openplan" data-id="${sel.id}">Übungen hinzufügen</button>`;
  } else {
    title = `Leg<br><span>los.</span>`;
    list = `<p class="sub">Leg zuerst einen Plan an, zum Beispiel Push, Pull und Beine.</p><button class="btn sec" data-a="newplan">${ic('plus', 's')}Ersten Plan anlegen</button>`;
  }
  const body = `
    <div class="top"><div class="logo">LIFT<i>.</i></div><button class="iconbtn" data-a="settings" aria-label="Einstellungen">${ic('set')}</button></div>
    <div class="col" style="gap:6px"><span class="label">${WDLONG[(now.getDay() + 6) % 7]}, ${now.getDate()}. ${MONTHS[now.getMonth()]}</span><h1 class="hero">${title}</h1></div>
    <button class="streak" data-a="goalsheet"><span class="dots">${bars}</span><span class="grow">${k.thisWeek >= k.goal ? '<b>Wochenziel geschafft</b>' : `<b>${k.thisWeek} von ${k.goal}</b> diese Woche`}${k.weeks ? ` · ${k.weeks} ${k.weeks === 1 ? 'Woche' : 'Wochen'} am Stück` : ''}</span></button>
    ${resume}${recapBanner()}${hint}
    ${list}`;
  const foot = run ? `<div class="foot row"><button class="btn" data-a="resume">${DB.active.backdate ? 'Weiter eintragen' : 'Weiter trainieren'}</button></div>`
    : sel ? `<div class="foot row"><button class="btn" data-a="start" data-id="${sel.id}">Training starten</button><button class="iconbtn big" data-a="plans" aria-label="Anderen Plan wählen">${ic('swap')}</button></div>`
    : `<div class="foot row"><button class="btn" data-a="free">Freies Training</button></div>`;
  return { body, foot };
}
function sheetPlans() {
  return `<div class="between" style="align-items:center"><h1 class="h2">Plan wählen</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <div class="list">${DB.plans.map((p) => `<button class="card plan ${p.id === UI.sel ? 'on' : ''}" data-a="sel" data-id="${p.id}">${thumbs(p.items.map((i) => i.ex))}<span class="col grow"><span class="name ell">${esc(p.name)}</span><span class="small ell">${p.items.length === 1 ? '1 Übung' : p.items.length + ' Übungen'} · ${planLast(p)}</span></span><span class="radio ${p.id === UI.sel ? 'on' : ''}">${p.id === UI.sel ? ic('check', 's') : ''}</span></button>`).join('')}</div>
    <button class="btn sec" data-a="free">Freies Training ohne Plan</button>`;
}

/* ---------- Pläne ---------- */
function viewPlaene() {
  const rows = DB.plans.map((p) => `
    <button class="card plan" data-a="openplan" data-id="${p.id}">
      ${thumbs(p.items.map((i) => i.ex))}
      <span class="col grow"><span class="name ell">${esc(p.name)}</span><span class="small ell">${p.items.length === 1 ? '1 Übung' : p.items.length + ' Übungen'} · ${esc(planMuscles(p).join(', ') || 'noch leer')}</span></span>
      ${ic('next')}
    </button>`).join('');
  return { body: `
    <div class="top"><h1 class="h1">Pläne</h1><button class="iconbtn red" data-a="newplan" aria-label="Neuer Plan">${ic('plus')}</button></div>
    <p class="sub">Ein Plan ist ein Trainingstag. Die Reihenfolge hier bestimmt, welcher Tag als nächster vorgeschlagen wird.</p>
    <div class="stack">${rows || '<div class="empty">Noch kein Plan.</div>'}</div>` };
}

function planTips(plan) {
  const ids = plan.items.map((i) => i.ex);
  const muscles = planMuscles(plan);
  const tips = [];
  for (const e of EXERCISES) {
    if (!e.study || !muscles.includes(e.muscle)) continue;
    const st = STUDIES[e.study];
    let title = e.name, text = st.short, swapFrom = null;
    if (e.id === 'ohtri' && ids.includes('pushdown') && !ids.includes('ohtri')) { title = 'Overhead statt Pushdowns'; swapFrom = 'pushdown'; }
    if (e.id === 'calfraise' && ids.includes('calfseated') && !ids.includes('calfraise')) { title = 'Wadenheben stehend statt sitzend'; swapFrom = 'calfseated'; }
    tips.push({ e, title, text, inPlan: ids.includes(e.id), swapFrom });
  }
  tips.sort((a, b) => (a.inPlan - b.inPlan) || ((b.swapFrom ? 1 : 0) - (a.swapFrom ? 1 : 0)));
  return tips.slice(0, 4);
}
function viewPlan(plan) {
  const rows = plan.items.map((it, i) => {
    const e = EX(it.ex);
    return `<div class="card exrow ${it.link && plan.items[i + 1] ? 'linked' : ''} ${i && plan.items[i - 1].link ? 'linked2' : ''}" data-row="${i}">
      <span class="handle" data-drag="${i}" aria-label="Verschieben">${ic('grip', 's')}</span>
      <button class="row grow" data-a="planrow" data-i="${i}" style="text-align:left">
        ${thumb(e)}<span class="col grow"><span class="name ell">${esc(e.name)}</span><span class="small">${it.sets} Sätze · ${esc(e.focus || e.muscle)}${it.link && plan.items[i + 1] ? ' · <span style="color:var(--redtext)">Supersatz ↓</span>' : ''}</span></span>
      </button>
      ${studyBadge(e)}
    </div>`;
  }).join('');
  const tips = planTips(plan).map((t) => `
    <div class="tipcard"><button class="col grow" style="text-align:left" data-a="study" data-ex="${t.e.id}"><span class="t">${esc(t.title)}</span><span class="small" style="line-height:1.4">${esc(t.text)}</span></button>
      ${t.inPlan ? `<span class="inplan">${ic('check', 's')}Im Plan</span>` : t.swapFrom ? `<button class="mini" data-a="tipswap" data-ex="${t.e.id}" data-from="${t.swapFrom}">Tauschen</button>` : `<button class="mini" data-a="tipadd" data-ex="${t.e.id}">Hinzufügen</button>`}
    </div>`).join('');
  return { body: `
    <div class="top" style="margin:0 -12px"><button class="textbtn" data-a="back">${ic('back')}Pläne</button><button class="textbtn red" data-a="back">Fertig</button></div>
    <div class="col"><input class="nameinput" value="${esc(plan.name)}" data-i="planname" aria-label="Name des Plans" placeholder="Name" enterkeyhint="done">
      <p class="small" style="font-size:14px">${esc(planMuscles(plan).join(', ') || 'Noch keine Übungen')}${plan.items.length ? ` · ca. ${Math.round(plan.items.reduce((a, i) => a + i.sets, 0) * 3.2 / 5) * 5} min` : ''}</p></div>
    <div class="between" style="margin-top:4px"><span class="label">Deine Übungen · ${plan.items.length}</span><span class="small" style="font-size:12px">Am Griff ziehen zum Sortieren</span></div>
    <div class="stack8" id="planrows" style="margin:-8px -4px 0">${rows}
      <button class="btn ghost" data-a="pick" data-mode="add" data-ctx="plan">${ic('plus', 's')}Übung aus dem Pool</button></div>
    ${tips ? `<div class="row" style="gap:8px;margin-top:6px;color:var(--red)">${ic('flask', 's')}<span class="label">Studien-Tipps für ${esc(plan.name)}</span></div><div class="stack8" style="margin:-8px -4px 0">${tips}</div>` : ''}
    <button class="btn danger" data-a="delplan">Plan löschen</button>` };
}

/* ---------- Übungen (Pool) ---------- */
function filterEx({ q, muscle, mine }) {
  const s = q.trim().toLowerCase();
  return allEx().filter((e) => (!mine || isMine(e.id)) && (muscle === 'Alle' || e.muscle === muscle) && (!s || e.name.toLowerCase().includes(s)))
    .sort((a, b) => (isMine(b.id) - isMine(a.id)) || (b.img - a.img));
}
function viewPool() {
  const f = UI.pool;
  const list = filterEx(f);
  const tiles = list.map((e) => `
    <button class="tile" data-a="ex" data-ex="${e.id}">
      <span class="pic">${e.img ? `<img src="${imgA(e)}" alt="" loading="lazy">` : `<span class="noimg">${ic('bell')}Bild folgt</span>`}
        ${e.study ? `<span class="badge">${ic('flask', 'xs')}Studie</span>` : ''}
        <span class="radio ${isMine(e.id) ? 'on' : ''}" data-a="togglemine" data-ex="${e.id}" role="checkbox" aria-checked="${isMine(e.id)}" aria-label="In meinem Pool">${isMine(e.id) ? ic('check', 'xs') : ''}</span></span>
      <span class="name ell">${esc(e.name)}</span><span class="small">${esc(e.focus || e.muscle)}</span>
    </button>`).join('');
  const all = allEx();
  return { body: `
    <div class="top"><h1 class="h1">Übungen</h1><button class="iconbtn red" data-a="newex" aria-label="Eigene Übung anlegen">${ic('plus')}</button></div>
    <label class="search">${ic('search', 's')}<input type="search" placeholder="Übung suchen" value="${esc(f.q)}" data-i="poolq" aria-label="Übung suchen"></label>
    <div class="chips">${['Alle'].concat(MUSCLES).map((m) => `<button class="chip ${f.muscle === m ? 'on' : ''}" data-a="poolmuscle" data-m="${m}">${m}</button>`).join('')}</div>
    <div class="seg"><button class="${f.mine ? 'on' : ''}" data-a="poolmine" data-v="1">Meine · ${all.filter((e) => isMine(e.id)).length}</button><button class="${f.mine ? '' : 'on'}" data-a="poolmine" data-v="">Alle · ${all.length}</button></div>
    <div class="grid" id="poolgrid">${tiles}</div>${list.length ? '' : `<div class="empty">Nichts gefunden.${f.mine ? ' Schau unter „Alle“ nach.' : ''}</div>`}` };
}

/* ---------- Verlauf ---------- */
function yearCard() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const start = new Date(today); start.setDate(start.getDate() - 364); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const key = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const count = {};
  for (const s of DB.sessions) { const k = key(new Date(s.date)); count[k] = (count[k] || 0) + 1; }
  let cols = '', lastM = -1, days = 0, yearDays = 0;
  for (const s of DB.sessions) if (new Date(s.date).getFullYear() === today.getFullYear()) yearDays++;
  for (let w = new Date(start); w <= today; w.setDate(w.getDate() + 7)) {
    const m = w.getMonth();
    let col = `<span class="ym">${m !== lastM ? MONTHS[m].slice(0, 3) : ''}</span>`; lastM = m;
    for (let i = 0; i < 7; i++) {
      const d = new Date(w); d.setDate(d.getDate() + i);
      if (d > today) { col += '<i></i>'; continue; }
      const k = key(d), c = count[k] || 0; if (c) days++;
      col += `<button class="${c ? 'on' : ''} ${+d === +today ? 't' : ''}" data-a="day" data-d="${k}" aria-label="${d.getDate()}. ${MONTHS[d.getMonth()]}${c ? ', trainiert' : ''}"></button>`;
    }
    cols += `<div class="ycol">${col}</div>`;
  }
  return `<div class="card ycard"><div class="between" style="align-items:baseline;gap:10px"><span class="label">12 Monate</span><span class="small" style="white-space:nowrap"><b class="num" style="color:var(--text)">${days}</b> Trainingstage</span></div>
    <div class="year">${cols}</div></div>`;
}
function viewVerlauf() {
  const now = new Date();
  if (!UI.month) UI.month = new Date(now.getFullYear(), now.getMonth(), 1);
  const m = UI.month, y = m.getFullYear(), mo = m.getMonth();
  const first = (new Date(y, mo, 1).getDay() + 6) % 7, days = new Date(y, mo + 1, 0).getDate();
  const inMonth = DB.sessions.filter((s) => { const d = new Date(s.date); return d.getFullYear() === y && d.getMonth() === mo; });
  const trained = new Set(inMonth.map((s) => new Date(s.date).getDate()));
  let cells = WD.map((w) => `<span>${w}</span>`).join('') + '<div></div>'.repeat(first);
  for (let d = 1; d <= days; d++) {
    const t = y === now.getFullYear() && mo === now.getMonth() && d === now.getDate();
    const key = `${y}-${pad2(mo + 1)}-${pad2(d)}`, past = new Date(y, mo, d) <= now;
    cells += past ? `<button class="${t ? 't' : ''} ${trained.has(d) ? 'd' : ''}" data-a="day" data-d="${key}" aria-label="${d}. ${MONTHS[mo]}"><b>${d}</b><i></i></button>`
      : `<div class="f"><b>${d}</b><i></i></div>`;
  }
  const total = inMonth.reduce((a, s) => a + s.duration, 0);
  const sets = inMonth.reduce((a, s) => a + s.entries.reduce((b, e) => b + e.sets.length, 0), 0);
  const list = [...inMonth].reverse().map((s) => `
    <button class="card sess" data-a="session" data-id="${s.id}">
      <span class="col grow"><b style="font-size:16px">${esc(s.planName || 'Freies Training')}</b><span class="small">${fmtDate(s.date)} · ${fmtMin(s.duration)} · ${s.entries.length === 1 ? '1 Übung' : s.entries.length + ' Übungen'}</span></span>${ic('next')}
    </button>`).join('');
  return { body: `
    <div class="top"><h1 class="h1">Verlauf</h1><button class="iconbtn red" data-a="backfill" aria-label="Training nachtragen">${ic('plus')}</button></div>
    <p class="sub" style="margin-top:-8px">Tag vergessen? Tippe auf den Tag oder auf das Plus, um ein Training nachzutragen.</p>
    <div class="between" style="align-items:center"><button class="iconbtn" data-a="month" data-d="-1" aria-label="Voriger Monat">${ic('back')}</button><b style="font-size:17px">${MONTHS[mo]} ${y}</b><button class="iconbtn" data-a="month" data-d="1" aria-label="Nächster Monat">${ic('next')}</button></div>
    <div class="cal">${cells}</div>
    <div class="row"><div class="card stat"><b class="num">${inMonth.length}</b><span class="small">Trainings</span></div><div class="card stat"><b class="num">${sets}</b><span class="small">Sätze</span></div><div class="card stat"><b class="num">${total >= 3600 ? fmtKg(Math.round(total / 360) / 10) : Math.round(total / 60)}</b><span class="small">${total >= 3600 ? 'Stunden' : 'Minuten'}</span></div></div>
    ${inMonth.length ? `<button class="card banner recapbtn" data-a="recap" data-y="${y}" data-m="${mo}" data-from="verlauf">${ic('chart')}<span class="col grow"><b>Rückblick ${MONTHS[mo]}</b><span class="small">Was stärker wurde und was zu kurz kam</span></span>${ic('next')}</button>` : ''}
    ${yearCard()}
    ${mapCard()}
    ${weekCard()}
    <div class="row"><button class="card stat tap" data-a="records">${ic('trophy', 's')}<b class="num" style="font-size:20px">${recordList().length}</b><span class="small">Bestleistungen</span></button>
      <button class="card stat tap" data-a="weight">${ic('scale', 's')}<b class="num" style="font-size:20px">${DB.body.length ? fmtKg(DB.body[DB.body.length - 1].kg) + ' kg' : '–'}</b><span class="small">Körpergewicht</span></button></div>
    <span class="label" style="margin-top:4px">Trainings im ${MONTHS[mo]}</span>
    <div class="stack">${list || '<div class="empty">In diesem Monat gibt es noch kein Training.</div>'}</div>` };
}
/* ---------- Muskel-Karte ----------
   img/bodymap.webp = Körper vorne|hinten, img/bodymap-ids.png = je Pixel R: Bereich*16, G: Deckkraft am Rand. */
const regionsOf = (exId) => HL[exId] || [GROUP_REG[EX(exId).muscle] || [], []];
const MAJOR_REG = ['pec', 'delt', 'lat', 'upperback', 'biceps', 'triceps', 'quad', 'ham', 'glute', 'calf', 'abs'];
const weekRegions = (ref = new Date()) => sumRegions(sessionsInWeek(ref));
function sumRegions(sessions) {
  const r = {};
  for (const se of sessions) for (const en of se.entries) {
    const n = working(en.sets).length; if (!n) continue;
    const hl = regionsOf(en.ex);
    for (const k of hl[0]) r[k] = (r[k] || 0) + n;
    for (const k of hl[1]) r[k] = (r[k] || 0) + n / 2;
  }
  return r;
}
const BMAP = { base: null, ids: null, w: 0, h: 0, loading: false, key: '', out: null };
function loadBodyMap() {
  if (BMAP.base || BMAP.loading) return; BMAP.loading = true;
  const load = (src) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
  Promise.all([load('img/bodymap.webp'), load('img/bodymap-ids.png')]).then(([a, b]) => {
    const c = document.createElement('canvas'); c.width = a.naturalWidth; c.height = a.naturalHeight;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(a, 0, 0); BMAP.base = x.getImageData(0, 0, c.width, c.height).data;
    x.clearRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0); BMAP.ids = x.getImageData(0, 0, c.width, c.height).data;
    BMAP.w = c.width; BMAP.h = c.height; drawBodyMaps();
  }).catch(() => { BMAP.loading = false; });
}
const mapLevel = (n) => (n > 0 ? 0.28 + 0.72 * Math.min(n, 10) / 10 : 0);
function drawBodyMaps() {
  const cv = document.querySelector('canvas.bodymap'); if (!cv) return;
  if (!BMAP.base) { loadBodyMap(); return; }
  const reg = weekRegions(), key = JSON.stringify(reg);
  if (BMAP.key !== key || !BMAP.out) {
    const { base, ids, w, h } = BMAP, out = new Uint8ClampedArray(base);
    const lv = [0].concat(BODY_REG.map((k) => mapLevel(reg[k] || 0)));
    for (let i = 0; i < w * h * 4; i += 4) {
      const id = ids[i] >> 4; if (!id) continue;
      const t = lv[id] * ids[i + 1] / 255; if (!t) continue;
      const lum = (0.3 * base[i] + 0.59 * base[i + 1] + 0.11 * base[i + 2]) / 255, f = Math.min(1, 0.45 + 0.75 * lum);
      out[i] = base[i] * (1 - t) + 255 * f * t; out[i + 1] = base[i + 1] * (1 - t) + 59 * f * t; out[i + 2] = base[i + 2] * (1 - t) + 48 * f * t;
    }
    BMAP.out = new ImageData(out, w, h); BMAP.key = key;
  }
  cv.width = BMAP.w; cv.height = BMAP.h; cv.getContext('2d').putImageData(BMAP.out, 0, 0);
}
function mapCard() {
  const reg = weekRegions(), major = MAJOR_REG;
  const none = DB.sessions.length ? major.filter((k) => !reg[k]).map((k) => BODY_NAME[k]) : [];
  const sw = (n) => { const t = mapLevel(n), g = [188, 189, 194], r = [255, 59, 48]; return `rgb(${g.map((v, i) => Math.round(v * (1 - t) + r[i] * t)).join(',')})`; };
  const legend = [['0', 0], ['1–4', 2], ['5–9', 7], ['10+', 10]].map(([l, n]) => `<span class="lg"><i style="background:${sw(n)}"></i>${l}</span>`).join('');
  return `<div class="card mapcard"><span class="label">Muskel-Karte · diese Woche</span>
    <canvas class="bodymap" data-a="bodytap" aria-label="Muskel-Karte: Tippe auf einen Muskel"></canvas>
    <div class="legend">${legend}<span class="small" style="margin-left:auto">Sätze</span></div>
    ${none.length && none.length < major.length ? `<p class="small" style="line-height:1.45">Diese Woche noch nicht dran: ${none.join(', ')}.</p>` : ''}
    <p class="small" style="line-height:1.45;color:var(--dim)">Tippe auf einen Muskel. Mitarbeitende Muskeln zählen halb.</p></div>`;
}
function weekCard() {
  const m = weekSets(), max = 24;
  const rows = MUSCLES.filter((x) => m[x] || ['Brust', 'Schulter', 'Rücken', 'Beine', 'Bizeps', 'Trizeps'].includes(x)).map((x) => {
    const n = m[x] || 0, st = n >= 10 && n <= 20 ? 'ok' : n > 20 ? 'hi' : '';
    return `<div class="mrow"><span>${x}</span><div class="mbar"><i class="zone"></i><b class="${st}" style="width:${Math.min(100, n / max * 100)}%"></b></div><span class="num ${st}">${n}</span></div>`;
  }).join('');
  return `<div class="card wcard"><div class="between"><span class="label">Sätze pro Muskel · diese Woche</span></div>${rows}
    <p class="small" style="line-height:1.45">Der helle Bereich zeigt 10–20 Sätze pro Woche, das ist laut Studien ein guter Bereich fürs Muskelwachstum. Gezählt wird der Hauptmuskel jeder Übung, ohne Aufwärmsätze.</p></div>`;
}
function recordList() {
  const out = [];
  for (const e of allEx()) {
    let best = null, date = null;
    for (const se of DB.sessions) for (const en of se.entries) if (en.ex === e.id) for (const x of working(en.sets)) if (!best || setScore(e.kind, x) > setScore(e.kind, best)) { best = x; date = se.date; }
    if (best) out.push({ e, best, date });
  }
  return out.sort((a, b) => new Date(b.date) - new Date(a.date));
}

/* ---------- Monatsrückblick ---------- */
const monthKey = (y, mo) => `${y}-${pad2(mo + 1)}`;
const sessionsBetween = (a, b) => DB.sessions.filter((x) => { const d = new Date(x.date); return d >= a && d < b; });
/* Vergleicht je Übung die beste Leistung im Monat mit der besten der drei Monate davor.
   Ohne ältere Daten zählt das erste Training im Monat als Ausgangswert. */
function recapLifts(from, to) {
  const back = new Date(from.getFullYear(), from.getMonth() - 3, 1), up = [], stuck = [];
  for (const e of allEx()) {
    const get = (a, b) => sessionsBetween(a, b).map((x) => x.entries.find((y) => y.ex === e.id)).filter((x) => x && working(x.sets).length);
    const inM = get(from, to); if (!inM.length) continue;
    const before = get(back, from); if (!before.length && inM.length < 2) continue;
    const ref = before.length ? before : inM.slice(0, 1), now = before.length ? inM : inM.slice(1);
    const extra = e.kind === 'bw' && ref.concat(now).some((x) => working(x.sets).some((y) => num(y.kg)));
    const val = (x) => (e.kind === 'kg' ? (num(x.kg) || 0) * (1 + (num(x.reps) || 0) / 30) : extra ? setScore('bw', x) : num(x.reps) || 0);
    const top = (l) => l.flatMap((x) => working(x.sets)).reduce((a, b) => (val(b) > val(a) ? b : a));
    const a = top(ref), b = top(now), va = val(a), vb = val(b);
    const row = { e, a, b, n: inM.length, pct: extra || !va ? null : (vb / va - 1) * 100 };
    if (vb > va * 1.005) up.push(row);
    else if (inM.length >= 3) stuck.push(row);
  }
  up.sort((x, y) => (y.pct ?? 0) - (x.pct ?? 0)); stuck.sort((x, y) => (x.pct ?? 0) - (y.pct ?? 0));
  return { up, stuck };
}
function recapData(y, mo) {
  const now = new Date(), from = new Date(y, mo, 1), to = new Date(y, mo + 1, 1), cur = now >= from && now < to;
  const list = sessionsBetween(from, to);
  // Läuft der Monat noch, wird nur mit demselben Zeitraum im Vormonat verglichen
  const pFrom = new Date(y, mo - 1, 1), pTo = cur ? new Date(Math.min(+from, +new Date(y, mo - 1, now.getDate() + 1))) : from;
  const sum = (l) => ({ n: l.length, sets: l.reduce((a, s) => a + s.entries.reduce((b, e) => b + working(e.sets).length, 0), 0), sec: l.reduce((a, s) => a + s.duration, 0) });
  // Wochenschnitt: im ersten Monat erst ab dem ersten Training zählen, sonst wirkt alles zu wenig
  const first = DB.sessions.length ? startOfDay(DB.sessions[0].date) : from, a = first > from ? first : from;
  const end = cur ? new Date(y, mo, now.getDate() + 1) : to, weeks = Math.max(1, (end - a) / 6048e5);
  const reg = sumRegions(list), muscles = MAJOR_REG.map((k) => ({ k, avg: (reg[k] || 0) / weeks })).sort((p, q) => q.avg - p.avg);
  return { cur, day: now.getDate(), now: sum(list), prev: sum(sessionsBetween(pFrom, pTo)), hasPrev: first < from, muscles, ...recapLifts(from, to) };
}
/* Übung für einen Muskel, am liebsten aus dem eigenen Pool */
function exForRegion(k) { const l = allEx().filter((e) => regionsOf(e.id)[0].includes(k)); return l.find((e) => isMine(e.id)) || l[0]; }
function sheetRecap(sh) {
  const { y, mo } = sh, R = recapData(y, mo), now = new Date(), isNow = R.cur, name = MONTHS[mo], prevName = MONTHS[(mo + 11) % 12];
  const nav = `<div class="between" style="align-items:center"><div class="col"><span class="label">Rückblick ${y}${isNow ? ' · läuft noch' : ''}</span><h1 class="h1">${name}</h1></div><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <div class="row" style="gap:10px"><button class="btn sec" data-a="recapnav" data-d="-1">${ic('back', 's')}${prevName}</button>${y * 12 + mo < now.getFullYear() * 12 + now.getMonth() ? `<button class="btn sec" data-a="recapnav" data-d="1">${MONTHS[(mo + 1) % 12]}${ic('next', 's')}</button>` : ''}</div>`;
  if (!R.now.n) return `${nav}<div class="empty">Im ${name} ist kein Training gespeichert.</div>`;
  const delta = (d) => (R.hasPrev ? `<span class="small num">${d > 0 ? '+' + d : d < 0 ? '−' + -d : 'gleich viel'}</span>` : '');
  const hrs = (sec) => Math.round(sec / 360) / 10;
  const dh = Math.round((hrs(R.now.sec) - hrs(R.prev.sec)) * 10) / 10;
  const stats = `<div class="row" style="align-items:stretch"><div class="card stat"><b class="num">${R.now.n}</b><span class="small">${R.now.n === 1 ? 'Training' : 'Trainings'}</span>${delta(R.now.n - R.prev.n)}</div><div class="card stat"><b class="num">${R.now.sets}</b><span class="small">Sätze</span>${delta(R.now.sets - R.prev.sets)}</div><div class="card stat"><b class="num">${fmtKg(hrs(R.now.sec))}</b><span class="small">Stunden</span>${R.hasPrev ? `<span class="small num">${dh > 0 ? '+' + fmtKg(dh) : dh < 0 ? '−' + fmtKg(-dh) : 'gleich viel'}</span>` : ''}</div></div>
    ${R.hasPrev ? `<p class="small">Verglichen mit ${prevName}${isNow ? ` bis zum ${R.day}.` : ''}</p>` : ''}`;
  const pctText = (r) => {
    if (r.e.kind === 'bw') return !num(r.a.kg) && !num(r.b.kg) && r.b.reps > r.a.reps ? `+${r.b.reps - r.a.reps} Wdh.` : r.pct == null || r.pct > 0.5 ? 'stärker' : '';
    return r.pct == null ? 'stärker' : `+${Math.max(1, Math.round(r.pct))} %`;
  };
  const upRow = (r) => `<button class="hrow" data-a="ex" data-ex="${r.e.id}">${thumb(r.e)}<span class="col grow"><span class="name ell">${esc(r.e.name)}</span><span class="small num">${esc(setText(r.e.kind, r.a))} → ${esc(setText(r.e.kind, r.b))}</span></span><b class="up num">${pctText(r)}</b></button>`;
  const stuckRow = (r) => `<button class="hrow" data-a="ex" data-ex="${r.e.id}">${thumb(r.e)}<span class="col grow"><span class="name ell">${esc(r.e.name)}</span><span class="small num">${r.n} Trainings · bestes ${esc(setText(r.e.kind, r.b))}</span></span>${r.pct != null && r.pct < -5 ? '<span class="flatbadge">Schwächer</span>' : '<span class="flatbadge">Stillstand</span>'}</button>`;
  const MAX = 8, more = (l) => (l.length > MAX && !sh.all ? `<button class="textbtn" data-a="recapall">${l.length - MAX} weitere zeigen</button>` : '');
  const cut = (l) => (sh.all ? l : l.slice(0, MAX));
  const few = R.now.n < 3;
  const up = `<div class="col" style="gap:4px"><span class="label">Stärker geworden</span>${R.up.length ? `<div class="hlist" style="margin:0">${cut(R.up).map(upRow).join('')}</div>${more(R.up)}` : `<p class="small" style="line-height:1.45">${few ? 'Dafür braucht es noch ein paar Trainings.' : 'In diesem Monat gab es keine neue Steigerung.'}</p>`}</div>`;
  const stuck = R.stuck.length ? `<div class="col" style="gap:4px"><span class="label">Kommt nicht voran</span><div class="hlist" style="margin:0">${cut(R.stuck).map(stuckRow).join('')}</div>${more(R.stuck)}<p class="small" style="line-height:1.45;padding-top:8px">Mindestens dreimal trainiert, ohne den Wert davor zu schlagen. Oft hilft ein anderer Wiederholungsbereich oder ein leichteres Training zwischendurch.</p></div>` : '';
  const half = (n) => fmtKg(Math.round(n * 2) / 2), low = R.muscles.filter((m) => m.avg < 5).reverse();
  const bars = `<div class="card wcard"><span class="label">Sätze pro Woche im Schnitt</span>${R.muscles.map(({ k, avg }) => `<div class="mrow wide"><span>${BODY_NAME[k]}</span><div class="mbar"><i class="zone"></i><b class="${avg > 20 ? 'hi' : avg >= 10 ? 'ok' : ''}" style="width:${Math.min(100, avg / 24 * 100)}%"></b></div><span class="num ${avg >= 10 && avg <= 20 ? 'ok' : ''}">${half(avg)}</span></div>`).join('')}
    <p class="small" style="line-height:1.45">Der helle Bereich zeigt 10–20 Sätze. Mitarbeitende Muskeln zählen halb.</p></div>`;
  const lows = low.length && !few ? `<div class="col" style="gap:4px"><span class="label">Kommt zu kurz</span><div class="hlist" style="margin:0">${low.slice(0, 3).map(({ k, avg }) => { const e = exForRegion(k); return `<button class="hrow" ${e ? `data-a="ex" data-ex="${e.id}"` : ''}>${e ? thumb(e) : ''}<span class="col grow"><span class="name ell">${BODY_NAME[k]}</span><span class="small">${avg ? `${half(avg)} Sätze pro Woche` : 'Gar nicht trainiert'}${e ? ` · hilft: ${esc(e.name)}` : ''}</span></span>${ic('next', 's')}</button>`; }).join('')}</div>${low.length > 3 ? `<p class="small" style="padding-top:8px">Auch unter 5 Sätzen: ${low.slice(3).map((m) => BODY_NAME[m.k]).join(', ')}.</p>` : ''}</div>` : '';
  return `${nav}${stats}${few ? `<div class="hint">${ic('chart')}<span>Bisher ${R.now.n === 1 ? 'ein Training' : 'zwei Trainings'} in diesem Monat. Mit mehr Trainings wird der Rückblick aussagekräftiger.</span></div>` : ''}${up}${stuck}${lows}${bars}`;
}
/* In den ersten zehn Tagen eines Monats weist Heute auf den Rückblick des Vormonats hin */
function recapBanner() {
  const now = new Date(); if (now.getDate() > 10 || running()) return '';
  const p = new Date(now.getFullYear(), now.getMonth() - 1, 1), y = p.getFullYear(), mo = p.getMonth();
  if (DB.recapSeen === monthKey(y, mo) || sessionsBetween(p, new Date(y, mo + 1, 1)).length < 3) return '';
  return `<div class="card banner cloudhint">${ic('chart')}<button class="col grow" style="text-align:left" data-a="recap" data-y="${y}" data-m="${mo}"><b>Dein ${MONTHS[mo]} im Rückblick</b><span class="small">Was stärker wurde und was zu kurz kam</span></button><button class="iconbtn plain" data-a="recapoff" data-k="${monthKey(y, mo)}" aria-label="Hinweis ausblenden">${ic('x', 's')}</button></div>`;
}

/* ---------- Dauer schätzen und Training kürzen ---------- */
/* Minuten je Satz inklusive Pause und Gerätewechsel: Median der letzten echten Trainings, sonst 3,2.
   Nachträge (immer genau 18:00 Uhr) haben nur eine geschätzte Dauer und zählen nicht. */
function setMin() {
  const v = [];
  for (let i = DB.sessions.length - 1; i >= 0 && v.length < 10; i--) {
    const s = DB.sessions[i], d = new Date(s.date), n = s.entries.reduce((a, e) => a + working(e.sets).length, 0);
    if (n < 5 || !s.duration || (d.getHours() === 18 && !d.getMinutes() && !d.getSeconds() && !d.getMilliseconds())) continue;
    v.push(s.duration / 60 / n);
  }
  if (v.length < 3) return 3.2;
  v.sort((a, b) => a - b);
  return Math.max(2, Math.min(5, v[Math.floor(v.length / 2)]));
}
const estMin = (nSets, extra = 0) => (nSets || extra ? Math.max(5, Math.round((nSets * setMin() + extra) / 5) * 5) : 0);
const fullSets = (A) => A.items.concat(A.cut || []).reduce((a, it) => a + (it.warm ? 0 : (it.all || it.sets).length), 0);
/* Kürzt die Übersicht vor dem Start auf min Minuten (0 = alles). Weggelassene Übungen liegen in A.cut.
   Reihenfolge der Wahl: Muskeln, die noch fehlen, dann Übungen für mehrere Muskeln, dann die Reihenfolge im Plan.
   Jede gewählte Übung behält mindestens 2 Sätze. */
const MINOR_REG = ['lowerback', 'forearm', 'adductor', 'traps'];
function applyLimit(A, min) {
  const w = warmIt(A);   // Das Warm-up bleibt immer dabei, wird bei wenig Zeit kürzer und zählt zur Zeit
  if (w) {
    A.items = A.items.filter((x) => x !== w);
    if (w.all) { w.sets = w.all; delete w.all; }
    if (min && min <= 30 && w.sets.length > 2) { w.all = w.sets; w.sets = w.all.slice(0, 2); }
    A.items.unshift(w);
  }
  const wm = warmMin(A);
  if (w) A.items.shift();
  limitPlan(A, min, min - wm);
  if (w) A.items.unshift(w);
}
function limitPlan(A, min, left0) {
  const base = A.items.slice();
  (A.cut || []).slice().sort((a, b) => a.o - b.o).forEach((it) => base.splice(Math.min(it.o, base.length), 0, it));
  base.forEach((it, i) => { if (it.all) { it.sets = it.all; delete it.all; } if (it.linkOff) { it.link = true; delete it.linkOff; } it.o = i; });
  A.items = base; A.cut = []; A.limit = min || null;
  if (!min) return;
  const budget = Math.max(2, Math.floor(left0 / setMin())), n = base.length, cov = {}, picked = [], w = (r) => (MINOR_REG.includes(r) ? 0.4 : 1);
  if (base.reduce((a, it) => a + it.sets.length, 0) <= budget) return;
  let left = budget;
  const need = (it) => Math.min(2, it.sets.length);
  const fresh = (it) => regionsOf(it.ex)[0].reduce((a, r) => a + w(r) * 3 * (1 - (cov[r] || 0)), 0);
  // Mitarbeitende Muskeln zählen nur, wenn der Plan sie auch gezielt trainiert
  const target = new Set(base.flatMap((it) => regionsOf(it.ex)[0]));
  const score = (it) => { const p = regionsOf(it.ex)[0], s = regionsOf(it.ex)[1].filter((r) => target.has(r)); return fresh(it) + p.reduce((a, r) => a + w(r), 0) + s.reduce((a, r) => a + w(r) / 2, 0) + (1 - it.o / n) * 1.5 + (it.extra || it.pull ? 5 : 0); };
  const addMore = (ok) => {
    for (;;) {
      const c = base.filter((it) => !picked.some((x) => x.it === it) && need(it) <= left && ok(it)).sort((a, b) => score(b) - score(a))[0];
      if (!c) return;
      picked.push({ it: c, k: need(c) }); left -= need(c);
      const [p, s] = regionsOf(c.ex); s.forEach((r) => { cov[r] = Math.max(cov[r] || 0, 0.5); }); p.forEach((r) => { cov[r] = 1; });
    }
  };
  const fill = () => { for (let go = true; go && left > 0;) { go = false; for (const x of picked) if (left > 0 && x.k < x.it.sets.length) { x.k++; left--; go = true; } } };
  addMore((it) => it.extra || it.pull || fresh(it) >= 1.3); addMore(() => picked.length < 3); fill(); addMore(() => true); fill();
  const has = (it) => picked.find((x) => x.it === it);
  base.forEach((it, i) => { if (it.link && !(has(it) && base[i + 1] && has(base[i + 1]))) { delete it.link; it.linkOff = true; } });
  picked.forEach(({ it, k }) => { if (k < it.sets.length) { it.all = it.sets; it.sets = it.all.slice(0, k); } });
  A.items = base.filter(has); A.cut = base.filter((it) => !has(it));
}
function timeBox(A) {
  if (!A.pre || !A.planId || A.items.filter((x) => !x.warm).length + (A.cut || []).length < 2) return '';
  const full = estMin(fullSets(A), warmMin(A, true)), opts = [20, 30, 45, 60, 75].filter((m) => m < full); if (!opts.length) return '';
  return `<div class="timebox"><span class="label">Heute wenig Zeit?</span><div class="seg"><button class="${A.limit ? '' : 'on'}" data-a="limit" data-v="0">Alles</button>${opts.map((m) => `<button class="${A.limit === m ? 'on' : ''}" data-a="limit" data-v="${m}">${m} min</button>`).join('')}</div>
    ${A.limit ? '<span class="small" style="line-height:1.4">Gekürzt auf die wichtigsten Übungen. Lift achtet darauf, dass möglichst jeder Muskel aus dem Plan drankommt. Die Zeit ist geschätzt.</span>' : ''}</div>`;
}
function cutRows(A, from) {
  if (!(A.cut || []).length) return '';
  return `<span class="label" style="padding:6px 0 4px">Heute weggelassen</span><div class="flow rev">${A.cut.map((it, i) => { const e = EX(it.ex); return `<div class="frow skip"><button class="frmain" data-a="uncut" data-i="${i}" data-from="${from}"><span class="fpic s">${e.img ? `<img src="${imgA(e)}" alt="">` : ic('bell')}</span><span class="col grow"><span class="fname">${shy(e.name)}</span><span class="small">${it.sets.length} Sätze · ca. ${Math.max(1, Math.round(it.sets.length * setMin()))} min</span></span></button><button class="mini" data-a="uncut" data-i="${i}" data-from="${from}">${from === 'review' ? 'Machen' : 'Doch'}</button></div>`; }).join('')}</div>`;
}

/* ---------- Bildschirm anlassen ----------
   Solange ein Training läuft, bleibt das Display an (iPhone als Web-App: ab iOS 18.4).
   Nach 20 Minuten ohne Tippen darf es wieder ausgehen, falls man das Beenden vergisst. */
const WAKE = { lock: null, busy: false, touch: Date.now() };
const canWake = () => 'wakeLock' in navigator;
const wantWake = () => canWake() && DB.settings.awake !== false && running() && !!UI.page && UI.page.type === 'train' && !DB.active.backdate && document.visibilityState === 'visible' && Date.now() - WAKE.touch < 12e5;
async function syncWake() {
  if (WAKE.busy) return;
  const want = wantWake();
  if (want === !!WAKE.lock) return;
  WAKE.busy = true;
  try {
    if (want) { const l = await navigator.wakeLock.request('screen'); WAKE.lock = l; l.addEventListener('release', () => { if (WAKE.lock === l) WAKE.lock = null; }); }
    else { const l = WAKE.lock; WAKE.lock = null; await l.release(); }
  } catch (e) { WAKE.busy = false; return; }   // z. B. Stromsparmodus: beim nächsten Tippen neuer Versuch
  WAKE.busy = false;
  if (wantWake() !== !!WAKE.lock) syncWake();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') WAKE.touch = Date.now(); syncWake(); });
setInterval(syncWake, 15000);

/* ---------- Training ---------- */
function makeItem(exId, n) {
  const last = lastEntry(exId);
  const sets = Array.from({ length: n }, (_, i) => {
    const lw = last ? working(last.entry.sets) : [], l = lw.length ? (lw[i] || lw[lw.length - 1]) : null;
    return { kg: l && l.kg ? fmtKg(l.kg) : '', reps: '', pr: l ? String(l.reps) : '', done: false };
  });
  return { ex: exId, sets };
}
/* ---------- Warm-up vor jedem Training ----------
   Erst lockern (WARM in data.js), dann ein paar lockere Klimmzüge nach Klimmzug-Test (Tag W, Eintrag mit warm: true an erster Stelle).
   Stehen Klimmzüge schon im Plan, kommen sie direkt nach dem Lockern als Haupttag und das Warm-up fügt keine dazu.
   A.warm = { done: [je Schritt], skip, open }. open = die Seite „Lockern“ ist gerade dran. */
const warmOn = () => DB.settings.warm !== false;
const warmIt = (A) => A.items.find((x) => x.warm);
const WARM_LOOSE = 3, WARM_SET = 1.5;   // Minuten
function warmMin(A, full) {
  if (!A.warm || A.warm.skip) return 0;
  const w = warmIt(A);
  return WARM_LOOSE + (w ? (full && w.all ? w.all : w.sets).length * WARM_SET : 0);
}
function warmMinPlan(plan) {
  if (!warmOn()) return 0;
  const g = plan.items.some((x) => PULL.includes(x.ex)) ? null : pullTarget('W');
  return WARM_LOOSE + (g ? g.reps.length * WARM_SET : 0);
}
/* Bringt die Klimmzüge im laufenden oder vorbereiteten Training auf den Stand von Warm-up und Test */
function warmSync(A) {
  const on = !!A.warm && !A.warm.skip, p = pullProg(), w = warmIt(A);
  if (w && !(on && p) && !doneSets(w).length) {
    const i = A.items.indexOf(w); A.items.splice(i, 1);
    if (i < A.cur) A.cur--;
    A.cur = Math.max(0, Math.min(A.cur, A.items.length - 1));
  }
  if (!on || !p || !(A.pre || A.warm.open)) return;
  const own = A.items.concat(A.cut || []).find((x) => PULL.includes(x.ex) && !x.warm);
  if (own) { if (!own.pull && !doneSets(own).length) pullApply(own, pullDay(own)); }
  else if (!warmIt(A)) {
    const it = { ex: 'pullup', sets: [], extra: true, warm: true }; pullApply(it, 'W'); A.items.unshift(it);
    if (A.items.some((x) => doneSets(x).length)) A.cur++;
  }
  if (A.pre && A.limit) applyLimit(A, A.limit);
}
function warmStart(A) {
  A.warm = { done: WARM.map(() => false), skip: false };
  const i = A.items.findIndex((x) => PULL.includes(x.ex));   // Klimmzüge aus dem Plan nach vorn, außer sie hängen in einem Supersatz
  if (i > 0 && !A.items[i].link && !A.items[i - 1].link) A.items.unshift(A.items.splice(i, 1)[0]);
  warmSync(A);
}
/* Ohne Test weiß Lift nicht, wie viele Klimmzüge locker sind */
function warmAsk(A) {
  if (pullProg() || !A.warm || A.warm.skip || !(A.pre || A.warm.open) || A.items.concat(A.cut || []).some((x) => PULL.includes(x.ex))) return '';
  return `<div class="pcard"><span class="label red">Klimmzüge im Warm-up</span><b class="phead">Wie viele schaffst du?</b><span class="small">Trag deinen Stand einmal ein. Dann kommen nach dem Lockern automatisch ein paar lockere Klimmzüge, passend zu dir.</span><button class="btn sec" data-a="pulltest">Eintragen</button></div>`;
}
/* Zeile „Lockern“ in der Übersicht */
function warmRow(A) {
  if (!A.warm) return '';
  const W = A.warm, n = W.done.filter(Boolean).length, all = n === WARM.length;
  const sub = W.skip ? 'Übersprungen' : A.pre || !n ? `${WARM.length} Schritte · ${WARM_LOOSE} min` : `${n} von ${WARM.length} Schritten`;
  const right = W.skip ? '<button class="mini" data-a="warmback">Doch</button>' : all ? `<span class="fcheck">${ic('check', 's')}</span>` : A.pre || W.open ? '<button class="mini" data-a="warmskip" aria-label="Warm-up überspringen">Überspringen</button>' : '';
  const inner = `<span class="fpic s"><img src="img/deadhang_a.webp" alt=""></span><span class="col grow"><span class="ftag">Warm-up</span><span class="fname">Lockern</span><span class="small num">${sub}</span></span>`;
  return `<div class="flow warmrow"><div class="frow ${W.skip ? 'skip' : all ? 'done' : ''}">${W.skip ? `<span class="frmain">${inner}</span>` : `<button class="frmain" data-a="warmopen">${inner}</button>`}${right}</div></div>`;
}
function viewWarm(A) {
  const W = A.warm, ci = contIdx(A), w = warmIt(A);
  const row = (x, i) => `<button class="wstep ${W.done[i] ? 'on' : ''}" ${A.pre ? 'disabled' : `data-a="warmtick" data-i="${i}" role="checkbox" aria-checked="${W.done[i]}"`}><span class="col grow"><span class="between"><b class="fname">${esc(x.t)}</b><span class="wdose num">${esc(x.d)}</span></span><span class="small">${esc(x.x)}</span></span>${A.pre ? '' : `<span class="radio ${W.done[i] ? 'on' : ''}">${W.done[i] ? ic('check', 'xs') : ''}</span>`}</button>`;
  const head = A.pre ? `<div class="thead"><button class="textbtn" data-a="overview">${ic('back')}Zurück</button><span></span><span></span></div>` : trainHead(A);
  return { cls: 'train', body: `${head}
    <div class="col fhead"><span class="label">Warm-up</span><h1 class="h1">Erst lockern</h1><p class="sub">Etwa ${WARM_LOOSE} Minuten, ganz ohne Eile.${w && !itemSettled(w) ? ` Danach ${w.ex === 'pullupneg' ? 'negative Klimmzüge' : 'Klimmzüge'}: ${pullText({ reps: working(w.sets).map((x) => num(x.pr) || 0), kg: 0 })}.` : ''}</p></div>
    <div class="wsteps">${WARM.map(row).join('')}</div>${warmAsk(A)}
    ${!A.pre && W.open ? '<button class="btn ghost" data-a="warmskip">Warm-up überspringen</button>' : ''}`,
    foot: `<div class="trainfoot">${A.pre ? '<button class="btn" data-a="go">Los geht’s</button>' : `<button class="iconbtn ovbtn" data-a="overview">${ic('list')}<span>Übersicht</span></button>${ci >= 0 ? contBtn(A, ci) : `<button class="btn" data-a="${A.items.length ? 'endmenu' : 'overview'}">${A.items.length ? 'Zusammenfassung' : 'Weiter'}</button>`}`}</div>` };
}
/* Übersicht vor, während und nach dem Training. A.pre = Übersicht ist offen, das Training läuft aber noch nicht. */
const isPre = () => !!(DB.active && DB.active.pre);
/* Eine vorbereitete, noch nicht gestartete Übersicht gilt nur am selben Tag und solange der Plan gleich geblieben ist */
const planSig = (plan) => JSON.stringify(plan.items);
const preparedFor = (plan) => isPre() && DB.active.planId === plan.id && DB.active.sig === planSig(plan) && dayKey(DB.active.start) === dayKey(new Date());
const running = () => !!(DB.active && !DB.active.pre);
const doneSets = (it) => it.sets.filter((x) => x.done);
function nextOpen(A) { const n = A.items.length; for (let k = 1; k < n; k++) { const j = (A.cur + k) % n; if (!itemSettled(A.items[j])) return j; } return -1; }
const contIdx = (A) => (A.items[A.cur] && !itemSettled(A.items[A.cur]) ? A.cur : nextOpen(A));
function startTraining(plan, opts = {}) {
  UI.page = { type: 'train', view: 'list' }; UI.sheet = null;
  if (plan && !opts.backdate && preparedFor(plan)) return;   // schon vorbereitete Übersicht wieder öffnen
  DB.active = { planId: plan ? plan.id : null, planName: plan ? plan.name : 'Freies Training', start: Date.now(), cur: 0, restEnd: null, restTotal: 0, sw: null,
    items: plan ? plan.items.map((it, i) => Object.assign(makeItem(it.ex, it.sets), it.link && plan.items[i + 1] ? { link: true } : {})) : [] };
  if (opts.backdate) Object.assign(DB.active, { backdate: opts.backdate, duration: opts.duration || 3600 });   // Nachtrag: kein Timer, festes Datum
  else { Object.assign(DB.active, { pre: true, sig: plan ? planSig(plan) : '' }); if (warmOn()) warmStart(DB.active); }
  save();
  if (!plan) UI.sheet = { type: 'pick', mode: 'add', ctx: 'train', q: '', muscle: 'Alle' };
}
function editSession(s) {
  DB.active = { planId: s.planId, planName: s.planName || 'Freies Training', start: Date.now(), cur: 0, restEnd: null, restTotal: 0, sw: null,
    editId: s.id, backdate: s.date, duration: s.duration,
    items: s.entries.map((en) => ({ ex: en.ex, ...(en.pg ? { pull: en.pg.t, pg: en.pg } : {}), sets: en.sets.map((x) => ({ kg: x.kg ? fmtKg(x.kg) : '', reps: String(x.reps), pr: '', done: true, ...(x.w ? { w: true } : {}), ...(x.rir != null ? { rir: x.rir } : {}) })) })) };
  save(); UI.page = { type: 'train', view: 'list' }; UI.sheet = null;
}
const clockLabel = (A) => (A.backdate ? `${A.editId ? 'Bearbeiten' : 'Nachtrag'} · ${shortDate(A.backdate)}` : fmtClock((Date.now() - A.start) / 1000));
function shortDate(d) { d = new Date(d.length === 10 ? d + 'T12:00:00' : d); return `${d.getDate()}. ${MONTHS[d.getMonth()].slice(0, 3)}.`; }
function itemDone(it) { return it.sets.length > 0 && it.sets.every((s) => s.done); }
const itemSettled = (it) => !!it.skip || itemDone(it);
function restBar(A) {
  const resting = A.restEnd && A.restEnd > Date.now();
  return `<div class="restline ${resting ? '' : 'hide'}" id="rest"><div class="bar"><i id="restbar" style="width:${resting ? Math.round((A.restEnd - Date.now()) / 10 / A.restTotal) : 0}%"></i></div><span class="small num">Pause <b id="restnum">${resting ? fmtClock((A.restEnd - Date.now()) / 1000) : ''}</b></span><button class="textbtn" data-a="skiprest">Weiter</button></div>`;
}
/* Gleicher Kopf in Übung und Übersicht: links raus (Training läuft weiter), rechts beenden */
const trainHead = (A) => `<div class="thead"><button class="textbtn" data-a="leave">${ic('back')}${A.backdate ? 'Verlauf' : 'Heute'}</button><div class="mid"><b>${esc(A.planName)}</b><span class="small num" ${A.backdate ? '' : 'id="elapsed"'}>${clockLabel(A)}</span></div><button class="textbtn" style="justify-self:end" data-a="endmenu">Beenden</button></div>`;
const contBtn = (A, i) => `<button class="btn two" data-a="goto" data-i="${i}"><span>${doneSets(A.items[i]).length ? 'Weitermachen mit' : 'Weiter mit'}</span><b class="ell">${esc(EX(A.items[i].ex).name)}</b></button>`;
const addBtn = (from, txt = 'Übung hinzufügen') => `<button class="btn ghost" data-a="pick" data-mode="add" data-ctx="train" data-from="${from}">${ic('plus', 's')}${txt}</button>`;
/* Lange Namen an sinnvoller Stelle trennen */
const shy = (n) => esc(n).replace(/([a-zäöüß])(drücken|presse|heben|strecker|beuger|stoßen|rudern)/g, '$1\u00AD$2');
/* Eine Zeile der Übersicht */
function flowRow(A, it, i) {
  const e = EX(it.ex), last = lastEntry(e.id), sg = suggestion(e.id), [lo, hi] = repRange(e.id), ws = working(it.sets), nd = doneSets(it).length;
  const cur = !A.pre && i === contIdx(A), done = itemDone(it), open = !done && !it.skip;
  const top = last ? Math.max(...working(last.entry.sets).map((x) => x.kg || 0)) : 0;
  const up = A.pre && sg && sg.up && sg.kg != null && top ? `<b class="up num">+${fmtKg(sg.kg - top)} kg</b>` : '';
  const ready = `${it.pull ? pullText({ reps: ws.map((x) => +x.pr || 0), kg: num(ws[0] && ws[0].kg) || 0 }) : `${ws.length} × ${e.kind === 'time' ? 'Zeit' : lo + '–' + hi}`}${it.all && it.all.length > ws.length ? ` statt ${it.all.length} Sätze` : ''}${last ? ' · zuletzt ' + lastShort(e, last).replace(' ', '\u00a0') : ''}`;
  const sub = it.skip ? 'Übersprungen' : nd ? esc(entryText(it.ex, { sets: doneSets(it).map((x) => ({ kg: num(x.kg) || 0, reps: num(x.reps) || 0, w: x.w })) })) : ready;
  const bars = !A.pre && open ? `<span class="sbars">${ws.map((x) => `<i class="${x.done ? 'on' : ''}"></i>`).join('')}</span>` : '';
  const tag = cur ? `<span class="ftag">${nd ? 'Gerade dran' : 'Als Nächstes'}</span>` : it.warm ? '<span class="ftag">Warm-up</span>' : it.extra && A.planId ? '<span class="ftag g">Zusätzlich</span>' : `<span class="ftag g">${esc(e.focus || e.muscle)}</span>`;
  const right = it.skip ? `<button class="mini" data-a="unskip" data-i="${i}">Doch</button>`
    : done ? `<span class="fcheck">${ic('check', 's')}</span>`
    : nd ? '' : `<button class="iconbtn" data-a="pick" data-mode="swap" data-ctx="train" data-i="${i}" aria-label="${esc(e.name)} tauschen">${ic('swap', 's')}</button>`;
  return `<div class="frow ${cur ? 'cur' : ''} ${done ? 'done' : ''} ${it.skip ? 'skip' : ''}" data-row="${i}">
    ${A.items.length > 1 ? `<span class="handle" data-drag="${i}" aria-label="Verschieben">${ic('grip', 's')}</span>` : ''}
    <button class="frmain" data-a="${A.pre ? 'ex' : 'goto'}" data-ex="${e.id}" data-i="${i}"><span class="fpic">${e.img ? `<img src="${imgA(e)}" alt="">` : ic('bell')}</span>
      <span class="col grow">${tag}<span class="fname">${shy(e.name)}</span><span class="small num">${sub} ${up}</span>${bars}${it.link && A.items[i + 1] ? `<span class="small" style="color:var(--redtext)">Supersatz mit der nächsten</span>` : ''}</span></button>
    ${right}</div>`;
}
function viewFlow(A) {
  const n = A.items.length, own = A.items.filter((x) => !x.warm), wm = warmMin(A), nSets = own.reduce((a, it) => a + working(it.sets).length, 0), settled = A.items.filter(itemSettled).length, ci = contIdx(A);
  const mins = estMin(nSets, wm);
  const head = A.pre
    ? `<div class="thead"><button class="textbtn" data-a="flowback">${ic('back')}Zurück</button><span></span><span></span></div>`
    : trainHead(A);
  const title = A.pre
    ? `<div class="col fhead"><span class="label">Das kommt heute dran</span><h1 class="h1">${esc(A.planName)}</h1><p class="sub num">${own.length === 1 ? '1 Übung' : own.length + ' Übungen'} · ${nSets} Sätze · ca. ${mins} min${wm ? ' mit Warm-up' : ''}</p></div>${timeBox(A)}`
    : `<div class="col fhead"><h1 class="h1">Übersicht</h1><p class="sub num">${settled} von ${n} Übungen erledigt</p><div class="fbar"><i style="width:${n ? Math.round(settled / n * 100) : 0}%"></i></div></div>`;
  const rows = n ? `<div class="flow" data-rows>${A.items.map((it, i) => flowRow(A, it, i)).join('')}</div>` : '<div class="empty">Noch keine Übung.<br>Such dir eine aus deinem Pool aus.</div>';
  const foot = !n ? '' : A.pre ? `<div class="trainfoot"><button class="btn" data-a="go">Los geht’s</button></div>`
    : `${restBar(A)}<div class="trainfoot">${ci >= 0 ? contBtn(A, ci) : `<button class="btn" data-a="endmenu">Zusammenfassung</button>`}</div>`;
  return { cls: 'train', body: `${head}${title}${pullExtra(A)}${warmRow(A)}${warmAsk(A)}${rows}${cutRows(A, 'list')}${addBtn('list')}`, foot };
}
/* Rückblick, bevor wirklich gespeichert wird: ergänzen oder abschließen */
function viewReview(A) {
  const did = [], open = [];
  A.items.forEach((it, i) => (doneSets(it).length ? did : open).push([it, i]));
  const sets = did.reduce((a, [it]) => a + working(doneSets(it)).length, 0);
  const vol = did.reduce((a, [it]) => a + (EX(it.ex).kind === 'time' ? 0 : working(doneSets(it)).reduce((b, x) => b + (num(x.kg) || 0) * (num(x.reps) || 0), 0)), 0);
  const min = Math.max(1, Math.round((A.backdate ? A.duration : (Date.now() - A.start) / 1000) / 60));
  const pic = (e) => `<span class="fpic s">${e.img ? `<img src="${imgA(e)}" alt="">` : ic('bell')}</span>`;
  const rowD = ([it, i]) => { const e = EX(it.ex), d = doneSets(it), part = d.length < it.sets.length;
    return `<div class="frow"><button class="frmain" data-a="goto" data-i="${i}">${pic(e)}<span class="col grow"><span class="fname">${shy(e.name)}</span><span class="small num">${esc(entryText(it.ex, { sets: d.map((x) => ({ kg: num(x.kg) || 0, reps: num(x.reps) || 0, w: x.w })) }))}</span>${part ? `<span class="small" style="color:var(--redtext)">${d.length} von ${it.sets.length} Sätzen</span>` : ''}</span></button>
      <button class="mini" data-a="moreset" data-i="${i}">${part ? 'Weiter' : '+ Satz'}</button></div>`; };
  const left = open.map(([it]) => EX(it.ex).name);
  return { cls: 'train', body: `
    <div class="thead"><button class="textbtn" data-a="reviewback">${ic('back')}Zurück</button><div class="mid"><b>${esc(A.planName)}</b><span class="small num" ${A.backdate ? '' : 'id="elapsed"'}>${clockLabel(A)}</span></div><span></span></div>
    <div class="col fhead"><h1 class="h1">${did.length ? (A.backdate ? 'Das hast du gemacht' : 'Das hast du heute gemacht') : 'Noch kein Satz eingetragen'}</h1></div>
    ${did.length ? `<div class="rstats"><span><b class="num">${min}</b>Minuten</span><span><b class="num">${sets}</b>${sets === 1 ? 'Satz' : 'Sätze'}</span><span><b class="num">${vol >= 1000 ? fmtKg(Math.round(vol / 100) / 10) + ' t' : Math.round(vol) + ' kg'}</b>bewegt</span></div><div class="flow rev">${did.map(rowD).join('')}</div>` : ''}
    ${left.length ? `<button class="openline" data-a="overview"><span class="col grow"><b>${left.length === 1 ? '1 Übung' : left.length + ' Übungen'} nicht gemacht</b><span class="small">${esc(left.join(', '))}</span></span>${ic('next')}</button>` : ''}
    ${addBtn('review', did.length ? 'Noch eine Übung machen' : 'Übung hinzufügen')}
    <button class="btn danger" data-a="discard">${UI.page.sure ? 'Wirklich verwerfen? Nochmal tippen' : A.editId ? 'Änderungen verwerfen' : A.backdate ? 'Nachtrag verwerfen' : 'Training verwerfen'}</button>`,
    foot: `<div class="trainfoot">${did.length ? `<button class="btn" data-a="finish">${A.editId ? 'Änderungen speichern' : A.backdate ? 'Nachtrag speichern' : 'Training abschließen'}</button>` : `<button class="btn" data-a="overview">Weiter trainieren</button>`}</div>` };
}
function viewTrain() {
  const A = DB.active;
  if (A.warm && UI.page.view === 'warm') return viewWarm(A);
  if (A.pre || UI.page.view === 'list' || (!A.items.length && UI.page.view !== 'review')) return viewFlow(A);
  if (UI.page.view === 'review') return viewReview(A);
  A.cur = Math.min(A.cur, A.items.length - 1);
  const it = A.items[A.cur], e = EX(it.ex), kind = e.kind;
  const curSet = it.sets.findIndex((s) => !s.done);
  const last = lastEntry(e.id), note = (exSet(e.id).note || '').trim(), sug = suggestion(e.id);
  const isPull = PULL.includes(e.id), pla0 = isPull && pullProg() ? null : plateau(e.id), pla = pla0 && !(sug && sug.up) ? pla0 : null;
  const steps = A.items.map((x, i) => `<button class="${i === A.cur ? 'cur' : ''} ${itemDone(x) ? 'done' : x.skip ? 'skip' : ''} ${x.link && A.items[i + 1] ? 'ln' : ''}" data-a="goto" data-i="${i}" aria-label="Übung ${i + 1}"><i></i></button>`).join('');
  let wn = 0;
  const label = it.sets.map((x) => (x.w ? 'A' : String(++wn)));
  const nWork = it.sets.filter((x) => !x.w).length, [lo, hi] = repRange(e.id);
  const sname = (s) => (s.w ? 'Aufwärmen' : `Satz ${label[it.sets.indexOf(s)]}`);
  const sval = (s) => (kind === 'time' ? (num(s.reps) ? fmtClock(num(s.reps)) : '–')
    : `${kind === 'bw' && !num(s.kg) ? 'Körper' : fmtKg(num(s.kg) || 0) + ' kg'} × ${s.done ? s.reps : (s.reps || '–')}${s.done && s.rir != null ? `<small> · ${s.rir === 3 ? '3+' : s.rir} übrig</small>` : ''}`);
  const rows = it.sets.map((s, i) => (i === curSet ? '' : s.done
    ? `<div class="sline done ${s.w ? 'warm' : ''}"><span>${sname(s)}</span><span class="num">${sval(s)}</span><button class="check on" data-a="undo" data-i="${i}" aria-label="${sname(s)} zurücknehmen"><i>${ic('check', 's')}</i></button></div>`
    : `<div class="sline ${s.w ? 'warm' : ''}"><span>${sname(s)}</span><span class="num">${sval(s)}</span><span></span></div>`)).join('');
  let tiles = '';
  if (curSet >= 0) {
    const s = it.sets[curSet];
    tiles = kind === 'time'
      ? `<div class="tiles"><label class="tile2"><span class="label">Zeit · Sekunden</span><span class="row" style="gap:8px;align-items:baseline"><input class="big num" inputmode="numeric" value="${esc(s.reps)}" placeholder="${esc(s.pr || '60')}" data-i="reps" data-s="${curSet}" aria-label="Sekunden"><span class="small num" id="sw">${A.sw ? fmtClock((Date.now() - A.sw) / 1000) : ''}</span></span></label></div>`
      : `<div class="tiles"><label class="tile2"><span class="label">${kind === 'bw' ? 'Zusatz' : 'Gewicht'}</span><span class="row" style="gap:6px;align-items:baseline"><input class="big num" inputmode="decimal" value="${esc(s.kg)}" placeholder="0" data-i="kg" data-s="${curSet}" aria-label="Gewicht in kg"><span class="small">kg</span></span></label>
         <label class="tile2"><span class="label">Wiederh.</span><span class="row" style="gap:6px;align-items:baseline"><input class="big num" inputmode="numeric" value="${esc(s.reps)}" placeholder="${esc(s.pr || String(hi))}" data-i="reps" data-s="${curSet}" aria-label="Wiederholungen"><span class="small">Ziel ${it.pull && s.pr ? esc(s.pr) : `${lo}–${hi}`}</span></span></label></div>`;
  }
  const curS = curSet >= 0 ? it.sets[curSet] : null;
  const rirRow = curS && !curS.w && kind !== 'time' ? `<div class="rirrow"><span class="small">Wie viele Wdh. wären noch gegangen?</span><div class="rirs">${[0, 1, 2, 3].map((v) => `<button class="${curS.rir === v ? 'on' : ''}" data-a="rir" data-v="${v}">${v === 3 ? '3+' : v}</button>`).join('')}</div></div>` : '';
  const curLabel = curSet >= 0 ? (it.sets[curSet].w ? 'Aufwärmsatz' : `Satz ${label[curSet]} von ${nWork}`) : it.skip ? '' : 'Erledigt';
  const rest = restBar(A);
  const allDone = itemSettled(it), nx = nextOpen(A);
  let main;
  if (!allDone) {
    if (kind === 'time') main = A.sw ? `<button class="btn" data-a="swstop">Stopp · speichern</button>` : `<button class="btn" data-a="swstart">${ic('clock', 's')}Stoppuhr</button>`;
    else main = `<button class="btn" data-a="saveset" data-i="${curSet}">${it.sets[curSet].w ? 'Aufwärmsatz speichern' : `Satz ${label[curSet]} speichern`}</button>`;
  } else if (nx >= 0) main = contBtn(A, nx);
  else main = `<button class="btn" data-a="endmenu">Zusammenfassung</button>`;
  const body = `
    ${trainHead(A)}
    <div class="steps">${steps}</div>
    <div class="stagewrap"><button class="stagebtn" data-a="ex" data-ex="${e.id}" data-i="${A.cur}" aria-label="Details zu ${esc(e.name)}">${stage(e, 250)}</button>
      ${A.cur > 0 ? `<button class="snav l" data-a="goto" data-i="${A.cur - 1}" aria-label="Vorige Übung">${ic('back')}</button>` : ''}${A.cur < A.items.length - 1 ? `<button class="snav r" data-a="goto" data-i="${A.cur + 1}" aria-label="Nächste Übung">${ic('next')}</button>` : ''}</div>
    <div class="between namerow"><h1 class="h2 grow">${esc(e.name)}</h1><span class="small num">${curLabel}</span></div>
    <div class="row tools">${studyBadge(e)}${it.skip ? '' : `<button class="badge gray" data-a="exset" data-ex="${e.id}">${ic('note', 'xs')}Notiz</button><button class="badge gray" data-a="pick" data-mode="swap" data-ctx="train" data-i="${A.cur}">${ic('swap', 'xs')}Tauschen</button>`}</div>
    ${it.link || (A.items[A.cur - 1] && A.items[A.cur - 1].link) ? `<p class="sslabel">${ic('link', 'xs')}Supersatz mit ${esc(EX((it.link ? A.items[A.cur + 1] : A.items[A.cur - 1]).ex).name)}</p>` : ''}
    <p class="small lastline">${last ? `Letztes Mal (${ago(last.date)}): ${esc(entryText(e.id, last.entry))}` : 'Zum ersten Mal dabei'}</p>
    ${note ? `<button class="notecard" data-a="exset" data-ex="${e.id}">${ic('note', 's')}<span>${esc(note)}</span></button>` : ''}
    ${pla && !it.skip && !it.sets.some((x) => x.done && !x.w) ? `<div class="sugcard flat"><span class="col grow" style="gap:2px"><span class="label">Stillstand</span><b>Seit ${pla.k} Trainings keine Steigerung</b><span class="small" style="line-height:1.4">${pla.top && kind === 'kg' ? `Mach heute ein leichteres Training mit ${fmtKg(deloadKg(e.id, pla.top))} kg (etwa −10 %) und steigere danach wieder.` : 'Probier einen anderen Wiederholungsbereich oder tausch die Übung für ein paar Wochen.'} Oft hilft auch mehr Schlaf und Essen.</span></span>
      <span class="col" style="gap:6px">${pla.top && kind === 'kg' && working(it.sets).some((x) => !x.done && num(x.kg) !== deloadKg(e.id, pla.top)) ? `<button class="mini" data-a="deload">−10 %</button>` : ''}<button class="mini" data-a="exset" data-ex="${e.id}">Bereich</button></span></div>` : ''}
    ${isPull && !A.backdate ? pullCard(it) : ''}
    ${sug && !(isPull && pullProg()) && !(pla && !sug.up) && !it.skip && !it.sets.some((x) => x.done && !x.w) ? `<div class="sugcard ${sug.up ? 'up' : ''}"><span class="col grow" style="gap:2px"><span class="label" style="color:${sug.up ? 'var(--redtext)' : 'var(--muted)'}">${sug.up ? 'Steigern' : 'Vorschlag'}</span><b class="num">${esc(sug.head)}</b><span class="small" style="line-height:1.4">${esc(sug.why)}</span></span>
      ${sug.kg != null && working(it.sets).some((x) => !x.done && num(x.kg) !== sug.kg) ? `<button class="mini" data-a="usesug">Übernehmen</button>` : ''}</div>` : ''}
    ${it.skip ? `<div class="card skipcard"><span class="col grow" style="gap:2px"><b>Übersprungen</b><span class="small">Diese Übung zählt nicht mit.</span></span><button class="mini" data-a="unskip">Doch machen</button></div>` : `
    ${tiles}
    ${rirRow}
    <div class="slist">${rows}</div>
    <div class="row setacts"><button class="textbtn" data-a="addset">${ic('plus', 's')}Satz</button>
      ${it.sets.length > 1 && !it.sets[it.sets.length - 1].done ? `<button class="textbtn" data-a="delset">${ic('minus', 's')}Satz</button>` : ''}
      ${kind === 'time' ? '' : it.sets.some((x) => x.w && !x.done) ? `<button class="textbtn" data-a="delwarm">${ic('minus', 's')}Aufwärmen</button>` : `<button class="textbtn" data-a="addwarm">${ic('plus', 's')}Aufwärmen</button>`}
      ${PLATED.includes(e.id) ? `<button class="textbtn" data-a="plates">Scheiben</button>` : ''}
      ${it.sets.some((x) => x.done) ? '' : `<button class="textbtn" style="margin-left:auto" data-a="skipex">${ic('next', 's')}Überspringen</button>`}</div>`}
    ${tipsBlock(e)}`;
  const foot = `${rest}<div class="trainfoot"><button class="iconbtn ovbtn" data-a="overview">${ic('list')}<span>Übersicht</span></button>${main}</div>`;
  return { cls: 'train', body, foot, raw: true };
}
function commitSet(i) {
  const A = DB.active, it = A.items[A.cur], s = it.sets[i], kind = EX(it.ex).kind;
  it.skip = false;
  const reps = num(s.reps) ?? num(s.pr);
  if (!reps || reps <= 0) { toast(kind === 'time' ? 'Trag die Sekunden ein' : 'Trag die Wiederholungen ein'); return false; }
  s.reps = String(Math.round(reps)); s.kg = num(s.kg) ? fmtKg(num(s.kg)) : '';
  s.done = true;
  const next = it.sets[i + 1];
  if (next && !next.done && !next.kg && !!next.w === !!s.w) next.kg = s.kg;
  const more = A.items.some((x) => !itemDone(x));
  let rest = s.w ? Math.min(60, restFor(it.ex)) : restFor(it.ex, it), jump = null;
  const nx = A.items[A.cur + 1], pv = A.items[A.cur - 1];
  if (!s.w && it.link && nx && nx.sets.some((x) => !x.done && !x.w)) { jump = A.cur + 1; rest = 0; }
  else if (!s.w && pv && pv.link && pv.sets.some((x) => !x.done && !x.w)) { jump = A.cur - 1; rest = Math.max(rest, restFor(pv.ex)); }
  if (rest && more && !A.backdate) { A.restTotal = rest; A.restEnd = Date.now() + rest * 1000; } else A.restEnd = null;
  if (jump != null) { A.cur = jump; A.sw = null; toast(`Supersatz: weiter mit ${EX(A.items[jump].ex).name}`); }
  save(); return true;
}
function finishTraining() {
  const A = DB.active;
  const entries = A.items.map((it) => ({ ex: it.ex, ...(pullMet(it) ? { pg: pullMet(it) } : {}), sets: it.sets.filter((s) => s.done).map((s) => ({ kg: num(s.kg) || 0, reps: num(s.reps) || 0, ...(s.w ? { w: true } : {}), ...(s.rir != null ? { rir: s.rir } : {}) })) })).filter((e) => e.sets.length);
  DB.active = null; UI.page = null; UI.tab = 'heute';
  if (A.backdate) UI.tab = 'verlauf';
  if (!entries.length) { save(); toast(A.editId ? 'Keine Sätze – nichts geändert' : 'Kein Satz gespeichert – Training verworfen'); return; }
  const date = A.editId ? A.backdate : A.backdate ? new Date(A.backdate + 'T18:00:00').toISOString() : new Date(A.start).toISOString();
  const others = DB.sessions.filter((x) => x.id !== A.editId);
  const earlier = others.filter((x) => new Date(x.date) < new Date(date));
  const records = entries.filter((en) => { const b = bestSet(en.ex, earlier), k = EX(en.ex).kind; return b && working(en.sets).some((s) => setScore(k, s) > setScore(k, b)); }).map((en) => en.ex);
  const session = { id: A.editId || uid(), date, planId: A.planId, planName: A.planName, duration: A.backdate ? A.duration : Math.round((Date.now() - A.start) / 1000), entries, u: Date.now() };
  DB.sessions = others.concat([session]).sort((a, b) => new Date(a.date) - new Date(b.date)); save();
  if (A.backdate) UI.month = new Date(new Date(date).getFullYear(), new Date(date).getMonth(), 1);
  UI.sel = null;
  UI.sheet = { type: 'summary', id: session.id, records };
}

/* ---------- Sheets ---------- */
function sheetStudy(e) {
  const st = STUDIES[e.study];
  const max = st.chart ? Math.max(...st.chart.rows.map((r) => r[1])) : 1;
  return `<div class="between" style="align-items:flex-start"><div class="col" style="gap:6px"><span class="label">Warum diese Übung?</span><h1 class="h2">${esc(e.name)}</h1></div><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <div class="row" style="gap:8px;flex-wrap:wrap"><span class="badge"><i class="dot" style="width:7px;height:7px"></i>${esc(st.level)}</span><span class="badge gray">${esc(st.meta)}</span></div>
    ${st.chart ? `<div class="chart"><span class="small">${esc(st.chart.title)}</span>${st.chart.rows.map((r, i) => `<div class="${i ? '' : 'first'}"><div class="between" style="font-size:14px;font-weight:600"><span>${esc(r[0])}</span><span class="val num">+${String(r[1]).replace('.', ',')} %</span></div><div class="track"><i style="width:${Math.round(r[1] / max * 100)}%"></i></div></div>`).join('')}</div>` : ''}
    <p class="body">${esc(st.text)}</p>
    <div class="hint">${ic('bulb')}<span><b>So nutzt du es:</b> ${esc(st.tip)}</span></div>
    <p class="small" style="line-height:1.45">Quelle: ${esc(st.source)}. Eine einzelne Studie – ein Hinweis, kein Naturgesetz.</p>
    <a class="btn sec" href="${st.url}" target="_blank" rel="noopener" style="text-decoration:none">Studie ansehen${ic('ext', 's')}</a>`;
}
function sheetEx(e, sh) {
  const best = bestSet(e.id), last = lastEntry(e.id), st = e.study ? STUDIES[e.study] : null;
  const ctx = sh.ctx, plan = ctx === 'plan' ? curPlan() : null, it = plan ? plan.items[sh.i] : null;
  return `<div class="between" style="align-items:flex-start"><div class="col" style="gap:4px"><h1 class="h2">${esc(e.name)}</h1><span class="small">${esc(e.muscle)}${e.custom ? ' · eigene Übung' : ''}</span></div><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    ${stage(e, 240)}
    ${focusRow(e)}
    ${st ? `<button class="tipcard" style="text-align:left" data-a="study" data-ex="${e.id}"><span class="col grow"><span class="row" style="gap:6px;color:var(--redtext);font-size:13px;font-weight:600">${ic('flask', 'xs')}${esc(st.level)}</span><span class="small" style="color:#D6D6DB;line-height:1.4">${esc(st.short)}</span></span>${ic('next')}</button>` : ''}
    ${(exSet(e.id).note || '').trim() ? `<button class="notecard" data-a="exset" data-ex="${e.id}">${ic('note', 's')}<span>${esc(exSet(e.id).note.trim())}</span></button>` : ''}
    <div class="row"><div class="card stat"><span class="small">Bestleistung</span><b style="font-size:17px" class="num">${best ? esc(setText(e.kind, best)) : '–'}</b></div><div class="card stat"><span class="small">Zuletzt</span><b style="font-size:17px">${last ? ago(last.date) : '–'}</b></div>${e.kind === 'kg' && last ? `<div class="card stat"><span class="small">Max geschätzt</span><b style="font-size:17px" class="num">${fmtKg(Math.round(bestE1rm(e.id) * 2) / 2)} kg</b></div>` : ''}</div>
    ${(() => { const h = exHistory(e.id); if (!h.length) return ''; const unit = e.kind === 'time' ? 's' : e.kind === 'bw' && !h.some((x) => x.entry.sets.some((y) => y.kg)) ? 'Wdh.' : 'kg';
      const canMax = unit === 'kg' && e.kind === 'kg', showMax = canMax && UI.chart === 'max';
      const pts = showMax ? h.map((x) => ({ d: x.d, y: Math.round(e1rm(x.entry) * 2) / 2 })) : h;
      const seg = canMax ? `<div class="seg small2"><button class="${showMax ? '' : 'on'}" data-a="chart" data-v="">Gewicht</button><button class="${showMax ? 'on' : ''}" data-a="chart" data-v="max">Geschätztes Max</button></div>` : '';
      return `<div class="col" style="gap:8px"><span class="label">Fortschritt · ${showMax ? 'geschätztes Maximalgewicht' : unit === 'kg' ? 'schwerstes Gewicht' : unit === 's' ? 'längste Zeit' : 'meiste Wiederholungen'}</span>${seg}${h.length > 1 ? lineChart(pts.slice(-40), unit) : '<p class="small">Die Kurve erscheint ab dem zweiten Training.</p>'}
        ${showMax ? `<p class="small" style="line-height:1.45">So viel würdest du etwa einmal schaffen, geschätzt aus Gewicht und Wiederholungen (Epley-Formel). Je weniger Wiederholungen, desto genauer.</p>` : ''}
        <div class="hist">${h.slice(-5).reverse().map((x) => `<div><span class="small">${shortDate(x.d.toISOString())}</span><span>${esc(entryText(e.id, x.entry))}</span></div>`).join('')}</div></div>`; })()}
    ${PULL.includes(e.id) ? pullCard(null) : ''}
    ${tipsBlock(e)}
    <button class="btn ghost" data-a="exset" data-ex="${e.id}">${ic('note', 's')}Notiz &amp; Einstellungen</button>
    ${it ? `<div class="optrow"><b>Sätze</b><div class="stepper"><button data-a="plansets" data-d="-1" aria-label="Weniger Sätze">${ic('minus', 's')}</button><b class="num">${it.sets}</b><button data-a="plansets" data-d="1" aria-label="Mehr Sätze">${ic('plus', 's')}</button></div></div>
      ${sh.i < plan.items.length - 1 ? `<button class="optrow" data-a="planlink" style="text-align:left"><span class="col grow" style="gap:2px"><b>Supersatz mit „${esc(EX(plan.items[sh.i + 1].ex).name)}“</b><span class="small">Abwechselnd ohne Pause dazwischen, Pause erst nach beiden.</span></span><span class="switch ${it.link ? 'on' : ''}"><i></i></span></button>` : ''}
      <div class="row"><button class="btn sec" data-a="pick" data-mode="swap" data-ctx="plan" data-i="${sh.i}">${ic('swap', 's')}Tauschen</button><button class="btn sec" style="color:var(--redtext)" data-a="planremove">${ic('trash', 's')}Entfernen</button></div>`
    : ctx === 'train' ? (() => { const x = sh.i != null ? DB.active.items[sh.i] : null; if (!x || x.ex !== e.id) return ''; const nd = doneSets(x).length;
      return `<div class="optrow"><b>Sätze heute</b><div class="stepper"><button data-a="flowsets" data-d="-1" aria-label="Weniger Sätze">${ic('minus', 's')}</button><b class="num">${working(x.sets).length}</b><button data-a="flowsets" data-d="1" aria-label="Mehr Sätze">${ic('plus', 's')}</button></div></div>
      ${nd ? '' : `<div class="row"><button class="btn sec" data-a="pick" data-mode="swap" data-ctx="train" data-i="${sh.i}">${ic('swap', 's')}Tauschen</button><button class="btn sec" style="color:var(--redtext)" data-a="trainremove" data-i="${sh.i}">${ic('trash', 's')}Weglassen</button></div>`}`; })() : `<button class="btn sec" data-a="togglemine" data-ex="${e.id}">${isMine(e.id) ? `${ic('check', 's')}In meinem Pool` : `${ic('plus', 's')}In meinen Pool`}</button>
      ${DB.plans.length ? `<span class="label">Zu einem Plan hinzufügen</span><div class="chips">${DB.plans.map((p) => { const has = p.items.some((x) => x.ex === e.id); return `<button class="chip ${has ? 'on' : ''}" data-a="toplan" data-id="${p.id}" data-ex="${e.id}">${has ? '✓ ' : '+ '}${esc(p.name)}</button>`; }).join('')}</div>` : ''}
      ${e.custom ? `<button class="btn danger" data-a="delcustom" data-ex="${e.id}">Eigene Übung löschen</button>` : ''}`}`;
}
function curPlan() { return UI.page && UI.page.type === 'plan' ? DB.plans.find((p) => p.id === UI.page.id) : null; }
function sheetPick(sh) {
  const swap = sh.mode === 'swap';
  const inUse = sh.ctx === 'train' ? DB.active.items.map((i) => i.ex) : (curPlan() ? curPlan().items.map((i) => i.ex) : []);
  const old = swap ? EX(inUse[sh.i]) : null;
  const q = sh.q.trim().toLowerCase();
  const list = allEx().filter((e) => (sh.muscle === 'Alle' || e.muscle === sh.muscle) && (!q || e.name.toLowerCase().includes(q)) && (!swap || e.id !== old.id))
    .sort((a, b) => (isMine(b.id) - isMine(a.id)) || (b.img - a.img) || ((b.study ? 1 : 0) - (a.study ? 1 : 0)));
  const rows = list.map((e) => {
    const used = inUse.includes(e.id);
    return `<button class="card exrow" data-a="choose" data-ex="${e.id}" ${used && swap ? 'disabled style="opacity:.4"' : ''}>${thumb(e)}
      <span class="col grow"><span class="name ell">${esc(e.name)}</span><span class="small">${esc(e.focus || e.muscle)}${isMine(e.id) ? ' · in deinem Pool' : ''}</span></span>
      ${studyBadge(e, false)}${swap ? '' : `<span class="radio ${used ? 'on' : ''}">${used ? ic('check', 'xs') : ''}</span>`}</button>`;
  }).join('');
  return `<div class="between" style="align-items:center"><div class="col"><h1 class="h2">${swap ? 'Übung tauschen' : 'Übung hinzufügen'}</h1>${swap ? `<span class="small">Statt ${esc(old.name)}</span>` : ''}</div>
      ${swap ? `<button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button>` : `<button class="textbtn red" data-a="close">Fertig</button>`}</div>
    ${sh.ctx === 'train' && DB.active.planId && !DB.active.editId ? `<div class="seg"><button class="${sh.perm ? '' : 'on'}" data-a="perm" data-v="">Nur heute</button><button class="${sh.perm ? 'on' : ''}" data-a="perm" data-v="1">Auch im Plan</button></div>` : ''}
    <label class="search">${ic('search', 's')}<input type="search" placeholder="Übung suchen" value="${esc(sh.q)}" data-i="pickq" aria-label="Übung suchen"></label>
    <div class="chips">${['Alle'].concat(MUSCLES).map((m) => `<button class="chip ${sh.muscle === m ? 'on' : ''}" data-a="pickmuscle" data-m="${m}">${m}</button>`).join('')}</div>
    <div class="list" id="picklist">${rows || '<div class="empty">Nichts gefunden.</div>'}</div>`;
}
function sheetEndEmpty() {
  const A = DB.active, w = A.editId ? 'Änderungen' : A.backdate ? 'Nachtrag' : 'Training';
  return `<h1 class="h2">Noch kein Satz eingetragen</h1><p class="sub" style="line-height:1.45">Es gibt nichts zu speichern.</p>
    <button class="btn" data-a="close">${A.backdate ? 'Weiter eintragen' : 'Weiter trainieren'}</button>
    <button class="btn danger" data-a="discard">${w} verwerfen</button>`;
}
/* ---------- Training als Bild teilen (1080 × 1350, Lift-Look) ---------- */
async function shareSession(id) {
  const s = DB.sessions.find((x) => x.id === id); if (!s) return;
  try { await Promise.all(['700', '800'].map((w) => document.fonts.load(`${w} 100px "Barlow Condensed"`))); } catch (e) { /* Schrift fehlt: Ersatzschrift */ }
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), D = '"Barlow Condensed", "Arial Narrow", sans-serif', B = '-apple-system, "Inter", "Segoe UI", sans-serif';
  x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
  const P = 84;
  // Logo
  x.save(); x.translate(P, 150); x.transform(1, 0, -0.21, 1, 0, 0);
  x.fillStyle = '#F5F5F5'; x.font = `800 64px ${D}`; x.textBaseline = 'alphabetic'; x.fillText('LIFT', 0, 0);
  const lw = x.measureText('LIFT').width; x.restore();
  x.fillStyle = '#FF3B30'; x.beginPath(); x.arc(P + lw + 14, 150 - 7, 7, 0, Math.PI * 2); x.fill();
  const d = new Date(s.date);
  x.fillStyle = '#8A8A8F'; x.font = `600 28px ${B}`; x.textAlign = 'right';
  x.fillText(`${WDLONG[(d.getDay() + 6) % 7]}, ${d.getDate()}. ${MONTHS[d.getMonth()]} ${d.getFullYear()}`.toUpperCase(), W - P, 146); x.textAlign = 'left';
  // Titel
  const name = (s.planName || 'Training').toUpperCase();
  let fs = 210; x.font = `800 ${fs}px ${D}`; while (x.measureText(name).width > W - 2 * P && fs > 90) { fs -= 6; x.font = `800 ${fs}px ${D}`; }
  x.fillStyle = '#F5F5F5'; x.fillText(name, P, 250 + fs * 0.78);
  x.fillStyle = '#5C5C60'; x.font = `800 ${Math.round(fs * 0.55)}px ${D}`; x.fillText('ERLEDIGT.', P, 250 + fs * 0.78 + fs * 0.58);
  // Zahlen
  const sets = s.entries.reduce((a, e) => a + working(e.sets).length, 0);
  const vol = s.entries.reduce((a, e) => a + working(e.sets).reduce((b, y) => b + (y.kg || 0) * (EX(e.ex).kind === 'time' ? 0 : y.reps), 0), 0);
  const stats = [[String(Math.round(s.duration / 60)), 'MINUTEN'], [String(sets), 'SÄTZE'], [vol >= 1000 ? (Math.round(vol / 100) / 10).toLocaleString('de-DE') + ' t' : Math.round(vol) + ' kg', 'BEWEGT']];
  const sy = 640, cw = (W - 2 * P) / 3;
  x.strokeStyle = '#1F1F22'; x.lineWidth = 2; x.beginPath(); x.moveTo(P, sy - 70); x.lineTo(W - P, sy - 70); x.stroke();
  stats.forEach(([v, l], i) => { x.fillStyle = '#F5F5F5'; x.font = `700 96px ${D}`; x.fillText(v, P + i * cw, sy + 40); x.fillStyle = '#8A8A8F'; x.font = `600 24px ${B}`; x.fillText(l, P + i * cw, sy + 84); });
  // Übungen
  let y = 830;
  const recs = recordIdsFor(s);
  x.fillStyle = '#8A8A8F'; x.font = `600 24px ${B}`; x.fillText('ÜBUNGEN', P, y); y += 22;
  const list = s.entries.slice(0, 6);
  for (const en of list) {
    const e = EX(en.ex), ws = working(en.sets); if (!ws.length) continue;
    const best = ws.reduce((a, b) => (setScore(e.kind, b) > setScore(e.kind, a) ? b : a));
    y += 70; x.strokeStyle = '#1A1A1C'; x.beginPath(); x.moveTo(P, y + 24); x.lineTo(W - P, y + 24); x.stroke();
    x.fillStyle = '#F5F5F5'; x.font = `600 36px ${B}`;
    let nm = e.name; while (x.measureText(nm).width > 560 && nm.length > 4) nm = nm.slice(0, -2) + '…';
    x.fillText(nm, P, y);
    if (recs.includes(en.ex)) { const nw = x.measureText(nm).width; x.fillStyle = '#FF3B30'; x.font = `700 26px ${D}`; x.fillText('BESTLEISTUNG', P + nw + 18, y - 4); }
    x.fillStyle = '#C8C8CC'; x.font = `500 32px ${B}`; x.textAlign = 'right'; x.fillText(`${ws.length} × ${setText(e.kind, best)}`, W - P, y); x.textAlign = 'left';
  }
  if (s.entries.length > list.length) { y += 60; x.fillStyle = '#8A8A8F'; x.font = `500 28px ${B}`; x.fillText(`+ ${s.entries.length - list.length} weitere`, P, y); }
  x.fillStyle = '#FF3B30'; x.fillRect(P, H - 96, 64, 8);
  const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
  const file = new File([blob], `Lift ${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}.png`, { type: 'image/png' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function recordIdsFor(s) {
  const out = [], i = DB.sessions.indexOf(s);
  for (const en of s.entries) {
    const e = EX(en.ex), ws = working(en.sets); if (!ws.length) continue;
    const mine = Math.max(...ws.map((y) => setScore(e.kind, y)));
    let prev = -1; for (let k = 0; k < i; k++) { const p = DB.sessions[k].entries.find((z) => z.ex === en.ex); if (p) for (const y of working(p.sets)) prev = Math.max(prev, setScore(e.kind, y)); }
    if (prev >= 0 && mine > prev) out.push(en.ex);
  }
  return out;
}
function sessionBody(s) {
  return s.entries.map((en) => { const e = EX(en.ex); return `<div class="card exrow">${thumb(e)}<span class="col grow"><span class="name ell">${esc(e.name)}</span><span class="small" style="line-height:1.4">${esc(entryText(en.ex, en))}</span></span></div>`; }).join('');
}
function sheetSummary(sh) {
  const s = DB.sessions.find((x) => x.id === sh.id);
  const sets = s.entries.reduce((a, e) => a + working(e.sets).length, 0);
  const vol = s.entries.reduce((a, e) => a + working(e.sets).reduce((b, x) => b + (x.kg || 0) * (EX(e.ex).kind === 'time' ? 0 : x.reps), 0), 0);
  return `<div class="col" style="gap:6px"><span class="label" style="color:var(--redtext)">Geschafft</span><h1 class="h1">${esc(s.planName)}</h1></div>
    <div class="row"><div class="card stat"><b class="num">${fmtMin(s.duration).replace(' min', '')}</b><span class="small">${fmtMin(s.duration).includes('h') ? 'Dauer' : 'Minuten'}</span></div><div class="card stat"><b class="num">${sets}</b><span class="small">Sätze</span></div><div class="card stat"><b class="num">${vol >= 1000 ? fmtKg(Math.round(vol / 100) / 10) + ' t' : Math.round(vol)}</b><span class="small">${vol >= 1000 ? 'bewegt' : 'kg bewegt'}</span></div></div>
    ${sh.records.length ? `<div class="hint">${ic('trophy')}<span><b>Neue Bestleistung:</b> ${esc(sh.records.map((id) => EX(id).name).join(', '))}</span></div>` : ''}
    <button class="btn sec" data-a="editsession" data-id="${s.id}">${ic('plus', 's')}Doch noch etwas ergänzen</button><button class="btn sec" data-a="share" data-id="${s.id}">${ic('share', 's')}Als Bild teilen</button><button class="btn" data-a="close">Fertig</button>`;
}
function sheetSession(sh) {
  const s = DB.sessions.find((x) => x.id === sh.id);
  return `<div class="between" style="align-items:flex-start"><div class="col"><h1 class="h2">${esc(s.planName || 'Freies Training')}</h1><span class="small">${fmtDate(s.date)} · ${fmtMin(s.duration)}</span></div><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <div class="list">${sessionBody(s)}</div>
    <button class="btn sec" data-a="share" data-id="${s.id}">${ic('share', 's')}Als Bild teilen</button>
    <button class="btn sec" data-a="editsession" data-id="${s.id}">Bearbeiten oder Übung ergänzen</button>
    <button class="btn danger" data-a="delsession" data-id="${s.id}">${sh.sure ? 'Wirklich löschen? Nochmal tippen' : 'Training löschen'}</button>`;
}
function sheetDay(sh) {
  const list = DB.sessions.filter((s) => dayKey(s.date) === sh.d);
  return `<div class="between" style="align-items:center"><h1 class="h2">${fmtDate(sh.d + 'T12:00:00')}</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    ${list.length ? `<div class="list">${list.map((s) => `<button class="card sess" data-a="session" data-id="${s.id}"><span class="col grow"><b style="font-size:16px">${esc(s.planName || 'Freies Training')}</b><span class="small">${fmtMin(s.duration)} · ${s.entries.length === 1 ? '1 Übung' : s.entries.length + ' Übungen'}</span></span>${ic('next')}</button>`).join('')}</div>` : '<p class="sub">An diesem Tag ist kein Training eingetragen.</p>'}
    <button class="btn ${list.length ? 'sec' : ''}" data-a="backfill" data-d="${sh.d}">${ic('plus', 's')}Training nachtragen</button>`;
}
function sheetBackfill(sh) {
  return `<div class="between" style="align-items:center"><h1 class="h2">Training nachtragen</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <div class="col" style="gap:8px"><span class="label">Tag</span><label class="field"><input type="date" value="${sh.d}" max="${dayKey(new Date())}" data-i="bfdate" aria-label="Tag des Trainings"></label></div>
    <div class="col" style="gap:8px"><span class="label">Plan</span><div class="chips">${DB.plans.map((p) => `<button class="chip ${sh.plan === p.id ? 'on' : ''}" data-a="bfplan" data-id="${p.id}">${esc(p.name)}</button>`).join('')}<button class="chip ${sh.plan ? '' : 'on'}" data-a="bfplan" data-id="">Frei</button></div></div>
    <div class="col" style="gap:8px"><span class="label">Dauer</span><div class="seg">${[30, 45, 60, 75, 90].map((m) => `<button class="${sh.min === m ? 'on' : ''}" data-a="bfmin" data-v="${m}">${m} min</button>`).join('')}</div></div>
    <button class="btn" data-a="bfstart">Übungen eintragen${ic('next', 's')}</button>
    <p class="small" style="line-height:1.45">Du trägst die Sätze wie im Training ein, nur ohne Uhr und ohne Pausen-Timer.</p>`;
}
function sheetSettings(sh) {
  const r = DB.settings.rest;
  return `<div class="between" style="align-items:center"><h1 class="h2">Einstellungen</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <div class="col" style="gap:8px"><span class="label">Pause nach jedem Satz</span><div class="seg">${[[0, 'Aus'], [60, '1:00'], [90, '1:30'], [120, '2:00'], [180, '3:00']].map(([v, l]) => `<button class="${r === v ? 'on' : ''}" data-a="rest" data-v="${v}">${l}</button>`).join('')}</div><span class="small">Der Timer läuft immer ohne Ton und ohne Vibration.</span></div>
    <button class="optrow" data-a="awake" style="text-align:left" ${canWake() ? '' : 'disabled'} role="switch" aria-checked="${canWake() && DB.settings.awake !== false}"><span class="col grow" style="gap:2px"><b>Bildschirm im Training anlassen</b><span class="small" style="line-height:1.4">${canWake() ? 'Braucht etwas mehr Akku. Im Stromsparmodus kann das iPhone ihn trotzdem ausschalten.' : 'Dein Gerät kann das nicht. Auf dem iPhone geht es ab iOS 18.4.'}</span></span><span class="switch ${canWake() && DB.settings.awake !== false ? 'on' : ''}"><i></i></span></button>
    <button class="optrow" data-a="warmset" style="text-align:left" role="switch" aria-checked="${warmOn()}"><span class="col grow" style="gap:2px"><b>Warm-up vor jedem Training</b><span class="small" style="line-height:1.4">Erst lockern, dann ein paar lockere Klimmzüge. Du kannst es jedes Mal überspringen.</span></span><span class="switch ${warmOn() ? 'on' : ''}"><i></i></span></button>
    ${remindBlock()}
    ${accountBlock()}
    <div class="col" style="gap:8px"><span class="label">Backup</span>
      <button class="btn sec" data-a="export">Backup speichern</button>
      <label class="btn sec" style="cursor:pointer">Backup laden<input type="file" accept=".json,application/json" data-i="import" class="hide"></label>
      <span class="small" style="line-height:1.45">${cloud() && cloud().user ? 'Zusätzlich zur Cloud kannst du eine Datei speichern.' : 'Ohne Konto liegen deine Daten nur auf diesem Gerät.'} „Backup laden“ liest auch Backups aus dem alten GymLog.${DB.lastBackup ? ` Letztes Backup: ${ago(DB.lastBackup)}.` : ''}</span></div>
    <button class="btn danger" data-a="reset">${sh.sure ? 'Wirklich alles löschen? Nochmal tippen' : 'Alle Daten löschen'}</button>`;
}
/* ---------- Erinnerung über den iPhone-Kalender ----------
   Pro Wochentag und Uhrzeit liegt eine feste Kalender-Datei in cal/ (z. B. cal/mo-17.ics, wöchentlich, mit Hinweis).
   iOS übernimmt nur echte .ics-Dateien aus dem Netz, keine in der App erzeugten – deshalb feste Dateien. */
const REM_DAYS = [['mo', 'Mo', 'Montag'], ['di', 'Di', 'Dienstag'], ['mi', 'Mi', 'Mittwoch'], ['do', 'Do', 'Donnerstag'], ['fr', 'Fr', 'Freitag'], ['sa', 'Sa', 'Samstag'], ['so', 'So', 'Sonntag']];
function remind() { if (!DB.settings.remind) DB.settings.remind = { days: [], h: 17, added: {} }; return DB.settings.remind; }
function remindBlock() {
  const R = DB.settings.remind || { days: [], h: 17, added: {} }, hours = [];
  for (let h = 6; h <= 22; h++) hours.push(h);
  const links = REM_DAYS.filter(([k]) => R.days.includes(k)).map(([k, , name]) => {
    const key = `${k}-${pad2(R.h)}`, done = R.added && R.added[key];
    return `<a class="calrow ${done ? 'done' : ''}" href="cal/${key}.ics" target="_blank" rel="noopener" data-a="calmark" data-k="${key}">${ic('cal', 's')}<span class="grow">${name}, ${R.h}:00 Uhr</span><span class="small">${done ? 'Hinzugefügt' : 'In Kalender'}</span>${done ? ic('check', 's') : ic('next', 's')}</a>`;
  }).join('');
  return `<div class="col" style="gap:10px"><span class="label">Erinnerung an Trainingstage</span>
    <div class="remdays">${REM_DAYS.map(([k, l]) => `<button class="chip ${R.days.includes(k) ? 'on' : ''}" data-a="remday" data-k="${k}">${l}</button>`).join('')}</div>
    <label class="field remtime"><span class="grow">Uhrzeit</span><select data-i="remh" aria-label="Uhrzeit der Erinnerung">${hours.map((h) => `<option value="${h}" ${h === R.h ? 'selected' : ''}>${h}:00 Uhr</option>`).join('')}</select></label>
    ${links ? `<div class="stack">${links}</div>` : ''}
    <span class="small" style="line-height:1.45">${links ? 'Tippe jeden Tag einmal an und dann auf „Hinzufügen“. Dein iPhone-Kalender erinnert dich ab dann jede Woche zu dieser Uhrzeit. Passiert in der App nichts, öffne Lift einmal in Safari und mach es dort. Zum Ändern den alten Termin im Kalender löschen.' : 'Wähl deine Trainingstage, dann erinnert dich dein iPhone-Kalender jede Woche daran.'}</span></div>`;
}
function accountBlock() {
  const C = cloud();
  if (!window.LIFT_FIREBASE) return '';
  if (!C) return `<div class="col" style="gap:8px"><span class="label">Konto</span><p class="small">${window.LiftCloudError ? esc(window.LiftCloudError) : 'Konto wird geladen …'}</p></div>`;
  if (!C.user) return `<div class="col" style="gap:8px"><span class="label">Konto</span><button class="btn" data-a="auth">${ic('cloud', 's')}Anmelden oder Konto erstellen</button><span class="small" style="line-height:1.45">Mit Konto werden deine Trainings, Pläne und Notizen automatisch in der Cloud gesichert. Auf einem neuen Handy meldest du dich an und alles ist wieder da.</span></div>`;
  const st = SYNC.state === 'fehler' ? `<span style="color:var(--redtext)">Abgleich fehlgeschlagen – versucht es beim nächsten Öffnen wieder.</span>` : SYNC.busy ? 'Wird gerade abgeglichen …' : DB.sync.lastOk ? `Zuletzt gesichert ${(() => { const d = new Date(DB.sync.lastOk), a = ago(d.toISOString()); return a === 'heute' ? `heute um ${pad2(d.getHours())}:${pad2(d.getMinutes())}` : a; })()}.` : 'Noch nicht abgeglichen.';
  return `<div class="col" style="gap:8px"><span class="label">Konto</span>
    <div class="card acc">${ic('cloud')}<span class="col grow" style="gap:2px"><b class="ell">${esc(C.user.email)}</b><span class="small">${st}</span></span></div>
    <div class="row"><button class="btn sec" data-a="syncnow">Jetzt abgleichen</button><button class="btn sec" data-a="logout">Abmelden</button></div></div>`;
}
function sheetAuth(sh) {
  const up = sh.mode === 'up';
  return `<div class="between" style="align-items:center"><h1 class="h2">${up ? 'Konto erstellen' : 'Anmelden'}</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <div class="seg"><button class="${up ? '' : 'on'}" data-a="authmode" data-v="in">Anmelden</button><button class="${up ? 'on' : ''}" data-a="authmode" data-v="up">Neues Konto</button></div>
    <label class="field"><input type="email" autocomplete="email" inputmode="email" placeholder="E-Mail" value="${esc(sh.email)}" data-i="authemail" aria-label="E-Mail"></label>
    <label class="field"><input type="password" autocomplete="${up ? 'new-password' : 'current-password'}" placeholder="Passwort${up ? ' (mind. 6 Zeichen)' : ''}" data-i="authpw" aria-label="Passwort"></label>
    ${sh.err ? `<p class="small" style="color:var(--redtext)">${esc(sh.err)}</p>` : ''}${sh.info ? `<p class="small" style="color:var(--text2)">${esc(sh.info)}</p>` : ''}
    <button class="btn" data-a="authgo" ${sh.busy ? 'disabled' : ''}>${sh.busy ? 'Einen Moment …' : up ? 'Konto erstellen' : 'Anmelden'}</button>
    ${up ? '<p class="small" style="line-height:1.45">Deine bisherigen Trainings auf diesem Handy werden ins neue Konto übernommen.</p>' : '<button class="link" data-a="authreset">Passwort vergessen?</button>'}`;
}
function sheetNewEx(sh) {
  return `<div class="between" style="align-items:center"><h1 class="h2">Eigene Übung</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <label class="field"><input placeholder="Name der Übung" value="${esc(sh.name)}" data-i="newname" aria-label="Name der Übung" maxlength="40"></label>
    <div class="col" style="gap:8px"><span class="label">Muskelgruppe</span><div class="chips">${MUSCLES.map((m) => `<button class="chip ${sh.muscle === m ? 'on' : ''}" data-a="newmuscle" data-m="${m}">${m}</button>`).join('')}</div></div>
    <div class="col" style="gap:8px"><span class="label">Erfassung</span><div class="seg">${[['kg', 'Gewicht'], ['bw', 'Körpergewicht'], ['time', 'Zeit']].map(([v, l]) => `<button class="${sh.kind === v ? 'on' : ''}" data-a="newkind" data-v="${v}">${l}</button>`).join('')}</div></div>
    <button class="btn" data-a="createex">Übung anlegen</button>`;
}
function sheetExSet(sh) {
  const e = EX(sh.ex), c = exSet(e.id), r = repRange(e.id), rest = c.rest;
  return `<div class="between" style="align-items:flex-start"><div class="col" style="gap:4px"><span class="label">Notiz &amp; Einstellungen</span><h1 class="h2">${esc(e.name)}</h1></div><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <div class="col" style="gap:8px"><span class="label">Notiz</span><textarea class="area" rows="3" maxlength="300" placeholder="z. B. Sitz Stufe 4, Polster 2, Griff eng" data-i="exnote" aria-label="Notiz zur Übung">${esc(c.note || '')}</textarea><span class="small">Steht beim nächsten Training direkt unter der Übung.</span></div>
    ${e.kind === 'time' ? '' : `<div class="col" style="gap:8px"><span class="label">Wiederholungen pro Satz</span><div class="seg">${[[5, 8], [6, 10], [8, 12], [10, 15], [12, 20]].map(([a, b]) => `<button class="${r[0] === a && r[1] === b ? 'on' : ''}" data-a="exrange" data-v="${a}-${b}">${a}–${b}</button>`).join('')}</div><span class="small">Schaffst du in allen Sätzen die obere Zahl, schlägt Lift mehr Gewicht vor.</span></div>`}
    ${e.kind === 'kg' ? `<div class="col" style="gap:8px"><span class="label">Gewicht steigern um</span><div class="seg">${[[0, 'Auto'], [1.25, '1,25 kg'], [2.5, '2,5 kg'], [5, '5 kg']].map(([v, l]) => `<button class="${(c.step || 0) === v ? 'on' : ''}" data-a="exstep" data-v="${v}">${l}</button>`).join('')}</div></div>` : ''}
    <div class="col" style="gap:8px"><span class="label">Pause bei dieser Übung</span><div class="seg">${[[null, 'Standard'], [60, '1:00'], [90, '1:30'], [120, '2:00'], [180, '3:00']].map(([v, l]) => `<button class="${(rest ?? null) === v ? 'on' : ''}" data-a="exrest" data-v="${v ?? ''}">${l}</button>`).join('')}</div><span class="small">Standard ist deine Pause aus den Einstellungen (${DB.settings.rest ? fmtClock(DB.settings.rest) : 'aus'}).</span></div>
    <button class="btn" data-a="close">Fertig</button>`;
}
function plateHtml(sh) {
  const t = num(sh.kg) || 0, { out, rest } = plates(t, sh.bar);
  if (!t) return '<p class="small">Gib das Gesamtgewicht ein.</p>';
  if (t < sh.bar) return `<p class="small">Das ist weniger als die Stange (${fmtKg(sh.bar)} kg).</p>`;
  const h = { 25: 92, 20: 86, 15: 76, 10: 64, 5: 50, 2.5: 40, 1.25: 32 };
  return `<div class="platebar">${sh.bar ? '<i class="sleeve"></i>' : ''}${out.map((p) => `<span class="plate ${{ 25: 'p25', 20: 'p20', 15: 'p15', 10: 'p10', 5: 'p5', 2.5: 'p2h', 1.25: 'p1q' }[p]}" style="height:${h[p]}px">${fmtKg(p)}</span>`).join('') || '<span class="small">keine Scheiben</span>'}</div>
    <p class="body" style="text-align:center"><b>Pro Seite:</b> ${out.length ? out.map(fmtKg).join(' + ') + ' kg' : 'nichts'}</p>
    ${rest ? `<p class="small" style="text-align:center">${fmtKg(rest)} kg lassen sich mit normalen Scheiben nicht genau legen.</p>` : ''}`;
}
function sheetPlates(sh) {
  return `<div class="between" style="align-items:center"><h1 class="h2">Scheiben-Rechner</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <label class="field"><input inputmode="decimal" value="${esc(sh.kg)}" placeholder="Gesamtgewicht" data-i="platekg" aria-label="Gesamtgewicht in kg"><span class="small">kg gesamt</span></label>
    <div class="col" style="gap:8px"><span class="label">Stange</span><div class="seg">${[[20, '20 kg'], [15, '15 kg'], [10, 'SZ 10'], [0, 'Gerät']].map(([v, l]) => `<button class="${sh.bar === v ? 'on' : ''}" data-a="platebar" data-v="${v}">${l}</button>`).join('')}</div></div>
    <div id="platebox" class="col" style="gap:10px">${plateHtml(sh)}</div>`;
}
function sheetRecords() {
  const l = recordList();
  return `<div class="between" style="align-items:center"><h1 class="h2">Bestleistungen</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    ${l.length ? `<div class="list">${l.map((r) => `<button class="card exrow" style="text-align:left" data-a="ex" data-ex="${r.e.id}">${thumb(r.e)}<span class="col grow"><span class="name ell">${esc(r.e.name)}</span><span class="small">${ago(r.date)}</span></span><b class="num" style="font-size:15px;white-space:nowrap">${esc(setText(r.e.kind, r.best))}</b></button>`).join('')}</div>` : '<p class="sub">Noch keine Trainings gespeichert.</p>'}
    <p class="small">Tippe auf eine Übung, um ihre Fortschrittskurve zu sehen.</p>`;
}
function sheetWeight(sh) {
  const b = DB.body, today = dayKey(new Date()), t = b.find((x) => x.d === today);
  const pts = b.map((x) => ({ d: new Date(x.d + 'T12:00:00'), y: x.kg }));
  const diff = b.length > 1 ? b[b.length - 1].kg - b[0].kg : 0;
  return `<div class="between" style="align-items:center"><h1 class="h2">Körpergewicht</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <div class="row" style="gap:10px"><label class="field grow"><input inputmode="decimal" value="${esc(sh.kg)}" placeholder="${t ? fmtKg(t.kg) : b.length ? fmtKg(b[b.length - 1].kg) : 'z. B. 78,5'}" data-i="bodykg" aria-label="Gewicht heute in kg"><span class="small">kg</span></label><button class="btn" style="width:auto;padding:0 22px" data-a="addweight">${t ? 'Ändern' : 'Eintragen'}</button></div>
    ${b.length > 1 ? `${lineChart(pts, 'kg')}<p class="small">Seit ${shortDate(b[0].d)}: <b style="color:var(--text)">${diff > 0 ? '+' : ''}${fmtKg(Math.round(diff * 10) / 10)} kg</b></p>` : '<p class="small">Die Kurve erscheint ab dem zweiten Eintrag. Am besten morgens nach dem Aufstehen wiegen.</p>'}
    ${b.length ? `<div class="hist">${[...b].reverse().slice(0, 8).map((x) => `<div><span class="small">${shortDate(x.d)}</span><span>${fmtKg(x.kg)} kg</span><button class="iconbtn plain" data-a="delweight" data-d="${x.d}" aria-label="Eintrag löschen">${ic('trash', 's')}</button></div>`).join('')}</div>` : ''}`;
}
function sheetGoal() {
  const k = streak();
  return `<div class="between" style="align-items:center"><h1 class="h2">Wochenziel</h1><button class="iconbtn" data-a="close" aria-label="Schließen">${ic('x', 's')}</button></div>
    <p class="sub">Wie oft willst du pro Woche trainieren? Schaffst du das Ziel, wächst deine Serie.</p>
    <div class="seg">${[2, 3, 4, 5, 6].map((v) => `<button class="${k.goal === v ? 'on' : ''}" data-a="setgoal" data-v="${v}">${v}×</button>`).join('')}</div>
    <div class="row"><div class="card stat"><b class="num">${k.thisWeek}</b><span class="small">diese Woche</span></div><div class="card stat"><b class="num">${k.weeks}</b><span class="small">Wochen in Folge</span></div></div>
    <button class="btn" data-a="close">Fertig</button>`;
}
function renderSheet() {
  const sh = UI.sheet; if (!sh) return '';
  let html = '', tall = false;
  if (sh.type === 'study') html = sheetStudy(EX(sh.ex));
  else if (sh.type === 'ex') html = sheetEx(EX(sh.ex), sh);
  else if (sh.type === 'pick') { html = sheetPick(sh); tall = true; }
  else if (sh.type === 'summary') html = sheetSummary(sh);
  else if (sh.type === 'session') html = sheetSession(sh);
  else if (sh.type === 'settings') html = sheetSettings(sh);
  else if (sh.type === 'day') html = sheetDay(sh);
  else if (sh.type === 'backfill') html = sheetBackfill(sh);
  else if (sh.type === 'newex') html = sheetNewEx(sh);
  else if (sh.type === 'exset') html = sheetExSet(sh);
  else if (sh.type === 'records') { html = sheetRecords(); tall = true; }
  else if (sh.type === 'endempty') html = sheetEndEmpty();
  else if (sh.type === 'recap') { html = sheetRecap(sh); tall = true; }
  else if (sh.type === 'weight') html = sheetWeight(sh);
  else if (sh.type === 'goal') html = sheetGoal();
  else if (sh.type === 'auth') html = sheetAuth(sh);
  else if (sh.type === 'plans') html = sheetPlans();
  else if (sh.type === 'pulltest') html = sheetPullTest(sh);
  else if (sh.type === 'plates') html = sheetPlates(sh);
  return `<div class="scrim" data-a="scrim"><div class="sheet ${tall ? 'tall' : ''}" role="dialog" aria-modal="true"><span class="grab"></span>${html}</div></div>`;
}

/* ---------- Rendern ---------- */
let lastScreen = '';
function render() {
  const app = $('#app');
  const old = $('#view'), oldSheet = $('.sheet');
  const scroll = old ? old.scrollTop : 0, sscroll = oldSheet ? oldSheet.scrollTop : 0;
  const oldYear = $('.year'), yScroll = oldYear ? oldYear.scrollLeft : null;
  let v, screen;
  if (UI.page && UI.page.type === 'train' && DB.active) { v = viewTrain(); screen = 'train' + (DB.active.pre && UI.page.view !== 'warm' ? 'pre' : UI.page.view || DB.active.cur); }
  else if (UI.page && UI.page.type === 'plan' && curPlan()) { v = viewPlan(curPlan()); screen = 'plan' + UI.page.id; }
  else { UI.page = null; v = { heute: viewHeute, plaene: viewPlaene, uebungen: viewPool, verlauf: viewVerlauf }[UI.tab](); screen = UI.tab; }
  const tabs = UI.page ? '' : `<nav class="tabbar">${[['heute', 'home', 'Heute'], ['plaene', 'list', 'Pläne'], ['uebungen', 'bell', 'Übungen'], ['verlauf', 'cal', 'Verlauf']].map(([id, icn, l]) => `<button class="tab ${UI.tab === id ? 'on' : ''}" data-a="tab" data-id="${id}">${ic(icn)}<span>${l}</span><i></i></button>`).join('')}</nav>`;
  const sheetKey = UI.sheet ? UI.sheet.type + (UI.sheet.ex || '') : '';
  app.innerHTML = `<main id="view" class="${v.cls || ''}">${v.body}</main>${v.foot || ''}${tabs}${renderSheet()}${UI.toast ? `<div class="toast" role="status">${esc(UI.toast)}</div>` : ''}`;
  if (screen === lastScreen) $('#view').scrollTop = scroll;
  if (sheetKey && sheetKey === render.sheetKey && $('.sheet')) { $('.sheet').scrollTop = sscroll; $('.scrim').style.animation = 'none'; $('.sheet').style.animation = 'none'; }
  const yr = $('.year'); if (yr) yr.scrollLeft = yScroll != null && screen === lastScreen ? yScroll : yr.scrollWidth;
  if ($('canvas.bodymap')) drawBodyMaps();
  lastScreen = screen; render.sheetKey = sheetKey;
  bindDrag(); syncWake();
}

/* ---------- Sortieren per Ziehen ---------- */
function bindDrag() {
  document.querySelectorAll('[data-drag]').forEach((h) => {
    h.onpointerdown = (ev) => {
      const plan = curPlan(), list = plan ? plan.items : DB.active ? DB.active.items : null; if (!list) return;
      ev.preventDefault();
      const row = h.closest('[data-row]'), from = +h.dataset.drag, rows = [...row.parentNode.querySelectorAll('[data-row]')];
      const step = rows.length > 1 ? rows[1].offsetTop - rows[0].offsetTop : row.offsetHeight + 8;
      const y0 = ev.clientY; let to = from;
      row.classList.add('drag'); h.setPointerCapture(ev.pointerId);
      h.onpointermove = (m) => {
        const dy = m.clientY - y0;
        to = Math.max(0, Math.min(rows.length - 1, from + Math.round(dy / step)));
        row.style.transform = `translateY(${dy}px)`;
        rows.forEach((r, i) => { if (r === row) return; let s = 0; if (from < to && i > from && i <= to) s = -step; if (from > to && i < from && i >= to) s = step; r.style.transition = 'transform .15s'; r.style.transform = `translateY(${s}px)`; });
      };
      h.onpointerup = h.onpointercancel = () => {
        h.onpointermove = h.onpointerup = h.onpointercancel = null;
        if (to !== from) {
          const A = plan ? null : DB.active, keep = A && A.items[A.cur];
          const [it] = list.splice(from, 1); list.splice(to, 0, it);
          if (A && !A.pre) A.cur = A.items.indexOf(keep);
          save();
        }
        render();
      };
    };
  });
}

/* ---------- Aktionen ---------- */
/* Laufendes Training wieder öffnen: war das Lockern noch dran, geht es dort weiter */
const trainPage = () => ({ type: 'train', view: DB.active.warm && DB.active.warm.open ? 'warm' : null });
const closeSheet = () => { UI.sheet = null; };
/* Nach „Übung hinzufügen“ aus dem Rückblick direkt zur neuen Übung springen */
function pickDone() {
  const sh = UI.sheet; if (!sh || sh.type !== 'pick' || sh.from !== 'review' || !DB.active) return false;
  const i = DB.active.items.findIndex((x) => x.ex === (sh.added || [])[0]); if (i < 0) return false;
  closeSheet(); DB.active.cur = i; UI.page.view = null; save(); return true;
}
const ACT = {
  tab: (d) => { UI.tab = d.id; UI.page = null; },
  sel: (d) => { UI.sel = d.id; if (UI.sheet && UI.sheet.type === 'plans') closeSheet(); },
  plans: () => { UI.sheet = { type: 'plans' }; },
  start: (d) => startTraining(DB.plans.find((p) => p.id === d.id)),
  free: () => { closeSheet(); if (running()) UI.page = trainPage(); else startTraining(null); },
  resume: () => { UI.page = trainPage(); },
  settings: () => { UI.sheet = { type: 'settings' }; },
  close: () => { if (pickDone()) return; if (UI.sheet && UI.sheet.back) UI.sheet = UI.sheet.back; else closeSheet(); },
  scrim: (d, ev) => { if (ev.target.classList.contains('scrim') && UI.sheet.type !== 'summary') { if (!pickDone()) closeSheet(); } else return false; },
  ex: (d) => { UI.sheet = { type: 'ex', ex: d.ex, ctx: UI.page && UI.page.type === 'train' ? 'train' : 'pool', i: d.i != null ? +d.i : null, back: UI.sheet && ['records', 'recap'].includes(UI.sheet.type) ? UI.sheet : null }; },
  study: (d) => { UI.sheet = { type: 'study', ex: d.ex, back: UI.sheet }; },
  /* Pläne */
  newplan: () => { const p = { id: uid(), name: 'Neuer Plan', items: [] }; DB.plans.push(p); save(); UI.tab = 'plaene'; UI.page = { type: 'plan', id: p.id }; },
  openplan: (d) => { UI.page = { type: 'plan', id: d.id }; },
  back: () => { const p = curPlan(); if (p && !p.name.trim()) p.name = 'Plan'; save(); UI.page = null; UI.tab = 'plaene'; },
  delplan: () => { const p = curPlan(); if (UI.page.sure) { DB.plans = DB.plans.filter((x) => x.id !== p.id); save(); UI.page = null; toast('Plan gelöscht'); } else { UI.page.sure = true; toast('Nochmal tippen zum Löschen'); } },
  planrow: (d) => { const p = curPlan(); UI.sheet = { type: 'ex', ex: p.items[+d.i].ex, ctx: 'plan', i: +d.i }; },
  plansets: (d) => { const it = curPlan().items[UI.sheet.i]; it.sets = Math.max(1, Math.min(8, it.sets + (+d.d))); save(); },
  planremove: () => { curPlan().items.splice(UI.sheet.i, 1); save(); closeSheet(); },
  tipadd: (d) => { curPlan().items.push({ ex: d.ex, sets: 3 }); if (!isMine(d.ex)) DB.mine.push(d.ex); save(); toast(`${EX(d.ex).name} hinzugefügt`); },
  tipswap: (d) => { const it = curPlan().items.find((x) => x.ex === d.from); if (it) it.ex = d.ex; if (!isMine(d.ex)) DB.mine.push(d.ex); save(); toast(`Getauscht gegen ${EX(d.ex).name}`); },
  /* Auswahl */
  pick: (d) => {
    const sh = { type: 'pick', mode: d.mode, ctx: d.ctx, q: '', muscle: 'Alle', perm: false, from: d.from, added: [], permAdded: [] };
    if (d.mode === 'swap') { sh.i = +d.i; const id = d.ctx === 'train' ? DB.active.items[sh.i].ex : curPlan().items[sh.i].ex; sh.muscle = EX(id).muscle || 'Alle'; }
    UI.sheet = sh;
  },
  pickmuscle: (d) => { UI.sheet.muscle = d.m; },
  perm: (d) => { UI.sheet.perm = !!d.v; },
  choose: (d) => {
    const sh = UI.sheet, id = d.ex;
    if (!isMine(id)) DB.mine.push(id);
    if (sh.ctx === 'plan') {
      const p = curPlan();
      if (sh.mode === 'swap') { p.items[sh.i].ex = id; closeSheet(); toast(`Getauscht gegen ${EX(id).name}`); }
      else { const k = p.items.findIndex((x) => x.ex === id); if (k >= 0) p.items.splice(k, 1); else p.items.push({ ex: id, sets: 3 }); }
    } else {
      const A = DB.active;
      if (sh.mode === 'swap') {
        const prev = A.items[sh.i], oldId = prev.ex, n = prev.sets.length;
        let dup = false;
        const ni = makeItem(id, n);
        // Schon eingetragene Zahlen bleiben beim Tauschen erhalten (z. B. beim Korrigieren eines nachgetragenen Tages)
        const typed = prev.sets.some((x) => x.done || String(x.reps || '') !== '');
        const keep = typed && EX(oldId).kind === EX(id).kind;
        if (keep) ni.sets = prev.sets.map((x) => ({ ...x }));
        if (prev.link) ni.link = true;
        if (prev.linkOff) ni.linkOff = true;
        if (prev.o != null) ni.o = prev.o;
        if (prev.all) ni.all = keep ? prev.all : makeItem(id, prev.all.length).sets;
        if (A.cut) A.cut = A.cut.filter((x) => x.ex !== id);
        A.items[sh.i] = ni;
        if (sh.perm) { const p = DB.plans.find((x) => x.id === A.planId); const it = p && p.items.find((x) => x.ex === oldId); dup = !!p && p.items.some((x) => x.ex === id); if (it && !dup) it.ex = id; }
        closeSheet(); toast((dup ? 'Für heute getauscht – im Plan ist sie schon' : sh.perm ? 'Getauscht – auch im Plan' : 'Für heute getauscht') + (keep ? ' · Zahlen bleiben' : ''));
      } else {
        const k = A.items.findIndex((x) => x.ex === id);
        const p = DB.plans.find((x) => x.id === A.planId);
        sh.added = sh.added || []; sh.permAdded = sh.permAdded || [];
        if (k >= 0) {
          if (A.items[k].sets.some((s) => s.done)) toast('Hat schon gespeicherte Sätze');
          else {
            const [gone] = A.items.splice(k, 1); if (gone.wasCut) { delete gone.wasCut; A.cut.push(gone); }
            if (k < A.cur) A.cur--; A.cur = Math.max(0, Math.min(A.cur, A.items.length - 1));
            sh.added = sh.added.filter((x) => x !== id);
            if (sh.permAdded.includes(id)) { p.items = p.items.filter((x) => x.ex !== id); sh.permAdded = sh.permAdded.filter((x) => x !== id); }
          }
        } else {
          const c = (A.cut || []).findIndex((x) => x.ex === id);   // heute weggelassen: genau diese zurückholen
          A.items.push(c >= 0 ? Object.assign(A.cut.splice(c, 1)[0], { wasCut: true }) : Object.assign(makeItem(id, 3), { extra: true })); sh.added.push(id);
          if (sh.perm && p && !p.items.some((x) => x.ex === id)) { p.items.push({ ex: id, sets: 3 }); sh.permAdded.push(id); }
          toast(`${EX(id).name} kommt dazu${sh.perm ? ' – auch im Plan' : ''}`);
        }
      }
    }
    if (isPre() && DB.active.planId) { const p = DB.plans.find((x) => x.id === DB.active.planId); if (p && sh.perm) DB.active.sig = planSig(p); }
    save();
  },
  /* Pool */
  poolmuscle: (d) => { UI.pool.muscle = d.m; },
  poolmine: (d) => { UI.pool.mine = !!d.v; },
  togglemine: (d) => { if (isMine(d.ex)) DB.mine = DB.mine.filter((x) => x !== d.ex); else DB.mine.push(d.ex); save(); },
  toplan: (d) => { const p = DB.plans.find((x) => x.id === d.id); const k = p.items.findIndex((x) => x.ex === d.ex); if (k >= 0) p.items.splice(k, 1); else { p.items.push({ ex: d.ex, sets: 3 }); if (!isMine(d.ex)) DB.mine.push(d.ex); } save(); },
  newex: () => { UI.sheet = { type: 'newex', name: '', muscle: UI.pool.muscle !== 'Alle' ? UI.pool.muscle : 'Brust', kind: 'kg' }; },
  newmuscle: (d) => { UI.sheet.muscle = d.m; },
  newkind: (d) => { UI.sheet.kind = d.v; },
  createex: () => {
    const name = UI.sheet.name.trim();
    if (!name) { toast('Gib der Übung einen Namen'); return; }
    if (allEx().some((e) => e.name.toLowerCase() === name.toLowerCase())) { toast('Die Übung gibt es schon'); return; }
    const c = { id: 'c_' + uid(), name, muscle: UI.sheet.muscle, kind: UI.sheet.kind };
    DB.custom.push(c); DB.mine.push(c.id); save(); closeSheet(); toast('Übung angelegt');
  },
  delcustom: (d) => { DB.custom = DB.custom.filter((c) => c.id !== d.ex); DB.mine = DB.mine.filter((x) => x !== d.ex); DB.plans.forEach((p) => { p.items = p.items.filter((i) => i.ex !== d.ex); }); save(); closeSheet(); },
  /* Training */
  goto: (d) => { const A = DB.active; if (A.cur !== +d.i) A.sw = null; A.cur = +d.i; if (A.warm) A.warm.open = false; UI.page.view = null; save(); closeSheet(); },
  overview: () => { UI.page.view = 'list'; UI.page.sure = false; closeSheet(); },
  flowback: () => { UI.page = null; UI.tab = 'heute'; },
  go: () => { const A = DB.active; delete A.pre; delete A.sig; A.start = Date.now(); A.cur = 0; A.items.forEach((it) => { delete it.all; }); UI.page.view = null; if (A.warm && !A.warm.skip) { A.warm.open = true; UI.page.view = 'warm'; } save(); },
  /* Warm-up */
  warmopen: () => { UI.page.view = 'warm'; },
  warmtick: (d) => { const W = DB.active.warm; W.done[+d.i] = !W.done[+d.i]; save(); },
  warmskip: () => {
    const A = DB.active, list = UI.page.view === 'list'; A.warm.skip = true; A.warm.open = false; warmSync(A);
    if (A.pre && A.limit) applyLimit(A, A.limit);
    UI.page.view = A.pre || list ? 'list' : null; save(); toast('Warm-up übersprungen');
  },
  warmback: () => { const A = DB.active; A.warm.skip = false; if (!A.pre) { A.warm.open = true; UI.page.view = 'warm'; } warmSync(A); if (A.pre && A.limit) applyLimit(A, A.limit); save(); },
  warmset: () => {
    DB.settings.warm = !warmOn();
    if (isPre()) { const A = DB.active; if (warmOn()) warmStart(A); else if (A.warm) { A.warm.skip = true; warmSync(A); delete A.warm; } if (A.limit) applyLimit(A, A.limit); }
    save();
  },
  limit: (d) => { applyLimit(DB.active, +d.v); save(); },
  uncut: (d) => {
    const A = DB.active, [it] = A.cut.splice(+d.i, 1); let k = A.items.length;
    if (A.pre) { const j = A.items.findIndex((x) => x.o > it.o); if (j >= 0) k = j; }
    A.items.splice(k, 0, it);
    if (d.from === 'review') { A.cur = k; UI.page.view = null; }
    save(); toast(`${EX(it.ex).name} ist wieder dabei`);
  },
  flowsets: (d) => {
    const it = DB.active.items[UI.sheet.i], l = it.sets[it.sets.length - 1];
    if (+d.d > 0) { if (it.sets.length < 10) it.sets.push({ kg: l ? l.kg : '', reps: '', pr: l ? (l.reps || l.pr) : '', done: false }); }
    else if (working(it.sets).length > 1 && l && !l.done) it.sets.pop();
    save();
  },
  moreset: (d) => { const A = DB.active, it = A.items[+d.i]; if (itemDone(it)) { const l = it.sets[it.sets.length - 1]; it.sets.push({ kg: l.kg, reps: '', pr: l.reps || l.pr, done: false }); } ACT.goto(d); },
  skipex: () => {
    const A = DB.active, n = A.items.length; A.items[A.cur].skip = true; A.restEnd = null; A.sw = null;
    for (let k = 1; k < n; k++) { const j = (A.cur + k) % n; if (!itemSettled(A.items[j])) { A.cur = j; break; } }
    save(); toast('Übung übersprungen');
  },
  unskip: (d) => { const A = DB.active; const i = d.i != null ? +d.i : A.cur; A.items[i].skip = false; A.cur = i; UI.page.view = null; save(); closeSheet(); },
  trainremove: (d) => { const A = DB.active; A.items.splice(+d.i, 1); if (+d.i < A.cur) A.cur--; if (UI.sheet && UI.sheet.type === 'ex') closeSheet(); if (A.cur >= A.items.length) A.cur = Math.max(0, A.items.length - 1); save(); },
  saveset: (d) => { commitSet(+d.i); },
  deload: () => { const A = DB.active, it = A.items[A.cur], p = plateau(it.ex); if (!p || !p.top) return; const kg = deloadKg(it.ex, p.top); it.sets.forEach((x) => { if (!x.done && !x.w) x.kg = fmtKg(kg); }); save(); toast(`${fmtKg(kg)} kg eingetragen – leichtes Training`); },
  bodytap: (d, ev) => {
    const c = ev.target.closest('canvas'); if (!c || !BMAP.ids) return false;
    const r = c.getBoundingClientRect(), x = Math.floor((ev.clientX - r.left) / r.width * BMAP.w), y = Math.floor((ev.clientY - r.top) / r.height * BMAP.h);
    const id = BMAP.ids[(y * BMAP.w + x) * 4] >> 4; if (!id) return false;
    const k = BODY_REG[id - 1], n = weekRegions()[k] || 0, t = Math.round(n * 2) / 2;
    toast(`${BODY_NAME[k]}: ${n ? String(t).replace('.', ',') : 'keine'} ${t === 1 ? 'Satz' : 'Sätze'} diese Woche`);
  },
  rir: (d) => { const A = DB.active, it = A.items[A.cur], k = it.sets.findIndex((x) => !x.done); if (k < 0) return; const v = +d.v; it.sets[k].rir = it.sets[k].rir === v ? undefined : v; save(); },
  chart: (d) => { UI.chart = d.v || ''; },
  share: (d) => { shareSession(d.id); return false; },
  usesug: () => { const A = DB.active, it = A.items[A.cur], sg = suggestion(it.ex); if (!sg || sg.kg == null) return; it.sets.forEach((x) => { if (!x.done && !x.w) x.kg = fmtKg(sg.kg); }); save(); toast(`${fmtKg(sg.kg)} kg eingetragen`); },
  addwarm: () => {
    const it = DB.active.items[DB.active.cur], k = it.sets.findIndex((x) => !x.w && !x.done), ref = num((it.sets.find((x) => !x.w) || {}).kg) || 0;
    const kg = ref ? Math.max(0, Math.round(ref * 0.5 / 2.5) * 2.5) : 0;
    it.sets.splice(k < 0 ? it.sets.length : k, 0, { w: true, kg: kg ? fmtKg(kg) : '', reps: '', pr: '10', done: false }); save();
  },
  delwarm: () => { const it = DB.active.items[DB.active.cur]; for (let i = it.sets.length - 1; i >= 0; i--) if (it.sets[i].w && !it.sets[i].done) { it.sets.splice(i, 1); break; } save(); },
  /* Klimmzug-Programm & Tipps */
  tipsall: () => { UI.tipsAll = !UI.tipsAll; },
  pulltest: () => {
    const p = pullProg(), A = DB.active, it = running() && UI.page && A.items[A.cur];
    const today = it && PULL.includes(it.ex) ? freeReps({ ex: it.ex, sets: doneSets(it).map((x) => ({ kg: num(x.kg), reps: num(x.reps), w: x.w })) }) : 0;
    const best = Math.max(0, ...pullEntries(p && p.at).map(({ en }) => freeReps(en)), today);
    UI.sheet = { type: 'pulltest', max: Math.min(50, Math.max(best, p ? p.max : 0)), goal: p ? p.goal : 0, back: UI.sheet && UI.sheet.type === 'ex' ? UI.sheet : null };
  },
  pullmax: (d) => { UI.sheet.max = Math.max(0, Math.min(50, UI.sheet.max + +d.d)); },
  pullgoal: (d) => { UI.sheet.goal = +d.v; },
  pullsave: () => {
    const sh = UI.sheet, p = pullProg(), now = new Date().toISOString(), log = p ? p.log.filter((x) => dayKey(x.d) !== dayKey(now)) : [];
    setExSet('pullup', { prog: { max: sh.max, goal: sh.goal, at: now, log: log.concat([{ d: now, max: sh.max }]) } });
    const A = DB.active; if (A) A.items.forEach((it) => { if (it.pull && !it.pg && !doneSets(it).length) pullApply(it, it.pull); });
    if (A && A.warm) { warmSync(A); if (A.pre && A.limit) applyLimit(A, A.limit); }
    save(); UI.sheet = sh.back; toast('Dein Klimmzug-Programm steht');
  },
  pulloff: () => { const back = UI.sheet.back; setExSet('pullup', { prog: undefined }); if (DB.active) { warmSync(DB.active); DB.active.items.forEach((it) => { delete it.pull; }); } save(); UI.sheet = back; toast('Programm beendet'); },
  pulluse: () => { const A = DB.active, it = A.items[A.cur]; pullApply(it, pullDay(it)); save(); toast('Sätze eingetragen'); },
  pulladd: () => { const A = DB.active, it = { ex: 'pullup', sets: [], extra: true }; pullApply(it, 'B'); A.items.unshift(it); A.items.concat(A.cut || []).forEach((x) => { if (x !== it && x.o != null) x.o++; }); it.o = 0; save(); toast('Klimmzüge sind dabei'); },
  exset: (d) => { UI.sheet = { type: 'exset', ex: d.ex, back: UI.sheet && UI.sheet.type === 'ex' ? UI.sheet : null }; },
  exrange: (d) => { const [a, b] = d.v.split('-').map(Number); setExSet(UI.sheet.ex, { range: [a, b] }); },
  exstep: (d) => { setExSet(UI.sheet.ex, { step: +d.v || undefined }); },
  exrest: (d) => { setExSet(UI.sheet.ex, { rest: d.v === '' ? undefined : +d.v }); },
  plates: () => { const A = DB.active, it = A.items[A.cur], s = it.sets.find((x) => !x.done && !x.w) || it.sets[it.sets.length - 1]; UI.sheet = { type: 'plates', kg: s && s.kg ? s.kg : '', bar: ['legpress', 'hacksquat', 'tbar'].includes(it.ex) ? 0 : it.ex === 'curl' || it.ex === 'skull' ? 10 : 20 }; },
  platebar: (d) => { UI.sheet.bar = +d.v; },
  planlink: () => { const it = curPlan().items[UI.sheet.i]; it.link = !it.link; if (!it.link) delete it.link; save(); },
  recap: (d) => { const y = +d.y, mo = +d.m; UI.sheet = { type: 'recap', y, mo }; if (d.from !== 'verlauf') { DB.recapSeen = monthKey(y, mo); store(); } },
  recapnav: (d) => { const n = new Date(UI.sheet.y, UI.sheet.mo + (+d.d), 1); UI.sheet = { type: 'recap', y: n.getFullYear(), mo: n.getMonth() }; },
  recapall: () => { UI.sheet.all = true; },
  recapoff: (d) => { DB.recapSeen = d.k; store(); },
  awake: () => { DB.settings.awake = DB.settings.awake === false; save(); },
  records: () => { UI.sheet = { type: 'records' }; },
  weight: () => { UI.sheet = { type: 'weight', kg: '' }; },
  addweight: () => {
    const kg = num(UI.sheet.kg); if (!kg || kg < 25 || kg > 300) { toast('Gib dein Gewicht in kg ein'); return; }
    const d = dayKey(new Date()); DB.body = DB.body.filter((x) => x.d !== d).concat([{ d, kg: Math.round(kg * 10) / 10 }]).sort((a, b) => a.d.localeCompare(b.d));
    UI.sheet.kg = ''; save(); toast('Gewicht eingetragen');
  },
  delweight: (d) => { DB.body = DB.body.filter((x) => x.d !== d.d); save(); },
  goalsheet: () => { UI.sheet = { type: 'goal' }; },
  auth: () => { UI.sheet = { type: 'auth', mode: 'in', email: '', pw: '', err: '', info: '', back: UI.sheet && UI.sheet.type === 'settings' ? UI.sheet : null }; },
  authmode: (d) => { Object.assign(UI.sheet, { mode: d.v, err: '', info: '' }); },
  authgo: () => {
    const sh = UI.sheet, C = cloud(); if (!C || sh.busy) return;
    const email = sh.email.trim(), pw = $('[data-i=authpw]') ? $('[data-i=authpw]').value : '';
    if (!email || !pw) { sh.err = 'Gib E-Mail und Passwort ein.'; return; }
    sh.busy = true; sh.err = '';
    (sh.mode === 'up' ? C.signUp(email, pw) : C.signIn(email, pw))
      .then(() => { if (UI.sheet === sh) { UI.sheet = sh.back || null; } toast(sh.mode === 'up' ? 'Konto erstellt – wird gesichert' : 'Angemeldet'); render(); })
      .catch((e) => { sh.busy = false; sh.err = authError(e); render(); });
  },
  authreset: () => {
    const sh = UI.sheet, C = cloud(); if (!C) return;
    if (!sh.email.trim()) { sh.err = 'Trag oben deine E-Mail ein.'; return; }
    C.reset(sh.email.trim()).then(() => { sh.err = ''; sh.info = 'Wir haben dir eine E-Mail zum Zurücksetzen geschickt.'; render(); }).catch((e) => { sh.err = authError(e); render(); });
  },
  logout: () => { const C = cloud(); if (C) C.signOut().then(() => { DB.sync = { metaAt: DB.sync.metaAt }; store(); toast('Abgemeldet – deine Daten bleiben auf dem Handy'); render(); }); },
  syncnow: () => { syncNow(); },
  hintoff: () => { DB.sync.hintOff = true; store(); },
  remday: (d) => { const R = remind(); R.days = R.days.includes(d.k) ? R.days.filter((x) => x !== d.k) : R.days.concat(d.k); save(); },
  calmark: (d) => { const R = remind(); R.added = R.added || {}; R.added[d.k] = true; save(); setTimeout(render, 400); return false; },
  setgoal: (d) => { DB.settings.goal = +d.v; save(); },
  undo: (d) => { DB.active.items[DB.active.cur].sets[+d.i].done = false; DB.active.restEnd = null; save(); },
  addset: () => { const it = DB.active.items[DB.active.cur], l = it.sets[it.sets.length - 1]; it.sets.push({ kg: l ? l.kg : '', reps: '', pr: l ? (l.reps || l.pr) : '', done: false }); save(); },
  delset: () => { DB.active.items[DB.active.cur].sets.pop(); save(); },
  skiprest: () => { DB.active.restEnd = null; save(); },
  swstart: () => { DB.active.sw = Date.now(); DB.active.restEnd = null; save(); },
  swstop: () => { const A = DB.active, it = A.items[A.cur], i = it.sets.findIndex((s) => !s.done); it.sets[i].reps = String(Math.max(1, Math.round((Date.now() - A.sw) / 1000))); A.sw = null; commitSet(i); },
  /* Training verlassen, ohne es zu beenden: Heute zeigt „Weiter trainieren“ */
  leave: () => { const bf = DB.active.backdate; UI.page = null; closeSheet(); UI.tab = bf ? 'verlauf' : 'heute'; if (bf) toast('Noch nicht gespeichert – weiter unter Heute'); },
  endmenu: () => {
    const A = DB.active; UI.page.sure = false;
    if (!A.items.some((it) => doneSets(it).length)) { UI.sheet = { type: 'endempty' }; return; }
    if (UI.page.view !== 'review') UI.page.from = UI.page.view || null;
    A.sw = null; UI.page.view = 'review'; closeSheet();
  },
  reviewback: () => { UI.page.view = UI.page.from || null; UI.page.sure = false; },
  finish: () => { closeSheet(); finishTraining(); },
  discard: () => { if (!UI.page.sure && !(UI.sheet && UI.sheet.type === 'endempty')) { UI.page.sure = true; return; } const bf = DB.active.backdate; DB.active = null; save(); closeSheet(); UI.page = null; UI.tab = bf ? 'verlauf' : 'heute'; toast(bf ? 'Verworfen' : 'Training verworfen'); },
  /* Verlauf */
  month: (d) => { UI.month = new Date(UI.month.getFullYear(), UI.month.getMonth() + (+d.d), 1); },
  session: (d) => { UI.sheet = { type: 'session', id: d.id }; },
  day: (d) => { UI.sheet = { type: 'day', d: d.d }; },
  backfill: (d) => {
    if (running()) { toast('Beende zuerst das laufende Training'); return; }
    const y = new Date(); y.setDate(y.getDate() - 1);
    UI.sheet = { type: 'backfill', d: d.d || dayKey(y), plan: DB.plans[0] ? DB.plans[0].id : '', min: 60 };
  },
  bfplan: (d) => { UI.sheet.plan = d.id; },
  bfmin: (d) => { UI.sheet.min = +d.v; },
  bfstart: () => {
    const sh = UI.sheet;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(sh.d) || sh.d > dayKey(new Date())) { toast('Wähle einen Tag bis heute'); return; }
    startTraining(DB.plans.find((p) => p.id === sh.plan) || null, { backdate: sh.d, duration: sh.min * 60 });
  },
  editsession: (d) => {
    if (running()) { toast('Beende zuerst das laufende Training'); return; }
    editSession(DB.sessions.find((s) => s.id === d.id));
  },
  delsession: (d) => { if (UI.sheet.sure) { DB.sessions = DB.sessions.filter((s) => s.id !== d.id); DB.tomb.push({ id: d.id, u: Date.now() }); save(); closeSheet(); toast('Training gelöscht'); } else UI.sheet.sure = true; },
  /* Einstellungen */
  rest: (d) => { DB.settings.rest = +d.v; save(); },
  export: () => {
    DB.lastBackup = new Date().toISOString(); save();
    const data = { app: 'satz', v: 1, exportedAt: DB.lastBackup, plans: DB.plans, mine: DB.mine, custom: DB.custom, sessions: DB.sessions, settings: DB.settings, exs: DB.exs, body: DB.body };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
    a.download = `lift-backup-${dayKey(new Date())}.json`; document.body.appendChild(a); a.click(); a.remove();
    toast('Backup gespeichert');
  },
  reset: () => { if (UI.sheet.sure) { const t = Date.now(), tomb = DB.tomb.concat(DB.sessions.map((x) => ({ id: x.id, u: t }))), sync = DB.sync; DB = Object.assign(fresh(), { tomb, sync }); save(); closeSheet(); UI.sel = null; toast('Alles zurückgesetzt'); } else UI.sheet.sure = true; }
};

document.addEventListener('click', (ev) => {
  WAKE.touch = Date.now();
  const el = ev.target.closest('[data-a]'); if (!el || el.disabled) return;
  const fn = ACT[el.dataset.a]; if (!fn) return;
  if (el.tagName !== 'A') ev.preventDefault();
  if (fn(el.dataset, ev) !== false) render();
});
document.addEventListener('input', (ev) => {
  const el = ev.target, k = el.dataset.i; if (!k) return;
  if (k === 'kg' || k === 'reps') { DB.active.items[DB.active.cur].sets[+el.dataset.s][k] = el.value; save(); }
  else if (k === 'planname') { const p = curPlan(); if (p) { p.name = el.value; save(); } }
  else if (k === 'newname') UI.sheet.name = el.value;
  else if (k === 'bfdate') UI.sheet.d = el.value;
  else if (k === 'exnote') setExSet(UI.sheet.ex, { note: el.value });
  else if (k === 'bodykg') UI.sheet.kg = el.value;
  else if (k === 'remh') { remind().h = +el.value; save(); render(); }
  else if (k === 'authemail') UI.sheet.email = el.value;
  else if (k === 'platekg') { UI.sheet.kg = el.value; const b = $('#platebox'); if (b) b.innerHTML = plateHtml(UI.sheet); }
  else if (k === 'poolq') { UI.pool.q = el.value; refreshList('#poolgrid', () => viewPool().body, el); }
  else if (k === 'pickq') { UI.sheet.q = el.value; refreshList('#picklist', () => sheetPick(UI.sheet), el); }
});
document.addEventListener('change', (ev) => {
  if (ev.target.dataset.i === 'import' && ev.target.files[0]) {
    const r = new FileReader();
    r.onload = () => { try { toast(importBackup(JSON.parse(r.result))); UI.sheet = null; } catch (e) { toast('Die Datei ist kein gültiges Backup'); } render(); };
    r.readAsText(ev.target.files[0]);
  }
});
document.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.tagName === 'INPUT') ev.target.blur(); });
function refreshList(sel, htmlFn) {
  const tmp = document.createElement('div'); tmp.innerHTML = htmlFn();
  const fresh = tmp.querySelector(sel), cur = $(sel);
  if (fresh && cur) cur.innerHTML = fresh.innerHTML;
}

/* ---------- Backup-Import (Satz und altes GymLog) ---------- */
function importBackup(b) {
  if (b && b.app === 'satz' && Array.isArray(b.sessions)) {
    const keep = { sync: DB.sync, tomb: DB.tomb }, t = Date.now();
    DB = Object.assign(fresh(), keep, { plans: b.plans || [], mine: b.mine || [], custom: b.custom || [], sessions: b.sessions.map((x) => Object.assign({}, x, { u: t })), settings: Object.assign({ rest: 90, goal: 3 }, b.settings), exs: b.exs || {}, body: b.body || [] });
    save(); UI.sel = null;
    return `Backup geladen: ${DB.sessions.length} Trainings`;
  }
  if (!b || !Array.isArray(b.sessionDetailHistory)) throw new Error('unbekannt');
  const mus = (m) => (m === 'Abs' ? 'Bauch' : MUSCLES.includes(m) ? m : 'Brust');
  const mapId = (name, muscle) => {
    let e = allEx().find((x) => x.name === name || x.old.includes(name));
    if (e) return e.id;
    const c = { id: 'c_' + uid(), name, muscle: mus(muscle), kind: 'kg' };
    DB.custom.push(c); return c.id;
  };
  (b.customExercises || []).forEach((c) => mapId(c.name, c.muscle));
  const have = new Set(DB.sessions.map((s) => s.id));
  let n = 0;
  for (const d of b.sessionDetailHistory) {
    if (have.has(d.id)) continue;
    const entries = (d.exercises || []).map((x) => ({ ex: mapId(x.exerciseName, x.muscle), sets: (x.sets || []).filter((s) => s.reps > 0).map((s) => ({ kg: s.weight || 0, reps: s.reps })) })).filter((e) => e.sets.length);
    if (!entries.length) continue;
    DB.sessions.push({ id: d.id || uid(), date: new Date(d.date).toISOString(), planId: null, planName: (d.muscles || []).map(mus).join(', ') || 'GymLog', duration: d.duration || 0, entries, u: Date.now() });
    entries.forEach((e) => { if (!isMine(e.ex)) DB.mine.push(e.ex); });
    n++;
  }
  DB.sessions.sort((a, c) => new Date(a.date) - new Date(c.date));
  let p = 0;
  for (const pl of b.trainingPlans || []) {
    if (DB.plans.some((x) => x.name === pl.name)) continue;
    DB.plans.push({ id: uid(), name: pl.name, items: [...new Set((pl.exerciseNames || []).map((nm) => mapId(nm, '')))].map((ex) => ({ ex, sets: 3 })) }); p++;
  }
  save();
  return `Aus GymLog übernommen: ${n} Trainings${p ? `, ${p} Pläne` : ''}`;
}

/* ---------- Uhr (Dauer, Pause, Stoppuhr) ---------- */
setInterval(() => {
  const A = DB.active; if (!A || !UI.page || UI.page.type !== 'train') return;
  const el = $('#elapsed'); if (el) el.textContent = fmtClock((Date.now() - A.start) / 1000);
  const sw = $('#sw'); if (sw && A.sw) sw.textContent = fmtClock((Date.now() - A.sw) / 1000);
  const rest = $('#rest'); if (!rest) return;
  if (A.restEnd) {
    const left = (A.restEnd - Date.now()) / 1000;
    if (left <= 0) { A.restEnd = null; save(); rest.classList.add('hide'); }
    else { rest.classList.remove('hide'); $('#restnum').textContent = fmtClock(left); $('#restbar').style.width = Math.round(left / A.restTotal * 100) + '%'; }
  }
}, 500);

/* ---------- Start ---------- */
if (running()) UI.page = trainPage();
render();
try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* ohne Offline-Modus */ }
