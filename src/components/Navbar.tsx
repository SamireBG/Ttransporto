import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useNavigation } from '../hooks/useNavigation';
import logo1 from '../assets/logo1.png';
import { MdOutlineEmail } from 'react-icons/md';
import { BsPinMap } from "react-icons/bs";

interface NavbarProps {
  className?: string;
}

const Navbar = ({ className = '' }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { navigationItems, setActive } = useNavigation();
  const location = useLocation();

  // Solo para mobile: primero Ubícanos, luego Email, luego Tracking
  const mobileActionButtons = [
    {
      name: 'Ubícanos',
      variant: 'secondary',
      icon: <BsPinMap size={24} color="#C72222" />, // rojo
      type: 'icon',
      bg: 'white',
      text: '#C72222'
    },
    {
      name: 'E-mail',
      variant: 'tertiary',
      icon: <MdOutlineEmail size={28} color="white" />, // blanco
      type: 'icon',
      bg: '#C72222',
      text: 'white'
    },
    {
      name: 'Tracking',
      variant: 'primary',
      icon: null,
      type: 'tracking',
      bg: '#C72222',
      text: 'white'
    }
  ];

  const handleNavClick = (itemName: string) => {
    setActive(itemName);
    setIsMenuOpen(false);
  };

  return (
    <nav 
      className={`sm:py-3 fixed top-0 left-0 w-full text-white shadow-lg z-40 transition-all duration-200 ${className}`}
      style={{ 
        backgroundColor: 'rgba(115, 106, 106, 0.7)',
        fontFamily: 'Kanit, sans-serif'
      }}
    >
      {/* MOBILE NAVBAR */}
      <div className="flex lg:hidden h-8 w-full items-center relative">
        {/* Logo */}
        <div
          className="flex-shrink-0 flex items-center pl-2"
          style={{
            height: 35,
            borderBottomRightRadius: 48,
            background: '#E81C21',
            overflow: 'hidden'
          }}
        >
          <img
            src={logo1}
            alt="Ttransporto.ac"
            className="h-full w-auto object-contain"
            style={{ maxHeight: 52, marginLeft: -12 }}
          />
        </div>
        {/* Action Buttons en fila */}
        <div className="flex flex-1 items-center justify-start gap-2 ml-2">
          {/* Ubícanos */}
          <button
            className="flex items-center justify-center rounded-full"
            style={{
              background: 'white',
              width: 22,
              height: 22,
              minWidth: 22,
              minHeight: 22,
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
            }}
          >
            <BsPinMap size={14} color="#C72222" />
          </button>
          {/* Email */}
          <button
            className="flex items-center justify-center rounded-full"
            style={{
              background: '#C72222',
              width: 22,
              height: 22,
              minWidth: 22,
              minHeight: 22,
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
            }}
          >
            <MdOutlineEmail size={14} color="white" />
          </button>
          {/* Tracking */}
          <button
            className="flex items-center px-5 h-6"
            style={{
              background: '#C72222',
              fontSize: 15,
              color: 'white',
              borderTopLeftRadius: 28,
              borderBottomRightRadius: 28,
            }}
          >
            Tracking
          </button>
        </div>
        {/* Mobile menu button */}
        <div className="flex items-center absolute right-2 top-1/2 -translate-y-1/2">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-white focus:outline-none"
            style={{ backgroundColor: 'transparent' }}
          >
            <span className="sr-only">Abrir menú principal</span>
            {/* Burger Icon */}
            <svg
              className={`${isMenuOpen ? 'hidden' : 'block'} h-8 w-8`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <rect y={6} width={18} height={2} rx={1.5} fill="white" />
              <rect y={12} width={18} height={2} rx={1.5} fill="white" />
              <rect y={18} width={18} height={2} rx={1.5} fill="white" />
            </svg>
            <svg
              className={`${isMenuOpen ? 'block' : 'hidden'} h-8 w-8`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <line x1={6} y1={6} x2={18} y2={18} stroke="white" strokeWidth={2.5} />
              <line x1={6} y1={18} x2={18} y2={6} stroke="white" strokeWidth={2.5} />
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile Navigation Drawer */}
      <div className={`lg:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3" style={{ backgroundColor: '#C72222' }}>
          {navigationItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => handleNavClick(item.name)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 cursor-pointer ${
                location.pathname === item.href
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-200 hover:bg-gray-500 hover:text-white'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
      {/* DESKTOP NAVIGATION */}
      <div className="hidden lg:block w-full">
        <div className="flex justify-between items-center h-12 lg:h-[12vh]">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <div
              className={`
                relative overflow-hidden
                bg-[#E81C21]
                rounded-br-[70px]
                flex items-center
                min-w-[110px] max-w-[170px] h-[48px] p-1
                lg:min-w-[350px] lg:max-w-[600px] lg:h-[15vh] lg:p-0
                transition-all duration-200
              `}
            >
              <img
                src={logo1}
                alt="Ttransporto.ac"
                className="h-full w-auto object-contain"
                style={{ maxHeight: '80%' }}
              />
            </div>
          </div>
          {/* Desktop Navigation */}
          <div className="hidden lg:flex flex-col justify-center flex-1 h-full pr-15">
            <div className="flex items-center justify-end ml-8 xl:ml-20">
              {navigationItems.map((item, index) => (
                <div key={item.name} className="flex items-center">
                  <Link
                    to={item.href}
                    onClick={() => handleNavClick(item.name)}
                    className={`px-2 xl:px-3 py-1 text-lg xl:text-3xl font-medium transition-colors duration-200 cursor-pointer ${
                      location.pathname === item.href
                        ? 'border-t-2 border-b-2 border-white text-white'
                        : 'text-white hover:text-black hover:border-t-2 hover:border-b-2 hover:border-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                  {index < navigationItems.length - 1 && (
                    <div className="h-8 w-0.5 bg-white mx-3 xl:mx-6"></div>
                  )}
                </div>
              ))}
            </div>
            {/* Action Buttons */}
            <div className="flex items-center justify-end space-x-3 mt-3 mr-4 xl:mr-2">
              {/* Action buttons desktop */}
              <button
                className="px-3 xl:px-9 py-1 text-sm xl:text-xl font-medium transition-all duration-200 flex items-center space-x-1 text-white hover:opacity-80 shadow-md"
                style={{
                  backgroundColor: '#E81C21',
                  borderTopLeftRadius: '20px',
                  borderBottomRightRadius: '20px'
                }}
              >
                <span>Tracking</span>
              </button>
              <button
                className="px-3 xl:px-9 py-1 text-sm xl:text-xl font-medium transition-all duration-200 flex items-center space-x-1 text-white hover:opacity-80 shadow-md"
                style={{
                  backgroundColor: '#E81C21',
                  borderTopLeftRadius: '20px',
                  borderBottomRightRadius: '20px'
                }}
              >
                <span>Ubícanos</span>
                <span className="text-sm xl:text-base flex items-center">
                  <BsPinMap size={12} />
                </span>
              </button>
              <button
                className="px-3 xl:px-9 py-1 text-sm xl:text-xl font-medium transition-all duration-200 flex items-center space-x-1 text-white hover:opacity-80 shadow-md"
                style={{
                  backgroundColor: '#E81C21',
                  borderTopLeftRadius: '20px',
                  borderBottomRightRadius: '20px'
                }}
              >
                <span>E-mail</span>
                <span className="flex items-center">
                  <MdOutlineEmail size={16} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;