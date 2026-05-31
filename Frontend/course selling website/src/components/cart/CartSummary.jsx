import { useCart } from "../../hooks/useCart.js";
import { formatPrice } from "../../utils/formatters.js";

export default function CartSummary({ children }) {
  const { total, originalTotal, count } = useCart();
  const savings = originalTotal - total;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <h3 className="text-base font-semibold text-gray-900">Order summary</h3>

      <div className="mt-4 space-y-2 text-sm">
        <Row label={`Subtotal (${count} item${count !== 1 ? "s" : ""})`} value={formatPrice(originalTotal)} />
        {savings > 0 && (
          <Row label="Discount" value={`− ${formatPrice(savings)}`} highlight="text-green-600" />
        )}
        <Row label="Tax" value="₹0" muted />
      </div>

      <div className="mt-4 flex items-baseline justify-between border-t border-gray-200 pt-4">
        <span className="text-sm font-medium text-gray-700">Total</span>
        <span className="text-xl font-bold text-gray-900">{formatPrice(total)}</span>
      </div>

      {children}
    </div>
  );
}

function Row({ label, value, muted, highlight }) {
  return (
    <div className="flex justify-between">
      <span className={muted ? "text-gray-500" : "text-gray-700"}>{label}</span>
      <span className={`font-medium ${highlight || "text-gray-900"}`}>{value}</span>
    </div>
  );
}
