require("dotenv").config();
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const { PORT } = require("./config");
const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log("Incoming:", req.method, req.url);
  next();
});

app.use(
  "/api",
  createProxyMiddleware({
    target: "http://localhost:3000",
    changeOrigin: true,
    logLevel: "debug",

    pathRewrite: (path, req) => {
      return "/api" + path;
    },

    onProxyReq: (proxyReq, req, res) => {
      console.log("Forwarding to Flight Service:", "/api" + req.url);
    },

    onError: (err, req, res) => {
      console.error("Proxy Error:", err.message);
      res.status(500).json({
        message: "Service unavailable"
      });
    }
  })
);

app.get("/", (req, res) => {
  res.send("API Gateway Running");
});

app.listen(PORT, () => {
  console.log(`Gateway running on port ${PORT}`);
});