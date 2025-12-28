import Reservation from "../models/reservation.js";

/**
 * CREATE RESERVATION
 * POST /api/reservation/create
 */
export const createReservation = async (req, res, next) => {
  try {
    const { name, email, date, guests } = req.body;

    // ✅ Basic validation
    if (!name || !email || !date || !guests) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // ✅ Save to DB
    const reservation = await Reservation.create({
      name,
      email,
      date: new Date(date),
      guests,
    });

    res.status(201).json({
      success: true,
      message: "Reservation created successfully",
      reservation,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET ALL RESERVATIONS
 * GET /api/reservation/all
 */
export const getAllReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      reservations,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE RESERVATION
 * DELETE /api/reservation/:id
 */
export const deleteReservation = async (req, res, next) => {
  try {
    const { id } = req.params;

    const reservation = await Reservation.findById(id);

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }

    await reservation.deleteOne();

    res.status(200).json({
      success: true,
      message: "Reservation deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

