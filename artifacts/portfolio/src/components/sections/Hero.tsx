import { useEffect, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { Terminal, Download, ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const portraitShape: CSSProperties = {
  borderRadius: "48% 52% 45% 55% / 58% 42% 58% 42%",
};

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Junior MERN Stack Developer";
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        setIsTypingComplete(true);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0 bg-grid-pattern opacity-50" />
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px] mix-blend-screen" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-secondary/20 blur-[120px] mix-blend-screen" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.3fr_0.7fr] xl:grid-cols-[1.35fr_0.65fr] xl:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center lg:pr-6 lg:text-left xl:pr-10"
          >
            <span className="mb-6 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Terminal className="mr-2 h-4 w-4" />
              Available for Hire
            </span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-4 text-5xl font-extrabold tracking-tight leading-[0.95] md:text-7xl sm:text-6xl lg:whitespace-nowrap"
            >
              Hi, I&apos;m <span className="gradient-text inline-block whitespace-nowrap">Ammad u din</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6 h-12 sm:h-16"
            >
              <h2 className="font-mono text-2xl text-muted-foreground md:text-4xl sm:text-3xl">
                <span className="text-primary">&gt;</span> {text}
                <span className={`ml-1 inline-block h-8 w-3 bg-primary ${isTypingComplete ? 'animate-pulse' : ''}`} />
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground lg:mx-0 md:text-xl"
            >
              I build dynamic, full-stack web applications. From intuitive frontends to robust backends, I transform ideas into impactful digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <Button
                size="lg"
                className="group h-14 w-full bg-primary px-8 text-base text-primary-foreground hover:bg-primary/90 sm:w-auto"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Projects
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button asChild size="lg" variant="outline" className="group h-14 w-full border-border px-8 text-base hover:bg-muted sm:w-auto">
                <a href="/Ammad-u-din-MERN-Stack-CV.pdf" download>
                  <Download className="mr-2 h-5 w-5 transition-transform group-hover:-translate-y-1" />
                  Download CV
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-16 flex items-center justify-center gap-6 text-muted-foreground lg:justify-start"
            >
              <a href="https://github.com/ammad-awan" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary">
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="https://linkedin.com/in/ammad-u-din-01432a3b6" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary">
                <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="mailto:ammadawan.dev@gmail.com" className="transition-colors hover:text-primary">
                <Mail className="h-6 w-6" />
                <span className="sr-only">Email</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative mx-auto h-[34rem] w-full max-w-[28rem] justify-self-center lg:justify-self-end"
          >
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 1, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
                style={portraitShape}
              >
                <div className="absolute inset-[-1.25rem] border border-primary/20 bg-primary/5 shadow-[0_0_80px_rgba(var(--primary),0.12)]" style={portraitShape} />
                <div className="absolute inset-[-0.5rem] border border-dashed border-secondary/30 opacity-70" style={portraitShape} />
              </motion.div>

              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 blur-3xl" />

              <motion.div
                animate={{ scale: [1, 1.015, 1], rotate: [-0.35, 0.35, -0.35] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full overflow-hidden border border-border/60 bg-card/85 p-4 shadow-2xl backdrop-blur-xl"
                style={portraitShape}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.16),_transparent_52%)]" />
                <div className="absolute inset-x-10 top-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                <div className="relative h-full overflow-hidden border border-border/60 bg-background/70" style={portraitShape}>
                  <Avatar className="h-full w-full" style={portraitShape}>
                    <AvatarImage
                      src="/profile-portrait.jpg"
                      alt="Ammad u din portrait"
                      className="h-full w-full object-cover object-top"
                    />
                    <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 text-4xl font-bold text-foreground" style={portraitShape}>
                      AuD
                    </AvatarFallback>
                  </Avatar>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 dark:ring-white/5" />
                  <motion.div
                    animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute right-4 top-10 h-14 w-14 rounded-full border border-primary/25 bg-background/70 backdrop-blur-sm"
                  />
                  <motion.div
                    animate={{ y: [0, 7, 0], x: [0, -4, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-14 left-4 h-10 w-10 rounded-full border border-secondary/25 bg-background/70 backdrop-blur-sm"
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
