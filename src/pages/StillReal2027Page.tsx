import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Download, X, CheckCircle2 } from 'lucide-react'
import { useLang, homePath, hashPath } from '../i18n/LanguageContext'

const REPORT_PDF_PATH = '/Still Real 2027 — Abstrakti.pdf'
const REPORT_PDF_URL = encodeURI(REPORT_PDF_PATH)
const WEB3FORMS_ACCESS_KEY = 'dd872ed7-0fed-4ea6-89ae-8a3772dfb3bd'
const UNLOCK_STORAGE_KEY = 'abstrakti_still_real_2027_unlocked'

const sceneTrends = [
  {
    eyebrow: 'Intentional tech',
    title: 'Use runs ahead of trust',
    text: '58% of consumers in Finland have used an AI tool. Only 20% of Finns believe AI handles their personal data securely.',
  },
  {
    eyebrow: 'Value of imperfection',
    title: 'Polish is no longer proof',
    text: '7 in 10 say they can usually spot an AI ad because it feels like it’s missing its soul.',
  },
  {
    eyebrow: 'Perpetual engagement',
    title: 'More noise, less trust',
    text: 'Only 9% of Swedes trust ads on social media. Finnish tourism answers with one real experience, like Get a Nose Job.',
  },
  {
    eyebrow: 'Ancestral remix',
    title: 'Local roots travel',
    text: '87 of the 100 most-streamed tracks in Finland in 2024 were domestic, including the whole top 20.',
  },
]

const adoptionStats = [
  { value: '38%', text: 'Of Finnish enterprises with 10+ staff used AI in 2025, up 14 points in a year. Only Denmark is higher in the EU (Statistics Finland, Eurostat).' },
  { value: '70%', text: 'Of Finnish SMEs use AI regularly or occasionally, up 13 points in a year (Suomen Yrittäjät, 2026).' },
  { value: '51%', text: 'Of them use it for translations, the top use, ahead of ideation (44%) and communication (35%) (Suomen Yrittäjät).' },
  { value: '1 in 4', accent: true, text: 'Finnish SMEs using AI can’t name a benefit it has brought them (Suomen Yrittäjät).' },
]

const perceptionStats = [
  { value: '49%', accent: true, text: 'View businesses’ use of AI in ads negatively, against 19% positively. Under-30s are the most negative (Gallup, US, 2026).' },
  { value: '50%', text: 'Say they’d rather buy from brands that avoid generative AI in ads and content (Gartner, US).' },
  { value: '45%', text: 'Of Gen Z and Millennial consumers feel positive about AI ads, while 82% of ad executives believe they do (IAB, 2026).' },
  { value: '85%', text: 'Of Finns used AI in the past six months, the highest in the Nordics, yet only 9% have used AI that acts on its own, against 16% globally (EY, 2026).' },
]

const acceptanceBars = [
  { label: 'Brainstorming and early drafts, clearly disclosed', value: 75 },
  { label: 'Final ad text, images or video', value: 53 },
  { label: 'AI-generated or edited product images', value: 39 },
  { label: 'AI-created people or voices, even when disclosed', value: 38, accent: true },
]

const imageStats = [
  { value: '98%', text: 'Say authentic images and videos are pivotal for building trust (Getty Images VisualGPS).' },
  { value: '9 in 10', text: 'Want to know whether an image was created with AI (Getty Images).' },
  { value: '60%', accent: true, text: 'Of US online shoppers say they’d be less confident buying if product photos were AI-generated; 1 in 6 wouldn’t buy (Baymard, 2026).' },
  { value: '−62%', accent: true, text: 'Lower value given to art labelled AI-made than to art labelled human-made, in one experiment (Columbia Business School).' },
]

const backfireCases = [
  { title: 'The Salty Otter', text: 'A new local restaurant in Santa Cruz was slammed online for its AI-generated logo and replaced it with a plain text wordmark.' },
  { title: 'Brilleland, Norway', text: 'The optical chain faced backlash for using slightly distorted AI-generated human models in a campaign.' },
  { title: 'McDonald’s Netherlands', text: 'An all-AI Christmas ad went live on 6 December 2025 and was pulled three days later after being called creepy and soulless.' },
  { title: 'Valentino', text: 'The ad was labelled as AI, but viewers still found the surreal visuals cheap for a brand known for craftsmanship.' },
]

const smeRules = [
  { title: 'AI backstage, people up front', text: 'Use it for drafts, translations, ideas and admin. Keep the faces, voices and stories customers see real.' },
  { title: 'Never fake people or products', text: 'Trust drops most with AI-made people and product photos. Photograph the real thing.' },
  { title: 'Say it in one sentence', text: '“We use AI for drafts and translations. Every photo is real.” It also prepares you for EU disclosure rules.' },
  { title: 'Keep a human one step away', text: 'Customers are open to AI service if a real person is easy to reach. 87% call that option essential.' },
  { title: 'Measure the benefit', text: 'A quarter of Finnish SMEs can’t name one. Start with clear time-savers and check they work.' },
]

const humanMadeShows = [
  { title: 'Named makers', text: 'Real people, credited: the photographer, the chef, the founder, the craftsperson. Faces and names build trust.' },
  { title: 'Visible process', text: 'Behind-the-scenes, sketches, drafts and outtakes. Showing how the work is made is good content in itself.' },
  { title: 'Real places', text: 'Shot on location, here. Archipelago light, Lapland winters, the street outside the shop.' },
  { title: 'An honest AI policy', text: 'Say clearly where you use AI and where you don’t. In a high-trust market, people notice when a brand is open about it.' },
]

const nordicReading = [
  { title: 'Prove there’s a human', text: 'Show real people, real places and the process. Polished content with no visible maker now looks generated.' },
  { title: 'Fewer, more meaningful moments', text: 'More posts and activations don’t buy more attention. Choose the channels and moments that fit, and do them with intention.' },
  { title: 'Local, in your own words', text: 'Nordic roots and local language are strong when used from the inside. 80% prefer ads in their own language.' },
  { title: 'Trust is the product', text: 'Be clear about how you use AI, data and resources. In the Nordics, people expect it.' },
]

const references = [
  'Zorraquino, Consumer Trends 2027, via MarketingDirecto (2026) — marketingdirecto.com',
  'Alma Media, Trust is the new black in advertising (2026), on Schibsted’s Trust Report — almamedia.fi',
  'Traficom, AI is becoming more common in everyday life, but its outputs are not fully trusted (2026) — traficom.fi',
  'Finnish Government, Digital Security Barometer 2025 — valtioneuvosto.fi',
  'MarTech, Consumers want AI ads with a human touch (2026), on Canva’s State of marketing and AI 2026 — martech.org',
  'IFPI Finland, Suomen äänitemarkkinat 2024 — ifpi.fi',
  'WERSM, Finland is hiring someone to smell its islands (2026) — wersm.com',
  'Visit Finland, Have Some Finnish: Finnish Dinner Date — visitfinland.com',
  'IBTimes UK, Finland offers singles an all-expenses-paid trip (2026) — ibtimes.co.uk',
  'Statistics Finland, Of enterprises 38 per cent used AI technologies in 2025 — stat.fi',
  'Eurostat, 20% of EU enterprises use AI technologies (2025) — ec.europa.eu',
  'Eurostat, Use of artificial intelligence in enterprises — ec.europa.eu',
  'Suomen Yrittäjät, Yrittäjägallup: Neljäsosa yrityksistä ei osaa nimetä tekoälystä saamiaan hyötyjä (2026) — yrittajat.fi',
  'Gartner, 50% of consumers prefer brands that avoid GenAI in consumer-facing content (2026) — gartner.com',
  'IAB, The AI ad gap widens (2026) — iab.com',
  'EY Finland, Suomalaiset käyttävät tekoälyä aktiivisesti, mutta eivät luota siihen (2026) — ey.com',
  'Gallup, Americans aren’t sold on businesses using AI in advertising (2026) — news.gallup.com',
  'YouGov, AI-generated advertising: how do consumers around the world feel? — business.yougov.com',
  'YouGov, When should businesses disclose AI use for brand advertising? — yougov.com',
  'Getty Images, Nearly 90% of consumers want transparency on AI images — investors.gettyimages.com',
  'PetaPixel, AI-generated product photos are putting off online shoppers (2026), on Baymard’s study — petapixel.com',
  'Pavão, arXiv, We are not able to identify AI-generated images (2025) — arxiv.org',
  'Columbia Business School, Human vs. AI art (research brief) — business.columbia.edu',
  'BI Norwegian Business School, Photorealistic AI images in advertising (2026) — bi.no',
  'Creative Bloq, Restaurant forced to change its AI logo after scathing backlash — creativebloq.com',
  'eWeek, McDonald’s pulls ‘creepy’ AI Christmas ad after backlash (2025) — eweek.com',
  'McGraw Hill, “AI slop” backfires in ads (2026) — mheducation.com',
  'Deseret News, McDonald’s faced backlash for AI advert (2025) — deseret.com',
  'Gartner, 87% of customers say companies using GenAI for service must offer a human agent (2026) — gartner.com',
  'Goodwin, EU AI Act transparency obligations now in force (2026) — goodwinlaw.com',
  'Usercentrics, EU AI Act: what Article 50 requires — usercentrics.com',
  'NewsBytes, ‘Proudly human’: new labels emerge as backlash against AI grows (2026) — newsbytesapp.com',
  'Creative Salon, Dentsu CMO Report 2026, citing Dentsu’s 2026 Trends Report — creative.salon',
  'LBB, The Human Made Mark: advertising’s ‘Fair Trade label’ for craft (2026) — lbbonline.com',
]

type GateStatus = 'idle' | 'submitting' | 'success' | 'error'

// Small helper: staggers the scroll-triggered reveal of sibling cards within the same grid.
const delayStyle = (index: number, step = 90) => ({ transitionDelay: `${index * step}ms` })

// Staggers the hero's on-load entrance animation (uses animation-delay, not transition-delay).
const fadeInStyle = (index: number, step = 80) => ({ animationDelay: `${index * step}ms` })

const StillReal2027Page = () => {
  const lang = useLang()
  const [isGateOpen, setIsGateOpen] = useState(false)
  const [gateStatus, setGateStatus] = useState<GateStatus>('idle')
  const [gateError, setGateError] = useState('')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const botcheckRef = useRef<HTMLInputElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Generic scroll-reveal: any element marked .report-reveal fades/slides in once
  // it enters the viewport, then is left alone.
  useEffect(() => {
    const root = pageRef.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('.report-reveal'))
    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const triggerDownload = () => {
    const link = document.createElement('a')
    link.href = REPORT_PDF_URL
    link.download = 'Still Real 2027 - Abstrakti.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDownloadClick = () => {
    const alreadyUnlocked = typeof window !== 'undefined' && window.localStorage.getItem(UNLOCK_STORAGE_KEY) === 'true'
    if (alreadyUnlocked) {
      triggerDownload()
      return
    }
    setGateStatus('idle')
    setGateError('')
    setIsGateOpen(true)
  }

  const closeGate = () => {
    setIsGateOpen(false)
  }

  const handleGateSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (botcheckRef.current?.checked) {
      setGateStatus('success')
      return
    }

    setGateStatus('submitting')
    setGateError('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Still Real 2027 report download — ${email}`,
          from_name: name || email,
          name,
          email,
          company,
          source: 'Still Real 2027 report page',
        }),
      })

      const result = await response.json()

      if (result.success) {
        window.localStorage.setItem(UNLOCK_STORAGE_KEY, 'true')
        setGateStatus('success')
        triggerDownload()
      } else {
        throw new Error(result.message || 'Something went wrong. Please try again or email us directly.')
      }
    } catch (err) {
      setGateStatus('error')
      setGateError(err instanceof Error ? err.message : 'Something went wrong. Please try again or email us directly.')
    }
  }

  const metaTitle = 'Still Real 2027 — AI, Trust and Human-Made Brands | Abstrakti'
  const metaDescription = 'A free report on AI adoption, consumer trust and human-made brands in Finland and the Nordics, from creative studio Abstrakti.'
  const canonicalUrl = `${lang === 'fi' ? 'https://abstrakti.eu/fi' : 'https://abstrakti.eu'}/reports/still-real-2027`

  return (
    <div className="report-page" ref={pageRef}>
      <Helmet>
        <html lang={lang} />
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href="https://abstrakti.eu/reports/still-real-2027" />
        <link rel="alternate" hrefLang="fi" href="https://abstrakti.eu/fi/reports/still-real-2027" />
        <link rel="alternate" hrefLang="x-default" href="https://abstrakti.eu/reports/still-real-2027" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content="https://abstrakti.eu/logoabstrakti.svg" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="article" />
      </Helmet>

      {/* Hero — white background, black text, entrance animation on load */}
      <section className="report-hero">
        <div className="report-container">
          <Link to={homePath(lang)} className="report-hero-back report-fade-up" style={fadeInStyle(0)}>
            ← Abstrakti
          </Link>
          <p className="report-eyebrow report-fade-up" style={fadeInStyle(1)}>Report · Finland &amp; Nordics · December 2026</p>
          <h1 className="report-hero-title report-fade-up" style={fadeInStyle(2)}>Still Real<br />2027</h1>
          <p className="report-hero-subtitle report-fade-up" style={fadeInStyle(3)}>AI, trust and human-made brands in Finland and the Nordics</p>
          <div className="report-hero-actions report-fade-up" style={fadeInStyle(4)}>
            <button type="button" className="report-cta-btn on-light" onClick={handleDownloadClick}>
              <Download size={16} />
              Download the full report
            </button>
            <span className="report-hero-note">Free PDF · 18 pages · email required</span>
          </div>
        </div>
      </section>

      {/* Big idea */}
      <section className="report-section">
        <div className="report-container report-container-narrow">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">The big idea</p>
            <h2 className="report-h2">When anything can be generated, what is still real?</h2>
            <p className="report-lead">
              Businesses are adopting AI fast. People are wary of brands that use it to replace people. In high-trust
              Finland, being visibly real is an edge.
            </p>
          </div>
        </div>
      </section>

      {/* How this report is built */}
      <section className="report-section alt">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">How this report is built</p>
            <h2 className="report-h2">The scene, the evidence and our forecast</h2>
          </div>

          <div className="report-grid-3 report-numbered">
            <div className="report-card report-reveal" style={delayStyle(0)}>
              <div className="report-num">01</div>
              <h3 className="report-card-title">The scene</h3>
              <p className="report-card-text">
                Four trends that frame everything after: use running ahead of trust, the end of polish as proof, more
                noise with less trust, and local roots.
              </p>
            </div>
            <div className="report-card report-reveal" style={delayStyle(1)}>
              <div className="report-num">02</div>
              <h3 className="report-card-title">AI in marketing</h3>
              <p className="report-card-text">
                Adoption, perception, where people draw the line, images and design, when AI visuals backfire, and
                five rules for SMEs.
              </p>
            </div>
            <div className="report-card report-reveal" style={delayStyle(2)}>
              <div className="report-num">03</div>
              <h3 className="report-card-title">Human-made brands</h3>
              <p className="report-card-text">
                Our forecast, what a human-made brand shows, and what it means for Nordic brands.
              </p>
            </div>
          </div>

          <p className="report-footnote">
            A note on our position: Abstrakti makes human-made work. We’ve included the evidence that cuts the
            other way, and every figure is sourced.
          </p>
        </div>
      </section>

      {/* Part 01: The scene */}
      <section className="report-section">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">Part 01 · The scene</p>
            <h2 className="report-h2">Four trends that set the scene</h2>
          </div>

          <div className="report-grid-4">
            {sceneTrends.map((trend, index) => (
              <div className="report-card report-reveal" style={delayStyle(index)} key={trend.title}>
                <p className="report-card-eyebrow">{trend.eyebrow}</p>
                <h3 className="report-card-title">{trend.title}</h3>
                <p className="report-card-text">{trend.text}</p>
              </div>
            ))}
          </div>

          <p className="report-footnote">
            Trend names from Zorraquino’s Consumer Trends 2027 report. Finnish and Nordic figures, and the reading,
            by Abstrakti.
          </p>
        </div>
      </section>

      {/* Part 02 divider */}
      <section className="report-section dark">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">Part 02</p>
            <h2 className="report-h2">AI in marketing</h2>
            <p className="report-lead">
              Businesses are adopting AI fast. Consumers are cautious. What people accept, what they reject, and what
              it means for small and medium businesses.
            </p>
          </div>
          <ol className="report-mini-toc report-reveal">
            <li>Adoption</li>
            <li>Perception</li>
            <li>Where people draw the line</li>
            <li>Images and design</li>
            <li>When AI visuals backfire</li>
            <li>Five rules for SMEs</li>
          </ol>
        </div>
      </section>

      {/* Adoption */}
      <section className="report-section">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">AI in marketing · Adoption</p>
            <h2 className="report-h2">Businesses are adopting AI fast</h2>
            <p className="report-lead">Finland is one of Europe’s fastest adopters, and small businesses are catching up.</p>
          </div>

          <div className="report-grid-4 report-stats">
            {adoptionStats.map((stat, index) => (
              <div className="report-card report-reveal" style={delayStyle(index)} key={stat.value}>
                <div className={`report-stat${stat.accent ? ' accent' : ''}`}>{stat.value}</div>
                <p className="report-card-text">{stat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perception */}
      <section className="report-section alt">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">AI in marketing · Perception</p>
            <h2 className="report-h2">Consumers are not convinced</h2>
            <p className="report-lead">People use AI themselves, but judge brands that use it to replace people.</p>
          </div>

          <div className="report-grid-4 report-stats">
            {perceptionStats.map((stat, index) => (
              <div className="report-card report-reveal" style={delayStyle(index)} key={stat.value}>
                <div className={`report-stat${stat.accent ? ' accent' : ''}`}>{stat.value}</div>
                <p className="report-card-text">{stat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where people draw the line */}
      <section className="report-section">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">AI in marketing · Acceptance</p>
            <h2 className="report-h2">Where people draw the line</h2>
            <p className="report-lead">Share of people who find each use acceptable, or are comfortable with it.</p>
          </div>

          <div className="report-bars report-reveal">
            {acceptanceBars.map((bar, index) => (
              <div className="report-bar-row" key={bar.label}>
                <p className="report-bar-label">{bar.label}</p>
                <div className="report-bar-track">
                  <div
                    className={`report-bar-fill${bar.accent ? ' accent' : ''}`}
                    style={{ width: `${bar.value}%`, transitionDelay: `${index * 120}ms` }}
                  />
                </div>
                <div className={`report-bar-value${bar.accent ? ' accent' : ''}`}>{bar.value}%</div>
              </div>
            ))}
          </div>

          <p className="report-footnote">
            Acceptance drops as AI replaces real people and real products. Sources: Gallup and Bentley University (US,
            2026); YouGov (17 markets incl. Sweden and Denmark).
          </p>
        </div>
      </section>

      {/* Images and design */}
      <section className="report-section alt">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">AI in marketing · Images and design</p>
            <h2 className="report-h2">People can’t spot AI images, but they still care</h2>
            <p className="report-lead">
              In one web test with hard-to-spot AI portraits, people scored 54%, close to a coin toss. Once they know
              an image is AI, it’s worth less to them.
            </p>
          </div>

          <div className="report-grid-4 report-stats">
            {imageStats.map((stat, index) => (
              <div className="report-card report-reveal" style={delayStyle(index)} key={stat.value}>
                <div className={`report-stat${stat.accent ? ' accent' : ''}`}>{stat.value}</div>
                <p className="report-card-text">{stat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When AI visuals backfire */}
      <section className="report-section">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">AI in marketing · Cases</p>
            <h2 className="report-h2">When AI visuals backfire</h2>
          </div>

          <div className="report-grid-4 report-numbered">
            {backfireCases.map((item, index) => (
              <div className="report-card report-reveal" style={delayStyle(index)} key={item.title}>
                <div className="report-num">{String(index + 1).padStart(2, '0')}</div>
                <h3 className="report-card-title">{item.title}</h3>
                <p className="report-card-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five rules for SMEs */}
      <section className="report-section alt">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">AI in marketing · For SMEs</p>
            <h2 className="report-h2">Five rules for small and medium businesses</h2>
          </div>

          <div className="report-grid-5 report-numbered">
            {smeRules.map((rule, index) => (
              <div className="report-card report-reveal" style={delayStyle(index)} key={rule.title}>
                <div className="report-num small">{String(index + 1).padStart(2, '0')}</div>
                <h3 className="report-card-title">{rule.title}</h3>
                <p className="report-card-text">{rule.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 03 divider */}
      <section className="report-section dark">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">Part 03 · Abstrakti forecast</p>
            <h2 className="report-h2">Human-made brands</h2>
            <p className="report-lead">
              As generated content becomes the default, visible proof of real people becomes a brand asset.
            </p>
          </div>
          <ol className="report-mini-toc report-reveal">
            <li>The forecast</li>
            <li>What a human-made brand shows</li>
            <li>What it means for Nordic brands</li>
          </ol>
        </div>
      </section>

      {/* Forecast stats */}
      <section className="report-section dark">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">Abstrakti forecast · 2027 and beyond</p>
            <h2 className="report-h2">Human-made brands become a brand asset</h2>
            <p className="report-lead">
              As AI content becomes the default, proof of human craft turns into a brand asset: named, shown and even
              certified.
            </p>
          </div>

          <div className="report-tag-row report-reveal">
            <span>Seen in:</span>
            <span className="report-tag">Human Made Mark</span>
            <span className="report-tag">Not By AI</span>
            <span className="report-tag">Polaroid</span>
            <span className="report-tag">Spotify ‘verified human’</span>
          </div>

          <div className="report-grid-2 report-stats">
            <div className="report-card report-reveal" style={delayStyle(0)}>
              <div className="report-stat accent">64%</div>
              <p className="report-card-text">
                Agree they value handmade products and handwritten messages more than ever (Dentsu, 2026).
              </p>
            </div>
            <div className="report-card report-reveal" style={delayStyle(1)}>
              <div className="report-stat">74%</div>
              <p className="report-card-text">
                Are more likely to buy from an ad they believe was made entirely by people (Canva, 2026).
              </p>
            </div>
          </div>

          <div className="report-grid-3">
            <p className="report-card-text report-reveal" style={delayStyle(0)}>
              ‘Human-made’ becomes the new ‘organic’: a promise people look for and pay for.
            </p>
            <p className="report-card-text report-reveal" style={delayStyle(1)}>
              Self-declared badges won’t be enough. Proof comes from the process, the people and the places.
            </p>
            <p className="report-card-text report-reveal" style={delayStyle(2)}>
              The Nordics are well placed: high trust and a strong craft heritage make the promise credible.
            </p>
          </div>
        </div>
      </section>

      {/* What a human-made brand shows */}
      <section className="report-section">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">Abstrakti forecast · Human-made brands</p>
            <h2 className="report-h2">What a human-made brand shows</h2>
          </div>

          <div className="report-grid-4 report-numbered">
            {humanMadeShows.map((item, index) => (
              <div className="report-card report-reveal" style={delayStyle(index)} key={item.title}>
                <div className="report-num">{String(index + 1).padStart(2, '0')}</div>
                <h3 className="report-card-title">{item.title}</h3>
                <p className="report-card-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What it means for Nordic brands */}
      <section className="report-section alt">
        <div className="report-container">
          <div className="report-head report-reveal">
            <p className="report-eyebrow">Abstrakti’s reading</p>
            <h2 className="report-h2">What this means for Nordic brands in 2027</h2>
          </div>

          <div className="report-grid-4 report-numbered">
            {nordicReading.map((item, index) => (
              <div className="report-card report-reveal" style={delayStyle(index)} key={item.title}>
                <div className="report-num">{String(index + 1).padStart(2, '0')}</div>
                <h3 className="report-card-title">{item.title}</h3>
                <p className="report-card-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="report-section dark report-closing">
        <div className="report-container report-container-narrow report-reveal">
          <img src="/logoabstrakti.svg" alt="Abstrakti" className="report-closing-logo" />
          <h2 className="report-h2 center">Real stories, made with intention.</h2>
          <p className="report-lead center">
            Branding · Graphic Design · Photography · Video Production · AI Consultancy
          </p>
          <div className="report-hero-actions center">
            <button type="button" className="report-cta-btn on-dark" onClick={handleDownloadClick}>
              <Download size={16} />
              Download the full report
            </button>
            <Link to={hashPath(lang, 'contact')} className="report-text-link">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* References */}
      <section className="report-section">
        <div className="report-container report-container-narrow">
          <details className="report-references">
            <summary>Every figure is sourced — show all references</summary>
            <ol className="report-reference-list">
              {references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ol>
          </details>
        </div>
      </section>

      {isGateOpen && (
        <div className="report-modal-overlay" onClick={closeGate}>
          <div className="report-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="report-modal-close" onClick={closeGate} aria-label="Close">
              <X size={18} />
            </button>

            {gateStatus === 'success' ? (
              <div className="form-success">
                <CheckCircle2 size={28} style={{ marginBottom: 12 }} />
                <h3>Your download is starting</h3>
                <p>We’ve sent you the PDF. If it didn’t start automatically, use the link below.</p>
                <a className="report-text-link" href={REPORT_PDF_URL} download>
                  Download Still Real 2027 (PDF)
                </a>
              </div>
            ) : (
              <>
                <h3 className="report-modal-title">Get the full report</h3>
                <p className="report-modal-subtitle">
                  Enter your email and we’ll send you straight to the 18-page PDF. No spam, just the report.
                </p>
                <form onSubmit={handleGateSubmit}>
                  <div className="form-group">
                    <label htmlFor="report-name">Name <span className="optional-tag">(optional)</span></label>
                    <input
                      id="report-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="report-email">Email</label>
                    <input
                      id="report-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="report-company">Company <span className="optional-tag">(optional)</span></label>
                    <input
                      id="report-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company"
                    />
                  </div>

                  <input
                    type="checkbox"
                    name="botcheck"
                    ref={botcheckRef}
                    className="botcheck-field"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {gateStatus === 'error' && <p className="form-error">{gateError}</p>}

                  <button type="submit" className="submit-btn" disabled={gateStatus === 'submitting'}>
                    {gateStatus === 'submitting' ? 'Sending…' : 'Get the PDF'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default StillReal2027Page
