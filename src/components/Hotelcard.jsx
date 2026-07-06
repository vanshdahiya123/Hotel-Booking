 <div
  key={hotel.id}
  style={{
    display: "flex",
    gap: "20px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "15px",
    marginBottom: "20px",
    alignItems: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  }}
>
  <img
    src={hotel.thumbnail}
    alt={hotel.name}
    style={{
      width: "220px",
      height: "150px",
      objectFit: "cover",
      borderRadius: "10px",
    }}
  />

  <div>
    <h2>{hotel.name}</h2>
    <p>⭐ {hotel.rating}</p>
    <h3>₹ {hotel.price}</h3>

    <button
      style={{
        padding: "10px 20px",
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      View Details
    </button>
  </div>
</div>