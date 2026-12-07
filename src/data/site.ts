import type { Lang, Project } from './types';
import zain from './zain';
import omniflow from './omniflow';
import maxit from './maxit';
import mt from './maroc-telecom';

export const LANGS: Lang[] = ['en', 'fr'];

const order = [maxit, zain, omniflow, mt];
export const projects = (lang: Lang): Project[] => order.map((p) => p[lang]);
export const project = (lang: Lang, slug: string) => projects(lang).find((p) => p.slug === slug)!;

// Confidential case studies: only what the home card shows is public. The case study itself is built from
// src/data/private (not in the repository) and encrypted by scripts/seal.mjs.
export type Locked = { slug: string; name: string; company: string; kind: string; start: string; icon: string; logo: string };
export const locked = (lang: Lang): Locked[] => [
  { slug: 'inscribe', name: 'Inscribe AI', company: 'Inscribe AI', kind: lang === 'fr' ? 'Plateforme d’IA juridique' : 'Legal AI platform', start: '2025', icon: 'inscribe-app', logo: 'inscribe-white' },
];

export const CONTACT = {
  email: 'louaybnh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/louaybnh',
};

// Real token values from the Zain design system file (Colors collection).
export const zainModes = [
  { id: 'consumers', name: 'Consumers', img: 'zain/home', primary: '#33666B', tertiary: '#00696F', container: '#B8ECF1', swirl: 'Default' },
  { id: 'business', name: 'Business', img: 'zain/home-business', primary: '#60578D', tertiary: '#2156CA', container: '#E6DEFF', swirl: 'business' },
  { id: 'highend', name: 'High-end', img: 'zain/home-highend', primary: '#090A0A', tertiary: '#4C4C4C', container: '#E4E2E1', swirl: 'VIP' },
];

export const t = {
  en: {
    meta: {
      title: 'Louay Ben Hassine, Lead Product Designer',
      description: 'Louay Ben Hassine, Lead Product Designer for telco, fintech and marketplace products: super apps, wallets, e-commerce and design systems.',
    },
    nav: { work: 'Work', systems: 'Systems', about: 'About', contact: 'Contact', cta: 'Get in touch', switch: 'Français', switchLabel: 'Lire en français', skip: 'Skip to content', home: 'Louay Ben Hassine, home' },
    hero: {
      h1a: 'Louay Ben Hassine',
      h1b: 'Lead Product Designer',
      lead: 'I design telco, fintech and marketplace products that stay simple as they grow.',
      facts: ['6+ years in product design', 'Keyrus MEA, Tunis', 'Operators across the Middle East and Africa'],
      primary: 'See the work',
      secondary: 'Download CV',
      cv: '/cv/Louay-Ben-Hassine-CV-EN.pdf',
      available: 'Open to lead and senior product design roles',
      copy: 'Copy email',
      copied: 'Email copied',
      role: 'Lead Product Designer at Keyrus MEA. UI designer with a graphic design background.',
    },
    work: { heading: 'Selected work', count: '4 projects, 2022 to today', jump: 'See the work', intro: '', open: 'Read the case study' },
    systems: {
      heading: 'One component, many brands',
      lead: 'Every project here had to carry more than one look: segments, modes, client brands. The rule stayed the same each time: a brand change touches values, never structure.',
      try: 'Switch the Zain customer segment',
      tokens: 'Values that change',
      steps: [
        { name: 'Max it', text: 'First atoms, molecules and organisms, and a custom palette on Material 3.' },
        { name: 'Zain Bahrain', text: 'My first full variable system: colors, sizes and text, in 3 segment modes.' },
        { name: 'Maroc Telecom', text: 'A UI kit with no variables, rebuilt as 8 color variables for a rebrand.' },
        { name: 'Omniflow', text: 'Semantic tokens for B2C and B2B themes, with a guide for designers and developers.' },
      ],
    },
    approach: {
      nums: [
        { v: '6+', l: 'years in product design' },
        { v: '15M+', l: 'users on Max it' },
        { v: '8', l: 'markets, one product' },
        { v: '3', l: 'telecom operators' },
      ],
    },
    about: {
      heading: 'About',
      nums: [{ v: '6+', l: 'years in product design' }, { v: '4', l: 'products in this portfolio' }, { v: '8', l: 'markets on Max it' }, { v: '3', l: 'languages: Arabic, French, English' }],
      paras: [
        'I’m Louay, a Lead Product Designer focused on scalable systems, clarity, and cross-market execution.',
        'I turn complex business requirements and multi-market constraints into clear, cohesive digital products. From early problem framing to engineering handoff, I make intricate workflows feel straightforward across regions, user segments, and languages.',
      ],
      ai: 'My workflow combines hands-on craft with practical AI—using Claude to pressure-test logic, structure research, and refine UX copy, and Gemini to explore visual directions quickly.',
      clients: 'Clients',
      clientsText: 'Orange, Zain, Maroc Telecom',
      do: 'What I do',
      doList: ['Telco super apps', 'Wallets and payments', 'Marketplaces and e-commerce', 'Design systems', 'Design leadership', 'Engineering handoff'],
      exp: 'Experience',
      expList: [
        { role: 'Lead Product Designer', org: 'Keyrus MEA', when: '2021–present' },
        { role: 'UX/UI & graphic designer', org: 'Freelance', when: '2017–present' },
        { role: 'UX/UI designer intern', org: 'LADAPT Normandie', when: '2020–2021' },
      ],
      tools: 'Tools',
      toolsList: 'Figma, FigJam, Adobe XD, Photoshop, Illustrator, Premiere Pro, ChatGPT, Claude, Gemini',
      edu: 'Education',
      eduText: 'Professional Master’s in Media Engineering, ISAMM, 2020',
      eduList: [
        { deg: 'Professional Master’s in Media Engineering', school: 'ISAMM', year: '2020' },
        { deg: 'Applied Bachelor’s in Multimedia Communication', school: 'ISAMM', year: '2018' },
      ],
      langs: 'Languages',
      langsText: 'Arabic, French, English',
    },
    contact: {
      heading: 'Contact',
      lead: 'Have a project or a question? Reach out directly at louaybnh@gmail.com or download my CV.',
      hello: 'Hello Louay, my name is',
      about: 'What is it about?',
      topics: ['A project', 'A collaboration', 'A question'],
      hints: ['What you are building, and when you would like to start.', 'Who you are, and how we could work together.', 'Your question.'],
      reach: 'How can I reply?',
      details: 'Your message',
      needMessage: 'Add your message.',
      replyNote: 'I reply by email.',
      copyEmail: 'Copy email',
      subjectLabel: 'Subject',
      subjectHint: 'Optional',
      nameLabel: 'Name',
      emailLabel: 'Email',
      messageLabel: 'Message',
      openLinkedIn: 'Open LinkedIn',
      direct2: 'Or reach me directly',
      copyDone: 'Copied',
      cvLabel: 'Download my CV',
      sentTo: 'Thanks. Your message is sent, I’ll reply by email.',
      needName: 'Add your name.',
      needEmail: 'Add a valid email so I can reply.',
      name: 'Your name',
      email: 'Your email',
      company: 'Company (optional)',
      message: 'Message',
      messageHint: 'The role or the project, and when you want to start.',
      send: 'Send message',
      sending: 'Sending…',
      ok: 'Message sent. I’ll reply by email.',
      error: 'The message did not go through. Write to me directly at louaybnh@gmail.com.',
      blocked: 'This page could not reach the sending service. Send the same message from your email app:',
      mailApp: 'Open in my email app',
      preview: 'The Claude preview blocks sending. The form sends from the real site.',
      direct: 'Or write directly',
      subject: 'New message from the portfolio',
    },
    footer: { line: 'Lead Product Designer', top: 'Back to top' },
    cs: { topic: 'Trade-off', goal: 'Business goal', answer: 'Design answer', moves: 'What it should move', asked: 'The business asked', needed: 'Users needed', chose: 'We chose', stats: 'In numbers', next: 'Next project', all: 'All work', reflection: 'What I learned', view: 'Open full screen', close: 'Close', contents: 'On this page', overview: 'Overview', live: 'Switch the customer segment', tokens: 'Values that change', read: 'Read the case study' },
    notFound: { title: 'This page does not exist', back: 'Go to the home page' },
  },
  fr: {
    meta: {
      title: 'Louay Ben Hassine, Lead Product Designer',
      description: 'Louay Ben Hassine, Lead Product Designer pour les produits télécom, fintech et marketplace : super apps, wallets, e-commerce et design systems.',
    },
    nav: { work: 'Projets', systems: 'Systèmes', about: 'À propos', contact: 'Contact', cta: 'Me contacter', switch: 'English', switchLabel: 'Read in English', skip: 'Aller au contenu', home: 'Louay Ben Hassine, accueil' },
    hero: {
      h1a: 'Louay Ben Hassine',
      h1b: 'Lead Product Designer',
      lead: 'Je conçois des produits télécom, fintech et marketplace qui restent simples en grandissant.',
      facts: ['Plus de 6 ans en product design', 'Keyrus MEA, Tunis', 'Opérateurs au Moyen-Orient et en Afrique'],
      primary: 'Voir les projets',
      secondary: 'Télécharger le CV',
      cv: '/cv/Louay-Ben-Hassine-CV-FR.pdf',
      available: 'Ouvert aux postes de lead et senior product designer',
      copy: 'Copier l’e-mail',
      copied: 'E-mail copié',
      role: 'Lead Product Designer chez Keyrus MEA. Designer UI avec un passé de graphiste.',
    },
    work: { heading: 'Projets sélectionnés', count: '4 projets, de 2022 à aujourd’hui', jump: 'Voir les projets', intro: '', open: 'Lire l’étude de cas' },
    systems: {
      heading: 'Un composant, plusieurs marques',
      lead: 'Chaque projet devait porter plus d’une apparence : segments, modes, marques clientes. La règle est restée la même : un changement de marque touche les valeurs, jamais la structure.',
      try: 'Changer de segment client Zain',
      tokens: 'Les valeurs qui changent',
      steps: [
        { name: 'Max it', text: 'Les premiers atomes, molécules et organismes, et une palette sur mesure sur Material 3.' },
        { name: 'Zain Bahrain', text: 'Mon premier système complet en variables : couleurs, tailles et textes, en 3 modes de segment.' },
        { name: 'Maroc Telecom', text: 'Un UI kit sans variables, reconstruit en 8 variables de couleur pour un rebranding.' },
        { name: 'Omniflow', text: 'Des tokens sémantiques pour les thèmes B2C et B2B, avec un guide pour les designers et les développeurs.' },
      ],
    },
    approach: {
      nums: [
        { v: '6+', l: 'ans en product design' },
        { v: '15M+', l: 'utilisateurs sur Max it' },
        { v: '8', l: 'marchés, un produit' },
        { v: '3', l: 'opérateurs télécom' },
      ],
    },
    about: {
      heading: 'À propos',
      nums: [{ v: '6+', l: 'ans en product design' }, { v: '4', l: 'produits dans ce portfolio' }, { v: '8', l: 'marchés sur Max it' }, { v: '3', l: 'langues : arabe, français, anglais' }],
      paras: [
        'Je suis Louay, Lead Product Designer, centré sur des systèmes qui tiennent à l’échelle, la clarté et la mise en œuvre sur plusieurs marchés.',
        'Je transforme des besoins métier complexes et des contraintes multi-marchés en produits numériques clairs et cohérents. Du cadrage initial jusqu’au passage aux développeurs, je rends des parcours exigeants simples à utiliser, quels que soient les marchés, les profils et les langues.',
      ],
      ai: 'J’associe un travail de conception rigoureux à un usage concret de l’IA : Claude pour structurer l’analyse, affiner la logique et le micro-copy, et Gemini pour explorer rapidement des pistes visuelles.',
      clients: 'Clients',
      clientsText: 'Orange, Zain, Maroc Telecom',
      do: 'Ce que je fais',
      doList: ['Super apps télécom', 'Wallets et paiements', 'Marketplaces et e-commerce', 'Design systems', 'Direction design', 'Passation dev'],
      exp: 'Expérience',
      expList: [
        { role: 'Lead Product Designer', org: 'Keyrus MEA', when: '2021–aujourd’hui' },
        { role: 'Designer UX/UI et graphiste', org: 'Freelance', when: '2017–aujourd’hui' },
        { role: 'Designer UX/UI stagiaire', org: 'LADAPT Normandie', when: '2020–2021' },
      ],
      tools: 'Outils',
      toolsList: 'Figma, FigJam, Adobe XD, Photoshop, Illustrator, Premiere Pro, ChatGPT, Claude, Gemini',
      edu: 'Formation',
      eduText: 'Master professionnel en ingénierie des médias, ISAMM, 2020',
      eduList: [
        { deg: 'Master professionnel en ingénierie des médias', school: 'ISAMM', year: '2020' },
        { deg: 'Licence appliquée en communication multimédia', school: 'ISAMM', year: '2018' },
      ],
      langs: 'Langues',
      langsText: 'Arabe, français, anglais',
    },
    contact: {
      heading: 'Contact',
      lead: 'Un projet ou une question ? Écrivez-moi directement à louaybnh@gmail.com ou téléchargez mon CV.',
      hello: 'Bonjour Louay, je m’appelle',
      about: 'De quoi s’agit-il ?',
      topics: ['Un projet', 'Une collaboration', 'Une question'],
      hints: ['Ce que vous construisez, et quand vous aimeriez commencer.', 'Qui vous êtes, et comment nous pourrions travailler ensemble.', 'Votre question.'],
      reach: 'Comment vous répondre ?',
      details: 'Votre message',
      needMessage: 'Ajoutez votre message.',
      replyNote: 'Je réponds par e-mail.',
      copyEmail: 'Copier l’e-mail',
      subjectLabel: 'Objet',
      subjectHint: 'Facultatif',
      nameLabel: 'Nom',
      emailLabel: 'E-mail',
      messageLabel: 'Message',
      openLinkedIn: 'Ouvrir LinkedIn',
      direct2: 'Ou contactez-moi directement',
      copyDone: 'Copié',
      cvLabel: 'Télécharger mon CV',
      sentTo: 'Merci. Votre message est envoyé, je vous réponds par e-mail.',
      needName: 'Indiquez votre nom.',
      needEmail: 'Indiquez un e-mail valide pour que je puisse répondre.',
      name: 'Votre nom',
      email: 'Votre e-mail',
      company: 'Entreprise (facultatif)',
      message: 'Message',
      messageHint: 'Le poste ou le projet, et la date de début souhaitée.',
      send: 'Envoyer le message',
      sending: 'Envoi…',
      ok: 'Message envoyé. Je vous réponds par e-mail.',
      error: 'Le message n’est pas parti. Écrivez-moi directement à louaybnh@gmail.com.',
      blocked: 'Cette page n’a pas pu joindre le service d’envoi. Envoyez le même message depuis votre messagerie :',
      mailApp: 'Ouvrir ma messagerie',
      preview: 'L’aperçu Claude bloque l’envoi. Le formulaire envoie depuis le vrai site.',
      direct: 'Ou écrivez directement',
      subject: 'Nouveau message depuis le portfolio',
    },
    footer: { line: 'Lead Product Designer', top: 'Haut de page' },
    cs: { topic: 'Arbitrage', goal: 'Objectif business', answer: 'Réponse design', moves: 'Ce que ça doit faire bouger', asked: 'Le business demandait', needed: 'Les utilisateurs avaient besoin', chose: 'Nous avons choisi', stats: 'En chiffres', next: 'Projet suivant', all: 'Tous les projets', reflection: 'Ce que je retiens', view: 'Voir l’écran entier', close: 'Fermer', contents: 'Sur cette page', overview: 'Aperçu', live: 'Changer de segment client', tokens: 'Les valeurs qui changent', read: 'Lire l’étude de cas' },
    notFound: { title: 'Cette page n’existe pas', back: 'Aller à l’accueil' },
  },
};
