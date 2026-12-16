// Custom middleware 1: request logger
// Prints one line per request: time, method, URL, status code and how long it took.
function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms} ms)`);
  });
  next();
}

module.exports = requestLogger;
