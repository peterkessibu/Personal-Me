import Image from "next/image";
import { education, roles } from "@/lib/experience";

function Logo({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={56}
      height={56}
      className="h-14 w-14 shrink-0 rounded-md bg-white object-contain p-1"
    />
  );
}

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
          Experience
        </h2>
        <ol className="mt-10 space-y-14">
          {roles.map((role) => (
            <li
              key={role.company}
              className="grid gap-5 md:grid-cols-[18rem_1fr] md:gap-10 lg:gap-14"
            >
              <div className="flex gap-4">
                <Logo src={role.logo} />
                <div>
                  <p className="text-lg font-semibold">{role.company}</p>
                  <p className="text-sm leading-relaxed text-muted">{role.dates}</p>
                  {role.place ? (
                    <p className="text-sm leading-relaxed text-muted">{role.place}</p>
                  ) : null}
                </div>
              </div>
              <div className="max-w-[72ch]">
                <h3 className="font-display text-2xl font-bold tracking-tight text-balance">
                  {role.title}
                </h3>
                {role.about ? <p className="mt-2 text-muted">{role.about}</p> : null}
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-primary">
                  {role.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {role.more ? (
                  <details className="group mt-2">
                    <summary className="inline-flex min-h-11 cursor-pointer list-none items-center font-semibold text-primary underline decoration-2 underline-offset-4 hover:text-foreground [&::-webkit-details-marker]:hidden">
                      <span className="group-open:hidden">
                        More about {role.company}
                      </span>
                      <span className="hidden group-open:inline">Show less</span>
                    </summary>
                    <ul className="mt-1 list-disc space-y-2 pl-5 leading-relaxed marker:text-primary">
                      {role.more.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </details>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <h2 className="mt-20 font-display text-4xl font-bold tracking-tight md:text-5xl">
          Education
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-[18rem_1fr] md:gap-10 lg:gap-14">
          <div className="flex gap-4">
            <Logo src={education.logo} />
            <div>
              <p className="text-lg leading-snug font-semibold">{education.company}</p>
              <p className="text-sm leading-relaxed text-muted">{education.dates}</p>
            </div>
          </div>
          <div className="max-w-[72ch]">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              {education.title}
            </h3>
            <p className="mt-2 leading-relaxed">{education.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
