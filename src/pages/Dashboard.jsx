import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getData } from "../utils/storage";

function Dashboard() {
  const [wallet, setWallet] = useState(0);
  const [stats, setStats] = useState({ bookings: 0, spent: 0 });
  const [buses, setBuses] = useState([]);
  const [search, setSearch] = useState("");

  const user = getData("currentUser", null);

useEffect(() => {
  if (!user) return;

  setWallet(user.walletBalance);

  const bookings = getData("bookings", []).filter((b) => b.userId === user.id);
  setStats({
    bookings: bookings.length,
    spent: bookings.reduce((sum, b) => sum + b.amount, 0),
  });

  setBuses([
    { busId: "BUS101", name: "Express Travels", from: "Delhi", to: "Lucknow", fare: 500 },
    { busId: "BUS102", name: "GreenLine", from: "Mumbai", to: "Pune", fare: 300 },
    { busId: "BUS103", name: "RedBus", from: "Chennai", to: "Bangalore", fare: 400 },
        { busId: "BUS104", name: "BlueBus", from: "Indore", to: "Bhopal", fare: 100 },

  ]);
},[]);
  const filteredBuses = buses.filter(
    (b) =>
      b.from.toLowerCase().includes(search.toLowerCase()) ||
      b.to.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-400">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="bg-gray-100 p-4 rounded-lg mb-6">
        <p> Wallet Balance: <strong>₹{wallet}</strong></p>
        <p> Total Bookings: {stats.bookings}</p>
        <p>Total Spent: ₹{stats.spent}</p>
      </div>

      <input
        type="text"
        placeholder="Search buses (city)..."
        className="border p-2 mb-4 w-full rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-y-3">
        {filteredBuses.map((bus) => (
          <div key={bus.busId} className="border p-4 rounded flex justify-between items-center">
            <div>
              <h3 className="font-bold">{bus.name}</h3>
              <p>{bus.from} → {bus.to}</p>
              <p>Fare: ₹{bus.fare}</p>
            </div>
            <Link
              to={`/book/${bus.busId}`}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Book Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
