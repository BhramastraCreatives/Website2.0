import Reveal from '../Reveal';
import './Showcase.css';

const BARS = [
  { x: 172, y: 144, h: 26, delay: 300 },
  { x: 196, y: 132, h: 38, delay: 420 },
  { x: 220, y: 136, h: 34, delay: 540 },
  { x: 244, y: 118, h: 52, delay: 660 },
  { x: 268, y: 104, h: 66, delay: 780 },
];

function WebsiteArt() {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="Website and analytics illustration">
      <rect x="14" y="14" width="292" height="192" rx="10" fill="#0d1224" stroke="#1c2340" />
      <rect x="14" y="14" width="292" height="26" rx="10" fill="#10163a" />
      <circle cx="30" cy="27" r="3.5" fill="#ff5468" />
      <circle cx="42" cy="27" r="3.5" fill="#8e96ff" />
      <circle cx="54" cy="27" r="3.5" fill="#3a35c8" />
      <rect x="30" y="58" width="118" height="10" rx="3" fill="#eef1ff" />
      <rect x="30" y="76" width="86" height="6" rx="3" fill="#3b4468" />
      <rect x="30" y="88" width="104" height="6" rx="3" fill="#3b4468" />
      <rect x="30" y="108" width="68" height="20" rx="10" fill="url(#bc-petal-hot)" />
      <rect x="30" y="146" width="110" height="46" rx="6" fill="#10163a" stroke="#1c2340" />
      {BARS.map((b) => (
        <rect
          key={b.x}
          className="chart-bar"
          x={b.x}
          y={b.y}
          width="14"
          height={b.h}
          rx="3"
          fill="#4338ca"
          style={{ transitionDelay: `${b.delay}ms` }}
        />
      ))}
      <path
        className="chart-line"
        pathLength="1"
        d="M172 118 L196 108 L220 114 L244 88 L268 76 L292 58"
        stroke="#ff5468"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="292" cy="58" r="4" fill="#ff5468" />
    </svg>
  );
}

const Heart = ({ d, fill, opacity, delay }) => (
  <g className="float-heart" style={delay ? { animationDelay: delay } : undefined}>
    <path d={d} fill={fill} opacity={opacity} />
  </g>
);

function ReelArt() {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="Reel on a phone illustration">
      <rect x="104" y="6" width="112" height="208" rx="18" fill="#0d1224" stroke="#2a3358" strokeWidth="2" />
      <rect x="112" y="16" width="96" height="188" rx="12" fill="url(#bc-petal)" />
      <circle cx="160" cy="92" r="26" fill="rgba(255,84,104,.25)" stroke="#ff5468" />
      <path d="M153 80 L174 92 L153 104Z" fill="#eef1ff" />
      <rect x="122" y="164" width="60" height="6" rx="3" fill="#eef1ff" />
      <rect x="122" y="176" width="40" height="5" rx="2.5" fill="#8e96b8" />
      <Heart d="M196 136 c-6-8-18-2-12 8 l12 12 12-12 c6-10-6-16-12-8z" fill="#ff5468" />
      <Heart d="M246 98 c-5-7-15-2-10 7 l10 10 10-10 c5-9-5-14-10-7z" fill="#ff9aa8" opacity=".8" delay=".8s" />
      <Heart d="M70 120 c-5-7-15-2-10 7 l10 10 10-10 c5-9-5-14-10-7z" fill="#8e96ff" opacity=".8" delay="1.6s" />
    </svg>
  );
}

function RoasArt() {
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label="Return on ad spend gauge illustration">
      <circle cx="160" cy="110" r="92" fill="none" stroke="#1c2340" strokeDasharray="3 9" />
      <circle
        cx="160"
        cy="110"
        r="66"
        fill="none"
        stroke="#1c2340"
        strokeWidth="12"
        pathLength="1"
        strokeDasharray=".75 1"
        transform="rotate(135 160 110)"
      />
      <circle
        className="gauge-arc"
        cx="160"
        cy="110"
        r="66"
        fill="none"
        stroke="url(#bc-shine)"
        strokeWidth="12"
        strokeLinecap="round"
        pathLength="1"
        transform="rotate(135 160 110)"
        style={{ strokeDasharray: '.75 1' }}
      />
      <text x="160" y="116" textAnchor="middle" fontFamily="Syncopate,sans-serif" fontWeight="700" fontSize="30" fill="#eef1ff">
        3.5x
      </text>
      <text x="160" y="140" textAnchor="middle" fontFamily="Space Grotesk,sans-serif" fontSize="11" letterSpacing="3" fill="#8e96b8">
        ROAS
      </text>
    </svg>
  );
}

const ITEMS = [
  { Art: WebsiteArt, title: 'Websites that convert', text: 'Fast, premium pages designed around one goal: turning visitors into enquiries.' },
  { Art: ReelArt, title: 'Reels that travel', text: 'Scroll-stopping short video, scripted, shot and edited for the feed.' },
  { Art: RoasArt, title: 'Ads that pay back', text: 'Meta and Google campaigns tracked to the number that matters: return on spend.' },
];

export default function Showcase() {
  return (
    <section id="show" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <div className="eyebrow">Craft in action</div>
            <h2>
              Built to <span className="text-accent">perform</span>
            </h2>
          </div>
          <span className="signature">design that works</span>
        </Reveal>
        <div className="showcase-grid">
          {ITEMS.map(({ Art, title, text }) => (
            <Reveal as="article" key={title} className="showcase-card">
              <Art />
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
