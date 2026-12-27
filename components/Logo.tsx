export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="38" height="38" viewBox="0 0 64 64" aria-hidden>
        <path d="M14 12h36l4 38a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6L14 12Z" fill="#0a5c46" />
        <path d="M25 14a7 7 0 0 1 14 0" fill="none" stroke="#F9EFDB" strokeWidth="4" />
        <path d="M22 28a10 10 0 0 1 15-4" fill="none" stroke="#F9EFDB" strokeWidth="4" strokeLinecap="round" />
        <path d="M37 20v6h-6" fill="none" stroke="#F9EFDB" strokeWidth="4" strokeLinecap="round" />
        <path d="M42 38a10 10 0 0 1-15 4" fill="none" stroke="#39d353" strokeWidth="4" strokeLinecap="round" />
        <path d="M27 46v-6h6" fill="none" stroke="#39d353" strokeWidth="4" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="leading-none">
          <span className="text-2xl font-extrabold tracking-tight text-[#F9EFDB]">Re<span className="text-[#39d353]">Loop</span></span>
          <span className="block text-[10px] tracking-[0.18em] text-[#F9EFDB]/70">REUSE. RESELL. REPEAT.</span>
        </span>
      )}
    </span>
  );
}
