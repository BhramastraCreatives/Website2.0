// Petal layers of the lotus logo. Each layer renders 8 petals rotated 45° apart.
// Shared by the in-page SVG symbol (SvgDefs) so the logo is defined once.
// `bloom` drives the interactive hero lotus: how far each layer's petals move
// outward (lift), how much they grow, and how much the layer turns when fully open.
// `bright` is the fill faded in over filled petals as the flower opens.
export const PETAL_PATH = 'M0 0 C-7 -8 -7 -20 0 -27 C7 -20 7 -8 0 0Z';

export const LOGO_LAYERS = [
  {
    fill: 'none', stroke: '#ff5468', strokeOpacity: 0.45, strokeWidth: 0.5, offset: 22.5, scales: [0.98],
    bloom: { lift: 3, grow: 1.18, twist: -4 },
  },
  {
    fill: 'url(#bc-petal)', stroke: 'url(#bc-shine)', strokeWidth: 0.8, offset: 0, scales: [0.9],
    bright: 'url(#bc-petal-bright)', bloom: { lift: 3.5, grow: 1.22, twist: 0 },
  },
  {
    fill: 'none', stroke: '#ff9aa8', strokeOpacity: 0.6, strokeWidth: 0.4, offset: 0, scales: [0.67, 0.44],
    bloom: { lift: 4, grow: 1.25, twist: 0 },
  },
  {
    fill: 'url(#bc-petal-hot)', stroke: 'url(#bc-shine)', strokeWidth: 0.9, offset: 22.5, scales: [0.72],
    bright: 'url(#bc-petal-hot-bright)', bloom: { lift: 4.5, grow: 1.3, twist: 7 },
  },
  {
    fill: 'none', stroke: '#eef1ff', strokeOpacity: 0.6, strokeWidth: 0.35, offset: 22.5, scales: [0.53, 0.35],
    bloom: { lift: 4, grow: 1.3, twist: 7 },
  },
  {
    fill: '#ff5468', stroke: 'url(#bc-shine)', strokeWidth: 0.6, offset: 0, scales: [0.3],
    bright: 'url(#bc-petal-core-bright)', bloom: { lift: 3.5, grow: 1.45, twist: -10 },
  },
];

export const ROTATIONS = [0, 45, 90, 135, 180, 225, 270, 315];
