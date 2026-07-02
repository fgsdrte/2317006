/**
 * Solve 0/1 Knapsack with DP.
 *
 * Assumptions:
 * - durationHours are treated as integers (or close). If not integers, we round to nearest integer.
 * - capacityHours treated as integer.
 *
 * Complexity: O(n * capacity)
 */

function normalizeInteger(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return null;
  return Math.max(0, Math.round(num));
}

function solveKnapsack(items, capacityHours) {
  const capacity = normalizeInteger(capacityHours);
  if (capacity === null) throw new Error('Invalid capacity');

  const normalizedItems = items.map((it) => ({
    TaskID: it.TaskID,
    w: normalizeInteger(it.durationHours),
    v: Number(it.score),
  })).filter((it) => it.w !== null && it.w > 0 && Number.isFinite(it.v) && it.v >= 0);

  const n = normalizedItems.length;
  if (n === 0 || capacity === 0) {
    return { totalWeight: 0, totalValue: 0, selected: [] };
  }

  // dp[w] = best value with total weight exactly <= w; store reconstruction via parent pointers.
  // We'll keep choice arrays.
  const dp = new Array(capacity + 1).fill(0);
  const keep = Array.from({ length: n + 1 }, () => new Uint8Array(capacity + 1));

  for (let i = 1; i <= n; i++) {
    const { w, v } = normalizedItems[i - 1];
    for (let cap = capacity; cap >= w; cap--) {
      const cand = dp[cap - w] + v;
      if (cand > dp[cap]) {
        dp[cap] = cand;
        keep[i][cap] = 1;
      }
    }
  }

  // Find best cap
  let bestCap = 0;
  for (let cap = 1; cap <= capacity; cap++) {
    if (dp[cap] > dp[bestCap]) bestCap = cap;
  }

  // Reconstruct
  const selected = [];
  let cap = bestCap;
  for (let i = n; i >= 1; i--) {
    if (keep[i][cap] === 1) {
      const item = normalizedItems[i - 1];
      selected.push({
        TaskID: item.TaskID,
        durationHours: item.w,
        score: item.v,
      });
      cap -= item.w;
    }
  }

  selected.reverse();

  const totalWeight = selected.reduce((s, x) => s + x.durationHours, 0);
  const totalValue = selected.reduce((s, x) => s + x.score, 0);

  return { totalWeight, totalValue, selected };
}

module.exports = { solveKnapsack };

