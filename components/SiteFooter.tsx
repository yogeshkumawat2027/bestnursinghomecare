import Image from "next/image";
import logo from "../assets/logo/BNHC_logo.png";

const footerLinks = [
  { href: "/#home", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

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
            <p>Trusted care at home for every family.</p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <h2 className="footer-heading">Explore</h2>
            {footerLinks.map((link) => (
              <a href={link.href} key={link.href}>{link.label}</a>
            ))}
          </nav>

          <div className="footer-contact">
            <h2 className="footer-heading">Contact us</h2>
            <a className="footer-contact-phone" href="tel:+919602219998">
              <span>Call our team</span>
              <strong>+91 96022 19998</strong>
            </a>
            <a
              className="footer-contact-address"
              href="https://www.google.com/maps/place/Best+Nursing+Home+Care/@26.8678863,75.7583929,17z/data=!3m1!1e1!4m6!3m5!1s0x396db5f8315b6a07:0xf3401599f90f15ca!8m2!3d26.8678863!4d75.7583929"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Visit us</span>
              <address>Shop No. 3, AMRC Hospital<br />Kiran Path, Mansarovar<br />Jaipur, Rajasthan</address>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Best Nursing Home Care. All rights reserved.</span>
          <span>Mansarovar, Jaipur</span>
        </div>
      </div>
    </footer>
  );
}
