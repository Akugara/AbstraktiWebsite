import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Instagram } from 'lucide-react'
import { portfolioItems, tagLabel } from '../data/portfolioData'
import { useLang, portfolioPath, pricingPath, reportPath } from '../i18n/LanguageContext'
import { siteContent } from '../i18n/siteContent'

const formatPrice = (n: number, lang: 'en' | 'fi') =>
  lang === 'fi' ? `${n.toLocaleString('fi-FI')} €` : `€${n.toLocaleString('en-US')}`

const perMonthSuffix = (lang: 'en' | 'fi') => (lang === 'fi' ? '/kk' : '/mo')

const HomePage = () => {
  const location = useLocation()
  const lang = useLang()
  const c = siteContent[lang].home
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [videoEnded, setVideoEnded] = useState(false)
  const heroVideoRef = useRef<HTMLVideoElement>(null)

  // Social media's lowest monthly entry point, for the homepage teaser card.
  const socialStarterFrom = 390

  const WEB3FORMS_ACCESS_KEY = 'dd872ed7-0fed-4ea6-89ae-8a3772dfb3bd'

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    message: '',
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formError, setFormError] = useState('')
  const botcheckRef = useRef<HTMLInputElement>(null)

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Honeypot: real visitors never check/fill this hidden field, bots often do.
    if (botcheckRef.current?.checked) {
      setFormStatus('success')
      return
    }

    setFormStatus('submitting')
    setFormError('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New project inquiry from ${formData.firstName} ${formData.lastName}`.trim(),
          from_name: `${formData.firstName} ${formData.lastName}`.trim(),
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          project_type: formData.projectType,
          budget: formData.budget,
          message: formData.message,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setFormStatus('success')
      } else {
        throw new Error(result.message || 'Something went wrong. Please try again or email us directly.')
      }
    } catch (err) {
      setFormStatus('error')
      setFormError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again or email us directly.'
      )
    }
  }

  const handleVideoEnd = () => setVideoEnded(true)

  const handleReplay = () => {
    setVideoEnded(false)
    if (heroVideoRef.current) {
      heroVideoRef.current.currentTime = 0
      heroVideoRef.current.play()
    }
  }

  // If autoplay is blocked or the video stalls, fall back to the static
  // (dark-on-light) hero state instead of leaving white text on a white background.
  useEffect(() => {
    const timer = setTimeout(() => {
      const video = heroVideoRef.current
      if (video && video.paused && video.currentTime === 0) {
        setVideoEnded(true)
      }
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  // Deep-links into a section (e.g. arriving at "/#services" from another page)
  // need to scroll there once the page has rendered.
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
    return () => clearTimeout(timer)
  }, [location.hash])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const servicesSection = document.getElementById('services')
    const aboutSection = document.getElementById('about')
    const teamSection = document.getElementById('team')
    const contactSection = document.getElementById('contact')

    if (servicesSection) observer.observe(servicesSection)
    if (aboutSection) observer.observe(aboutSection)
    if (teamSection) observer.observe(teamSection)
    if (contactSection) observer.observe(contactSection)

    return () => {
      if (servicesSection) observer.unobserve(servicesSection)
      if (aboutSection) observer.unobserve(aboutSection)
      if (teamSection) observer.unobserve(teamSection)
      if (contactSection) observer.unobserve(contactSection)
    }
  }, [])

  const filteredItems = activeFilter === 'ALL'
    ? portfolioItems
    : portfolioItems.filter(item =>
        item.tags.some(tag => tag.toUpperCase() === activeFilter)
      )

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const canonicalUrl = lang === 'fi' ? 'https://abstrakti.eu/fi' : 'https://abstrakti.eu/'

  return (
    <div>
      <Helmet>
        <html lang={lang} />
        <title>{c.meta.title}</title>
        <meta name="description" content={c.meta.description} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href="https://abstrakti.eu/" />
        <link rel="alternate" hrefLang="fi" href="https://abstrakti.eu/fi" />
        <link rel="alternate" hrefLang="x-default" href="https://abstrakti.eu/" />
        <meta property="og:title" content={c.meta.ogTitle} />
        <meta property="og:description" content={c.meta.ogDescription} />
        <meta property="og:url" content={canonicalUrl} />
      </Helmet>

      {/* Hero Section */}
      <section className="hero">
        <video
          ref={heroVideoRef}
          className={`hero-video-bg${videoEnded ? ' faded' : ''}`}
          src="/video/HEROFINAL.mp4"
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnd}
          onError={handleVideoEnd}
        />
        <div className={`hero-text${videoEnded ? ' video-ended' : ''}`}>
          <h1>
            {c.hero.titleLine1}
            <br />
            {c.hero.titleLine2}
          </h1>
          <p className="subtitle">{c.hero.subtitle}</p>
          <div className="hero-cta-group">
            <a href="#portfolio" className="cta" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio') }}>{c.hero.cta}</a>
            <button className="replay-btn" onClick={handleReplay}>{c.hero.replay}</button>
          </div>
        </div>
      </section>

      {/* Report Promo */}
      <section className="report-promo">
        <div className="container">
          <Link to={reportPath(lang)} className="report-promo-inner">
            <div className="report-promo-text">
              <span className="report-promo-tag">{c.reportPromo.tag}</span>
              <h3>{c.reportPromo.title}</h3>
              <p>{c.reportPromo.subtitle}</p>
            </div>
            <span className="report-promo-cta">{c.reportPromo.cta} →</span>
          </Link>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio">
        <div className="container">
          <h2>{c.portfolio.heading}</h2>

          <div className="filter-tabs">
            <button
              className={`filter-tab ${activeFilter === 'ALL' ? 'active' : ''}`}
              onClick={() => setActiveFilter('ALL')}
            >
              {c.portfolio.filterAll}
            </button>
            <button
              className={`filter-tab ${activeFilter === 'GRAPHIC DESIGN' ? 'active' : ''}`}
              onClick={() => setActiveFilter('GRAPHIC DESIGN')}
            >
              {c.portfolio.filterDesign}
            </button>
            <button
              className={`filter-tab ${activeFilter === 'PHOTOGRAPHY' ? 'active' : ''}`}
              onClick={() => setActiveFilter('PHOTOGRAPHY')}
            >
              {c.portfolio.filterPhoto}
            </button>
            <button
              className={`filter-tab ${activeFilter === 'VIDEO' ? 'active' : ''}`}
              onClick={() => setActiveFilter('VIDEO')}
            >
              {c.portfolio.filterVideo}
            </button>
          </div>

          <div className="portfolio-grid">
            {filteredItems.map((item, index) => (
              <Link key={item.id} to={portfolioPath(lang, item.slug)} className="portfolio-item">
                <div className="portfolio-item-image">
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    loading={index < 3 ? "eager" : "lazy"}
                  />
                  <div className="portfolio-item-overlay">
                    <span className="portfolio-item-title-overlay">{item.title[lang]}</span>
                  </div>
                </div>
                <div className="portfolio-item-info">
                  <h3>{item.title[lang]}</h3>
                  <p className="category">{item.tags.map(tag => tagLabel(tag, lang)).join(' · ')}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>{c.services.heading}</h2>
          <p className="services-intro">
            {c.services.introLine1}
            <br />
            {c.services.introLine2}
            <br />
            <span style={{ fontSize: '0.9em', opacity: 0.8 }}>{c.services.introAlv}</span>
          </p>

          <div className="tier-summary-grid">
            <div className="tier-summary-card">
              <h3>{c.services.togglePhotoVideo}</h3>
              <div className="package-price">{c.services.startingAt} {c.services.photography.price}</div>
              <p className="tier-summary-description">{c.services.photography.description}</p>
            </div>

            <div className="tier-summary-card">
              <h3>{c.services.toggleDesign}</h3>
              <div className="package-price">{c.services.startingAt} {c.services.essentials.price}</div>
              <p className="tier-summary-description">{c.services.essentials.description}</p>
            </div>

            <div className="tier-summary-card">
              <h3>{c.services.toggleWebDesign}</h3>
              <div className="package-price">{c.services.startingAt} {c.services.landingPage.price}</div>
              <p className="tier-summary-description">{c.services.landingPage.description}</p>
            </div>

            <div className="tier-summary-card">
              <h3>{c.services.toggleSocial}</h3>
              <div className="package-price">
                {c.services.startingAt} {formatPrice(socialStarterFrom, lang)}<span className="price-period">{perMonthSuffix(lang)}</span>
              </div>
              <p className="tier-summary-description">{c.services.social.starterDescription}</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <Link to={pricingPath(lang)} className="tier-cta">{c.services.viewPricingCta}</Link>
          </div>

          <div className="services-note">
            <p>
              <strong>{c.services.eventsNote}</strong>
              <br />
              {c.services.referenceNote}
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>{c.about.heading}</h2>
              <p>
                {c.about.p1}
              </p>
              <p>
                {c.about.p2}
              </p>
              <p>
                {c.about.p3}
              </p>
            </div>

            <div>
              <div className="about-services">
                <h3>{c.about.servicesHeading}</h3>
                <ul>
                  {c.about.servicesList.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="team">
        <div className="container">
          <h2>{c.team.heading}</h2>
          <p className="team-intro">
            {c.team.intro}
          </p>

          <div className="team-grid">
            <div className="team-member">
              <div className="team-photo">
                <img src="/abstraktipeople/Agustin.jpg" alt="Agustin, Founder at Abstrakti" loading="lazy" />
              </div>
              <h3 className="team-name">Agustin</h3>
              <p className="team-role">{c.team.agustinRole}</p>
            </div>

            <div className="team-member">
              <div className="team-photo">
                <img src="/abstraktipeople/Frank.jpg" alt="Frank, Videographer and Content Creator at Abstrakti" loading="lazy" />
              </div>
              <h3 className="team-name">Frank</h3>
              <p className="team-role">{c.team.frankRole}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>{c.contact.heading}</h2>
          <p className="contact-intro">
            {c.contact.intro}
          </p>

          <div className="contact-grid">
            <div className="contact-details">
              <h3>{c.contact.detailsHeading}</h3>
              <p>
                {c.contact.detailsText}
              </p>

              <ul className="contact-trust-list">
                {c.contact.trustList.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <div className="contact-details-info">
                <div className="contact-info-item">
                  <h4>{c.contact.emailLabel}</h4>
                  <a href="mailto:agustin.garagorry@abstrakti.eu" className="email-bold">agustin.garagorry@abstrakti.eu</a>
                </div>

                <div className="contact-info-item">
                  <h4>{c.contact.phoneLabel}</h4>
                  <a href="tel:+358458753911">+358 45 875 3911</a>
                </div>

                <div className="contact-info-item">
                  <h4>{c.contact.locationLabel}</h4>
                  <p>Turku, Finland</p>
                  <p className="location-note">{c.contact.locationNote}</p>
                </div>

                <div className="contact-info-item">
                  <h4>{c.contact.followLabel}</h4>
                  <div className="social-links">
                    <a href="https://www.instagram.com/abstrakti.eu/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <Instagram size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form">
              {formStatus === 'success' ? (
                <div className="form-success">
                  <h3>{c.contact.successHeading}</h3>
                  <p>
                    {c.contact.successText}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} noValidate>
                  {/* Honeypot field for spam bots — hidden from real visitors */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    ref={botcheckRef}
                    className="botcheck-field"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">{c.contact.form.firstName}</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        placeholder={c.contact.form.firstName}
                        value={formData.firstName}
                        onChange={handleFormChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">{c.contact.form.lastName}</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        placeholder={c.contact.form.lastName}
                        value={formData.lastName}
                        onChange={handleFormChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">{c.contact.form.email}</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleFormChange}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">{c.contact.form.phone} <span className="optional-tag">{c.contact.form.optional}</span></label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="+358 ..."
                        value={formData.phone}
                        onChange={handleFormChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="company">{c.contact.form.company} <span className="optional-tag">{c.contact.form.optional}</span></label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        placeholder={c.contact.form.companyPlaceholder}
                        value={formData.company}
                        onChange={handleFormChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="projectType">{c.contact.form.projectType}</label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleFormChange}
                        required
                      >
                        <option value="" disabled>{c.contact.form.selectService}</option>
                        <option value="Photography">{c.contact.form.serviceOptions.photography}</option>
                        <option value="Video Production">{c.contact.form.serviceOptions.video}</option>
                        <option value="Photography & Video Bundle">{c.contact.form.serviceOptions.bundle}</option>
                        <option value="Graphic Design & Brand Identity">{c.contact.form.serviceOptions.design}</option>
                        <option value="Web Design">{c.contact.form.serviceOptions.web}</option>
                        <option value="Social Media Marketing">{c.contact.form.serviceOptions.social}</option>
                        <option value="Full Studio Package">{c.contact.form.serviceOptions.fullStudio}</option>
                        <option value="Event Coverage">{c.contact.form.serviceOptions.event}</option>
                        <option value="Not sure yet">{c.contact.form.serviceOptions.notSure}</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="budget">{c.contact.form.budget}</label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleFormChange}
                        required
                      >
                        <option value="" disabled>{c.contact.form.selectBudget}</option>
                        <option value="Under €750">{c.contact.form.budgetOptions.under750}</option>
                        <option value="€750 – €1,500">{c.contact.form.budgetOptions.r750to1500}</option>
                        <option value="€1,500 – €3,000">{c.contact.form.budgetOptions.r1500to3000}</option>
                        <option value="€3,000 – €5,000">{c.contact.form.budgetOptions.r3000to5000}</option>
                        <option value="€5,000+">{c.contact.form.budgetOptions.over5000}</option>
                        <option value="Not sure yet">{c.contact.form.budgetOptions.notSure}</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">{c.contact.form.message}</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder={c.contact.form.messagePlaceholder}
                      value={formData.message}
                      onChange={handleFormChange}
                      required
                    />
                  </div>

                  <p className="form-note">
                    {c.contact.form.note}
                  </p>

                  {formStatus === 'error' && (
                    <p className="form-error">
                      {formError} {c.contact.form.emailDirectly}{' '}
                      <a href="mailto:agustin.garagorry@abstrakti.eu">agustin.garagorry@abstrakti.eu</a>.
                    </p>
                  )}

                  <button type="submit" className="submit-btn" disabled={formStatus === 'submitting'}>
                    {formStatus === 'submitting' ? c.contact.form.sending : c.contact.form.submit}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="service-tags">
            <h4>{c.contact.tagsHeading}</h4>
            <ul className="tag-list">
              {c.contact.tags.map((tag, index) => (
                <li key={index}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
