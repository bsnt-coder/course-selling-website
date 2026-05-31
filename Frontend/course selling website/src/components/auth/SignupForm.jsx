import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock } from "react-icons/fi";
import { useAuth } from "../../hooks/useAuth.js";

export default function SignupForm() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(form);
      navigate("/dashboard", { replace: true });
    } catch {
      // handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field
        icon={<FiUser />}
        label="Full Name"
        type="text"
        placeholder="Aarav Sharma"
        value={form.name}
        onChange={(v) => setForm({ ...form, name: v })}
      />
      <Field
        icon={<FiMail />}
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={form.email}
        onChange={(v) => setForm({ ...form, email: v })}
      />
      <Field
        icon={<FiLock />}
        label="Password"
        type="password"
        placeholder="At least 8 characters"
        value={form.password}
        onChange={(v) => setForm({ ...form, password: v })}
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {loading ? "Creating account..." : "Create Account"}
      </button>

      <p className="text-center text-xs text-gray-500">
        By signing up you agree to our{" "}
        <a href="#" className="text-brand-600 hover:underline">Terms</a> and{" "}
        <a href="#" className="text-brand-600 hover:underline">Privacy Policy</a>.
      </p>

      <p className="text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand-600 hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}

function Field({ icon, label, ...inputProps }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-gray-700">{label}</span>
      <span className="relative block">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
        <input
          {...inputProps}
          onChange={(e) => inputProps.onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-500"
          required
        />
      </span>
    </label>
  );
}
