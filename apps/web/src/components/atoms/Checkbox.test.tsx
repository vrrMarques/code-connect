import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('toggles when clicked by label', async () => {
    const user = userEvent.setup()

    render(<Checkbox label="Lembrar-me" />)

    const checkbox = screen.getByRole('checkbox', { name: /lembrar-me/i })

    await user.click(screen.getByText(/lembrar-me/i))

    expect(checkbox).toBeChecked()
  })
})
