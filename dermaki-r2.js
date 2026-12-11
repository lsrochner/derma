const main = document.querySelector('#main');
const header = document.querySelector('#header');
const dialog = document.querySelector('#dialog');

const steps = ['Aufnahme', 'Körperstelle', 'Zuschnitt', 'Ergebnis', 'Abschluss'];
const phase = { confirm:0, upload:0, preview:0, location:1, crop:2, result:3, summary:4 };
const names = { front:'Linker Unterarm · Vorderseite', back:'Rechte Schulter · Rückseite' };
const scores = [
  ['MEL','Melanome',82,'Bösartig','Im Demobild gewichtet das Modell den unregelmäßigen dunklen Rand und die wechselnde Farbverteilung stärker.'],
  ['BCC','Basalzellkarzinome',16,'Bösartig','Einzelne helle Randbereiche tragen zur Einordnung bei. Der dunkle, unregelmäßige Teil prägt die Auswertung stärker.'],
  ['AKIEC','Aktinische Keratosen, Morbus Bowen und Plattenepithelkarzinome',8,'Vorstufen / bösartig','Einige helle, körnige Stellen tragen zum Modellwert bei. Sie fallen weniger ins Gewicht als die dunklen Bereiche am Rand.'],
  ['NV','Melanozytäre Nävi und benigne Lentigos',6,'Gutartig','Einzelne gleichmäßig braune Bereiche tragen zum Modellwert bei. Das Modell gewichtet die ungleichmäßige Farbverteilung stärker.'],
  ['BKL','Benigne Keratosen',4,'Gutartig','Eine kleine, hellere Fläche trägt zum Modellwert bei. Ihr Einfluss auf die Auswertung bleibt gering.'],
  ['DF','Dermatofibrome',3,'Gutartig','Ein kleiner heller Bereich in der Mitte trägt zum Modellwert bei. Die stärkere Gewichtung liegt am dunklen Rand.'],
  ['VASC','Vaskuläre Läsionen',1,'Gutartig','Das Modell gewichtet kaum zusammenhängende rötlich-violette Bereiche. Die dunklen Flächen tragen stärker zur Einordnung bei.'],
];
const hint = '<aside class="notice"><strong>ⓘ Hinweis zur KI-Unterstützung</strong>Diese Diagnose wurde mithilfe einer sogenannten künstlichen Intelligenz erstellt. Für weitere Informationen konsultieren Sie die Gebrauchsanweisung oder kontaktieren den Hersteller.</aside>';
const diagnosis = 'C43.6 V · Verdacht auf Melanom';
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
let state;
let draft;
let timer;

function reset() {
  state = { page:'confirm', side:'', heat:false, crop:false, diagnosis:'', intake:'', note:'', sent:false };
}
reset();

function button(label, action, kind = '', attrs = '') {
  return `<button type="button" class="${kind}" data-action="${action}" ${attrs}>${label}</button>`;
}

function photo(heat = false) {
  return `<img class="photo" src="assets/${heat ? 'heatmap' : 'original'}.webp" alt="${heat ? 'Dermatoskopische Aufnahme mit Heatmap' : 'Dermatoskopische Originalaufnahme'}">`;
}

function bodyMap(clickable = true) {
  return `<div class="bodygrid">${Object.entries({front:'Vorderseite',back:'Rückseite'}).map(([side,label]) => {
    const inner = `<img src="assets/koerper-${side === 'front' ? 'vorne' : 'hinten'}.webp" alt=""><span>${label}</span>${state.side === side ? `<span class="pin pin-${side}" aria-hidden="true"></span>` : ''}`;
    return button(inner, clickable ? side : 'none', '', `aria-label="${label}" aria-pressed="${state.side === side}" ${clickable ? '' : 'disabled style="opacity:1;cursor:default"'}`);
  }).join('')}</div>`;
}

function renderHeader() {
  const index = phase[state.page];
  header.innerHTML = `<div class="wrap"><div class="brandline"><strong>tomedo.DermaKI</strong>${index === undefined ? '' : '<div class="identity"><b>Juna Winter</b><small>Geboren am 14.06.1984</small></div>'}</div><div class="flowline">${index === undefined ? '<strong>Aufnahmen</strong>' : `<ol aria-label="Fortschritt">${steps.map((s,i) => `<li ${i === index ? 'aria-current="step"' : ''}>${s}</li>`).join('')}</ol>${button('← Zur Startseite','home','link')}`}</div></div>`;
}

function result() {
  const chosen = state.diagnosis === 'mel' ? diagnosis : 'Keine Auffälligkeit · ohne Diagnosecode';
  return `<div class="grid"><section class="card"><div class="heading"><div><h1>Aufnahme prüfen</h1><p class="muted">${names[state.side]}</p></div><div class="segment" role="group" aria-label="Bildansicht">${button('Original','original','',`aria-pressed="${!state.heat}"`)}${button('Heatmap','heatmap','',`aria-pressed="${state.heat}"`)}</div></div><div class="viewer">${photo(state.heat)}</div>
  <small>${state.heat ? 'Heatmap · berücksichtigter Bildbereich' : 'Originalaufnahme'}</small><div class="actions spread"><div class="inline">${button('Ausschnitt ändern','crop')}${button('Foto ersetzen','upload')}</div></div>
  <div class="saved">${state.diagnosis ? `<small>✓ Ärztliche Beurteilung gespeichert</small><h3>${chosen}</h3>${state.note ? `<p>${escape(state.note)}</p>` : ''}<div class="actions spread">${button('Ändern','edit')}${button('Zur Zusammenfassung','summary','primary')}</div>` : `<h3>Ärztliche Verdachtsdiagnose</h3><div class="actions spread">${button('ICD-Begriff oder Code suchen','edit')}${button('Befundnotiz','edit')}</div>`}</div></section>
  <div class="stack"><section class="card"><h2>KI-Einschätzung</h2><small>Simulierte Modellwerte</small><div class="list">${scores.map(([key,label,value,tag]) => `<button class="score" data-action="score-${key}" aria-label="Erklärung ${key}, ${value} Prozent"><span class="rowtitle"><b>${key} · ${label}</b><span>${value} % ⓘ</span></span><span class="chip ${tag === 'Gutartig' ? '' : 'risk'}">${tag}</span><span class="track" aria-hidden="true"><span style="width:${value}%"></span></span></button>`).join('')}</div></section>${hint}</div></div>`;
}

function render() {
  renderHeader();
  const views = {
    home: () => `<div class="grid"><section class="card stack"><h1>Zuletzt verwendete Personen</h1><p>Juna Winter · 14.06.1984</p>${button('Auswählen','confirm','primary')}</section><section class="card stack"><h2>Neue Aufnahme</h2><p>Person zuordnen und Untersuchung beginnen.</p>${button('Person auswählen','confirm')}</section></div>`,
    confirm: () => `<section class="card narrow stack"><h1>Patientin bestätigen</h1><p class="muted">Vor der Aufnahme die Zuordnung prüfen.</p><div class="saved"><small>Aus tomedo übernommen</small><h2>Juna Winter</h2><p>Geboren am 14.06.1984</p></div><div class="actions spread">${button('Andere Person suchen','home')}${button('Bestätigen und zur Aufnahme','upload','primary')}</div></section>`,
    upload: () => `<section class="card stack"><h1>Aufnahme hochladen</h1><div class="drop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2.5" y="3" width="19" height="18" rx="3"/><circle cx="15.5" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 2-2 6 6"/></svg><h2>Dermatoskopisches Foto hinzufügen</h2><p class="muted">Eine Beispielaufnahme für diese Demo öffnen.</p>${button('Foto auswählen','picker','primary')}</div></section>`,
    preview: () => `<section class="card stack"><h1>Aufnahme prüfen</h1>${photo()}<small>Unterarm-links.jpg</small><div class="actions">${button('Foto ersetzen','upload')}${button('Weiter zur Körperkarte','location','primary')}</div></section>`,
    location: () => `<div class="grid"><section class="card stack"><h1>Körperstelle zuordnen</h1>${bodyMap()}</section><section class="card stack"><h2>Körperstelle</h2><p>${names[state.side] || 'Noch keine Stelle markiert'}</p><label>Notiz zur Aufnahme · optional<textarea id="intake" placeholder="Notiz ergänzen …">${escape(state.intake)}</textarea></label><div class="actions">${button('Zurück','preview')}${button('Weiter zum Zuschnitt','crop','primary',state.side ? '' : 'disabled')}</div></section></div>`,
    crop: () => `<section class="card stack"><h1>Bildausschnitt prüfen</h1><p>Eine Läsion vollständig im Rahmen halten.</p><div class="viewer"><button data-action="adjust" aria-label="Bildausschnitt anpassen">${photo()}${state.crop ? '<span class="crop"></span>' : ''}</button></div><div class="actions spread">${button('Zurück','location')}${button('Analyse starten','analyze','primary')}</div></section>`,
    result,
    summary: () => `<section class="card stack"><h1>Aufnahme abschließen</h1><p class="muted">Juna Winter · 14.06.1984</p><div class="grid"><section class="card stack"><h2>${names[state.side]}</h2>${bodyMap(false)}</section><section class="card stack"><h2>Ärztliche Beurteilung</h2><dl><dt>Verdachtsdiagnose</dt><dd>${state.diagnosis === 'mel' ? diagnosis : 'Keine Auffälligkeit · ohne Diagnosecode'}</dd><dt>Notiz zur Aufnahme</dt><dd>${escape(state.intake || 'Aufnahme bei Tageslicht. Die Patientin hat die Stelle vor einigen Wochen bemerkt.')}</dd><dt>Befundnotiz</dt><dd>${escape(state.note || 'Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion.')}</dd><dt>KI-Einschätzung</dt><dd>${scores.map(([k,,v]) => k+' '+v+' %').join(' · ')}</dd></dl>${hint}</section></div><div class="actions spread"><div class="actions">${button('Zur Startseite','home')}${button('Weiteres Muttermal für Juna','new')}</div><div class="actions">${button('↓ PDF exportieren','print')}${button(state.sent ? '✓ An tomedo übertragen' : 'An tomedo übertragen','send',state.sent ? 'success' : 'primary')}</div></div></section>`,
  };
  main.innerHTML = views[state.page]();
}

function showDialog(content, cls = '') {
  dialog.className = cls;
  dialog.setAttribute('aria-labelledby','dialog-title');
  dialog.innerHTML = content;
  if (!dialog.open) dialog.showModal();
}

function edit() {
  showDialog(`<div class="stack"><h2 id="dialog-title">Ärztliche Beurteilung</h2><label>ICD-Code oder Diagnosebegriff suchen<input id="search" placeholder="ICD-Code oder Begriff"></label><p class="muted">Vorschlag aus MEL 82 % und ${names[state.side]}</p><div id="suggestion">${button(diagnosis,'select-mel',draft.diagnosis === 'mel' ? 'primary' : '',`aria-pressed="${draft.diagnosis === 'mel'}"`)}</div>${button('Keine Auffälligkeit dokumentieren','select-none',draft.diagnosis === 'none' ? 'primary' : '',`aria-pressed="${draft.diagnosis === 'none'}"`)}<label>Befundnotiz · optional<textarea id="note" placeholder="Beobachtung ergänzen …">${escape(draft.note)}</textarea></label><div class="actions">${button('Abbrechen','close')}${button('Speichern','save','primary',draft.diagnosis ? '' : 'disabled')}</div></div>`);
}

function analyze() {
  showDialog('<h2 id="dialog-title">Aufnahme wird analysiert</h2><p class="muted">Die Auswertung wird vorbereitet.</p><div class="track" aria-hidden="true"><span></span></div>', 'loading');
  timer = setTimeout(() => {
    dialog.close();
    state.heat = false;
    state.page = 'result';
    render();
  }, 2500);
}

dialog.addEventListener('cancel', () => clearTimeout(timer));
document.addEventListener('input', ({target}) => {
  if (target.id === 'intake') state.intake = target.value;
  if (target.id === 'note') draft.note = target.value;
  if (target.id === 'search') {
    const query = target.value.trim().toLowerCase();
    document.querySelector('#suggestion').hidden = !diagnosis.toLowerCase().includes(query);
  }
});

document.addEventListener('click', event => {
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!action) {
    if (event.target.id === 'intake' && !state.intake) event.target.value = state.intake = 'Aufnahme bei Tageslicht. Die Patientin hat die Stelle vor einigen Wochen bemerkt.';
    if (event.target.id === 'note' && !draft.note) event.target.value = draft.note = 'Original und Heatmap im selben Ausschnitt verglichen. Modellfokus liegt auf der markierten Läsion.';
    return;
  }
  if (action.startsWith('score-')) {
    const [key,label,value,tag,why] = scores.find(row => row[0] === action.slice(6));
    showDialog(`<div class="stack"><b>${key} · ${value} %</b><h2 id="dialog-title">${label}</h2><span class="chip ${tag === 'Gutartig' ? '' : 'risk'}">${tag}</span><p>${why}</p><small>Simulierte Modellbegründung für diese Aufnahme.</small><div class="actions">${button('Schließen','close')}</div></div>`);
    return;
  }
  switch (action) {
    case 'picker':
      showDialog(`<h2 id="dialog-title">Datei auswählen</h2><div class="saved">Unterarm-links.jpg</div><div class="actions">${button('Abbrechen','close')}${button('Öffnen','preview','primary')}</div>`);
      return;
    case 'close': dialog.close(); return;
    case 'edit': draft = {diagnosis:state.diagnosis,note:state.note}; edit(); return;
    case 'select-mel': case 'select-none':
      draft.diagnosis = action.slice(7);
      edit();
      dialog.querySelector('[data-action="save"]').focus();
      return;
    case 'save': Object.assign(state,draft); dialog.close(); break;
    case 'analyze': analyze(); return;
    case 'front': case 'back': state.side = action; break;
    case 'adjust': state.crop = !state.crop; break;
    case 'original': case 'heatmap': state.heat = action === 'heatmap'; break;
    case 'send': state.sent = true; break;
    case 'print': window.print(); return;
    case 'new': reset(); state.page = 'upload'; break;
    default:
      if (dialog.open) dialog.close();
      state.page = action;
  }
  render();
});
render();
