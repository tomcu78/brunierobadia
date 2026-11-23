// « Nos projets » (accueil) : deux animations par-dessus le collage (le trait rouge et sa sphère ont été retirés).
//  (ancien 1. LE TRAIT : un seul trait d'encre, du rouge de la sphère, se dessine au rythme du défilement. Son épaisseur
//     varie comme une plume (plein dans les courbes amples, délié dans les virages). Il relie les projets dans
//     l'ordre de lecture, passe derrière une carte puis devant la suivante,
//     et finit par faire le tour de la sphère rouge de la marque, qui se dessine alors trait par trait (le vrai
//     dessin de la marque, comme dans le hero). Rendu sur canvas, tracé recalculé à chaque image.
//  2. LE PROJET AU CENTRE : la carte la plus proche du milieu de l'écran passe au premier plan, les autres
//     s'estompent, et sa légende (offre, client, projet, numéro) monte sous elle.
//  3. L'OUVERTURE : au clic, la photo de la carte s'agrandit jusqu'à devenir la couverture de la page projet
//     (View Transitions du routeur d'Astro). Navigateurs sans View Transitions : navigation normale.
// Rien sur mobile (collage empilé) ni avec « réduire les animations ».

const INK = '#510000';   // bordeaux du site
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const reduce = () => false /* animations jouées même si le système demande de les réduire (choix BrunierObadia) */;

// courbe lisse passant par les points, échantillonnée finement (Catmull-Rom)
const spline = (pts, sub = 18) => {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    for (let k = 0; k < sub; k++) {
      const t = k / sub, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

export function initProjectsFx(collage) {
  if (!collage || reduce() || matchMedia('(max-width: 900px)').matches) return () => {};
  const slots = [...collage.querySelectorAll('[data-slot]')]
    .map((slot) => ({ slot, card: slot.querySelector('.op-card') }))
    .filter((s) => s.card)
    .sort((a, b) => a.slot.offsetTop - b.slot.offsetTop);  // ordre de lecture, de haut en bas
  if (!slots.length) return () => {};

  let focus = null, last = 0, raf = 0, visible = false;
  // FLUIDITÉ : rien n'est relu ni réécrit inutilement à chaque image (chaque lecture après une écriture force le
  // navigateur à tout recalculer). Hauteur des légendes mesurée une fois par largeur ; styles écrits seulement s'ils
  // changent ; tracé redessiné seulement si la page, la souris ou le trait ont bougé.
  const capW = [], capH = [], capT = [];
  let lastKey = '', dirtyUntil = 0;
  const onMove = () => { dirtyUntil = performance.now() + 1600; };   // la profondeur suit la souris : les cartes bougent
  addEventListener('pointermove', onMove, { passive: true });

  // place de la légende, choisie au moment où le projet passe au centre : à côté de la photo si rien n'y est
  // (les cartes voisines bougent avec le parallaxe, la place libre change), sinon dessous
  // obstacles d'une légende : les autres cartes, et le titre « Nos projets » (il est posé sur le haut du collage)
  const title = collage.parentElement?.querySelector('.op-projects-title');
  const obstacles = (rects) => {
    if (!title) return rects;
    const cr = collage.getBoundingClientRect(), t = title.querySelector('a') || title, r = t.getBoundingClientRect();
    return [...rects, { l: r.left - cr.left - 20, t: r.top - cr.top - 10, w: r.width + 40, h: r.height + 20 }];
  };
  // les légendes vivent dans un calque au-dessus de toutes les cartes : la carte au centre ne change jamais de
  // place dans la pile (plus de saut d'une image par-dessus l'autre), seule sa légende passe devant
  const capLayer = document.createElement('div');
  capLayer.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:30';
  collage.appendChild(capLayer);
  const caps = slots.map(({ slot }) => {
    const cap = slot.querySelector('.op-cap');
    if (cap) capLayer.appendChild(cap);
    return cap;
  });
  // place de chaque légende : décidée à la construction de la page (classe cap-… de la carte), jamais changée
  const capPick = slots.map(({ slot }) => [...slot.classList].find((c) => c.startsWith('cap-')));
  const CAPS = ['cap-right', 'cap-left', 'cap-right-top', 'cap-left-top', 'cap-right-mid', 'cap-left-mid', 'cap-below', 'cap-below-r', 'cap-above'];
  const placeCaption = (i, rects, W, U) => {
    const r = rects[i], cap = caps[i];
    if (!cap) return;
    const sw = 300 * U, h = Math.max(cap.offsetHeight, 90 * U), g = 28 * U, bw = Math.max(r.w, 360 * U);
    const box = {
      'cap-right': [r.l + r.w + g, r.t + r.h - h, sw, h],
      'cap-left': [r.l - g - sw, r.t + r.h - h, sw, h],
      'cap-right-top': [r.l + r.w + g, r.t, sw, h],
      'cap-left-top': [r.l - g - sw, r.t, sw, h],
      'cap-below': [r.l, r.t + r.h + 26 * U, bw, h + 30 * U],
      'cap-below-r': [r.l + r.w - bw, r.t + r.h + 26 * U, bw, h + 30 * U],
    };
    // place FIXE : du côté libre de l'image (à droite si l'image est à gauche de la page, sinon à gauche),
    // alignée sur son bas ; elle ne change jamais de côté
    const pick = capPick[i] || (r.l + r.w / 2 < W / 2 ? 'cap-right' : 'cap-left');
    capPick[i] = pick;
    CAPS.forEach((c) => cap.classList.toggle(c, c === pick));
    capW[i] = null;
    positionCaption(i, rects, U);
  };
  // position de la légende, recalculée à chaque image : elle suit sa carte (parallaxe compris)
  const positionCaption = (i, rects, U) => {
    const r = rects[i], cap = caps[i], pick = capPick[i];
    if (!cap || !pick) return;
    const g = 28 * U, side = !pick.startsWith('cap-below');
    const w = side ? 300 * U : Math.max(r.w, 300 * U);          // dessous : pas plus large que l'image (le nom passe à la ligne)
    const wStr = `${w.toFixed(1)}px`;
    if (capW[i] !== wStr) {                                       // largeur nouvelle (premier passage, redimensionnement)
      const st0 = cap.style;
      st0.width = wStr; st0.right = st0.bottom = 'auto'; st0.left = st0.top = '0px';
      capH[i] = cap.offsetHeight; capW[i] = wStr;
    }
    const h = capH[i];
    let x, y;
    if (pick === 'cap-right') { x = r.l + r.w + g; y = r.t + r.h - h; }
    else if (pick === 'cap-left') { x = r.l - g - w; y = r.t + r.h - h; }
    else if (pick === 'cap-right-top') { x = r.l + r.w + g; y = r.t; }
    else if (pick === 'cap-left-top') { x = r.l - g - w; y = r.t; }
    else if (pick === 'cap-right-mid') { x = r.l + r.w + g; y = r.t + r.h / 2 - h / 2; }
    else if (pick === 'cap-left-mid') { x = r.l - g - w; y = r.t + r.h / 2 - h / 2; }
    else if (pick === 'cap-below-r') { x = r.l + r.w - w; y = r.t + r.h + 26 * U; }
    else if (pick === 'cap-above') { x = r.l; y = r.t - h - 26 * U; }
    else { x = r.l; y = r.t + r.h + 26 * U; }
    const t = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    if (capT[i] !== t) { capT[i] = t; cap.style.transform = t; }
  };

  const frame = (time) => {
    raf = visible ? requestAnimationFrame(frame) : 0;
    const dt = clamp((time - (last || time)) / 1000, 1 / 240, 1 / 20);
    last = time;
    const cr = collage.getBoundingClientRect();
    const vh = innerHeight, W = cr.width, U = W / 1440;
    const key = `${cr.top.toFixed(1)}|${W}|${vh}`;
    if (key === lastKey && time > dirtyUntil) return;
    lastKey = key;

    const rects = slots.map(({ card }) => {
      const r = card.getBoundingClientRect();
      return { l: r.left - cr.left, t: r.top - cr.top, w: r.width, h: r.height };
    });

    // --- carte au centre : la plus proche du milieu, avec un peu d'hystérésis pour ne pas clignoter
    const mid = vh / 2;
    let best = null, bestD = vh * 0.6;          // zone large : un projet passe le relais au suivant, sans trou
    rects.forEach((r, i) => {
      const dd = Math.abs(cr.top + r.t + r.h / 2 - mid);
      if (dd < bestD) { bestD = dd; best = i; }
    });
    if (best !== null && focus !== null && best !== focus) {
      const r = rects[focus];
      const cur = Math.abs(cr.top + r.t + r.h / 2 - mid);
      if (cur - bestD < 90 && cur < vh * 0.6) best = focus;   // relais net : le nom ne change que quand le projet suivant est clairement au centre
    }
    // la légende suit sa carte ; celle qui s'efface reste accrochée à la sienne pendant son fondu
    caps.forEach((cap, i) => { if (cap && (i === focus || cap.classList.contains('is-on') || capPick[i])) positionCaption(i, rects, U); });
    if (best !== focus) {
      if (focus !== null) slots[focus].slot.classList.remove('is-focus');   // le nom, lui, reste affiché une fois apparu
      focus = best;
      if (focus !== null) { placeCaption(focus, rects, W, U); slots[focus].slot.classList.add('is-focus'); caps[focus]?.classList.add('is-on'); }
      collage.classList.toggle('has-focus', focus !== null);
    }
  };

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) { last = 0; raf = requestAnimationFrame(frame); }
  }, { rootMargin: '30% 0px' });
  io.observe(collage);

  return () => {
    io.disconnect();
    removeEventListener('pointermove', onMove);
    cancelAnimationFrame(raf);
    caps.forEach((cap, i) => { if (cap) { cap.classList.remove('is-on'); cap.removeAttribute('style'); slots[i].slot.appendChild(cap); } });
    capLayer.remove();
    slots.forEach(({ slot }) => slot.classList.remove('is-focus'));
    collage.classList.remove('has-focus');
  };
}

// --- 3. L'ouverture : la photo de la carte devient la couverture de la page projet ---
let opening = false;
addEventListener('click', (e) => {
  const a = e.target.closest?.('.op-collage a.op-card');
  if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (reduce() || !document.startViewTransition) return;
  const media = a.querySelector('.op-card-media');
  if (!media) return;
  media.style.viewTransitionName = 'bo-cover';
  a.closest('[data-slot]')?.classList.add('is-opening');
  opening = true;
  // le routeur d'Astro prend ensuite le clic en charge et lance la transition
}, true);

document.addEventListener('astro:before-swap', (e) => {
  if (!opening) return;
  opening = false;
  const cover = e.newDocument.querySelector('.cs-cover');
  if (cover) cover.style.viewTransitionName = 'bo-cover';
  e.viewTransition?.finished.finally(() => {
    const c = document.querySelector('.cs-cover');
    if (c) c.style.viewTransitionName = '';
  });
});
