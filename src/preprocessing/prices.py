"""
Price series selection module.
"""

import pandas as pd
from src.preprocessing.exceptions import MarketDataValidationError

def select_price_series(df: pd.DataFrame, prefer_adjusted: bool = True) -> pd.Series:
    """
    Standardized price selection mechanism.
    Chooses 'Adj Close' when available and prefer_adjusted is True.
    Falls back to 'Close' if 'Adj Close' is missing or not preferred.
    Raises MarketDataValidationError if neither is available.
    Returns a pandas Series named 'Price' preserving the DatetimeIndex.
    """
    if "Adj Close" in df.columns and prefer_adjusted:
        price_series = df["Adj Close"]
    elif "Close" in df.columns:
        price_series = df["Close"]
    else:
        # Check if there is a single column or 'Price' column
        if "Price" in df.columns:
            price_series = df["Price"]
        elif len(df.columns) == 1:
            price_series = df[df.columns[0]]
        else:
            raise MarketDataValidationError(
                "Neither 'Adj Close' nor 'Close' column found in DataFrame, "
                "and price preference could not be resolved."
            )
            
    # Copy to avoid view mutation issues and name it 'Price'
    price_series = price_series.copy()
    price_series.name = "Price"
    return price_series
