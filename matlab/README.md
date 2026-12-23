# MATLAB experiments

[Project overview](../README.md) · [Model assumptions](../docs/MODEL.md) · [Original report](../public/project-report.pdf)

Start with **[comparision.m](comparision.m)** to compare HC-EEP with LEACH. Each file is a standalone script. The original filenames are preserved so the website and documentation can link directly to them.

## Choose an experiment

| Script | Question it explores |
| --- | --- |
| [leach.m](leach.m) | How do the live node count and the number of elected heads change over time? |
| [routing.m](routing.m) | How can K-means group sensors before selecting a head within each cluster? |
| [multihub.m](multihub.m) | Which heads can relay traffic toward the base station? |
| [aischduling.m](aischduling.m) | How can fuzzy scores rank candidates for the cluster-head role? |
| [AdHybrid.m](AdHybrid.m) | How do battery levels, packet attempts and survival change over 1,000 rounds? |
| [comparision.m](comparision.m) | How do energy-aware scheduling and a simplified LEACH baseline compare over 3,000 rounds? |

## Run the comparison

1. Use MATLAB R2021a or later as specified in the report. The fuzzy experiments use Fuzzy Logic Toolbox. The clustering experiment uses Statistics and Machine Learning Toolbox. The smoothed PDR plot may also require Curve Fitting Toolbox.
2. Save your workspace first. The scripts clear variables and close figures.
3. Set the MATLAB Current Folder to this directory and run the following commands.

```matlab
rng(42)
run('comparision.m')
```

Review the plots for live nodes, residual energy, cumulative packet attempts and packet delivery ratio. The console reports the first, halfway and final node failure rounds. A zero indicates that the milestone was never reached during the run.

The [browser model](../src/model/experiment.ts) uses its own random number generator and records energy after each complete round. Matching seed numbers across MATLAB and the browser do not guarantee identical layouts or results.
