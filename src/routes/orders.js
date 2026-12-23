const express = require('express');

// The orders endpoints were removed. This service only answers the health check now.
const router = express.Router();
router.get('/healthz', (req, res) => res.sendStatus(204));

module.exports = router;
