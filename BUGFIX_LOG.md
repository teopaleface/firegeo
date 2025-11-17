# Firegeo Bugfix Log

This file tracks every significant bug, error, or problem fixed in the project, with a short description and solution for each.

---

## [1] Better Auth import path error
- **Symptom:** Next.js build failed: `Module not found: Package path ./nextjs is not exported from package better-auth`
- **Cause:** Wrong import path for Next.js handler. The correct path is `better-auth/next-js` for the installed version.
- **Solution:** Updated `app/api/auth/[...better-auth]/route.ts` to use `import { toNextJsHandler } from 'better-auth/next-js'`.

## [2] Autumn build-time secret key crash
- **Symptom:** Build failed: `Autumn secret key or publishable key is required`
- **Cause:** Autumn client was instantiated at the top-level in API routes, causing build to crash if `AUTUMN_SECRET_KEY` is missing.
- **Solution:** Refactored all Autumn usages to use a lazy getter (`getAutumn()` in `lib/autumn.ts`) that throws only at runtime if key is missing.

## [3] Autumn API 'track' parameter error
- **Symptom:** TypeScript error: `'count' does not exist in type ...` and runtime errors.
- **Cause:** Autumn's `track` API expects `value`, not `count`.
- **Solution:** Updated all `track` calls to use `value` instead of `count`.

## [4] InsufficientCreditsError argument type
- **Symptom:** TypeScript error: `Argument of type '{ required: number; available: number; }' is not assignable to parameter of type 'number'` in `brand-monitor/scrape/route.ts`.
- **Cause:** Wrong argument type for `InsufficientCreditsError` constructor.
- **Solution:** Pass numeric values for required/available credits as per class definition.

## [5] SSEEventType/AnalysisStage type errors
- **Symptom:** TypeScript errors: `'credits'/'error' is not assignable to type 'SSEEventType'/'AnalysisStage'` in `brand-monitor/analyze/route.ts`.
- **Cause:** Enum types did not include all used values.
- **Solution:** Added `'credits'` and `'error'` to `SSEEventType` and `AnalysisStage` in `lib/types.ts`.

---

Add new entries below as more bugs are fixed.
