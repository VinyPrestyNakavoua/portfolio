import { motion } from "framer-motion";
import { education } from "../data/data";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Education() {
  return (
    <section id="education" className="mb-32 scroll-mt-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        variants={fadeIn}
      >
        <h2 className="flex items-center gap-4 text-2xl font-semibold text-lightest-slate mb-12">
          <span className="font-mono text-green text-lg">04.</span>
          Education
          <span className="hidden sm:block flex-1 h-px bg-slate/30 max-w-xs" />
        </h2>

        <div className="relative">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-slate/30 hidden sm:block" />

          <div className="space-y-10">
            {education.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative sm:pl-8"
              >
                <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-green hidden sm:block -translate-x-[3.5px]" />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                  <h3 className="text-lg font-semibold text-lightest-slate">
                    {item.degree}
                    {item.specialization && (
                      <span className="block sm:inline text-base font-normal text-slate mt-1 sm:mt-0 sm:ml-2">
                        — {item.specialization}
                      </span>
                    )}
                  </h3>
                  <span className="font-mono text-xs text-slate whitespace-nowrap">
                    {item.period}
                  </span>
                </div>

                <p className="font-mono text-sm text-green mb-2">
                  {item.school}
                </p>

                {(item.grade || item.distinction) && (
                  <p className="text-slate text-sm">
                    {item.distinction && (
                      <span className="text-lightest-slate">
                        {item.distinction}
                      </span>
                    )}
                    {item.grade && (
                      <span>
                        {item.distinction ? " — " : ""}
                        {item.grade}
                      </span>
                    )}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
