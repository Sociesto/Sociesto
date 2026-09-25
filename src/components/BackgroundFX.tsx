import React, { useEffect, useState } from "react";
import waveWide from "../assets/decor/wave-wide.webp";

/**
 * Fixed, full-viewport decorative layer: a single faint line-art wave
 * anchored top-left and mirrored bottom-right, so the background reads
 * as a deliberate corner treatment without competing with page content.
 * Purely visual — sits behind all page content (z-index handled in
 * index.css), rendered once at the app root so it's consistent across
 * every route, and skipped entirely for users who prefer reduced motion.
 *
 * The wave image is a large decorative PNG that adds nothing to first
 * paint, so it's mounted a beat after everything else and fetched at
 * low priority — it was previously loading at the same priority as the
 * actual hero image and competing with it for bandwidth on the very
 * first load.
 */
export default function BackgroundFX() {
  const [showLines, setShowLines] = useState(false);

  useEffect(() => {
    const id = window.requestIdleCallback
      ? window.requestIdleCallback(() => setShowLines(true), { timeout: 1500 })
      : window.setTimeout(() => setShowLines(true), 400);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(id as number);
      else window.clearTimeout(id as number);
    };
  }, []);

  return (
    <div className="bg-fx" aria-hidden="true">
      {showLines && (
        <>
          <img src={waveWide} alt="" decoding="async" className="bg-fx__line bg-fx__line--wide" />
          <img src={waveWide} alt="" decoding="async" className="bg-fx__line bg-fx__line--wide-bottom" />
        </>
      )}
    </div>
  );
}
