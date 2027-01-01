const businessMapUrl =
  "https://www.google.com/maps/place/Best+Nursing+Home+Care/@26.8678863,75.7583929,17z/data=!3m1!4b1!4m6!3m5!1s0x396db5f8315b6a07:0xf3401599f90f15ca!8m2!3d26.8678863!4d75.7583929!16s%2Fg%2F11_2pjwz2y?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";

export default function FloatingActions() {
  return (
    <nav className="floating-actions" aria-label="Quick links">
      <a
        className="floating-action floating-whatsapp"
        href="https://wa.me/919602219998"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="WhatsApp"
      >
        <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68-4.4-7C48.4 323.7 38 289.7 38 254.2 38 152.6 120.7 70 222.3 70c49.3 0 95.7 19.2 130.6 54.1 34.9 34.9 57.2 81.3 57.1 130.6 0 101.6-85.5 184-186.1 184zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.7c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.9-14.8 6.9c-5.1 5.5-19.4 18.9-19.4 46.1 0 27.2 19.9 53.5 22.6 57.2 2.8 3.7 39.1 59.7 94.8 83.7 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.4-5-3.8-10.6-6.6z" />
        </svg>
      </a>
      <a
        className="floating-action floating-location"
        href={businessMapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get directions to Best Nursing Home Care in Google Maps"
        title="Get directions"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1.5A8.5 8.5 0 0 0 3.5 10c0 5.2 8.5 12.5 8.5 12.5S20.5 15.2 20.5 10A8.5 8.5 0 0 0 12 1.5Z" fill="#4285F4" />
          <path d="M12 1.5A8.5 8.5 0 0 0 3.5 10H12V1.5Z" fill="#EA4335" />
          <path d="M12 1.5A8.5 8.5 0 0 1 20.5 10H12V1.5Z" fill="#FBBC04" />
          <path d="M3.5 10c0 5.2 8.5 12.5 8.5 12.5V10H3.5Z" fill="#34A853" />
          <circle cx="12" cy="10" r="3.1" fill="white" />
        </svg>
      </a>
    </nav>
  );
}
