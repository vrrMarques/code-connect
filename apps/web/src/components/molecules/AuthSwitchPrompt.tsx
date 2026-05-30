type AuthSwitchPromptProps = {
  label: string
  linkHref: string
  linkLabel: string
}

export function AuthSwitchPrompt({
  label,
  linkHref,
  linkLabel,
}: AuthSwitchPromptProps) {
  return (
    <div className="text-center">
      <p className="text-sm text-[#f2f2f2]">{label}</p>
      <a
        className="mt-3 inline-flex items-center gap-2 rounded text-lg text-[#78f47c] transition hover:text-[#9dffa0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#78f47c]"
        href={linkHref}
      >
        <span>{linkLabel}</span>
        <span aria-hidden="true" className="text-xl">
          ▣
        </span>
      </a>
    </div>
  )
}
