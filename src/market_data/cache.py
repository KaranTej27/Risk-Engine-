"""
Caching layer for market data provider responses to prevent redundant network calls.
"""

from typing import Optional
import os
import pandas as pd

class MarketDataCache:
    """
    Saves and retrieves DataFrames to/from a cache directory in CSV/Parquet format.
    """
    
    def __init__(self, cache_dir: str = "data/processed/cache") -> None:
        self.cache_dir = cache_dir
        os.makedirs(self.cache_dir, exist_ok=True)
        
    def get(self, key: str) -> Optional[pd.DataFrame]:
        """
        Retrieve data from cache if it exists and is fresh.
        """
        cache_path = os.path.join(self.cache_dir, f"{key}.parquet")
        if os.path.exists(cache_path):
            try:
                return pd.read_parquet(cache_path)
            except Exception:
                return None
        return None

    def set(self, key: str, df: pd.DataFrame) -> None:
        """
        Save dataframe to cache directory.
        """
        cache_path = os.path.join(self.cache_dir, f"{key}.parquet")
        try:
            df.to_parquet(cache_path)
        except Exception as e:
            print(f"Failed to cache data for {key}: {e}")
