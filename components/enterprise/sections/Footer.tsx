"use client";

import { FormEvent } from "react";
import { FormInput } from "../ui";
import { useEnquiryForm } from "../hooks/useEnquiryForm";

export function Footer() {
  const { formState, submitting, submitMessage, submitType, handleSubmit, updateField } = useEnquiryForm();

  return (
    <footer id="footer" className="mx-auto mt-24 mb-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-12 rounded-3xl border border-slate-200 bg-white px-6 py-10 sm:px-10 lg:grid-cols-[1fr_360px]">
        {/* Left Side - Company Info */}
        <div>
          <p className="text-5xl font-black tracking-tighter text-[#2a72da]">accredian</p>
          <p className="mt-1 text-sm uppercase tracking-[0.24em] text-slate-500">credentials that matter</p>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {/* Company Links */}
            <div>
              <p className="text-3xl font-black text-slate-900">Accredian</p>
              <ul className="mt-4 space-y-3 text-lg text-slate-700">
                <li>About</li>
                <li>Blog</li>
                <li>Why Accredian</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <p className="text-3xl font-black text-slate-900">Contact Us</p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                Email us: enterprise@accredian.com
                <br />
                Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-3xl font-black text-slate-900">Enquire Now</p>
          <p className="mt-1 text-sm text-slate-600">Speak with our advisor</p>

          <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
            <FormInput
              label="Name"
              placeholder="Your name"
              value={formState.name}
              onChange={(value) => updateField("name", value)}
            />
            <FormInput
              label="Email"
              type="email"
              placeholder="your@email.com"
              value={formState.email}
              onChange={(value) => updateField("email", value)}
            />
            <FormInput
              label="Company"
              placeholder="Your company"
              value={formState.company}
              onChange={(value) => updateField("company", value)}
            />
            <FormInput
              label="Message"
              type="textarea"
              placeholder="Tell us about your needs"
              value={formState.message}
              onChange={(value) => updateField("message", value)}
            />

            {submitMessage && (
              <p className={`text-sm ${submitType === "success" ? "text-emerald-600" : "text-red-600"}`}>
                {submitMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[#2a72da] px-3 py-2 text-white font-semibold hover:bg-[#1f64c6] disabled:opacity-50"
            >
              {submitting ? "Sending..." : "Send Enquiry"}
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <p className="mt-12 text-center text-slate-500">© 2024 Accredian. All rights reserved.</p>
    </footer>
  );
}
