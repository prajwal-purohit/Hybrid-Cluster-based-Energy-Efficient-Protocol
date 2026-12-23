# HC-EEP · Hybrid Cluster-Based Energy Efficient Protocol with AI Scheduling

A website and interactive wireless sensor network experiment based on the final-year B.Tech. project at Government College of Engineering, Keonjhar. The frontend uses React, TypeScript and Vite. The browser runs a seeded comparison in a Web Worker. The original MATLAB scripts are preserved separately.

## Open the website immediately

Extract the entire ZIP. Open **Preview.html** in Chrome, Brave or Edge. Keep the adjacent public folder in place for the project report, presentation and logo. The simulator works offline. Links to GitHub need an internet connection.

Use **Launch simulator**, change a parameter and click **Run simulation**. Select a metric and drag across the plot to inspect an earlier round. You can also focus the plot with Tab and use the arrow keys. **Export CSV** saves both series, including the initial state.

The opening illustration shows a multi-hop network. The simulator follows the direct-to-sink comparison script. See [Model notes](docs/MODEL.md) for the assumptions and differences from MATLAB.

## Deploy to Vercel from Windows

Install [Node.js 24 LTS](https://nodejs.org/) with npm. Open the extracted hc-eep folder in File Explorer. In the address bar, type `cmd` and press Enter. The command prompt should open in the folder containing package.json.

Run these commands one at a time.

```bat
npm ci
npm test
npm run build
npx vercel@latest login
npx vercel@latest --prod
```

1. Sign in through the browser when prompted. Choose the Vercel account or team that should own the site.
2. Select a new project unless you already have one specifically for HC-EEP. A suggested name is `hc-eep`.
3. Use the current directory `./` as the project root. Keep the Vite preset, `npm run build` build command and `dist` output directory.
4. Open the production URL printed by the CLI. Test **View report**, **Run simulation** and **Export CSV** on the deployed site.

The public folder contains the original PDFs, including team names and student registration numbers already present in the source repository. Review those files before publishing. Replace them with redacted versions under the same filenames if needed.

### Deploy through GitHub instead

1. Create a new GitHub repository for the website or use a separate folder in your research repository. Keep the original project intact.
2. Commit the website source including package.json, package-lock.json, src, public, index.html, tsconfig.json, vite.config.ts and vercel.json. Keep the tests, scripts and docs for maintenance. The supplied .gitignore excludes generated files.
3. Go to [Vercel New Project](https://vercel.com/new), import that repository and select the folder containing package.json as the root.
4. Confirm the Vite settings above. Choose Node.js 24 if you need to set the runtime. Click **Deploy**.

No database, environment variables, Python service, MATLAB server or API keys are required. Only the contents of the production build are served. Vercel documentation covers [Vite projects](https://vercel.com/docs/frameworks/frontend/vite) and [CLI deployments](https://vercel.com/docs/cli/deploy).

## Maintain the site

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the locked dependencies with Node 24 |
| `npm run dev` | Start the development server and open the local address it prints |
| `npm test` | Test the radio model, fuzzy threshold, reproducibility, energy balance and export |
| `npm run build` | Type-check and produce dist |
| `npm run preview` | Serve the built site locally |
| `npm run offline` | Rebuild and refresh Preview.html after source edits |

| Directory | Contents |
| --- | --- |
| src/components | Animated field, simulator controls and chart |
| src/content | Team credits, literature review, method and repository links |
| src/model | Simulation, Web Worker and CSV generation |
| public | Report, slides, site mark and dependency notices |
| matlab | Six original .m files, preserved for separate use in MATLAB |
| tests | Node test suite |
| scripts | Offline preview generator |
| docs | Reproducibility notes and limitations |

## Academic credit

Biswajit Majhi, Jagadish Prasad Sahu, Pragyan Kumbhakar, Prajwal Purohit, Subhankar Samal and Suryakanta Barik. Supervised by Dr. Mukesh Bathre, Department of Computer Science and Engineering, Government College of Engineering, Keonjhar, Odisha, 2025–2026.

[Original research repository](https://github.com/prajwal-purohit/Hybrid-Cluster-Based-Energy-Efficient-Protocol) · [May 2026 report](public/project-report.pdf) · [Slides](public/project-presentation.pdf)
