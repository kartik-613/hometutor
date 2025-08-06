import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-blue-900 text-white py-8 mt-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6 text-left">
      
      <div>
        <h3 className="text-xl font-bold mb-2">Home Tutor</h3>
        <p className="text-sm">
          Personalized tutoring for Math, Science, and English. Online & Offline support available.
        </p>
        <div className="flex space-x-4 mt-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebookF className="text-white hover:text-blue-400 text-lg" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="text-white hover:text-pink-400 text-lg" />
          </a>
          <a href="https://linkedin.com/in/kartik-upadhyay-44b783165" target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn className="text-white hover:text-blue-300 text-lg" />
          </a>
          <a href="https://wa.me/917509377499?text=Hi%20Kartik%2C%20I%20am%20interested%20in%20home%20tutoring." target="_blank" rel="noopener noreferrer">
            <FaWhatsapp className="text-white hover:text-green-400 text-lg" />
          </a>
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Quick Links</h4>
        <ul className="space-y-1 text-sm">
          <li><Link to="/" className="hover:underline">Home</Link></li>
          <li><Link to="/about" className="hover:underline">About</Link></li>
          <li><Link to="/subjects" className="hover:underline">Subjects</Link></li>
          <li><Link to="/testimonials" className="hover:underline">Testimonials</Link></li>
          <li><Link to="/contact" className="hover:underline">Contact</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Contact</h4>
        <p className="text-sm">
          📞 +91 75093 77499 <br />
          📧 kartikupadhyay613@gmail.com <br />
          📍 Indore, India <br />
          💬{" "}
          <a
            href="https://wa.me/917509377499?text=Hi%20Kartik%2C%20I%20am%20interested%20in%20home%20tutoring."
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-green-400"
          >
            Chat on WhatsApp
          </a>
        </p>
      </div>
    </div>

    <div className="text-left md:text-center text-sm mt-6 border-t border-white/20 pt-4 px-4">
      &copy; {new Date().getFullYear()} Home Tutor. All rights reserved.
    </div>
  </footer>
);

export default Footer;
