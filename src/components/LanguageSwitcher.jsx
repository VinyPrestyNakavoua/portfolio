export default function LanguageSwitcher({ lang, setLang, ui }) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label={ui.language.label}>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`font-mono text-xs px-2 py-1 rounded transition-colors duration-300 ${
          lang === "en"
            ? "text-green bg-green-tint"
            : "text-slate hover:text-green"
        }`}
        aria-pressed={lang === "en"}
      >
        {ui.language.en}
      </button>
      <span className="text-slate/50 font-mono text-xs">/</span>
      <button
        type="button"
        onClick={() => setLang("fr")}
        className={`font-mono text-xs px-2 py-1 rounded transition-colors duration-300 ${
          lang === "fr"
            ? "text-green bg-green-tint"
            : "text-slate hover:text-green"
        }`}
        aria-pressed={lang === "fr"}
      >
        {ui.language.fr}
      </button>
    </div>
  );
}
