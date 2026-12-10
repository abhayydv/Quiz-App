import { Link, useNavigate } from "react-router";
import logo from "../assets/logo.svg";

const Navbar = ({ userName, onLogout }) => {
  const navigate = useNavigate();

  function handleLogout() {
    onLogout();
    navigate("/");
  }

  return (
    <nav className="flex items-center justify-between bg-[linear-gradient(to_right,rgb(24,24,36),rgb(55,48,163))] px-8 py-4">
      <Link to="/">
        <img src={logo} alt="QuizHub logo" className="h-11 w-auto" />
      </Link>

      {userName === "" ? (
        <div className="flex gap-3">
          <Link
            to="/login"
            className="cursor-pointer rounded-lg px-5 py-2 font-bold text-white"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="cursor-pointer rounded-lg bg-[rgb(99,102,241)] px-5 py-2 font-bold text-white"
          >
            Signup
          </Link>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <p className="font-bold text-white">Hi, {userName}</p>
          <button
            onClick={handleLogout}
            className="cursor-pointer rounded-lg bg-[rgb(99,102,241)] px-5 py-2 font-bold text-white"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;