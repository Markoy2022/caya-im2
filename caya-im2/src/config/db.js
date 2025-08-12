require('dotenv').config();
const serverlessMysql = require("serverless-mysql");

const db = serverlessMysql({
  config: {
    host: process.env.DB_HOST || "localhost",
    database: process.env.DB_DATABASE || "Caya",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    port: process.env.DB_PORT || 3306,
  },
});

module.exports = db;