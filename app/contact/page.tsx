import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "../../components/SiteHeader";

export const metadata: Metadata = {
  title: "Contact Us | Best Nursing Home Care",
  description:
    "Contact Best Nursing Home Care in Mansarovar, Jaipur. Call +91 96022 19998 to discuss home nursing and care services.",
};

const mapUrl =
  "https://www.google.com/maps/place/Best+Nursing+Home+Care/@26.8678863,75.7583929,17z/data=!3m1!1e1!4m6!3m5!1s0x396db5f8315b6a07:0xf3401599f90f15ca!8m2!3d26.8678863!4d75.7583929";

const contactOptions = [
  {
    kind: "phone",
    title: "Call our team",
    description: "Talk with us about the care or service you are looking for.",
    label: "+91 96022 19998",
    href: "tel:+919602219998",
    action: "Call now",
  },
  {
    kind: "whatsapp",
    title: "Message on WhatsApp",
    description: "Send us a message and tell us how we can help.",
    label: null,
    href: "https://wa.me/919602219998",
    action: "Message our team",
  },
  {
    kind: "visit",
    title: "Visit us",
    description: "Find Best Nursing Home Care at AMRC Hospital.",
    label: "Shop No. 3, AMRC Hospital, Kiran Path, Mansarovar, Jaipur",
    href: mapUrl,
    action: "Get directions",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="contact-page">
        <section className="contact-page-hero section-shell">
          <div className="contact-page-hero-copy">
            <p className="eyebrow"><span /> Contact Best Nursing Home Care</p>
            <h1>Let’s find the right care for your family.</h1>
            <p>
              Call or message us to discuss home-care services and what would
              work best for your family in <strong>Mansarovar, Jaipur</strong>.
            </p>
          </div>
          <div className="contact-page-hero-visual">
            <Image
              src="/doctor_on_call_visit.jpg"
              alt="Doctor providing home-care support"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
              className="contact-page-hero-image"
            />
            <span className="contact-page-image-caption">Care support for families in Jaipur</span>
          </div>
        </section>

        <section className="contact-page-options section-shell" aria-label="Contact options">
          {contactOptions.map((option) => (
            <article className="contact-page-option" key={option.kind}>
              <h2>{option.title}</h2>
              <p>{option.description}</p>
              {option.kind === "visit" ? (
                <address>{option.label}</address>
              ) : option.label ? (
                <p className="contact-page-option-label">{option.label}</p>
              ) : null}
              <a
                className="contact-page-option-action"
                href={option.href}
                target={option.kind === "phone" ? undefined : "_blank"}
                rel={option.kind === "phone" ? undefined : "noopener noreferrer"}
              >
                {option.action}
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
