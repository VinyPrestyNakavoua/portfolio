import { motion } from "framer-motion";
import CvLinks from "./CvLinks";
import { SocialIcon } from "./Icons";

export default function Hero({ data }) {
  const { personalInfo, socialLinks, cv, ui } = data;

  return (
    <section
      id="hero"
      className="mb-16 min-h-[70vh] flex flex-col justify-center lg:hidden"
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-mono text-green text-sm mb-4"
      >
        {ui.heroGreeting}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl sm:text-5xl font-bold text-lightest-slate tracking-tight leading-tight"
      >
        {personalInfo.shortName}.
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-3xl sm:text-4xl font-bold text-slate tracking-tight mt-2"
      >
        {personalInfo.title}.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-6 max-w-xl text-lg text-slate leading-relaxed"
      >
        {personalInfo.tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-10 flex flex-col gap-4"
      >
        <div className="flex flex-wrap gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target={link.icon === "email" ? undefined : "_blank"}
              rel={link.icon === "email" ? undefined : "noopener noreferrer"}
              className="inline-flex items-center gap-2 px-6 py-3 border border-green text-green font-mono text-sm rounded hover:bg-green-tint transition-colors duration-300"
            >
              <SocialIcon icon={link.icon} className="w-4 h-4" />
              {link.name}
            </a>
          ))}
        </div>
        <CvLinks cv={cv} ui={ui} variant="buttons" />
      </motion.div>
    </section>
  );
}
