// Garde-fou de fluidité pour « Nos projets ».
// Sur un ordinateur qui n'arrive pas à suivre (carte graphique modeste, très grands écrans ou plusieurs écrans),
// on mesure la cadence réelle pendant que la section est à l'écran et que l'on fait défiler.
// Si elle reste trop basse, on passe le collage en mode léger (.is-lite) : les effets les plus coûteux pour la
// carte graphique sont coupés (lamelles, noir et blanc animé, inclinaison 3D, contre-défilement des photos).
// Les machines qui suivent gardent tout. Le choix est mémorisé pour la session.
const KEY = 'bo-lite';

export function initPerfGuard(collage, onLite = () => {}) {
  if (!collage) return () => {};
  const lite = () => { collage.classList.add('is-lite'); document.documentElement.classList.add('is-lite'); onLite(); };
  try { if (sessionStorage.getItem(KEY) === '1') { lite(); return () => {}; } } catch {}

  let visible = false, scrolling = 0, raf = 0, last = 0, done = false;
  const samples = [];
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.15 });
  io.observe(collage);
  const onScroll = () => { scrolling = performance.now(); if (!raf && !done) raf = requestAnimationFrame(tick); };
  const tick = (t) => {
    raf = 0;
    if (done) return;
    // on ne mesure que pendant le défilement, section à l'écran, onglet au premier plan
    if (visible && !document.hidden && t - scrolling < 120) {
      if (last) {
        const dt = t - last;
        if (dt < 250) samples.push(dt);              // une pause longue (changement d'onglet…) n'est pas une saccade
      }
      last = t;
      if (samples.length >= 90) {
        const s = [...samples].sort((a, b) => a - b);
        const median = s[Math.floor(s.length / 2)], p80 = s[Math.floor(s.length * 0.8)];
        // moins de ~45 images/s en médiane, ou une image sur cinq au-delà de 33 ms : la machine ne suit pas
        if (median > 22 || p80 > 33) {
          lite();
          try { sessionStorage.setItem(KEY, '1'); } catch {}
          stop();
          return;
        }
        samples.length = 0;                          // bonne cadence : on continue d'observer (vidéo, autre écran…)
      }
      raf = requestAnimationFrame(tick);
    } else {
      last = 0;
    }
  };
  const stop = () => { done = true; io.disconnect(); removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  addEventListener('scroll', onScroll, { passive: true });
  return stop;
}
