import { motion, useReducedMotion } from 'framer-motion'
import {
  BookOpenText,
  ChevronDown,
  Compass,
  LibraryBig,
  Moon,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Waves,
} from 'lucide-react'
import './App.css'
import ArchiveSection from './components/ArchiveSection'
import ContributionPanels from './components/ContributionPanels'
import ProfileGrid from './components/ProfileGrid'
import RelationshipMap from './components/RelationshipMap'
import Timeline from './components/Timeline'
import {
  assets,
  characterFacets,
  clueWall,
  contributions,
  departureParagraphs,
  identityTags,
  profileItems,
  relationships,
  timelineEntries,
  trainingSteps,
} from './data/roxyArchive'

const navItems = [
  { href: '#dossier', label: '档案' },
  { href: '#departure', label: '离乡' },
  { href: '#teacher', label: '教师' },
  { href: '#labyrinth', label: '迷宫' },
  { href: '#timeline', label: '时间线' },
]

/**
 * Render the hero cover for the long archive page.
 * @changeLog
 * - Created
 * @returns The first viewport hero section.
 */
function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero-shell">
      <div className="hero-orbit" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="archive-mark">
          <LibraryBig size={18} strokeWidth={1.6} />
          <span>ROXY MIGURDIA / CHARACTER DOSSIER</span>
        </div>
        <h1>洛琪希·米格路迪亚</h1>
        <p className="hero-subtitle">水王级魔术师 / 旅人 / 教师 / 救赎者</p>
        <p className="hero-lead">
          这不是一页短介绍，而是一份缓慢展开的角色档案：从米格路德族村落的沉默，到布耶纳村的启蒙课堂，再到贝卡利特迷宫中的脆弱与重逢。洛琪希的价值不止是“鲁迪乌斯的老师”，她是知识、孤独、专业自尊与互相救赎共同写成的人物。
        </p>
        <div className="hero-actions" aria-label="页面章节导航">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </motion.div>
      <motion.div
        className="hero-portrait-card"
        initial={reduceMotion ? false : { opacity: 0, x: 44, scale: 0.96 }}
        animate={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={assets.roxyHero} alt="原创洛琪希主题角色主视觉，蓝色魔法光环中的旅人魔术师" />
        <div className="hero-portrait-card__seal">
          <img src={assets.waterEmblem} alt="" aria-hidden="true" />
          <span>WATER KING</span>
        </div>
      </motion.div>
      <a className="scroll-cue" href="#dossier" aria-label="滚动到人物基础档案">
        <ChevronDown size={22} strokeWidth={1.5} />
      </a>
    </section>
  )
}

/**
 * Render a pair of before and after analysis blocks.
 * @changeLog
 * - Created
 * @returns The teacher comparison panel.
 */
function TeacherComparison() {
  return (
    <div className="teacher-board">
      <article>
        <span>教学前</span>
        <h3>才能被困在房间里</h3>
        <p>
          鲁迪乌斯拥有惊人的魔术理解力，却被前世创伤和对外部世界的恐惧困住。没有洛琪希，他可能依然知道自己“能学会”，却不知道自己“能出去”。
        </p>
      </article>
      <div className="teacher-board__bridge">
        <Waves size={28} strokeWidth={1.4} />
        <strong>一次毕业试炼</strong>
        <small>把知识变成脚步</small>
      </div>
      <article>
        <span>教学后</span>
        <h3>世界成为可抵达之物</h3>
        <p>
          洛琪希把魔术教学拆成目标、练习和验证，也用温和但明确的方式推着他跨过门槛。她的贡献，是让鲁迪乌斯第一次把“外面”看作可以亲自走到的地方。
        </p>
      </article>
    </div>
  )
}

/**
 * Render the Roxy archive page.
 * @returns The full application.
 */
function App() {
  return (
    <main className="page-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <Hero />

      <ArchiveSection
        id="dossier"
        eyebrow="第一章 / 基础档案"
        title="人物基础档案"
        lead="洛琪希的设定表面上很清楚：米格路德族、水王级魔术师、鲁迪乌斯的家庭教师。但她真正耐读的地方，在于这些标签如何互相拉扯。"
        variant="dense"
      >
        <div className="tag-ledger">
          {identityTags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <ProfileGrid items={profileItems} />
      </ArchiveSection>

      <ArchiveSection
        id="departure"
        eyebrow="第二章 / 米格路德族与离乡"
        title="沉默的故乡，向外的第一步"
        lead="洛琪希不是因为世界美好才离开，而是因为她必须去找到能说明自己的语言。"
      >
        <div className="image-text-grid">
          <figure>
            <img src={assets.migurdVillage} alt="原创月夜米格路德村落远景，蓝发旅人背对村庄准备离开" />
            <figcaption>原创场景图：月光下的米格路德村落与离乡的旅人。</figcaption>
          </figure>
          <div className="prose-stack">
            {departureParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </ArchiveSection>

      <ArchiveSection
        id="training"
        eyebrow="第三章 / 旅途与魔术修行"
        title="不是天降完美强者，而是长期学习的人"
        lead="洛琪希的王级称号并不取消她的学徒性。她的强大来自一次次把未知拆开、记住、练习，然后教给别人。"
      >
        <div className="training-layout">
          <div className="atlas-card">
            <img src={assets.astrolabeNotes} alt="原创魔术星盘与手稿背景图" />
            <div>
              <ScrollText size={30} strokeWidth={1.4} />
              <p>魔术在她身上不是炫耀，而是一套可以被传递的秩序。</p>
            </div>
          </div>
          <div className="training-steps">
            {trainingSteps.map((step, index) => (
              <article key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </ArchiveSection>

      <ArchiveSection
        id="teacher"
        eyebrow="第四章 / 成为家庭教师"
        title="她第一次把鲁迪乌斯带向世界"
        lead="洛琪希的教学贡献，不能只理解为魔术等级提升。她真正改变的是鲁迪乌斯与外部世界的关系。"
        variant="dense"
      >
        <TeacherComparison />
      </ArchiveSection>

      <ArchiveSection
        id="search"
        eyebrow="第五章 / 魔大陆与寻找鲁迪乌斯"
        title="灾变之后，线索成为责任"
        lead="菲托亚领转移事件让故事进入更大的世界尺度。洛琪希在这条线里不是旁观者，而是把寻找变成长期任务的人。"
      >
        <div className="clue-wall">
          {clueWall.map((clue, index) => (
            <article key={clue.title}>
              <span>CLUE {String(index + 1).padStart(2, '0')}</span>
              <h3>{clue.title}</h3>
              <p>{clue.body}</p>
            </article>
          ))}
        </div>
      </ArchiveSection>

      <ArchiveSection
        id="labyrinth"
        eyebrow="第六章 / 迷宫救援与再会"
        title="她也会陷入黑暗，也需要被找到"
        lead="贝卡利特迷宫让洛琪希从“被仰望的老师”回到“会恐惧、会脆弱、会等待救援的人”。这不是削弱角色，而是让她重新拥有人的重量。"
        variant="immersive"
      >
        <div className="labyrinth-panel">
          <img src={assets.labyrinthWaterlight} alt="原创贝卡利特迷宫氛围图，黑暗石壁中透出水蓝色裂光" />
          <div>
            <Moon size={28} strokeWidth={1.5} />
            <h3>关系的反转</h3>
            <p>
              早期是洛琪希把鲁迪乌斯从封闭中带出来；迷宫中，则是鲁迪乌斯把洛琪希从绝境中带回来。这个反转让两人不再只是老师与学生，而成为彼此命运里都曾伸出手的人。
            </p>
            <p>
              她在迷宫中的脆弱并没有抹掉水王级魔术师的专业，反而让专业之外的那部分更清晰：孤独、恐惧、依赖、羞耻，以及被救出后必须面对的新感情。
            </p>
          </div>
        </div>
      </ArchiveSection>

      <ArchiveSection
        id="relationships"
        eyebrow="第七章 / 关系、家庭与身份转变"
        title="从一个人的旅途到多人的星图"
        lead="后期洛琪希的难写之处在于，她不再只是鲁迪乌斯记忆里的老师，而进入了真实的家庭、伦理和共同生活。"
      >
        <RelationshipMap relationships={relationships} />
      </ArchiveSection>

      <ArchiveSection
        id="contributions"
        eyebrow="第八章 / 魔术贡献"
        title="她留下的不是传说，而是可传递的方法"
        lead="洛琪希的贡献可以拆成教学、人格影响、冒险支援、战斗生存和知识传承。每一项都不是瞬间高光，而是长期作用。"
        variant="dense"
      >
        <ContributionPanels contributions={contributions} />
      </ArchiveSection>

      <ArchiveSection
        id="character"
        eyebrow="第九章 / 性格剖析"
        title="可爱只是入口，矛盾才让她成立"
        lead="她当然有喜剧反差和可爱时刻，但如果只看这些，就会错过洛琪希最重要的层次：她一直在把自尊、孤独和责任磨成更成熟的温柔。"
      >
        <div className="facet-grid">
          {characterFacets.map((facet) => (
            <article key={facet.title}>
              <Sparkles size={20} strokeWidth={1.5} />
              <h3>{facet.title}</h3>
              <p>{facet.description}</p>
            </article>
          ))}
        </div>
      </ArchiveSection>

      <ArchiveSection
        id="timeline"
        eyebrow="第十章 / 时间线长卷"
        title="从离乡者到归属的创造者"
        lead="这条时间线把洛琪希从故乡边缘、魔术学习、家庭教学、灾变寻找、迷宫再会到后期稳定身份完整串起。"
        variant="quiet"
      >
        <Timeline entries={timelineEntries} />
      </ArchiveSection>

      <ArchiveSection
        id="finale"
        eyebrow="终章 / 为什么洛琪希重要"
        title="她是引路人，也是被找到的人"
        lead="洛琪希之所以重要，不是因为她永远正确、永远强大，而是因为她让《无职转生》里的成长拥有具体形状：一个人教会另一个人走出去，也允许自己在某一天被带回来。"
        variant="quiet"
      >
        <div className="finale-card">
          <img src={assets.waterEmblem} alt="" aria-hidden="true" />
          <div>
            <BookOpenText size={30} strokeWidth={1.4} />
            <p>
              如果说鲁迪乌斯的故事常常关于“重来一次”，洛琪希的故事则关于“终于听见自己”。她把无法融入故乡的沉默，变成课堂上的耐心；把旅途里的不安，变成能保护队友的判断；把被仰望的导师身份，变成愿意承认脆弱的真实关系。
            </p>
            <p>
              她最像一盏蓝色的灯。不是照亮整片世界的太阳，而是在很多关键转弯处，稳定地告诉人：你可以再往前走一步。
            </p>
          </div>
        </div>
      </ArchiveSection>

      <footer className="archive-footer">
        <Compass size={18} strokeWidth={1.5} />
        <span>原创视觉素材 / 长篇中文改写 / 桌面端魔法档案馆</span>
        <ShieldCheck size={18} strokeWidth={1.5} />
      </footer>
    </main>
  )
}

export default App
