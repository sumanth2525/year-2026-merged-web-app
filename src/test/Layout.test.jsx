import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import Layout from '../components/Layout'

describe('Layout Component', () => {
  it('should render navigation with title', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Test Content</div>
        </Layout>
      </BrowserRouter>
    )
    expect(screen.getByText('Productivity Tracker')).toBeInTheDocument()
  })

  it('should render navigation links on desktop', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Test Content</div>
        </Layout>
      </BrowserRouter>
    )
    // Desktop navigation should show - use getAllByText since there are multiple (desktop + mobile)
    const homeLinks = screen.getAllByText('Home')
    expect(homeLinks.length).toBeGreaterThan(0)
  })

  it('should show mobile menu button', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Test Content</div>
        </Layout>
      </BrowserRouter>
    )
    // Menu button should be present (may be hidden on desktop)
    const menuButton = screen.queryByRole('button', { name: /menu|toggle/i })
    expect(menuButton || screen.getByLabelText('Toggle menu')).toBeTruthy()
  })

  it('should render children content', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Test Content</div>
        </Layout>
      </BrowserRouter>
    )
    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('should highlight active route', () => {
    render(
      <MemoryRouter initialEntries={['/health']}>
        <Layout>
          <div>Health Page</div>
        </Layout>
      </MemoryRouter>
    )
    // Active route should have different styling - use getAllByText since there are multiple
    const healthLinks = screen.getAllByText('Health')
    expect(healthLinks.length).toBeGreaterThan(0)
    // Check that at least one has the active class
    const activeLink = healthLinks.find(link => 
      link.className.includes('bg-primary-100') || link.className.includes('text-primary-700')
    )
    expect(activeLink).toBeTruthy()
  })
})

