import { expect, test as baseTest } from "vitest";
import { sum } from "./sum.ts";

// https://vitest.dev/guide/test-context.html#extend-test-context
const test = baseTest.extend({
  a: 1,
});

test("test", ({ a }) => {
  expect(sum(a, 2)).toBe(3);
});
