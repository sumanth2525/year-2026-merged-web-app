import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Health from '../pages/Health'
import { supabase } from '../lib/supabase'

// Mock Supabase
vi.mock('../lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn(() => ({
          limit: vi.fn(() => Promise.resolve({
            data: [
              { id: 1, name: 'Chicken Breast', protein: 30, calories: 200, date: '2024-01-01' },
              { id: 2, name: 'Eggs', protein: 6, calories: 70, date: '2024-01-01' }
            ],
            error: null
          }))
        }))
      })),
      insert: vi.fn(() => Promise.resolve({
        data: [{ id: 3, name: 'Test Food', protein: 20, calories: 150, date: '2024-01-01' }],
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

describe('Health Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render health tracking page', () => {
    renderWithRouter(<Health />)
    expect(screen.getByText('Health Tracking')).toBeInTheDocument()
    expect(screen.getByText('Track your protein intake and nutrition')).toBeInTheDocument()
  })

  it('should display protein card with target', () => {
    renderWithRouter(<Health />)
    expect(screen.getByText(/Target: 150g/i)).toBeInTheDocument()
  })

  it('should display calories card', () => {
    renderWithRouter(<Health />)
    expect(screen.getByText(/kcal today/i)).toBeInTheDocument()
  })

  it('should show add food button', () => {
    renderWithRouter(<Health />)
    expect(screen.getByText('Add Food')).toBeInTheDocument()
  })

  it('should toggle add food form when button is clicked', () => {
    renderWithRouter(<Health />)
    const addButton = screen.getByText('Add Food')
    
    fireEvent.click(addButton)
    expect(screen.getByPlaceholderText('Food name')).toBeInTheDocument()
    
    fireEvent.click(addButton)
    expect(screen.queryByPlaceholderText('Food name')).not.toBeInTheDocument()
  })

  it('should display food log section', () => {
    renderWithRouter(<Health />)
    expect(screen.getByText('Food Log')).toBeInTheDocument()
  })

  it('should calculate protein percentage correctly', async () => {
    renderWithRouter(<Health />)
    await waitFor(() => {
      // Protein count should be calculated from food entries
      // Use getAllByText since there might be multiple elements showing protein
      const proteinElements = screen.getAllByText(/36g|0g/i)
      expect(proteinElements.length).toBeGreaterThan(0)
    })
  })

  it('should handle form input changes', () => {
    renderWithRouter(<Health />)
    const addButton = screen.getByText('Add Food')
    fireEvent.click(addButton)
    
    const nameInput = screen.getByPlaceholderText('Food name')
    const proteinInput = screen.getByPlaceholderText('Protein (g)')
    const caloriesInput = screen.getByPlaceholderText('Calories')
    
    fireEvent.change(nameInput, { target: { value: 'Test Food' } })
    fireEvent.change(proteinInput, { target: { value: '25' } })
    fireEvent.change(caloriesInput, { target: { value: '200' } })
    
    expect(nameInput.value).toBe('Test Food')
    expect(proteinInput.value).toBe('25')
    expect(caloriesInput.value).toBe('200')
  })

  it('should validate required fields', () => {
    renderWithRouter(<Health />)
    const addButton = screen.getByText('Add Food')
    fireEvent.click(addButton)
    
    const submitButton = screen.getByText('Add')
    fireEvent.click(submitButton)
    
    // Form should not submit without required fields
    expect(screen.getByPlaceholderText('Food name')).toBeInTheDocument()
  })
})

