type SectionHeadingProps = {
  index: string;
  title: string;
};

export function SectionHeading({ index, title }: SectionHeadingProps) {
  return (
    <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance text-heading md:text-5xl">
      <span className="mb-3 block text-xs font-extrabold tracking-[0.16em] text-blue-soft">
        {index}
      </span>
      {title}
    </h2>
  );
}
