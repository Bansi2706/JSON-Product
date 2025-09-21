import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900">
      <div className="bg-white shadow-2xl rounded-2xl px-12 py-16 flex flex-col items-center gap-8 max-w-xl w-full mx-4">
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-gray-800 text-center">
          🛒 Product Management
        </h1>
        <p className="text-gray-600 text-lg text-center">
          Manage your products easily — add new ones or explore the list.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-6 w-full">
          <Link
            to={"/add"}
            className="flex-1 bg-indigo-600 px-8 py-4 text-white text-xl font-bold rounded-xl shadow-md hover:bg-indigo-500 hover:scale-105 transition-transform flex items-center justify-center gap-3"
          >
            <i className="fa-solid fa-plus text-2xl"></i> Add Product
          </Link>

          <Link
            to={"/products"}
            className="flex-1 bg-green-600 px-8 py-4 text-white text-xl font-bold rounded-xl shadow-md hover:bg-green-500 hover:scale-105 transition-transform flex items-center justify-center gap-3"
          >
            <i className="fa-solid fa-cart-shopping text-2xl"></i> Show Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
