import Image from "next/image";
import { education, roles } from "@/lib/experience";

function Employer({ logo, name, dates, place }: { logo: string; name: string; dates: string; place?: string }) {
  return (
    <div className="role__who">
      <Image src={logo} alt="" width={56} height={56} />
      <div>
        <p className="role__company">{name}</p>
        <p className="role__dates">{dates}</p>
        {place ? <p className="role__place">{place}</p> : null}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2>Where I’ve worked</h2>
        <ol className="roles">
          {roles.map((role) => (
            <li key={role.company} className="role">
              <Employer logo={role.logo} name={role.company} dates={role.dates} place={role.place} />
              <div className="role__what">
                <h3>{role.title}</h3>
                {role.about ? <p className="role__about">{role.about}</p> : null}
                {role.summary ? <p className="role__summary">{role.summary}</p> : null}
                <ul>
                  {role.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {role.more ? (
                  <details className="more">
                    <summary>More from {role.company}</summary>
                    <ul>
                      {role.more.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </details>
                ) : null}
              </div>
            </li>
          ))}
          <li className="role">
            <Employer logo={education.logo} name={education.company} dates={education.dates} />
            <div className="role__what">
              <h3>{education.title}</h3>
              <p className="role__about">{education.detail}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
