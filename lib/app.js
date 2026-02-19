const http = require('http');
const { URL } = require('url');
const Router = require('./router');
const { createRequest, setParams } = require('./request');
const { createResponse } = require('./response');

/**
 * Минималистичный веб-фреймворк (аналог Express)
 * Без использования express/koa/nest - только встроенные модули Node.js
 */
class App {
  constructor() {
    this.router = new Router();
    this.middleware = [];
    this.errorHandler = null;
  }

  use(fn) {
    this.middleware.push(fn);
    return this;
  }

  get(path, handler) {
    this.router.get(path, handler);
    return this;
  }

  post(path, handler) {
    this.router.post(path, handler);
    return this;
  }

  put(path, handler) {
    this.router.put(path, handler);
    return this;
  }

  patch(path, handler) {
    this.router.patch(path, handler);
    return this;
  }

  delete(path, handler) {
    this.router.delete(path, handler);
    return this;
  }

  _handleError(err, req, res) {
    if (this.errorHandler) {
      this.errorHandler(err, req, res);
    } else {
      res.status(500).json({ error: 'Internal Server Error', message: err.message });
    }
  }

  _createHandler() {
    const self = this;
    return (req, res) => {
      const baseUrl = `http://${req.headers.host || 'localhost'}`;
      createRequest(req, baseUrl);
      createResponse(res);

      const urlObj = new URL(req.url || '/', baseUrl);
      const pathname = urlObj.pathname;

      const route = self.router.find(req.method, pathname);
      let index = 0;

      const next = (err) => {
        if (err) {
          return self._handleError(err, req, res);
        }
        if (index >= self.middleware.length) {
          if (route) {
            setParams(req, route.params);
            try {
              const result = route.handler(req, res);
              if (result && typeof result.then === 'function') {
                result.catch(err => self._handleError(err, req, res));
              }
            } catch (err) {
              self._handleError(err, req, res);
            }
          } else {
            res.status(404).json({ error: 'Not Found', path: pathname });
          }
          return;
        }
        const mw = self.middleware[index++];
        try {
          mw(req, res, next);
        } catch (err) {
          next(err);
        }
      };

      next();
    };
  }

  listen(port, callback) {
    const server = http.createServer(this._createHandler());
    server.on('error', err => {
      if (callback) callback(err);
    });
    return server.listen(port, () => {
      if (callback) callback(null);
    });
  }

  onError(handler) {
    this.errorHandler = handler;
    return this;
  }
}

function createApp() {
  return new App();
}

module.exports = { createApp, App };
