export type Lang = 'en' | 'fr';

export type Shot = {
  img: string; // path under /img, without extension
  kind: 'phone' | 'desktop' | 'frame';
  alt: string;
  caption?: string;
  /** A guided look at a wide screen: the camera frames [x, y, width] (shares of the image), with a short label;
   *  `read` sweeps a reading line over [x, y, width, height]. */
  tour?: { at: [number, number, number]; label: string; read?: [number, number, number, number] }[];
  /** A silent loop that replaces the still: files at /vid/<video>-1080|720.webm|mp4 and /vid/<video>-poster.webp. */
  video?: string;
};

/** A short fact with a line icon (Lucide name). */
export type Point = { title: string; text: string; icon?: string };

export type System = 'zain' | 'maxit' | 'omni' | 'mt';

/** Visual stories drawn in code from real screens. */
export type Story =
  | { kind: 'evolution'; imgs: string[]; labels: string[]; texts?: string[]; splash?: { logo: string; from: string; to: string } } // one phone that moves through versions, pinned while scrolling
  | { kind: 'merge'; imgs: string[]; labels: string[]; icons: (string | null)[]; result: string; resultLabel: string } // 3 apps become 1
  | { kind: 'compare'; imgs: [string, string]; labels: [string, string]; logos: [string, string] } // before/after slider
  | { kind: 'brands'; imgs: string[]; labels: string[]; logos: string[]; changes: string[]; stays: string[]; changesTitle: string; staysTitle: string }
  | { kind: 'journey'; center: { name: string; text: string; icon: string }; stages: { verb: string; title: string; text: string; icon: string; products: string[]; logos?: string[] }[] } // how a suite serves the customer, as a loop
  | { kind: 'flow'; items: { name: string; text: string; icon: string }[] } // a short sequence told with icons
  | { kind: 'cut'; items: { name: string; text: string; icon: string }[]; tag: string } // modules designed then cut
  | { kind: 'chat'; items: { q: string; a: string }[] } // a chat thread that plays in view
  | { kind: 'trust'; place: string; steps: { icon: string; title: string; text: string }[]; off: { title: string; text: string } } // where the data goes: map + path
  | { kind: 'anatomy'; img: string; pins: { x: number; y: number; label: string; side?: 'l' | 'r' }[]; alt: string } // one screen read closely
  | { kind: 'tree'; root: string; spaces: { name: string; type: string; meta: string; icon: string; open?: boolean }[]; rule: string; people: { title: string; items: { name: string; sub: string }[] }; files: { title: string; items: string[] }; history: { title: string; items: { day: string; count: string }[] } } // how the work is filed
  | { kind: 'orbit'; hub: { title: string; sub: string }; parts: { key: string; icon: string; title: string; meta: string; text: string }[]; flow: string; others: { label: string; items: string[] }; hint: string } // a workspace and what it holds, as a map
  | { kind: 'sidebars'; before: { label: string; caption: string; chats: string[] }; after: { label: string; caption: string; spaces: { name: string; icon: string; chats?: string[] }[]; notes: { icon: string; text: string }[] }; ui: { newChat: string; recent: string; spaces: string } } // the sidebar before and after
  | { kind: 'filing'; before: { title: string; chats: string[]; chip: string; foot: string }; after: { title: string; root: string; rule: string; people: string[]; applied: string; keep: string[]; keepLabel: string; foot: string } } // one list of chats against a workspace per client
  | { kind: 'pipe'; steps: { icon: string; title: string; sub: string }[]; outs: { icon: string; title: string }[]; cap: string; label: string; vertical?: boolean } // steps that run one after the other, then fan out
  | { kind: 'plan'; head: [string, string, string]; rows: [string, string, string][] } // a test plan
  | { kind: 'asks'; items: { q: string; a: string; icon: string }[] } // the questions users bring, in their words, with the product's answer
  | { kind: 'walk'; steps: { img: string; title: string; text: string; spot?: [number, number, number, number] }[] } // one task, start to finish, on real screens
  | { kind: 'page'; img: string; h: number; chapters: { y: number; title: string; text: string }[] } // a long web page read inside a browser window, by chapter
  | { kind: 'tools'; items: { name: string; who: string; text: string; img: string; cover?: string; icon: string; phone?: boolean; imgs?: string[]; logos?: string[]; labels?: string[] }[] }; // products of a suite

export type Visual = { img: string; alt: string };

type BlockBase = { heading: string; icon: string; iconImg?: string; navImg?: string; lead?: string; paras?: string[]; visual?: Visual; story?: Story; system?: System; map?: boolean };
export type Block =
  | (BlockBase & { type: 'text'; points?: Point[]; shots?: Shot[] })
  | (BlockBase & { type: 'screens'; shots: Shot[] })
  | (BlockBase & { type: 'decisions'; items: Decision[]; layout?: 'bento' })
  | (BlockBase & { type: 'result'; items: Point[]; reflection?: string })
  /** The business case: each business goal, the design answer, and the metric it should move (named, never invented). */
  | (BlockBase & { type: 'business'; goals: { goal: string; design: string; metric: string; img?: string }[] })
  /** Trade-offs between what the business asked and what users needed, and what we chose. */
  | (BlockBase & { type: 'tradeoffs'; items: { title: string; asked: string; needed: string; chose: string; img?: string }[] })
  /** Real figures about how the product is measured, with their source. */
  | (BlockBase & { type: 'measured'; items: { value: string; label: string }[]; source: string });

export type Decision = {
  title: string;
  tags?: string[];
  paras?: string[];
  bullets?: string[];
  shots?: Shot[];
  live?: 'segments';
  story?: Story;
  mini?: 'styles' | 'source'; // a small live piece of the product, built in code
};

export type Link = { label: string; href: string; kind: 'appstore' | 'googleplay' | 'web' };
export type Market = { code: string; name: string; href?: string };

export type Project = {
  name: string;
  company: string; // who the product is for
  kind: string; // type of product, short
  start: string; // starting year only
  status?: string; // e.g. 'In progress', shown on the home card
  icon: string; // app icon under /img/logos
  logo?: string; // full white logo for the case-study header (web platforms), under /img/logos
  slug: string;
  client: string;
  color: string;
  ink: string;
  year: string; // shown in the case study header
  title: string;
  summary: string;
  card: string;
  role: string;
  tags: string[];
  cover: Shot[];
  live?: Link[];
  markets?: { title: string; full: Market[]; partial: Market[]; partialLabel: string };
  meta: { label: string; value: string }[];
  hero: Shot[];
  tiles?: string[]; // screens for the hero reveal, in order: the first goes in the middle
  blocks: Block[];
};
