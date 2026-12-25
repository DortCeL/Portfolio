"use client";

import { useEffect, useRef, useState } from "react";
import type { Profile } from "../data/types";

// Code 39 patterns for hostnames, including start and stop.
const symbols = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-.*";
const patterns = [
  0x034,0x121,0x061,0x160,0x031,0x130,0x070,0x025,0x124,0x064,
  0x109,0x049,0x148,0x019,0x118,0x058,0x00d,0x10c,0x04c,0x01c,
  0x103,0x043,0x142,0x013,0x112,0x052,0x007,0x106,0x046,0x016,
  0x181,0x0c1,0x1c0,0x091,0x190,0x0d0,0x085,0x184,0x094,
];

function barcode(host: string) {
  let x = 10;
  let d = "";
  for (const letter of "*" + host + "*") {
    const pattern = patterns[symbols.indexOf(letter)];
    for (let i = 0; i < 9; i++) {
      const width = pattern & (256 >> i) ? 2 : 1;
      if (i % 2 === 0) d += `M${x} 0h${width}v40h-${width}Z`;
      x += width;
    }
    x++;
  }
  return { d, width: x + 10 };
}

export function Colophon({ profile }: { profile: Profile }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [host, setHost] = useState("");
  const help = "Try whoami, stack, time or grid.";
  const [answer, setAnswer] = useState(help);
  const [grid, setGrid] = useState(false);
  useEffect(() => {
    setHost(location.hostname.toUpperCase());
    const shortcut = (event: KeyboardEvent) => {
      if (event.code !== "Backquote" || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof HTMLElement && event.target.closest("input,textarea,[contenteditable],dialog")) return;
      event.preventDefault();
      dialog.current?.showModal();
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const bars = barcode(host);
  return <>
    <button className="barcode" type="button" aria-label="Open portfolio terminal"
      onClick={() => dialog.current?.showModal()}>
      <svg viewBox={`0 0 ${bars.width} 40`} preserveAspectRatio="none" aria-hidden>
        <path fill="currentColor" d={bars.d} />
      </svg>
    </button>
    {grid && <button className="grid-guide" onClick={() => setGrid(false)}>Hide grid</button>}
    <dialog ref={dialog} className="mini-terminal" aria-label="Portfolio terminal">
      <button type="button" onClick={() => dialog.current?.close()}>Close</button>
      <strong>alif@dhaka ~</strong>
      <p role="status">{answer}</p>
      <form onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        const command = String(new FormData(form).get("command")).trim().toLowerCase();
        form.reset();
        switch (command) {
          case "whoami": setAnswer(profile.fullName + " / " + profile.role); break;
          case "stack": setAnswer(profile.skills.join(", ")); break;
          case "time": setAnswer(new Date().toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })); break;
          case "grid": setGrid(!grid); dialog.current?.close(); break;
          default: setAnswer(help);
        }
      }}>
        &gt; <input name="command" aria-label="Command" autoComplete="off" autoFocus />
      </form>
    </dialog>
  </>;
}
