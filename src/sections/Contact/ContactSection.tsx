import { useState } from "react";
import "../../styles/ContactSection.css";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck: formData.get("botcheck") === "on",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-section-heading"
    >
      <header className="contact-section-header">
        <p className="contact-section-eyebrow">Let's Connect</p>
        <h2 id="contact-section-heading" className="contact-section-title">
          Contact
        </h2>
      </header>
      <div className="contact-section-container">
        {status === "success" ? (
          <p role="status">Thank you! I'll get back to you soon.</p>
        ) : (
          <form
            id="contact-form"
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <div>
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                value={name}
                autoComplete="name"
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                autoComplete="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="contact-message">Your message for me</label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: "none" }}
            />

            {status === "error" && (
              <p role="alert">
                Something went wrong and your message wasn't sent. Please try
                again in a moment.
              </p>
            )}

            <button type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending..." : "Submit"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
