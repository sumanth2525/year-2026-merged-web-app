# 🧪 How to Run Unit Tests

## Frontend Tests (React)

### Install Dependencies (if not already done)
```bash
npm install
```

### Run Tests
```bash
# Run all tests
npm test

# Run in watch mode (auto-rerun on changes)
npm test -- --watch

# Run with UI
npm run test:ui

# Run with coverage report
npm run test:coverage
```

## Backend Tests (Python)

### Install Dependencies
```bash
pip install pytest pytest-asyncio httpx
```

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

## Quick Test Commands

### Test Everything
```bash
# Frontend
npm test

# Backend (in new terminal)
cd backend && pytest -v
```

## Test Files Created

### Frontend Tests
- ✅ `src/test/Health.test.jsx` - Health page tests
- ✅ `src/test/Finance.test.jsx` - Finance page tests  
- ✅ `src/test/Home.test.jsx` - Home dashboard tests
- ✅ `src/test/Layout.test.jsx` - Layout/navigation tests
- ✅ `src/test/Notes.test.jsx` - Notes page tests

### Backend Tests
- ✅ `backend/test_main.py` - API endpoint tests
- ✅ `backend/test_supabase_client.py` - Supabase client tests

## What's Tested

### Frontend
- Component rendering
- User interactions (clicks, form inputs)
- Form validation
- Data loading from Supabase
- Error handling
- Navigation

### Backend
- API endpoints (GET, POST)
- Request/response handling
- Error handling
- Data validation
- CORS configuration
- Supabase integration

## Expected Results

After running tests, you should see:
- ✅ All tests passing
- ✅ Coverage reports
- ✅ No errors

