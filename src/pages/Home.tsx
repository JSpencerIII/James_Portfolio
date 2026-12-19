import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative">
      <main className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-12 z-10 relative">
        <div className="space-y-6 animate-fade-in-up">
          <div className="space-y-3">
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-white">
              James Spencer III
            </h1>
            <p className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Cloud Infrastructure &amp; Networking
            </p>
          </div>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light">
            Building Linux automation, resilient backends, and least-privilege cloud systems.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center mt-8">
          <Link
            to="/projects"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold shadow-lg shadow-blue-500/25 transition-all hover:from-blue-500 hover:to-purple-500 hover:shadow-xl hover:shadow-purple-500/30 hover:-translate-y-0.5"
          >
            My Projects
          </Link>

          <Link
            to="/about"
            className="w-full sm:w-auto group relative px-8 py-4 bg-slate-950/60 backdrop-blur-md border border-white/15 rounded-xl overflow-hidden transition-all hover:border-blue-400/60 hover:bg-slate-900/70"
          >
            <span className="relative text-lg font-medium text-slate-200 group-hover:text-white transition-colors">
              About Me
            </span>
          </Link>

          <Link
            to="/contact"
            className="w-full sm:w-auto group relative px-8 py-4 bg-slate-950/60 backdrop-blur-md border border-white/15 rounded-xl overflow-hidden transition-all hover:border-cyan-400/60 hover:bg-slate-900/70"
          >
            <span className="relative text-lg font-medium text-slate-200 group-hover:text-white transition-colors">
              Contact Me
            </span>
          </Link>
        </div>
      </main>

      <footer className="absolute bottom-6 text-slate-400 text-sm z-10">
        © 2026 James A. Spencer III
      </footer>
    </div>
  )
}

export default Home
