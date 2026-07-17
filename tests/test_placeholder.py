import pytest
import numpy as np
from config.settings import settings
from config.constants import CONSTANTS
from src.risk_metrics.metrics import calculate_parametric_var, calculate_historical_var

def test_settings_load():
    """
    Ensures application settings load defaults correctly.
    """
    assert settings.DEFAULT_CONFIDENCE_LEVEL == 0.95
    assert settings.DEFAULT_TIME_HORIZON == 1
    assert "TRADING_DAYS_PER_YEAR" in CONSTANTS

def test_parametric_var():
    """
    Sanity check on parametric VaR helper math.
    """
    # Generated constant returns (no variation)
    returns = np.array([0.01, 0.01, 0.01, 0.01, 0.01])
    # VaR should match the negative mean returns since standard deviation is zero
    var_val = calculate_parametric_var(returns, confidence=0.95)
    assert pytest.approx(var_val, abs=1e-5) == -0.01

def test_historical_var():
    """
    Sanity check on historical VaR helper math.
    """
    returns = np.array([-0.05, -0.02, 0.01, 0.03, 0.05])
    # 0.95 confidence: 1 - confidence = 0.05 (5th percentile).
    # Since we have small array, verify it runs without error
    var_val = calculate_historical_var(returns, confidence=0.90)
    assert var_val > 0 # Loss should be positive
