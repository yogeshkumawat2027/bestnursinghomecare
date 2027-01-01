import type { Metadata } from "next";
import Link from "next/link";
import RoundTheClockAnimation from "../../animations/24_hours_nursing/RoundTheClockAnimation";
import BabyCareAnimation from "../../animations/baby_care/BabyCareAnimation";
import BloodTestAnimation from "../../animations/blood_test/BloodTestAnimation";
import CaretakerAnimation from "../../animations/care_taker_GDA/CaretakerAnimation";
import AmbulanceAnimation from "../../animations/ambulance/AmbulanceAnimation";
import DiagnosticsAnimation from "../../animations/diagnostic/DiagnosticsAnimation";
import DoctorVisitAnimation from "../../animations/doctor-visit/DoctorVisitAnimation";
import EquipmentAnimation from "../../animations/equipment/EquipmentAnimation";
import IcuCareAnimation from "../../animations/ICU_care/IcuCareAnimation";
import NursingCareAnimation from "../../animations/nursing_care/NursingCareAnimation";
import OldAgeCareAnimation from "../../animations/old_age_care/OldAgeCareAnimation";
import PhysioAnimation from "../../animations/physiotherapy/PhysioAnimation";
import SiteHeader from "../../components/SiteHeader";
import { SITE_NAME, SOCIAL_PREVIEW_IMAGE } from "../seo-config";
import { services } from "../services-data";

export const metadata: Metadata = {
  title: "Home Care Services",
  description:
    "Explore home nursing, doctor visits, 24-hour nursing staff, caregiver support, physiotherapy, diagnostics, and other home-care services in Mansarovar, Jaipur.",
  keywords: [
    "home nursing services Jaipur",
    "nursing staff at home Jaipur",
    "doctor home visits Jaipur",
    "caregiver and GDA support Jaipur",
    "physiotherapy at home Jaipur",
    "medical equipment options Jaipur",
    "diagnostics and blood tests at home Jaipur",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Home Care Services in Jaipur | Best Nursing Home Care",
    description:
      "Explore home nursing, doctor visits, caregiver support, physiotherapy, diagnostics, and other home-care services in Mansarovar, Jaipur.",
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: "/services",
    images: [SOCIAL_PREVIEW_IMAGE],
  },
  twitter: {
    card: "summary",
    title: "Home Care Services in Jaipur | Best Nursing Home Care",
    description:
      "Explore home nursing, doctor visits, caregiver support, physiotherapy, diagnostics, and other home-care services in Mansarovar, Jaipur.",
    images: [SOCIAL_PREVIEW_IMAGE.url],
  },
};

const servicePageOrder = [
  "nursing-staff",
  "nursing-care",
  "physiotherapy",
  "caretaker-gda",
  "medical-equipment",
  "old-age-care",
  "baby-care",
  "doctor-visits",
  "diagnostics",
  "blood-tests",
  "ambulance",
  "icu-care",
] as const;

const servicePageServices = [...services].sort(
  (first, second) =>
    servicePageOrder.indexOf(first.id) - servicePageOrder.indexOf(second.id),
);

function highlightLocality(text: string) {
  return text.split(/(Mansarovar(?:,\s*Jaipur)?)/gi).map((part, index) =>
    /^Mansarovar(?:,\s*Jaipur)?$/i.test(part) ? (
      <strong className="locality-highlight" key={`${part}-${index}`}>
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main className="services-page">
        <section className="services-page-intro section-shell">
          <h1>Our services</h1>
          <p>
            Explore home healthcare and nursing services in{" "}
            {highlightLocality("Mansarovar, Jaipur")}.
            Our team can help you discuss the right support for your family.
          </p>
        </section>

        <div className="service-details">
          {servicePageServices.map((service, index) => (
            <section
              className={`service-detail section-shell${index % 2 === 1 ? " service-detail-reverse" : ""}`}
              id={`service-${service.id}`}
              key={service.id}
            >
              {service.id === "doctor-visits" ? (
                <div className="service-detail-visual service-detail-animation service-detail-doctor-animation reveal">
                  <DoctorVisitAnimation />
                </div>
              ) : service.id === "nursing-care" ? (
                <div className="service-detail-visual service-detail-animation service-detail-nursing-animation reveal">
                  <NursingCareAnimation />
                </div>
              ) : service.id === "nursing-staff" ? (
                <div className="service-detail-visual service-detail-animation service-detail-clock-animation reveal">
                  <RoundTheClockAnimation />
                </div>
              ) : service.id === "caretaker-gda" ? (
                <div className="service-detail-visual service-detail-animation service-detail-caretaker-animation reveal">
                  <CaretakerAnimation />
                </div>
              ) : service.id === "old-age-care" ? (
                <div className="service-detail-visual service-detail-animation service-detail-old-age-animation reveal">
                  <OldAgeCareAnimation />
                </div>
              ) : service.id === "baby-care" ? (
                <div className="service-detail-visual service-detail-animation service-detail-baby-animation reveal">
                  <BabyCareAnimation />
                </div>
              ) : service.id === "physiotherapy" ? (
                <div className="service-detail-visual service-detail-animation service-detail-physio-animation reveal">
                  <PhysioAnimation />
                </div>
              ) : service.id === "medical-equipment" ? (
                <div className="service-detail-visual service-detail-animation service-detail-equipment-animation reveal">
                  <EquipmentAnimation />
                </div>
              ) : service.id === "diagnostics" ? (
                <div className="service-detail-visual service-detail-animation service-detail-diagnostics-animation reveal">
                  <DiagnosticsAnimation />
                </div>
              ) : service.id === "blood-tests" ? (
                <div className="service-detail-visual service-detail-animation service-detail-blood-test-animation reveal">
                  <BloodTestAnimation />
                </div>
              ) : service.id === "ambulance" ? (
                <div className="service-detail-visual service-detail-animation service-detail-ambulance-animation reveal">
                  <AmbulanceAnimation />
                </div>
              ) : service.id === "icu-care" ? (
                <div className="service-detail-visual service-detail-animation service-detail-icu-animation reveal">
                  <IcuCareAnimation />
                </div>
              ) : null}
              <div className="service-detail-copy reveal">
                <h2>{service.title}</h2>
                <p className="service-detail-description">
                  {highlightLocality(service.detail)}
                </p>
                <ul className="service-detail-highlights">
                  {service.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
        <section className="services-page-contact">
          <div className="services-page-contact-card section-shell">
            <div className="services-page-contact-copy">
              <h2>Need help choosing a service?</h2>
              <p>
                Talk with our care team about the right support for your
                family. We&apos;re here to help you understand your options.
              </p>
            </div>
            <div className="services-page-contact-actions">
              <a className="button button-primary services-page-call" href="tel:+919602219998">
                <span>Call 96022 19998</span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <Link className="services-page-home-link" href="/#home">
                <span>Back to home</span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M19 12H5m6 6-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
