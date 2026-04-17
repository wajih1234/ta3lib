import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Reservation from "./pages/Reservation";
import Register from "./pages/Register";
import Admindash from "./pages/Admindash";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/rdv" element={<Reservation />} />
      <Route path="/admindash" element={<Admindash />} />

    </Routes>
  );
}

export default App;