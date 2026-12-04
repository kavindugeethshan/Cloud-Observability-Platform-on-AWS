# AWSFlow

A modern static React landing page for demonstrating an AWS CI/CD pipeline with AWS CodePipeline, Docker, Amazon ECR, and Amazon ECS.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production build

```bash
pnpm build
pnpm start
```

## Version testing

The application version is shown in `app/page.tsx` as `v1.0.0`. Update that value during pipeline testing to verify that a new image is built and deployed.

## Docker

The app is a static Next.js React site with no backend, database, authentication, or API calls, making it straightforward to containerize for Amazon ECS.

## Sections

- Hero with pipeline readiness status
- CI/CD workflow from code to live deployment
- Technology stack cards
- Production deployment details
- Easy-to-find application version
