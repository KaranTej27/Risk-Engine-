"""
Market risk metrics (Beta, CAPM Alpha) relative to a benchmark.
"""

import pandas as pd
import numpy as np
from src.risk_metrics.validation import validate_series_input, validate_periods_per_year
from src.risk_metrics.exceptions import ZeroVarianceError, InsufficientDataError
from src.preprocessing.alignment import align_returns

def calculate_beta(returns: pd.Series, benchmark_returns: pd.Series) -> float:
    """
    Calculates the Beta coefficient relative to a benchmark.
    
    Formula:
        Beta = Cov(Asset, Benchmark) / Var(Benchmark)
        
    Asset and benchmark returns are aligned via date index intersection.
    
    Parameters:
        returns (pd.Series): Series of asset returns.
        benchmark_returns (pd.Series): Series of benchmark returns.
        
    Returns:
        float: The Beta coefficient.
        
    Raises:
        InsufficientDataError: If there are fewer than 2 overlapping observations.
        ZeroVarianceError: If the benchmark returns variance is zero.
    """
    clean_asset = validate_series_input(returns, min_obs=1)
    clean_bench = validate_series_input(benchmark_returns, min_obs=1)
    
    # Align by date index (intersection)
    aligned_df = align_returns([clean_asset, clean_bench], mode="intersection")
    
    if len(aligned_df) < 2:
        raise InsufficientDataError(
            "Insufficient overlapping observations between asset and benchmark returns. "
            "At least 2 overlapping dates are required."
        )
        
    asset_aligned = aligned_df.iloc[:, 0]
    bench_aligned = aligned_df.iloc[:, 1]
    
    # Calculate sample variance (ddof=1)
    bench_var = bench_aligned.var(ddof=1)
    if bench_var == 0.0:
        raise ZeroVarianceError("Benchmark returns variance is zero; cannot calculate Beta.")
        
    cov = asset_aligned.cov(bench_aligned)
    return float(cov / bench_var)

def calculate_alpha(
    returns: pd.Series,
    benchmark_returns: pd.Series,
    risk_free_rate: float = 0.0,
    periods_per_year: int = 252
) -> float:
    """
    Calculates the CAPM Alpha relative to a benchmark.
    
    Annualization:
        Uses arithmetic annualization consistently:
            annualized_return = mean_periodic_return * periods_per_year
            
    Formula:
        Alpha = Asset_ann_return - [ Rf + Beta * (Benchmark_ann_return - Rf) ]
        
    Parameters:
        returns (pd.Series): Series of asset returns.
        benchmark_returns (pd.Series): Series of benchmark returns.
        risk_free_rate (float): Annualized risk-free rate.
        periods_per_year (int): Trading periods in a year.
        
    Returns:
        float: Annualized CAPM Alpha.
        
    Raises:
        InsufficientDataError: If overlapping observations are insufficient.
    """
    clean_asset = validate_series_input(returns, min_obs=1)
    clean_bench = validate_series_input(benchmark_returns, min_obs=1)
    validate_periods_per_year(periods_per_year)
    
    # Align first to ensure calculations are done over the exact same period
    aligned_df = align_returns([clean_asset, clean_bench], mode="intersection")
    
    if len(aligned_df) < 2:
        raise InsufficientDataError(
            "Insufficient overlapping observations between asset and benchmark to calculate CAPM Alpha."
        )
        
    asset_aligned = aligned_df.iloc[:, 0]
    bench_aligned = aligned_df.iloc[:, 1]
    
    # Compute Beta on aligned data
    beta = calculate_beta(asset_aligned, bench_aligned)
    
    # Consistently use arithmetic annualization
    ann_asset_return = asset_aligned.mean() * periods_per_year
    ann_bench_return = bench_aligned.mean() * periods_per_year
    
    # CAPM Alpha formula
    alpha_val = ann_asset_return - (risk_free_rate + beta * (ann_bench_return - risk_free_rate))
    return float(alpha_val)
