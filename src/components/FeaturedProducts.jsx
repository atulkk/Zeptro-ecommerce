import { useContext } from "react";
import { DataContext } from "../context/DataContext";
import { Link } from "react-router-dom";

const FeaturedProducts = () => {
  const { data } = useContext(DataContext);
  
  // Get top 4 highest rated products as featured
  const featuredProducts = data
    .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    .slice(0, 4);

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container-custom flex-col">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Featured Products
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Check out our bestselling products that customers love
          </p>
          <div className="flex justify-center gap-2 mt-4">
            <div className="w-12 h-1 bg-red-500 rounded"></div>
            <div className="w-12 h-1 bg-red-500 rounded"></div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {/* Product Image */}
              <div className="h-56 bg-white flex items-center justify-center overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-contain p-4 group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  ⭐ {product.rating?.rate || "N/A"}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h4 className="font-semibold text-sm text-gray-900 line-clamp-2 mb-2">
                  {product.title}
                </h4>
                <p className="text-gray-500 text-xs line-clamp-2 mb-3">
                  {product.description}
                </p>

                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-red-600">
                    ${product.price}
                  </span>
                  <Link
                    to={`/product/${encodeURIComponent(product.title)}`}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition text-sm font-semibold"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10">
          <Link
            to="/products"
            className="inline-block bg-red-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-600 transition duration-300"
          >
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
