"use client";

import Image from "next/image";
import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { company, emailSettings } from "@/app/data/site";
import teamPhoto from "../../../public/assets/team.jpg";
import { panel, PrimaryButton, Section, SectionHeading } from "./ui";

// Accepts Indian and international numbers with spaces, dashes or brackets,
// e.g. "98765 43210", "+91 98765 43210", "+44 (20) 7946 0958".
// Returns the number without separators, or null if invalid.
const normalisePhone = (value) => {
  const phone = value.replace(/[\s\-().]/g, "");
  return /^\+?\d{8,15}$/.test(phone) ? phone : null;
};

// Returns what is wrong with a field, or "" if it is fine
const checks = {
  from_name: (value) =>
    value.length < 2 || !/\p{L}/u.test(value) ? "Please enter your name." : "",
  from_email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? ""
      : "Please enter a valid email address.",
  phone_number: (value) =>
    value && !normalisePhone(value)
      ? "Please enter a valid phone number, or leave it empty."
      : "",
  message: (value) =>
    value.length < 10
      ? "Please tell us a little more (at least 10 characters)."
      : "",
};

const Field = ({ name, label, hint, error, onChange, ...input }) => (
  <FieldWrapper>
    <label htmlFor={name}>
      {label} {hint && <span>{hint}</span>}
    </label>
    <Input
      id={name}
      name={name}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${name}-error` : undefined}
      onChange={() => onChange(name)}
      {...input}
    />
    {error && <FieldError id={`${name}-error`}>{error}</FieldError>}
  </FieldWrapper>
);

export const Contact = () => {
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  // "idle", "sending", "sent" or "failed"
  const [status, setStatus] = useState("idle");

  const clearError = (name) => {
    if (errors[name]) setErrors({ ...errors, [name]: "" });
    if (status !== "sending") setStatus("idle");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (status === "sending") return;

    const fields = form.current.elements;
    const found = {};
    for (const [name, check] of Object.entries(checks)) {
      fields[name].value = fields[name].value.trim();
      const error = check(fields[name].value);
      if (error) found[name] = error;
    }
    setErrors(found);

    const firstWrong = Object.keys(found)[0];
    if (firstWrong) {
      fields[firstWrong].focus();
      return;
    }

    const phone = fields.phone_number;
    phone.value = normalisePhone(phone.value) ?? "";

    setStatus("sending");
    emailjs
      .sendForm(
        emailSettings.serviceId,
        emailSettings.templateId,
        form.current,
        emailSettings.publicKey
      )
      .then(
        () => {
          form.current?.reset();
          setStatus("sent");
        },
        () => setStatus("failed")
      );
  };

  return (
    <Section id="contact">
      <Card>
        <Photo data-aos="fade-right">
          <Image
            src={teamPhoto}
            alt="The TJF Motion Pictures crew on set with a camera and clapperboard"
            fill
            placeholder="blur"
            sizes="(max-width: 900px) 100vw, 560px"
          />
        </Photo>
        <Body data-aos="fade-up" data-aos-delay="100">
          <SectionHeading>Get in touch</SectionHeading>
          <Email href={`mailto:${company.email}`}>{company.email}</Email>
          <Form ref={form} onSubmit={handleSubmit} noValidate>
            <Field
              name="from_name"
              label="Name"
              autoComplete="name"
              error={errors.from_name}
              onChange={clearError}
            />
            <Pair>
              <Field
                name="from_email"
                label="Email"
                type="email"
                autoComplete="email"
                error={errors.from_email}
                onChange={clearError}
              />
              <Field
                name="phone_number"
                label="Phone"
                hint="(optional)"
                type="tel"
                autoComplete="tel"
                error={errors.phone_number}
                onChange={clearError}
              />
            </Pair>
            <Field
              as="textarea"
              name="message"
              label="Message"
              rows={4}
              error={errors.message}
              onChange={clearError}
            />
            <PrimaryButton type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send message"}
            </PrimaryButton>
            <Status role="status">
              {status === "sent" &&
                "Message sent. Thank you, we'll be in touch."}
              {status === "failed" &&
                `Your message wasn't sent. Please try again, or email ${company.email}.`}
            </Status>
          </Form>
        </Body>
      </Card>
    </Section>
  );
};

const Card = styled.div`
  ${panel}
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr);
  border-radius: var(--radius);
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Photo = styled.div`
  position: relative;

  img {
    object-fit: cover;
    object-position: left;
  }

  @media (max-width: 900px) {
    aspect-ratio: 16 / 10;
  }
`;

const Body = styled.div`
  padding: clamp(24px, 4vw, 52px);

  h2 {
    margin-bottom: 8px;
  }
`;

const Email = styled.a`
  display: inline-block;
  margin-bottom: 24px;
  overflow-wrap: anywhere;
`;

const Form = styled.form`
  display: grid;
  gap: 18px;
`;

const Pair = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
  align-items: start;
  gap: 18px;
`;

const FieldWrapper = styled.div`
  display: grid;
  gap: 6px;
  min-width: 0;

  label {
    font-size: 16px;
    font-weight: 500;
  }

  span {
    color: var(--text-soft);
    font-weight: 400;
  }
`;

const Input = styled.input`
  width: 100%;
  min-height: 50px;
  padding: 12px 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: var(--radius-small);
  background: rgba(8, 11, 30, 0.45);
  resize: vertical;

  &[aria-invalid="true"] {
    border-color: var(--red-bright);
  }
`;

const FieldError = styled.p`
  color: #ffb3a7;
  font-size: 15px;
`;

const Status = styled.p`
  &:empty {
    display: none;
  }
`;
