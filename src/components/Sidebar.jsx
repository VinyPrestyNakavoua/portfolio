import { motion } from "framer-motion";
import { scrollToSection } from "../hooks/useActiveSection";
import { SocialIcon } from "./Icons";
import CvLinks from "./CvLinks";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Sidebar({
  data,
  lang,
  setLang,
  activeSection,
  mobileMenuOpen,
  setMobileMenuOpen,
}) {
  const { personalInfo, navLinks, socialLinks, cv, ui } = data;

  const handleNavClick = (id) => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-navy/90 backdrop-blur-sm border-b border-slate/10">
        <div className="flex items-center justify-between px-6 py-4">
          <button
            onClick={() => scrollToSection("about")}
            className="font-mono text-green text-sm font-bold tracking-wider"
          >
            VPN
          </button>
          <div className="flex items-center gap-4">
            <LanguageSwitcher lang={lang} setLang={setLang} ui={ui} />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={ui.sidebar.toggleMenu}
              className="relative w-7 h-7 flex flex-col justify-center items-center gap-1.5"
            >
              <span
                className={`block w-6 h-0.5 bg-green transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-green transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-green transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>

        <motion.nav
          initial={false}
          animate={
            mobileMenuOpen
              ? { height: "auto", opacity: 1 }
              : { height: 0, opacity: 0 }
          }
          className="overflow-hidden border-t border-slate/10"
        >
          <ul className="px-6 py-4 space-y-4">
            {navLinks.map((link, index) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center gap-3 font-mono text-sm w-full text-left transition-colors duration-300 ${
                    activeSection === link.id
                      ? "text-green"
                      : "text-slate hover:text-green"
                  }`}
                >
                  <span className="text-green text-xs">0{index + 1}.</span>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="px-6 pb-4 border-t border-slate/10 pt-4">
            <CvLinks cv={cv} ui={ui} variant="compact" />
          </div>
        </motion.nav>
      </header>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-0 w-[45%] h-screen flex-col justify-between px-12 xl:px-16 py-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl xl:text-5xl font-bold text-lightest-slate tracking-tight leading-tight mb-4">
              {personalInfo.shortName.split(" ").slice(0, 2).join(" ")}
              <br />
              {personalInfo.shortName.split(" ").slice(2).join(" ")}.
            </h1>
            <h2 className="text-lg text-slate font-medium leading-snug mb-2">
              {personalInfo.title}
            </h2>
            <p className="font-mono text-sm text-green">{personalInfo.subtitle}</p>
          </motion.div>

          <nav className="mt-16">
            <ul className="space-y-4">
              {navLinks.map((link, index) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="group flex items-center gap-4 w-full text-left"
                  >
                    <span
                      className={`block h-px transition-all duration-300 ${
                        activeSection === link.id
                          ? "w-16 bg-green"
                          : "w-8 bg-slate group-hover:w-16 group-hover:bg-green"
                      }`}
                    />
                    <span
                      className={`font-mono text-xs uppercase tracking-widest transition-colors duration-300 ${
                        activeSection === link.id
                          ? "text-green"
                          : "text-slate group-hover:text-green"
                      }`}
                    >
                      {link.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 space-y-6">
            <LanguageSwitcher lang={lang} setLang={setLang} ui={ui} />
            <CvLinks cv={cv} ui={ui} variant="compact" />
          </div>
        </div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center gap-5"
        >
          {socialLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.url}
                target={link.icon === "email" ? undefined : "_blank"}
                rel={link.icon === "email" ? undefined : "noopener noreferrer"}
                aria-label={link.name}
                className="text-slate hover:text-green hover:-translate-y-1 transition-all duration-300"
              >
                <SocialIcon icon={link.icon} className="w-5 h-5" />
              </a>
            </li>
          ))}
        </motion.ul>
      </aside>
    </>
  );
}
