import { motion } from "framer-motion";
import { projects } from "../data/data";
import { ExternalLinkIcon, FolderIcon } from "./Icons";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Projects() {
  return (
    <section id="projects" className="mb-32 scroll-mt-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        variants={fadeIn}
      >
        <h2 className="flex items-center gap-4 text-2xl font-semibold text-lightest-slate mb-12">
          <span className="font-mono text-green text-lg">03.</span>
          Projects
          <span className="hidden sm:block flex-1 h-px bg-slate/30 max-w-xs" />
        </h2>

        <div className="grid gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative bg-navy-light/50 border border-slate/10 rounded-lg p-6 sm:p-8 hover:border-green/30 transition-colors duration-300"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <FolderIcon className="w-8 h-8 text-green" />
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="text-slate hover:text-green transition-colors duration-300"
                >
                  <ExternalLinkIcon className="w-5 h-5" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                <h3 className="text-lg font-semibold text-lightest-slate group-hover:text-green transition-colors duration-300">
                  {project.title}
                </h3>
                <span className="font-mono text-xs text-slate">
                  {project.year}
                </span>
              </div>

              <p className="text-slate text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              <ul className="space-y-1.5 mb-5">
                {project.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative pl-5 text-slate text-sm leading-relaxed before:content-['▹'] before:absolute before:left-0 before:text-green before:text-sm"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>

              <ul className="flex flex-wrap gap-3 mb-5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono text-xs text-slate"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-sm text-green hover:underline underline-offset-4 transition-all duration-300"
              >
                View on GitHub
                <ExternalLinkIcon className="w-3.5 h-3.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
