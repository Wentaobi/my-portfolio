import { motion } from "framer-motion";
import { Mail, Linkedin, Download } from "lucide-react";

const skills = [
  { category: "Research", items: ["User Interviews", "Usability Testing", "Surveys", "Journey Mapping"] },
  { category: "Design", items: ["Wireframing", "Prototyping", "Visual Design", "Design Systems"] },
  { category: "Tools", items: ["Figma", "Sketch", "Storybook", "Lovable"] },
  { category: "Soft Skills", items: ["Storytelling", "Collaboration", "Facilitation", "Mentoring"] },
];

const About = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-24 px-6"
    >
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <motion.div 
              className="w-48 h-48 rounded-3xl overflow-hidden glass-card shrink-0"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <img 
                src="/images/headshot.jpg" 
                alt="Ruby Hong"
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Hello, I'm <span className="text-gradient">Ruby Hong.</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-6 max-w-xl">
                I design 0–1 AI-powered enterprise products that turn complexity into clarity and drive measurable business impact.
              </p>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://www.linkedin.com/in/ruby-hong/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href="/files/Yingyu Ruby Hong.pdf"
                  download="Yingyu Ruby Hong.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 glass-card rounded-full text-sm font-medium hover:bg-card/60 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Resume
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Story */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl font-bold mb-6">What Design Means to Me</h2>
          <div className="glass-card rounded-3xl p-8 space-y-4 text-muted-foreground">
            <p>
              With over 8 years of experience in product design, I specialize in creating user-centered digital experiences that solve real problems. My journey began with a fascination for how design can bridge the gap between complex technology and human needs.
            </p>
            <p>
              I believe great design is invisible – it just works. Every project I take on is an opportunity to craft something that not only looks beautiful but genuinely improves people's lives.
            </p>
          </div>
        </motion.section>

        {/* Beyond Design */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl font-bold mb-6">Beyond Design</h2>
          <div className="glass-card rounded-3xl p-8 space-y-4 text-muted-foreground">
            <p>
              Outside of work, I find joy in creativity and exploration. Whether I'm painting, photographing, or decorating my home, I see each hobby as a way to express myself and my creativity. Experimenting in the kitchen lets me explore flavors and ideas, while traveling inspires me with new perspectives. They're how I connect with the world, express myself, and find inspiration in everyday moments.
            </p>
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl font-bold mb-6">Skills & Expertise</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map((skill, index) => (
              <motion.div 
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6"
              >
                <h3 className="font-semibold text-primary mb-3">{skill.category}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item) => (
                    <li key={item} className="text-muted-foreground text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl font-bold mb-6">Experience</h2>
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-semibold">Senior Product Designer</h3>
                  <p className="text-muted-foreground text-sm">Cohesity</p>
                </div>
                <span className="text-sm text-muted-foreground shrink-0">Jan 2019 – Present</span>
              </div>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                  Led the design and redesign of enterprise-scale products, including Gaia (AI-powered enterprise search), Site Continuity (disaster recovery), On-prem and Cloud data protection, reporting, and licensing solutions serving 13,000+ enterprise customers.
                </li>
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                  Owned end-to-end UX from discovery to delivery, translating business goals, technical constraints, and user needs into intuitive, scalable solutions in close partnership with product and engineering teams.
                </li>
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                  Shaped product vision and strategy through discovery research, usability testing, and iterative design; produced high-fidelity wireframes, interactive prototypes, and strategic artifacts like user journey maps to align cross-functional teams and guide roadmap decisions.
                </li>
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                  Leveraged Mixpanel analytics to identify onboarding and in-product help friction; established a scalable, multi-use-case UX framework with reusable patterns and guidelines, driving consistent adoption across the design organization.
                </li>
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-semibold">Product Designer</h3>
                  <p className="text-muted-foreground text-sm">Sling TV</p>
                </div>
                <span className="text-sm text-muted-foreground shrink-0">Jul 2017 – Jan 2019</span>
              </div>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                  Initiated the Retaining Former Users project, defining design strategies and executing the end-to-end process to simplify re-subscription and in-app purchases, resulting in a 26% increase in renewal rates.
                </li>
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                  Conducted field research and redesigned the Settings feature to streamline navigation and content communication; rapidly iterated and delivered high-fidelity prototypes, reducing average session time by 37%.
                </li>
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                  Built a responsive, cross-platform framework for the Search feature, scaling seamlessly across TV, Tablet, and Mobile devices on Android, iOS, iPadOS, and tvOS.
                </li>
              </ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-semibold">HCI Researcher</h3>
                  <p className="text-muted-foreground text-sm">Indiana University Bloomington</p>
                </div>
                <span className="text-sm text-muted-foreground shrink-0">May 2015 – Aug 2015</span>
              </div>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                  Led end-to-end user research on domestic robots for baby boomers, conducting 4 contextual inquiries and 6 participatory design sessions with local seniors to uncover unmet needs of the aging population.
                </li>
                <li className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                  Analyzed qualitative data to identify core user issues and actionable design opportunities, and co-authored a research paper in collaboration with a PhD mentor.
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Education */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl font-bold mb-6">Education</h2>
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <h3 className="font-semibold">M.S in Human Computer Interaction Design</h3>
                <p className="text-muted-foreground text-sm">Indiana University Bloomington</p>
              </div>
              <span className="text-sm text-muted-foreground shrink-0">2015 - 2017</span>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <h3 className="font-semibold">B.S in Informatics</h3>
                <p className="text-muted-foreground text-sm">Indiana University Bloomington</p>
              </div>
              <span className="text-sm text-muted-foreground shrink-0">2012 - 2015</span>
            </motion.div>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center py-20"
        >
          <h2 className="text-3xl font-bold mb-4">Let's Create Something Amazing</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <a 
            href="mailto:luhuiby@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-lg hover:opacity-90 transition-opacity"
          >
            <Mail className="w-5 h-5" />
            Say Hello
          </a>
        </motion.section>
      </div>
    </motion.main>
  );
};

export default About;
