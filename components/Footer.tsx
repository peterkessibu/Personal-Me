import SocialLinks from "@/components/SocialLinks";
import { email } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__name">Peter Essibu</p>
        <div className="footer__row">
          <a className="footer__mail" href={`mailto:${email}`}>
            {email}
          </a>
          <SocialLinks />
          <p>© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}
