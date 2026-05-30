import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialButton } from './SocialButton'

describe('SocialButton', () => {
  it('renders provider label and handles clicks', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup()

    render(<SocialButton iconSrc="/Github.png" label="Github" onClick={onClick} />)

    await user.click(screen.getByRole('button', { name: /github/i }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
