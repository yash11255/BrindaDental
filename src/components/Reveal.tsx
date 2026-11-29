"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = "[data-reveal],[data-reveal-stagger],[data-reveal-img]";

/** Scroll reveals for elements marked data-reveal / data-reveal-stagger / data-reveal-img.
 *  - Content stays visible without JS or with reduced motion (the .js-reveal gate is never added).
 *  - A MutationObserver picks up sections that stream in after hydration (e.g. async server components).
 *  - Failsafe: anything still hidden after 2.5s is revealed, so nothing can stay invisible. */
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("js-reveal");

    const show = (el: Element) => el.classList.add("is-in");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    const watch = (scope: ParentNode) => {
      scope.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.classList.contains("is-in")) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) requestAnimationFrame(() => show(el));
        else io.observe(el);
      });
    };
    watch(document);

    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => {
        if (!(n instanceof Element)) return;
        if (n.matches(SELECTOR)) watch(n.parentElement ?? document);
        else watch(n);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Elements far below the fold still reveal via the observer; this only catches edge cases
    // (e.g. a hidden element inside a horizontally scrolled container).
    const failsafe = window.setTimeout(() => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.2) show(el);
      });
    }, 2500);

    return () => { io.disconnect(); mo.disconnect(); clearTimeout(failsafe); };
  }, [pathname]);
  return null;
}
