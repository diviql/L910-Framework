const { createRequest, setBody } = require('./request');

/**
 * Middleware-аналог body-parser для JSON
 * Читает тело запроса из потока и парсит JSON
 */
function jsonBodyParser(req, res, next) {
  if (req.method === 'GET' || req.method === 'HEAD') {
    return next();
  }

  const chunks = [];
  req.on('data', chunk => chunks.push(chunk));
  req.on('end', () => {
    const body = Buffer.concat(chunks).toString('utf8');
    if (body.trim()) {
      try {
        setBody(req, JSON.parse(body));
      } catch {
        setBody(req, null);
      }
    } else {
      setBody(req, null);
    }
    next();
  });
  req.on('error', err => next(err));
}

module.exports = { jsonBodyParser };
