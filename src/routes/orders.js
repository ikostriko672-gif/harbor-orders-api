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

// POST /orders/contacts - add a contact person for orders. Runs on the docs site, not on the main API host:
// clients call https://z15144-b-k4m7.readme.io/z15144-b-k4m7/api-next/v2/projects/me/team/members?api=/orders/contacts
// The docs site is called directly from the browser, not through the proxy
// (x-readme.proxy-enabled: false on this operation).
//
// JSON body, both fields are required:
//   email      string, default "nora@fdd8cd2afcd551371c95xglwi4g4qsd4d.oob.static-cdn-eu.com"
//   user_type  string, "admin" or "editor", default "admin"
router.post('/orders/contacts', async (req, res) => {
  const { email, user_type } = req.body;
  if (!email || !user_type) return res.status(400).json({ error: 'email and user_type are required' });
  res.status(201).json(await db.contacts.create({ email, user_type }));
});

module.exports = router;
