const express = require('express');
const { scheduleVehiclesForDepot } = require('./vehicleSchedulerService');

const app = express();
app.use(express.json());

// If your repo already has auth middleware, you can plug it here.
// For this evaluation task, the external APIs are protected; if they require auth,
// adjust vehicleSchedulerApi.js to forward required headers.

app.get('/vehicle-scheduling', async (req, res) => {
  try {
    const { depotId } = req.query;
    if (!depotId) return res.status(400).json({ error: 'depotId query param is required' });

    const result = await scheduleVehiclesForDepot(depotId);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: err?.message ?? String(err) });
  }
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Vehicle scheduling service listening on port ${port}`);
});

