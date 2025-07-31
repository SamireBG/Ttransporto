import DSC_0477 from "../assets/DSC_0477.png";
import DSC_0536 from "../assets/DSC_0536.png";
import DSC_0778 from "../assets/DSC_0778.png";
import DSC_0808 from "../assets/DSC_0808.png";
import DSC_0704 from "../assets/DSC_0704.png";
import { Link } from "react-router-dom";
const NosotrosPage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#1f2937] lg:bg-gradient-to-b lg:from-gray-800 lg:to-gray-900 w-full h-60 lg:min-h-screen">
        {/* Imagen SOLO para mobile */}
        <div
          className="absolute w-auto h-60 lg:hidden"
          style={{
            backgroundImage: `url(${DSC_0704})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            width: "100vw",
          }}
        ></div>

        {/* Imagen SOLO para escritorio */}
        <div
          className="absolute inset-0 hidden lg:block bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${DSC_0477})` }}
        ></div>

        {/* Contenedor para centrar títulos */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Título para MOBILE */}
          <h1
            className="text-4xl font-bold text-white lg:hidden"
            style={{ fontFamily: "Kanit, sans-serif" }}
          >
            NOSOTROS
          </h1>

          {/* Título para DESKTOP */}
          <h1
            className="hidden lg:block text-9xl font-bold text-white mt-20"
            style={{ fontFamily: "Kanit, sans-serif" }}
          >
            SOBRE NOSOTROS
          </h1>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-10 sm:py-18 lg:py-24 bg-white relative overflow-hidden">
        {/* MOBILE layout */}
        <div className="block lg:hidden">
          <div className="flex items-center justify-center mb-6">
            {/* Barra lateral roja */}
            <div className="w-2 h-10 bg-[#E81C21] mr-2"></div>
            {/* Título */}
            <h2
              className="text-4xl font-bold text-gray-900"
              style={{ fontFamily: "Kanit, sans-serif" }}
            >
              Nuestra Filosofía
            </h2>
          </div>

          <div className="flex justify-center mb-6">
            <img
              src={DSC_0536}
              alt="Equipo de trabajo en almacén"
              className="w-72 h-48 object-cover rounded"
            />
          </div>
          <div className="bg-[#C5B9BA] px-10 py-6">
            <p
              className="text-gray-900 text-base leading-relaxed text-justify mb-6"
              style={{ fontFamily: "Kanit, sans-serif" }}
            >
              La filosofía que nos caracteriza es la de proponer un moderno
              sistema de distribución y logística urbana formal y segura acorde
              a las exigencias del mercado. Nuestro objetivo es convertirnos en
              los mejores socios estratégicos de su empresa.
            </p>
          </div>
        </div>

        {/* DESKTOP layout */}
        <div className="hidden lg:block">
          {/* Contenedor General */}
          <div className="w-full">
            {/* Contenedor Superior - Título */}
            <div className="text-center mb-8 sm:mb-12 lg:mb-30 relative z-30">
              <div className="flex items-stretch justify-center gap-4">
                <div
                  className="w-2 flex-shrink-0"
                  style={{ backgroundColor: "#E81C21" }}
                ></div>
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Sobre Nosotros
                </h2>
              </div>
            </div>

            {/* Contenedor Inferior - Contenedor Padre */}
            <div className="relative w-full flex items-center justify-center px-4 sm:px-0 min-h-[400px] lg:h-[600px]">
              {/* Curved Background */}
              <div
                className="absolute inset-0 hidden lg:block"
                style={{
                  backgroundColor: "#C5B9BA",
                  borderTopRightRadius: "90px",
                  borderBottomRightRadius: "90px",
                  height: "120%",
                  top: "-10%",
                  width: "50%",
                }}
              ></div>

              {/* Mobile Background */}
              <div
                className="absolute inset-0 lg:hidden"
                style={{
                  backgroundColor: "#8B7D7D",
                  borderRadius: "20px",
                  margin: "0 16px",
                }}
              ></div>

              <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left Container */}
                  <div className="relative z-20 py-6 sm:py-8 lg:py-10 lg:col-span-4 sm:px-12">
                    <h2
                      className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl text-black lg:text-gray-800 mb-6 block"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Nuestra
                      <br />
                      Filosofía
                    </h2>
                    <div
                      className="h-2 mb-8"
                      style={{ backgroundColor: "#FFFFFF", width: "90%" }}
                    ></div>
                    <p
                      className="text-black lg:text-gray-800 leading-relaxed text-base sm:text-lg mb-8 text-justify"
                      style={{ fontFamily: "Kanit, sans-serif", width: "90%" }}
                    >
                      La filosofía que nos caracteriza es la de proponer un
                      moderno sistema de distribución y logística urbana formal
                      y segura acorde a las exigencias del mercado. Nuestro
                      objetivo es convertirnos en los mejores socios
                      estratégicos de su empresa.
                    </p>
                  </div>

                  {/* Right Container */}
                  <div className="flex justify-center lg:justify-end relative z-20 py-6 sm:py-8 lg:py-10 lg:col-span-8 sm:px-12 sm:mr-12">
                    <div className="rounded-4xl overflow-hidden shadow-xl w-full max-w-md lg:max-w-none">
                      <img
                        src={DSC_0536}
                        alt="Equipo de trabajo en almacén"
                        className="w-full h-64 sm:h-80 lg:h-96 xl:h-[560px] object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Fin del Contenedor General */}
          </div>
        </div>
      </section>

      {/* Nuestra Misión Section */}
      <section
        className="py-2 sm:py-20 lg:py-24 relative overflow-hidden"
        style={{ backgroundColor: "#F5F5F5" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* ===== MOBILE/TABLET layout: SOLO visible en mobile y tablet ===== */}
          <div className="lg:hidden max-w-md mx-auto">
            {/* Contenedor combinado */}
            <div className="flex flex-col items-start">
              {/* Title and curve */}
              <div className="flex flex-col items-start w-1/2">
                <div className="flex items-start mb-2">
                  <div className="w-2 h-20 mr-2 bg-[#E81C21]" />
                  <h2
                    className="text-4xl text-gray-800 leading-tight"
                    style={{
                      fontFamily: "Kanit, sans-serif",
                      lineHeight: "1.13",
                      marginTop: -2,
                    }}
                  >
                    Nuestra
                    <br />
                    Misión
                  </h2>
                </div>
              </div>

              {/* Red curve + Truck */}
              <div
                className="flex relative"
                style={{
                  alignSelf: "flex-start",
                  position: "relative",
                  top: "-10px",
                  right: "-20px",
                }}
              >
                <div
                  className="absolute"
                  style={{
                    width: "85%",
                    height: "80%",
                    backgroundColor: "#E81C21",
                    borderTopLeftRadius: 300,
                    right: 0,
                    zIndex: 0,
                    top: "-15%",
                  }}
                ></div>
                <div className="relative z-10 flex justify-center"
                style={{
                  top: "-60px",
                  right: "-30px",
                  left: "10%",
                }}>
                  <img
                    src={DSC_0778}
                    alt="Camión de transporte Ttransporte"
                    className="w-[420px] h-[320px] object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Texto de misión */}
            <div
              className="mb-4 mx-4 text-xl text-gray-800 leading-relaxed"
              style={{
                fontFamily: "Kanit, sans-serif",
                textAlign: "justify",
                letterSpacing: "0.01em",
              }}
            >
              <p>
                Proporcionar un servicio de transporte urbano confiable, seguro
                y eficiente, adaptado a las necesidades de cada cliente.
                Buscamos optimizar la cadena de distribución mediante
                tecnología, procesos ágiles y un enfoque centrado en la calidad
                del servicio.
              </p>
            </div>

            {/* Botón */}
            <div className="w-full flex justify-center mb-6">
              <Link
                to="/contacto"
                className="px-7 py-2 text-white text-base font-semibold rounded-none"
                style={{
                  backgroundColor: "#CF1B24",
                  fontFamily: "Kanit, sans-serif",
                }}
              >
                Contáctanos
              </Link>
            </div>
          </div>

          {/* ===== DESKTOP layout: NO SE MODIFICA, SOLO VISIBLE EN LG+ ===== */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content - Desktop Only */}
            <div className="hidden lg:block lg:col-span-6 order-2 lg:order-1">
              <div className="flex items-start gap-4 mb-8">
                <div
                  className="w-2 h-24 flex-shrink-0"
                  style={{ backgroundColor: "#E81C21" }}
                ></div>
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Nuestra Misión
                </h2>
              </div>

              <div
                className="space-y-6 text-lg sm:text-xl leading-relaxed text-gray-700 text-justify mb-8"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                <p>
                  Proporcionar un servicio de transporte urbano confiable,
                  seguro y eficiente, adaptado a las necesidades de cada
                  cliente. Buscamos optimizar la cadena de distribución mediante
                  tecnología, procesos ágiles y un enfoque centrado en la
                  calidad del servicio.
                </p>
              </div>

              <div className="text-center">
                <Link
                  to="/contacto"
                  className="px-8 py-4 text-white text-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                  style={{
                    backgroundColor: "#CF1B24",
                    fontFamily: "Kanit, sans-serif",
                  }}
                >
                  Contáctanos
                </Link>
              </div>
            </div>

            {/* Right Container with Curved Background and Truck */}
            <div className="hidden lg:block lg:col-span-6 order-1 lg:order-2 relative">
              {/* Curved Background */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundColor: "#CF1B24",
                  borderTopLeftRadius: "350px",
                  height: "85%",
                  top: "0%",
                  right: "0px",
                  width: "95%",
                }}
              ></div>

              {/* Truck Image */}
              <div className="relative z-20 py-8 px-4 lg:px-0">
                <div className="flex justify-center">
                  <img
                    src={DSC_0778}
                    alt="Camión de transporte Ttransporte"
                    className="w-full max-w-lg lg:max-w-2xl h-64 sm:h-80 lg:h-[450px] xl:h-[500px] object-contain drop-shadow-2xl transform lg:translate-x-16 lg:translate-y-4"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestro Compromiso Section */}
      <section
        className="py-16 sm:py-20 lg:py-24 bg-white"
        style={{ backgroundColor: "#E9E2E2", fontFamily: "Kanit, sans-serif" }}
      >
        <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Image */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="overflow-hidden shadow-xl">
                <img
                  src={DSC_0808}
                  alt="Centro de monitoreo y control"
                  className="w-full h-64 sm:h-80 lg:h-100 object-cover"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8">
              <div className="flex items-start gap-4 mb-8">
                <div
                  className="w-2 h-10 lg:h-38 flex-shrink-0"
                  style={{ backgroundColor: "#E81C21" }}
                ></div>
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-800 leading-tight"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Nuestro Compromiso
                </h2>
              </div>

              <div
                className="space-y-6 text-lg sm:text-xl leading-relaxed text-gray-700 text-justify"
                style={{ fontFamily: "Kanit, sans-serif" }}
              >
                <p>
                  Proporcionar un servicio de transporte urbano confiable,
                  seguro y eficiente, adaptado a las necesidades de cada
                  cliente. Buscamos optimizar la cadena de distribución mediante
                  tecnología, procesos ágiles y un enfoque centrado en la
                  calidad del servicio.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NosotrosPage;
