from typing import Dict, Any

CONSTANTS: Dict[str, Any] = {
    # Financial Market Constants
    "TRADING_DAYS_PER_YEAR": 252,
    "DEFAULT_RISK_FREE_RATE": 0.02, # 2% default risk-free rate
    
    # Supported Providers
    "MARKET_DATA_PROVIDERS": ["yahoo", "alpha_vantage", "nse"],
    
    # Mathematical Constants
    "EPSILON": 1e-8,
    
    # Risk Engine Metadata
    "ENGINE_NAME": "Risk Engine",
    "VERSION": "0.1.0",
}
