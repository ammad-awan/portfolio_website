import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace(/.*\#/, "");
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const themeButtonLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <div
          className={`rounded-[1.6rem] border backdrop-blur-xl transition-all duration-300 ${
            isScrolled
              ? "border-border/60 bg-background/88 shadow-lg shadow-black/5 dark:shadow-black/30"
              : "border-border/30 bg-background/70 shadow-md shadow-black/5"
          }`}
        >
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
           <Link href="/" className="group flex items-center gap-3">
              <div className="text-xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                <span className="font-mono">
                  <span className="text-primary/80 group-hover:text-primary">{"<"}</span>
                  <span className="mx-1 font-semibold">Ammad u din</span>
                  <span className="text-primary/80 group-hover:text-primary">{" />"}</span>
                </span>
              </div>
            </Link>

            <div className="hidden md:flex md:items-center md:gap-3">
              <div className="flex items-center gap-1 rounded-full border border-border/50 bg-muted/20 p-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-background/80 hover:text-foreground"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <Button
                variant="ghost"
                size="icon"
                aria-label={themeButtonLabel}
                title={themeButtonLabel}
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="h-10 w-10 rounded-full border border-border/50 bg-background/75 text-muted-foreground shadow-sm hover:bg-muted hover:text-foreground"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              <Button
                onClick={(e) => {
                  e.preventDefault();
                  const elem = document.getElementById("contact");
                  elem?.scrollIntoView({ behavior: "smooth" });
                }}
                className="ml-1 rounded-full bg-primary px-5 text-primary-foreground shadow-sm shadow-primary/20 hover:bg-primary/90"
              >
                Hire Me
              </Button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <Button
                variant="ghost"
                size="icon"
                aria-label={themeButtonLabel}
                title={themeButtonLabel}
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="h-10 w-10 rounded-full border border-border/50 bg-background/75 text-muted-foreground shadow-sm hover:bg-muted hover:text-foreground"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="h-10 w-10 rounded-full border border-border/50 bg-background/75 text-foreground shadow-sm hover:bg-muted"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-t border-border/40 bg-background/95 md:hidden"
              >
                <div className="space-y-2 px-4 py-4 sm:px-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="block rounded-xl border border-border/40 bg-muted/20 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted/50"
                    >
                      {link.name}
                    </a>
                  ))}
                  <Button
                    className="mt-2 w-full rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20 hover:bg-primary/90"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsMobileMenuOpen(false);
                      const elem = document.getElementById("contact");
                      elem?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Hire Me
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
