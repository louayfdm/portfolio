import type { Project } from './types';

const en: Project = {
  name: 'Omniflow CX Suite',
  company: 'Keyrus',
  kind: 'CX Platform',
  start: '2022',
  status: 'In progress',
  icon: 'omniflow-mark',
  logo: 'omniflow-cx-suite-white',
  slug: 'omniflow-cx-suite',
  client: 'Omniflow CX Suite',
  color: '#0010CC',
  ink: '#FFFFFF',
  year: '2022 to today',
  title: 'Customer experience platform',
  summary: 'The platform behind Orange’s Max it (15M+ users, 8 markets) and the Zain Bahrain app: consumer app, business portal, back office and customer view. I lead its design with 2 product designers.',
  card: 'The platform behind Max it and Zain Bahrain: app, business portal, back office and customer view.',
  tags: ['B2C and B2B', 'Back office', 'Design tokens'],
  cover: [{ img: 'omni/360', kind: 'desktop', alt: 'Omniflow suite' }],
  live: [{ label: 'omniflow.cx', href: 'https://omniflow.cx/', kind: 'web' }],
  role: 'Lead Product Designer',
  meta: [
    { label: 'Role', value: 'Lead product designer, team of 2 designers' },
    { label: 'Scale', value: 'The base of Max it (15M+ users, 8 markets) and the Zain Bahrain app' },
    { label: 'Scope', value: 'Consumer app, business portal, Control Tower, Omniflow 360' },
  ],
  hero: [{ img: 'omni/360', kind: 'desktop', alt: 'The business portal, the Hermes AI panel and the consumer app' }],
  blocks: [
    {
      type: 'business',
      heading: 'The business case',
      icon: 'briefcase-business',
      lead: 'Omniflow is a product Keyrus sells to operators. It has to win a deal in a demo, carry each client’s brand, and be run by the client’s own teams.',
      goals: [
        {
          goal: 'Win deals in the demo',
          design: 'A consumer app and a business portal ready to show, then to brand.',
          metric: 'Time to a client demo',
        },
        {
          goal: 'Carry any client’s brand',
          design: 'Semantic tokens by role: a new brand changes values, not screens.',
          metric: 'Time to rebrand an app',
        },
        {
          goal: 'Clients run the app themselves',
          design: 'The Control Tower: content, offers, prices, navigation and translations without a release.',
          metric: 'Releases needed for content changes',
        },
        {
          goal: 'Agents solve requests faster',
          design: 'Omniflow 360 shows the full customer file, with Hermes AI beside it.',
          metric: 'Time to handle a request',
        },
      ],
    },
    {
      type: 'text',
      heading: 'How the suite works',
      icon: 'boxes',
      lead: 'Omniflow spans the full customer lifecycle—what customers use, how teams read activity, how teams update the app, and how agents assist.',
      paras: ['An operator buys the modules it needs, each in its own brand. The Omniflow-branded screens are the reference template that sales teams demo.'],
      story: {
        kind: 'journey',
        center: { name: 'Around the customer', icon: 'user-round', text: 'Every step serves the same person.' },
        stages: [
          { verb: 'Use', icon: 'smartphone', title: 'Customers use the products', text: 'In the consumer app and the business portal.', products: ['Selfcare', 'Marketplace', 'Event & Ticketing'] },
          { verb: 'Read', icon: 'chart-line', title: 'Teams read what happens', text: 'Data tracks every event and feeds recommendations. Marketing runs surveys and follows the KPIs.', products: ['Data', 'Marketing'] },
          { verb: 'Change', icon: 'sliders-horizontal', title: 'Teams change the app', text: 'Content, offers, navigation and translations, with no new release.', products: ['Control Tower'] },
          { verb: 'Help', icon: 'headset', title: 'Agents help', text: 'When a customer calls or files a claim, the agent sees the full picture, with Hermes AI beside it.', products: ['Omniflow 360'] },
        ],
      },
    },
    {
      type: 'text',
      heading: '4 products, 4 kinds of users',
      icon: 'layout-template',
      lead: 'Each product of the suite serves a different person, with a different job to do.',
      story: {
        kind: 'tools',
        items: [
          { name: 'Consumer app', icon: 'smartphone', who: 'For the operator’s customers', text: 'Line, wallet, loyalty, and shop for end users. The template behind Max it and the Zain Bahrain app.', cover: 'omni/cover-consumer', img: 'omni/app-wallet', imgs: ['omni/app-lines', 'omni/app-wallet'], phone: true, logos: ['omni-selfcare-white', 'omni-marketplace-white'] },
          { name: 'Business portal', icon: 'building-2', who: 'For companies and their fleet managers', text: 'Fleet lines, bulk billing, and business offers for companies.', cover: 'omni/cover-business', img: 'omni/web-lines', logos: ['omni-selfcare-white', 'omni-marketplace-white'] },
          { name: 'Control Tower', icon: 'sliders-horizontal', who: 'For marketing, content and operations teams', text: 'Live content, offers, pricing, navigation, and translations without a new release.', cover: 'omni/cover-ct', img: 'omni/ct-service', logos: ['omni-ct-white'] },
          { name: 'Omniflow 360', icon: 'headset', who: 'For customer care agents', text: 'Unified customer view with Hermes AI alongside the agent workspace.', cover: 'omni/cover-360', img: 'omni/360', logos: ['omni-360-white'] },
        ],
      },
    },
    {
      type: 'text',
      heading: 'One template, every brand',
      icon: 'palette',
      lead: 'Shared screen structure, components, journeys, and back-office rules stay consistent, while brand colors, typography, logos, and client-specific additions adapt per operator.',
      story: {
        kind: 'brands',
        imgs: ['omni/app-welcome', 'zain/home', 'maxit/welcome-light'],
        labels: ['Omniflow template', 'Zain Bahrain', 'Max it'],
        logos: ['omniflow-cx-suite-white', 'zain-app', 'max-it-orange'],
        changesTitle: 'Changes for each client',
        changes: ['Colors and gradients', 'Typography', 'Logo and illustrations', 'Components added for the client'],
        staysTitle: 'Stays the same',
        stays: ['Screen structure', 'Shared components', 'Journeys and rules', 'The back office'],
      },
      points: [
        { icon: 'users', title: '2 audiences', text: 'Consumers manage a line, a wallet and points. Business customers manage fleets of lines and bulk invoices.' },
        { icon: 'puzzle', title: 'Modules sold separately', text: 'Each one works alone and still feels like the same product next to the others.' },
        { icon: 'monitor-cog', title: 'Daily back-office users', text: 'Marketing, content and operations teams run the apps with no designer next to them.' },
      ],
    },
    {
      type: 'decisions',
      heading: 'Key decisions',
      icon: 'git-branch',
      items: [
        {
          tags: ['B2B'],
          title: '2 audiences, 1 system',
          paras: ['The consumer app covers the line, the wallet, loyalty and the shop. The business portal covers what a company needs: a fleet of lines filtered by team and status, invoices selected and paid at once, then exported.'],
          shots: [
            { img: 'omni/web-lines', kind: 'desktop', video: 'omni/vid-b2b', alt: 'Business portal: lines with filters by team and status, and invoices with bulk payment' },
          ],
        },
        {
          tags: ['Back office'],
          title: 'Control Tower: change the app without a release',
          paras: ['I designed the Control Tower in 2022 with one designer. A team picks a product, then manages its content: a new service gets its media for each format and each language (English, French, Arabic), its price and its place in the catalog. Marketing schedules banners, referral campaigns and event pages on its own, so a campaign goes live without a developer.'],
          shots: [{ img: 'omni/ct-service', kind: 'desktop', video: 'omni/vid-ct', alt: 'Control Tower: creating a service with media by language', tour: [
            { at: [0, 0, 1], label: 'Change the app without a release' },
            { at: [0.55, 0, 0.45], label: 'A team picks a product' },
            { at: [0.13, 0.12, 0.55], label: 'A new service: content, price and payment' },
            { at: [0.17, 0.44, 0.56], label: 'Media for each format and each language' },
          ] }],
        },
        {
          tags: ['AI', 'Customer care'],
          title: 'Hermes AI inside the customer view',
          paras: [
            'Omniflow 360 gives care agents one view of a customer: contracts, bills, usage, services and service quality. I led its rebrand and UI redesign and added new features, including Hermes AI, a built-in assistant.',
            'Hermes sits beside the customer file. Asked for a prediction, it gives a churn risk and the facts behind it, such as open claims and a missed SLA, so the agent can check before acting.',
          ],
          shots: [{ img: 'omni/360', kind: 'desktop', video: 'omni/vid-360', alt: 'Omniflow 360 with the Hermes AI panel beside the customer file', tour: [
            { at: [0, 0, 1], label: 'One view of a customer' },
            { at: [0, 0.06, 0.6], label: 'Contracts, bills and usage' },
            { at: [0.55, 0.05, 0.45], label: 'Hermes AI beside the customer file' },
            { at: [0.55, 0.3, 0.45], label: 'A churn risk and the facts behind it', read: [0.725, 0.385, 0.255, 0.27] },
            { at: [0, 0, 1], label: 'So the agent can check before acting' },
          ] }],
        },
      ],
    },
    {
      type: 'tradeoffs',
      heading: 'Trade-offs',
      icon: 'scale',
      lead: 'Where the business and users pulled in different directions, and what we chose.',
      items: [
        {
          title: '2 audiences, 1 product',
          asked: 'One product for consumers and for companies.',
          needed: 'Companies manage fleets of lines and pay invoices in bulk, not one line at a time.',
          chose: 'One component system, with a business portal built for bulk tasks: lines filtered by team and status, invoices paid at once.',
        },
        {
          title: 'Modules sold one by one',
          asked: 'Sell each module on its own.',
          needed: 'A suite that feels like one product.',
          chose: 'Each module works alone, on the same components, navigation and back office.',
        },
      ],
    },
    {
      type: 'text',
      heading: 'Design tokens',
      icon: 'swatch-book',
      lead: 'Role-based semantic tokens (color-surface-brand) and state layers bridge Figma variables, JSON, Style Dictionary, and native/web code.',
      paras: ['Under my lead, we chose semantic tokens on top of Material, named by category, property and role, and wrote one guide for designers and one for developers.'],
      system: 'omni',
    },
    {
      type: 'screens',
      heading: 'The consumer app',
      icon: 'smartphone',
      lead: 'Lines, Wallet, Loyalty and Shop: the template every operator app starts from.',
      shots: [
        { img: 'omni/app-lines', kind: 'phone', alt: 'Lines: plan, usage and quick actions' },
        { img: 'omni/app-wallet', kind: 'phone', alt: 'Wallet: deposit, send, request and cash out' },
        { img: 'omni/app-loyalty', kind: 'phone', alt: 'Loyalty: daily check-in and challenges' },
        { img: 'omni/app-shop', kind: 'phone', alt: 'Shop: content, devices, passes and events' },
      ],
    },
    {
      type: 'measured',
      heading: 'Measured',
      icon: 'chart-line',
      lead: 'What runs on the platform today.',
      items: [
        {
          value: '2',
          label: 'operator super apps built on it',
        },
        {
          value: '15M+',
          label: 'users on Max it, the largest',
        },
        {
          value: '8',
          label: 'markets on Max it',
        },
      ],
      source: 'Source: Keyrus MEA client references.',
    },
    {
      type: 'result',
      heading: 'Result',
      icon: 'flag',
      lead: 'The base of 2 operator super apps, and ready to carry the next brand.',
      items: [
        { icon: 'layout-template', title: 'Templates for B2C and B2B', text: 'The consumer app and the business portal, ready for a sales demo and for a client brand.' },
        { icon: 'git-fork', title: 'The base of 2 operator apps', text: 'Orange’s Max it, used by 15M+ people in 8 markets, and the Zain Bahrain app started from this template.' },
        { icon: 'sparkles', title: 'Omniflow 360 with Hermes AI', text: 'A new identity, a new UI and an assistant beside the customer file.' },
        { icon: 'swatch-book', title: 'A documented token system', text: 'One guide for designers, one for developers, the same names in Figma and in code.' },
      ],
      reflection: 'Agree on token names by role before drawing components so a client brand becomes a configuration.',
    },
  ],
};

const fr: Project = {
  ...en,
  kind: 'Plateforme CX',
  status: 'En cours',
  year: '2022 à aujourd’hui',
  title: 'Plateforme d’expérience client',
  summary: 'La plateforme derrière Max it d’Orange (plus de 15 millions d’utilisateurs, 8 marchés) et l’app Zain Bahrain : app grand public, portail entreprise, back office et vue client. J’en dirige le design avec 2 product designers.',
  card: 'La plateforme derrière Max it et Zain Bahrain : app, portail entreprise, back office et vue client.',
  tags: ['B2C et B2B', 'Back office', 'Design tokens'],
  meta: [
    { label: 'Rôle', value: 'Lead product designer, équipe de 2 designers' },
    { label: 'Échelle', value: 'La base de Max it (plus de 15 millions d’utilisateurs, 8 marchés) et de l’app Zain Bahrain' },
    { label: 'Périmètre', value: 'App grand public, portail entreprise, Control Tower, Omniflow 360' },
  ],
  hero: [{ img: 'omni/360', kind: 'desktop', alt: 'Le portail entreprise, le panneau Hermes AI et l’app grand public' }],
  blocks: [
    {
      type: 'business',
      heading: 'Le cas business',
      icon: 'briefcase-business',
      lead: 'Omniflow est un produit que Keyrus vend aux opérateurs. Il doit gagner un contrat en démo, porter la marque de chaque client, et être piloté par les équipes du client.',
      goals: [
        {
          goal: 'Gagner des contrats en démo',
          design: 'Une app grand public et un portail entreprise prêts à montrer, puis à habiller.',
          metric: 'Délai pour une démo client',
        },
        {
          goal: 'Porter la marque de n’importe quel client',
          design: 'Des tokens sémantiques par rôle : une nouvelle marque change des valeurs, pas des écrans.',
          metric: 'Délai pour rebrander une app',
        },
        {
          goal: 'Les clients pilotent l’app eux-mêmes',
          design: 'La Control Tower : contenus, offres, prix, navigation et traductions sans nouvelle version.',
          metric: 'Versions nécessaires pour changer un contenu',
        },
        {
          goal: 'Des conseillers plus rapides',
          design: 'Omniflow 360 affiche le dossier client complet, avec Hermes AI à côté.',
          metric: 'Temps de traitement d’une demande',
        },
      ],
    },
    {
      type: 'text',
      heading: 'Comment fonctionne la suite',
      icon: 'boxes',
      lead: 'Omniflow couvre l’ensemble du cycle client : l’usage client, le suivi par les équipes, l’ajustement à chaud et l’accompagnement par les conseillers.',
      paras: ['Un opérateur achète les modules dont il a besoin, chacun à sa marque. Les écrans aux couleurs d’Omniflow sont le template de référence que présentent les équipes commerciales.'],
      story: {
        kind: 'journey',
        center: { name: 'Autour du client', icon: 'user-round', text: 'Chaque étape sert la même personne.' },
        stages: [
          { verb: 'Utiliser', icon: 'smartphone', title: 'Les clients utilisent les produits', text: 'Dans l’app grand public et le portail entreprise.', products: ['Selfcare', 'Marketplace', 'Event & Ticketing'] },
          { verb: 'Lire', icon: 'chart-line', title: 'Les équipes lisent ce qui se passe', text: 'Data suit chaque événement et alimente les recommandations. Marketing lance des enquêtes et suit les indicateurs.', products: ['Data', 'Marketing'] },
          { verb: 'Modifier', icon: 'sliders-horizontal', title: 'Les équipes modifient l’app', text: 'Contenus, offres, navigation et traductions, sans nouvelle version.', products: ['Control Tower'] },
          { verb: 'Aider', icon: 'headset', title: 'Les conseillers aident', text: 'Quand un client appelle ou fait une réclamation, le conseiller voit tout son dossier, avec Hermes AI à côté.', products: ['Omniflow 360'] },
        ],
      },
    },
    {
      type: 'text',
      heading: '4 produits, 4 utilisateurs',
      icon: 'layout-template',
      lead: 'Chaque produit de la suite sert une personne différente, avec une tâche différente.',
      story: {
        kind: 'tools',
        items: [
          { name: 'App grand public', icon: 'smartphone', who: 'Pour les clients de l’opérateur', text: 'Ligne, wallet, fidélité et boutique pour les particuliers. Le template derrière Max it et l’app Zain Bahrain.', cover: 'omni/cover-consumer', img: 'omni/app-wallet', imgs: ['omni/app-lines', 'omni/app-wallet'], phone: true, logos: ['omni-selfcare-white', 'omni-marketplace-white'] },
          { name: 'Portail entreprise', icon: 'building-2', who: 'Pour les entreprises et leurs gestionnaires de flotte', text: 'Gestion de flotte de lignes, facturation groupée et offres pro.', cover: 'omni/cover-business', img: 'omni/web-lines', logos: ['omni-selfcare-white', 'omni-marketplace-white'] },
          { name: 'Control Tower', icon: 'sliders-horizontal', who: 'Pour les équipes marketing, contenu et opérations', text: 'Contenus, offres, tarifs, navigation et traductions mis à jour sans nouvelle release.', cover: 'omni/cover-ct', img: 'omni/ct-service', logos: ['omni-ct-white'] },
          { name: 'Omniflow 360', icon: 'headset', who: 'Pour les conseillers du service client', text: 'Vue client centralisée avec l’assistant Hermes AI aux côtés du conseiller.', cover: 'omni/cover-360', img: 'omni/360', logos: ['omni-360-white'] },
        ],
      },
    },
    {
      type: 'text',
      heading: 'Un template, toutes les marques',
      icon: 'palette',
      lead: 'La structure d’écran, les composants communs, les parcours et les règles back-office restent stables, tandis que couleurs, typographie, logo et ajouts spécifiques s’adaptent à chaque client.',
      story: {
        kind: 'brands',
        imgs: ['omni/app-welcome', 'zain/home', 'maxit/welcome-light'],
        labels: ['Template Omniflow', 'Zain Bahrain', 'Max it'],
        logos: ['omniflow-cx-suite-white', 'zain-app', 'max-it-orange'],
        changesTitle: 'Change pour chaque client',
        changes: ['Couleurs et dégradés', 'Typographie', 'Logo et illustrations', 'Composants ajoutés pour le client'],
        staysTitle: 'Reste identique',
        stays: ['Structure des écrans', 'Composants communs', 'Parcours et règles', 'Le back office'],
      },
      points: [
        { icon: 'users', title: '2 publics', text: 'Les particuliers gèrent une ligne, un wallet et des points. Les entreprises gèrent des flottes de lignes et des factures groupées.' },
        { icon: 'puzzle', title: 'Des modules vendus séparément', text: 'Chacun fonctionne seul et reste le même produit à côté des autres.' },
        { icon: 'monitor-cog', title: 'Des utilisateurs du back office au quotidien', text: 'Les équipes marketing, contenu et opérations font vivre les apps sans designer à côté d’elles.' },
      ],
    },
    {
      type: 'decisions',
      heading: 'Décisions clés',
      icon: 'git-branch',
      items: [
        {
          tags: ['B2B'],
          title: '2 publics, 1 seul système',
          paras: ['L’app grand public couvre la ligne, le wallet, la fidélité et la boutique. Le portail entreprise couvre ce dont une société a besoin : une flotte de lignes filtrée par équipe et par statut, des factures sélectionnées et payées en une fois, puis exportées.'],
          shots: [
            { img: 'omni/web-lines', kind: 'desktop', video: 'omni/vid-b2b', alt: 'Portail entreprise : lignes filtrées par équipe et par statut, et factures avec paiement groupé' },
          ],
        },
        {
          tags: ['Back office'],
          title: 'Control Tower : changer l’app sans nouvelle version',
          paras: ['J’ai conçu la Control Tower en 2022 avec un designer. Une équipe choisit un produit, puis gère ses contenus : un nouveau service reçoit ses médias par format et par langue (anglais, français, arabe), son prix et sa place dans le catalogue. Le marketing programme seul ses bannières, ses campagnes de parrainage et ses pages d’événement : une campagne part sans développeur.'],
          shots: [{ img: 'omni/ct-service', kind: 'desktop', video: 'omni/vid-ct', alt: 'Control Tower : création d’un service avec médias par langue', tour: [
            { at: [0, 0, 1], label: 'Changer l’app sans nouvelle version' },
            { at: [0.55, 0, 0.45], label: 'Une équipe choisit un produit' },
            { at: [0.13, 0.12, 0.55], label: 'Un nouveau service : contenu, prix et paiement' },
            { at: [0.17, 0.44, 0.56], label: 'Des médias par format et par langue' },
          ] }],
        },
        {
          tags: ['IA', 'Service client'],
          title: 'Hermes AI dans la vue client',
          paras: [
            'Omniflow 360 donne aux conseillers une vue complète du client : contrats, factures, consommation, services et qualité de service. J’ai dirigé son rebranding et la refonte de l’interface, et ajouté de nouvelles fonctionnalités, dont Hermes AI, un assistant intégré.',
            'Hermes se place à côté de la fiche client. Sollicité pour une prédiction, il donne un risque de départ et les faits qui le justifient, comme des réclamations ouvertes ou un SLA dépassé, pour que le conseiller vérifie avant d’agir.',
          ],
          shots: [{ img: 'omni/360', kind: 'desktop', video: 'omni/vid-360', alt: 'Omniflow 360 avec le panneau Hermes AI à côté de la fiche client', tour: [
            { at: [0, 0, 1], label: 'Une vue complète du client' },
            { at: [0, 0.06, 0.6], label: 'Contrats, factures et consommation' },
            { at: [0.55, 0.05, 0.45], label: 'Hermes AI à côté de la fiche client' },
            { at: [0.55, 0.3, 0.45], label: 'Un risque de départ et les faits qui le justifient', read: [0.725, 0.385, 0.255, 0.27] },
            { at: [0, 0, 1], label: 'Pour que le conseiller vérifie avant d’agir' },
          ] }],
        },
      ],
    },
    {
      type: 'tradeoffs',
      heading: 'Arbitrages',
      icon: 'scale',
      lead: 'Là où le business et les utilisateurs tiraient dans des directions différentes, et ce que nous avons choisi.',
      items: [
        {
          title: '2 publics, 1 produit',
          asked: 'Un seul produit pour les particuliers et les entreprises.',
          needed: 'Les entreprises gèrent des flottes de lignes et paient leurs factures en lot, pas une ligne à la fois.',
          chose: 'Un seul système de composants, avec un portail entreprise pensé pour les tâches en lot : lignes filtrées par équipe et par statut, factures payées d’un coup.',
        },
        {
          title: 'Des modules vendus un par un',
          asked: 'Vendre chaque module séparément.',
          needed: 'Une suite qui ressemble à un seul produit.',
          chose: 'Chaque module fonctionne seul, sur les mêmes composants, la même navigation et le même back office.',
        },
      ],
    },
    {
      type: 'text',
      heading: 'Design tokens',
      icon: 'swatch-book',
      lead: 'Des tokens sémantiques orientés rôle (color-surface-brand) et des couches d’états relient les variables Figma, le JSON, Style Dictionary et le code.',
      paras: ['Sous ma direction, nous avons choisi des tokens sémantiques sur une base Material, nommés par catégorie, propriété et rôle, et rédigé un guide pour les designers et un pour les développeurs.'],
      system: 'omni',
    },
    {
      type: 'screens',
      heading: 'L’app grand public',
      icon: 'smartphone',
      lead: 'Lignes, Wallet, Fidélité et Boutique : le template dont part chaque app d’opérateur.',
      shots: [
        { img: 'omni/app-lines', kind: 'phone', alt: 'Lignes : forfait, consommation et actions rapides' },
        { img: 'omni/app-wallet', kind: 'phone', alt: 'Wallet : dépôt, envoi, demande et retrait' },
        { img: 'omni/app-loyalty', kind: 'phone', alt: 'Fidélité : check-in quotidien et défis' },
        { img: 'omni/app-shop', kind: 'phone', alt: 'Boutique : contenus, appareils, pass et événements' },
      ],
    },
    {
      type: 'measured',
      heading: 'Mesuré',
      icon: 'chart-line',
      lead: 'Ce qui tourne sur la plateforme aujourd’hui.',
      items: [
        {
          value: '2',
          label: 'super apps d’opérateurs construites dessus',
        },
        {
          value: '15M+',
          label: 'utilisateurs sur Max it, la plus grande',
        },
        {
          value: '8',
          label: 'marchés sur Max it',
        },
      ],
      source: 'Source : références clients Keyrus MEA.',
    },
    {
      type: 'result',
      heading: 'Résultat',
      icon: 'flag',
      lead: 'La base de 2 super apps d’opérateurs, prête à porter la prochaine marque.',
      items: [
        { icon: 'layout-template', title: 'Des templates B2C et B2B', text: 'L’app grand public et le portail entreprise, prêts pour une démo et pour la marque d’un client.' },
        { icon: 'git-fork', title: 'La base de 2 apps d’opérateurs', text: 'Max it d’Orange, utilisée par plus de 15 millions de personnes dans 8 marchés, et l’app Zain Bahrain sont parties de ce template.' },
        { icon: 'sparkles', title: 'Omniflow 360 avec Hermes AI', text: 'Une nouvelle identité, une nouvelle interface et un assistant à côté de la fiche client.' },
        { icon: 'swatch-book', title: 'Un système de tokens documenté', text: 'Un guide pour les designers, un pour les développeurs, les mêmes noms dans Figma et dans le code.' },
      ],
      reflection: 'Convenez du nommage des tokens par rôle avant de dessiner les composants afin que l’identité d’un client devienne un paramétrage.',
    },
  ],
};

export default { en, fr };
