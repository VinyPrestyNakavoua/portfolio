import { motion } from "framer-motion";
import { contactLinks, personalInfo } from "../data/data";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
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
        <h2 className="font-mono text-green text-sm mb-4">05. What's Next?</h2>

        <h3 className="text-3xl sm:text-4xl font-bold text-lightest-slate mb-6">
          Get In Touch
        </h3>

        <p className="text-slate leading-relaxed mb-10">
          I'm currently preparing for ENSAI and open to opportunities in data
          science, applied statistics, and quantitative finance. Whether you
          have a question or just want to say hi, my inbox is always open.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-12">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.label === "Email" || link.label === "Phone" ? undefined : "_blank"}
              rel={
                link.label === "Email" || link.label === "Phone"
                  ? undefined
                  : "noopener noreferrer"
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
          Say Hello
        </a>
      </motion.div>
    </section>
  );
}
