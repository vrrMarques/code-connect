import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { RememberForgotRow } from './RememberForgotRow'

describe('RememberForgotRow', () => {
  it('toggles remember option and renders forgot link', async () => {
    const onRememberChange = vi.fn()
    const user = userEvent.setup()

    render(
      <RememberForgotRow
        checked={false}
        forgotHref="/recuperar-senha"
        onRememberChange={onRememberChange}
      />,
    )

    await user.click(screen.getByRole('checkbox', { name: /lembrar-me/i }))

    expect(onRememberChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole('link', { name: /esqueci a senha/i })).toHaveAttribute(
      'href',
      '/recuperar-senha',
    )
  })
})
