import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact Us | Best Nursing Home Care",
  description:
    "Contact Best Nursing Home Care in Mansarovar, Jaipur. Call +91 96022 19998 to discuss home nursing and care services.",
};

const mapUrl =
  "https://www.google.com/maps/place/Best+Nursing+Home+Care/@26.8678863,75.7583929,17z/data=!3m1!1e1!4m6!3m5!1s0x396db5f8315b6a07:0xf3401599f90f15ca!8m2!3d26.8678863!4d75.7583929";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="contact-page">
        <h1 className="sr-only">Contact Best Nursing Home Care</h1>
        <section className="contact-page-hero section-shell">
          <div className="contact-page-details">
            <a
              className="contact-page-detail"
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-page-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </span>
              <span className="contact-page-detail-copy">
                <strong>Visit us</strong>
                <address>
                  Shop No. 3, AMRC Hospital<br />
                  Kiran Path, <strong>Mansarovar, Jaipur</strong><br />
                  Rajasthan
                </address>
              </span>
            </a>
            <a className="contact-page-detail" href="tel:+919602219998">
              <span className="contact-page-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7.2 3.5h2.1l1.2 4.2-1.7 1.7a15 15 0 0 0 5.8 5.8l1.7-1.7 4.2 1.2v2.1a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5.2 5.7a2 2 0 0 1 2-2.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="contact-page-detail-copy">
                <strong>Call our team</strong>
                <span>+91 96022 19998</span>
              </span>
            </a>
          </div>

          <div className="contact-page-map">
            <iframe
              title="Best Nursing Home Care location on Google Maps"
              src="https://www.google.com/maps?q=26.8678863,75.7583929&z=17&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className="contact-page-map-link"
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
