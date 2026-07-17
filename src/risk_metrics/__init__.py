# Risk metrics calculations package (VaR, CVaR, drawdown, tracking error).

from src.risk_metrics.exceptions import (
    RiskMetricError,
    ZeroVarianceError,
    InvalidConfidenceLevelError,
    InsufficientDataError,
)
from src.risk_metrics.validation import validate_series_input, validate_confidence_level
from src.risk_metrics.volatility import calculate_historical_volatility
from src.risk_metrics.var import calculate_historical_var, calculate_parametric_var
from src.risk_metrics.expected_shortfall import calculate_expected_shortfall
from src.risk_metrics.drawdown import (
    calculate_drawdown_series,
    calculate_max_drawdown_from_prices,
    calculate_max_drawdown_from_returns,
)
from src.risk_metrics.ratios import calculate_sharpe_ratio, calculate_sortino_ratio
from src.risk_metrics.market_risk import calculate_beta, calculate_alpha
from src.risk_metrics.summary import calculate_risk_summary

__all__ = [
    "RiskMetricError",
    "ZeroVarianceError",
    "InvalidConfidenceLevelError",
    "InsufficientDataError",
    "validate_series_input",
    "validate_confidence_level",
    "calculate_historical_volatility",
    "calculate_historical_var",
    "calculate_parametric_var",
    "calculate_expected_shortfall",
    "calculate_drawdown_series",
    "calculate_max_drawdown_from_prices",
    "calculate_max_drawdown_from_returns",
    "calculate_sharpe_ratio",
    "calculate_sortino_ratio",
    "calculate_beta",
    "calculate_alpha",
    "calculate_risk_summary",
]
