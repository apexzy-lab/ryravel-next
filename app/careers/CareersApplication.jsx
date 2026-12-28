"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./careers.module.css";

const roles = [
  ["content", "Content Producer and Distribution Coordinator"],
  ["ops", "Operations and Delivery Coordinator"],
  ["sales", "Sales Development Associate"],
];

export default function CareersApplication() {
  const [role, setRole] = useState("");
  const [token, setToken] = useState("");
  const [securityReady, setSecurityReady] = useState(false);
  const [sending, setSending] = useState(false);
  const [received, setReceived] = useState("");
  const [error, setError] = useState("");
  const mount = useRef(null);
  const widget = useRef(null);

  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("role");
    if (roles.some(([id]) => id === selected)) setRole(selected);
  }, []);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/turnstile", { cache: "no-store" }).then((response) => response.json()).then((config) => {
      if (cancelled) return;
      if (!config.enabled || !config.siteKey) { setError("The security check is temporarily unavailable. Please try again later."); return; }
      setSecurityReady(true);
      const render = () => {
        if (cancelled || !mount.current || !window.turnstile || widget.current !== null) return;
        widget.current = window.turnstile.render(mount.current, { sitekey: config.siteKey, theme: "auto", action: "careers_application", callback: setToken, "expired-callback": () => setToken(""), "error-callback": () => setToken("") });
      };
      if (window.turnstile) render();
      else {
        let script = document.getElementById("ryravel-turnstile-script");
        if (!script) { script = document.createElement("script"); script.id = "ryravel-turnstile-script"; script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; script.async = true; script.addEventListener("error", () => setError("The security check could not load. Please try again later."), { once: true }); document.head.appendChild(script); }
        script.addEventListener("load", render, { once: true });
      }
    }).catch(() => setError("The security check is temporarily unavailable. Please try again later."));
    return () => { cancelled = true; if (window.turnstile && widget.current !== null) window.turnstile.remove(widget.current); widget.current = null; };
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (!token) { setError("Complete the security check before sending your application."); return; }
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const payload = Object.fromEntries(new FormData(form));
    payload.role = role;
    payload.turnstileToken = token;
    setSending(true);
    try {
      const response = await fetch("/api/careers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || !result.received) throw new Error(result.error || "We could not receive your application. Please try again.");
      setReceived(result.reference);
    } catch (failure) {
      setError(failure.message || "We could not receive your application. Please try again.");
      if (window.turnstile && widget.current !== null) window.turnstile.reset(widget.current);
      setToken("");
    } finally { setSending(false); }
  }

  if (received) return <div className={styles.success} role="status"><h3>Thank you. <em>Your application is in.</em></h3><p>We received your application under reference {received}. If your work fits the role, we will be in touch to arrange a first conversation.</p></div>;
  return <form className={styles.form} onSubmit={submit}>
    <div className={styles.honeypot} aria-hidden="true"><label htmlFor="career-website">Website</label><input id="career-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
    <label>Full name<input name="name" type="text" required maxLength={120} autoComplete="name" /></label>
    <label>Email<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
    <label>City and country<input name="city" type="text" required maxLength={140} /></label>
    <label>Phone <small>(optional)</small><input name="phone" type="tel" maxLength={60} autoComplete="tel" /></label>
    <label className={styles.full}>Role<select value={role} onChange={(event) => setRole(event.target.value)} required><option value="">Select a role</option>{roles.map(([id, title]) => <option value={id} key={id}>{title}</option>)}</select></label>
    <label>Link to your work<input name="work" type="url" placeholder="Portfolio, reel or Drive folder" required maxLength={500} /></label>
    <label>LinkedIn or CV link <small>(optional)</small><input name="linkedin" type="url" maxLength={500} /></label>
    <label className={styles.full}>Pick one piece of work from your link. What is one choice you made in it, and why?<textarea name="choice" required maxLength={1600} rows={5} /></label>
    <p className={`${styles.formNote} ${styles.full}`}>We use your details only to review your application. Read our <Link href="/privacy">privacy notice</Link>.</p>
    <div className={styles.full} ref={mount} />
    {error && <p className={`${styles.error} ${styles.full}`} role="alert">{error}</p>}
    <div className={styles.full}><button className={styles.button} type="submit" disabled={sending || !securityReady || !token}>{sending ? "Sending…" : "Send my application"}</button></div>
  </form>;
}
