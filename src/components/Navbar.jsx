function Navbar({ count }) {
  return (
    <div className="bg-black text-white p-4 flex justify-between">
      <h1>Ecommerce</h1>
      <p>Cart ({count})</p>
    </div>
  );
}

export default Navbar;
