"""
Historical volatility calculations.
"""

import pandas as pd
import numpy as np
from src.risk_metrics.validation import validate_series_input, validate_periods_per_year

def calculate_historical_volatility(
    returns: pd.Series,
    periods_per_year: int = 252,
    annualize: bool = False
) -> float:
    """
    Calculates the historical standard deviation of returns.
    
    Parameters:
        returns (pd.Series): Daily or periodic returns series.
        periods_per_year (int): Configuration for annualization factors (default 252).
        annualize (bool): True to return annualized volatility.
        
    Returns:
        float: Computed volatility.
    """
    # Enforce validation
    clean_returns = validate_series_input(returns, min_obs=2)
    validate_periods_per_year(periods_per_year)
    
    # Calculate sample standard deviation (ddof=1)
    daily_vol = float(clean_returns.std(ddof=1))
    
    if annualize:
        return daily_vol * np.sqrt(periods_per_year)
        
    return daily_vol
