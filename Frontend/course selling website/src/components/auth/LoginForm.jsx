import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";
import { useAuth } from "../../hooks/useAuth.js";

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      navigate(redirectTo, { replace: true });
    } catch {
      // toast handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field
        icon={<FiMail />}
        type="email"
        placeholder="you@example.com"
        value={form.email}
        onChange={(v) => setForm({ ...form, email: v })}
        label="Email"
      />
      <Field
        icon={<FiLock />}
        type="password"
        placeholder="••••••••"
        value={form.password}
        onChange={(v) => setForm({ ...form, password: v })}
        label="Password"
      />

      <div className="flex items-center justify-between text-xs">
        <label className="flex items-center gap-2 text-gray-600">
          <input type="checkbox" className="accent-brand-600" /> Remember me
        </label>
        <a href="#" className="font-medium text-brand-600 hover:underline">Forgot password?</a>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>

      <p className="text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <Link to="/signup" className="font-semibold text-brand-600 hover:underline">
          Sign up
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
