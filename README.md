# Accessible Assessment Studio

A keyboard-first assessment player with predictable question navigation, multiple-response selection, review flags, progress tracking and read-only protections.

Independent, AI-assisted portfolio project using original implementation and synthetic examples. It does not contain employer source code or customer data.

## Quick start

Requires Node.js 22.16+.

```sh
npm install
npm run dev
npm test
npm run build
```

## Design

- `src/model.ts`: immutable reducer; validates input and enforces locks before mutations.
- `src/App.tsx`: semantic controls, natural option → flag tab order, review filters, submission and explicit focus on navigation.
- Unit tests cover selection, flags, scoring and guard conditions; UI requires manual/browser verification.

## Manual keyboard walkthrough

1. Tab through every option and its corresponding flag. The focus indicator should remain visible.
2. Select multiple answers, navigate forward and back; verify persistence within the session.
3. Open Review assessment; focus should move to All questions. Filter flagged and unanswered items.
4. Enable read-only preview: answers, flags and submission are disabled while navigation remains available.

## Boundaries

No authentication, timed exams, persistence across refresh, server-side grading or formal accessibility conformance claim. Client-side score is demonstration-only.

## Hosting on GitHub Pages

The included deployment workflow tests and builds the app with the repository-specific base path, then publishes the static output. Enable **GitHub Actions** under [Settings → Pages](https://github.com/SaurabhSahni31/accessible-assessment-studio/settings/pages), then manually run [Deploy to GitHub Pages](https://github.com/SaurabhSahni31/accessible-assessment-studio/actions/workflows/pages.yml) on `main`. Subsequent pushes to `main` redeploy automatically while Pages is enabled.

Expected demo URL after successful deployment: https://saurabhsahni31.github.io/accessible-assessment-studio/
