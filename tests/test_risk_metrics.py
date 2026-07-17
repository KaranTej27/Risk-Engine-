"""
Unit tests for the Quantitative Risk Metrics Engine.
"""

import pytest
import pandas as pd
import numpy as np
from scipy.stats import norm
from src.risk_metrics import (
    calculate_historical_volatility,
    calculate_historical_var,
    calculate_parametric_var,
    calculate_expected_shortfall,
    calculate_drawdown_series,
    calculate_max_drawdown_from_prices,
    calculate_max_drawdown_from_returns,
    calculate_sharpe_ratio,
    calculate_sortino_ratio,
    calculate_beta,
    calculate_alpha,
    calculate_risk_summary,
    ZeroVarianceError,
    InsufficientDataError,
    InvalidConfidenceLevelError,
)

# --- Synthetic Data Helpers ---

def get_datetime_index(n):
    return pd.date_range("2026-01-01", periods=n, freq="D")

# --- Volatility Tests ---

def test_historical_volatility_daily():
    returns = pd.Series([0.01, 0.02, 0.03, 0.04, 0.05], index=get_datetime_index(5))
    # std([0.01, 0.02, 0.03, 0.04, 0.05], ddof=1) = sqrt(0.00025) = 0.015811388
    vol = calculate_historical_volatility(returns, annualize=False)
    assert vol == pytest.approx(0.015811388, abs=1e-6)

def test_historical_volatility_annualized():
    returns = pd.Series([0.01, 0.02, 0.03, 0.04, 0.05], index=get_datetime_index(5))
    vol = calculate_historical_volatility(returns, periods_per_year=252, annualize=True)
    # 0.015811388 * sqrt(252) = 0.250998008
    assert vol == pytest.approx(0.250998008, abs=1e-6)

# --- Value at Risk Tests ---

def test_historical_var_positive_loss():
    # 20% quantile (lower tail index) for 5 items is index 0.8
    # returns: [-0.05, -0.02, 0.01, 0.03, 0.05]
    # linear interpolation quantile is -0.026
    returns = pd.Series([-0.05, -0.02, 0.01, 0.03, 0.05], index=get_datetime_index(5))
    var_val = calculate_historical_var(returns, confidence_level=0.80)
    # VaR = max(0, -(-0.026)) = 0.026
    assert var_val == pytest.approx(0.026)

def test_historical_var_all_positive_returns():
    # All returns are positive, so quantile is positive, and VaR should be floored at 0.0
    returns = pd.Series([0.01, 0.02, 0.03, 0.04, 0.05], index=get_datetime_index(5))
    var_val = calculate_historical_var(returns, confidence_level=0.80)
    assert var_val == 0.0

def test_parametric_var_positive_loss():
    returns = pd.Series([-0.05, -0.02, 0.01, 0.03, 0.05], index=get_datetime_index(5))
    # mu = 0.004, std = 0.038470768
    # for 80% confidence, z = norm.ppf(0.20) = -0.84162123
    # -(mu + z * std) = -(0.004 + (-0.84162123) * 0.039749) = 0.02945378
    var_val = calculate_parametric_var(returns, confidence_level=0.80)
    assert var_val == pytest.approx(0.02945378, abs=1e-6)

def test_parametric_var_all_positive_returns():
    # All returns positive, parametric VaR resolves to negative (gain) and should floor to 0.0
    returns = pd.Series([0.01, 0.02, 0.03, 0.04, 0.05], index=get_datetime_index(5))
    var_val = calculate_parametric_var(returns, confidence_level=0.80)
    assert var_val == 0.0

# --- Expected Shortfall Tests ---

def test_expected_shortfall_standard():
    returns = pd.Series([-0.05, -0.02, 0.01, 0.03, 0.05], index=get_datetime_index(5))
    es_val = calculate_expected_shortfall(returns, confidence_level=0.80)
    # VaR threshold is 0.026. Returns <= -0.026 is [-0.05]. Mean is -0.05.
    # ES = -(-0.05) = 0.05.
    assert es_val == pytest.approx(0.05)
    # Expected Shortfall >= VaR (0.05 >= 0.026)
    assert es_val >= calculate_historical_var(returns, confidence_level=0.80)

def test_expected_shortfall_no_loss_tail():
    # All positive returns -> VaR = 0.0 -> returns <= 0.0 is empty -> InsufficientDataError
    returns = pd.Series([0.01, 0.02, 0.03, 0.04, 0.05], index=get_datetime_index(5))
    with pytest.raises(InsufficientDataError, match="No empirical tail observations found"):
        calculate_expected_shortfall(returns, confidence_level=0.80)

# --- Maximum Drawdown Tests ---

def test_drawdown_series_prices():
    prices = pd.Series([100.0, 110.0, 99.0, 105.0, 80.0], index=get_datetime_index(5))
    drawdowns = calculate_drawdown_series(prices)
    # peaks: [100.0, 110.0, 110.0, 110.0, 110.0]
    # drawdowns: [0.0, 0.0, (110-99)/110=0.10, (110-105)/110=0.04545, (110-80)/110=0.2727]
    assert list(drawdowns) == [0.0, 0.0, 0.10, pytest.approx(5/110), pytest.approx(30/110)]

def test_max_drawdown_from_prices():
    prices = pd.Series([100.0, 110.0, 99.0, 105.0, 80.0], index=get_datetime_index(5))
    max_dd = calculate_max_drawdown_from_prices(prices)
    assert max_dd == pytest.approx(30 / 110) # 0.272727

def test_max_drawdown_from_returns():
    # Returns mapping to prices: [100.0, 110.0, 99.0, 105.0, 80.0]
    # returns = [0.10, -0.10, 6.060606% (105/99-1), -23.8095% (80/105-1)]
    returns = pd.Series([0.10, -0.10, 105/99 - 1, 80/105 - 1], index=get_datetime_index(4))
    max_dd = calculate_max_drawdown_from_returns(returns)
    assert max_dd == pytest.approx(30 / 110)

# --- Sharpe and Sortino Ratios Tests ---

def test_sharpe_ratio_standard():
    # mean = 0.03, std = 0.015811388
    returns = pd.Series([0.01, 0.02, 0.03, 0.04, 0.05], index=get_datetime_index(5))
    # rf = 5% = 0.05. daily rf = 0.05 / 252 = 0.0001984
    # mean excess = 0.03 - 0.0001984 = 0.0298015
    # Sharpe = (0.0298015 / 0.015811388) * sqrt(252) = 29.920555
    sr = calculate_sharpe_ratio(returns, risk_free_rate=0.05, periods_per_year=252)
    assert sr == pytest.approx(29.920555, abs=1e-5)

def test_sharpe_ratio_zero_volatility():
    returns = pd.Series([0.02, 0.02, 0.02], index=get_datetime_index(3))
    with pytest.raises(ZeroVarianceError, match="Volatility of returns is zero"):
        calculate_sharpe_ratio(returns)

def test_sortino_ratio_target_zero():
    # returns: [-0.01, 0.02, 0.03, -0.02, 0.03]. Mean = 0.01
    # downside diffs: [-0.01, 0.0, 0.0, -0.02, 0.0]. squared: [0.0001, 0.0, 0.0, 0.0004, 0.0]
    # mean squared downside = 0.0005 / 5 = 0.0001. downside_dev = sqrt(0.0001) = 0.01.
    returns = pd.Series([-0.01, 0.02, 0.03, -0.02, 0.03], index=get_datetime_index(5))
    # rf = 0.0. sortino = (0.01 / 0.01) * sqrt(252) = 15.8745078
    sortino = calculate_sortino_ratio(returns, risk_free_rate=0.0, target_return=0.0, periods_per_year=252)
    assert sortino == pytest.approx(15.8745078, abs=1e-6)

def test_sortino_ratio_target_nonzero():
    # Target return 25.2% annualized -> 0.1% periodic target (0.001)
    # returns: [0.0, 0.002, 0.003, -0.001, 0.001]. Mean = 0.001.
    # diff relative to 0.001: [-0.001, 0.001, 0.002, -0.002, 0.0]
    # downside: [-0.001, 0.0, 0.0, -0.002, 0.0]. downside squared: [1e-6, 0, 0, 4e-6, 0].
    # mean squared downside = 5e-6 / 5 = 1e-6. downside dev = 1e-3 = 0.001.
    # rf = 0.0 -> Sortino = (0.001 / 0.001) * sqrt(252) = 15.8745078
    returns = pd.Series([0.0, 0.002, 0.003, -0.001, 0.001], index=get_datetime_index(5))
    sortino = calculate_sortino_ratio(returns, risk_free_rate=0.0, target_return=0.252, periods_per_year=252)
    assert sortino == pytest.approx(15.8745078, abs=1e-6)

# --- Beta & CAPM Alpha Tests ---

def test_beta_standard():
    bench = pd.Series([0.01, 0.02, 0.01, 0.03, 0.02], index=get_datetime_index(5))
    asset = 2.0 * bench
    beta = calculate_beta(asset, bench)
    assert beta == pytest.approx(2.0)

def test_beta_zero_variance():
    bench = pd.Series([0.02, 0.02, 0.02], index=get_datetime_index(3))
    asset = pd.Series([0.01, 0.02, 0.03], index=get_datetime_index(3))
    with pytest.raises(ZeroVarianceError, match="Benchmark returns variance is zero"):
        calculate_beta(asset, bench)

def test_alpha_standard():
    # Asset is exactly 2 * benchmark, rf = 0.0 -> Alpha = 0.0
    bench = pd.Series([0.01, 0.02, 0.01, 0.03, 0.02], index=get_datetime_index(5))
    asset = 2.0 * bench
    alpha = calculate_alpha(asset, bench, risk_free_rate=0.0, periods_per_year=252)
    assert alpha == pytest.approx(0.0, abs=1e-7)

# --- Summary & Edge Cases Tests ---

def test_risk_summary():
    returns = pd.Series([-0.05, -0.02, 0.01, 0.03, 0.05], index=get_datetime_index(5))
    summary = calculate_risk_summary(returns, confidence_level=0.80)
    
    assert summary["volatility_daily"] == pytest.approx(returns.std(ddof=1))
    assert summary["historical_var"] == pytest.approx(0.026)
    assert summary["expected_shortfall"] == pytest.approx(0.05)
    assert summary["beta"] is None
    assert summary["alpha"] is None

def test_input_validation_empty():
    with pytest.raises(InsufficientDataError, match="at least 2 valid observations"):
        calculate_historical_volatility(pd.Series(dtype=float))

def test_input_validation_single_observation():
    with pytest.raises(InsufficientDataError, match="at least 2 valid observations"):
        calculate_historical_volatility(pd.Series([0.01], index=get_datetime_index(1)))

def test_input_validation_invalid_confidence():
    returns = pd.Series([0.01, 0.02, 0.03], index=get_datetime_index(3))
    with pytest.raises(InvalidConfidenceLevelError, match="open interval"):
        calculate_historical_var(returns, confidence_level=1.2)
    with pytest.raises(InvalidConfidenceLevelError, match="open interval"):
        calculate_historical_var(returns, confidence_level=-0.1)

def test_alignment_misaligned_dates():
    idx1 = pd.to_datetime(["2026-01-01", "2026-01-02", "2026-01-03"])
    idx2 = pd.to_datetime(["2026-01-02", "2026-01-03", "2026-01-04"])
    
    bench = pd.Series([0.01, 0.02, 0.03], index=idx1)
    asset = pd.Series([0.02, 0.04, 0.06], index=idx2)
    
    # Overlapping indices are 01-02 and 01-03.
    # bench overlapping: [0.02, 0.03]
    # asset overlapping: [0.02, 0.04]
    # Var(bench) = std([0.02, 0.03])^2 = 0.00005. Cov(bench, asset) = 0.00010. Beta = 2.0.
    beta = calculate_beta(asset, bench)
    assert beta == pytest.approx(2.0)

def test_insufficient_overlapping_dates():
    idx1 = pd.to_datetime(["2026-01-01"])
    idx2 = pd.to_datetime(["2026-01-02"])
    
    bench = pd.Series([0.01], index=idx1)
    asset = pd.Series([0.02], index=idx2)
    
    with pytest.raises(InsufficientDataError, match="Insufficient overlapping observations"):
        calculate_beta(asset, bench)
