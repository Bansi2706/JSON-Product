import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ShowProduct = () => {
  const [product, setProduct] = useState([]);
  const navigate = useNavigate();

  // Fetch products
  const fetchProducts = () => {
    axios.get("http://localhost:7000/products").then((res) => {
      setProduct(res.data);
    });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete Product
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axios
        .delete(`http://localhost:7000/products/${id}`)
        .then(() => {
          alert("🗑️ Product deleted!");
          fetchProducts(); // refresh list
        })
        .catch(() => alert("❌ Error deleting product"));
    }
  };

  // Add to Cart (just demo, you can later store in state/localStorage/db)
  const handleAddToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`✅ ${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 text-white">
      {/* Page Title */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-center py-10">
        🛒 Product List
      </h2>

      {/* Back to Home */}
      <div className="flex justify-center mb-8">
        <Link
          to={"/"}
          className="bg-yellow-500 text-gray-900 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-yellow-400 hover:scale-105 transform transition-all duration-300 flex items-center gap-2"
        >
          <i className="fa-solid fa-house"></i> Back to Home
        </Link>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6 pb-20">
        {product.map((p) => (
          <div
            key={p.id}
            className="bg-white text-gray-900 shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-300"
          >
            {/* Product Image */}
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-56 object-cover mt-8"
            />

            {/* Product Details */}
            <div className="p-8">
              <h3 className="font-bold text-xl truncate">{p.name}</h3>
              <p className="text-sm text-gray-600 mt-1">
                <b>Category: </b> {p.category}
              </p>
              <p className="text-green-600 font-bold mt-3 text-lg">
                ₹{p.price}
              </p>
              <p className="text-gray-700 text-sm mt-3 line-clamp-3">
                <b>Description: </b> {p.description}
              </p>

              {/* Buttons */}
              <div className="mt-5 flex flex-col gap-3">
                {/* Add to Cart */}
                <button
                  onClick={() => handleAddToCart(p)}
                  className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-500 transition duration-300"
                >
                  Add to Cart
                </button>

                {/* Update + Delete */}
                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(`/update/${p.id}`)}
                    className="flex-1 bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-500 transition duration-300"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="flex-1 bg-red-600 text-white font-semibold py-2 rounded-lg hover:bg-red-500 transition duration-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShowProduct;
