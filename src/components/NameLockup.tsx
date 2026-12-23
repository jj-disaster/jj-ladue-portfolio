"use client";

import { useState } from "react";

const OLD_WORD = "LADUE";
const NEW_WORD = "DISASTER";

/**
 * The Work page centrepiece: "JJ / LADUE" in all caps, centred. Hover or
 * keyboard focus draws an underscore after "JJ" and flips the bottom word,
 * letter by letter, into "DISASTER" (jj_disaster). On touch, a tap pins it.
 * The full name is exposed to assistive tech regardless of visual state.
 */
export default function NameLockup() {
  const [pinned, setPinned] = useState(false);

  return (
    <h1 className="lockup" id="work-name">
      <button
        type="button"
        className="lockup__toggle"
        aria-pressed={pinned}
        aria-label="JJ LaDue, also known as jj_disaster"
        onClick={() => setPinned((p) => !p)}
      >
        <span className="lockup__line lockup__jj" aria-hidden="true">
          JJ
          <span className="lockup__cursor" />
        </span>
        <span className="lockup__word" aria-hidden="true">
          <span className="lockup__w lockup__w--old">
            {OLD_WORD.split("").map((ch, i) => (
              <span key={i} className="lockup__ch" style={{ "--i": i } as React.CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
          <span className="lockup__w lockup__w--new">
            {NEW_WORD.split("").map((ch, i) => (
              <span key={i} className="lockup__ch" style={{ "--i": i } as React.CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        </span>
      </button>
    </h1>
  );
}
