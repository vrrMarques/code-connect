type AuthDividerProps = {
  label: string
}

export function AuthDivider({ label }: AuthDividerProps) {
  return (
    <div className="flex items-center gap-4 text-sm text-[#f2f2f2]">
      <span className="h-px flex-1 bg-[#9c9c9c]" />
      <span>{label}</span>
      <span className="h-px flex-1 bg-[#9c9c9c]" />
    </div>
  )
}
