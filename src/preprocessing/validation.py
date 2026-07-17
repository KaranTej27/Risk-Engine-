"""
Validation module for incoming market data.
"""

import pandas as pd
import numpy as np
from src.preprocessing.exceptions import MarketDataValidationError, InvalidPriceDataError, InsufficientDataError

def validate_structure(df: pd.DataFrame, required_columns: list = None) -> None:
    """
    Performs initial structural validation on the raw market data.
    Ensures input is a DataFrame, has a DatetimeIndex, and contains the required columns.
    Does NOT check for sorting, duplicates, or pricing validity.
    """
    if not isinstance(df, pd.DataFrame):
        raise MarketDataValidationError("Input data must be a pandas DataFrame.")
    
    if df.empty:
        raise MarketDataValidationError("Input DataFrame is empty.")
        
    if not isinstance(df.index, pd.DatetimeIndex):
        raise MarketDataValidationError("DataFrame index must be a pandas DatetimeIndex.")
        
    if required_columns:
        missing_cols = [col for col in required_columns if col not in df.columns]
        if missing_cols:
            raise MarketDataValidationError(f"Missing required columns: {missing_cols}")
    else:
        # Default fallback: at least one price column should exist
        price_cols = [col for col in ["Close", "Adj Close", "Open", "High", "Low", "Price"] if col in df.columns]
        if not price_cols:
            raise MarketDataValidationError("DataFrame must contain at least one valid price column (e.g., Close, Adj Close).")

def validate_strict(df: pd.DataFrame, required_columns: list = None) -> None:
    """
    Performs strict validation on the cleaned and sorted market data.
    Ensures datatypes are numeric, prices are positive, volumes are non-negative,
    index is sorted chronologically, has no duplicates, no missing/inf values,
    and has enough observations for analysis.
    """
    # 1. Structural check first
    validate_structure(df, required_columns)
    
    # 2. Chronological and Duplicate checks
    if not df.index.is_monotonic_increasing:
        raise MarketDataValidationError("Datetime index must be strictly sorted chronologically.")
        
    if df.index.duplicated().any():
        raise MarketDataValidationError("Datetime index contains duplicate timestamps.")
        
    # 3. Size check
    if len(df) < 2:
        raise InsufficientDataError("DataFrame must contain at least 2 observations to calculate returns.")
        
    # 4. Numeric & Price Validity checks
    cols_to_check = required_columns if required_columns else df.columns
    
    for col in cols_to_check:
        series = df[col]
        # Check numeric
        if not pd.api.types.is_numeric_dtype(series):
            raise InvalidPriceDataError(f"Column '{col}' must contain numeric values.")
            
        # Check NaN and Inf
        if series.isna().any() or np.isinf(series).any():
            raise InvalidPriceDataError(f"Column '{col}' contains NaN or infinite values.")
            
        # Check prices are positive (except volume, which is non-negative)
        if "volume" in col.lower():
            if (series < 0).any():
                raise InvalidPriceDataError(f"Volume column '{col}' contains negative values.")
        else:
            # Price columns must be strictly positive
            if (series <= 0).any():
                raise InvalidPriceDataError(f"Price column '{col}' contains non-positive (zero or negative) values.")
