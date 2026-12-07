import { PETAL_PATH, LOGO_LAYERS, ROTATIONS } from '../data/logo';

// Hidden SVG sprite: gradients and the lotus logo symbol, defined once and
// reused anywhere with <use href="#bc-logo" />.
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bc-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef1ff" />
          <stop offset="1" stopColor="#ff5468" />
        </linearGradient>
        <linearGradient id="bc-petal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#14185a" />
          <stop offset="1" stopColor="#4b44d6" />
        </linearGradient>
        <linearGradient id="bc-petal-hot" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#4338ca" />
          <stop offset="1" stopColor="#ff5468" />
        </linearGradient>
        {/* Brighter versions of the petal fills, shown as the hero lotus blooms */}
        <linearGradient id="bc-petal-bright" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#4b44d6" />
          <stop offset="1" stopColor="#b9b4ff" />
        </linearGradient>
        <linearGradient id="bc-petal-hot-bright" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6d5df5" />
          <stop offset=".6" stopColor="#ff6b7f" />
          <stop offset="1" stopColor="#ffc4cc" />
        </linearGradient>
        <linearGradient id="bc-petal-core-bright" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff5468" />
          <stop offset="1" stopColor="#ffe1e5" />
        </linearGradient>
        <path id="bc-petal-path" d={PETAL_PATH} />
        <symbol id="bc-logo" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="29.5" fill="#070a1a" stroke="url(#bc-shine)" strokeWidth="2" />
          <circle cx="32" cy="32" r="26.5" fill="none" stroke="#3a35c8" strokeWidth=".8" />
          <g transform="translate(32 32)" strokeLinejoin="round">
            {LOGO_LAYERS.map((layer, i) => (
              <g
                key={i}
                fill={layer.fill}
                stroke={layer.stroke}
                strokeWidth={layer.strokeWidth}
                strokeOpacity={layer.strokeOpacity}
              >
                {layer.scales.flatMap((s) =>
                  ROTATIONS.map((r) => (
                    <use key={`${s}-${r}`} href="#bc-petal-path" transform={`rotate(${r + layer.offset}) scale(${s})`} />
                  )),
                )}
              </g>
            ))}
            <circle r="2.4" fill="url(#bc-shine)" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}
