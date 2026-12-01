// Petal layers of the lotus logo. Each layer renders 8 petals rotated 45° apart.
// Shared by the in-page SVG symbol (SvgDefs) so the logo is defined once.
export const PETAL_PATH = 'M0 0 C-7 -8 -7 -20 0 -27 C7 -20 7 -8 0 0Z';

export const LOGO_LAYERS = [
  { fill: 'none', stroke: '#ff5468', strokeOpacity: 0.45, strokeWidth: 0.5, offset: 22.5, scales: [0.98] },
  { fill: 'url(#bc-petal)', stroke: 'url(#bc-shine)', strokeWidth: 0.8, offset: 0, scales: [0.9] },
  { fill: 'none', stroke: '#ff9aa8', strokeOpacity: 0.6, strokeWidth: 0.4, offset: 0, scales: [0.67, 0.44] },
  { fill: 'url(#bc-petal-hot)', stroke: 'url(#bc-shine)', strokeWidth: 0.9, offset: 22.5, scales: [0.72] },
  { fill: 'none', stroke: '#eef1ff', strokeOpacity: 0.6, strokeWidth: 0.35, offset: 22.5, scales: [0.53, 0.35] },
  { fill: '#ff5468', stroke: 'url(#bc-shine)', strokeWidth: 0.6, offset: 0, scales: [0.3] },
];

export const ROTATIONS = [0, 45, 90, 135, 180, 225, 270, 315];
