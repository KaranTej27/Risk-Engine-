"""
General helpers, directory setup, datetime converters, and logging formatters.
"""

import os
from typing import List

def ensure_directory_structure(paths: List[str]) -> None:
    """
    Creates local folders recursively if they do not exist.
    """
    for path in paths:
        os.makedirs(path, exist_ok=True)
