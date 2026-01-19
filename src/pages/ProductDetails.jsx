import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { DataContext } from "../context/DataContext";
import { addToCart } from "../store/cartSlice";
import Toast from "../components/Toast";
import { IoArrowBack } from "react-icons/io5";
import { findProductBySlug } from "../utils/productSlug";

const ProductDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const { data } = useContext(DataContext);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // Find product from context data using slug
    const foundProduct = findProductBySlug(name, data);
    if (foundProduct) {
      setProduct(foundProduct);
      setLoading(false);
    } else {
      // If not in context, fetch it
      setLoading(false);
    }
  }, [name, data]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-lg font-semibold">Product not found</p>
        <button
          onClick={() => navigate("/")}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <div className="container-custom flex-col md:flex-row gap-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-red-500 hover:text-red-600 mb-6 font-semibold"
        >
          <IoArrowBack /> Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Product Image */}
          <div className="bg-white rounded-lg shadow-md p-8 h-fit flex items-center justify-center">
            <div className="w-full h-96 flex items-center justify-center bg-gray-100 rounded-md">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-contain p-4"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="bg-white rounded-lg shadow-md p-8">
            {/* Category Badge */}
            <div className="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold mb-4 capitalize">
              {product.category}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.title}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b">
              <span className="text-2xl text-yellow-500">⭐</span>
              <span className="text-xl font-semibold">{product.rating?.rate || "N/A"}</span>
              <span className="text-gray-500">({product.rating?.count || 0} reviews)</span>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Description</h2>
              <p className="text-gray-600 leading-relaxed text-base">
                {product.description}
              </p>
            </div>

            {/* Price */}
            <div className="mb-6 pb-6 border-b">
              <h3 className="text-sm font-semibold text-gray-500 mb-2">Price</h3>
              <h2 className="text-4xl font-bold text-red-600">${product.price}</h2>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md font-semibold"
                >
                  −
                </button>
                <span className="text-2xl font-bold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md font-semibold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button 
              onClick={() => {
                const productExists = cartItems.find(
                  (item) => item.id === product.id
                );

                if (productExists) {
                  setToast({
                    message: "Already added to cart",
                    type: "warning",
                  });
                } else {
                  dispatch(addToCart({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    quantity: 1,
                  }));
                  setToast({
                    message: "Added to cart",
                    type: "success",
                  });
                }
              }}
              className="w-full bg-red-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-red-600 transition mb-4"
            >
              Add to Cart (1)
            </button>

            {/* Buy Now Button */}
            <button className="w-full bg-gray-200 text-gray-800 py-4 rounded-lg font-bold text-lg hover:bg-gray-300 transition">
              Buy Now
            </button>

            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">Free Shipping</h4>
                  <p className="text-gray-700">On orders over $50</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">Easy Returns</h4>
                  <p className="text-gray-700">30-day return policy</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">Secure Payment</h4>
                  <p className="text-gray-700">100% secure checkout</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-1">24/7 Support</h4>
                  <p className="text-gray-700">Dedicated customer care</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
