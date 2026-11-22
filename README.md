# Site BrunierObadia

Site de l'agence BrunierObadia (www.brunierobadia.com), en français et en anglais. Astro, sortie statique, hébergé chez OVH (Apache + PHP pour le formulaire de contact). Les préversions passent par Vercel.

Règle de contenu : rien d'inventé. Les textes viennent de la base du studio, de ce que montrent les visuels publiés, ou de sources publiques citées.

## Commandes

| Commande | Rôle |
|---|---|
| `npm install` | installe les dépendances |
| `npm run dev` | aperçu local (http://localhost:4321) |
| `npm run build` | génère `llms.txt`, construit le site dans `dist/`, retire les originaux inutiles |
| `npm run preview` | sert `dist/` en local |
| `npm run deploy:ovh` | envoie le site sur OVH dans un dossier séparé (`site-2026/`), sans toucher à l'ancien site |
| `npm run check:ovh [hôte]` | vérifie le site en ligne (pages, redirections, 404, 410, PHP) |
| `npm run indexnow` | prévient Bing et les moteurs compatibles après une mise en ligne |

Procédure de mise en ligne complète : `04_Site_Web/MISE-EN-LIGNE-OVH.md`.

## Où sont les contenus

| Fichier | Contenu |
|---|---|
| `src/data/site.js` | identité légale, offres, textes communs |
| `src/data/projects.js` | les 27 projets (images, client, discipline) |
| `src/data/projectStories.js` | récit de chaque projet |
| `src/data/projectDetails.js` | compléments tirés des visuels, livrables, dates des vidéos |
| `src/data/projectAlts.js` | texte alternatif de chaque image de projet |
| `src/data/sectors.js` | pages secteurs (luxe, culture, automobile, banque) et leurs FAQ |
| `src/data/offerDetails.js`, `src/data/offerFaq.js` | pages d'offres et leurs FAQ |
| `src/data/jeanPaul.js` | page de Jean-Paul Brunier et sa revue de presse |
| `src/data/clientLogos.json`, `logoNorm.json`, `logoTune.json` | logos clients et réglage de leur taille |

## Structure

- `src/layouts/Base.astro` : en-tête commun (titre, description, canonical, hreflang, Open Graph, données structurées de l'agence et de ses fondateurs), en-tête et pied de page.
- `src/components/` : une page par composant (accueil, offres, secteurs, fiche projet, Studios, Jean-Paul, contact, clients).
- `src/pages/` : les routes, en français à la racine et en anglais sous `en/`.
- `src/scripts/` : animations (sphères, transitions, défilement).
- `src/lib/` : adresses localisées, taille des logos, textes alternatifs des vignettes.
- `public/` : images, polices, `.htaccess` (redirections OVH), `robots.txt`, `contact.php`.
- `scripts/` : génération de `llms.txt`, normalisation des logos, mise en ligne et vérification OVH, IndexNow.
- `tools/` : outils ponctuels (assemblage des logos clients, génération de la police BO Grotesk à partir de Work Sans, licence OFL).

Les fichiers retirés lors du nettoyage du 23/11/2026 sont dans `90_Archives/2026-11-23_nettoyage-site/`.
