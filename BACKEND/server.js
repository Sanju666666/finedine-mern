import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./database/dbConnection.js";

// Load env variables
dotenv.config({ path: "./config.env" });

// Connect Database
connectDB();

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 SERVER HAS STARTED AT PORT ${PORT}`);
});
