import DSC_0704 from "../assets/DSC_0704.png";
import DSC_0638 from "../assets/DSC_0638.png";
import image4 from "../assets/image4.png";
import DSC_0536 from "../assets/DSC_0536.png";
import { BsTruck } from "react-icons/bs";
import { Link } from "react-router-dom";

const ServiciosPage = () => {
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
          style={{ backgroundImage: `url(${DSC_0704})` }}
        ></div>
      </section>

      {/* Nuestros Servicios Section */}
      <section className="py-8 sm:py-20 lg:py-24 bg-white flex justify-center items-center my-0 sm:my-15 lg:pb-30">
        {/* MOBILE layout */}
        <div className="block lg:hidden w-full max-w-lg mx-auto">
          {/* Título y barra */}
          <div className="flex items-center mb-10 px-4 justify-center">
            <div className="w-1 h-8 bg-[#E81C21] mr-2 rounded"></div>
            <h2
              className="text-3xl font-bold text-gray-900"
              style={{ fontFamily: "Kanit, sans-serif" }}
            >
              Nuestros servicios
            </h2>
          </div>
          {/* Descripción + Imagen */}
          <div className="flex px-8 mb-10">
            <div className="bg-[#E5DEDE] flex flex-row items-center w-full relative overflow-visible">
              {/* Contenedor del texto */}
              <div className="flex-1 px-2 py-1">
                <p
                  className="text-gray-900 text-sm leading-relaxed "
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  El servicio de transporte de carga que ofrecemos en
                  Ttransporto está enfocado en satisfacer cada una de sus
                  necesidades. Estamos especializados en:
                </p>
              </div>

              {/* Contenedor de la imagen */}
              <div className="relative w-30 h-28">
                <img
                  src={DSC_0638}
                  alt="Personal de servicio al cliente"
                  className="absolute top-[-20px] w-40 h-40 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Lista de servicios */}
          <div className="space-y-4 px-8">
            <div className="flex items-center bg-[#E5DEDE] rounded-xl py-3 px-2">
              {/* Contenedor del icono */}
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                <BsTruck className="w-10 h-10 text-[#555151]" />
              </div>

              {/* Contenedor del texto */}
              <div className="ml-3 flex-1">
                <span
                  className="text-gray-900 text-base"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Transporte de carga general dentro de Lima Metropolitana y
                  Callao.
                </span>
              </div>
            </div>

            <div className="flex items-center bg-[#E5DEDE] rounded-xl py-3 px-2">
              {/* Contenedor del icono */}
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                <BsTruck className="w-10 h-10 text-[#555151]" />
              </div>

              {/* Contenedor del texto */}
              <div className="ml-3 flex-1">
                <span
                  className="text-gray-900 text-base"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Transporte de carga institucional (enfocada a centros
                  comerciales, hoteles, restaurantes y centros de distribución).
                </span>
              </div>
            </div>

            <div className="flex items-center bg-[#E5DEDE] rounded-xl py-3 px-2">
              {/* Contenedor del icono */}
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                <BsTruck className="w-10 h-10 text-[#555151]" />
              </div>

              {/* Contenedor del texto */}
              <div className="ml-3 flex-1">
                <span
                  className="text-gray-900 text-base"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Transporte de carga refrigerada.
                </span>
              </div>
            </div>

            <div className="flex items-center bg-[#E5DEDE] rounded-xl py-3 px-2">
              {/* Contenedor del icono */}
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                <BsTruck className="w-10 h-10 text-[#555151]" />
              </div>

              {/* Contenedor del texto */}
              <div className="ml-3 flex-1">
                <span
                  className="text-gray-900 text-base"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Transporte de carga al consumidor final.
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* DESKTOP layout */}
        <div className="hidden lg:flex w-full">
          {/* Contenedor general centrado */}
          <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8 mx-auto">
            {/* Contenedor padre color gris */}
            <div className="flex flex-col lg:flex-row items-stretch bg-[#D4C8C8] rounded-[40px] shadow-lg relative">
              {/* Contenedor izquierdo */}
              <div className="flex-1 flex flex-col justify-between p-8 sm:p-10 lg:p-12">
                {/* Contenedor superior */}
                <div className="flex items-start gap-4">
                  <div
                    className="w-3 h-10 sm:h-10 lg:h-15 xl:h-20  flex-shrink-0"
                    style={{ backgroundColor: "#E81C21" }}
                  ></div>
                  <h2
                    className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-800 leading-relaxed"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    Nuestros servicios
                  </h2>
                </div>
                <div className="ml-8">
                  <p
                    className="text-lg sm:text-xl text-gray-700"
                    style={{ fontFamily: "Kanit, sans-serif" }}
                  >
                    El servicio de transporte de carga que ofrecemos en
                    Ttransporto está enfocado en satisfacer cada una de sus
                    necesidades. Estamos especializados en:
                  </p>
                </div>
                {/* Contenedor inferior: lista de servicios */}
                <div className="space-y-6 ml-8">
                  {[
                    "Transporte de carga general dentro de Lima Metropolitana y el Callao",
                    "Transporte de carga institucional (enfocada a centros comerciales, hoteles, restaurantes y centros de distribución)",
                    "Transporte de carga refrigerada",
                    "Transporte de carga al consumidor final",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <BsTruck
                        className="w-10 h-10 flex-shrink-0"
                        color="#555151ff"
                      />
                      <p
                        className="text-base sm:text-lg text-gray-800"
                        style={{ fontFamily: "Kanit, sans-serif" }}
                      >
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Contenedor derecho */}
              <div className="flex-1 flex items-center justify-center p-8 lg:p-0">
                <div
                  className="w-full max-w-xs lg:max-w-md rounded-3xl overflow-hidden shadow-xl flex items-center justify-center bg-white"
                  style={{ marginTop: "-2rem", marginBottom: "-2rem" }}
                >
                  <img
                    src={DSC_0638}
                    alt="Personal de servicio al cliente"
                    className="w-full h-auto object-cover scale-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestros Personal Section */}
      <section className="w-full lg:pb-10 flex justify-center items-center overflow-visible">
        <div className="bg-[#e0e0e0] w-full flex items-center justify-center pt-0 lg:pt-10">
          <div className="w-350 flex flex-col lg:flex-row items-center lg:items-stretch lg:p-3 w-full">
            {/* ===== MOBILE/TABLET layout: SOLO visible en mobile y tablet ===== */}
            <div className="w-full lg:hidden flex flex-col items-center py-6">
              {/* Título con barra roja */}
              <div className="flex justify-center mb-4 w-full px-4">
                <div className="w-2 h-9 bg-[#C72222] mr-2"></div>
                <h2
                  className="text-3xl font-semibold text-gray-900"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  Nuestro personal
                </h2>
              </div>
              {/* Imagen centrada */}
              <div className="flex justify-center my-6 w-full">
                <img
                  src={DSC_0536}
                  alt="Personal de la empresa"
                  className="w-[280px] h-[170px] object-cover mx-auto"
                />
              </div>
              {/* Tarjetas tipo lista */}
              <div className="flex flex-col gap-4 w-full px-8">
                <div className="flex items-center bg-[#9B8C8C] rounded-xl py-3 px-2">
                  {/* Contenedor del icono */}
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                    <BsTruck className="w-10 h-10 text-[#fff]" />
                  </div>

                  {/* Contenedor del texto */}
                  <div className="ml-3 flex-1">
                    <span
                      className="text-white text-sm"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Altamente calificados, con experiencia laboral previa en
                      el rubro.
                    </span>
                  </div>
                </div>

                <div className="flex items-center bg-[#9B8C8C] rounded-xl py-3 px-2">
                  {/* Contenedor del icono */}
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                    <BsTruck className="w-10 h-10 text-[#fff]" />
                  </div>

                  {/* Contenedor del texto */}
                  <div className="ml-3 flex-1">
                    <span
                      className="text-white text-sm"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Uniforme, fotocheck, faja lumbar, botas punta de acero,
                      guantes, toca, chaleco y casco.
                    </span>
                  </div>
                </div>

                <div className="flex items-center bg-[#9B8C8C] rounded-xl py-3 px-2">
                  {/* Contenedor del icono */}
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                    <BsTruck className="w-10 h-10 text-[#fff]" />
                  </div>

                  {/* Contenedor del texto */}
                  <div className="ml-3 flex-1">
                    <span
                      className="text-white text-sm"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Seguro Complementario de Trabajo de Riesgo (SCTR).
                    </span>
                  </div>
                </div>

                <div className="flex items-center bg-[#9B8C8C] rounded-xl py-3 px-2">
                  {/* Contenedor del icono */}
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                    <BsTruck className="w-10 h-10 text-[#fff]" />
                  </div>

                  {/* Contenedor del texto */}
                  <div className="ml-3 flex-1">
                    <span
                      className="text-white text-sm"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Curso de Transporte de Mercancía en General del MTC.
                    </span>
                  </div>
                </div>

                <div className="flex items-center bg-[#9B8C8C] rounded-xl py-3 px-2">
                  {/* Contenedor del icono */}
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center">
                    <BsTruck className="w-10 h-10 text-[#fff]" />
                  </div>

                  {/* Contenedor del texto */}
                  <div className="ml-3 flex-1">
                    <span
                      className="text-white text-sm"
                      style={{ fontFamily: "Kanit, sans-serif" }}
                    >
                      Registro en la planilla de la empresa con todos los
                      beneficios laborales exigidos por la ley.
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* ===== DESKTOP layout: NO SE MODIFICA, SOLO VISIBLE EN LG+ ===== */}
            <div className="w-350 flex flex-col lg:flex-row items-center lg:items-stretch lg:p-3 hidden lg:flex">
              {/* Imagen a la izquierda en desktop, oculta en mobile */}
              <div className="flex-[4] flex justify-center lg:mb-0 overflow-visible hidden lg:flex">
                <img
                  src={image4}
                  alt="Personal de la empresa"
                  className="max-h-[800px] w-[500px] object-contain lg:-mt-40 lg:-mb-40"
                />
              </div>
              {/* Contenido informativo */}
              <div className="flex-[6] flex flex-col m-10 lg:ml-30">
                {/* Título con barra roja */}
                <div className="flex items-center mb-8">
                  <div className="w-2 h-20 bg-[#C72222] mr-4"></div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-900">
                    Nuestro personal
                  </h2>
                </div>
                {/* Imagen SOLO en mobile, debajo del título */}
                <div className="flex justify-center mb-8 w-full lg:hidden">
                  <img
                    src={image4}
                    alt="Personal de la empresa"
                    className="max-h-[300px] w-[200px] object-contain"
                  />
                </div>
                {/* Grid de tarjetas actualizado */}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* Tarjeta 1 */}
                  <div className="bg-[#9B8C8C] rounded-3xl p-6 flex flex-col items-center text-justify">
                    <BsTruck size={40} color="#fff" className="mb-2" />
                    <span className="text-white text-base">
                      Altamente calificados, con experiencia laboral previa en
                      el rubro.
                    </span>
                  </div>
                  {/* Tarjeta 2 */}
                  <div className="bg-[#9B8C8C] rounded-3xl p-6 flex flex-col items-center text-justify">
                    <BsTruck size={40} color="#fff" className="mb-2" />
                    <span className="text-white text-base">
                      Curso de Transporte de Mercancía en General del MTC.
                    </span>
                  </div>
                  {/* Tarjeta 3 */}
                  <div className="bg-[#9B8C8C] rounded-3xl p-6 flex flex-col items-center text-justify">
                    <BsTruck size={40} color="#fff" className="mb-2" />
                    <span className="text-white text-base">
                      Seguro Complementario de Trabajo de Riesgo (SCTR).
                    </span>
                  </div>
                  {/* Tarjeta 4 */}
                  <div className="bg-[#9B8C8C] rounded-3xl p-6 flex flex-col items-center text-justify">
                    <BsTruck size={40} color="#fff" className="mb-2" />
                    <span className="text-white text-base">
                      Registro en la planilla de la empresa con todos los
                      beneficios laborales exigidos por la ley.
                    </span>
                  </div>
                  {/* Tarjeta 5 - grande en mobile */}
                  <div className="bg-[#9B8C8C] rounded-3xl py-10 flex flex-col items-center text-justify col-span-2 lg:row-start-1 lg:row-span-2 lg:col-start-3">
                    <BsTruck size={40} color="#fff" className="my-10" />
                    <span className="text-white text-base px-10">
                      Uniforme, fotocheck, faja lumbar, botas punta de acero,
                      guantes, toca, chaleco y casco.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call-to-Action Section */}
      <section className="py-10 lg:pt-20 lg:pb-30 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ===== MOBILE/TABLET layout: SOLO visible en mobile y tablet ===== */}
          <div className="block lg:hidden w-full flex flex-col items-center">
            <h2
              className="text-lg sm:text-xl text-gray-800 italic leading-snug text-center mb-5"
              style={{ fontFamily: "Kanit, sans-serif" }}
            >
              ¡Estamos para ayudarte: transporte seguro, con respaldo
              profesional!
            </h2>
            <Link
              to="/contacto"
              className="px-7 py-2 text-white font-bold text-base rounded-none"
              style={{
                backgroundColor: "#CF1B24",
                fontFamily: "Kanit, sans-serif",
              }}
            >
              CONTACTANOS
            </Link>
          </div>
          {/* ===== DESKTOP layout: NO SE MODIFICA, SOLO VISIBLE EN LG+ ===== */}
          <div className="hidden lg:block">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Texto a la izquierda */}
              <div className="lg:col-span-8 mb-6 lg:mb-0">
                <h2
                  className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-gray-800 italic leading-tight text-justify"
                  style={{ fontFamily: "Kanit, sans-serif" }}
                >
                  ¡Estamos para ayudarte: transporte seguro, con respaldo
                  profesional!
                </h2>
              </div>
              {/* Botón a la derecha */}
              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <Link
                  to="/contacto"
                  className="px-8 sm:px-10 lg:px-12 py-3 sm:py-4 text-white font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                  style={{
                    backgroundColor: "#CF1B24",
                    fontFamily: "Kanit, sans-serif",
                  }}
                >
                  CONTACTANOS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiciosPage;
