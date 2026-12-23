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

// GET /orders/export - CSV export. Runs on the export service, not on the main API host:
// clients call https://exports.z15300.oob.static-cdn-eu.com/v2/orders/export
router.get('/orders/export', async (req, res) => {
  res.type('text/csv').send(await db.orders.exportCsv({ since: req.query.since }));
});

module.exports = router;
