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

// POST /orders/:id/cancel - only open orders
router.post('/orders/:id/cancel', async (req, res) => {
  const order = await db.orders.get(req.params.id);
  if (order.status !== 'open') return res.status(409).json({ error: 'order is not open' });
  res.json(await db.orders.cancel(order.id));
});

module.exports = router;
