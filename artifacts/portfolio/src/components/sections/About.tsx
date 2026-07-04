import { motion } from "framer-motion";
import { Code2, Database, Layout, Server } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const stats = [
    { label: "Full-stack Projects", value: "4+" },
    { label: "Professional Experiences", value: "2" },
    { label: "Technologies", value: "12+" },
    { label: "Lines of Code", value: "10k+" },
  ];

  const features = [
    {
      icon: <Layout className="w-6 h-6 text-[#2563eb] dark:text-[#60a5fa]" />,
      title: "Frontend Development",
      description: "Building polished, responsive, and accessible interfaces with React and modern UI practices."
    },
    {
      icon: <Server className="w-6 h-6 text-[#7c3aed] dark:text-[#c4b5fd]" />,
      title: "Backend Development",
      description: "Designing secure APIs and server-side logic with Node.js, Express, and clean architecture."
    },
    {
      icon: <Database className="w-6 h-6 text-[#0f766e] dark:text-[#5eead4]" />,
      title: "Database Design",
      description: "Structuring scalable data models and efficient queries across MongoDB and SQLite."
    },
    {
      icon: <Code2 className="w-6 h-6 text-[#ea580c] dark:text-[#fdba74]" />,
      title: "Clean Code",
      description: "Writing maintainable, testable, and production-ready code with attention to detail."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="gradient-text">Me</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Passionate Developer & Problem Solver</h3>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                I'm a MERN stack developer based in Pakistan, currently working onsite at OZ Developers and building practical web applications that solve real business problems.
              </p>
              <p>
                My work blends thoughtful interface design with solid backend engineering. I enjoy shaping clean user experiences, building dependable APIs, and organizing data in ways that stay simple to maintain as products grow.
              </p>
              <p>
                I value collaboration, clear communication, and continuous improvement, and I bring that mindset into every project I join.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-xl bg-muted/30 border border-border/50">
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="p-3 bg-muted/70 rounded-lg inline-flex items-center justify-center mb-4 border border-border/50">
                    {feature.icon}
                  </div>
                  <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
