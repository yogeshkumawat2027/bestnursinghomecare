import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "../../components/SiteHeader";
import {
  BUSINESS_MAP_URL,
  SITE_NAME,
  SOCIAL_PREVIEW_IMAGE,
} from "../seo-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Best Nursing Home Care and director Vijendra Gurjar. Learn about home nursing and family care services in Mansarovar, Jaipur.",
  keywords: [
    "about Best Nursing Home Care",
    "home nursing care Mansarovar Jaipur",
    "home healthcare team Jaipur",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Best Nursing Home Care in Jaipur",
    description:
      "Meet our director and learn about home nursing and family care services in Mansarovar, Jaipur.",
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: "/about",
    images: [SOCIAL_PREVIEW_IMAGE],
  },
  twitter: {
    card: "summary",
    title: "About Best Nursing Home Care in Jaipur",
    description:
      "Meet our director and learn about home nursing and family care services in Mansarovar, Jaipur.",
    images: [SOCIAL_PREVIEW_IMAGE.url],
  },
};

const careAreas = [
  {
    title: "Nursing and clinical support",
    description:
      "Home nursing, doctor visits, 24-hour nursing staff, physiotherapy, and specialized home-care discussions.",
  },
  {
    title: "Everyday and family care",
    description:
      "Caretaker and GDA support, old-age care, and practical assistance for families welcoming a new baby.",
  },
  {
    title: "Services and equipment",
    description:
      "Diagnostic services, blood-test coordination, medical equipment options, and ambulance transport arrangements.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="about-page">
        <section className="about-page-hero section-shell">
          <div className="about-page-hero-copy">
            <p className="eyebrow"><span /> About Best Nursing Home Care</p>
            <h1>Home care that starts with listening.</h1>
            <p>
              Best Nursing Home Care helps families in Mansarovar, Jaipur
              explore dependable support at home—from nursing and doctor visits
              to everyday personal care. We listen to what each family needs
              and help them understand the care options and next steps.
            </p>
            <div className="about-page-highlights" aria-label="About our care">
              <span>Home-based support</span>
              <span>Options for different care needs</span>
              <span>Mansarovar, Jaipur</span>
            </div>
          </div>
          <div className="about-page-hero-visual">
            <Image
              src="/nursing_care_at_home.jpg"
              alt="A caregiver providing nursing support at home"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
              className="about-page-hero-image"
            />
            <span className="about-page-image-caption">Care, comfort, and support at home</span>
          </div>
        </section>

        <section className="about-director-section">
          <div className="about-director-card section-shell">
            <div className="about-director-portrait">
              <Image
                src="/director.png"
                alt="Vijendra Gurjar, Director of Best Nursing Home Care"
                width={294}
                height={392}
                sizes="(max-width: 760px) 250px, 320px"
                className="about-director-photo"
              />
            </div>
            <div className="about-director-copy">
              <p className="eyebrow"><span /> Our Director</p>
              <h2>Vijendra Gurjar</h2>
              <p className="about-director-role">Director, Best Nursing Home Care</p>
              <p className="about-director-experience">
                <strong>3 years</strong> of experience in home-care services
              </p>
              <p className="about-director-message">
                Vijendra works with families to understand their needs and
                connect them with dependable care at home. His approach is
                grounded in respect, clear communication, and thoughtful
                support.
              </p>
            </div>
          </div>
        </section>

        <section className="about-care-section section-shell">
          <div className="about-care-heading">
            <p className="eyebrow"><span /> How we support families</p>
            <h2>Home-care options, brought together.</h2>
            <p>
              We help families explore a range of services in Mansarovar,
              Jaipur, and discuss what may suit their situation.
            </p>
          </div>
          <div className="about-care-grid">
            {careAreas.map((area, index) => (
              <article className="about-care-card" key={area.title}>
                <span className="about-care-number">0{index + 1}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
          <div className="about-contact-card">
            <div>
              <h3>Talk with our team</h3>
              <p>
                Call to discuss your needs, ask about service availability, or
                find us at AMRC Hospital in Mansarovar.
              </p>
              <address>Shop No. 3, AMRC Hospital, Kiran Path, Mansarovar, Jaipur</address>
            </div>
            <div className="about-contact-actions">
              <a className="button button-primary" href="tel:+919602219998">
                Call 96022 19998
                <span aria-hidden="true">↗</span>
              </a>
              <a
                className="about-contact-map"
                href={BUSINESS_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
