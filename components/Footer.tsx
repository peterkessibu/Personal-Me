import FooterName from "@/components/FooterName";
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
      <FooterName />
    </footer>
  );
}
