# Unit Tests Guide

This project includes comprehensive unit tests for both frontend and backend.

## 🧪 Frontend Tests (React)

### Setup
Tests use **Vitest** and **React Testing Library**.

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### Test Files

- `src/test/Health.test.jsx` - Health tracking page tests
- `src/test/Finance.test.jsx` - Finance page tests
- `src/test/Home.test.jsx` - Home dashboard tests
- `src/test/Layout.test.jsx` - Layout component tests
- `src/test/Notes.test.jsx` - Notes page tests

### What's Tested

✅ Component rendering
✅ User interactions (clicks, form inputs)
✅ Form validation
✅ Data loading
✅ Error handling
✅ Navigation

## 🐍 Backend Tests (Python)

### Setup
Tests use **pytest** and **FastAPI TestClient**.

### Run Tests

```bash
# Run all backend tests
cd backend
pytest

# Run with verbose output
pytest -v

# Run specific test file
pytest test_main.py

# Run with coverage
pytest --cov=main --cov-report=html
```

### Test Files

- `backend/test_main.py` - API endpoint tests
- `backend/test_supabase_client.py` - Supabase client tests

### What's Tested

✅ API endpoints (GET, POST)
✅ Request/response handling
✅ Error handling
✅ Data validation
✅ CORS configuration
✅ Supabase client initialization

## 📊 Test Coverage

### Frontend Coverage
- Component rendering: ✅
- User interactions: ✅
- Form handling: ✅
- Data fetching: ✅
- Error states: ✅

### Backend Coverage
- API endpoints: ✅
- Request validation: ✅
- Error handling: ✅
- Database operations: ✅

## 🎯 Running All Tests

### Frontend
```bash
npm test
```

### Backend
```bash
cd backend
pytest -v
```

### Both
```bash
# Terminal 1 - Frontend
npm test

# Terminal 2 - Backend
cd backend && pytest -v
```

## 📝 Writing New Tests

### Frontend Test Example
```javascript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import MyComponent from './MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

### Backend Test Example
```python
import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_endpoint():
    response = client.get("/api/endpoint")
    assert response.status_code == 200
```

## 🔧 Test Configuration

- **Frontend**: `vitest.config.js`
- **Backend**: `pytest.ini`

## ✅ Test Checklist

Before committing:
- [ ] All frontend tests pass
- [ ] All backend tests pass
- [ ] No console errors
- [ ] Coverage is acceptable (>70%)

## 🐛 Debugging Tests

### Frontend
```bash
# Run with debug output
npm test -- --reporter=verbose

# Run specific test
npm test -- Health.test.jsx
```

### Backend
```bash
# Run with print statements
pytest -s test_main.py

# Run specific test
pytest test_main.py::TestRootEndpoint::test_root_endpoint
```

