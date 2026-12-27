import Image from "next/image";
import logo from "../assets/logo/BNHC_logo.png";
import HomeCareScene from "../animations/hero/HomeCareScene";
import SiteHeader from "../components/SiteHeader";

const services = [
  { icon: "nursing", title: "Nursing care at home", description: "Skilled, compassionate support for recovery and everyday care." },
  { icon: "doctor", title: "Doctor visits", description: "Medical attention and follow-up, right where you feel most at ease." },
  { icon: "care", title: "Caregiver support", description: "A helping hand with daily routines, comfort, and companionship." },
  { icon: "baby", title: "Baby care", description: "Thoughtful at-home support for little ones and new parents." },
  { icon: "therapy", title: "Physiotherapy", description: "Personalized movement and recovery support in familiar surroundings." },
  { icon: "equipment", title: "Medical support", description: "Medical equipment, diagnostics, blood tests, and ambulance assistance." },
] as const;

const serviceTypes = [
  "Home nursing care",
  "Doctor visits at home",
  "Caregiver support",
  "Baby care",
  "Physiotherapy",
  "Medical equipment and diagnostics",
  "Blood tests",
  "Ambulance service",
  "ICU care at home",
];

function ServiceIcon({ name }: { name: (typeof services)[number]["icon"] }) {
  const paths = {
    nursing: (
      <>
        <path d="M12 21s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.4-8 11-8 11Z" />
        <path d="M12 9v6M9 12h6" />
      </>
    ),
    doctor: (
      <>
        <path d="M8 3v5a4 4 0 0 0 8 0V3M6 3h4M14 3h4M12 12v3a4 4 0 0 0 8 0v-1" />
        <circle cx="20" cy="12" r="1" />
        <path d="M10 21h4a3 3 0 0 0 0-6h-2" />
      </>
    ),
    care: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2" />
      </>
    ),
    baby: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 13h.01M15 13h.01M9 17c1.5 1.3 4.5 1.3 6 0M10 4c0-2 4-2 4 0" />
      </>
    ),
    therapy: (
      <>
        <circle cx="15" cy="5" r="2" />
        <path d="m13 9-3 4 4 2 2 5M10 13l-4 1-2 4M13 9l4 2 3 3" />
      </>
    ),
    equipment: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="3" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="service-icon"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {paths[name]}
    </svg>
  );
}

export default function Home() {
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Best Nursing Home Care",
    telephone: "+91-9602219998",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No. 3, AMRC Hospital, Kiran Path, Mansarovar",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
    areaServed: "Jaipur",
    serviceType: serviceTypes,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }}
      />
      <SiteHeader />
      <main id="home">
        <section className="hero-section">
          <div className="hero section-shell">
            <div className="hero-copy">
              <p className="eyebrow">CARING FOR YOU, RIGHT AT HOME</p>
              <h1 className="hero-title">
                <span className="hero-title-line">Better care.</span>
                <span className="hero-title-line hero-title-accent">Closer to home.</span>
              </h1>
              <p className="hero-description">
                Compassionate home nursing and personal care for families across Jaipur.
              </p>
              <div className="hero-actions">
                <a className="button button-primary hero-call" href="tel:+919602219998">
                  <span className="hero-call-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7a2 2 0 0 1 1.73 2.03Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="hero-call-copy">Talk to our care team</span>
                </a>
                <a className="button hero-services" href="#services">
                  Explore our services
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                    <path d="M12 4v16m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
              <div className="hero-note">
                <span className="note-check" aria-hidden="true">✓</span>
                <span>Care with compassion. Support you can trust.</span>
              </div>
            </div>

            <div className="hero-animation">
              <HomeCareScene />
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Our care approach">
          <div className="trust-inner">
            <p><span>01</span> Care in the comfort of home</p>
            <i aria-hidden="true" />
            <p><span>02</span> Support for every generation</p>
            <i aria-hidden="true" />
            <p><span>03</span> A team that puts you first</p>
          </div>
        </section>

        <section className="services-section section-shell" id="services">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span /> Thoughtful care, all under one roof</p>
              <h2>Support for every<br /><span>stage of care.</span></h2>
            </div>
            <p className="section-intro">
              From a helping hand at home to clinical support, we make it easier
              for your loved ones to get the care they need.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card reveal" key={service.title}>
                <div className="service-icon-wrap"><ServiceIcon name={service.icon} /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="tel:+919602219998" aria-label={`Ask about ${service.title}`}>
                  Ask us <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
          <p className="service-footnote">
            Also available: ICU care at home, medical equipment, diagnostics, blood tests, and ambulance service.
          </p>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner section-shell">
            <div className="about-mark reveal" aria-hidden="true">
              <Image src={logo} alt="" />
              <span className="mark-ring mark-ring-one" />
              <span className="mark-ring mark-ring-two" />
            </div>
            <div className="about-copy reveal">
              <p className="eyebrow eyebrow-light"><span /> A little more care, every day</p>
              <h2>Because home is<br />where healing begins.</h2>
              <p>
                Finding care for someone you love can feel overwhelming. We’re here
                to make it more personal, more comfortable, and a little easier for
                the whole family.
              </p>
              <a className="button button-light" href="tel:+919602219998">
                Let’s talk about care <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="about-decoration" aria-hidden="true">care<br />comes<br />home<span>♡</span></div>
          </div>
        </section>

        <section className="blogs-section section-shell" id="blogs">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span /> Helpful notes for families</p>
              <h2>Care starts with<br /><span>feeling informed.</span></h2>
            </div>
            <p className="section-intro">
              Short, thoughtful reads to help make care at home feel a little simpler.
            </p>
          </div>
          <div className="blogs-grid">
            <article className="blog-card reveal">
              <span className="blog-label">At-home care</span>
              <h3>Making space for care at home</h3>
              <p>A few small ways to create a calmer, more comfortable space for support and recovery.</p>
            </article>
            <article className="blog-card reveal">
              <span className="blog-label">Family support</span>
              <h3>When a loved one needs extra help</h3>
              <p>How to start a caring conversation and explore the support that may suit your family.</p>
            </article>
            <article className="blog-card reveal">
              <span className="blog-label">Everyday wellbeing</span>
              <h3>Care that includes the whole family</h3>
              <p>Simple ways families can stay connected while a loved one receives care at home.</p>
            </article>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-card reveal">
            <div className="contact-copy">
              <p className="eyebrow"><span /> We’re here to help</p>
              <h2>Let’s find the right<br /><span>care for your family.</span></h2>
              <p>Give us a call to talk through what you need. We’ll be happy to help.</p>
              <a className="button button-primary" href="tel:+919602219998">
                Call 96022 19998 <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="contact-details">
              <div className="detail-item">
                <span className="detail-icon" aria-hidden="true">⌖</span>
                <div><strong>Visit us</strong><address>Shop No. 3, AMRC Hospital<br />Kiran Path, Mansarovar<br />Jaipur, Rajasthan</address></div>
              </div>
              <div className="detail-item">
                <span className="detail-icon" aria-hidden="true">↗</span>
                <div><strong>Call our team</strong><a href="tel:+919602219998">+91 96022 19998</a></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="brand footer-brand" href="#home" aria-label="Best Nursing Home Care home">
            <Image src={logo} alt="" />
            <span className="brand-name">BEST NURSING HOME CARE</span>
          </a>
          <p>Care, comfort, and compassion — right at home.</p>
          <span className="copyright">Best Nursing Home Care · Jaipur</span>
        </div>
      </footer>
      <a className="mobile-call" href="tel:+919602219998"><span aria-hidden="true">☎</span> Call our care team</a>
    </>
  );
}
