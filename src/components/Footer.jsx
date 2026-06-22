import { profile } from '../constants/data'

export default function Footer() {
  return (
    <footer className="border-t border-slatey/10 py-8 text-center">
      <p className="text-sm text-slatey">
        © {new Date().getFullYear()} {profile.name} · Built with React, Three.js &amp; Framer Motion
      </p>
      <p className="mt-1 font-display text-xs tracking-widest text-slatey/60">
        NEURAL NEXUS
      </p>
    </footer>
  )
}
