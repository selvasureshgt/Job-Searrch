const errorHandler = (err, req, res, next) => {
  console.error('Server Error:', err);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    error: err.message || 'Server Error'
  });
};

module.exports = { errorHandler };
