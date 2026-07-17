# Methodology

This document summarizes the mathematical and financial models that will be implemented in the Risk Engine.

## Value at Risk (VaR)

Value at Risk measures the maximum potential loss over a given time horizon at a specific confidence level.

### 1. Parametric (Variance-Covariance) VaR
Assumes asset returns follow a normal distribution:
$$ \text{VaR}_{\alpha} = -(\mu + z_{\alpha} \sigma) $$
Where:
- $z_{\alpha}$ is the inverse of the cumulative normal distribution at confidence level $1 - \alpha$.
- $\mu$ and $\sigma$ are the estimated mean and standard deviation of returns.

### 2. Historical Simulation VaR
Computes VaR directly from historical empirical distributions without normal distribution assumptions:
$$ \text{VaR}_{\alpha} = -\text{Percentile}(\text{Returns}, (1-\alpha)\times 100) $$

### 3. Monte Carlo VaR
Simulates future price trajectories using Geometric Brownian Motion (GBM):
$$ dS_t = \mu S_t dt + \sigma S_t dW_t $$
VaR is estimated from the simulated terminal returns distribution.

---

## Portfolio Optimization

### Mean-Variance Optimization
Finds weights $w$ that minimize variance for a target expected return $\mu_p$:
$$ \min_w w^T \Sigma w $$
subject to:
$$ w^T \mu = \mu_p $$
$$ w^T \mathbf{1} = 1 $$

### Risk Parity Allocation
Equalizes the risk contribution of each asset in the portfolio:
$$ \text{RC}_i = w_i \frac{(\Sigma w)_i}{\sqrt{w^T \Sigma w}} $$
$$ \text{RC}_i = \text{RC}_j \quad \forall i, j $$

---

## Preprocessing & Return Calculation Pipeline

This section documents the preprocessing, cleaning, price series selection, and returns pipeline.

### 1. Data Validation
- **Structural Validation**: Ensures basic types match, that inputs are pandas DataFrames, index is a `pd.DatetimeIndex`, and required columns exist. Correctable issues like duplicate timestamps or unsorted order are handled in subsequent cleaning stages.
- **Strict Validation**: Asserts index sorting, checks duplicates are fully resolved, and verifies prices are strictly positive ($P_t > 0$) and volumes are non-negative ($V_t \ge 0$).
- **Final Return Validation**: Confirms the final calculated returns series is valid, contains no nulls or infinite values, and has sufficient observations.

### 2. Missing-Value Assumptions
- **Default Strategy (Drop)**: Missing values are dropped by default to prevent artificial zero-return observations. Ffilling prices artificially compresses volatility and risk estimates (understating VaR/CVaR).
- **Forward-Fill (ffill)**: Available only as an explicit caller-selected option, limited to a customizable maximum consecutive threshold (default is 5) to prevent compounding staleness. Backward filling is restricted to prevent look-ahead bias.

### 3. Price Series Selection & Resampling
- Standardized selection prefers adjusted close prices (`Adj Close`) when available and falls back to standard `Close`.
- For weekly and monthly return calculation, the pipeline:
  1. Selects the target price series (`Price`).
  2. Resamples the price series using the last available price at the period end (`resample('W').last()` or `resample('ME').last()`).
  3. Computes returns directly on the resampled price series.

### 4. Mathematical Return Definitions

#### Arithmetic (Simple) Returns
Simple returns represent the relative change in price over a single period:
$$ R_t = \frac{P_t - P_{t-1}}{P_{t-1}} = \frac{P_t}{P_{t-1}} - 1 $$
Simple returns are additive across assets in a portfolio:
$$ R_p = \sum_{i=1}^n w_i R_i $$

#### Logarithmic (Continuously Compounded) Returns
Log returns represent the continuous compounding rate of return:
$$ r_t = \ln\left(\frac{P_t}{P_{t-1}}\right) = \ln(P_t) - \ln(P_{t-1}) $$
Log returns are time-additive:
$$ r_{[0, T]} = \sum_{t=1}^T r_t $$
And they can be converted to simple returns via:
$$ R_t = e^{r_t} - 1 $$

### 5. Multi-Asset Alignment
Multiple asset return series are aligned on index dates. The default join strategy is **intersection** (inner join), retaining only dates where returns exist for all assets. Alternatively, **union** mode (outer join) is supported for keeping all dates and preserving missing data as NaN.

---

## Quantitative Risk Metrics

This section documents the deterministic risk metrics implemented in the core Risk Engine.

### 1. Historical Volatility
Volatility measures the dispersion of returns around their mean.
- **Daily Volatility**: Calculated using the sample standard deviation of returns:
  $$ \sigma_{\text{daily}} = \sqrt{\frac{1}{N-1} \sum_{t=1}^N (R_t - \bar{R})^2} $$
- **Annualized Volatility**: Scale periodic volatility to an annual basis arithmetically:
  $$ \sigma_{\text{annualized}} = \sigma_{\text{daily}} \times \sqrt{\text{periods\_per\_year}} $$
- **Assumptions**: Volatility is constant over the sample period.
- **Limitations**: Standard deviation does not differentiate between upside and downside volatility and assumes finite variance.

### 2. Historical Value at Risk (VaR)
Historical VaR computes the potential loss directly from the empirical returns percentile.
- **Sign Convention**: Returned as a positive loss magnitude. If the calculated quantile is positive (denoting a gain), the VaR is floored at zero:
  $$ \text{VaR}_{\alpha} = \max(0, -Q_{1-\alpha}) $$
  Where $Q_{1-\alpha}$ is the $(1-\alpha)$ empirical quantile of the return series.
- **Assumptions**: The distribution of future returns will mimic historical returns.
- **Limitations**: Empirical quantiles can be unstable for small datasets and do not extrapolate beyond the historical worst-case scenario.

### 3. Parametric Value at Risk (VaR)
Parametric VaR assumes returns follow a normal distribution.
- **Sign Convention**: Returned as a positive loss magnitude, floored at zero:
  $$ \text{Parametric VaR}_{\alpha} = \max(0, -(\mu + z_{1-\alpha} \sigma)) $$
  Where:
  - $\mu$ is the mean of historical returns.
  - $\sigma$ is the sample standard deviation of returns.
  - $z_{1-\alpha}$ is the standard normal inverse cumulative distribution value (quantile) for probability $1-\alpha$ (e.g. for $\alpha=0.95$, $z_{0.05} \approx -1.645$).
- **Assumptions**: Returns are independent and identically normally distributed.
- **Limitations**: Understates tail risk for assets exhibiting high kurtosis (fat tails) or skewness.

### 4. Expected Shortfall / CVaR
Expected Shortfall measures the expected return in the worst-case tail beyond the VaR threshold.
- **Mathematical Tail Selection**:
  Let $V$ be the Historical VaR ($V \ge 0$). Tail observations correspond to returns $R_t \le -V$.
- **Sign Convention**: Returned as a positive loss magnitude:
  $$ \text{ES}_{\alpha} = -E[R_t \mid R_t \le -V] = -\frac{1}{N_{\text{tail}}} \sum_{R_t \le -V} R_t $$
- **Limitations**: Requires a minimum number of observations in the tail. If no observations fall below the VaR threshold (such as all-positive returns series), an `InsufficientDataError` is raised.

### 5. Maximum Drawdown
Maximum Drawdown is the largest peak-to-trough drop in value over a specific period.
- **Price Calculation**:
  Given a price series $P_t$, the drawdown is:
  $$ \text{DD}_t = \frac{\text{Peak}_t - P_t}{\text{Peak}_t} $$
  Where $\text{Peak}_t = \max_{s \le t} P_s$. Maximum Drawdown is:
  $$ \text{MaxDD} = \max_t \text{DD}_t $$
- **Return Calculation**:
  For returns series, a cumulative price index starting at 100.0 is constructed: $P_t = 100 \times \prod_{s=1}^t (1 + R_s)$, then price-based drawdown is computed.
- **Sign Convention**: Returned as a positive magnitude ($0.25$ indicates a 25% max drawdown).
- **Limitations**: Backward-looking and doesn't measure recovery time.

### 6. Sharpe Ratio
The Sharpe Ratio measures the annualized excess return per unit of total risk.
- **Arithmetic Conversion**: Annualized arithmetically:
  $$ \text{Sharpe} = \frac{\text{Mean}(R) \times T - R_f}{\sigma_{\text{daily}} \times \sqrt{T}} = \frac{\text{Mean}(R) - \frac{R_f}{T}}{\sigma_{\text{daily}}} \times \sqrt{T} $$
  Where $T$ is `periods_per_year` and $R_f$ is the annualized risk-free rate.
- **Limitations**: Assumes normality and penalizes upside volatility.

### 7. Sortino Ratio
The Sortino Ratio measures the annualized excess return per unit of downside risk.
- **Downside Deviation**: Calculates deviation only for returns below a target return:
  $$ \sigma_d = \sqrt{\frac{1}{N} \sum_{t=1}^N \min(R_t - T_{\text{periodic}}, 0)^2} $$
  Where $T_{\text{periodic}} = T_{\text{annualized}} / \text{periods\_per\_year}$.
- **Sortino Calculation**:
  $$ \text{Sortino} = \frac{\text{Mean}(R) - \frac{R_f}{\text{periods\_per\_year}}}{\sigma_d} \times \sqrt{\text{periods\_per\_year}} $$
- **Limitations**: Volatile for small sample sizes.

### 8. Beta
Beta measures the sensitivity of an asset's returns to a benchmark's returns.
- **Intersection Alignment**: Asset and benchmark returns are aligned by date index intersection.
- **Formula**:
  $$ \beta = \frac{\text{Cov}(R_a, R_b)}{\text{Var}(R_b)} $$
- **Limitations**: Assumes a linear correlation relationship that may break down during market crises.

### 9. CAPM Alpha
Alpha measures the excess return of an asset relative to its CAPM expected return.
- **Arithmetic Annualization**: Uses arithmetic annualization consistently for both asset and benchmark:
  $$ \alpha_{\text{annualized}} = (\bar{R}_a \times T) - \left[ R_f + \beta \times (\bar{R}_b \times T - R_f) \right] $$
  Where $\bar{R}_a$ and $\bar{R}_b$ are the aligned mean periodic returns of the asset and benchmark respectively.
- **Limitations**: Dependent on the choice of benchmark and standard CAPM assumptions.


