import { BsFacebook, BsWhatsapp } from 'react-icons/bs';
import { FaGoogle } from 'react-icons/fa';
import logo1 from '../assets/logo1.png';

interface FooterProps {
  className?: string;
}

const Footer = ({ className = '' }: FooterProps) => {
  const navigationSections = [
    {
      title: 'PÁGINA PRINCIPAL',
      leftColumn: [
        { name: 'Inicio', href: '/' },
        { name: 'Nosotros', href: '/nosotros' },
        { name: 'Servicios', href: '/servicios' }
      ],
      rightColumn: [
        { name: 'Contacto', href: '/contacto' },
        { name: 'Clientes', href: '/clientes' }
      ]
    }
  ];

  const socialLinks = [
    {
      name: 'Facebook',
      icon: <BsFacebook size={24} />,
      href: '#',
      className: 'hover:text-blue-300'
    },
    {
      name: 'Google',
      icon: <FaGoogle size={24} />,
      href: '#',
      className: 'hover:text-red-300'
    },
    {
      name: 'WhatsApp',
      icon: <BsWhatsapp size={24} />,
      href: '#',
      className: 'hover:text-green-300'
    }
  ];

  return (
    <footer
      className={`text-white py-0 ${className}`}
      style={{
        backgroundColor: '#E81C21',
        fontFamily: 'Kanit, sans-serif'
      }}
    >
      {/* MOBILE layout */}
      <div className="block md:hidden w-full py-4">
        <div className="flex flex-row justify-between items-start px-4 py-2">
          {/* Logo */}
          <img
            src={logo1}
            alt="Ttransporto.ac"
            className="h-10 w-auto object-contain mt-2"
          />
          {/* Redes sociales y libro de reclamaciones */}
          <div className="flex flex-col items-end">
            <div className="flex flex-row space-x-6 mb-1">
              <a href="#" aria-label="Facebook" className="hover:text-blue-300">
                <BsFacebook size={24} />
              </a>
              <a href="#" aria-label="Google" className="hover:text-red-300">
                <FaGoogle size={24} />
              </a>
              <a href="#" aria-label="WhatsApp" className="hover:text-green-300">
                <BsWhatsapp size={24} />
              </a>
            </div>
            <a
              href="#"
              className="text-xs text-white border-l border-white pl-2 mt-1"
              style={{ fontFamily: 'Kanit, sans-serif' }}
            >
              | Libro de Reclamaciones
            </a>
          </div>
        </div>
      </div>
      {/* DESKTOP layout */}
      <div className="hidden md:block py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Información de la empresa */}
            <div className="md:col-span-1">
              <div className="mb-4">
                <img
                  src={logo1}
                  alt="Ttransporto.ac"
                  className="h-20 w-auto object-contain"
                />
              </div>
              <p className="text-base leading-relaxed">
                Transporte de carga y transporte<br />
                de última milla
              </p>
            </div>

            {/* Enlaces de navegación */}
            <div className="md:col-span-1">
              <div className="grid grid-cols-2 gap-4">
                {navigationSections.map((section, sectionIndex) => (
                  <div key={sectionIndex} className="col-span-2">
                    {section.title && (
                      <h4 className="font-semibold mb-3 text-base">
                        {section.title}
                      </h4>
                    )}
                    <div className="grid grid-cols-2 gap-4">
                      {/* Columna izquierda */}
                      <ul className="space-y-2">
                        {section.leftColumn.map((link) => (
                          <li key={link.name}>
                            <a
                              href={link.href}
                              className="text-base hover:text-gray-200 transition-colors duration-200"
                            >
                              {link.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                      {/* Columna derecha */}
                      <ul className="space-y-2">
                        {section.rightColumn.map((link) => (
                          <li key={link.name}>
                            <a
                              href={link.href}
                              className="text-base hover:text-gray-200 transition-colors duration-200"
                            >
                              {link.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Redes sociales */}
            <div className="md:col-span-1">
              <h4 className="font-semibold mb-4 text-base">REDES SOCIALES</h4>
              <div className="flex space-x-4 mb-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className={`transition-colors duration-200 ${social.className}`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>

              {/* Enlace adicional */}
              <div className="text-right">
                <a
                  href="#"
                  className="text-base hover:text-gray-200 transition-colors duration-200 border-l-2 border-white pl-3"
                >
                  Libro de Reclamaciones
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
