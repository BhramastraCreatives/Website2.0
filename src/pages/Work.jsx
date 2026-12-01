import PageShell from '../components/PageShell';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../data/content';
import './Work.css';

export default function WorkPage() {
  return (
    <PageShell
      id="page-work"
      metaTitle="Work"
      metaDescription="A sample of the brands Bhramastra Creative’s has helped grow."
      eyebrow="Portfolio"
      title={<>Selected <span className="text-accent">work</span></>}
      lead="A sample of the brands we have helped grow."
    >
      <div className="project-grid">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.name} project={p} className="project-grid__card" />
        ))}
      </div>
    </PageShell>
  );
}
