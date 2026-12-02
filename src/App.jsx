import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  GraduationCap,
  Layers3,
  Mail,
  Menu,
  Smartphone,
  Trophy,
  X,
} from 'lucide-react'
import './App.css'

const projects = [
  {
    slug: 'printora',
    repoUrl: 'https://github.com/SandeepGupta639437/PrintOra',
    name: 'Printora',
    category: 'Multiplatform',
    number: '01',
    description: 'A campus printing platform that brings file handoff, payment, and print-queue tracking into one clear flow.',
    stack: ['Kotlin Multiplatform', 'Compose', 'Ktor', 'Koin', 'FCM'],
    notes: 'Built around Clean Architecture with MVI/MVVM patterns. The shared Compose design system keeps the experience consistent across platforms, while optimized API calls and state management reduce unnecessary recompositions.',
    visual: 'printora',
  },
  {
    slug: 'society-management',
    repoUrl: 'https://github.com/SandeepGupta639437/CSI-App-Admin-side-',
    name: 'Society Management App',
    category: 'Mobile',
    number: '02',
    description: 'A resident-first app for community chat, announcements, events, and society ERP workflows.',
    stack: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'WebSocket', 'FCM'],
    notes: 'State-driven request triggers and caching reduced unnecessary API calls by 40%. WebSocket messaging and Firebase Cloud Messaging keep residents in sync with what is happening in their community.',
    visual: 'society',
  },
  {
    slug: 'resumegen-ai',
    repoUrl: 'https://github.com/SandeepGupta639437/Resume-Gen-AI',
    liveUrl: 'https://resume-gen-ai-phi.vercel.app/login',
    name: 'ResumeGen AI',
    category: 'Web',
    number: '03',
    description: 'An AI resume analyzer that turns a job description into practical, personalized next steps.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    notes: 'Compares a resume with a target role, surfaces skill gaps, and uses a generative AI API to suggest ATS-focused improvements and interview preparation. Includes authenticated REST APIs and secure file uploads.',
    visual: 'resume',
  },
]

const filters = ['All work', 'Mobile', 'Multiplatform', 'Web']

function readProjectFromHash() {
  const slug = window.location.hash.match(/^#project\/(.+)$/)?.[1]
  return projects.find((project) => project.slug === slug) ?? null
}

function ProjectDetail({ project }) {
  return (
    <div className="site-shell project-detail-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Sandeep Gupta, home"><span className="wordmark-mark">SG</span><span>SANDEEP<br />GUPTA<span className="wordmark-dot">.</span></span></a>
        <a className="detail-back" href="#work"><ArrowLeft size={16} /> All projects</a>
        <a className="header-contact" href="mailto:sandeepguptag18@gmail.com">Let&apos;s talk <ArrowUpRight size={16} /></a>
      </header>
      <main className="project-detail section-wrap">
        <a className="detail-breadcrumb" href="#work">WORK <span>/</span> PROJECT {project.number}</a>
        <div className="detail-heading">
          <div><p className="project-category">{project.category} PROJECT</p><h1>{project.name}<span>.</span></h1><p className="detail-description">{project.description}</p></div>
          <span className="detail-number">/{project.number}</span>
        </div>
        <div className={`detail-visual detail-visual-${project.visual}`}><ProjectVisual type={project.visual} /></div>
        <div className="detail-copy-grid">
          <section><p className="section-kicker">THE PROJECT</p><h2>Designed around a real workflow.</h2><p>{project.notes}</p></section>
          <aside><p className="section-kicker">BUILT WITH</p><div className="tech-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="detail-actions"><a className="detail-repo" href={project.repoUrl} target="_blank" rel="noreferrer"><Code2 size={17} /> View GitHub repo <ArrowUpRight size={15} /></a>{project.liveUrl && <a className="detail-demo" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}</div><a className="detail-next" href={`#project/${projects[(projects.indexOf(project) + 1) % projects.length].slug}`}>Next project <ArrowUpRight size={16} /></a></aside>
        </div>
      </main>
      <footer className="site-footer section-wrap"><a className="footer-mark" href="#top">SG<span>.</span></a><span>DESIGNED &amp; BUILT BY SANDEEP GUPTA</span><a href="#work">ALL PROJECTS ↑</a><span className="footer-year">© 2026</span></footer>
    </div>
  )
}

function ProjectVisual({ type }) {
  if (type === 'printora') {
    return (
      <div className="product-screen printora-screen" aria-hidden="true">
        <div className="screen-topline"><span>printora</span><span className="screen-avatar">SG</span></div>
        <p className="screen-eyebrow">CAMPUS PRINTS</p>
        <p className="screen-title">Your next print,<br />already in motion.</p>
        <div className="print-job"><div className="file-icon">PDF</div><div><strong>data-structures.pdf</strong><small>12 pages · B&amp;W</small></div><span className="job-state">Ready</span></div>
        <div className="queue-line"><span>Queue position</span><strong>#03</strong></div>
        <div className="queue-progress"><span /></div>
      </div>
    )
  }

  if (type === 'society') {
    return (
      <div className="product-screen society-screen" aria-hidden="true">
        <div className="society-top"><span className="society-mark">S.</span><span>Maple Residency</span><span className="live-dot" /></div>
        <p className="screen-eyebrow">COMMUNITY / TODAY</p>
        <div className="society-banner"><span>THIS SATURDAY</span><strong>Rooftop<br />movie night</strong><small>7:30 PM · Terrace</small></div>
        <div className="message-row"><span className="message-avatar avatar-coral">A</span><span><strong>Ananya Sharma</strong><small>Has anyone seen the new notice?</small></span><i>2m</i></div>
        <div className="message-row"><span className="message-avatar avatar-blue">R</span><span><strong>Rohan Mehta</strong><small>Lift maintenance at 4 PM</small></span><i>18m</i></div>
      </div>
    )
  }

  return (
    <div className="product-screen resume-screen" aria-hidden="true">
      <div className="resume-top"><span>resumegen<span className="ai-mark">.ai</span></span><span className="resume-chip">ANALYSIS COMPLETE</span></div>
      <p className="screen-eyebrow">YOUR MATCH REPORT</p>
      <div className="match-score"><div><strong>82</strong><small>/ 100 match</small></div><div className="score-ring"><span>82%</span></div></div>
      <div className="match-rule"><span>Strong match</span><span>Needs focus</span></div>
      <div className="skill-bars"><div><span>Frontend</span><i><b style={{ width: '88%' }} /></i><strong>88</strong></div><div><span>Systems</span><i><b style={{ width: '72%' }} /></i><strong>72</strong></div><div><span>Cloud</span><i><b style={{ width: '42%' }} /></i><strong>42</strong></div></div>
      <p className="resume-tip"><span>AI INSIGHT</span> Add a measurable impact to your latest project.</p>
    </div>
  )
}

function App() {
  const [activeFilter, setActiveFilter] = useState('All work')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(readProjectFromHash)
  useEffect(() => {
    const syncProject = () => setActiveProject(readProjectFromHash())
    window.addEventListener('hashchange', syncProject)
    return () => window.removeEventListener('hashchange', syncProject)
  }, [])
  const visibleProjects = activeFilter === 'All work' ? projects : projects.filter((project) => project.category === activeFilter)

  useEffect(() => {
    if (activeProject) {
      window.scrollTo(0, 0)
      return
    }
    const targetId = window.location.hash.slice(1)
    if (targetId) requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView())
  }, [activeProject])

  if (activeProject) return <ProjectDetail project={activeProject} />

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Sandeep Gupta, home"><span className="wordmark-mark">SG</span><span>SANDEEP<br />GUPTA<span className="wordmark-dot">.</span></span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation"><a href="#work" onClick={() => setMenuOpen(false)}>Selected work <span>01</span></a><a href="#about" onClick={() => setMenuOpen(false)}>About <span>02</span></a><a href="#recognition" onClick={() => setMenuOpen(false)}>Recognition <span>03</span></a></nav>
        <a className="header-contact" href="mailto:sandeepguptag18@gmail.com">Let&apos;s talk <ArrowUpRight size={16} /></a>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line" /> DEVELOPER / GHAZIABAD, INDIA</div><p className="hero-intro">Hey, I&apos;m Sandeep Gupta.</p><h1>I make complex<br />things feel <span className="highlight-word">simple<span className="highlight-mark">.</span></span></h1><p className="hero-summary">Android and multiplatform developer building thoughtful products, dependable systems, and interfaces people enjoy using.</p><div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <ArrowDown size={16} /></a><a className="text-link" href="mailto:sandeepguptag18@gmail.com">Get in touch <ArrowUpRight size={16} /></a></div><div className="hero-footnote"><span className="availability"><i /> OPEN TO OPPORTUNITIES</span><span>Currently studying CS · Class of 2027</span></div></div>
          <div className="hero-art" aria-label="A preview of the Printora campus printing app"><div className="art-caption"><span>BUILD / 001</span><span>PRODUCT THINKING × MOBILE</span></div><div className="orbit-label orbit-label-top"><Smartphone size={14} /> MADE FOR REAL LIFE</div><div className="phone-frame"><div className="phone-speaker" /><ProjectVisual type="printora" /></div><div className="floating-note"><span className="note-mark"><Layers3 size={17} /></span><span><small>DESIGN APPROACH</small><strong>Useful first.<br />Beautiful always.</strong></span></div><div className="art-index"><span>01</span><i /></div><div className="art-stamp">AKGEC<br /><strong>2027</strong></div></div>
        </section>

        <section className="proof-strip" aria-label="Selected metrics"><div className="proof-inner"><div className="proof-label">A FEW THINGS<br />I&apos;VE SHIPPED</div><div className="proof-stat"><strong>100<span>+</span></strong><span>assessments<br />supported</span></div><div className="proof-stat"><strong>40<span>%</span></strong><span>fewer API calls<br />on a live app</span></div><div className="proof-stat"><strong>1,300<span>+</span></strong><span>problems solved<br />across platforms</span></div><a className="proof-link" href="#recognition">More about me <ArrowRight size={17} /></a></div></section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading"><div><p className="section-kicker">01 / SELECTED WORK</p><h2>Made with intent<span>.</span></h2></div><p className="section-aside">A mix of mobile products and full-stack experiments. Each one started with a real workflow worth improving.</p></div>
          <div className="work-toolbar"><div className="filter-tabs" role="group" aria-label="Filter projects">{filters.map((filter) => <button key={filter} type="button" className={activeFilter === filter ? 'filter-tab is-active' : 'filter-tab'} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div><span className="project-count">0{visibleProjects.length} PROJECTS</span></div>
          <div className="project-grid">{visibleProjects.map((project) => <article className={`project-card project-${project.visual}`} key={project.name}><a className="project-detail-link" href={`#project/${project.slug}`} aria-label={`View ${project.name} case study`}><div className="project-art"><ProjectVisual type={project.visual} /><span className="project-number">/{project.number}</span></div></a><div className="project-content"><div className="project-title-row"><div><p className="project-category">{project.category} / SELECTED</p><h3><a href={`#project/${project.slug}`}>{project.name}</a></h3></div><a className="project-open" href={`#project/${project.slug}`} aria-label={`View ${project.name} project`}><ArrowUpRight size={19} /></a></div><p className="project-description">{project.description}</p><div className="tech-list">{project.stack.slice(0, 4).map((item) => <span key={item}>{item}</span>)}</div><div className="project-actions"><a className="view-project" href={`#project/${project.slug}`}>View case study <ArrowRight size={15} /></a><a className="repo-project" href={project.repoUrl} target="_blank" rel="noreferrer">GitHub repo <ArrowUpRight size={14} /></a></div></div></article>)}</div>
          <div className="work-foot"><span>MORE BUILDS, EXPERIMENTS &amp; CODE</span><a href="https://github.com/SandeepGupta639437" target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={15} /></a></div>
        </section>

        <section className="about-section" id="about"><div className="about-inner section-wrap"><div className="about-heading"><p className="section-kicker">02 / A LITTLE ABOUT ME</p><h2>Curious by default.<br /><span>Engineer by choice.</span></h2><p>I care about the details that make software dependable: clean boundaries, calm interfaces, and performance users can feel.</p><a className="about-link" href="https://www.linkedin.com/in/sandeep-gupta-18vk/" target="_blank" rel="noreferrer">A bit more on LinkedIn <ArrowUpRight size={15} /></a></div><div className="about-details">
          <div className="detail-block"><div className="detail-icon"><Code2 size={19} /></div><div><p className="detail-label">WHAT I WORK WITH</p><h3>Tools for the whole build.</h3><div className="skill-groups"><p><strong>Languages</strong><span>Kotlin · Java · C · C++</span></p><p><strong>Mobile &amp; backend</strong><span>KMP · Compose · Ktor · Koin</span></p><p><strong>Web &amp; data</strong><span>React · Node.js · MySQL · MongoDB</span></p><p><strong>Foundations</strong><span>System design · SOLID · Distributed systems</span></p></div></div></div>
          <div className="detail-block education-block"><div className="detail-icon"><GraduationCap size={19} /></div><div><p className="detail-label">CURRENTLY LEARNING</p><h3>Ajay Kumar Garg Engineering College</h3><p className="education-copy">B.Tech, Computer Science <span>2023 — 2027</span></p><div className="education-score"><span>CGPA</span><strong>8.1</strong><i>/ 10</i></div></div></div>
          <div className="detail-block internship-block"><div className="detail-icon"><Smartphone size={19} /></div><div><p className="detail-label">RECENT EXPERIENCE</p><h3>Android Developer Intern</h3><p className="education-copy">InstaPreps AI <span>JUN — SEP 2025</span></p><p className="intern-copy">Connected camera capture and AI analysis flows across 200+ images and 100+ mock-test sessions.</p></div></div>
        </div></div></section>

        <section className="recognition-section section-wrap" id="recognition"><div className="recognition-heading"><p className="section-kicker">03 / CODING PROFILES</p><div className="recognition-title"><h2>Ranks earned through practice<span>.</span></h2><p>Competitive programming is where I sharpen the fundamentals and test them under pressure.</p></div><span className="profile-count">3 PLATFORMS<br />1,300+ PROBLEMS</span></div><div className="scoreboard">
          <a className="score-card score-codeforces" href="https://codeforces.com/profile/sandeepguptag18" target="_blank" rel="noreferrer"><span className="score-card-top"><span className="score-platform"><Code2 size={17} /> Codeforces</span><ArrowUpRight size={17} /></span><span className="score-rating">1,200<span>+</span></span><span className="score-rank">Pupil</span><span className="score-card-stats"><strong>300+</strong> problems solved</span></a>
          <a className="score-card score-leetcode" href="https://leetcode.com/u/Sandeepgupta639437/" target="_blank" rel="noreferrer"><span className="score-card-top"><span className="score-platform"><Code2 size={17} /> LeetCode</span><ArrowUpRight size={17} /></span><span className="score-rating">1,800<span>+</span></span><span className="score-rank">Knight</span><span className="score-card-stats"><strong>800+</strong> problems solved</span></a>
          <a className="score-card score-codechef" href="https://www.codechef.com/users/sedge_plume_24" target="_blank" rel="noreferrer"><span className="score-card-top"><span className="score-platform"><Code2 size={17} /> CodeChef</span><span className="score-stars">3 STAR</span></span><span className="score-rating">1,700<span>+</span></span><span className="score-rank">3 Star</span><span className="score-card-stats"><strong>200+</strong> problems solved</span></a>
        </div><div className="awards-block"><div className="awards-title"><Trophy size={18} /><span>COMPETITION HIGHLIGHTS</span></div><div className="award-list"><div className="award-item"><strong>AIR 156</strong><span>AMS Drive Coding Challenge</span><small>20,000+ participants</small></div><div className="award-item"><strong>AIR 2755</strong><span>IICPC Offline Programming Contest</span><small>13,000+ participants</small></div><div className="award-item"><strong>AIR 385</strong><span>ICPC India Preliminary Contest</span><small>India</small></div></div></div></section>

        <section className="contact-section"><div className="contact-inner section-wrap"><div><p className="section-kicker">HAVE A GOOD PROBLEM?</p><h2>Let&apos;s make<br />something <span>matter.</span></h2></div><div className="contact-aside"><p>For internships, collaborations, or conversations about building better software, get in touch.</p><a className="contact-button" href="mailto:sandeepguptag18@gmail.com"><Mail size={17} /> sandeepguptag18@gmail.com <ArrowUpRight size={16} /></a><div className="social-links"><a href="https://www.linkedin.com/in/sandeep-gupta-18vk/" target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> LinkedIn</a><a href="https://github.com/SandeepGupta639437" target="_blank" rel="noreferrer"><Code2 size={15} /> GitHub</a></div></div><span className="contact-index">LET&apos;S<br />BUILD<br />BETTER.</span></div></section>
      </main>

      <footer className="site-footer section-wrap"><a className="footer-mark" href="#top">SG<span>.</span></a><span>DESIGNED &amp; BUILT BY SANDEEP GUPTA</span><a href="#top">BACK TO TOP ↑</a><span className="footer-year">© 2026</span></footer>
    </div>
  )
}

export default App
