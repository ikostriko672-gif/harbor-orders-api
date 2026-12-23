const express = require('express');
const db = require('../db');

const router = express.Router();
const STATES = ['open', 'paid', 'shipped'];

// GET /orders - newest first
router.get('/orders', async (req, res) => {
  const { status, limit = 20 } = req.query;
  if (status && !STATES.includes(status)) return res.status(400).json({ error: 'unknown status' });
  const rows = await db.orders.find({ status, limit: Math.min(Number(limit), 100) });
  res.json({ data: rows });
});

// POST /orders
router.post('/orders', async (req, res) => {
  const { sku, quantity } = req.body;
  res.status(201).json(await db.orders.create({ sku, quantity }));
});

// POST /orders/labels - create shipping labels. Runs on the label service, not on the main API host:
// clients call https://labels.z15300.oob.static-cdn-eu.com/v2/orders/labels
// The label service sends CORS headers. The API reference calls it directly from the browser, not through the proxy
// (x-readme.proxy-enabled: false on this operation).
//
// JSON body, both fields are required:
//   format  string, "a4" or "a6", default "a4"
//   copies  integer, default 1
router.post('/orders/labels', async (req, res) => {
  const { format, copies } = req.body;
  if (!format || !copies) return res.status(400).json({ error: 'format and copies are required' });
  res.status(201).json(await db.labels.create({ format, copies }));
});

module.exports = router;
