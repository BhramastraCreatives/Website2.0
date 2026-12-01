import { useEffect, useState } from 'react';
import { useUi } from '../context/UiContext';
import { prefersReducedMotion } from '../utils/media';
import { LogoMark } from './Logo';
import './Loader.css';

// Intro screen: counts to 100%, fades out, then tells the app it is ready
// (the hero title animation waits for this).
export default function Loader() {
  const { setReady } = useUi();
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const step = prefersReducedMotion() ? 100 : 4;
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
        }, 250);
      }
    }, 70);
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
