import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../constants/data'
import { FaGithub, FaLinkedin, FaArrowDown } from 'react-icons/fa'

const AICore = lazy(() => import('./canvas/AICore'))

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-6 pt-24"
    >
      <div className="grid w-full max-w-6xl items-center gap-10 md:grid-cols-2">
        {/* left: text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 font-display text-sm tracking-[0.3em] text-cyan">
            HELLO, I&apos;M
          </p>
          <h1 className="font-display text-5xl font-bold leading-tight md:text-6xl">
            {profile.name}
          </h1>
          <h2 className="mt-3 font-display text-2xl font-medium md:text-3xl">
            <span className="gradient-text">{profile.role}</span>
          </h2>
          <p className="mt-6 max-w-md text-slatey">{profile.objective}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3 font-medium text-base text-base shadow-glow transition-transform hover:scale-105"
              style={{ color: '#05060f' }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-slatey/30 px-6 py-3 font-medium transition-colors hover:border-cyan hover:text-cyan"
            >
              Get in Touch
            </a>
            <div className="flex gap-3 text-2xl">
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-slatey hover:text-cyan">
                <FaGithub />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-slatey hover:text-cyan">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </motion.div>

        {/* right: 3D core */}
        <motion.div
          className="h-[340px] md:h-[460px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <Suspense fallback={<div className="h-full w-full animate-pulse rounded-3xl bg-panel/40" />}>
            <AICore />
          </Suspense>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-cyan"
        aria-label="scroll down"
      >
        <FaArrowDown />
      </a>
    </section>
  )
}
