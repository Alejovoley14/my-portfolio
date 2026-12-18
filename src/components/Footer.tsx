type FooterProps = {
  name: string;
};

export function Footer({ name }: FooterProps) {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto max-w-6xl px-6 text-sm text-muted">
        <p>{name}</p>
      </div>
    </footer>
  );
}
