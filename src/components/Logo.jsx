import { Link } from 'react-router-dom';
import './Logo.css';

export function LogoMark({ className = '', size, label }) {
  const style = size ? { width: size, height: size } : undefined;
  return (
    <svg
      className={`logo-mark ${className}`}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
      focusable="false"
    >
      <use href="#bc-logo" />
    </svg>
  );
}

// Logo + wordmark linking to the home page.
export default function Logo({ className = '', onClick }) {
  return (
    <Link className={`logo ${className}`} to="/" onClick={onClick} aria-label="Bhramastra Creative’s, home">
      <LogoMark />
      <span aria-hidden="true">
        BHRAMASTRA<small>CREATIVE’S</small>
      </span>
    </Link>
  );
}
