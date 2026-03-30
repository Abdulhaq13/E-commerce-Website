import { Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
import tshirt from "./assets/tshirt.jpg";
import hero from "./assets/hero.jpg";
import shoes from "./assets/shoes.jpg";
import { useState } from "react";

const products = [
  { id: 1, name: "T-Shirt", price: 499, image: tshirt },
  { id: 2, name: "Shoes", price: 599, image: shoes },
];
export default function App() {
  const [cart, setCart] = useState([]);
  function addToCart(product) {
    setCart([...cart, product]);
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
              <Product addToCart={addToCart} />
            </main>
          }
        />
        <Route
          path="/cart"
          element={
            <div className="flex-grow">
              <Cart cart={cart} />
            </div>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}
const brandName = "LuxCart";
function NavBar({ cart }) {
  return (
    <nav>
      <div className="flex justify-between p-4 text-xl bg-black text-white rounded">
        <span>{brandName}</span>
        <div>
          <ul className="flex gap-6">
            <li className="hover:underline cursor-pointer">Shop</li>
            <Link to="/cart" className="hover:underline cursor-pointer">
              Cart - {cart.length}
            </Link>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Product({ addToCart }) {
  return (
    <div className="flex">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} addToCart={addToCart} />
      ))}
    </div>
  );
}
function ProductCard({ product, addToCart }) {
  return (
    <div className="flex flex-col justify-center align-center m-8 pb-6 p-2 border-2 border-black rounded-lg">
      <img className="w-60 h-60 " src={product.image} alt="tshirt" />
      <div className="text-xl ml-4 mb-8 mt-4 ">₹{product.price}</div>
      <button
        className="ml-16 bg-gray-500 text-white p-2 text-lg rounded-xl cursor-pointer hover:translate-y-1 transition duration-200"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

function Header() {
  return (
    <div
      className="h-[50vh]  sm:h-[60vh]  md:h-[80vh] lg:h-[100vh] xl:h-[120vh] w-full bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="w-[40vw] h-[20vh] mb-50 sm:mb-80 md:mb-80 lg:mb-80 xl:mb-100 p-5 rounded-lg text-center ml-3 sm:ml-5 mt-8 sm:mt-12 lg:ml-15 xl:ml-25">
        <h1 className="p-2 ml-2 sm:ml-5 text-white text-lg sm:text-3xl md:text-4xl lg:text-5xl font-bold rounded-lg ">
          LUXCART
        </h1>
        <h2 className=" bg-black/50 p-4  sm:ml-5 text-white text-sm sm:text-2xl md:text-3xl lg:text-4xl font-bold rounded-lg ">
          Upgrade Your Style
        </h2>
        <p className="text-white mt-2 text-xs sm:text-sm md:text-base lg:text-lg">
          Discover premium fashion at LuxCart
        </p>
      </div>
    </div>
  );
}
function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="flex justify-between border-b py-3">
            <img src={item.image} className="w-16 h-16" />
            <span>{item.name}</span>
            <span>₹{item.price}</span>
          </div>
        ))
      )}
      <h2 className="text-xl font-bold mt-4">Total: ₹{total}</h2>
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
