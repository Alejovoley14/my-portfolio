type FooterProps = {
  name: string;
};

export function Footer({ name }: FooterProps) {
  return (
    <footer className="py-8 text-sm text-zinc-500">
      <p>{name}</p>
    </footer>
  );
}
