import { useContext, useEffect, useState } from "react";
import { DataContext } from "../context/DataContext";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import Toast from "../components/Toast";
import Pagination from "../components/Pagination";
import { createProductSlug } from "../utils/productSlug";

// Skeleton Loader Component
const SkeletonLoader = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
    {[...Array(8)].map((_, i) => (
      <div key={i} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
        <div className="h-48 md:h-56 bg-gray-200 rounded-md mb-4"></div>
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
        <div className="h-3 bg-gray-200 rounded mb-4"></div>
        <div className="flex justify-between items-center">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="h-8 bg-gray-200 rounded w-16"></div>
        </div>
      </div>
    ))}
  </div>
);

const Products = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const { data, loading, fetchAllProducts } = useContext(DataContext);
  const [toast, setToast] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;
  const totalPages = Math.ceil(data.length / productsPerPage);

  // Get products for current page
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = data.slice(startIndex, endIndex);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const handleAddToCart = (product) => {
    const productExists = cartItems.find((item) => item.id === product.id);

    if (productExists) {
      setToast({
        message: "Already added to cart",
        type: "warning",
      });
    } else {
      dispatch(
        addToCart({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1,
        })
      );
      setToast({
        message: "Added to cart",
        type: "success",
      });
    }
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-500 to-red-600 text-white py-12 md:py-16">
        <div className="container-custom flex-col text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Explore our wide range of quality products at unbeatable prices
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="container-custom py-12 md:py-16 flex-col">
        {/* Show Skeleton Loader while loading */}
        {loading ? (
          <SkeletonLoader />
        ) : data.length > 0 ? (
          <>
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mb-10 animate-fadeIn">
              {currentProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${createProductSlug(product.title)}`}
                  className="block"
                >
                  <div
                    className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-4 transform hover:scale-105 duration-300 h-full"
                  >
                  {/* Product Image */}
                  <div className="h-48 md:h-56 flex items-center justify-center bg-gray-100 rounded-md mb-4 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain p-2 transition-transform duration-300 hover:scale-110"
                    />
                  </div>

                  {/* Product Info */}
                  <h4 className="font-semibold text-sm md:text-base line-clamp-2 mb-2">
                    {product.title}
                  </h4>
                  <p className="text-gray-600 text-xs md:text-sm line-clamp-2 mb-3">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-yellow-500 font-semibold text-sm">
                      {product.rating?.rate || "N/A"} ⭐
                    </span>
                    <span className="text-gray-500 text-xs">
                      ({product.rating?.count || 0})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex justify-between items-center">
                    <h5 className="text-lg md:text-xl font-bold text-red-600">
                      ${product.price}
                    </h5>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleAddToCart(product);
                      }}
                      className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition text-sm font-semibold"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </Link>
              ))}
            </div>

            {/* Pagination Controls */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={goToPage}
            />
          </>
        ) : (
          <p className="text-center text-gray-600 text-lg">No products found</p>
        )}
      </section>
    </div>
  );
};

export default Products;