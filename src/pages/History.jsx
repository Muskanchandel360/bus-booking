import { useEffect, useState, useMemo } from "react";
import { getData } from "../utils/storage";

function History() {
  const [history, setHistory] = useState([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("all");

  const itemsPerPage = 5;

  const user = useMemo(() => getData("currentUser", null), []);

  useEffect(() => {
    if (!user) return;

    const allBookings = getData("bookings", []);
    setHistory(allBookings.filter((b) => b.userId === user.id));
  }, [user]); 

  const filtered = history.filter(
    (h) => status === "all" || h.status.toLowerCase() === status
  );

  const paginated = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="p-6 bg-gray-400">
      <h2 className="text-2xl mb-4">Booking History</h2>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border p-2 mb-4"
      >
        <option value="all">All</option>
        <option value="success">Success</option>
      </select>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Booking ID</th>
            <th className="p-2 border">Bus</th>
            <th className="p-2 border">Amount</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Date</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((h) => (
            <tr key={h.id}>
              <td className="border p-2">{h.id}</td>
              <td className="border p-2">{h.busName}</td>
              <td className="border p-2">₹{h.amount}</td>
              <td className="border p-2">{h.status}</td>
              <td className="border p-2">
                {new Date(h.date).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4 flex gap-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-gray-300 rounded"
        >
          Prev
        </button>
        <button
          disabled={page * itemsPerPage >= filtered.length}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-gray-300 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default History;
