import { CLIENTS, GALLERY_TILES, GALLERY_ROW_A, GALLERY_ROW_B } from '../../data/content';
import './Clients.css';

function GalleryRow({ order, reverse }) {
  const tiles = [...order, ...order];
  return (
    <div className={`gallery__row ${reverse ? 'gallery__row--reverse' : ''}`}>
      {tiles.map((idx, i) => {
        const [art, label] = GALLERY_TILES[idx];
        return (
          <div key={i} className={`gallery__tile art--${art}`}>
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

// Client name ticker followed by two counter-scrolling rows of tiles.
export default function Clients() {
  const names = [...CLIENTS, ...CLIENTS];
  return (
    <>
      <div className="eyebrow eyebrow--center clients__eyebrow">Trusted by growing brands</div>
      <div className="clients">
        <p className="visually-hidden">Clients include {CLIENTS.join(', ')}.</p>
        <div className="clients__track" aria-hidden="true">
          {names.map((n, i) => (
            <span key={i}>{n}</span>
          ))}
        </div>
      </div>
      <div className="gallery" aria-hidden="true">
        <GalleryRow order={GALLERY_ROW_A} />
        <GalleryRow order={GALLERY_ROW_B} reverse />
      </div>
    </>
  );
}
