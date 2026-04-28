import Image from "next/image";
import { SectionHeading } from "../ui";
import { PARTNER_LOGOS } from "../enterprise-data";

export function ClientsSection() {
  return (
    <section id="clients" className="mx-auto mt-24 w-full max-w-6xl px-4 sm:px-6">
      <SectionHeading title="Our Proven Partnerships" subtitle="Successful collaborations with the industry's best" />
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
  );
}
