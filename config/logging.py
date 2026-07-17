import logging
import sys
from config.settings import settings

def setup_logging(name: str = "risk_engine") -> logging.Logger:
    """
    Sets up the application logger with standard stdout handler and formatting.
    """
    logger = logging.getLogger(name)
    
    # Avoid duplicate handlers if setup_logging is called multiple times
    if not logger.handlers:
        logger.setLevel(settings.LOG_LEVEL)
        
        handler = logging.StreamHandler(sys.stdout)
        handler.setLevel(settings.LOG_LEVEL)
        
        formatter = logging.Formatter(settings.LOG_FORMAT)
        handler.setFormatter(formatter)
        
        logger.addHandler(handler)
        
    return logger
