import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, BarChart2, Check, ChevronLeft, ChevronRight,
  FolderOpen, LayoutDashboard, Receipt, Sparkles, Users, X
} from 'lucide-react'
import './GuidedTour.css'

const TOUR_STEPS = [
  {
    eyebrow: 'Your workspace',
    title: 'Welcome to ARRISE',
    description: 'Keep your business moving from one organized workspace. Your dashboard brings important activity, tasks, and business performance together.',
    page: 'dashboard',
    pageLabel: 'Dashboard',
    Icon: LayoutDashboard,
    links: ['Business overview', 'Recent activity', 'Quick start'],
  },
  {
    eyebrow: 'Customers & people',
    title: 'Build your relationships',
    description: 'Use Leads to track prospects, Clients to manage ongoing relationships, and Team to keep the people you work with organized.',
    page: 'leads',
    pageLabel: 'Leads',
    Icon: Users,
    links: ['Leads', 'Clients', 'Team'],
  },
  {
    eyebrow: 'Get work done',
    title: 'Keep projects on track',
    description: 'Organize work into Projects, assign and track Tasks, and use Common To-Do for shared items that need attention.',
    page: 'projects',
    pageLabel: 'Projects',
    Icon: FolderOpen,
    links: ['Projects', 'Tasks', 'Common To-Do'],
  },
  {
    eyebrow: 'Business finances',
    title: 'Stay on top of the numbers',
    description: 'Create Invoices, record Payments, and keep an eye on Revenue and Expenses to understand how your business is doing.',
    page: 'invoices',
    pageLabel: 'Invoices',
    Icon: Receipt,
    links: ['Invoices', 'Payments', 'Revenue', 'Expenses'],
  },
  {
    eyebrow: 'Your workspace tools',
    title: 'Plan, review, and find things',
    description: 'Use Reports to review performance, Calendar to plan ahead, and Documents to keep important files close at hand.',
    page: 'reports',
    pageLabel: 'Reports',
    Icon: BarChart2,
    links: ['Reports', 'Calendar', 'Documents'],
  },
  {
    eyebrow: 'Make it yours',
    title: 'Create and personalize',
    description: 'Use Create to add a new lead, task, invoice, or other record from anywhere. Search, notifications, theme choices, and Settings are always close by.',
    page: 'settings',
    pageLabel: 'Settings',
    Icon: Sparkles,
    links: ['Quick create', 'Search & notifications', 'Settings & appearance'],
  },
]

export default function GuidedTour({ onClose, onNavigate }) {
  const [stepIndex, setStepIndex] = useState(0)
  const closeRef = useRef(null)
  const step = TOUR_STEPS[stepIndex]
  const StepIcon = step.Icon
  const isLastStep = stepIndex === TOUR_STEPS.length - 1

  useEffect(() => {
    closeRef.current?.focus()
    const handleKeyDown = event => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight' && !isLastStep) setStepIndex(index => index + 1)
      if (event.key === 'ArrowLeft' && stepIndex > 0) setStepIndex(index => index - 1)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isLastStep, onClose, stepIndex])

  return (
    <motion.div
      className="guided-tour-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.section
        className="guided-tour-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="guided-tour-title"
        aria-describedby="guided-tour-description"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <div className="guided-tour-top">
          <div className="guided-tour-brand">
            <span className="guided-tour-brand-mark">A</span>
            <span>ARRISE <span className="guided-tour-brand-divider">/</span> QUICK TOUR</span>
          </div>
          <button ref={closeRef} type="button" className="guided-tour-close" onClick={onClose} aria-label="Close tour">
            <X size={17} />
          </button>
        </div>

        <div className="guided-tour-progress" aria-label={`Step ${stepIndex + 1} of ${TOUR_STEPS.length}`}>
          {TOUR_STEPS.map((item, index) => (
            <span
              key={item.eyebrow}
              className={`guided-tour-progress-segment ${index <= stepIndex ? 'is-complete' : ''}`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={stepIndex}
            className="guided-tour-content"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.14 }}
          >
            <div className="guided-tour-icon"><StepIcon size={22} strokeWidth={1.8} /></div>
            <p className="guided-tour-eyebrow">{step.eyebrow}</p>
            <h2 id="guided-tour-title">{step.title}</h2>
            <p id="guided-tour-description" className="guided-tour-description">{step.description}</p>
            <div className="guided-tour-feature-list">
              {step.links.map(label => (
                <span key={label}><Check size={13} aria-hidden="true" />{label}</span>
              ))}
            </div>
            <button type="button" className="guided-tour-visit" onClick={() => onNavigate(step.page)}>
              Open {step.pageLabel}<ArrowRight size={15} />
            </button>
          </motion.div>
        </AnimatePresence>

        <div className="guided-tour-footer">
          <span className="guided-tour-step-count">0{stepIndex + 1} <span>/ 0{TOUR_STEPS.length}</span></span>
          <div className="guided-tour-controls">
            {stepIndex === 0 ? (
              <button type="button" className="guided-tour-skip" onClick={onClose}>Skip tour</button>
            ) : (
              <button type="button" className="guided-tour-back" onClick={() => setStepIndex(index => index - 1)}>
                <ChevronLeft size={15} />Back
              </button>
            )}
            <button
              type="button"
              className="guided-tour-next"
              onClick={() => isLastStep ? onClose() : setStepIndex(index => index + 1)}
            >
              {isLastStep ? 'Finish tour' : 'Next step'}
              {isLastStep ? <Check size={15} /> : <ChevronRight size={15} />}
            </button>
          </div>
        </div>
      </motion.section>
    </motion.div>
  )
}
