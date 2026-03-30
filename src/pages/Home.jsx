import { useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Navbar count={count} setCount={setCount} />

      <div className="p-4 grid grid-cols-2 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default Home;
