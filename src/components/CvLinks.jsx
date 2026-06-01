import { ExternalLinkIcon } from "./Icons";

export default function CvLinks({ cv, ui, variant = "buttons" }) {
  const viewClass =
    variant === "buttons"
      ? "inline-flex items-center gap-2 px-6 py-3 border border-green text-green font-mono text-sm rounded hover:bg-green-tint transition-colors duration-300"
      : "inline-flex items-center gap-2 font-mono text-xs text-green hover:underline underline-offset-4 transition-all duration-300";

  const downloadClass =
    variant === "buttons"
      ? "inline-flex items-center gap-2 px-6 py-3 border border-slate/30 text-slate font-mono text-sm rounded hover:border-green hover:text-green hover:bg-green-tint transition-colors duration-300"
      : "inline-flex items-center gap-2 font-mono text-xs text-slate hover:text-green transition-colors duration-300";

  const wrapperClass =
    variant === "buttons"
      ? "flex flex-wrap gap-4"
      : "flex flex-wrap items-center gap-x-4 gap-y-2";

  return (
    <div className={wrapperClass}>
      <a
        href={cv.path}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ui.cv.ariaView}
        className={viewClass}
      >
        {ui.cv.view}
        <ExternalLinkIcon className="w-3.5 h-3.5" />
      </a>
      <a
        href={cv.path}
        download={cv.downloadName}
        aria-label={ui.cv.ariaDownload}
        className={downloadClass}
      >
        {ui.cv.download}
      </a>
    </div>
  );
}
