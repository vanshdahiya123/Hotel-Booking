import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getHotelById } from "../services/api";

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    const fetchHotel = async () => {
      const response = await getHotelById(id);

      console.log("Hotel Details:", response);

      if (response) {
        setHotel(response.data);
      }
    };

    fetchHotel();
  }, [id]);

  if (!hotel) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">⬅ Back to Home</Link>

      <h1>{hotel.name}</h1>

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        style={{
          width: "500px",
          maxWidth: "100%",
          borderRadius: "12px",
        }}
      />

      <h2>⭐ {hotel.rating}</h2>
      <h2>💰 ₹ {hotel.price}</h2>

      <p>{hotel.description}</p>
    </div>
  );
}

export default HotelDetails;