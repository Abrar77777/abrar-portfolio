import { motion } from 'framer-motion'
import { experience } from '../constants/data'
import { FaBriefcase } from 'react-icons/fa'

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-display text-sm tracking-[0.3em] text-cyan">03 · JOURNEY</p>
        <h2 className="mt-2 font-display text-4xl font-bold">Experience</h2>

        <div className="mt-10 border-l border-slatey/20 pl-8">
          {experience.map((exp) => (
            <div key={exp.role} className="relative">
              <span className="absolute -left-[42px] flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-violet text-xs text-base shadow-glow">
                <FaBriefcase style={{ color: '#05060f' }} />
              </span>
              <div className="glass rounded-2xl p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">{exp.role}</h3>
                  <span className="text-sm text-cyan">{exp.period}</span>
                </div>
                <p className="mt-1 text-violet">{exp.company}</p>
                <ul className="mt-4 space-y-2.5">
                  {exp.points.map((p, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slatey">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
