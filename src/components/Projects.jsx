import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects } from '../constants/data'
import { FaGithub, FaArrowRight } from 'react-icons/fa'

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-display text-sm tracking-[0.3em] text-cyan">04 · BUILD LOG</p>
        <h2 className="mt-2 font-display text-4xl font-bold">Featured Projects</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const accent = project.accent === 'violet' ? '#8b5cf6' : '#22d3ee'

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: -py * 8, y: px * 8 })
  }

  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        borderColor: `${accent}33`,
      }}
      className="glass group flex flex-col rounded-2xl p-6 transition-shadow duration-300 hover:shadow-glow"
    >
      <div className="mb-4 flex items-center justify-between">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-xl text-lg"
          style={{ background: `${accent}1a`, color: accent }}
        >
          <FaGithub />
        </span>
        <FaArrowRight className="text-slatey transition-all group-hover:translate-x-1 group-hover:text-cyan" />
      </div>

      <h3 className="font-display text-lg font-semibold leading-snug">{project.title}</h3>

      <ul className="mt-3 flex-1 space-y-2">
        {project.points.map((pt, i) => (
          <li key={i} className="text-xs leading-relaxed text-slatey">
            • {pt}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-full px-2.5 py-1 text-[11px]"
            style={{ background: `${accent}14`, color: accent }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.a>
  )
}
