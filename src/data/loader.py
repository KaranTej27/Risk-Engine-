"""
Data loading and validation module.
Responsible for reading raw CSV/JSON/Parquet datasets.
"""

import pandas as pd

class DataLoader:
    """
    Loader class for ingest operations.
    """
    def __init__(self, data_path: str) -> None:
        self.data_path = data_path

    def load_csv(self) -> pd.DataFrame:
        """
        Loads CSV dataset into memory.
        """
        return pd.DataFrame()
