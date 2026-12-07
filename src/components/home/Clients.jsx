import { GALLERY_TILES, GALLERY_ROW_A, GALLERY_ROW_B } from '../../data/content';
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

// Two counter-scrolling rows of discipline tiles (decorative).
// The client-name ticker that used to sit above it listed sample names, so it
// was removed; add a ticker back only with real client names.
export default function Clients() {
  return (
    <div className="gallery" aria-hidden="true">
      <GalleryRow order={GALLERY_ROW_A} />
      <GalleryRow order={GALLERY_ROW_B} reverse />
    </div>
  );
}
