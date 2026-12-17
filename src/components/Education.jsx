import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'

export default function Education() {
  return (
    <motion.section
      className="education section-shell"
      id="education"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
    >
      <div>
        <p className="section-kicker">04 / Education</p>
        <h2>My Academic<br />Journey</h2>
      </div>
      <article className="education-item">
        <div className="education-icon" aria-hidden="true">
          <GraduationCap size={24} />
        </div>
        <div>
          <span>BCA</span>
          <h3>Bachelor of Computer Applications</h3>
          <p>KLE's SSMS BCA College, Athani</p>
        </div>
      </article>
    </motion.section>
  )
}
