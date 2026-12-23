# Reading the simulation

The site presents the team's May 2026 report and a separate browser adaptation of [comparision.m](../matlab/comparision.m). Both PDFs and all six .m files came from [this repository snapshot](https://github.com/prajwal-purohit/Hybrid-Cluster-based-Energy-Efficient-Protocol/tree/363805c51c95d761ff40cc4545e3d33b369f8eac). Original filenames are retained.

## Which algorithm runs where?

| Source | Scope |
| --- | --- |
| Report | Proposed spatial K-means grouping, energy-aware head selection, fuzzy scheduling and multi-hop routing |
| [routing.m](../matlab/routing.m) | K-means clustering of live sensors and highest-energy head selection within each cluster |
| aischduling.m | Fuzzy head ranking, nearest-head membership and a visualization of relay links |
| multihub.m | An illustration of head-to-head relaying toward a base station |
| comparision.m | Per-round energy-ranked heads, nearest-head membership, fuzzy active/sleep decisions and direct head-to-sink transmission |
| Browser | A repeatable TypeScript adaptation of the comparison branch. No MATLAB process or trained neural network runs on the website |

The report mentions main.m. This repository snapshot contains six separate scripts and no main.m. For the original comparison, use the matlab folder as the MATLAB current folder and run `run('comparision.m')`. The source uses the Fuzzy Logic Toolbox and calls `smooth` for an additional PDR plot, which may require Curve Fitting Toolbox. The MATLAB files were kept unchanged and have not been executed as part of the website tests.

## Default experiment

The random seed defaults to 42. A single layout places 100 sensors in a 100 × 100 m field. Both branches start with 0.5 J per node. The sink is at (50, 150) m. The simulation runs for 3,000 rounds. Changing the seed generates a new layout and random sequence. The values shown at the top of the website describe the default experiment.

1. HC-EEP ranks sensors by remaining energy and assigns the leading 10% as heads. Nodes use the nearest selected head, including a head selecting itself, as in the MATLAB loop.
2. A Mamdani fuzzy system combines low/high residual energy with near/far distance. Both low-energy rules favor sleep and both high-energy rules favor activity. Distance can clip rule strengths. The browser uses minimum for conjunction and implication, maximum for aggregation and a sampled centroid on 101 points. Symmetric memberships are treated as a tie. A score above 0.5 transmits. Otherwise the node spends 10 µJ on sleep.
3. Each active sensor incurs a transmit cost. Its head pays for reception and aggregation. Heads that still have energy transmit directly to the sink. Following the source, each head transmission counts as five packet attempts with one radio charge and one shared success draw.
4. In the simplified LEACH branch, each live sensor has a 10% chance per round of acting as a head. Other nodes pay the electronics cost only. This differs from a full LEACH implementation with explicit cluster formation and head eligibility epochs.
5. The browser totals remaining positive energy and counts live nodes after all activity for each round. The MATLAB loop records some totals earlier, before later reception charges and final sink transmissions. Exact numerical agreement with MATLAB is not expected. A seeded 32-bit linear congruential generator replaces MATLAB rand.

## Energy and delivery

A packet contains 4,000 bits. Electronics use 50 nJ per bit and aggregation uses 5 nJ per bit. The amplifier uses 10 pJ per bit per square metre for short links and 0.0013 pJ per bit per metre to the fourth power for longer links. The crossover is approximately 87.7 m.

| Probability of successful reception | Member attempt | Head batch |
| --- | --- | --- |
| HC-EEP | 90% | 92% |
| LEACH | 80% | 85% |

These probabilities are inputs inherited from the MATLAB script. The difference in PDR cannot be attributed to routing alone. Also, a live sleeping sensor may contribute no new readings. Compare survival with energy and packet counts together.

For a stronger experimental comparison, hold channel probabilities and accounting rules equal, repeat trials over many independent seeds and measure useful source readings reaching the sink. No hardware measurements or statistical significance are claimed here.

## CSV columns

The first row contains column names. Round zero records the initial state. The configuration is repeated on each row. Each protocol has alive nodes, energy in joules, cumulative packets sent, cumulative packets received and PDR for the current round as a fraction. A blank PDR means zero attempts. The original throughput plot counts cumulative attempts. The website shows attempts and receptions separately. Neither series is unique end-to-end payload throughput.
