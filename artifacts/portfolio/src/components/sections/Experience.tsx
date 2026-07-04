import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Experience() {
  const experiences = [
    {
      company: "OZ Developers",
      role: "Junior MERN Stack Developer Intern",
      date: "January 2026 - Present",
      location: "Onsite",
      responsibilities: [
        "Developing full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js)",
        "Building scalable and secure RESTful APIs with Express.js and Node.js",
        "Creating responsive, accessible React.js frontends with modern UI libraries",
        "Working with MongoDB for efficient data modeling, aggregation, and complex queries",
        "Collaborating closely with senior developers in Agile sprints to deliver features on time",
        "Participating actively in code reviews and implementing feedback to improve code quality"
      ]
    },
    {
      company: "Cyberpulse Institute of Technology",
      role: "META Backend Development Course",
      date: "September 1, 2024 - November 30, 2024",
      location: "Onsite",
      responsibilities: [
        "Completed comprehensive backend development training through the NAVTTC META course",
        "Mastered Node.js and Express.js for building robust server-side applications",
        "Learned advanced database design and optimization techniques",
        "Implemented RESTful API development best practices and patterns",
        "Practiced authentication and authorization systems with JWT",
        "Developed real-world projects applying learned concepts and technologies"
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional <span className="gradient-text">Experience</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:hidden absolute left-[15px] top-0 bottom-0 w-0.5 bg-border" />

              <Card className="glass-card overflow-hidden group">
                <div className="h-1 w-full bg-gradient-to-r from-primary to-secondary" />

                <CardHeader className="pb-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                        {exp.role}
                      </CardTitle>
                      <div className="text-xl font-medium text-muted-foreground flex items-center">
                        <Briefcase className="w-5 h-5 mr-2 text-primary" />
                        {exp.company}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center bg-muted/50 px-3 py-1 rounded-full w-fit md:ml-auto">
                        <Calendar className="w-4 h-4 mr-2 text-primary" />
                        {exp.date}
                      </div>
                      <div className="flex items-center bg-muted/50 px-3 py-1 rounded-full w-fit md:ml-auto">
                        <MapPin className="w-4 h-4 mr-2 text-secondary" />
                        {exp.location}
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3 mt-4">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0" />
                        <span className="text-muted-foreground leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
