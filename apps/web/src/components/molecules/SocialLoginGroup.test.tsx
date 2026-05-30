import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialLoginGroup } from './SocialLoginGroup'

describe('SocialLoginGroup', () => {
  it('renders providers and reports selected provider', async () => {
    const onProviderSelect = vi.fn()
    const user = userEvent.setup()

    render(
      <SocialLoginGroup
        onProviderSelect={onProviderSelect}
        providers={[{ iconSrc: '/Google.png', label: 'Gmail' }]}
      />,
    )

    await user.click(screen.getByRole('button', { name: /gmail/i }))

    expect(onProviderSelect).toHaveBeenCalledWith('Gmail')
  })
})
