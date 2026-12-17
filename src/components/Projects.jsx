import { motion } from 'framer-motion'
import { Github } from 'lucide-react'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section className="projects section-shell" id="projects">
      <p className="section-kicker">03 / Projects</p>
      <div className="section-heading-row">
        <h2>Things I've<br />Been Building</h2>
        <p>Selected applications developed as part of my learning journey.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card accent-${project.accent}`}
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <div className="project-top">
              <span>{project.number}</span>
              <div className="project-links">
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub repository`}>
                    <Github size={18} />
                  </a>
                ) : (
                  <span title="Repository link not provided" aria-label="Repository link not provided">
                    <Github size={18} />
                  </span>
                )}
              </div>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="tech-list" aria-label="Technologies used">
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
