"use client";

import { useState, type CSSProperties } from "react";
import { compartments } from "@/lib/organiser";

const tints = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

/** A pill organiser holding seven projects. Lifting a lid raises that project's label. */
export default function Organiser() {
  const [open, setOpen] = useState(0);
  const item = compartments[open];
  const external = item.link.href.startsWith("http");

  return (
    <div className="stage" style={{ "--at": open } as CSSProperties}>
      <div className="org" role="group" aria-label="Seven projects, one per compartment">
        <span className="org__shade" aria-hidden />
        {compartments.map((project, index) => (
          <div
            key={project.name}
            className={`box${index === open ? " is-open" : ""}`}
            style={{ "--i": index, "--t": `var(--p-${tints[index]})` } as CSSProperties}
          >
            <i className="box__pool" />
            <i className="box__floor" />
            <i className="box__back" />
            <i className="box__left" />
            <i className="box__right" />
            <i className="box__front" />
            <button
              type="button"
              className="lid"
              aria-pressed={index === open}
              aria-label={project.name}
              onClick={() => setOpen(index)}
            >
              <span className="lid__top" aria-hidden>
                {project.name[0]}
              </span>
              <span className="lid__under" aria-hidden />
              <span className="lid__tab" aria-hidden />
            </button>
          </div>
        ))}
      </div>
      <div className="rise" aria-live="polite">
        <div className="slip" key={item.name}>
          <p className="slip__name">{item.name}</p>
          {item.line ? <p className="slip__line">{item.line}</p> : null}
          {item.stamp ? <p className="stamp">Built {item.stamp}</p> : null}
          <a
            className="slip__link"
            href={item.link.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
          >
            {item.link.label}
          </a>
          <span className="slip__stub" aria-hidden />
        </div>
      </div>
      <p className="stage__hint">Lift a lid to see what’s inside.</p>
    </div>
  );
}
