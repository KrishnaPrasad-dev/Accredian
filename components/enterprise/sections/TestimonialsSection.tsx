import { SectionHeading, Button, Card } from "../ui";
import { TESTIMONIALS } from "../enterprise-data";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto mt-24 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Testimonials from Our Partners" subtitle="What our clients are saying" />

      {/* Testimonials Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        {TESTIMONIALS.map((testimonial) => (
          <Card key={testimonial.company}>
            <p className="text-5xl font-black tracking-tighter text-[#2a72da]">{testimonial.company}</p>
            <p className="mt-4 text-xl leading-relaxed text-slate-700">
              &ldquo;{testimonial.quote}&rdquo;
            </p>
          </Card>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-16 overflow-hidden rounded-[2rem] bg-[#2a72da] p-8 text-white sm:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px] lg:items-center">
          <div>
            <p className="text-4xl font-black sm:text-5xl">Want to Learn More About Our Training Solutions?</p>
            <p className="mt-3 text-xl text-blue-100">Get expert guidance for your team&apos;s success.</p>
          </div>
          <Button href="#footer" variant="secondary">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
