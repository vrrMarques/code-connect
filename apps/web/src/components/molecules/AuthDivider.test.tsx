import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthDivider } from './AuthDivider'

describe('AuthDivider', () => {
  it('renders the divider label', () => {
    render(<AuthDivider label="ou entre com outras contas" />)

    expect(screen.getByText(/ou entre com outras contas/i)).toBeInTheDocument()
  })
})
