import Image from "next/image";
import logo from "../assets/logo/BNHC_logo.png";
import HomeCareScene from "../animations/hero/HomeCareScene";
import CareScene from "../animations/section3/CareScene";
import SiteHeader from "../components/SiteHeader";

const services = [
  { icon: "doctor", title: "Doctor on-call visits", description: "Medical attention and follow-up in the comfort of home.", image: "/doctor_on_call_visit.jpg", category: "Doctor visits" },
  { icon: "nursing", title: "Nursing care at home", description: "Skilled, compassionate support for recovery and everyday care.", image: "/nursing_care_at_home.jpg", category: "Nursing care" },
  { icon: "nursing", title: "12 / 24-hour nursing staff", description: "Arrange nursing support for the hours your family needs.", image: "/nursing_staff.png", category: "Flexible support" },
  { icon: "care", title: "Caretaker / GDA", description: "A helping hand with daily routines, comfort, and companionship.", image: "/care_taker-gda.webp", category: "Personal support" },
  { icon: "care", title: "Old-age care at home", description: "Respectful day-to-day support and companionship for older adults.", image: "/old_age_care_at_home.png", category: "Senior care" },
  { icon: "baby", title: "Baby care at home", description: "Thoughtful support for little ones and new parents.", image: "/newborn-baby-care-at-home-jaipur.webp", category: "Baby care" },
  { icon: "therapy", title: "Physiotherapy", description: "Personalized movement and recovery support at home.", image: "/home-physiotherapy.webp", category: "Rehabilitation" },
  { icon: "equipment", title: "Medical equipment rent & sale", description: "Medical equipment options for rent or purchase, based on your needs.", image: "/Medical-Mobility-Equipment-Collection-1024x576.webp", category: "Equipment" },
  { icon: "diagnostics", title: "Diagnostics", description: "Convenient diagnostic services coordinated for home care.", image: "/diagnostic.jfif", category: "Health checks" },
  { icon: "blood", title: "Blood tests", description: "Arrange sample collection and testing without leaving home.", image: "/Blood-Test.webp", category: "Lab tests" },
  { icon: "ambulance", title: "Ambulance service", description: "Get in touch with our team to arrange transport support.", image: "/ambulance_service.jpg", category: "Transport support" },
  { icon: "icu", title: "ICU staff and care at home", description: "Discuss specialized home-care support with our team.", image: "/icu_staff.jfif", category: "Specialized care" },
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
                    href="tel:+919602219998"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgb(13 44 43 / 8%) 0%, rgb(13 44 43 / 12%) 32%, rgb(13 44 43 / 88%) 100%), url("${service.image}")`,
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

      <nav className="floating-actions" aria-label="Quick links">
        <a
          className="floating-action floating-whatsapp"
          href="https://wa.me/919602219998"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          title="WhatsApp"
        >
          <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68-4.4-7C48.4 323.7 38 289.7 38 254.2 38 152.6 120.7 70 222.3 70c49.3 0 95.7 19.2 130.6 54.1 34.9 34.9 57.2 81.3 57.1 130.6 0 101.6-85.5 184-186.1 184zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.7c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.9-14.8 6.9c-5.1 5.5-19.4 18.9-19.4 46.1 0 27.2 19.9 53.5 22.6 57.2 2.8 3.7 39.1 59.7 94.8 83.7 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.4-5-3.8-10.6-6.6z" />
          </svg>
        </a>
        <a
          className="floating-action floating-location"
          href="https://maps.google.com/?q=Shop+No.+3+AMRC+Hospital+Kiran+Path+Mansarovar+Jaipur"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open our location in Google Maps"
          title="Location"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1.5A8.5 8.5 0 0 0 3.5 10c0 5.2 8.5 12.5 8.5 12.5S20.5 15.2 20.5 10A8.5 8.5 0 0 0 12 1.5Z" fill="#4285F4" />
            <path d="M12 1.5A8.5 8.5 0 0 0 3.5 10H12V1.5Z" fill="#EA4335" />
            <path d="M12 1.5A8.5 8.5 0 0 1 20.5 10H12V1.5Z" fill="#FBBC04" />
            <path d="M3.5 10c0 5.2 8.5 12.5 8.5 12.5V10H3.5Z" fill="#34A853" />
            <circle cx="12" cy="10" r="3.1" fill="white" />
          </svg>
        </a>
      </nav>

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
