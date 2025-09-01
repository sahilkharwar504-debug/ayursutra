import "./App.css";

import Home from "./assets/components/Home";
import Booking from "./assets/components/Booking";
import { Routes, Route } from "react-router-dom";

import Dashboard from "./assets/components/Dashboard";
import Details from "./assets/components/Details";
import Navbar from "./assets/components/Navbar";
import Footer from "./assets/components/Footer";
import PanchakarmaFeatures from "./assets/components/PanchakarmaFeatures";
import Registration from "./assets/components/Registration";
import Admin from "./assets/components/Admin";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Booking" element={<Booking />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Details" element={<Details />} />
        <Route path="/PanchakarmaFeatures" element={<PanchakarmaFeatures />} />
        <Route path="/Register" element={<Registration />} />
        <Route path="/Admin" element={<Admin />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
