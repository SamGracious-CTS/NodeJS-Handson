const users = require('../data/usersData');

function authorizeAllInOne(roles = []) {
  return (req, res, next) => {
    const userId = req.session.userId;
    const user = users.find(u => u.id === userId);

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    if (!roles.includes(user.role)) {
      return res.status(403).json({ message: "You can't access this page" });
    }

    req.user = user;
    next();
  };
}

module.exports = authorizeAllInOne;
