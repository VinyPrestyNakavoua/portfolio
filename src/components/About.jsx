import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function About({ data }) {
  const { bio, skillCategories, ui } = data;

  return (
    <section id="about" className="mb-32 scroll-mt-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        variants={fadeIn}
      >
        <h2 className="flex items-center gap-4 text-2xl font-semibold text-lightest-slate mb-8">
          <span className="font-mono text-green text-lg">01.</span>
          {ui.sections.about}
          <span className="hidden sm:block flex-1 h-px bg-slate/30 max-w-xs" />
        </h2>

        <p className="text-slate leading-relaxed mb-8 max-w-2xl">{bio}</p>

        <div className="space-y-6">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="font-mono text-green text-xs uppercase tracking-widest mb-3">
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono text-xs text-green bg-green-tint px-3 py-1.5 rounded"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
