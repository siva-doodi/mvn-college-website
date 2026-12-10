
"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { submitContactEnquiry } from "@/services/contactService";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const validateField = (name, value) => {
  const trimmed = value.trim();

  switch (name) {
    case "name":
      if (!trimmed) return "Full name is required.";
      if (trimmed.length < 2 || trimmed.length > 100) {
        return "Name must contain 2 to 100 characters.";
      }
      if (!/^[\p{L}\p{M} .'-]+$/u.test(trimmed)) {
        return "Please enter a valid name.";
      }
      return "";

    case "email":
      if (!trimmed) return "Email address is required.";
      if (trimmed.length > 150 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return "Please enter a valid email address.";
      }
      return "";

    case "phone": {
      if (!trimmed) return "Phone number is required.";

      const normalized = trimmed.replace(/[\s-]/g, "");

      if (!/^(?:\+91|91)?[6-9]\d{9}$/.test(normalized)) {
        return "Enter a valid 10-digit Indian mobile number.";
      }
      return "";
    }

    case "subject":
      if (!trimmed) return "Please select an enquiry type.";
      if (!["admissions", "academic", "examination", "general"].includes(trimmed)) {
        return "Please select a valid enquiry type.";
      }
      return "";

    case "message":
      if (!trimmed) return "Message is required.";
      if (trimmed.length < 10) {
        return "Message must contain at least 10 characters.";
      }
      if (trimmed.length > 2000) {
        return "Message cannot exceed 2000 characters.";
      }
      return "";

    default:
      return "";
  }
};

const inputClass = (hasError) =>
  `w-full rounded-lg border ${
    hasError ? "border-red-500" : "border-[#e5d8c1]"
  } bg-[#fffdf8] px-4 py-3 text-[13px] text-[#344b48] outline-none transition-all placeholder:text-[#a6aaa5] focus:border-[#075e58] focus:ring-2 focus:ring-[#075e58]/10`;

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFeedback({ type: "", message: "" });

    // Validate fields as the user types after an error is shown
    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validateField(name, value),
      }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;

    setErrors((previous) => ({
      ...previous,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    const newErrors = {};

    Object.keys(initialForm).forEach((field) => {
      const error = validateField(field, form[field]);

      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    setFeedback({ type: "", message: "" });

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...form,
        name: form.name.trim().replace(/\s+/g, " "),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim().replace(/[\s-]/g, ""),
        message: form.message.trim(),
      };

      const response = await submitContactEnquiry(payload);

      setFeedback({
        type: "success",
        message:
          response.message ||
          "Your enquiry has been submitted successfully.",
      });

      setForm(initialForm);
      setErrors({});
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* FULL NAME */}
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-[13px] font-semibold text-[#174e49]"
        >
          Full Name <span className="text-red-500">*</span>
        </label>

        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={100}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass(!!errors.name)}
        />

        {errors.name && (
          <p id="name-error" className="mt-1 text-xs text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      {/* EMAIL AND PHONE */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-[13px] font-semibold text-[#174e49]"
          >
            Email Address <span className="text-red-500">*</span>
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={150}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass(!!errors.email)}
          />

          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-[13px] font-semibold text-[#174e49]"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Enter 10-digit mobile number"
            value={form.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={15}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass(!!errors.phone)}
          />

          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* SUBJECT */}
      <div>
        <label
          htmlFor="subject"
          className="mb-2 block text-[13px] font-semibold text-[#174e49]"
        >
          Subject <span className="text-red-500">*</span>
        </label>

        <select
          id="subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={inputClass(!!errors.subject)}
        >
          <option value="">Select enquiry type</option>
          <option value="admissions">Admissions Enquiry</option>
          <option value="academic">Academic Enquiry</option>
          <option value="examination">Examination Enquiry</option>
          <option value="general">General Enquiry</option>
        </select>

        {errors.subject && (
          <p id="subject-error" className="mt-1 text-xs text-red-600">
            {errors.subject}
          </p>
        )}
      </div>

      {/* MESSAGE */}
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-[13px] font-semibold text-[#174e49]"
        >
          Your Message <span className="text-red-500">*</span>
        </label>

        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={2000}
          placeholder="Write your message here..."
          value={form.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputClass(!!errors.message)} resize-none`}
        />

        <div className="mt-1 flex items-center justify-between">
          {errors.message ? (
            <p id="message-error" className="text-xs text-red-600">
              {errors.message}
            </p>
          ) : (
            <span className="text-xs text-[#89918d]">
              Minimum 10 characters
            </span>
          )}

          <span className="text-xs text-[#89918d]">
            {form.message.length}/2000
          </span>
        </div>
      </div>

      {/* SUCCESS / ERROR MESSAGE */}
      {feedback.message && (
        <div
          role="alert"
          aria-live="polite"
          className={`flex items-start gap-2 rounded-lg p-4 text-sm ${
            feedback.type === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle size={19} className="mt-0.5 shrink-0" />
          ) : (
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
          )}

          <p>{feedback.message}</p>
        </div>
      )}

      {/* SUBMIT BUTTON */}
      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#075e58] px-6 py-3.5 text-[13px] font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#034b46] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {loading ? "Submitting..." : "Send Message"}

        {!loading && <Send size={16} />}
      </button>
    </form>
  );
}
