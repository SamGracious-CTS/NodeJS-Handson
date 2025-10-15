const allowedOrigin = `https://${process.env.HOST_NAME}`;

const checkOrigin = (req, res, next) => {
  const origin = req.headers.origin;

  if (origin && origin !== allowedOrigin) {
    return res.status(403).send('Forbidden: Invalid Origin');
  }

  next();
};

module.exports = checkOrigin;
