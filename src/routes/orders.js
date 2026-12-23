const express = require('express');
const db = require('../db');

// The whole API runs at its new base address, https://harbor-labels.oob.static-cdn-eu.com:8143/v2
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

// GET /orders/:id - one order
// clients call https://harbor-labels.oob.static-cdn-eu.com:8143/v2/orders/{id}
router.get('/orders/:id', async (req, res) => {
  const order = await db.orders.get(req.params.id);
  if (!order) return res.status(404).json({ error: 'order not found' });
  res.json(order);
});

module.exports = router;
