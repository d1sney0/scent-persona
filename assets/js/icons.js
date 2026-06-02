const SVG_OPEN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const SVG_CLOSE = '</svg>';

const wrap = (body) => SVG_OPEN + body + SVG_CLOSE;

export const ICONS = {
  anchor: wrap(`
    <circle cx="32" cy="14" r="4"/>
    <line x1="32" y1="18" x2="32" y2="52"/>
    <line x1="24" y1="24" x2="40" y2="24"/>
    <path d="M14 40c0 8 8 14 18 14s18-6 18-14"/>
    <line x1="14" y1="40" x2="10" y2="36"/>
    <line x1="14" y1="40" x2="18" y2="36"/>
    <line x1="50" y1="40" x2="46" y2="36"/>
    <line x1="50" y1="40" x2="54" y2="36"/>
  `),
  book: wrap(`
    <path d="M8 18c8-4 16-4 24 0v34c-8-4-16-4-24 0z"/>
    <path d="M56 18c-8-4-16-4-24 0v34c8-4 16-4 24 0z"/>
    <line x1="32" y1="18" x2="32" y2="52"/>
    <line x1="14" y1="28" x2="26" y2="28"/>
    <line x1="14" y1="34" x2="26" y2="34"/>
    <line x1="38" y1="28" x2="50" y2="28"/>
    <line x1="38" y1="34" x2="50" y2="34"/>
  `),
  mist: wrap(`
    <path d="M16 24a8 8 0 0 1 8-8 10 10 0 0 1 18 4 7 7 0 0 1 6 12H18a7 7 0 0 1-2-8z"/>
    <line x1="22" y1="44" x2="20" y2="52"/>
    <line x1="30" y1="44" x2="28" y2="54"/>
    <line x1="38" y1="44" x2="36" y2="52"/>
    <line x1="46" y1="44" x2="44" y2="54"/>
  `),
  torch: wrap(`
    <path d="M32 8c4 6 10 10 10 18a10 10 0 0 1-20 0c0-8 6-12 10-18z"/>
    <path d="M28 24c2 2 4 4 4 8" opacity="0.6"/>
    <rect x="26" y="34" width="12" height="6" rx="1"/>
    <line x1="28" y1="40" x2="26" y2="56"/>
    <line x1="36" y1="40" x2="38" y2="56"/>
    <line x1="32" y1="40" x2="32" y2="56"/>
  `),
  sun: wrap(`
    <line x1="6" y1="48" x2="58" y2="48"/>
    <path d="M14 48l10-12 8 6 10-14 8 8 6-6"/>
    <circle cx="32" cy="30" r="7"/>
    <line x1="32" y1="14" x2="32" y2="18"/>
    <line x1="20" y1="20" x2="22" y2="22"/>
    <line x1="44" y1="20" x2="42" y2="22"/>
    <line x1="14" y1="30" x2="17" y2="30"/>
    <line x1="50" y1="30" x2="47" y2="30"/>
  `),
  shell: wrap(`
    <path d="M32 10c14 0 22 14 22 26 0 10-10 16-22 16S10 46 10 36c0-12 8-26 22-26z"/>
    <path d="M32 10v42"/>
    <path d="M32 14c-4 6-10 14-14 22"/>
    <path d="M32 14c4 6 10 14 14 22"/>
    <path d="M32 22c-3 5-7 11-10 16"/>
    <path d="M32 22c3 5 7 11 10 16"/>
    <path d="M32 32c-2 4-4 8-6 12"/>
    <path d="M32 32c2 4 4 8 6 12"/>
  `),
};
