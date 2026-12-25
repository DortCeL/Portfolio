"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

type SendState = "idle" | "sending" | "sent" | "error";

export function ContactForm({ ownerEmail }: { ownerEmail: string }) {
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
      className="contact-form"
      onSubmit={sendMessage}
      onInput={() => setSendState("idle")}
    >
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
        {sendState === "sent" && "Message sent. I’ll get back to you soon."}
        {sendState === "error" && errorText}
      </p>
    </form>
  );
}
