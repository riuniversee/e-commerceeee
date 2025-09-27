import { Link } from "react-router-dom";
import { useCart } from "../utils/CartContext";

export default function ProductCard({ p }) {
  const { addToCart } = useCart();

  if (!p) return null;

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg">
      {/* Gambar produk */}
      <img
        src={p.img}
        alt={p.name}
        className="w-full h-40 object-cover rounded-md mb-3"
      />

      <h2 className="font-semibold">{p.name}</h2>
      <p className="text-gray-600">Rp {p.price.toLocaleString("id-ID")}</p>

      <Link
        to={`/product/${p.slug}`}
        state={p}
        className="text-black hover:underline mt-2 block"
      >
        Lihat Detail
      </Link>

      <button
        onClick={() => addToCart(p)}
        className="mt-3 px-4 py-2 bg-black text-white rounded-lg hover:bg-blue-950 flex items-center gap-2"
      >
        Add to Cart
      </button>
    </div>
  );
}
