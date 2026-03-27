import React, { useEffect, useState } from "react";

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) fetchData();
  }, [token]);

  const fetchData = async () => {
    try {
      // Fetch Bookings
      const bookingRes = await fetch(
        "https://cateringbackend-9xc9.onrender.com/api/admin/manage/bookings",
        { headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` } }
      );
      if (!bookingRes.ok) throw new Error("Failed to fetch bookings");
      const bookingData = await bookingRes.json();
      setBookings(bookingData);

      // Fetch Ratings
      const ratingRes = await fetch(
        "https://cateringbackend-9xc9.onrender.com/api/admin/manage/ratings",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!ratingRes.ok) throw new Error("Failed to fetch ratings");
      const ratingData = await ratingRes.json();
      setRatings(ratingData);

      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("Failed to fetch data. Please check your connection or login again.");
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("Are you sure you want to delete this?")) return;

    try {
      const res = await fetch(
        `https://cateringbackend-9xc9.onrender.com/api/admin/manage/${type}/${id}`,
        { method: "DELETE", headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) throw new Error("Delete failed");

      if (type === "bookings") setBookings(bookings.filter((b) => b.id !== id));
      if (type === "ratings") setRatings(ratings.filter((r) => r.id !== id));
    } catch (error) {
      console.error(error);
      alert("Failed to delete. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin-login";
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition"
        >
          Logout
        </button>
      </header>

      {/* Bookings Section */}
      <section className="bg-white rounded-xl shadow-md p-6 mb-8">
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
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center p-3">
                    No bookings found
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Ratings Section */}
      <section className="bg-white rounded-xl shadow-md p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Ratings</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="p-3">Rating (1-10)</th>
                <th className="p-3">Comment</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {ratings.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center p-3">
                    No ratings found
                  </td>
                </tr>
              ) : (
                ratings.map((r) => (
                  <tr key={r.id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-bold text-blue-600">{r.rating}/10</td>
                    <td className="p-3">{r.comments}</td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleDelete("ratings", r.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;