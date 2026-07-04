import { motion } from "framer-motion";
import { Github, ExternalLink, UsersRound, Store, ReceiptText, Warehouse } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Projects() {
  const projects = [
    {
      title: "Interconnector",
      subtitle: "Full-Stack Social Media Platform",
      description: "A full-featured social platform with secure JWT authentication, real-time interactions, and a modern feed system. It includes dynamic profiles, post creation with media uploads, engagement metrics, follow relationships, and live notifications powered by Socket.io.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT"],
      github: "https://github.com/ammad-awan/interconnector--social-app",
      live: null,
      featured: true,
      icon: <UsersRound className="w-6 h-6" />
    },
    {
      title: "Multi-Vendor E-Commerce",
      subtitle: "Marketplace Platform",
      description: "A comprehensive marketplace that supports multiple vendors with role-based access control. It covers vendor onboarding, product inventory management, shopping cart flows, secure checkout, order processing, and admin dashboards for monitoring sales and vendor activity.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Role-Based Access"],
      github: "https://github.com/ammad-awan/multi-vendor-ecommerce-onboarding",
      live: null,
      featured: true,
      icon: <Store className="w-6 h-6" />
    },
    {
      title: "Point of Sales (POS)",
      subtitle: "Modern Retail Operations App",
      description: "A modern POS application built with React and Vite for the frontend, and Express plus MongoDB for the backend. It includes secure JWT-backed login and signup, product and category management, customer management, shopping cart and checkout, order processing with sales records, dashboard analytics, responsive layouts, and API validation with error handling.",
      techStack: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "JWT", "bcrypt"],
      github: "https://github.com/ammad-awan/pos_system",
      live: null,
      featured: false,
      icon: <ReceiptText className="w-6 h-6" />
    },
    {
      title: "Inventory Management System",
      subtitle: "Professional Stock Management",
      description: "A professional full-stack inventory management application built with Node.js, Express, React, Vite, and SQLite. It includes secure authentication with JWT, a dashboard with inventory statistics and low-stock alerts, product/category/supplier management, stock in and stock out transactions, search and filtering, and a responsive interface.",
      techStack: ["React.js", "Vite", "Node.js", "Express.js", "SQLite", "JWT"],
      github: "https://github.com/ammad-awan/inventory_management_system",
      live: null,
      featured: false,
      icon: <Warehouse className="w-6 h-6" />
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const githubButtonClassName =
    "inline-flex h-10 w-10 items-center justify-center rounded-full bg-muted/80 shadow-[0_6px_18px_rgba(0,0,0,0.12)] dark:shadow-[0_6px_18px_rgba(0,0,0,0.35)] ring-1 ring-border/40 text-muted-foreground hover:text-primary transition-colors";

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={itemVariants} className="flex h-full">
              <Card className="glass-card flex flex-col h-full w-full group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300">
                {project.featured && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 group-hover:bg-primary/20 transition-colors" />
                )}

                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-muted/50 rounded-lg text-primary">
                      {project.icon}
                    </div>
                    <div className="flex gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className={githubButtonClassName}
                        >
                          <Github className="w-5 h-5" />
                          <span className="sr-only">GitHub</span>
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-secondary transition-colors">
                          <ExternalLink className="w-5 h-5" />
                          <span className="sr-only">Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold mt-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <div className="text-sm font-mono text-gray-500 dark:text-gray-300 mt-1">
                    {project.subtitle}
                  </div>
                </CardHeader>

                <CardContent className="flex-grow">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </CardContent>

                <CardFooter className="pt-6 border-t border-border/30 flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <Badge key={i} variant="secondary" className="bg-muted/50 text-muted-foreground hover:bg-muted font-mono text-xs">
                      {tech}
                    </Badge>
                  ))}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

