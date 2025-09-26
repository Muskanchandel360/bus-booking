import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getData, setData } from "../utils/storage";

function BookingForm() {
  const { busId } = useParams();
  const [bus, setBus] = useState(null);
  const navigate = useNavigate();
  const user = getData("currentUser", null);

  useEffect(() => {
    const buses = [
      { busId: "BUS101", name: "Express Travels", from: "Delhi", to: "Lucknow", fare: 500 },
      { busId: "BUS102", name: "GreenLine", from: "Mumbai", to: "Pune", fare: 300 },
      { busId: "BUS103", name: "RedBus", from: "Chennai", to: "Bangalore", fare: 400 },
    ];
    setBus(buses.find((b) => b.busId === busId));
  }, [busId]);

  const handleBook = () => {
    if (!bus || !user) return;

    if (user.walletBalance < bus.fare) {
      alert("Insufficient balance");
      return;
    }

    user.walletBalance -= bus.fare;
    setData("currentUser", user);

    let users = getData("users", []);
    users = users.map((u) => (u.id === user.id ? user : u));
    setData("users", users);

    const bookings = getData("bookings", []);
    bookings.push({
      id: Date.now(),
      userId: user.id,
      busId: bus.busId,
      busName: bus.name,
      amount: bus.fare,
      status: "Success",
      date: new Date().toISOString(),
    });
    setData("bookings", bookings);

    alert("Booking successful!");
    navigate("/history");
  };

  if (!bus) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 bg-gray-400">
      <h2 className="text-2xl mb-4">Booking Form</h2>
      <p><strong>Bus:</strong> {bus.name}</p>
      <p><strong>Route:</strong> {bus.from} → {bus.to}</p>
      <p><strong>Fare:</strong> ₹{bus.fare}</p>
      <button
        onClick={handleBook}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4 hover:bg-blue-700"
      >
        Confirm Booking
      </button>
    </div>
  );
}

export default BookingForm;
