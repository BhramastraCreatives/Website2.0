import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { SERVICE_LIST, servicePath } from '../data/services';

// Shown for any address that doesn't exist (and served as 404.html).
export default function NotFound() {
  return (
    <PageShell
      id="page-not-found"
      title={<>Page not <span className="text-accent">found</span></>}
      lead="The page you were looking for doesn’t exist or has moved. These might help:"
    >
      <ul className="not-found__links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services/">All services</Link></li>
        {SERVICE_LIST.map((s) => (
          <li key={s.slug}><Link to={servicePath(s.slug)}>{s.title}</Link></li>
        ))}
        <li><Link to="/contact/">Contact us</Link></li>
      </ul>
    </PageShell>
  );
}
