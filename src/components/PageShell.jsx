import { usePageMeta } from '../hooks/usePageMeta';
import './PageShell.css';

// Common wrapper for inner pages: background, spacing, eyebrow, title, lead.
export default function PageShell({ id, eyebrow, title, lead, metaTitle, metaDescription, before, children }) {
  usePageMeta(metaTitle, metaDescription);
  return (
    <main id={id} className="page">
      <div className="container">
        {before}
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        {title && <h1 className="page__title">{title}</h1>}
        {lead && <p className="page__lead">{lead}</p>}
        {children}
      </div>
    </main>
  );
}
