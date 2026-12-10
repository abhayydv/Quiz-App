import { useState } from "react";
import { useNavigate, Link } from "react-router";
import herobg from "../assets/herobg.svg";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (name === "" || email === "" || password === "" || confirmPassword === "") {
      setError("Please fill in all fields");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    navigate("/login");
  }

  return (
    <div
      className="flex min-h-[75vh] items-center justify-center bg-[rgb(24,24,36)] bg-cover bg-center px-5 py-10"
      style={{ backgroundImage: `url(${herobg})` }}
    >
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-[rgb(70,70,120)] bg-[rgb(32,32,54)] p-8 shadow-[0_10px_40px_rgb(10,10,25)]"
      >
        <h1 className="text-center text-3xl font-bold text-white">Create Account</h1>
        <p className="mb-2 text-center text-[rgb(190,190,215)]">Sign up to start your quiz</p>

        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="font-bold text-[rgb(190,190,215)]">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border-2 border-[rgb(70,70,120)] bg-[rgb(24,24,36)] px-4 py-3 text-white placeholder:text-[rgb(120,120,160)] focus:border-[rgb(99,102,241)] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="font-bold text-[rgb(190,190,215)]">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border-2 border-[rgb(70,70,120)] bg-[rgb(24,24,36)] px-4 py-3 text-white placeholder:text-[rgb(120,120,160)] focus:border-[rgb(99,102,241)] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="font-bold text-[rgb(190,190,215)]">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg border-2 border-[rgb(70,70,120)] bg-[rgb(24,24,36)] px-4 py-3 text-white placeholder:text-[rgb(120,120,160)] focus:border-[rgb(99,102,241)] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="confirmPassword" className="font-bold text-[rgb(190,190,215)]">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="rounded-lg border-2 border-[rgb(70,70,120)] bg-[rgb(24,24,36)] px-4 py-3 text-white placeholder:text-[rgb(120,120,160)] focus:border-[rgb(99,102,241)] focus:outline-none"
          />
        </div>

        {error !== "" && (
          <p className="text-sm font-bold text-[rgb(248,113,113)]">{error}</p>
        )}

        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-[rgb(99,102,241)] py-3 text-lg font-bold text-white shadow-[0_8px_20px_rgb(60,60,140)] hover:bg-[rgb(79,70,229)]"
        >
          Create Account
        </button>

        <p className="text-center text-[rgb(190,190,215)]">
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-[rgb(129,140,248)] hover:text-white">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;