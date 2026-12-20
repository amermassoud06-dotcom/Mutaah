"use client";

import NavigationItems from "./navigation-items";
import { useEffect, useRef } from "react";

export default function MobileMenu({ sections }) {
  const menu = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (menu.current?.open && !menu.current.contains(event.target)) {
        menu.current.open = false;
      }
    }
    function handleEscape(event) {
      if (event.key !== "Escape" || !menu.current?.open) return;
      menu.current.open = false;
      toggle.current?.focus();
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details className="mobile-menu" ref={menu}>
      <summary aria-label="القائمة" ref={toggle}><span></span><span></span><span></span></summary>
      <nav aria-label="قائمة الهاتف">
        <NavigationItems sections={sections} onNavigate={closeMenu}/>
      </nav>
    </details>
  );
}
