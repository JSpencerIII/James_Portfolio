import { useEffect, useId, useRef } from 'react'
import type { MouseEvent } from 'react'
import type { Project } from '../data/projects'

interface ProjectModalProps {
    project: Project | null
    onClose: () => void
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const titleId = useId()

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return

        if (project) {
            if (!dialog.open) {
                dialog.showModal()
            }
        } else if (dialog.open) {
            dialog.close()
        }
    }, [project])

    const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
        if (e.target === dialogRef.current) {
            onClose()
        }
    }

    if (!project) return null

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onCancel={(e) => {
                e.preventDefault()
                onClose()
            }}
            onClick={handleBackdropClick}
            className="m-auto w-[min(92vw,48rem)] max-h-[88vh] rounded-2xl border border-white/15 bg-slate-950/95 p-0 text-white shadow-2xl backdrop-blur-xl backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm"
        >
            <div className="flex max-h-[88vh] flex-col">
                {/* Modal Header */}
                <div className="relative border-b border-white/10 p-6 pr-16">
                    <div
                        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.gradient}`}
                        aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        {project.status && (
                            <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border ${
                                    project.statusVariant === 'in-progress'
                                        ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                                        : 'bg-slate-800/90 text-slate-300 border-white/10'
                                }`}
                            >
                                {project.status}
                            </span>
                        )}
                        <span className="text-xs font-medium text-slate-400">
                            {project.subtitle}
                        </span>
                    </div>
                    <h2 id={titleId} className="text-2xl md:text-3xl font-bold text-white">
                        {project.title}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-slate-900/80 text-slate-300 transition-colors hover:border-white/25 hover:bg-slate-800 hover:text-white cursor-pointer"
                    >
                        <span aria-hidden="true" className="text-lg leading-none">×</span>
                    </button>
                </div>

                {/* Scrollable Body */}
                <div className="overflow-y-auto p-6 space-y-6">
                    <p className="text-slate-300 leading-relaxed">{project.description}</p>

                    {/* Architecture Project View */}
                    {project.kind === 'architecture' && (
                        <>
                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                                    Clean Architecture Layers
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {project.layers.map((layer) => (
                                        <div
                                            key={layer.name}
                                            className="rounded-xl border border-white/10 bg-slate-900/60 p-4 space-y-2"
                                        >
                                            <span
                                                className={`inline-block rounded-md border px-2 py-0.5 text-xs font-semibold ${layer.accent}`}
                                            >
                                                {layer.name}
                                            </span>
                                            <p className="text-sm text-slate-300 leading-relaxed">
                                                {layer.responsibility}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                                    API &amp; Data Design Highlights
                                </h3>
                                <ul className="space-y-2 rounded-xl border border-white/10 bg-slate-900/50 p-4">
                                    {project.designHighlights.map((item) => (
                                        <li key={item} className="flex gap-2.5 text-sm text-slate-300">
                                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    )}

                    {/* Case Study Project View */}
                    {project.kind === 'case-study' && (
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                                Symptom → Root Cause &amp; Logs → Resolution &amp; Verification
                            </h3>
                            <div className="space-y-3">
                                {project.steps.map((step, index) => (
                                    <div key={step.title} className="space-y-3">
                                        <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4 space-y-2">
                                            <div className="flex items-center gap-2.5">
                                                <span
                                                    className={`rounded-md border px-2 py-0.5 text-xs font-mono font-semibold ${step.accent}`}
                                                >
                                                    {step.stage}
                                                </span>
                                                <h4 className="text-base font-semibold text-white">
                                                    {step.title}
                                                </h4>
                                            </div>
                                            <p className="text-sm text-slate-300 leading-relaxed">
                                                {step.summary}
                                            </p>
                                            <ul className="space-y-1.5 pt-1">
                                                {step.details.map((detail) => (
                                                    <li key={detail} className="flex gap-2 text-sm text-slate-400">
                                                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                                                        <span>{detail}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        {index < project.steps.length - 1 && (
                                            <div className="flex justify-center text-slate-500 text-sm select-none" aria-hidden="true">
                                                ↓
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Pipeline Project View */}
                    {project.kind === 'pipeline' && (
                        <>
                            <div className="rounded-xl border border-purple-500/25 bg-purple-500/10 p-4 space-y-1.5">
                                <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                                    Separation of Duties
                                </h3>
                                <p className="text-sm text-slate-200 leading-relaxed">
                                    {project.separationOfDuties}
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                                    Automated Verification Flow
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
                                    {project.pipeline.map((stage, index) => (
                                        <div key={stage.label} className="relative flex flex-col">
                                            <div className="flex flex-1 flex-col rounded-xl border border-white/10 bg-slate-900/70 p-3.5 space-y-2">
                                                <div className="flex items-center justify-between gap-2">
                                                    <span
                                                        className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${stage.accent}`}
                                                    >
                                                        {stage.label}
                                                    </span>
                                                    <span className="text-xs font-mono text-slate-500">
                                                        {stage.step}
                                                    </span>
                                                </div>
                                                <p className="text-xs font-semibold text-white">
                                                    {stage.agent}
                                                </p>
                                                <p className="text-xs text-slate-400 leading-relaxed">
                                                    {stage.role}
                                                </p>
                                            </div>
                                            {index < project.pipeline.length - 1 && (
                                                <span
                                                    aria-hidden="true"
                                                    className="hidden lg:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-slate-950 text-[10px] text-slate-300"
                                                >
                                                    →
                                                </span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                                    Current Milestones
                                </h3>
                                <ul className="space-y-2 rounded-xl border border-white/10 bg-slate-900/50 p-4">
                                    {project.milestones.map((milestone) => (
                                        <li key={milestone.title} className="flex items-start justify-between gap-3 text-sm">
                                            <span className="text-slate-300">{milestone.title}</span>
                                            <span
                                                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide border ${
                                                    milestone.status === 'done'
                                                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                                                        : milestone.status === 'in-progress'
                                                          ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                                                          : 'bg-slate-800 text-slate-400 border-white/10'
                                                }`}
                                            >
                                                {milestone.status === 'done'
                                                    ? 'Done'
                                                    : milestone.status === 'in-progress'
                                                      ? 'Active'
                                                      : 'Planned'}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    )}

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 pt-1">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-md border border-white/10 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Modal Footer */}
                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 bg-slate-950/80 p-4 px-6">
                    {project.repoUrl && (
                        <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500"
                        >
                            {project.repoLabel ?? 'View Repository'} ↗
                        </a>
                    )}
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-white/15 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
                    >
                        Close
                    </button>
                </div>
            </div>
        </dialog>
    )
}

export default ProjectModal
