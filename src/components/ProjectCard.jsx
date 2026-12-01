import { useCardFx } from '../hooks/useCardFx';
import './ProjectCard.css';

// Case-study card. The result line slides in on hover/focus, and is always
// visible on touch screens.
export default function ProjectCard({ project, className = '' }) {
  const ref = useCardFx({ tilt: true });
  return (
    <article ref={ref} className={`project-card ${className}`} tabIndex={0}>
      <div className={`art art--${project.art}`} />
      <small>{project.tags}</small>
      <h3>{project.name}</h3>
      <div className="project-card__result">{project.result}</div>
    </article>
  );
}
