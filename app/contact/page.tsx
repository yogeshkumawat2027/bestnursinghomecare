import type { Metadata } from "next";
import Image from "next/image";
import logo from "../../assets/logo/BNHC_logo.png";
import SiteHeader from "../../components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact Us | Best Nursing Home Care",
  description:
    "Contact Best Nursing Home Care in Mansarovar, Jaipur. Call +91 96022 19998 to discuss home nursing and care services.",
};

const contactOptions = [
  {
    title: "Call our team",
    description: "Talk with us about the care or service you are looking for.",
    label: "+91 96022 19998",
    href: "tel:+919602219998",
    action: "Call now",
  },
  {
    title: "Message on WhatsApp",
    description: "Send us a message and tell us how we can help.",
    label: "Chat with our team",
    href: "https://wa.me/919602219998",
    action: "Open WhatsApp",
  },
  {
    title: "Visit us",
    description: "Find Best Nursing Home Care at AMRC Hospital.",
    label: "Shop No. 3, AMRC Hospital, Kiran Path, Mansarovar, Jaipur",
    href: "https://maps.google.com/?q=Shop+No.+3+AMRC+Hospital+Kiran+Path+Mansarovar+Jaipur",
    action: "Get directions",
  },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="contact-page">
        <section className="contact-page-hero section-shell">
          <p className="eyebrow"><span /> Contact Best Nursing Home Care</p>
          <h1>Let’s find the right care for your family.</h1>
          <p>
            Give us a call to talk through what you need. Our team is here to
            help you explore home-care options in Mansarovar, Jaipur.
          </p>
          <a className="button button-primary contact-page-call" href="tel:+919602219998">
            <span>Call +91 96022 19998</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </section>

        <section className="contact-page-options section-shell" aria-label="Contact options">
          {contactOptions.map((option, index) => (
            <article className="contact-page-option" key={option.title}>
              <span className="contact-page-number">0{index + 1}</span>
              <h2>{option.title}</h2>
              <p>{option.description}</p>
              {index === 2 ? (
                <address>{option.label}</address>
              ) : (
                <a
                  className="contact-page-option-label"
                  href={option.href}
                  target={index === 1 ? "_blank" : undefined}
                  rel={index === 1 ? "noopener noreferrer" : undefined}
                >
                  {option.label}
                </a>
              )}
              <a
                className="contact-page-option-action"
                href={option.href}
                target={index > 0 ? "_blank" : undefined}
                rel={index > 0 ? "noopener noreferrer" : undefined}
              >
                {option.action}
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <a className="brand footer-brand" href="/#home" aria-label="Best Nursing Home Care home">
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
