import Aurora from './Aurora.jsx';
import BorderGlow from './BorderGlow.jsx';
import Counter, { SlotText } from './Counter.jsx';
import ProfileCard from './ProfileCard.jsx';

const asset = (file) => `${import.meta.env.BASE_URL}assets/${file}`;
const projectAssetModules = import.meta.glob('./assets/projects/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
});

const sortByFilename = ([a], [b]) => a.localeCompare(b, 'zh-CN', { numeric: true });
const getArchiveImages = (folder) =>
  Object.entries(projectAssetModules)
    .filter(([path]) => path.includes(`/projects/${folder}/`))
    .filter(([path]) => !/\/[123]\.(jpe?g|png|webp)$/i.test(path))
    .sort(sortByFilename)
    .map(([, src]) => src);

const shuffleByPath = (path) =>
  [...path].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 9973, 7);

const heroVideo =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4';
const contactVideo =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_131941_d136af49-e243-493a-be14-6ff3f24e09e6.mp4';

const projectShowcases = [
  {
    number: '01',
    category: '三维包装 / 产品设计',
    title: '包装设计与产品渲染',
    description: '围绕酒类产品瓶型、包装结构、材质细节和商业展示场景，整理成完整的三维包装视觉输出。',
    images: [
      asset('packaging-1.jpg'),
      asset('packaging-2.jpg'),
      asset('packaging-3.jpg'),
    ],
  },
  {
    number: '02',
    category: '品牌延展 / 视觉系统',
    title: '品牌延展与物料视觉',
    description: '将品牌识别延展到海报、KV、画册和线下物料，保持统一的色彩、版式和传播气质。',
    images: [
      asset('brand-extension-1.png'),
      asset('brand-extension-2.png'),
      asset('brand-extension-3.png'),
    ],
  },
  {
    number: '03',
    category: '电商活动 / KV 物料',
    title: '主KV视觉活动',
    description: '整合活动主视觉，服务更高效的商业转化表达。',
    images: [asset('kv-1.png'), asset('kv-2.png'), asset('kv-3.png')],
  },
];

const strengths = [
  {
    title: '三维产品视觉',
    text: '具备产品建模、材质渲染与效果图输出能力，能把包装概念快速转成可沟通的商业视觉。',
  },
  {
    title: '电商转化设计',
    text: '熟悉商城首页、子页面、详情页和活动后台，理解视觉吸引力与购买路径之间的关系。',
  },
  {
    title: '品牌与物料延展',
    text: '能够将 LOGO、海报、画册、KV 与线下物料统一到同一套视觉秩序中。',
  },
  {
    title: 'AIGC 创意效率',
    text: '熟练使用 Midjourney、Stable Diffusion 进行方向探索、氛围生成与提案辅助。',
  },
];

const timeline = [
  {
    period: '2024.08 - 2026.03',
    company: '贵州原台酱酒有限公司',
    role: '产品设计师',
    detail: '产品建模与效果输出、活动 KV 设计、京东商店与详情页视觉、AI 效果图产出。',
  },
  {
    period: '2021.12 - 2024.07',
    company: '八步香茶业有限公司',
    role: '电商设计师',
    detail: '商家微商城主页、子页面、详情页设计，活动创建与日常管理，公众号小程序页面搭建。',
  },
  {
    period: '2016.02 - 2021.10',
    company: '广西易索传媒文化有限公司',
    role: '平面设计师',
    detail: '商城页面、网站 banner、详情页、LOGO、海报、画册等平面与网页视觉设计。',
  },
];

const stats = [
  { value: 10, suffix: '+', label: '年设计经验' },
  { value: 4, suffix: '', label: '类核心能力' },
  { value: 3, suffix: 'D', label: '产品建模渲染' },
  { value: null, suffix: 'AI', label: '创意出图' },
];

const archiveImages = ['packaging', 'brand-extension', 'kv', 'banner']
  .flatMap((folder) => getArchiveImages(folder))
  .sort((a, b) => shuffleByPath(a) - shuffleByPath(b));

function App() {
  return (
    <>
      <div className="site-aurora-bg" aria-hidden="true">
        <Aurora
          colorStops={['#3A29FF', '#FF94B4', '#FF3232']}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>

      <main>
        <section className="hero section-fill" id="hero">
          <div className="hero-frame">
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              poster={asset('hero-poster.jpg')}
              aria-hidden="true"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
            <div className="noise-overlay" aria-hidden="true" />
            <div className="hero-shade" />

            <header className="site-nav">
              <a className="brand-mark" href="#hero" aria-label="返回顶部">
                HRQ
              </a>
              <nav aria-label="主导航">
                <a href="#profile">简介</a>
                <a href="#projects">项目</a>
                <a href="#strengths">优势</a>
                <a href="#contact">联系</a>
              </nav>
            </header>

            <div className="hero-content">
              <div className="hero-title-wrap">
                <h1 className="hero-title" aria-label="黄睿擎视觉设计师">
                  <span className="word-rise" style={{ '--delay': '0ms' }}>
                    黄睿擎
                  </span>
                  <span className="word-rise hero-title-outline" style={{ '--delay': '80ms' }}>
                    视觉设计师
                  </span>
                </h1>
              </div>

              <aside className="hero-side">
                <p className="hero-copy">
                  聚焦产品包装、电商视觉、活动 KV 与 AIGC 创意生成。用克制的视觉秩序、真实的材质表达和可落地的执行能力，完成从概念到商业画面的转译。
                </p>
                <a className="primary-button" href="#projects" aria-label="查看作品">
                  <span>查看作品</span>
                  <span className="button-icon" aria-hidden="true">
                    →
                  </span>
                </a>
              </aside>
            </div>
          </div>
        </section>

        <section className="profile-section" id="profile">
          <div className="section-inner profile-layout">
            <div className="profile-visual">
              <ProfileCard
                avatarUrl={asset('brand-extension-2.png')}
                innerGradient="linear-gradient(145deg, rgba(215,226,234,.14) 0%, rgba(132,216,197,.1) 100%)"
                behindGlowColor="rgba(132, 216, 197, 0.36)"
              />
            </div>

            <div className="profile-copy">
              <p className="eyebrow">个人简介</p>
              <h2>从包装建模到电商页面，保持视觉判断与落地效率。</h2>
              <p>
                我是一名视觉设计师，长期服务产品设计、电商平台、品牌物料与网页视觉。熟悉 Photoshop、Illustrator、三维产品建模渲染，并能使用 Midjourney、Stable Diffusion 进行 AIGC 出图，帮助项目更快完成方向探索和效果呈现。
              </p>

              <div className="contact-strip">
                <a href="tel:13407734365">134-0773-4365</a>
                <a href="mailto:hero.rui@foxmail.com">hero.rui@foxmail.com</a>
              </div>

              <div className="stats-grid">
                {stats.map(({ value, suffix, label }) => (
                  <div className="stat-card" key={label}>
                    <strong>
                      {typeof value === 'number' ? (
                        <>
                          <Counter
                            value={value}
                            places={value >= 10 ? [10, 1] : [1]}
                            fontSize={64}
                            padding={5}
                            gap={1}
                            textColor="inherit"
                            fontWeight={900}
                            gradientHeight={0}
                          />
                          {suffix && (
                            <span className="stat-suffix">
                              <SlotText
                                text={suffix}
                                fontSize={64}
                                padding={5}
                                gap={1}
                                textColor="inherit"
                                fontWeight={900}
                              />
                            </span>
                          )}
                        </>
                      ) : (
                        <SlotText
                          text={suffix}
                          fontSize={64}
                          padding={5}
                          gap={1}
                          textColor="inherit"
                          fontWeight={900}
                        />
                      )}
                    </strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="section-inner timeline">
            {timeline.map((item) => (
              <article className="timeline-item" key={item.company}>
                <span>{item.period}</span>
                <div>
                  <h3>{item.company}</h3>
                  <strong>{item.role}</strong>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-inner projects-heading">
            <p className="eyebrow">精选项目</p>
            <h2 className="section-gradient-title">作品精选</h2>
            <p>破晓交织，重塑视觉张力。在产品设计、品牌延展与数字艺术之间，构建出三个独立的沉浸式视觉章节。</p>
          </div>

          <div className="section-inner project-stack">
            {projectShowcases.map((project, index) => (
              <article
                className="project-showcase"
                key={project.title}
                style={{
                  '--card-index': index,
                  '--card-scale': 1 - (projectShowcases.length - 1 - index) * 0.03,
                }}
              >
                <BorderGlow
                  className="project-showcase-card"
                  edgeSensitivity={0}
                  glowColor="40 80 80"
                  backgroundColor="rgba(8, 10, 12, 0.5)"
                  borderRadius={42}
                  glowRadius={80}
                  glowIntensity={3}
                  coneSpread={25}
                  animated
                  colors={['#c084fc', '#f472b6', '#38bdf8']}
                  fillOpacity={0.45}
                >
                  <div className="project-showcase-top">
                    <strong>{project.number}</strong>
                    <span>{project.category}</span>
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                  </div>

                  <div className="project-showcase-gallery">
                    <div className="project-gallery-left">
                      <img src={project.images[0]} alt={`${project.title} 作品图 1`} loading="lazy" />
                      <img src={project.images[1]} alt={`${project.title} 作品图 2`} loading="lazy" />
                    </div>
                    <img className="project-gallery-main" src={project.images[2]} alt={`${project.title} 主视觉`} loading="lazy" />
                  </div>
                </BorderGlow>
              </article>
            ))}
          </div>

          <div className="section-inner archive-gallery">
            <div className="archive-heading">
              <p className="eyebrow">完整作品</p>
              <h2>更多视觉归档</h2>
            </div>

            <div className="archive-showcase-flow">
              {archiveImages.map((image, imageIndex) => (
                <BorderGlow
                  className={`archive-work archive-showcase-card ${
                    imageIndex % 9 === 0 || imageIndex % 9 === 5 ? 'is-large' : ''
                  }`}
                  key={image}
                  edgeSensitivity={0}
                  glowColor="40 80 80"
                  backgroundColor="rgba(8, 10, 12, 0.42)"
                  borderRadius={24}
                  glowRadius={44}
                  glowIntensity={2.2}
                  coneSpread={25}
                  colors={['#c084fc', '#f472b6', '#38bdf8']}
                  fillOpacity={0.36}
                >
                  <img src={image} alt={`视觉归档作品 ${imageIndex + 1}`} loading="lazy" />
                </BorderGlow>
              ))}
            </div>
          </div>
        </section>

        <section className="strengths-section" id="strengths">
          <div className="section-inner strengths-layout">
            <div className="section-heading compact">
              <p className="eyebrow">能力结构</p>
              <h2>个人优势</h2>
              <p>能力结构覆盖创意、执行、平台适配与新工具探索，适合需要稳定视觉产出的商业项目。</p>
            </div>

            <div className="strengths-grid">
              {strengths.map((strength, index) => (
                <article className="strength-card" key={strength.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{strength.title}</h3>
                  <p>{strength.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-fill" id="contact">
          <video className="contact-video" autoPlay muted loop playsInline aria-hidden="true">
            <source src={contactVideo} type="video/mp4" />
          </video>
          <div className="contact-video-overlay" aria-hidden="true" />

          <div className="contact-hero-copy">
            <h2>
              让概念跃出屏幕
              <span>成为触手可及的真实作品</span>
            </h2>
            <p className="contact-subcopy">从产品包装、品牌视觉到活动主 KV，把灵感转化为可执行、可传播、可落地的商业画面。</p>
          </div>

          <div className="contact-bottom-left">
            <p>
              如果你正在推进新品包装、电商活动或品牌物料，
              <br />
              我可以从视觉方向、效果图到落地页面协助完成。
            </p>
            <div className="contact-actions">
              <a href="mailto:hero.rui@foxmail.com">hero.rui@foxmail.com</a>
              <a href="tel:13407734365">134-0773-4365</a>
            </div>
          </div>

        </section>
      </main>
    </>
  );
}

export default App;
