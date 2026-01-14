"""
Unit tests for Supabase client
"""
import pytest
import os
from unittest.mock import patch, Mock
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))


class TestSupabaseClient:
    """Test Supabase client initialization"""
    
    @patch.dict(os.environ, {
        'SUPABASE_URL': 'https://test.supabase.co',
        'SUPABASE_SERVICE_KEY': 'test-key'
    })
    def test_supabase_client_initialization(self):
        """Test Supabase client initializes with correct environment variables"""
        # Reload module to pick up new env vars
        import importlib
        if 'supabase_client' in sys.modules:
            importlib.reload(sys.modules['supabase_client'])
        
        from supabase_client import supabase
        assert supabase is not None
    
    @patch.dict(os.environ, {}, clear=True)
    def test_missing_environment_variables(self):
        """Test that missing environment variables raise error"""
        # This should raise ValueError
        with pytest.raises((ValueError, AttributeError)):
            import importlib
            if 'supabase_client' in sys.modules:
                del sys.modules['supabase_client']
            from supabase_client import supabase


if __name__ == "__main__":
    pytest.main([__file__, "-v"])

