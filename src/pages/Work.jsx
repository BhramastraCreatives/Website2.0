import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import ProjectCard from '../components/ProjectCard';
import ContactLink from '../components/ContactLink';
import { PROJECTS } from '../data/content';
import './Work.css';

export default function WorkPage() {
  return (
    <PageShell
      id="page-work"
      title={<>Selected <span className="text-accent">work</span></>}
      lead="Real projects only; this page grows with our client list."
    >
      <div className="project-grid">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.name} project={p} className="project-grid__card" />
        ))}
      </div>
      <div className="work-next">
        <h2>Want your brand here next?</h2>
        <p>
          Explore <Link to="/services/video-production-reels/">video and reels</Link> or{' '}
          <Link to="/services/social-media-marketing/">social media marketing</Link>.
        </p>
        <div className="button-row">
          <ContactLink className="btn">Start a project</ContactLink>
          <Link className="btn btn--ghost" to="/audit/">Get a free audit</Link>
        </div>
      </div>
    </PageShell>
  );
}
