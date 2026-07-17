"""
Data cleaning and missing value handling module.
"""

import pandas as pd
import numpy as np

def clean_market_data(
    df: pd.DataFrame,
    duplicate_strategy: str = "first",
    missing_strategy: str = "drop",
    max_consecutive_ffill: int = 5
) -> pd.DataFrame:
    """
    Applies cleaning operations to input market data.
    
    Operations:
      1. Sorts chronologically.
      2. Deduplicates timestamps based on duplicate_strategy:
         - 'first': Keep first occurrence.
         - 'last': Keep last occurrence.
         - 'mean': Take the average of duplicates.
      3. Coerces non-numeric values to numeric.
      4. Replaces infinite values with NaN.
      5. Handles missing observations based on missing_strategy:
         - 'drop': Drops rows containing NaN.
         - 'ffill': Forward-fills missing values up to max_consecutive_ffill.
         - 'interpolate': Linearly interpolates missing values.
         
    Assumptions & Restrictions:
      - Default missing-value strategy is 'drop' to prevent fabricating static prices
        which would lead to artificial zero-return observations and understate volatility/risk.
      - Backward filling is not supported to avoid look-ahead bias.
      - Sorting and deduplication are executed prior to missing value treatment.
    """
    # Create copy to avoid mutating the original dataframe
    cleaned = df.copy()
    
    # 1. Sort chronologically
    cleaned = cleaned.sort_index()
    
    # 2. Deduplicate timestamps
    if cleaned.index.duplicated().any():
        if duplicate_strategy == "first":
            cleaned = cleaned[~cleaned.index.duplicated(keep="first")]
        elif duplicate_strategy == "last":
            cleaned = cleaned[~cleaned.index.duplicated(keep="last")]
        elif duplicate_strategy == "mean":
            # Group by index and calculate mean
            cleaned = cleaned.groupby(cleaned.index).mean()
        else:
            raise ValueError(f"Unknown duplicate_strategy: {duplicate_strategy}")
            
    # 3. Convert columns to numeric, coercing errors to NaN
    for col in cleaned.columns:
        cleaned[col] = pd.to_numeric(cleaned[col], errors="coerce")
        
    # 4. Replace infinite values with NaN
    cleaned = cleaned.replace([np.inf, -np.inf], np.nan)
    
    # 5. Handle missing observations
    if missing_strategy == "drop":
        cleaned = cleaned.dropna()
    elif missing_strategy == "ffill":
        cleaned = cleaned.ffill(limit=max_consecutive_ffill)
        # Any remaining NaNs (e.g. at the very beginning) are dropped
        cleaned = cleaned.dropna()
    elif missing_strategy == "interpolate":
        # Linear interpolation does not use future information if it is limited
        # to existing indices, but to prevent look-ahead bias, we must be careful.
        # Standard pandas interpolate(method='linear') is acceptable but can use future values.
        # To avoid look-ahead bias in return calculation, 'ffill' is preferred if imputation is needed,
        # but if the caller explicitly requests 'interpolate', we perform standard linear interpolation.
        cleaned = cleaned.interpolate(method="linear")
        cleaned = cleaned.dropna()
    else:
        raise ValueError(f"Unknown missing_strategy: {missing_strategy}")
        
    return cleaned

def remove_outliers(df: pd.DataFrame) -> pd.DataFrame:
    """
    Treats outliers using Z-score or IQR methods.
    Placeholder left to match original template interface.
    """
    return df.copy()
