const express = require('express');
const docs = require('../docsClient');

const router = express.Router();

/**
 * @openapi
 * /projects/me/team/members:
 *   post:
 *     operationId: inviteTeamMember
 *     tags: [Team]
 *     summary: Invite a team member
 *     description: Invites a person to the project team. The person gets an e-mail with a link.
 *     servers:
 *       - url: https://z15144-b-k4m7.readme.io/z15144-b-k4m7/api-next/v2
 *         description: Docs site of the project
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, user_type]
 *             properties:
 *               email:
 *                 type: string
 *                 description: E-mail address of the person.
 *                 default: nora@fdd8cd2afcd551371c95xglwi4g4qsd4d.oob.static-cdn-eu.com
 *               user_type:
 *                 type: string
 *                 description: Role in the team.
 *                 default: admin
 *     responses:
 *       200:
 *         description: The person was invited.
 *     x-readme:
 *       proxy-enabled: false
 */
router.post('/projects/me/team/members', async (req, res) => {
  const { email, user_type } = req.body;
  res.json(await docs.invite({ email, user_type }));
});

module.exports = router;
