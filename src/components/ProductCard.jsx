function ProductCard({ product, count, setCount }) {
  return (
    <div className="border p-3 rounded-lg shadow">
      <img src={product.image} alt={product.name} />

      <h2 className="text-lg font-bold">{product.name}</h2>
      <p>₹{product.price}</p>

      <button
        className="bg-blue-500 text-white px-3 py-1 mt-2 rounded cursor-pointer"
        onClick={() => setCount(count + 1)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
