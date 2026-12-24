const routes = [
  ["Specialist agent", "Answers from your files, cites the page"],
  ["Specialist agent", "Uses tools over MCP"],
  ["Any change outside the app", "Waits for your approval"],
];

/** How Crew hands work from the coordinator to specialist agents. */
export default function CrewDiagram() {
  return (
    <figure className="flex h-full flex-col justify-center rounded-lg bg-plum p-6 text-white sm:p-8">
      <div className="rounded-md bg-white px-4 py-3 text-plum">
        <p className="font-semibold">Coordinating agent</p>
        <p className="text-sm">Sorts incoming work</p>
      </div>
      <ul className="ml-6 border-l-2 border-white/40">
        {routes.map(([name, role], index) => (
          <li
            key={role}
            className={`relative pt-4 pl-8 before:absolute before:left-0 before:w-6 before:border-t-2 before:border-white/40 before:top-[calc(50%+0.5rem)] ${
              index === routes.length - 1
                ? "after:absolute after:top-[calc(50%+0.625rem)] after:bottom-0 after:-left-0.5 after:w-0.5 after:bg-plum"
                : ""
            }`}
          >
            <div
              className={`rounded-md border-2 px-4 py-3 ${
                index === routes.length - 1
                  ? "border-dashed border-white/60"
                  : "border-white/25"
              }`}
            >
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-white/80">{role}</p>
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="sr-only">
        A coordinating agent hands tasks to specialist agents; external changes
        wait for approval.
      </figcaption>
    </figure>
  );
}
