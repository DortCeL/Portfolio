"use client";

import { MailCheck, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

type SendState = "idle" | "sending" | "sent" | "error";

export function ContactForm({ ownerEmail }: { ownerEmail: string }) {
  const [date, setDate] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Dhaka",
    });
    const refresh = () => setDate(format.format(new Date()));
    refresh();
    const timer = window.setInterval(refresh, 60000);
    return () => window.clearInterval(timer);
  }, []);
  const [sendState, setSendState] = useState<SendState>("idle");
  const [errorText, setErrorText] = useState("");

  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sendState === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const trimmedEmail = String(data.get("email") ?? "").trim();
    const trimmedMessage = String(data.get("message") ?? "").trim();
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
            _subject: `Portfolio message from ${trimmedEmail}`,
            _template: "table",
          }),
        },
      );

      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error("Send failed");
      form.reset();
      setSendState("sent");
    } catch {
      setSendState("error");
      setErrorText("Could not send your message. Try again or email me directly.");
    }
  };

  return (
    <form
      className="contact-form postcard"
      onSubmit={sendMessage}
      onInput={() => setSendState("idle")}
    >
      <div className="postmark" aria-hidden>
        <span>Dhaka</span><b>{date}</b><span>Bangladesh</span>
      </div>
      <label>
        Your email
        <input type="email" name="email" required autoComplete="email"
          placeholder="you@example.com" readOnly={sendState === "sending"} />
      </label>
      <label>
        Message
        <textarea name="message" required rows={4} placeholder="What’s on your mind?"
          readOnly={sendState === "sending"} />
      </label>
      <button className="contact-send" type="submit" disabled={sendState === "sending"}>
        {sendState === "sending" ? "Sending..." : "Send message"}
        <Send size={17} aria-hidden />
      </button>
      <p role="status">
        {sendState === "sent" && <span className="sent-mark"><MailCheck size={22} /> Message sent</span>}
        {sendState === "error" && errorText}
      </p>
    </form>
  );
}
