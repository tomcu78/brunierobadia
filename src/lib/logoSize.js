// Taille d'affichage d'un logo pour un poids visuel égal (voir scripts/normalize-logos.mjs).
// Un logo large et fin (un nom écrit) doit être plus bas qu'un logo carré et plein (un emblème) pour paraître
// aussi gros : on égalise une « surface perçue » = largeur × hauteur × densité d'encre atténuée.
import norm from '../data/logoNorm.json';
// réglage manuel, logo par logo, après contrôle à l'œil (1 = taille calculée ; 1.2 = 20 % plus grand)
import tune from '../data/logoTune.json';

// base : hauteur (en unités du site) d'un logo carré de densité moyenne
export function logoSize(src, base = 30) {
  const n = norm[src];
  if (!n) return null;
  const ratio = n.w / n.h;
  const dens = Math.min(0.85, Math.max(0.12, n.cov));
  const perceived = ratio * Math.pow(dens / 0.45, 0.35);  // surface perçue à hauteur 1 (densité atténuée)
  let h = (base * 1.18) / Math.pow(perceived, 0.42);      // exposant < 0,5 : les emblèmes compacts sont un peu agrandis
  h = Math.min(h, base * 1.6);                           // un emblème carré ne devient pas énorme
  h = Math.max(h, base * 0.36);                           // un nom très long reste lisible
  if (h * ratio > base * 5.2) h = (base * 5.2) / ratio;   // largeur maximale
  h *= tune[src] || 1;
  return { src: n.src, w: n.w, h: n.h, size: +h.toFixed(1) };
}
