import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";
import { navItems } from "../constants";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const handleLinkClick = () => {
    setMobileDrawerOpen(false); // close menu when clicking a link
  };

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-gray-800 bg-gray-900/80">
      <div className="container px-4 mx-auto relative lg:text-sm">
        <div className="flex justify-between items-center">
          {/* Logo */}
         <div className="flex items-center flex-shrink-0">
  <img
    className="h-10 w-10 sm:h-12 sm:w-12 md:h-16 md:w-16 lg:h-20 lg:w-20 mr-2"
    src={logo}
    alt="Logo"
  />
</div>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex ml-14 space-x-12 text-gray-300">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className="hover:text-white transition-colors duration-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex justify-center space-x-6 items-center">
            <a
              href="#"
              className="py-2 px-4 border border-gray-500 rounded-md text-gray-300 hover:border-white hover:text-white transition-colors duration-300"
            >
              Sign In
            </a>
            <a
              href="#"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 py-2 px-4 rounded-md text-white hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
            >
              Create an account
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center z-30">
            <button onClick={toggleNavbar} className="text-gray-300 hover:text-white">
              <Menu size={28} />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`fixed top-0 right-0 w-full h-screen bg-gray-900 flex flex-col justify-start items-center lg:hidden transition-transform duration-300 ease-in-out z-40 ${
            mobileDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Close Button */}
          <button
            onClick={toggleNavbar}
            className="absolute top-8 right-8 text-gray-300 hover:text-white"
          >
            <X size={28} />
          </button>

          {/* Menu Items */}
          <ul className="text-gray-300 text-xl mt-24 flex flex-col space-y-6">
            {navItems.map((item, index) => (
              <li
                key={index}
                className={`transform transition duration-500 delay-${index * 100} opacity-0 ${
                  mobileDrawerOpen ? "translate-x-0 opacity-100" : "translate-x-6"
                }`}
              >
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="hover:text-white transition-colors duration-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="flex flex-col mt-10 space-y-4">
            <a
              href="#"
              onClick={handleLinkClick}
              className="py-2 px-6 border border-gray-500 rounded-md text-gray-300 hover:border-white hover:text-white transition-colors duration-300"
            >
              Sign In
            </a>
            <a
              href="#"
              onClick={handleLinkClick}
              className="py-2 px-6 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
            >
              Create an account
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



