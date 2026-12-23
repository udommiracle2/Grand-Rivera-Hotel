import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { passwordRules, passwordError } from "../utils/password";

const inputClass =
  "w-full bg-transparent border border-(--text) rounded-lg px-4 py-3 outline-none focus:border-[#FF8C2B]";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const { register } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("Please fill in all fields.");
      return;
    }
    const problem = passwordError(form.password);
    if (problem) {
      setError(problem);
      return;
    }

    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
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
          <h1 className="text-3xl font-bold">Create account</h1>
          <p className="mt-1 opacity-80">Join Grand Rivera today</p>
        </div>

        {error && (
          <p className="text-sm text-red-500 text-center">{error}</p>
        )}

        <label className="flex flex-col gap-1">
          <span className="font-medium">Full name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full name"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="youremail@example.com"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Password</span>
          <input
            type={show ? "text" : "password"}
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="At least 8 characters"
            className={inputClass}
          />

          {form.password && (
            <ul className="mt-1 flex flex-col gap-1 text-sm">
              {passwordRules.map((rule) => {
                const ok = rule.test(form.password);
                return (
                  <li key={rule.label} className={ok ? "text-green-600" : "opacity-70"}>
                    {ok ? "✓" : "○"} {rule.label}
                  </li>
                );
              })}
            </ul>
          )}

        </label>

        <label className="flex flex-col gap-1">
          <span className="font-medium">Confirm password</span>
          <input
            type={show ? "text" : "password"}
            name="confirm"
            value={form.confirm}
            onChange={handleChange}
            placeholder="Repeat password"
            className={inputClass}
          />
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={show}
            onChange={() => setShow(!show)}
          />
          Show passwords
        </label>

        <button
          type="submit"
          disabled={loading}
          className="bg-(--btn-bg) cursor-pointer text-(--btn-text) font-semibold py-3 rounded-lg hover:opacity-85 transition disabled:opacity-50"
        >
          {loading ? "Please wait..." : "Register"}
        </button>

        <p className="text-center">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;