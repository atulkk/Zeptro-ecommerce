import { FaUsers, FaBox, FaHeart, FaAward } from "react-icons/fa";

const About = () => {
  const stats = [
    { icon: <FaUsers className="text-4xl" />, label: "Happy Customers", value: "10K+" },
    { icon: <FaBox className="text-4xl" />, label: "Products", value: "500+" },
    { icon: <FaHeart className="text-4xl" />, label: "Customer Satisfaction", value: "98%" },
    { icon: <FaAward className="text-4xl" />, label: "Awards Won", value: "25+" },
  ];

  const team = [
    { name: "John Smith", role: "Founder & CEO", avatar: "JS" },
    { name: "Sarah Lee", role: "Head of Operations", avatar: "SL" },
    { name: "Mike Johnson", role: "Lead Developer", avatar: "MJ" },
    { name: "Emily Brown", role: "Customer Service Director", avatar: "EB" },
  ];

  const values = [
    { title: "Quality", description: "We ensure every product meets our high standards of quality and durability." },
    { title: "Integrity", description: "Honest pricing and transparent business practices are our foundation." },
    { title: "Innovation", description: "We constantly improve our platform to provide the best shopping experience." },
    { title: "Customer Focus", description: "Your satisfaction is our top priority and drives everything we do." },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-500 to-red-600 text-white py-16 md:py-24">
        <div className="container-custom flex-col text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Zaptro</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Your trusted online marketplace since 2020, delivering quality products and exceptional service
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-12 md:py-16">
        <div className="container-custom flex-col">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Zaptro was founded in 2020 with a simple mission: to make online shopping easy, affordable, and enjoyable for everyone. What started as a small team with big dreams has grown into a thriving e-commerce platform trusted by thousands of customers worldwide.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                We believe that great customer service and quality products go hand in hand. That's why we carefully curate our inventory and invest heavily in customer support to ensure your satisfaction every step of the way.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, we're proud to serve customers across multiple countries, and we're just getting started. Our vision is to become the world's most customer-friendly online marketplace.
              </p>
            </div>

            {/* Image */}
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
              <div className="text-6xl">🛍️</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="container-custom flex-col">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">By The Numbers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="flex justify-center text-red-500 mb-4">{stat.icon}</div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-12 md:py-16">
        <div className="container-custom flex-col">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="container-custom flex-col">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Meet Our Team</h2>
          <p className="text-center text-gray-600 text-lg max-w-2xl mx-auto mb-12">
            A dedicated team of professionals passionate about delivering excellence
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="h-40 bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-2xl font-bold text-red-500">
                    {member.avatar}
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-gray-600 text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gradient-to-r from-red-500 to-red-600 text-white py-12 md:py-16">
        <div className="container-custom flex-col text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed">
            To revolutionize online shopping by providing a seamless, trustworthy, and delightful experience where customers can find quality products at great prices, backed by exceptional customer service and support.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
