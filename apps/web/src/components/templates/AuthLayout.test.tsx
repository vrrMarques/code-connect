import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthLayout } from './AuthLayout'

describe('AuthLayout', () => {
  it('renders banner image and children', () => {
    render(
      <AuthLayout bannerAlt="Pessoa usando a plataforma" bannerSrc="/banner.png">
        <h1>Login</h1>
      </AuthLayout>,
    )

    expect(screen.getByRole('img', { name: /pessoa usando a plataforma/i })).toHaveAttribute(
      'src',
      '/banner.png',
    )
    expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument()
  })
})
