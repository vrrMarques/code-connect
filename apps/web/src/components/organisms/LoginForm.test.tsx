import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LoginForm } from './LoginForm'

describe('LoginForm', () => {
  it('validates required fields on submit', async () => {
    const user = userEvent.setup()

    render(<LoginForm />)

    await user.click(screen.getByRole('button', { name: /^login/i }))

    expect(screen.getByText(/informe seu email ou usuário/i)).toBeInTheDocument()
    expect(screen.getByText(/informe sua senha/i)).toBeInTheDocument()
  })

  it('accepts credentials, toggles remember option, and submits locally', async () => {
    const user = userEvent.setup()

    render(<LoginForm />)

    await user.type(screen.getByLabelText(/email ou usuário/i), 'usuario123')
    await user.type(screen.getByLabelText(/senha/i), 'segredo')
    await user.click(screen.getByRole('checkbox', { name: /lembrar-me/i }))
    await user.click(screen.getByRole('button', { name: /^login/i }))

    expect(screen.getByRole('checkbox', { name: /lembrar-me/i })).not.toBeChecked()
    expect(screen.getByText(/login validado localmente/i)).toBeInTheDocument()
  })

  it('reports selected social login provider', async () => {
    const user = userEvent.setup()

    render(<LoginForm />)

    await user.click(screen.getByRole('button', { name: /gmail/i }))

    expect(screen.getByText(/login com gmail selecionado/i)).toBeInTheDocument()
  })
})
