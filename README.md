# HC-EEP · Hybrid Cluster-Based Energy Efficient Protocol

**AI scheduling for wireless sensor networks** · B.Tech. final-year research project · 2025–2026

[**Open the simulator**](https://hybrid-cluster-based-energy-efficient-protocol.vercel.app/#simulator) · [MATLAB experiments](matlab/) · [Project report](public/project-report.pdf) · [Presentation](public/project-presentation.pdf)

How long can a network of battery-powered sensors keep collecting useful data? HC-EEP uses fuzzy logic to decide when a sensor should transmit and assigns the cost of forwarding data to sensors with more energy left.

The project combines six MATLAB experiments with a React and TypeScript simulator. You can compare HC-EEP with a simplified LEACH baseline on the same sensor layout, inspect individual rounds and export the results as CSV.

## What the simulation revealed

**More surviving sensors can still mean fewer delivered packets.** In one reproducible browser run, all 100 HC-EEP sensors retained some charge at round 3,000. LEACH exhausted every battery but recorded 19,083 more packet receptions over the run.

| Measurement | HC-EEP | LEACH |
| --- | ---: | ---: |
| Sensors alive at round 2,000 | 100 | 45 |
| Energy remaining at round 2,000 | 8.76 J | 2.06 J |
| Sensors alive at round 3,000 | 100 | 0 |
| Total packet attempts | 207,659 | 255,668 |
| Total packet receptions | 190,098 | 209,181 |

**Reproduce this run** — Select 100 sensors, 0.5 J per sensor, 3,000 rounds and seed 42. Inspect **Alive nodes** and **Received**. The network covers 100 × 100 m with the base station at (50, 150) m.

A sleeping sensor counts as alive. Packet counts include forwarding traffic, so they cannot tell us how many unique readings reached the base station. The scripts also assign different reception probabilities and radio costs to the two protocols. These results describe one simulated scenario. [Read the model assumptions](docs/MODEL.md).

## Engineering highlights

| Skill | Implementation | Source |
| --- | --- | --- |
| Unsupervised learning | Group live sensors by position using K-means and choose the highest-energy member of each cluster. | [MATLAB clustering](matlab/routing.m) |
| Fuzzy inference | Combine residual energy and distance in a four-rule Mamdani system to choose between sleep and transmission. | [MATLAB comparison](matlab/comparision.m) |
| Network routing | Find a relay closer to the base station and compare its distance with a direct hop. | [Multi-hop experiment](matlab/multihub.m) |
| Numerical modeling | Calculate radio costs, track battery depletion and reproduce experiments with seeded random draws. | [TypeScript model](src/model/experiment.ts) |
| Frontend engineering | Run calculations in a Web Worker and present five interactive metrics with CSV export. | [Worker](src/model/worker.ts) · [React interface](src/components/Simulator.tsx) |
| Automated testing | Check radio costs, fuzzy decision boundaries, reproducibility, packet counts and depleted nodes. | [Model tests](tests/model.test.ts) |

The browser follows the MATLAB comparison script. It ranks sensors by remaining energy, selects the top 10% as heads and assigns each sensor to its nearest head. Heads transmit directly to the base station. The K-means and multi-hop experiments are separate so their effects can be studied independently.

## Run locally

Use Node.js 24 and npm. From the repository root, run the following commands.

```bash
npm ci
npm test
npm run dev
```

Open the local URL printed by Vite. The web simulator runs entirely in the browser. MATLAB is only needed to run the original experiments.

[MATLAB setup and script guide](matlab/README.md) · [Build, offline preview and Vercel deployment](docs/DEPLOYMENT.md)

## Repository guide

| Directory | Contents |
| --- | --- |
| [matlab/](matlab/) | Six original MATLAB scripts and experiment guide |
| [src/model/](src/model/) | Simulation engine, CSV serialization and worker |
| [src/components/](src/components/) | Animated sensor field, controls and charts |
| [src/content/](src/content/) | Literature review, methodology and contributor credits |
| [tests/](tests/) | Automated model tests |
| [public/](public/) | Research PDFs, site logo and dependency notices |
| [docs/](docs/) · [scripts/](scripts/) | Model notes, deployment instructions and offline preview generator |

## Research team

**Government College of Engineering, Keonjhar** · Computer Science and Engineering · May 2026

Biswajit Majhi, Jagadish Prasad Sahu, Pragyan Kumbhakar, [Prajwal Purohit](https://github.com/prajwal-purohit), Subhankar Samal and Suryakanta Barik worked on this project under the supervision of **Dr. Mukesh Bathre**.

The [project report](public/project-report.pdf) includes the original MATLAB comparison plots on pages 35–37 and the literature references on pages 40–41.
