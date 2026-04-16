import React from "react";
import {
  FaHeart,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300   pb-0">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">ShopName</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Your one-stop destination for quality products. We bring you the
              best deals with premium quality and fast delivery.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="hover:text-blue-400 transition-colors duration-300"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="#"
                className="hover:text-pink-500 transition-colors duration-300"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="#"
                className="hover:text-blue-400 transition-colors duration-300"
              >
                <FaTwitter size={20} />
              </a>
              <a
                href="#"
                className="hover:text-blue-600 transition-colors duration-300"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  Shipping Info
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                >
                  Returns Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Contact Info
            </h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt
                  className="text-blue-500 mt-1 flex-shrink-0"
                  size={16}
                />
                <span className="text-gray-400 text-sm">
                  123 Commerce Street, New York, NY 10001
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-blue-500 flex-shrink-0" size={16} />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-blue-500 flex-shrink-0" size={16} />
                <span className="text-gray-400 text-sm">
                  support@shopname.com
                </span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Newsletter
            </h3>
            <p className="text-gray-400 text-sm mb-3">
              Subscribe to get special offers, free giveaways, and exclusive
              deals.
            </p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-300">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Payment Methods & Divider */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex space-x-4">
              <FaCcVisa
                size={40}
                className="text-gray-600 hover:text-gray-400 transition-colors"
              />
              <FaCcMastercard
                size={40}
                className="text-gray-600 hover:text-gray-400 transition-colors"
              />
              <FaCcPaypal
                size={40}
                className="text-gray-600 hover:text-gray-400 transition-colors"
              />
            </div>

            <p className="text-gray-500 text-sm text-center">
              © {currentYear} ShopName. All rights reserved.
            </p>

            <div className="flex space-x-6 text-xs text-gray-500">
              <a href="#" className="hover:text-gray-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-gray-300 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Made with love bar */}
      <div className="bg-gray-950 py-3">
        <div className="container mx-auto px-6">
          <p className="text-gray-600 text-xs text-center flex items-center justify-center gap-1">
            Made with <FaHeart className="text-red-500" size={10} /> by ShopName
            Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
