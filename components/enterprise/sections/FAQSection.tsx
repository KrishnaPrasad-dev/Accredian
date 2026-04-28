"use client";

import { useState } from "react";
import { SectionHeading } from "../ui";
import { FAQ_CATEGORIES } from "../enterprise-data";

export function FAQSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>(FAQ_CATEGORIES[0].name);
  const [openQuestion, setOpenQuestion] = useState<string>(FAQ_CATEGORIES[0].questions[0].q);

  const faqGroup = FAQ_CATEGORIES.find((category) => category.name === selectedCategory) ?? FAQ_CATEGORIES[0];

  return (
    <section id="faqs" className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Frequently Asked Questions" subtitle="Everything your team needs to know" />
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Category Buttons */}
        <div className="space-y-3">
          {FAQ_CATEGORIES.map((category) => (
            <button
              key={category.name}
              type="button"
              aria-pressed={selectedCategory === category.name}
              onClick={() => {
                setSelectedCategory(category.name);
                setOpenQuestion(category.questions[0].q);
              }}
              className={`w-full rounded-xl border px-4 py-4 text-left text-xl font-bold transition ${
                selectedCategory === category.name
                  ? "border-[#2a72da] bg-[#2a72da] text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* FAQ Questions */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-7">
          {faqGroup.questions.map((entry) => {
            const isOpen = openQuestion === entry.q;
            return (
              <article key={entry.q} className="rounded-xl border border-slate-200 p-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 text-left text-xl font-bold text-slate-900"
                  onClick={() => setOpenQuestion((prev) => (prev === entry.q ? "" : entry.q))}
                >
                  {entry.q}
                  <span className="text-2xl text-slate-500">{isOpen ? "-" : "+"}</span>
                </button>
                {isOpen ? <p className="mt-3 text-lg leading-relaxed text-slate-700">{entry.a}</p> : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
