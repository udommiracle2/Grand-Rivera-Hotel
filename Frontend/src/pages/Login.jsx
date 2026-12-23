import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");


  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });


  return (
    <div className="text-(--text) bg-(--bg) min-h-[80vh] flex items-center justify-center px-5 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md border border-(--text) rounded-2xl p-8 flex flex-col gap-5"
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold">Welcome back</h1>
          <p className="mt-1 opacity-80">Log in to manage your bookings</p>
        </div>

        {error && (
          <p className="text-sm text-red-500 text-center">{error}</p>
        )}

        <label className="flex flex-col gap-1">
          <span className="font-medium">Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="bg-transparent border border-(--text) rounded-lg px-4 py-3 outline-none focus:border-[#FF8C2B]"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Password</span>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-transparent border border-(--text) rounded-lg px-4 py-3 pr-16 outline-none focus:border-[#FF8C2B]"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm opacity-80"
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>
        </label>
        
        <button
          type="submit"
          disabled={loading}
          className="bg-(--btn-bg) text-(--btn-text) cursor-pointer font-semibold py-3 rounded-lg hover:opacity-85 transition disabled:opacity-50"
        >
          {loading ? "Please wait..." : "Log in"}
        </button>

        <p className="text-center">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;