import { motion, useReducedMotion } from 'framer-motion'
import type { TimelineEntry } from '../data/roxyArchive'

type TimelineProps = {
  entries: TimelineEntry[]
}

/**
 * Render the long chronological scroll of Roxy's life.
 * @param props - Timeline entries.
 * @changeLog
 * - Created
 * @returns The timeline element.
 */
function Timeline({ entries }: TimelineProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="timeline">
      {entries.map((entry, index) => (
        <motion.article
          className="timeline-item"
          key={`${entry.phase}-${entry.title}`}
          initial={reduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.32 }}
          transition={{ duration: 0.58, delay: Math.min(index * 0.035, 0.26) }}
        >
          <div className="timeline-item__marker">
            <span>{String(index + 1).padStart(2, '0')}</span>
          </div>
          <div className="timeline-item__body">
            <span className="timeline-item__phase">{entry.phase}</span>
            <h3>{entry.title}</h3>
            <p>{entry.body}</p>
            <small>{entry.impact}</small>
          </div>
        </motion.article>
      ))}
    </div>
  )
}

export default Timeline
