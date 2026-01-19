import { FaTruck, FaShieldAlt, FaUndo, FaHeadset } from "react-icons/fa";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaTruck className="text-4xl" />,
      title: "Free Shipping",
      description: "Enjoy free shipping on orders over $50. Fast and reliable delivery to your doorstep.",
    },
    {
      icon: <FaShieldAlt className="text-4xl" />,
      title: "Secure Payment",
      description: "Your payments are 100% secure with industry-leading encryption technology.",
    },
    {
      icon: <FaUndo className="text-4xl" />,
      title: "Easy Returns",
      description: "30-day money-back guarantee. No questions asked return policy for your peace of mind.",
    },
    {
      icon: <FaHeadset className="text-4xl" />,
      title: "24/7 Support",
      description: "Our dedicated support team is always here to help you with any questions or concerns.",
    },
  ];

  return (
    <section className="bg-gradient-to-r from-gray-50 to-gray-100 py-12 md:py-16">
      <div className="container-custom flex-col">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Why Choose Zaptro?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're committed to providing the best shopping experience with quality products and excellent service
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 shadow-md hover:shadow-xl transition-shadow duration-300 text-center group"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="text-red-500 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Decoration Line */}
              <div className="w-12 h-1 bg-red-500 mx-auto mt-6 group-hover:w-16 transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
