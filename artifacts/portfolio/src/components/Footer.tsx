export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xl font-bold font-mono tracking-tighter text-muted-foreground">
            &lt;Hamza /&gt;
          </div>
          
          <div className="text-sm text-muted-foreground text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} Muhammad Hamza. All rights reserved.</p>
            <p className="mt-1">Built with React, TailwindCSS & Framer Motion.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
