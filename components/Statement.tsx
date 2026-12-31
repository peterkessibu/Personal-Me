import Image from "next/image";

export default function Statement() {
  return (
    <section className="statement" aria-label="About Peter">
      <div className="container statement__grid">
        <div>
          <h2 className="statement__head">I’ve shipped LLM products to 1,000+ users.</h2>
          <p className="statement__mint">
            My sales background means I build for what users actually need.
          </p>
          <p className="statement__line">
            I work across Python back ends and Next.js front ends, and I built a self-hosted
            multi-agent platform.
          </p>
        </div>
        <div className="portrait">
          <Image
            src="/images/Hero/image.png"
            alt="Peter Essibu, smiling, in a purple shirt"
            width={747}
            height={747}
            sizes="(max-width: 60rem) 100vw, 560px"
          />
        </div>
      </div>
    </section>
  );
}
