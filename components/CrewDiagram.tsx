"use client";

import { useState } from "react";

/** How Crew hands work out, with the approval step left for the visitor to try. */
export default function CrewDiagram() {
  const [approved, setApproved] = useState(false);

  return (
    <div className="crew">
      <div className="slip crew__lead">
        <p className="slip__name">Coordinating agent</p>
        <p className="slip__line">Sorts incoming work, hands out tasks</p>
      </div>
      <div className="crew__pair">
        <div className="slip">
          <p className="slip__name">Specialist</p>
          <p className="slip__line">Answers from your files, cites the page</p>
        </div>
        <div className="slip">
          <p className="slip__name">Specialist</p>
          <p className="slip__line">Wants to use a tool outside the app</p>
          <div className="crew__gate" aria-live="polite">
            {approved ? (
              <p className="stamp">Approved by you</p>
            ) : (
              <p className="stamp stamp--wait">Waiting for you</p>
            )}
          </div>
          <button type="button" className="btn btn--small" onClick={() => setApproved(!approved)}>
            {approved ? "Ask me again" : "Approve"}
          </button>
        </div>
      </div>
    </div>
  );
}
