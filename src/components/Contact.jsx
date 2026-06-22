import { motion } from 'framer-motion'
import { profile } from '../constants/data'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="section-pad">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass relative overflow-hidden rounded-3xl p-10 text-center"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(34,211,238,0.18), transparent 60%)',
          }}
        />
        <p className="font-display text-sm tracking-[0.3em] text-cyan">06 · LET&apos;S TALK</p>
        <h2 className="mt-2 font-display text-4xl font-bold">
          Building something with <span className="gradient-text">AI?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-slatey">
          I&apos;m open to AI/ML engineering roles and collaborations. Drop a message and
          let&apos;s turn data into impact.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block rounded-full bg-gradient-to-r from-cyan to-violet px-8 py-3 font-medium shadow-glow transition-transform hover:scale-105"
          style={{ color: '#05060f' }}
        >
          Say Hello
        </a>

        <div className="mt-8 flex items-center justify-center gap-6 text-2xl">
          <a href={`mailto:${profile.email}`} className="text-slatey hover:text-cyan" aria-label="email">
            <FaEnvelope />
          </a>
          <a href={`tel:${profile.phone}`} className="text-slatey hover:text-cyan" aria-label="phone">
            <FaPhone />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-slatey hover:text-cyan" aria-label="github">
            <FaGithub />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-slatey hover:text-cyan" aria-label="linkedin">
            <FaLinkedin />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
