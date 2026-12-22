import { useId } from "react";

interface MeghaLogoProps {
  /** "dark" renders crisp light wordmark for dark navy backgrounds; "light" uses corporate navy wordmark */
  variant?: "dark" | "light";
  /** Show only the iconic stepped M + arrow mark without wordmark text */
  markOnly?: boolean;
  className?: string;
}

export function MeghaLogo({
  variant = "dark",
  markOnly = false,
  className = "h-10 w-auto",
}: MeghaLogoProps) {
  const uid = useId().replace(/:/g, "");
  const g = (n: number) => `mmd-grad-${uid}-${n}`;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="130 100 252 236"
        className="h-full w-auto shrink-0"
        role="img"
        aria-label="Logo Megha Digital"
      >
        <defs>
          <linearGradient id={g(1)} x1="143" y1="329" x2="143" y2="268" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#002d62" />
            <stop offset="0.65" stopColor="#005e9e" />
            <stop offset="1" stopColor="#0084c4" />
          </linearGradient>
          <linearGradient id={g(2)} x1="163" y1="329" x2="163" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#002d62" />
            <stop offset="0.55" stopColor="#0068a8" />
            <stop offset="1" stopColor="#00a8dc" />
          </linearGradient>
          <linearGradient id={g(3)} x1="183" y1="282" x2="183" y2="174" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#005a9c" />
            <stop offset="0.55" stopColor="#009cd4" />
            <stop offset="1" stopColor="#00c8ee" />
          </linearGradient>
          <linearGradient id={g(4)} x1="183" y1="329" x2="183" y2="279" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={variant === "dark" ? "#475569" : "#344254"} />
            <stop offset="1" stopColor={variant === "dark" ? "#64748b" : "#48576b"} />
          </linearGradient>
          <linearGradient id={g(5)} x1="183" y1="156" x2="183" y2="133" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#00b8e6" />
            <stop offset="1" stopColor="#00dcfa" />
          </linearGradient>
          <linearGradient id={g(6)} x1="203" y1="329" x2="203" y2="259" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={variant === "dark" ? "#475569" : "#344254"} />
            <stop offset="1" stopColor={variant === "dark" ? "#64748b" : "#4b5b70"} />
          </linearGradient>
          <linearGradient id={g(7)} x1="197" y1="193" x2="256" y2="265" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={variant === "dark" ? "#0074b8" : "#004684"} />
            <stop offset="0.55" stopColor={variant === "dark" ? "#005a9c" : "#003068"} />
            <stop offset="1" stopColor={variant === "dark" ? "#003f7a" : "#002452"} />
          </linearGradient>
          <linearGradient id={g(8)} x1="256" y1="265" x2="315" y2="193" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#004e8e" />
            <stop offset="0.55" stopColor="#0074b8" />
            <stop offset="1" stopColor="#009ad4" />
          </linearGradient>
          <linearGradient id={g(9)} x1="308" y1="329" x2="308" y2="259" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={variant === "dark" ? "#475569" : "#344254"} />
            <stop offset="1" stopColor={variant === "dark" ? "#64748b" : "#4b5b70"} />
          </linearGradient>
          <linearGradient id={g(10)} x1="328" y1="282" x2="328" y2="193" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#005a9c" />
            <stop offset="0.55" stopColor="#009cd4" />
            <stop offset="1" stopColor="#00c8ee" />
          </linearGradient>
          <linearGradient id={g(11)} x1="328" y1="329" x2="328" y2="279" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={variant === "dark" ? "#475569" : "#344254"} />
            <stop offset="1" stopColor={variant === "dark" ? "#64748b" : "#48576b"} />
          </linearGradient>
          <linearGradient id={g(12)} x1="348" y1="329" x2="348" y2="248" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#002d62" />
            <stop offset="0.6" stopColor="#0062a2" />
            <stop offset="1" stopColor="#0098d0" />
          </linearGradient>
          <linearGradient id={g(13)} x1="368" y1="329" x2="368" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#002d62" />
            <stop offset="0.55" stopColor="#0068a8" />
            <stop offset="1" stopColor="#00aee2" />
          </linearGradient>
          <linearGradient id={g(14)} x1="202" y1="185" x2="202" y2="148" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#00a8dc" />
            <stop offset="1" stopColor="#00d4f4" />
          </linearGradient>
          <linearGradient id={g(15)} x1="221" y1="204" x2="221" y2="166" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#004e8e" />
            <stop offset="1" stopColor="#0074b8" />
          </linearGradient>
          <linearGradient id={g(16)} x1="256" y1="233" x2="234" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={variant === "dark" ? "#004e8e" : "#00285a"} />
            <stop offset="1" stopColor={variant === "dark" ? "#0078b8" : "#004482"} />
          </linearGradient>
          <linearGradient id={g(17)} x1="256" y1="220" x2="328" y2="148" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#005e9e" />
            <stop offset="0.55" stopColor="#009ad4" />
            <stop offset="1" stopColor="#00d8f5" />
          </linearGradient>
          <linearGradient id={g(18)} x1="367" y1="125" x2="367" y2="107" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#00c6ec" />
            <stop offset="1" stopColor="#00e2fa" />
          </linearGradient>
        </defs>

        <rect x="137" y="268" width="13" height="61" fill={`url(#${g(1)})`} />
        <rect x="137" y="245" width="13" height="13" fill="#0078b8" />
        <rect x="157" y="220" width="13" height="109" fill={`url(#${g(2)})`} />
        <rect x="157" y="198" width="13" height="13" fill="#00aee2" />
        <rect x="162" y="159" width="11" height="11" fill={variant === "dark" ? "#64748b" : "#364a64"} />
        <polygon points="177,174 190,174 190,269 177,282" fill={`url(#${g(3)})`} />
        <polygon points="177,292 190,279 190,329 177,329" fill={`url(#${g(4)})`} />
        <rect x="177" y="133" width="13" height="23" fill={`url(#${g(5)})`} />
        <polygon points="197,272 210,259 210,329 197,329" fill={`url(#${g(6)})`} />
        <polygon points="197,193 256,252 256,278 210,232 210,249 197,262" fill={`url(#${g(7)})`} />
        <polygon points="256,252 315,193 315,262 302,249 302,232 256,278" fill={`url(#${g(8)})`} />
        <polygon points="302,259 315,272 315,329 302,329" fill={`url(#${g(9)})`} />
        <polygon points="322,193 335,193 335,282 322,269" fill={`url(#${g(10)})`} />
        <polygon points="322,279 335,292 335,329 322,329" fill={`url(#${g(11)})`} />
        <rect x="342" y="248" width="13" height="81" fill={`url(#${g(12)})`} />
        <rect x="342" y="225" width="13" height="13" fill="#009ed4" />
        <rect x="362" y="210" width="13" height="119" fill={`url(#${g(13)})`} />
        <rect x="362" y="186" width="13" height="13" fill="#00bce8" />
        <polygon points="197,148 208,159 208,185 197,174" fill={`url(#${g(14)})`} />
        <polygon points="215,166 227,178 227,204 215,192" fill={`url(#${g(15)})`} />
        <polygon points="234,185 256,207 256,233 234,211" fill={`url(#${g(16)})`} />
        <polygon points="256,207 297,166 289,158 328,148 318,187 310,179 256,233" fill={`url(#${g(17)})`} />
        <rect x="358" y="107" width="18" height="18" fill={`url(#${g(18)})`} />
        <rect x="337" y="131" width="17" height="17" fill="#008cc8" />
        <rect x="318" y="118" width="11" height="11" fill="#15548c" />
        <rect x="362" y="151" width="11" height="11" fill="#0d4c84" />
        <rect x="338" y="164" width="17" height="17" fill={variant === "dark" ? "#475569" : "#2b4162"} />
      </svg>

      {!markOnly ? (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-base font-bold tracking-[0.08em] ${
              variant === "dark" ? "text-white" : "text-navy-corporate"
            }`}
          >
            MEGHA{" "}
            <span className={variant === "dark" ? "text-cyan-electric" : "text-slate-700"}>
              DIGITAL
            </span>
          </span>
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.14em] ${
              variant === "dark" ? "text-slate-400" : "text-slate-500"
            }`}
          >
            PT MORRIS MEGHA DIGITAL
          </span>
        </div>
      ) : null}
    </div>
  );
}

