import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react'

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <section className="hero section-shell" id="home">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <p className="eyebrow">BCA Student · Aspiring Full Stack Developer</p>
        <h1>
          Pooja
          <span>Chougala.</span>
        </h1>
        <p className="tagline">Learning, Building and Growing Through Technology.</p>
        <p className="hero-intro">
          Hello! I'm Pooja Chougala, a BCA student passionate about technology and web development.
          I enjoy building responsive applications, solving problems, and continuously improving
          my development skills.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View projects <ArrowDownRight size={18} />
          </a>
          <a
            className="button button-secondary"
            href={`${import.meta.env.BASE_URL}resume/pooja-resume.pdf`}
            download
            title="Place your PDF at public/resume/pooja-resume.pdf"
          >
            <Download size={17} /> Download resume
          </a>
        </div>
        <div className="social-row" aria-label="Social links">
          <a href="https://github.com/pchougala704-ctrl" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={19} /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/pooja-chougala-183550388/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={19} /> LinkedIn
          </a>
        </div>
      </motion.div>

      <motion.div
        className="portrait-wrap"
        initial={{ opacity: 0, scale: 0.96, rotate: 2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
      >
        <div className="portrait-frame">
          {imageFailed ? (
            <div className="portrait-placeholder" role="img" aria-label="Pooja Chougala initials">PC</div>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}images/pooja-profile.jpg`}
              alt="Pooja Chougala"
              onError={() => setImageFailed(true)}
            />
          )}
        </div>
        <p className="portrait-note">Curious mind.<br />Creative code.</p>
      </motion.div>
    </section>
  )
}
