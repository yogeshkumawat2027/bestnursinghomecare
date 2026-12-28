import Image from "next/image";
import logo from "../assets/logo/BNHC_logo.png";
import HomeCareScene from "../animations/hero/HomeCareScene";
import CareScene from "../animations/section3/CareScene";
import SiteHeader from "../components/SiteHeader";

const services = [
  { icon: "doctor", title: "Doctor on-call visits", description: "Medical attention and follow-up in the comfort of home.", image: "photo-1559839734-2b71ea197ec2", category: "Doctor visits" },
  { icon: "nursing", title: "Nursing care at home", description: "Skilled, compassionate support for recovery and everyday care.", image: "photo-1576765608866-5b51046452f4", category: "Nursing care" },
  { icon: "nursing", title: "12 / 24-hour nursing staff", description: "Arrange nursing support for the hours your family needs.", image: "photo-1576765608866-5b51046452f4", category: "Flexible support" },
  { icon: "care", title: "Caretaker / GDA", description: "A helping hand with daily routines, comfort, and companionship.", image: "photo-1581578731548-c64695cc6952", category: "Personal support" },
  { icon: "care", title: "Old-age care at home", description: "Respectful day-to-day support and companionship for older adults.", image: "photo-1516627145497-ae6968895b74", category: "Senior care" },
  { icon: "baby", title: "Baby care at home", description: "Thoughtful support for little ones and new parents.", image: "photo-1516627145497-ae6968895b74", category: "Baby care" },
  { icon: "therapy", title: "Physiotherapy", description: "Personalized movement and recovery support at home.", image: "photo-1571019613454-1cb2f99b2d8b", category: "Rehabilitation" },
  { icon: "equipment", title: "Medical equipment rent & sale", description: "Medical equipment options for rent or purchase, based on your needs.", image: "photo-1584982751601-97dcc096659c", category: "Equipment" },
  { icon: "diagnostics", title: "Diagnostics", description: "Convenient diagnostic services coordinated for home care.", image: "photo-1579684385127-1ef15d508118", category: "Health checks" },
  { icon: "blood", title: "Blood tests", description: "Arrange sample collection and testing without leaving home.", image: "photo-1615461066841-6116e61058f4", category: "Lab tests" },
  { icon: "ambulance", title: "Ambulance service", description: "Get in touch with our team to arrange transport support.", image: "photo-1587745416684-8dc33a8c94", category: "Transport support" },
  { icon: "icu", title: "ICU staff and care at home", description: "Discuss specialized home-care support with our team.", image: "photo-1584515933487-779824d29309", category: "Specialized care" },
] as const;

const equipmentItems = [
  {
    name: "Hospital Beds",
    description: "Comfortable bed options to support rest, recovery, and daily care.",
    image: "photo-1516549655169-df83a0774514",
  },
  {
    name: "Wheelchairs",
    description: "Mobility support to help make moving around easier and safer.",
    image: "photo-1584515933487-779824d29309",
  },
  {
    name: "Oxygen Concentrators",
    description: "Home oxygen equipment options for care plans recommended by a clinician.",
    image: "photo-1584982751601-97dcc096659c",
  },
  {
    name: "Patient Monitors",
    description: "Monitoring equipment options to support care at home.",
    image: "photo-1579684385127-1ef15d508118",
  },
  {
    name: "Suction Machines",
    description: "Clinical suction equipment options for home-care needs.",
    image: "photo-1583912267550-dc5aa5b4e3c1",
  },
  {
    name: "Nebulizers",
    description: "Compact respiratory equipment options for home use.",
    image: "photo-1584515933487-779824d29309",
  },
  {
    name: "Patient Walkers",
    description: "Walking aids to support steadier movement around the home.",
    image: "photo-1576091160399-112ba8d25d1d",
  },
  {
    name: "Commode Chairs",
    description: "Convenient bedside seating options for everyday care.",
    image: "photo-1516549655169-df83a0774514",
  },
] as const;

const serviceTypes = [
  "Doctor on-call visits",
  "Home nursing care",
  "12 / 24-hour nursing staff",
  "Caretaker and GDA support",
  "Old-age care at home",
  "Baby care at home",
  "Physiotherapy",
  "Medical equipment rent and sale",
  "Diagnostics",
  "Blood tests",
  "Ambulance service",
  "ICU staff and care at home",
];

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
              <ul className="hero-trust-points" aria-label="Our care approach">
                <li className="hero-note">
                  <span className="note-check" aria-hidden="true">✓</span>
                  <span>Care in the comfort of home</span>
                </li>
                <li className="hero-note">
                  <span className="note-check" aria-hidden="true">✓</span>
                  <span>Support for every generation</span>
                </li>
                <li className="hero-note">
                  <span className="note-check" aria-hidden="true">✓</span>
                  <span>A team that puts you first</span>
                </li>
              </ul>
            </div>

            <div className="hero-animation">
              <HomeCareScene />
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="services-inner section-shell">
            <div className="section-heading services-heading reveal">
              <h2>Nursing Services We Provide</h2>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card reveal" key={service.title}>
                  <a
                    className="service-image"
                    href="tel:+919602219998"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgb(13 44 43 / 8%) 0%, rgb(13 44 43 / 12%) 32%, rgb(13 44 43 / 88%) 100%), url("https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=800&q=80")`,
                    }}
                    aria-label={`Call to ask about ${service.title}`}
                  >
                    <span className="service-category">{service.category}</span>
                    <span className="service-image-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="service-card-copy">
                      <span className="service-card-title">{service.title}</span>
                      <span className="service-card-description">{service.description}</span>
                    </span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner section-shell">
            <div className="about-art reveal" aria-hidden="true">
              <CareScene />
            </div>
            <div className="about-copy reveal">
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
          </div>
        </section>

        <section className="equipment-section section-shell" id="equipment">
          <div className="equipment-heading reveal">
            <h2>Nursing Equipment <span>&amp; Machines</span></h2>
            <p>Explore equipment options available for rent or purchase.</p>
          </div>
          <div className="equipment-grid">
            {equipmentItems.map((item) => (
              <article className="equipment-card reveal" key={item.name}>
                <div
                  className="equipment-image"
                  role="img"
                  aria-label={item.name}
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgb(13 44 43 / 0%) 40%, rgb(13 44 43 / 12%) 100%), url("https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=800&q=80")`,
                  }}
                />
                <div className="equipment-card-copy">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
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

        <section className="director-section section-shell" aria-labelledby="director-title">
          <div className="director-card reveal">
            <div className="director-portrait" aria-hidden="true">
              <svg viewBox="0 0 420 420" fill="none">
                <rect width="420" height="420" rx="28" fill="#DDF0ED" />
                <circle cx="210" cy="190" r="146" fill="#C8E5E0" />
                <circle cx="326" cy="91" r="35" fill="#EAF7F5" />
                <path d="M75 420c5-94 52-148 135-148s130 54 135 148H75Z" fill="#277F7B" />
                <path d="M172 265v-42h76v42c0 20-17 36-38 36s-38-16-38-36Z" fill="#D99E7A" />
                <path d="M135 175c0-58 30-96 75-96s75 38 75 96v32c0 48-31 82-75 82s-75-34-75-82v-32Z" fill="#E7B18C" />
                <path d="M133 174c-4-68 29-110 81-110 49 0 77 39 73 99-21-1-42-13-60-33-18 24-48 39-94 44Z" fill="#304E4B" />
                <path d="M157 181c13-7 26-7 38 0m31 0c13-7 26-7 38 0" stroke="#304E4B" strokeWidth="7" strokeLinecap="round" />
                <path d="M183 224c16 14 38 14 54 0" stroke="#9A5B4C" strokeWidth="5" strokeLinecap="round" />
                <path d="m173 296 37 36 37-36" fill="#fff" />
                <path d="m172 296 38 37-25 30-43-53 30-14Zm76 0-38 37 25 30 43-53-30-14Z" fill="#EAF7F5" />
                <path d="M203 333h14l13 87h-40l13-87Z" fill="#1F6F6B" />
                <circle cx="210" cy="352" r="7" fill="#B6DDDA" />
                <circle cx="210" cy="382" r="7" fill="#B6DDDA" />
                <path d="M93 121h25m-12-12v25" stroke="#4AA39A" strokeWidth="4" strokeLinecap="round" />
                <circle cx="327" cy="264" r="7" fill="#4AA39A" />
              </svg>
              <span className="director-experience"><strong>3</strong><span>years of<br />experience</span></span>
            </div>
            <div className="director-copy">
              <p className="eyebrow"><span /> A message from our director</p>
              <h2 id="director-title">Care built around<br /><span>people and family.</span></h2>
              <p className="director-name">Vijendra Gurjar</p>
              <p className="director-role">Director, Best Nursing Home Care</p>
              <p className="director-message">
                With 3 years of experience in home-care services, Vijendra is committed
                to helping families find thoughtful, dependable support. His focus is
                on making care at home feel more personal, respectful, and reassuring.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-card reveal">
            <div className="contact-copy">
              <p className="eyebrow"><span /> We’re here to help</p>
              <h2>Let’s find the right<br /><span>care for your family.</span></h2>
              <p>Give us a call to talk through what you need. We’ll be happy to help.</p>
              <a className="button button-primary" href="tel:+919602219998">
                Call 96022 19998
                <span className="contact-cta-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </div>
            <div className="contact-details">
              <div className="detail-item">
                <span className="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                </span>
                <div>
                  <strong>Visit us</strong>
                  <address>Shop No. 3, AMRC Hospital<br />Kiran Path, Mansarovar<br />Jaipur, Rajasthan</address>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M7.2 3.5h2.1l1.2 4.2-1.7 1.7a15 15 0 0 0 5.8 5.8l1.7-1.7 4.2 1.2v2.1a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5.2 5.7a2 2 0 0 1 2-2.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <strong>Call our team</strong>
                  <a href="tel:+919602219998">+91 96022 19998</a>
                </div>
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
    </>
  );
}
