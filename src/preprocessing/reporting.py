"""
Module for generating data quality reports.
"""

import pandas as pd
import numpy as np

def generate_quality_report(df: pd.DataFrame) -> dict:
    """
    Generates a structured, JSON-serializable quality report dictionary.
    
    Parameters:
        df (pd.DataFrame): The market data DataFrame to analyze.
        
    Returns:
        dict: A dictionary containing data health, counts, and percentages.
    """
    if not isinstance(df, pd.DataFrame):
        raise TypeError("Input must be a pandas DataFrame.")
        
    n_obs = len(df)
    cols = list(df.columns)
    
    if df.empty:
        return {
            "num_observations": 0,
            "date_range": None,
            "columns": cols,
            "duplicate_timestamps": 0,
            "missing_values": {},
            "missing_percentage": {},
            "infinite_values": {},
            "non_positive_values": {}
        }
        
    date_range = None
    if isinstance(df.index, pd.DatetimeIndex):
        date_range = {
            "start": str(df.index.min()),
            "end": str(df.index.max())
        }
        
    duplicate_timestamps = int(df.index.duplicated().sum())
    
    missing_values = {}
    missing_percentage = {}
    infinite_values = {}
    non_positive_values = {}
    
    for col in df.columns:
        series = df[col]
        # Coerce to numeric for validation checks if needed
        num_series = pd.to_numeric(series, errors="coerce")
        
        # Missing values
        missing_count = int(num_series.isna().sum())
        missing_values[col] = missing_count
        missing_percentage[col] = float((missing_count / n_obs) * 100) if n_obs > 0 else 0.0
        
        # Infinite values
        inf_count = int(np.isinf(num_series).sum())
        infinite_values[col] = inf_count
        
        # Non-positive values (zero or negative, excluding Volume columns if labeled as such)
        if "volume" in col.lower():
            # For volume, invalid is negative
            invalid_count = int((num_series < 0).sum())
        else:
            invalid_count = int((num_series <= 0).sum())
        non_positive_values[col] = invalid_count

    return {
        "num_observations": n_obs,
        "date_range": date_range,
        "columns": cols,
        "duplicate_timestamps": duplicate_timestamps,
        "missing_values": missing_values,
        "missing_percentage": missing_percentage,
        "infinite_values": infinite_values,
        "non_positive_values": non_positive_values
    }
