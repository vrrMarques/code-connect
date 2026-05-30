import { SocialButton } from '../atoms/SocialButton'

export type SocialProvider = {
  iconSrc: string
  label: string
}

type SocialLoginGroupProps = {
  onProviderSelect: (provider: string) => void
  providers: SocialProvider[]
}

export function SocialLoginGroup({
  onProviderSelect,
  providers,
}: SocialLoginGroupProps) {
  return (
    <div className="flex justify-center gap-6">
      {providers.map((provider) => (
        <SocialButton
          iconSrc={provider.iconSrc}
          key={provider.label}
          label={provider.label}
          onClick={() => onProviderSelect(provider.label)}
        />
      ))}
    </div>
  )
}
