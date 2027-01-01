import type { Metadata } from "next";
import ContactHero from "../../components/ContactHero";
import SiteHeader from "../../components/SiteHeader";
import {
  BUSINESS_MAP_URL,
  SITE_NAME,
  SOCIAL_PREVIEW_IMAGE,
} from "../seo-config";

export const metadata: Metadata = {
  title: "Contact Us in Jaipur",
  description:
    "Contact Best Nursing Home Care in Mansarovar, Jaipur. Call +91 96022 19998 to ask about home nursing and care services.",
  keywords: [
    "contact Best Nursing Home Care",
    "home nursing contact Jaipur",
    "home care Mansarovar Jaipur",
    "nursing care phone number Jaipur",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Best Nursing Home Care in Jaipur",
    description:
      "Call or message Best Nursing Home Care to discuss home nursing and family care services in Mansarovar, Jaipur.",
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: "/contact",
    images: [SOCIAL_PREVIEW_IMAGE],
  },
  twitter: {
    card: "summary",
    title: "Contact Best Nursing Home Care in Jaipur",
    description:
      "Call or message our team to discuss home nursing and family care services in Mansarovar, Jaipur.",
    images: [SOCIAL_PREVIEW_IMAGE.url],
  },
};

const contacts = [
  {
    title: "Call our team",
    text: "Talk with us about the care or service you are looking for.",
    detail: "+91 96022 19998",
    action: "Call now",
    href: "tel:+919602219998",
    external: false,
    icon: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    ),
  },
  {
    title: "Message on WhatsApp",
    text: "Send us a message and tell us how we can help.",
    detail: null,
    action: "Message our team",
    href: "https://wa.me/919602219998",
    external: false,
    icon: (
      <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5ZM8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" />
    ),
  },
  {
    title: "Visit us",
    text: "Find Best Nursing Home Care at AMRC Hospital.",
    detail: "Shop No. 3, AMRC Hospital, Kiran Path, Mansarovar, Jaipur",
    action: "Get directions",
    href: BUSINESS_MAP_URL,
    external: true,
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
];

const styles = `
.bnhc-contact-page {
  min-height: calc(100vh - 83px);
  padding-bottom: 5rem;
  background: #f5fafb;
}
.bnhc-contact-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.bnhc-contact-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 1.5rem;
  width: min(1120px, calc(100% - 2.5rem));
  margin: 0 auto;
  padding: 0;
  list-style: none;
}
.bnhc-contact-item {
  display: flex;
  animation: bnhc-contact-enter 0.6s ease-out backwards;
}
.bnhc-contact-item:nth-child(2) { animation-delay: 0.12s; }
.bnhc-contact-item:nth-child(3) { animation-delay: 0.24s; }
.bnhc-contact-card {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 320px;
  padding: 2rem;
  border: 1px solid #d8eae8;
  border-radius: 24px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(36, 79, 76, 0.08);
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.bnhc-contact-card:hover,
.bnhc-contact-card:focus-within {
  transform: translateY(-4px);
  border-color: #2a9690;
  box-shadow: 0 18px 40px rgba(36, 79, 76, 0.14);
}
.bnhc-contact-icon {
  display: grid;
  place-items: center;
  width: 3.25rem;
  height: 3.25rem;
  margin-bottom: 1.5rem;
  border-radius: 16px;
  background: #e3f3f1;
  color: #0f6b64;
}
.bnhc-contact-card h2 {
  margin: 0 0 0.75rem;
  color: #244f4c;
  font-size: 1.35rem;
  line-height: 1.3;
}
.bnhc-contact-text,
.bnhc-contact-detail {
  margin: 0;
  color: #4f6462;
  font-size: 1rem;
  line-height: 1.65;
}
.bnhc-contact-detail {
  margin-top: 1rem;
  color: #244f4c;
  font-weight: 700;
}
.bnhc-contact-action-wrap {
  margin-top: auto;
  padding-top: 1.75rem;
}
.bnhc-contact-action {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 3rem;
  padding: 0.75rem 1.25rem;
  border-radius: 999px;
  background: #0f6b64;
  color: #fff;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
  transition: background-color 0.2s ease;
}
.bnhc-contact-action:hover {
  background: #0b514c;
  color: #fff;
}
.bnhc-contact-action:focus-visible {
  outline: 3px solid #0b514c;
  outline-offset: 4px;
}
@keyframes bnhc-contact-enter {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (max-width: 860px) {
  .bnhc-contact-grid {
    grid-template-columns: 1fr;
    grid-auto-rows: 1fr;
    max-width: 480px;
  }
  .bnhc-contact-card {
    min-height: 280px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .bnhc-contact-item { animation: none; }
  .bnhc-contact-card,
  .bnhc-contact-action { transition: none; }
  .bnhc-contact-card:hover,
  .bnhc-contact-card:focus-within { transform: none; }
}
`;

export default function ContactPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <SiteHeader />
      <main className="bnhc-contact-page">
        <ContactHero />
        <ul className="bnhc-contact-grid">
          {contacts.map((contact) => (
            <li key={contact.title} className="bnhc-contact-item">
              <div className="bnhc-contact-card">
                <span className="bnhc-contact-icon" aria-hidden="true">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    focusable="false"
                  >
                    {contact.icon}
                  </svg>
                </span>
                <h2>{contact.title}</h2>
                <p className="bnhc-contact-text">{contact.text}</p>
                {contact.detail && (
                  <p className="bnhc-contact-detail">{contact.detail}</p>
                )}
                <div className="bnhc-contact-action-wrap">
                  <a
                    className="bnhc-contact-action"
                    href={contact.href}
                    target={contact.external ? "_blank" : undefined}
                    rel={contact.external ? "noopener noreferrer" : undefined}
                  >
                    {contact.action}
                    {contact.external && (
                      <span className="bnhc-contact-sr-only">
                        {" "}
                        (opens in a new tab)
                      </span>
                    )}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
