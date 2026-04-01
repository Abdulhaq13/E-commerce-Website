import { Routes, Route, Link, useParams } from "react-router-dom";

import hero from "./assets/hero.jpg";

import cargopants from "./assets/Western-Wear/Cargo-Pants.png";
import denimjacket from "./assets/Western-Wear/Denim-Jacket.png";
import flannelshirt from "./assets/Western-Wear/Flannel-Shirt.png";
import westernwear from "./assets/Western-Wear/westernwear.png";
import toptrend from "./assets/Top-Trends/top-trends.png";
import overhoodie from "./assets/Top-Trends/oversize-hoodie.png";
import joggerset from "./assets/Top-Trends/Jogger-Set.png";
import graphictee from "./assets/Top-Trends/Graphic-t.png";
import footwear from "./assets/Foot-Wear/Foot-wear.png";
import loafers from "./assets/Foot-Wear/loafers.png";
import sandals from "./assets/Foot-Wear/sandals.png";
import sneakers from "./assets/Foot-Wear/Sneakers.png";
import accessories from "./assets/Accessories/accessories.png";
import belt from "./assets/Accessories/belt.png";
import cap from "./assets/Accessories/cap.png";
import sunglasses from "./assets/Accessories/SungGlasses.png";

import { useState } from "react";
import { useEffect } from "react";

const brandName = "LuxCart";
const dropCategories = {
  men: ["Shirts", "Jeans", "Shoes", "Jackets", "Pants"],
  women: ["Shirts", "Jeans", "Shoes", "Jackets", "Pants"],
  kids: ["Shirts", "Jeans", "Shoes", "Jackets", "Pants"],
};
const productCategories = [
  {
    id: 1,
    title: "Western Wear",
    image: westernwear,
    products: [
      { id: 101, name: "Denim Jacket", price: 1299, image: denimjacket },
      { id: 102, name: "Flannel Shirt", price: 799, image: flannelshirt },
      { id: 103, name: "Cargo Pants", price: 999, image: cargopants },
    ],
  },
  {
    id: 2,
    title: "Top Trends",
    image: toptrend,
    products: [
      { id: 201, name: "Oversized Hoodie", price: 1099, image: overhoodie },
      { id: 202, name: "Graphic Tee", price: 599, image: graphictee },
      { id: 203, name: "Jogger Set", price: 1199, image: joggerset },
    ],
  },
  {
    id: 3,
    title: "Footwear",
    image: footwear,
    products: [
      { id: 301, name: "Sneakers", price: 1499, image: sneakers },
      { id: 302, name: "Loafers", price: 1199, image: loafers },
      { id: 303, name: "Sandals", price: 699, image: sandals },
    ],
  },
  {
    id: 4,
    title: "Accessories",
    image: accessories,
    products: [
      { id: 401, name: "Cap", price: 399, image: cap },
      { id: 402, name: "Belt", price: 499, image: belt },
      { id: 403, name: "Sunglasses", price: 799, image: sunglasses },
    ],
  },
];
export default function App() {
  const [cart, setCart] = useState(() => {
    // ()=> {} is lazy initializer
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  function addToCart(product) {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }
  function removeFromCart(index) {
    setCart(cart.filter((_, i) => i !== index));
  }
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar cart={cart} />
      <Routes>
        <Route
          path="/"
          element={
            <main className="flex-grow">
              <Header />
              <StyleCategories />
            </main>
          }
        />
        <Route
          path="/cart"
          element={
            <div className="flex-grow">
              <Cart cart={cart} removeFromCart={removeFromCart} />
            </div>
          }
        />
        <Route
          path="/category/:id"
          element={
            <div className="flex-grow">
              <CategoryPage addToCart={addToCart} />
            </div>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}

function NavBar() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <nav>
      <div className="flex justify-between p-2 sm:p-3 md:p-4 lg:p-5 text-2xl bg-black text-white">
        <span className="text-lg md:text-2xl lg:text-4xl">{brandName}</span>
        <div>
          <ul className="flex gap-6">
            <Link to="/" className="text-lg sm:text-xl md:text-2xl">
              Home{" "}
            </Link>
            {Object.keys(dropCategories).map((category) => (
              <li
                key={category}
                onMouseEnter={() => setOpenMenu(category)}
                onMouseLeave={() => setOpenMenu(null)}
                className="hidden md:block relative cursor-pointer capitalize  "
              >
                {category}
                {openMenu === category && (
                  <div className="absolute bg-white text-black -translate-x-6 rounded">
                    {dropCategories[category].map((item) => (
                      <p
                        key={item}
                        className="p-2 hover:underline cursor-pointer"
                      >
                        {item}
                      </p>
                    ))}
                  </div>
                )}
              </li>
            ))}
            <Link
              to="/cart"
              className="text-lg pr-5 sm:text-xl md:text-2xl hover:underline cursor-pointer"
            >
              Cart
            </Link>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function ProductCard({ product, addToCart }) {
  return (
    <div className="flex flex-col m-4 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-200 w-56">
      <img
        className="w-full h-60 object-cover"
        src={product.image}
        alt={product.name}
      />
      <div className="flex flex-col p-4 gap-3">
        <span className="text-base font-semibold text-gray-800">
          {product.name}
        </span>
        <span className="text-lg font-bold text-gray-900">
          ₹{product.price}
        </span>
        <button
          className="bg-black text-white py-2 px-4 rounded-xl text-sm font-medium cursor-pointer hover:bg-gray-800 active:translate-y-1 transition-all duration-200"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div
      className="w-full h-[50vh] sm:h-[60vh] md:h-[80vh] lg:h-[90vh] xl:h-[100vh] bg-cover bg-no-repeat"
      style={{ backgroundImage: `url(${hero})` }}
    ></div>
  );
}

function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center h-25 border-b"
          >
            <img src={item.image} className="w-16 h-16" />
            <span className="">{item.name}</span>
            <span>Quantity: {item.quantity}</span>
            <span>Price: ₹{item.price}</span>
            <button
              className="bg-gray-300 rounded-xl p-2 mb-2 hover:cursor-pointer active:translate-y-2 cursor-pointer transition duration-300"
              onClick={() => removeFromCart(index)}
            >
              Remove
            </button>
          </div>
        ))
      )}
      <h2 className="flex justify-end text-xl font-bold mt-4">
        Total: ₹{total}
      </h2>
    </div>
  );
}

function StyleCategories() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCategories = productCategories.slice(startIndex, startIndex + 2);
  function handleNext() {
    if (startIndex + 2 >= productCategories.length) {
      setStartIndex(0); // go back to start
    } else {
      setStartIndex(startIndex + 1);
    }
  }

  function handlePrev() {
    if (startIndex === 0) {
      setStartIndex(productCategories.length - 2); // jump to last 2
    } else {
      setStartIndex(startIndex - 1);
    }
  }
  return (
    <div className="px-8 py-12">
      <h2 className="flex justify-center text-2xl font-bold mb-6">
        Shop By Style
      </h2>

      {/* Small screens — 2 cards + arrows */}

      <div className="flex lg:hidden items-center justify-center gap-4 ">
        {visibleCategories.map((category) => (
          <Link to={`/category/${category.id}`} key={category.id}>
            <div
              className="w-40 h-60 rounded-xl flex items-end justify-center cursor-pointer bg-cover bg-center overflow-hidden shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300"
              style={{ backgroundImage: `url(${category.image})` }}
            >
              <span className="text-sm font-bold text-white bg-black/50 w-full text-center py-2 rounded-b-xl">
                {category.title}
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="flex flex-row justify-center my-5 gap-3 lg:hidden">
        <button
          onClick={handlePrev}
          className="text-2xl px-3 py-1 bg-black text-white rounded-full "
        >
          ←
        </button>
        <button
          onClick={handleNext}
          className="text-2xl px-3 py-1 bg-black text-white rounded-full"
        >
          →
        </button>
      </div>

      {/* Large screens — all 4 cards */}
      <div className="hidden lg:flex justify-evenly p-8">
        {productCategories.map((category) => (
          <Link to={`/category/${category.id}`} key={category.id}>
            <div
              className="w-60 h-80 rounded-xl flex items-end justify-center cursor-pointer bg-cover bg-center overflow-hidden shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300"
              style={{ backgroundImage: `url(${category.image})` }}
            >
              <span className="text-lg font-bold text-white bg-black/50 w-full text-center py-2 rounded-b-xl">
                {category.title}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function CategoryPage({ addToCart }) {
  const { id } = useParams();
  const category = productCategories.find((c) => c.id === Number(id));
  return (
    <div>
      <h1 className="text-3xl font-bold px-8 pt-8 pb-4 border-b-2 border-black mb-6">
        {category.title}
      </h1>
      <span className="flex flex-row justify-evenly flex-wrap ">
        {category.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </span>
    </div>
  );
}
function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-4 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        {/* Left Side */}
        <p className="text-sm text-center md:text-left">
          © {new Date().getFullYear()} {brandName}. All rights reserved.
        </p>

        {/* Right Side Links */}
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition duration-300">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition duration-300">
            Terms
          </a>
          <a href="#" className="hover:text-white transition duration-300">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
