import { SectionHeading } from "../ui";
import { TRACK_RECORDS } from "../enterprise-data";

export function StatsSection() {
  return (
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
  );
}
