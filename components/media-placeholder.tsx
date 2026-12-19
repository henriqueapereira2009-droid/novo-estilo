import { Camera } from "lucide-react";

type MediaPlaceholderProps = {
  /** Rótulo do espaço, ex.: "Foto do ambiente". */
  label: string;
  /** Classe de proporção, ex.: "aspect-[4/3]". */
  aspect?: string;
  note?: string;
  className?: string;
};

/**
 * Espaço visual preparado para receber uma fotografia local que ainda
 * será adicionada pelo proprietário.
 */
export function MediaPlaceholder({
  label,
  aspect = "aspect-[4/5]",
  note,
  className = "",
}: MediaPlaceholderProps) {
  return (
    <div
      className={`grain relative flex ${aspect} w-full items-center justify-center overflow-hidden border border-white/[0.07] bg-surface-2 ${className}`.trim()}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(135deg,rgba(255,255,255,0.045)_0px,rgba(255,255,255,0.045)_1px,transparent_1px,transparent_14px)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(44,91,255,0.14),transparent_65%)]"
      />

      <span aria-hidden className="absolute left-3 top-3 h-4 w-4 border-l border-t border-white/25" />
      <span aria-hidden className="absolute right-3 top-3 h-4 w-4 border-r border-t border-white/25" />
      <span aria-hidden className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-white/25" />
      <span aria-hidden className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-white/25" />

      <div className="relative flex flex-col items-center gap-3 px-4 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/45">
          <Camera className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/45">
          {label}
        </span>
        {note ? (
          <span className="text-[11px] text-white/25">{note}</span>
        ) : null}
      </div>
    </div>
  );
}
