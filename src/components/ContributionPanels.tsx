import { Archive, BookMarked, ShieldCheck, Sparkle, Waypoints } from 'lucide-react'
import type { Contribution } from '../data/roxyArchive'

const contributionIcons = [BookMarked, Sparkle, Waypoints, ShieldCheck, Archive]

type ContributionPanelsProps = {
  contributions: Contribution[]
}

/**
 * Render contribution analysis panels.
 * @param props - Contribution records.
 * @changeLog
 * - Created
 * @returns The contribution panel grid.
 */
function ContributionPanels({ contributions }: ContributionPanelsProps) {
  return (
    <div className="contribution-grid">
      {contributions.map((item, index) => {
        const Icon = contributionIcons[index % contributionIcons.length]

        return (
          <article className="contribution-card" key={item.title}>
            <div className="contribution-card__top">
              <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              <span>{item.event}</span>
            </div>
            <h3>{item.title}</h3>
            <dl>
              <div>
                <dt>事实</dt>
                <dd>{item.fact}</dd>
              </div>
              <div>
                <dt>结果</dt>
                <dd>{item.result}</dd>
              </div>
            </dl>
          </article>
        )
      })}
    </div>
  )
}

export default ContributionPanels
