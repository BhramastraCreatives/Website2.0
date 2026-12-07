import { useEffect, useState } from 'react';
import { useUi } from '../context/UiContext';
import { prefersReducedMotion } from '../utils/media';
import { LogoMark } from './Logo';
import './Loader.css';

// Intro screen: counts to 100%, fades out, then tells the app it is ready
// (the hero title animation waits for this). It plays once per browser
// session and lasts well under a second; an inline script in index.html adds
// .intro-seen to <html> on later page loads so it never even paints.
const SEEN_KEY = 'bc-intro-seen';
export default function Loader() {
  const { setReady } = useUi();
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains('intro-seen')) {
      setReady(true);
      setRemoved(true);
      return undefined;
    }
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* storage unavailable: the intro simply plays again next time */
    }
    const step = prefersReducedMotion() ? 100 : 10;
    let value = 0;
    let doneTimer;
    let removeTimer;
    const timer = setInterval(() => {
      value = Math.min(100, value + step);
      setProgress(value);
      if (value >= 100) {
        clearInterval(timer);
        doneTimer = setTimeout(() => {
          setHidden(true);
          setReady(true);
          removeTimer = setTimeout(() => setRemoved(true), 900);
        }, 120);
      }
    }, 45);
    return () => {
      clearInterval(timer);
      clearTimeout(doneTimer);
      clearTimeout(removeTimer);
    };
  }, [setReady]);

  if (removed) return null;

  return (
    <div className={`loader ${hidden ? 'is-hidden' : ''}`} role="status" aria-live="polite" aria-label="Loading">
      <LogoMark className="loader__logo" label="Bhramastra Creative’s logo" />
      <div className="loader__count" aria-hidden="true">
        {progress}%
      </div>
    </div>
  );
}
