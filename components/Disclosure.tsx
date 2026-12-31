"use client";

import { useId, useState, type CSSProperties } from "react";
import { Plus } from "lucide-react";

/** A button that unfolds a list: the panel opens, then its lines settle in one after another. */
export default function Disclosure({ label, items }: { label: string; items: string[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={`fold${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="fold__button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <span className="fold__icon" aria-hidden>
          <Plus size={18} />
        </span>
        {label}
      </button>
      <div id={id} className="fold__panel" inert={!open}>
        <div className="fold__clip">
          <ul>
            {items.map((item, index) => (
              <li key={item} style={{ "--i": index } as CSSProperties}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
