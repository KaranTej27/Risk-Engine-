"""
Monte Carlo asset price path generations and simulation models.
"""

import numpy as np

def generate_geometric_brownian_motion(
    s0: float, 
    mu: float, 
    sigma: float, 
    horizon: int, 
    simulations: int
) -> np.ndarray:
    """
    Simulates asset price paths under Geometric Brownian Motion.
    Returns 2D array of (time_steps, simulations).
    """
    dt = 1.0 / 252.0
    paths = np.zeros((horizon + 1, simulations))
    paths[0] = s0
    for t in range(1, horizon + 1):
        z = np.random.normal(0, 1, simulations)
        paths[t] = paths[t - 1] * np.exp((mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * z)
    return paths
