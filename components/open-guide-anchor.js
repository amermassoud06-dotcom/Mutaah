"use client";

import { useEffect } from "react";

export default function OpenGuideAnchor() {
  useEffect(() => {
    function reveal() {
      const key = window.location.hash.slice(1);
      if (!["motivation-letter","personal-statement","recommendation-letter"].includes(key)) return;
      const panel = document.getElementById(key);
      if (!(panel instanceof HTMLDetailsElement)) return;
      panel.open = true;
      panel.scrollIntoView({block:"start"});
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return null;
}
