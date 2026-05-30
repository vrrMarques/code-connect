import type { ButtonHTMLAttributes } from 'react'

type SocialButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  iconSrc: string
  label: string
}

export function SocialButton({
  iconSrc,
  label,
  className = '',
  ...props
}: SocialButtonProps) {
  return (
    <button
      className={`flex min-w-16 flex-col items-center gap-1 rounded-md px-2 py-1 text-xs text-[#f2f2f2] transition hover:text-[#78f47c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78f47c] ${className}`}
      type="button"
      {...props}
    >
      <img alt="" className="h-8 w-8 object-contain" src={iconSrc} />
      <span>{label}</span>
    </button>
  )
}
