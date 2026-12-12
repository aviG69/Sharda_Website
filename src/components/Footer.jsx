import { Link } from "react-router-dom";

// SF Symbol SVG Components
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

function ArrowUpRight({ className = 'icon' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22 10H10V22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 22L22 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Footer() {
  const socialLinks = [
    {
      href: "https://www.youtube.com/channel/UCiVzwYNYKlM5aCNj7cLccfw",
      label: "YouTube",
      icon: <PlayRectangle />,
    },
    {
      href: "https://www.facebook.com/sharda-tutorial",
      label: "Facebook",
      icon: <FSquare />,
    },
    {
      href: "https://www.instagram.com/sharda_tutorial",
      label: "Instagram",
      icon: <Camera />,
    },
    {
      href: "https://www.twitter.com/sharda_tutorial",
      label: "Twitter",
      icon: <XSquare />,
    },
  ];

  const footerSections = [
    {
      title: "Learn",
      links: [
        { label: "Courses", href: "/batches" },
        { label: "Apply", href: "/apply" },
        { label: "Alumni", href: "/alumni" },
      ],
    },
    {
      title: "Connect",
      links: socialLinks.map(s => ({ label: s.label, href: s.href, external: true })),
    },
    {
      title: "Contact",
      links: [
        { label: "Bijwasan, New Delhi", href: "#" },
        { label: "Phone: +91-XXXXXXXXXX", href: "tel:+91XXXXXXXXXX" },
      ],
    },
  ];

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-brand-link" aria-label="Sharda Tutorial Home">
              <img src="/logo.jpg" alt="" className="footer-logo" width="40" height="40" />
              <span className="footer-brand-name">Sharda Tutorial</span>
            </Link>
            <p className="footer-tagline">
              Strong Foundation for Classes 9–12
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title} className="footer-section">
              <h3 className="footer-section-title">{section.title}</h3>
              <ul className="footer-links">
                {section.links.map((link) => (
                  <li key={link.label} className="footer-link-item">
                    <a
                      href={link.href}
                      className="footer-link"
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      aria-label={link.external ? `${link.label} (opens in new tab)` : link.label}
                    >
                      {link.label}
                      {link.external && <ArrowUpRight className="icon icon--inline" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-section footer-social">
            <h3 className="footer-section-title">Follow Us</h3>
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
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} Sharda Tutorial. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}