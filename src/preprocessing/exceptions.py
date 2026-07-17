"""
Custom exceptions for the preprocessing pipeline.
"""

class MarketDataValidationError(ValueError):
    """Base exception class for all market data validation errors."""
    pass

class InvalidPriceDataError(MarketDataValidationError):
    """Exception raised when price data values are invalid (e.g. negative prices, non-numeric)."""
    pass

class InsufficientDataError(MarketDataValidationError):
    """Exception raised when there is insufficient historical data to compute returns."""
    pass
