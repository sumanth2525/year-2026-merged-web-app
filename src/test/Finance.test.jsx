import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Finance from '../pages/Finance'
import { supabase } from '../lib/supabase'

// Mock Recharts to avoid ResizeObserver issues
vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }) => <div data-testid="responsive-container">{children}</div>,
  LineChart: ({ children }) => <div data-testid="line-chart">{children}</div>,
  Line: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  Legend: () => null,
  PieChart: ({ children }) => <div data-testid="pie-chart">{children}</div>,
  Pie: () => null,
  Cell: () => null,
}))

vi.mock('../lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn(() => Promise.resolve({
          data: [
            { id: 1, amount: 50, category: 'Food', description: 'Lunch', date: '2024-01-01' },
            { id: 2, amount: 20, category: 'Transport', description: 'Uber', date: '2024-01-01' }
          ],
          error: null
        }))
      })),
      insert: vi.fn(() => Promise.resolve({
        data: [{ id: 3, amount: 30, category: 'Shopping', description: 'Groceries', date: '2024-01-01' }],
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

describe('Finance Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render finance tracker page', () => {
    renderWithRouter(<Finance />)
    expect(screen.getByText('Finance Tracker')).toBeInTheDocument()
  })

  it('should display summary cards', () => {
    renderWithRouter(<Finance />)
    expect(screen.getByText('Today')).toBeInTheDocument()
    expect(screen.getByText('This Month')).toBeInTheDocument()
    expect(screen.getByText('Average Daily')).toBeInTheDocument()
  })

  it('should show period selector buttons', () => {
    renderWithRouter(<Finance />)
    expect(screen.getByText('Day')).toBeInTheDocument()
    expect(screen.getByText('Week')).toBeInTheDocument()
    expect(screen.getByText('Month')).toBeInTheDocument()
  })

  it('should toggle period selection', () => {
    renderWithRouter(<Finance />)
    const weekButton = screen.getByText('Week')
    
    fireEvent.click(weekButton)
    expect(weekButton).toHaveClass(/bg-orange-500/)
  })

  it('should show add expense button', () => {
    renderWithRouter(<Finance />)
    expect(screen.getByText('Add Expense')).toBeInTheDocument()
  })

  it('should display expense form when add button is clicked', () => {
    renderWithRouter(<Finance />)
    const addButton = screen.getByText('Add Expense')
    
    fireEvent.click(addButton)
    expect(screen.getByPlaceholderText('Amount')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Description')).toBeInTheDocument()
  })

  it('should handle expense form input', () => {
    renderWithRouter(<Finance />)
    const addButton = screen.getByText('Add Expense')
    fireEvent.click(addButton)
    
    const amountInput = screen.getByPlaceholderText('Amount')
    const descriptionInput = screen.getByPlaceholderText('Description')
    
    fireEvent.change(amountInput, { target: { value: '100' } })
    fireEvent.change(descriptionInput, { target: { value: 'Test Expense' } })
    
    expect(amountInput.value).toBe('100')
    expect(descriptionInput.value).toBe('Test Expense')
  })

  it('should display expense log section', () => {
    renderWithRouter(<Finance />)
    expect(screen.getByText('Expense Log')).toBeInTheDocument()
  })
})

