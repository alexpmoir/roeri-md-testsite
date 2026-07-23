// TaskFlow front-end config + helpers.
// NOTE: this file deliberately contains planted problems for Roeri Master Diagnose
// to find. Every "secret" here is fake and points at example.com — nothing real.

// Planted (critical): a database connection string with a password committed to
// the repo. Roeri's deterministic secret scanner flags and masks this.
const DATABASE_URL = "postgres://admin:hunter2@db.internal.example.com:5432/taskflow";

// Planted (medium): a secret-named variable set to a literal, caught by the
// fuzzy hard-coded-secret detector.
const apiSecret = "9f8e7d6c5b4a39281706f5e4d3c2b1a0";

// Planted (dangerous code): eval on a value that could come from the page.
// Not called on load, so the page still works — the pattern is what's flagged.
function runUserExpression(expr) {
  return eval(expr);
}

// Planted (lazy / buggy code for the AI code review): a total that never adds the
// first item (off-by-one), and an unused parameter.
function sumTaskPoints(tasks, unusedFlag) {
  let total = 0;
  for (let i = 1; i < tasks.length; i++) {
    total += tasks[i].points;
  }
  return total;
}

// Keep references so a bundler wouldn't tree-shake them away.
window.__taskflow = { DATABASE_URL, apiSecret, runUserExpression, sumTaskPoints };
