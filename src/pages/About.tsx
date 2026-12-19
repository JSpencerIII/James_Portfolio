import { Link } from 'react-router-dom'
import Surface from '../components/Surface'

const skillGroups = [
    {
        title: 'Cloud & Infrastructure',
        accent: 'text-blue-400 border-blue-500/30',
        skills: [
            'Linux',
            'Microsoft Azure',
            'Google Cloud',
            'Virtualization',
            'Docker',
            'Automation',
        ],
    },
    {
        title: 'Networking & Security',
        accent: 'text-cyan-400 border-cyan-500/30',
        skills: [
            'TCP/IP',
            'DNS & DHCP',
            'Routing & VLANs',
            'Firewalls & VPNs',
            'Least-Privilege IAM',
            'Troubleshooting',
        ],
    },
    {
        title: 'Development & Data',
        accent: 'text-purple-400 border-purple-500/30',
        skills: [
            'Python',
            'Bash',
            'TypeScript',
            'React',
            'Node.js',
            'Git',
        ],
    },
]

const certifications = [
    'CompTIA A+',
    'Network+',
    'AZ-900',
    'Google Cloud',
]

function About() {
    return (
        <div className="min-h-screen p-6 pt-28 md:p-12 md:pt-28">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header / Nav */}
                <header className="flex justify-between items-center">
                    <Link to="/" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                        ← Back to Home
                    </Link>
                </header>

                {/* Profile Section */}
                <Surface as="section" className="flex flex-col md:flex-row items-center gap-8 md:gap-12 p-6 md:p-8 rounded-2xl animate-fade-in-up">
                    {/* Terminal Monogram Card */}
                    <div className="shrink-0 w-40 h-40 md:w-44 md:h-44 rounded-2xl bg-gradient-to-br from-blue-500/20 via-slate-900/70 to-purple-600/20 backdrop-blur-md border border-white/15 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden">
                        <div className="absolute top-3 left-3 flex gap-1.5" aria-hidden="true">
                            <span className="w-2 h-2 rounded-full bg-white/20" />
                            <span className="w-2 h-2 rounded-full bg-white/20" />
                            <span className="w-2 h-2 rounded-full bg-white/20" />
                        </div>
                        <span
                            aria-hidden="true"
                            className="font-mono text-5xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 select-none"
                        >
                            &gt;_
                        </span>
                    </div>

                    <div className="flex-1 space-y-4 text-center md:text-left">
                        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                            About Me
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
                            Hi, I&apos;m James. I&apos;m focused on cloud infrastructure, networking, and Linux automation—building
                            resilient backends and least-privilege cloud systems that stay reliable as they scale.
                        </p>
                    </div>
                </Surface>

                {/* Education & Certifications Strip */}
                <Surface as="section" className="p-5 md:p-6 rounded-2xl">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Education
                            </p>
                            <p className="text-sm md:text-base text-slate-200 font-medium">
                                DeVry University — IT &amp; Networking{' '}
                                <span className="text-slate-400 font-normal">
                                    (Cloud-Based Networking &amp; Virtualization)
                                </span>
                            </p>
                        </div>

                        <div className="h-px w-full bg-white/10 md:h-10 md:w-px shrink-0" aria-hidden="true" />

                        <div className="space-y-2 md:text-right">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                Certifications
                            </p>
                            <div className="flex flex-wrap md:justify-end gap-2">
                                {certifications.map((cert) => (
                                    <span
                                        key={cert}
                                        className="px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 text-slate-200 text-xs font-medium"
                                    >
                                        {cert}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </Surface>

                {/* Skills Section */}
                <Surface as="section" className="space-y-6 p-6 md:p-8 rounded-2xl">
                    <h2 className="text-2xl font-semibold border-b border-white/10 pb-3">
                        Technical Skills
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {skillGroups.map((group) => (
                            <div
                                key={group.title}
                                className="space-y-4 p-4 rounded-xl bg-slate-900/50 border border-white/10"
                            >
                                <h3 className={`text-sm font-semibold uppercase tracking-wider border-b pb-2 ${group.accent}`}>
                                    {group.title}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {group.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1.5 bg-slate-950/70 rounded-full border border-white/10 text-slate-300 text-xs md:text-sm font-medium hover:border-blue-400/50 hover:text-white transition-colors cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Surface>
            </div>
        </div>
    )
}

export default About
