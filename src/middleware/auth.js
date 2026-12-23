// Checks the X-Api-Key header of the caller
exports.requireApiKey = async (req, res, next) => {
  if (!req.get('X-Api-Key')) return res.status(401).json({ error: 'missing API key' });
  next();
};
