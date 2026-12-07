import './ServiceArt.css';

// One geometric illustration per service, drawn in the brand palette and the
// lotus gradients from SvgDefs. Used large on service pages and small on cards.
// Each is a distinct concept: construction grid (brand), feed + network
// (social), bars + target (performance), aperture + timeline (video), stacked
// layouts (web) and lens + compounding curve (SEO).

function BrandArt() {
  return (
    <>
      <g className="sa-spin" style={{ transformOrigin: '200px 140px' }} fill="none" stroke="#2a3358">
        <circle cx="200" cy="140" r="104" strokeDasharray="2 7" />
        <circle cx="200" cy="140" r="78" />
        <path d="M200 26 V254 M86 140 H314" strokeOpacity=".7" />
        <path d="M128 68 L272 212 M272 68 L128 212" strokeOpacity=".45" />
      </g>
      <circle cx="200" cy="140" r="52" fill="#070a1a" stroke="url(#bc-shine)" strokeWidth="1.5" />
      <g transform="translate(200 140)" strokeLinejoin="round">
        {[0, 72, 144, 216, 288].map((r) => (
          <use key={r} href="#bc-petal-path" transform={`rotate(${r}) scale(1.45)`} fill="url(#bc-petal)" stroke="url(#bc-shine)" strokeWidth=".6" />
        ))}
        {[36, 108, 180, 252, 324].map((r) => (
          <use key={r} href="#bc-petal-path" transform={`rotate(${r}) scale(1.05)`} fill="url(#bc-petal-hot)" stroke="url(#bc-shine)" strokeWidth=".6" />
        ))}
        <circle r="5" fill="#ff5468" />
      </g>
      <g className="sa-rise">
        {['#ff5468', '#4338ca', '#ff9aa8', '#eef1ff'].map((c, i) => (
          <rect key={c} x={34 + i * 26} y="236" width="20" height="20" fill={c} style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </g>
      <text x="366" y="256" textAnchor="end" fontFamily="Syncopate, sans-serif" fontWeight="700" fontSize="30" fill="#eef1ff">
        Aa
      </text>
      <path d="M300 226 H366" stroke="#ff5468" strokeWidth="1.5" />
    </>
  );
}

function SocialArt() {
  const fills = ['url(#bc-petal)', '#10163a', 'url(#bc-petal-hot)', '#10163a', 'url(#bc-petal-hot)', 'url(#bc-petal)', 'url(#bc-petal)', '#10163a', 'url(#bc-petal-hot)'];
  return (
    <>
      <g>
        {fills.map((f, i) => (
          <rect
            key={i}
            className="sa-tile"
            x={40 + (i % 3) * 56}
            y={52 + Math.floor(i / 3) * 56}
            width="50"
            height="50"
            fill={f}
            stroke="#2a3358"
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
        <path d="M89 120 L104 130 L89 140Z" fill="#eef1ff" />
      </g>
      <g fill="none" stroke="#2a3358">
        {[[300, 62], [354, 120], [338, 204], [262, 226], [232, 150], [272, 96]].map(([x, y]) => (
          <path key={`${x}${y}`} d={`M296 150 L${x} ${y}`} />
        ))}
      </g>
      {[[300, 62], [354, 120], [338, 204], [262, 226], [232, 150], [272, 96]].map(([x, y], i) => (
        <circle key={`${x}-${y}`} className="sa-pulse" cx={x} cy={y} r={i % 2 ? 7 : 10} fill={i % 3 ? '#4338ca' : '#ff5468'} style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <circle cx="296" cy="150" r="22" fill="#070a1a" stroke="url(#bc-shine)" strokeWidth="1.5" />
      <path d="M296 160 c-9-8-17-15-9-22 c4-3 8-1 9 2 c1-3 5-5 9-2 c8 7 0 14-9 22z" fill="#ff5468" />
    </>
  );
}

function PerformanceArt() {
  const bars = [44, 70, 62, 104, 132];
  return (
    <>
      <path d="M40 236 H360" stroke="#2a3358" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M40 ${86 + i * 37.5} H360`} stroke="#1c2340" strokeDasharray="2 6" />
      ))}
      {bars.map((h, i) => (
        <rect
          key={i}
          className="sa-bar"
          x={58 + i * 44}
          y={236 - h}
          width="26"
          height={h}
          fill={i === bars.length - 1 ? 'url(#bc-petal-hot)' : '#4338ca'}
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
      <path
        className="sa-draw"
        pathLength="1"
        d="M71 176 L115 150 L159 160 L203 118 L247 92 L300 64"
        fill="none"
        stroke="#ff5468"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="none">
        <circle cx="314" cy="84" r="40" stroke="#2a3358" />
        <circle cx="314" cy="84" r="26" stroke="#3a35c8" />
        <circle cx="314" cy="84" r="12" stroke="url(#bc-shine)" strokeWidth="2" />
      </g>
      <circle className="sa-pulse" cx="314" cy="84" r="5" fill="#ff5468" />
    </>
  );
}

function VideoArt() {
  const blades = [0, 60, 120, 180, 240, 300];
  return (
    <>
      <g className="sa-spin" style={{ transformOrigin: '200px 118px' }}>
        <circle cx="200" cy="118" r="86" fill="none" stroke="#2a3358" strokeDasharray="3 8" />
        {blades.map((r) => (
          <path
            key={r}
            d="M200 118 L200 50 L252 82Z"
            transform={`rotate(${r} 200 118)`}
            fill={r % 120 ? 'url(#bc-petal)' : 'url(#bc-petal-hot)'}
            stroke="#070a1a"
            strokeWidth="2"
          />
        ))}
      </g>
      <circle cx="200" cy="118" r="30" fill="#070a1a" stroke="url(#bc-shine)" strokeWidth="1.5" />
      <path d="M192 104 L214 118 L192 132Z" fill="#eef1ff" />
      <rect x="40" y="226" width="320" height="40" fill="#0d1224" stroke="#2a3358" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={48 + i * 19.6} y="230" width="8" height="4" fill="#2a3358" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={50 + i * 62} y="238" width="54" height="22" fill={i === 2 ? 'url(#bc-petal-hot)' : '#10163a'} />
      ))}
      <path className="sa-scan" d="M60 220 V272" stroke="#ff5468" strokeWidth="2" />
    </>
  );
}

function WebArt() {
  const pane = (dx, dy, cls, opacity) => (
    <g transform={`translate(${dx} ${dy})`} opacity={opacity}>
      <g className={cls}>
      <rect width="210" height="150" fill="#0d1224" stroke="#2a3358" />
      <rect width="210" height="16" fill="#10163a" />
      <circle cx="12" cy="8" r="3" fill="#ff5468" />
      <circle cx="22" cy="8" r="3" fill="#8e96ff" />
      <rect x="16" y="32" width="98" height="9" fill="#eef1ff" />
      <rect x="16" y="48" width="74" height="5" fill="#3b4468" />
      <rect x="16" y="58" width="86" height="5" fill="#3b4468" />
      <rect x="16" y="74" width="54" height="16" fill="url(#bc-petal-hot)" />
      <rect x="128" y="30" width="66" height="62" fill="url(#bc-petal)" />
      <rect x="16" y="106" width="56" height="30" fill="#10163a" />
      <rect x="78" y="106" width="56" height="30" fill="#10163a" />
      <rect x="140" y="106" width="54" height="30" fill="#10163a" />
      </g>
    </g>
  );
  return (
    <>
      <g stroke="#1c2340">
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${20 + i * 30} 20 V280`} />
        ))}
      </g>
      {pane(150, 36, 'sa-float sa-float--3', 0.45)}
      {pane(110, 70, 'sa-float sa-float--2', 0.75)}
      {pane(64, 104, 'sa-float', 1)}
    </>
  );
}

function SeoArt() {
  const ranks = [120, 92, 104, 72, 84];
  return (
    <>
      <path
        className="sa-draw"
        pathLength="1"
        d="M36 262 C140 258 210 236 258 190 S330 84 366 40"
        fill="none"
        stroke="#3a35c8"
        strokeWidth="2"
      />
      {[[36, 262], [124, 256], [200, 238], [258, 190], [312, 118], [366, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3 + i} fill={i === 5 ? '#ff5468' : '#4338ca'} />
      ))}
      <g className="sa-drift">
        <circle cx="168" cy="132" r="72" fill="#070a1a" stroke="url(#bc-shine)" strokeWidth="3" />
        {ranks.map((w, i) => (
          <rect key={i} x="122" y={88 + i * 18} width={w * 0.78} height="10" fill={i === 0 ? 'url(#bc-petal-hot)' : '#2a3358'} />
        ))}
        <path d="M220 184 L262 226" stroke="url(#bc-shine)" strokeWidth="12" strokeLinecap="round" />
      </g>
    </>
  );
}

const ARTS = { 1: BrandArt, 2: SocialArt, 3: PerformanceArt, 4: VideoArt, 5: WebArt, 6: SeoArt };

export default function ServiceArt({ art, label, className = '' }) {
  const Art = ARTS[art];
  return (
    <svg
      className={`service-art ${className}`}
      viewBox="0 0 400 300"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
      focusable="false"
    >
      <Art />
    </svg>
  );
}
