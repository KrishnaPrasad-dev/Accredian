"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import {
  Lightbulb,
  Zap,
  Users,
  Database,
  Settings,
  Globe,
  TrendingUp,
} from "lucide-react";
import {
  AUDIENCE,
  CAT_STEPS,
  DELIVERY_STEPS,
  DOMAINS,
  EDGE_POINTS,
  FAQ_CATEGORIES,
  NAV_ITEMS,
  PARTNER_LOGOS,
  SEGMENTS,
  TESTIMONIALS,
  TRACK_RECORDS,
} from "./enterprise-data";
import { useActiveSection } from "./use-active-section";

const HERO_PRIMARY_IMAGE = "/imagehuman.png";
const HERO_SECONDARY_IMAGE = "/acc.webp";
const EDGE_IMAGE = "/accredian-edge-usp-v3.svg";
const CAT_IMAGE = "/catV2.svg";

const ICON_MAP: Record<string, React.ReactNode> = {
  Lightbulb: <Lightbulb className="h-8 w-8 text-[#2a72da]" />,
  Zap: <Zap className="h-8 w-8 text-[#2a72da]" />,
  Users: <Users className="h-8 w-8 text-[#2a72da]" />,
  Database: <Database className="h-8 w-8 text-[#2a72da]" />,
  Settings: <Settings className="h-8 w-8 text-[#2a72da]" />,
  Globe: <Globe className="h-8 w-8 text-[#2a72da]" />,
  TrendingUp: <TrendingUp className="h-8 w-8 text-[#2a72da]" />,
};

type EnquiryForm = {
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

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">{title}</h2>
      <p className="mt-4 text-lg text-slate-700">{subtitle}</p>
    </div>
  );
}

export function EnterprisePage() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>(FAQ_CATEGORIES[0].name);
  const [openQuestion, setOpenQuestion] = useState<string>(FAQ_CATEGORIES[0].questions[0].q);
  const [formState, setFormState] = useState<EnquiryForm>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitType, setSubmitType] = useState<"success" | "error" | null>(null);

  const faqGroup = FAQ_CATEGORIES.find((category) => category.name === selectedCategory) ?? FAQ_CATEGORIES[0];

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  }

  function validateForm(values: EnquiryForm) {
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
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

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/98 backdrop-blur">
        <div className="mx-auto flex h-24 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#home" className="leading-none" onClick={() => setMenuOpen(false)}>
            <p className="text-3xl font-black tracking-tighter text-[#2a72da]">accredian</p>
            <p className="mt-0.5 text-xs uppercase tracking-[0.24em] text-slate-400">credentials that matter</p>
          </a>

          <button
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold lg:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Open navigation"
          >
            Menu
          </button>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={activeSection === item.id ? "page" : undefined}
                className={`border-b-2 pb-2 text-sm font-semibold transition ${
                  activeSection === item.id
                    ? "border-[#2a72da] text-[#2a72da]"
                    : "border-transparent text-slate-700 hover:text-slate-950"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {menuOpen ? (
          <div className="border-t border-slate-200 bg-white p-4 lg:hidden">
            <nav className="grid gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`rounded-md px-2 py-2 text-sm font-semibold ${
                    activeSection === item.id ? "bg-blue-50 text-[#2a72da]" : "text-slate-700"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <main>
        <section id="home" className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-[2rem] bg-[#dfe6ef] lg:grid-cols-[1.1fr_1fr]">
            <div className="px-8 py-12 sm:px-12 sm:py-16">
              <h1 className="max-w-xl text-4xl font-black leading-tight text-slate-950 sm:text-6xl">
                Next-Gen <span className="text-[#2a72da]">Expertise</span>
                <br />
                For Your <span className="text-[#2a72da]">Enterprise</span>
              </h1>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-slate-700 sm:text-2xl">
                Cultivate high-performance teams through expert learning.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold text-slate-700 sm:text-base">
                {[
                  "Tailored Solutions",
                  "Industry Insights",
                  "Expert Guidance",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <span className="grid h-6 w-6 place-items-center rounded-full border border-emerald-500 text-emerald-600">
                      ✓
                    </span>
                    {point}
                  </div>
                ))}
              </div>
              <a
                href="#footer"
                className="mt-10 inline-flex rounded-xl bg-[#2a72da] px-8 py-4 text-xl font-bold text-white shadow-md transition hover:bg-[#1f64c6]"
              >
                Enquire Now
              </a>
            </div>

            <div className="relative min-h-[320px] overflow-hidden bg-[radial-gradient(circle_at_20%_20%,#ffffff_0%,#d7e0ec_40%,#c5d2e3_100%)] px-6 py-8 sm:px-10 sm:py-10">
              <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_10%,rgba(42,114,218,0.14)_100%)]" />
              <div className="absolute left-6 top-6 rounded-2xl border border-white/70 bg-white/65 px-4 py-3 shadow-lg backdrop-blur-sm sm:left-8 sm:top-8">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-[#2a72da]">Enterprise Learning</p>
                <p className="mt-1 max-w-xs text-lg font-bold text-slate-900">Program design that creates measurable impact.</p>
              </div>
              <div className="absolute bottom-6 right-6 rounded-2xl border border-white/70 bg-white/60 px-4 py-3 shadow-lg backdrop-blur-sm sm:bottom-8 sm:right-8">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-[#2a72da]">Trusted by teams</p>
                <p className="mt-1 text-sm text-slate-700">Real people, real outcomes.</p>
              </div>
              <div className="absolute inset-x-8 bottom-8 top-20 rounded-[2rem] border border-white/80 bg-white/40 p-4 shadow-2xl backdrop-blur-sm sm:inset-x-10 sm:bottom-10 sm:top-24">
                <div className="relative h-full min-h-[220px] flex items-center justify-center">
                  <Image
                    src="/imagehuman.png"
                    alt="Enterprise Learning Professionals"
                    width={340}
                    height={260}
                    className="object-contain drop-shadow-lg"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="stats" className="mx-auto mt-24 w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading title="Our Track Record" subtitle="The numbers behind our success" />
          <div className="grid gap-10 md:grid-cols-3">
            {TRACK_RECORDS.map((item) => (
              <article key={item.value} className="text-center">
                <div className="mx-auto inline-flex rounded-full bg-[#dbe7fb] px-10 py-3 text-4xl font-black text-[#2a72da]">
                  {item.value}
                </div>
                <p className="mx-auto mt-5 max-w-xs text-xl leading-relaxed text-slate-800">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="clients" className="mx-auto mt-24 w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            title="Our Proven Partnerships"
            subtitle="Successful collaborations with the industry's best"
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.name}
                className="grid min-h-28 place-items-center rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-sm"
              >
                {partner.src ? (
                  <div className="relative h-12 w-full max-w-[130px]">
                    <Image
                      src={partner.src}
                      alt={partner.name}
                      fill
                      sizes="130px"
                      className="object-contain object-center"
                    />
                  </div>
                ) : (
                  <p className="text-2xl font-black tracking-tight text-slate-700">{partner.name}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="edge" className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="The Accredian Edge" subtitle="Key aspects of our strategic training" />
          <div className="mb-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="relative h-56 sm:h-72">
              <Image
                src={EDGE_IMAGE}
                alt="Accredian edge illustration"
                fill
                sizes="100vw"
                className="object-contain object-center"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EDGE_POINTS.map((point) => (
              <article key={point.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-[#2a72da]">{point.title}</p>
                <p className="mt-2 text-base leading-relaxed text-slate-700">{point.detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-20">
            <SectionHeading title="Our Domain Expertise" subtitle="Specialized programs designed to fuel innovation" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {DOMAINS.map((domain) => (
                <article key={domain.name} className="rounded-2xl border border-slate-200 bg-white px-5 py-7 text-center shadow-sm hover:shadow-md hover:border-[#2a72da]/30 transition">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#dbe7fb]">
                    {ICON_MAP[domain.icon]}
                  </div>
                  <p className="text-xl font-bold text-slate-900">{domain.name}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <SectionHeading
              title="Tailored Course Segmentation"
              subtitle="Explore custom-fit courses designed to address every professional focus"
            />
            <div className="grid gap-5 lg:grid-cols-4">
              {SEGMENTS.map((segment) => (
                <article key={segment.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="relative h-48 w-full">
                    <Image
                      src={segment.image}
                      alt={segment.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="px-5 py-6 text-center">
                    <p className="text-3xl font-black tracking-tight text-[#2a72da]">{segment.title}</p>
                    <p className="mt-3 text-lg leading-relaxed text-slate-700">{segment.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="cat" className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-[#2a72da] px-8 py-10 text-white sm:px-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_2fr]">
              <div>
                <p className="text-xl font-semibold">Who Should Join?</p>
                <h3 className="mt-4 text-5xl font-black leading-tight">Strategic Skill Enhancement</h3>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {AUDIENCE.map((audience) => (
                  <article key={audience.title} className="rounded-xl bg-white/8 p-5 backdrop-blur-sm">
                    <p className="text-3xl font-black">{audience.title}</p>
                    <p className="mt-2 text-lg text-blue-100">{audience.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-20 rounded-[2rem] bg-[#e8eef7] px-8 py-14 sm:px-10">
            <SectionHeading title="The CAT Framework" subtitle="Our proven approach to learning excellence" />
            <div className="mb-10 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <div className="relative h-52 sm:h-72">
                <Image
                  src={CAT_IMAGE}
                  alt="CAT framework visual"
                  fill
                  sizes="100vw"
                  className="object-contain object-center"
                />
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {CAT_STEPS.map((step) => (
                <article key={step.title} className="rounded-2xl border border-[#2a72da] bg-white p-7 text-center">
                  <p className="text-5xl font-black tracking-tight text-[#2a72da]">{step.title}</p>
                  <p className="mt-3 text-lg leading-relaxed text-slate-700">{step.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto mt-24 w-full max-w-6xl px-4 sm:px-6">
          <SectionHeading
            title="How We Deliver Results That Matter"
            subtitle="A structured three-step approach to skill development"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {DELIVERY_STEPS.map((step, index) => (
              <article key={step.title} className="rounded-2xl border border-[#84b2f7] bg-[#e8eef7] p-7">
                <p className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2a72da] text-base font-black text-[#2a72da]">
                  {index + 1}
                </p>
                <p className="mt-4 text-3xl font-black text-slate-900">{step.title}</p>
                <p className="mt-3 text-lg leading-relaxed text-slate-700">{step.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faqs" className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Frequently Asked Questions" subtitle="Everything your team needs to know" />
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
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

        <section id="testimonials" className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Testimonials from Our Partners" subtitle="What our clients are saying" />
          <div className="grid gap-5 lg:grid-cols-2">
            {TESTIMONIALS.map((testimonial) => (
              <article key={testimonial.company} className="rounded-2xl border border-slate-200 bg-white p-8">
                <p className="text-5xl font-black tracking-tighter text-[#2a72da]">{testimonial.company}</p>
                <p className="mt-4 text-xl leading-relaxed text-slate-700">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 overflow-hidden rounded-[2rem] bg-[#2a72da] p-8 text-white sm:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_300px] lg:items-center">
              <div>
                <p className="text-4xl font-black sm:text-5xl">Want to Learn More About Our Training Solutions?</p>
                <p className="mt-3 text-xl text-blue-100">Get expert guidance for your team&apos;s success.</p>
              </div>
              <a
                href="#footer"
                className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-xl font-black text-[#2a72da]"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer id="footer" className="mx-auto mt-24 mb-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 rounded-3xl border border-slate-200 bg-white px-6 py-10 sm:px-10 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="text-5xl font-black tracking-tighter text-[#2a72da]">accredian</p>
            <p className="mt-1 text-sm uppercase tracking-[0.24em] text-slate-500">credentials that matter</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-3xl font-black text-slate-900">Accredian</p>
                <ul className="mt-4 space-y-3 text-lg text-slate-700">
                  <li>About</li>
                  <li>Blog</li>
                  <li>Why Accredian</li>
                </ul>
              </div>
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

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-3xl font-black text-slate-900">Enquire Now</p>
            <p className="mt-1 text-sm text-slate-600">Speak with our advisor</p>
            <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
              <input
                required
                placeholder="Name"
                value={formState.name}
                onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
              />
              <input
                required
                type="email"
                placeholder="Email"
                value={formState.email}
                onChange={(event) => setFormState((prev) => ({ ...prev, email: event.target.value }))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
              />
              <input
                required
                placeholder="Company"
                value={formState.company}
                onChange={(event) => setFormState((prev) => ({ ...prev, company: event.target.value }))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
              />
              <textarea
                required
                rows={3}
                placeholder="Message"
                value={formState.message}
                onChange={(event) => setFormState((prev) => ({ ...prev, message: event.target.value }))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-[#2a72da] px-4 py-3 text-lg font-bold text-white transition hover:bg-[#1f64c6] disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
              {submitMessage ? (
                <p className={`text-sm ${submitType === "error" ? "text-red-600" : "text-emerald-700"}`}>
                  {submitMessage}
                </p>
              ) : null}
            </form>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-slate-600">
          Copyright 2026 Accredian A Brand of FullStack Education Pvt Ltd. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
