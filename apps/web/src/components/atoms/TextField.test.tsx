import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { TextField } from './TextField'

describe('TextField', () => {
  it('renders with label, value changes, and error state', async () => {
    const user = userEvent.setup()

    render(
      <TextField
        error="Campo obrigatório"
        label="Email ou usuário"
        onChange={() => undefined}
      />,
    )

    const input = screen.getByLabelText(/email ou usuário/i)

    await user.type(input, 'usuario123')

    expect(input).toHaveValue('usuario123')
    expect(screen.getByRole('alert')).toHaveTextContent('Campo obrigatório')
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })
})
