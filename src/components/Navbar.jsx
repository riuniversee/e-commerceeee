import { Link } from "react-router-dom";
import { useCart } from "../utils/CartContext";

export default function Navbar() {
  // Ambil totalQty dari context
  const { totalQty } = useCart();

  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="font-bold text-xl">
        LARAZON
      </Link>

      {/* Menu Navigasi */}
      <div className="flex gap-6">
        {/* Dashboard → diarahkan ke "/" */}
        <Link to="/" className="hover:text-gray-200">
          Dashboard
        </Link>

        {/* Cart */}
        <Link to="/cart" className="hover:text-gray-200 flex items-center gap-1">
          Keranjang
          {/* Menampilkan totalQty jika ada item di keranjang */}
          {totalQty > 0 && (
            <span className="bg-red-500 text-xs px-2 rounded-full">
              {totalQty}
            </span>
          )}
        </Link>

        {/* Checkout */}
        <Link to="/checkout" className="hover:text-gray-200">
          Checkout
        </Link>
      </div>
    </nav>
  );
}
