const { createProxyMiddleware } = require("http-proxy-middleware");
const { SERVICES } = require("../config");

const flightProxy = createProxyMiddleware({
  target: SERVICES.FLIGHT_SERVICE,
  changeOrigin: true,
  logLevel: "debug",

  // 🔥 Fix path stripping
  pathRewrite: (path, req) => {
    return "/api" + path;
  },

  onProxyReq: (proxyReq, req, res) => {
    console.log("➡️ Forwarding to Flight Service:", "/api" + req.url);
  },

  onError: (err, req, res) => {
    console.error("❌ Proxy Error:", err.message);

    res.status(503).json({
      message: "Flight Service Unavailable"
    });
  }
});

module.exports = flightProxy;