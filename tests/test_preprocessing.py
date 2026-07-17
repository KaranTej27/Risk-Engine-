"""
Unit tests for the preprocessing and return calculations pipeline.
"""

import pytest
import pandas as pd
import numpy as np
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

# --- Synthetic Data Helpers ---

def create_valid_df(dates, close_vals, adj_close_vals=None, volume_vals=None):
    data = {"Close": close_vals}
    if adj_close_vals is not None:
        data["Adj Close"] = adj_close_vals
    if volume_vals is not None:
        data["Volume"] = volume_vals
    return pd.DataFrame(data, index=pd.DatetimeIndex(dates))

# --- Tests for Validation module ---

def test_validate_structure_valid():
    df = create_valid_df(["2026-01-01", "2026-01-02"], [100.0, 101.0])
    # Should not raise exception
    validate_structure(df)

def test_validate_structure_invalid_type():
    with pytest.raises(MarketDataValidationError, match="pandas DataFrame"):
        validate_structure([1, 2, 3])

def test_validate_structure_empty():
    with pytest.raises(MarketDataValidationError, match="DataFrame is empty"):
        validate_structure(pd.DataFrame())

def test_validate_structure_invalid_index():
    df = pd.DataFrame({"Close": [100, 101]}, index=[0, 1])
    with pytest.raises(MarketDataValidationError, match="DatetimeIndex"):
        validate_structure(df)

def test_validate_structure_missing_columns():
    df = pd.DataFrame({"Volume": [100, 200]}, index=pd.date_range("2026-01-01", periods=2))
    with pytest.raises(MarketDataValidationError, match="at least one valid price column"):
        validate_structure(df)
    with pytest.raises(MarketDataValidationError, match="Missing required columns"):
        validate_structure(df, required_columns=["Close"])

def test_validate_strict_unsorted():
    df = pd.DataFrame({"Close": [100, 101]}, index=pd.to_datetime(["2026-01-02", "2026-01-01"]))
    with pytest.raises(MarketDataValidationError, match="strictly sorted chronologically"):
        validate_strict(df)

def test_validate_strict_duplicates():
    df = pd.DataFrame({"Close": [100, 101]}, index=pd.to_datetime(["2026-01-01", "2026-01-01"]))
    with pytest.raises(MarketDataValidationError, match="duplicate timestamps"):
        validate_strict(df)

def test_validate_strict_insufficient_data():
    df = pd.DataFrame({"Close": [100.0]}, index=pd.to_datetime(["2026-01-01"]))
    with pytest.raises(InsufficientDataError, match="at least 2 observations"):
        validate_strict(df)

def test_validate_strict_invalid_prices():
    # Negative Price
    df = create_valid_df(["2026-01-01", "2026-01-02"], [100.0, -50.0])
    with pytest.raises(InvalidPriceDataError, match="non-positive"):
        validate_strict(df)
        
    # Zero Price
    df = create_valid_df(["2026-01-01", "2026-01-02"], [100.0, 0.0])
    with pytest.raises(InvalidPriceDataError, match="non-positive"):
        validate_strict(df)

    # Negative Volume
    df = create_valid_df(["2026-01-01", "2026-01-02"], [100.0, 101.0], volume_vals=[100, -5])
    with pytest.raises(InvalidPriceDataError, match="negative values"):
        validate_strict(df)

# --- Tests for Cleaning module ---

def test_cleaning_unsorted_duplicated():
    # Duplicated date and unsorted
    idx = pd.to_datetime(["2026-01-03", "2026-01-01", "2026-01-01", "2026-01-02"])
    df = pd.DataFrame({"Close": [103.0, 101.0, 101.5, 102.0]}, index=idx)
    
    cleaned = clean_market_data(df, duplicate_strategy="first", missing_strategy="drop")
    
    # Cleaning followed by strict validation should pass without issue
    validate_strict(cleaned)
    
    # Assert sorted and duplicate resolved ('first' keeps 101.0)
    assert len(cleaned) == 3
    assert list(cleaned["Close"]) == [101.0, 102.0, 103.0]
    assert cleaned.index.is_monotonic_increasing

def test_cleaning_inf_values():
    df = create_valid_df(["2026-01-01", "2026-01-02", "2026-01-03"], [100.0, np.inf, 102.0])
    # Inf is replaced with NaN. In default drop mode, the middle observation should be dropped.
    cleaned = clean_market_data(df, missing_strategy="drop")
    assert len(cleaned) == 2
    assert list(cleaned["Close"]) == [100.0, 102.0]

def test_default_does_not_forward_fill():
    # Insert a NaN. The default missing_strategy="drop" must drop the row containing NaN.
    df = create_valid_df(["2026-01-01", "2026-01-02", "2026-01-03"], [100.0, np.nan, 102.0])
    
    cleaned_default = clean_market_data(df) # strategy default to "drop"
    assert len(cleaned_default) == 2
    assert list(cleaned_default.index) == list(pd.to_datetime(["2026-01-01", "2026-01-03"]))

def test_explicit_forward_fill():
    df = create_valid_df(["2026-01-01", "2026-01-02", "2026-01-03"], [100.0, np.nan, 102.0])
    
    # Explicit ffill fills the missing middle price with 100.0
    cleaned_ffill = clean_market_data(df, missing_strategy="ffill")
    assert len(cleaned_ffill) == 3
    assert list(cleaned_ffill["Close"]) == [100.0, 100.0, 102.0]

def test_forward_fill_limits():
    # 4 consecutive NaNs
    prices = [100.0, np.nan, np.nan, np.nan, np.nan, 105.0]
    dates = pd.date_range("2026-01-01", periods=6)
    df = create_valid_df(dates, prices)
    
    # Limit to 2. It fills the first 2 NaNs, leaving the other 2. The remaining NaNs are dropped.
    cleaned = clean_market_data(df, missing_strategy="ffill", max_consecutive_ffill=2)
    # Day 1: 100, Day 2: 100 (filled), Day 3: 100 (filled), Day 4: nan (dropped), Day 5: nan (dropped), Day 6: 105
    assert len(cleaned) == 4
    assert list(cleaned["Close"]) == [100.0, 100.0, 100.0, 105.0]

# --- Tests for Price Series Selection ---

def test_price_selection_preference():
    df = create_valid_df(["2026-01-01", "2026-01-02"], [100.0, 101.0], adj_close_vals=[100.5, 101.5])
    
    # Adjusted is preferred
    p_adj = select_price_series(df, prefer_adjusted=True)
    assert p_adj.name == "Price"
    assert list(p_adj) == [100.5, 101.5]
    
    # Normal Close fallback
    p_close = select_price_series(df, prefer_adjusted=False)
    assert list(p_close) == [100.0, 101.0]

def test_price_selection_fallback():
    # Only Close column exists
    df = create_valid_df(["2026-01-01", "2026-01-02"], [100.0, 101.0])
    
    p = select_price_series(df, prefer_adjusted=True)
    assert list(p) == [100.0, 101.0]

# --- Tests for Returns Calculation (Numerical Correctness) ---

def test_simple_returns():
    prices = pd.Series([100.0, 110.0, 121.0], index=pd.to_datetime(["2026-01-01", "2026-01-02", "2026-01-03"]))
    
    returns = calculate_simple_returns(prices)
    
    # Expected simple returns: (110/100)-1 = 0.10, (121/110)-1 = 0.10
    assert len(returns) == 2
    assert list(returns.index) == list(prices.index[1:])
    assert returns.iloc[0] == pytest.approx(0.10)
    assert returns.iloc[1] == pytest.approx(0.10)

def test_log_returns():
    prices = pd.Series([100.0, 110.0, 121.0], index=pd.to_datetime(["2026-01-01", "2026-01-02", "2026-01-03"]))
    
    returns = calculate_log_returns(prices)
    
    # Expected log returns: ln(110/100) and ln(121/110)
    assert len(returns) == 2
    assert returns.iloc[0] == pytest.approx(np.log(110.0 / 100.0))
    assert returns.iloc[1] == pytest.approx(np.log(121.0 / 110.0))

def test_returns_non_positive_prices():
    prices = pd.Series([100.0, 0.0, 102.0])
    with pytest.raises(InvalidPriceDataError, match="strictly positive"):
        calculate_simple_returns(prices)
    with pytest.raises(InvalidPriceDataError, match="strictly positive"):
        calculate_log_returns(prices)

def test_multi_asset_returns():
    df = pd.DataFrame({
        "AAPL": [100.0, 110.0, 121.0],
        "MSFT": [200.0, 210.0, 231.0]
    }, index=pd.date_range("2026-01-01", periods=3))
    
    ret_simple = calculate_multi_asset_returns(df, method="simple")
    assert ret_simple.loc["2026-01-02", "AAPL"] == pytest.approx(0.10)
    assert ret_simple.loc["2026-01-03", "MSFT"] == pytest.approx(0.10)
    
    ret_log = calculate_multi_asset_returns(df, method="log")
    assert ret_log.loc["2026-01-02", "AAPL"] == pytest.approx(np.log(110.0 / 100.0))

# --- Tests for Return Alignment ---

def test_alignment_intersection():
    idx1 = pd.to_datetime(["2026-01-01", "2026-01-02", "2026-01-03"])
    idx2 = pd.to_datetime(["2026-01-02", "2026-01-03", "2026-01-04"])
    
    r1 = pd.Series([0.01, 0.02, 0.015], index=idx1, name="AAPL")
    r2 = pd.Series([0.03, -0.01, 0.02], index=idx2, name="MSFT")
    
    # Intersection keep only 01-02 and 01-03
    aligned = align_returns([r1, r2], mode="intersection")
    assert len(aligned) == 2
    assert list(aligned.index) == list(pd.to_datetime(["2026-01-02", "2026-01-03"]))
    assert list(aligned["AAPL"]) == [0.02, 0.015]
    assert list(aligned["MSFT"]) == [0.03, -0.01]

def test_alignment_union():
    idx1 = pd.to_datetime(["2026-01-01", "2026-01-02"])
    idx2 = pd.to_datetime(["2026-01-02", "2026-01-03"])
    
    r1 = pd.Series([0.01, 0.02], index=idx1, name="AAPL")
    r2 = pd.Series([0.03, -0.01], index=idx2, name="MSFT")
    
    # Union keeps all dates with NaN placeholders
    aligned = align_returns([r1, r2], mode="union")
    assert len(aligned) == 3
    assert list(aligned.index) == list(pd.to_datetime(["2026-01-01", "2026-01-02", "2026-01-03"]))
    assert np.isnan(aligned.loc["2026-01-03", "AAPL"])
    assert np.isnan(aligned.loc["2026-01-01", "MSFT"])

# --- Tests for Resampling / Frequency ---

def test_weekly_frequency():
    # 21 daily prices (3 weeks)
    dates = pd.date_range("2026-01-05", periods=21, freq="D")  # starts on Monday 2026-01-05
    prices = [100.0 + i for i in range(21)]
    df = create_valid_df(dates, prices)
    
    returns = run_preprocessing_pipeline(df, return_type="simple", frequency="weekly")
    
    # Standard resampling returns last day values of the week.
    # Check that returns are calculated from week-end prices.
    # In weekly frequency, resampled prices are Friday/Sunday last price values.
    # The prices at indices corresponding to week ends should match the pct_change calculation.
    # With 21 observations, we expect 2 returns (since 3 weeks resampled values yield 3 prices, hence 2 returns).
    assert len(returns) == 2

def test_monthly_frequency():
    # 90 daily prices covering 3 months
    dates = pd.date_range("2026-01-01", periods=90, freq="D")
    prices = [100.0 + i for i in range(90)]
    df = create_valid_df(dates, prices)
    
    returns = run_preprocessing_pipeline(df, return_type="simple", frequency="monthly")
    
    # 3 months end price points yield exactly 2 return points.
    assert len(returns) == 2

# --- Tests for Reporting module ---

def test_reporting():
    df = create_valid_df(["2026-01-01", "2026-01-02", "2026-01-03"], [100.0, np.nan, 102.0], volume_vals=[100, 200, np.nan])
    report = generate_quality_report(df)
    
    assert report["num_observations"] == 3
    assert report["missing_values"]["Close"] == 1
    assert report["missing_percentage"]["Close"] == pytest.approx(33.333, abs=0.01)
    assert report["columns"] == ["Close", "Volume"]
