// import { Route, Routes, useNavigate } from "react-router-dom";
// import Home from "./pages/Home";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import { useEffect,useState,createContext } from "react";
// import axios from "./axiosConfig";
// import "./App.css"
// export const AppState=createContext();

// function App() {

//   const [user,setUser]=useState({})
//   const token = localStorage.getItem("token"); // ✅ fixed
//   const navigate = useNavigate();

//   async function checkUser() {
//     try {
//      const {data}= await axios.get("/users/check", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       setUser(data)
//     } catch (error) {
//       console.log(error.response);
//       navigate("/login");
//     }
//   }

//   useEffect(() => {
//     checkUser();
//   }, []);

//   return (
//     <div className="app">
//       <AppState.Provider value={{user,setUser}}>
//        <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//       </Routes>
//       </AppState.Provider>

//     </div>
//   );
// }

// export default App;

// import { Route, Routes, useNavigate } from "react-router-dom";
// import Home from "./pages/Home";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import { useEffect, useState, createContext } from "react";
// import axios from "./axiosConfig";
// import "./App.css";

// export const AppState = createContext();

// function App() {
//   const [user, setUser] = useState({});
//   const [loading, setLoading] = useState(true);
//   const token = localStorage.getItem("token");
//   const navigate = useNavigate();

//   async function checkUser() {
//     if (!token) {
//       setLoading(false);
//       return;
//     }
    
//     try {
//       const { data } = await axios.get("/users/check", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       setUser(data);
//     } catch (error) {
//       console.log(error.response);
//       localStorage.removeItem("token");
//       navigate("/login");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     checkUser();
//   }, []);

//   if (loading) {
//     return (
//       <div className="app" style={{ justifyContent: 'center', alignItems: 'center' }}>
//         <div style={{ textAlign: 'center', color: 'white' }}>
//           <h2>Loading...</h2>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="app">
//       <AppState.Provider value={{ user, setUser }}>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//         </Routes>
//       </AppState.Provider>
//     </div>
//   );
// }

// export default App;

import { Route, Routes, useNavigate, Link } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { useEffect, useState, createContext } from "react";
import axios from "./axiosConfig";
import "./App.css";

export const AppState = createContext();

function App() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  async function checkUser() {
    try {
      const { data } = await axios.get("/users/check", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUser(data);
    } catch (error) {
      console.log(error.response);
      localStorage.removeItem("token");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setUser({});
    navigate("/login");
  }

  useEffect(() => {
    checkUser();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <AppState.Provider value={{ user, setUser }}>
        {/* Navigation Bar */}
        <nav className="navbar">
          <div className="navbar-content">
            <Link to="/" className="navbar-brand">
              💬 Evangadi Forum
            </Link>
            <div className="navbar-nav">
              {user && user.username ? (
                <>
                  <span className="user-greeting">Welcome, {user.username}</span>
                  <button onClick={handleLogout} className="btn btn-secondary" style={{ width: 'auto' }}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="nav-link">Login</Link>
                  <Link to="/register" className="btn btn-primary" style={{ width: 'auto' }}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>&copy; 2024 Evangadi Forum. All rights reserved.</p>
        </footer>
      </AppState.Provider>
    </div>
  );
}

export default App;