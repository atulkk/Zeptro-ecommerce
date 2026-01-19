// Home Page Loading Screen Component
const HomeLoadingScreen = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Loading Banner/Carousel */}
      <div className="w-full h-96 md:h-screen bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse"></div>

      {/* Loading Categories Section */}
      <div className="container-custom py-12 md:py-16 flex-col">
        <div className="mb-8">
          <div className="h-8 bg-gray-300 rounded-lg w-48 mb-6 animate-pulse"></div>
          <div className="flex flex-wrap gap-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-10 bg-gray-300 rounded-full w-24 animate-pulse"
              ></div>
            ))}
          </div>
        </div>

        {/* Loading Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-md p-4 animate-pulse"
            >
              {/* Image Skeleton */}
              <div className="h-48 md:h-56 bg-gray-300 rounded-md mb-4"></div>

              {/* Title Skeleton */}
              <div className="h-4 bg-gray-300 rounded mb-3 w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded mb-4 w-full"></div>

              {/* Description Skeleton */}
              <div className="h-3 bg-gray-200 rounded mb-3 w-full"></div>
              <div className="h-3 bg-gray-200 rounded mb-4 w-2/3"></div>

              {/* Rating Skeleton */}
              <div className="flex gap-2 mb-4">
                <div className="h-4 bg-gray-300 rounded w-12"></div>
                <div className="h-4 bg-gray-300 rounded w-16"></div>
              </div>

              {/* Price & Button Skeleton */}
              <div className="flex justify-between items-center">
                <div className="h-6 bg-gray-300 rounded w-20"></div>
                <div className="h-8 bg-gray-300 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Loading Featured Section */}
      <div className="bg-white py-12 md:py-16">
        <div className="container-custom flex-col">
          <div className="h-8 bg-gray-300 rounded-lg w-56 mb-12 animate-pulse mx-auto"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-gray-100 rounded-lg p-6 animate-pulse"
              >
                <div className="h-12 bg-gray-300 rounded-full w-12 mx-auto mb-4"></div>
                <div className="h-4 bg-gray-300 rounded mb-3 w-full"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Loading Testimonials Section */}
      <div className="py-12 md:py-16 bg-gray-50">
        <div className="container-custom flex-col">
          <div className="h-8 bg-gray-300 rounded-lg w-64 mb-12 animate-pulse mx-auto"></div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-8 animate-pulse">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="h-5 bg-gray-300 rounded w-5"
                  ></div>
                ))}
              </div>
              <div className="h-6 bg-gray-300 rounded mb-4 w-full"></div>
              <div className="h-6 bg-gray-300 rounded mb-8 w-5/6"></div>
              <div className="flex gap-4 items-center">
                <div className="h-16 bg-gray-300 rounded-full w-16"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-300 rounded mb-2 w-32"></div>
                  <div className="h-3 bg-gray-200 rounded w-24"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Newsletter Section */}
      <div className="bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse py-12 md:py-16">
        <div className="container-custom flex-col text-center">
          <div className="h-8 bg-gray-400 rounded-lg w-72 mx-auto mb-4 animate-pulse"></div>
          <div className="h-4 bg-gray-400 rounded-lg w-96 mx-auto mb-8 animate-pulse"></div>
          <div className="flex gap-2 max-w-2xl mx-auto">
            <div className="h-12 bg-gray-400 rounded-lg flex-1 animate-pulse"></div>
            <div className="h-12 bg-gray-400 rounded-lg w-32 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeLoadingScreen;
