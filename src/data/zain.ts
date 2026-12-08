import type { Project } from './types';

const appStore = 'https://apps.apple.com/tn/app/zain-bahrain/id594243362';

const en: Project = {
  name: 'Zain Bahrain App',
  company: 'Zain Bahrain',
  kind: 'Super app',
  start: '2024',
  icon: 'zain-app',
  slug: 'zain-bahrain',
  client: 'Zain Bahrain',
  color: '#00696F',
  ink: '#FFFFFF',
  year: '2024 to today',
  title: 'Super app',
  summary: 'Zain Bahrain’s super app: telecom, payments, shopping and entertainment in one place, for consumer, business and high-end customers. As the sole product designer, I designed it end to end.',
  card: 'Bills, payments, shop and tickets in one app, with a theme for each customer segment.',
  tags: ['Super app', 'Payments', 'Design system'],
  cover: [{ img: 'zain/home', kind: 'phone', alt: 'Zain home, Consumers theme' }],
  live: [{ label: 'App Store', href: appStore, kind: 'appstore' }],
  role: 'Product Designer',
  meta: [
    { label: 'Role', value: 'Sole product designer' },
    { label: 'Team', value: 'Art director, graphic designer, product and engineering teams' },
    { label: 'Scope', value: 'Mobile app, design system, content run from the back office' },
  ],
  hero: [{ img: 'zain/home', kind: 'phone', alt: 'The Zain Bahrain app in a hand, with the bill and quick actions' }],
  blocks: [
    {
      type: 'business',
      heading: 'The business case',
      icon: 'briefcase-business',
      lead: 'Zain Bahrain wanted to modernise its app and sell more inside it, and to let its business and marketing teams change it without waiting for developers.',
      goals: [
        {
          goal: 'Sell more inside the app',
          design: 'One payment flow for recharges, bills, passes, shop items and tickets. “Recharge & subscribe” tops up and buys in one step.',
          metric: 'Purchase completion',
          img: 'zain/shop',
        },
        {
          goal: 'Get bills paid on time',
          design: 'Autopay in one tap, and the last-used payment method as the default.',
          metric: 'On-time payments',
          img: 'zain/my-bill',
        },
        {
          goal: 'Marketing moves without developers',
          design: 'Home blocks, banners, alerts and payment methods set per segment from the Control Tower.',
          metric: 'Time from idea to a live offer',
          img: 'zain/home',
        },
        {
          goal: 'One app for 3 customer segments',
          design: 'Consumers, Business and High-end themes as variable modes of one component set.',
          metric: 'Engagement per segment',
          img: 'zain/home-business',
        },
      ],
    },
    {
      type: 'text',
      heading: 'The brief',
      icon: 'target',
      lead: 'Zain Bahrain wanted one app for telecom, commerce and entertainment, to sell more inside the app, and to let its business and marketing teams change it without waiting for developers.',
      points: [
        { icon: 'zap', title: 'Fewer taps', text: 'On every journey, from paying a bill to buying a pass.' },
        { icon: 'layout-dashboard', title: 'Content without a release', text: 'Offers, banners and navigation managed from a back office.' },
        { icon: 'user-round', title: 'A home for each customer', text: 'The first screen adapts to the plan and the segment.' },
        { icon: 'gauge', title: 'Fast on every screen', text: 'Under 2 seconds to load.' },
      ],
      story: { kind: 'evolution', splash: { logo: 'zain-bahrain-white', from: '#23AEB7', to: '#034146' }, imgs: ['zain/home-old', 'zain/home-r1', 'zain/home'], labels: ['Previous app', 'Release 1', 'Release 2'], texts: ['The app before the redesign: a long home and services spread over 5 tabs.', 'A new home built around the customer’s line, bill and quick actions.', 'A lighter home with more room for offers, in the new identity.'] },
    },
    {
      type: 'text',
      heading: 'Constraints',
      icon: 'puzzle',
      lead: 'Every screen had to support multiple account types and customers managing several lines.',
      points: [
        { icon: 'users', title: '5 account types', text: 'Guests, non-Zain, prepaid, postpaid and hybrid users each see different content, actions and ways to pay.' },
        { icon: 'smartphone', title: 'Several lines per customer', text: 'Customers switch the active line from the home, then pay for one number or a whole contract.' },
        { icon: 'coins', title: 'Local rules', text: 'Bahraini dinar with 3 decimals, a charity donation inside the payment, BenefitPay as the local default.' },
        { icon: 'plug', title: 'Uneven APIs', text: 'Native screens where the APIs were ready, web views where they were not, with no visible switch.' },
        { icon: 'sliders-horizontal', title: 'Business control', text: 'Every home block, quick action and banner can be set for each segment.' },
      ],
    },
    {
      type: 'decisions',
      heading: 'Key decisions',
      icon: 'git-branch',
      items: [
        {
          tags: ['Navigation'],
          title: 'Five navigation tabs ordered by highest-frequency tasks',
          paras: ['Home, My Bill, My Zain, Shop and My Profile. Paying and checking usage sit one tap away. My Zain, the hub for plans, add-ons and services, takes the center of the bar.'],
          shots: [{ img: 'zain/my-zain', kind: 'phone', alt: 'My Zain screen with plan, usage and services' }],
        },
        {
          tags: ['Theming', 'Design system'],
          title: 'Multiple segments and themes powered by shared components',
          live: 'segments',
          paras: [
            'Consumers, Business and High-end customers each get their own look, applied from the customer’s segment at login. Try it below.',
            'Colors come from the Zain group brand book. For Consumers we proposed 2 gradients, Azure Waters and Jade Horizon, and Zain chose Jade Horizon, the closest to its brand. Business uses Midnight Sky. The brand book had no gradient for a premium tier, so we created a black one for High-end.',
          ],
        },
        {
          tags: ['Payments'],
          title: 'One unified payment flow for recharges, bills, passes, shop items, and tickets',
          bullets: [
            'BenefitPay, Apple Pay, cards, mobile balance or the monthly bill, depending on the account type.',
            'The default method is the last one used, or the one set by Zain.',
            'Customers with several lines set a different amount for each number.',
            'Not enough balance for a pass? “Recharge & subscribe” tops up and buys in one step.',
            'Autopay turns on in one tap, so recurring bills get paid on time.',
          ],
          shots: [{ img: 'zain/my-bill', kind: 'phone', alt: 'My Bill screen with line selector, bill summary and payment methods' }],
        },
        {
          tags: ['Release 2'],
          title: 'A lighter home screen in Release 2',
          paras: ['Zain asked for more room for offers. We moved promotions to horizontal banners, turned hot offers into a grid of 4 and removed 2 cards. Fewer cards also meant fewer API calls on the screen everyone opens first.'],
          shots: [
            { img: 'zain/home-r1', kind: 'phone', alt: 'Home of the first release' },
            { img: 'zain/home', kind: 'phone', alt: 'Home of the second release' },
          ],
        },
        {
          tags: ['Back office'],
          title: 'Content updates managed without shipping a new app release',
          paras: ['Home blocks, quick actions per segment, banners, shop categories and in-app alerts are all managed from the Control Tower. Alerts for an expired line or bundle stack one at a time, the most urgent first, and each one leads straight to the fix: pay, recharge or renew. Marketing launches an offer the same day, with no app release.'],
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
          title: 'More offers on the home',
          asked: 'More room for offers on the first screen.',
          needed: 'A first screen that loads fast.',
          chose: 'Horizontal banners, hot offers in a grid of 4, and 2 cards removed: more offers, fewer API calls.',
          img: 'zain/home',
        },
        {
          title: 'APIs not all ready',
          asked: 'Every journey live in the first release.',
          needed: 'One app that feels the same everywhere.',
          chose: 'Native screens where the APIs were ready, web views elsewhere, with no visible switch.',
        },
        {
          title: 'A premium tier',
          asked: 'A distinct look for High-end customers.',
          needed: 'To recognise Zain on every screen.',
          chose: 'We created a black gradient, since the brand book had none for a premium tier.',
          img: 'zain/home-highend',
        },
      ],
    },
    {
      type: 'screens',
      heading: 'Shop and profile',
      icon: 'shopping-bag',
      lead: 'One marketplace inside the app: telecom passes, entertainment, gift cards, devices and local events.',
      paras: ['Sections fill themselves from recommendations, from what is popular or trending, or from picks by the Zain team. Event tickets are bought in the app and scanned at the door.'],
      shots: [
        { img: 'zain/shop', kind: 'phone', alt: 'Shop screen with passes, entertainment, gift cards, devices and events' },
        { img: 'zain/my-profile', kind: 'phone', alt: 'My Profile screen with account, saved cards, autopay and managed numbers' },
      ],
    },
    {
      type: 'text',
      heading: 'Design system',
      icon: 'layers',
      lead: 'One component set with segment themes handled as variable modes rather than duplicated libraries.',
      paras: ['Gradients reference other colors, and the header artwork switches through a variable, so no component is duplicated for a segment.'],
      system: 'zain',
    },
    {
      type: 'measured',
      heading: 'Measured',
      icon: 'chart-line',
      lead: 'Zain owns its data. Every event is collected and ready to analyse within seconds.',
      items: [
        {
          value: '200K',
          label: 'events collected every day',
        },
        {
          value: '15s',
          label: 'from an event to analysis',
        },
        {
          value: '50+',
          label: 'customer journeys tracked end to end',
        },
      ],
      source: 'Source: Keyrus MEA client references (Omniflow Data).',
    },
    {
      type: 'result',
      heading: 'Result',
      icon: 'flag',
      lead: 'Release 1 is live, with Release 2 rolling out in phases.',
      items: [
        { icon: 'rocket', title: 'First release live', text: 'Account, bills, payments, shop and tickets in one app.' },
        { icon: 'palette', title: 'A new identity, 3 themes', text: 'The second release brings the new brand to every screen through the same components.' },
        { icon: 'sliders-horizontal', title: 'Changes without a release', text: 'Offers, banners, alerts and payment methods are set per segment from the back office.' },
        { icon: 'chart-line', title: '50+ journeys measured', text: 'Key journeys are tracked end to end, on data that Zain owns.' },
      ],
      reflection: 'Design theme logic before screens—once segments live as variable modes, adopting a new brand becomes a value update rather than a redesign.',
    },
  ],
};

const fr: Project = {
  ...en,
  name: 'App Zain Bahrain',
  kind: 'Super app',
  year: '2024 à aujourd’hui',
  title: 'Super app',
  summary: 'La super app de Zain Bahrain : télécom, paiements, shopping et divertissement au même endroit, pour les clients grand public, entreprises et haut de gamme. Seul product designer du projet, je l’ai conçue de bout en bout.',
  card: 'Factures, paiements, boutique et billets dans une seule app, avec un thème par segment de clients.',
  tags: ['Super app', 'Paiements', 'Design system'],
  cover: [{ img: 'zain/home', kind: 'phone', alt: 'Accueil Zain, thème Consumers' }],
  meta: [
    { label: 'Rôle', value: 'Seul product designer' },
    { label: 'Équipe', value: 'Directeur artistique, graphiste, équipes produit et développement' },
    { label: 'Périmètre', value: 'App mobile, design system, contenus pilotés depuis le back office' },
  ],
  hero: [{ img: 'zain/home', kind: 'phone', alt: 'L’app Zain Bahrain en main, avec la facture et les actions rapides' }],
  blocks: [
    {
      type: 'business',
      heading: 'Le cas business',
      icon: 'briefcase-business',
      lead: 'Zain Bahrain voulait moderniser son app et vendre davantage dedans, et permettre à ses équipes business et marketing de la faire évoluer sans attendre les développeurs.',
      goals: [
        {
          goal: 'Vendre plus dans l’app',
          design: 'Un seul parcours de paiement pour recharges, factures, pass, boutique et billets. « Recharge & subscribe » recharge et achète en une étape.',
          metric: 'Achats menés à terme',
          img: 'zain/shop',
        },
        {
          goal: 'Des factures payées à temps',
          design: 'Le paiement automatique en un geste, et le dernier moyen utilisé proposé par défaut.',
          metric: 'Paiements à l’échéance',
          img: 'zain/my-bill',
        },
        {
          goal: 'Le marketing avance sans développeurs',
          design: 'Blocs de l’accueil, bannières, alertes et moyens de paiement réglés par segment depuis la Control Tower.',
          metric: 'Délai entre l’idée et l’offre en ligne',
          img: 'zain/home',
        },
        {
          goal: 'Une app pour 3 segments de clients',
          design: 'Thèmes Consumers, Business et High-end en modes de variables d’un seul jeu de composants.',
          metric: 'Engagement par segment',
          img: 'zain/home-business',
        },
      ],
    },
    {
      type: 'text',
      heading: 'Le brief',
      icon: 'target',
      lead: 'Zain Bahrain voulait une seule app pour la télécom, le commerce et le divertissement, pour vendre davantage dans l’app, et pour que ses équipes business et marketing puissent la faire évoluer sans attendre les développeurs.',
      points: [
        { icon: 'zap', title: 'Moins de gestes', text: 'Sur chaque parcours, du paiement d’une facture à l’achat d’un pass.' },
        { icon: 'layout-dashboard', title: 'Des contenus sans nouvelle version', text: 'Offres, bannières et navigation gérées depuis un back office.' },
        { icon: 'user-round', title: 'Un accueil pour chaque client', text: 'Le premier écran s’adapte au forfait et au segment.' },
        { icon: 'gauge', title: 'Rapide sur chaque écran', text: 'Moins de 2 secondes de chargement.' },
      ],
      story: { kind: 'evolution', splash: { logo: 'zain-bahrain-white', from: '#23AEB7', to: '#034146' }, imgs: ['zain/home-old', 'zain/home-r1', 'zain/home'], labels: ['Ancienne app', 'Version 1', 'Version 2'], texts: ['L’app avant la refonte : un long accueil et des services répartis sur 5 onglets.', 'Un nouvel accueil construit autour de la ligne, de la facture et des actions rapides du client.', 'Un accueil allégé, avec plus de place pour les offres, dans la nouvelle identité.'] },
    },
    {
      type: 'text',
      heading: 'Contraintes',
      icon: 'puzzle',
      lead: 'Chaque écran devait s’adapter à différents types de comptes et aux clients gérant plusieurs lignes.',
      points: [
        { icon: 'users', title: '5 types de comptes', text: 'Invités, non-clients Zain, prépayés, postpayés et hybrides voient des contenus, des actions et des moyens de paiement différents.' },
        { icon: 'smartphone', title: 'Plusieurs lignes par client', text: 'Le client change de ligne active depuis l’accueil, puis paie pour un numéro ou pour tout un contrat.' },
        { icon: 'coins', title: 'Des règles locales', text: 'Dinar bahreïni à 3 décimales, don caritatif dans le paiement, BenefitPay par défaut.' },
        { icon: 'plug', title: 'Des API inégales', text: 'Des écrans natifs là où les API étaient prêtes, des web views ailleurs, sans changement visible.' },
        { icon: 'sliders-horizontal', title: 'La main au métier', text: 'Chaque bloc de l’accueil, action rapide et bannière se règle par segment.' },
      ],
    },
    {
      type: 'decisions',
      heading: 'Décisions clés',
      icon: 'git-branch',
      items: [
        {
          tags: ['Navigation'],
          title: 'Cinq onglets ordonnés selon les actions les plus fréquentes',
          paras: ['Accueil, My Bill, My Zain, Shop et My Profile. Payer et suivre sa consommation sont à un geste. My Zain, le centre des forfaits, options et services, occupe le milieu de la barre.'],
          shots: [{ img: 'zain/my-zain', kind: 'phone', alt: 'Écran My Zain avec forfait, consommation et services' }],
        },
        {
          tags: ['Thèmes', 'Design system'],
          title: 'Plusieurs segments et thèmes appuyés sur les mêmes composants',
          live: 'segments',
          paras: [
            'Les clients Consumers, Business et High-end ont chacun leur apparence, appliquée à la connexion selon leur segment. Essayez ci-dessous.',
            'Les couleurs viennent de la charte du groupe Zain. Pour Consumers, nous avons proposé 2 dégradés, Azure Waters et Jade Horizon ; Zain a choisi Jade Horizon, le plus proche de sa marque. Business utilise Midnight Sky. La charte n’avait pas de dégradé pour une offre premium : nous en avons créé un noir pour High-end.',
          ],
        },
        {
          tags: ['Paiements'],
          title: 'Un parcours de paiement unique pour recharges, factures, pass, boutique et billets',
          bullets: [
            'BenefitPay, Apple Pay, carte, solde mobile ou facture mensuelle, selon le type de compte.',
            'Le moyen par défaut est le dernier utilisé, ou celui défini par Zain.',
            'Avec plusieurs lignes, le client choisit un montant pour chaque numéro.',
            'Solde insuffisant pour un pass ? « Recharge & subscribe » recharge et achète en une étape.',
            'Le paiement automatique s’active en un geste, pour que les factures récurrentes soient payées à temps.',
          ],
          shots: [{ img: 'zain/my-bill', kind: 'phone', alt: 'Écran My Bill avec choix de la ligne, résumé de facture et moyens de paiement' }],
        },
        {
          tags: ['Version 2'],
          title: 'Un écran d’accueil allégé pour la deuxième version',
          paras: ['Zain voulait plus de place pour les offres. Nous avons passé les promotions en bannières horizontales, regroupé les offres du moment en une grille de 4 et retiré 2 cartes. Moins de cartes, c’est aussi moins d’appels API sur l’écran que tout le monde ouvre en premier.'],
          shots: [
            { img: 'zain/home-r1', kind: 'phone', alt: 'Accueil de la première version' },
            { img: 'zain/home', kind: 'phone', alt: 'Accueil de la seconde version' },
          ],
        },
        {
          tags: ['Back office'],
          title: 'Gestion des contenus sans attendre une nouvelle mise à jour d’app',
          paras: ['Blocs de l’accueil, actions rapides par segment, bannières, catégories de la boutique et alertes dans l’app se gèrent depuis la Control Tower. Les alertes de ligne ou de forfait expirés s’affichent une par une, la plus urgente d’abord, et chacune mène directement à la solution : payer, recharger ou renouveler. Le marketing lance une offre le jour même, sans nouvelle version de l’app.'],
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
          title: 'Plus d’offres sur l’accueil',
          asked: 'Plus de place pour les offres sur le premier écran.',
          needed: 'Un premier écran qui charge vite.',
          chose: 'Bannières horizontales, offres phares en grille de 4, et 2 cartes retirées : plus d’offres, moins d’appels API.',
          img: 'zain/home',
        },
        {
          title: 'Des API pas toutes prêtes',
          asked: 'Tous les parcours en ligne dès la première version.',
          needed: 'Une app qui se ressemble partout.',
          chose: 'Des écrans natifs là où les API étaient prêtes, des web views ailleurs, sans changement visible.',
        },
        {
          title: 'Un niveau premium',
          asked: 'Une apparence à part pour les clients High-end.',
          needed: 'Reconnaître Zain sur chaque écran.',
          chose: 'Nous avons créé un dégradé noir, la charte n’en prévoyant aucun pour un niveau premium.',
          img: 'zain/home-highend',
        },
      ],
    },
    {
      type: 'screens',
      heading: 'Boutique et profil',
      icon: 'shopping-bag',
      lead: 'Une marketplace dans l’app : pass télécom, divertissement, cartes cadeaux, appareils et événements locaux.',
      paras: ['Les sections se remplissent à partir des recommandations, de ce qui est populaire ou tendance, ou d’une sélection de l’équipe Zain. Les billets d’événements s’achètent dans l’app et se scannent à l’entrée.'],
      shots: [
        { img: 'zain/shop', kind: 'phone', alt: 'Écran Shop avec pass, divertissement, cartes cadeaux, appareils et événements' },
        { img: 'zain/my-profile', kind: 'phone', alt: 'Écran My Profile avec compte, cartes enregistrées, paiement automatique et numéros gérés' },
      ],
    },
    {
      type: 'text',
      heading: 'Design system',
      icon: 'layers',
      lead: 'Un seul jeu de composants avec les thèmes de segments gérés comme des modes de variables, sans dupliquer la bibliothèque.',
      paras: ['Les dégradés font référence à d’autres couleurs et le motif de l’en-tête change par une variable : aucun composant n’est dupliqué pour un segment.'],
      system: 'zain',
    },
    {
      type: 'measured',
      heading: 'Mesuré',
      icon: 'chart-line',
      lead: 'Zain détient ses données. Chaque événement est collecté et prêt à analyser en quelques secondes.',
      items: [
        {
          value: '200K',
          label: 'événements collectés chaque jour',
        },
        {
          value: '15 s',
          label: 'entre un événement et son analyse',
        },
        {
          value: '50+',
          label: 'parcours clients suivis de bout en bout',
        },
      ],
      source: 'Source : références clients Keyrus MEA (Omniflow Data).',
    },
    {
      type: 'result',
      heading: 'Résultat',
      icon: 'flag',
      lead: 'La première version est en ligne et la seconde se déploie par étapes.',
      items: [
        { icon: 'rocket', title: 'Première version en ligne', text: 'Compte, factures, paiements, boutique et billetterie dans une seule app.' },
        { icon: 'palette', title: 'Une nouvelle identité, 3 thèmes', text: 'La seconde version applique la nouvelle marque à chaque écran avec les mêmes composants.' },
        { icon: 'sliders-horizontal', title: 'Des changements sans nouvelle version', text: 'Offres, bannières, alertes et moyens de paiement se règlent par segment depuis le back office.' },
        { icon: 'chart-line', title: '50+ parcours mesurés', text: 'Les parcours clés sont suivis de bout en bout, sur des données qui appartiennent à Zain.' },
      ],
      reflection: 'Concevez la logique de thèmes avant les écrans : dès que les segments sont des variables, changer d’identité devient un réglage de valeurs, pas une refonte.',
    },
  ],
};

export default { en, fr };
