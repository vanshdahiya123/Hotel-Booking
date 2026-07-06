import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHotels } from "../services/api";

function Home() {
  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  

  useEffect(() => {
    const fetchHotels = async () => {
      const data = await getHotels();
      setHotels(data.data);
      console.log(data.data[0]);
    };

    fetchHotels();
  }, []);

  return ( 
    <>
    <Navbar />
    <div style={{ padding: "20px" }}>
      <h1>Hotel Booking App</h1>

      <h2>Available Hotels</h2> 
      <input
  type="text"
  placeholder="Search hotels..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  }}
/>
<select
  value={rating}
  onChange={(e) => setRating(e.target.value)}
  style={{
    padding: "10px",
    marginBottom: "20px",
    marginLeft: "10px",
    borderRadius: "8px",
  }}
>
  <option value="">All Ratings</option>
  <option value="4">4★ & Above</option>
  <option value="3">3★ & Above</option>
  <option value="2">2★ & Above</option>
</select>

  <select
  value={maxPrice}
  onChange={(e) => setMaxPrice(e.target.value)}
  style={{
    padding: "10px",
    marginBottom: "20px",
    marginLeft: "10px",
    borderRadius: "8px",
  }}
>
  <option value="">All Prices</option>
  <option value="2000">Under ₹2000</option>
  <option value="5000">Under ₹5000</option>
  <option value="10000">Under ₹10000</option>
</select>

      {hotels.length === 0 ? (
        <p>Loading...</p>
      ) : (
 hotels
  .filter((hotel) => {
  const matchesSearch = hotel.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesRating =
    rating === "" || Number(hotel.rating) >= Number(rating);

  const matchesPrice =
    maxPrice === "" || Number(hotel.price) <= Number(maxPrice);

  return matchesSearch && matchesRating && matchesPrice;
})
  .map((hotel) => (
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

    <Link to={`/hotel/${hotel.id}`}>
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
</Link>
  </div>
</div>
        ))
      )}
    </div>
    <Footer />
    </>  
  );
}

export default Home;