import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  ChevronRight,
  Clock3,
  Gamepad2,
  GraduationCap,
  Languages,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import './App.css'

const subjects = [
  { name: 'Mathematics', icon: '12', color: '#6c63ff', tint: '#efefff' },
  { name: 'English', icon: 'Aa', color: '#ff8a65', tint: '#fff1ec' },
  { name: 'Science', icon: '✦', color: '#31b68a', tint: '#eafaf4' },
  { name: 'Reading', icon: '●', color: '#efad35', tint: '#fff7df' },
]

const dashboardPaths = {
  Student: '/',
  Parent: '/parent',
  Teacher: '/teacher',
}

function Brand({ light = false }) {
  return (
    <Link className={`brand ${light ? 'brand--light' : ''}`} to="/" aria-label="BrightQuest Kids home">
      <span className="brand-mark" aria-hidden="true">
        <span className="brand-star">★</span>
      </span>
      <span>BrightQuest</span>
      <strong>Kids</strong>
    </Link>
  )
}

function Header({ onLogin, onSignup }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <Brand />
      <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'main-nav main-nav--open' : 'main-nav'} aria-label="Main navigation">
        <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/learning" onClick={() => setOpen(false)}>Class</NavLink>
        <NavLink to="/pricing" onClick={() => setOpen(false)}>Pricing</NavLink>
        <NavLink to="/parent" onClick={() => setOpen(false)}>Progress</NavLink>
      </nav>
      <div className="header-actions">
        <button className="text-button" type="button" onClick={onLogin}>Log in</button>
        <button className="button button--small" type="button" onClick={onSignup}>Sign up <ArrowRight size={16} /></button>
      </div>
    </header>
  )
}

function LoginModal({ open, onClose, initialMode = 'signup' }) {
  const navigate = useNavigate()
  const [role, setRole] = useState('Student')
  if (!open) return null

  function submit(event) {
    event.preventDefault()
    onClose()
    navigate(dashboardPaths[role])
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
        <Brand />
        <h2 id="login-title">{initialMode === 'signup' ? 'Create your account' : 'Welcome back'}</h2>
        <p>{initialMode === 'signup' ? 'Choose an account and start your learning journey.' : 'Continue to your BrightQuest account.'}</p>
        <div className="role-options">
          <button type="button" className={role === 'Student' ? 'active' : ''} onClick={() => setRole('Student')}><UserRound /> Student</button>
          <button type="button" className={role === 'Parent' ? 'active' : ''} onClick={() => setRole('Parent')}><Users /> Parent</button>
          <button type="button" className={role === 'Teacher' ? 'active' : ''} onClick={() => setRole('Teacher')}><GraduationCap /> Teacher</button>
        </div>
        <form onSubmit={submit}>
          {initialMode === 'signup' && <label>Full name<input type="text" required placeholder="Your name" /></label>}
          <label>Email address<input type="email" required placeholder="you@example.com" /></label>
          <label>Password<input type="password" required placeholder="Enter your password" /></label>
          <button className="button button--full" type="submit">{initialMode === 'signup' ? 'Create account' : 'Log in'} <ArrowRight size={17} /></button>
        </form>
      </section>
    </div>
  )
}

function MiniLesson() {
  const [answer, setAnswer] = useState(null)
  const [stars, setStars] = useState(0)

  function choose(value) {
    setAnswer(value)
    if (value === 8) setStars(1)
  }

  return (
    <div className="lesson-card">
      <div className="lesson-card__top">
        <span className="lesson-tag"><Sparkles size={14} /> Quick challenge</span>
        <span className="stars"><Star size={16} fill="currentColor" /> {stars}</span>
      </div>
      <div className="mascot" aria-label="BrightQuest star mascot">
        <div className="mascot-body"><span>★</span></div>
        <span className="mascot-eye mascot-eye--left" />
        <span className="mascot-eye mascot-eye--right" />
      </div>
      <p className="question-label">Count the stars</p>
      <h3>{['⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐'].map((star, index) => <span key={index}>{star}</span>)}</h3>
      <div className="answer-grid">
        {[6, 8, 10].map((value) => (
          <button
            key={value}
            type="button"
            className={answer === value ? (value === 8 ? 'answer answer--correct' : 'answer answer--wrong') : 'answer'}
            onClick={() => choose(value)}
          >
            {value}
          </button>
        ))}
      </div>
      {answer !== null && (
        <p className={answer === 8 ? 'feedback feedback--correct' : 'feedback feedback--wrong'}>
          {answer === 8 ? 'Amazing! You found all 8 stars.' : 'Almost! Try counting each row again.'}
        </p>
      )}
    </div>
  )
}

function HomePage({ onLogin, onSignup }) {
  return (
    <>
      <Header onLogin={onLogin} onSignup={onSignup} />
      <main className="home-page">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={16} /> Learning made joyful</div>
            <h1>Every child has a <em>world of possibilities.</em></h1>
            <div className="hero-actions">
              <button className="button button--primary" type="button" onClick={onSignup}>Explore for free <ArrowRight size={18} /></button>
              <Link className="watch-link" to="/learning"><span className="play-icon">▶</span> See how it works</Link>
            </div>
            <div className="trust-row"> 
              <div className="avatar-stack"><span>AJ</span><span>MK</span><span>SO</span></div>
              <p><strong>Made for curious minds</strong><br />Crèche to Primary 6</p>
            </div>
          </div>
          <section className="home-dashboard-section" aria-labelledby="home-dashboard-title">
            <div className="home-dashboard-heading">
              <span className="section-kicker">Your learning journey</span>
              <h2 id="home-dashboard-title">A little progress adds up</h2>
              <p>Pick up where you left off, explore your subjects, and celebrate what you’ve learned.</p>
            </div>
            <StudentDashboardHome />
          </section>
        </section>
      </main>
    </>
  )
}

function PublicPage({ title, description, children, onLogin, onSignup, className = '', hideHeader = false }) {
  return (
    <>
      {!hideHeader && <Header onLogin={onLogin} onSignup={onSignup} />}
      <main className={`public-page ${className}`}>
        <div className="public-page__heading">
          <span className="section-kicker">BrightQuest Kids</span>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {children}
      </main>
    </>
  )
}

function LearningOverviewPage(props) {
  const levels = ['Crèche', 'Nursery 1–2', 'Kindergarten 1–2', 'Primary 1–3', 'Primary 4–6']
  return (
    <PublicPage {...props} title="Learning that grows with your child" description="Choose an age-appropriate path and explore at a pace that feels right." className="learning-overview">
      <div className="overview-levels">
        {levels.map((level, index) => (
          <Link to={`/learning/level-${index + 1}`} className="overview-level" key={level}>
            <span>0{index + 1}</span><strong>{level}</strong><small>{index < 2 ? 'Play, stories & discovery' : index < 4 ? 'Build skills through practice' : 'Explore deeper ideas'}</small><ArrowRight />
          </Link>
        ))}
      </div>
      <div className="overview-note"><Sparkles /><span>Every path combines guided lessons, practice, and playful discovery.</span></div>
    </PublicPage>
  )
}

function BlankLevelPage() {
  return (
    <main className="blank-level-page">
      <Link className="blank-level-back" to="/learning" aria-label="Back to Class">
        <ArrowLeft size={20} />
      </Link>
    </main>
  )
}

function GamesPage(props) {
  return (
    <PublicPage {...props} title="Play, think, discover" description="Try a quick learning challenge. Choose an answer and get friendly feedback." className="games-overview">
      <div className="game-demo"><MiniLesson /></div>
    </PublicPage>
  )
}

function PricingPage(props) {
  const [duration, setDuration] = useState('yearly')
  const [payerEmail, setPayerEmail] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState(null) // null | 'success' | 'not-configured' | 'error'
  const paymentRef = useRef(0)

  const DURATIONS = [
    { key: 'monthly', label: 'Monthly', price: 100, savings: null },
    { key: 'yearly', label: 'Yearly', price: 1200, savings: null },
    { key: 'two-year', label: '2 Years', price: 2400, savings: 'Best value' },
  ]

  const plan = DURATIONS.find((d) => d.key === duration) || DURATIONS[1]
  const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY
  const isConfigured = Boolean(publicKey && !publicKey.includes('your_') && !publicKey.includes('here'))

  function handlePay(event) {
    event.preventDefault()
    if (!window.PaystackPop) {
      setPaymentStatus('error')
      return
    }
    if (!isConfigured) {
      setPaymentStatus('not-configured')
      return
    }

    setIsProcessing(true)
    setPaymentStatus(null)

    try {
      const handler = window.PaystackPop.setup({
        key: publicKey,
        email: payerEmail,
        amount: Math.round(plan.price * 100),
        currency: 'GHS',
        ref: `BQ-${++paymentRef.current}`,
        metadata: {
          plan: 'BrightQuest Family',
          duration: plan.label,
        },
        callback: () => {
          setIsProcessing(false)
          // In production, verify on your server: POST /api/payments/verify with the reference
          setPaymentStatus('success')
        },
        onClose: () => {
          setIsProcessing(false)
          setPaymentStatus(null)
        },
      })
      handler.openIframe()
    } catch {
      setIsProcessing(false)
      setPaymentStatus('error')
    }
  }

  const periodLabel = duration === 'monthly' ? 'per month' : duration === 'yearly' ? 'per year' : 'every 2 years'

  return (
    <PublicPage {...props} className="pricing-overview" hideHeader>
      <div className="pricing-single-wrapper">
        {paymentStatus === 'success' ? (
          <div className="payment-success">
            <Check size={56} className="success-icon" />
            <h2>Payment successful!</h2>
            <p>Your BrightQuest Family subscription is active. Welcome to the learning journey.</p>
            <button className="button button--primary button--full" onClick={() => setPaymentStatus(null)}>Choose another plan</button>
          </div>
        ) : paymentStatus === 'not-configured' ? (
          <div className="payment-notice">
            Paystack is not configured yet. Add your <code>VITE_PAYSTACK_PUBLIC_KEY</code> to <code>.env</code> and restart the dev server.
          </div>
        ) : (
          <article className="price-card price-card--single">
            <header className="pricing-header">
              <div className="pricing-header__topline">
                <Link className="blank-level-back pricing-back-link" to="/" aria-label="Back to home">
                  <ArrowLeft size={18} />
                </Link>
                <span className="plan-tag">BrightQuest Family</span>
              </div>
              <div className="pricing-toggle">
                {DURATIONS.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    className={`toggle-btn ${duration === d.key ? 'toggle-btn--active' : ''}`}
                    onClick={() => setDuration(d.key)}
                    aria-pressed={duration === d.key}
                  >
                    {d.label}
                    {d.savings && <span className="toggle-badge">{d.savings}</span>}
                  </button>
                ))}
              </div>
            </header>

            <div className="pricing-amount">
              <span className="currency">₵</span>
              <span className="price-value">{plan.price.toFixed(2)}</span>
              <span className="price-period">{periodLabel}</span>
            </div>

            <div className="pricing-details">
              <span className="detail-line">
                <span className="detail-label">Billed</span>
                <span className="detail-value">{duration === 'monthly' ? 'monthly' : duration === 'yearly' ? 'annually' : 'every two years'}</span>
              </span>
            </div>

            <ul className="pricing-features">
              <li><Check size={15} className="feature-icon" /> Unlimited lessons</li>
              <li><Check size={15} className="feature-icon" /> Up to 4 children</li>
              <li><Check size={15} className="feature-icon" /> Detailed progress reports</li>
              <li><Check size={15} className="feature-icon" /> AI practice guidance</li>
            </ul>

            <form className="pricing-payment-form" onSubmit={handlePay}>
              <label htmlFor="payment-email">Email for your receipt</label>
              <input
                id="payment-email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                required
                value={payerEmail}
                onChange={(event) => setPayerEmail(event.target.value)}
              />
              {paymentStatus === 'error' && (
                <p className="payment-error" role="alert">Paystack checkout couldn't open. Check your connection and try again.</p>
              )}
              <button className="button button--primary button--full" type="submit" disabled={isProcessing || !isConfigured}>
                {isProcessing ? 'Processing…' : isConfigured ? 'Pay' : 'Configure Paystack'}
              </button>
            </form>

            <footer className="pricing-footer">
              <ShieldCheck size={14} className="footer-icon" />
              <span>Secure payments powered by Paystack</span>
            </footer>
          </article>
        )}
      </div>
    </PublicPage>
  )
}

function AppShell({ children, title, role = 'Student', hideSidebar = false, hideHeader = false }) {
  const isParent = role === 'Parent'
  return (
    <div className={`app-shell${hideSidebar ? ' app-shell--no-sidebar' : ''}`}>
      {!hideSidebar && (
        <aside className="sidebar">
          <Brand />
          {!isParent && (
            <nav aria-label="Dashboard navigation">
              <NavLink to="/" end><LayoutDashboard /> Home</NavLink>
              <NavLink to="/learn"><BookOpen /> Learn</NavLink>
              <NavLink to="/games"><Gamepad2 /> Adventure</NavLink>
              <NavLink to="/parent"><BarChart3 /> Progress</NavLink>
            </nav>
          )}
          <div className="profile-chip"><span>AM</span><div><strong>Alex Morgan</strong><small>{role}</small></div></div>
        </aside>
      )}
      <main className="dashboard-main">
        {!hideHeader && (
          <header className="dashboard-header">
            <div><p>Good morning, Alex!</p><h1>{title}</h1></div>
            <div className="dashboard-actions"><button type="button" aria-label="Language"><Languages /></button><button type="button" aria-label="Notifications"><Sparkles /></button><div className="avatar">AM</div></div>
          </header>
        )}
        {children}
      </main>
    </div>
  )
}

function StudentDashboardHome() {
  return (
    <div className="dashboard-grid">
      <article className="continue-card">
        <div><span className="lesson-type">Continue lesson</span><h2>Fractions on a number line</h2><p>Mathematics · Primary 3</p><button type="button" className="button">Continue <ArrowRight size={17} /></button></div>
        <div className="math-illustration"><span>¼</span><span>½</span><span>¾</span></div>
      </article>
      <article className="goal-card">
        <div className="goal-ring"><span>75%</span></div>
        <div><h3>Daily goal</h3><p>15 minutes today</p></div>
      </article>
      <article className="subject-panel">
        <div className="panel-heading"><h2>My subjects</h2><Link to="/learn">See all</Link></div>
        <div className="dashboard-subjects">
          {subjects.slice(0, 3).map((subject) => (
            <Link to="/learn" key={subject.name}><span style={{ background: subject.tint, color: subject.color }}>{subject.icon}</span><strong>{subject.name}</strong><small>72% complete</small></Link>
          ))}
        </div>
      </article>
      <article className="activity-panel">
        <div className="panel-heading"><h2>Today’s activity</h2></div>
        <div className="activity-list">
          <div><span className="activity-icon activity-icon--green"><BookOpen /></span><div><strong>Reading practice</strong><small>10 minutes</small></div><button type="button">Start</button></div>
          <div><span className="activity-icon activity-icon--orange"><Gamepad2 /></span><div><strong>Fraction match</strong><small>Quick game</small></div><button type="button">Play</button></div>
        </div>
      </article>
    </div>
  )
}

function LearningPage() {
  const [choice, setChoice] = useState(null)
  const options = [
    { value: '5', label: '5 of 10', correct: false },
    { value: '4', label: '4 of 10', correct: true },
    { value: '6', label: '6 of 10', correct: false },
  ]
  return (
    <AppShell title="Learning room">
      <section className="learning-layout">
        <div className="lesson-player">
          <div className="lesson-player__header"><Link to="/"><X /></Link><div className="lesson-progress"><span /></div><strong>Lesson 4 of 8</strong></div>
          <div className="lesson-content">
            <span className="lesson-type">Quick practice</span>
            <h2>How much of the shape is shaded?</h2>
            <div className="fraction-shape"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
            <div className="practice-options">
              {options.map((option) => (
                <button key={option.value} type="button" className={choice === option.value ? (option.correct ? 'practice-option practice-option--correct' : 'practice-option practice-option--wrong') : 'practice-option'} onClick={() => setChoice(option.value)}>
                  {option.label}
                </button>
              ))}
            </div>
            {choice && <p className={options.find((item) => item.value === choice)?.correct ? 'feedback feedback--correct' : 'feedback feedback--wrong'}>
              {options.find((item) => item.value === choice)?.correct ? 'Correct—4 out of 10 parts are shaded.' : 'Not quite. Count the shaded parts, then try again.'}
            </p>}
          </div>
        </div>
      </section>
    </AppShell>
  )
}

function ParentDashboard({ onLogin, onSignup }) {
  return (
    <>
      <Header onLogin={onLogin} onSignup={onSignup} />
      <main className="dashboard-public-page">
        <section className="family-layout">
        <article className="child-switcher"><span className="avatar avatar--large">AM</span><div><h2>Alex Morgan</h2><p>Primary 3 · 12 day activity</p></div><button type="button"><ChevronRight /></button></article>
        <div className="family-stats">
          <article><span className="feature-icon feature-icon--purple"><Clock3 /></span><div><small>Learning time</small><strong>3h 20m</strong><p>This week</p></div></article>
          <article><span className="feature-icon feature-icon--orange"><Star /></span><div><small>Stars earned</small><strong>48</strong><p>12 this week</p></div></article>
          <article><span className="feature-icon feature-icon--green"><Trophy /></span><div><small>Lessons completed</small><strong>14</strong><p>Across 4 subjects</p></div></article>
        </div>
        <article className="progress-panel">
          <div className="panel-heading"><h2>Subject progress</h2><button type="button">View report</button></div>
          {subjects.slice(0, 3).map((subject, index) => (
            <div className="progress-row" key={subject.name}><span style={{ background: subject.tint, color: subject.color }}>{subject.icon}</span><strong>{subject.name}</strong><div className="progress-track"><i style={{ width: `${68 + index * 8}%` }} /></div><b>{68 + index * 8}%</b></div>
          ))}
        </article>
        </section>
      </main>
    </>
  )
}

function RoleDashboard({ title, role, items }) {
  return (
    <AppShell title={title} role={role}>
      <section className="management-grid">
        {items.map((item) => (
          <article key={item.title}><span className="feature-icon feature-icon--purple">{item.icon}</span><div><p>{item.label}</p><h2>{item.title}</h2></div><button type="button">Open <ArrowRight size={16} /></button></article>
        ))}
      </section>
    </AppShell>
  )
}

function TeacherDashboard() {
  return <RoleDashboard title="Classroom overview" role="Teacher" items={[
    { label: 'CLASS 3A', title: '28 students', icon: <Users /> },
    { label: 'ASSIGNMENTS', title: '6 active', icon: <BookOpen /> },
    { label: 'THIS WEEK', title: '18 submissions', icon: <Check /> },
  ]} />
}

function SchoolDashboard() {
  return <RoleDashboard title="School administration" role="School Administrator" items={[
    { label: 'STUDENTS', title: '420 enrolled', icon: <Users /> },
    { label: 'TEACHERS', title: '24 active', icon: <GraduationCap /> },
    { label: 'LEARNING LICENSES', title: '392 allocated', icon: <ShieldCheck /> },
  ]} />
}

function App() {
  const [loginOpen, setLoginOpen] = useState(false)
  const [authMode, setAuthMode] = useState('signup')
  useEffect(() => {
    document.title = 'BrightQuest Kids — Every Child, A World of Possibilities'
  }, [])

  function openAuth(mode) {
    setAuthMode(mode)
    setLoginOpen(true)
  }

  return (
    <BrowserRouter>
      <LoginModal key={authMode} open={loginOpen} initialMode={authMode} onClose={() => setLoginOpen(false)} />
      <Routes>
        <Route path="/" element={<HomePage onLogin={() => openAuth('login')} onSignup={() => openAuth('signup')} />} />
        <Route path="/learning" element={<LearningOverviewPage onLogin={() => openAuth('login')} onSignup={() => openAuth('signup')} />} />
        <Route path="/learning/:level" element={<BlankLevelPage />} />
        <Route path="/games" element={<GamesPage onLogin={() => openAuth('login')} onSignup={() => openAuth('signup')} />} />
        <Route path="/pricing" element={<PricingPage onLogin={() => openAuth('login')} onSignup={() => openAuth('signup')} />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="/learn" element={<LearningPage />} />
        <Route path="/parent" element={<ParentDashboard onLogin={() => openAuth('login')} onSignup={() => openAuth('signup')} />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/school" element={<SchoolDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
