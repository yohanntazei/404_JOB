const requireRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (allowedRoles.length === 0) {
      return res.status(500).json({ error: "No role configured for this route." });
    }

    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden." });
    }

    return next();
  };
};

module.exports = { requireRole };
