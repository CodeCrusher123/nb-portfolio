import { useState } from "react";
import "../../styles/ContactSection.css";
import { GithubIcon } from "../../icons/GitHubIcon";
import { LinkedinIcon } from "../../icons/LinkedIn";

type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_ADDRESS = "your-email@example.com";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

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

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-section-heading"
    >
      <div className="contact-section-container">
        <header className="section-header">
          <p className="section-eyebrow">Let's Connect</p>
          <h2 id="contact-section-heading" className="section-title">
            Contact
          </h2>
          <p className="contact-lead">
            Open to junior frontend roles (React / TypeScript) and freelance
            builds.
          </p>
        </header>

        <div className="contact-body">
          {status === "success" ? (
            <p role="status" className="contact-success">
              Thank you! I'll get back to you soon.
            </p>
          ) : (
            <form
              id="contact-form"
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="form-field">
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

              <div className="form-field">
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

              <div className="form-field">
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
                <p role="alert" className="form-error">
                  Something went wrong and your message wasn't sent. Please try
                  again in a moment.
                </p>
              )}

              <button type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending..." : "Submit"}
              </button>
            </form>
          )}

          <aside
            className="contact-social"
            aria-label="Contact details and links"
          >
            <h3 className="contact-social-title">Elsewhere</h3>
            <ul className="contact-social-list">
              <li>
                <a
                  href="https://github.com/CodeCrusher123"
                  target="_blank"
                  rel="noreferrer"
                >
                  <GithubIcon />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/nilakesh-barman/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <LinkedinIcon />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/your-handle"
                  target="_blank"
                  rel="noreferrer"
                >
                  X / Twitter
                </a>
              </li>
            </ul>

            <div className="contact-meta">
              <p>Assam, India (IST / UTC+5:30)</p>
              <p>Usually replies within 24 hours.</p>
              <button
                type="button"
                className="contact-copy-btn"
                onClick={handleCopyEmail}
              >
                {copied ? "Email copied!" : "Copy email"}
              </button>
            </div>
          </aside>
        </div>

        <footer className="contact-footer">
          <p>© {new Date().getFullYear()} Nilakesh Barman</p>
          <a href="#top" className="contact-back-to-top">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
