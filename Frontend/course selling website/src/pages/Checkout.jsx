import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiCreditCard, FiLock } from "react-icons/fi";
import toast from "react-hot-toast";
import CartSummary from "../components/cart/CartSummary.jsx";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

export default function Checkout() {
  const navigate = useNavigate();
  const { items, clearCart } = useCart();
  const { user, enrollCourse } = useAuth();
  const [method, setMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Nothing to checkout</h1>
        <p className="mt-2 text-sm text-gray-600">Add some courses to your cart first.</p>
        <Link
          to="/courses"
          className="mt-6 inline-block rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Browse Courses
        </Link>
      </div>
    );
  }

  const handlePay = async (e) => {
    e.preventDefault();
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1200));
    items.forEach((c) => enrollCourse(c.id));
    clearCart();
    toast.success("Payment successful! 🎉");
    setProcessing(false);
    navigate("/my-learning");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Checkout</h1>
      <p className="mt-1 text-sm text-gray-600">Hi {user.name}, complete your purchase below.</p>

      <form onSubmit={handlePay} className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="text-base font-semibold text-gray-900">Billing details</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Full name" defaultValue={user.name} />
              <Field label="Email" type="email" defaultValue={user.email} />
              <Field label="Country" defaultValue="India" />
              <Field label="ZIP / Postal code" defaultValue="560001" />
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="text-base font-semibold text-gray-900">Payment method</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {["card", "upi", "netbanking"].map((m) => (
                <label
                  key={m}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm capitalize ${
                    method === m ? "border-brand-500 bg-brand-50 text-brand-700" : "border-gray-200 text-gray-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="method"
                    checked={method === m}
                    onChange={() => setMethod(m)}
                    className="accent-brand-600"
                  />
                  {m === "card" ? "Card" : m === "upi" ? "UPI" : "Net Banking"}
                </label>
              ))}
            </div>

            {method === "card" && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Field label="Card number" placeholder="4242 4242 4242 4242" icon={<FiCreditCard />} />
                <Field label="Name on card" placeholder="As on card" />
                <Field label="Expiry" placeholder="MM/YY" />
                <Field label="CVV" placeholder="123" type="password" />
              </div>
            )}
            {method === "upi" && (
              <div className="mt-4">
                <Field label="UPI ID" placeholder="yourname@upi" />
              </div>
            )}
            {method === "netbanking" && (
              <p className="mt-4 text-sm text-gray-600">
                You'll be redirected to your bank's portal to complete the payment.
              </p>
            )}
          </section>
        </div>

        <div>
          <CartSummary>
            <button
              type="submit"
              disabled={processing}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              <FiLock /> {processing ? "Processing..." : "Pay Securely"}
            </button>
            <p className="mt-3 text-center text-xs text-gray-500">🔒 256-bit SSL encrypted</p>
          </CartSummary>
        </div>
      </form>
    </div>
  );
}

function Field({ label, icon, ...rest }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-gray-700">{label}</span>
      <span className="relative block">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>}
        <input
          {...rest}
          className={`w-full rounded-lg border border-gray-200 bg-white py-2.5 ${
            icon ? "pl-9" : "pl-3"
          } pr-3 text-sm outline-none focus:border-brand-500`}
        />
      </span>
    </label>
  );
}
