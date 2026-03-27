// import React, { useState } from "react";

// const Book = () => {
//   const [selectedEvent, setSelectedEvent] = useState("");
//   const [guests, setGuests] = useState(1);
//   const [date, setDate] = useState("");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [notes, setNotes] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [emailOtp, setEmailOtp] = useState("");
 
//   const [success, setSuccess] = useState(false);

//   const handleSendOtp = async () => {
//     if (!email || !phone) {
//       alert("Please enter email and phone first");
//       return;
//     }
//     try {
//       const res = await fetch("https://catering-service-1.onrender.com/api/otp", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, phone }),
//       });
//       const data = await res.json();
//       if (res.ok) {
//         setOtpSent(true);
//         alert("OTP sent to your email and phone!");
//       } else {
//         alert(data.message || "Failed to send OTP");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Server error");
//     }
//   };

//   const handleBooking = async (e) => {
//     if (!otpSent) {
//   alert("Please send OTP first");
//   return;
// }

// if (!emailOtp) {
//   alert("Please enter OTP");
//   return;
// }
//     e.preventDefault();
//       console.log("BOOKING SUBMIT HIT");
//     if (!selectedEvent || !guests || !date || !name || !email || !phone) {
//       alert("Please fill all required fields");
//       return;
//     }
//     try {
//       const res = await fetch("https://catering-service-1.onrender.com/api/bookings", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           event_id: selectedEvent,
//           customer_name: name,
//           contact: phone,
//           event_date: date,
//           guests,
//           SetNotes:notes,
//           emailOtp,
          
//           email,
//           phone,
//         }),
//       });
//       const data = await res.json();
//       if (res.ok) {
//         setSuccess(true);
//         alert("Booking confirmed!");
//         setSelectedEvent("");
//         setGuests(1);
//         setDate("");
//         setName("");
//         setEmail("");
//         setPhone("");
//         setNotes("");
//         setOtpSent(false);
//         setEmailOtp("");
       
//       } else {
//         alert(data.message || "Booking failed");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Server error");
//     }
//   };

//   return (
//     <div
//       className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
//       style={{ backgroundImage: "url('Bookk.jpg')" }}
//     >
//       <form
//         onSubmit={handleBooking}
//         className="
//   w-full max-w-lg p-10
//   bg-gradient-to-r from-sky-400/30 via-sky-200/30 to-sky-400/20
//   backdrop-blur-xl
//   rounded-3xl
//   shadow-xl
//   ring-1 ring-sky-100/40
//   space-y-6
//   border border-sky-100/30
// "
//       >
//         <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gradient bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
//           Book Your Event
//         </h2>

//         <select
//           value={selectedEvent}
//           onChange={(e) => setSelectedEvent(e.target.value)}
//           required
//           className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
//         >
//           <option value="">Select Event</option>
//           <option value="1">Wedding</option>
//           <option value="2">Birthday</option>
//           <option value="3">Anniversary</option>
//           <option value="4">Others</option>
//         </select>

//         <input
//           type="number"
//           placeholder="Number of Guests"
//           value={guests}
//           onChange={(e) => setGuests(Number(e.target.value))}
//           min={1}
//           className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
//           required
//         />

//         <input
//           type="date"
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//           className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-400 focus:border-transparent"
//           required
//         />

//         <input
//           type="text"
//           placeholder="Your Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
//           required
//         />

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
//           required
//         />

//         <input
//           type="tel"
//           placeholder="Phone"
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//           className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
//           required
//         />

//         <textarea
//           placeholder="Additional Notes"
//           value={notes}
//           onChange={(e) => setNotes(e.target.value)}
//           className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none"
//         />

//         {!otpSent && (
//           <button
//             type="button"
//             onClick={handleSendOtp}
//             className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold shadow-lg hover:scale-105 transition transform"
//           >
//             Send OTP
//           </button>
//         )}

//         {otpSent && (
//           <>
//             <input
//               type="text"
//               placeholder="Email OTP"
//               value={emailOtp}
//               onChange={(e) => setEmailOtp(e.target.value)}
//               className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
//               required
//             />
           
//             <button
//               type="submit"
//               className="w-full py-3 rounded-xl bg-gradient-to-r from-green-400 to-teal-500 text-white font-bold shadow-lg hover:scale-105 transition transform"
//             >
//               Confirm Booking
//             </button>
//           </>
//         )}

//         {success && (
//           <p className="text-green-600 text-center mt-2 font-semibold text-lg">
//             Booking Successful!
//           </p>
//         )}
//       </form>
//     </div>
//   );
// };

// export default Book;





const BASE_URL = "https://cateringbackend-9xc9.onrender.com"; // Render backend URL
import React, { useState } from "react";

const Book = () => {
  const BASE_URL = process.env.REACT_APP_API_URL;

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
    if (!email || !phone) {
      alert("Please enter email and phone first");
      return;
    }
    try {
      const res = await fetch(`${BASE_URL}/api/otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpSent(true);
        alert("OTP sent to your email and phone!");
      } else {
        alert(data.message || "Failed to send OTP");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!otpSent) {
      alert("Please send OTP first");
      return;
    }

    if (!emailOtp) {
      alert("Please enter OTP");
      return;
    }

    if (!selectedEvent || !guests || !date || !name || !email || !phone) {
      alert("Please fill all required fields");
      return;
    }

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
        setSelectedEvent("");
        setGuests(1);
        setDate("");
        setName("");
        setEmail("");
        setPhone("");
        setNotes("");
        setOtpSent(false);
        setEmailOtp("");
      } else {
        alert(data.message || "Booking failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
      style={{ backgroundImage: "url('Bookk.jpg')" }}
    >
      <form
        onSubmit={handleBooking}
        className="
          w-full max-w-lg p-10
          bg-gradient-to-r from-sky-400/30 via-sky-200/30 to-sky-400/20
          backdrop-blur-xl
          rounded-3xl
          shadow-xl
          ring-1 ring-sky-100/40
          space-y-6
          border border-sky-100/30
        "
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gradient bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
          Book Your Event
        </h2>

        <select
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(e.target.value)}
          required
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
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
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-400 focus:border-transparent"
          required
        />

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
          required
        />

        <input
          type="tel"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
          required
        />

        <textarea
          placeholder="Additional Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none"
        />

        {!otpSent && (
          <button
            type="button"
            onClick={handleSendOtp}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold shadow-lg hover:scale-105 transition transform"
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
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
              required
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-green-400 to-teal-500 text-white font-bold shadow-lg hover:scale-105 transition transform"
            >
              Confirm Booking
            </button>
          </>
        )}

        {success && (
          <p className="text-green-600 text-center mt-2 font-semibold text-lg">
            Booking Successful!
          </p>
        )}
      </form>
    </div>
  );
};

export default Book;