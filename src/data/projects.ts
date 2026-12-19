export interface ArchitectureLayer {
    name: string
    responsibility: string
    accent: string
}

export interface CaseStudyStep {
    stage: string
    title: string
    summary: string
    details: string[]
    accent: string
}

export interface PipelineStage {
    step: string
    label: string
    agent: string
    role: string
    accent: string
}

export interface Milestone {
    title: string
    status: 'done' | 'in-progress' | 'planned'
}

interface BaseProject {
    id: string
    title: string
    subtitle: string
    description: string
    tags: string[]
    gradient: string
    status?: string
    statusVariant?: 'default' | 'in-progress'
    repoUrl?: string
    repoLabel?: string
}

export interface ArchitectureProject extends BaseProject {
    kind: 'architecture'
    layers: ArchitectureLayer[]
    designHighlights: string[]
}

export interface CaseStudyProject extends BaseProject {
    kind: 'case-study'
    steps: CaseStudyStep[]
}

export interface PipelineProject extends BaseProject {
    kind: 'pipeline'
    separationOfDuties: string
    pipeline: PipelineStage[]
    milestones: Milestone[]
}

export type Project = ArchitectureProject | CaseStudyProject | PipelineProject

export const projects: Project[] = [
    {
        id: 'jamknowledgy',
        kind: 'architecture',
        title: 'Jamknowledgy',
        subtitle: 'C# / .NET Clean Architecture Backend',
        description:
            'A layered C# / .NET backend built with Clean Architecture principles to isolate domain logic, decouple persistence, and expose clear RESTful APIs.',
        status: 'Backend Architecture',
        statusVariant: 'default',
        tags: ['C#', '.NET', 'Clean Architecture', 'REST API', 'EF Core'],
        gradient: 'from-indigo-500 via-blue-600 to-cyan-500',
        repoUrl: 'https://github.com/JSpencerIII?tab=repositories',
        repoLabel: 'View on GitHub',
        layers: [
            {
                name: 'Domain',
                responsibility:
                    'Core entities, value objects, invariants, and repository interfaces with zero external framework dependencies.',
                accent: 'border-blue-500/40 bg-blue-500/10 text-blue-300',
            },
            {
                name: 'Application',
                responsibility:
                    'Use-case orchestration, DTO contracts, input validation, and service abstractions depending only on Domain.',
                accent: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300',
            },
            {
                name: 'Infrastructure',
                responsibility:
                    'Data persistence, ORM mappings, repository implementations, and external integration adapters.',
                accent: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
            },
            {
                name: 'API / Presentation',
                responsibility:
                    'Thin HTTP endpoints handling routing, request binding, status code mapping, and dependency injection wiring.',
                accent: 'border-purple-500/40 bg-purple-500/10 text-purple-300',
            },
        ],
        designHighlights: [
            'Dependency inversion keeps business rules independent of database engines and web frameworks.',
            'Consistent request/response DTO boundaries prevent leaking persistence entities over HTTP.',
            'Repository and unit-of-work abstractions simplify unit testing and schema evolution.',
            'Clear exception-to-status mapping produces predictable REST error responses.',
        ],
    },
    {
        id: 'linux-gpu-troubleshooting',
        kind: 'case-study',
        title: 'Linux, GPU & Systems Troubleshooting',
        subtitle: 'Diagnostic & Recovery Case Study',
        description:
            'A repeatable root-cause troubleshooting methodology for Linux graphics stacks, driver mismatches, and system service failures verified with logs.',
        status: 'Case Study',
        statusVariant: 'default',
        tags: ['Linux', 'systemd', 'GPU Drivers', 'Diagnostics', 'Bash'],
        gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
        steps: [
            {
                stage: '01',
                title: 'Symptom',
                summary:
                    'Intermittent display freezes, degraded GPU acceleration, and failed graphical session startup following kernel or driver updates.',
                details: [
                    'Session fell back to software rendering or hung during compositor initialization.',
                    'Graphics-heavy workloads triggered stalls and unresponsive desktop input.',
                ],
                accent: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
            },
            {
                stage: '02',
                title: 'Root Cause & Logs',
                summary:
                    'Correlated boot, kernel, and service logs to isolate kernel module mismatches and driver configuration conflicts before making changes.',
                details: [
                    'Inspected kernel ring buffer (dmesg) and systemd logs (journalctl -b -p err) for GPU module load failures.',
                    'Verified loaded modules, active display driver bindings, and mismatched package/kernel header versions.',
                ],
                accent: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
            },
            {
                stage: '03',
                title: 'Resolution & Verification',
                summary:
                    'Applied minimal, reversible driver and configuration fixes, then validated stability against clean logs and hardware acceleration checks.',
                details: [
                    'Aligned kernel/driver packages, rebuilt module artifacts, and restarted affected system services cleanly.',
                    'Confirmed zero recurring GPU errors in journalctl after reboot and verified active hardware acceleration.',
                ],
                accent: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
            },
        ],
    },
    {
        id: 'event-driven-ecommerce-automation',
        kind: 'pipeline',
        title: 'Event-Driven Cloud E-Commerce Automation',
        subtitle: 'Multi-Agent Verification & Least-Privilege Pipeline',
        description:
            'An event-driven automation workflow enforcing separation of duties across isolated build, IAM guardrail, verification, and PR audit gates.',
        status: 'IN PROGRESS',
        statusVariant: 'in-progress',
        tags: ['Cloud Architecture', 'IAM', 'Gemini', 'GitHub Actions', 'Event-Driven'],
        gradient: 'from-purple-500 via-fuchsia-600 to-pink-500',
        separationOfDuties:
            'Each stage runs with scoped permissions and distinct responsibilities—no single agent can author a change, approve its own IAM policy, skip verification, and merge to main.',
        pipeline: [
            {
                step: '01',
                label: 'Build',
                agent: 'Agent 1 · Ingress',
                role: 'Captures incoming workflow events and prepares scoped build artifacts without merge or policy-override rights.',
                accent: 'border-blue-500/40 bg-blue-500/10 text-blue-300',
            },
            {
                step: '02',
                label: 'Guardrail',
                agent: 'Agent 2 · IAM / Gemini',
                role: 'Reviews proposed actions against least-privilege IAM boundaries, policy rules, and safety guardrails.',
                accent: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
            },
            {
                step: '03',
                label: 'Test',
                agent: 'Agent 3 · Verification',
                role: 'Executes automated validation, contract tests, and regression checks in an isolated environment.',
                accent: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
            },
            {
                step: '04',
                label: 'Audit',
                agent: 'Agent 4 · GitHub Actions PR Gate',
                role: 'Independent CI gate that audits diffs, verification artifacts, and guardrail approvals before allowing merge.',
                accent: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
            },
        ],
        milestones: [
            { title: 'Define 4-stage separation-of-duties architecture and trust boundaries', status: 'done' },
            { title: 'Document least-privilege IAM guardrail rules for Agent 2', status: 'in-progress' },
            { title: 'Wire event ingress contract and automated verification harness', status: 'in-progress' },
            { title: 'Enforce GitHub Actions PR audit gate with required status checks', status: 'planned' },
        ],
    },
]
