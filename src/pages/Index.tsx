import { motion } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";


const Index = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center px-6 pt-20">
        <div className="max-w-6xl mx-auto w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6">
              Hello, I'm{" "}
              <span className="text-gradient">Ruby Hong.</span>
            </h1>
            
            <motion.p 
              className="text-lg md:text-xl text-foreground max-w-2xl mx-auto leading-relaxed cursor-default"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              I design 0–1 AI-powered enterprise products
              <br />
              that turn complexity into clarity and drive measurable business impact.
            </motion.p>
          </motion.div>
        </div>

      </section>

      {/* Projects Section */}
      <section id="work" className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Selected Work</h2>
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
              A collection of projects where I've helped shape the user experience 
              from research to final implementation.
            </p>
          </motion.div>

          <div className="flex flex-col gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} {...project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto"
        >
          <div className="relative rounded-3xl p-10 text-center overflow-hidden border border-border bg-card/30 backdrop-blur-xl shadow-2xl">
            {/* Liquid glass animated blobs */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                x: [0, 30, -20, 0],
                y: [0, -20, 10, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
              className="absolute -top-[30%] -left-[20%] w-[60%] h-[60%] bg-primary/30 rounded-full blur-[60px]"
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.3, 1],
                x: [0, -40, 20, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, repeatType: "mirror" }}
              className="absolute -top-[20%] -right-[20%] w-[50%] h-[50%] bg-accent/25 rounded-full blur-[50px]"
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                y: [0, -30, 0]
              }}
              transition={{ duration: 12, repeat: Infinity, repeatType: "mirror" }}
              className="absolute -bottom-[30%] left-[20%] w-[60%] h-[60%] bg-purple-400/20 rounded-full blur-[70px]"
            />
            
            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to create something amazing?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                Let's collaborate on your next big idea.
              </p>
              <a
                href="mailto:luhuiby@gmail.com"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </motion.div>
      </section>

    </motion.main>
  );
};

export default Index;
