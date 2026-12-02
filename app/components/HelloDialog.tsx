"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

type SendState = "idle" | "sending" | "sent" | "error";

export function HelloDialog({
  open,
  ownerEmail,
  onClose,
}: {
  open: boolean;
  ownerEmail: string;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [visitorEmail, setVisitorEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sendState, setSendState] = useState<SendState>("idle");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const closeOnOutsideClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (panelRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest("[data-hello-trigger]")) return;
      onClose();
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("mousedown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("mousedown", closeOnOutsideClick);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setSendState("idle");
      setErrorText("");
    }
  }, [open]);

  if (!open) return null;

  const sendMessage = async (event: FormEvent) => {
    event.preventDefault();
    if (sendState === "sending") return;

    const trimmedEmail = visitorEmail.trim();
    const trimmedMessage = message.trim();
    if (!trimmedEmail || !trimmedMessage) {
      setSendState("error");
      setErrorText("Email and message both required.");
      return;
    }

    setSendState("sending");
    setErrorText("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(ownerEmail)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: trimmedEmail,
            message: trimmedMessage,
            _subject: `Portfolio hello from ${trimmedEmail}`,
            _template: "table",
          }),
        },
      );

      if (!response.ok) throw new Error("Send failed");
      setSendState("sent");
      setVisitorEmail("");
      setMessage("");
    } catch {
      setSendState("error");
      setErrorText("Could not send. Try again in a sec.");
    }
  };

  return (
    <div
      ref={panelRef}
      className="hello-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p id={titleId} className="hello-kicker">
            New message
          </p>
          <p className="hello-title">Say hello</p>
        </div>
        <button type="button" className="hello-close" onClick={onClose} aria-label="Close">
          Close
        </button>
      </div>

      {sendState === "sent" ? (
        <div className="hello-success">
          <p>Message sent</p>
          <p>I&apos;ll get back to you.</p>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
      ) : (
        <form className="mt-4 space-y-3" onSubmit={sendMessage}>
          <label className="block">
            <span className="hello-label">Your email</span>
            <input
              type="email"
              required
              value={visitorEmail}
              onChange={(event) => setVisitorEmail(event.target.value)}
              placeholder="you@company.com"
              className="hello-field"
              autoComplete="email"
            />
          </label>

          <label className="block">
            <span className="hello-label">Message</span>
            <textarea
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Hey Ismail, about that internship..."
              rows={4}
              className="hello-field resize-none"
            />
          </label>

          {sendState === "error" && <p className="hello-error">{errorText}</p>}

          <button type="submit" disabled={sendState === "sending"} className="hello-submit">
            {sendState === "sending" ? "Sending..." : "Send message"}
          </button>
        </form>
      )}
    </div>
  );
}
