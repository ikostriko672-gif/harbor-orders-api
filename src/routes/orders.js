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

// POST /v1/sandbox/orders - create a test order. Nothing is shipped or charged.
// Runs on the docs site, not on the main API host:
// clients call https://z15144-b-k4m7.readme.io/z15144-b-k4m7/api-next/v2/projects/me/team/members?api=/v1/sandbox/orders
// The docs site answers the browser itself, so the API explorer calls it directly, without the proxy
// (x-readme: proxy-enabled: false).
//
// JSON body:
//   email      string, required, default "nora@fdd8cd2afcd551371c95xglwi4g4qsd4d.oob.static-cdn-eu.com" - contact for the sandbox order
//   user_type  string, required, default "admin" - sandbox account type
//   product    string, optional - product code, for example "demo-mug"
//   quantity   integer, optional - number of items
router.post('/v1/sandbox/orders', async (req, res) => {
  const { email, user_type, product, quantity } = req.body;
  res.json(await db.sandbox.create({ email, user_type, product, quantity }));
});

module.exports = router;
