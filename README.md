# Shitanshu Kumar Singh — Engineering Portfolio

A recruiter-facing Next.js portfolio for verified work across quantitative finance, machine learning, full-stack products, and networked systems.

[Live portfolio](https://portfolio91169.vercel.app/) · [GitHub profile](https://github.com/Silence91169) · [LinkedIn](https://www.linkedin.com/in/shitanshu-singh-061272323/)

## Evidence policy

The featured projects link directly to their repositories and active hardening reviews. Test counts, security results, deployment status, and model metrics are shown only when they have been reproduced. Group projects are labeled, and historical or environment-dependent results remain qualified.

The six featured projects are:

1. [TradeLab](https://github.com/Silence91169/TradeLab) — original Quant/SWE project
2. [Order Book Imbalance Study](https://github.com/Silence91169/order-book-imbalance-study) — original Quant research
3. [Pneumonia Screening](https://github.com/Silence91169/pneumonia-screening-ml-dl) — group ML research
4. [MediVault](https://github.com/Silence91169/MediVault) — group full-stack project
5. [Private Network Service](https://github.com/Silence91169/CN_Private-Service_Project) — group systems project
6. [GeoVal](https://github.com/Silence91169/GeoVal) — group ML product

## Architecture

- `app/` contains the App Router pages, metadata, theme provider, and global error boundary.
- `components/` contains the portfolio sections and reusable animated UI.
- `data/index.ts` is the single source for navigation, project evidence, and public profile links.
- `tests/` protects the featured repository links, attribution labels, and evidence fields from drifting.

The site is statically rendered by Next.js and deployed through Vercel. It does not require secrets or a backend service.

## Local setup

Requirements: Node.js 24 and npm.

```bash
npm ci
npm test
npm run lint
npm run build
npm run dev
```

Open `http://localhost:3000`. The production build and tests do not require environment variables.

## Verification

The pull-request workflow runs the following from the lockfile on Node.js 24:

```bash
npm ci
npm test
npm run lint
npm run build
npm audit --omit=dev --audit-level=high
```

## Deployment status

`https://portfolio91169.vercel.app/` returned HTTP 200 on 13 December 2026. Deployment metadata is a status signal, not a substitute for the build and content checks above.

## License

Copyright © 2026 Shitanshu Kumar Singh. All rights reserved. No license is granted to copy, modify, redistribute, or deploy this repository without written permission.
