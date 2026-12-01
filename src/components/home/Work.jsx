import { PROJECTS } from '../../data/content';
import Reveal from '../Reveal';
import ProjectCard from '../ProjectCard';
import './Work.css';

export default function Work() {
  return (
    <section id="work" className="section work">
      <div className="container">
        <div className="eyebrow">02 — Selected work</div>
        <Reveal className="section-head">
          <h2>
            Selected <span className="text-outline">work</span>
          </h2>
          <span className="signature">swipe →</span>
        </Reveal>
        <div className="work__scroller" tabIndex={0} role="region" aria-label="Case studies">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.name} project={p} className="work__card" />
          ))}
        </div>
      </div>
    </section>
  );
}
