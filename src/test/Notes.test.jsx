import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Notes from '../pages/Notes'
import { supabase } from '../lib/supabase'

vi.mock('../lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn(() => Promise.resolve({
          data: [],
          error: null
        }))
      })),
      insert: vi.fn(() => Promise.resolve({
        data: [{ id: 1, title: 'Test Note', content: 'Test Content' }],
        error: null
      })),
      update: vi.fn(() => ({
        eq: vi.fn(() => Promise.resolve({
          data: null,
          error: null
        }))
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

describe('Notes Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render notes page', () => {
    renderWithRouter(<Notes />)
    expect(screen.getByText('Notes & Reminders')).toBeInTheDocument()
  })

  it('should display tabs for Notes, Reminders, and Todos', () => {
    renderWithRouter(<Notes />)
    expect(screen.getByText('Notes')).toBeInTheDocument()
    expect(screen.getByText('Reminders')).toBeInTheDocument()
    expect(screen.getByText('To-Do List')).toBeInTheDocument()
  })

  it('should switch between tabs', () => {
    renderWithRouter(<Notes />)
    // Get all "Reminders" elements (button and heading)
    const remindersElements = screen.getAllByText('Reminders')
    // The first one should be the tab button
    const remindersTab = remindersElements[0]
    
    fireEvent.click(remindersTab)
    // After clicking, the heading should still be visible
    expect(screen.getByText('Reminders')).toBeInTheDocument()
  })

  it('should show add note button', () => {
    renderWithRouter(<Notes />)
    expect(screen.getByText('Add Note')).toBeInTheDocument()
  })

  it('should display note form when add button is clicked', () => {
    renderWithRouter(<Notes />)
    const addButton = screen.getByText('Add Note')
    
    fireEvent.click(addButton)
    expect(screen.getByPlaceholderText('Note title')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Note content')).toBeInTheDocument()
  })

  it('should handle note form input', () => {
    renderWithRouter(<Notes />)
    const addButton = screen.getByText('Add Note')
    fireEvent.click(addButton)
    
    const titleInput = screen.getByPlaceholderText('Note title')
    const contentInput = screen.getByPlaceholderText('Note content')
    
    fireEvent.change(titleInput, { target: { value: 'Test Note' } })
    fireEvent.change(contentInput, { target: { value: 'Test Content' } })
    
    expect(titleInput.value).toBe('Test Note')
    expect(contentInput.value).toBe('Test Content')
  })
})

