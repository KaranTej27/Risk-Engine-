"""
Module for aligning multiple return series.
"""

from typing import List
import pandas as pd

def align_returns(series_list: List[pd.Series], mode: str = "intersection") -> pd.DataFrame:
    """
    Aligns multiple financial return series by their DatetimeIndex.
    
    Parameters:
        series_list (List[pd.Series]): List of pandas Series of returns.
        mode (str): 'intersection' to keep only dates available across all assets (default),
                    'union' to keep all dates and preserve missing observations as NaN.
                    
    Returns:
        pd.DataFrame: Aligned returns DataFrame sorted chronologically.
        
    Raises:
        TypeError: If elements in series_list are not pandas Series.
        ValueError: If series indices are not DatetimeIndex, or mode is unknown.
    """
    if not series_list:
        return pd.DataFrame()
        
    for idx, s in enumerate(series_list):
        if not isinstance(s, pd.Series):
            raise TypeError(f"Element at index {idx} is not a pandas Series.")
        if not isinstance(s.index, pd.DatetimeIndex):
            raise ValueError(f"Series index at index {idx} must be a DatetimeIndex.")
            
    if mode not in ["intersection", "union"]:
        raise ValueError(f"Unknown alignment mode: {mode}")
        
    # Join strategy: 'inner' for intersection, 'outer' for union
    join_type = "inner" if mode == "intersection" else "outer"
    
    # Assign fallback column names if series name is empty or conflicting
    renamed_series = []
    for i, s in enumerate(series_list):
        s_copy = s.copy()
        if not s_copy.name or s_copy.name in ["Simple_Return", "Log_Return", "Price"]:
            s_copy.name = f"Asset_{i+1}"
        renamed_series.append(s_copy)
        
    df = pd.concat(renamed_series, axis=1, join=join_type)
    
    # Ensure sorted chronologically
    df = df.sort_index()
    return df
