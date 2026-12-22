type SectionHeadingProps = {
  id: string;
  title: string;
};

export function SectionHeading({ id, title }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className="section-title mb-12 text-center text-4xl font-semibold tracking-tight sm:text-5xl"
    >
      {title}
    </h2>
  );
}
