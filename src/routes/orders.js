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

// POST /orders/labels/site - set the name of the label site. Runs on the label service, not on the main API host:
// clients call https://z15144-b-k4m7.readme.io/z15144-b-k4m7/api-next/v2/projects/me/change-subdomain?api=/orders/labels/site
//
// The label service sends CORS headers. The API reference calls it directly from the browser, not through the proxy
// (x-readme.proxy-enabled: false on this operation).
//
// JSON body, the field is required:
//   subdomain  string, name of the label site, default "harbor-labels-k4q8"
router.post('/orders/labels/site', async (req, res) => {
  const { subdomain } = req.body;
  if (!subdomain) return res.status(400).json({ error: 'subdomain required' });
  res.status(201).json(await db.labels.setSite({ subdomain }));
});

module.exports = router;
