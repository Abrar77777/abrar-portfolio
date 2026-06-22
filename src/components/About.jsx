import { motion } from 'framer-motion'
import { profile } from '../constants/data'
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa'

export default function About() {
  return (
    <section id="about" className="section-pad">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-display text-sm tracking-[0.3em] text-cyan">01 · WHO I AM</p>
        <h2 className="mt-2 font-display text-4xl font-bold">About Me</h2>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div className="glass rounded-2xl p-8 md:col-span-2">
            <p className="leading-relaxed text-slatey">
              I&apos;m an <span className="text-cyan">AI/ML Engineer</span> who builds
              LLM-powered applications, retrieval-augmented generation (RAG) systems, and
              computer-vision pipelines. From semantic search with FAISS and LLaMA-3 to
              real-time object detection with YOLOv8, I focus on shipping
              <span className="text-violet"> production-ready</span> solutions that turn
              messy, unstructured data into measurable business impact.
            </p>
            <p className="mt-4 leading-relaxed text-slatey">
              My background blends a data-analyst foundation (EDA, SQL, ETL) with modern
              generative-AI and agentic workflows — so I can take an idea from raw data all
              the way to a deployed, citation-grounded AI product.
            </p>
          </div>

          <div className="glass flex flex-col justify-center gap-5 rounded-2xl p-8">
            <Info icon={<FaMapMarkerAlt />} label="Location" value={profile.location} />
            <Info icon={<FaEnvelope />} label="Email" value={profile.email} />
            <Info icon={<FaPhone />} label="Phone" value={profile.phone} />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Info({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-cyan">{icon}</span>
      <div>
        <p className="text-xs uppercase tracking-wider text-slatey">{label}</p>
        <p className="text-sm">{value}</p>
      </div>
    </div>
  )
}
