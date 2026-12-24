import FooterCTA from "@/app/_components/FooterCTA";
import LiveClock from "@/app/_components/LiveClock";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact-footer" className="footer">
      <div className="footer-inner footer-inner--top">
        <FooterCTA />
      </div>

      {/* Signature Edge-to-Edge Full-Width Monumental Display Wordmark */}
      <div className="footer-monument" aria-hidden="true">
        <svg
          className="footer-monument__svg"
          viewBox="0 0 1200 185"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient
              id="footerMonumentGrad"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FAFAFA" stopOpacity="0.95" />
              <stop offset="68%" stopColor="#FAFAFA" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FAFAFA" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <text
            x="600"
            y="164"
            textAnchor="middle"
            textLength="1186"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#footerMonumentGrad)"
            className="footer-monument__text"
          >
            MO SALAM
          </text>
        </svg>
      </div>

      {/* Razor-Fine Studio Colophon Bar */}
      <div className="footer-inner footer-inner--bottom">
        <div className="footer-footer">
          <div className="footer-link-list">
            <div className="footer-meta">
              <p className="footer-copyright">© {currentYear} Mo Salam</p>
              <span className="footer-sep" aria-hidden="true">
                ·
              </span>
              <p className="footer-location">
                Motion Design &amp; Visual Direction
              </p>
            </div>

            <div className="footer-clock-wrap">
              <LiveClock />
            </div>

            <a href="#" className="footer-top-btn" data-cursor-grow>
              <span>Back to top</span>
              <span className="footer-top-btn__arrow" aria-hidden="true">
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
