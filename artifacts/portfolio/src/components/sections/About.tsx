import { motion } from "framer-motion";
import { Code2, Database, Layout, Server } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const stats = [
    { label: "Full-stack Projects", value: "3+" },
    { label: "Internship", value: "1" },
    { label: "Technologies", value: "10+" },
    { label: "Lines of Code", value: "10k+" },
  ];

  const features = [
    {
      icon: <Layout className="w-6 h-6 text-primary" />,
      title: "Frontend Development",
      description: "Building responsive, accessible, and interactive user interfaces using React, TailwindCSS, and modern JS/TS."
    },
    {
      icon: <Server className="w-6 h-6 text-secondary" />,
      title: "Backend Development",
      description: "Creating robust RESTful APIs and server logic using Node.js and Express."
    },
    {
      icon: <Database className="w-6 h-6 text-accent" />,
      title: "Database Design",
      description: "Modeling data and optimizing queries with MongoDB and basic PostgreSQL."
    },
    {
      icon: <Code2 className="w-6 h-6 text-primary" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and well-documented code following best practices."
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
                I'm a Junior MERN Stack Developer currently honing my skills as an intern at OZ Developers. I specialize in building dynamic, end-to-end web applications that solve real-world problems.
              </p>
              <p>
                My journey in tech is driven by a deep curiosity and a relentless desire to learn. I don't just write code; I craft digital experiences. Whether it's designing a complex database schema in MongoDB, building a robust API with Express, or creating a seamless, interactive UI with React, I am committed to delivering high-quality products.
              </p>
              <p>
                I thrive in collaborative environments, embrace Agile methodologies, and am always eager to tackle new challenges and contribute to impactful projects.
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
                  <div className="p-3 bg-muted rounded-lg inline-block mb-4">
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
