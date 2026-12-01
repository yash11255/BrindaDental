/** Brand mark: a wine arch holding a white tooth, with a gold sparkle for the cosmetology wing.
 *  Wordmark: "Dr. Bindra" in the display serif over "Dental Care · Cosmetology" in tracked small caps. */
export function LogoMark({ size = 44, light = false }: { size?: number; light?: boolean }) {
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 48 55" aria-hidden className="shrink-0">
      {/* arch */}
      <path d="M2 53V24C2 11.8 11.8 2 24 2s22 9.8 22 22v29H2Z" fill={light ? "#fff" : "#8e2442"} />
      <path d="M6 51V24.5C6 14.3 14.1 6 24 6s18 8.3 18 18.5V51" fill="none" stroke="#b8925a" strokeWidth="1" opacity=".9" />
      {/* tooth */}
      <path
        fill={light ? "#8e2442" : "#fff"}
        d="M17.6 17.5c-3.1 0-5.3 2.4-5.3 5.8 0 2.9 1.2 4.8 1.9 7.5.7 2.7.9 8.5 3.5 8.5 1.9 0 1.9-4.9 3.1-6.7.7-1.1 2.5-1.1 3.2 0 1.2 1.8 1.2 6.7 3.1 6.7 2.6 0 2.8-5.8 3.5-8.5.7-2.7 1.9-4.6 1.9-7.5 0-3.4-2.2-5.8-5.3-5.8-2.2 0-3.2 1.2-4.2 1.2s-2-1.2-4.2-1.2Z"
      />
      {/* gold sparkle — cosmetology */}
      <path fill="#d9b27a" d="M35.5 11.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" />
    </svg>
  );
}

export default function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark size={compact ? 34 : 40} light={light} />
      <span className="leading-none">
        <span className={`block whitespace-nowrap font-serif text-[21px] font-medium tracking-[-0.02em] sm:text-[22px] ${light ? "text-white" : "text-forest"}`}>
          Dr. Bindra
        </span>
        <span className={`mt-1.5 flex items-center gap-1.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[10.5px] sm:tracking-[0.22em] ${light ? "text-[#e9c99a]" : "text-gold"}`}>
          Dental Care <span aria-hidden className="h-1 w-1 rotate-45 bg-current" /> Cosmetology
        </span>
      </span>
    </span>
  );
}
