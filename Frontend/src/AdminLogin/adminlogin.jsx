// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const AdminLogin = () => {
//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");
//    const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//   e.preventDefault();
// setLoading(true);
//   try {
//     const res = await fetch("https://catering-service-1.onrender.com/api/admin/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({name,
//     password}),
//     });
// const data = res.status !== 204 ? await res.json() : {};
//     // const data = await res.json();

//     if (res.ok) {
//       // ✅ store token
//       localStorage.setItem("token", data.token);

//       navigate("/admin-dashboard");
//     } else {
//       alert(data.message);
//     }
//   } catch (err) {
//     console.error(err);
//     alert("Server error");
//   }
//   finally {
//       setLoading(false); 
//   }
// };

//   return (
//     <div
//       className="flex justify-center items-center h-screen bg-cover bg-center"
//       style={{ backgroundImage: "url('adminlogg.jpg')" }}
//     >
//       <form
//         onSubmit={handleLogin}
//         className="bg-white p-6 rounded shadow-md w-80"
//       >
//         <h2 className="text-xl font-bold mb-4 text-center">Admin Login</h2>

//         <input
//           type="text"
//           placeholder="Name"
//           className="w-full mb-3 p-2 border rounded"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full mb-3 p-2 border rounded"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//        <button
//   type="submit"
//   className="w-full bg-gray-800 text-white py-2 rounded"
//   disabled={loading}
// >
//   {loading ? "Logging in..." : "Login"}
// </button>
//       </form>
//     </div>
//   );
// };

// export default AdminLogin;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(
       "https://cateringbackend-9xc9.onrender.com/api/admin/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, password }),
        }
      );
      const data = res.status !== 204 ? await res.json() : {};

      if (res.ok) {
        // ✅ store token
        localStorage.setItem("token", data.token);
        navigate("/admin-dashboard");
      } else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex justify-center items-center h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('adminlogg.jpg')" }}
    >
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow-md w-80"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Admin Login</h2>

        <input
          type="text"
          placeholder="Name"
          className="w-full mb-3 p-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-gray-800 text-white py-2 rounded"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;