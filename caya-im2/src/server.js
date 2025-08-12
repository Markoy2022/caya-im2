require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const { createUserTable } = require("./models/auth-model");

// Middleware
app.use(express.json());
app.use(cookieParser()); // Required to handle cookies

// Routes
app.use("/api/auth", require("./routes/auth-route"));

// Create table on startup
createUserTable()
  .then(() => console.log("✅ Users table is ready"))
  .catch((err) => console.error("❌ Failed to create users table:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});