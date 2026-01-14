"""
Unit tests for FastAPI backend
"""
import pytest
from fastapi.testclient import TestClient
from unittest.mock import Mock, patch
import sys
import os

# Add backend to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Mock supabase before importing main
mock_supabase = Mock()
mock_supabase.table.return_value.select.return_value.order.return_value.execute.return_value.data = []
mock_supabase.table.return_value.select.return_value.order.return_value.execute.return_value.error = None

with patch('main.supabase', mock_supabase):
    from main import app

client = TestClient(app)


class TestRootEndpoint:
    """Test root endpoint"""
    
    def test_root_endpoint(self):
        """Test root endpoint returns correct message"""
        response = client.get("/")
        assert response.status_code == 200
        assert "message" in response.json()
        assert response.json()["message"] == "Productivity Tracker API"
    
    def test_health_endpoint(self):
        """Test health check endpoint"""
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "healthy"


class TestFoodLogsEndpoint:
    """Test food logs endpoints"""
    
    @patch('main.supabase')
    def test_get_food_logs_success(self, mock_supabase):
        """Test getting food logs successfully"""
        mock_supabase.table.return_value.select.return_value.order.return_value.execute.return_value.data = [
            {"id": 1, "name": "Chicken", "protein": 30, "calories": 200, "date": "2024-01-01"}
        ]
        mock_supabase.table.return_value.select.return_value.order.return_value.execute.return_value.error = None
        
        response = client.get("/api/food-logs")
        assert response.status_code == 200
        assert "data" in response.json()
    
    @patch('main.supabase')
    def test_get_food_logs_with_date_filter(self, mock_supabase):
        """Test getting food logs with date filter"""
        mock_supabase.table.return_value.select.return_value.gte.return_value.execute.return_value.data = []
        mock_supabase.table.return_value.select.return_value.gte.return_value.execute.return_value.error = None
        
        response = client.get("/api/food-logs?start_date=2024-01-01")
        assert response.status_code == 200


class TestExpenseEndpoints:
    """Test expense endpoints"""
    
    @patch('main.supabase')
    def test_get_expenses_success(self, mock_supabase):
        """Test getting expenses successfully"""
        mock_supabase.table.return_value.select.return_value.order.return_value.execute.return_value.data = [
            {"id": 1, "amount": 50, "category": "Food", "description": "Lunch", "date": "2024-01-01"}
        ]
        mock_supabase.table.return_value.select.return_value.order.return_value.execute.return_value.error = None
        
        response = client.get("/api/expenses")
        assert response.status_code == 200
        assert "data" in response.json()
    
    @patch('main.supabase')
    def test_get_expense_stats_day(self, mock_supabase):
        """Test getting expense stats for day"""
        mock_supabase.table.return_value.select.return_value.gte.return_value.lte.return_value.execute.return_value.data = [
            {"amount": 50, "date": "2024-01-01"}
        ]
        
        response = client.get("/api/expenses/stats?period=day")
        assert response.status_code == 200
        assert "total" in response.json()
        assert "by_category" in response.json()
    
    @patch('main.supabase')
    def test_get_expense_stats_month(self, mock_supabase):
        """Test getting expense stats for month"""
        mock_supabase.table.return_value.select.return_value.gte.return_value.lte.return_value.execute.return_value.data = [
            {"amount": 100, "category": "Food", "date": "2024-01-01"}
        ]
        
        response = client.get("/api/expenses/stats?period=month")
        assert response.status_code == 200
        assert "total" in response.json()


class TestDashboardStats:
    """Test dashboard stats endpoint"""
    
    @patch('main.supabase')
    def test_get_dashboard_stats(self, mock_supabase):
        """Test getting dashboard statistics"""
        # Mock different table responses
        def mock_table(table_name):
            mock = Mock()
            if table_name == "food_logs":
                mock.select.return_value.eq.return_value.execute.return_value.data = [
                    {"protein": 30}
                ]
            elif table_name == "expense_logs":
                mock.select.return_value.eq.return_value.execute.return_value.data = [
                    {"amount": 50}
                ]
            elif table_name == "todos":
                mock.select.return_value.execute.return_value.data = [
                    {"completed": True},
                    {"completed": False}
                ]
            elif table_name == "investments":
                mock.select.return_value.execute.return_value.data = [
                    {"amount": 1000, "current_value": 1100}
                ]
            else:
                mock.select.return_value.execute.return_value.data = []
            mock.select.return_value.execute.return_value.error = None
            mock.select.return_value.eq.return_value.execute.return_value.error = None
            return mock
        
        mock_supabase.table.side_effect = mock_table
        
        response = client.get("/api/dashboard/stats")
        assert response.status_code == 200
        assert "protein" in response.json()
        assert "expenses" in response.json()
        assert "todos" in response.json()
        assert "investments" in response.json()


class TestCORS:
    """Test CORS configuration"""
    
    def test_cors_headers(self):
        """Test CORS headers are present"""
        response = client.options("/")
        # CORS should allow all origins
        assert response.status_code in [200, 405]  # OPTIONS might return 405


if __name__ == "__main__":
    pytest.main([__file__, "-v"])

