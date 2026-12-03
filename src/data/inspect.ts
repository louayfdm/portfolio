// Real components exported from Louay's Figma libraries as SVG, one file per variable mode.
// Boxes are [x, y, w, h] in the component's own pixels. Hover info stays minimal: colour variables,
// text styles, and radius or spacing only when they are tokens in the file.

type V = string | string[]; // one value, or one per mode
export type IColor = { k: 'fill' | 'stroke' | 'text'; t?: V; v: V }; // t: variable name ('' when the mode has none)
export type ILayer = { n: string; b: [number, number, number, number]; c?: IColor[]; s?: string[]; r?: string; p?: string };
export type ISpec = {
  id: string;
  w: number;
  h: number;
  width: number; // drawn width on the canvas, in CSS px
  modes: { name: string; src: string }[];
  layers: ILayer[];
  levels?: { level: 'atom' | 'mol' | 'org'; box: [number, number, number, number]; r?: number }[];
};

const z3 = (a: string, b: string, c: string) => [a, b, c];
const zOn = z3('#F0F1F1', '#F4EFF4', '#F4F0EF');
const zDim = z3('#BDC9CA', '#C9C4D5', '#C8C6C5');

export const zainSpec: ISpec = {
  id: 'zain',
  w: 328,
  h: 146,
  width: 492,
  modes: [
    { name: 'Consumers', src: '/img/ds-svg/zain-card-consumers.svg' },
    { name: 'Business', src: '/img/ds-svg/zain-card-business.svg' },
    { name: 'High-end', src: '/img/ds-svg/zain-card-highend.svg' },
  ],
  layers: [
    { n: 'atom_card_surface', b: [0, 0, 328, 146], c: [{ k: 'fill', t: 'On Tertiary Fixed', v: z3('#002022', '#00174A', '#1B1C1C') }], r: 'Radius/sm', p: 'Spacing/md' },
    { n: 'atom_thumbnail', b: [12, 12, 40, 40], c: [{ k: 'fill', t: 'on-primary/opacity-0_16', v: '#FFFFFF 16%' }], r: 'Radius/Full' },
    { n: 'Overline', b: [64, 12, 77, 22], s: ['body/small'], c: [{ k: 'text', t: 'Secondary Fixed Dim', v: zDim }] },
    { n: 'Title', b: [64, 34, 147, 25], s: ['body/medium'], c: [{ k: 'text', t: 'Inverse On Surface', v: zOn }] },
    { n: 'Subtitle', b: [64, 59, 134, 22], s: ['body/small'], c: [{ k: 'text', t: 'Secondary Fixed Dim', v: zDim }] },
    { n: 'atom_tag', b: [261, 12, 55, 25], s: ['label/small'], c: [{ k: 'text', t: 'Warning Container', v: '#F58400' }], r: 'Radius/lg' },
    { n: 'Button / Outlined', b: [12, 93, 148, 41], s: ['label/large'], c: [{ k: 'stroke', t: 'Inverse On Surface', v: zOn }], r: 'Radius/Full', p: 'Spacing/lg' },
    { n: 'Button / Filled', b: [168, 93, 148, 41], s: ['label/large'], c: [{ k: 'fill', t: 'Gradient Start', v: z3('#034146', '#281F51', '#090A0A') }, { k: 'fill', t: 'Gradient End', v: z3('#23AEB7', '#344C98', '#4C4C4C') }, { k: 'text', t: 'On Gradient', v: '#FFFFFF' }], r: 'Radius/Full', p: 'Spacing/lg' },
  ],
};

const two = (a: string, b: string) => [a, b];

export const maxitSpec: ISpec = {
  id: 'maxit',
  w: 328,
  h: 149,
  width: 460,
  modes: [
    { name: 'Light', src: '/img/ds-svg/maxit-bill-light.svg' },
    { name: 'Dark', src: '/img/ds-svg/maxit-bill-dark.svg' },
  ],
  layers: [
    { n: 'org_card_bills', b: [0, 0, 328, 149], c: [{ k: 'fill', t: 'surface', v: two('#FFFFFF', '#262626') }, { k: 'stroke', t: 'outline-variant', v: two('#DDDDDD', '#515151') }] },
    { n: 'atom_thumbnail', b: [16, 16, 40, 40], c: [{ k: 'fill', t: 'surface-variant', v: two('#EEEEEE', '#303030') }, { k: 'stroke', t: 'outline-variant', v: two('#DDDDDD', '#515151') }] },
    { n: 'Title', b: [72, 28, 171, 16], s: ['title/small'], c: [{ k: 'text', t: 'on-surface', v: two('#1C1B1F', '#FFFFFF') }] },
    { n: 'Tag', b: [259, 16, 53, 24], s: ['label/small'], c: [{ k: 'fill', t: 'error', v: two('#CD3C14', '#F2B8B5') }, { k: 'text', t: 'on-error', v: two('#FFFFFF', '#601410') }] },
    { n: 'Leading Text', b: [16, 72, 51, 16], s: ['body/small'], c: [{ k: 'text', t: 'on-surface', v: two('#1C1B1F', '#FFFFFF') }] },
    { n: 'Text', b: [238, 72, 74, 16], s: ['body/small'], c: [{ k: 'text', t: 'on-surface-variant', v: two('#444748', '#F5F5F5') }] },
    { n: 'Divider', b: [16, 101, 296, 7], c: [{ k: 'stroke', t: 'outline-variant', v: two('#DDDDDD', '#515151') }] },
    { n: 'atom_button', b: [16, 109, 54, 40], s: ['label/large'], c: [{ k: 'text', t: 'tertiary', v: two('#085EBD', '#527EDB') }] },
    { n: 'mol_content-price', b: [197, 117, 83, 24], s: ['title/medium', 'label/small'], c: [{ k: 'text', t: 'secondary', v: two('#000000', '#FFFFFF') }] },
    { n: 'atom_checkboxes', b: [288, 117, 24, 24], c: [{ k: 'fill', t: 'primary', v: two('#F16E00', '#FF7900') }] },
  ],
  // Atoms, molecules and the organism of the bill card, with each part's own corner radius.
  levels: [
    { level: 'atom', box: [16, 16, 40, 40], r: 8 },
    { level: 'atom', box: [259, 16, 53, 24], r: 50 },
    { level: 'atom', box: [16, 72, 296, 16], r: 2 },
    { level: 'atom', box: [16, 103, 296, 3], r: 2 },
    { level: 'atom', box: [16, 109, 54, 40], r: 8 },
    { level: 'atom', box: [70, 117, 40, 24], r: 100 },
    { level: 'atom', box: [187, 117, 3, 24], r: 2 },
    { level: 'atom', box: [288, 117, 24, 24], r: 100 },
    { level: 'mol', box: [0, 0, 328, 56], r: 12 },
    { level: 'mol', box: [0, 56, 328, 48], r: 2 },
    { level: 'mol', box: [0, 104, 328, 45], r: 12 },
    { level: 'org', box: [0, 0, 328, 149], r: 12 },
  ],
};

// Previous identity: plain values (no variables). New identity: the variables created in the rebrand.
const mt = (oldHex: string, token: string, newHex: string): { t: string[]; v: string[] } => ({ t: ['', token], v: [oldHex, newHex] });

export const mtSpec: ISpec = {
  id: 'mt',
  w: 345,
  h: 511,
  width: 345,
  modes: [
    { name: 'Previous identity', src: '/img/ds-svg/mt-offer-old.svg' },
    { name: 'New identity', src: '/img/ds-svg/mt-offer-new.svg' },
  ],
  layers: [
    { n: 'offer_card', b: [0, 0, 345, 511], c: [{ k: 'fill', t: 'White', v: '#FFFFFF' }, { k: 'stroke', ...mt('#D0D6DB', 'Stroke', '#E8E7EA') }] },
    { n: 'Header', b: [0, 0, 345, 111], c: [{ k: 'fill', ...mt('#015BC3', 'Primary Red', '#E00800') }] },
    { n: 'Title', b: [20, 24, 235, 20], c: [{ k: 'text', t: 'White', v: '#FFFFFF' }] },
    { n: 'card_tags', b: [255, 20, 70, 28], s: ['Label Small/Semi Bold'], c: [{ k: 'fill', t: 'White', v: '#FFFFFF' }, { k: 'text', ...mt('#015BC3', 'Primary Red', '#E00800') }] },
    { n: 'Price', b: [20, 47, 305, 44], c: [{ k: 'text', v: '#FFFFFF' }] },
    ...[131, 212, 293].map((y) => ({ n: 'offer_data_element', b: [20, y, 305, 44] as [number, number, number, number], s: ['Label/Bold'], c: [{ k: 'stroke', ...mt('#D0D6DB', 'Stroke', '#E8E7EA') }, { k: 'text', ...mt('#28313A', 'Primary Black', '#191329') }, { k: 'text', ...mt('#7A8999', 'Secondary Black', '#534E5F') }] as IColor[] })),
    ...[141, 222, 303].map((y) => ({ n: 'icon_data', b: [36, y, 24, 24] as [number, number, number, number], c: [{ k: 'fill', ...mt('#015BC3', 'Primary Black', '#191329') }] as IColor[] })),
    { n: 'Note', b: [20, 361, 305, 16], c: [{ k: 'text', ...mt('#28313A', 'Primary Black', '#191329') }] },
    { n: 'Section title', b: [0, 397, 345, 20], s: ['Label/Semi Bold'], c: [{ k: 'text', ...mt('#28313A', 'Primary Black', '#191329') }] },
    { n: 'primary_button', b: [78, 437, 190, 44], s: ['Label/Semi Bold'], c: [{ k: 'fill', ...mt('#F96511', 'Primary Black', '#191329') }, { k: 'text', t: 'White', v: '#FFFFFF' }] },
  ],
};
