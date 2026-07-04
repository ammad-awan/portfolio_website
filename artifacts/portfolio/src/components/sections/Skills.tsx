import { motion } from "framer-motion";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiJavascript, SiHtml5, SiRedux, SiGit, SiGithub, SiPostman, SiVercel, SiCss, SiVite, SiMysql, SiSocketdotio, SiJsonwebtokens, SiNpm } from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React.js", icon: <SiReact className="h-8 w-8 text-[#61DAFB]" /> },
        { name: "JavaScript", icon: <SiJavascript className="h-8 w-8 text-[#F7DF1E]" /> },
        { name: "Redux", icon: <SiRedux className="h-8 w-8 text-[#764ABC]" /> },
        { name: "HTML5", icon: <SiHtml5 className="h-8 w-8 text-[#E34F26]" /> },
        { name: "CSS3", icon: <SiCss className="h-8 w-8 scale-110 text-[#1572B6]" /> },
        { name: "Vite", icon: <SiVite className="h-8 w-8 scale-110 text-[#646CFF]" /> },
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs className="h-8 w-8 text-[#339933]" /> },
        { name: "Express.js", icon: <SiExpress className="h-8 w-8 text-[#000000] dark:text-[#ffffff]" /> },
        { name: "MongoDB", icon: <SiMongodb className="h-8 w-8 text-[#47A248]" /> },
        { name: "MySQL", icon: <SiMysql className="h-8 w-8 text-[#4479A1]" /> },
        { name: "REST APIs", icon: <TbApi className="h-8 w-8 scale-110 text-[#2563EB] dark:text-[#93C5FD]" /> },
        { name: "Socket.io", icon: <SiSocketdotio className="h-8 w-8 scale-110 text-[#111827] dark:text-[#F3F4F6]" /> },
        { name: "JWT", icon: <SiJsonwebtokens className="h-8 w-8 scale-110 text-[#F59E0B] dark:text-[#FBBF24]" /> },
      ]
    },
    {
      title: "Tools & DevOps",
      skills: [
        { name: "Git", icon: <SiGit className="h-8 w-8 text-[#F05032]" /> },
        { name: "GitHub", icon: <SiGithub className="h-8 w-8 text-[#181717] dark:text-[#ffffff]" /> },
        { name: "VS Code", icon: <VscVscode className="h-8 w-8 text-[#007ACC]" /> },
        { name: "Postman", icon: <SiPostman className="h-8 w-8 text-[#FF6C37]" /> },
        { name: "Vercel", icon: <SiVercel className="h-8 w-8 text-[#000000] dark:text-[#ffffff]" /> },
        { name: "npm", icon: <SiNpm className="h-8 w-8 text-[#CB3837]" /> },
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
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.25 }
    }
  };

  return (
    <section id="skills" className="relative bg-muted/10 py-24">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Technical <span className="gradient-text">Skills</span></h2>
          <div className="mx-auto h-1 w-20 rounded-full bg-primary" />
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 items-start md:grid-cols-3">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card h-fit self-start rounded-2xl border-border/50 p-6"
            >
              <h3 className="mb-6 text-center text-xl font-bold">{category.title}</h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap justify-center gap-4"
              >
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    variants={itemVariants}
                    className="group flex min-h-[124px] w-[calc(50%-0.5rem)] min-w-[126px] max-w-[170px] cursor-default flex-col items-center justify-center rounded-xl border border-transparent bg-card/50 p-3 text-center transition-colors hover:border-border/50 hover:bg-muted"
                  >
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl border border-border/60 bg-background/80 shadow-sm transition-transform duration-300 group-hover:scale-110">
                      {skill.icon}
                    </div>
                    <span className="text-center text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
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
          className="mx-auto mt-16 max-w-4xl"
        >
          <h3 className="mb-6 text-center text-xl font-bold">Soft Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {["Problem Solving", "Team Collaboration", "Agile/Scrum", "Code Review", "Continuous Learning", "Communication"].map((skill, idx) => (
              <span key={idx} className="rounded-full border border-border/50 bg-muted/50 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
