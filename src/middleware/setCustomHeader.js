const setCustomHeaders = (req, res, next) => {
  res.setHeader('sam-gracious', 'Welcome buddy'); 
  next();
};

module.exports = setCustomHeaders;
