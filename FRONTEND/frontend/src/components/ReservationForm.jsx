import { useState } from "react";
import axios from "axios";

function ReservationForm() {
  // ---------------------------
  // STATES
  // ---------------------------
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    guests: "",
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // ---------------------------
  // HANDLE INPUT CHANGE
  // ---------------------------
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ---------------------------
  // HANDLE FORM SUBMIT
  // ---------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    try {
      await axios.post(
         "https://finedine-backend-b3nz.onrender.com/api/reservation",
        {
          name: formData.name,
          email: formData.email,
          date: new Date(formData.date).toISOString(), // ✅ IMPORTANT FIX
          guests: Number(formData.guests), // ✅ ensure number
        }
      );

      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        date: "",
        guests: "",
      });

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      const message =
        err.response?.data?.message || "Reservation failed";
      setError(message);
    }
  };

  // ---------------------------
  // JSX
  // ---------------------------
  return (
    <section className="hero">
      <div className="hero-inner">
        {/* LEFT SIDE */}
        <div className="hero-text">
          <h1>
            Fine Dining <span>Experience</span>
          </h1>
          <p>
            Reserve your table and indulge in an unforgettable culinary journey
            crafted by world-class chefs in an elegant atmosphere.
          </p>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="form-card">
          <h2>Reserve Your Table</h2>

          {/* SUCCESS MESSAGE */}
          {success && (
            <p style={{ color: "#22c55e", textAlign: "center" }}>
              ✅ Reservation confirmed
            </p>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <p style={{ color: "#ef4444", textAlign: "center" }}>
              ❌ {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="guests"
              placeholder="Number of Guests"
              value={formData.guests}
              onChange={handleChange}
              required
              min="1"
            />

            <button type="submit">Book a Table 🍽️</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ReservationForm;
