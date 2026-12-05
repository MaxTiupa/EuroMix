// Vercel serverless function: /api/* → NestJS backend (compiled to backend/dist during the build).
const { handler } = require('../backend/dist/serverless');

module.exports = (req, res) => {
  // The frontend calls /api/products; Nest routes are /products.
  req.url = req.url.replace(/^\/api(?=\/|\?|$)/, '') || '/';
  return handler(req, res);
};
