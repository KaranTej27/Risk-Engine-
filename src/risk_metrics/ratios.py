"""
Risk-adjusted performance ratios (Sharpe, Sortino).
"""

import pandas as pd
import numpy as np
from src.risk_metrics.validation import validate_series_input, validate_periods_per_year
from src.risk_metrics.exceptions import ZeroVarianceError

def calculate_sharpe_ratio(
    returns: pd.Series,
    risk_free_rate: float = 0.0,
    periods_per_year: int = 252
) -> float:
    """
    Calculates the annualized Sharpe Ratio.
    
    Formula:
        SR = (Mean(R - Rf_periodic) / Std(R)) * sqrt(periods_per_year)
        
    Parameters:
        returns (pd.Series): Series of asset returns.
        risk_free_rate (float): Annualized risk-free rate (e.g. 0.04 for 4%).
        periods_per_year (int): Trading periods in a year (default 252).
        
    Returns:
        float: Annualized Sharpe Ratio.
        
    Raises:
        ZeroVarianceError: If returns standard deviation is zero.
    """
    clean_returns = validate_series_input(returns, min_obs=2)
    validate_periods_per_year(periods_per_year)
    
    # Calculate daily/periodic standard deviation (ddof=1)
    daily_vol = clean_returns.std(ddof=1)
    if daily_vol == 0.0:
        raise ZeroVarianceError("Volatility of returns is zero; cannot calculate Sharpe Ratio.")
        
    # Convert annualized risk-free rate to periodic rate arithmetically
    periodic_rf = risk_free_rate / periods_per_year
    
    # Calculate excess mean return
    excess_mean = clean_returns.mean() - periodic_rf
    
    # Annualize excess mean return and standard deviation
    return float((excess_mean / daily_vol) * np.sqrt(periods_per_year))

def calculate_sortino_ratio(
    returns: pd.Series,
    risk_free_rate: float = 0.0,
    target_return: float = 0.0,
    periods_per_year: int = 252
) -> float:
    """
    Calculates the annualized Sortino Ratio.
    
    Formula:
        Sortino = (Mean(R - Rf_periodic) / DownsideDev(R, target_periodic)) * sqrt(periods_per_year)
        
    Downside Deviation Definition:
        Downside deviation is the semi-standard deviation calculated relative to 
        the converted periodic target return:
            downside_deviation = sqrt( Mean( Min(R - target_periodic, 0)^2 ) )
            
    Parameters:
        returns (pd.Series): Series of asset returns.
        risk_free_rate (float): Annualized risk-free rate (e.g. 0.04 for 4%).
        target_return (float): Annualized target return threshold (default 0.0).
        periods_per_year (int): Trading periods in a year (default 252).
        
    Returns:
        float: Annualized Sortino Ratio.
        
    Raises:
        ZeroVarianceError: If downside deviation is zero.
    """
    clean_returns = validate_series_input(returns, min_obs=2)
    validate_periods_per_year(periods_per_year)
    
    # Convert annualized rates to periodic rates arithmetically
    periodic_rf = risk_free_rate / periods_per_year
    periodic_target = target_return / periods_per_year
    
    # Downside deviation calculation
    diff = clean_returns - periodic_target
    downside_squared = np.minimum(diff, 0.0) ** 2
    downside_variance = downside_squared.mean()
    downside_dev = np.sqrt(downside_variance)
    
    if downside_dev == 0.0:
        raise ZeroVarianceError("Downside deviation is zero; cannot calculate Sortino Ratio.")
        
    # Annualized Sortino calculation
    excess_mean = clean_returns.mean() - periodic_rf
    return float((excess_mean / downside_dev) * np.sqrt(periods_per_year))
