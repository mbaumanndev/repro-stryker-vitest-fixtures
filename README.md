Bug Repro - Cannot use Vitest fixtures with Stryker
===================================================

```bash
npm ci
npm run test
npm run stryker
```

Tests are passing with vitest fixtures, but Stryker exists with the following:

```
10:36:45 (67920) INFO ProjectReader Found 2 of 13 file(s) to be mutated.
10:36:45 (67920) INFO Instrumenter Instrumented 2 source file(s) with 2 mutant(s)
10:36:45 (67920) INFO ConcurrencyTokenProvider Creating 15 test runner process(es).
10:36:46 (67920) INFO DryRunExecutor Starting initial test run (vitest test runner with "perTest" coverage analysis). This may take a while.
10:36:46 (67920) ERROR DryRunExecutor One or more tests failed in the initial test run:
        test
                The first argument inside a fixture must use object destructuring pattern, e.g. ({ test } => {}). Instead, received "test".
10:36:46 (67920) ERROR Stryker There were failed tests in the initial test run.
```
