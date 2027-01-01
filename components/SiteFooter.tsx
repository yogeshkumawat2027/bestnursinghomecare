import Image from "next/image";
import logo from "../assets/logo/BNHC_logo.png";
import { services } from "../app/services-data";

const exploreLinks = [
  { href: "/#home", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

const mapUrl =
  "https://www.google.com/maps/place/Best+Nursing+Home+Care/@26.8678863,75.7583929,17z/data=!3m1!1e1!4m6!3m5!1s0x396db5f8315b6a07:0xf3401599f90f15ca!8m2!3d26.8678863!4d75.7583929";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="brand footer-brand" href="/#home" aria-label="Best Nursing Home Care home">
              <Image src={logo} alt="" width={48} height={48} />
              <span className="brand-name">BEST NURSING HOME CARE</span>
            </a>
            <div className="footer-social" role="group" aria-label="Social channels">
              <span className="footer-social-icon" role="img" aria-label="Facebook" title="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 21v-7.5H16l.4-2.9h-2.9V8.7c0-.8.3-1.4 1.5-1.4h1.6V4.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v1.8H7.4v2.9H10V21h3.5Z" />
                </svg>
              </span>
              <span className="footer-social-icon" role="img" aria-label="Instagram" title="Instagram">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="17.7" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </span>
              <a
                className="footer-social-icon"
                href="https://wa.me/919602219998"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message us on WhatsApp"
                title="WhatsApp"
              >
                <svg viewBox="0 0 448 512" fill="currentColor">
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68-4.4-7C48.4 323.7 38 289.7 38 254.2 38 152.6 120.7 70 222.3 70c49.3 0 95.7 19.2 130.6 54.1 34.9 34.9 57.2 81.3 57.1 130.6 0 101.6-85.5 184-186.1 184zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.7c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.5-19.4 18.9-19.4 46.1 0 27.2 19.9 53.5 22.6 57.2 2.8 3.7 39.1 59.7 94.8 83.7 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.4-5-3.8-10.6-6.6z" />
                </svg>
              </a>
            </div>
            <p>
              Best Nursing Home Care provides home nursing, doctor visits, caregiver support, elderly care, and medical equipment for families in Mansarovar, Jaipur.
            </p>
            <div className="footer-brand-details">
              <a
                className="footer-info-row"
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20 10.2c0 5.2-8 11.3-8 11.3S4 15.4 4 10.2a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                <address>
                  Shop No. 3, AMRC Hospital
                  <br />
                  Kiran Path, Mansarovar, Jaipur, Rajasthan
                </address>
              </a>
              <a className="footer-info-row" href="tel:+919602219998">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M7.2 3.5h2.5l1.2 4.1-1.8 1.6a15 15 0 0 0 5.7 5.7l1.6-1.8 4.1 1.2v2.5c0 1.1-.9 2-2 2C10 18.8 5.2 14 5.2 5.5c0-1.1.9-2 2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
                <span>+91 96022 19998</span>
              </a>
            </div>
          </div>

          <nav className="footer-services" aria-label="Our services">
            <h2 className="footer-heading">Our services</h2>
            <div className="footer-services-list">
              {services.map((service) => (
                <a href={`/services#service-${service.id}`} key={service.id}>
                  {service.title}
                </a>
              ))}
            </div>
          </nav>

          <nav className="footer-links" aria-label="Explore">
            <h2 className="footer-heading">Explore</h2>
            {exploreLinks.map((link) => (
              <a href={link.href} key={link.href}>{link.label}</a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>Best Nursing Home Care. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
