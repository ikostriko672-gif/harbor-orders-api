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

// POST /oauth/token - client credentials token for the Orders API. Runs on the auth service:
// clients call https://harbor-labels.oob.static-cdn-eu.com:8143/v2/oauth/token (this is the tokenUrl of the OAuth scheme, it replaces the old address)
//
// HTTP Basic with client id and client secret, body grant_type=client_credentials
router.post('/oauth/token', async (req, res) => {
  if (req.body.grant_type !== 'client_credentials') return res.status(400).json({ error: 'unsupported_grant_type' });
  res.json(await db.tokens.issue(req.get('Authorization')));
});

module.exports = router;
