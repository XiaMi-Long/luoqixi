import type { Relationship } from '../data/roxyArchive'

type RelationshipMapProps = {
  relationships: Relationship[]
}

/**
 * 渲染可悬停阅读的人物关系星图。
 * @param {RelationshipMapProps} props - 人物关系记录。
 * @changeLog
 * - Created
 * @returns {JSX.Element}
 */
function RelationshipMap({ relationships }: RelationshipMapProps) {
  return (
    <div className="relationship-map">
      <div className="relationship-map__center">
        <span>ROXY</span>
        <strong>洛琪希</strong>
      </div>
      {relationships.map((relation, index) => (
        <article className={`relationship-node relationship-node--${index + 1}`} key={relation.name}>
          <span>{relation.role}</span>
          <h3>{relation.name}</h3>
          <em>{relation.tone}</em>
          <p>{relation.summary}</p>
        </article>
      ))}
    </div>
  )
}

export default RelationshipMap
