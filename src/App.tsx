import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Icon } from './components/Icons'
import { portfolio, type Project } from './data/portfolio'

type Theme = 'light' | 'dark'
type FormState = { kind: 'idle' | 'success' | 'error'; message: string }

function getInitialTheme(): Theme {
  try {
    return window.localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'
  } catch (error) {
    console.warn('Could not read the saved portfolio theme.', error)
    return 'light'
  }
}

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [formState, setFormState] = useState<FormState>({ kind: 'idle', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const pageRef = useRef<HTMLElement>(null)
  const projectDialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem('portfolio-theme', theme)
    } catch (error) {
      console.warn('Could not save the portfolio theme preference.', error)
    }
  }, [theme])

  useEffect(() => {
    const dialog = projectDialogRef.current
    if (!dialog) return
    if (activeProject && !dialog.open) dialog.showModal()
    if (!activeProject && dialog.open) dialog.close()
  }, [activeProject])

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  function handleNavClick() {
    setMenuOpen(false)
  }

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    setFormState({ kind: 'idle', message: '' })

    if (!portfolio.formEndpoint && !portfolio.email) {
      setFormState({
        kind: 'error',
        message: 'Add your email or a form endpoint in src/data/portfolio.ts to enable messages.',
      })
      return
    }

    if (!portfolio.formEndpoint && portfolio.email) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
      const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`)
      window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
      setFormState({
        kind: 'success',
        message: 'Your email app is opening with your message ready to send.',
      })
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch(portfolio.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })
      if (!response.ok) {
        throw new Error(`Contact form submission failed with status ${response.status}.`)
      }
      form.reset()
      setFormState({ kind: 'success', message: 'Thanks for reaching out. Your message was sent.' })
    } catch (error) {
      console.error('Contact form submission failed.', error)
      setFormState({
        kind: 'error',
        message: portfolio.email
          ? 'Your message could not be sent. Please try again or use the email link instead.'
          : 'Your message could not be sent. Please try again later.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label={`${portfolio.name}, home`}>
          <span className="wordmark-mark">{portfolio.initials}</span>
          <span className="wordmark-name">{portfolio.name}</span>
        </a>
        <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={handleNavClick}>
              {item.label}
            </a>
          ))}
          <a className="nav-availability" href="#contact" onClick={handleNavClick}>
            <span className="availability-dot" />
            Let’s talk
          </a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle icon-button"
            type="button"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            <Icon name={theme === 'light' ? 'moon' : 'sun'} />
          </button>
          <button
            className="menu-toggle icon-button"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>

      <main ref={pageRef} id="main-content">
        <section className="hero section-shell" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Hello, I’m {portfolio.name}</p>
            <h1 id="hero-title">
              Ideas become
              <br />
              <span className="serif-accent">software.</span>
            </h1>
            <div className="hero-intro">
              <span className="intro-rule" />
              <div>
                <h2>{portfolio.headline}</h2>
                <p>{portfolio.introduction}</p>
              </div>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View projects <Icon name="arrow" />
              </a>
              <a className="text-link" href="#contact">
                Contact me <Icon name="arrow-up-right" />
              </a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              {portfolio.socials.map((social) => (
                social.url
                  ? <a key={social.label} href={social.url} target="_blank" rel="noreferrer">{social.label} <Icon name="arrow-up-right" /></a>
                  : <span className="social-placeholder" key={social.label}>{social.label} · add URL</span>
              ))}
            </div>
            <div className="hero-meta">
              <span><span className="availability-dot" /> {portfolio.availability}</span>
              <span>{portfolio.location}</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <img src={portfolio.profileImage} alt={portfolio.profileImageAlt} />
              <div className="portrait-caption">
                <span>Replace with your profile photo.</span>
                <Icon name="spark" />
              </div>
            </div>
            <div className="floating-note">
              <span className="floating-note-number">01</span>
              <span>Your approach,<br />in a few words.</span>
            </div>
            <span className="visual-coordinate">YOUR CITY · TIME ZONE</span>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <span />
            Scroll to explore
          </a>
        </section>

        <section className="about section-shell section-pad" id="about" aria-labelledby="about-title">
          <div className="section-heading reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> A little introduction</p>
            <h2 id="about-title">Learning today.<br /><span className="serif-accent">Building for tomorrow.</span></h2>
          </div>
          <div className="about-content reveal">
            <div className="about-copy">
              {portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <a className="text-link" href="#experience">My academic journey <Icon name="arrow" /></a>
            </div>
            <div className="about-aside">
              <span className="aside-mark">“</span>
              <p>Curiosity today.<br />Progress over time.</p>
              <span className="aside-caption">A STUDENT’S PRACTICE</span>
            </div>
          </div>
          <div className="skills-grid reveal" aria-label="Skills">
            {portfolio.skills.map((group) => (
              <div className="skill-group" key={group.category}>
                <h3>{group.category}</h3>
                <ul>{group.items.map((skill, index) => <li key={`${skill}-${index}`}>{skill}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="work section-pad" id="work" aria-labelledby="work-title">
          <div className="section-shell">
            <div className="section-topline reveal">
              <div className="section-heading">
                <p className="eyebrow"><span className="eyebrow-line" /> Learning through practice</p>
                <h2 id="work-title">Academic <span className="serif-accent">projects.</span></h2>
              </div>
              <p className="section-summary">Project previews are illustrative placeholders. Verified summaries, individual contributions, and technology stacks can be added as details are confirmed.</p>
            </div>
            <div className="project-grid">
              {portfolio.projects.map((project) => (
                <article className="project-card reveal" key={project.number}>
                  <button
                    className="project-image-link"
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`View details for ${project.name}`}
                  >
                    <img className="project-image" src={project.image} alt={project.imageAlt} loading="lazy" />
                    <span className="project-number">{project.number}</span>
                    <span className="project-image-arrow"><Icon name="arrow-up-right" /></span>
                  </button>
                  <div className="project-info">
                    <div className="project-title-row">
                      <h3>{project.name}</h3>
                      <span>{project.category}</span>
                    </div>
                    <p>{project.description}</p>
                    <div className="project-footer">
                      <ul className="tag-list">
                        {project.technologies.map((technology, index) => <li key={`${technology}-${index}`}>{technology}</li>)}
                      </ul>
                      <div className="project-links">
                        <button className="project-details-button" type="button" onClick={() => setActiveProject(project)}>
                          Project details <Icon name="arrow-up-right" />
                        </button>
                        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <Icon name="arrow-up-right" /></a>}
                        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live <Icon name="arrow-up-right" /></a>}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="work-note reveal">Add screenshots, repository URLs, and demos when available. <a href="#contact">Contact me <Icon name="arrow-up-right" /></a></p>
          </div>
        </section>

        <section className="experience section-shell section-pad" id="experience" aria-labelledby="experience-title">
          <div className="section-topline reveal">
            <div className="section-heading">
              <p className="eyebrow"><span className="eyebrow-line" /> The path so far</p>
              <h2 id="experience-title">Experience &<br /><span className="serif-accent">education.</span></h2>
            </div>
            <p className="section-summary">Education details and any verified internship experience can be updated here without assuming dates or responsibilities.</p>
          </div>
          <div className="resume-grid reveal">
            <div className="resume-column">
              <h3 className="column-label">Experience</h3>
              <ol className="timeline">
                {portfolio.experience.map((item, index) => (
                  <li className="timeline-item" key={`${item.organization}-${item.period}`}>
                    <span className="timeline-marker">{String(index + 1).padStart(2, '0')}</span>
                    <div className="timeline-content">
                      <span className="timeline-period">{item.period}</span>
                      <h4>{item.role}</h4>
                      <p className="timeline-org">{item.organization}</p>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="resume-column">
              <h3 className="column-label">Education</h3>
              <ol className="timeline">
                {portfolio.education.map((item) => (
                  <li className="timeline-item" key={`${item.institution}-${item.period}`}>
                    <span className="timeline-marker"><Icon name="spark" /></span>
                    <div className="timeline-content">
                      <span className="timeline-period">{item.period}</span>
                      <h4>{item.qualification}</h4>
                      <p className="timeline-org">{item.institution}</p>
                      <p>{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="achievements reveal">
            <p className="column-label">Achievements & certifications</p>
            <div className="achievement-list">
              {portfolio.achievements.map((item, index) => (
                <div className="achievement" key={`${item.title}-${item.year}-${index}`}>
                  <span>{item.year}</span>
                  <div><h4>{item.title}</h4><p>{item.organization}</p></div>
                  <Icon name="spark" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
          <div className="section-shell contact-grid">
            <div className="contact-copy reveal">
              <p className="eyebrow"><span className="eyebrow-line" /> A good place to start</p>
              <h2 id="contact-title">Let’s start a<br /><span className="serif-accent">conversation.</span></h2>
              <p className="contact-intro">For project discussions, opportunities, or a friendly hello, use the form or find me on a configured social profile.</p>
              {portfolio.email && (
                <a className="contact-email" href={`mailto:${portfolio.email}`}>
                  {portfolio.email} <Icon name="arrow-up-right" />
                </a>
              )}
              <div className="social-links">
                {portfolio.socials.filter((social) => social.url).map((social) => (
                  <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                    {social.label} <Icon name="arrow-up-right" />
                  </a>
                ))}
                {!portfolio.socials.some((social) => social.url) && (
                  <p className="social-setup-note">Add GitHub and LinkedIn profile URLs in the portfolio data to show social links here.</p>
                )}
              </div>
            </div>
            <form className="contact-form reveal" onSubmit={handleContactSubmit}>
              <div className="form-row">
                <label>
                  <span>Your name</span>
                  <input autoComplete="name" name="name" placeholder="Jane Smith" required />
                </label>
                <label>
                  <span>Email address</span>
                  <input autoComplete="email" name="email" type="email" placeholder="jane@example.com" required />
                </label>
              </div>
              <label>
                <span>What’s on your mind?</span>
                <textarea name="message" placeholder="A little about what you have in mind..." rows={4} required />
              </label>
              <div className="form-submit-row">
                <button className="button button-light" type="submit" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send a message'} <Icon name="arrow" />
                </button>
                <p className="form-note">No spam, just a thoughtful reply.</p>
              </div>
              <p className={`form-status ${formState.kind}`} role="status" aria-live="polite">
                {formState.message}
              </p>
            </form>
          </div>
        </section>

        <dialog
          className="project-dialog"
          ref={projectDialogRef}
          aria-labelledby="project-dialog-title"
          onClose={() => setActiveProject(null)}
          onCancel={(event) => {
            event.preventDefault()
            setActiveProject(null)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setActiveProject(null)
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
        >
          {activeProject && (
            <div className="project-dialog-content">
              <button
                className="project-dialog-close icon-button"
                type="button"
                aria-label="Close project details"
                onClick={() => projectDialogRef.current?.close()}
              >
                <Icon name="close" />
              </button>
              <img className="project-dialog-image" src={activeProject.image} alt={activeProject.imageAlt} />
              <p className="eyebrow"><span className="eyebrow-line" /> {activeProject.category}</p>
              <h2 id="project-dialog-title">{activeProject.name}</h2>
              <p className="project-dialog-description">{activeProject.description}</p>
              <div className="project-detail-grid">
                <section>
                  <h3>Your contribution</h3>
                  <p>{activeProject.contribution}</p>
                </section>
                <section>
                  <h3>Outcome & learning</h3>
                  <p>{activeProject.outcome}</p>
                </section>
              </div>
              <div className="project-dialog-footer">
                <ul className="tag-list">
                  {activeProject.technologies.map((technology, index) => (
                    <li key={`${technology}-${index}`}>{technology}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {activeProject.githubUrl && <a href={activeProject.githubUrl} target="_blank" rel="noreferrer">GitHub <Icon name="arrow-up-right" /></a>}
                  {activeProject.liveUrl && <a href={activeProject.liveUrl} target="_blank" rel="noreferrer">Live demo <Icon name="arrow-up-right" /></a>}
                </div>
              </div>
            </div>
          )}
        </dialog>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#home" aria-label={`${portfolio.name}, back to top`}>
          <span className="wordmark-mark">{portfolio.initials}</span>
          <span className="wordmark-name">{portfolio.name}</span>
        </a>
        <p>Made with intention, and a little bit of heart.</p>
        <span>© {new Date().getFullYear()} {portfolio.name}</span>
        <a className="back-to-top" href="#home">Back to top <Icon name="arrow-up-right" /></a>
      </footer>
    </>
  )
}

export default App
