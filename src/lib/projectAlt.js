// Texte alternatif d'une vignette de projet (accueil, secteurs, offres, studios, liste des projets) :
// la description de l'image de couverture (projectAlts.js), puis le client et le projet.
import { projectAlts } from '../data/projectAlts.js';

export function coverAlt(p, lang, name) {
  const d = projectAlts[p.slug]?.[lang === 'en' ? 'en' : 'fr']?.[0];
  const base = `${p.client} – ${name}`;
  return d ? `${d} – ${base}` : base;
}
