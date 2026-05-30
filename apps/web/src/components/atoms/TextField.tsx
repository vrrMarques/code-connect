import { useId, type InputHTMLAttributes } from 'react'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export function TextField({
  id,
  label,
  error,
  className = '',
  ...props
}: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className="flex flex-col gap-2">
      <label className="text-base font-medium text-[#f2f2f2]" htmlFor={inputId}>
        {label}
      </label>
      <input
        aria-describedby={error ? errorId : undefined}
        aria-invalid={Boolean(error)}
        className={`h-10 rounded bg-[#9c9c9c] px-4 text-sm font-medium text-[#1f2525] placeholder:text-[#313737] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78f47c] ${className}`}
        id={inputId}
        {...props}
      />
      {error ? (
        <p className="text-sm font-medium text-[#ff9d9d]" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
