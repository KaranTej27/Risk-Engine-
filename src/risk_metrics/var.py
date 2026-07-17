"""
Value at Risk (VaR) calculations.
"""

import pandas as pd
import numpy as np
from scipy.stats import norm
from src.risk_metrics.validation import validate_series_input, validate_confidence_level

def calculate_historical_var(returns: pd.Series, confidence_level: float = 0.95) -> float:
    """
    Computes Historical Value at Risk (VaR).
    
    Definition:
        VaR is the threshold loss value such that the probability of loss exceeding 
        the threshold is 1 - confidence_level.
        
    Sign Convention:
        Returned as a positive loss magnitude. If the empirical quantile is positive
        (denoting a gain), the VaR is floored at 0.0:
            VaR = max(0, -lower_tail_quantile)
            
    Parameters:
        returns (pd.Series): Series of asset returns.
        confidence_level (float): Confidence level, e.g. 0.95.
        
    Returns:
        float: Historical VaR as a positive loss magnitude.
    """
    clean_returns = validate_series_input(returns, min_obs=2)
    validate_confidence_level(confidence_level)
    
    # Calculate the empirical quantile (e.g. 5th percentile for 95% confidence)
    lower_tail_quantile = float(clean_returns.quantile(1.0 - confidence_level))
    
    # Return as a positive loss magnitude
    return max(0.0, -lower_tail_quantile)

def calculate_parametric_var(returns: pd.Series, confidence_level: float = 0.95) -> float:
    """
    Computes Parametric (Variance-Covariance) Value at Risk (VaR).
    
    Assumptions:
        Returns are normally distributed: R ~ N(mu, sigma^2).
        
    Sign Convention:
        Returned as a positive loss magnitude. If the calculated VaR is negative 
        (denoting a gain), the VaR is floored at 0.0:
            Parametric VaR = max(0, -(mu + z * sigma))
            
    Parameters:
        returns (pd.Series): Series of asset returns.
        confidence_level (float): Confidence level, e.g. 0.95.
        
    Returns:
        float: Parametric VaR as a positive loss magnitude.
    """
    clean_returns = validate_series_input(returns, min_obs=2)
    validate_confidence_level(confidence_level)
    
    mu = float(clean_returns.mean())
    sigma = float(clean_returns.std(ddof=1))
    
    # Get standard normal z-score
    z = norm.ppf(1.0 - confidence_level)
    
    # Calculate Normal distribution VaR
    var_val = -(mu + z * sigma)
    
    return max(0.0, var_val)
