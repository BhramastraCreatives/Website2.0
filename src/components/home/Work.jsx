import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/content';
import Reveal from '../Reveal';
import ProjectCard from '../ProjectCard';
import Arrow from '../Arrow';
import './Work.css';

// Real portfolio only: this section lists what's in PROJECTS.
export default function Work() {
  return (
    <section id="work" className="section work">
      <div className="container work__grid">
        <Reveal className="work__copy">
          <h2>
            Our <span className="text-outline">work</span>
          </h2>
          <p>Real work only: our TheChessNook content passed 15,000 views last month.</p>
          <Link className="text-link" to="/work/">
            See all work <Arrow />
          </Link>
        </Reveal>
        <div className="work__cards">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.name} project={p} className="work__card" />
          ))}
        </div>
      </div>
    </section>
  );
}
