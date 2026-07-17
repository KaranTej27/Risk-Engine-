"""
High-level summary generator for portfolio/returns risk analysis.
"""

import pandas as pd
from src.risk_metrics.volatility import calculate_historical_volatility
from src.risk_metrics.var import calculate_historical_var, calculate_parametric_var
from src.risk_metrics.expected_shortfall import calculate_expected_shortfall
from src.risk_metrics.drawdown import calculate_max_drawdown_from_returns
from src.risk_metrics.ratios import calculate_sharpe_ratio, calculate_sortino_ratio
from src.risk_metrics.market_risk import calculate_beta, calculate_alpha

def calculate_risk_summary(
    returns: pd.Series,
    benchmark_returns: pd.Series = None,
    confidence_level: float = 0.95,
    risk_free_rate: float = 0.0,
    periods_per_year: int = 252
) -> dict:
    """
    Computes a complete quantitative risk summary for an asset or portfolio return series.
    
    Parameters:
        returns (pd.Series): Series of asset returns.
        benchmark_returns (pd.Series): Optional Series of benchmark returns.
        confidence_level (float): Confidence level for VaR/ES, e.g. 0.95.
        risk_free_rate (float): Annualized risk-free rate.
        periods_per_year (int): Trading periods in a year.
        
    Returns:
        dict: A structured dictionary of computed risk metrics.
    """
    summary = {
        "volatility_daily": calculate_historical_volatility(
            returns, periods_per_year=periods_per_year, annualize=False
        ),
        "volatility_annualized": calculate_historical_volatility(
            returns, periods_per_year=periods_per_year, annualize=True
        ),
        "historical_var": calculate_historical_var(
            returns, confidence_level=confidence_level
        ),
        "parametric_var": calculate_parametric_var(
            returns, confidence_level=confidence_level
        ),
        "expected_shortfall": calculate_expected_shortfall(
            returns, confidence_level=confidence_level
        ),
        "maximum_drawdown": calculate_max_drawdown_from_returns(returns),
        "sharpe_ratio": calculate_sharpe_ratio(
            returns, risk_free_rate=risk_free_rate, periods_per_year=periods_per_year
        ),
        "sortino_ratio": calculate_sortino_ratio(
            returns, risk_free_rate=risk_free_rate, periods_per_year=periods_per_year
        ),
    }
    
    if benchmark_returns is not None:
        summary["beta"] = calculate_beta(returns, benchmark_returns)
        summary["alpha"] = calculate_alpha(
            returns, benchmark_returns, risk_free_rate=risk_free_rate, periods_per_year=periods_per_year
        )
    else:
        summary["beta"] = None
        summary["alpha"] = None
        
    return summary
