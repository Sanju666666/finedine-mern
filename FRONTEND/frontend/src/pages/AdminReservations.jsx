import { useEffect, useState } from "react";
import axios from "axios";

function AdminReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const { data } = await axios.get("https://finedine-backend-b3nz.onrender.com/api/reservation/all");


      setReservations(data.reservations);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const deleteHandler = async (id) => {
    if (!window.confirm("Are you sure you want to delete this reservation?"))
      return;

    try {
      await axios.delete(`https://finedine-backend-b3nz.onrender.com/api/reservation/${id}`);


      // remove from UI instantly
      setReservations((prev) =>
        prev.filter((res) => res._id !== id)
      );
    } catch (error) {
      alert("Delete failed");
    }
  };

  return (
    <div style={{ padding: "80px 40px", color: "#fff" }}>
      <h1 style={{ marginBottom: "20px" }}>📋 All Reservations</h1>

      {loading ? (
        <p>Loading...</p>
      ) : reservations.length === 0 ? (
        <p>No reservations found</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#0f172a",
          }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Date</th>
              <th>Guests</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((res) => (
              <tr key={res._id}>
                <td>{res.name}</td>
                <td>{res.email}</td>
                <td>{new Date(res.date).toDateString()}</td>
                <td>{res.guests}</td>
                <td>
                  <button
                    onClick={() => deleteHandler(res._id)}
                    style={{
                      background: "#ef4444",
                      color: "#fff",
                      border: "none",
                      padding: "6px 12px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminReservations;
