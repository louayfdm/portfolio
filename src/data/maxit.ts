import type { Project } from './types';

const stores = {
  ci: 'https://apps.apple.com/ci/app/orange-max-it-c%C3%B4te-divoire/id1061120855',
  cm: 'https://apps.apple.com/cm/app/orange-max-it-money-shop-tv/id1116920093',
  tn: 'https://apps.apple.com/fr/app/orange-max-it-tunisie/id1146892088',
  jo: 'https://apps.apple.com/bh/app/orange-max-it-jordan/id808824590',
  mg: 'https://apps.apple.com/fr/app/orange-max-it-madagascar/id1295171817',
  cf: 'https://apps.apple.com/ci/app/max-it-rca/id1616515352',
};

const en: Project = {
  name: 'Max it',
  company: 'Orange Middle East and Africa',
  kind: 'Super app',
  start: '2022',
  icon: 'max-it-orange',
  slug: 'max-it-orange',
  client: 'Max it, Orange MEA',
  color: '#FF7900',
  ink: '#000000',
  year: '2022 to 2023',
  title: 'Super app',
  summary: 'Orange’s super app for 15M+ users in 8 markets: the line, the Orange Money wallet and a marketplace in one app. I designed the marketplace and the flows shared across the app.',
  card: 'Line, wallet and marketplace in one app, for 15M+ users in 8 markets.',
  tags: ['Super app', 'Wallet', 'Marketplace'],
  cover: [{ img: 'maxit/welcome-light', kind: 'phone', alt: 'Max it home' }],
  markets: {
    title: 'Live in',
    full: [
      { code: 'ci', name: 'Côte d’Ivoire', href: stores.ci },
      { code: 'cm', name: 'Cameroon', href: stores.cm },
      { code: 'tn', name: 'Tunisia', href: stores.tn },
      { code: 'jo', name: 'Jordan', href: stores.jo },
      { code: 'mg', name: 'Madagascar', href: stores.mg },
      { code: 'cf', name: 'Central African Republic', href: stores.cf },
    ],
    partial: [{ code: 'ma', name: 'Morocco' }, { code: 'eg', name: 'Egypt' }],
    partialLabel: 'Marketplace',
  },
  role: 'Product Designer',
  meta: [
    { label: 'Role', value: 'Product designer, marketplace and shared flows' },
    { label: 'Scale', value: '15M+ users, 8 markets in the Middle East and Africa' },
    { label: 'Client', value: 'Orange Middle East and Africa, with Keyrus' },
  ],
  hero: [{ img: 'maxit/welcome-light', kind: 'phone', alt: 'Max it home with services, quick actions and the marketplace' }],
  blocks: [
    {
      type: 'business',
      heading: 'The business case',
      icon: 'briefcase-business',
      lead: 'Orange wanted one flagship app to grow engagement, usage and brand perception across its markets. Its telco and wallet services were split across 3 apps, and some high-value services still ran on USSD and SMS.',
      goals: [
        {
          goal: 'One app for every market',
          design: 'One shared core. Each country adapts its menu, and Morocco and Egypt run the marketplace alone.',
          metric: 'Markets live on the same core',
        },
        {
          goal: 'A reason to open the app every day',
          design: 'Quick actions on the home, and partner services as mini-programs next to the task they serve.',
          metric: 'Daily active users',
        },
        {
          goal: 'Move payments off USSD and SMS',
          design: 'Payment-first flows, with the QR scanner one tap away on the Orange Money tab.',
          metric: 'Share of payments made in the app',
        },
        {
          goal: 'Sell more than plans',
          design: 'A native marketplace for services, gift cards, events and telecom offers.',
          metric: 'Marketplace purchases',
        },
      ],
    },
    {
      type: 'text',
      heading: 'Context',
      icon: 'split',
      lead: 'Orange’s telco and wallet services were split across 3 apps: My Orange for the line, Orange Money for payments, My Place (a web view) for services. Journeys did not match, and some high-value services still ran on USSD and SMS. Max it puts the whole Orange offer in one native app.',
      story: {
        kind: 'merge',
        imgs: ['maxit/old-my-orange', 'maxit/old-orange-money', 'maxit/old-my-place'],
        labels: ['My Orange', 'Orange Money', 'My Place'],
        icons: ['my-orange', 'orange-money', 'my-orange'],
        result: 'maxit/welcome-light',
        resultLabel: 'Max it',
      },
    },
    {
      type: 'text',
      heading: 'Constraints', map: true,
      icon: 'puzzle',
      lead: '3 business goals from day one: help people find services without overwhelming them, give them a reason to open the app every day, and keep journeys the same in every market.',
      points: [
        { icon: 'globe', title: '8 markets', text: 'The full app in 6 countries, the marketplace only in Morocco and Egypt. Each country adapts its menu.' },
        { icon: 'gauge', title: 'Slow networks', text: 'Many customers browse on connections that make heavy screens painful.' },
        { icon: 'eye', title: 'Literacy', text: '33% of adults in Sub-Saharan Africa cannot read (World Bank, 2020). Actions had to be clear without reading.' },
        { icon: 'layers', title: 'One brand, many products', text: 'Care, money and shopping had to feel like Orange, not like 3 teams.' },
      ],
    },
    {
      type: 'decisions',
      heading: 'Key decisions',
      icon: 'git-branch',
      items: [
        {
          tags: ['Marketplace', 'My scope'],
          title: 'Native marketplace instead of a web view',
          paras: ['My part of the app. The marketplace moved from a web view to a native module: services, gift cards, events with ticketing and telecom offers. Countries that sell phones plug their e-shop into one of its menus. For Orange, services, gift cards and tickets became sellable in the app people already open to check their balance.'],
          shots: [{ img: 'maxit/marketplace', kind: 'phone', alt: 'Max it marketplace: services, gift cards, events and offers' }],
        },
        {
          tags: ['Accessibility'],
          title: 'Illustrated actions for users with lower literacy',
          paras: ['A team idea: quick actions use illustrations, not just icons, so people who cannot read still know what each button does. The product team tested them first, then Orange tested the validated versions.'],
          shots: [{ img: 'maxit/welcome-light', kind: 'phone', alt: 'Illustrated quick actions on the home' }],
        },
        {
          tags: ['Payments'],
          title: 'Payment-first flows rather than a merchant directory',
          paras: ['The scope included a directory of Orange Money partners, one page per merchant. There were too many, and the directory buried payment inside the marketplace. Orange dropped it. What people needed was to pay, and the QR scanner already sat on the Orange Money tab, one tap away.'],
          shots: [{ img: 'maxit/orange-money', kind: 'phone', alt: 'Orange Money tab in Max it' }],
        },
        {
          tags: ['Mini-programs'],
          title: 'Mini-programs inside Max it for partner services',
          paras: ['Partner and Orange services were built, or converted, as mini-programs that run natively inside Max it, on the model Tencent made common in WeChat. They have no tab of their own: they open from the quick actions on the home, My Line or Orange Money, next to the task they serve.'],
          bullets: ['Not a web view and not another app: the customer closes it and is back in Max it.', 'Built with the Max it components, so every service looks like Orange.', 'Partners reach Max it users without building an app of their own.'],
          shots: [{ img: 'maxit/mini-energies', kind: 'phone', alt: 'Orange Energies, a mini-program inside Max it' }],
        },
        {
          tags: ['Shared flows'],
          title: 'Complete sign-in, profile, empty, and error states',
          paras: ['Beyond the marketplace, I designed the parts every team relies on: sign-in, profile, notifications, empty states and error states.'],
          shots: [{ img: 'maxit/profile', kind: 'phone', alt: 'Max it profile and account' }],
        },
        {
          tags: ['Scope'],
          title: '2 modules designed beyond the brief',
          paras: ['Orange asked for a super app with a marketplace. We also proposed a creators space and a loyalty program, and designed both with flows and screens. The first release kept to the core: budgets were tight, networks are often slow, and the goal was an app people open every day because it is fast and clear.'],
          story: {
            kind: 'cut',
            tag: 'Not in the first release',
            items: [
              { name: 'Creators space', icon: 'mic', text: 'A space for creators inside the marketplace.' },
              { name: 'Loyalty program', icon: 'gift', text: 'Points earned and spent across the app.' },
            ],
          },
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
          title: 'The merchant directory',
          asked: 'A page for every Orange Money partner, inside the marketplace.',
          needed: 'To pay quickly, not to browse a long list of merchants.',
          chose: 'Orange dropped the directory. The QR scanner stays one tap away on the Orange Money tab.',
        },
        {
          title: 'A bigger first release',
          asked: 'A creators space and a loyalty program, both designed with flows and screens.',
          needed: 'A fast app on slow networks, clear from the first use.',
          chose: 'Ship the core first. Both modules stayed out of the first release.',
        },
        {
          title: 'One design for 8 markets',
          asked: 'The same quick actions in every country.',
          needed: 'Actions that make sense without reading: 33% of adults in Sub-Saharan Africa cannot read (World Bank, 2020).',
          chose: 'Illustrated quick actions, tested by the product team, then by Orange.',
        },
      ],
    },
    {
      type: 'screens',
      heading: 'The app',
      icon: 'smartphone',
      lead: 'Welcome, My Line, Orange Money and Marketplace: the core product as first shipped.',
      shots: [
        { img: 'maxit/welcome-light', kind: 'phone', alt: 'Welcome, light mode' },
        { img: 'maxit/my-line', kind: 'phone', alt: 'My Line: balance, usage and passes' },
        { img: 'maxit/orange-money', kind: 'phone', alt: 'Orange Money' },
        { img: 'maxit/marketplace', kind: 'phone', alt: 'Marketplace' },
      ],
    },
    {
      type: 'text',
      heading: 'Design system',
      icon: 'layers',
      lead: 'Built foundational atoms, molecules, and organisms for the marketplace and shared flows on Material 3, configured with a custom Orange palette.',
      system: 'maxit',
    },
    {
      type: 'measured',
      heading: 'Measured',
      icon: 'chart-line',
      lead: 'The product is measured from one data layer, with the same tracking in every market.',
      items: [
        {
          value: '15M+',
          label: 'users',
        },
        {
          value: '59M',
          label: 'events collected every day, across all markets',
        },
        {
          value: '70+',
          label: 'customer journeys tracked end to end',
        },
        {
          value: '6+',
          label: 'tools fed by one source of truth',
        },
      ],
      source: 'Source: Keyrus MEA client references (Omniflow Data with Twilio Segment).',
    },
    {
      type: 'result',
      heading: 'Result',
      icon: 'flag',
      lead: 'One shared core that now serves 15M+ users in 8 markets.',
      items: [
        { icon: 'rocket', title: 'First launch', text: 'The core product went live first in Côte d’Ivoire and Cameroon.' },
        { icon: 'globe', title: '15M+ users in 8 markets', text: 'The full app in 6 countries, the marketplace in Morocco and Egypt.' },
        { icon: 'store', title: '1 app instead of 3', text: 'Line, Orange Money and services under one brand and one sign-in, with the marketplace native.' },
        { icon: 'chart-line', title: '70+ journeys measured', text: 'Key journeys are tracked end to end, with one tracking logic across all markets.' },
      ],
      reflection: 'A super app is defined as much by what you leave out—cutting non-essential modules kept the app fast on local networks.',
    },
  ],
};

const fr: Project = {
  ...en,
  year: '2022 à 2023',
  summary: 'La super app d’Orange pour plus de 15 millions d’utilisateurs dans 8 marchés : la ligne, le wallet Orange Money et une marketplace dans une seule app. J’ai conçu la marketplace et les parcours communs à toute l’app.',
  card: 'Ligne, wallet et marketplace dans une seule app, pour plus de 15 millions d’utilisateurs dans 8 marchés.',
  tags: ['Super app', 'Wallet', 'Marketplace'],
  company: 'Orange Moyen-Orient et Afrique',
  markets: {
    title: 'En ligne en',
    full: [
      { code: 'ci', name: 'Côte d’Ivoire', href: stores.ci },
      { code: 'cm', name: 'Cameroun', href: stores.cm },
      { code: 'tn', name: 'Tunisie', href: stores.tn },
      { code: 'jo', name: 'Jordanie', href: stores.jo },
      { code: 'mg', name: 'Madagascar', href: stores.mg },
      { code: 'cf', name: 'Centrafrique', href: stores.cf },
    ],
    partial: [{ code: 'ma', name: 'Maroc' }, { code: 'eg', name: 'Égypte' }],
    partialLabel: 'Marketplace',
  },
  meta: [
    { label: 'Rôle', value: 'Product designer, marketplace et parcours communs' },
    { label: 'Échelle', value: 'Plus de 15 millions d’utilisateurs, 8 marchés au Moyen-Orient et en Afrique' },
    { label: 'Client', value: 'Orange Moyen-Orient et Afrique, avec Keyrus' },
  ],
  hero: [{ img: 'maxit/welcome-light', kind: 'phone', alt: 'Accueil Max it avec services, actions rapides et marketplace' }],
  blocks: [
    {
      type: 'business',
      heading: 'Le cas business',
      icon: 'briefcase-business',
      lead: 'Orange voulait une app phare pour développer l’engagement, l’usage et l’image de marque dans ses marchés. Ses services télécom et wallet étaient répartis sur 3 apps, et certains services à forte valeur passaient encore par l’USSD et le SMS.',
      goals: [
        {
          goal: 'Une app pour chaque marché',
          design: 'Un socle commun. Chaque pays adapte son menu, et le Maroc et l’Égypte n’utilisent que la marketplace.',
          metric: 'Marchés en ligne sur le même socle',
        },
        {
          goal: 'Une raison d’ouvrir l’app chaque jour',
          design: 'Des actions rapides sur l’accueil, et les services partenaires en mini-programmes à côté de la tâche qu’ils servent.',
          metric: 'Utilisateurs actifs par jour',
        },
        {
          goal: 'Sortir les paiements de l’USSD et du SMS',
          design: 'Des parcours centrés sur le paiement, avec le scanner QR à un geste dans l’onglet Orange Money.',
          metric: 'Part des paiements faits dans l’app',
        },
        {
          goal: 'Vendre plus que des forfaits',
          design: 'Une marketplace native pour les services, les cartes cadeaux, les événements et les offres télécom.',
          metric: 'Achats sur la marketplace',
        },
      ],
    },
    {
      type: 'text',
      heading: 'Contexte',
      icon: 'split',
      lead: 'Les services télécom et wallet d’Orange étaient répartis sur 3 apps : My Orange pour la ligne, Orange Money pour les paiements, My Place (une web view) pour les services. Les parcours ne se ressemblaient pas, et certains services à forte valeur passaient encore par l’USSD et le SMS. Max it réunit toute l’offre Orange dans une seule app native.',
      story: {
        kind: 'merge',
        imgs: ['maxit/old-my-orange', 'maxit/old-orange-money', 'maxit/old-my-place'],
        labels: ['My Orange', 'Orange Money', 'My Place'],
        icons: ['my-orange', 'orange-money', 'my-orange'],
        result: 'maxit/welcome-light',
        resultLabel: 'Max it',
      },
    },
    {
      type: 'text',
      heading: 'Contraintes', map: true,
      icon: 'puzzle',
      lead: '3 objectifs business dès le départ : faire découvrir les services sans noyer l’utilisateur, donner une raison d’ouvrir l’app chaque jour, et garder les mêmes parcours dans chaque marché.',
      points: [
        { icon: 'globe', title: '8 marchés', text: 'L’app complète dans 6 pays, la marketplace seule au Maroc et en Égypte. Chaque pays adapte son menu.' },
        { icon: 'gauge', title: 'Des réseaux lents', text: 'Beaucoup de clients naviguent sur des connexions où les écrans lourds deviennent pénibles.' },
        { icon: 'eye', title: 'La lecture', text: '33 % des adultes d’Afrique subsaharienne ne savent pas lire (Banque mondiale, 2020). Les actions devaient être claires sans lire.' },
        { icon: 'layers', title: 'Une marque, plusieurs produits', text: 'Compte, argent et achats devaient ressembler à Orange, pas à 3 équipes.' },
      ],
    },
    {
      type: 'decisions',
      heading: 'Décisions clés',
      icon: 'git-branch',
      items: [
        {
          tags: ['Marketplace', 'Mon périmètre'],
          title: 'Une marketplace native plutôt qu’une web view',
          paras: ['Ma partie de l’app. La marketplace est passée d’une web view à un module natif : services, cartes cadeaux, événements avec billetterie et offres télécom. Les pays qui vendent des téléphones y branchent leur e-shop dans un des menus. Pour Orange, services, cartes cadeaux et billets se vendent dans l’app que les clients ouvrent déjà pour voir leur solde.'],
          shots: [{ img: 'maxit/marketplace', kind: 'phone', alt: 'Marketplace Max it : services, cartes cadeaux, événements et offres' }],
        },
        {
          tags: ['Accessibilité'],
          title: 'Des actions illustrées pour faciliter la lecture aux publics peu lecteurs',
          paras: ['Une idée d’équipe : les actions rapides utilisent des illustrations, pas seulement des icônes, pour que les personnes qui ne lisent pas comprennent chaque bouton. L’équipe produit les a testées d’abord, puis Orange a testé les versions validées.'],
          shots: [{ img: 'maxit/welcome-light', kind: 'phone', alt: 'Actions rapides illustrées sur l’accueil' }],
        },
        {
          tags: ['Paiements'],
          title: 'Un accès direct au paiement plutôt qu’un annuaire de marchands',
          paras: ['Le périmètre prévoyait un annuaire des partenaires Orange Money, une page par marchand. Ils étaient trop nombreux, et l’annuaire noyait le paiement dans la marketplace. Orange l’a retiré. Les clients avaient besoin de payer, et le scanner QR était déjà dans l’onglet Orange Money, à un geste.'],
          shots: [{ img: 'maxit/orange-money', kind: 'phone', alt: 'Onglet Orange Money dans Max it' }],
        },
        {
          tags: ['Mini-programmes'],
          title: 'Des mini-programmes intégrés pour les services',
          paras: ['Les services des partenaires et d’Orange ont été conçus, ou convertis, en mini-programmes qui tournent nativement dans Max it, sur le modèle que Tencent a popularisé dans WeChat. Ils n’ont pas d’onglet : ils s’ouvrent depuis les actions rapides de l’accueil, de My Line ou d’Orange Money, à côté de la tâche qu’ils servent.'],
          bullets: ['Ni une web view, ni une autre app : le client le ferme et se retrouve dans Max it.', 'Construits avec les composants Max it, pour que chaque service ressemble à Orange.', 'Les partenaires touchent les utilisateurs de Max it sans créer leur propre app.'],
          shots: [{ img: 'maxit/mini-energies', kind: 'phone', alt: 'Orange Energies, un mini-programme dans Max it' }],
        },
        {
          tags: ['Parcours communs'],
          title: 'La prise en compte des états de connexion, profil, écrans vides et erreurs',
          paras: ['Au-delà de la marketplace, j’ai conçu les parties sur lesquelles toutes les équipes s’appuient : connexion, profil, notifications, écrans vides et erreurs.'],
          shots: [{ img: 'maxit/profile', kind: 'phone', alt: 'Profil et compte Max it' }],
        },
        {
          tags: ['Périmètre'],
          title: '2 modules conçus au-delà de la demande',
          paras: ['Orange voulait une super app avec une marketplace. Nous avons aussi proposé un espace créateurs et un programme de fidélité, et conçu les deux, parcours et écrans compris. La première version est restée sur l’essentiel : budgets serrés, réseaux souvent lents, et l’objectif d’une app qu’on ouvre chaque jour parce qu’elle est rapide et claire.'],
          story: {
            kind: 'cut',
            tag: 'Hors première version',
            items: [
              { name: 'Espace créateurs', icon: 'mic', text: 'Un espace pour les créateurs dans la marketplace.' },
              { name: 'Programme de fidélité', icon: 'gift', text: 'Des points gagnés et dépensés dans toute l’app.' },
            ],
          },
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
          title: 'L’annuaire des marchands',
          asked: 'Une page pour chaque partenaire Orange Money, dans la marketplace.',
          needed: 'Payer vite, pas parcourir une longue liste de marchands.',
          chose: 'Orange a abandonné l’annuaire. Le scanner QR reste à un geste dans l’onglet Orange Money.',
        },
        {
          title: 'Une première version plus large',
          asked: 'Un espace créateurs et un programme de fidélité, conçus tous les deux avec parcours et écrans.',
          needed: 'Une app rapide sur des réseaux lents, claire dès la première utilisation.',
          chose: 'Livrer le cœur d’abord. Les 2 modules sont restés hors de la première version.',
        },
        {
          title: 'Un design pour 8 marchés',
          asked: 'Les mêmes actions rapides dans chaque pays.',
          needed: 'Des actions compréhensibles sans lire : 33 % des adultes d’Afrique subsaharienne ne savent pas lire (Banque mondiale, 2020).',
          chose: 'Des actions rapides illustrées, testées par l’équipe produit, puis par Orange.',
        },
      ],
    },
    {
      type: 'screens',
      heading: 'L’app',
      icon: 'smartphone',
      lead: 'Accueil, My Line, Orange Money et Marketplace : le produit commun tel que livré la première fois.',
      shots: [
        { img: 'maxit/welcome-light', kind: 'phone', alt: 'Accueil, mode clair' },
        { img: 'maxit/my-line', kind: 'phone', alt: 'My Line : solde, consommation et pass' },
        { img: 'maxit/orange-money', kind: 'phone', alt: 'Orange Money' },
        { img: 'maxit/marketplace', kind: 'phone', alt: 'Marketplace' },
      ],
    },
    {
      type: 'text',
      heading: 'Design system',
      icon: 'layers',
      lead: 'Création des premiers atomes, molécules et organismes de la marketplace et des parcours communs sur Material 3, avec une palette dédiée à la marque Orange.',
      system: 'maxit',
    },
    {
      type: 'measured',
      heading: 'Mesuré',
      icon: 'chart-line',
      lead: 'Le produit est mesuré depuis une seule couche de données, avec le même tracking dans chaque marché.',
      items: [
        {
          value: '15M+',
          label: 'utilisateurs',
        },
        {
          value: '59M',
          label: 'événements collectés chaque jour, tous marchés confondus',
        },
        {
          value: '70+',
          label: 'parcours clients suivis de bout en bout',
        },
        {
          value: '6+',
          label: 'outils alimentés par une seule source de vérité',
        },
      ],
      source: 'Source : références clients Keyrus MEA (Omniflow Data avec Twilio Segment).',
    },
    {
      type: 'result',
      heading: 'Résultat',
      icon: 'flag',
      lead: 'Un socle commun qui sert aujourd’hui plus de 15 millions d’utilisateurs dans 8 marchés.',
      items: [
        { icon: 'rocket', title: 'Premier lancement', text: 'Le produit commun a d’abord été lancé en Côte d’Ivoire et au Cameroun.' },
        { icon: 'globe', title: 'Plus de 15 millions d’utilisateurs', text: 'L’app complète dans 6 pays, la marketplace au Maroc et en Égypte.' },
        { icon: 'store', title: '1 app au lieu de 3', text: 'Ligne, Orange Money et services sous une seule marque et une seule connexion, avec la marketplace en natif.' },
        { icon: 'chart-line', title: '70+ parcours mesurés', text: 'Les parcours clés sont suivis de bout en bout, avec une seule logique de tracking pour tous les marchés.' },
      ],
      reflection: 'Une super-app se définit autant par ce qu’on écarte : retirer certains modules a permis de garder l’app rapide sur les réseaux locaux.',
    },
  ],
};

export default { en, fr };
