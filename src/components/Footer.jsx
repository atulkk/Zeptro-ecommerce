import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdLocationPin, MdPhoneInTalk, MdEmail } from "react-icons/md";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="container-custom flex-col py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">
              <span className="text-red-500">Z</span>aptro
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              Your trusted online marketplace for quality products at unbeatable prices. Shop with confidence and enjoy excellent customer service.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MdLocationPin className="text-red-500 flex-shrink-0" />
                <span className="text-sm">123 Market Street, City, Country</span>
              </div>
              <div className="flex items-center gap-3">
                <MdPhoneInTalk className="text-red-500 flex-shrink-0" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <MdEmail className="text-red-500 flex-shrink-0" />
                <span className="text-sm">support@zaptro.com</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="hover:text-red-500 transition duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="hover:text-red-500 transition duration-300"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-red-500 transition duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-red-500 transition duration-300"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Shipping Information
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Size Guide
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Track Order
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Warranty
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Support Center
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Social */}
          <div>
            <h4 className="text-white text-lg font-bold mb-4">Legal & Social</h4>
            <ul className="space-y-2 mb-6">
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Cookie Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition duration-300"
                >
                  Sitemap
                </a>
              </li>
            </ul>

            {/* Social Media Links */}
            <h4 className="text-white text-lg font-bold mb-3">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition duration-300"
              >
                <FaFacebook className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition duration-300"
              >
                <FaTwitter className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition duration-300"
              >
                <FaInstagram className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition duration-300"
              >
                <FaLinkedin className="text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400 text-center md:text-left">
              &copy; {currentYear} Zaptro. All rights reserved. | Designed with
              <span className="text-red-500 mx-1">❤️</span>by Your Team
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400 mr-2">Secure Payments:</span>
              <div className="flex gap-2 text-2xl">
                <span title="Visa">💳</span>
                <span title="Mastercard">💳</span>
                <span title="PayPal">🅿️</span>
                <span title="Apple Pay">🍎</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
