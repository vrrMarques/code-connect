import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BrandWatermark } from './BrandWatermark'

describe('BrandWatermark', () => {
  it('renders as decorative content', () => {
    render(
      <div data-testid="layer">
        <BrandWatermark />
      </div>,
    )

    expect(screen.getByTestId('layer').firstChild).toHaveAttribute('aria-hidden', 'true')
  })
})
