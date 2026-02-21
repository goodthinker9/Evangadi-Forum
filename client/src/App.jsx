import { Route, Routes, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { useEffect,useState,createContext } from "react";
import axios from "./axiosConfig";

export const AppState=createContext();

function App() {

  const [user,setUser]=useState({})
  const token = localStorage.getItem("token"); // ✅ fixed
  const navigate = useNavigate();

  async function checkUser() {
    try {
     const {data}= await axios.get("/users/check", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUser(data)
    } catch (error) {
      console.log(error.response);
      navigate("/login");
    }
  }

  useEffect(() => {
    checkUser();
  }, []);

  return (
    <div className="app">
      <AppState.Provider value={{user,setUser}}>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      </AppState.Provider>

    </div>
  );
}

export default App;