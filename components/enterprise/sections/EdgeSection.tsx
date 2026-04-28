import Image from "next/image";
import { SectionHeading, Card } from "../ui";
import { EDGE_POINTS, DOMAINS, SEGMENTS, ICON_MAP } from "../enterprise-data";

const EDGE_IMAGE = "/accredian-edge-usp-v3.svg";

export function EdgeSection() {
  return (
    <section id="edge" className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading title="The Accredian Edge" subtitle="Key aspects of our strategic training" />

      {/* Edge Image */}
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

      {/* Edge Points */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {EDGE_POINTS.map((point) => (
          <Card key={point.title}>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#2a72da]">{point.title}</p>
            <p className="mt-2 text-base leading-relaxed text-slate-700">{point.detail}</p>
          </Card>
        ))}
      </div>

      {/* Domain Expertise */}
      <div className="mt-20">
        <SectionHeading title="Our Domain Expertise" subtitle="Specialized programs designed to fuel innovation" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((domain) => {
  const Icon = ICON_MAP[domain.icon];
  return (
    <Card key={domain.name} hover>
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#dbe7fb]">
        <Icon size={24} className="text-[#2a72da]" />
      </div>
      <p className="text-xl font-bold text-slate-900">{domain.name}</p>
    </Card>
  );
})}
        </div>
      </div>

      {/* Course Segmentation */}
      <div className="mt-20">
        <SectionHeading
          title="Tailored Course Segmentation"
          subtitle="Explore custom-fit courses designed to address every professional focus"
        />
        <div className="grid gap-5 lg:grid-cols-4">
          {SEGMENTS.map((segment) => (
            <Card key={segment.title} className="overflow-hidden p-0">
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
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
