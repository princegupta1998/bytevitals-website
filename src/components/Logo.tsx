import { LOGO_DOT, LOGO_PIXELS, LOGO_RECTS, LOGO_VIEWBOX, LOGO_VITALS, LOGO_CELL, MONO_DOT, MONO_PIXELS, MONO_VIEWBOX } from "./logo-data";

type Colors = { pixels?: string; vitals?: string; dot?: string };

/** Primary logo: solid pixel "byte" + smooth "vitals" + beating pink pixel. */
export function Wordmark({ className = "bv", pixels = "#8F89FF", vitals = "#FFFFFF", dot = "#FF4F7B", title = "ByteVitals" }: Colors & { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={LOGO_VIEWBOX} role="img" aria-label={title}>
      <path fill={pixels} fillRule="evenodd" d={LOGO_PIXELS} />
      <path className="bv-vit" fill={vitals} fillRule="evenodd" d={LOGO_VITALS} />
      <path className="bv-dot" fill={dot} d={LOGO_DOT} />
    </svg>
  );
}

/** Expressive logo: every pixel of "byte" is its own square, so it can be animated. */
export function ExpressiveLogo({ className = "bv", pixels = "#8F89FF", vitals = "#FFFFFF", dot = "#FF4F7B", decorative = true }: Colors & { className?: string; decorative?: boolean }) {
  const g = LOGO_CELL * 0.1;
  const s = LOGO_CELL - g;
  const r = LOGO_CELL * 0.12;
  return (
    <svg className={className} viewBox={LOGO_VIEWBOX} {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "ByteVitals" })}>
      <g className="bv-px" fill={pixels}>
        {LOGO_RECTS.map(([x, y], i) => (
          <rect key={i} x={Math.round(x + g / 2)} y={Math.round(y + g / 2)} width={Math.round(s)} height={Math.round(s)} rx={Math.round(r)} />
        ))}
      </g>
      <path className="bv-vit" fill={vitals} fillRule="evenodd" d={LOGO_VITALS} />
      <path className="bv-dot" fill={dot} d={LOGO_DOT} />
    </svg>
  );
}

export function Monogram({ className = "", tile = "#05061A", fg = "#FFFFFF", dot = "#FF4F7B" }: { className?: string; tile?: string; fg?: string; dot?: string }) {
  const [x, y, w, h] = MONO_VIEWBOX.split(" ").map(Number);
  return (
    <svg className={className} viewBox={MONO_VIEWBOX} aria-hidden="true">
      <rect x={x} y={y} width={w} height={h} rx={w * 0.24} fill={tile} />
      <path fill={fg} fillRule="evenodd" d={MONO_PIXELS} />
      <path fill={dot} d={MONO_DOT} />
    </svg>
  );
}
