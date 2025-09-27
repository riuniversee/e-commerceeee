import { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { products } from "../../utils/data"; // import data produk

export default function ProductDetail() {
  const { id } = useParams(); // di App.js kamu pakai path="product/:id"
  const location = useLocation();

  // Ambil produk dari state (kalau ada)
  let p = location.state;

  // Kalau tidak ada state, cari berdasarkan slug / id
  if (!p) {
    p = products.find((item) => String(item.id) === id); 
  }

  // State untuk rating & review
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [reviews, setReviews] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating || !review.trim()) return;

    const newReview = { id: Date.now(), rating, review };
    setReviews([...reviews, newReview]);
    setRating(0);
    setReview("");
  };

  if (!p) {
    return <div className="p-6">Produk tidak ditemukan.</div>;
  }

  return (
    <div className="p-6 space-y-6 flex gap-6">
      {/* Bagian detail produk */}
      <section className="flex-4 gap-6">
        <div className="border rounded-lg p-4 shadow hover:shadow-lg">
          <img
            src={p.img}
            alt={p.name}
            className="w-full h-64 object-cover rounded-lg mb-4"
          />
          <h1 className="text-2xl font-bold">{p.name}</h1>
          <p className="mt-4 text-gray-600 font-semibold">
            Rp {p.price.toLocaleString("id-ID")}
          </p>
        </div>

        {/* Review list */}
        <div>
          <h2 className="text-xl font-semibold mb-3">User Reviews</h2>
          {reviews.length === 0 ? (
            <p className="text-gray-500">Belum ada review.</p>
          ) : (
            <ul className="space-y-4">
              {reviews.map((r) => (
                <li key={r.id} className="border rounded-lg p-4 bg-gray-50 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(r.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-500">★</span>
                    ))}
                    {[...Array(5 - r.rating)].map((_, i) => (
                      <span key={i} className="text-gray-300">★</span>
                    ))}
                  </div>
                  <p className="text-gray-700">{r.review}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Bagian form review */}
      <section className="border rounded-lg p-4 shadow hover:shadow-lg flex-1">
        <h2 className="text-xl font-semibold mt-6 mb-4">Tulis Review</h2>
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="mb-4">
            <label className="block text-lg font-medium mb-2">Rating:</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-2xl ${star <= rating ? "text-yellow-500" : "text-gray-300"}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-lg font-medium mb-2">Review:</label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="w-full border rounded-lg p-3"
              rows="3"
              placeholder="Tulis pengalaman Anda..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-blue-600"
          >
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}
