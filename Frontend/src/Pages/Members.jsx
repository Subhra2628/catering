// import React, { useEffect, useState } from "react";

// const Members = () => {
//   const [members, setMembers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const membersPerPage = 4;

//   const indexOfLast = currentPage * membersPerPage;
//   const indexOfFirst = indexOfLast - membersPerPage;
//   const currentMembers = members.slice(indexOfFirst, indexOfLast);

//   useEffect(() => {
//     fetch("https://catering-service-1.onrender.com/api/members")
//       .then((res) => {
//         if (!res.ok) throw new Error("Failed to fetch members");
//         return res.json();
//       })
//       .then((data) => {
//         setMembers(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <div
//       className="min-h-screen bg-cover bg-center"
//       style={{ backgroundImage: "url('/About.jpg')" }}
//     >
//       {/* Dark Overlay */}
//       <div className="bg-black bg-opacity-60 min-h-screen p-6 flex flex-col items-center">
//         <h1 className="text-3xl font-bold text-center mb-8 text-white">
//           Our Team Members
//         </h1>

//         {/* Loading */}
//         {loading && <p className="text-white">Loading members...</p>}

//         {/* Error */}
//         {error && <p className="text-red-400">{error}</p>}

//         {/* Members Grid */}
//         {!loading && !error && (
//           <div className="w-full flex flex-wrap justify-center gap-8">
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3n lg:grid-cols-4 gap-10 justify-items-center">
//               {currentMembers.map((member) => (
//                 <div
//                   key={member.id}
//                   className="w-44 h-44 flex flex-col items-center justify-center rounded-full bg-white/90 backdrop-blur shadow-lg hover:scale-110 transition-transform duration-300"
//                 >
//                   <img
//                     src={`http://localhost:3000${member.picture}`}
//                     alt={member.name}
//                     className="w-16 h-16 rounded-full object-cover border-2 border-yellow-400 mb-2"
//                   />
//                 <h2 className="text-lg font-bold text-blue-700">{member.name}</h2>
//   <p className="text-sm font-medium text-indigo-600">{member.role}</p>
//   <p className="text-sm text-gray-500">{member.contact}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Pagination */}
//         <div className="flex justify-center mt-6 space-x-2">
//           {Array.from(
//             { length: Math.ceil(members.length / membersPerPage) },
//             (_, i) => (
//               <button
//                 key={i}
//                 onClick={() => setCurrentPage(i + 1)}
//                 className={`px-3 py-1 rounded ${
//                   currentPage === i + 1
//                     ? "bg-yellow-400 text-black"
//                     : "bg-white text-black"
//                 }`}
//               >
//                 {i + 1}
//               </button>
//             )
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Members;

import React, { useEffect, useState } from "react";

const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const membersPerPage = 4;

  const indexOfLast = currentPage * membersPerPage;
  const indexOfFirst = indexOfLast - membersPerPage;
  const currentMembers = members.slice(indexOfFirst, indexOfLast);

  useEffect(() => {
    fetch("https://cateringbackend-9xc9.onrender.com/api/members")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch members");
        return res.json();
      })
      .then((data) => {
        setMembers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/About.jpg')" }}
    >
      <div className="bg-black bg-opacity-60 min-h-screen p-6 flex flex-col items-center">
        <h1 className="text-3xl font-bold text-center mb-8 text-white">
          Our Team Members
        </h1>

        {loading && <p className="text-white">Loading members...</p>}
        {error && <p className="text-red-400">{error}</p>}

        {!loading && !error && (
          <div className="w-full flex flex-wrap justify-center gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 justify-items-center">
              {currentMembers.map((member) => (
                <div
                  key={member.id}
                  className="w-44 h-44 flex flex-col items-center justify-center rounded-full bg-white/90 backdrop-blur shadow-lg hover:scale-110 transition-transform duration-300"
                >
                  <img
                    src={`https://cateringbackend-9xc9.onrender.com${member.picture}`}
                    alt={member.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-yellow-400 mb-2"
                  />
                  <h2 className="text-lg font-bold text-blue-700">{member.name}</h2>
                  <p className="text-sm font-medium text-indigo-600">{member.role}</p>
                  <p className="text-sm text-gray-500">{member.contact}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-center mt-6 space-x-2">
          {Array.from(
            { length: Math.ceil(members.length / membersPerPage) },
            (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === i + 1
                    ? "bg-yellow-400 text-black"
                    : "bg-white text-black"
                }`}
              >
                {i + 1}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Members;