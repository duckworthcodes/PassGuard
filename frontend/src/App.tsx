import { useState } from 'react'
import axios from 'axios'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Command,
  Eye,
  EyeOff,
  FileText,
  Fingerprint,
  Gauge,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  Plus,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  Sparkles,
  WandSparkles,
  KeyRound,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Copy,
  Check,
} from 'lucide-react'
import './App.css'

type Page =
  | 'Overview'
  | 'Password Analyzer'
  | 'Entropy & Guessing'
  | 'Pattern Detection'
  | 'Password Generator'
  | 'Hashing Lab'
  | 'Security Reports'
  | 'About Project'

type Pattern = {
  pattern: string
  severity: string
  description: string
}

type AnalysisResult = {
  score: number
  raw_score?: number
  contextual_score_cap?: number
  strength: string
  entropy?: {
    length: number
    character_pool: number
    entropy_bits: number
    search_space: string
  }
  patterns?: {
    patterns_detected: Pattern[]
    risk_level: string
    total_patterns: number
  }
  dictionary?: {
    is_common: boolean
    risk: string
    message: string
  }
  zxcvbn?: {
    score: number
    feedback?: {
      warning?: string
      suggestions?: string[]
    }
    guesses: string
  }
  score_breakdown?: {
    length: number
    diversity: number
    patterns: number
    dictionary: number
    contextual: number
  }
}

type GeneratedPassword = {
  password: string
  length: number
  character_options: {
    uppercase: boolean
    lowercase: boolean
    numbers: boolean
    symbols: boolean
  }
}

type EntropyResult = {
  length: number
  character_pool: number
  entropy_bits: number
  search_space: string
  assumption: string
}

const navigation = [
  {
    section: 'WORKSPACE',
    items: [
      { name: 'Overview' as Page, icon: LayoutDashboard },
      { name: 'Password Analyzer' as Page, icon: ShieldCheck },
      { name: 'Entropy & Guessing' as Page, icon: Gauge },
      { name: 'Pattern Detection' as Page, icon: Fingerprint },
    ],
  },
  {
    section: 'SECURITY TOOLS',
    items: [
      { name: 'Password Generator' as Page, icon: WandSparkles },
      { name: 'Hashing Lab' as Page, icon: LockKeyhole },
      { name: 'Security Reports' as Page, icon: FileText },
    ],
  },
]

const pageDescriptions: Record<Page, string> = {
  Overview: 'Your password security workspace.',
  'Password Analyzer': 'Evaluate password strength and identify security risks.',
  'Entropy & Guessing': 'Explore theoretical entropy and password search spaces.',
  'Pattern Detection': 'Identify predictable patterns in passwords.',
  'Password Generator': 'Generate cryptographically secure passwords.',
  'Hashing Lab': 'Explore secure password hashing with Argon2id.',
  'Security Reports': 'Review your password security analysis reports.',
  'About Project': 'Learn about PassGuard and its security methodology.',
}

function App() {
  const [activePage, setActivePage] = useState<Page>('Overview')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const changePage = (page: Page) => {
    setActivePage(page)
    setMobileMenuOpen(false)
  }

  return (
    <div className="app-shell">
      {mobileMenuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside
        className={[
          'sidebar',
          sidebarCollapsed ? 'sidebar-collapsed' : '',
          mobileMenuOpen ? 'sidebar-mobile-open' : '',
        ].join(' ')}
      >
        <div className="brand">
          <div className="brand-mark">
            <ShieldCheck size={23} />
          </div>
          {!sidebarCollapsed && (
            <div className="brand-copy">
              <strong>PassGuard</strong>
              <span>SECURITY STUDIO</span>
            </div>
          )}
        </div>

        {!sidebarCollapsed && (
          <button className="workspace-selector">
            <div className="workspace-icon">
              <Command size={16} />
            </div>
            <div className="workspace-copy">
              <strong>Personal Workspace</strong>
              <span>Local environment</span>
            </div>
            <ChevronDown size={15} />
          </button>
        )}

        <nav className="navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.section}>
              {!sidebarCollapsed && (
                <span className="nav-section-title">{group.section}</span>
              )}

              {group.items.map((item) => {
                const Icon = item.icon
                const active = activePage === item.name

                return (
                  <button
                    key={item.name}
                    className={`nav-item ${active ? 'active' : ''}`}
                    onClick={() => changePage(item.name)}
                    title={sidebarCollapsed ? item.name : undefined}
                  >
                    <Icon size={18} />
                    {!sidebarCollapsed && <span>{item.name}</span>}
                    {active && <span className="nav-active-indicator" />}
                  </button>
                )
              })}
            </div>
          ))}
        </nav>

        {!sidebarCollapsed && (
          <div className="sidebar-promo">
            <div className="promo-icon">
              <Sparkles size={18} />
            </div>
            <strong>Security starts here.</strong>
            <p>Understand your passwords. Strengthen your digital identity.</p>
          </div>
        )}

        <div className="sidebar-bottom">
          <button
            className="nav-item"
            onClick={() => changePage('About Project')}
          >
            <CircleHelp size={18} />
            {!sidebarCollapsed && <span>Help & About</span>}
          </button>

          <button className="nav-item">
            <Settings size={18} />
            {!sidebarCollapsed && <span>Settings</span>}
          </button>

          <div className="profile">
            <div className="profile-avatar">PG</div>
            {!sidebarCollapsed && (
              <div className="profile-info">
                <strong>PassGuard User</strong>
                <span>Local workspace</span>
              </div>
            )}
          </div>
        </div>

        <button
          className="sidebar-collapse"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          aria-label="Toggle sidebar"
        >
          <ChevronLeft
            size={17}
            className={sidebarCollapsed ? 'rotate-icon' : ''}
          />
        </button>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumbs">
              <span>Workspace</span>
              <ChevronRight size={14} />
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <div className="system-status">
              <span className="status-dot" />
              All systems operational
            </div>
            <button className="topbar-icon" aria-label="Search">
              <Search size={18} />
            </button>
            <div className="topbar-avatar">PG</div>
          </div>
        </header>

        <div className="page-content">
          {activePage === 'Overview' ? (
            <Overview onNavigate={changePage} />
          ) : activePage === 'Password Analyzer' ? (
            <PasswordAnalyzer />
          ) : activePage === 'Password Generator' ? (
            <PasswordGenerator />
          ) : activePage === 'Entropy & Guessing' ? (
            <EntropyCalculator />
          ) : (
            <PlaceholderPage page={activePage} />
          )}
        </div>
      </main>
    </div>
  )
}

function Overview({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <>
      <div className="welcome-row">
        <div>
          <span className="eyebrow">YOUR SECURITY WORKSPACE</span>
          <h1>Good to see you.</h1>
          <p>Everything you need to understand password security.</p>
        </div>
        <button
          className="primary-button"
          onClick={() => onNavigate('Password Analyzer')}
        >
          <Plus size={17} />
          New analysis
        </button>
      </div>

      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-label">
            <Sparkles size={14} /> PASSWORD SECURITY, SIMPLIFIED
          </span>
          <h2>Make every password count.</h2>
          <p>
            Discover weaknesses, understand your security, and build stronger
            passwords with PassGuard.
          </p>
          <button
            className="hero-button"
            onClick={() => onNavigate('Password Analyzer')}
          >
            Analyze a password <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="hero-art">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-shield">
            <ShieldCheck size={66} strokeWidth={1.3} />
          </div>
          <div className="hero-sparkle sparkle-one">
            <Sparkles size={19} />
          </div>
          <div className="hero-sparkle sparkle-two">
            <Activity size={17} />
          </div>
        </div>
      </section>

      <div className="stats-grid">
        <StatCard
          icon={<Shield size={19} />}
          label="Analyses performed"
          value="—"
          description="No analysis history yet"
        />
        <StatCard
          icon={<Gauge size={19} />}
          label="Average strength"
          value="—"
          description="Awaiting analysis data"
        />
        <StatCard
          icon={<Fingerprint size={19} />}
          label="Patterns detected"
          value="—"
          description="No pattern history yet"
        />
        <StatCard
          icon={<Clock3 size={19} />}
          label="Time saved"
          value="—"
          description="No activity recorded"
        />
      </div>

      <div className="content-grid">
        <section className="panel tools-panel">
          <div className="panel-heading">
            <div>
              <h3>Security tools</h3>
              <p>Your password security toolkit</p>
            </div>
            <button className="text-button">
              Explore tools <ArrowUpRight size={15} />
            </button>
          </div>

          <ToolRow
            icon={<ShieldCheck size={19} />}
            title="Password Analyzer"
            description="Evaluate strength and security risks."
            onClick={() => onNavigate('Password Analyzer')}
          />
          <ToolRow
            icon={<Gauge size={19} />}
            title="Entropy & Guessing"
            description="Understand theoretical password entropy."
            onClick={() => onNavigate('Entropy & Guessing')}
          />
          <ToolRow
            icon={<Fingerprint size={19} />}
            title="Pattern Detection"
            description="Find predictable password patterns."
            onClick={() => onNavigate('Pattern Detection')}
          />
          <ToolRow
            icon={<WandSparkles size={19} />}
            title="Password Generator"
            description="Create strong random passwords."
            onClick={() => onNavigate('Password Generator')}
          />
          <ToolRow
            icon={<LockKeyhole size={19} />}
            title="Argon2id Hashing Lab"
            description="Explore secure password hashing."
            onClick={() => onNavigate('Hashing Lab')}
          />
        </section>

        <section className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent activity</h3>
              <p>Your latest workspace activity</p>
            </div>
            <button className="panel-more" aria-label="More options">
              <Plus size={18} />
            </button>
          </div>

          <div className="empty-activity">
            <div className="empty-icon">
              <BarChart3 size={25} />
            </div>
            <strong>Nothing here just yet</strong>
            <p>
              Your analysis activity will appear here when you start using
              PassGuard.
            </p>
            <button
              className="text-button"
              onClick={() => onNavigate('Password Analyzer')}
            >
              Run your first analysis <ArrowUpRight size={15} />
            </button>
          </div>
        </section>
      </div>

      <div className="privacy-note">
        <LockKeyhole size={17} />
        <div>
          <strong>Privacy matters.</strong>
          <span>
            Password analysis is processed by your local PassGuard backend.
            Avoid using real account passwords during project demonstrations.
          </span>
        </div>
      </div>

      <footer className="footer">
        <span>PassGuard Security Studio</span>
        <span>Built for password security awareness</span>
      </footer>
    </>
  )
}

function PasswordAnalyzer() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const analyze = async () => {
    if (!password.trim()) {
      setError('Please enter a password to analyze.')
      setResult(null)
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await axios.post<AnalysisResult>(
        'http://127.0.0.1:8000/api/analyze',
        { password },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 15000,
        },
      )

      setResult(response.data)
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (err.code === 'ERR_NETWORK') {
          setError(
            'Cannot connect to PassGuard API. Make sure your backend is running on port 8000.',
          )
        } else if (err.response?.status === 422) {
          setError('The password input was not accepted. Check its length.')
        } else {
          setError('Analysis failed. Please check the backend and try again.')
        }
      } else {
        setError('Something went wrong while analyzing the password.')
      }
    } finally {
      setLoading(false)
    }
  }

  const clearAnalysis = () => {
    setPassword('')
    setResult(null)
    setError('')
    setShowPassword(false)
  }

  const scoreColor =
    result && result.score > 60
      ? 'strong'
      : result && result.score > 40
        ? 'moderate'
        : 'weak'

  return (
    <div className="analyzer-page">
      <div className="welcome-row analyzer-heading">
        <div>
          <span className="eyebrow">SECURITY TOOL / 01</span>
          <h1>Password Analyzer</h1>
          <p>
            Understand how resilient a password is against common attacks.
          </p>
        </div>
        <div className="analyzer-heading-icon">
          <ShieldCheck size={25} />
        </div>
      </div>

      <section className="panel analyzer-input-panel">
        <div className="panel-heading">
          <div>
            <h3>Enter a password</h3>
            <p>Your input is sent to your local PassGuard API for analysis.</p>
          </div>
          <span className="local-badge">
            <span className="status-dot" /> LOCAL API
          </span>
        </div>

        <label className="analyzer-label" htmlFor="password-input">
          PASSWORD
        </label>

        <div className="password-input-wrap">
          <input
            id="password-input"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setError('')
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !loading) analyze()
            }}
            placeholder="Enter a password to analyze..."
            maxLength={256}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            className="password-visibility"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>

        <div className="analyzer-input-footer">
          <span>
            <LockKeyhole size={14} /> Do not enter passwords used for real
            accounts.
          </span>
          <span>{password.length}/256</span>
        </div>

        {error && (
          <div className="analyzer-error">
            <AlertCircle size={17} />
            {error}
          </div>
        )}

        <div className="analyzer-actions">
          <button
            className="primary-button"
            onClick={analyze}
            disabled={loading || !password.length}
          >
            {loading ? (
              <>
                <LoaderCircle className="spin-icon" size={17} />
                Analyzing...
              </>
            ) : (
              <>
                <ShieldCheck size={17} />
                Analyze password
              </>
            )}
          </button>

          <button className="secondary-button" onClick={clearAnalysis}>
            <RefreshCw size={16} /> Clear
          </button>
        </div>
      </section>

      {result && (
        <div className="analysis-results">
          <div className="results-heading">
            <div>
              <span className="eyebrow">ANALYSIS COMPLETE</span>
              <h2>Security assessment</h2>
              <p>Results generated by the PassGuard analysis engine.</p>
            </div>
            <span className="result-success">
              <CheckCircle2 size={16} /> Analysis complete
            </span>
          </div>

          <div className="results-grid">
            <section className={`panel score-panel ${scoreColor}`}>
              <div className="panel-heading">
                <div>
                  <h3>Security score</h3>
                  <p>Project-defined heuristic score</p>
                </div>
                <Gauge size={20} />
              </div>

              <div className="score-display">
                <div className="score-number">
                  {result.score}
                  <span>/100</span>
                </div>
                <div className={`strength-label ${scoreColor}`}>
                  {result.strength}
                </div>
              </div>

              <div className="score-track">
                <div
                  className={`score-fill ${scoreColor}`}
                  style={{
                    width: `${Math.max(0, Math.min(100, result.score))}%`,
                  }}
                />
              </div>

              <p className="score-explanation">
                {result.score <= 20
                  ? 'This password has significant weaknesses. Consider using a longer, randomly generated password.'
                  : result.score <= 40
                    ? 'This password may be vulnerable to common guessing strategies. Consider improving its length and unpredictability.'
                    : result.score <= 60
                      ? 'This password has some useful characteristics, but there is room for improvement.'
                      : result.score <= 80
                        ? 'This password has good characteristics. Review the findings below for possible improvements.'
                        : 'This password scored highly in this assessment. Continue using unique passwords for every account.'}
              </p>
            </section>

            <section className="panel metric-panel">
              <div className="panel-heading">
                <div>
                  <h3>Entropy analysis</h3>
                  <p>Theoretical character-space estimate</p>
                </div>
                <Activity size={20} />
              </div>

              <div className="entropy-value">
                {result.entropy?.entropy_bits ?? '—'}
                <span>bits</span>
              </div>

              <div className="metric-list">
                <Metric
                  label="Password length"
                  value={String(result.entropy?.length ?? '—')}
                />
                <Metric
                  label="Character pool"
                  value={String(result.entropy?.character_pool ?? '—')}
                />
                <Metric
                  label="Theoretical search space"
                  value={result.entropy?.search_space ?? '—'}
                />
              </div>
              <p className="small-disclaimer">
                Assumes uniformly random, independent character selection.
                Human-created passwords may have much lower effective entropy.
              </p>
            </section>
          </div>

          <div className="results-grid">
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Dictionary check</h3>
                  <p>Local common-password dictionary</p>
                </div>
                {result.dictionary?.is_common ? (
                  <AlertCircle size={20} />
                ) : (
                  <CheckCircle2 size={20} />
                )}
              </div>

              <div className="dictionary-result">
                <span
                  className={
                    result.dictionary?.is_common
                      ? 'dictionary-indicator danger'
                      : 'dictionary-indicator safe'
                  }
                />
                <div>
                  <strong>
                    {result.dictionary?.is_common
                      ? 'Common password detected'
                      : 'No dictionary match found'}
                  </strong>
                  <p>{result.dictionary?.message}</p>
                </div>
              </div>
              <p className="small-disclaimer">
                A negative result only means the password was not found in the
                project's local starter dictionary.
              </p>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Contextual assessment</h3>
                  <p>zxcvbn estimation</p>
                </div>
                <Fingerprint size={20} />
              </div>

              <div className="zxcvbn-score">
                <strong>{result.zxcvbn?.score ?? '—'}</strong>
                <span>/4</span>
              </div>
              <div className="metric-list">
                <Metric
                  label="Estimated guesses"
                  value={result.zxcvbn?.guesses ?? '—'}
                />
                <Metric
                  label="Contextual score cap"
                  value={
                    result.contextual_score_cap !== undefined
                      ? `${result.contextual_score_cap}/100`
                      : '—'
                  }
                />
              </div>

              {result.zxcvbn?.feedback?.warning && (
                <p className="feedback-warning">
                  {result.zxcvbn.feedback.warning}
                </p>
              )}

              {result.zxcvbn?.feedback?.suggestions &&
                result.zxcvbn.feedback.suggestions.length > 0 && (
                  <ul className="feedback-list">
                    {result.zxcvbn.feedback.suggestions.map((suggestion) => (
                      <li key={suggestion}>{suggestion}</li>
                    ))}
                  </ul>
                )}
            </section>
          </div>

          <section className="panel patterns-panel">
            <div className="panel-heading">
              <div>
                <h3>Pattern detection</h3>
                <p>Predictable structures identified in the input</p>
              </div>
              <span className="pattern-count">
                {result.patterns?.total_patterns ?? 0} findings
              </span>
            </div>

            {result.patterns?.patterns_detected &&
            result.patterns.patterns_detected.length > 0 ? (
              <div className="pattern-list">
                {result.patterns.patterns_detected.map((pattern, index) => (
                  <div
                    className="pattern-item"
                    key={`${pattern.pattern}-${index}`}
                  >
                    <div className="pattern-icon">
                      <AlertCircle size={17} />
                    </div>
                    <div className="pattern-copy">
                      <strong>{pattern.pattern}</strong>
                      <p>{pattern.description}</p>
                    </div>
                    <span
                      className={`severity-badge ${pattern.severity.toLowerCase()}`}
                    >
                      {pattern.severity}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-patterns">
                <CheckCircle2 size={21} />
                <div>
                  <strong>No supported patterns detected</strong>
                  <p>
                    The current pattern detector did not identify any of its
                    configured patterns.
                  </p>
                </div>
              </div>
            )}
          </section>

          {result.score_breakdown && (
            <section className="panel breakdown-panel">
              <div className="panel-heading">
                <div>
                  <h3>Score breakdown</h3>
                  <p>Components contributing to the raw score</p>
                </div>
                <BarChart3 size={20} />
              </div>

              {Object.entries(result.score_breakdown).map(([key, value]) => (
                <div className="breakdown-row" key={key}>
                  <span>{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                  <div className="breakdown-track">
                    <div
                      className="breakdown-fill"
                      style={{
                        width: `${Math.max(0, Math.min(100, (value / 25) * 100))}%`,
                      }}
                    />
                  </div>
                  <strong>{value}</strong>
                </div>
              ))}

              <p className="small-disclaimer">
                This is an educational, project-defined heuristic, not an
                official password security standard. The final score may be
                capped by the contextual zxcvbn estimate.
              </p>
            </section>
          )}

          <div className="privacy-note">
            <LockKeyhole size={17} />
            <div>
              <strong>Analysis completed locally.</strong>
              <span>
                This interface does not save the password in browser storage.
                The password was sent to your configured local backend for
                processing.
              </span>
            </div>
          </div>
        </div>
      )}

      {!result && !loading && (
        <div className="analyzer-empty">
          <div className="empty-icon">
            <KeyRound size={25} />
          </div>
          <strong>Your results will appear here</strong>
          <p>
            Enter a test password above and select Analyze password to see its
            security assessment.
          </p>
        </div>
      )}
    </div>
  )
}

function PasswordGenerator() {
  const [length, setLength] = useState(20)
  const [uppercase, setUppercase] = useState(true)
  const [lowercase, setLowercase] = useState(true)
  const [numbers, setNumbers] = useState(true)
  const [symbols, setSymbols] = useState(true)
  const [showPassword, setShowPassword] = useState(true)
  const [generated, setGenerated] = useState<GeneratedPassword | null>(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const enabledCount = [
    uppercase,
    lowercase,
    numbers,
    symbols,
  ].filter(Boolean).length

  const generate = async () => {
    if (enabledCount === 0) {
      setError('Select at least one character category.')
      return
    }

    setLoading(true)
    setError('')
    setCopied(false)

    try {
      const response = await axios.post<GeneratedPassword>(
        'http://127.0.0.1:8000/api/generate',
        {
          length,
          use_uppercase: uppercase,
          use_lowercase: lowercase,
          use_numbers: numbers,
          use_symbols: symbols,
        },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 15000,
        },
      )

      setGenerated(response.data)
      setShowPassword(true)
    } catch {
      setError(
        'Password generation failed. Check that your PassGuard API is running.',
      )
    } finally {
      setLoading(false)
    }
  }

  const copyPassword = async () => {
    if (!generated) return

    try {
      await navigator.clipboard.writeText(generated.password)
      setCopied(true)
      setError('')
    } catch {
      setError('Clipboard access failed. Try copying the password manually.')
    }
  }

  const clearGenerator = () => {
    setGenerated(null)
    setCopied(false)
    setError('')
    setShowPassword(true)
  }

  return (
    <div className="generator-page">
      <div className="welcome-row generator-heading">
        <div>
          <span className="eyebrow">SECURITY TOOL / 02</span>
          <h1>Password Generator</h1>
          <p>
            Create unpredictable passwords using a cryptographically secure
            generator.
          </p>
        </div>
        <div className="generator-heading-icon">
          <WandSparkles size={25} />
        </div>
      </div>

      <div className="generator-grid">
        <section className="panel generator-settings">
          <div className="panel-heading">
            <div>
              <h3>Customize your password</h3>
              <p>Choose the character categories and password length.</p>
            </div>
          </div>

          <div className="generator-length">
            <div className="generator-setting-label">
              <label htmlFor="password-length">Password length</label>
              <strong>{length} characters</strong>
            </div>
            <input
              id="password-length"
              type="range"
              min="8"
              max="128"
              step="1"
              value={length}
              onChange={(event) => setLength(Number(event.target.value))}
            />
            <div className="range-labels">
              <span>8 characters</span>
              <span>128 characters</span>
            </div>
          </div>

          <div className="generator-options">
            <span className="analyzer-label">CHARACTER CATEGORIES</span>

            <label className="generator-option">
              <span className="option-symbol">Aa</span>
              <span className="option-copy">
                <strong>Uppercase letters</strong>
                <small>A–Z</small>
              </span>
              <input
                type="checkbox"
                checked={uppercase}
                onChange={(event) => setUppercase(event.target.checked)}
              />
            </label>

            <label className="generator-option">
              <span className="option-symbol">ab</span>
              <span className="option-copy">
                <strong>Lowercase letters</strong>
                <small>a–z</small>
              </span>
              <input
                type="checkbox"
                checked={lowercase}
                onChange={(event) => setLowercase(event.target.checked)}
              />
            </label>

            <label className="generator-option">
              <span className="option-symbol">123</span>
              <span className="option-copy">
                <strong>Numbers</strong>
                <small>0–9</small>
              </span>
              <input
                type="checkbox"
                checked={numbers}
                onChange={(event) => setNumbers(event.target.checked)}
              />
            </label>

            <label className="generator-option">
              <span className="option-symbol">#$</span>
              <span className="option-copy">
                <strong>Symbols</strong>
                <small>! @ # $ % &amp; *</small>
              </span>
              <input
                type="checkbox"
                checked={symbols}
                onChange={(event) => setSymbols(event.target.checked)}
              />
            </label>
          </div>

          <div className="generator-selection">
            <span>{enabledCount} of 4 categories selected</span>
            <span>{length} character target</span>
          </div>

          {error && (
            <div className="analyzer-error">
              <AlertCircle size={17} />
              {error}
            </div>
          )}

          <button
            className="primary-button generator-submit"
            onClick={generate}
            disabled={loading || enabledCount === 0}
          >
            {loading ? (
              <>
                <LoaderCircle className="spin-icon" size={17} />
                Generating...
              </>
            ) : (
              <>
                <WandSparkles size={17} />
                Generate password
              </>
            )}
          </button>
        </section>

        <section className="panel generator-result-panel">
          <div className="panel-heading">
            <div>
              <h3>Your generated password</h3>
              <p>Created by your local PassGuard backend.</p>
            </div>
            <ShieldCheck size={21} />
          </div>

          {generated ? (
            <>
              <div className="generated-password-wrap">
                <div className="generated-password">
                  {showPassword
                    ? generated.password
                    : '•'.repeat(generated.password.length)}
                </div>
              </div>

              <div className="generated-meta">
                <span>{generated.length} characters</span>
                <span>Cryptographically secure generation</span>
              </div>

              <div className="generated-actions">
                <button className="primary-button" onClick={copyPassword}>
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  {copied ? 'Copied' : 'Copy password'}
                </button>

                <button
                  className="secondary-button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  {showPassword ? 'Hide' : 'Show'}
                </button>

                <button
                  className="secondary-button"
                  onClick={generate}
                  disabled={loading}
                >
                  <RefreshCw size={16} />
                  Regenerate
                </button>
              </div>
            </>
          ) : (
            <div className="generator-empty">
              <div className="empty-icon">
                <KeyRound size={25} />
              </div>
              <strong>Nothing generated yet</strong>
              <p>
                Choose your preferences and generate a new secure password.
              </p>
            </div>
          )}

          <div className="generator-security-note">
            <LockKeyhole size={17} />
            <div>
              <strong>Designed with security in mind</strong>
              <p>
                PassGuard uses Python's cryptographically secure secrets
                module. At least one character from every enabled category is
                included.
              </p>
            </div>
          </div>

          {generated && (
            <button
              className="text-button generator-clear"
              onClick={clearGenerator}
            >
              Clear generated password
            </button>
          )}
        </section>
      </div>
    </div>
  )
}

function EntropyCalculator() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<EntropyResult | null>(null)

  const calculate = async () => {
    if (!password.length) {
      setError('Enter a test password to calculate entropy.')
      setResult(null)
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await axios.post<EntropyResult>(
        'http://127.0.0.1:8000/api/entropy',
        { password },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 15000,
        },
      )

      setResult(response.data)
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (err.code === 'ERR_NETWORK') {
          setError('Cannot connect to PassGuard API. Make sure your backend is running on port 8000.')
        } else if (err.response?.status === 422) {
          setError('The password input was not accepted. Check its length.')
        } else {
          setError('Entropy calculation failed. Check the backend and try again.')
        }
      } else {
        setError('Something went wrong while calculating entropy.')
      }
    } finally {
      setLoading(false)
    }
  }

  const clear = () => {
    setPassword('')
    setResult(null)
    setError('')
    setShowPassword(false)
  }

  const formatGuessTime = (entropyBits: number, rate: number) => {
    if (!Number.isFinite(entropyBits) || entropyBits <= 0) {
      return 'Less than a second'
    }

    // Average search assumes half of the theoretical search space.
    const log10Seconds =
      (entropyBits - 1) * Math.LOG10E * Math.LN2 - Math.log10(rate)

    const log10Minutes = log10Seconds - Math.log10(60)
    const log10Hours = log10Seconds - Math.log10(3600)
    const log10Days = log10Seconds - Math.log10(86400)
    const log10Years = log10Seconds - Math.log10(31557600)

    if (log10Seconds < 0) return 'Less than a second'

    if (log10Seconds < Math.log10(60)) {
      return `≈ ${Math.max(1, Math.round(10 ** log10Seconds))} seconds`
    }

    if (log10Minutes < Math.log10(60)) {
      return `≈ ${Math.round(10 ** log10Minutes)} minutes`
    }

    if (log10Hours < Math.log10(24)) {
      return `≈ ${Math.round(10 ** log10Hours)} hours`
    }

    if (log10Days < Math.log10(365.25)) {
      return `≈ ${Math.round(10 ** log10Days)} days`
    }

    if (log10Years < 6) {
      return `≈ ${Math.round(10 ** log10Years).toLocaleString()} years`
    }

    return `≈ 10^${log10Years.toFixed(1)} years`
  }

  const comparisons = result
    ? [8, 12, 16, 20, 24].map((length) => ({
        length,
        bits: length * Math.log2(result.character_pool),
      }))
    : []

  const attackModels = [
    {
      label: 'Online guessing',
      rate: 10,
      description: '10 guesses per second',
    },
    {
      label: 'Fast offline hash',
      rate: 1_000_000_000,
      description: '1 billion guesses per second',
    },
    {
      label: 'Highly optimized hardware',
      rate: 1_000_000_000_000,
      description: '1 trillion guesses per second',
    },
  ]

  return (
    <div className="entropy-page">
      <div className="welcome-row entropy-heading">
        <div>
          <span className="eyebrow">SECURITY TOOL / 03</span>
          <h1>Entropy &amp; Guessing</h1>
          <p>
            Explore password randomness, theoretical search spaces and
            illustrative guessing resistance.
          </p>
        </div>
        <div className="entropy-heading-icon">
          <Gauge size={25} />
        </div>
      </div>

      <section className="panel entropy-input-panel">
        <div className="panel-heading">
          <div>
            <h3>Calculate password entropy</h3>
            <p>
              Enter a test password to explore its theoretical search space.
            </p>
          </div>
          <span className="local-badge">
            <span className="status-dot" /> LOCAL API
          </span>
        </div>

        <label className="analyzer-label" htmlFor="entropy-password">
          PASSWORD
        </label>

        <div className="password-input-wrap">
          <input
            id="entropy-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setError('')
              setResult(null)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !loading) calculate()
            }}
            placeholder="Enter a test password..."
            maxLength={256}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            className="password-visibility"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>

        <div className="analyzer-input-footer">
          <span>
            <LockKeyhole size={14} />
            Use a sample password, never a real account password.
          </span>
          <span>{password.length}/256</span>
        </div>

        {error && (
          <div className="analyzer-error">
            <AlertCircle size={17} />
            {error}
          </div>
        )}

        <div className="analyzer-actions">
          <button
            className="primary-button"
            onClick={calculate}
            disabled={loading || !password.length}
          >
            {loading ? (
              <>
                <LoaderCircle className="spin-icon" size={17} />
                Calculating...
              </>
            ) : (
              <>
                <Gauge size={17} />
                Calculate entropy
              </>
            )}
          </button>

          <button className="secondary-button" onClick={clear}>
            <RefreshCw size={16} /> Clear
          </button>
        </div>
      </section>

      {result && (
        <div className="entropy-results">
          <div className="results-heading">
            <div>
              <span className="eyebrow">CALCULATION COMPLETE</span>
              <h2>Entropy assessment</h2>
              <p>Results returned by the PassGuard entropy engine.</p>
            </div>
            <span className="result-success">
              <CheckCircle2 size={16} /> Calculation complete
            </span>
          </div>

          <div className="entropy-results-grid">
            <section className="panel entropy-primary-card">
              <div className="panel-heading">
                <div>
                  <h3>Theoretical entropy</h3>
                  <p>Estimated uncertainty in bits</p>
                </div>
                <Activity size={20} />
              </div>

              <div className="entropy-big-value">
                {result.entropy_bits.toLocaleString(undefined, {
                  maximumFractionDigits: 2,
                })}
                <span>bits</span>
              </div>

              <p className="small-disclaimer">{result.assumption}</p>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Search space</h3>
                  <p>Total possible combinations under the model</p>
                </div>
                <Fingerprint size={20} />
              </div>

              <div className="entropy-search-space">
                {BigInt(result.search_space).toLocaleString('en-US')}
              </div>

              <div className="metric-list">
                <Metric
                  label="Password length"
                  value={`${result.length} characters`}
                />
                <Metric
                  label="Character pool"
                  value={`${result.character_pool} possible characters`}
                />
              </div>
            </section>
          </div>

          <section className="panel entropy-guessing-panel">
            <div className="panel-heading">
              <div>
                <h3>Illustrative guessing time</h3>
                <p>
                  Estimated average search time at different guessing rates
                </p>
              </div>
              <Clock3 size={20} />
            </div>

            <div className="guessing-list">
              {attackModels.map((model) => (
                <div className="guessing-row" key={model.label}>
                  <div className="guessing-copy">
                    <strong>{model.label}</strong>
                    <span>{model.description}</span>
                  </div>
                  <strong className="guessing-time">
                    {formatGuessTime(result.entropy_bits, model.rate)}
                  </strong>
                </div>
              ))}
            </div>

            <p className="small-disclaimer">
              These are illustrative mathematical estimates based on half the
              theoretical search space. Actual attack rates vary significantly
              with hardware, password hashing, rate limits and implementation.
            </p>
          </section>

          <section className="panel entropy-comparison-panel">
            <div className="panel-heading">
              <div>
                <h3>Length comparison</h3>
                <p>
                  Theoretical entropy at different lengths using the same
                  character pool.
                </p>
              </div>
              <BarChart3 size={20} />
            </div>

            <div className="entropy-comparison-list">
              {comparisons.map((item) => (
                <div className="entropy-comparison-row" key={item.length}>
                  <span>{item.length} characters</span>
                  <div className="entropy-comparison-track">
                    <div
                      className="entropy-comparison-fill"
                      style={{
                        width: `${Math.min(100, (item.bits / Math.max(result.entropy_bits, 1, 128)) * 100)}%`,
                      }}
                    />
                  </div>
                  <strong>{item.bits.toFixed(1)} bits</strong>
                </div>
              ))}
            </div>

            <p className="small-disclaimer">
              Comparison assumes the same character pool and uniform random
              selection at every position. It does not represent human password
              selection behaviour.
            </p>
          </section>

          <div className="privacy-note">
            <LockKeyhole size={17} />
            <div>
              <strong>Calculation completed locally.</strong>
              <span>
                The password is processed by your configured PassGuard backend.
                This interface does not save it in browser storage.
              </span>
            </div>
          </div>
        </div>
      )}

      {!result && !loading && (
        <div className="analyzer-empty">
          <div className="empty-icon">
            <Gauge size={25} />
          </div>
          <strong>Your entropy results will appear here</strong>
          <p>
            Enter a sample password and calculate its theoretical entropy to
            explore its search space and guessing estimates.
          </p>
        </div>
      )}
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric-row">
      <span>{label}</span>
      <strong title={value}>{value}</strong>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  description,
}: {
  icon: React.ReactNode
  label: string
  value: string
  description: string
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-icon">{icon}</span>
        <ArrowDownRight size={16} className="stat-trend" />
      </div>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-description">{description}</span>
    </div>
  )
}

function ToolRow({
  icon,
  title,
  description,
  onClick,
}: {
  icon: React.ReactNode
  title: string
  description: string
  onClick: () => void
}) {
  return (
    <button className="tool-row" onClick={onClick}>
      <span className="tool-icon">{icon}</span>
      <span className="tool-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
      <ChevronRight size={17} className="tool-arrow" />
    </button>
  )
}

function PlaceholderPage({ page }: { page: Page }) {
  return (
    <div className="placeholder-page">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">PASSGUARD SECURITY STUDIO</span>
          <h1>{page}</h1>
          <p>{pageDescriptions[page]}</p>
        </div>
      </div>

      <div className="panel placeholder-panel">
        <div className="placeholder-icon">
          <Sparkles size={27} />
        </div>
        <h3>Coming up next</h3>
        <p>
          This module is part of the PassGuard development roadmap. We'll
          connect it to the backend and build its interface in the next
          development milestone.
        </p>
      </div>
    </div>
  )
}

export default App
