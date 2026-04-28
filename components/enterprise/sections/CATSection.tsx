import Image from "next/image";
import { SectionHeading, Card } from "../ui";
import { AUDIENCE, CAT_STEPS } from "../enterprise-data";

const CAT_IMAGE = "/catV2.svg";

export function CATSection() {
  return (
    <section id="cat" className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Who Should Join */}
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

      {/* CAT Framework */}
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
            <Card key={step.title} className="border-[#2a72da] text-center">
              <p className="text-5xl font-black tracking-tight text-[#2a72da]">{step.title}</p>
              <p className="mt-3 text-lg leading-relaxed text-slate-700">{step.detail}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
