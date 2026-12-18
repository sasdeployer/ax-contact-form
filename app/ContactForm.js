"use client";

import { useState } from "react";
import { validateContact, LIMITS } from "@/lib/validate.mjs";

const EMPTY = { name: "", email: "", subject: "", message: "" };

function Field({ id, label, type = "text", multiline, value, error, touched, onChange, onBlur, maxLength }) {
  const Tag = multiline ? "textarea" : "input";
  const showError = touched && error;
  return (
    <div className={`field${showError ? " invalid" : ""}`}>
      <Tag
        id={id}
        name={id}
        type={multiline ? undefined : type}
        rows={multiline ? 5 : undefined}
        placeholder=" "
        value={value}
        maxLength={maxLength}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={showError ? "true" : "false"}
        aria-describedby={showError ? `${id}-error` : undefined}
        autoComplete={id === "email" ? "email" : id === "name" ? "name" : "off"}
      />
      <label htmlFor={id}>{label}</label>
      {showError && (
        <p className="error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [feedback, setFeedback] = useState("");
  const [serverErrors, setServerErrors] = useState({});

  const errors = { ...validateContact(values), ...serverErrors };

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setServerErrors((s) => ({ ...s, [name]: undefined }));
    if (status === "success" || status === "error") setStatus("idle");
  };
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  async function onSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const clientErrors = validateContact(values);
    if (Object.keys(clientErrors).length > 0) {
      setStatus("error");
      setFeedback("Please fix the highlighted fields.");
      return;
    }
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("success");
        setFeedback("Thanks! Your message has been sent.");
        setValues(EMPTY);
        setTouched({});
      } else {
        setServerErrors(data.errors || {});
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please check the form and try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("We couldn't reach the server. Check your connection and try again.");
    }
  }

  const sending = status === "sending";
  const common = { onChange, onBlur };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="row">
        <Field id="name" label="Name" value={values.name} error={errors.name} touched={touched.name} maxLength={LIMITS.name.max} {...common} />
        <Field id="email" label="Email" type="email" value={values.email} error={errors.email} touched={touched.email} maxLength={LIMITS.email.max} {...common} />
      </div>
      <Field id="subject" label="Subject" value={values.subject} error={errors.subject} touched={touched.subject} maxLength={LIMITS.subject.max} {...common} />
      <Field id="message" label="Message" multiline value={values.message} error={errors.message} touched={touched.message} maxLength={LIMITS.message.max} {...common} />
      <div className="counter">{values.message.trim().length} / {LIMITS.message.max}</div>

      <button type="submit" className="submit" disabled={sending} aria-busy={sending}>
        {sending && <span className="spinner" aria-hidden="true" />}
        {sending ? "Sending…" : "Send message"}
      </button>

      <div aria-live="polite">
        {feedback && (status === "success" || status === "error") && (
          <p className={`banner ${status}`} role={status === "error" ? "alert" : "status"}>
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
