"""
Drawdown and maximum drawdown calculations.
"""

import pandas as pd
from src.risk_metrics.validation import validate_series_input

def calculate_drawdown_series(prices: pd.Series) -> pd.Series:
    """
    Calculates the drawdown time series from a price series.
    
    Definition:
        Drawdown_t = (Peak_t - Price_t) / Peak_t, where Peak_t is the cumulative max price.
        
    Parameters:
        prices (pd.Series): Time series of asset prices.
        
    Returns:
        pd.Series: Drawdowns series as positive magnitudes (e.g. 0.05 for 5% drop).
    """
    clean_prices = validate_series_input(prices, min_obs=2)
    
    if (clean_prices <= 0).any():
        raise ValueError("Prices must be strictly positive to calculate drawdown.")
        
    running_peak = clean_prices.cummax()
    drawdowns = (running_peak - clean_prices) / running_peak
    return drawdowns

def calculate_max_drawdown_from_prices(prices: pd.Series) -> float:
    """
    Calculates the maximum peak-to-trough drawdown from a price series.
    
    Parameters:
        prices (pd.Series): Time series of asset prices.
        
    Returns:
        float: Maximum drawdown as a positive loss magnitude.
    """
    drawdowns = calculate_drawdown_series(prices)
    return float(drawdowns.max())

def calculate_max_drawdown_from_returns(returns: pd.Series) -> float:
    """
    Calculates the maximum peak-to-trough drawdown from a returns series.
    
    Parameters:
        returns (pd.Series): Series of asset returns.
        
    Returns:
        float: Maximum drawdown as a positive loss magnitude.
    """
    clean_returns = validate_series_input(returns, min_obs=1)
    
    # Reconstruct a price series starting at 100.0
    prices = 100.0 * (1.0 + clean_returns).cumprod()
    
    # Prepend a starting price point of 100.0 on the day prior to index start
    start_date = prices.index[0] - pd.Timedelta(days=1)
    prices_full = pd.concat([pd.Series([100.0], index=[start_date]), prices])
    
    return calculate_max_drawdown_from_prices(prices_full)
