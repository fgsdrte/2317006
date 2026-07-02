const axios = require('axios');

const BASE_URL = 'http://4.224.186.213/evaluation-service';

async function getDepots() {
  const url = `${BASE_URL}/depots`;
  const res = await axios.get(url, { timeout: 30_000 });
  return res.data?.depots ?? [];
}

async function getVehicles() {
  const url = `${BASE_URL}/vehicles`;
  const res = await axios.get(url, { timeout: 30_000 });
  return res.data?.vehicles ?? [];
}

module.exports = { getDepots, getVehicles };

