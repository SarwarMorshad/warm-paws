import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content border-t border-base-300">
      <div className="container mx-auto px-4 py-10">
        <div className="footer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="footer-title text-lg font-bold mb-4 text-primary">🐾 WarmPaws</h3>
            <p className="text-sm text-accent">
              Your trusted companion for pet care in winter. Keeping your furry friends warm, safe, and
              healthy during the cold season.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="footer-title text-lg font-bold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="link link-hover text-accent hover:text-secondary">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="link link-hover text-accent hover:text-secondary">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/my-profile" className="link link-hover text-accent hover:text-secondary">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/about" className="link link-hover text-accent hover:text-secondary">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="footer-title text-lg font-bold mb-4 text-primary">Contact Us</h3>
            <ul className="space-y-2 text-sm text-accent">
              <li>📧 Email: info@warmpaws.com</li>
              <li>📞 Phone: +49 12 3456 789</li>
              <li>📍 Address: unknown Pet Street, Ber 10001</li>
              <li>🕒 Mon-Sat: 9AM - 6PM</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="footer-title text-lg font-bold mb-4 text-primary">Follow Us</h3>
            <div className="flex gap-4 mb-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-outline border-accent text-accent btn-sm hover:bg-secondary hover:border-secondary hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook size={20} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-outline border-accent text-accent btn-sm hover:bg-secondary hover:border-secondary hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <FaTwitter size={20} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-outline border-accent text-accent btn-sm hover:bg-secondary hover:border-secondary hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-circle btn-outline border-accent text-accent btn-sm hover:bg-secondary hover:border-secondary hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
            <div className="mt-4">
              <Link to="/privacy-policy" className="link link-hover text-sm text-accent hover:text-secondary">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-base-300 py-4 text-center border-t border-base-300">
        <p className="text-sm text-accent">
          © {new Date().getFullYear()} WarmPaws. All rights reserved. Made with
          <span className="text-secondary"> ❤️ </span>
          for pets.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
