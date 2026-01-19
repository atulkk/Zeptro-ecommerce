import { useState } from "react";
import { MdEmail } from "react-icons/md";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="bg-gradient-to-r from-red-500 to-red-600 py-12 md:py-16">
      <div className="container-custom flex-col">
        <div className="max-w-2xl mx-auto text-center">
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <MdEmail className="text-white text-4xl" />
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Subscribe to Our Newsletter
            </h2>
          </div>

          {/* Description */}
          <p className="text-white text-lg mb-8">
            Get the latest updates on new products, exclusive offers, and special promotions delivered directly to your inbox.
          </p>

          {/* Subscription Form */}
          <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-3 mb-4">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-700 text-base"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-red-600 font-bold rounded-lg hover:bg-gray-100 transition duration-300 whitespace-nowrap"
            >
              Subscribe Now
            </button>
          </form>

          {/* Subscription Message */}
          {isSubscribed && (
            <div className="bg-white text-red-600 px-4 py-3 rounded-lg font-semibold animate-bounce">
              ✓ Thank you! Check your email for confirmation.
            </div>
          )}

          {/* Trust Badge */}
          <p className="text-white text-sm mt-6">
            ✓ No spam • Unsubscribe anytime • 100% Privacy Protected
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsLetter;
