export function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-border">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-wider2 text-muted-foreground">
          © {new Date().getFullYear()} Akhilesh — All Rights Reserved
        </p>
        <p className="text-xs uppercase tracking-wider2 text-muted-foreground">
          Designed with <span className="text-gold">✦</span> in India
        </p>
      </div>
    </footer>
  );
}
