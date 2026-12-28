export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="42" height="42" viewBox="0 0 64 64" aria-hidden className="shrink-0 drop-shadow-sm">
        <rect x="2" y="2" width="60" height="60" rx="16" fill="#C0502A" />
        <path d="M20 18h24l2.5 26a4.5 4.5 0 0 1-4.5 5H22a4.5 4.5 0 0 1-4.5-5L20 18Z" fill="#F3ECE4" />
        <path d="M27 18a5 5 0 0 1 10 0" fill="none" stroke="#F3ECE4" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M25 30a7.5 7.5 0 0 1 10.5-3.4" fill="none" stroke="#2B211C" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M36.5 23.2v4.6h-4.6" fill="none" stroke="#2B211C" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M39 40a7.5 7.5 0 0 1-10.5 3.4" fill="none" stroke="#C0502A" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M27.5 46.8v-4.6h4.6" fill="none" stroke="#C0502A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[26px] font-bold tracking-tight ${light ? "text-[#F3ECE4]" : "text-[#2B211C]"}`}>
          Re<span className="text-[#C0502A]">Loop</span>
        </span>
        <span className={`mt-1 font-display text-[12.5px] italic tracking-wide ${light ? "text-[#F3ECE4]/60" : "text-[#A47864]"}`}>
          Reuse. Resell. Repeat.
        </span>
      </span>
    </span>
  );
}
