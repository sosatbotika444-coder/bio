import { useEffect, useMemo, useState } from 'react'
import {
  BadgeCheck,
  Code2,
  Cpu,
  Globe2,
  Languages,
  MapPin,
  Moon,
  Network,
  ShieldCheck,
  Sun,
  TerminalSquare,
} from 'lucide-react'

const profile = {
  name: 'Yamutt',
  username: '@yamutt',
  id: '8548432331',
  country: 'Sweden',
  pseudo: 'Cherniy(time)',
  languages: ['US', 'EN', 'SW', 'RU'],
}

const roles = [
  { label: 'Сетевой инженер', icon: Network },
  { label: 'Кибербезопасник', icon: ShieldCheck },
  { label: 'Программист', icon: Code2 },
  { label: 'Инженер', icon: Cpu },
]

const skills = [
  { label: 'Network Engineering', value: 94, color: '#2f6f8f' },
  { label: 'Cybersecurity', value: 91, color: '#7d5a2f' },
  { label: 'Programming', value: 88, color: '#4f6f42' },
  { label: 'Systems Engineering', value: 86, color: '#5c5f66' },
]

const stats = [
  { label: 'Основной фокус', value: 'Infrastructure' },
  { label: 'Рабочий стиль', value: 'Secure by design' },
  { label: 'Регион', value: 'Nordic / Remote' },
]

function App() {
  const [theme, setTheme] = useState('dark')
  const [avatarMissing, setAvatarMissing] = useState(false)

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('yamutt-theme')
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches

    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme)
      return
    }

    setTheme(prefersLight ? 'light' : 'dark')
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('yamutt-theme', theme)
  }, [theme])

  const themeLabel = useMemo(() => (theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'), [theme])
  const ThemeIcon = theme === 'dark' ? Sun : Moon

  return (
    <main className="page-shell">
      <div className="topbar" aria-label="Profile navigation">
        <a className="brand-mark" href="#profile" aria-label="Yamutt profile home">
          YM
        </a>
        <button
          className="icon-button"
          type="button"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        >
          <ThemeIcon size={19} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <section id="profile" className="hero-grid" aria-label="Yamutt biography">
        <div className="identity-panel">
          <div className="avatar-frame" aria-label="Yamutt avatar">
            {!avatarMissing && (
              <img
                src="/avatar.jpg"
                alt="Yamutt"
                className="avatar-image"
                onError={() => setAvatarMissing(true)}
              />
            )}
            {avatarMissing && <span className="avatar-fallback">YM</span>}
          </div>

          <div className="identity-copy">
            <h1>{profile.name}</h1>
            <div className="handle-row">
              <span>{profile.username}</span>
              <span aria-hidden="true">/</span>
              <span>ID {profile.id}</span>
            </div>
            <p className="lead">
              Сетевой инженер, кибербезопасник и программист с инженерным подходом к
              инфраструктуре, автоматизации и защите цифровых систем.
            </p>
          </div>

          <dl className="profile-facts">
            <div>
              <dt>
                <MapPin size={16} aria-hidden="true" />
                Country
              </dt>
              <dd>{profile.country}</dd>
            </div>
            <div>
              <dt>
                <TerminalSquare size={16} aria-hidden="true" />
                Pseudo
              </dt>
              <dd>{profile.pseudo}</dd>
            </div>
            <div>
              <dt>
                <Languages size={16} aria-hidden="true" />
                Lang
              </dt>
              <dd>{profile.languages.join(' / ')}</dd>
            </div>
          </dl>
        </div>

        <div className="overview-panel">
          <div className="role-grid" aria-label="Professional roles">
            {roles.map(({ label, icon: Icon }) => (
              <article className="role-item" key={label}>
                <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
                <span>{label}</span>
              </article>
            ))}
          </div>

          <div className="stats-strip" aria-label="Work profile">
            {stats.map((stat) => (
              <div key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>

          <NetworkMap />
        </div>
      </section>

      <section className="content-grid" aria-label="Capabilities and biography">
        <div className="bio-section">
          <p className="eyebrow">About</p>
          <h2>Инженерный профиль</h2>
          <p>
            Yamutt работает на пересечении сетевой архитектуры, безопасности и разработки.
            Главный фокус - стабильные системы, чистая автоматизация и практичная защита,
            которая помогает инфраструктуре выдерживать реальные нагрузки.
          </p>
          <p>
            Подход строится вокруг дисциплины: сначала схема и риски, затем реализация,
            мониторинг и аккуратное улучшение. Такой стиль подходит для проектов, где важны
            надежность, скорость реакции и техническая прозрачность.
          </p>
        </div>

        <div className="skills-section">
          <div className="section-heading">
            <span>Skill Graph</span>
            <Globe2 size={18} aria-hidden="true" />
          </div>

          <div className="skill-list">
            {skills.map((skill) => (
              <div className="skill-row" key={skill.label}>
                <div className="skill-meta">
                  <span>{skill.label}</span>
                  <strong>{skill.value}%</strong>
                </div>
                <div className="skill-track" aria-hidden="true">
                  <span
                    className="skill-fill"
                    style={{ '--value': `${skill.value}%`, '--accent': skill.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function NetworkMap() {
  return (
    <div className="network-map" aria-label="Network security visual">
      <svg viewBox="0 0 560 220" role="img" aria-labelledby="network-title">
        <title id="network-title">Схема сетевой инфраструктуры</title>
        <path className="map-line" d="M82 112 H218 L280 60 L342 112 H478" />
        <path className="map-line muted" d="M218 112 L280 164 L342 112" />
        <path className="map-line muted" d="M280 60 V164" />
        <g className="map-node node-primary">
          <circle cx="82" cy="112" r="25" />
          <text x="82" y="117">
            IN
          </text>
        </g>
        <g className="map-node">
          <circle cx="218" cy="112" r="22" />
          <text x="218" y="117">
            FW
          </text>
        </g>
        <g className="map-node node-accent">
          <circle cx="280" cy="60" r="24" />
          <text x="280" y="65">
            SEC
          </text>
        </g>
        <g className="map-node">
          <circle cx="280" cy="164" r="23" />
          <text x="280" y="169">
            OPS
          </text>
        </g>
        <g className="map-node">
          <circle cx="342" cy="112" r="22" />
          <text x="342" y="117">
            API
          </text>
        </g>
        <g className="map-node node-primary">
          <circle cx="478" cy="112" r="25" />
          <text x="478" y="117">
            SYS
          </text>
        </g>
      </svg>
    </div>
  )
}

export default App
