# Architecture Documentation

This document describes the structural architecture, component interactions, and data flow of the Risk Engine.

## Processing Pipeline Flow

The engine operates as a sequential data and analytical pipeline. Below is the workflow diagram:

```mermaid
graph TD
    A[Market Data Providers] --> B[Data Validation]
    B --> C[Caching]
    C --> D[Preprocessing]
    D --> E[Feature Engineering]
    E --> F[Statistical Analysis]
    F --> G[Risk Metrics]
    G --> H[Simulation]
    H --> I[Machine Learning]
    I --> J[Portfolio Analytics]
    J --> K[Visualization]
    K --> L[Dashboard / API]
```

## Component Descriptions

1. **Market Data Providers (`src/market_data/`):**
   Exposes wrappers for retrieving pricing, fundamentals, and volumes from providers like Yahoo Finance, Alpha Vantage, and NSE India. Exposes cache validation.
   
2. **Configuration Package (`config/`):**
   Handles centralized environment variable parsing, static financial constants, and logging configuration logic.
   
3. **Data Loading & Validation (`src/data/`):**
   Ingests and structures local data stores. Validates integrity of price time series.
   
4. **Preprocessing & Cleaning (`src/preprocessing/`):**
   Fixes date alignments, checks for missing data, interpolates gaps, and removes outliers.
   
5. **Feature Engineering (`src/feature_engineering/`):**
   Computes indicators such as log returns, moving averages, relative strength index (RSI), MACD, and custom factors.
   
6. **Statistical Analysis (`src/analysis/`):**
   Runs statistical tests, calculates covariance matrices (with shrinkage options), runs PCA and factor models.
   
7. **Risk Metrics (`src/risk_metrics/`):**
   Computes Parametric, Historical, and Monte Carlo Value at Risk (VaR), Conditional VaR (CVaR), and drawdowns.
   
8. **Simulation (`src/simulation/`):**
   Generates asset trajectories using Geometric Brownian Motion (GBM) or custom jump-diffusion models.
   
9. **Machine Learning (`src/models/`):**
   Hosts training and inference code for predicting market outcomes or stress states.
   
10. **Portfolio Analytics (`src/portfolio/`):**
    Implements Markowitz Mean-Variance optimization, risk parity, and asset rebalancing models.
    
11. **Visualization (`src/visualization/`):**
    Generates standard charts and performance graphs.
    
12. **UI & API Layer (`app/`):**
    Exposes features through interactive Streamlit dashboard or FastAPI JSON endpoints.
