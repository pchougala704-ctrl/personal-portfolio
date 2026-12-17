import { motion } from 'framer-motion'
import { Code2, Server, Palette } from 'lucide-react'

const certifications = [
  { title: 'Frontend Development', detail: 'HTML, CSS, JavaScript and React.js', icon: Code2 },
  { title: 'Backend Development', detail: 'Node.js, Express.js, REST APIs and Database Management', icon: Server },
  { title: 'UI/UX Design', detail: 'UI Design, UX Principles and Responsive Design', icon: Palette },
]

export default function Certifications() {
  return (
    <section className="certifications section-shell" id="certifications">
      <p className="section-kicker">05 / Certifications</p>
      <h2>Learning &amp;<br />Certifications</h2>
      <div className="certification-grid">
        {certifications.map(({ title, detail, icon: Icon }, index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.07 }}
          >
            <Icon size={22} />
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
