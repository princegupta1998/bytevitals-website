"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";

type PanelProps = { onClose: () => void };
let panelPromise: Promise<ComponentType<PanelProps>> | null = null;
/** The chat window and its answers load only when someone opens it, so pages stay fast. */
const loadPanel = () => (panelPromise ??= import("./ChatPanel").then((m) => m.default));

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [Panel, setPanel] = useState<ComponentType<PanelProps> | null>(null);
  const btn = useRef<HTMLButtonElement>(null);

  const show = useCallback(async () => {
    const P = await loadPanel();
    setPanel(() => P);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => btn.current?.focus());
  }, []);

  // Open from any link or button with data-open-chat (e.g. "Ask a question").
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement | null)?.closest("[data-open-chat]");
      if (t) { e.preventDefault(); show(); }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [show]);

  return (
    <>
      <button
        ref={btn}
        type="button"
        className={`bvc-fab${open ? " is-open" : ""}`}
        aria-label="Ask a question"
        aria-expanded={open}
        aria-controls="bv-chat"
        onClick={() => (open ? close() : show())}
        onPointerEnter={() => void loadPanel()}
        onFocus={() => void loadPanel()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
          {open
            ? <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            : <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />}
        </svg>
        <span className="bvc-fab-label">Ask us</span>
      </button>
      {open && Panel && <Panel onClose={close} />}
    </>
  );
}
