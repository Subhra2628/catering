import React, { useEffect, useState } from "react";
import safeFetch from "../Utils/safeFetch";
const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  // const token = localStorage.getItem("token");

  // useEffect(() => {
  //   if (token) fetchData();
  //   else {
  //     alert("No admin token found. Please log in.");
  //     window.location.href = "/admin-login";
  //   }
  // }, [token]);
useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("No admin token found. Please log in.");
    window.location.href = "/admin-login";
  } else {
    fetchData();
  }
}, []);
 

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch bookings
      const bookingsData = await safeFetch(
        "http://localhost:3000/api/admin/bookings",
        // { headers: { Authorization: `Bearer ${token}` } }
      );
      setBookings(bookingsData);

      // Fetch ratings
      const ratingsData = await safeFetch(
        "http://localhost:3000/api/admin/ratings",
        // { headers: { Authorization: `Bearer ${token}` } }
      );
      setRatings(ratingsData);
    } catch (error) {
      console.error("Fetch error:", error);
      alert(error.message || "Failed to fetch admin data");
    } finally {
      setLoading(false);
    }
  };




  const handleDelete = async (type, id) => {
    if (!window.confirm(`Are you sure you want to delete this ${type.slice(0, -1)}?`)) return;

    try {
      
      await safeFetch(`http://localhost:3000/api/admin/${type}/${id}`, {
        method: "DELETE",
        // headers: { Authorization: `Bearer ${token}` },
      });

      // Remove from state
      if (type === "bookings") setBookings(prev => prev.filter(b => b.id !== id));
      if (type === "ratings") setRatings(prev => prev.filter(r => r.id !== id));
      
      alert("Deleted successfully!");
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message || "Failed to delete. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin-login";
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="relative mb-6">
    
    <h1 className="text-3xl font-bold text-gray-800 text-center">
      Admin Dashboard
    </h1>

    <button
      onClick={handleLogout}
      className="absolute right-0 top-0 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg shadow-md transition"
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
                bookings.map(b => (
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
                ratings.map(r => (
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