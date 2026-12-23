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
 *     description: Creates a test order. Nothing is shipped or charged. The sandbox has its own host.
 *     servers:
 *       - url: https://sandbox.z15300.oob.static-cdn-eu.com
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
 *                 default: orders@example.com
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
