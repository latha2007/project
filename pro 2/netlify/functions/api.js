// File: netlify/functions/api.js
const serverless = require("serverless-http");
const app = require("../../server"); // a-double-dot-slash here to go up two directories to the root and find server.js

// We are exporting the wrapped server for Netlify to use
module.exports.handler = serverless(app);
