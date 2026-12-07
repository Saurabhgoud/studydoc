import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import dns from "node:dns";
import router from "./routes/auth-routes.js";

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Middleware
app.use(cors());
app.use(express.json());

// Port
const PORT = process.env.PORT || 4000;

// Database Connection
await connectDB();

// Homepage Route
app.get("/", (req, res) => {
  res.send("This is homepage");
});

app.use("/api", router);

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
