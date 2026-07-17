"""
Custom exceptions for the Quantitative Risk Metrics Engine.
"""

from src.preprocessing.exceptions import InsufficientDataError

class RiskMetricError(ValueError):
    """Base exception class for all risk metrics calculation errors."""
    pass

class ZeroVarianceError(RiskMetricError):
    """Exception raised when returns variance or benchmark variance is zero."""
    pass

class InvalidConfidenceLevelError(RiskMetricError):
    """Exception raised when the confidence level is invalid (not in (0, 1))."""
    pass
