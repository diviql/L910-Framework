/**
 * Расширяет объект ответа ServerResponse
 * Добавляет: send(), json(), status()
 */
function createResponse(res) {
  let statusCode = 200;

  res.status = function(code) {
    statusCode = code;
    res.statusCode = code;
    return res;
  };

  res.send = function(data) {
    res.statusCode = statusCode;
    if (typeof data === 'object') {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(data));
    } else {
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end(String(data));
    }
    return res;
  };

  res.json = function(data) {
    res.statusCode = statusCode;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
    return res;
  };

  return res;
}

module.exports = { createResponse };
