import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Contact() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatus('The contact form is ready, but email submission needs a real service to be configured.')
  }

  return (
    <section className="contact section-shell" id="contact">
      <motion.div
        className="contact-copy"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <p className="section-kicker">06 / Contact</p>
        <h2>Let's<br />Connect</h2>
        <p>Interested in my work or have an opportunity to discuss? Reach out through the form or find me online.</p>
        <div className="contact-links">
          <a href="mailto:poojachougala460@gmail.com" aria-label="Email">
            <Mail size={18} /> poojachougala460@gmail.com
          </a>
          <a href="https://github.com/pchougala704-ctrl" target="_blank" rel="noreferrer">
            <Github size={18} /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/pooja-chougala-183550388/" target="_blank" rel="noreferrer">
            <Linkedin size={18} /> LinkedIn
          </a>
        </div>
      </motion.div>
      <motion.form
        className="contact-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="form-row">
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required placeholder="Your name" />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
          </label>
        </div>
        <label>
          Subject
          <input name="subject" type="text" required placeholder="What would you like to discuss?" />
        </label>
        <label>
          Message
          <textarea name="message" required rows="5" placeholder="Write your message..." />
        </label>
        <button className="button button-primary" type="submit">Send message</button>
        {status && <p className="form-status" role="status">{status}</p>}
      </motion.form>
    </section>
  )
}
