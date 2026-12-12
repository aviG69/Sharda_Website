import { Link } from "react-router-dom";

// SF Symbol SVG Components (reused from Footer)
function PlayRectangle({ className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2"/>
      <path d="M11 12V20L20 16L11 12Z" fill="currentColor"/>
    </svg>
  );
}

function FSquare({ className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2"/>
      <path d="M12 10V22M12 14H20M12 22H18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function Camera({ className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="5" y="8" width="22" height="18" rx="3" stroke="currentColor" strokeWidth="2"/>
      <circle cx="16" cy="17" r="5" stroke="currentColor" strokeWidth="2"/>
      <circle cx="16" cy="17" r="2" fill="currentColor"/>
      <rect x="22" y="6" width="4" height="6" rx="1" fill="currentColor"/>
    </svg>
  );
}

function XSquare({ className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="6" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2"/>
      <path d="M12 12L20 20M20 12L12 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const socialLinks = [
  { href: "https://www.youtube.com/channel/UCiVzwYNYKlM5aCNj7cLccfw", label: "YouTube", icon: <PlayRectangle /> },
  { href: "https://www.facebook.com/sharda-tutorial", label: "Facebook", icon: <FSquare /> },
  { href: "https://www.instagram.com/sharda_tutorial", label: "Instagram", icon: <Camera /> },
  { href: "https://www.twitter.com/sharda_tutorial", label: "Twitter", icon: <XSquare /> },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <h1 id="hero-title" className="type-display text-label mb-4">
            Welcome to Sharda Tutorials
          </h1>
          <p className="type-title2 text-secondary mb-8 max-w-2xl mx-auto">
            Strong Foundation for Classes 9–12
          </p>
          <Link to="/apply" className="btn-hero">
            Apply Now
          </Link>
        </div>
      </section>

      {/* QUOTE / TRUST LINE */}
      <section className="quote-section" aria-labelledby="quote-title">
        <blockquote className="quote">
          <p className="type-body-emphasized text-blue">
            "Success in exams is not luck — it's the result of consistent guidance and effort."
          </p>
        </blockquote>
      </section>

      {/* OVERVIEW */}
      <section className="overview-section" aria-labelledby="overview-title">
        <h2 id="overview-title" className="type-title2 text-label mb-4">
          About Sharda Tutorial
        </h2>
        <p className="type-body text-secondary max-w-3xl">
          Sharda Tutorial, located in Bijwasan New Delhi, focuses on building strong academic
          foundations for students of Classes 9 to 12. With small batch sizes and dedicated
          attention to each student, we ensure conceptual clarity and consistent performance
          improvement.
        </p>
      </section>

      {/* TEACHERS */}
      <section className="teachers-section" aria-labelledby="teachers-title">
        <h2 id="teachers-title" className="type-title2 text-label mb-6">
          Our Teachers
        </h2>

        <div className="grid">
          <article className="card teacher-card">
            <img src="/teachers/sandeep.jpg" alt="Sandeep Sir" className="teacher-photo" />
            <div className="teacher-info">
              <h3 className="type-headline text-label mb-1">Sandeep Sir</h3>
              <p className="type-subhead text-secondary mb-3">Mathematics &amp; Science</p>
              <p className="type-body text-blue">
                Focused on building strong concepts and problem-solving skills.
              </p>
            </div>
          </article>

          <article className="card teacher-card">
            <img src="/teachers/sonu.jpg" alt="Sonu Sir" className="teacher-photo" />
            <div className="teacher-info">
              <h3 className="type-headline text-label mb-1">Sonu Sir</h3>
              <p className="type-subhead text-secondary mb-3">Social Science (SST)</p>
              <p className="type-body text-blue">
                Simplifies complex topics and helps students retain concepts easily.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* LOCATION */}
      <section className="location-section" aria-labelledby="location-title">
        <h2 id="location-title" className="type-title2 text-label mb-4">
          Find Us
        </h2>
        <div className="map-container" style={{ marginTop: 'var(--space-4)' }}>
          <iframe
            title="Sharda Tutorial Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56083.064041450314!2d76.9786063216797!3d28.5339631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1bf279798b7b%3A0xaafaa438a8ce6e76!2sSharda%20Tutorial!5e0!3m2!1sen!2sin!4v1775760324307!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: 'var(--radius-md)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* SOCIAL LINKS - moved to footer, but keeping a subtle section here */}
      <section className="social-section" aria-labelledby="social-title">
        <h3 id="social-title" className="type-footnote text-tertiary uppercase tracking-wide mb-4">
          Follow Us
        </h3>
        <div className="social-links">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} (opens in new tab)`}
            >
              {social.icon}
              <span className="sr-only">{social.label}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}