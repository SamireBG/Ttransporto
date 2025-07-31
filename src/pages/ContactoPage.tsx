import DSC_0474 from "../assets/DSC_0474.png";
import DSC_0704 from "../assets/DSC_0704.png";
import { FiPhone, FiMapPin, FiMail, FiClock } from "react-icons/fi";
import { BsCardText } from "react-icons/bs";
import { BsWallet2 } from "react-icons/bs";
import ContactCarousel from "../components/ContactCarousel";
import MapaSection from "../components/MapaSection";

const ContactoPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#1f2937] lg:bg-gradient-to-b lg:from-gray-800 lg:to-gray-900 w-full h-60 lg:min-h-screen">
        {/* Imagen SOLO para mobile, centrada y NO estirada */}
        <div
          className="absolute w-auto h-60 lg:hidden"
          style={{
            backgroundImage: `url(${DSC_0704})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            width: "100vw", // ajusta al ancho de la pantalla en mobile
          }}
        ></div>

        {/* Imagen de fondo SOLO para escritorio */}
        <div
          className="absolute inset-0 hidden lg:block bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${DSC_0474})` }}
        ></div>
      </section>

      {/* Contactanos Section */}
      <section
        className="pt-16 sm:py-20 lg:py-24 bg-white"
        style={{ fontFamily: "Kanit, sans-serif" }}
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          {/* Título principal - solo visible en desktop */}
          <div className="flex items-start justify-center gap-4 mb-8">
            <div
              className="w-2 h-10 sm:h-10 md:h-15 lg:h-20 flex-shrink-0"
              style={{ backgroundColor: "#E81C21" }}
            ></div>
            <h2
              className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-tight"
              style={{ fontFamily: "Kanit, sans-serif" }}
            >
              Contáctanos
            </h2>
          </div>
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Columna de datos de contacto */}
            <div className="hidden md:block lg:flex lg:col-span-6 w-full flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-6">
                {/* Teléfono */}
                <div className="rounded-[24px] bg-[#CF1B24] flex flex-col items-center justify-center py-8 px-4 text-white text-center shadow-md min-h-[170px]">
                  <FiPhone size={48} className="mb-3" />
                  <div className="font-bold text-xl mb-2">Teléfono</div>
                  <div className="text-base">
                    (01) 716-3100 Anexo 136 <br />
                    <a
                      href="tel:+51998343160"
                      className="underline text-white hover:text-gray-200"
                    >
                      +51 998 343 160
                    </a>
                  </div>
                </div>
                {/* Dirección */}
                <div className="rounded-[24px] bg-[#E5DEDE] flex flex-col items-center justify-center py-8 px-4 text-gray-800 text-center shadow-md min-h-[170px]">
                  <FiMapPin size={48} className="mb-3" />
                  <div className="font-bold text-xl mb-2">Dirección</div>
                  <div className="text-base leading-tight">
                    Av. República de Panamá N° 4460,
                    <br />
                    Surquillo - Lima
                  </div>
                </div>
                {/* RUC */}
                <div className="rounded-[24px] bg-[#E5DEDE] flex flex-col items-center justify-center py-8 px-4 text-gray-800 text-center shadow-md min-h-[170px]">
                  <BsCardText size={48} className="mb-3" />
                  <div className="font-bold text-xl mb-2">R.U.C.</div>
                  <div className="text-base">20551229620</div>
                </div>
                {/* Correo */}
                <div className="rounded-[24px] bg-[#CF1B24] flex flex-col items-center justify-center py-8 px-4 text-white text-center shadow-md min-h-[170px]">
                  <FiMail size={48} className="mb-3" />
                  <div className="font-bold text-xl mb-2">Correo</div>
                  <div className="text-base">
                    <a
                      href="mailto:dmorey@tempano.net"
                      className="underline text-white hover:text-gray-200"
                    >
                      dmorey@tempano.net
                    </a>
                    <br />
                    <a
                      href="mailto:transporte@tempano.net"
                      className="underline text-white hover:text-gray-200"
                    >
                      transporte@tempano.net
                    </a>
                  </div>
                </div>
                {/* Horario */}
                <div className="rounded-[24px] bg-[#CF1B24] flex flex-col items-center justify-center py-8 px-4 text-white text-center shadow-md min-h-[170px]">
                  <FiClock size={48} className="mb-3" />
                  <div className="font-bold text-xl mb-2">
                    Horario de Atención
                  </div>
                  <div className="text-base">
                    Las 24 horas – Previa Coordinación
                  </div>
                </div>
                {/* Métodos de Pago */}
                <div className="rounded-[24px] bg-[#E5DEDE] flex flex-col items-center justify-center py-8 px-4 text-gray-800 text-center shadow-md min-h-[170px]">
                  <BsWallet2 size={48} className="mb-3" />
                  <div className="font-bold text-xl mb-2">Métodos de Pago</div>
                  <div className="text-base leading-tight">
                    Transferencias bancarias
                    <br />/ Efectivo
                  </div>
                </div>
              </div>
            </div>
            {/* Mobile: Carrusel */}
            <div className="block sm:block md:hidden lg:hidden xl:hidden">
              <ContactCarousel />
            </div>
            {/* Formulario - siempre visible, mantiene distribución desktop en mobile */}
            <div className="lg:col-span-6 w-full flex justify-center px-4 sm:px-0">
              <div className="w-full max-w-xl bg-white rounded-[36px] border border-gray-300 shadow-xl p-4 md:p-10">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-6 text-center">
                  Mándanos un mensaje
                </h3>
                <form className="space-y-1 sm:space-y-4">
                  <div>
                    <label className="block text-gray-900 mb-2 text-sm sm:text-lg">
                      Nombres y Apellidos:
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-1 sm:py-3 bg-[#E5DEDE] border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all rounded-lg"
                      placeholder="Ingresa tu nombre completo"
                      style={{
                        fontFamily: "Kanit, sans-serif",
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-900 mb-2 text-sm sm:text-lg">
                        Teléfono:
                      </label>
                      <input
                        type="number"
                        className="w-full px-4 py-1 sm:py-3 bg-[#E5DEDE] border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all rounded-lg"
                        placeholder="Tu teléfono"
                        style={{
                          fontFamily: "Kanit, sans-serif",
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-900 mb-2 text-sm sm:text-lg">
                        Ciudad:
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-1 sm:py-3 bg-[#E5DEDE] border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all rounded-lg"
                        placeholder="Tu ciudad"
                        style={{
                          fontFamily: "Kanit, sans-serif",
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-900 mb-2 text-sm sm:text-lg">
                      Email:
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-1 sm:py-3 bg-[#E5DEDE] border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all rounded-lg"
                      placeholder="example@email.com"
                      style={{
                        fontFamily: "Kanit, sans-serif",
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-900 mb-2 text-sm sm:text-lg">
                      Mensaje:
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-[#E5DEDE] border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all resize-none rounded-lg"
                      placeholder="Cuéntanos sobre tu necesidad de transporte..."
                      style={{
                        fontFamily: "Kanit, sans-serif",
                      }}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="px-10 sm:px-18 py-1 sm:py-2 mt-2 text-white text-lg rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg mx-auto block font-bold"
                    style={{
                      backgroundColor: "#CF1B24",
                      fontFamily: "Kanit, sans-serif",
                    }}
                  >
                    ENVIAR
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        {/* Fuerza la misma distribución del formulario en mobile */}
        <style>
          {`
      @media (max-width: 1023px) {
        .max-w-xl form .grid {
          display: grid !important;
          grid-template-columns: 1fr 1fr !important;
          gap: 1rem !important;
        }
      }
    `}
        </style>
      </section>

      <section className="lg:pb-20 mx-5">
        <MapaSection />
      </section>
    </div>
  );
};
export default ContactoPage;
