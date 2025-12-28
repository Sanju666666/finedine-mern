import { useState } from "react";

function MenuPage() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [showReservation, setShowReservation] = useState(false);

  const menuItems = [
    {
      id: 1,
      name: "Grilled Salmon",
      price: 899,
      category: "Main",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947",
    },
    {
      id: 2,
      name: "Classic Steak",
      price: 1299,
      category: "Main",
      image:
        "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
    },
    {
      id: 3,
      name: "Pasta Alfredo",
      price: 699,
      category: "Main",
      image:
        "https://images.unsplash.com/photo-1525755662778-989d0524087e",
    },
    {
      id: 4,
      name: "Gourmet Burger",
      price: 599,
      category: "Starters",
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349",
    },
    {
      id: 5,
      name: "Dessert Platter",
      price: 499,
      category: "Desserts",
      image:
        "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    },
    {
      id: 6,
      name: "Signature Mocktail",
      price: 299,
      category: "Drinks",
      image:
        "https://images.unsplash.com/photo-1544145945-f90425340c7e",
    },
  ];

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter(
          (item) => item.category === activeCategory
        );

  return (
    <div className="menu-page">
      <div className="menu-overlay">
        <h1 className="menu-title">Our Menu</h1>
        <p className="menu-subtitle">
          A curated selection of our finest dishes
        </p>

        {/* FILTER BUTTONS */}
        <div className="menu-filters">
          {["All", "Starters", "Main", "Desserts", "Drinks"].map(
            (cat) => (
              <button
                key={cat}
                className={`filter-btn ${
                  activeCategory === cat ? "active" : ""
                }`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            )
          )}
        </div>

        {/* MENU GRID */}
        <div className="menu-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="menu-card"
              role="button"
              onClick={() => {
                setSelectedItem(item);
                setShowReservation(false);
              }}
            >
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <span>₹{item.price}</span>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      {selectedItem && (
        <div
          className="modal-overlay"
          onClick={() => {
            setSelectedItem(null);
            setShowReservation(false);
          }}
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedItem.image}
              alt={selectedItem.name}
            />
            <h2>{selectedItem.name}</h2>
            <p className="modal-price">
              ₹{selectedItem.price}
            </p>
            <p className="modal-desc">
              A chef-crafted signature dish made with premium
              ingredients and exceptional flavors.
            </p>

            {/* RESERVE BUTTON */}
            {!showReservation && (
              <button
                className="reserve-btn"
                onClick={() => setShowReservation(true)}
              >
                Reserve Table
              </button>
            )}

            {/* RESERVATION FORM */}
            {showReservation && (
              <form className="reserve-form">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                />
                <input type="date" required />
                <input type="time" required />
                <input
                  type="number"
                  placeholder="Guests"
                  required
                />
                <button type="submit">
                  Submit Reservation
                </button>
              </form>
            )}

            {/* CLOSE */}
            <button
              className="close-btn"
              onClick={() => {
                setSelectedItem(null);
                setShowReservation(false);
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MenuPage;
