import React from "react";
import waveWide from "../assets/decor/wave-wide.webp";

/**
 * A deliberate, full-width seam between two stacked sections.
 *
 * Rather than a plain gap, this drops the contour-line artwork in as a
 * flat horizontal band exactly on the boundary — cropped tight, tinted
 * to the brand palette, and centered in its own row so it reads as a
 * designed transition rather than a leftover image floating in a
 * corner. `flip` mirrors it so consecutive dividers on one page don't
 * repeat identically.
 */
export default function SectionDivider({
  flip = false,
  tone = "brand",
}: {
  flip?: boolean;
  tone?: "brand" | "ink";
}) {
  return (
    <div className={`section-divider section-divider--${tone}`} aria-hidden="true">
      <span className="section-divider__dot" />
      <img
        src={waveWide}
        alt=""
        className="section-divider__art"
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      />
      <span className="section-divider__dot" />
    </div>
  );
}
