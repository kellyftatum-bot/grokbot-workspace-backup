"use client";

import { useEffect, useRef } from "react";

const FORM_ID = "ccd65dc6-1206-4927-b209-539f530ed1be";

export function Newsletter() {
  const ref = useRef<HTMLElement>(null);
  const seen = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://subscribe-forms.beehiiv.com/v3/loader.js";
    script.dataset.beehiivForm = FORM_ID;
    node.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const labelFrames = () => {
      node.querySelectorAll("iframe").forEach((frame) => {
        if (!frame.getAttribute("title")) frame.setAttribute("title", "Newsletter signup");
      });
    };
    labelFrames();
    const observer = new MutationObserver(labelFrames);
    observer.observe(node, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || seen.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          seen.current = true;
          window.gtag?.("event", "newsletter_view");
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="card" id="newsletter" ref={ref} aria-label="Newsletter">
      <h2>Get new county contracts weekly (free)</h2>
      <p>New tools, price changes, and public county contracts, once a week. Free. Unsubscribe anytime.</p>
    </section>
  );
}
