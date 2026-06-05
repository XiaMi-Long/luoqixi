import animeAutumnSearch from '../assets/generated/v2/anime-autumn-search.png'
import animeFinaleWater from '../assets/generated/v2/anime-finale-water.png'
import animeHeroRoxy from '../assets/generated/v2/anime-hero-roxy.png'
import animeSpringFirstStep from '../assets/generated/v2/anime-spring-first-step.png'
import animeSummerJourney from '../assets/generated/v2/anime-summer-journey.png'
import animeWinterLabyrinth from '../assets/generated/v2/anime-winter-labyrinth.png'

export type SceneNote = {
  label: string
  text: string
}

export type VisualScene = {
  id: string
  code: string
  season: string
  title: string
  kicker: string
  image: string
  imageAlt: string
  align: 'left' | 'right'
  palette: 'night' | 'spring' | 'summer' | 'autumn' | 'winter' | 'study' | 'finale'
  lead: string
  body: string
  notes: SceneNote[]
}

export type Relation = {
  name: string
  role: string
  summary: string
}

export type Contribution = {
  title: string
  fact: string
  impact: string
}

export type TimelineBeat = {
  phase: string
  title: string
  text: string
}

export const hero = {
  image: animeHeroRoxy,
  title: '洛琪希·米格路迪亚',
  subtitle: '水王级魔术师 / 旅人 / 教师 / 救赎者',
  lead:
    '她不是停在设定表里的“老师”。洛琪希的故事，是一个离开沉默故乡的人，如何把魔术变成语言，把教学变成救赎，也在某一天学会承认自己同样需要被找到。',
}

export const scenes: VisualScene[] = [
  {
    id: 'origin',
    code: 'SCENE 01',
    season: '冬末 / 米格路德族村落',
    title: '从无法共鸣的故乡出发',
    kicker: '沉默不是空白，而是一种每天都在发生的隔阂。',
    image: animeHeroRoxy,
    imageAlt: '原创动漫风洛琪希主视觉，蓝发魔术师站在夜色水镜与星盘中',
    align: 'left',
    palette: 'night',
    lead:
      '洛琪希出生于米格路德族，却无法自然使用族人的心灵感应。她很早就明白：站在人群中央，也可能像站在门外。',
    body:
      '离乡不是浪漫旅行，而是一次寻找语言的决定。魔术后来成了她解释自己的方式。',
    notes: [
      { label: '身份', text: '米格路德族出身，长期被“无法心灵感应”的孤独塑形。' },
      { label: '弧线', text: '从不被理解，到成为能够理解他人的教师。' },
    ],
  },
  {
    id: 'first-step',
    code: 'SCENE 02',
    season: '春 / 布耶纳村外',
    title: '第一次走出家门',
    kicker: '她教给鲁迪乌斯的第一件事，不只是魔术，而是世界可以抵达。',
    image: animeSpringFirstStep,
    imageAlt: '原创动漫风春日场景，洛琪希牵着年幼鲁迪乌斯走出村屋门前',
    align: 'left',
    palette: 'spring',
    lead:
      '第 2 话《Master / 师匠》的公开资料显示，鲁迪乌斯因前世创伤害怕外出；洛琪希把教学变成了第一次离家。',
    body:
      '她没有否定恐惧，而是把路铺出来，让一个封闭的人重新相信“外面”不是只有伤害。',
    notes: [
      { label: '剧情依据', text: '参考第 2 话公开资料后重绘，构图原创，不使用官方截图。' },
      { label: '贡献', text: '确认才能、建立方法、带他跨过门槛。' },
    ],
  },
  {
    id: 'journey',
    code: 'SCENE 03',
    season: '夏 / 旅途与修行',
    title: '长期学习型的魔术师',
    kicker: '王级不是终点，而是她持续学习留下的刻痕。',
    image: animeSummerJourney,
    imageAlt: '原创动漫风夏季旅途，洛琪希手持法杖走在河边道路与地图光纹之间',
    align: 'right',
    palette: 'summer',
    lead:
      '洛琪希的强大并不是“天降完美”。她的能力来自训练、失败、拆解，以及把未知变成方法的耐心。',
    body:
      '她最可靠的地方，不是炫耀火力，而是在危险环境里仍能判断、记录、说明和传授。',
    notes: [
      { label: '魔术', text: '擅长水系，拥有水王级实力，也具备稳定实战经验。' },
      { label: '方法', text: '把咒文、观察、训练和验证拆成可教给他人的步骤。' },
    ],
  },
  {
    id: 'displacement',
    code: 'SCENE 04',
    season: '秋 / 灾变后的线索',
    title: '把寻找变成责任',
    kicker: '灾难把人打散，她选择沿着线索继续走。',
    image: animeAutumnSearch,
    imageAlt: '原创动漫风秋夜寻找场景，洛琪希站在地图与线索墙前',
    align: 'right',
    palette: 'autumn',
    lead:
      '菲托亚领转移事件之后，世界变得更大也更残酷。洛琪希把寻找鲁迪乌斯和失散者变成长期行动。',
    body:
      '调查、证言和错过让她的贡献带上现实重量：不是所有救援都会立刻成功，但有人必须继续找。',
    notes: [
      { label: '行动线', text: '灾变后参与搜寻，与不同人物协作整合情报。' },
      { label: '责任', text: '师长身份转化为更深的牵挂与行动。' },
    ],
  },
  {
    id: 'labyrinth',
    code: 'SCENE 05',
    season: '冬 / 贝卡利特迷宫',
    title: '她也会陷入黑暗',
    kicker: '引路人也会迷路，救赎者也需要被救。',
    image: animeWinterLabyrinth,
    imageAlt: '原创动漫风迷宫场景，洛琪希在寒冷地下石室中被蓝色水光照亮',
    align: 'right',
    palette: 'winter',
    lead:
      '贝卡利特迷宫让洛琪希从“被仰望的老师”回到会恐惧、会脆弱、会等待救援的人。',
    body:
      '早期是她把鲁迪乌斯带出来；迷宫中则是鲁迪乌斯把她找回来。关系因此从师生转向彼此承认。',
    notes: [
      { label: '反转', text: '她曾是引路人，后来也成为被找到的人。' },
      { label: '情感', text: '脆弱、依赖、羞怯和尊严共同出现。' },
    ],
  },
]

export const relationships: Relation[] = [
  {
    name: '鲁迪乌斯',
    role: '学生 / 救命恩人 / 伴侣',
    summary: '从启蒙到再会，两人的关系形成作品中最清晰的身份反转：她先把他带向外面，他后来把她带出迷宫。',
  },
  {
    name: '希露菲',
    role: '共同生活者',
    summary: '她们的关系体现后期家庭结构的复杂与克制，洛琪希不是竞争符号，而是在现实伦理中寻找位置的人。',
  },
  {
    name: '艾莉丝',
    role: '强烈对照',
    summary: '艾莉丝像剑一样直接，洛琪希像长期点亮的灯。两种影响共同塑造鲁迪乌斯不同层面的成熟。',
  },
  {
    name: '米格路德族',
    role: '故乡与原点',
    summary: '故乡既是隔阂，也是后来被重新理解的起点。她的归属不是天生拥有，而是长途之后主动选择。',
  },
  {
    name: '魔术学院与学生',
    role: '知识传承对象',
    summary: '后期的她更像完成自我定位的专业者，把旅途经验、失败经验和魔术方法还给后来的人。',
  },
]

export const contributions: Contribution[] = [
  {
    title: '教学贡献',
    fact: '系统教授鲁迪乌斯魔术，确认他的才能，也教会他如何学习。',
    impact: '让封闭房间里的才能第一次拥有通向世界的方法。',
  },
  {
    title: '人格影响',
    fact: '没有把鲁迪乌斯的恐惧简化为怯懦，而是用可达成的小目标推动他跨出去。',
    impact: '“老师”在鲁迪乌斯心里带上近乎信仰的重量。',
  },
  {
    title: '冒险支援',
    fact: '灾变后参与寻找和情报整理，承担跨地域行动中的责任。',
    impact: '让灾难后果不只停在主角视角，而呈现出更广的人际责任网。',
  },
  {
    title: '战斗与生存',
    fact: '作为水王级魔术师，在旅途和迷宫环境中提供远程攻击、控制与判断。',
    impact: '她的强大是提高生还率的专业性，而非单纯炫耀火力。',
  },
  {
    title: '知识传承',
    fact: '把个人旅行、训练和失败沉淀为可以传授的知识。',
    impact: '从证明自己的人，成长为让后来者少走弯路的人。',
  },
]

export const timeline: TimelineBeat[] = [
  { phase: '幼年', title: '米格路德族村落', text: '因无法心灵感应而长期感到隔阂，孤独感成为离乡动机。' },
  { phase: '少女期', title: '离开故乡', text: '选择到外部世界学习魔术，用自己的能力重新定义身份。' },
  { phase: '学徒期', title: '魔术训练', text: '把咒文、基础和纪律变成稳定可用的能力。' },
  { phase: '冒险期', title: '旅行魔术师', text: '在委托、危险与失败中形成成熟判断。' },
  { phase: '布耶纳村', title: '家庭教师', text: '发现鲁迪乌斯才能，也看见他的恐惧。' },
  { phase: '第 2 话', title: '第一次出门', text: '带鲁迪乌斯跨过门槛，把学习变成通向世界的脚步。' },
  { phase: '灾变后', title: '寻找行动', text: '参与失散者搜寻，把师长责任延伸为长期行动。' },
  { phase: '迷宫', title: '被找到的人', text: '在贝卡利特迷宫展现脆弱，也完成关系反转。' },
  { phase: '后期', title: '家庭与传承', text: '在复杂关系中寻找位置，并继续作为魔术教育者存在。' },
]

export const studyVisual = {
  image: animeFinaleWater,
  alt: '原创动漫风洛琪希静夜人物图，用于表现她与重要人物的关系星图',
}

export const contributionVisual = {
  image: animeSummerJourney,
  alt: '原创动漫风洛琪希夏季旅途人物图，用于表现她的教学、冒险与魔术贡献',
}

export const finale = {
  image: animeFinaleWater,
  alt: '原创动漫风终章，洛琪希站在静夜水镜与星光中',
}
