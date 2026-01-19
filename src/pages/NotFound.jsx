import { Link } from "react-router-dom";
import { MdHome, MdArrowBack } from "react-icons/md";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Number */}
        <div className="mb-8">
          <h1 className="text-9xl md:text-10xl font-bold text-red-500 mb-4 animate-bounce">
            404
          </h1>
        </div>

        {/* Error Icon */}
        <div className="mb-8">
          <div className="text-8xl mb-4">🔍</div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h2>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-4">
          Oops! It looks like you've wandered into uncharted territory. The page you're looking for doesn't exist.
        </p>

        <p className="text-gray-500 text-base md:text-lg mb-12">
          Don't worry, you can easily get back to shopping!
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Home Button */}
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-red-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-600 transition duration-300 shadow-lg hover:shadow-xl"
          >
            <MdHome className="text-xl" /> Go to Home
          </Link>

          {/* Back Button */}
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 bg-white text-red-500 border-2 border-red-500 px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-50 transition duration-300"
          >
            <MdArrowBack className="text-xl" /> Go Back
          </button>
        </div>

        {/* Helpful Links */}
        <div className="mt-16 pt-12 border-t border-gray-300">
          <p className="text-gray-600 mb-6 font-semibold">Quick Links</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/"
              className="text-red-500 hover:text-red-600 font-semibold transition"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-red-500 hover:text-red-600 font-semibold transition"
            >
              Products
            </Link>
            <Link
              to="/about"
              className="text-red-500 hover:text-red-600 font-semibold transition"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="text-red-500 hover:text-red-600 font-semibold transition"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Decoration */}
        <div className="mt-16 flex justify-center gap-4 text-4xl opacity-50">
          <span>📦</span>
          <span>🛍️</span>
          <span>💳</span>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
