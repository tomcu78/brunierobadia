// Pages secteur, rangées sous /clients/<slug> : elles prolongent la page Clients (mêmes secteurs, mêmes marques)
// et répondent aux recherches « agence + secteur ». Uniquement des faits déjà présents sur le site.
// filters : identifiants des secteurs de la page Clients (clé sans accents du libellé, cf. ClientsPage)
// projects : études de cas du secteur, dans l'ordre d'affichage
export const sectors = [
  {
    slug: 'luxe',
    filters: ['luxe', 'joaillerie', 'cosmetiquesparfums', 'vinsspiritueux'],
    projects: ['hermes-maison-hermes-les-podiums', 'balenciaga-global-retail-meeting-2023', 'safilo-group-oeil-pour-oeil', 'al-thani-collection-comment-saisir-une-passion-eclectique', 'wander-wonder-hotel-accor-m-gallery-cagliari', 'clinic-bar-clinic-bar-nyc-brand-design'],
    fr: {
      nav: 'Luxe et joaillerie',
      title: 'Agence de branding pour le luxe et la joaillerie à Paris',
      desc: "Identité, direction artistique et édition pour les maisons de luxe : Hermès, Balenciaga, Safilo, la collection Al Thani. Fondée par l'ex-président de Leo Burnett France.",
      h1: 'Luxe, joaillerie et art de vivre',
      lead: "BrunierObadia est une agence parisienne de branding et de direction artistique pour les maisons de luxe, fondée par Jean-Paul Brunier, ancien président de Leo Burnett France, et le directeur de création Jonas Obadia. Ses associés ont travaillé pour Hermès, Balenciaga, Cartier, Dior, Chanel et Guerlain.",
      what: [
        ['creation', 'Création et direction artistique', "L'univers des présentations de collection aux équipes de vente (Hermès, Balenciaga), l'univers graphique du leader mondial des lunettes de luxe (Safilo), la photographie d'une collection (Al Thani), et la fabrication d'exception : dorure, gaufrage, reliure."],
        ['creation', 'Hôtellerie et art de vivre', "L'univers visuel de l'hôtel Wander & Wonder, de la collection M Gallery d'Accor à Cagliari, et l'identité du Clinic Bar, un hôtel et son bar à Manhattan."],
        ['brand-transformation', 'Brand transformation', "Repositionner une maison, écrire sa plateforme et son récit, puis la faire porter par les équipes, du comité de direction aux boutiques."],
      ],
      faq: [
        ['Quelle agence de branding pour une maison de luxe à Paris ?', "BrunierObadia, agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France, et le directeur de création Jonas Obadia. Ses associés ont conçu pour Hermès et Balenciaga l'univers de leurs présentations de collection aux équipes de vente, l'univers graphique de Safilo, leader mondial des lunettes de luxe, et la photographie de la collection Al Thani."],
        ['Que fait l’agence pour une marque de luxe ?', "L'identité et le système de marque, la direction artistique des collections et des événements, l'édition de beaux livres et de catalogues, la photographie, et les finitions d'exception comme la dorure, le gaufrage ou la reliure. Quand la maison doit se repositionner, la brand transformation prend le relais."],
        ['L’agence travaille-t-elle aussi pour l’hôtellerie haut de gamme ?', "Oui : l'univers visuel de l'hôtel Wander & Wonder, de la collection M Gallery d'Accor à Cagliari, en Italie, et l'identité du Clinic Bar, un hôtel et son bar à Manhattan. Les deux projets sont présentés sur le site."],
      ],
    },
    en: {
      nav: 'Luxury and jewellery',
      title: 'Branding agency for luxury and jewellery houses in Paris',
      desc: 'Identity, art direction and publishing for luxury houses: Hermès, Balenciaga, Safilo, the Al Thani Collection. Founded by the former president of Leo Burnett France.',
      h1: 'Luxury, jewellery and lifestyle',
      lead: 'BrunierObadia is a Paris branding and art direction agency for luxury houses, founded by Jean-Paul Brunier, former president of Leo Burnett France, and creative director Jonas Obadia. Its partners have worked for Hermès, Balenciaga, Cartier, Dior, Chanel and Guerlain.',
      what: [
        ['creation', 'Creation and art direction', 'The world of collection presentations to sales teams (Hermès, Balenciaga), the graphic universe of the world leader in luxury eyewear (Safilo), the photography of a collection (Al Thani), and exceptional craftsmanship: gilding, embossing, binding.'],
        ['creation', 'Hospitality and lifestyle', 'The visual universe of the Wander & Wonder hotel, part of Accor’s M Gallery collection in Cagliari, and the identity of Clinic Bar, a hotel and its bar in Manhattan.'],
        ['brand-transformation', 'Brand transformation', 'Repositioning a house, writing its platform and story, then getting teams to carry it, from the board to the boutiques.'],
      ],
      faq: [
        ['Which branding agency for a luxury house in Paris?', 'BrunierObadia, the Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France, and creative director Jonas Obadia. Its partners designed the world of Hermès and Balenciaga collection presentations to their sales teams, the graphic universe of Safilo, world leader in luxury eyewear, and the photography of the Al Thani Collection.'],
        ['What does the agency do for a luxury brand?', 'Brand identity and system, art direction for collections and events, art books and catalogues, photography, and exceptional finishes such as gilding, embossing or binding. When the house needs repositioning, brand transformation takes over.'],
        ['Does the agency also work for high-end hospitality?', 'Yes: the visual universe of the Wander & Wonder hotel, part of Accor’s M Gallery collection in Cagliari, Italy, and the identity of Clinic Bar, a hotel and its bar in Manhattan. Both projects are presented on the site.'],
      ],
    },
  },
  {
    slug: 'culture',
    filters: ['culturerecherche', 'media', 'enseignement'],
    projects: ['mad-paris-metal-design', 'museum-of-natural-history-london-life-s-journey', 'al-thani-collection-comment-saisir-une-passion-eclectique', 'ullens-foundation-if-only-for-a-second', 'le-rire-henri-bergson', 'micro-macro-cnrs', 'archistorm-refonte-mise-en-page-magazine', 'penninghen-creation-site-web'],
    fr: {
      nav: 'Culture et musées',
      title: 'Agence de création pour musées, institutions culturelles et édition',
      desc: "Catalogues, livres d'art, expositions et films pour les institutions culturelles : MAD Paris, Natural History Museum, CNRS, collection Al Thani. Fondée par l'ex-président de Leo Burnett France.",
      h1: 'Culture, musées et édition',
      lead: "BrunierObadia conçoit l'identité, les éditions et les expériences des institutions culturelles. Agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France, et le directeur de création Jonas Obadia, elle compte parmi les références de ses associés le MAD Paris, le Natural History Museum de Londres, le CNRS et le Centre Pompidou.",
      what: [
        ['creation', 'Édition et livres d’art', "Mettre en valeur une collection en livre (Metal Design pour le Musée des Arts décoratifs), une édition enrichie du Rire d'Henri Bergson, la mise en page d'un magazine d'architecture (Archistorm), la photographie de la collection Al Thani."],
        ['creation', 'Films et expériences numériques', "Donner vie à des œuvres multiséculaires pour faire visiter un musée (Life's Journey, Natural History Museum de Londres), un film pour la Fondation Mimi Ullens qui a fait le tour du monde, le site de l'école Penninghen."],
        ['brand-transformation', 'Identité et récit d’une institution', "Clarifier ce qu'une institution porte, écrire son récit et lui donner une identité que ses équipes et ses publics s'approprient."],
      ],
      faq: [
        ['Quelle agence pour un catalogue de musée ou un livre d’art ?', "BrunierObadia, agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France, et le directeur de création Jonas Obadia. Parmi les projets présentés : Metal Design, qui met en valeur la collection de mobilier en métal du Musée des Arts décoratifs (MAD Paris), et une édition enrichie du Rire d'Henri Bergson. L'agence suit la fabrication jusqu'au bon à tirer : papier, dorure, reliure."],
        ['L’agence crée-t-elle des expériences numériques pour les musées ?', "Oui. Pour le Natural History Museum de Londres, Life's Journey donne vie à des œuvres multiséculaires pour faire visiter le musée. Pour la Fondation Mimi Ullens, le film If only for a second, réalisé chez Leo Burnett France sous la présidence de Jean-Paul Brunier, a fait le tour du monde et a été remarqué au festival Cannes Lions en 2014."],
        ['Et pour une école ou une institution de recherche ?', "Le site de l'école Penninghen, la plus réputée des écoles d'arts appliqués, et la direction artistique de Micro Macro pour le CNRS. Les associés ont aussi travaillé pour IONIS Education Group, Epitech et e-artsup."],
      ],
    },
    en: {
      nav: 'Culture and museums',
      title: 'Creative agency for museums, cultural institutions and publishing',
      desc: 'Catalogues, art books, exhibitions and films for cultural institutions: MAD Paris, Natural History Museum, CNRS, the Al Thani Collection. Founded by the former president of Leo Burnett France.',
      h1: 'Culture, museums and publishing',
      lead: 'BrunierObadia designs the identity, publications and experiences of cultural institutions. A Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France, and creative director Jonas Obadia, its partners’ references include MAD Paris, the Natural History Museum in London, the CNRS and the Centre Pompidou.',
      what: [
        ['creation', 'Publishing and art books', 'Showcasing a collection in a book (Metal Design for the Musée des Arts décoratifs), an enriched edition of Henri Bergson’s Laughter, the layout of an architecture magazine (Archistorm), the photography of the Al Thani Collection.'],
        ['creation', 'Films and digital experiences', 'Bringing centuries-old works to life to guide visitors through a museum (Life’s Journey, Natural History Museum, London), a film for the Mimi Ullens Foundation that travelled the world, the website of the Penninghen school.'],
        ['brand-transformation', 'An institution’s identity and story', 'Clarifying what an institution stands for, writing its story and giving it an identity its teams and audiences make their own.'],
      ],
      faq: [
        ['Which agency for a museum catalogue or an art book?', 'BrunierObadia, the Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France, and creative director Jonas Obadia. Projects on the site include Metal Design, showcasing the metal furniture collection of the Musée des Arts décoratifs (MAD Paris), and an enriched edition of Henri Bergson’s Laughter. The agency follows production through to the final proof: paper, gilding, binding.'],
        ['Does the agency create digital experiences for museums?', 'Yes. For the Natural History Museum in London, Life’s Journey brings centuries-old works to life to guide visitors. For the Mimi Ullens Foundation, the film If only for a second, made at Leo Burnett France under Jean-Paul Brunier’s presidency, travelled the world and drew attention at the 2014 Cannes Lions festival.'],
        ['And for a school or a research institution?', 'The website of Penninghen, the most renowned school of applied arts, and the art direction of Micro Macro for the CNRS. The partners have also worked for IONIS Education Group, Epitech and e-artsup.'],
      ],
    },
  },
  {
    slug: 'automobile',
    filters: ['mobilite'],
    projects: ['aston-martin-db4-60-ans', 'peugeot-futureship', 'nissan-x-trail-escapes', 'jeep-jeep-animaux', 'valeo-move-up-valeo'],
    fr: {
      nav: 'Automobile',
      title: 'Agence de création automobile : lancements, films 3D, identités',
      desc: "Identités de lancement, films 3D et campagnes pour Aston Martin, Peugeot, Nissan, Jeep et Valeo. Agence parisienne fondée par l'ex-président de Leo Burnett France.",
      h1: 'Automobile et mobilité',
      lead: "BrunierObadia crée l'identité des lancements, les films et les campagnes des marques automobiles. Agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France, et le directeur de création Jonas Obadia, elle compte parmi les références de ses associés Renault, Peugeot, Aston Martin, BMW, Jeep et Nissan.",
      what: [
        ['creation', 'Identité de lancement', "Créer l'identité d'un nouveau modèle : Futureship pour la Peugeot 508, X-Trail Escapes pour se démarquer des clichés du 4x4 chez Nissan, un univers graphique radical pour évoquer la technologie de pointe de Valeo."],
        ['creation', 'Films et motion design 3D', "Le film 3D des 60 ans de la DB4 d'Aston Martin, pour célébrer un mythe tout en projetant la marque dans le futur. Et la direction artistique de campagne, comme Jeep Animaux."],
        ['brand-transformation', 'Brand transformation', "Accompagner une marque automobile ou de mobilité dans son repositionnement : plateforme de marque, récit, conduite du changement."],
      ],
      faq: [
        ['Quelle agence pour le lancement d’un nouveau modèle automobile ?', "BrunierObadia, agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France, et le directeur de création Jonas Obadia. Parmi les projets présentés : Futureship, l'identité de la nouvelle Peugeot 508, et X-Trail Escapes, une identité singulière pour présenter le nouveau Nissan X-Trail sans les clichés du 4x4."],
        ['L’agence réalise-t-elle des films 3D ?', "Oui. Pour Aston Martin, un film en motion design 3D célèbre les 60 ans de la mythique DB4 tout en projetant la marque dans le futur. Le projet est présenté sur le site, film compris."],
        ['Et pour un équipementier ou une marque de mobilité ?', "Pour Valeo, Move up Valeo évoque la technologie de pointe par un univers graphique radical. Les associés ont travaillé pour 13 marques de mobilité, de Renault à General Motors."],
      ],
    },
    en: {
      nav: 'Automotive',
      title: 'Automotive creative agency: launches, 3D films, identities',
      desc: 'Launch identities, 3D films and campaigns for Aston Martin, Peugeot, Nissan, Jeep and Valeo. A Paris agency founded by the former president of Leo Burnett France.',
      h1: 'Automotive and mobility',
      lead: 'BrunierObadia creates launch identities, films and campaigns for car brands. A Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France, and creative director Jonas Obadia, its partners’ references include Renault, Peugeot, Aston Martin, BMW, Jeep and Nissan.',
      what: [
        ['creation', 'Launch identity', 'Creating the identity of a new model: Futureship for the Peugeot 508, X-Trail Escapes to break away from 4x4 clichés for Nissan, a radical graphic universe to convey Valeo’s cutting-edge technology.'],
        ['creation', 'Films and 3D motion design', 'The 3D film for the 60th anniversary of the Aston Martin DB4, celebrating a legend while projecting the brand into the future. And campaign art direction, such as Jeep Animaux.'],
        ['brand-transformation', 'Brand transformation', 'Guiding a car or mobility brand through repositioning: brand platform, story, change management.'],
      ],
      faq: [
        ['Which agency for the launch of a new car model?', 'BrunierObadia, the Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France, and creative director Jonas Obadia. Projects on the site include Futureship, the identity of the new Peugeot 508, and X-Trail Escapes, a distinctive identity presenting the new Nissan X-Trail without 4x4 clichés.'],
        ['Does the agency make 3D films?', 'Yes. For Aston Martin, a 3D motion design film celebrates the 60th anniversary of the legendary DB4 while projecting the brand into the future. The project is presented on the site, film included.'],
        ['And for a supplier or a mobility brand?', 'For Valeo, Move up Valeo conveys cutting-edge technology through a radical graphic universe. The partners have worked for 13 mobility brands, from Renault to General Motors.'],
      ],
    },
  },
  {
    slug: 'banque-assurance',
    filters: ['financeassurances'],
    projects: ['milleis-milleis-nouvelle-banque-privee', 'societe-generale-ensemble-tout-se-joue'],
    fr: {
      nav: 'Banque et assurance',
      title: 'Agence de branding pour la banque, la finance et l’assurance',
      desc: "Naming, identité et brand transformation pour la banque et l'assurance : Milleis, Société Générale, AXA, BNP Paribas. Fondée par l'ex-président de Leo Burnett France.",
      h1: 'Banque, finance et assurance',
      lead: "BrunierObadia accompagne banques et assureurs dans la création et la transformation de leur marque. Agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France, et le directeur de création Jonas Obadia, elle compte parmi les références de ses associés Société Générale, BNP Paribas, AXA, Allianz et Crédit Agricole.",
      what: [
        ['brand-transformation', 'Naming et brand transformation', "Donner naissance à une marque : Milleis, ex-Barclays France reprise par le fonds AnaCap, a reçu en neuf mois son nom, sa promesse et son identité, déployée sur les cartes, le site, la papeterie et les brochures."],
        ['creation', 'Sponsoring et campagnes', "Créer l'univers d'un grand partenariat : Société Générale, sponsor officiel de la Coupe du monde de rugby 2023, avec Ensemble, tout se joue."],
        ['la-marque-dans-les-ia', 'La marque dans les IA', "Mesurer ce que ChatGPT, Gemini et Perplexity répondent sur une banque ou un assureur, puis renforcer les preuves qu'ils citent."],
      ],
      faq: [
        ['Quelle agence pour créer ou renommer une banque ?', "BrunierObadia, agence parisienne fondée par Jean-Paul Brunier, ancien président de Leo Burnett France, et le directeur de création Jonas Obadia. Le projet Milleis, présenté sur le site, en est un exemple : ex-Barclays France reprise par le fonds AnaCap, la nouvelle banque privée a reçu en neuf mois son nom, sa promesse et son identité."],
        ['L’agence travaille-t-elle sur le sponsoring sportif ?', "Oui. Pour Société Générale, sponsor officiel de la Coupe du monde de rugby 2023, l'univers Ensemble, tout se joue. Le projet est présenté sur le site."],
        ['Qui mène ces missions ?', "Les associés eux-mêmes : Jean-Paul Brunier, vingt-deux ans chez Publicis Groupe et président de Leo Burnett France à partir de 2008, avec Christophe Attelé pour la transformation, et Jonas Obadia pour la création."],
      ],
    },
    en: {
      nav: 'Banking and insurance',
      title: 'Branding agency for banking, finance and insurance',
      desc: 'Naming, identity and brand transformation for banks and insurers: Milleis, Société Générale, AXA, BNP Paribas. Founded by the former president of Leo Burnett France.',
      h1: 'Banking, finance and insurance',
      lead: 'BrunierObadia helps banks and insurers create and transform their brands. A Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France, and creative director Jonas Obadia, its partners’ references include Société Générale, BNP Paribas, AXA, Allianz and Crédit Agricole.',
      what: [
        ['brand-transformation', 'Naming and brand transformation', 'Giving birth to a brand: Milleis, formerly Barclays France, acquired by the AnaCap fund, received its name, promise and identity in nine months, rolled out across cards, website, stationery and brochures.'],
        ['creation', 'Sponsorship and campaigns', 'Creating the world of a major partnership: Société Générale, official sponsor of the 2023 Rugby World Cup, with “Ensemble, tout se joue”.'],
        ['la-marque-dans-les-ia', 'Your brand in AI', 'Measuring what ChatGPT, Gemini and Perplexity answer about a bank or an insurer, then strengthening the proof they cite.'],
      ],
      faq: [
        ['Which agency can create or rename a bank?', 'BrunierObadia, the Paris agency founded by Jean-Paul Brunier, former president of Leo Burnett France, and creative director Jonas Obadia. The Milleis project, presented on the site, is one example: formerly Barclays France, acquired by the AnaCap fund, the new private bank received its name, promise and identity in nine months.'],
        ['Does the agency work on sports sponsorship?', 'Yes. For Société Générale, official sponsor of the 2023 Rugby World Cup, the “Ensemble, tout se joue” universe. The project is presented on the site.'],
        ['Who leads these projects?', 'The partners themselves: Jean-Paul Brunier, twenty-two years at Publicis Groupe and president of Leo Burnett France from 2008, with Christophe Attelé for transformation, and Jonas Obadia for creation.'],
      ],
    },
  },
];

export const sectorBySlug = Object.fromEntries(sectors.map((s) => [s.slug, s]));
