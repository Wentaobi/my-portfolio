import { useState, useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, User, Wrench } from "lucide-react";
import { projects } from "@/data/projects";
import { PasswordGate, isPortfolioUnlocked } from "@/components/PasswordGate";
import ImageLightbox from "@/components/ImageLightbox";

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);
  const [isUnlocked, setIsUnlocked] = useState(isPortfolioUnlocked());
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    setIsUnlocked(isPortfolioUnlocked());
  }, []);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  // First two projects are not password protected
  if (!isUnlocked && id !== "fintech-app" && id !== "disaster-recovery") {
    return <PasswordGate onUnlock={() => setIsUnlocked(true)} />;
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-24 px-6 pb-20"
    >
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Work
          </Link>
        </motion.div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            {project.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{project.title}</h1>
          <p className="text-xl text-muted-foreground mb-8">{project.fullDescription}</p>
        </motion.div>

        {/* Meta */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid sm:grid-cols-3 gap-4 mb-12"
        >
          <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Role</span>
              <p className="font-medium text-sm">{project.role}</p>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Duration</span>
              <p className="font-medium text-sm">{project.duration}</p>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Wrench className="w-5 h-5 text-primary" />
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Tools</span>
              <p className="font-medium text-sm">{project.tools.slice(0, 1).join(", ")}</p>
            </div>
          </div>
        </motion.div>


        {/* Content Sections */}
        <div className="space-y-16">
          {project.sections.map((section, index) => (
            <motion.section
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={!section.title && !section.content ? "-mt-10" : ""}
            >
              {section.title && <h2 className="text-2xl font-bold mb-4">{section.title}</h2>}
              {section.content && (
                <div className="text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">
                  {section.content.split('\n\n').map((paragraph, i) => {
                    const hasQuotes = paragraph.match(/[""][^""]+[""]/);
                    const isConceptExplorationSection = section.title === "Concept Exploration";
                    const isImpactSection = section.title === "Impact";
                    const isDRComponentsSection = section.title === "Defining DR Components — Prioritizing Precision over Novelty";
                    const isApplicationsSection = section.title === "Defining Applications — Contextual Flexibility";
                    const isDesignPrinciple = section.title === "Design Principles" && paragraph.match(/^\d+\./);
                    const isKeyIssue = section.title === "Identify Key Issues" && paragraph.match(/^\d+\.\s/);
                    const hasMacroOrganization = paragraph.includes("macro-organization with micro-precision");
                    const hasReassuring = paragraph.includes("reassuring");
                    
                    if (hasQuotes && !isImpactSection && !isKeyIssue && !isConceptExplorationSection && (!isDRComponentsSection || hasReassuring) && (!isApplicationsSection || hasMacroOrganization)) {
                      return (
                        <blockquote 
                          key={i} 
                          className="border-l-4 border-primary/40 pl-4 my-4 italic bg-primary/5 py-3 rounded-r-lg"
                        >
                          {paragraph}
                        </blockquote>
                      );
                    }
                    
                    if (isDesignPrinciple) {
                      const lines = paragraph.split('\n');
                      const title = lines[0];
                      const description = lines.slice(1).join('\n');
                      return (
                        <div 
                          key={i} 
                          className="border-l-4 border-primary/40 pl-4 my-4 bg-primary/5 py-3 rounded-r-lg"
                        >
                          <p className="font-semibold text-foreground">{title}</p>
                          {description && <p className="mt-1">{description}</p>}
                        </div>
                      );
                    }

                    if (isKeyIssue) {
                      const lines = paragraph.split('\n');
                      const title = lines[0];
                      const description = lines.slice(1).join('\n');
                      return (
                        <div key={i} className="my-6">
                          <p className="text-lg font-bold text-foreground mb-2">{title}</p>
                          {description && <p>{description}</p>}
                        </div>
                      );
                    }

                    const isConceptExploration = section.title === "Concept Exploration";
                    const conceptMatch = isConceptExploration && paragraph.match(/^(.+?\s—\s.+?):/);
                    if (conceptMatch) {
                      const titlePart = conceptMatch[1];
                      const rest = paragraph.slice(conceptMatch[0].length).trim();
                      return (
                        <div key={i} className="border-l-4 border-primary/40 pl-4 my-4 bg-primary/5 py-3 rounded-r-lg">
                          <p className="text-lg font-bold text-foreground mb-1">{titlePart}</p>
                          {rest && <p>{rest}</p>}
                        </div>
                      );
                    }
                    
                    return <p key={i} className="mb-4">{paragraph}</p>;
                  })}
                </div>
              )}
              {section.figmaEmbed && (
                <div className="space-y-6">
                  {(Array.isArray(section.figmaEmbed) ? section.figmaEmbed : [section.figmaEmbed]).map((embedUrl, embedIndex) => (
                    <div key={embedIndex} className="rounded-2xl overflow-hidden glass-card">
                      <iframe 
                        src={embedUrl}
                        className="w-full aspect-video border-0"
                        allowFullScreen
                      />
                    </div>
                  ))}
                </div>
              )}
              {section.images && section.images.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {section.images.map((img, imgIndex) => (
                    <div
                      key={imgIndex}
                      className="rounded-2xl overflow-hidden glass-card cursor-zoom-in hover:opacity-90 transition-opacity"
                      onClick={() => setLightboxImage({ src: img, alt: `${section.title} ${imgIndex + 1}` })}
                    >
                      <img
                        src={img}
                        alt={`${section.title} ${imgIndex + 1}`}
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
              )}
              {section.image && (
                <div 
                  className={`rounded-2xl overflow-hidden glass-card cursor-zoom-in hover:opacity-90 transition-opacity mt-4 ${section.title === "The Final Expired State" ? "max-w-md mx-auto" : ""}`}
                  onClick={() => setLightboxImage({ src: section.image!, alt: section.title })}
                >
                  <img 
                    src={section.image} 
                    alt={section.title}
                    className="w-full h-auto object-contain"
                  />
                </div>
              )}
              {section.contentAfterImage && (
                <div className="text-muted-foreground leading-relaxed mt-4">
                  {section.contentAfterImage.split('\n\n').map((paragraph, i) => {
                    const cMatch = paragraph.match(/^(.+?\s—\s.+?):/);
                    if (cMatch) {
                      const titlePart = cMatch[1];
                      const rest = paragraph.slice(cMatch[0].length).trim();
                      return (
                        <div key={i} className="border-l-4 border-primary/40 pl-4 my-4 bg-primary/5 py-3 rounded-r-lg">
                          <p className="text-lg font-bold text-foreground mb-1">{titlePart}</p>
                          {rest && <p>{rest}</p>}
                        </div>
                      );
                    }
                    return <p key={i} className="mb-4">{paragraph}</p>;
                  })}
                </div>
              )}
            </motion.section>
          ))}
        </div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 pt-12 border-t border-border flex justify-between items-center"
        >
          <Link 
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 glass-card rounded-full font-medium hover:bg-card/60 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Projects
          </Link>
          
          {projects.findIndex(p => p.id === id) < projects.length - 1 && (
            <Link 
              to={`/project/${projects[projects.findIndex(p => p.id === id) + 1].id}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Next Project
              <ArrowLeft className="w-4 h-4 rotate-180" />
            </Link>
          )}
        </motion.div>
      </div>

      <ImageLightbox
        src={lightboxImage?.src || ""}
        alt={lightboxImage?.alt || ""}
        isOpen={!!lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </motion.main>
  );
};

export default ProjectDetails;
