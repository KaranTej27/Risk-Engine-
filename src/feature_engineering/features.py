"""
Quantitative features and signal generation.
"""

import pandas as pd

def calculate_log_returns(df: pd.DataFrame, price_col: str = "Close") -> pd.Series:
    """
    Computes log returns for a price series.
    """
    import numpy as np
    return np.log(df[price_col] / df[price_col].shift(1))

def calculate_moving_average(df: pd.DataFrame, window: int) -> pd.Series:
    """
    Simple moving average helper.
    """
    return df["Close"].rolling(window=window).mean()
