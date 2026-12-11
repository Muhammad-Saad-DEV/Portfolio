// MS mark, redrawn as a vector from the original logo image.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-4 -12 178 100" className={className} aria-hidden="true">
      <g fill="#e6e8ec">
        <polygon points="0,0 49,37 44,51 15,30 15,67 0,80" />
        <polygon points="63,52 77,42 77,67 63,78" />
        <polygon points="99,7 166,7 152,19 108,19 100,27 106,33 147,33 168,52 144,74 77,74 95,59 142,59 149,52.5 142,46 95,46 83,30" />
      </g>
      <polygon fill="var(--accent)" points="10,86 56.5,44.5 116,-9 59.5,47.5" />
    </svg>
  );
}
