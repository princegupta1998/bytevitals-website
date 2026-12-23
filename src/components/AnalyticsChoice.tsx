"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { analyticsEnabled, choose, pageView, watchChoice } from "@/lib/analytics";
import styles from "./AnalyticsChoice.module.css";

export default function AnalyticsChoice() {
  const path = usePathname();
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const control = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (analyticsEnabled()) return watchChoice((choice) => {
      setEnabled(true);
      setAllowed(choice === "accepted");
      setOpen(choice === null);
    });
  }, []);
  useEffect(() => { pageView(); }, [path]);

  if (!enabled) return null;
  function decide(accept: boolean) {
    choose(accept ? "accepted" : "declined");
    setAllowed(accept);
    setOpen(false);
    control.current?.focus({ preventScroll: true });
  }
  return (
    <>
      <button ref={control} aria-expanded={open} aria-controls="analytics-choice"
        onClick={() => { setOpen(true); requestAnimationFrame(() => panel.current?.focus({ preventScroll: true })); }}>
        Privacy settings
      </button>
      {open && (
        <aside className={styles.panel} id="analytics-choice" aria-labelledby="analytics-title" ref={panel} tabIndex={-1}>
          <strong id="analytics-title">Optional analytics</strong>
          <p>May we use Google Analytics cookies to measure page visits, contact clicks and enquiries? <a href="/privacy">Privacy policy</a></p>
          <div className={styles.actions}>
            <button onClick={() => decide(false)}>{allowed ? "Withdraw consent" : "Decline"}</button>
            <button onClick={() => decide(true)}>{allowed ? "Keep enabled" : "Accept"}</button>
          </div>
        </aside>
      )}
    </>
  );
}
