import SocialLinks from "@/components/SocialLinks"
import { email } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__row">
          <SocialLinks />
          <p>© {new Date().getFullYear()}</p>
        </div>
      </div>
      <svg className="footer__name" viewBox="0 0 1000 178" role="img" aria-label="Peter Essibu">
        <text x="12" y="150" textLength="976" lengthAdjust="spacingAndGlyphs">
          Peter Essibu
        </text>
      </svg>
    </footer>
  );
}
