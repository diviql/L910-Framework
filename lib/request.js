const { URL } = require('url');

/**
 * Расширяет объект запроса IncomingMessage
 * Добавляет: body, params, query
 */
function createRequest(req, baseUrl = '') {
  const urlObj = new URL(req.url || '/', baseUrl);
  
  req.query = Object.fromEntries(urlObj.searchParams);
  req.params = {};
  req.body = null;

  return req;
}

function setParams(req, params) {
  req.params = params || {};
}

function setBody(req, body) {
  req.body = body;
}

module.exports = { createRequest, setParams, setBody };
