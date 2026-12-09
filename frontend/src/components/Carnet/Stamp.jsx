// Tampon encreur : réservé aux points de vigilance.
export default function Stamp({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[50%] border-[2.5px] border-carnet-stamp px-3 py-1.5 text-[13px] font-black uppercase tracking-[0.06em] text-carnet-stamp -rotate-6 select-none ${className}`}
    >
      {children}
    </span>
  )
}
