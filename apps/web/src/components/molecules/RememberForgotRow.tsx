import { Checkbox } from '../atoms/Checkbox'

type RememberForgotRowProps = {
  checked: boolean
  forgotHref: string
  onRememberChange: (checked: boolean) => void
}

export function RememberForgotRow({
  checked,
  forgotHref,
  onRememberChange,
}: RememberForgotRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Checkbox
        checked={checked}
        label="Lembrar-me"
        onChange={(event) => onRememberChange(event.currentTarget.checked)}
      />
      <a
        className="rounded text-sm font-semibold text-[#f2f2f2] underline underline-offset-2 transition hover:text-[#78f47c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#78f47c]"
        href={forgotHref}
      >
        Esqueci a senha
      </a>
    </div>
  )
}
