import { motion } from 'framer-motion'
import { skills, techIcons } from '../constants/data'

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-display text-sm tracking-[0.3em] text-cyan">02 · TOOLKIT</p>
        <h2 className="mt-2 font-display text-4xl font-bold">Skills &amp; Stack</h2>

        {/* tech icon marquee */}
        <div className="mt-8 flex flex-wrap gap-4">
          {techIcons.map(({ Icon, name }) => (
            <div
              key={name}
              className="glass group flex items-center gap-2 rounded-xl px-4 py-2.5 transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <Icon className="text-xl text-cyan transition-colors group-hover:text-violet" />
              <span className="text-sm text-slatey">{name}</span>
            </div>
          ))}
        </div>

        {/* grouped skills */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <motion.div
              key={group.title}
              className="glass rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <h3 className="font-display text-lg font-semibold gradient-text">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slatey/15 bg-base/40 px-3 py-1 text-xs text-slatey"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
