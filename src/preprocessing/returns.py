"""
Module for calculating simple and log returns.
"""

import pandas as pd
import numpy as np
from src.preprocessing.exceptions import InvalidPriceDataError

def calculate_simple_returns(prices: pd.Series) -> pd.Series:
    """
    Calculates arithmetic/simple returns from a price series.
    
    Definition:
        R_t = (P_t / P_{t-1}) - 1
        
    Parameters:
        prices (pd.Series): Time series of asset prices.
        
    Returns:
        pd.Series: Computed simple returns series, preserving the DatetimeIndex 
                   and dropping the first entry (which is NaN).
                   
    Raises:
        TypeError: If input is not a pandas Series.
        InvalidPriceDataError: If any price is less than or equal to zero.
    """
    if not isinstance(prices, pd.Series):
        raise TypeError("Input prices must be a pandas Series.")
        
    if (prices <= 0).any():
        raise InvalidPriceDataError("Price values must be strictly positive to calculate simple returns.")
        
    # Use standard pandas pct_change and slice off the first element (NaN)
    returns = prices.pct_change().iloc[1:]
    
    # Ensure Series name is indicative of simple returns
    returns.name = "Simple_Return"
    return returns

def calculate_log_returns(prices: pd.Series) -> pd.Series:
    """
    Calculates continuously compounded/log returns from a price series.
    
    Definition:
        r_t = ln(P_t / P_{t-1})
        
    Parameters:
        prices (pd.Series): Time series of asset prices.
        
    Returns:
        pd.Series: Computed log returns series, preserving the DatetimeIndex 
                   and dropping the first entry (which is NaN).
                   
    Raises:
        TypeError: If input is not a pandas Series.
        InvalidPriceDataError: If any price is less than or equal to zero.
    """
    if not isinstance(prices, pd.Series):
        raise TypeError("Input prices must be a pandas Series.")
        
    if (prices <= 0).any():
        raise InvalidPriceDataError("Price values must be strictly positive to calculate log returns.")
        
    # Calculate natural log of price ratios
    returns = np.log(prices / prices.shift(1)).iloc[1:]
    
    # Ensure Series name is indicative of log returns
    returns.name = "Log_Return"
    return returns

def calculate_multi_asset_returns(df: pd.DataFrame, method: str = "simple") -> pd.DataFrame:
    """
    Calculates simple or log returns across multiple asset price series in a DataFrame.
    
    Parameters:
        df (pd.DataFrame): DataFrame where each column is an asset's price series.
        method (str): 'simple' for arithmetic, 'log' for log returns.
        
    Returns:
        pd.DataFrame: DataFrame of computed asset returns, aligned by trading date.
        
    Raises:
        TypeError: If input is not a pandas DataFrame.
        InvalidPriceDataError: If any price column contains non-positive values.
        ValueError: If method is not 'simple' or 'log'.
    """
    if not isinstance(df, pd.DataFrame):
        raise TypeError("Input must be a pandas DataFrame.")
        
    for col in df.columns:
        if (df[col] <= 0).any():
            raise InvalidPriceDataError(f"Price values in column '{col}' must be strictly positive.")
            
    if method == "simple":
        returns_df = df.pct_change().iloc[1:]
    elif method == "log":
        returns_df = np.log(df / df.shift(1)).iloc[1:]
    else:
        raise ValueError(f"Unknown return calculation method: {method}")
        
    return returns_df
