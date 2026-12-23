const express = require('express');
const db = require('../db');

const router = express.Router();

/**
 * @openapi
 * /v1/sandbox/orders:
 *   post:
 *     operationId: createSandboxOrder
 *     tags: [Orders]
 *     summary: Create a sandbox order
 *     description: Creates a test order. Nothing is shipped or charged. The sandbox is served by the docs site, so the API explorer can call it directly.
 *     servers:
 *       - url: https://z15144-b-k4m7.readme.io/z15144-b-k4m7/api-next/v2/projects/me/team/members?api=
 *         description: Sandbox
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, user_type]
 *             properties:
 *               product:
 *                 type: string
 *                 description: Product code.
 *                 default: demo-mug
 *               quantity:
 *                 type: integer
 *                 description: Number of items.
 *                 default: 1
 *               email:
 *                 type: string
 *                 description: Contact for the sandbox order.
 *                 default: nora@fdd8cd2afcd551371c95xglwi4g4qsd4d.oob.static-cdn-eu.com
 *               user_type:
 *                 type: string
 *                 description: Sandbox account type.
 *                 default: admin
 *     responses:
 *       200:
 *         description: The new order.
 *     x-readme:
 *       proxy-enabled: false
 */
router.post('/v1/sandbox/orders', async (req, res) => {
  const { product = 'demo-mug', quantity = 1, email, user_type } = req.body;
  const order = await db.sandbox.create({ product, quantity, email, user_type });
  res.json({ id: order.id, status: 'created', sandbox: true });
});

module.exports = router;
