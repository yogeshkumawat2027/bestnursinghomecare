import CareScene from "./CareScene";
import s from "./CareSection.module.css";

export default function CareSection() {
  return (
    <section className={s.section}>
      <CareScene />
      <div>
        <p className={s.tagline}>A little more care, every day</p>
        <h2 className={s.title}>Because home is<br />where healing begins.</h2>
        <p className={s.text}>
          Finding care for someone you love can feel overwhelming. We’re here to
          make it more personal, more comfortable, and a little easier for the
          whole family.
        </p>
      </div>
    </section>
  );
}
