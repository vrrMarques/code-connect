import { useState, type FormEvent } from 'react'
import { Button } from '../atoms/Button'
import { TextField } from '../atoms/TextField'
import { AuthDivider } from '../molecules/AuthDivider'
import { AuthSwitchPrompt } from '../molecules/AuthSwitchPrompt'
import { RememberForgotRow } from '../molecules/RememberForgotRow'
import { SocialLoginGroup, type SocialProvider } from '../molecules/SocialLoginGroup'

const socialProviders: SocialProvider[] = [
  { iconSrc: '/Github.png', label: 'Github' },
  { iconSrc: '/Google.png', label: 'Gmail' },
]

type LoginErrors = {
  password?: string
  username?: string
}

export function LoginForm() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [statusMessage, setStatusMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: LoginErrors = {}

    if (!username.trim()) {
      nextErrors.username = 'Informe seu email ou usuário.'
    }

    if (!password.trim()) {
      nextErrors.password = 'Informe sua senha.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('')
      return
    }

    setStatusMessage('Login validado localmente.')
  }

  function handleSocialProvider(provider: string) {
    setStatusMessage(`Login com ${provider} selecionado.`)
  }

  return (
    <form className="flex flex-col gap-7" noValidate onSubmit={handleSubmit}>
      <div className="space-y-8">
        <div className="space-y-7">
          <h1 className="text-3xl font-extrabold text-[#f2f2f2]">Login</h1>
          <p className="text-xl font-semibold text-[#f2f2f2]">
            Boas-vindas! Faça seu login.
          </p>
        </div>

        <div className="space-y-5">
          <TextField
            autoComplete="username"
            error={errors.username}
            label="Email ou usuário"
            name="username"
            onChange={(event) => setUsername(event.currentTarget.value)}
            placeholder="usuario123"
            value={username}
          />
          <TextField
            autoComplete="current-password"
            error={errors.password}
            label="Senha"
            name="password"
            onChange={(event) => setPassword(event.currentTarget.value)}
            placeholder="******"
            type="password"
            value={password}
          />
          <RememberForgotRow
            checked={rememberMe}
            forgotHref="#recuperar-senha"
            onRememberChange={setRememberMe}
          />
        </div>
      </div>

      <Button type="submit">Login</Button>

      <div className="space-y-3">
        <AuthDivider label="ou entre com outras contas" />
        <SocialLoginGroup
          onProviderSelect={handleSocialProvider}
          providers={socialProviders}
        />
      </div>

      <AuthSwitchPrompt
        label="Ainda não tem conta?"
        linkHref="#cadastro"
        linkLabel="Crie seu cadastro!"
      />

      <p aria-live="polite" className="min-h-5 text-center text-sm text-[#78f47c]">
        {statusMessage}
      </p>
    </form>
  )
}
