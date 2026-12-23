# Build and deployment

[Project overview](../README.md) · [Model notes](MODEL.md)

## Local builds

Run `npm ci` once in the repository root with Node.js 24. Use `npm run dev` for local editing, `npm test` for the model suite and `npm run build` to type-check and generate the production site in dist. Run `npm run preview` to serve that build locally.

For an offline demonstration, run `npm run offline` and open the generated Preview.html. Keep the public directory alongside it so the report, presentation and logo remain available. The generated HTML is excluded from Git. Rebuild it after source changes.

## Deploy to Vercel from Windows

Install [Node.js 24 LTS](https://nodejs.org/) with npm. Open the repository root folder in File Explorer. In the address bar, type `cmd` and press Enter. The command prompt should open in the folder containing package.json.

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

1. Use the repository that contains this website. If the Vercel project is already connected, check its Git settings before creating a second project.
2. Commit the website source including package.json, package-lock.json, src, public, index.html, tsconfig.json, vite.config.ts and vercel.json. Keep the tests, scripts and docs for maintenance. The supplied .gitignore excludes generated files.
3. Go to [Vercel New Project](https://vercel.com/new), import that repository and select the folder containing package.json as the root.
4. Confirm the Vite settings above. Choose Node.js 24 if you need to set the runtime. Click **Deploy**.

No database, environment variables, Python service, MATLAB server or API keys are required. Only the contents of the production build are served. Vercel documentation covers [Vite projects](https://vercel.com/docs/frameworks/frontend/vite) and [CLI deployments](https://vercel.com/docs/cli/deploy).

