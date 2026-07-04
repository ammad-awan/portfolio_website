import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <Card className="glass-card overflow-hidden border-l-4 border-l-secondary">
             <CardHeader className="pb-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              <div>
                <CardTitle className="text-2xl font-bold text-foreground">
                  Bachelor of Science in Computer Science
                </CardTitle>

                <div className="text-lg font-medium text-gray-600 dark:text-gray-300 flex items-center mt-2">
                  <GraduationCap className="w-5 h-5 mr-2 text-gray-500 dark:text-gray-400" />
                  Hazara University Mansehra
                </div>
              </div>

              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium 
                              bg-gray-100 text-gray-700 
                              dark:bg-gray-800 dark:text-gray-200 
                              border border-gray-200 dark:border-gray-700 h-fit w-fit">
                July 2021 - July 2024
              </div>

            </div>
          </CardHeader>
              <CardContent className="pt-4">
                <h4 className="flex items-center text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {["Data Structures", "Algorithms", "Database Systems", "Web Development", "Software Engineering"].map((course, idx) => (
                    <span key={idx} className="px-3 py-1 bg-muted/30 border border-border/50 rounded text-sm text-foreground">
                      {course}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
