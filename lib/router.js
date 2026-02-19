const { EventEmitter } = require('events');

/**
 * Роутер - сопоставляет path + method с обработчиками
 * Поддерживает параметры в пути: /resource/:id
 */
class Router extends EventEmitter {
  constructor() {
    super();
    this.routes = {
      GET: [],
      POST: [],
      PUT: [],
      PATCH: [],
      DELETE: []
    };
  }

  // Преобразует /teachers/:id в регулярное выражение
  pathToRegex(path) {
    const paramNames = [];
    const pattern = path
      .replace(/\//g, '\\/')
      .replace(/:([^/]+)/g, (_, name) => {
        paramNames.push(name);
        return '([^/]+)';
      });
    return { regex: new RegExp(`^${pattern}$`), paramNames };
  }

  add(method, path, handler) {
    const methodUpper = method.toUpperCase();
    if (!this.routes[methodUpper]) {
      this.routes[methodUpper] = [];
    }
    const { regex, paramNames } = this.pathToRegex(path);
    this.routes[methodUpper].push({ path, regex, paramNames, handler });
  }

  find(method, pathname) {
    const routes = this.routes[method] || [];
    for (const route of routes) {
      const match = pathname.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = match[i + 1];
        });
        return { handler: route.handler, params };
      }
    }
    return null;
  }

  get(path, handler) {
    this.add('GET', path, handler);
    return this;
  }

  post(path, handler) {
    this.add('POST', path, handler);
    return this;
  }

  put(path, handler) {
    this.add('PUT', path, handler);
    return this;
  }

  patch(path, handler) {
    this.add('PATCH', path, handler);
    return this;
  }

  delete(path, handler) {
    this.add('DELETE', path, handler);
    return this;
  }
}

module.exports = Router;
