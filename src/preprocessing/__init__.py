# Preprocessing package for filtering, cleansing, and outlier management.

from src.preprocessing.exceptions import (
    MarketDataValidationError,
    InvalidPriceDataError,
    InsufficientDataError,
)
from src.preprocessing.validation import validate_structure, validate_strict
from src.preprocessing.cleaning import clean_market_data
from src.preprocessing.prices import select_price_series
from src.preprocessing.returns import (
    calculate_simple_returns,
    calculate_log_returns,
    calculate_multi_asset_returns,
)
from src.preprocessing.alignment import align_returns
from src.preprocessing.reporting import generate_quality_report
from src.preprocessing.pipeline import run_preprocessing_pipeline

__all__ = [
    "MarketDataValidationError",
    "InvalidPriceDataError",
    "InsufficientDataError",
    "validate_structure",
    "validate_strict",
    "clean_market_data",
    "select_price_series",
    "calculate_simple_returns",
    "calculate_log_returns",
    "calculate_multi_asset_returns",
    "align_returns",
    "generate_quality_report",
    "run_preprocessing_pipeline",
]
