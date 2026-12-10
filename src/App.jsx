import { useState } from "react";
import { Routes, Route, Navigate } from "react-router";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Dashboard from "./Components/Dashboard";
import Quiz from "./Components/Quiz";

const App = () => {
  const [user, setUser] = useState(localStorage.getItem("user") || "");

  function handleLogin(name) {
    setUser(name);
    localStorage.setItem("user", name);
  }

  function handleLogout() {
    setUser("");
    localStorage.removeItem("user");
  }

  return (
    <div>
      <Navbar userName={user} onLogout={handleLogout} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/dashboard"
            element={user === "" ? <Navigate to="/login" /> : <Dashboard userName={user} />}
          />
          <Route path="/quiz/:category" element={<Quiz />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
