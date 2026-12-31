import Organiser from "@/components/Organiser";
import { email } from "@/lib/site";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__light" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="container hero__grid">
        <div className="hero__text">
          <h1>Peter Essibu</h1>
          <p className="lead">
            AI engineer in Accra, building agents and RAG products that people use.
          </p>
          <div className="actions">
            <a className="btn btn--primary" href={`mailto:${email}`}>
              Email me
            </a>
            <a className="btn" href="#work">
              See the work
            </a>
          </div>
        </div>
        <Organiser />
      </div>
    </section>
  );
}
