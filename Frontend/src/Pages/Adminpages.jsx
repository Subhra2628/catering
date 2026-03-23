

import React, { useEffect, useState } from "react";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;
    fetchData();
  }, [token]);

  const fetchData = async () => {
    try {
      const bookingRes = await fetch("https://catering-service-1.onrender.com/api/admin/manage/bookings", {
        headers: { 
            "Content-Type": "application/json",Authorization: `Bearer ${token}` },
      });
      if (!bookingRes.ok) throw new Error("Failed to fetch bookings");
      const bookingData = await bookingRes.json();
      setBookings(bookingData);

      const ratingRes = await fetch("https://catering-service-1.onrender.com/api/admin/manage/ratings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!ratingRes.ok) throw new Error("Failed to fetch ratings");
      const ratingData = await ratingRes.json();
      setRating(ratingData);

      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      const res = await fetch(`https://catering-service-1.onrender.com/api/admin/manage/${type}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Delete failed");

      if (type === "bookings") {
        setBookings(bookings.filter((b) => b.id !== id));
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete. Please try again.");
    }
  };
const handleLogout = () => {
  localStorage.removeItem("token");
  window.location.href = "/admin-login"; 
};
  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Bookings</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Date</th>
                <th className="p-3">Guests</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center p-3">
                    No bookings found
                  </td>
                </tr>
              )}
              {bookings.map((b) => (
                <tr key={b.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3">{b.id}</td>
                  <td className="p-3">{b.customer_name}</td>
                  <td className="p-3">{b.user_email}</td>
                  <td className="p-3">{b.contact}</td>
                  <td className="p-3">{b.event_date}</td>
                  <td className="p-3">{b.guests}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleDelete("bookings", b.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Ratings</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="p-3">Rating (1-10)</th>
                <th className="p-3">Comment</th>
              </tr>
            </thead>
            <tbody>
              {rating.length === 0 && (
                <tr>
                  <td colSpan="2" className="text-center p-3">
                    No ratings found
                  </td>
                </tr>
              )}
              {rating.map((r) => (
                <tr key={r.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-bold text-blue-600">{r.rating}/10</td>
                  <td className="p-3">{r.comments}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
   <div className="flex justify-center mt-6">
  <button
    onClick={handleLogout}
    className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-400"
  >
    Logout
  </button>
</div>
    </div>
  );
};

export default AdminDashboard;