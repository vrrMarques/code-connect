type BrandWatermarkProps = {
  className?: string
}

export function BrandWatermark({ className = '' }: BrandWatermarkProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute h-80 w-96 opacity-[0.32] ${className}`}
    >
      <div className="absolute left-0 top-10 h-48 w-36 rounded-[3.75rem] border-[2.2rem] border-[#123038]" />
      <div className="absolute left-28 top-0 h-48 w-36 rounded-[3.75rem] border-[2.2rem] border-[#123038]" />
      <div className="absolute left-28 top-32 h-24 w-28 border-y-[2.2rem] border-[#123038]" />
    </div>
  )
}
