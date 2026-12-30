/* Pure assessment logic, shared by the page and Node tests. */
globalThis.Review = (() => {
  'use strict';
  const data = globalThis.ReviewData;
  const ages = { baby: 'Baby', young: 'Ung', adult: 'Voksen' };
  const labels = { issue: 'Avvik', unknown: 'Uavklart', clear: 'Sjekket', skip: 'Uaktuelt' };
  const outcomes = { helped: 'Hjalp', same: 'Uendret', worse: 'Verre', open: 'Uavklart' };
  const phases = { drawing: 'Tegning', model: '3D-forsøk', opinion: 'Vurdering' };
  const kinds = { trap: 'Fallgruve', worked: 'Loggført som nyttig', failed: 'Mislykket forsøk' };
  const base = 'https://github.com/' + data.repository + '/blob/' + data.revision + '/production/';
  const url = row => base + 'knowledge/lessons.json#L' + row.line;
  const name = key => key[0].toUpperCase() + key.slice(1);

  // Order is the final tie breaker. Profiles are planning hints, never evidence.
  const rules = [
    {
      id: 'contact', title: 'Føtter og støtte', slots: ['foot', 'legset'],
      question: 'Stemmer tær og støttepunkter forfra og bakfra?',
      test: 'Legg front og bakside på samme fotlinje. Tell tærne, finn hælene og følg hvert støttepunkt fra én visning til den andre.',
      action: 'Merk hvilke bein som skal synes mellom bakbeina. Tegn bare den avvikende kontakten på nytt, og sammenlign begge sider.',
      risk: 'Ulike fotstillinger kan gi tvetydige bein eller en støtteflate som flytter seg.',
      variants: { wyvern: 'Tegn en loddrett strek ved hver bakpote. Ligger håndleddene på samme side av strekene både forfra og bakfra?' },
      refs: ['wyvern-views-contacts', 'classic-views-align']
    },
    {
      id: 'tail', title: 'Halelengde og høyde',
      question: 'Ender halen i samme høyde fra alle vinkler?',
      test: 'Legg en vannrett hjelpelinje fra halespissen i venstre profil. Sjekk høyden bakfra og i høyre profil ved lik kroppshøyde. Sammenlign lengden i profilene.',
      action: 'Rett halens bue i arbeidsfiguren. Kontroller bildene på nytt uten å strekke dem.',
      risk: 'En hale i forskjellige stillinger gir motstridende mål for samme kropp.',
      variants: { serpent: 'Bruk utstrakt kropp med fri hale i målebildene. Sjekk at spissen bakfra ikke har sunket under linjen fra profilene. Vis kveilen separat.' },
      refs: ['turnaround-tail-elevation', 'wyvern-views-contacts', 'classic-views-align']
    },
    {
      id: 'wing', title: 'Plass til vingene', slots: ['wing', 'wingarm', 'wingpack'],
      question: 'Er det luft rundt vingeroten og fri vei for vingekanten?',
      test: 'Se i begge profiler. Følg den åpne stripen mellom vinge, nakke og manke. Tegn inn lav og høy vingestilling over hver profil.',
      action: 'Flytt én ytterkant om gangen og behold festet. Sjekk igjen mot hode, lår og rygg. Test senere hele slaget i 3D.',
      risk: 'Vinge og manke kan vokse sammen. En fri kant i hvile kan likevel treffe låret i bevegelse.',
      variants: {
        strider: 'Følg nakken når vingen er øverst. Strider er parkert etter tre forsøk. Dokumenter hva en ny metode må løse før det arbeidet kan fortsette.',
        sprite: 'Legg nedre vingeflik over låret i hvile og under vingeslag. Marker hvor mellomrommet er minst.'
      },
      refs: ['air-at-the-wing-root', 'sprite-adult-wing-clearance', 'fit-both-membranes', 'preserve-wing-socket-on-swap', 'exported-wing-seam', 'check-wing-web']
    },
    {
      id: 'age', title: 'Alder i silhuetten', growth: true,
      question: 'Kan noen skille aldrene uten farger eller navn?',
      test: 'Vis tre svarte silhuetter i tilfeldig rekkefølge, alle 65 piksler brede. Be en annen person sortere dem og forklare hva som avgjorde. Gjenta i lik høyde.',
      action: 'Prøv én endring i hodeandel, bryst eller holdning. Bland bildene igjen og noter feil før du viser fargene.',
      risk: 'Stillingen eller pynten kan være det eneste som skiller ung fra voksen.',
      variants: { serpent: 'Gjenta prøven med utstrakte profiler. Da ser du hvor mye selve kveilen røper om alderen.' },
      refs: ['wyvern-three-age-rest', 'serpent-silhouette-order', 'classic-evolution-readability', 'architecture-growth-sheets']
    },
    {
      id: 'face', title: 'Blikk og munnlinje', slots: ['horn', 'beak'],
      question: 'Synes blikket og munnlinjen også i profil?',
      test: 'Vis hodet rett fra siden og skrått. Skjul én del om gangen ved øyet. Følg munnlinjen fra snute til kjeveledd.',
      action: 'Flytt en del som skjuler øyet og sammenlign ved samme målestokk. Behold tydelig munnlinje. Prøv eventuell munnåpning separat.',
      risk: 'Et tydelig ansikt forfra kan være delvis skjult fra siden. En tegnet munnlinje sier lite om selve bittet.',
      variants: { wyvern: 'Sjekk vingehånden foran øyet i profil. Sammenlign med samme stilling uten eventuell pynt på hånden.' },
      refs: ['check-side-sight', 'large-forward-eyes', 'jaw-neck-and-fangs']
    },
    {
      id: 'horn', title: 'Horn og klaring', slots: ['horn'],
      question: 'Har hornet kun kontakt ved roten?',
      test: 'Følg hele buen i profil og forfra. Se spesielt etter at spissen går inn i hodet igjen. Prøv også en liten hodevending.',
      action: 'Juster bøy eller avstand separat for alderen. Sjekk både nær maksimal bøy og underveis i vendingen.',
      risk: 'Et buet horn kan treffe kinnet eller en foldet vinge underveis i en bevegelse.',
      refs: ['wyvern-fitted-parts', 'classic-horn-sweep']
    },
    {
      id: 'shape', title: 'Form mot stilarket',
      question: 'Stemmer omrisset med skissen fra samme vinkel?',
      test: 'Sett stilark og arbeidsfigur ved siden av hverandre. Skjul løs pynt og sammenlign hodet, halsen og brystet i profil og spillvinkel.',
      action: 'Rett største avvik i én arbeidsfigur først. Tegn om en svak kontur og sammenlign med originalen før detaljarbeidet.',
      risk: 'En teknisk hel del kan fortsatt ha feil form. Flere samtidige grep gjør det vanskelig å finne årsaken.',
      refs: ['shape-the-reference-first', 'redraw-a-wrong-shape', 'sheet-beside-you', 'four-views-not-text']
    },
    {
      id: 'views', title: 'Fire rette vinkler',
      question: 'Viser alle fire bildene samme kropp fra rette vinkler?',
      test: 'Sammenlign front, venstre profil, bakside og høyre profil. Sjekk trinn på 90 grader, samme positur, fotlinje og høyde. Se på selve kroppen i hvert bilde.',
      action: 'Legg skråbildene til side for uttrykk og dybde. Lag manglende målebilder med rett kamera og uten perspektiv.',
      risk: 'En skrå profil kan forveksles med en rett side selv når filnavnet stemmer.',
      refs: ['check-camera-axes', 'four-views-not-text']
    },
    {
      id: 'parts', title: 'Utskiftbare deler',
      question: 'Er hver del vist separat med synlig feste?',
      test: 'Skjul delene og kontroller den bare kroppen. Tegn opp fester for delene som skal byttes. Vis den tyngste planlagte kombinasjonen.',
      action: 'Gi hver del en egen tydelig kant mot kroppen. Planlegg en separat kontroll av passform og samlet detaljmengde på ferdig modell.',
      risk: 'Deler som kuttes løs i etterkant kan få frynsete kanter. Det kan også bli for mange detaljer i kombinasjon.',
      refs: ['cut-wings-are-ragged', 'architecture-paired-load', 'preserve-wing-socket-on-swap', 'redraw-a-wrong-shape']
    },
    {
      id: 'paint', title: 'Farger og flater',
      question: 'Er hovedfarge og felter tydelige også i skyggen?',
      test: 'Sammenlign samme fargefelt i alle visninger under jevnt lys. Merk hva som er kropp, buk, aksent og detalj. Se også på undersiden.',
      action: 'Skill fargefeltene før fargebytte. Prøv én ny hovedfarge og sjekk at buken fortsatt har riktig farge.',
      risk: 'En fargeendring kan også påvirke buken. Skjulte flater kan ha feil farge.',
      refs: ['hue-needs-mask', 'stone-is-grey', 'classic-check-shaded-surfaces']
    }
  ];

  const custom = {
    mech: {
      contact: {
        question: 'Stemmer støttepunktene til beina forfra og bakfra?',
        test: 'Legg front og bakside på samme grunnlinje. Spor hvert stempelbein fra festet i kroppen til kontaktflaten mot gulvet.',
        action: 'Rett én leddlinje av gangen og sjekk at begge visningene har samme fotbredde.'
      },
      wing: {
        question: 'Har de hengslede vingene plass til å åpne seg?',
        test: 'Marker hengslet i begge profiler. Tegn opp banen fra lukket til åpen vinge og følg kanten forbi kroppen.',
        risk: 'En vinge kan slå inn i kroppen eller en annen modul når den åpnes.',
        action: 'Prøv én endring av vinkelen. Sjekk hele banen og behold opprinnelig festepunkt under prøven.'
      },
      shape: {
        test: 'Sammenlign moduler, ledd og hele omrisset med skissen. Se på samme positur i profil og spillvinkel.'
      }
    }
  };
  const byId = new Map(data.sources.map(row => [row.id, row]));
  const profile = family => data.profiles.find(item => item.id === family);
  function available(family) {
    const p = profile(family);
    return rules.filter(rule => (!rule.growth || p.stages.length > 1) &&
      (!rule.slots || rule.slots.some(slot => p.slots.includes(slot)))).map(rule => {
        if (rule.id === 'horn' && !p.slots.includes('wing') && !p.slots.includes('wingarm')) {
          return { ...rule, risk: 'Et buet horn kan treffe kinnet eller halsen underveis i en bevegelse.' };
        }
        return { ...rule, ...custom[family]?.[rule.id] };
      });
  }
  const allowed = (family, age) => profile(family)?.stages.includes(age) === true;
  const match = (entries, family, age) => entries.filter(r => r.family === family && r.age === age);

  function assess(family, age, answers = {}, history = []) {
    if (!allowed(family, age)) throw new Error('Ukjent kropp eller alder.');
    const local = match(history, family, age);
    const items = available(family).map(rule => {
      const prior = local.filter(row => row.check === rule.id);
      const sources = rule.refs.map(ref => byId.get(ref));
      const direct = sources.filter(row => row.families.includes(family));
      const other = sources.filter(row => !row.families.includes(family));
      const status = answers[rule.id] ?? 'unknown';
      if (!Object.hasOwn(labels, status)) throw new Error('Ukjent svar.');
      const reason = prior.length ? 'Egen historikk for samme kropp og alder' :
        direct.length ? 'Erfaring fra ' + name(family) : 'Generelt råd eller erfaring fra en annen kropp';
      return { ...rule, status, reason, prior, direct, other, hint: rule.variants?.[family] };
    });
    const rank = Object.keys(labels);
    // Stable sort preserves editorial order within each evidence tier.
    items.sort((a, b) => rank.indexOf(a.status) - rank.indexOf(b.status) ||
      Number(!!b.prior.length) - Number(!!a.prior.length) ||
      Number(!!b.direct.length) - Number(!!a.direct.length));
    const counts = Object.fromEntries(rank.map(key => [key, items.filter(row => row.status === key).length]));
    const next = items.find(row => row.status === 'issue' || row.status === 'unknown');
    return { items, next, counts, local };
  }

  // Advance through equal states in order, even if the user is just browsing.
  function following(items, selected) {
    for (const status of ['unknown', 'issue']) {
      const rows = items.filter(item => item.status === status);
      const here = rows.findIndex(item => item.id === selected);
      if (rows.length && (here < 0 || rows.length > 1)) return rows[(here + 1) % rows.length];
    }
    return undefined;
  }
  function outcomesOf(entries) {
    const totals = Object.fromEntries(Object.keys(outcomes).map(key => [key, 0]));
    for (const row of entries) totals[row.outcome]++;
    return totals;
  }

  const format = 'kveldslab-modell/1';
  const maxRows = 800;
  const maxBytes = 4 * 1024 * 1024;
  const fields = ['id', 'date', 'family', 'age', 'check', 'version', 'problem', 'change', 'outcome', 'proof'];
  function localDay(now = new Date()) {
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  function normalize(row) {
    if (!row || fields.some(key => !Object.hasOwn(row, key) || typeof row[key] !== 'string' || !row[key].trim())) {
      throw new Error('Hver erfaring må ha alle feltene fylt ut.');
    }
    const item = Object.fromEntries(fields.map(key => [key, row[key].trim()]));
    if (item.date > localDay()) throw new Error('En erfaring er datert fram i tid. Sjekk datoen og klokken på enheten.');
    if (!/^[a-zA-Z0-9_-]{8,80}$/.test(item.id) || !/^\d{4}-\d{2}-\d{2}$/.test(item.date) ||
        !Number.isFinite(Date.parse(item.date)) || new Date(item.date).toISOString().slice(0, 10) !== item.date ||
        !allowed(item.family, item.age) || !available(item.family).some(rule => rule.id === item.check) ||
        !Object.hasOwn(outcomes, item.outcome) || item.version.length > 100 ||
        [item.problem, item.change, item.proof].some(value => value.length > 400)) {
      throw new Error('Ugyldig erfaring. Sjekk dato, kropp, alder, kontroll, utfall og tekstlengder.');
    }
    return item;
  }
  const pack = entries => JSON.stringify({ format, entries }, null, 2);
  function merge(existing, input) {
    if (!input || input.format !== format || !Array.isArray(input.entries) || input.entries.length > maxRows) {
      throw new Error('Velg en historikkfil fra Før 3D med høyst ' + maxRows + ' erfaringer.');
    }
    const map = new Map(existing.map(row => [row.id, row]));
    for (const raw of input.entries) {
      const item = normalize(raw);
      const previous = map.get(item.id);
      if (previous && JSON.stringify(previous) !== JSON.stringify(item)) {
        throw new Error('To ulike erfaringer har samme ID. Ingenting ble importert.');
      }
      map.set(item.id, item);
    }
    const result = [...map.values()];
    if (result.length > maxRows || new TextEncoder().encode(pack(result)).length > maxBytes) {
      throw new Error('Samlet historikk er for stor. Grensen er 800 erfaringer og 4 MiB.');
    }
    return result;
  }
  return { ages, labels, outcomes, phases, kinds, rules, base, format, maxBytes, name, profile, available, assess, following, outcomesOf, url, pack, merge, localDay };
})();
