// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// const Home = () => {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const Images = [
//     "Backgroundd.jpg",
//     "Waitereee.jpg",
//     "wait.jpg",
//     "Waiters.jpg",
//     "waiteee.jpg",
//     "waiterr.jpg",
//     "Homepagee.jpg"
//   ];

//   // Fetch events
//   useEffect(() => {
//     fetch("https://catering-service-1.onrender.com/api/events")
//       .then((res) => {
//         if (!res.ok) throw new Error("Failed to fetch");
//         return res.json();
//       })
//       .then((data) => {
//         setEvents(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   // Image Slider
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % Images.length);
//     }, 2500); // 2.5 sec
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="font-sans">

//       {/* Hero Slider */}
//       <div className="relative h-96 overflow-hidden rounded-b-3xl shadow-lg">

//         {/* Slider Wrapper */}
//         <div
//           className="flex transition-transform duration-1000 ease-in-out"
//           style={{ transform: `translateX(-${currentIndex * 100}%)` }}
//         >
//           {Images.map((img, index) => (
//             <img
//               key={index}
//               src={img}
//               className="w-full h-96 object-cover flex-shrink-0"
//               alt="slider"
//             />
//           ))}
//         </div>

//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-center">
//           <div className="px-4">
//             <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 drop-shadow-lg">
//               Abhinandan Caterers
//             </h1>
//             <p className="text-lg md:text-2xl mt-2 text-white font-medium drop-shadow-md">
//               Make your events unforgettable
//             </p>
//             <Link
//               to="/book"
//               className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition transform"
//             >
//               Book Now
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* Events Showcase */}
//       <div className="p-8 bg-gradient-to-r from-yellow-50 to-sky-100">
//         <h2 className="text-3xl font-bold mb-8 text-center text-orange-600">
//           Our Events
//         </h2>

//         {loading && <p className="text-center text-lg text-gray-600">Loading events...</p>}
//         {error && <p className="text-center text-red-500 text-lg">{error}</p>}

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//           {!loading && !error && events.map((event) => (
//             <div
//               key={event.id}
//               className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 hover:scale-105 border-l-4 border-yellow-400"
//             >
//               <h3 className="text-2xl font-bold mb-2 text-yellow-600">
//                 {event.name}
//               </h3>
//               <p className="text-gray-700 text-lg">
//                 Price per head: <span className="font-semibold text-orange-500">₹{event.price_per_head}</span>
//               </p>
//             <span className="inline-block mt-2">
//   <Link
//     to="/book"
//     className="px-3 py-1 text-xs font-semibold text-white bg-gradient-to-r from-orange-400 to-pink-500 rounded-full shadow hover:scale-105 transition transform"
//   >
//     Book Now
//   </Link>
// </span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const Images = [
    "Backgroundd.jpg",
    "Waitereee.jpg",
    "wait.jpg",
    "Waiters.jpg",
    "waiteee.jpg",
    "waiterr.jpg",
    "Homepagee.jpg"
  ];

  // Fetch events
  useEffect(() => {
    fetch("https://cateringbackend-9xc9.onrender.com/api/events")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Image Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Images.length);
    }, 2500); // 2.5 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-sans">

      {/* Hero Slider */}
      <div className="relative h-96 overflow-hidden rounded-b-3xl shadow-lg">

        {/* Slider Wrapper */}
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {Images.map((img, index) => (
            <img
              key={index}
              src={img}
              className="w-full h-96 object-cover flex-shrink-0"
              alt="slider"
            />
          ))}
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-center">
          <div className="px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 drop-shadow-lg">
              Abhinandan Caterers
            </h1>
            <p className="text-lg md:text-2xl mt-2 text-white font-medium drop-shadow-md">
              Make your events unforgettable
            </p>
            <Link
              to="/book"
              className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition transform"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>

      {/* Events Showcase */}
      <div className="p-8 bg-gradient-to-r from-yellow-50 to-sky-100">
        <h2 className="text-3xl font-bold mb-8 text-center text-orange-600">
          Our Events
        </h2>

        {loading && <p className="text-center text-lg text-gray-600">Loading events...</p>}
        {error && <p className="text-center text-red-500 text-lg">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {!loading && !error && events.map((event) => (
            <div
              key={event.id}
              className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 hover:scale-105 border-l-4 border-yellow-400"
            >
              <h3 className="text-2xl font-bold mb-2 text-yellow-600">
                {event.name}
              </h3>
              <p className="text-gray-700 text-lg">
                Price per head: <span className="font-semibold text-orange-500">₹{event.price_per_head}</span>
              </p>
              <span className="inline-block mt-2">
                <Link
                  to="/book"
                  className="px-3 py-1 text-xs font-semibold text-white bg-gradient-to-r from-orange-400 to-pink-500 rounded-full shadow hover:scale-105 transition transform"
                >
                  Book Now
                </Link>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;