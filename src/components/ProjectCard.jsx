import { useCardFx } from '../hooks/useCardFx';
import Arrow from './Arrow';
import './ProjectCard.css';

// Case-study card. The result line slides in on hover/focus, and is always
// visible on touch screens. With a `url`, the name becomes a link that covers
// the whole card and opens the project in a new tab. With a `logo`, the
// client's logo sits on a white plate in the top of the card.
export default function ProjectCard({ project, className = '' }) {
  const ref = useCardFx({ tilt: true });
  return (
    <article ref={ref} className={`project-card ${className}`} tabIndex={project.url ? undefined : 0}>
      <div className={`art art--${project.art}`} />
      {project.logo && (
        <div className="project-card__logo">
          <img
            src={project.logo.src}
            width={project.logo.width}
            height={project.logo.height}
            alt={`${project.name} logo`}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
      <small>{project.tags}</small>
      <h3>
        {project.url ? (
          <a className="project-card__link" href={project.url} target="_blank" rel="noopener">
            {project.name}
            <Arrow />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ) : (
          project.name
        )}
      </h3>
      <div className="project-card__result">{project.result}</div>
    </article>
  );
}
