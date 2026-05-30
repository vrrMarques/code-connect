import type { InputHTMLAttributes } from 'react'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
}

export function Checkbox({ label, className = '', ...props }: CheckboxProps) {
  return (
    <label className={`inline-flex items-center gap-2 text-sm text-[#a7a7a7] ${className}`}>
      <input
        className="peer sr-only"
        type="checkbox"
        {...props}
      />
      <span
        aria-hidden="true"
        className="grid h-6 w-6 place-items-center rounded border-2 border-[#9c9c9c] bg-transparent text-[#78f47c] peer-checked:before:content-['✓'] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#78f47c]"
      />
      <span>{label}</span>
    </label>
  )
}
