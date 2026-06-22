export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-base">
      <div className="h-14 w-14 animate-spin rounded-full border-2 border-slatey/20 border-t-cyan" />
      <p className="mt-5 font-display text-sm tracking-widest text-slatey">
        INITIALIZING NEURAL NEXUS…
      </p>
    </div>
  )
}
