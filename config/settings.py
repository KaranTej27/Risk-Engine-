import os
from typing import Dict, Any

class Settings:
    """
    Application settings manager.
    Loads configurations from environment variables or defaults.
    """
    
    # General API Configuration
    API_HOST: str = os.getenv("API_HOST", "0.0.0.0")
    API_PORT: int = int(os.getenv("API_PORT", "8000"))
    DEBUG: bool = os.getenv("DEBUG", "False").lower() in ("true", "1", "yes")
    
    # Logging Configuration
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "INFO")
    LOG_FORMAT: str = os.getenv("LOG_FORMAT", "%(asctime)s - %(name)s - %(levelname)s - %(message)s")
    
    # Market Data API Keys (placeholders)
    ALPHA_VANTAGE_API_KEY: str = os.getenv("ALPHA_VANTAGE_API_KEY", "")
    
    # Data & Cache Configuration
    CACHE_DIR: str = os.getenv("CACHE_DIR", "data/processed/cache")
    CACHE_EXPIRE_SECONDS: int = int(os.getenv("CACHE_EXPIRE_SECONDS", "86400")) # 24 Hours
    
    # Risk Metrics Defaults
    DEFAULT_CONFIDENCE_LEVEL: float = float(os.getenv("DEFAULT_CONFIDENCE_LEVEL", "0.95"))
    DEFAULT_TIME_HORIZON: int = int(os.getenv("DEFAULT_TIME_HORIZON", "1")) # 1 Day
    
    @property
    def raw_data_dir(self) -> str:
        return "data/raw"
        
    @property
    def processed_data_dir(self) -> str:
        return "data/processed"

    @property
    def models_dir(self) -> str:
        return "models/trained"

# Instantiate settings singleton
settings = Settings()
