import Breadcrumbs from './Breadcrumbs';
import './PageShell.css';

// Common wrapper for inner pages: background, spacing, breadcrumbs, title, lead.
// Titles and descriptions for search come from data/seo.js.
export default function PageShell({ id, title, lead, before, children }) {
  return (
    <main id={id} className="page">
      <div className="container">
        {before}
        <Breadcrumbs />
        {title && <h1 className="page__title">{title}</h1>}
        {lead && <p className="page__lead">{lead}</p>}
        {children}
      </div>
    </main>
  );
}
