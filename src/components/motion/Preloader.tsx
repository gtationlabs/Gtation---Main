"use client";

import { useEffect } from "react";
import { site } from "@/content/site";

const STORAGE_KEY = "gt-preloaded";

/**
 * Brand-letter preloader, first visit per session only. The animation is pure CSS so it
 * runs before hydration; an inline script hides it straight away for repeat visits and for
 * reduced motion, so it never delays those page loads.
 */
export function Preloader() {
  const letters = site.name.toUpperCase().split("");

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* storage unavailable: preloader simply shows again next time */
    }
  }, []);

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("${STORAGE_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.preloaded="1"}}catch(e){}`,
        }}
      />
      <div aria-hidden className="preloader">
        <div className="preloader-letters">
          {letters.map((l, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.06}s` }}>
              {l}
            </span>
          ))}
        </div>
        <div className="preloader-panels">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ animationDelay: `${0.6 + i * 0.07}s` }} />
          ))}
        </div>
      </div>
    </>
  );
}
