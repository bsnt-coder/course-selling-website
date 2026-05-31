import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import CartItem from "../components/cart/CartItem.jsx";
import CartSummary from "../components/cart/CartSummary.jsx";
import { useCart } from "../hooks/useCart.js";

export default function Cart() {
  const { items } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gray-100 text-gray-400">
          <FiShoppingCart className="text-2xl" />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="mt-2 text-sm text-gray-600">Browse our catalog and add courses to get started.</p>
        <Link
          to="/courses"
          className="mt-6 inline-block rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Browse Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Shopping Cart</h1>
      <p className="mt-1 text-sm text-gray-600">{items.length} item{items.length !== 1 ? "s" : ""} in your cart</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {items.map((c) => (
            <CartItem key={c.id} course={c} />
          ))}
        </div>

        <CartSummary>
          <Link
            to="/checkout"
            className="mt-5 block rounded-lg bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-brand-700"
          >
            Proceed to Checkout
          </Link>
          <Link
            to="/courses"
            className="mt-2 block rounded-lg border border-gray-200 bg-white px-4 py-3 text-center text-sm font-semibold text-gray-800 hover:bg-gray-50"
          >
            Continue Shopping
          </Link>
        </CartSummary>
      </div>
    </div>
  );
}
