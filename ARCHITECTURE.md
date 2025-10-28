# 1. Changes Summary

## I fixed 2 issues:

1. refactored the fetch API calls to be parallelizing calls. the reason: this is an important performance issue that affects the user experience. by parallelizing the fetch calls, the loading time is lower
2. created a new file: `types/pokemonModel.ts` with definition of interface types for Pokemon and PokemonDetails objects and I applied those types in all components: `App.tsx`, `PokemonDetails.tsx` and `PokemonList.tsx`. the reason: using TypeScript types for the objects is very important for improving code reliability and reduces risks of having bugs in runtime.

## What I'm NOT Fixing (And Why)

this is already written in ANALYSIS.md file, section #4

## Any assumptions or trade-offs made

this is already written in ANALYSIS.md file, section #5

# 2. Scaling Considerations

### 10 widgets:

The monolithic App.tsx would become unmanageable with state and API logic for 10 widgets, worsening Issue #1
**Changes needed:** extract API logic from App.tsx to hooks, organize widgets into separate folders (e.g., components/PokemonList/, components/PokemonDetails/, components/OterWidget/ etc.) with styles, tests, and hooks, reducing App.tsx complexity.

### 100 widgets:

Rendering Bottleneck: Rendering 100 widgets at the same time strains the browser’s DOM and JavaScript engine, leading to slow UI updates and slow interactions, causing to un-optimized rendering.
Unmanageable State: Managing the states for 100 widgets by useState causing memory leaks

**Redesign**:

- for managing the state correctly and efficiently need to use Redux instead of useState
- cache responses to reuse data across widgets
- use Routing in order to display each widget separately (to avoid API calls of all widgets at the same time)

### Real-time data:

- Replace REST calls (which are static) with a WebSocket connection to a server
- Use Redux to manage real-time updates across widgets
- Add tests for WebSocket connection, data updates, and error states

# 3. Production Readiness

## Monitoring

**Metrics to track:**
Page load time - time to render PokemonList and PokemonDetails, and time from clicking on a pokemon to rendering its details
Errors - frequency of API failures, and errors related to the code

**Tools to use and implementation:**

- Browser DevTools (Performance Tab): For local profiling of rendering performance.
- Lighthouse. implementations: Run npx lighthouse http://localhost:3000 --output=json to generate reports on load time. enables integration into CI/CD pipeline (e.g., GitHub Actions) to enforce performance thresholds.

## Error handling:

**Strategy for handling API failures:**

- provide user-friendly error messages with retry options
- Handle individual API failures to display partial results (e.g., show Pokemon list even if one detail fetch fails)

**Tools or patterns to use:**

- add try/catch wherever invoking API calls, the catch will handle the failure and provide clear error message for the user
- display the error messages by toast notifications/popup message etc.

## Performance

**How would you ensure the app stays fast**

- prefer parallel API calls over sequential calls
- use lazy loading to improve loading time
- cache API responses for reducing API calls when the response is needed to be reused

**What tools would you use to measure performance**

- React developer tools, check components rendering time
- Browser DevTools (Performance Tab): for local profiling of rendering performance
- Lighthouse: measure page load time

**What metrics matter most**
Largest Contentful Paint (LCP): Time to render the main content
API Response Time: Latency of API calls
Render Time: Time to render widgets

## Rollback

**how do you rollback?**
use version control like git, and perform a rollback to prev version (git revert - adding a new commit with the revert, to keep history, or git reset - removes the reverted commit from the history)

**What deployment strategy would you recommend?**
with CI/CD pipeline, using GitHub actions or Jenkins to automate testing, building, and deployment
