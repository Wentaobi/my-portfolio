import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  color: string;
  index: number;
}

export function ProjectCard({ id, title, category, description, image, color, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Link to={`/project/${id}`} className="block group">
        <div
          className="glass-card rounded-2xl overflow-hidden flex flex-col md:flex-row"
          style={{ backgroundColor: color }}
        >
          {/* Image */}
          <div className="md:w-1/2 aspect-[16/10] md:aspect-auto relative overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content */}
          <div className="md:w-1/2 flex flex-col justify-center p-6 md:p-10">
            <span className="text-xs font-medium text-primary uppercase tracking-wider">
              {category}
            </span>
            <h3 className="text-2xl md:text-3xl font-semibold mt-2 mb-3 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              {description}
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              View Case Study
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
