(() => {
  'use strict';
  const R = globalThis.Review;
  const D = globalThis.ReviewData;
  const get = id => document.getElementById(id);
  const put = (id, value) => { get(id).textContent = value };
  function element(tag, value = '', className = '') {
    const node = document.createElement(tag);
    node.textContent = value;
    node.className = className;
    return node;
  }
  function paragraph(label, detail) {
    const node = element('p');
    node.append(element('strong', label), document.createTextNode(detail));
    return node;
  }
  function download(name, type, text) {
    const url = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' }));
    const anchor = element('a');
    anchor.href = url;
    anchor.download = name;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  const localDay = R.localDay;

  let family = 'wyvern', age = 'baby', selected, history = [];
  const drafts = new Map();
  function answers() {
    const key = family + '/' + age;
    if (!drafts.has(key)) drafts.set(key, {});
    return drafts.get(key);
  }
  const current = () => R.assess(family, age, answers(), history);
  const context = () => R.name(family) + ' · ' + R.ages[age];
  const title = check => R.rules.find(rule => rule.id === check).title;
  const sortNewest = items => [...items].reverse().sort((a, b) => b.date.localeCompare(a.date));
  const showPanel = () => {
    get('focus').focus({ preventScroll: true });
    const pos = get('focus').getBoundingClientRect();
    if (pos.top < 0 || pos.top > innerHeight * .35) get('focus').scrollIntoView({ block: 'start' });
  };
  function changeProfile() {
    const profile = R.profile(family);
    if (!profile.stages.includes(age)) age = profile.stages[0];
    for (const button of get('ages').children) {
      button.hidden = !profile.stages.includes(button.dataset.age);
      button.setAttribute('aria-pressed', String(button.dataset.age === age));
    }
    put('profile', profile.views[age]);
    selected = null;
    put('notice', '');
    render();
  }
  function sourceCard(row, own) {
    const card = element('details');
    const families = row.families.map(R.name).join(', ') || 'Uspesifisert kropp';
    card.append(element('summary', families + ' · ' + R.phases[row.phase] + ' · ' + R.kinds[row.kind]),
      paragraph('Dokumentert i loggen · ' + row.date, row.evidence),
      paragraph('Råd fra loggen', row.lesson),
      element('p', own ? 'Gjelder samme kroppstype. Sjekk om alder og versjon er sammenlignbare.' :
        'Overføring til ' + R.name(family) + ' er uavklart.'),
      element('small', row.id + ' · linje ' + row.line));
    return card;
  }
  function recordCard(item) {
    const card = element('details');
    card.append(element('summary', [R.outcomes[item.outcome], R.name(item.family), R.ages[item.age],
      title(item.check), item.version, item.date].join(' · ')),
      paragraph('Avvik', item.problem), paragraph('Tiltak', item.change), paragraph('Observasjon', item.proof));
    return card;
  }
  function showHistory(state = current()) {
    put('journalCount', '· ' + history.length);
    get('tabs').hidden = !history.length;
    get('save').disabled = !history.length;
    const scope = get('filter').value === 'current' ? state.local : history;
    const outcome = get('outcomeFilter').value;
    const rows = scope.filter(item => outcome === 'all' || item.outcome === outcome);
    get('records').replaceChildren(...sortNewest(rows).map(recordCard));
    if (history.length && !rows.length) get('records').append(element('p', 'Ingen forsøk med dette valget.'));
  }
  function showList(state) {
    const { counts, items } = state;
    put('count', counts.clear + ' av ' + items.length + ' sjekket');
    put('totals', counts.issue + ' avvik · ' + counts.unknown + ' uavklart · ' + counts.skip + ' uaktuelt');
    get('progress').replaceChildren(...items.map(row => element('span', '', row.status)));
    get('checks').replaceChildren(...items.map((row, i) => {
      const button = element('button', '', row.status);
      button.type = 'button';
      button.setAttribute('aria-current', String(selected === row.id));
      button.append(element('span', String(i + 1).padStart(2, '0'), 'num'),
        element('span', row.title), element('span', R.labels[row.status], 'badge'));
      button.onclick = () => { selected = row.id; render(); showPanel() };
      return button;
    }));
  }
  function nextItem(state) {
    return R.following(state.items, selected);
  }
  function render() {
    const state = current();
    const row = state.items.find(item => item.id === selected) || state.next || state.items[0];
    selected = row.id;
    showList(state);
    put('focusLabel', (state.next === row ? 'Først' : 'Kontroll') + ' · ' + row.title);
    put('question', row.question);
    put('test', row.test);
    get('hint').hidden = !row.hint;
    put('hint', row.hint || '');
    for (const button of get('answers').children) {
      button.setAttribute('aria-pressed', String(row.status === button.dataset.status));
    }
    put('reason', ({
      issue: 'Avviket er markert. Se tiltaket under og logg gjerne det du prøver.',
      unknown: row.reason + '.',
      clear: 'Du har sjekket dette uten å finne avvik.',
      skip: 'Du har satt dette til uaktuelt for tegningen.'
    })[row.status]);
    put('risk', row.risk);
    put('action', row.action);
    const next = nextItem(state);
    put('next', next ? (next.status === 'unknown' ? 'Neste kontroll →' : 'Se avvik →') : 'Se oversikten');
    get('prior').hidden = row.prior.length === 0;
    const totals = R.outcomesOf(row.prior);
    const summary = Object.keys(totals).map(key => R.outcomes[key] + ' ' + totals[key]).join(' · ');
    get('previous').replaceChildren(element('p', summary), ...sortNewest(row.prior).map(recordCard));
    put('sourceNote', row.direct.length ? row.direct.length + ' fra ' + R.name(family) + ' · ' +
      row.other.length + ' til sammenligning. Sjekk alder og versjon i kilden.' :
      'Ingen treff på ' + R.name(family) + ' i utvalget for dette punktet. Forslaget bygger på sammenligninger.');
    get('evidence').replaceChildren(...row.direct.map(item => sourceCard(item, true)),
      ...row.other.map(item => sourceCard(item, false)));
    showHistory(state);
  }

  for (const item of D.profiles) get('family').add(new Option(R.name(item.id), item.id));
  get('family').value = family;
  get('family').onchange = event => { family = event.target.value; changeProfile() };
  for (const [key, label] of Object.entries(R.ages)) {
    const button = element('button', label);
    button.type = 'button';
    button.dataset.age = key;
    button.onclick = () => { age = key; changeProfile() };
    get('ages').append(button);
  }
  for (const button of get('answers').children) {
    button.onclick = () => { answers()[selected] = button.dataset.status; render() };
  }
  get('next').onclick = () => {
    const next = nextItem(current());
    if (next) {
      selected = next.id;
      render();
      showPanel();
    } else {
      get('checks').firstElementChild.focus({ preventScroll: true });
      get('listPanel').scrollIntoView({ block: 'start' });
    }
  };
  for (const button of document.querySelectorAll('[data-close]')) button.onclick = () => button.closest('dialog').close();
  get('showMethod').onclick = () => get('method').showModal();
  put('basis', 'Utvalget består av ' + D.sources.length + ' av ' + D.logSize +
    ' innslag i Drageøyenes erfaringslogg. De gjelder form, referansebilder eller 3D-problemer du kan se etter på forhånd. Dette er et utvalg erfaringer, uten full oversikt over hvor ofte feilene oppsto.');
  put('revision', 'Erfaringslogg · ' + D.sources.length + ' utvalgte innslag · 30.12.2026 · ' + D.revision.slice(0, 7));
  for (const [key, label] of Object.entries(R.outcomes)) {
    get('outcome').add(new Option(label, key));
    get('outcomeFilter').add(new Option(label, key));
  }
  let draftContext;
  get('record').onclick = () => {
    const key = context() + ' · ' + title(selected);
    if (draftContext !== key) get('add').reset();
    draftContext = key;
    put('context', key);
    put('error', '');
    get('recordDialog').showModal();
  };
  get('add').onsubmit = event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const id = Array.from(crypto.getRandomValues(new Uint32Array(4)), value => value.toString(16).padStart(8, '0')).join('');
      const entry = { id, date: localDay(), family, age, check: selected, ...values };
      history = R.merge(history, { format: R.format, entries: [entry] });
      get('add').reset();
      get('recordDialog').close();
      put('notice', 'Forsøket ligger nå i denne fanen. Last ned historikken for å beholde det.');
      render();
      put('reason', 'Forsøket er lagt til. Last ned historikken nederst for å beholde det.');
    } catch (error) { put('error', error.message) }
  };
  get('filter').onchange = get('outcomeFilter').onchange = () => showHistory();
  get('load').onclick = () => get('import').click();
  get('import').onchange = async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try {
      if (file.size > R.maxBytes) throw new Error('Filen er større enn 4 MiB.');
      const parsed = JSON.parse(await file.text());
      const before = history.length;
      history = R.merge(history, parsed);
      put('notice', (history.length - before) + ' nye forsøk. Like kopier ble hoppet over.');
      get('filter').value = 'all';
      get('outcomeFilter').value = 'all';
      selected = null;
      render();
    } catch (error) {
      put('notice', error instanceof SyntaxError ? 'Kunne ikke lese JSON. Historikken er uendret.' : error.message);
    }
  };
  get('save').onclick = () => download('for-3d-' + localDay() + '.json', 'application/json', R.pack(history));
  get('report').onclick = () => {
    const state = current();
    const out = ['FØR 3D · ' + context() + ' · ' + localDay(),
      'Skisseplan · ' + R.profile(family).views[age],
      'Egen vurdering. Ingen bestilling, godkjenning eller rett til gjenbruk.',
      'Kildeutvalg · ' + D.revision, 'Plan · ' + R.base + 'data/architectures.json',
      'Arbeidsmetode · ' + R.base + 'docs/DRAGON_PRODUCTION_STANDARD.md', '',
      get('count').textContent + ' · ' + get('totals').textContent,
      state.next ? 'Se først på ' + state.next.title.toLowerCase() : 'Ingen avvik eller uavklarte punkter er markert.'];
    for (const row of state.items) {
      out.push('', R.labels[row.status].toUpperCase() + ' · ' + row.title, row.question, row.test);
      if (row.hint) out.push(row.hint);
      out.push('Mulig feil · ' + row.risk, 'Ved avvik · ' + row.action,
        'Grunnlag · ' + row.reason, 'Egne forsøk på samme kropp og alder · ' + row.prior.length);
      for (const item of [...row.direct, ...row.other]) {
        const group = row.direct.includes(item) ? 'Samme kroppstype' : 'Sammenligning';
        out.push(group + ' · ' + item.id + ' · ' + R.url(item));
      }
    }
    download('vurdering-' + family + '-' + age + '-' + localDay() + '.txt', 'text/plain', out.join('\r\n'));
  };
  changeProfile();
})();
