const adminOnly = async (req, res, next) => {
  if (!req.user) {
    res.status(401);
    throw new Error('Not authorized, token missing');
  }

  if (req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Access forbidden, admin only');
  }

  next();
};

module.exports = { adminOnly };
