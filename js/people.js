/* =========================================================
   People + their Peanuts-style "looks"
   ---------------------------------------------------------
   LOOKS are drawn from the reference photos (p1 … p12, the
   proposal photo is p5a / p5b). PEOPLE says which look each
   person uses, their height in inches, and any overrides.
   ========================================================= */

const INK = '#1b1b1b';
const BLACK_HAIR = '#1f1b1a';

window.LOOKS = {
  // 1 — 10K medal: hair tied back, hoops, black tee
  p1: {
    skin: '#f7d6b8', hairColor: BLACK_HAIR, back: 'medium', front: 'center',
    eyes: 'happy', mouth: 'open', earrings: true,
    winter: { coat: '#d64541', scarf: '#f3ead8', hat: 'beanie', hatColor: '#f3ead8', pants: '#3b4a6b' },
    casual: { top: '#2b2b2b', type: 'tee', bottom: '#5876a8', bottomType: 'pants' },
  },
  // 2 — Zubin: grey suit, silver hexagon glasses, neat short hair
  p2: {
    skin: '#f6d4b4', hairColor: BLACK_HAIR, back: null, front: 'neat',
    glasses: 'silver', eyes: 'dot', mouth: 'smile',
    winter: { coat: '#34495e', scarf: '#c0392b', hat: 'beanie', hatColor: '#7f8c8d', pants: '#2c2c34' },
    casual: { top: '#6b7f99', type: 'collar', inner: '#ffffff', bottom: '#3a3f4a', bottomType: 'pants' },
  },
  // 3 — flowers: long hair, centre part, green sweater
  p3: {
    skin: '#f5d2ae', hairColor: BLACK_HAIR, back: 'long', front: 'center',
    eyes: 'dot', mouth: 'grin',
    winter: { coat: '#2f7d57', scarf: '#e8b33a', hat: 'beanie', hatColor: '#d64541', pants: '#2f3542' },
    casual: { top: '#2e6b4f', type: 'stripe', accent: '#f1e6c8', bottom: '#4b6584', bottomType: 'pants' },
  },
  // 4 — brick wall: long hair, side part, polka-dot top
  p4: {
    skin: '#f8d8bb', hairColor: BLACK_HAIR, back: 'long', front: 'side',
    eyes: 'happy', mouth: 'open',
    winter: { coat: '#e88aa0', scarf: '#ffffff', hat: 'earmuffs', hatColor: '#d64541', pants: '#3b3b55' },
    casual: { top: '#262626', type: 'dots', bottom: '#e88aa0', bottomType: 'skirt' },
  },
  // 5 (him) — proposal: fuller fringe, thin glasses, grey tee
  p5a: {
    skin: '#f6d6b9', hairColor: BLACK_HAIR, back: null, front: 'mop',
    glasses: 'thin', eyes: 'happy', mouth: 'open',
    winter: { coat: '#b08d6a', scarf: '#2f7d57', hat: 'beanie', hatColor: '#2f5d45', pants: '#2f3d5c' },
    casual: { top: '#d9d6cf', type: 'tee', bottom: '#2f3d5c', bottomType: 'pants' },
  },
  // 5 (her) — proposal: long hair, black cardigan, red skirt
  p5b: {
    skin: '#f4d0ac', hairColor: BLACK_HAIR, back: 'long', front: 'center',
    eyes: 'dot', mouth: 'grin',
    winter: { coat: '#2b2b2b', scarf: '#c9473f', hat: 'beanie', hatColor: '#c9473f', pants: '#2b2b2b' },
    casual: { top: '#2b2b2b', type: 'cardigan', inner: '#f5f1e8', bottom: '#c9473f', bottomType: 'skirt' },
  },
  // 6 — concert: long hair, cream cardigan, light jeans
  p6: {
    skin: '#efc9a4', hairColor: BLACK_HAIR, back: 'long', front: 'center',
    eyes: 'dot', mouth: 'smile',
    winter: { coat: '#efe2c4', scarf: '#8fb3d9', hat: 'beanie', hatColor: '#b39ddb', pants: '#5d6d8a' },
    casual: { top: '#f0d9a8', type: 'cardigan', inner: '#a9c1db', bottom: '#a9c1db', bottomType: 'pants' },
  },
  // 7 — Brooklyn: wavy fringe, beige puffer
  p7: {
    skin: '#f3d1af', hairColor: BLACK_HAIR, back: null, front: 'wavy',
    eyes: 'dot', mouth: 'smile',
    winter: { coat: '#cfc5b4', scarf: '#6e5a4a', hat: 'beanie', hatColor: '#34495e', pants: '#2c2c34', puffer: true },
    casual: { top: '#6e5a4a', type: 'sweater', bottom: '#34495e', bottomType: 'pants' },
  },
  // 8 — ice cream: long dark-brown hair, side part, green
  p8: {
    skin: '#f6d3b2', hairColor: '#3a2a22', back: 'long', front: 'side',
    eyes: 'happy', mouth: 'open',
    winter: { coat: '#355e3b', scarf: '#d64541', hat: 'beanie', hatColor: '#ffffff', pants: '#2f3542' },
    casual: { top: '#3c6e47', type: 'collar', inner: '#ffffff', bottom: '#4b6584', bottomType: 'pants' },
  },
  // 9 — black dress: long straight hair, side part
  p9: {
    skin: '#f8dbc0', hairColor: BLACK_HAIR, back: 'long', front: 'side',
    eyes: 'happy', mouth: 'open',
    winter: { coat: '#7a4a7e', scarf: '#f4a6b8', hat: 'beanie', hatColor: '#9aa3ad', pants: '#2f2f3a' },
    casual: { top: '#232323', type: 'tee', bottom: '#8e8e98', bottomType: 'pants' },
  },
  // 10 — selfie: straight crop fringe, thick black square glasses
  p10: {
    skin: '#f4d4b6', hairColor: BLACK_HAIR, back: null, front: 'crop',
    glasses: 'square', eyes: 'dot', mouth: 'smile',
    winter: { coat: '#262626', scarf: '#9aa3ad', hat: 'beanie', hatColor: '#e8b33a', pants: '#2c2c34', collar: '#5a4636' },
    casual: { top: '#2c3e66', type: 'hoodie', bottom: '#2c2c34', bottomType: 'pants' },
  },
  // 11 — Christiana: black bob, side part
  p11: {
    skin: '#f7d7ba', hairColor: BLACK_HAIR, back: 'bob', front: 'side', partFlip: true,
    eyes: 'dot', mouth: 'smile',
    winter: { coat: '#4f7cc9', scarf: '#f2c94c', hat: 'beanie', hatColor: '#d64541', pants: '#2f3542' },
    casual: { top: '#2c3a55', type: 'stripe', accent: '#dfe6f0', bottom: '#5876a8', bottomType: 'pants' },
  },
  // 12 — Sean: buzz cut
  p12: {
    skin: '#e2b48c', hairColor: '#4a423d', back: null, front: 'buzz',
    eyes: 'dot', mouth: 'open',
    winter: { coat: '#3a3a3a', scarf: '#d64541', hat: 'beanie', hatColor: '#d64541', pants: '#2c2c34' },
    casual: { top: '#4f7cc9', type: 'polo', inner: '#ffffff', bottom: '#3a3f4a', bottomType: 'pants' },
  },
};

/* ---------------------------------------------------------
   Who is who (from the reference photos). Heights in inches,
   girls ≈ 5'4". Only Zubin, Jaeyoung and Kiujoy wear glasses.
   --------------------------------------------------------- */
window.PEOPLE = [
  { id: 'casey',      name: 'Casey',      h: 64, look: 'p1',  hair: 'medium' }, // medium-length hair now
  { id: 'zubin',      name: 'Zubin',      h: 68, look: 'p2',  glasses: true },
  { id: 'joyce',      name: 'Joyce',      h: 64, look: 'p3' },
  { id: 'joy',        name: 'Joy',        h: 64, look: 'p4',  hair: 'bob' },    // bob cut now
  { id: 'jaeyoung',   name: 'Jaeyoung',   h: 72, look: 'p5a', glasses: true },
  { id: 'gloria',     name: 'Gloria',     h: 64, look: 'p5b' },
  { id: 'rebecca',    name: 'Rebecca',    h: 64, look: 'p6' },
  { id: 'sam',        name: 'Sam',        h: 72, look: 'p7' },
  { id: 'caroline',   name: 'Caroline',   h: 64, look: 'p8' },
  { id: 'sarah',      name: 'Sarah',      h: 64, look: 'p9' },
  { id: 'kiujoy',     name: 'Kiujoy',     h: 74, look: 'p10', glasses: true },
  { id: 'christiana', name: 'Christiana', h: 64, look: 'p11' },                // black bob now
  { id: 'sean',       name: 'Sean',       h: 66, look: 'p12' },                // buzz cut now
];

/* Extra login names that map to a person (all lower-case). */
window.ALIASES = { jae: 'jaeyoung' };

window.INK = INK;
