import type { HTMLAttributes } from 'react'

export const surfaceClassName =
    'bg-slate-950/75 backdrop-blur-md border border-white/10'

interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
    as?: 'div' | 'section' | 'article' | 'header' | 'main'
}

export function Surface({
    as: Component = 'div',
    className = '',
    ...props
}: SurfaceProps) {
    return (
        <Component
            className={`${surfaceClassName} ${className}`.trim()}
            {...props}
        />
    )
}

export default Surface
