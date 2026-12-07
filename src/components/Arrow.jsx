// Small drawn arrow used in text links and buttons.
export default function Arrow({ className = '' }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M3 13 L13 3 M5.5 3 H13 V10.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}
