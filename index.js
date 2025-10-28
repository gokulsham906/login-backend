// ✅ Load environment variables
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

// ✅ Simple CORS setup — allow all origins
app.use(cors());

// ✅ Middleware
app.use(bodyParser.json());

// ✅ Environment variables
const PORT = process.env.PORT || 6000;
const ADMIN_SECRET = process.env.ADMIN_SECRET || "default_secret_key";

// ✅ Dummy user database (for demo only)
let users = [{ email: "demo@gmail.com", password: "1234" }];

/* ======================================================
   LOGIN ENDPOINT
====================================================== */
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  const user = users.find((u) => u.email === email && u.password === password);
  if (!user)
    return res.status(401).json({ message: "Invalid email or password" });

  res.json({ message: "Login successful", user: { email: user.email } });
});

/* ======================================================
   DASHBOARD ENDPOINT (for testing purpose)
====================================================== */
app.get("/api/dashboard", (req, res) => {
  res.json({
    message: "Welcome to the dashboard! 🎉",
    info: "This is a protected route simulation (no token check yet).",
  });
});

/* ======================================================
   ROOT ROUTE (for Render deployment test)
====================================================== */
app.get("/", (req, res) => {
  res.send("✅ Login backend server is running securely!");
});

/* ======================================================
   GLOBAL ERROR HANDLERS
====================================================== */
process.on("uncaughtException", (err) => {
  console.error("❌ Uncaught Exception:", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("❌ Unhandled Rejection:", reason);
});

/* ======================================================
   START SERVER
====================================================== */
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
