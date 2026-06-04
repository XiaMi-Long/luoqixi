import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type ArchiveSectionProps = {
  id: string
  eyebrow: string
  title: string
  lead?: string
  variant?: 'default' | 'dense' | 'immersive' | 'quiet'
  children: ReactNode
}

/**
 * Render a scroll-revealed archive section.
 * @param props - Section copy, variant and content.
 * @changeLog
 * - Created
 * @returns The animated section element.
 */
function ArchiveSection({
  id,
  eyebrow,
  title,
  lead,
  variant = 'default',
  children,
}: ArchiveSectionProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      id={id}
      className={`archive-section archive-section--${variant}`}
      initial={reduceMotion ? false : { opacity: 0, y: 42, filter: 'blur(8px)' }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.86, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-heading">
        <span>{eyebrow}</span>
        <h2>{title}</h2>
        {lead ? <p>{lead}</p> : null}
      </div>
      {children}
    </motion.section>
  )
}

export default ArchiveSection
