import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section className="skills section-shell" id="skills">
      <p className="section-kicker">02 / Skills</p>
      <div className="section-heading-row">
        <h2>Technologies I<br />Work With</h2>
        <p>A growing toolkit for creating complete, practical web experiences.</p>
      </div>
      <div className="skill-list">
        {skillGroups.map((group, index) => (
          <motion.article
            className="skill-group"
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <span className="skill-number">{group.number}</span>
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
