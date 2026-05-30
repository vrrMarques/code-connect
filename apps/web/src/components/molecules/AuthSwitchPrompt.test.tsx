import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthSwitchPrompt } from './AuthSwitchPrompt'

describe('AuthSwitchPrompt', () => {
  it('renders label and target link', () => {
    render(
      <AuthSwitchPrompt
        label="Ainda não tem conta?"
        linkHref="/cadastro"
        linkLabel="Crie seu cadastro!"
      />,
    )

    expect(screen.getByText(/ainda não tem conta/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /crie seu cadastro/i })).toHaveAttribute(
      'href',
      '/cadastro',
    )
  })
})
