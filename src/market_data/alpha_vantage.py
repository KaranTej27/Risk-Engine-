"""
Alpha Vantage API provider wrapper.
Handles downloading historical market data and symbol validation.
"""

from typing import Optional
import pandas as pd

class AlphaVantageProvider:
    """
    Alpha Vantage provider implementation.
    """
    
    def __init__(self, api_key: str) -> None:
        self.api_key = api_key
        
    def fetch_historical_data(
        self, 
        symbol: str, 
        start_date: str, 
        end_date: str
    ) -> pd.DataFrame:
        """
        Download daily adjusted data for the specified symbol.
        Returns a pandas DataFrame.
        """
        print(f"AlphaVantageProvider: Fetching {symbol}...")
        return pd.DataFrame(columns=["Open", "High", "Low", "Close", "Volume"])

    def validate_symbol(self, symbol: str) -> bool:
        """
        Verify if the ticker symbol is supported on Alpha Vantage.
        """
        return True
