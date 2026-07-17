"""
High-level orchestration pipeline for financial preprocessing and returns.
"""

import pandas as pd
import numpy as np
from src.preprocessing.exceptions import MarketDataValidationError, InsufficientDataError, InvalidPriceDataError
from src.preprocessing.validation import validate_structure, validate_strict
from src.preprocessing.cleaning import clean_market_data
from src.preprocessing.prices import select_price_series
from src.preprocessing.returns import calculate_simple_returns, calculate_log_returns

def validate_final_returns(returns: pd.Series) -> None:
    """
    Ensures final return series has no NaN, no infs, and contains data.
    """
    if not isinstance(returns, pd.Series):
        raise MarketDataValidationError("Calculated returns must be a pandas Series.")
        
    if returns.empty:
        raise InsufficientDataError("Insufficient observations to generate returns.")
        
    if returns.isna().any():
        raise InvalidPriceDataError("Calculated returns contain NaN values.")
        
    if np.isinf(returns).any():
        raise InvalidPriceDataError("Calculated returns contain infinite values.")

def run_preprocessing_pipeline(
    df: pd.DataFrame,
    return_type: str = "simple",
    frequency: str = "daily",
    missing_strategy: str = "drop",
    max_consecutive_ffill: int = 5,
    prefer_adjusted: bool = True,
    required_columns: list = None
) -> pd.Series:
    """
    Executes the preprocessing and returns calculation pipeline.
    
    Order of execution:
      1. Structural Validation:
         Checks DataFrame types and column presence without rejecting correctable issues.
      2. Cleaning:
         Deduplicates, sorts chronologically, replaces infs, handles missing values (default strategy 'drop').
      3. Strict Validation:
         Verifies sorted order, lack of duplicates, lack of NaNs, positive prices, and length limits.
      4. Price Series Selection:
         Extracts standardized analysis price series (preferring Adj Close).
      5. Frequency Resampling:
         If weekly/monthly, resamples the price series using period-end last available price.
      6. Return Calculation:
         Computes arithmetic or continuously compounded returns.
      7. Final Return Validation:
         Asserts correctness and integrity of return output series.
         
    Parameters:
      df (pd.DataFrame): Raw input market data.
      return_type (str): 'simple' or 'log' return calculation method.
      frequency (str): 'daily', 'weekly', or 'monthly'.
      missing_strategy (str): 'drop', 'ffill', or 'interpolate'.
      max_consecutive_ffill (int): Limit on consecutive forward fills.
      prefer_adjusted (bool): Whether to prefer Adjusted Close prices.
      required_columns (list): Customizable columns list required structurally.
      
    Returns:
      pd.Series: Clean validated asset returns series.
    """
    # 1. Structural Validation
    validate_structure(df, required_columns)
    
    # 2. Cleaning
    cleaned_df = clean_market_data(
        df=df,
        duplicate_strategy="first",
        missing_strategy=missing_strategy,
        max_consecutive_ffill=max_consecutive_ffill
    )
    
    # 3. Strict Validation
    validate_strict(cleaned_df, required_columns)
    
    # 4. Price Series Selection
    prices = select_price_series(cleaned_df, prefer_adjusted=prefer_adjusted)
    
    # 5. Frequency Resampling on the selected price series
    if frequency == "daily":
        resampled_prices = prices
    elif frequency == "weekly":
        # Resample on weekly basis (typically ending Fridays)
        resampled_prices = prices.resample("W").last()
        # Drop any resampled rows that resulted in NaN (e.g. empty weeks)
        resampled_prices = resampled_prices.dropna()
    elif frequency == "monthly":
        # Resample on monthly basis
        try:
            resampled_prices = prices.resample("ME").last()
        except ValueError:
            # Fallback for older pandas versions where ME is not defined
            resampled_prices = prices.resample("M").last()
        resampled_prices = resampled_prices.dropna()
    else:
        raise ValueError(f"Unsupported frequency: {frequency}")
        
    # 6. Return Calculation
    if return_type == "simple":
        returns = calculate_simple_returns(resampled_prices)
    elif return_type == "log":
        returns = calculate_log_returns(resampled_prices)
    else:
        raise ValueError(f"Unsupported return_type: {return_type}")
        
    # 7. Final Return Validation
    validate_final_returns(returns)
    
    return returns
