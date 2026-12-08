import type { Project } from './types';

const links = {
  web: 'https://www.iam.ma/',
  play: 'https://play.google.com/store/apps/details?id=ma.maroctelecom.mtshop',
  ios: 'https://apps.apple.com/app/mt-shop/id6759094401',
};

const en: Project = {
  name: 'Maroc Telecom Website + App',
  company: 'Maroc Telecom',
  kind: 'Website and app',
  start: '2024',
  icon: 'maroc-telecom-tile',
  logo: 'maroc-telecom-white',
  slug: 'maroc-telecom',
  client: 'Maroc Telecom',
  color: '#E00800',
  ink: '#FFFFFF',
  year: '2024',
  title: 'Website and app',
  summary: 'Turning iam.ma from a showcase into a store, and launching MT Shop, Maroc Telecom’s shopping app. I worked on the bid, the scoping and the final design, then led the rollout of the e& red identity.',
  card: 'The new iam.ma and the MT Shop app: plans, fibre, phones and entertainment.',
  tags: ['E-commerce', 'Website and app', 'Rebrand'],
  cover: [{ img: 'mt/home', kind: 'desktop', alt: 'New iam.ma home page' }],
  live: [
    { label: 'iam.ma', href: links.web, kind: 'web' },
    { label: 'App Store', href: links.ios, kind: 'appstore' },
  ],
  role: 'Product Designer, Design Lead',
  meta: [
    { label: 'Role', value: 'Product designer and design lead' },
    { label: 'Team', value: 'Lead designer, product designers, art director, graphic designer' },
    { label: 'Partners', value: 'Keyrus, Liferay and Casanet' },
  ],
  hero: [{ img: 'mt/home', kind: 'desktop', alt: 'The new iam.ma and the MT Shop app in the red identity' }],
  blocks: [
    {
      type: 'business',
      heading: 'The business case',
      icon: 'briefcase-business',
      lead: 'Maroc Telecom wanted iam.ma to sell, not just present offers, and a shopping app of its own.',
      goals: [
        {
          goal: 'Sell online',
          design: 'The shop inside the site: every page ends on an action, and phones show “Add to cart” on the card.',
          metric: 'Online sales',
        },
        {
          goal: 'Make offers easy to compare',
          design: 'One offer card for every product: name, price, the 2 or 3 facts that matter, one action.',
          metric: 'Clicks from an offer to the cart',
        },
        {
          goal: 'Finish more checkouts',
          design: 'A shorter checkout: names split, ID type chosen from a list, the billing address reused for delivery.',
          metric: 'Checkout completion',
        },
        {
          goal: 'Launch in the new e& brand',
          design: '8 core color variables, so the red identity reached every page and screen before launch.',
          metric: 'Time to apply a brand change',
        },
      ],
    },
    {
      type: 'text',
      heading: 'Context',
      icon: 'target',
      lead: 'Maroc Telecom wanted iam.ma to sell, not just present offers: plans, fibre, phones and entertainment bought on the page that presents them.',
      paras: ['The brief: one site for every audience, built for small screens first and merged with the online shop, plus a new shopping app.'],
      points: [
        { icon: 'users', title: '4 audiences', text: 'Individuals, professionals, businesses and the group in one site.' },
        { icon: 'shopping-cart', title: 'The shop inside the site', text: 'Plans, fibre, phones and entertainment bought where they are presented.' },
        { icon: 'smartphone', title: 'Small screens first', text: 'Every page designed for mobile, then extended to desktop.' },
        { icon: 'store', title: 'A new app', text: 'MT Shop, a shopping app of its own.' },
      ],
    },
    {
      type: 'text',
      heading: 'What scoping changed',
      icon: 'messages-square',
      lead: 'Reviewed journeys with digital, marketing, offers, business, e-shop, and IT teams; standardized offer cards around key facts and one clear action, and prioritized search before categories in MT Shop.',
      points: [
        { icon: 'gallery-horizontal', title: 'One banner, fully clickable', text: 'Instead of 3 visuals competing for attention.' },
        { icon: 'tag', title: 'Price first on every offer', text: 'The plan type named, the description moved to the detail page, the promotion easier to see.' },
        { icon: 'smartphone', title: 'Phones show both prices', text: 'The monthly amount and the cash price, with “Add to cart” on the card.' },
        { icon: 'rows-3', title: 'Quick actions in one row', text: 'Scrolling sideways on mobile.' },
        { icon: 'receipt', title: 'One word for bills', text: '“Facture” everywhere, to match the customer app Mon Espace MT.' },
        { icon: 'credit-card', title: 'A shorter checkout', text: 'Names split, ID type chosen from a list, the billing address reused for delivery.' },
      ],
    },
    {
      type: 'decisions',
      heading: 'Key decisions',
      icon: 'git-branch',
      items: [
        {
          tags: ['Offers'],
          title: '1 offer card for every product',
          paras: ['Mobile plans, fibre, phones and entertainment share the same card logic on the web and in the app: name, price, the 2 or 3 facts that matter, one action. People compare offers without relearning the layout.'],
          shots: [
            { img: 'mt/plans', kind: 'desktop', alt: 'Mobile plans with a budget filter' },
            { img: 'mt/catalogue', kind: 'desktop', alt: 'Phone catalogue with brand, budget and storage filters' },
          ],
        },
        {
          tags: ['App'],
          title: 'MT Shop: search first, then categories',
          paras: ['MT Shop opens on a search bar, then offers and categories: fibre, mobile plans, TV, entertainment and phones. The tab bar follows what people buy: home, wifi, plans, smartphones and devices. On each phone, the monthly price sits under the cash price, next to the buy button.'],
          shots: [
            { img: 'mt/app-home', kind: 'phone', alt: 'MT Shop home: search first, then categories' },
            { img: 'mt/app-smartphones', kind: 'phone', alt: 'MT Shop phones, with the monthly price under the cash price' },
          ],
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
          title: 'The home banner',
          asked: 'Room for several campaigns at the top of the home.',
          needed: 'One clear message to act on.',
          chose: 'One banner, clickable everywhere, instead of 3 visuals competing for attention.',
        },
        {
          title: 'Phone prices',
          asked: 'Sell phones with monthly payments.',
          needed: 'To see the real price before deciding.',
          chose: 'Both prices on every phone: the monthly amount and the cash price, with “Add to cart” on the card.',
        },
      ],
    },
    {
      type: 'text',
      heading: 'A new identity',
      icon: 'palette',
      lead: 'I rolled out the e& group red identity across the site and the app.',
      paras: [
        'The first request was a direct swap: blue becomes red, orange becomes black. Applied as is, it was heavy and hard to read. I studied how e& uses its colors on its own products and built a second version on that logic: red for offers, black for actions. We showed both, and Maroc Telecom chose the second.',
        'Structure, journeys and components stayed the same. Only the values changed.',
      ],
      story: { kind: 'compare', imgs: ['mt/home-blue', 'mt/home'], labels: ['Previous identity', 'New identity'], logos: ['mt-old', 'maroc-telecom'] },
    },
    {
      type: 'text',
      heading: 'Design system',
      icon: 'layers',
      lead: '8 core color variables, so updates propagate cleanly across components.',
      paras: ['On the app, the Material color roles kept their names and took the new values.'],
      system: 'mt',
    },
    {
      type: 'screens',
      heading: 'The website',
      icon: 'globe',
      lead: 'From the home to the product page: fibre, plans, phones and entertainment, each ending on an action.',
      shots: [
        { img: 'mt/fibre', kind: 'desktop', alt: 'Wifi fibre page: offers, benefits and how to pay' },
        { img: 'mt/product', kind: 'desktop', alt: 'Product page: storage, color, financing and add-ons' },
        { img: 'mt/service', kind: 'desktop', alt: 'Entertainment service page: passes and how to subscribe' },
      ],
    },
    {
      type: 'screens',
      heading: 'The MT Shop app',
      icon: 'smartphone',
      iconImg: 'mt-shop',
      navImg: 'mt-shop-glyph',
      lead: 'Wifi, plans, devices and entertainment, in the new identity.',
      shots: [
        { img: 'mt/app-wifi', kind: 'phone', alt: 'Wifi: fibre, ADSL and 4G box' },
        { img: 'mt/app-plans', kind: 'phone', alt: 'Mobile plans' },
        { img: 'mt/app-devices', kind: 'phone', alt: 'Connected devices and accessories' },
        { img: 'mt/app-entertainment', kind: 'phone', alt: 'Entertainment' },
      ],
    },
    {
      type: 'result',
      heading: 'Result',
      icon: 'flag',
      lead: 'iam.ma now sells online, and MT Shop went live in the new identity.',
      items: [
        { icon: 'globe', title: 'iam.ma relaunched', text: 'Individuals, professionals, businesses and the group in one site, with the shop inside.' },
        { icon: 'store', title: 'MT Shop live', text: 'Available on the App Store.' },
        { icon: 'palette', title: 'A new identity on web and app', text: 'Rolled out through variables, without redesigning a screen.' },
        { icon: 'check-check', title: 'The client chose the second palette', text: 'Red for offers, black for actions.' },
      ],
      reflection: 'A rebrand is a set of choices, not a color swap—showing both directions side by side resolved decisions faster than debate.',
    },
  ],
};

const fr: Project = {
  ...en,
  name: 'Site + app Maroc Telecom',
  kind: 'Site web et app',
  title: 'Site web et app',
  year: '2024',
  summary: 'Faire de iam.ma une boutique, et plus seulement une vitrine, et lancer MT Shop, l’app d’achat de Maroc Telecom. J’ai travaillé sur l’appel d’offres, le cadrage et le design final, puis dirigé le déploiement de l’identité rouge e&.',
  card: 'Le nouveau iam.ma et l’app MT Shop : forfaits, fibre, téléphones et divertissement.',
  tags: ['E-commerce', 'Site et app', 'Rebranding'],
  meta: [
    { label: 'Rôle', value: 'Product designer et design lead' },
    { label: 'Équipe', value: 'Lead designer, product designers, directeur artistique, graphiste' },
    { label: 'Partenaires', value: 'Keyrus, Liferay et Casanet' },
  ],
  hero: [{ img: 'mt/home', kind: 'desktop', alt: 'Le nouveau iam.ma et l’app MT Shop dans l’identité rouge' }],
  blocks: [
    {
      type: 'business',
      heading: 'Le cas business',
      icon: 'briefcase-business',
      lead: 'Maroc Telecom voulait que iam.ma vende, et pas seulement qu’il présente les offres, et une app d’achat à part entière.',
      goals: [
        {
          goal: 'Vendre en ligne',
          design: 'La boutique dans le site : chaque page finit sur une action, et les téléphones affichent « Ajouter au panier » sur la carte.',
          metric: 'Ventes en ligne',
        },
        {
          goal: 'Des offres faciles à comparer',
          design: 'Une seule carte d’offre pour tous les produits : nom, prix, les 2 ou 3 infos qui comptent, une action.',
          metric: 'Clics de l’offre au panier',
        },
        {
          goal: 'Plus de commandes finalisées',
          design: 'Un tunnel plus court : nom et prénom séparés, type de pièce d’identité dans une liste, adresse de facturation reprise pour la livraison.',
          metric: 'Commandes menées à terme',
        },
        {
          goal: 'Lancer avec la nouvelle marque e&',
          design: '8 variables couleur principales, pour que l’identité rouge arrive sur chaque page et chaque écran avant le lancement.',
          metric: 'Délai pour appliquer un changement de marque',
        },
      ],
    },
    {
      type: 'text',
      heading: 'Contexte',
      icon: 'target',
      lead: 'Maroc Telecom voulait que iam.ma vende, et pas seulement qu’il présente les offres : forfaits, fibre, téléphones et divertissement s’achètent sur la page qui les présente.',
      paras: ['Le brief : un seul site pour tous les publics, pensé d’abord pour les petits écrans et fusionné avec la boutique en ligne, plus une nouvelle app d’achat.'],
      points: [
        { icon: 'users', title: '4 publics', text: 'Particuliers, professionnels, entreprises et groupe dans un seul site.' },
        { icon: 'shopping-cart', title: 'La boutique dans le site', text: 'Forfaits, fibre, téléphones et divertissement achetés là où ils sont présentés.' },
        { icon: 'smartphone', title: 'Les petits écrans d’abord', text: 'Chaque page conçue pour le mobile, puis étendue au desktop.' },
        { icon: 'store', title: 'Une nouvelle app', text: 'MT Shop, une app d’achat à part entière.' },
      ],
    },
    {
      type: 'text',
      heading: 'Ce que le cadrage a changé',
      icon: 'messages-square',
      lead: 'Parcours revus avec les équipes digital, marketing, offres, entreprises, e-shop et IT ; cartes d’offres unifiées autour des infos clés et d’une action claire, et recherche mise en avant avant les catégories sur MT Shop.',
      points: [
        { icon: 'gallery-horizontal', title: 'Une seule bannière, cliquable en entier', text: 'Au lieu de 3 visuels qui se disputent l’attention.' },
        { icon: 'tag', title: 'Le prix d’abord sur chaque offre', text: 'Le type de forfait nommé, la description déplacée vers le détail, la promotion plus visible.' },
        { icon: 'smartphone', title: '2 prix pour les téléphones', text: 'Le montant mensuel et le prix comptant, avec « Ajouter au panier » sur la carte.' },
        { icon: 'rows-3', title: 'Les actions rapides sur une ligne', text: 'Défilement horizontal sur mobile.' },
        { icon: 'receipt', title: 'Un seul mot pour les factures', text: '« Facture » partout, comme dans l’app client Mon Espace MT.' },
        { icon: 'credit-card', title: 'Un tunnel d’achat plus court', text: 'Nom et prénom séparés, type de pièce d’identité dans une liste, adresse de facturation reprise pour la livraison.' },
      ],
    },
    {
      type: 'decisions',
      heading: 'Décisions clés',
      icon: 'git-branch',
      items: [
        {
          tags: ['Offres'],
          title: '1 carte d’offre pour chaque produit',
          paras: ['Forfaits mobiles, fibre, téléphones et divertissement partagent la même logique de carte sur le site et dans l’app : nom, prix, les 2 ou 3 informations utiles, une action. On compare les offres sans réapprendre la mise en page.'],
          shots: [
            { img: 'mt/plans', kind: 'desktop', alt: 'Forfaits mobiles avec filtre par budget' },
            { img: 'mt/catalogue', kind: 'desktop', alt: 'Catalogue de téléphones avec filtres marque, budget et stockage' },
          ],
        },
        {
          tags: ['App'],
          title: 'MT Shop : la recherche d’abord, puis les catégories',
          paras: ['MT Shop s’ouvre sur une barre de recherche, puis les offres et les catégories : fibre, forfaits mobiles, TV, divertissement et smartphones. La barre d’onglets suit ce que les clients achètent : accueil, wifi, forfaits, smartphones et objets. Sur chaque smartphone, le prix par mois s’affiche sous le prix comptant, à côté du bouton d’achat.'],
          shots: [
            { img: 'mt/app-home', kind: 'phone', alt: 'Accueil MT Shop : la recherche d’abord, puis les catégories' },
            { img: 'mt/app-smartphones', kind: 'phone', alt: 'Téléphones dans MT Shop, avec le prix mensuel sous le prix comptant' },
          ],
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
          title: 'La bannière d’accueil',
          asked: 'De la place pour plusieurs campagnes en haut de l’accueil.',
          needed: 'Un message clair, sur lequel agir.',
          chose: 'Une seule bannière, cliquable partout, au lieu de 3 visuels qui se disputent l’attention.',
        },
        {
          title: 'Le prix des téléphones',
          asked: 'Vendre les téléphones avec un paiement mensuel.',
          needed: 'Voir le vrai prix avant de décider.',
          chose: 'Les 2 prix sur chaque téléphone : la mensualité et le prix comptant, avec « Ajouter au panier » sur la carte.',
        },
      ],
    },
    {
      type: 'text',
      heading: 'Une nouvelle identité',
      icon: 'palette',
      lead: 'Déploiement de la nouvelle identité rouge du groupe e& sur le site et l’app.',
      paras: [
        'La première demande était un remplacement direct : le bleu devient rouge, l’orange devient noir. Appliqué tel quel, le résultat était lourd et difficile à lire. J’ai étudié l’usage des couleurs sur les produits d’e& et construit une seconde version sur cette logique : le rouge pour les offres, le noir pour les actions. Nous avons présenté les deux, et Maroc Telecom a choisi la seconde.',
        'Structure, parcours et composants sont restés les mêmes. Seules les valeurs ont changé.',
      ],
      story: { kind: 'compare', imgs: ['mt/home-blue', 'mt/home'], labels: ['Ancienne identité', 'Nouvelle identité'], logos: ['mt-old', 'maroc-telecom'] },
    },
    {
      type: 'text',
      heading: 'Design system',
      icon: 'layers',
      lead: '8 variables couleur principales, pour répercuter les changements proprement.',
      paras: ['Dans l’app, les rôles de couleur Material ont gardé leurs noms et pris les nouvelles valeurs.'],
      system: 'mt',
    },
    {
      type: 'screens',
      heading: 'Le site',
      icon: 'globe',
      lead: 'De l’accueil à la fiche produit : fibre, forfaits, téléphones et divertissement, chaque page finit sur une action.',
      shots: [
        { img: 'mt/fibre', kind: 'desktop', alt: 'Page Wifi Fibre : offres, avantages et modes de paiement' },
        { img: 'mt/product', kind: 'desktop', alt: 'Fiche produit : stockage, couleur, financement et options' },
        { img: 'mt/service', kind: 'desktop', alt: 'Page d’un service de divertissement : pass et abonnement' },
      ],
    },
    {
      type: 'screens',
      heading: 'L’app MT Shop',
      icon: 'smartphone',
      iconImg: 'mt-shop',
      navImg: 'mt-shop-glyph',
      lead: 'Wifi, forfaits, appareils et divertissement, dans la nouvelle identité.',
      shots: [
        { img: 'mt/app-wifi', kind: 'phone', alt: 'Wifi : fibre, ADSL et box 4G' },
        { img: 'mt/app-plans', kind: 'phone', alt: 'Forfaits mobiles' },
        { img: 'mt/app-devices', kind: 'phone', alt: 'Objets connectés et accessoires' },
        { img: 'mt/app-entertainment', kind: 'phone', alt: 'Divertissement' },
      ],
    },
    {
      type: 'result',
      heading: 'Résultat',
      icon: 'flag',
      lead: 'iam.ma vend désormais en ligne, et MT Shop est en ligne avec la nouvelle identité.',
      items: [
        { icon: 'globe', title: 'iam.ma relancé', text: 'Particuliers, professionnels, entreprises et groupe dans un seul site, avec la boutique intégrée.' },
        { icon: 'store', title: 'MT Shop en ligne', text: 'Disponible sur l’App Store.' },
        { icon: 'palette', title: 'Une nouvelle identité sur le site et l’app', text: 'Déployée par les variables, sans redessiner un écran.' },
        { icon: 'check-check', title: 'Le client a choisi la seconde palette', text: 'Le rouge pour les offres, le noir pour les actions.' },
      ],
      reflection: 'Un rebranding est une suite de choix, pas un simple échange de couleurs : confronter les deux options a permis de trancher plus vite que n’importe quel argument.',
    },
  ],
};

export default { en, fr };
