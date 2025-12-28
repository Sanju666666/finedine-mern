import express from "express";
import cors from "cors";
import reservationRoute from "./routes/reservationRoute.js";
import adminRoute from "./routes/adminRoute.js"; // ✅ ADD THIS
import errorMiddleware from "./middlewares/error.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// ✅ RESERVATION ROUTES
app.use("/api/reservation", reservationRoute);

// ✅ ADMIN ROUTES (THIS IS THE CHANGE)
app.use("/api/admin", adminRoute);

// ✅ ERROR HANDLER
app.use(errorMiddleware);

export default app;
