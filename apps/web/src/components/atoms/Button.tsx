import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
}

export function Button({ children, className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex h-14 w-full items-center justify-center gap-2 rounded-md bg-[#78f47c] px-6 text-base font-bold text-[#062217] transition hover:bg-[#8cff90] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78f47c] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="text-2xl leading-none">
        →
      </span>
    </button>
  )
}
