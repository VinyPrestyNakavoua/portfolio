import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const externalLinkIds = new Set(["linkedin", "github"]);

export default function Contact({ data }) {
  const { contactLinks, personalInfo, ui } = data;
  const contactUi = ui.sections.contact;

  return (
    <section id="contact" className="mb-16 scroll-mt-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        variants={fadeIn}
        className="text-center max-w-xl mx-auto"
      >
        <h2 className="font-mono text-green text-sm mb-4">
          {contactUi.eyebrow}
        </h2>

        <h3 className="text-3xl sm:text-4xl font-bold text-lightest-slate mb-6">
          {contactUi.title}
        </h3>

        <p className="text-slate leading-relaxed mb-10">
          {contactUi.description}
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-12">
          {contactLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target={externalLinkIds.has(link.id) ? "_blank" : undefined}
              rel={
                externalLinkIds.has(link.id)
                  ? "noopener noreferrer"
                  : undefined
              }
              className="inline-flex flex-col items-center px-6 py-4 border border-green/30 rounded-lg hover:border-green hover:bg-green-tint transition-all duration-300 group"
            >
              <span className="font-mono text-xs text-green mb-1">
                {link.label}
              </span>
              <span className="text-sm text-slate group-hover:text-lightest-slate transition-colors duration-300">
                {link.value}
              </span>
            </a>
          ))}
        </div>

        <a
          href={`mailto:${personalInfo.email}`}
          className="inline-block px-8 py-4 border border-green text-green font-mono text-sm rounded hover:bg-green-tint transition-colors duration-300"
        >
          {contactUi.cta}
        </a>
      </motion.div>
    </section>
  );
}
