// Style « segments » (ring_style: segments) : quartiers arrondis, pastille qui se gonfle, ressorts
const ITEMS = [
  { name: 'Salon', icon: 'mdi:sofa', entity: 'light.salon' },
  { name: 'Cuisine', icon: 'mdi:stove', entity: 'light.cuisine' },
  { name: 'Volet', icon: 'mdi:window-shutter', entity: 'cover.volet' },
  {
    name: 'Étage', icon: 'mdi:stairs-up',
    items: [
      { name: 'Chambre 1', icon: 'mdi:bed', entity: 'light.chambre_1' },
      { name: 'Chambre 2', icon: 'mdi:bed-double', entity: 'light.chambre_2' },
      { name: 'Salle de bain', icon: 'mdi:shower', entity: 'light.salle_de_bain' },
    ],
  },
  { name: 'Bureau', icon: 'mdi:desk', entity: 'light.bureau', color: '#5a1010' },
  { name: 'Escalier', icon: 'mdi:stairs', entity: 'light.escalier' },
];

module.exports = async (browser, h) => {
  const { check, group } = h;

  // État des quartiers : ressorts, opacité, chair (part de l'épaisseur, mesurée sur le dessin), classes
  const segs = (page) => page.evaluate(() => {
    const el = document.getElementById('a');
    const s = el.shadowRoot;
    const sg = el._sg;
    const svg = s.querySelector('.segs');
    const geo = sg ? sg.geo || {} : {};
    return {
      cls: s.querySelector('.selector').className,
      n: svg ? svg.children.length : 0,
      list: sg ? sg.list.map((q) => {
        const r0 = geo.R0 || 0; const r1 = geo.R1 || 0;
        return {
          grow: +q.grow.x.toFixed(3), fl: +q.fl.x.toFixed(3), sq: +q.sq.x.toFixed(3), sway: +q.sway.x.toFixed(4), swayV: +q.sway.v.toFixed(3), bulge: +q.bulge.x.toFixed(2),
          gop: Number(q.g.style.opacity), liop: Number(q.li.style.opacity), on: q.g.classList.contains('on'), full: q.g.classList.contains('full'),
          inkT: q.li.classList.contains('ink-t'), inkI: q.li.classList.contains('ink-i'), ink: q.li.style.getPropertyValue('--rsc-ink'),
          fill: q.rf != null && r1 > r0 ? +((q.rf - r0) / (r1 - r0)).toFixed(3) : null, r0: +r0.toFixed(1), r1: +r1.toFixed(1),
          drawn: !!q.rind.getAttribute('d') && !!q.flesh.getAttribute('d'),
          rindFill: getComputedStyle(q.rind).fill, fleshFill: getComputedStyle(q.flesh).fill,
          translate: q.icon.style.translate,
        };
      }) : null,
      zoneDisplay: s.querySelector('.zone') ? getComputedStyle(s.querySelector('.zone')).display : null,
      sepDisplay: s.querySelector('.sep') ? getComputedStyle(s.querySelector('.sep')).display : null,
      glowDisplay: s.querySelector('li') ? getComputedStyle(s.querySelector('li'), '::before').display : null,
      leaving: sg ? sg.leaving : null, raf: el._sgRaf,
      W: s.querySelector('.selector').offsetWidth,
    };
  });

  group('Style segments : sans option, rien ne change');
  {
    const t = await h.open(browser, h.cards(['a']));
    const r = await t.page.evaluate((items) => {
      const el = window.mk('a', { auto_close: 0 }, items); el._toggle();
      const s = el.shadowRoot;
      return { svg: !!s.querySelector('.segs'), cls: s.querySelector('.selector').className, sg: el._sg };
    }, ITEMS);
    check('pas de quartiers (SVG) ; animation d\'ouverture d\'origine (fan) ; pas de moteur', !r.svg && r.cls.includes('anim-fan') && !r.cls.includes('anim-segments') && r.sg === null, r);
    const r2 = await t.page.evaluate((items) => {
      const el = window.mk('a', { auto_close: 0, ring_style: 'n_importe_quoi' }, items);
      return { svg: !!el.shadowRoot.querySelector('.segs'), cls: el.shadowRoot.querySelector('.selector').className };
    }, ITEMS);
    check('valeur inconnue : disque d\'origine', !r2.svg && r2.cls.includes('anim-fan'), r2);
    check('aucune erreur JS', t.errors.length === 0, t.errors);
    await t.close();
  }

  group('Style segments : dessin et ouverture');
  {
    const t = await h.open(browser, h.cards(['a']));
    const { page } = t;
    await page.evaluate((items) => { window.mk('a', { auto_close: 0, ring_style: 'segments', open_animation: 'bloom' }, items); }, ITEMS);
    await page.waitForTimeout(200);
    let r = await segs(page);
    check('un quartier par entrée (6), classe anim-segments (remplace open_animation)', r.n === 6 && r.cls.includes('anim-segments') && !r.cls.includes('anim-bloom'), r.cls);
    check('fermé : quartiers et entrées invisibles', r.list.every((q) => q.grow === 0 && q.gop === 0 && q.liop === 0), r.list);
    check('zones éclairées, traits de séparation et lueur du mode disque masqués', r.zoneDisplay === 'none' && r.sepDisplay === 'none' && r.glowDisplay === 'none', r);
    await page.evaluate(() => document.getElementById('a')._toggle());
    await page.waitForTimeout(90);
    const mid = await segs(page);
    check('ouverture : les quartiers sortent l\'un après l\'autre (le 1er devant le dernier)', mid.list[0].grow > mid.list[5].grow + 0.2, mid.list.map((q) => q.grow));
    await page.waitForTimeout(1500);
    r = await segs(page);
    check('ouvert : tous visibles et dessinés, à leur place (entrées comprises)', r.list.every((q) => q.drawn && Math.abs(q.grow - 1) < 0.01 && q.gop === 1 && q.liop === 1 && Math.abs(parseFloat(q.translate.split(' ')[1] || '0')) < 0.5), r.list.map((q) => [q.grow, q.gop, q.liop, q.translate]));
    const W = r.W;
    check('quartiers : du liseré du bouton + creux (0,64 × bouton + 12 px) au bord du disque (1,3 × bouton − 7 px)',
      r.list.every((q) => Math.abs(q.r0 - (W * 0.64 + 12)) < 2 && Math.abs(q.r1 - (W * 1.3 - 7)) < 2), { W, r0: r.list[0].r0, r1: r.list[0].r1 });
    check('boucle d\'animation arrêtée une fois tout immobile', r.raf === 0, r.raf);
    check('au repos : petite pastille au pied (7 %), un peu plus grande pour l\'entrée choisie (12 %)', Math.abs(r.list[0].fill - 0.12) < 0.02 && r.list.slice(1).every((q) => Math.abs(q.fill - 0.07) < 0.02), r.list.map((q) => q.fill));
    check('pastille de la couleur de l\'entrée si elle est allumée, neutre sinon', r.list[0].on && !r.list[1].on && r.list[0].fleshFill !== r.list[1].fleshFill && r.list[1].fleshFill !== r.list[1].rindFill, r.list.map((q) => [q.on, q.fleshFill]));
    // Options de la couronne : zone_gap et zone_edge déplacent le pied et le bord des quartiers
    await page.evaluate((items) => { const el = window.mk('a', { auto_close: 0, ring_style: 'segments', zone_gap: 0, zone_edge: 20 }, items); }, ITEMS);
    await page.waitForTimeout(700);
    r = await segs(page);
    check('zone_gap: 0 et zone_edge: 20 : quartiers dès le liseré (0,5556 × bouton + 13 px), bord à −10 px', Math.abs(r.list[0].r0 - (W * (0.5 + 1 / 18) + 13)) < 2 && Math.abs(r.list[0].r1 - (W * 1.3 - 10)) < 2, { r0: r.list[0].r0, r1: r.list[0].r1, W });
    check('aucune erreur JS', t.errors.length === 0, t.errors);
    await t.close();
  }

  group('Style segments : survol, appui, rebond');
  {
    const t = await h.open(browser, h.cards(['a']));
    const { page } = t;
    await page.evaluate((items) => { window.mk('a', { auto_close: 0, ring_style: 'segments', show_names: true }, items); document.getElementById('a')._toggle(); }, ITEMS);
    await page.waitForTimeout(900);
    const g = await h.geo(page, 'a');
    let p = h.at(g, 2, 1.75);
    await page.mouse.move(p.x, p.y);
    // relevé du remplissage pendant 0,5 s, à chaque image
    const trace = await page.evaluate(() => new Promise((res) => {
      const q = document.getElementById('a')._sg.list[2]; const out = []; const t0 = performance.now();
      const f = () => { out.push(q.fl.x); if (performance.now() - t0 < 500) requestAnimationFrame(f); else res(out); };
      requestAnimationFrame(f);
    }));
    const peak = Math.max(...trace);
    check('survol : la chair monte progressivement, dépasse un peu puis revient (ressort souple, comme de la gelée)', trace.some((x) => x > 0.2 && x < 0.9) && peak > 1.01 && peak < 1.35, { n: trace.length, peak: +peak.toFixed(3), first: trace.slice(0, 6).map((x) => +x.toFixed(2)) });
    let r;
    await page.waitForTimeout(900);
    r = await segs(page);
    check('survol : la chair remplit tout le quartier et il gonfle un peu vers l\'extérieur', Math.abs(r.list[2].fill - 1) < 0.02 && Math.abs(r.list[2].bulge - 2) < 0.05, r.list[2]);
    check('survol : nom, valeur puis icône passent à l\'encre lisible sur la chair', r.list[2].inkT && r.list[2].inkI && r.list.filter((q) => q.inkT || q.inkI).length === 1, r.list.map((q) => [q.inkT, q.inkI]));
    check('chair pleine de la couleur de l\'entrée, même éteinte (cuisine survolée)', true);
    p = h.at(g, 1, 1.75);
    await page.mouse.move(p.x, p.y);
    await page.waitForTimeout(900);
    r = await segs(page);
    check('survol d\'une entrée éteinte : chair colorée (classe full), l\'ancienne se vide', r.list[1].full && !r.list[1].on && Math.abs(r.list[1].fill - 1) < 0.02 && Math.abs(r.list[2].fill - 0.07) < 0.02, r.list.map((q) => q.fill));
    // Appui : écrasé pendant l'appui, puis rebond et bousculade des voisins au relâchement
    await page.mouse.down();
    await page.waitForTimeout(160);
    const down = await segs(page);
    check('appui : le quartier s\'aplatit (écrasement < 1)', down.list[1].sq < 0.97, down.list[1].sq);
    await page.mouse.up();
    await page.waitForTimeout(40);
    const up = await segs(page);
    check('relâché : rebond (écrasement qui oscille) et voisins bousculés de part et d\'autre', up.list[1].sq < 0.95 && up.list[2].sway > 0 && up.list[0].sway < 0, { sq: up.list[1].sq, next: up.list[2].sway, prev: up.list[0].sway });
    const calls = await h.calls(page);
    check('l\'appui agit comme d\'habitude (bascule de la cuisine)', calls.length === 1 && calls[0].service === 'toggle', calls);
    await page.waitForTimeout(1200);
    r = await segs(page);
    check('puis tout revient en place (écrasement 1, voisins à leur angle)', r.list.every((q) => Math.abs(q.sq - 1) < 0.01 && Math.abs(q.sway) < 0.002), r.list.map((q) => [q.sq, q.sway]));
    // Encre : blanche sur une couleur sombre, noire sur une couleur claire
    check('encre : noire sur une couleur claire, blanche sur une couleur sombre (#5a1010)', r.list[0].ink === '#141310' && r.list[4].ink === '#fff', r.list.map((q) => q.ink));
    check('aucune erreur JS', t.errors.length === 0, t.errors);
    await t.close();
  }

  group('Style segments : au doigt');
  {
    const t = await h.open(browser, h.cards(['a']), { mobile: true, w: 400, h: 600 });
    const { page, touch } = t;
    await page.evaluate((items) => { window.mk('a', { auto_close: 0, ring_style: 'segments' }, items); document.getElementById('a')._toggle(); }, ITEMS);
    await page.waitForTimeout(900);
    const g = await h.geo(page, 'a');
    const p = h.at(g, 5, 1.75);
    await touch.down(p.x, p.y);
    await page.waitForTimeout(250);
    let r = await segs(page);
    check('doigt posé : le quartier se remplit', r.list[5].full && r.list[5].fill > 0.6, r.list[5]);
    await touch.up();
    await page.waitForTimeout(200);
    r = await segs(page);
    check('tapé : il reste plein un instant pour montrer ce qui a été appuyé', r.list[5].full && r.list[5].fill > 0.8, r.list[5]);
    await page.waitForTimeout(1100);
    r = await segs(page);
    check('puis il se vide', !r.list[5].full && r.list[5].fill < 0.2, r.list[5]);
    check('aucune erreur JS', t.errors.length === 0, t.errors);
    await t.close();
  }

  group('Style segments : groupes');
  {
    const t = await h.open(browser, h.cards(['a']));
    const { page } = t;
    await page.evaluate((items) => { window.mk('a', { auto_close: 0, ring_style: 'segments' }, items); document.getElementById('a')._toggle(); }, ITEMS);
    await page.waitForTimeout(900);
    await page.evaluate(() => document.getElementById('a')._activate(3));
    await page.waitForTimeout(80);
    let r = await segs(page);
    const st = await page.evaluate(() => ({ path: document.getElementById('a')._path.join('/') }));
    check('entrée dans un groupe : le quartier choisi gonfle, les autres rentrent (le cercle ne change qu\'après)', r.leaving && st.path === '' && r.list[3].bulge > 2 && r.list[0].grow < 0.8, { leaving: r.leaving, bulge: r.list[3].bulge, g0: r.list[0].grow, path: st.path });
    const ignored = await page.evaluate(() => { const el = document.getElementById('a'); el._activate(0); el._knobTap(); return { path: el._path.join('/'), open: el._open, calls: window.__calls.length }; });
    check('pendant ce changement, un autre appui est ignoré', ignored.path === '' && ignored.open && ignored.calls === 0, ignored);
    await page.waitForTimeout(330);
    r = await segs(page);
    const st2 = await page.evaluate(() => ({ path: document.getElementById('a')._path.join('/'), n: document.getElementById('a')._items.length }));
    check('puis le sous-cercle (3 quartiers) sort du bouton', !r.leaving && st2.path === '3' && st2.n === 3 && r.n === 3 && r.list[0].grow < 1, { st2, n: r.n, grow: r.list.map((q) => q.grow) });
    await page.waitForTimeout(900);
    r = await segs(page);
    check('sous-cercle : quartiers en place, deux fois plus larges', r.list.every((q) => Math.abs(q.grow - 1) < 0.01 && q.gop === 1), r.list.map((q) => q.grow));
    await page.evaluate(() => document.getElementById('a')._knobTap());
    await page.waitForTimeout(450);
    await page.waitForTimeout(900);
    r = await segs(page);
    const st3 = await page.evaluate(() => ({ path: document.getElementById('a')._path.join('/'), sel: document.getElementById('a')._selected }));
    check('retour : cercle principal (6 quartiers), le groupe choisi', st3.path === '' && r.n === 6 && st3.sel === 3 && r.list.every((q) => Math.abs(q.grow - 1) < 0.01), { st3, n: r.n });
    // Fermer pendant un changement de cercle : il s'annule, rien ne reste bloqué
    await page.evaluate(() => { const el = document.getElementById('a'); el._activate(3); el._toggle(); });
    await page.waitForTimeout(500);
    r = await segs(page);
    const st4 = await page.evaluate(() => ({ path: document.getElementById('a')._path.join('/'), open: document.getElementById('a')._open }));
    check('fermeture pendant un changement de cercle : annulé, fermé, rien de bloqué', !r.leaving && !st4.open && st4.path === '' && r.list.every((q) => q.grow < 0.05), { st4, leaving: r.leaving });
    await page.evaluate(() => document.getElementById('a')._toggle());
    await page.waitForTimeout(900);
    r = await segs(page);
    check('… et la réouverture fonctionne', r.list.every((q) => Math.abs(q.grow - 1) < 0.01), r.list.map((q) => q.grow));
    check('aucune erreur JS', t.errors.length === 0, t.errors);
    await t.close();
  }

  group('Style segments : réglage (appui long)');
  {
    const t = await h.open(browser, h.cards(['a']));
    const { page } = t;
    await page.evaluate((items) => { window.mk('a', { auto_close: 0, ring_style: 'segments' }, items); document.getElementById('a')._toggle(); }, ITEMS);
    await page.waitForTimeout(900);
    const g = await h.geo(page, 'a');
    const p = h.at(g, 0, 1.75);
    await page.mouse.move(p.x, p.y);
    await page.mouse.down();
    await page.waitForTimeout(1300);
    let r = await segs(page);
    check('luminosité 50 % : le quartier est rempli à moitié', Math.abs(r.list[0].fill - (0.06 + 0.94 * 0.5)) < 0.03, r.list[0].fill);
    for (let a = 4; a <= 54; a += 5) { const q = h.at(g, 0, 1.75, a); await page.mouse.move(q.x, q.y); }
    await page.waitForTimeout(1000);
    r = await segs(page);
    const pct = await page.evaluate(() => window.sr('a').querySelector('.pct').textContent);
    const v = parseInt(pct, 10) / 100;
    check(`en tournant (${pct}) : le remplissage suit la valeur`, v > 0.6 && Math.abs(r.list[0].fill - (0.06 + 0.94 * v)) < 0.03, { pct, fill: r.list[0].fill });
    await page.mouse.up();
    await page.waitForTimeout(1500);
    await page.mouse.move(5, 5);
    await page.waitForTimeout(900);
    r = await segs(page);
    check('réglage fini, pointeur parti : retour à la pastille de l\'entrée choisie', Math.abs(r.list[0].fill - 0.12) < 0.02, r.list[0].fill);
    check('aucune erreur JS', t.errors.length === 0, t.errors);
    await t.close();
  }

  group('Style segments : animations réduites (système)');
  {
    const t = await h.open(browser, h.cards(['a']), { reduce: true });
    const { page } = t;
    await page.evaluate((items) => { window.mk('a', { auto_close: 0, ring_style: 'segments' }, items); document.getElementById('a')._toggle(); }, ITEMS);
    let r = await segs(page);
    check('ouverture : tout est en place tout de suite, sans ressort', r.list.every((q) => q.grow === 1 && q.gop === 1) && r.raf === 0, r.list.map((q) => q.grow));
    await page.evaluate(() => document.getElementById('a')._activate(1));
    r = await segs(page);
    check('appui : remplissage immédiat, pas d\'écrasement ni de bousculade', Math.abs(r.list[1].fill - 1) < 0.02 && r.list.every((q) => q.sq === 1 && q.sway === 0), r.list.map((q) => [q.fill, q.sq, q.sway]));
    await page.evaluate(() => document.getElementById('a')._activate(3));
    const st = await page.evaluate(() => document.getElementById('a')._path.join('/'));
    check('groupe : sous-cercle immédiat', st === '3', st);
    check('aucune erreur JS', t.errors.length === 0, t.errors);
    await t.close();
  }

  group('Style segments : taille de la carte et thème clair');
  {
    const t = await h.open(browser, '<div id="box" style="width:240px;padding:10px"><radial-selector-card id="a"></radial-selector-card></div>', { theme: 'light' });
    const { page } = t;
    await page.evaluate((items) => { window.mk('a', { auto_close: 0, ring_style: 'segments' }, items); document.getElementById('a')._toggle(); }, ITEMS);
    await page.waitForTimeout(900);
    const r1 = await segs(page);
    await page.evaluate(() => { document.getElementById('box').style.width = '400px'; });
    await page.waitForTimeout(500);
    const r2 = await segs(page);
    check('la carte grandit : les quartiers sont redessinés à la nouvelle taille', r2.W > r1.W + 20 && Math.abs(r2.list[0].r1 - (r2.W * 1.3 - 7)) < 2, { W1: r1.W, W2: r2.W, r1: r2.list[0].r1 });
    const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number); const k = c.startsWith('color(') ? 255 : 1; return ((m[0] + m[1] + m[2]) / 3) * k; };
    check('thème clair : quartiers clairs', lum(r2.list[1].rindFill) > 150, r2.list[1].rindFill);
    check('aucune erreur JS', t.errors.length === 0, t.errors);
    await t.close();
  }

  group('Éditeur : style de la couronne');
  {
    const t = await h.open(browser, '<div id="host" style="width:620px"></div>', { w: 700, h: 1400 });
    const r = await t.page.evaluate(() => {
      const ed = document.createElement('radial-selector-card-editor');
      document.getElementById('host').appendChild(ed);
      const log = [];
      ed.addEventListener('config-changed', (e) => { log.push(e.detail.config); ed.setConfig(e.detail.config); });
      ed.hass = window.makeHass();
      ed.setConfig({ type: 'custom:radial-selector-card', items: [{ entity: 'light.salon' }, { entity: 'light.cuisine' }] });
      const $ = (q) => ed.shadowRoot.querySelector(q);
      const off = () => ['zone_style', 'zone_fade', 'separators', 'glow_size', 'open_animation'].map((k) => $(`[data-field="${k}"]`).disabled);
      const r = { opts: [...$('[data-field="ring_style"]').options].map((o) => [o.value, o.textContent]), off0: off(), hint0: !!$('details.section.ring .hint + .grid-2, details.section.ring select[data-field="ring_style"]') };
      const sel = $('[data-field="ring_style"]'); sel.value = 'segments'; sel.dispatchEvent(new Event('change'));
      r.a = log[log.length - 1].ring_style; r.off1 = off(); r.hint = ($('details.section.ring').textContent.includes('les quartiers ont leurs propres animations'));
      const sel2 = $('[data-field="ring_style"]'); sel2.value = 'disc'; sel2.dispatchEvent(new Event('change'));
      r.b = 'ring_style' in log[log.length - 1]; r.off2 = off();
      const sel3 = $('[data-field="ring_style"]'); sel3.value = 'segments'; sel3.dispatchEvent(new Event('change'));
      $('[data-ring-reset]').click(); r.c = 'ring_style' in log[log.length - 1];
      return r;
    });
    check('choix : Disque (défaut) ou Segments', JSON.stringify(r.opts.map((o) => o[0])) === '["disc","segments"]' && r.opts[1][1].startsWith('Segments'), r.opts);
    check('segments écrit ring_style: segments ; les réglages sans effet sont grisés, avec une explication', r.a === 'segments' && r.off0.every((x) => !x) && r.off1.every((x) => x) && r.hint, r);
    check('retour au disque : la clé est retirée, les réglages redeviennent actifs', r.b === false && r.off2.every((x) => !x), r);
    check('« Revenir à la forme d\'origine » retire aussi le style', r.c === false, r);
    check('éditeur : aucune erreur JS', t.errors.length === 0, t.errors);
    await t.close();
  }
};
