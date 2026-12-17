import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.section
      className="about section-shell"
      id="about"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55 }}
    >
      <div>
        <p className="section-kicker">01 / About</p>
        <h2>A Little<br />About Me</h2>
      </div>
      <div className="about-copy">
        <p className="about-lead">
          I'm a BCA student building a strong foundation in technology while turning ideas into
          practical web applications.
        </p>
        <p>
          My interest in web development comes from the chance to combine logical problem-solving
          with thoughtful, useful experiences. I enjoy learning across the stack, exploring both
          frontend and backend concepts, and improving a little with every project I build.
        </p>
      </div>
    </motion.section>
  )
}
