import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter, FaInstagram, FaBehance } from "react-icons/fa6";
import FooterCTA from "@/app/_components/FooterCTA";

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <FooterCTA />

        <div className="footer-footer">
          <div className="footer-link-list">
            <p className="footer-copyright">©MoSalam, {currentYear}.</p>
            <div className="footer-socials">
              <a
                data-cursor-grow
                href="https://www.instagram.com/og.salam/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                data-cursor-grow
                href="https://x.com/mo_abdulsalam1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
              >
                <FaXTwitter />
              </a>
              <a
                data-cursor-grow
                href="https://www.linkedin.com/in/abdulsalam-mohammed-06084a174/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a
                data-cursor-grow
                href="https://www.behance.net/abdulsamohamme2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance"
              >
                <FaBehance />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
