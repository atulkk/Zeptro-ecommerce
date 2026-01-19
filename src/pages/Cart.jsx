import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from "../store/cartSlice";
import { Link } from "react-router-dom";
import { MdDeleteOutline } from "react-icons/md";
import { IoArrowBack } from "react-icons/io5";
import { createProductSlug } from "../utils/productSlug";

const Cart = () => {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalPrice } = useSelector((state) => state.cart);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="container-custom flex-col">
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Looks like you haven't added anything yet
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition"
            >
              <IoArrowBack /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container-custom flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">Shopping Cart</h1>
          <Link
            to="/"
            className="flex items-center gap-2 text-red-500 hover:text-red-600 font-semibold"
          >
            <IoArrowBack /> Back Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-6">Items in Cart</h2>

              {items.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${createProductSlug(item.title)}`}
                  className="flex gap-4 pb-6 mb-6 border-b last:border-b-0 hover:bg-gray-50 -mx-6 px-6 py-4 rounded-lg transition cursor-pointer"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-20 w-20 object-contain"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-red-500 hover:text-red-600">
                      {item.title}
                    </h3>
                    <p className="text-red-600 font-bold text-xl mb-3">
                      ${item.price}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          dispatch(
                            updateQuantity({
                              id: item.id,
                              quantity: item.quantity - 1,
                            })
                          );
                        }}
                        className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-md font-semibold text-sm"
                      >
                        −
                      </button>
                      <span className="text-lg font-semibold w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          dispatch(
                            updateQuantity({
                              id: item.id,
                              quantity: item.quantity + 1,
                            })
                          );
                        }}
                        className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-md font-semibold text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Total & Delete */}
                  <div className="text-right flex flex-col items-end justify-between">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        dispatch(removeFromCart(item.id));
                      }}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <MdDeleteOutline className="w-6 h-6" />
                    </button>
                    <div>
                      <p className="text-gray-600 text-sm">Subtotal</p>
                      <p className="text-xl font-bold text-red-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              {/* Summary Details */}
              <div className="space-y-4 mb-6 pb-6 border-b">
                <div className="flex justify-between">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Tax (10%)</span>
                  <span className="font-semibold">
                    ${(totalPrice * 0.1).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-8 text-2xl font-bold">
                <span>Total:</span>
                <span className="text-red-600">
                  ${(totalPrice * 1.1).toFixed(2)}
                </span>
              </div>

              {/* Checkout Buttons */}
              <button 
                onClick={() => {
                  if (items.length > 0) {
                    window.location.href = "/checkout";
                  }
                }}
                className="w-full bg-red-500 text-white py-3 rounded-lg font-bold text-lg hover:bg-red-600 transition mb-3"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => dispatch(clearCart())}
                className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300 transition mb-4"
              >
                Clear Cart
              </button>

              <Link
                to="/"
                className="block text-center text-red-500 hover:text-red-600 font-semibold"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Cart Summary */}
            <div className="bg-blue-50 rounded-lg p-4 mt-6 border border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-3">
                Cart Summary
              </h3>
              <div className="space-y-2 text-sm text-blue-800">
                <p>
                  <strong>Items:</strong> {totalQuantity}
                </p>
                <p>
                  <strong>Unique Products:</strong> {items.length}
                </p>
                <p className="text-xs text-blue-700 mt-3">
                  Free shipping on all orders. Tax calculated at checkout.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;