"""
Statistical calculations, correlation matrices, factor analysis, and PCA.
"""

import pandas as pd
import numpy as np

def calculate_covariance_matrix(returns: pd.DataFrame) -> pd.DataFrame:
    """
    Computes annualized covariance matrix for returns.
    """
    return returns.cov() * 252

def calculate_correlation_matrix(returns: pd.DataFrame) -> pd.DataFrame:
    """
    Computes correlation matrix for returns.
    """
    return returns.corr()
