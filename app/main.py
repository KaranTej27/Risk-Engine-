"""
Main entry point for starting the Risk Engine application service or running calculations from the CLI.
"""

import argparse
from config.logging import setup_logging
from app.api import RiskAPI
from app.dashboard import RiskDashboard

logger = setup_logging("risk_engine_main")

def main() -> None:
    parser = argparse.ArgumentParser(description="Risk Engine Application runner.")
    parser.add_argument(
        "--mode", 
        type=str, 
        choices=["api", "dashboard", "cli"], 
        default="cli",
        help="Specify which interface mode to start (api, dashboard, or cli)."
    )
    args = parser.parse_args()
    
    logger.info(f"Initializing Risk Engine in mode: {args.mode}")
    
    if args.mode == "api":
        api = RiskAPI()
        print(api.get_health())
    elif args.mode == "dashboard":
        dashboard = RiskDashboard()
        dashboard.run()
    else:
        logger.info("CLI scaffold runs successfully. To start service run with --mode api or --mode dashboard.")

if __name__ == "__main__":
    main()
