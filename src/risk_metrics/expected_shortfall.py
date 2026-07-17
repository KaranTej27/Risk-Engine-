"""
Expected Shortfall (Conditional Value at Risk) calculations.
"""

import pandas as pd
import numpy as np
from src.risk_metrics.validation import validate_series_input, validate_confidence_level
from src.risk_metrics.exceptions import InsufficientDataError
from src.risk_metrics.var import calculate_historical_var

def calculate_expected_shortfall(returns: pd.Series, confidence_level: float = 0.95) -> float:
    """
    Computes Historical Expected Shortfall (Conditional Value at Risk / CVaR).
    
    Definition:
        Expected Shortfall represents the average loss conditional on returns 
        being worse than or equal to the Historical VaR threshold.
        
    Sign Convention:
        Returned as a positive loss magnitude.
        
    Mathematical Tail Selection:
        Let V be the Historical VaR (expressed as a positive loss magnitude).
        Tail observations correspond to returns <= -V.
        
    Parameters:
        returns (pd.Series): Series of asset returns.
        confidence_level (float): Confidence level, e.g. 0.95.
        
    Returns:
        float: Expected Shortfall as a positive loss magnitude.
        
    Raises:
        InsufficientDataError: If the returns series does not contain any tail observations
                               below the VaR cutoff, or if the tail is empty.
    """
    clean_returns = validate_series_input(returns, min_obs=2)
    validate_confidence_level(confidence_level)
    
    # Compute the Historical VaR threshold V
    var_val = calculate_historical_var(clean_returns, confidence_level=confidence_level)
    
    # Filter returns that fall into the loss tail (returns <= -var_val)
    tail_obs = clean_returns[clean_returns <= -var_val]
    
    if len(tail_obs) == 0:
        raise InsufficientDataError(
            f"No empirical tail observations found below the VaR threshold (-{var_val}) "
            "to compute Expected Shortfall. The sample does not contain a meaningful loss tail."
        )
        
    # Return average loss in the tail as a positive value
    es_val = -float(tail_obs.mean())
    
    # Return the computed result
    return max(0.0, es_val)
