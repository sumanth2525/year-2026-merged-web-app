import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Home from '../pages/Home'
import { supabase } from '../lib/supabase'

vi.mock('../lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => Promise.resolve({
        data: [],
        error: null
      }))
    }))
  }
}))

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('Home Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render home page with welcome message', () => {
    renderWithRouter(<Home />)
    expect(screen.getByText(/Welcome Back!/i)).toBeInTheDocument()
  })

  it('should display quick stats cards', () => {
    renderWithRouter(<Home />)
    // Check for specific stat cards that should be present
    expect(screen.getByText('Recent Expenses')).toBeInTheDocument()
    expect(screen.getByText('Upcoming Reminders')).toBeInTheDocument()
  })

  it('should display recent expenses section', () => {
    renderWithRouter(<Home />)
    expect(screen.getByText('Recent Expenses')).toBeInTheDocument()
  })

  it('should display upcoming reminders section', () => {
    renderWithRouter(<Home />)
    expect(screen.getByText('Upcoming Reminders')).toBeInTheDocument()
  })

  it('should display quick actions section', () => {
    renderWithRouter(<Home />)
    expect(screen.getByText('Quick Actions')).toBeInTheDocument()
  })

  it('should have links to different sections', () => {
    renderWithRouter(<Home />)
    const healthLink = screen.getByText(/Add Meal/i)
    expect(healthLink).toBeInTheDocument()
  })
})

