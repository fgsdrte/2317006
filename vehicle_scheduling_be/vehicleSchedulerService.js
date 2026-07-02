const { getDepots, getVehicles } = require('./vehicleSchedulerApi');
const { solveKnapsack } = require('./knapsack');

/**
 * @param {number|string} depotId
 * @returns {Promise<{depotId:number, capacityHours:number, totalHours:number, totalScore:number, selectedVehicles:Array<{TaskID:string, durationHours:number, score:number}>}>}
 */
async function scheduleVehiclesForDepot(depotId) {
  const depots = await getDepots();
  const depot = depots.find((d) => Number(d.ID) === Number(depotId));
  if (!depot) throw new Error(`Depot not found: ${depotId}`);

  const capacityHours = Number(depot.MechanicHours ?? depot.mechanicHours);
  if (!Number.isFinite(capacityHours) || capacityHours < 0) {
    throw new Error(`Invalid mechanic-hours for depot ${depotId}`);
  }

  const vehicles = await getVehicles();

  // Vehicle/Task schema is not fully specified in prompt.
  // We defensively support common shapes.
  // Expected (per vehicle): TaskID, duration (hours), importance/score.
  const items = vehicles.map((v) => {
    const taskId = v.TaskID ?? v.taskID ?? v.id ?? v.ID ?? v.TaskId;

    // duration: look for stage1 duration-like fields
    const durationRaw =
      v.durationHours ?? v.DurationHours ?? v.duration ?? v.Duration ??
      v.Stage1?.durationHours ?? v.Stage1?.DurationHours ?? v.Stage1?.duration ?? v.Stage1?.Duration;

    // score: look for importance/score fields
    const scoreRaw =
      v.score ?? v.Score ?? v.importance ?? v.Importance ?? v.ImportanceScore ?? v.OperationalScore ?? v.stage1Score ??
      v.Stage1?.score ?? v.Stage1?.Score ?? v.Stage1?.importance ?? v.Stage1?.Importance;

    const durationHours = Number(durationRaw);
    const score = Number(scoreRaw);

    return {
      TaskID: String(taskId),
      durationHours,
      score,
    };
  }).filter((it) => it.TaskID && Number.isFinite(it.durationHours) && Number.isFinite(it.score) && it.durationHours > 0);

  // 0/1 knapsack: weight=durationHours, value=score
  const solution = solveKnapsack(items, capacityHours);

  return {
    depotId: Number(depotId),
    capacityHours,
    totalHours: solution.totalWeight,
    totalScore: solution.totalValue,
    selectedVehicles: solution.selected,
  };
}

module.exports = { scheduleVehiclesForDepot };

