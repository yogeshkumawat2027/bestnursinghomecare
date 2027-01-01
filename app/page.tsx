import Image from "next/image";
import HomeCareScene from "../animations/hero/HomeCareScene";
import CareScene from "../animations/section3/CareScene";
import SiteHeader from "../components/SiteHeader";
import {
  BUSINESS_ADDRESS,
  BUSINESS_MAP_URL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  SITE_NAME,
  SITE_URL,
} from "./seo-config";
import { services } from "./services-data";

const equipmentItems = [
  {
    name: "ICU Bed",
    description: "Ask our team about availability and rental arrangements.",
    image: "/equipments/icu_bed.jpg",
  },
  {
    name: "Manual Bed",
    description: "Ask our team about availability and rental arrangements.",
    image: "/equipments/mannual_bed.jpg",
  },
  {
    name: "Wheelchairs",
    description: "Mobility support to help make moving around easier and safer.",
    image: "/equipments/wheelchairs.jfif",
  },
  {
    name: "Patient Monitor",
    description: "Ask our team about availability and rental arrangements.",
    image: "/equipments/patient_monitor.jpg",
  },
  {
    name: "Oxygen Cylinder",
    description: "Respiratory equipment options for home care. Confirm suitability with your clinician.",
    image: "/equipments/oxygen_cylender.jfif",
  },
  {
    name: "Oxygen Concentrator",
    description: "Home oxygen equipment options for care plans recommended by a clinician.",
    image: "/equipments/oxygen_concentratation.jpg",
  },
  {
    name: "Chiranjeev Pump",
    description: "Ask our team about availability and rental arrangements.",
    image: null,
  },
  {
    name: "Suction Machine",
    description: "Clinical suction equipment options for home-care needs.",
    image: "/equipments/Electric-suction.png",
  },
  {
    name: "BMC BiPAP",
    description: "Respiratory equipment options for home care. Confirm suitability with your clinician.",
    image: "/equipments/bmc_bipap.webp",
  },
  {
    name: "ResMed BiPAP",
    description: "Respiratory equipment options for home care. Confirm suitability with your clinician.",
    image: "/equipments/resmed_bipap.jpg",
  },
  {
    name: "Philips BiPAP",
    description: "Respiratory equipment options for home care. Confirm suitability with your clinician.",
    image: "/equipments/Philips BiPAP.jfif",
  },
  {
    name: "Ventilator",
    description: "Ask our team about availability and rental arrangements.",
    image: "/equipments/Ventilator.jfif",
  },
  {
    name: "Nebulizers",
    description: "Compact respiratory equipment options for home use.",
    image: "/equipments/Nebulizers.jpg",
  },
  {
    name: "Patient Walkers",
    description: "Walking aids to support steadier movement around the home.",
    image: "/equipments/Patient Walkers.jfif",
  },
  {
    name: "Commode Chairs",
    description: "Convenient bedside seating options for everyday care.",
    image: "/equipments/Commode Chairs.jfif",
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

const faqItems = [
  {
    question: "What home-care services are available in Jaipur?",
    answer:
      "Best Nursing Home Care helps families explore home nursing, doctor visits, 24-hour nursing staff, caregiver and GDA support, old-age care, baby care, physiotherapy, medical equipment, diagnostics, blood tests, ambulance transport, and ICU staff and care at home.",
  },
  {
    question: "How do I arrange home nursing care in Mansarovar?",
    answer:
      "Call +91 96022 19998 and tell our team what support you are looking for. We can discuss service details, scheduling, and current availability.",
  },
  {
    question: "Can I rent or purchase medical equipment?",
    answer:
      "Our team can discuss medical equipment options for rent or purchase. Availability depends on the item; ask your clinician about what is suitable for the patient.",
  },
  {
    question: "Can you arrange blood tests at home?",
    answer:
      "Contact us with the prescribed test details to discuss home sample collection and current availability in Mansarovar, Jaipur.",
  },
  {
    question: "Where is Best Nursing Home Care located?",
    answer:
      "Visit us at Shop No. 3, AMRC Hospital, Kiran Path, Mansarovar, Jaipur, Rajasthan.",
  },
] as const;

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "en-IN",
      },
      {
        "@type": "MedicalBusiness",
        "@id": `${SITE_URL}/#business`,
        name: SITE_NAME,
        url: SITE_URL,
        image: `${SITE_URL}/nursing_care_at_home.jpg`,
        telephone: BUSINESS_PHONE_TEL,
        address: {
          "@type": "PostalAddress",
          ...BUSINESS_ADDRESS,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 26.8678863,
          longitude: 75.7583929,
        },
        hasMap: BUSINESS_MAP_URL,
        areaServed: {
          "@type": "City",
          name: "Jaipur",
        },
        description:
          "Home nursing, doctor visits, caregiver support, and related home-care services in Mansarovar, Jaipur.",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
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
                Compassionate home nursing and personal care for families in Mansarovar, Jaipur.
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
              <h2>Home Nursing &amp; Care Services in Jaipur</h2>
              <p>
                Explore nursing, doctor visits, caregiving, therapy, diagnostics,
                equipment, and transport support for care at home.
              </p>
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
                Finding care for someone you love can feel overwhelming. Our team
                helps families in Mansarovar, Jaipur explore personal, comfortable
                support at home and understand the next steps.
              </p>
              <a className="button button-light" href="tel:+919602219998">
                Let’s talk about care <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="equipment-section section-shell" id="equipment">
          <div className="equipment-heading reveal">
            <h2>Medical Equipment <span>&amp; Machines</span></h2>
            <p>
              Explore home-care equipment options in Jaipur. Ask us about rental
              or purchase availability.
            </p>
          </div>
          <div className="equipment-grid">
            {equipmentItems.map((item) => (
              <article className="equipment-card reveal" key={item.name}>
                <div className={`equipment-image${item.image ? "" : " equipment-image-missing"}`}>
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 760px) 38vw, 20vw"
                      className="equipment-image-photo"
                    />
                  ) : (
                    <span>Image coming soon</span>
                  )}
                </div>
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

        <section className="faq-section section-shell" aria-labelledby="faq-title">
          <div className="faq-heading">
            <p className="eyebrow"><span /> Quick answers</p>
            <h2 id="faq-title">Frequently asked questions</h2>
            <p>
              Answers about home nursing, equipment, and care services in
              Mansarovar, Jaipur.
            </p>
          </div>
          <div className="faq-grid">
            {faqItems.map((item) => (
              <article className="faq-item" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-card home-contact-card reveal">
            <div className="contact-copy">
              <p className="eyebrow"><span /> We’re here to help</p>
              <h2>Let’s find the right<br /><span>care for your family.</span></h2>
              <p>Give us a call to talk through what you need. We’ll be happy to help.</p>
              <div className="contact-details">
                <a className="detail-item" href={BUSINESS_MAP_URL} target="_blank" rel="noopener noreferrer">
                  <span className="detail-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                    </svg>
                  </span>
                  <div>
                    <strong>Visit us</strong>
                    <address>
                      Shop No. 3, AMRC Hospital<br />
                      Kiran Path, <strong>Mansarovar</strong><br />
                      <strong>Jaipur</strong>, Rajasthan
                    </address>
                  </div>
                </a>
              </div>
              <a className="button button-primary home-contact-call" href="tel:+919602219998">
                Call 96022 19998
                <span className="contact-cta-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </div>
            <div className="contact-map">
              <iframe
                title="Best Nursing Home Care location on Google Maps"
                src="https://maps.google.com/maps?width=600&height=400&hl=en&q=26.8678863,75.7583929&t=&z=17&ie=UTF8&iwloc=B&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a className="contact-map-link" href={BUSINESS_MAP_URL} target="_blank" rel="noopener noreferrer">
                Open in Google Maps
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}
