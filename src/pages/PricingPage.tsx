import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLang, homePath, hashPath, servicePath } from '../i18n/LanguageContext'
import { siteContent } from '../i18n/siteContent'

const formatPrice = (n: number, lang: 'en' | 'fi') =>
  lang === 'fi' ? `${n.toLocaleString('fi-FI')} €` : `€${n.toLocaleString('en-US')}`

const perMonthSuffix = (lang: 'en' | 'fi') => (lang === 'fi' ? '/kk' : '/mo')

const PricingPage = () => {
  const lang = useLang()
  const c = siteContent[lang].home
  const pricingMeta = siteContent[lang].pricing.meta
  const [serviceType, setServiceType] = useState('photo-video')
  const [socialPeriod, setSocialPeriod] = useState<'3' | '6' | '12'>('3')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const socialPricing: Record<string, Record<'3' | '6' | '12', number>> = {
    starter: { '3': 390, '6': 360, '12': 330 },
    growth: { '3': 650, '6': 590, '12': 520 },
    fullManagement: { '3': 950, '6': 850, '12': 750 },
    fullPackage: { '3': 1490, '6': 1370, '12': 1230 },
  }

  const periodLabels: Record<'3' | '6' | '12', string> = {
    '3': c.services.social.period3Commitment,
    '6': c.services.social.period6Commitment,
    '12': c.services.social.period12Commitment,
  }

  const getSavingsLabel = (tierKey: keyof typeof socialPricing) => {
    if (socialPeriod === '3') return null
    const basePrice = socialPricing[tierKey]['3']
    const currentPrice = socialPricing[tierKey][socialPeriod]
    const savings = Math.round((1 - currentPrice / basePrice) * 100)
    return `${c.services.social.save} ${savings}%`
  }

  const canonicalUrl = lang === 'fi' ? 'https://abstrakti.eu/fi/pricing' : 'https://abstrakti.eu/pricing'

  const faq = lang === 'fi'
    ? [
        {
          q: 'Ovatko nämä hinnat kiinteitä?',
          a: 'Nämä ovat viitteellisiä hintoja. Jokainen projekti arvioidaan yksilöllisesti tarpeidesi mukaan — ota yhteyttä, ja saat tarkan tarjouksen.',
        },
        {
          q: 'Tarjoatteko kuukausipaketteja?',
          a: 'Kyllä — useimmissa palveluissa on alennettu kuukausi- tai jatkuvan yhteistyön hinta. Kuukausihinnat näkyvät kunkin paketin yhteydessä.',
        },
        {
          q: 'Entä jos tarvitsen useita palveluita samaan aikaan?',
          a: 'Monet asiakkaat yhdistävät valokuvauksen, videon, suunnittelun ja verkkosivut yhdeksi kokonaisuudeksi — katso Full Studio- ja valokuvaus- ja videopaketit, tai ota yhteyttä ja rakennamme räätälöidyn yhdistelmän.',
        },
        {
          q: 'Miten saan tarkan tarjouksen?',
          a: 'Kerro meille projektistasi ja budjetistasi yhteydenottolomakkeella, ja palaamme asiaan selkeällä, sitoumuksettomalla tarjouksella 1–2 arkipäivän kuluessa.',
        },
      ]
    : [
        {
          q: 'Are these prices fixed?',
          a: 'These are reference prices. Every project is scoped individually based on what you need — get in touch and we will follow up with an accurate quote.',
        },
        {
          q: 'Do you offer monthly packages?',
          a: 'Yes — most services offer a discounted monthly or ongoing-retainer rate. Monthly rates are listed under each package.',
        },
        {
          q: 'What if I need more than one service?',
          a: 'Many clients combine photography, video, design and web into one engagement — see our Full Studio and Photography & Video Bundle packages, or contact us and we will put together a custom combination.',
        },
        {
          q: 'How do I get an exact quote?',
          a: "Tell us about your project and budget on the contact form, and we'll follow up with a clear, no-obligation quote within 1–2 business days.",
        },
      ]

  return (
    <div className="service-page">
      <Helmet>
        <html lang={lang} />
        <title>{pricingMeta.title}</title>
        <meta name="description" content={pricingMeta.description} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="en" href="https://abstrakti.eu/pricing" />
        <link rel="alternate" hrefLang="fi" href="https://abstrakti.eu/fi/pricing" />
        <link rel="alternate" hrefLang="x-default" href="https://abstrakti.eu/pricing" />
        <meta property="og:title" content={pricingMeta.ogTitle} />
        <meta property="og:description" content={pricingMeta.ogDescription} />
        <meta property="og:url" content={canonicalUrl} />
      </Helmet>

      <div className="container">
        <Link to={homePath(lang)} className="portfolio-detail-back">
          {lang === 'fi' ? '← Takaisin etusivulle' : '← Back to Home'}
        </Link>

        <div className="service-page-hero">
          <p className="service-page-eyebrow">
            {lang === 'fi' ? 'Hinnoittelu · Suomesta käsin, saatavilla maailmanlaajuisesti' : 'Pricing · Based in Finland, Available Worldwide'}
          </p>
          <h1>{c.services.heading}</h1>
          <p>
            {lang === 'fi'
              ? 'Kaikki pakettimme yhdessä paikassa, jotta näet suoraan mitä kuuluu mihin hintaan — ei puhelua tarvita ensimmäisen käsityksen saamiseksi.'
              : "Every package in one place, so you can see exactly what's included at each price point — no call needed to get a first idea."}
          </p>
        </div>

        <div className="services-toggle">
          <button
            className={`toggle-btn ${serviceType === 'photo-video' ? 'active' : ''}`}
            onClick={() => setServiceType('photo-video')}
          >
            {c.services.togglePhotoVideo}
          </button>
          <button
            className={`toggle-btn ${serviceType === 'design' ? 'active' : ''}`}
            onClick={() => setServiceType('design')}
          >
            {c.services.toggleDesign}
          </button>
          <button
            className={`toggle-btn ${serviceType === 'webdesign' ? 'active' : ''}`}
            onClick={() => setServiceType('webdesign')}
          >
            {c.services.toggleWebDesign}
          </button>
          <button
            className={`toggle-btn ${serviceType === 'social' ? 'active' : ''}`}
            onClick={() => setServiceType('social')}
          >
            {c.services.toggleSocial}
          </button>
        </div>

        {serviceType === 'social' && (
          <div className="period-toggle">
            <button
              className={`period-btn ${socialPeriod === '3' ? 'active' : ''}`}
              onClick={() => setSocialPeriod('3')}
            >
              {c.services.period3}
            </button>
            <button
              className={`period-btn ${socialPeriod === '6' ? 'active' : ''}`}
              onClick={() => setSocialPeriod('6')}
            >
              {c.services.period6}
            </button>
            <button
              className={`period-btn ${socialPeriod === '12' ? 'active' : ''}`}
              onClick={() => setSocialPeriod('12')}
            >
              {c.services.period12}
            </button>
          </div>
        )}

        {serviceType === 'photo-video' ? (
          <div className="services-grid">
            <div className="service-package">
              <h3>{c.services.photography.title}</h3>
              <div className="package-price">{c.services.photography.price}</div>
              <p className="package-description">{c.services.photography.description}</p>
              <ul className="package-features">
                {c.services.photography.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Link to={servicePath(lang, 'photography')} className="package-learn-more">{c.services.photography.learnMore}</Link>
            </div>

            <div className="service-package">
              <h3>{c.services.video.title}</h3>
              <div className="package-price">{c.services.video.price}</div>
              <p className="package-description">{c.services.video.description}</p>
              <ul className="package-features">
                {c.services.video.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Link to={servicePath(lang, 'video-production')} className="package-learn-more">{c.services.video.learnMore}</Link>
            </div>

            <div className="service-package featured">
              <div className="featured-badge">{c.services.mostPopular}</div>
              <h3>{c.services.bundle.title}</h3>
              <div className="package-price">{c.services.bundle.price}</div>
              <p className="package-description">{c.services.bundle.description}</p>
              <ul className="package-features">
                {c.services.bundle.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : serviceType === 'design' ? (
          <div className="services-grid">
            <div className="service-package">
              <h3>{c.services.essentials.title}</h3>
              <div className="package-price">{c.services.essentials.price}</div>
              <p className="package-description">{c.services.essentials.description}</p>
              <ul className="package-features">
                {c.services.essentials.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Link to={servicePath(lang, 'graphic-design')} className="package-learn-more">{c.services.essentials.learnMore}</Link>
              <div className="package-monthly">
                <strong>{c.services.essentials.monthlyNote}</strong>
              </div>
            </div>

            <div className="service-package featured">
              <div className="featured-badge">{c.services.mostPopular}</div>
              <h3>{c.services.brandIdentity.title}</h3>
              <div className="package-price">{c.services.brandIdentity.price}</div>
              <p className="package-description">{c.services.brandIdentity.description}</p>
              <ul className="package-features">
                {c.services.brandIdentity.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Link to={servicePath(lang, 'graphic-design')} className="package-learn-more">{c.services.brandIdentity.learnMore}</Link>
              <div className="package-monthly">
                <strong>{c.services.brandIdentity.monthlyNote}</strong>
              </div>
            </div>

            <div className="service-package">
              <h3>{c.services.brandWeb.title}</h3>
              <div className="package-price">{c.services.brandWeb.price}</div>
              <p className="package-description">{c.services.brandWeb.description}</p>
              <ul className="package-features">
                {c.services.brandWeb.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Link to={servicePath(lang, 'graphic-design')} className="package-learn-more">{c.services.brandWeb.learnMore}</Link>
              <div className="package-monthly">
                <strong>{c.services.brandWeb.monthlyNote}</strong>
              </div>
            </div>

            <div className="service-package">
              <h3>{c.services.fullStudio.title}</h3>
              <div className="package-price">{c.services.fullStudio.price}</div>
              <p className="package-description">{c.services.fullStudio.description}</p>
              <ul className="package-features">
                {c.services.fullStudio.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Link to={servicePath(lang, 'graphic-design')} className="package-learn-more">{c.services.fullStudio.learnMore}</Link>
              <div className="package-monthly">
                <strong>{c.services.fullStudio.monthlyNote}</strong>
              </div>
            </div>
          </div>
        ) : serviceType === 'webdesign' ? (
          <div className="services-grid">
            <div className="service-package">
              <h3>{c.services.landingPage.title}</h3>
              <div className="package-price">{c.services.landingPage.price}</div>
              <p className="package-description">{c.services.landingPage.description}</p>
              <ul className="package-features">
                {c.services.landingPage.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Link to={servicePath(lang, 'web-design')} className="package-learn-more">{c.services.landingPage.learnMore}</Link>
              <div className="package-monthly">
                <strong>{c.services.landingPage.monthlyNote}</strong>
              </div>
            </div>

            <div className="service-package featured">
              <div className="featured-badge">{c.services.mostPopular}</div>
              <h3>{c.services.businessWebsite.title}</h3>
              <div className="package-price">{c.services.businessWebsite.price}</div>
              <p className="package-description">{c.services.businessWebsite.description}</p>
              <ul className="package-features">
                {c.services.businessWebsite.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Link to={servicePath(lang, 'web-design')} className="package-learn-more">{c.services.businessWebsite.learnMore}</Link>
              <div className="package-monthly">
                <strong>{c.services.businessWebsite.monthlyNote}</strong>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="tier-summary-grid">
              <div className="tier-summary-card">
                <h3>{c.services.social.starterTitle}</h3>
                <div className="package-price">
                  {formatPrice(socialPricing.starter[socialPeriod], lang)}<span className="price-period">{perMonthSuffix(lang)}</span>
                </div>
                {getSavingsLabel('starter') && <div className="savings-badge">{getSavingsLabel('starter')}</div>}
                <p className="tier-summary-description">{c.services.social.starterDescription}</p>
                <Link to={hashPath(lang, 'contact')} className="tier-cta">{c.services.social.getStarted}</Link>
              </div>

              <div className="tier-summary-card">
                <h3>{c.services.social.growthTitle}</h3>
                <div className="package-price">
                  {formatPrice(socialPricing.growth[socialPeriod], lang)}<span className="price-period">{perMonthSuffix(lang)}</span>
                </div>
                {getSavingsLabel('growth') && <div className="savings-badge">{getSavingsLabel('growth')}</div>}
                <p className="tier-summary-description">{c.services.social.growthDescription}</p>
                <Link to={hashPath(lang, 'contact')} className="tier-cta">{c.services.social.getStarted}</Link>
              </div>

              <div className="tier-summary-card featured">
                <div className="featured-badge">{c.services.mostPopular}</div>
                <h3>{c.services.social.fullManagementTitle}</h3>
                <div className="package-price">
                  {formatPrice(socialPricing.fullManagement[socialPeriod], lang)}<span className="price-period">{perMonthSuffix(lang)}</span>
                </div>
                {getSavingsLabel('fullManagement') && <div className="savings-badge">{getSavingsLabel('fullManagement')}</div>}
                <p className="tier-summary-description">{c.services.social.fullManagementDescription}</p>
                <Link to={hashPath(lang, 'contact')} className="tier-cta">{c.services.social.getStarted}</Link>
              </div>

              <div className="tier-summary-card">
                <h3>{c.services.social.fullPackageTitle}</h3>
                <div className="package-price">
                  {formatPrice(socialPricing.fullPackage[socialPeriod], lang)}<span className="price-period">{perMonthSuffix(lang)}</span>
                </div>
                {getSavingsLabel('fullPackage') && <div className="savings-badge">{getSavingsLabel('fullPackage')}</div>}
                <p className="tier-summary-description">{c.services.social.fullPackageDescription}</p>
                <Link to={hashPath(lang, 'contact')} className="tier-cta">{c.services.social.getStarted}</Link>
              </div>
            </div>

            <div className="pricing-table-wrapper">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th></th>
                    <th>{c.services.social.starterTitle}</th>
                    <th>{c.services.social.growthTitle}</th>
                    <th>{c.services.social.fullManagementTitle}</th>
                    <th>{c.services.social.fullPackageTitle}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{c.services.social.tableRows.manager}</td>
                    <td><span className="tick">✓</span></td>
                    <td><span className="tick">✓</span></td>
                    <td><span className="tick">✓</span></td>
                    <td><span className="tick">✓</span></td>
                  </tr>
                  <tr>
                    <td>{c.services.social.tableRows.channels}</td>
                    <td>{c.services.social.channelsStarter}</td>
                    <td>{c.services.social.channelsGrowth}</td>
                    <td>{c.services.social.channelsFullManagement}</td>
                    <td>{c.services.social.channelsFullPackage}</td>
                  </tr>
                  <tr>
                    <td>{c.services.social.tableRows.feedPosts}</td>
                    <td>4</td>
                    <td>8</td>
                    <td>12</td>
                    <td>12</td>
                  </tr>
                  <tr>
                    <td>{c.services.social.tableRows.stories}</td>
                    <td>8</td>
                    <td>12</td>
                    <td>20</td>
                    <td>20</td>
                  </tr>
                  <tr>
                    <td>{c.services.social.tableRows.shortForm}</td>
                    <td>–</td>
                    <td>2</td>
                    <td>6</td>
                    <td>6</td>
                  </tr>
                  <tr>
                    <td>{c.services.social.tableRows.shooting}</td>
                    <td><span className="cross">✗</span></td>
                    <td><span className="cross">✗</span></td>
                    <td><span className="tick">✓</span> {c.services.social.shootingFullManagement}</td>
                    <td><span className="tick">✓</span> {c.services.social.shootingFullPackage}</td>
                  </tr>
                  <tr>
                    <td>{c.services.social.tableRows.paidAds}</td>
                    <td><span className="cross">✗</span></td>
                    <td><span className="cross">✗</span></td>
                    <td><span className="cross">✗</span></td>
                    <td><span className="tick">✓</span> {c.services.social.paidAdsFullPackage}</td>
                  </tr>
                  <tr>
                    <td>{c.services.social.tableRows.planning}</td>
                    <td><span className="tick">✓</span></td>
                    <td><span className="tick">✓</span></td>
                    <td><span className="tick">✓</span></td>
                    <td><span className="tick">✓</span></td>
                  </tr>
                  <tr>
                    <td>{c.services.social.tableRows.reporting}</td>
                    <td>{c.services.social.reportingStarter}</td>
                    <td>{c.services.social.reportingGrowth}</td>
                    <td>{c.services.social.reportingFullManagement}</td>
                    <td>{c.services.social.reportingFullPackage}</td>
                  </tr>
                  <tr className="price-row">
                    <td>{c.services.social.tableRows.price} ({periodLabels[socialPeriod]})</td>
                    <td>{formatPrice(socialPricing.starter[socialPeriod], lang)}{perMonthSuffix(lang)}</td>
                    <td>{formatPrice(socialPricing.growth[socialPeriod], lang)}{perMonthSuffix(lang)}</td>
                    <td>{formatPrice(socialPricing.fullManagement[socialPeriod], lang)}{perMonthSuffix(lang)}</td>
                    <td>{formatPrice(socialPricing.fullPackage[socialPeriod], lang)}{perMonthSuffix(lang)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="services-note">
              <p>
                <strong>{c.services.addShootNote}</strong>
              </p>
            </div>
          </>
        )}

        <div className="services-note">
          <p>
            {serviceType === 'photo-video' && (
              <>
                <strong>{c.services.eventsNote}</strong>
                <br />
              </>
            )}
            {c.services.referenceNote}
          </p>
        </div>

        <section className="service-faq">
          <h2>{lang === 'fi' ? 'Usein kysytyt kysymykset' : 'Frequently Asked Questions'}</h2>
          {faq.map((item, index) => (
            <details key={index} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </section>

        <div className="service-cta">
          <h2>{lang === 'fi' ? 'Valmiina aloittamaan projektisi?' : 'Ready to start your project?'}</h2>
          <p>
            {lang === 'fi'
              ? 'Kerro meille muutama tieto siitä, mitä tarvitset, ja palaamme asiaan selkeällä ehdotuksella siitä, miten voimme auttaa.'
              : "Tell us a few details about what you need and we'll get back to you with a clear idea of how we can help."}
          </p>
          <Link to={hashPath(lang, 'contact')} className="tier-cta">{lang === 'fi' ? 'Ota yhteyttä' : 'Get in touch'}</Link>
        </div>
      </div>
    </div>
  )
}

export default PricingPage
