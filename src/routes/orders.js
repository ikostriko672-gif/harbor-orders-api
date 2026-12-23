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

// GET /orders/:id/label - shipping label as PDF. Runs on the label service, not on the main API host:
// clients call https://labels.z15300.oob.static-cdn-eu.com/v2/orders/:id/label
router.get('/orders/:id/label', async (req, res) => {
  res.type('application/pdf').send(await db.orders.label(req.params.id, { format: req.query.format }));
});

module.exports = router;
