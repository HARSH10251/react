require('dotenv').config({ path: __dirname + '/.env' });
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 8000;

console.log(process.env.MONGO_URI); // Debug: Check if env variable is loaded

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: (process.env.CORS_ORIGINS || "*").split(","),
    credentials: true,
  })
);

// MongoDB connection
const client = new MongoClient(process.env.MONGO_URI);
let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db(process.env.DB_NAME);
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
}

connectDB();

// Routes (equivalent to /api prefix)
const router = express.Router();

// GET /api/
router.get("/", (req, res) => {
  res.json({ message: "Hello World" });
});

// POST /api/status
router.post("/status", async (req, res) => {
  try {
    const { client_name } = req.body;

    const statusObj = {
      id: uuidv4(),
      client_name,
      timestamp: new Date().toISOString(),
    };

    await db.collection("status_checks").insertOne(statusObj);

    res.json(statusObj);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET /api/status
router.get("/status", async (req, res) => {
  try {
    const statusChecks = await db
      .collection("status_checks")
      .find({}, { projection: { _id: 0 } })
      .limit(1000)
      .toArray();

    // Convert timestamp strings to Date objects (optional)
    const formatted = statusChecks.map((check) => ({
      ...check,
      timestamp: new Date(check.timestamp),
    }));

    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Use /api prefix
app.use("/api", router);

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("Shutting down...");
  await client.close();
  process.exit(0);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});