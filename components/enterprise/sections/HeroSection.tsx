import Image from "next/image";
import { Button } from "../ui";

const HERO_POINTS = ["Tailored Solutions", "Industry Insights", "Expert Guidance"];

export function HeroSection() {
  return (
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
            {HERO_POINTS.map((point) => (
              <div key={point} className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-full border border-emerald-500 text-emerald-600">
                  ✓
                </span>
                {point}
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Button href="#footer">Enquire Now</Button>
          </div>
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
  );
}
