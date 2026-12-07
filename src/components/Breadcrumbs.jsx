import { Link, useLocation } from 'react-router-dom';
import { getBreadcrumbs } from '../data/seo';
import './Breadcrumbs.css';

// Breadcrumb trail for the current page (matches the BreadcrumbList schema
// baked into the page by the prerender).
export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const trail = getBreadcrumbs(pathname);
  if (!trail.length) return null;
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((c, i) => (
          <li key={c.path}>
            {i < trail.length - 1 ? <Link to={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
