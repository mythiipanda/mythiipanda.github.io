"use client";

import { useEffect } from "react";

export default function ScrollFx() {
  useEffect(() => {
    const shell = document.querySelector(".nav-shell");
    const onScroll = () => {
      shell?.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const menu = document.querySelector<HTMLDetailsElement>(".menu");
    const onPointerDown = (event: PointerEvent) => {
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu?.open) menu.open = false;
    };
    const onMenuClick = (event: MouseEvent) => {
      if (!menu) return;
      if ((event.target as Element).closest("a")) menu.open = false;
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    menu?.addEventListener("click", onMenuClick);

    const targets = document.querySelectorAll("[data-reveal]");
    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
      );
      targets.forEach((t) => observer?.observe(t));
    } else {
      targets.forEach((t) => t.classList.add("is-in"));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      menu?.removeEventListener("click", onMenuClick);
      observer?.disconnect();
    };
  }, []);

  return null;
}
