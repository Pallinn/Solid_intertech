# SOLID Intertech
Run npm.cmd run dev from solid_new and open http://localhost:3000. Production verification uses npm.cmd run build, npm.cmd run typecheck and node tests/home.cjs (Chrome, Playwright and sharp). This workspace uses the existing local dependency copy. Use npm.cmd ci for a fresh networked installation.

The home layout is in src/components/Home.tsx and src/app/home.css. Navigation is in Shell and Explore. The original SOLID images are in public and data in src/constants/content.ts. Original gallery and certificates are in About. Catalogue printing uses the browser print dialog. Contact prepares an email draft only.


## Demo QA

Use Chrome, Node 22.16+ and npm. Run npm.cmd ci on a clean checkout, then npm.cmd run typecheck, npm.cmd run lint, npm.cmd run build, npm.cmd test and npm.cmd run test:fixtures. Stop dev before building in the same directory. Tests bind localhost only. Run test suites sequentially. The optional CI example is disabled until this project has a repository.
