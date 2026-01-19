import { useState, useEffect } from "react";
import { MdEmail, MdPhoneInTalk, MdLocationPin, MdSchedule } from "react-icons/md";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import {
  sendContactEmail,
  saveContactFormData,
  initializeEmailJS,
} from "../services/contactService";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Initialize EmailJS on component mount
  useEffect(() => {
    initializeEmailJS();
  }, []);

  const contactInfo = [
    {
      icon: <MdPhoneInTalk className="text-4xl" />,
      title: "Phone",
      details: "+1 (555) 123-4567",
      subtext: "Mon-Fri 9AM-6PM EST",
    },
    {
      icon: <MdEmail className="text-4xl" />,
      title: "Email",
      details: "support@zaptro.com",
      subtext: "We reply within 24 hours",
    },
    {
      icon: <MdLocationPin className="text-4xl" />,
      title: "Address",
      details: "123 Market Street",
      subtext: "New York, NY 10001",
    },
    {
      icon: <MdSchedule className="text-4xl" />,
      title: "Business Hours",
      details: "Monday - Friday",
      subtext: "9:00 AM - 6:00 PM EST",
    },
  ];

  const faqItems = [
    { q: "How long does shipping take?", a: "Standard shipping takes 5-7 business days. Express shipping is available for 2-3 days." },
    { q: "What is your return policy?", a: "We offer a 30-day money-back guarantee on all products. No questions asked." },
    { q: "Do you ship internationally?", a: "Yes, we ship to over 50 countries worldwide. International shipping rates apply." },
    { q: "How do I track my order?", a: "You'll receive a tracking number via email once your order ships." },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMessage(""); // Clear error on input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      // Send emails to both user and owner
      const emailResult = await sendContactEmail(formData);

      if (emailResult.success) {
        // Save form data to localStorage as backup
        saveContactFormData(formData);

        // Show success message
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });

        // Hide success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setErrorMessage(
          emailResult.message || "Failed to send email. Please try again."
        );
      }
    } catch (error) {
      setErrorMessage("An error occurred. Please try again later.");
      console.error("Form submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-500 to-red-600 text-white py-16 md:py-24">
        <div className="container-custom flex-col text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Get in touch with our support team.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 md:py-16">
        <div className="container-custom flex-col">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center text-red-500 mb-4">{info.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{info.title}</h3>
                <p className="text-gray-900 font-semibold mb-1">{info.details}</p>
                <p className="text-gray-600 text-sm">{info.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="container-custom flex-col">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto w-full">
            {/* Contact Form - Wider */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>

              {submitted ? (
                <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center">
                  <p className="text-green-700 font-semibold text-lg">✓ Thank you for your message!</p>
                  <p className="text-green-600 mt-2">We'll get back to you as soon as possible.</p>
                  <p className="text-green-600 text-sm mt-3">Check your email for a confirmation message.</p>
                </div>
              ) : errorMessage ? (
                <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6 text-center">
                  <p className="text-red-700 font-semibold text-lg">✗ Error</p>
                  <p className="text-red-600 mt-2">{errorMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message here..."
                      rows="5"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full font-bold py-3 rounded-lg transition duration-300 ${
                      loading
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-red-500 text-white hover:bg-red-600"
                    }`}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

            {/* Location & Social - Smaller Sidebar */}
            <div className="bg-white rounded-lg shadow-lg p-8 h-fit flex flex-col">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">📍 Location</h2>
              
              {/* Embedded Map or Location Info */}
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <MdLocationPin className="text-4xl text-red-500" />
                  <div>
                    <p className="font-bold text-gray-900">Zaptro Headquarters</p>
                    <p className="text-gray-600 text-sm">New York, USA</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  123 Market Street<br />
                  New York, NY 10001<br />
                  United States
                </p>
              </div>

              {/* Hours */}
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 mb-6">
                <h3 className="font-bold text-gray-900 mb-3">⏰ Business Hours</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <p><span className="font-semibold">Monday - Friday:</span> 9:00 AM - 6:00 PM</p>
                  <p><span className="font-semibold">Saturday:</span> 10:00 AM - 4:00 PM</p>
                  <p><span className="font-semibold">Sunday:</span> Closed</p>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-bold text-gray-900 mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition text-lg"
                  >
                    <FaFacebook />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition text-lg"
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition text-lg"
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition text-lg"
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16">
        <div className="container-custom flex-col">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto w-full space-y-4">
            {faqItems.map((item, index) => (
              <details
                key={index}
                className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden w-full"
              >
                <summary className="w-full px-6 py-4 cursor-pointer font-semibold text-gray-900 hover:bg-gray-100 transition flex justify-between items-start gap-4 list-none">
                  <span className="flex-1 text-left">{item.q}</span>
                  <span className="text-red-500 font-bold text-xl flex-shrink-0 mt-0.5">+</span>
                </summary>
                <div className="px-6 py-4 bg-white border-t border-gray-200 w-full">
                  <p className="text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-red-50 py-12 md:py-16">
        <div className="container-custom flex-col text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Quick Support</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? Check our FAQ or reach out to our team directly.
          </p>
          <a
            href="mailto:support@zaptro.com"
            className="inline-block bg-red-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-600 transition"
          >
            Email Us Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
