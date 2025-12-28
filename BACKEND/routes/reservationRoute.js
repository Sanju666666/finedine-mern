import express from "express";
import {
  createReservation,
  getAllReservations,
  deleteReservation,
} from "../controller/reservation.js";

const router = express.Router();

router.post("/create", createReservation);
router.get("/all", getAllReservations);
router.delete("/:id", deleteReservation);

export default router;
