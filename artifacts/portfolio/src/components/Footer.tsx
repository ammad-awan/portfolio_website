export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
        <div className="font-mono text-lg font-semibold tracking-tight text-foreground">
          <span className="text-primary">{"<"}</span>
          Ammad u din
          <span className="text-primary">{" />"}</span>
        </div>
      </div>

          <div className="text-sm text-muted-foreground text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Ammad u din. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
