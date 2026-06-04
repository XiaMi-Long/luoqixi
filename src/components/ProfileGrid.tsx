import { BookOpen, Compass, Droplets, GraduationCap, Sparkles, UsersRound } from 'lucide-react'
import type { ProfileItem } from '../data/roxyArchive'

const icons = [UsersRound, Compass, Droplets, GraduationCap, Sparkles, BookOpen]

type ProfileGridProps = {
  items: ProfileItem[]
}

/**
 * 渲染紧凑的人物身份档案卡片。
 * @param {ProfileGridProps} props - 档案条目列表。
 * @changeLog
 * - Created
 * @returns {JSX.Element}
 */
function ProfileGrid({ items }: ProfileGridProps) {
  return (
    <div className="profile-grid">
      {items.map((item, index) => {
        const Icon = icons[index % icons.length]

        return (
          <article className="profile-card" key={item.label}>
            <div className="profile-card__icon" aria-hidden="true">
              <Icon size={22} strokeWidth={1.6} />
            </div>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <p>{item.note}</p>
          </article>
        )
      })}
    </div>
  )
}

export default ProfileGrid
