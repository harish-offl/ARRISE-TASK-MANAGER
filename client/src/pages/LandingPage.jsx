import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CircleDollarSign,
  FileText,
  Layers3,
  Menu,
  BarChart3,
  Sparkles,
  Target,
  UsersRound,
  X,
} from 'lucide-react'
import './LandingPage.css'

const features = [
  {
    icon: Layers3,
    title: 'Projects',
    description: 'Create, organize, and track projects while keeping milestones and responsibilities clear.',
    className: 'landing-feature-orange',
  },
  {
    icon: Check,
    title: 'Tasks',
    description: 'Create tasks, set priorities and deadlines, update status, and track your own progress.',
    className: 'landing-feature-purple',
  },
  {
    icon: Target,
    title: 'Clients',
    description: 'Keep client details and related project work organized in one place.',
    className: 'landing-feature-green',
  },
  {
    icon: CalendarDays,
    title: 'Calendar',
    description: 'Plan your schedule, manage deadlines, and stay ahead of upcoming activities.',
    className: 'landing-feature-blue',
  },
  {
    icon: CircleDollarSign,
    title: 'Finance',
    description: 'Keep track of business income, expenses, invoices, and payments in an organized space.',
    className: 'landing-feature-purple',
  },
  {
    icon: UsersRound,
    title: 'Team',
    description: 'Coordinate responsibilities while giving each member room to manage their own work.',
    className: 'landing-feature-orange',
  },
  {
    icon: FileText,
    title: 'Documents',
    description: 'Keep important files, links, and working information close to the projects they support.',
    className: 'landing-feature-green',
  },
  {
    icon: BarChart3,
    title: 'Reports',
    description: 'Turn workspace activity into clear insights for planning, review, and better decisions.',
    className: 'landing-feature-blue',
  },
]

const workflow = [
  { number: '01', title: 'Plan your day', text: 'Create tasks and organize what needs to be done.' },
  { number: '02', title: 'Set your priorities', text: 'Decide what matters most and when it needs to happen.' },
  { number: '03', title: 'Get things done', text: 'Work independently or collaborate with your team.' },
  { number: '04', title: 'Track your progress', text: 'See what you have completed and what is coming next.' },
]

const ownershipFeatures = [
  { icon: Check, title: 'Take ownership', text: 'Create tasks, set priorities, add deadlines, and organize your day.' },
  { icon: Layers3, title: 'Move projects forward', text: 'Organize milestones and track progress within your workspace permissions.' },
  { icon: CalendarDays, title: 'Stay organized', text: 'Keep your schedule and upcoming responsibilities in view.' },
  { icon: UsersRound, title: 'Collaborate freely', text: 'Coordinate responsibilities without waiting for constant follow-ups.' },
]

const workIndependently = [
  'Create and organize your own tasks',
  'Choose priorities and deadlines',
  'Update your progress as you go',
  'Keep your daily workflow in view',
]

const workTogether = [
  'Coordinate shared project work',
  'Keep responsibilities clear',
  'Track milestones and team progress',
  'Stay connected without micromanagement',
]

const roles = [
  { title: 'Individual members', text: 'Manage personal tasks, organize activities, and take ownership of daily progress.' },
  { title: 'Team leaders', text: 'Coordinate projects and support the team without managing every move.' },
  { title: 'Partners', text: 'Keep client and project work organized within their workspace access.' },
  { title: 'Workspace admins', text: 'Manage membership, access, and settings—not every person’s daily tasks.' },
]

const audiences = [
  'Creative agencies',
  'Digital marketing teams',
  'Software teams',
  'Freelancers & consultants',
  'Startups',
  'Small businesses',
  'Project-based teams',
]

const oldWorkflow = [
  'Wait for someone to assign tasks',
  'Depend on constant follow-ups',
  'Manually report every update',
  'Lose track of personal priorities',
]

const arriseWorkflow = [
  'Create and manage your own tasks',
  'Take responsibility for deadlines',
  'Update progress independently',
  'Keep shared work visible to the team',
]

function BrandMark() {
  return <span className="landing-brand-mark" aria-hidden="true"><span>A</span></span>
}

export default function LandingPage({ onGetStarted, onLogin }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const openSignup = () => {
    closeMenu()
    onGetStarted()
  }
  const openLogin = () => {
    closeMenu()
    onLogin()
  }

  return (
    <div className="landing-page" id="top">
      <header className="landing-header">
        <a className="landing-brand" href="#top" aria-label="Arrise home">
          <BrandMark />
          <span className="landing-brand-name">arrise<span>.</span></span>
        </a>

        <button
          type="button"
          className="landing-menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(value => !value)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={`landing-nav${menuOpen ? ' landing-nav-open' : ''}`} aria-label="Main navigation">
          <a href="#product" onClick={closeMenu}>Product</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <div className="landing-nav-actions">
            <button type="button" className="landing-login-link" onClick={openLogin}>Log in</button>
            <button type="button" className="landing-button landing-button-small" onClick={openSignup}>
              Get started <ArrowUpRight size={15} />
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="landing-hero" id="product">
          <div className="landing-hero-copy">
            <motion.div
              className="landing-eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="landing-eyebrow-spark"><Sparkles size={14} /></span>
              A smarter way to work together
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06 }}
            >
              Your work.
              <span className="landing-headline-accent">Your way.</span>
              All in one place.
            </motion.h1>
            <motion.p
              className="landing-hero-description"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              Manage your projects, organize your daily tasks, collaborate with your team, and keep your business moving. ARRISE gives everyone the freedom to take ownership of their work.
            </motion.p>
            <motion.div
              className="landing-hero-actions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              <button type="button" className="landing-button" onClick={openSignup}>
                Create your workspace <ArrowRight size={17} />
              </button>
              <a className="landing-text-link" href="#features">
                Explore ARRISE <ArrowDown size={15} />
              </a>
            </motion.div>
            <motion.div
              className="landing-hero-note"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
            >
              <span className="landing-note-mark"><Check size={14} /></span>
              <span>Built for independent work and better collaboration.</span>
            </motion.div>
          </div>
          <div className="landing-hero-orb landing-hero-orb-one" />
          <div className="landing-hero-orb landing-hero-orb-two" />
        </section>

        <section className="landing-proof-strip" aria-label="Workspace modules">
          <p>YOUR WORK. YOUR DECISIONS. YOUR WORKSPACE.</p>
          <div className="landing-module-list">
            <span><Layers3 size={16} /> Projects</span>
            <span><Check size={16} /> Tasks</span>
            <span><UsersRound size={16} /> Clients</span>
            <span><CalendarDays size={16} /> Calendar</span>
            <span><CircleDollarSign size={16} /> Finance</span>
          </div>
        </section>

        <section className="landing-features section-wrap" id="features">
          <motion.div
            className="landing-section-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
          >
            <span className="landing-section-kicker">ONE WORKSPACE. LESS BUSYWORK.</span>
            <h2>All the moving parts.<br /><span>One clear picture.</span></h2>
            <p>Keep the everyday details close, so your attention stays on the work that matters.</p>
          </motion.div>

          <div className="landing-feature-grid">
            {features.map(({ icon: Icon, title, description, className }, index) => (
              <motion.article
                className={`landing-feature-card ${className}`}
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <span className="landing-feature-icon"><Icon size={20} strokeWidth={1.8} /></span>
                <span className="landing-feature-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="landing-feature-arrow"><ArrowUpRight size={18} /></span>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="landing-ownership">
          <div className="landing-ownership-inner">
            <motion.div
              className="landing-ownership-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55 }}
            >
              <span className="landing-section-kicker">WORK WITH MORE FREEDOM</span>
              <h2>People do better work when they can <span>own it.</span></h2>
            </motion.div>
            <div className="landing-ownership-grid">
              {ownershipFeatures.map(({ icon: Icon, title, text }, index) => (
                <motion.article
                  className="landing-ownership-card"
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                >
                  <span><Icon size={18} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-work-modes section-wrap">
          <motion.div
            className="landing-work-modes-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
          >
            <span className="landing-section-kicker">YOUR RHYTHM, YOUR TEAM</span>
            <h2>Built for both solo focus<br />and shared momentum.</h2>
          </motion.div>
          <div className="landing-work-modes-grid">
            <article className="landing-work-mode landing-work-mode-solo">
              <span className="landing-work-mode-label">Work independently</span>
              <h3>Keep your day clear.</h3>
              <ul>
                {workIndependently.map(item => (
                  <li key={item}><Check size={15} />{item}</li>
                ))}
              </ul>
            </article>
            <article className="landing-work-mode landing-work-mode-team">
              <span className="landing-work-mode-label">Work together</span>
              <h3>Move as one team.</h3>
              <ul>
                {workTogether.map(item => (
                  <li key={item}><Check size={15} />{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="landing-workflow" id="how-it-works">
          <div className="landing-workflow-inner">
            <motion.div
              className="landing-workflow-intro"
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <span className="landing-section-kicker">SIMPLE BY DESIGN</span>
              <h2>From scattered<br />to <span>in sync.</span></h2>
              <p>No complicated setup. Just a more thoughtful place for the work you already do.</p>
              <button type="button" className="landing-button landing-button-light" onClick={openSignup}>
                Find your flow <ArrowRight size={17} />
              </button>
            </motion.div>
            <div className="landing-workflow-steps">
              {workflow.map(({ number, title, text }, index) => (
                <motion.div
                  className="landing-workflow-step"
                  key={number}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <span className="landing-step-number">{number}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                  <span className="landing-step-check"><Check size={16} /></span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-final-cta section-wrap">
          <motion.div
            className="landing-final-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
          >
            <div className="landing-cta-decoration landing-cta-decoration-one" />
            <div className="landing-cta-decoration landing-cta-decoration-two" />
            <span className="landing-section-kicker">YOUR WORKSPACE IS WAITING</span>
            <h2>Ready for a better<br />kind of workday?</h2>
            <p>Bring your work into focus and give the next good idea room to happen.</p>
            <button type="button" className="landing-button" onClick={openSignup}>
              Get started <ArrowRight size={17} />
            </button>
          </motion.div>
        </section>
      </main>

      <footer className="landing-footer">
        <a className="landing-brand" href="#top" aria-label="Arrise home">
          <BrandMark />
          <span className="landing-brand-name">arrise<span>.</span></span>
        </a>
        <p>One workspace for all the work that moves you forward.</p>
        <span className="landing-footer-copyright">© {new Date().getFullYear()} Arrise Digital</span>
      </footer>
    </div>
  )
}
