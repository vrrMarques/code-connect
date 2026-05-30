import { LoginForm } from '../components/organisms/LoginForm'
import { AuthLayout } from '../components/templates/AuthLayout'

export function LoginPage() {
  return (
    <AuthLayout
      bannerAlt="Pessoa usando o Code Connect em ambiente digital"
      bannerSrc="/banner.png"
    >
      <LoginForm />
    </AuthLayout>
  )
}
