import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiAward, FiArrowRight } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth.js";

export default function Profile() {
  const { user, isTutor, logout, becomeInstructor } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user.name, email: user.email, bio: "" });

  const handleBecomeInstructor = () => {
    becomeInstructor();
    navigate("/instructor");
  };

  const handleSave = (e) => {
    e.preventDefault();
    toast.success("Profile updated");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Profile settings</h1>
      <p className="mt-1 text-sm text-gray-600">Manage your account details.</p>

      <form onSubmit={handleSave} className="mt-6 space-y-6">
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-2xl font-bold text-brand-700">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="text-base font-semibold text-gray-900">{user.name}</div>
              <div className="text-sm text-gray-500">{user.email}</div>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-base font-semibold text-gray-900">Personal info</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          </div>
          <div className="mt-4">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-gray-700">Bio</span>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="Tell us about yourself..."
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
              />
            </label>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-gradient-to-br from-brand-50 to-indigo-50 p-6">
          <div className="flex items-start gap-4">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
              <FiAward />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-900">
                {isTutor ? "Instructor account" : "Teach on CodeCart"}
              </h3>
              <p className="mt-1 text-sm text-gray-700">
                {isTutor
                  ? "You're an instructor. Manage your courses from the instructor dashboard."
                  : "Become an instructor to publish your own courses to thousands of students."}
              </p>
            </div>
            {isTutor ? (
              <Link
                to="/instructor"
                className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Open Dashboard <FiArrowRight />
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleBecomeInstructor}
                className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Become an Instructor <FiArrowRight />
              </button>
            )}
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Save changes
          </button>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            Sign out
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, onChange, ...rest }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-gray-700">{label}</span>
      <input
        {...rest}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
      />
    </label>
  );
}
