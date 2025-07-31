import DSC_0798 from "../assets/DSC_0798.png";
import { BsFillBoxSeamFill } from "react-icons/bs";
import { BsPersonWorkspace } from "react-icons/bs";
import { Link } from "react-router-dom";

const ClientesPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#1f2937] lg:bg-gradient-to-b lg:from-gray-800 lg:to-gray-900 w-full h-60 lg:min-h-screen">
        {/* Imagen SOLO para mobile, centrada y NO estirada */}
        <div
          className="absolute w-auto h-60 lg:hidden"
          style={{
            backgroundImage: `url(${DSC_0798})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            width: "100vw", // ajusta al ancho de la pantalla en mobile
          }}
        ></div>

        {/* Imagen de fondo SOLO para escritorio */}
        <div
          className="absolute inset-0 hidden lg:block bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${DSC_0798})` }}
        ></div>
      </section>

      {/* Nuestro Clientes Section */}
      <section
        className="sm:py-20 lg:py-24 bg-white"
        style={{ fontFamily: "Kanit, sans-serif" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 order-2 lg:order-1 py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8">
              <div className="flex items-start justify-center gap-4 mb-8">
                <div
                  className="w-2 h-10 sm:h-20 flex-shrink-0"
                  style={{ backgroundColor: "#E81C21" }}
                ></div>
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Nuestros Clientes
                </h2>
              </div>
              <div
                className="space-y-6 text-lg sm:text-xl leading-relaxed text-gray-700 text-justify"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                <p>
                  Contamos con amplia experiencia en el sector, respaldada por
                  la confianza de reconocidas empresas que han depositado en
                  nosotros sus operaciones. Esta trayectoria nos permite ofrecer
                  un servicio eficiente, puntual y adaptado a las exigencias del
                  rubro.
                </p>
                <p className="text-center italic text-2xl">
                  ¡Calidad, puntualidad y especialización que marcan la
                  diferencia!
                </p>
                {/* Botón centrado */}
                <div className="flex justify-center lg:hidden">
                  <Link to="/contacto" className="px-6 py-2 bg-red-600 text-white text-base font-[Kanit] hover:bg-red-700 transition">
                    Contáctanos
                  </Link>
                </div>
              </div>
            </div>
            {/* Right Formulario */}
            <div className="lg:col-span-6 order-1 lg:order-2 hidden lg:block">
              <div
                className="p-4 sm:p-6 lg:p-8 shadow-xl mt-8 lg:mt-0"
                style={{ backgroundColor: "#CF1B24" }}
              >
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl text-gray-800 mb-6 text-center underline"
                  style={{ fontFamily: "Kanit, sans-serif", color: "white" }}
                >
                  Mándanos un mensaje
                </h2>
                <form className="space-y-4">
                  <div>
                    <label
                      className="block text-gray-700 mb-2 text-lg sm:text-xl"
                      style={{
                        fontFamily: "Kanit, sans-serif",
                        color: "white",
                      }}
                    >
                      Nombres y Apellidos:
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                      placeholder="Ingresa tu nombre completo"
                      style={{
                        fontFamily: "Kanit, sans-serif",
                        backgroundColor: "white",
                        borderRadius: "15px 15px 0 15px",
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-gray-700 mb-2 text-lg sm:text-xl"
                        style={{
                          fontFamily: "Kanit, sans-serif",
                          color: "white",
                        }}
                      >
                        Teléfono:
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                        placeholder="Tu teléfono"
                        style={{
                          fontFamily: "Kanit, sans-serif",
                          backgroundColor: "white",
                          borderRadius: "15px 15px 0 15px",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-gray-700 mb-2 text-lg sm:text-xl"
                        style={{
                          fontFamily: "Kanit, sans-serif",
                          color: "white",
                        }}
                      >
                        Ciudad:
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                        placeholder="Tu ciudad"
                        style={{
                          fontFamily: "Kanit, sans-serif",
                          backgroundColor: "white",
                          borderRadius: "15px 15px 0 15px",
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      className="block text-gray-700 mb-2 text-lg sm:text-xl"
                      style={{
                        fontFamily: "Kanit, sans-serif",
                        color: "white",
                      }}
                    >
                      Email:
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                      placeholder="tu@email.com"
                      style={{
                        fontFamily: "Kanit, sans-serif",
                        backgroundColor: "white",
                        borderRadius: "15px 15px 0 15px",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-gray-700 mb-2 text-lg sm:text-xl"
                      style={{
                        fontFamily: "Kanit, sans-serif",
                        color: "white",
                      }}
                    >
                      Mensaje:
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Cuéntanos sobre tu necesidad de transporte..."
                      style={{
                        fontFamily: "Kanit, sans-serif",
                        backgroundColor: "white",
                        borderRadius: "15px 15px 0 15px",
                      }}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="px-12 sm:px-16 lg:px-20 py-2 text-white text-lg sm:text-xl rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg mx-auto"
                    style={{
                      backgroundColor: "#ffffffff",
                      fontFamily: "Kanit, sans-serif",
                      width: "fit-content",
                      display: "block",
                      color: "black",
                    }}
                  >
                    ENVIAR
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eres Clientes Section */}
      <section
        className="pt-6 pb-10 sm:py-20 lg:py-24 bg-white"
        style={{ backgroundColor: "#fff", fontFamily: "Kanit, sans-serif" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Título y línea */}
          <div className="flex items-center mb-12">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold text-gray-900 mr-4 whitespace-nowrap">
              ¿Ya eres cliente?
            </h2>
            <div
              className="flex-1 border-b-5"
              style={{ borderColor: "#E81C21" }}
            ></div>
          </div>
          {/* Opciones */}
          {/* Desktop (md+): Igual imagen 1 */}
          <div className="hidden md:flex flex-row gap-8 justify-center">
            {/* Tracking */}
            <div className="flex-1 bg-[#ECE6E6] rounded-[40px] flex flex-col items-center text-center py-10 px-8 min-w-[260px] min-h-[260px] max-w-[340px] mx-auto">
              <BsFillBoxSeamFill className="mb-4" size={120} color="#6E6767" />
              <div
                className="text-gray-800 text-2xl mb-4"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                Realiza el seguimiento de tu pedido.
              </div>
              <a
                href="#"
                className="text-[#C72222] text-2xl underline underline-offset-2 mt-2"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                TRACKING
              </a>
            </div>
            {/* WhatsApp */}
            <div className="flex-1 bg-[#ECE6E6] rounded-[40px] flex flex-col items-center text-center py-10 px-8 min-w-[260px] min-h-[260px] max-w-[340px] mx-auto">
              <BsPersonWorkspace className="mb-4" size={120} color="#6E6767" />
              <div
                className="text-gray-800 text-2xl mb-4"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                Solicita Asesoría personalida.
              </div>
              <a
                href="#"
                className="text-[#C72222] text-2xl underline underline-offset-2 mt-2"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                WHATSAPP
              </a>
            </div>
          </div>

          {/* Mobile (<md): Igual imagen 2 */}
          <div className="flex flex-col gap-8 md:hidden px-2">
            {/* Tracking */}
            <div className="bg-[#ECE6E6] rounded-[32px] flex flex-col px-6 py-8 mx-auto w-full max-w-[340px]">
              <div className="flex items-center justify-center gap-3 mb-3">
                <BsFillBoxSeamFill size={60} color="#6E6767" />
                <a
                  href="#"
                  className="text-[#C72222] text-2xl underline underline-offset-2 pl-4"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  TRACKING
                </a>
              </div>
              <div
                className="text-gray-800 text-base text-center"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                Realiza el seguimiento de tu pedido.
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-[#ECE6E6] rounded-[32px] flex flex-col px-6 py-8 mx-auto w-full max-w-[340px]">
              <div className="flex items-center justify-center gap-3 mb-3">
                <BsPersonWorkspace size={60} color="#6E6767" />
                <a
                  href="#"
                  className="text-[#C72222] text-2xl underline underline-offset-2 pl-4"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  WHATSAPP
                </a>
              </div>
              <div
                className="text-gray-800 text-base text-center"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                Solicita Asesoría personalizada.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default ClientesPage;
