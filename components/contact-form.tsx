"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!values.name || !values.email || !values.message) {
      setError("Please fill in your name, email, and project goals.");
      return;
    }

    setError("");
    setSubmitted(true);
    setValues(initialState);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Name
          <input
            name="name"
            required
            value={values.name}
            onChange={(event) => setValues({ ...values, name: event.target.value })}
            placeholder="Your full name"
          />
        </label>
        <label>
          Email
          <input
            name="email"
            required
            type="email"
            value={values.email}
            onChange={(event) => setValues({ ...values, email: event.target.value })}
            placeholder="you@company.com"
          />
        </label>
        <label>
          Company
          <input
            name="company"
            value={values.company}
            onChange={(event) => setValues({ ...values, company: event.target.value })}
            placeholder="Brand or store name"
          />
        </label>
        <label>
          Project goals
          <textarea
            name="message"
            required
            value={values.message}
            onChange={(event) => setValues({ ...values, message: event.target.value })}
            placeholder="Tell us which product flow you want to showcase or sell."
            rows={6}
          />
        </label>
      </div>
      {error ? <p className="form-error">{error}</p> : null}
      {submitted ? <p className="form-success">Thanks. Your proposal request has been captured for follow-up.</p> : null}
      <button type="submit" className="button button-primary">
        Request Proposal
      </button>
    </form>
  );
}
