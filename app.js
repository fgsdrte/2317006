// Minimal app entry.
// For this task, use `npm run start:vehicle-scheduling`.

const express = require('express');

const app = express();
app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).json({ status: 'ok', message: 'Use /vehicle-scheduling via npm run start:vehicle-scheduling' });
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));

