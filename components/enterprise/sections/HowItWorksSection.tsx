import { SectionHeading, Card } from "../ui";
import { DELIVERY_STEPS } from "../enterprise-data";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mx-auto mt-24 w-full max-w-6xl px-4 sm:px-6">
      <SectionHeading
        title="How We Deliver Results That Matter"
        subtitle="A structured three-step approach to skill development"
      />
      <div className="grid gap-6 md:grid-cols-3">
        {DELIVERY_STEPS.map((step, index) => (
          <Card key={step.title} className="bg-[#e8eef7] border-[#84b2f7]">
            <p className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2a72da] text-base font-black text-[#2a72da]">
              {index + 1}
            </p>
            <p className="mt-4 text-3xl font-black text-slate-900">{step.title}</p>
            <p className="mt-3 text-lg leading-relaxed text-slate-700">{step.detail}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
