import { motion } from 'framer-motion'
import { education, certifications } from '../constants/data'
import { FaGraduationCap, FaCertificate } from 'react-icons/fa'

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-display text-sm tracking-[0.3em] text-cyan">05 · FOUNDATION</p>
        <h2 className="mt-2 font-display text-4xl font-bold">Education &amp; Certifications</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* education */}
          <div className="space-y-5">
            {education.map((e) => (
              <div key={e.degree} className="glass rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <span className="mt-1 text-xl text-cyan">
                    <FaGraduationCap />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold">{e.degree}</h3>
                    <p className="mt-1 text-sm text-slatey">{e.school}</p>
                    <div className="mt-2 flex gap-4 text-xs">
                      <span className="text-violet">{e.period}</span>
                      <span className="rounded-full bg-cyan/10 px-2 py-0.5 text-cyan">
                        {e.score}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* certifications */}
          <div className="glass rounded-2xl p-6">
            <h3 className="mb-4 flex items-center gap-2 font-display font-semibold">
              <FaCertificate className="text-violet" /> Certifications
            </h3>
            <ul className="space-y-3">
              {certifications.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-slatey">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
