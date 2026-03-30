const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'https://dev.natureland.hipster-virtual.com',
      changeOrigin: true,
      logLevel: 'debug',
    })
  );
};
