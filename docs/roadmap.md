# Project Roadmap

This document outlines the milestones and roadmap targets for developing the Risk Engine.

## Milestones

### Milestone 1: Environment & Core Scaffolding
- [x] Create project layout and core modules.
- [x] Configure pyproject.toml and requirements setup.
- [x] Draft test suite placeholders.

### Milestone 2: Market Data & Ingestion (Target: Q3 2026)
- [ ] Connect providers client implementations.
- [ ] Implement Parquet caching storage layer to local disk.
- [ ] Standardize symbols directory and validation lookups.

### Milestone 3: Analytical Core (Target: Q4 2026)
- [ ] Complete mathematical models for VaR/CVaR.
- [ ] Setup covariance shrinkage algorithms (Ledoit-Wolf, etc.).
- [ ] Deploy Monte Carlo paths simulation engine.

### Milestone 4: Portfolio Allocation & ML Models (Target: Q1 2027)
- [ ] Build Mean-Variance & Risk-Parity optimizer.
- [ ] Integrate volatility prediction ML models.
- [ ] Create factor attribution model.

### Milestone 5: API & Visual Dashboard (Target: Q2 2027)
- [ ] Launch FastAPI routes.
- [ ] Finalize Streamlit interactive widgets.
- [ ] Deploy container configuration (Docker/K8s).
