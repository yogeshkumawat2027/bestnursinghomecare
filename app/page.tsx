import Image from "next/image";
import logo from "../assets/logo/BNHC_logo.png";
import HomeCareScene from "../animations/hero/HomeCareScene";
import CareScene from "../animations/section3/CareScene";
import SiteHeader from "../components/SiteHeader";
import { services } from "./services-data";

const equipmentItems = [
  {
    name: "ICU Bed",
    description: "Ask our team about availability and rental arrangements.",
    image: "photo-1516549655169-df83a0774514",
  },
  {
    name: "Manual Bed",
    description: "Ask our team about availability and rental arrangements.",
    image: "photo-1516549655169-df83a0774514",
  },
  {
    name: "Wheelchairs",
    description: "Mobility support to help make moving around easier and safer.",
    image: "photo-1584515933487-779824d29309",
  },
  {
    name: "Patient Monitor",
    description: "Ask our team about availability and rental arrangements.",
    image: "photo-1579684385127-1ef15d508118",
  },
  {
    name: "Oxygen Cylinder",
    description: "Respiratory equipment options for home care. Confirm suitability with your clinician.",
    image: "photo-1584982751601-97dcc096659c",
  },
  {
    name: "Oxygen Concentrator",
    description: "Home oxygen equipment options for care plans recommended by a clinician.",
    image: "photo-1584982751601-97dcc096659c",
  },
  {
    name: "Chiranjeev Pump",
    description: "Ask our team about availability and rental arrangements.",
    image: "photo-1584982751601-97dcc096659c",
  },
  {
    name: "Suction Machine",
    description: "Clinical suction equipment options for home-care needs.",
    image: "photo-1583912267550-dc5aa5b4e3c1",
  },
  {
    name: "BMC BiPAP",
    description: "Respiratory equipment options for home care. Confirm suitability with your clinician.",
    image: "photo-1584982751601-97dcc096659c",
  },
  {
    name: "ResMed BiPAP",
    description: "Respiratory equipment options for home care. Confirm suitability with your clinician.",
    image: "photo-1584982751601-97dcc096659c",
  },
  {
    name: "Philips BiPAP",
    description: "Respiratory equipment options for home care. Confirm suitability with your clinician.",
    image: "photo-1584982751601-97dcc096659c",
  },
  {
    name: "Ventilator",
    description: "Ask our team about availability and rental arrangements.",
    image: "photo-1579684385127-1ef15d508118",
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

const galleryItems = [
  {
    label: "Nursing care at home",
    image: "photo-1576765608866-5b51046452f4",
  },
  {
    label: "Doctor visits",
    image: "photo-1559839734-2b71ea197ec2",
  },
  {
    label: "Caregiver support",
    image: "photo-1581578731548-c64695cc6952",
  },
  {
    label: "Support for older adults",
    image: "photo-1511632765486-a01980e01a18",
  },
  {
    label: "Recovery and wellbeing",
    image: "photo-1571019613454-1cb2f99b2d8b",
  },
  {
    label: "Care for every family",
    image: "photo-1584515933487-779824d29309",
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
                    href={`/services#service-${service.id}`}
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgb(13 44 43 / 8%) 0%, rgb(13 44 43 / 12%) 32%, rgb(13 44 43 / 88%) 100%), url("${service.image}")`,
                    }}
                    aria-label={`Learn more about ${service.title}`}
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

        <section className="gallery-section section-shell" aria-labelledby="gallery-title">
          <div className="gallery-heading reveal">
            <h2 id="gallery-title">Our Nursing Home Care <span>Gallery</span></h2>
          </div>
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <div
                className="gallery-tile reveal"
                key={item.label}
                role="img"
                aria-label={item.label}
              >
                <span
                  className="gallery-photo"
                  aria-hidden="true"
                  style={{
                    backgroundImage: `url("https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900&q=80")`,
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="director-section section-shell" aria-labelledby="director-title">
          <div className="director-layout reveal">
            <div className="director-portrait">
              <Image
                src="/director.png"
                alt="Vijendra Gurjar, Director of Best Nursing Home Care"
                width={294}
                height={392}
                sizes="(max-width: 640px) 280px, (max-width: 900px) 35vw, 340px"
                className="director-photo"
              />
            </div>
            <div className="director-copy">
              <p className="eyebrow"><span /> Our Director</p>
              <h2 id="director-title">Vijendra Gurjar</h2>
              <p className="director-role">Director, Best Nursing Home Care</p>
              <p className="director-experience"><strong>3 years</strong> of experience in home-care services</p>
              <p className="director-message">
                Vijendra works with families to understand their needs and connect
                them with dependable care at home. His approach is grounded in
                respect, clear communication, and thoughtful support.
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
