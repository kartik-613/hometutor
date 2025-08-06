import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/subjects', label: 'Subjects' },
    { path: '/testimonials', label: 'Testimonials' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className="bg-blue-900 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">Home Tutor</Link>

          <div className="hidden md:flex space-x-6">
            {navLinks.map((link, idx) => (
              <NavLink
                key={idx}
                to={link.path}
                className={({ isActive }) =>
                  isActive ? "underline font-semibold" : "hover:underline"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-blue-800 px-4 py-2 space-y-2">
            {navLinks.map((link, idx) => (
              <NavLink
                key={idx}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "block underline font-semibold" : "block hover:underline"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917509377499?text=Hi%20Kartik%2C%20I%20am%20interested%20in%20home%20tutoring."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition z-50"
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12.04 2.004a9.938 9.938 0 0 0-8.81 14.79L2 22l5.34-1.34a9.942 9.942 0 1 0 4.7-18.652zM12 20a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm4.445-5.601c-.24-.12-1.415-.698-1.635-.777-.22-.08-.38-.12-.54.12s-.62.778-.76.94c-.14.161-.28.18-.52.06s-1.01-.372-1.93-1.31c-.71-.713-1.19-1.594-1.33-1.86-.14-.26-.015-.4.105-.52.11-.11.26-.28.38-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.56-1.343-.765-1.84-.2-.48-.41-.41-.565-.42-.15-.01-.32-.01-.49-.01a.948.948 0 0 0-.68.315c-.23.23-.86.84-.86 2.052 0 1.212.9 2.386 1.028 2.548.13.161 1.6 2.515 3.875 3.53.54.235.96.38 1.29.486.55.175 1.05.15 1.45.09.44-.065 1.44-.593 1.65-1.164.21-.572.21-1.065.15-1.171-.06-.106-.24-.17-.5-.294z" />
        </svg>
      </a>
    </>
  );
};

export default Navbar;
