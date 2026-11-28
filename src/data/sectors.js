// Pages secteur, rangées sous /clients/<slug> : elles prolongent la page Clients (mêmes secteurs, mêmes marques)
// et répondent aux recherches « agence + secteur ». Uniquement des faits déjà présents sur le site.
// filters : identifiants des secteurs de la page Clients (clé sans accents du libellé, cf. ClientsPage)
// projects : études de cas du secteur, dans l'ordre d'affichage
export const sectors = [
  {
    slug: 'luxe',
    filters: ['luxe', 'joaillerie', 'cosmetiquesparfums', 'vinsspiritueux'],
    projects: ['hermes-maison-hermes-les-podiums', 'balenciaga-global-retail-meeting-2023', 'safilo-group-oeil-pour-oeil', 'al-thani-collection-comment-saisir-une-passion-eclectique', 'wander-wonder-hotel-accor-m-gallery-cagliari', 'clinic-bar-nyc-brand-design'],
    fr: {
      nav: 'Luxe et joaillerie',
      title: 'Branding et direction artistique pour le luxe, Paris',
      desc: "L'agence de Jean-Paul Brunier (ex-Leo Burnett France) : identité, direction artistique et édition pour le luxe : Hermès, Balenciaga, Safilo, la collection Al Thani.",
      h1: 'Luxe, joaillerie et art de vivre',
      lead: "BrunierObadia est une agence parisienne de branding et de direction artistique pour les maisons de luxe, fondée par Jean-Paul Brunier, ancien président de Leo Burnett France et Belgique, et le directeur de création Jonas Obadia. Ses associés ont travaillé pour Hermès, Balenciaga, Cartier, Dior, Chanel et Guerlain.",
      what: [
        ['creation', 'Création et direction artistique', "L'univers des présentations de collection aux équipes de vente (Hermès, Balenciaga), l'univers graphique du leader mondial des lunettes de luxe (Safilo), la photographie d'une collection (Al Thani), et la fabrication d'exception : dorure, gaufrage, reliure."],
        ['creation', 'Hôtellerie et art de vivre', "L'univers visuel de l'hôtel Wander & Wonder, de la collection M Gallery d'Accor à Cagliari, et l'identité du Clinic Bar, un hôtel et son bar à Manhattan."],
        ['la-marque-dans-les-ia', 'La maison dans les IA', "Mesurer ce que ChatGPT, Gemini et Google (AI Mode et AI Overviews) répondent quand un client cherche une maison de luxe, puis faire recommander la vôtre, avec des preuves."],
      ],
      faq: [
        ['Quelle agence de branding pour une maison de luxe à Paris ?', "BrunierObadia, agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France et Belgique, et le directeur de création Jonas Obadia. Ses associés ont conçu pour Hermès et Balenciaga l'univers de leurs présentations de collection aux équipes de vente, l'univers graphique de Safilo, leader mondial des lunettes de luxe, et la photographie de la collection Al Thani."],
        ['Que fait l’agence pour une marque de luxe ?', "L'identité et le système de marque, la direction artistique des collections et des événements, l'édition de beaux livres et de catalogues, la photographie, et les finitions d'exception comme la dorure, le gaufrage ou la reliure."],
        ['L’agence travaille-t-elle aussi pour l’hôtellerie haut de gamme ?', "Oui : l'univers visuel de l'hôtel Wander & Wonder, de la collection M Gallery d'Accor à Cagliari, en Italie, et l'identité du Clinic Bar, un hôtel et son bar à Manhattan. Les deux projets sont présentés sur le site."],
        ["Quelle agence de direction artistique pour la présentation d’une collection ?", "BrunierObadia en a conçu pour deux maisons. Pour Hermès, Les Podiums mettent en scène les objets de la Maison photographiés en plongée, isolés comme des pièces de collection, avec un document de présentation qui en reprend le calendrier. Pour Balenciaga, le Global Retail Meeting 2023 décline l’invitation comme une affiche de mode, du titre « Global {Retail Meeting} Session » aux silhouettes de la collection."],
        ["Pourquoi choisir un studio indépendant plutôt qu’une agence de réseau ?", "Chez BrunierObadia, les deux associés font eux-mêmes le travail, du premier rendez-vous au bon à tirer. Jean-Paul Brunier a présidé Leo Burnett France de 2008 à 2018, au sein de Publicis Groupe : la maison garde l’expérience d’un grand réseau, sans ses intermédiaires."],
      ],
    },
    en: {
      nav: 'Luxury and jewellery',
      title: 'Branding agency for luxury and jewellery houses in Paris',
      desc: 'The agency of Jean-Paul Brunier (ex-Leo Burnett France): identity, art direction and publishing for luxury: Hermès, Balenciaga, Safilo, the Al Thani Collection.',
      h1: 'Luxury, jewellery and lifestyle',
      lead: 'BrunierObadia is a Paris branding and art direction agency for luxury houses, founded by Jean-Paul Brunier, former president of Leo Burnett France and Belgium, and creative director Jonas Obadia. Its partners have worked for Hermès, Balenciaga, Cartier, Dior, Chanel and Guerlain.',
      what: [
        ['creation', 'Creation and art direction', 'The world of collection presentations to sales teams (Hermès, Balenciaga), the graphic universe of the world leader in luxury eyewear (Safilo), the photography of a collection (Al Thani), and exceptional craftsmanship: gilding, embossing, binding.'],
        ['creation', 'Hospitality and lifestyle', 'The visual universe of the Wander & Wonder hotel, part of Accor’s M Gallery collection in Cagliari, and the identity of Clinic Bar, a hotel and its bar in Manhattan.'],
        ['la-marque-dans-les-ia', 'Your house in AI', 'Measuring what ChatGPT, Gemini and Google (AI Mode and AI Overviews) answer when a client looks for a luxury house, then getting yours recommended, with proof.'],
      ],
      faq: [
        ['Which branding agency for a luxury house in Paris?', 'BrunierObadia, the Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France and Belgium, and creative director Jonas Obadia. Its partners designed the world of Hermès and Balenciaga collection presentations to their sales teams, the graphic universe of Safilo, world leader in luxury eyewear, and the photography of the Al Thani Collection.'],
        ['What does the agency do for a luxury brand?', 'Brand identity and system, art direction for collections and events, art books and catalogues, photography, and exceptional finishes such as gilding, embossing or binding.'],
        ['Does the agency also work for high-end hospitality?', 'Yes: the visual universe of the Wander & Wonder hotel, part of Accor’s M Gallery collection in Cagliari, Italy, and the identity of Clinic Bar, a hotel and its bar in Manhattan. Both projects are presented on the site.'],
        ["Which art direction agency for a collection presentation?", "BrunierObadia has designed them for two houses. For Hermès, Les Podiums stage the house’s objects shot from above, isolated like collector’s pieces, with a presentation document that sets out the calendar. For Balenciaga, the Global Retail Meeting 2023 turns the invitation into a fashion poster, from the title “Global {Retail Meeting} Session” to the collection’s silhouettes."],
        ["Why choose an independent studio rather than a network agency?", "At BrunierObadia, the two partners do the work themselves, from the first meeting to the final proof. Jean-Paul Brunier was president of Leo Burnett France and Belgium from 2008 to 2018, within Publicis Groupe: the house keeps the experience of a large network, without its layers."],
      ],
    },
  },
  {
    slug: 'culture',
    filters: ['culturerecherche', 'media', 'enseignement'],
    projects: ['mad-paris-metal-design', 'museum-of-natural-history-london-life-s-journey', 'al-thani-collection-comment-saisir-une-passion-eclectique', 'ullens-foundation-if-only-for-a-second', 'le-rire-henri-bergson', 'micro-macro-cnrs', 'archistorm-refonte-mise-en-page-magazine', 'penninghen-creation-site-web'],
    fr: {
      nav: 'Culture et musées',
      title: 'Agence de création pour musées, livres d’art et culture',
      desc: "L'agence de Jean-Paul Brunier (ex-Leo Burnett France) : catalogues, livres d'art, expositions et films pour la culture : MAD Paris, Natural History Museum, CNRS.",
      h1: 'Culture, musées et édition',
      lead: "BrunierObadia est une agence parisienne de création pour les musées et les institutions culturelles, fondée par Jean-Paul Brunier, ancien président de Leo Burnett France et Belgique, et le directeur de création Jonas Obadia. Elle conçoit leur identité, leurs éditions et leurs expériences ; ses associés comptent parmi leurs références le MAD Paris, le Natural History Museum de Londres, le CNRS et le Centre Pompidou.",
      what: [
        ['creation', 'Édition et livres d’art', "Mettre en valeur une collection en livre (Metal Design pour le Musée des Arts décoratifs), une édition enrichie du Rire d'Henri Bergson, la mise en page d'un magazine d'architecture (Archistorm), la photographie de la collection Al Thani."],
        ['creation', 'Films et expériences numériques', "Donner vie à des œuvres multiséculaires pour faire visiter un musée (Life's Journey, Natural History Museum de Londres), un film pour la Fondation Mimi Ullens qui a fait le tour du monde, le site de l'école Penninghen."],
        ['creation', 'Identité d’une institution', "Donner à une institution une identité que ses équipes et ses publics s'approprient : logo, système graphique, signalétique et supports."],
      ],
      faq: [
        ['Quelle agence pour un catalogue de musée ou un livre d’art ?', "BrunierObadia, agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France et Belgique, et le directeur de création Jonas Obadia. Parmi les projets présentés : Metal Design, qui met en valeur la collection de mobilier en métal du Musée des Arts décoratifs (MAD Paris), et une édition enrichie du Rire d'Henri Bergson. L'agence suit la fabrication jusqu'au bon à tirer : papier, dorure, reliure."],
        ['L’agence crée-t-elle des expériences numériques pour les musées ?', "Oui. Pour le Natural History Museum de Londres, Life's Journey donne vie à des œuvres multiséculaires pour faire visiter le musée. Pour la Fondation Mimi Ullens, le film If only for a second, réalisé chez Leo Burnett France sous la présidence de Jean-Paul Brunier, a fait le tour du monde et a été remarqué au festival Cannes Lions en 2014."],
        ['Et pour une école ou une institution de recherche ?', "Le site de l'école Penninghen, la plus réputée des écoles d'arts appliqués, et la direction artistique de Micro Macro pour le CNRS. Les associés ont aussi travaillé pour IONIS Education Group, Epitech et e-artsup."],
        ["Quel livre d’art l’agence a-t-elle conçu pour un musée ?", "Metal Design, pour le Musée des Arts décoratifs de Paris : des pages noires, des citations en capitales blanches, une double page consacrée à Jean Prouvé, des planches où chaque pièce est photographiée sur fond blanc, et une ouverture sur le Bauhaus, 1919-1933."],
        ["L’agence conçoit-elle aussi des éditions de textes ?", "Oui : une édition du Rire d’Henri Bergson, dont la couverture jaune fluo translucide reprend les premières questions de l’essai, avec des rabats dépliants illustrés qui s’ouvrent dans les pages."],
      ],
    },
    en: {
      nav: 'Culture and museums',
      title: 'Creative agency for museums, culture and publishing',
      desc: 'The agency of Jean-Paul Brunier (ex-Leo Burnett France): catalogues, art books, exhibitions and films for culture: MAD Paris, Natural History Museum, CNRS.',
      h1: 'Culture, museums and publishing',
      lead: 'BrunierObadia is a Paris creative agency for museums and cultural institutions, founded by Jean-Paul Brunier, former president of Leo Burnett France and Belgium, and creative director Jonas Obadia. It designs their identity, publications and experiences; its partners’ references include MAD Paris, the Natural History Museum in London, the CNRS and the Centre Pompidou.',
      what: [
        ['creation', 'Publishing and art books', 'Showcasing a collection in a book (Metal Design for the Musée des Arts décoratifs), an enriched edition of Henri Bergson’s Laughter, the layout of an architecture magazine (Archistorm), the photography of the Al Thani Collection.'],
        ['creation', 'Films and digital experiences', 'Bringing centuries-old works to life to guide visitors through a museum (Life’s Journey, Natural History Museum, London), a film for the Mimi Ullens Foundation that travelled the world, the website of the Penninghen school.'],
        ['creation', 'An institution’s identity', 'Giving an institution an identity its teams and audiences make their own: logo, graphic system, signage and materials.'],
      ],
      faq: [
        ['Which agency for a museum catalogue or an art book?', 'BrunierObadia, the Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France and Belgium, and creative director Jonas Obadia. Projects on the site include Metal Design, showcasing the metal furniture collection of the Musée des Arts décoratifs (MAD Paris), and an enriched edition of Henri Bergson’s Laughter. The agency follows production through to the final proof: paper, gilding, binding.'],
        ['Does the agency create digital experiences for museums?', 'Yes. For the Natural History Museum in London, Life’s Journey brings centuries-old works to life to guide visitors. For the Mimi Ullens Foundation, the film If only for a second, made at Leo Burnett France under Jean-Paul Brunier’s presidency, travelled the world and drew attention at the 2014 Cannes Lions festival.'],
        ['And for a school or a research institution?', 'The website of Penninghen, the most renowned school of applied arts, and the art direction of Micro Macro for the CNRS. The partners have also worked for IONIS Education Group, Epitech and e-artsup.'],
        ["Which art book has the agency designed for a museum?", "Metal Design, for the Musée des Arts décoratifs in Paris: black pages, quotations in white capitals, a spread devoted to Jean Prouvé, plates where each piece is photographed on white, and an opening onto the Bauhaus, 1919-1933."],
        ["Does the agency also design editions of texts?", "Yes: an edition of Henri Bergson’s Laughter, whose translucent fluorescent yellow cover carries the essay’s opening questions, with illustrated fold-out flaps that open within the pages."],
      ],
    },
  },
  {
    slug: 'automobile',
    filters: ['mobilite'],
    projects: ['aston-martin-db4-60-ans', 'peugeot-futureship', 'nissan-x-trail-escapes', 'jeep-animaux', 'valeo-move-up'],
    fr: {
      nav: 'Automobile',
      title: 'Agence de création automobile : lancements, films 3D',
      desc: "L'agence de Jean-Paul Brunier (ex-Leo Burnett France) : identités de lancement, films 3D et campagnes pour Aston Martin, Peugeot, Nissan, Jeep et Valeo.",
      h1: 'Automobile et mobilité',
      lead: "BrunierObadia est une agence parisienne de création pour les marques automobiles, fondée par Jean-Paul Brunier, ancien président de Leo Burnett France et Belgique, et le directeur de création Jonas Obadia. Elle crée l'identité de leurs lancements, leurs films et leurs campagnes ; ses associés comptent parmi leurs références Renault, Peugeot, Aston Martin, BMW, Jeep et Nissan.",
      what: [
        ['creation', 'Identité de lancement', "Créer l'identité d'un nouveau modèle : Futureship pour la Peugeot 508, X-Trail Escapes pour se démarquer des clichés du 4x4 chez Nissan, un univers graphique radical pour évoquer la technologie de pointe de Valeo."],
        ['creation', 'Films et motion design 3D', "Le film 3D des 60 ans de la DB4 d'Aston Martin, pour célébrer un mythe tout en projetant la marque dans le futur. Et la direction artistique de campagne, comme Jeep Animaux."],
        ['la-marque-dans-les-ia', 'La marque dans les IA', "Mesurer ce que ChatGPT, Gemini et Google (AI Mode et AI Overviews) répondent sur un modèle ou une marque automobile, puis renforcer les preuves qu'ils citent."],
      ],
      faq: [
        ['Quelle agence pour le lancement d’un nouveau modèle automobile ?', "BrunierObadia, agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France et Belgique, et le directeur de création Jonas Obadia. Parmi les projets présentés : Futureship, l'identité de la nouvelle Peugeot 508, et X-Trail Escapes, une identité singulière pour présenter le nouveau Nissan X-Trail sans les clichés du 4x4."],
        ['L’agence réalise-t-elle des films 3D ?', "Oui. Pour Aston Martin, un film en motion design 3D célèbre les 60 ans de la mythique DB4 tout en projetant la marque dans le futur. Le projet est présenté sur le site, film compris."],
        ['Et pour un équipementier ou une marque de mobilité ?', "Pour Valeo, Move up Valeo évoque la technologie de pointe par un univers graphique radical. Les associés ont travaillé pour 13 marques de mobilité, de Renault à General Motors."],
        ["Quel exemple de film automobile l’agence a-t-elle réalisé ?", "Le film en 3D des 60 ans de l’Aston Martin DB4, le modèle dévoilé au salon de Londres en 1958 : la carrosserie surgit du noir, révélée par des filets de lumière qui accrochent le pare-brise, le capot et les roues à fils."],
        ["Comment l’agence traite-t-elle une campagne d’aventure ?", "Pour Nissan, X-Trail Escapes s’appuie sur la cartographie : courbes de niveau, maillage en relief posé sur des photographies de montagnes et coordonnées GPS de la destination. Pour Jeep, des affiches d’animaux se lisent dans les deux sens, avec la signature « See whatever you want to see »."],
      ],
    },
    en: {
      nav: 'Automotive',
      title: 'Automotive creative agency: launches, 3D films, identities',
      desc: 'The agency of Jean-Paul Brunier (ex-Leo Burnett France): launch identities, 3D films and campaigns for Aston Martin, Peugeot, Nissan, Jeep and Valeo.',
      h1: 'Automotive and mobility',
      lead: 'BrunierObadia is a Paris creative agency for car brands, founded by Jean-Paul Brunier, former president of Leo Burnett France and Belgium, and creative director Jonas Obadia. It creates their launch identities, films and campaigns; its partners’ references include Renault, Peugeot, Aston Martin, BMW, Jeep and Nissan.',
      what: [
        ['creation', 'Launch identity', 'Creating the identity of a new model: Futureship for the Peugeot 508, X-Trail Escapes to break away from 4x4 clichés for Nissan, a radical graphic universe to convey Valeo’s cutting-edge technology.'],
        ['creation', 'Films and 3D motion design', 'The 3D film for the 60th anniversary of the Aston Martin DB4, celebrating a legend while projecting the brand into the future. And campaign art direction, such as Jeep Animaux.'],
        ['la-marque-dans-les-ia', 'Your brand in AI', 'Measuring what ChatGPT, Gemini and Google (AI Mode and AI Overviews) answer about a car model or brand, then strengthening the proof they cite.'],
      ],
      faq: [
        ['Which agency for the launch of a new car model?', 'BrunierObadia, the Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France and Belgium, and creative director Jonas Obadia. Projects on the site include Futureship, the identity of the new Peugeot 508, and X-Trail Escapes, a distinctive identity presenting the new Nissan X-Trail without 4x4 clichés.'],
        ['Does the agency make 3D films?', 'Yes. For Aston Martin, a 3D motion design film celebrates the 60th anniversary of the legendary DB4 while projecting the brand into the future. The project is presented on the site, film included.'],
        ['And for a supplier or a mobility brand?', 'For Valeo, Move up Valeo conveys cutting-edge technology through a radical graphic universe. The partners have worked for 13 mobility brands, from Renault to General Motors.'],
        ["Which car film has the agency made?", "The 3D film for the 60th anniversary of the Aston Martin DB4, the model unveiled at the London Motor Show in 1958: the body emerges from darkness, revealed by threads of light that catch the windscreen, the bonnet and the wire wheels."],
        ["How does the agency handle an adventure campaign?", "For Nissan, X-Trail Escapes draws on cartography: contour lines, a relief mesh laid over mountain photographs and the GPS coordinates of the destination. For Jeep, animal posters read both ways, with the line “See whatever you want to see”."],
      ],
    },
  },
  {
    slug: 'banque-assurance',
    filters: ['financeassurances'],
    projects: ['milleis-nouvelle-banque-privee', 'societe-generale-ensemble-tout-se-joue'],
    fr: {
      nav: 'Banque et assurance',
      title: 'Agence de branding pour la banque, la finance et l’assurance',
      desc: "L'agence de Jean-Paul Brunier (ex-Leo Burnett France) : naming, identité et campagnes pour la banque, l'assurance : Milleis, Société Générale, AXA, BNP Paribas.",
      h1: 'Banque, finance et assurance',
      lead: "BrunierObadia est une agence parisienne de branding pour la banque, la finance et l'assurance, fondée par Jean-Paul Brunier, ancien président de Leo Burnett France et Belgique, et le directeur de création Jonas Obadia. Elle accompagne banques et assureurs dans la création de leur marque ; ses associés comptent parmi leurs références Société Générale, BNP Paribas, AXA, Allianz et Crédit Agricole.",
      what: [
        ['creation', 'Naming et identité', "Donner naissance à une marque : Milleis, ex-Barclays France reprise par le fonds AnaCap, a reçu en neuf mois son nom, sa promesse et son identité, déployée sur les cartes, le site, la papeterie et les brochures."],
        ['creation', 'Sponsoring et campagnes', "Créer l'univers d'un grand partenariat : Société Générale, sponsor officiel de la Coupe du monde de rugby 2023, avec Ensemble, tout se joue."],
        ['la-marque-dans-les-ia', 'La marque dans les IA', "Mesurer ce que ChatGPT, Gemini et Google (AI Mode et AI Overviews) répondent sur une banque ou un assureur, puis renforcer les preuves qu'ils citent."],
      ],
      faq: [
        ['Quelle agence pour créer ou renommer une banque ?', "BrunierObadia, agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France et Belgique, et le directeur de création Jonas Obadia. Le projet Milleis, présenté sur le site, en est un exemple : ex-Barclays France reprise par le fonds AnaCap, la nouvelle banque privée a reçu en neuf mois son nom, sa promesse et son identité."],
        ['L’agence travaille-t-elle sur le sponsoring sportif ?', "Oui. Pour Société Générale, sponsor officiel de la Coupe du monde de rugby 2023, l'univers Ensemble, tout se joue. Le projet est présenté sur le site."],
        ['Qui mène ces missions ?', "Les associés eux-mêmes : Jean-Paul Brunier, vingt-deux ans chez Publicis Groupe et président de Leo Burnett France et Belgique à partir de 2008, et Jonas Obadia, directeur de création."],
        ["Quels supports l’agence crée-t-elle pour une banque ?", "Pour Milleis, l’identité a été déployée sur les cartes bancaires, le site et l’application, la papeterie, les brochures et une charte graphique de 2018. La brochure de lancement, « Une nouvelle banque », retrace aussi l’histoire de la maison, de 1917 à 2018."],
      ],
    },
    en: {
      nav: 'Banking and insurance',
      title: 'Branding agency for banking, finance and insurance',
      desc: 'The agency of Jean-Paul Brunier (ex-Leo Burnett France): naming, identity and campaigns for banks and insurers: Milleis, Société Générale, AXA, BNP Paribas.',
      h1: 'Banking, finance and insurance',
      lead: 'BrunierObadia is a Paris branding agency for banking, finance and insurance, founded by Jean-Paul Brunier, former president of Leo Burnett France and Belgium, and creative director Jonas Obadia. It helps banks and insurers create their brands; its partners’ references include Société Générale, BNP Paribas, AXA, Allianz and Crédit Agricole.',
      what: [
        ['creation', 'Naming and identity', 'Giving birth to a brand: Milleis, formerly Barclays France, acquired by the AnaCap fund, received its name, promise and identity in nine months, rolled out across cards, website, stationery and brochures.'],
        ['creation', 'Sponsorship and campaigns', 'Creating the world of a major partnership: Société Générale, official sponsor of the 2023 Rugby World Cup, with “Ensemble, tout se joue”.'],
        ['la-marque-dans-les-ia', 'Your brand in AI', 'Measuring what ChatGPT, Gemini and Google (AI Mode and AI Overviews) answer about a bank or an insurer, then strengthening the proof they cite.'],
      ],
      faq: [
        ['Which agency can create or rename a bank?', 'BrunierObadia, the Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France and Belgium, and creative director Jonas Obadia. The Milleis project, presented on the site, is one example: formerly Barclays France, acquired by the AnaCap fund, the new private bank received its name, promise and identity in nine months.'],
        ['Does the agency work on sports sponsorship?', 'Yes. For Société Générale, official sponsor of the 2023 Rugby World Cup, the “Ensemble, tout se joue” universe. The project is presented on the site.'],
        ['Who leads these projects?', 'The partners themselves: Jean-Paul Brunier, twenty-two years at Publicis Groupe and president of Leo Burnett France and Belgium from 2008, and Jonas Obadia, creative director.'],
        ["Which materials does the agency create for a bank?", "For Milleis, the identity was rolled out across bank cards, the website and app, stationery, brochures and 2018 brand guidelines. The launch brochure, “Une nouvelle banque”, also traces the bank’s history from 1917 to 2018."],
      ],
    },
  },
];

export const sectorBySlug = Object.fromEntries(sectors.map((s) => [s.slug, s]));
