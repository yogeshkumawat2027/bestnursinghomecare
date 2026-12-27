import Link from "next/link";
import HomeCareScene from "./HomeCareScene";
import s from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={s.hero}>
      <div>
        <h1 className={s.title}>Nursing care, set up in your own home</h1>
        <p className={s.text}>
          We bring the hospital bed, monitors and oxygen support, install them,
          and send trained nurses to look after your loved one.
        </p>
        <div className={s.actions}>
          <Link href="/contact" className={s.primary}>Book a home visit</Link>
          <Link href="/services" className={s.secondary}>See our services</Link>
        </div>
      </div>
      <HomeCareScene />
    </section>
  );
}
