"""
Standard risk metrics calculations: Value at Risk (VaR), Conditional VaR (CVaR), and drawdowns.
"""

import numpy as np

def calculate_parametric_var(returns: np.ndarray, confidence: float = 0.95) -> float:
    """
    Computes Parametric Value at Risk.
    """
    mu = np.mean(returns)
    sigma = np.std(returns)
    from scipy.stats import norm
    z = norm.ppf(1 - confidence)
    return float(-(mu + z * sigma))

def calculate_historical_var(returns: np.ndarray, confidence: float = 0.95) -> float:
    """
    Computes Historical Value at Risk.
    """
    return float(-np.percentile(returns, (1 - confidence) * 100))
