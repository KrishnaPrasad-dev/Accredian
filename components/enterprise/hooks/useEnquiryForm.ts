"use client";

import { FormEvent, useState } from "react";

export type EnquiryForm = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const INITIAL_FORM: EnquiryForm = {
  name: "",
  email: "",
  company: "",
  message: "",
};

export function useEnquiryForm() {
  const [formState, setFormState] = useState<EnquiryForm>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitType, setSubmitType] = useState<"success" | "error" | null>(null);

  function validateForm(values: EnquiryForm): string {
    if (!values.name.trim() || !values.email.trim() || !values.company.trim() || !values.message.trim()) {
      return "Please fill all form fields.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      return "Please enter a valid email address.";
    }

    if (values.message.trim().length < 10) {
      return "Please add a slightly longer message so our team can help better.";
    }

    return "";
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setSubmitMessage("");
    setSubmitType(null);

    const validationError = validateForm(formState);
    if (validationError) {
      setSubmitType("error");
      setSubmitMessage(validationError);
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          company: formState.company.trim(),
          message: formState.message.trim(),
        }),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        setSubmitType("error");
        setSubmitMessage(payload.message ?? "Could not submit form.");
      } else {
        setSubmitType("success");
        setSubmitMessage(payload.message ?? "Thanks! We will get back to you shortly.");
        setFormState(INITIAL_FORM);
      }
    } catch {
      setSubmitType("error");
      setSubmitMessage("Network issue. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function updateField(field: keyof EnquiryForm, value: string) {
    setFormState((prev) => ({ ...prev, [field]: value }));
  }

  function reset() {
    setFormState(INITIAL_FORM);
    setSubmitMessage("");
    setSubmitType(null);
  }

  return {
    formState,
    submitting,
    submitMessage,
    submitType,
    handleSubmit,
    updateField,
    reset,
  };
}
