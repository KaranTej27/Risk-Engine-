"""
Validation module for risk metrics calculations.
"""

import logging
import pandas as pd
import numpy as np
from src.risk_metrics.exceptions import InvalidConfidenceLevelError, InsufficientDataError

logger = logging.getLogger(__name__)

def validate_series_input(series: pd.Series, min_obs: int = 2) -> pd.Series:
    """
    Validates a pandas Series input for risk metrics calculation.
    Drops NaN values and logs a warning.
    Ensures length satisfies min_obs, contains only numeric and finite values.
    
    Parameters:
        series (pd.Series): The input data.
        min_obs (int): The minimum number of observations required.
        
    Returns:
        pd.Series: A cleaned series with NaNs removed.
        
    Raises:
        TypeError: If input is not a pandas Series or contains non-numeric values.
        ValueError: If input contains infinite values.
        InsufficientDataError: If valid length is less than min_obs.
    """
    if not isinstance(series, pd.Series):
        raise TypeError("Input must be a pandas Series.")
        
    if series.isna().any():
        logger.warning("Input series contains NaN values. Automatically dropping NaNs.")
        series = series.dropna()
        
    if len(series) < min_obs:
        raise InsufficientDataError(
            f"Insufficient data: Series must contain at least {min_obs} valid observations."
        )
        
    if np.isinf(series).any():
        raise ValueError("Input series contains infinite values.")
        
    if not pd.api.types.is_numeric_dtype(series):
        raise TypeError("Input series must contain numeric values.")
        
    return series

def validate_confidence_level(confidence_level: float) -> None:
    """
    Ensures the confidence level lies in the open interval (0, 1).
    """
    if not isinstance(confidence_level, (int, float)):
        raise TypeError("Confidence level must be a numeric value.")
    if confidence_level <= 0.0 or confidence_level >= 1.0:
        raise InvalidConfidenceLevelError("Confidence level must be in the open interval (0, 1).")

def validate_periods_per_year(periods_per_year: int) -> None:
    """
    Ensures periods_per_year is a positive integer.
    """
    if not isinstance(periods_per_year, (int, np.integer)) or periods_per_year <= 0:
        raise ValueError("periods_per_year must be a positive integer.")
