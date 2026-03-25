

const BASE_URL = "https://catering-service-2.onrender.com"; // your new Render URL

const fetchData = async () => {
  try {
    const bookingRes = await fetch(`${BASE_URL}/api/admin/manage/bookings`, {
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
    });
    if (!bookingRes.ok) throw new Error("Failed to fetch bookings");
    const bookingData = await bookingRes.json();
    setBookings(bookingData);

    const ratingRes = await fetch(`${BASE_URL}/api/admin/manage/ratings`, {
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
    const res = await fetch(`${BASE_URL}/api/admin/manage/${type}/${id}`, {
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