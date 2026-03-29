import React, { useState } from "react";

const BASE_URL = "http://localhost:3000";

const Book = () => {
  const [selectedEvent, setSelectedEvent] = useState("");
  const [guests, setGuests] = useState(1);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [emailOtp, setEmailOtp] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSendOtp = async () => {
    if (!email || !phone) return alert("Enter email & phone first");
    try {
      const res = await fetch(`${BASE_URL}/api/otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpSent(true);
        alert("OTP sent!");
      } else alert(data.message || "Failed to send OTP");
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!otpSent) return alert("Send OTP first");
    if (!emailOtp) return alert("Enter OTP");
    if (!selectedEvent || !guests || !date || !name || !email || !phone)
      return alert("Fill all required fields");

    try {
      const res = await fetch(`${BASE_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_id: selectedEvent,
          customer_name: name,
          contact: phone,
          event_date: date,
          guests,
          SetNotes: notes,
          emailOtp,
          email,
          phone,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        alert("Booking confirmed!");
        // Reset form
        setSelectedEvent("");
        setGuests(1);
        setDate("");
        setName("");
        setEmail("");
        setPhone("");
        setNotes("");
        setOtpSent(false);
        setEmailOtp("");
      } else alert(data.message || "Booking failed");
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-2"
      style={{ backgroundImage: "url('Bookk.jpg')" }}
    >
      <form
        onSubmit={handleBooking}
        className="
          w-full max-w-md p-6
          bg-white/20 backdrop-blur-md
          rounded-xl shadow-md
          space-y-4
          border border-white/20
        "
      >
        <h2 className="text-2xl font-bold text-center text-yellow-400">
          Book Your Event
        </h2>

        <select
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(e.target.value)}
          required
          className="w-full p-2 border rounded focus:ring-1 focus:ring-yellow-400 focus:border-transparent"
        >
          <option value="">Select Event</option>
          <option value="1">Wedding</option>
          <option value="2">Birthday</option>
          <option value="3">Anniversary</option>
          <option value="4">Others</option>
        </select>

        <input
          type="number"
          placeholder="Number of Guests"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          min={1}
          className="w-full p-2 border rounded focus:ring-1 focus:ring-yellow-400 focus:border-transparent"
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 border rounded focus:ring-1 focus:ring-red-400 focus:border-transparent"
          required
        />

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded focus:ring-1 focus:ring-yellow-400 focus:border-transparent"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded focus:ring-1 focus:ring-yellow-400 focus:border-transparent"
          required
        />

        <input
          type="tel"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full p-2 border rounded focus:ring-1 focus:ring-yellow-400 focus:border-transparent"
          required
        />

        <textarea
          placeholder="Additional Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-2 border rounded focus:ring-1 focus:ring-yellow-400 focus:border-transparent resize-none"
        />

        {!otpSent && (
          <button
            type="button"
            onClick={handleSendOtp}
            className="w-full py-2 rounded bg-yellow-400 text-black font-semibold hover:scale-105 transition"
          >
            Send OTP
          </button>
        )}

        {otpSent && (
          <>
            <input
              type="text"
              placeholder="Email OTP"
              value={emailOtp}
              onChange={(e) => setEmailOtp(e.target.value)}
              className="w-full p-2 border rounded focus:ring-1 focus:ring-yellow-400 focus:border-transparent"
              required
            />
            <button
              type="submit"
              className="w-full py-2 rounded bg-green-400 text-black font-semibold hover:scale-105 transition"
            >
              Confirm Booking
            </button>
          </>
        )}

        {success && (
          <p className="text-green-600 text-center font-semibold">
            Booking Successful!
          </p>
        )}
      </form>
    </div>
  );
};

export default Book;