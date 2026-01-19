import { useContext, useEffect, useState } from "react";
import { DataContext } from "../context/DataContext";
import Carousel from "../components/carsoual";
import ProductGrid from "../components/ProductGrid";
import NewsLetter from "../components/NewsLetter";
import FeaturedProducts from "../components/FeaturedProducts";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import HomeLoadingScreen from "../components/HomeLoadingScreen";

const Home = () => {
  const {
    data,
    categories,
    loading,
    fetchAllProducts,
    fetchCategories,
    fetchProductsByCategory,
  } = useContext(DataContext);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    const loadInitial = async () => {
      await fetchAllProducts();
      await fetchCategories();
      setInitialLoad(false);
    };
    loadInitial();
  }, []);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    fetchProductsByCategory(category);
  };

  const handleShowAll = () => {
    setSelectedCategory(null);
    fetchAllProducts();
  };

  // Show beautiful loading screen on initial load
  if (initialLoad && loading) {
    return <HomeLoadingScreen />;
  }

  return (
    <div className="w-full">
      {/* Banner Carousel */}
      {data.length > 0 ? (
        <Carousel products={data} />
      ) : (
        <p>No products found</p>
      )}

      {/* Categories Section */}
      <div className="bg-gray-50 py-8">
        <div className="container-custom flex-col">
          {/* Category Buttons */}
          <div className="flex flex-wrap gap-3 md:gap-4">
            {/* Show All Button */}
            <button
              onClick={handleShowAll}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedCategory === null
                  ? "bg-red-500 text-white shadow-lg"
                  : "bg-white text-gray-700 border-2 border-gray-300 hover:border-red-500"
              }`}
            >
              All Products
            </button>

            {/* Category Buttons */}
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold transition-all duration-300 capitalize ${
                  selectedCategory === category
                    ? "bg-red-500 text-white shadow-lg"
                    : "bg-white text-gray-700 border-2 border-gray-300 hover:border-red-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container-custom py-10 flex-col">
        <ProductGrid products={data} loading={loading} />
      </div>

      {/* Featured Products Section */}
      <FeaturedProducts />

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Newsletter Section */}
      <NewsLetter />
    </div>
  );
};

export default Home;
