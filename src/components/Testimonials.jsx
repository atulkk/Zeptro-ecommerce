import { useState } from "react";
import { FaStar } from "react-icons/fa";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Verified Buyer",
      avatar: "SJ",
      rating: 5,
      text: "Amazing products and excellent customer service! I've been shopping at Zaptro for months and never had any issues. Highly recommended!",
    },
    {
      name: "Michael Chen",
      role: "Regular Customer",
      avatar: "MC",
      rating: 5,
      text: "The quality of the products is outstanding. Fast shipping and great packaging. Will definitely order again soon!",
    },
    {
      name: "Emily Rodriguez",
      role: "Verified Buyer",
      avatar: "ER",
      rating: 5,
      text: "Best online shopping experience! The website is easy to navigate and the checkout process is smooth. Love it!",
    },
    {
      name: "David Thompson",
      role: "Premium Member",
      avatar: "DT",
      rating: 5,
      text: "Exceptional product quality and customer support. They went above and beyond to ensure my satisfaction. Top notch!",
    },
  ];

  const goToPrevious = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const testimonial = testimonials[activeIndex];

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container-custom flex-col">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Join thousands of happy customers who trust Zaptro for their shopping needs
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-8 md:p-12 shadow-lg">
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-lg" />
              ))}
            </div>

            {/* Review Text */}
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8 italic">
              "{testimonial.text}"
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-4 mb-8">
              {/* Avatar */}
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                {testimonial.avatar}
              </div>

              {/* Name and Role */}
              <div>
                <h4 className="text-lg font-bold text-gray-900">
                  {testimonial.name}
                </h4>
                <p className="text-gray-600 text-sm">{testimonial.role}</p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={goToPrevious}
                className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition duration-300 font-bold text-lg"
              >
                ←
              </button>

              {/* Dots Indicator */}
              <div className="flex gap-2 items-center">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "bg-red-500 w-8"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={goToNext}
                className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition duration-300 font-bold text-lg"
              >
                →
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <h3 className="text-3xl font-bold text-red-500 mb-2">10K+</h3>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <h3 className="text-3xl font-bold text-red-500 mb-2">4.9★</h3>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <h3 className="text-3xl font-bold text-red-500 mb-2">50K+</h3>
              <p className="text-gray-600">Total Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
