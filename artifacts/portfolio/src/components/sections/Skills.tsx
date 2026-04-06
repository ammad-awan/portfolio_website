import { motion } from "framer-motion";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiTailwindcss, SiJavascript, SiTypescript, SiHtml5, SiRedux, SiPostgresql, SiGit, SiGithub, SiPostman, SiVercel } from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React.js", icon: <SiReact className="text-[#61DAFB]" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" /> },
        { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" /> },
        { name: "TailwindCSS", icon: <SiTailwindcss className="text-[#06B6D4]" /> },
        { name: "Redux", icon: <SiRedux className="text-[#764ABC]" /> },
        { name: "HTML5", icon: <SiHtml5 className="text-[#E34F26]" /> },
        { name: "CSS3", icon: <span className="font-mono font-bold text-[#1572B6]">CSS</span> },
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" /> },
        { name: "Express.js", icon: <SiExpress className="text-foreground" /> },
        { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-[#4169E1]" /> },
        { name: "REST APIs", icon: <span className="font-mono font-bold text-primary">API</span> },
        { name: "Socket.io", icon: <span className="font-mono font-bold text-secondary">WS</span> },
        { name: "JWT", icon: <span className="font-mono font-bold text-accent">JWT</span> },
      ]
    },
    {
      title: "Tools & DevOps",
      skills: [
        { name: "Git", icon: <SiGit className="text-[#F05032]" /> },
        { name: "GitHub", icon: <SiGithub className="text-foreground" /> },
        { name: "VS Code", icon: <span className="text-[#007ACC] font-bold">VS</span> },
        { name: "Postman", icon: <SiPostman className="text-[#FF6C37]" /> },
        { name: "Vercel", icon: <SiVercel className="text-foreground" /> },
        { name: "npm/pnpm", icon: <span className="text-[#CB3837] font-bold">npm</span> },
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 }
    }
  };

  return (
    <section id="skills" className="py-24 relative bg-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="gradient-text">Skills</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 border-border/50"
            >
              <h3 className="text-xl font-bold mb-6 text-center">{category.title}</h3>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                {category.skills.map((skill, sIdx) => (
                  <motion.div 
                    key={sIdx}
                    variants={itemVariants}
                    className="flex flex-col items-center justify-center p-3 bg-card/50 rounded-xl hover:bg-muted transition-colors group cursor-default border border-transparent hover:border-border/50"
                  >
                    <div className="text-3xl mb-2 grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-110">
                      {skill.icon}
                    </div>
                    <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground text-center">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <h3 className="text-xl font-bold mb-6 text-center">Soft Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["Problem Solving", "Team Collaboration", "Agile/Scrum", "Code Review", "Continuous Learning", "Communication"].map((skill, idx) => (
              <span key={idx} className="px-4 py-2 bg-muted/50 border border-border/50 rounded-full text-sm font-medium text-foreground hover:border-primary/50 transition-colors">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
