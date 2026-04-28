interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">{title}</h2>
      <p className="mt-4 text-lg text-slate-700">{subtitle}</p>
    </div>
  );
}
