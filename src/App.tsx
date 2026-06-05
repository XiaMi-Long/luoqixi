import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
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
import {
  contributions,
  contributionVisual,
  finale,
  hero,
  relationships,
  scenes,
  studyVisual,
  timeline,
  type VisualScene,
} from './data/visualArchive'

const navItems = [
  { href: '#first-step', label: '第一次出门' },
  { href: '#labyrinth', label: '迷宫再会' },
  { href: '#relationships', label: '关系' },
  { href: '#contributions', label: '贡献' },
  { href: '#timeline', label: '时间线' },
]

/**
 * Render the top scroll progress indicator.
 * @changeLog
 * - Created
 * @returns A fixed progress bar bound to page scroll.
 */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  })

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

/**
 * Render the cinematic hero cover.
 * @changeLog
 * - Created
 * @returns The visual-first hero section.
 */
function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="hero-frame" id="top">
      <motion.img
        className="hero-frame__image"
        src={hero.image}
        alt="原创动漫风洛琪希主视觉，蓝发魔术师站在星空水镜中"
        initial={reduceMotion ? false : { scale: 1.06, opacity: 0 }}
        animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="hero-frame__shade" />
      <motion.div
        className="hero-copy"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="archive-mark">
          <LibraryBig size={18} strokeWidth={1.6} />
          <span>ROXY MIGURDIA / VISUAL CHRONICLE</span>
        </div>
        <h1>{hero.title}</h1>
        <p className="hero-subtitle">{hero.subtitle}</p>
        <p className="hero-lead">{hero.lead}</p>
        <nav className="hero-nav" aria-label="页面章节">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </motion.div>
      <a className="scroll-cue" href="#origin" aria-label="滚动到第一章">
        <ChevronDown size={24} strokeWidth={1.6} />
      </a>
    </section>
  )
}

/**
 * Render one visual chapter with parallax image and annotations.
 * @param props - Scene rendering properties.
 * @param props.scene - Visual scene data.
 * @param props.index - Scene index for staggered motion.
 * @changeLog
 * - Created
 * @returns A full viewport cinematic scene section.
 */
function SceneSection({ scene, index }: { scene: VisualScene; index: number }) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [-34, 34])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.02])
  const copyY = useTransform(scrollYProgress, [0, 1], [24, -18])
  const visualStyle = reduceMotion ? undefined : { y: imageY, scale: imageScale }
  const copyStyle = reduceMotion ? undefined : { y: copyY }

  return (
    <section
      className={`scene scene--${scene.palette} scene--${scene.align}`}
      id={scene.id}
      ref={sectionRef}
    >
      <motion.img className="scene__image" src={scene.image} alt={scene.imageAlt} style={visualStyle} />
      <div className="scene__veil" />
      <div className="scene__particles" aria-hidden="true" />
      <motion.div
        className="scene__copy"
        style={copyStyle}
        initial={reduceMotion ? false : { opacity: 0, y: 40, filter: 'blur(10px)' }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.8, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="scene__meta">
          <span>{scene.code}</span>
          <span>{scene.season}</span>
        </div>
        <h2>{scene.title}</h2>
        <p className="scene__kicker">{scene.kicker}</p>
        <p>{scene.lead}</p>
        <p className="scene__body">{scene.body}</p>
        <div className="scene__notes">
          {scene.notes.map((note) => (
            <article key={note.label}>
              <span>{note.label}</span>
              <p>{note.text}</p>
            </article>
          ))}
        </div>
      </motion.div>
      <span className="scene__connector" aria-hidden="true" />
    </section>
  )
}

/**
 * Render the relationship constellation section.
 * @changeLog
 * - Created
 * @returns The relationship analysis band.
 */
function RelationshipSection() {
  return (
    <section className="analysis-scene" id="relationships">
      <img className="analysis-scene__image" src={studyVisual.image} alt={studyVisual.alt} />
      <div className="analysis-scene__shade" />
      <div className="analysis-layout analysis-layout--relations">
        <div className="analysis-heading">
          <Compass size={28} strokeWidth={1.4} />
          <span>SCENE 06 / 星图关系</span>
          <h2>她不是孤立的萌点，而是关系中的转折点</h2>
          <p>
            洛琪希的重量来自关系变化：她是启蒙者，也是被救者；是离乡者，也是后来学会归属的人。
          </p>
        </div>
        <div className="relation-grid">
          {relationships.map((item) => (
            <article key={item.name}>
              <span>{item.role}</span>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Render the contribution panels.
 * @changeLog
 * - Created
 * @returns The contribution section.
 */
function ContributionSection() {
  return (
    <section className="analysis-scene analysis-scene--contribution" id="contributions">
      <img className="analysis-scene__image" src={contributionVisual.image} alt={contributionVisual.alt} />
      <div className="analysis-scene__shade" />
      <div className="analysis-layout">
        <div className="analysis-heading">
          <ShieldCheck size={28} strokeWidth={1.5} />
          <span>SCENE 07 / 魔术贡献</span>
          <h2>她的贡献不是一场爆发，而是持续传递</h2>
          <p>
            洛琪希最重要的价值，是把魔术、经验、尊严和温柔变成可被他人继承的方法。
          </p>
        </div>
        <div className="contribution-grid">
          {contributions.map((item) => (
            <article key={item.title}>
              <Waves size={24} strokeWidth={1.4} />
              <h3>{item.title}</h3>
              <p>{item.fact}</p>
              <strong>{item.impact}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Render the compact visual timeline.
 * @changeLog
 * - Created
 * @returns The timeline section.
 */
function TimelineSection() {
  return (
    <section className="timeline-scene" id="timeline">
      <div className="timeline-heading">
        <ScrollText size={28} strokeWidth={1.5} />
        <span>SCENE 08 / 时间线长卷</span>
        <h2>从离乡到归属，她一直在路上</h2>
      </div>
      <div className="timeline-track">
        {timeline.map((beat, index) => (
          <motion.article
            key={`${beat.phase}-${beat.title}`}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, delay: index * 0.04 }}
          >
            <span>{beat.phase}</span>
            <h3>{beat.title}</h3>
            <p>{beat.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

/**
 * Render the quiet final visual scene.
 * @changeLog
 * - Created
 * @returns The final chapter.
 */
function FinaleSection() {
  return (
    <section className="finale-scene" id="finale">
      <img className="finale-scene__image" src={finale.image} alt={finale.alt} />
      <div className="finale-scene__shade" />
      <motion.div
        className="finale-card"
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="archive-mark">
          <Moon size={18} strokeWidth={1.5} />
          <span>FINAL SCENE / 静夜水镜</span>
        </div>
        <h2>为什么洛琪希重要</h2>
        <p>
          因为她让“才能”落到学习方法里，让“救赎”不只属于主角，也让一个曾经孤独的人拥有被理解、被寻找、并继续传承的可能。
        </p>
        <p>
          她既是引路人，也是旅人；既是被拯救者，也是会继续把光交给后来者的教师。
        </p>
      </motion.div>
    </section>
  )
}

/**
 * Render the full visual storytelling archive app.
 * @returns The application page.
 */
function App() {
  return (
    <main className="page-shell">
      <ScrollProgress />
      <Hero />
      <div className="visual-index" aria-label="档案摘要">
        <Sparkles size={20} strokeWidth={1.5} />
        <span>水王级魔术师</span>
        <span>旅人</span>
        <span>教师</span>
        <span>救赎者</span>
        <BookOpenText size={20} strokeWidth={1.5} />
      </div>
      {scenes.map((scene, index) => (
        <SceneSection scene={scene} index={index} key={scene.id} />
      ))}
      <RelationshipSection />
      <ContributionSection />
      <TimelineSection />
      <FinaleSection />
    </main>
  )
}

export default App
