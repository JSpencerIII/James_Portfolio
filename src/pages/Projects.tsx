import { useState } from 'react'
import { Link } from 'react-router-dom'
import Surface from '../components/Surface'
import ProjectModal from '../components/ProjectModal'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'

function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    return (
        <div className="min-h-screen p-6 pt-28 md:p-12 md:pt-28">
            <div className="max-w-6xl mx-auto space-y-10">
                {/* Header */}
                <header className="flex justify-between items-center">
                    <Link to="/" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                        ← Back to Home
                    </Link>
                </header>

                <Surface as="section" className="space-y-4 text-center md:text-left p-6 md:p-8 rounded-2xl animate-fade-in-up">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                        My Projects
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl">
                        Backend architecture, Linux systems troubleshooting, and event-driven cloud automation—select any card to inspect the details.
                    </p>
                </Surface>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
                    {projects.map((project) => (
                        <Surface
                            as="article"
                            key={project.id}
                            className="group flex flex-col h-full rounded-xl overflow-hidden hover:border-white/25 transition-all hover:shadow-2xl hover:-translate-y-1"
                        >
                            {/* Visual Banner */}
                            <div className={`relative h-44 w-full shrink-0 bg-gradient-to-br ${project.gradient} opacity-85 group-hover:opacity-100 transition-opacity p-5 flex flex-col justify-between`}>
                                <div className="flex justify-between items-start gap-2">
                                    {project.status && (
                                        <span
                                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md border ${
                                                project.statusVariant === 'in-progress'
                                                    ? 'bg-slate-950/75 text-amber-300 border-amber-400/50'
                                                    : 'bg-slate-950/60 text-white border-white/20'
                                            }`}
                                        >
                                            {project.status}
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs font-medium text-white/90 bg-slate-950/45 backdrop-blur-sm border border-white/15 rounded-lg px-3 py-1.5 w-fit">
                                    {project.subtitle}
                                </p>
                            </div>

                            {/* Card Body */}
                            <div className="flex flex-col flex-1 p-6 gap-4">
                                <h2 className="text-2xl font-bold text-white leading-snug">
                                    {project.title}
                                </h2>
                                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Footer / CTA pinned to bottom for equal-height alignment */}
                                <div className="mt-auto pt-4 space-y-4">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-900/80 text-slate-300 border border-white/10"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setSelectedProject(project)}
                                        className="w-full py-2.5 bg-slate-800/90 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 border border-white/10 hover:border-transparent rounded-lg text-sm font-semibold text-white transition-all cursor-pointer"
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </Surface>
                    ))}
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </div>
    )
}

export default Projects
