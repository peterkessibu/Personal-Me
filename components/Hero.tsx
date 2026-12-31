import Organiser from "@/components/Organiser";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__light" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="container hero__inner">
        <h1 className="visually-hidden">Peter Essibu, AI engineer in Accra</h1>
        <Organiser />
      </div>
    </section>
  );
}
