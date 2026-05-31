import { useState } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import toast from "react-hot-toast";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thanks! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">Get in touch</h1>
        <p className="mt-3 text-base text-gray-600">Questions, feedback, partnerships — we'd love to hear from you.</p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-[1fr_320px]">
        <form onSubmit={handleSubmit} className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          </div>
          <label className="mt-4 block">
            <span className="mb-1 block text-xs font-medium text-gray-700">Message</span>
            <textarea
              rows={5}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
              placeholder="How can we help?"
            />
          </label>
          <button
            type="submit"
            className="mt-5 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Send Message
          </button>
        </form>

        <aside className="space-y-4">
          <InfoCard icon={<FiMail />} title="Email" value="support@codecart.io" />
          <InfoCard icon={<FiPhone />} title="Phone" value="+91 80 1234 5678" />
          <InfoCard icon={<FiMapPin />} title="Office" value="Bengaluru, India" />
        </aside>
      </div>
    </div>
  );
}

function Field({ label, onChange, ...rest }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-gray-700">{label}</span>
      <input
        {...rest}
        required
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
      />
    </label>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-700">
        {icon}
      </div>
      <div>
        <div className="text-xs font-medium text-gray-500">{title}</div>
        <div className="text-sm font-semibold text-gray-900">{value}</div>
      </div>
    </div>
  );
}
